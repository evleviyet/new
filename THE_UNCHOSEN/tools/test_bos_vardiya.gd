extends SceneTree
# Boş Vardiya in the corridor: the door, the way in, the three doors, the end.
#   godot --headless --path . --script res://tools/test_bos_vardiya.gd
# Exits 1 on any failure.

const ID := "bos_vardiya"
const ORDERS := [["FREN", "EKRAN", "EV"], ["FREN", "EV", "EKRAN"], ["EKRAN", "FREN", "EV"],
	["EKRAN", "EV", "FREN"], ["EV", "FREN", "EKRAN"], ["EV", "EKRAN", "FREN"]]
const DOOR_OF := {"FREN": "a_done", "EKRAN": "b_done", "EV": "c_done"}

var failures := 0
var checks := 0
var _ran := false
var dm
var gm
var sm
var save


func check(cond: bool, what: String) -> void:
	checks += 1
	if not cond:
		failures += 1
		print("FAIL: ", what)


func _process(_d: float) -> bool:
	if _ran:
		return true
	_ran = true
	dm = root.get_node("DoorManager")
	gm = root.get_node("GameManager")
	sm = root.get_node("StoryManager")
	save = root.get_node("SaveManager")
	save.new_game()

	# --- the door: once, enterable, outside the corridor's ending ----------
	var mine: Array = dm.get_doors().filter(func(d): return d["id"] == ID)
	check(mine.size() == 1, "one Boş Vardiya door")
	var door: Dictionary = dm.get_door(ID)
	check(door["enterable"] and not door["finale"], "enterable, not counted for Son Tren")
	check(String(door["title"]) == "Boş Vardiya", "title")
	check(String(door["story"]) == "res://data/stories/bos_vardiya.json", "story file")
	check(String(door["wall"]) == "left" and float(door["z"]) > 4.75 + 0.95 and float(door["z"]) + 0.95 / 2 < 7.4, "free place on the left wall")
	check(String(dm.get_doors()[dm.get_doors().size() - 1]["id"]) == "son_tren", "Son Tren stays the last door")

	# --- six orders: prologue once, doors any order, final last ------------
	var rng := RandomNumberGenerator.new()
	rng.seed = 11
	for order: Array in ORDERS:
		for run in 20:
			_play(order, rng, run == 0)

	# --- saved in the middle of a door, the game comes back to it ----------
	sm.start(ID, door["story"])
	_until(func(): return sm.node_id == "K5~hub", rng)
	sm.choose_option(1)                                  # EKRAN
	_until(func(): return sm.node_id.begins_with("B5"), rng)
	var at := String(sm.node_id)
	save.save()
	sm.stop()
	save.load_game()
	check(sm.is_active() and sm.door_id == ID and sm.node_id == at, "resume inside EKRAN after a reload (%s)" % sm.node_id)
	_until(func(): return sm.node_id == "K5~hub", rng)
	var labels: Array = sm.current()["options"].map(func(o): return o["label"])
	check(labels == ["FREN", "EV"], "after the reload EKRAN is lived and gone (%s)" % [labels])
	sm.stop()

	# --- the corridor: Boş Vardiya does not touch 0.4's corridor ----------
	save.new_game()
	gm.complete_life(ID, {"a_done": true})
	check(bool(gm.get_state(ID)["completed"]), "Boş Vardiya marked lived (its door will not open again)")
	check(not gm.any_story_completed(), "the other doors do not turn to their 'after' (only 0.4's lives do that)")
	check(not gm.all_lives_completed(), "Son Tren does not open for Boş Vardiya alone")
	for d: Dictionary in dm.get_doors():
		if d["id"] != ID and String(d.get("moment_after", "")) != "":
			pass
	gm.complete_life("200_tl", {})
	check(gm.any_story_completed(), "a 0.4 life still turns the doors to 'after'")
	gm.complete_life("son_mektup", {})
	check(not gm.all_lives_completed(), "two of 0.4 lived: not yet")
	gm.complete_life("yanlis_kapi", {})
	check(gm.all_lives_completed(), "the three of 0.4 lived: Son Tren opens, as in 0.4")
	save.new_game()
	gm.complete_life("200_tl", {})
	gm.complete_life("son_mektup", {})
	gm.complete_life("yanlis_kapi", {})
	check(gm.all_lives_completed(), "without Boş Vardiya the finale still opens (it is not required)")
	save.new_game()

	print("%d checks, %d failures" % [checks, failures])
	quit(1 if failures > 0 else 0)
	return true


