extends SceneTree
# Zindan through the real StoryManager:
#   godot --headless --path . --script res://tools/test_zindan.gd
# - the door appears only once 200 TL has been lived, and stands alone;
# - fixed swipe patterns, for each way the father was that night, walk
#   exactly the paths tools/story_logic.py walks (the lists below were made
#   with it), down to the same result;
# - 600 random games over random evenings of 200 TL: every game ends, every
#   scene is reached, every result is reached for each father, every page
#   has text and a known picture;
# - a save in the middle of the fight resumes with the same hidden counters;
# - Son Mektup's son remembers the game in one line, only if it was played.
# Exits 1 on any failure.

const STORY := "res://data/stories/zindan.json"
const SON := "res://data/stories/son_mektup.json"
const STATES := {
	"harsh": {"father_harsh": true, "stayed_late": true},
	"silent": {"chocolate": true, "returned_goods": true},
	"tender": {"father_tender": true, "c_ran": true, "father_peeked": true, "chocolate": true},
}
const PATHS := [
	["harsh", ["left"], "yenildi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_yagmur", "Z_yagmur_a", "Z_buyruk", "Z_buyruk_a", "Z_kopru", "Z_kopru_a", "Z1", "Z_tuccar", "Z_tuccar_a", "M0", "M0_z", "Z_gozetleme", "Z_goz_a", "Z_dinlen", "Z_sunak", "Z_sunak_a", "B0", "B0H", "B1", "B1L", "B2", "B2S", "B3", "B3Z", "R_yen", "E"]],
	["harsh", ["right"], "kil_payi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_yagmur", "Z_yagmur_b", "Z_buyruk", "Z_buyruk_b", "Z_kopru", "Z_kopru_b", "Z1", "Z_tuccar", "Z_tuccar_b", "M0", "M0_g", "Z_gozetleme", "Z_goz_b", "Z_dinlen", "Z_sunak", "Z_sunak_b", "B0", "B0H", "B1", "B1R", "B2", "B2R", "B3", "B3H", "R_kil", "E"]],
	["harsh", ["right", "left"], "kil_payi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_yagmur", "Z_yagmur_a", "Z_buyruk", "Z_buyruk_b", "Z_kopru", "Z_kopru_a", "Z1", "Z_tuccar", "Z_tuccar_b", "M0", "M0_a", "Z_gozetleme", "Z_goz_b", "Z_dinlen", "Z_sunak", "Z_sunak_a", "B0", "B0H", "B1", "B1R", "B2", "B2S", "B3", "B3H", "R_kil", "E"]],
	["silent", ["left"], "yenildi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_kapi", "Z_kapi_a", "Z_isimler", "Z_kopru", "Z_kopru_a", "Z1", "Z_tuccar", "Z_tuccar_a", "M0", "M0_z", "Z_isik", "Z_isik_a", "Z_gozetleme", "Z_goz_a", "Z_sunak", "Z_sunak_a", "B0", "B0H", "B1", "B1L", "B2", "B2S", "B3", "B3K", "R_yen", "E"]],
	["silent", ["right"], "zafer", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_kapi", "Z_kapi_b", "Z_isimler", "Z_kopru", "Z_kopru_b", "Z1", "Z_tuccar", "Z_tuccar_c", "M0", "M0_g", "Z_isik", "Z_isik_b", "Z_gozetleme", "Z_goz_b", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1R", "B2", "B2E", "B3", "B3D", "R_zafer", "E"]],
	["silent", ["right", "left"], "kil_payi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_kapi", "Z_kapi_a", "Z_isimler", "Z_kopru", "Z_kopru_b", "Z1", "Z_tuccar", "Z_tuccar_a", "M0", "M0_g", "Z_isik", "Z_isik_a", "Z_gozetleme", "Z_goz_b", "Z_sunak", "Z_sunak_a", "B0", "B0H", "B1", "B1R", "B2", "B2S", "B3", "B3I", "R_kil", "E"]],
	["tender", ["left"], "yenildi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_isimler", "Z_harita", "Z_kopru", "Z_kopru_a", "Z1", "Z_tuccar", "Z_tuccar_a", "M0", "M0_z", "Z_pelerin", "Z_isik", "Z_isik_a", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1L", "B2", "B2S", "B3", "B3K", "R_yen", "E"]],
	["tender", ["right"], "zafer", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_isimler", "Z_harita", "Z_kopru", "Z_kopru_c", "Z1", "Z_tuccar", "Z_tuccar_b", "M0", "M0_g", "Z_pelerin", "Z_isik", "Z_isik_b", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1R", "B2", "B2R", "B3", "B3T", "R_zafer", "E"]],
	["tender", ["right", "left"], "kil_payi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_isimler", "Z_harita", "Z_kopru", "Z_kopru_a", "Z1", "Z_tuccar", "Z_tuccar_b", "M0", "M0_a", "Z_pelerin", "Z_isik", "Z_isik_b", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1R", "B2", "B2S", "B_pel", "B3", "B3T", "R_kil", "E"]],
]

var failures := 0
var checks := 0
var _ran := false
var sm
var gm
var dm
var save


func check(cond: bool, what: String) -> void:
	checks += 1
	if not cond:
		failures += 1
		print("FAIL: ", what)


## 200 TL lived with these flags (and nothing else).
func live_200(flags: Dictionary) -> void:
	gm.reset()
	gm.get_state("200_tl")["completed"] = true
	gm.life_flags["200_tl"] = flags.duplicate()


func result() -> String:
	for r in ["zafer", "kil_payi", "yenildi"]:
		if bool(sm.flags.get(r, false)):
			return r
	return ""


