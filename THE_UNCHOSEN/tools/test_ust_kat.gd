extends SceneTree
# Üst Kat through the real StoryManager:
#   godot --headless --path . --script res://tools/test_ust_kat.gd
# - fixed swipe patterns walk exactly the paths tools/story_logic.py walks
#   (the expected lists were made with it: the game and the tools pick the
#   same scenes from the same pools);
# - 400 random games: every one ends, all four endings and every scene are
#   reached, every page has text and a known picture;
# - a save in the middle of a pool resumes on the same scene.
# Exits 1 on any failure.

const STORY := "res://data/stories/ust_kat.json"
const ENDINGS := ["EK2", "EY2", "EN2", "ET2"]
# [swipe pattern (repeated), every shown node in order]
const PATHS := [
	[["left"], ["U0", "U0b", "U1", "U2", "U3b", "Y2", "Y2b", "Y2a", "S_kerem", "S_kerem_a", "S_kitap", "S_kitap_a", "M0", "M1", "M2s", "N1", "N2b", "S_cekmece", "S_fevziye", "S_fevziye_a", "S_bakkal", "D0", "D1", "DS0", "DS1", "S_kolon", "S_bakkal2", "SON0", "SON", "EY1", "EY2"]],
	[["right"], ["U0", "U0b", "U1", "U2", "U3a", "Y1", "Y1b", "Y1g", "S_kerem", "S_kerem_b", "S_kitap", "S_kitap_c", "M0", "M1", "M2a", "N1", "N2a", "S_odeme", "S_fevziye", "S_fevziye_b", "S_bakkal", "D0", "D1", "DY1", "DY2", "S_hastane", "S_kerem_ev", "S_kerem_ev_c", "SON0", "SON", "ET1", "ET2"]],
	[["left", "left", "right"], ["U0", "U0b", "U1", "U2", "U3b", "Y2", "Y2b", "Y2a", "S_kerem", "S_kerem_b", "S_kitap", "S_kitap_a", "M0", "M1", "M2s", "N1", "N2a", "S_cekmece", "S_fevziye", "S_fevziye_a", "S_bakkal", "D0", "D1", "DS0", "DS1", "S_kolon", "S_kerem_gelir", "SON0", "SON", "EN1", "EN1b", "EN2"]],
	[["right", "right", "left"], ["U0", "U0b", "U1", "U2", "U3a", "Y1", "Y1b", "Y1g", "S_kerem", "S_kerem_a", "S_kitap", "S_kitap_c", "M0", "M1", "M2a", "N1", "N2b", "S_odeme", "S_fevziye", "S_fevziye_b", "S_bakkal", "D0", "D1", "DY1", "DY2", "S_hastane", "S_kerem_ev", "S_kerem_ev_c", "SON0", "SON", "EK1", "EKg", "EK2"]],
	[["right", "left"], ["U0", "U0b", "U1", "U2", "U3a", "Y1", "Y1b", "Y1s", "S_kerem", "S_kerem_b", "S_kitap", "S_kitap_a", "M0", "M1", "M2a", "N1", "N2b", "S_odeme", "S_vitrin", "S_vitrin_b", "S_fevziye", "S_fevziye_a", "D0", "D1", "DS0", "DS2", "S_liste", "S_liste_a", "S_kerem_gelir", "SON0", "SON", "W1", "ET1", "ET2"]],
]

var failures := 0
var checks := 0
var _ran := false
var sm
var gm
var save


func check(cond: bool, what: String) -> void:
	checks += 1
	if not cond:
		failures += 1
		print("FAIL: ", what)


## Plays one game; side_for(i) gives the side of the i-th card. Returns the shown nodes.
func play(side_for: Callable) -> Array:
	sm.start("ust_kat", STORY)
	var shown: Array = []
	var k := 0
	for _step in 400:
		var v: Dictionary = sm.current()
		shown.append(sm.node_id)
		if v["type"] == "ending":
			return shown
		if v["type"] == "card":
			sm.choose(side_for.call(k))
			k += 1
		else:
			sm.advance()
	return shown


