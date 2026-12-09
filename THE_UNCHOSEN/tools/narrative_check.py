#!/usr/bin/env python3
"""Checks the connected lives as one world and writes docs/narrative/CAUSAL_MAP.md.

The three lives of 0.4 and Zindan, the game the boy of 200 TL plays that
night (its door appears only once 200 TL has been lived).

usage: python3 tools/narrative_check.py [--games 30000] [--map docs/narrative/CAUSAL_MAP.md]

Static checks
  - every decision has a consequence: an option either writes a flag that is
    read somewhere (any life, a world fact, or a scene drawing) or leads
    somewhere the other option does not
  - every flag that is read is written somewhere (no dead conditions)
  - every @fact used exists, every @fact defined is used
Simulation (all orders of lives, random choices)
  - every text variant, beat, ending line and option variant is shown at
    least once (nothing unreachable)
  - nothing from a life that was not lived ever comes true (no leaks)
Exit code 1 on any problem.
"""
import itertools
import json
import os
import random
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import story_logic as L  # noqa: E402

LIVES = ["200_tl", "son_mektup", "yanlis_kapi", "zindan"]
TITLES = {"200_tl": "200 TL", "son_mektup": "Son Mektup", "yanlis_kapi": "Yanlış Kapı", "zindan": "Zindan"}
# a life whose door appears only after another one ("appears_after" in data/doors.json)
AFTER = {"zindan": "200_tl"}
ROOT = L.ROOT


def load(life):
    with open(os.path.join(ROOT, "data", "stories", life + ".json"), encoding="utf-8") as f:
        return json.load(f)


STORIES = {life: load(life) for life in LIVES}
FACTS = L.load_world()
ART_READS = set(re.findall(r'_f\("([a-z_0-9]+)"\)', open(os.path.join(ROOT, "scripts", "peek_scene.gd"), encoding="utf-8").read()))

errors = []


# ------------------------------------------------------------ static index
def _list_conditions(v):
    """Conditions inside a text written as a list of lines (and their variants)."""
    if isinstance(v, list):
        for e in v:
            yield from _list_conditions(e)
    elif isinstance(v, dict):
        if "if" in v:
            yield v["if"]
        for x in v.get("variants", []):
            if "if" in x:
                yield x["if"]
            yield from _list_conditions(x.get("text", ""))
        yield from _list_conditions(v.get("text", ""))


def conditions(story):
    """Yields (node_id, kind, cond) for every condition in a story."""
    for nid, n in story["nodes"].items():
        if "when" in n:
            yield nid, "pool", n["when"]
        for c in _list_conditions(n.get("text", "")):
            yield nid, "line", c
        for v in n.get("variants", []):
            for c in _list_conditions(v.get("text", "")):
                yield nid, "line", c
        for i, c in enumerate(n.get("cases", [])):
            yield nid, "branch", c["if"]
        for v in n.get("variants", []):
            yield nid, "text", v["if"]
        for b in n.get("beats", []):
            if isinstance(b, dict):
                if "if" in b:
                    yield nid, "beat", b["if"]
                for v in b.get("variants", []):
                    yield nid, "beat", v["if"]
        for ln in n.get("lines", []):
            if isinstance(ln, dict) and "if" in ln:
                yield nid, "ending", ln["if"]
            for v in (ln.get("variants", []) if isinstance(ln, dict) else []):
                yield nid, "ending", v["if"]
        for side in ("left", "right"):
            for v in n.get(side, {}).get("variants", []):
                yield nid, "choice", v["if"]


def writes(story):
    """Yields (node_id, side_or_None, label, flags_dict) for every write."""
    for nid, n in story["nodes"].items():
        if n.get("set") or n.get("add"):
            yield nid, None, "", {**(n.get("set") or {}), **(n.get("add") or {})}
        for side in ("left", "right"):
            if side not in n:
                continue
            o = n[side]
            if o.get("set") or o.get("add"):
                yield nid, side, o["label"], {**(o.get("set") or {}), **(o.get("add") or {})}
            for v in o.get("variants", []):
                if v.get("set") or v.get("add"):
                    yield nid, side, v.get("label", o["label"]), {**(v.get("set") or {}), **(v.get("add") or {})}


