#!/usr/bin/env python3
"""Python side of tools/test_engine_ext.gd: the same texts, through
tools/story_logic.py, so the tools and the game follow one rule.

usage: python3 tools/test_engine_ext.py      (exit 1 on any failure)
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import story_logic as L  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
failures = 0
checks = 0


def check(cond, what):
    global failures, checks
    checks += 1
    if not cond:
        failures += 1
        print("FAIL:", what)


facts = L.load_world()
story = json.load(open(os.path.join(HERE, "fixtures", "engine_test.json"), encoding="utf-8"))
nodes = story["nodes"]


def ctx(flags):
    return L.Ctx("engine_test", flags, facts)


def text(nid, flags):
    n = nodes[nid]
    return L.resolve(ctx(flags), {"text": n.get("text", ""), "variants": n.get("variants", [])})[:2]


# old forms
check(L.resolve(ctx({}), "düz") == ("düz", False, -1), "plain string unchanged")
check(L.resolve(ctx({"x": True}), {"text": "a", "if": {"x": True}})[:2] == ("a", True), "dict with if")
check(L.resolve(ctx({"x": True}), {"text": "a", "if": {"x": False}}) is None, "failing if")
check(L.resolve(ctx({"x": True}), {"text": "a", "variants": [{"if": {"x": True}, "text": "b"}]}) == ("b", True, 0), "variant")
check(L.resolve(ctx({}), {"text": "a", "variants": [{"if": {"y": True}, "text": "b"}]}) == ("a", False, -1), "no variant")
# lines
check(L.resolve(ctx({"x": True}), ["a", {"text": "b", "if": {"x": True}}, {"text": "c", "if": {"x": False}}, "d"])[:2] == ("a\nb\nd", True), "lines")
check(L.resolve(ctx({}), ["a", "d"])[:2] == ("a\nd", False), "plain lines")
# fixture texts: the same strings test_engine_ext.gd expects
check(text("t_lines", {}) == ("Bir.\nİki (¬p).\nÜç.", True), "card text ¬p")
check(text("t_mixed", {"p": True}) == ("Önce.\nVaryantlı satır (p).\nSonra.", True), "line variant")
check(text("t_mixed", {"p": True, "q": True})[0] == "Bütün metin q ile değişti.\nVe p.", "whole-text variant as lines")
check(text("t_plain", {}) == ("Düz bir metin.", False), "plain text node")
check(text("hub", {})[0] == "Her şey durur.\nKavşakta kapılar var.", "hub full text")
check(text("hub", {"c_done": True})[0] == "Kavşakta kapılar var.", "hub short text")
# hub options
check([o["label"] for _, o in L.hub_options(ctx({}), nodes["hub"])] == ["A", "B", "C"], "three doors")
check([i for i, _ in L.hub_options(ctx({"c_done": True}), nodes["hub"])] == [0, 1], "lived door gone, data indices")
check(L.hub_options(ctx({"a_done": True, "b_done": True, "c_done": True}), nodes["hub"]) == [], "no door left")
# ending
end = [r[0] for r in (L.resolve(ctx({"a_flag": True, "c_seen": True}), ln) for ln in nodes["final"]["lines"]) if r]
check(end == ["Bir.", "A sağ.", "Liste\nsatırı"], "ending lines")

# pick: a pool of scenes (same paths as test_engine_ext.gd)
pk = json.load(open(os.path.join(HERE, "fixtures", "pick_test.json"), encoding="utf-8"))["nodes"]


def play_pick(first, a_side):
    flags, seen, nid = {}, [], "p0"
    flags.update(pk["p0"][first].get("set", {}))
    nid = pk["p0"][first]["next"]
    while pk[nid]["type"] != "ending":
        n = pk[nid]
        flags.update(n.get("set", {}))
        if n["type"] == "pick":
            nid = L.pick(L.Ctx("pick_test", flags, facts), pk, nid)
            continue
        seen.append(nid)
        nid = n[a_side]["next"] if n["type"] == "card" else n["next"]
        if n["type"] == "card":
            flags.update(n[a_side].get("set", {}))
    return seen, flags


seen, flags = play_pick("left", "right")
check(seen == ["s_a", "s_b", "s_c"], "pick: first open scenes, take 2, then a scene opened by a choice (%s)" % seen)
seen, flags = play_pick("right", "left")
check(seen == ["s_r", "s_a", "s_d"], "pick: a choice before the pool opens a scene first (%s)" % seen)
check(flags.get("_took_pool") == 2 and flags.get("_seen_s_r"), "pick bookkeeping")

print("%d checks, %d failures" % (checks, failures))
sys.exit(1 if failures else 0)
