extends SceneTree
# Headless tests for the 0.5 engine additions: line conditions and hub nodes.
#   godot --headless --path . --script res://tools/test_engine_ext.gd
# Uses tools/fixtures/engine_test.json, which the game never shows.
# The expected texts are the same as in tools/test_engine_ext.py, so the
# game and the Python tools are held to one rule. Exits 1 on any failure.

const FIXTURE := "res://tools/fixtures/engine_test.json"
const PICK := "res://tools/fixtures/pick_test.json"
const COUNTER := "res://tools/fixtures/counter_test.json"

var failures := 0
var checks := 0
var _ran := false


func check(cond: bool, what: String) -> void:
	checks += 1
	if not cond:
		failures += 1
		print("FAIL: ", what)


func _process(_d: float) -> bool:
	if _ran:
		return true
	_ran = true
	var gm = root.get_node("GameManager")
	var sm = root.get_node("StoryManager")
	var save = root.get_node("SaveManager")
	gm.reset()
	sm.stop()

	# --- resolve(): old forms behave exactly as before -------------------
	check(sm.resolve("düz") == {"text": "düz", "echo": false}, "plain string unchanged")
	sm.flags = {"x": true}
	check(sm.resolve({"text": "a", "if": {"x": true}}) == {"text": "a", "echo": true}, "dict with if unchanged")
	check(sm.resolve({"text": "a", "if": {"x": false}}).is_empty(), "dict with failing if is empty")
	check(sm.resolve({"text": "a", "variants": [{"if": {"x": true}, "text": "b"}]}) == {"text": "b", "echo": true}, "variant unchanged")
	check(sm.resolve({"text": "a", "variants": [{"if": {"y": true}, "text": "b"}]}) == {"text": "a", "echo": false}, "no variant unchanged")
	# --- resolve(): lines ------------------------------------------------
	check(sm.resolve(["a", {"text": "b", "if": {"x": true}}, {"text": "c", "if": {"x": false}}, "d"]) == {"text": "a\nb\nd", "echo": true}, "lines joined, failing line left out")
	check(sm.resolve(["a", "d"]) == {"text": "a\nd", "echo": false}, "unconditional lines are no echo")
	check(sm.resolve([]) == {"text": "", "echo": false}, "empty list")
	sm.flags = {}

	# --- a playthrough of the fixture ------------------------------------
	sm.start("engine_test", FIXTURE)
	check(sm.is_active(), "fixture starts")
	var v: Dictionary = sm.current()
	check(v["type"] == "card" and v["text"] == "Bir.\nİki (¬p).\nÜç.", "card text from lines, ¬p (%s)" % v["text"])
	sm.choose("right")
	v = sm.current()
	check(v["text"] == "Önce.\nVaryantlı satır (p).\nSonra.", "line variant and empty line skipped (%s)" % v["text"])
	check(v["echo"], "a variant line is an echo")
	sm.flags["q"] = true
	check(sm.current()["text"] == "Bütün metin q ile değişti.\nVe p.", "whole-text variant may be lines too")
	sm.flags.erase("q")
	sm.advance()
	v = sm.current()
	check(v["text"] == "Düz bir metin." and not v["echo"], "plain text node unchanged")
	sm.advance()

	# --- hub ---------------------------------------------------------------
	v = sm.current()
	check(v["type"] == "hub", "hub reached")
	check(v["text"] == "Her şey durur.\nKavşakta kapılar var.", "hub full text first time")
	check(v["options"].map(func(o): return o["label"]) == ["A", "B", "C"], "three doors open")
	sm.advance()
	check(sm.node_id == "hub", "a tap does not pass an open hub")
	sm.choose("left")
	check(sm.node_id == "hub", "swipe does nothing on a hub")
	sm.choose_option(7)
	check(sm.node_id == "hub", "unknown option ignored")
	sm.choose_option(2)
	check(sm.node_id == "c1" and sm.flags.get("c_seen", false), "option C sets its flag and leads on")
	check(String(sm.history[-1]["choice"]) == "hub:2", "hub choice in history")
	sm.advance()
	v = sm.current()
	check(sm.node_id == "hub" and v["text"] == "Kavşakta kapılar var.", "short hub text on return (%s)" % v["text"])
	check(v["options"].map(func(o): return o["label"]) == ["A", "B"], "lived door gone")
	check(v["options"].map(func(o): return o["index"]) == [0, 1], "indices are the data's")
	sm.choose_option(2)
	check(sm.node_id == "hub", "a closed door cannot be chosen")

	# save in the middle of a door, come back
	sm.choose_option(0)
	check(sm.node_id == "a1", "door A entered")
	save.save()
	sm.stop()
	save.load_game()
	check(sm.is_active() and sm.node_id == "a1" and sm.flags.get("c_done", false), "resume inside a door after a reload")
	sm.choose("right")
	sm.advance()
	v = sm.current()
	check(v["options"].map(func(o): return o["label"]) == ["B"], "one door left")
	sm.choose_option(1)
	sm.advance()
	v = sm.current()
	check(v["type"] == "hub" and v["options"].is_empty(), "all doors lived: no options")
	sm.advance()
	v = sm.current()
	check(v["type"] == "ending", "an empty hub is passed like a text")
	check(v["lines"] == ["Bir.", "A sağ.", "Liste\nsatırı"], "ending lines: condition and list (%s)" % [v["lines"]])

	# --- pick: a pool of scenes ---------------------------------------------
	sm.stop()
	sm.start("pick_test", PICK)
	sm.choose("left")
	check(sm.node_id == "s_a", "pick: first open scene of the pool (%s)" % sm.node_id)
	sm.choose("right")
	check(sm.node_id == "s_b", "pick: next unseen scene (%s)" % sm.node_id)
	save.save()
	sm.stop()
	save.load_game()
	check(sm.node_id == "s_b" and int(sm.flags.get("_took_pool", 0)) == 2, "pick bookkeeping survives a reload")
	sm.advance()
	check(sm.node_id == "s_c", "pick: take reached, next pool; a scene opened by a choice (%s)" % sm.node_id)
	check(not sm.own_flags().has("_seen_s_a") and sm.own_flags().get("ax", false), "bookkeeping flags stay inside the life")
	sm.advance()
	check(sm.current()["lines"] == ["A sağ.", "Son."], "pick ending (%s)" % [sm.current()["lines"]])
	sm.stop()
	sm.start("pick_test", PICK)
	sm.choose("right")
	check(sm.node_id == "s_r", "pick: a choice before the pool opens a scene first (%s)" % sm.node_id)
	sm.advance()
	sm.choose("left")
	check(sm.node_id == "s_d", "pick: unopened scene skipped (%s)" % sm.node_id)

	# --- counters: "add" and {"gte"|"lte"|"eq"} ------------------------------
	sm.stop()
	sm.start("counter_test", COUNTER)
	sm.choose("left")
	check(sm.current()["text"] == "Hafif.\nTek adım." and sm.current()["right"] == "geç", "counters: lte / eq in lines (%s)" % sm.current()["text"])
	sm.choose("right")
	check(sm.node_id == "e_good", "counters: one wound, no edge -> good (%s)" % sm.node_id)
	sm.stop()
	sm.start("counter_test", COUNTER)
	sm.choose("right")
	check(int(sm.flags.get("yara", 0)) == 2 and int(sm.flags.get("ust", 0)) == 1 and int(sm.flags.get("adim", 0)) == 1, "counters: add on option and node (%s)" % sm.flags)
	save.save()
	sm.stop()
	save.load_game()
	check(sm.node_id == "c1" and sm.current()["text"] == "Ağır.\nTek adım." and sm.current()["right"] == "Dayan.", "counters survive a reload and open an option (%s)" % sm.flags)
	sm.choose("right")
	check(sm.node_id == "e_mid" and sm.current()["lines"] == ["Kıl payı.", "Dayandı."], "counters: branch after a reload (%s)" % sm.node_id)
	check(sm.own_flags().has("yara"), "counters are the life's own flags")
	sm.stop()
	sm.start("counter_test", COUNTER)
	sm.choose("right")
	sm.choose("left")
	check(sm.node_id == "e_bad", "counters: gte 3 -> bad (%s)" % sm.node_id)
	sm.flags["x:yara"] = 2.0
	check(sm.matches({"x:yara": {"gte": 2}}) and not sm.matches({"x:yara": {"gte": 3}}), "counters: another life's counter, as a float from a save")
	check(sm.matches({"nope": {"lte": 0}}) and not sm.matches({"nope": {"gte": 1}}), "counters: a missing counter is 0")

	sm.stop()
	gm.reset()
	save.new_game()
	print("%d checks, %d failures" % [checks, failures])
	quit(1 if failures > 0 else 0)
	return true