def qualify(life, key):
    if key.startswith("@"):
        return key
    return key if ":" in key else f"{life}:{key}"


reads = defaultdict(list)       # "life:flag" or "@fact" -> [(life, node, kind)]
for life, st in STORIES.items():
    for nid, kind, cond in conditions(st):
        for k in L.cond_keys(cond):
            reads[qualify(life, k)].append((life, nid, kind))
for name in FACTS:
    for k in L.fact_flag_keys(FACTS, name):
        reads[k].append(("world", "@" + name, "fact"))
for flag in ART_READS:
    for life in LIVES:
        reads[f"{life}:{flag}"].append(("scene art", "peek_scene.gd", "drawing"))

written = defaultdict(list)     # "life:flag" -> [(node, side, label)]
for life, st in STORIES.items():
    for nid, side, label, fl in writes(st):
        for k in fl:
            if k.startswith("_"):
                continue    # the engine's own bookkeeping (pools), reset by a new game
            written[f"{life}:{k}"].append((nid, side, label))

# facts: used and defined
fact_uses = {k[1:] for k in reads if k.startswith("@")}
for name, expr in FACTS.items():
    for k in L.fact_flag_keys(FACTS, name):
        pass
for f in sorted(fact_uses - set(FACTS)):
    errors.append(f"unknown world fact @{f}")
referenced_inside_facts = set()
for name, expr in FACTS.items():
    referenced_inside_facts |= set(re.findall(r'@([a-z_0-9]+)', json.dumps(expr)))
for f in sorted(set(FACTS) - fact_uses - referenced_inside_facts):
    errors.append(f"world fact @{f} is never used")

# every written flag is read; every read flag is written
for key, where in sorted(written.items()):
    real_reads = [r for r in reads.get(key, []) if not (r[0] == "scene art" and key.split(":")[0] not in LIVES)]
    if not real_reads:
        errors.append(f"decision without consequence: {key} written at {', '.join(w[0] for w in where)}")
for key, where in sorted(reads.items()):
    if key.startswith("@") or where[0][0] == "scene art":
        continue
    life, flag = key.split(":", 1)
    if flag == "lived":
        continue
    if key not in written and not (life in STORIES and any(flag in {**(n.get("set") or {}), **(n.get("add") or {})} for n in STORIES[life]["nodes"].values())):
        errors.append(f"dead condition: {key} is read at {where[0][0]}:{where[0][1]} but never written")

# every option leads somewhere distinct or writes something read
for life, st in STORIES.items():
    for nid, n in st["nodes"].items():
        if n["type"] != "card":
            continue
        l, r = n["left"], n["right"]
        consequential = l["next"] != r["next"]
        for o in [l, r] + l.get("variants", []) + r.get("variants", []):
            for k in {**(o.get("set") or {}), **(o.get("add") or {})}:
                if reads.get(f"{life}:{k}"):
                    consequential = True
        if not consequential:
            errors.append(f"choice without consequence: {life}:{nid}")


# ------------------------------------------------------------- simulation
shown = Counter()   # (life, node, kind, idx) -> count
leaks = []


