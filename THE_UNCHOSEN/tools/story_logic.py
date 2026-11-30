"""Python mirror of scripts/story_manager.gd condition rules, so the tools
judge the stories exactly the way the game does.

- flags of the current life: plain names; also readable as "<life>:<flag>"
- flags of a lived life:     "<life>:<flag>", plus "<life>:lived"
- world facts:               "@name" from data/world.json
- missing flags are false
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

    def matches(self, cond):
        if not isinstance(cond, dict):
            return True
        return all(self.value(k) == v for k, v in cond.items())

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


def resolve(ctx, entry):
    """Same as StoryManager.resolve: returns (text, echo, variant_index) or None."""
    if isinstance(entry, str):
        return entry, False, -1
    if "if" in entry and not ctx.matches(entry["if"]):
        return None
    text, echo, idx = entry.get("text", ""), bool(entry.get("if")), -1
    for i, v in enumerate(entry.get("variants", [])):
        if ctx.matches(v.get("if")):
            return v["text"], echo or bool(v.get("if")), i
    return text, echo, idx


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
