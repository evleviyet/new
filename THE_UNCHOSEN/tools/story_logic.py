"""Python mirror of scripts/story_manager.gd condition rules, so the tools
judge the stories exactly the way the game does.

- flags of the current life: plain names; also readable as "<life>:<flag>"
- flags of a lived life:     "<life>:<flag>", plus "<life>:lived"
- world facts:               "@name" from data/world.json
- missing flags are false
- counters: "add": {"name": n} on a node or option; compared with
  {"name": {"gte"|"lte"|"eq": n}}; a missing counter is 0
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)


def load_world(path=None):
    with open(path or os.path.join(ROOT, "data", "world.json"), encoding="utf-8") as f:
        return json.load(f)["facts"]


class Ctx:
    def __init__(self, life, flags, facts):
        self.life = life
        self.flags = flags
        self.facts = facts
        self.used_facts = set()

    def value(self, key):
        if key.startswith("@"):
            return self.fact(key[1:])
        if ":" in key:
            life, flag = key.split(":", 1)
            if life == self.life:
                return True if flag == "lived" else self.flags.get(flag, False)
        return self.flags.get(key, False)

    echo_positive = False   # set from a story's "echo": "positive"

    def echoes(self, cond):
        """Same as StoryManager._echoes."""
        if not cond:
            return False
        if not self.echo_positive:
            return True
        return any(v is True for v in cond.values())

    def matches(self, cond):
        if not isinstance(cond, dict):
            return True
        for k, v in cond.items():
            if isinstance(v, dict):
                if not compare(num(self.value(k)), v):
                    return False
            elif self.value(k) != v:
                return False
        return True

    def fact(self, name):
        if name not in self.facts:
            raise KeyError("unknown world fact @" + name)
        self.used_facts.add(name)
        return self.eval(self.facts[name])

    def eval(self, expr):
        if isinstance(expr, str):
            return self.fact(expr.lstrip("@"))
        if "all" in expr:
            return all(self.eval(e) for e in expr["all"])
        if "any" in expr:
            return any(self.eval(e) for e in expr["any"])
        if "not" in expr:
            return not self.eval(expr["not"])
        return self.matches(expr)


def num(v):
    """Same as StoryManager._num: a counter's value, a missing flag is 0."""
    if isinstance(v, bool):
        return 1 if v else 0
    if isinstance(v, (int, float)):
        return int(v)
    return 0


OPS = {"gte": lambda a, b: a >= b, "lte": lambda a, b: a <= b, "eq": lambda a, b: a == b}


def compare(have, ops):
    for op, want in ops.items():
        if op not in OPS:
            raise KeyError("unknown comparison " + op)
        if not OPS[op](have, int(want)):
            return False
    return True


def apply(flags, entry):
    """Same as StoryManager._apply: "set" then "add" of a node or option."""
    flags.update(entry.get("set") or {})
    for k, v in (entry.get("add") or {}).items():
        flags[k] = num(flags.get(k, 0)) + int(v)


def resolve(ctx, entry):
    """Same as StoryManager.resolve: returns (text, echo, variant_index) or None.

    An entry may also be a list of lines (strings or {"text", "if",
    "variants"}); the lines whose condition holds are joined with "\\n".
    """
    if isinstance(entry, str):
        return entry, False, -1
    if isinstance(entry, list):
        text, echo = resolve_lines(ctx, entry)
        return text, echo, -1
    if "if" in entry and not ctx.matches(entry["if"]):
        return None
    own_echo = ctx.echoes(entry.get("if"))
    text, echo = _body(ctx, entry.get("text", ""))
    for i, v in enumerate(entry.get("variants", [])):
        if ctx.matches(v.get("if")):
            vtext, vecho = _body(ctx, v["text"])
            return vtext, own_echo or ctx.echoes(v.get("if")) or vecho, i
    return text, own_echo or echo, -1


def _body(ctx, value):
    if isinstance(value, list):
        return resolve_lines(ctx, value)
    return value, False


def resolve_lines(ctx, lines):
    """Same as StoryManager._resolve_lines: (text, echo)."""
    parts, echo = [], False
    for ln in lines:
        r = resolve(ctx, ln)
        if r is None or r[0] == "":
            continue
        parts.append(r[0])
        echo = echo or r[1]
    return "\n".join(parts), echo


HUB_MAX = 3


def pick(ctx, nodes, nid):
    """Same as StoryManager._pick: the next scene of a pool, or the pick's
    "next". Updates ctx.flags (the "_seen_" / "_took_" bookkeeping) in place."""
    n = nodes[nid]
    flags = ctx.flags
    took = int(flags.get("_took_" + nid, 0))
    if took < int(n.get("take", 1)):
        for cid in n.get("pool", []):
            if flags.get("_seen_" + cid, False):
                continue
            if ctx.matches(nodes[cid].get("when")):
                flags["_seen_" + cid] = True
                flags["_took_" + nid] = took + 1
                return cid
    return n["next"]


def hub_options(ctx, node):
    """Same as StoryManager.hub_options: [(index, option)] open now."""
    return [(i, o) for i, o in enumerate(node.get("options", [])[:HUB_MAX])
            if ctx.matches(o.get("if"))]


def option(ctx, node, side):
    base = node.get(side, {})
    for i, v in enumerate(base.get("variants", [])):
        if ctx.matches(v.get("if")):
            o = dict(base)
            o.update({k: val for k, val in v.items() if k != "if"})
            o.pop("variants", None)
            o["_variant"] = i
            return o
    return base


def inherited(lived):
    """Flags a life starts with, given {life: own_flags} of lives already lived."""
    out = {}
    for life, lf in lived.items():
        out[life + ":lived"] = True
        for k, v in lf.items():
            out["%s:%s" % (life, k)] = v
    return out


def cond_keys(cond):
    return list(cond.keys()) if isinstance(cond, dict) else []


def fact_flag_keys(facts, name, seen=None):
    """All '<life>:<flag>' keys a fact depends on (recursively)."""
    seen = seen if seen is not None else set()
    if name in seen:
        return set()
    seen.add(name)
    keys = set()

    def walk(e):
        if isinstance(e, str):
            keys.update(fact_flag_keys(facts, e.lstrip("@"), seen))
        elif "all" in e or "any" in e:
            for x in e.get("all", e.get("any", [])):
                walk(x)
        elif "not" in e:
            walk(e["not"])
        else:
            for k in e:
                if k.startswith("@"):
                    keys.update(fact_flag_keys(facts, k[1:], seen))
                else:
                    keys.add(k)
    walk(facts[name])
    return keys