def play(life, lived, rng):
    st = STORIES[life]
    nodes = st["nodes"]
    flags = L.inherited(lived)
    nid = st["start"]
    for _ in range(2000):
        n = nodes[nid]
        L.apply(flags, n)
        ctx = L.Ctx(life, flags, FACTS)
        t = n["type"]
        if t == "pick":
            nid = L.pick(ctx, nodes, nid)
            continue
        if t == "branch":
            nxt = n["next"]
            for c in n["cases"]:
                if ctx.matches(c["if"]):
                    nxt = c["next"]
                    break
            nid = nxt
            continue

        def mark(kind, idx, cond):
            shown[(life, nid, kind, idx)] += 1
            check_leak(life, lived, nid, cond, ctx)

        if t == "ending":
            for li, ln in enumerate(n["lines"]):
                if not isinstance(ln, dict) or "variants" not in ln:
                    continue
                for vi, v in enumerate(ln["variants"]):
                    if ctx.matches(v["if"]):
                        mark(f"line{li}", vi, v["if"])
                        break
            return {k: v for k, v in flags.items() if ":" not in k and not k.startswith("_")}
        if "variants" in n:
            r = L.resolve(ctx, {"text": n.get("text", ""), "variants": n["variants"]})
            mark("text", r[2], n["variants"][r[2]]["if"] if r[2] >= 0 else {})
        for ln in n.get("text", []) if isinstance(n.get("text"), list) else []:
            if isinstance(ln, dict):
                r = L.resolve(ctx, ln)
                if r is not None:
                    check_leak(life, lived, nid, ln.get("variants", [{}])[r[2]].get("if", {}) if r[2] >= 0 else ln.get("if", {}), ctx)
        for bi, b in enumerate(n.get("beats", [])):
            if isinstance(b, dict):
                r = L.resolve(ctx, b)
                if r is not None:
                    mark(f"beat{bi}", r[2], b.get("variants", [{}])[r[2]].get("if", {}) if r[2] >= 0 else b.get("if", {}))
        if t == "card":
            side = rng.choice(["left", "right"])
            for sd in ("left", "right"):
                o = L.option(ctx, n, sd)
                if "_variant" in o:
                    mark(f"{sd}_option", o["_variant"], n[sd]["variants"][o["_variant"]]["if"])
            o = L.option(ctx, n, side)
            L.apply(flags, o)
            nid = o["next"]
        elif t == "hub" and L.hub_options(ctx, n):
            _, o = rng.choice(L.hub_options(ctx, n))
            L.apply(flags, o)
            nid = o["next"]
        else:
            nid = n["next"]
    errors.append(f"{life}: run did not end")
    return {}


def check_leak(life, lived, nid, cond, ctx):
    for k, v in (cond or {}).items():
        if v is not True:
            continue
        if k.startswith("@"):
            keys = L.fact_flag_keys(FACTS, k[1:])
            lives = {x.split(":")[0] for x in keys}
            if lives and not (lives & (set(lived) | {life})):
                leaks.append(f"{life}:{nid} shows @{k[1:]} with none of {sorted(lives)} lived")
        elif ":" in k:
            other = k.split(":")[0]
            if other != life and other not in lived:
                leaks.append(f"{life}:{nid} shows {k} but {other} was not lived")


def simulate(games, seed=4):
    rng = random.Random(seed)
    orders = [o for o in itertools.permutations(LIVES)
              if all(o.index(AFTER[x]) < o.index(x) for x in AFTER)]
    for g in range(games):
        order = orders[g % len(orders)]
        lived = {}
        for life in order[: 1 + g % 3] if g % 7 == 0 else order:
            if life in AFTER and AFTER[life] not in lived:
                continue
            lived[life] = play(life, dict(lived), rng)


def all_shownable():
    """Every (life, node, kind, idx) that should appear at least once."""
    out = []
    for life, st in STORIES.items():
        for nid, n in st["nodes"].items():
            for vi in range(len(n.get("variants", []))):
                out.append((life, nid, "text", vi))
            for bi, b in enumerate(n.get("beats", [])):
                if isinstance(b, dict):
                    out.append((life, nid, f"beat{bi}", -1 if not b.get("variants") else None))
                    for vi in range(len(b.get("variants", []))):
                        out.append((life, nid, f"beat{bi}", vi))
            for li, ln in enumerate(n.get("lines", [])):
                for vi in range(len(ln.get("variants", [])) if isinstance(ln, dict) else 0):
                    out.append((life, nid, f"line{li}", vi))
            for sd in ("left", "right"):
                for vi in range(len(n.get(sd, {}).get("variants", []))):
                    out.append((life, nid, f"{sd}_option", vi))
    return [x for x in out if x[3] is not None]