## Plays one game; side_for(i) gives the side of the i-th card. Returns the shown nodes.
func play(side_for: Callable) -> Array:
	sm.start("zindan", STORY)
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
	dm = root.get_node("DoorManager")
	save = root.get_node("SaveManager")
	gm.reset()

	# --- the door -------------------------------------------------------------
	var door: Dictionary = dm.get_door("zindan")
	check(door.get("enterable", false) and not door.get("finale", true), "Zindan stands alone (finale: false)")
	check(String(door.get("story", "")) == STORY and String(door.get("appears_after", "")) == "200_tl", "door data")
	var ids := func() -> Array: return dm.get_doors().map(func(d): return d["id"])
	check(not ids.call().has("zindan"), "no Zindan door before 200 TL is lived")
	live_200({"father_harsh": true})
	check(ids.call().has("zindan"), "the door appears once 200 TL is lived")
	check(ids.call()[-1] == "son_tren", "Son Tren is still the last door")
	check(not ids.call().has("ust_kat"), "Üst Kat stays sealed")
	gm.get_state("son_mektup")["completed"] = true
	gm.get_state("yanlis_kapi")["completed"] = true
	check(gm.all_lives_completed(), "the three lives of 0.4 still bring the finale, Zindan or not")

	# --- the same paths as the Python tools ---------------------------------
	for p: Array in PATHS:
		live_200(STATES[p[0]])
		var pattern: Array = p[1]
		var got := play(func(i: int) -> String: return pattern[i % pattern.size()])
		check(got == p[3], "%s %s walks the tools' path\n  got  %s\n  want %s" % [p[0], pattern, got, p[3]])
		check(result() == p[2], "%s %s ends in %s (%s)" % [p[0], pattern, p[2], result()])

	# --- random games ---------------------------------------------------------
	var rng := RandomNumberGenerator.new()
	rng.seed = 7
	var seen := {}
	var by_father := {}
	var styles := {}
	var nodes: Dictionary = {}
	for run in 600:
		var fa: String = ["harsh", "silent", "tender"][run % 3]
		var f := {"father_harsh": fa == "harsh", "father_tender": fa == "tender"}
		for k in ["chocolate", "returned_goods", "c_ran", "stayed_late", "father_peeked"]:
			f[k] = rng.randf() < 0.5
		live_200(f)
		var got := play(func(_i: int) -> String: return "left" if rng.randf() < 0.5 else "right")
		nodes = sm.story.get("nodes", {})
		check(got[-1] == "E", "game %d ends (%s)" % [run, got[-1]])
		var r := result()
		check(r != "", "game %d has a result" % run)
		by_father["%s/%s" % [fa, r]] = true
		for id: String in got:
			seen[id] = true
			sm.node_id = id
			var v: Dictionary = sm.current()
			if v["type"] in ["text", "card", "chapter"]:
				check(String(v["text"]) != "", "%s has text" % id)
			if v["type"] in ["text", "card"]:
				check(String(v.get("art", "")) != "", "%s has a picture" % id)
				styles[String(v.get("art", ""))] = true
	for fa in ["harsh", "silent", "tender"]:
		for r in ["zafer", "kil_payi", "yenildi"]:
			check(by_father.has("%s/%s" % [fa, r]), "%s father: %s is possible" % [fa, r])
	for id: String in nodes:
		var t := String(nodes[id].get("type", ""))
		if t != "branch" and t != "pick":
			check(seen.has(id), "node %s reached in random games" % id)
	var src: String = FileAccess.get_file_as_string("res://scripts/peek_scene.gd")
	for st: String in styles:
		check(src.contains('"%s":' % st), "picture %s exists" % st)

	# --- a save in the middle of the fight ---------------------------------------
	live_200(STATES["silent"])
	sm.start("zindan", STORY)
	var guard := 0
	while sm.node_id != "B2" and guard < 80:
		guard += 1
		if sm.current()["type"] == "card":
			sm.choose("right")
		else:
			sm.advance()
	check(sm.node_id == "B2", "reached the second round")
	var yara := int(sm.flags.get("yara", 0))
	var ust := int(sm.flags.get("ust", 0))
	save.save()
	sm.stop()
	save.load_game()
	check(sm.is_active() and sm.node_id == "B2", "resume inside the fight")
	check(int(sm.flags.get("yara", -1)) == yara and int(sm.flags.get("ust", -1)) == ust, "hidden counters survive a reload (%d, %d)" % [yara, ust])
	guard = 0
	while sm.current()["type"] != "ending" and guard < 40:
		guard += 1
		if sm.current()["type"] == "card":
			sm.choose("right")
		else:
			sm.advance()
	check(result() == "zafer", "after a reload the fight ends as it would have (%s)" % result())

	# --- the lived game, as Son Mektup reads it -----------------------------------
	var own: Dictionary = sm.own_flags()
	check(own.get("zafer", false) and not own.has("_took_H1") and own.has("yara"), "Zindan's own flags: the result and the counters, no bookkeeping")
	gm.complete_life("zindan", own)
	sm.start("son_mektup", SON)
	sm.node_id = "o_end"
	check(String(sm.current()["text"]).contains("bir hükümdarı yenmişti"), "the son remembers the game he won")
	gm.life_flags["zindan"] = {"yenildi": true}
	sm.start("son_mektup", SON)
	sm.node_id = "o_end"
	check(String(sm.current()["text"]).contains("O oyunu bir daha açmadı"), "the son remembers the game he lost")
	gm.life_flags.erase("zindan")
	sm.start("son_mektup", SON)
	sm.node_id = "o_end"
	check(String(sm.current()["text"]) == "Eve giden yokuş. Bir pencerede ışık var. Senin pencerende değil.", "without Zindan, Son Mektup is unchanged")

	sm.stop()
	gm.reset()
	save.new_game()
	print("%d checks, %d failures" % [checks, failures])
	quit(1 if failures > 0 else 0)
	return true
