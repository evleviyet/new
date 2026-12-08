#!/usr/bin/env python3
"""Walks every possible playthrough of one story and reports problems
(missing targets, unreachable nodes, interludes without beats or art,
silences that are too long, unknown world facts).

usage: python3 tools/validate_story.py data/stories/200_tl.json [-v] [--lived LIFE:flag=1,...]...
Same rules as scripts/story_manager.gd (via tools/story_logic.py): flags are
AND-ed, missing flags are false, the first matching variant wins, option
variants can open or change a choice, @facts come from data/world.json.
Other lives are not lived unless --lived gives their flags. --lived may be
given more than once: every playthrough is walked once per set of lived lives
(and once with none), and a node is unreachable only if no set reaches it.
A story whose door in data/doors.json "appears_after" another life is never
played before that life: with no --lived, it is walked once for every
combination of that life's flags it reads (and never with none).
Counters ("add") start at 0 and may only be compared ({"gte"|"lte"|"eq": n}).
"""
import json
import os
import sys
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import story_logic as L  # noqa: E402


def parse_lived(arg):
    lived = {}
    for item in filter(None, arg.split(",")):
        key, _, val = item.partition("=")
        life, _, flag = key.partition(":")
        lived.setdefault(life, {})
        if flag:
            lived[life][flag] = val not in ("0", "false", "")
    return lived


def after_sets(path, nodes, facts, limit=10):
    """Sets of lived lives for a story whose door appears only after another
    life: every true/false combination of the flags it reads from that life."""
    import itertools
    try:
        doors = json.load(open(os.path.join(L.ROOT, "data", "doors.json"), encoding="utf-8"))["doors"]
    except (OSError, KeyError, ValueError):
        return []
    name = os.path.basename(path)
    after = next((d.get("appears_after", "") for d in doors
                  if os.path.basename(str(d.get("story", ""))) == name), "")
    if not after:
        return []
    keys = set()

    def collect(v):
        if isinstance(v, dict):
            for key in ("if", "when"):
                c = v.get(key)
                if isinstance(c, dict):
                    for k in c:
                        if k.startswith("@") and k[1:] in facts:
                            keys.update(L.fact_flag_keys(facts, k[1:]))
                        else:
                            keys.add(k)
            for x in v.values():
                collect(x)
        elif isinstance(v, list):
            for x in v:
                collect(x)
    collect(nodes)
    flags = sorted(k.split(":", 1)[1] for k in keys
                   if k.startswith(after + ":") and k != after + ":lived")
    if len(flags) > limit:
        raise SystemExit(f"{name} reads {len(flags)} flags of {after}; give --lived sets instead")
    return [{after: dict(zip(flags, bits))}
            for bits in itertools.product([False, True], repeat=len(flags))]


def counter_problems(nodes):
    """A counter compared with a plain value (true/false/number) is a mistake:
    the game compares a missing counter as false, not as 0."""
    counters = set()

    def collect(v):
        if isinstance(v, dict):
            counters.update((v.get("add") or {}).keys())
            for x in v.values():
                collect(x)
        elif isinstance(v, list):
            for x in v:
                collect(x)
    collect(nodes)
    out = []

    def check(v, nid):
        if isinstance(v, dict):
            for key in ("if", "when"):
                c = v.get(key)
                if isinstance(c, dict):
                    for k, want in c.items():
                        if k in counters and not isinstance(want, dict):
                            out.append(f"{nid}: counter {k} compared with {want!r}; use {{\"gte\": n}}")
                        if isinstance(want, dict):
                            bad = set(want) - set(L.OPS)
                            if bad:
                                out.append(f"{nid}: unknown comparison {sorted(bad)}")
            for x in v.values():
                check(x, nid)
        elif isinstance(v, list):
            for x in v:
                check(x, nid)
    for nid, n in nodes.items():
        check(n, nid)
    return out