# ---------------------------------------------------------------- report
def write_map(path, games):
    lines = ["# Causal Map — THE UNCHOSEN", "",
             "_Bu dosya `tools/narrative_check.py` tarafından üretilir; elle düzenlemeyin._", "",
             "Her karar → hangi bayrağı yazar → nerede okunur. `200_tl:x` biçimi başka bir hayattan okunan bayraktır "
             "(yalnızca o hayat yaşandıysa vardır). `@` ile başlayanlar `data/world.json` içindeki dünya gerçekleridir. "
             "Anlatı zincirlerinin anlamı için bkz. [NARRATIVE_MAP.md](NARRATIVE_MAP.md).", ""]
    for life in LIVES:
        lines += [f"## {TITLES[life]}", "", "| Karar (düğüm) | Seçenek | Yazdığı | Okunduğu yerler |", "| --- | --- | --- | --- |"]
        for nid, side, label, fl in writes(STORIES[life]):
            for k in fl:
                rs = reads.get(f"{life}:{k}", [])
                where = sorted({f"{TITLES.get(a, a)}: `{b}` ({c})" for a, b, c in rs})
                lines.append(f"| `{nid}` | {label or '—'} | `{k}` | {'<br>'.join(where) or '—'} |")
        lines.append("")
    lines += ["## Dünya gerçekleri", "", "| Gerçek | Dayandığı bayraklar | Kullanıldığı yerler |", "| --- | --- | --- |"]
    for name in FACTS:
        deps = ", ".join(f"`{k}`" for k in sorted(L.fact_flag_keys(FACTS, name)))
        uses = sorted({f"{TITLES.get(a, a)}: `{b}`" for a, b, c in reads.get("@" + name, [])})
        lines.append(f"| `@{name}` | {deps} | {'<br>'.join(uses) or '(başka bir gerçeğin içinde)'} |")
    lines += ["", "## Hayatlar arası okumalar", "", "Bir hayatın, başka bir hayatın kararına doğrudan ya da bir gerçek üzerinden baktığı yerler:", ""]
    for life in LIVES:
        cross = defaultdict(set)
        for key, rs in reads.items():
            for a, b, c in rs:
                if a == life and ((":" in key and not key.startswith(life + ":")) or key.startswith("@")):
                    cross[b].add(key)
        for nid in sorted(cross):
            lines.append(f"- **{TITLES[life]}** `{nid}` ← {', '.join(f'`{k}`' for k in sorted(cross[nid]))}")
    total = all_shownable()
    seen_n = sum(1 for x in total if shown[x] > 0)
    lines += ["", "## Doğrulama", "",
              f"- Simüle edilen oyun: {games} (hayatların bütün sıraları, rastgele kararlar)",
              f"- Gösterilen koşullu metin / seçenek: {seen_n} / {len(total)}",
              f"- Sızıntı (yaşanmamış hayattan gelen olay): {len(leaks)}",
              f"- Sorun: {len(errors)}", ""]
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


def main():
    args = sys.argv[1:]
    games = int(args[args.index("--games") + 1]) if "--games" in args else 30000
    out = args[args.index("--map") + 1] if "--map" in args else os.path.join(ROOT, "docs", "narrative", "CAUSAL_MAP.md")
    simulate(games)
    total = all_shownable()
    never = [x for x in total if shown[x] == 0]
    for life, nid, kind, idx in never:
        errors.append(f"never shown: {life}:{nid} {kind} #{idx}")
    for lk in sorted(set(leaks))[:20]:
        errors.append("leak: " + lk)
    write_map(out, games)
    print(f"games: {games}  conditional texts/options shown: {len(total) - len(never)}/{len(total)}  leaks: {len(set(leaks))}")
    print(f"flags written: {len(written)}  world facts: {len(FACTS)}  cross-life reads: "
          f"{sum(1 for k, rs in reads.items() for a, b, c in rs if a in LIVES and (k.startswith('@') or (':' in k and not k.startswith(a + ':'))))}")
    for e in errors:
        print("ERROR", e)
    print("map:", os.path.relpath(out, ROOT))
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