## Step the story with random choices until cond() holds (or it ends).
func _until(cond: Callable, rng: RandomNumberGenerator) -> void:
	for i in 2000:
		if cond.call():
			return
		var v: Dictionary = sm.current()
		match String(v.get("type", "")):
			"card":
				sm.choose("left" if rng.randf() < 0.5 else "right")
			"hub":
				if v["options"].is_empty():
					sm.advance()
				else:
					sm.choose_option(int(v["options"][0]["index"]))
			"ending", "":
				return
			_:
				sm.advance()


func _play(order: Array, rng: RandomNumberGenerator, verbose: bool) -> void:
	save.new_game()
	var door: Dictionary = dm.get_door(ID)
	gm.enter_life(ID)
	check(bool(gm.get_state(ID)["entered"]) and sm.door_id == ID, "entering starts the life")
	check(sm.node_id == "P0", "the life begins with the prologue (%s)" % sm.node_id)
	var visits := {}
	var picks: Array = []
	var hub_offers: Array = []
	var ending := false
	for step in 3000:
		var nid := String(sm.node_id)
		visits[nid] = int(visits.get(nid, 0)) + 1
		var v: Dictionary = sm.current()
		if v.is_empty():
			check(false, "empty node %s" % nid)
			break
		if nid == "F0":
			for k in DOOR_OF.values():
				check(bool(sm.flags.get(k, false)), "Son Perşembe only after all three (%s missing)" % k)
		match String(v["type"]):
			"ending":
				ending = true
				break
			"card":
				sm.choose("left" if rng.randf() < 0.5 else "right")
			"hub":
				var labels: Array = v["options"].map(func(o): return o["label"])
				hub_offers.append(labels)
				if labels.is_empty():
					sm.advance()
					continue
				var want: String = order[picks.size()]
				check(want in labels, "door %s open when it is its turn" % want)
				for lived: String in picks:
					check(not lived in labels, "a lived door is not offered again (%s)" % lived)
					# and choosing it anyway does nothing
					var before := String(sm.node_id)
					var idx := ["FREN", "EKRAN", "EV"].find(lived)
					sm.choose_option(idx)
					check(String(sm.node_id) == before, "a lived door cannot be chosen (%s)" % lived)
				var opt: Dictionary = v["options"].filter(func(o): return o["label"] == want)[0]
				picks.append(want)
				sm.choose_option(int(opt["index"]))
			_:
				sm.advance()
	check(ending, "order %s ends" % [order])
	check(picks == order, "doors lived in the chosen order %s (%s)" % [order, picks])
	for nid in ["P0", "P1", "P9", "K0", "K4", "K5", "F0", "F5"]:
		check(int(visits.get(nid, 0)) == 1, "%s seen exactly once (%d) in %s" % [nid, int(visits.get(nid, 0)), order])
	check(int(visits.get("K5~hub", 0)) == 4, "the crossing: three choices and the way to the final (%d)" % int(visits.get("K5~hub", 0)))
	check(hub_offers.size() == 4 and hub_offers[0].size() == 3 and hub_offers[1].size() == 2 and hub_offers[2].size() == 1 and hub_offers[3].is_empty(),
		"the crossing offers 3, 2, 1, then no door (%s)" % [hub_offers])
	# leaving the life the way the story scene does
	var own: Dictionary = sm.own_flags()
	sm.stop()
	gm.complete_life(ID, own)
	check(bool(gm.get_state(ID)["completed"]), "the life is lived")
	check(bool(gm.life_flags[ID].get("a_done", false)) and bool(gm.life_flags[ID].get("c_done", false)), "its flags are kept")
	check(not gm.all_lives_completed(), "Son Tren is not opened by Boş Vardiya")
	if verbose:
		print("order %s: %d screens, crossing %s" % [order, visits.values().reduce(func(a, b): return a + b, 0), hub_offers])
