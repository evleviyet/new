extends SceneTree
# Zindan through the real StoryManager:
#   godot --headless --path . --script res://tools/test_zindan.gd
# - the door appears only once 200 TL has been lived, and stands alone;
# - fixed swipe patterns (on a floor: left = the first open door, right = the
#   way down), for each way the father was that night, walk exactly the paths
#   tools/story_logic.py walks (the lists below were made with it), down to
#   the same result, through new games and a battery that runs out;
# - a new game takes the items back and keeps what the boy learned;
# - 1000 random games over random evenings of 200 TL: every game ends, every
#   scene is reached, every result is reached for each father, every page
#   has text and a known picture;
# - a save in the middle of the fight, or of a new game, resumes the same;
# - Son Mektup's son remembers the game in one line, only if it was played.
# Exits 1 on any failure.

const STORY := "res://data/stories/zindan.json"
const SON := "res://data/stories/son_mektup.json"
const STATES := {
	"harsh": {"father_harsh": true, "stayed_late": true},
	"silent": {"chocolate": true, "returned_goods": true},
	"tender": {"father_tender": true, "c_ran": true, "father_peeked": true, "chocolate": true},
}
# [father, swipe pattern (repeated), result, every shown node in order]
const PATHS := [
	["harsh", ["left", "left"], "yenildi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_yagmur", "Z_yagmur_a", "K1", "K1_oda", "K1_ic", "K1_yuzuk", "K1", "Z_tuccar", "Z_tuccar_h", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_z", "Z_dinlen", "K2", "K2_sandik", "K2_tuzak", "K2", "Z_gozetleme", "Z_goz_a", "K2", "Z_sunak", "Z_sunak_a", "B0", "B0H", "B1", "B1L", "B2", "B2S", "B3", "B3Z", "R_yen", "K", "RT", "R_birak", "E"]],
	["harsh", ["left", "right"], "kil_payi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_yagmur", "Z_yagmur_b", "K1", "K1_oda", "K1", "Z_tuccar", "Z_tuccar_b", "K1", "Z_kopru", "Z_kopru_b", "Z1", "M0", "M0_z", "Z_dinlen", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1R", "B2", "B2S", "B3", "B3H", "R_kil", "K", "E"]],
	["harsh", ["left", "right", "right"], "zafer", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_yagmur", "Z_yagmur_b", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_dinlen", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1R", "B2", "B2R", "B3", "B3A", "R_zafer", "K", "E"]],
	["harsh", ["left", "left", "right", "right", "left"], "zafer", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_yagmur", "Z_yagmur_a", "K1", "Z_kopru", "Z_kopru_b", "Z1", "M0", "M0_z", "Z_dinlen", "K2", "K2_sandik", "K2_tuzak", "K2", "Z_sunak", "Z_sunak_b", "B0", "B0H", "B1", "B1L", "B2", "B2L", "B3", "B3Z", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_b", "Z_buyruk", "Z_buyruk_a", "K1", "K1_oda", "K1_ic", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_a", "Z_yazi", "K2", "K2_sandik", "K2_eski", "K2_kalkan", "K2", "Z_gozetleme", "Z_goz_a", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1G", "B2", "B2L", "B3", "B3Z", "B_kal", "R_zafer", "K", "E"]],
	["harsh", ["left", "left", "right", "right"], "sarj_bitti", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_yagmur", "Z_yagmur_a", "K1", "Z_kopru", "Z_kopru_b", "Z1", "M0", "M0_z", "Z_dinlen", "K2", "K2_sandik", "K2_eski", "K2_kalkan", "K2", "Z_gozetleme", "Z_goz_a", "K2", "Z_sunak", "Z_sunak_b", "B0", "B0H", "B1", "B1L", "B2", "B2L", "B3", "B3H", "B_kal", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_a", "Z_buyruk", "Z_buyruk_a", "K1", "Z_kopru", "Z_kopru_c", "Z1", "M0", "M0_z", "Z_yazi", "K2", "K2_sandik", "K2_eski", "K2_kalkan", "K2", "Z_gozetleme", "Z_goz_c", "K2", "Z_sunak", "Z_sunak_b", "B0", "B0H", "B1", "B1L", "B2", "B2L", "B3", "B3H", "B_kal", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_a", "Z_isimler", "K1", "K1_oda", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_z", "Z_yazi", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1L", "B2", "B2L", "B3", "B3H", "R_yen", "K", "R_son", "E"]],
	["silent", ["left", "left"], "yenildi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_kapi", "Z_kapi_a", "K1", "K1_oda", "K1_ic", "K1_yuzuk", "K1", "Z_tuccar", "Z_tuccar_h", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_z", "Z_isik", "Z_isik_a", "Z_dinlen", "K2", "K2_sandik", "K2_tuzak", "K2", "Z_gozetleme", "Z_goz_a", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1L", "B2", "B2S", "B3", "B3K", "R_yen", "K", "RT", "R_birak", "E"]],
	["silent", ["right", "right"], "kil_payi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_kapi", "Z_kapi_b", "K1", "Z_kopru", "Z_kopru_b", "Z1", "M0", "M0_g", "Z_isik", "Z_isik_b", "Z_dinlen", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1R", "B2", "B2R", "B3", "B3D", "R_kil", "K", "E"]],
	["silent", ["right", "left"], "zafer", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_kapi", "Z_kapi_a", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_isik", "Z_isik_a", "Z_dinlen", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1R", "B2", "B2S", "B3", "B3I", "R_zafer", "K", "E"]],
	["silent", ["left", "right", "right", "right"], "zafer", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_kapi", "Z_kapi_b", "K1", "Z_kopru", "Z_kopru_b", "Z1", "M0", "M0_z", "Z_isik", "Z_isik_b", "Z_dinlen", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1L", "B2", "B2R", "B3", "B3D", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_a", "Z_isimler", "K1", "Z_kopru", "Z_kopru_c", "Z1", "M0", "M0_g", "Z_yazi", "Z_isik", "Z_isik_a", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1R", "B2", "B2L", "B3", "B3I", "R_zafer", "K", "E"]],
	["silent", ["left", "left", "right", "right"], "yenildi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_kapi", "Z_kapi_a", "K1", "Z_kopru", "Z_kopru_b", "Z1", "M0", "M0_z", "Z_isik", "Z_isik_a", "Z_dinlen", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1L", "B2", "B2L", "B3", "B3I", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_a", "Z_isimler", "K1", "K1_oda", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_z", "Z_yazi", "Z_isik", "Z_isik_b", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1L", "B2", "B2R", "B3", "B3D", "R_yen", "K", "RT", "R_birak", "E"]],
	["silent", ["right", "right", "right", "right", "left"], "kil_payi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_kapi", "Z_kapi_b", "K1", "Z_kopru", "Z_kopru_b", "Z1", "M0", "M0_a", "Z_isik", "Z_isik_b", "Z_dinlen", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1R", "B2", "B2L", "B3", "B3D", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_b", "Z_isimler", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_yazi", "Z_isik", "Z_isik_b", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1L", "B2", "B2R", "B3", "B3D", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_b", "Z_harita", "K1", "K1_oda", "K1", "Z_kopru", "Z_kopru_c", "Z1", "M0", "M0_g", "Z_yazi", "Z_isik", "Z_isik_a", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1R", "B2", "B2R", "B3", "B3K", "R_kil", "K", "E"]],
	["silent", ["left", "left", "right", "left", "right"], "sarj_bitti", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_kapi", "Z_kapi_a", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_isik", "Z_isik_a", "Z_dinlen", "K2", "K2_sandik", "K2_eski", "K2_altin", "K2", "Z_sunak", "Z_sunak_a", "B0", "B0A", "B1", "B1L", "B2", "B2R", "B3", "B3K", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_a", "Z_isimler", "K1", "K1_oda", "K1", "Z_tuccar", "Z_tuccar_c", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_yazi", "Z_isik", "Z_isik_a", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1L", "B2", "B2E", "B3", "B3K", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_a", "Z_harita", "K1", "K1_oda", "K1", "Z_tuccar", "Z_tuccar_c", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_yazi", "Z_isik", "Z_isik_a", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1L", "B2", "B2E", "B3", "B3K", "R_yen", "K", "R_son", "E"]],
	["tender", ["left", "left"], "yenildi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_isimler", "K1", "K1_oda", "K1_ic", "K1_yuzuk", "K1", "Z_tuccar", "Z_tuccar_h", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_z", "Z_pelerin", "Z_isik", "Z_isik_a", "K2", "K2_sandik", "K2_tuzak", "K2", "Z_gozetleme", "Z_goz_a", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1L", "B2", "B2S", "B_pel", "B3", "B3K", "R_yen", "K", "RT", "R_birak", "E"]],
	["tender", ["right", "left"], "kil_payi", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_isimler", "K1", "K1_oda", "K1", "Z_tuccar", "Z_tuccar_b", "K1", "Z_kopru", "Z_kopru_c", "Z1", "M0", "M0_a", "Z_pelerin", "Z_isik", "Z_isik_b", "K2", "K2_sandik", "K2_eski", "K2_altin", "K2", "Z_sunak", "Z_sunak_a", "B0", "B0A", "B1", "B1R", "B2", "B2S", "B_pel", "B3", "B3T", "R_kil", "K", "E"]],
	["tender", ["left", "right"], "zafer", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_isimler", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_pelerin", "Z_isik", "Z_isik_a", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1R", "B2", "B2S", "B3", "B3I", "R_zafer", "K", "E"]],
	["tender", ["right", "left", "right", "right"], "zafer", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_b", "Z_isimler", "K1", "K1_oda", "K1", "Z_kopru", "Z_kopru_c", "Z1", "M0", "M0_a", "Z_pelerin", "Z_isik", "Z_isik_b", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1L", "B2", "B2R", "B3", "B3T", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_a", "Z_harita", "K1", "Z_kopru", "Z_kopru_c", "Z1", "M0", "M0_g", "Z_yazi", "Z_pelerin", "Z_isik", "Z_isik_a", "K2", "Z_sunak", "Z_sunak_b", "B0", "B1", "B1R", "B2", "B2L", "B3", "B3I", "R_zafer", "K", "E"]],
	["tender", ["left", "left", "right", "left", "right"], "sarj_bitti", ["G0", "G1", "G2", "Z0", "Z_zirh", "Z_zirh_a", "Z_isimler", "K1", "K1_oda", "K1", "Z_tuccar", "Z_tuccar_b", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_pelerin", "Z_isik", "Z_isik_a", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1L", "B2", "B2R", "B3", "B3K", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_a", "Z_harita", "K1", "K1_oda", "K1", "Z_tuccar", "Z_tuccar_b", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_yazi", "Z_pelerin", "Z_isik", "Z_isik_a", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1L", "B2", "B2R", "B3", "B3K", "R_yen", "K", "RT", "RR", "Z0", "Z_zirh", "Z_zirh_a", "K1", "K1_oda", "K1", "Z_tuccar", "Z_tuccar_b", "K1", "Z_kopru", "Z_kopru_a", "Z1", "M0", "M0_g", "Z_yazi", "Z_pelerin", "Z_isik", "Z_isik_a", "K2", "Z_sunak", "Z_sunak_a", "B0", "B1", "B1L", "B2", "B2R", "B3", "B3K", "R_yen", "K", "R_son", "E"]],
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
	for r in ["zafer", "kil_payi", "sarj_bitti", "yenildi"]:
		if bool(sm.flags.get(r, false)):
			return r
	return ""


## One step: a card takes the side, a floor takes its first open door
## ("left") or its last, the way down ("right"); anything else is tapped.
## Returns true if it was a decision.
func step(side: String) -> bool:
	var v: Dictionary = sm.current()
	if v["type"] == "card":
		sm.choose(side)
		return true
	if v["type"] == "hub" and not (v["options"] as Array).is_empty():
		var opts: Array = v["options"]
		sm.choose_option(int((opts[0] if side == "left" else opts[-1])["index"]))
		return true
	sm.advance()
	return false


## Plays one game; side_for(i) gives the side of the i-th decision. Returns the shown nodes.
func play(side_for: Callable) -> Array:
	sm.start("zindan", STORY)
	var shown: Array = []
	var k := 0
	for _step in 600:
		shown.append(sm.node_id)
		if sm.current()["type"] == "ending":
			return shown
		if step(side_for.call(k)):
			k += 1
	return shown


func go_to(id: String, side: String, guard: int = 300) -> void:
	while sm.node_id != id and sm.current()["type"] != "ending" and guard > 0:
		guard -= 1
		step(side)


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

	# --- a new game: the items go, what was learned stays ---------------------
	live_200(STATES["silent"])
	sm.start("zindan", STORY)
	go_to("K1", "left")
	step("left")                                   # the empty room
	check(sm.node_id == "K1_oda", "the first door of the first floor is the empty room")
	step("left")                                   # go in
	check(sm.node_id == "K1_ic" and String(sm.current()["text"]).contains("sandık"), "a chest in the dark corner")
	step("left")                                   # open it
	check(sm.node_id == "K1_yuzuk" and bool(sm.flags.get("yuzuk", false)), "a ring in the chest")
	sm.advance()
	step("left")                                   # the merchant
	var merchant: Dictionary = sm.current()
	check(String(merchant["left"]) == "Yüzüğü ver, haritayı al.", "with the ring the merchant wants the ring (%s)" % merchant["left"])
	check(String(merchant["text"]).contains("O yüzük"), "the merchant sees the ring")
	step("right")                                  # keep it
	var first_scene := ""
	for k: String in sm.flags:
		if k.begins_with("_seen_Z_") and k not in ["_seen_Z_pelerin", "_seen_Z_isik"]:
			first_scene = k
	go_to("K2", "right")
	step("left")                                   # the chests
	check(sm.node_id == "K2_sandik", "two chests on the second floor")
	step("left")                                   # the shiny one
	check(sm.node_id == "K2_tuzak_y" and not bool(sm.flags.get("yuzuk", true)) and bool(sm.flags.get("yuzuk_yuttu", false)),
		"the shiny chest bites, and takes the ring")
	sm.advance()
	step("left")                                   # the hole
	step("left")                                   # look
	check(bool(sm.flags.get("gordu", false)), "looked through the hole")
	go_to("RT", "left")
	check(sm.node_id == "RT" and bool(sm.flags.get("yenildi", false)), "lost, and the screen offers a new game")
	var record: String = ""
	check(String(sm.current()["text"]).contains("yüzde altı"), "the battery after one game")
	sm.choose("right")
	check(sm.node_id == "RR" and int(sm.flags.get("deneme", 0)) == 1, "a new game (deneme 1)")
	check(not bool(sm.flags.get("yenildi", true)) and int(sm.flags.get("yara", -1)) == 0 and int(sm.flags.get("ust", -1)) == 0,
		"the new game starts unhurt, with no result")
	check(not bool(sm.flags.get("yuzuk_yuttu", true)) and not bool(sm.flags.get("isirildi", true)) and not bool(sm.flags.get("k1_oda", true)),
		"the items and the rooms are back")
	check(bool(sm.flags.get("gordu", false)) and bool(sm.flags.get("bildi_tuzak", false)) and bool(sm.flags.get("bildi_sandik", false)),
		"what the boy learned stays")
	check(first_scene != "" and bool(sm.flags.get(first_scene, false)), "the room of the first game stays seen (%s)" % first_scene)
	sm.advance()
	var gate := String(sm.current()["text"])
	check(sm.node_id == "Z0" and gate.contains("okumadan") and gate.contains("değişmiş"), "the gate knows, without saying so (%s)" % gate)
	go_to("K1", "left", 20)
	var again: Array = sm.history.map(func(h): return h["node"])
	var new_room := ""
	for id: String in ["Z_yagmur", "Z_buyruk", "Z_kapi", "Z_isimler", "Z_harita"]:
		if again.slice(again.rfind("RR")).has(id):
			new_room = id
	check(new_room != "" and "_seen_" + new_room != first_scene, "the new game opens a room the first did not (%s)" % new_room)
	check(String(sm.current()["text"]).contains("karanlık köşesi aklından"), "the floor remembers the dark corner (%s: %s)" % [sm.node_id, sm.current()["text"]])
	step("left")
	check(String(sm.current()["text"]).contains("Nereden bildiğini bilmiyorsun"), "so does the room")
	save.save()
	sm.stop()
	save.load_game()
	check(sm.node_id == "K1_oda" and int(sm.flags.get("deneme", 0)) == 1 and bool(sm.flags.get("gordu", false)), "a new game survives a reload")
	go_to("Z_tuccar", "left")
	step("right")                                  # keep the ring this time: no map
	go_to("Z1", "left")
	check(String(sm.current()["text"]).contains("yüzde beş"), "less battery in the second game")
	go_to("K2_sandik", "left")
	check(String(sm.current()["text"]).contains("kolun sızlıyor"), "the arm remembers the shiny chest")
	go_to("K", "right")
	record = String(sm.current()["text"])
	check(record.contains("kayıt") and record.split("\n").size() >= 3, "the record: what carried you, what cost you, what you left\n%s" % record)

	# --- random games ---------------------------------------------------------
	var rng := RandomNumberGenerator.new()
	rng.seed = 7
	var seen := {}
	var by_father := {}
	var styles := {}
	var nodes: Dictionary = {}
	for run in 1000:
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
		by_father[r] = true
		for id: String in got:
			seen[id] = true
			sm.node_id = id
			var v: Dictionary = sm.current()
			if v["type"] in ["text", "card", "chapter", "hub"]:
				check(String(v["text"]) != "", "%s has text" % id)
			if v["type"] in ["text", "card", "hub"]:
				check(String(v.get("art", "")) != "", "%s has a picture" % id)
				styles[String(v.get("art", ""))] = true
	for fa in ["harsh", "silent", "tender"]:
		for r in ["zafer", "kil_payi", "yenildi"]:
			check(by_father.has("%s/%s" % [fa, r]), "%s father: %s is possible" % [fa, r])
	check(by_father.has("sarj_bitti"), "the battery can run out")
	for id: String in nodes:
		var t := String(nodes[id].get("type", ""))
		if t != "branch" and t != "pick":
			check(seen.has(id), "node %s reached in random games" % id)
	var src: String = FileAccess.get_file_as_string("res://scripts/peek_scene.gd")
	for st: String in styles:
		check(src.contains('"%s":' % st), "picture %s exists" % st)

	# --- a save in the middle of the fight ---------------------------------------
	live_200(STATES["silent"])
	play(func(_i: int) -> String: return "right")
	var expected := result()
	sm.start("zindan", STORY)
	go_to("B2", "right")
	check(sm.node_id == "B2", "reached the second round")
	var yara := int(sm.flags.get("yara", 0))
	var ust := int(sm.flags.get("ust", 0))
	save.save()
	sm.stop()
	save.load_game()
	check(sm.is_active() and sm.node_id == "B2", "resume inside the fight")
	check(int(sm.flags.get("yara", -1)) == yara and int(sm.flags.get("ust", -1)) == ust, "hidden counters survive a reload (%d, %d)" % [yara, ust])
	go_to("E", "right")
	check(result() == expected, "after a reload the fight ends as it would have (%s, %s)" % [result(), expected])

	# --- the lived game, as Son Mektup reads it -----------------------------------
	var own: Dictionary = sm.own_flags()
	check(own.get(expected, false) and not own.has("_took_H1") and own.has("yara"), "Zindan's own flags: the result and the counters, no bookkeeping")
	var lines := {
		"bir hükümdarı yenmişti. Kimseye": {"zafer": true},
		"bir hükümdarı yenmişti; ilk denemede değil": {"zafer": true, "deneme": 2.0},
		"güç bela yenmişti": {"kil_payi": true},
		"O oyunu bir daha açmadı": {"yenildi": true, "deneme": 1.0},
		"telefonun şarjı bitene kadar": {"yenildi": true, "sarj_bitti": true, "deneme": 2.0},
	}
	for want: String in lines:
		gm.life_flags["zindan"] = lines[want]
		sm.start("son_mektup", SON)
		sm.node_id = "o_end"
		check(String(sm.current()["text"]).contains(want), "Son Mektup: %s" % want)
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