func _process(_d: float) -> bool:
	if _ran:
		return true
	_ran = true
	gm = root.get_node("GameManager")
	sm = root.get_node("StoryManager")
	save = root.get_node("SaveManager")
	gm.reset()

	var door: Dictionary = root.get_node("DoorManager").get_door("ust_kat")
	check(door.get("enterable", false) and not door.get("finale", true), "Üst Kat is a door that stands alone (finale: false)")
	check(String(door.get("story", "")) == STORY, "door points at the story")
	check(bool(door.get("sealed", false)), "Üst Kat is sealed")
	check(not root.get_node("DoorManager").get_doors().any(func(d): return d["id"] == "ust_kat"), "a sealed door is not in the corridor")

	# --- the same paths as the Python tools ---------------------------------
	for p: Array in PATHS:
		var pattern: Array = p[0]
		var got := play(func(i: int) -> String: return pattern[i % pattern.size()])
		check(got == p[1], "pattern %s walks the tools' path\n  got  %s\n  want %s" % [pattern, got, p[1]])

	# --- random games ---------------------------------------------------------
	var rng := RandomNumberGenerator.new()
	rng.seed = 12
	var endings := {}
	var seen := {}
	var nodes: Dictionary = sm.story.get("nodes", {})
	var styles := {}
	for run in 400:
		var got := play(func(_i: int) -> String: return "left" if rng.randf() < 0.5 else "right")
		var last: String = got[-1]
		check(last in ENDINGS, "game %d ends (%s)" % [run, last])
		endings[last] = true
		for id: String in got:
			seen[id] = true
			var v: Dictionary = {}
			sm.node_id = id
			v = sm.current()
			if v["type"] in ["text", "card", "interlude"]:
				check(String(v["text"]) != "" or v["type"] == "interlude", "%s has text" % id)
				styles[String(v["art"])] = true
	for e in ENDINGS:
		check(endings.has(e), "ending %s reached" % e)
	for id: String in nodes:
		var t := String(nodes[id].get("type", ""))
		if t != "branch" and t != "pick":
			check(seen.has(id), "node %s reached in random games" % id)
	# every picture is drawn by peek_scene (unknown styles fall back to darkness)
	var src: String = FileAccess.get_file_as_string("res://scripts/peek_scene.gd")
	for st: String in styles:
		check(src.contains('"%s":' % st), "picture %s exists" % st)

	# --- a save in the middle of a pool -----------------------------------------
	sm.start("ust_kat", STORY)
	var guard := 0
	while sm.node_id != "S_kerem" and guard < 50:
		guard += 1
		if sm.current()["type"] == "card":
			sm.choose("left")
		else:
			sm.advance()
	check(sm.node_id == "S_kerem", "reached the Sunday call")
	var took := int(sm.flags.get("_took_H1", 0))
	save.save()
	sm.stop()
	save.load_game()
	check(sm.is_active() and sm.node_id == "S_kerem" and int(sm.flags.get("_took_H1", 0)) == took, "resume inside the pool")
	sm.choose("left")
	sm.advance()
	check(sm.node_id == "S_kitap", "the pool goes on after a reload (%s)" % sm.node_id)

	# --- the life's own flags, as other lives would read them ----------------
	gm.complete_life("ust_kat", sm.own_flags())
	var lf: Dictionary = gm.life_flags["ust_kat"]
	check(lf.get("sormadi", false) and not lf.has("_took_H1"), "pool bookkeeping is not part of the lived life")
	check(not gm.all_lives_completed() and not gm.finale_due(), "a life that stands alone does not bring the corridor's finale")

	sm.stop()
	gm.reset()
	save.new_game()
	print("%d checks, %d failures" % [checks, failures])
	quit(1 if failures > 0 else 0)
	return true