def main(path, verbose=False, lived=None, lived_sets=None):
    story = json.load(open(path, encoding="utf-8"))
    sid = story["id"]
    facts = L.load_world()
    nodes = story["nodes"]
    errors = counter_problems(nodes)
    for nid, n in nodes.items():
        targets = [n.get("next")] if "next" in n else []
        for side in ("left", "right"):
            if side in n:
                targets.append(n[side]["next"])
                targets += [v["next"] for v in n[side].get("variants", []) if "next" in v]
        targets += [c["next"] for c in n.get("cases", [])]
        if n.get("type") == "pick":
            pool = n.get("pool", [])
            if not pool:
                errors.append(f"{nid}: pick needs a pool")
            if int(n.get("take", 1)) < 1:
                errors.append(f"{nid}: pick needs take >= 1")
            targets += pool
            for c in pool:
                owners = [k for k, m in nodes.items() if m.get("type") == "pick" and c in m.get("pool", [])]
                if len(owners) > 1:
                    errors.append(f"{c}: in more than one pool ({', '.join(owners)})")
        if "when" in n and not any(n_id for n_id, m in nodes.items() if m.get("type") == "pick" and nid in m.get("pool", [])):
            errors.append(f"{nid}: has 'when' but is in no pool")
        if n.get("type") == "hub":
            opts = n.get("options", [])
            if not 1 <= len(opts) <= L.HUB_MAX:
                errors.append(f"{nid}: hub needs 1-{L.HUB_MAX} options")
            targets += [o["next"] for o in opts]
        for t in targets:
            if t not in nodes:
                errors.append(f"{nid}: -> missing {t}")
        if n.get("type") == "interlude":
            if len(n.get("beats", [])) < 3:
                errors.append(f"{nid}: interlude needs at least 3 beats")
            if not n.get("art"):
                errors.append(f"{nid}: interlude needs art")
        if n.get("pause", 0) > 4:
            errors.append(f"{nid}: pause longer than 4s")

    seen = set()
    endings = Counter()
    decisions = []
    lengths = []
    base = L.inherited(lived or {})

    def walk(nid, flags, cards, shown, depth):
        if depth > 300:
            errors.append("loop near " + nid)
            return
        n = nodes[nid]
        seen.add(nid)
        flags = dict(flags)
        L.apply(flags, n)
        ctx = L.Ctx(sid, flags, facts)
        t = n["type"]
        if t == "branch":
            for c in n["cases"]:
                if ctx.matches(c["if"]):
                    return walk(c["next"], flags, cards, shown, depth + 1)
            return walk(n["next"], flags, cards, shown, depth + 1)
        if t == "pick":
            return walk(L.pick(ctx, nodes, nid), flags, cards, shown, depth + 1)
        if t == "ending":
            # a line whose own "if" does not hold is left out, as in the game
            lines = tuple(r[0] for r in (L.resolve(ctx, ln) for ln in n["lines"]) if r is not None)
            endings[lines] += 1
            decisions.append(cards)
            lengths.append(shown)
            return
        if t == "card":
            for side in ("left", "right"):
                o = L.option(ctx, n, side)
                f2 = dict(flags)
                L.apply(f2, o)
                walk(o["next"], f2, cards + 1, shown + 1, depth + 1)
            return
        if t == "hub":
            opts = L.hub_options(ctx, n)
            if not opts and "next" not in n:
                errors.append(f"{nid}: hub with no open option and no next")
                return
            for _, o in opts:
                f2 = dict(flags)
                L.apply(f2, o)
                walk(o["next"], f2, cards + 1, shown + 1, depth + 1)
            if opts:
                return
        walk(n["next"], flags, cards, shown + 1, depth + 1)

    def sample(runs=3000):
        """Stories with a hub (door order x every card) are too many to walk
        one by one: play many random games instead, with the same checks."""
        import random
        rng = random.Random(5)
        for _ in range(runs):
            nid, flags, cards, shown = story["start"], dict(base), 0, 0
            for _step in range(5000):
                n = nodes[nid]
                seen.add(nid)
                L.apply(flags, n)
                ctx = L.Ctx(sid, flags, facts)
                t = n["type"]
                if t == "branch":
                    nid = next((c["next"] for c in n["cases"] if ctx.matches(c["if"])), n["next"])
                    continue
                if t == "pick":
                    nid = L.pick(ctx, nodes, nid)
                    continue
                if t == "ending":
                    lines = tuple(r[0] for r in (L.resolve(ctx, ln) for ln in n["lines"]) if r is not None)
                    endings[lines] += 1
                    decisions.append(cards)
                    lengths.append(shown)
                    break
                shown += 1
                if t == "card":
                    o = L.option(ctx, n, rng.choice(["left", "right"]))
                    L.apply(flags, o)
                    cards += 1
                    nid = o["next"]
                elif t == "hub" and L.hub_options(ctx, n):
                    _, o = rng.choice(L.hub_options(ctx, n))
                    L.apply(flags, o)
                    cards += 1
                    nid = o["next"]
                else:
                    nid = n["next"]
            else:
                errors.append("a sampled game did not end")

    has_hub = any(n.get("type") == "hub" for n in nodes.values())
    sets = [lived or {}] + [s for s in (lived_sets or []) if s != (lived or {})]
    if not lived and not lived_sets:
        sets = after_sets(path, nodes, facts) or sets
    try:
        for s in sets:
            base = L.inherited(s)
            if has_hub:
                sample()
            else:
                walk(story["start"], base, 0, 0, 0)
    except KeyError as e:
        errors.append(str(e))
    if len(sets) > 1:
        print(f"(walked once per set of lived lives: {len(sets)} sets)")
    if has_hub:
        print("(hub story: 3000 sampled games instead of every playthrough)")
    unreached = sorted(set(nodes) - seen)
    print(f"nodes: {len(nodes)}  playthroughs: {len(decisions)}  distinct endings: {len(endings)}")
    print(f"decisions per run: {min(decisions)}-{max(decisions)}   screens per run: {min(lengths)}-{max(lengths)}")
    if unreached:
        errors.append("unreachable: " + ", ".join(unreached))
    for e in errors:
        print("ERROR", e)
    if verbose:
        for lines, count in endings.most_common():
            print(count, "|", " / ".join(lines))
    return 1 if errors else 0


if __name__ == "__main__":
    args = sys.argv[1:]
    sets = []
    while "--lived" in args:
        i = args.index("--lived")
        sets.append(parse_lived(args[i + 1]))
        del args[i:i + 2]
    sys.exit(main(args[0], "-v" in args, None, sets))
