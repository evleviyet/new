extends SceneTree
# Gece: mevcut motorun (v1) davranışını yoklar. Oyun dosyalarına dokunmaz;
# yalnızca XDG_DATA_HOME altındaki geçici user:// klasörünü kullanır.
#   MODE=report|corridor|replay|history  OUT=<json çıktısı>
var gm; var sm; var save; var dm
var rng := RandomNumberGenerator.new()
var mode := OS.get_environment("MODE")
var out := OS.get_environment("OUT")
var _ran := false
var res := {}
var fails: Array = []

func _process(_d: float) -> bool:
	if _ran: return false
	_ran = true
	gm = root.get_node("GameManager"); sm = root.get_node("StoryManager")
	save = root.get_node("SaveManager"); dm = root.get_node("DoorManager")
	rng.seed = int(OS.get_environment("SEED")) if OS.get_environment("SEED") != "" else 11
	match mode:
		"report": _report()
		"corridor": _corridor(); return false
		"replay": _replay()
		"history": _history()
		"build": _build()
		"timing": _timing()
		"nest": _nest()
		"proto": _proto()
		"hammer": _hammer(); return false
	_finish_out()
	return true

func _finish_out() -> void:
	res["fails"] = fails
	var f := FileAccess.open(out, FileAccess.WRITE)
	f.store_string(JSON.stringify(res, "\t"))
	f.close()
	quit(0 if fails.is_empty() else 1)

func check(name: String, ok: bool, info: Variant = null) -> void:
	res[name] = ok if info == null else {"ok": ok, "info": info}
	if not ok: fails.append(name)

# --- 1. what the game sees after loading whatever save.json holds ---------
func _report() -> void:
	res["has_save"] = save.has_save()
	res["door_states"] = gm.door_states
	res["life_flags_keys"] = gm.life_flags.keys()
	res["story_active"] = sm.is_active()
	res["story_door"] = sm.door_id
	res["story_node"] = sm.node_id
	res["finale_seen"] = gm.finale_seen
	res["pending_epilogue"] = gm.pending_epilogue
	if OS.get_environment("SAVE_AFTER") == "1":
		gm.session_started = true
		save.save()   # what any decision / app pause does next
		res["saved_after"] = true

# --- 2. the corridor after a reload: does the finale still come? ---------
var _scene_t := 0.0
var _states: Dictionary = {}
var _phase := 0
func _corridor() -> void:
	gm.session_started = OS.get_environment("SESSION") == "1"
	gm.pending_epilogue = OS.get_environment("PENDING") == "1"
	res["all_lives_completed"] = gm.all_lives_completed()
	res["finale_seen_before"] = gm.finale_seen
	change_scene_to_file("res://scenes/corridor.tscn")
	process_frame.connect(_tick)

func _tick() -> void:
	var c = current_scene
	if c == null or not c.has_method("_finale"): return
	_scene_t += 1.0 / 60.0
	_states[str(c.state)] = true
	if _phase == 0 and _scene_t > 5.0 and c.state == c.State.MENU:
		_phase = 1
		c._on_continue()
	if _scene_t > 40.0:
		res["states_seen"] = _states.keys()
		res["reached_finale"] = _states.has(str(c.State.FINALE))
		res["final_state"] = c.state
		process_frame.disconnect(_tick)
		_finish_out()

# --- 3. one life lived twice: is the first record kept? -----------------
func _play(id: String, choices_seed: int) -> Dictionary:
	rng.seed = choices_seed
	gm.get_state(id)["entered"] = true
	sm.start(id, dm.get_door(id)["story"])
	for i in 4000:
		var v: Dictionary = sm.current()
		var t := String(v.get("type", ""))
		if t == "ending": break
		if t == "card": sm.choose("left" if rng.randf() < 0.5 else "right")
		elif t == "hub":
			var o: Array = v["options"]
			if o.is_empty(): sm.advance()
			else: sm.choose_option(int(o[rng.randi() % o.size()]["index"]))
		else: sm.advance()
	var flags: Dictionary = sm.own_flags()
	var hist: Array = sm.history.duplicate(true)
	var ending := String(sm.node_id)
	sm.stop(); gm.complete_life(id, flags)
	return {"flags": flags, "history": hist, "ending": ending}

func _replay() -> void:
	save.new_game()
	var a := _play("200_tl", 1)
	var b := _play("200_tl", 99)
	var differ: bool = a["flags"] != b["flags"] or a["ending"] != b["ending"]
	res["first_ending"] = a["ending"]; res["second_ending"] = b["ending"]
	check("iki_oyun_farkli", differ)
	check("ikinci_tamamlama_ilkini_ezer", gm.life_flags["200_tl"] == b["flags"] and gm.life_flags["200_tl"] != a["flags"],
		"life_flags['200_tl'] yalnızca son oyunu tutuyor")
	var stored: Variant = JSON.parse_string(FileAccess.get_file_as_string("user://save.json"))
	check("kayitta_ilk_oyunun_izi_yok", not JSON.stringify(stored).contains(JSON.stringify(a["history"])),
		"history tamamlanınca silinir; ilk oyunun karar dizisi kayıtta yok")
	# 0.4 içi aktarım ve BV'nin 0.4 bayraklarını görmesi
	_play("son_mektup", 3)
	sm.start("yanlis_kapi", dm.get_door("yanlis_kapi")["story"])
	var inh: Array = sm.flags.keys().filter(func(k): return String(k).contains(":"))
	check("04_hikaye_diger_04_bayraklarini_okur", inh.has("200_tl:lived") and inh.has("son_mektup:lived"), inh.size())
	sm.stop()
	_play("bos_vardiya", 5)
	sm.start("yanlis_kapi", dm.get_door("yanlis_kapi")["story"])
	var bvk: Array = sm.flags.keys().filter(func(k): return String(k).begins_with("bos_vardiya:"))
	res["bv_bayraklari_04e_akar"] = bvk.size()
	check("bv_bayraklari_04_hikayeye_kopyalanir_(V-42_ile_celisir)", bvk.size() > 0, bvk.size())
	sm.stop()
	sm.start("bos_vardiya", dm.get_door("bos_vardiya")["story"])
	var into_bv: Array = sm.flags.keys().filter(func(k): return String(k).begins_with("200_tl:"))
	check("04_bayraklari_bv_ye_akar", into_bv.size() > 0, into_bv.size())
	sm.stop()

# --- 4. history determinism and branching from a decision point -----------
## Replaying a stored history from the start must reach the same node with
## the same flags at every step; choosing the other side at a card must give
## a valid, different run. This is what v2's "Hatırla" and "buradan yeniden"
## would rely on.
func _apply_step(h: Dictionary) -> void:
	var c := String(h["choice"])
	if c == "left" or c == "right": sm.choose(c)
	elif c.begins_with("hub:"): sm.choose_option(int(c.substr(4)))
	else: sm.advance()

func _history() -> void:
	save.new_game()
	var stories := ["200_tl", "son_mektup", "yanlis_kapi", "bos_vardiya"]
	var runs := int(OS.get_environment("RUNS")) if OS.get_environment("RUNS") != "" else 40
	var total := 0; var mism := 0; var branched := 0; var branch_ok := 0; var branch_diff := 0
	for id: String in stories:
		for r in runs:
			var a := _play(id, 1000 + r)
			gm.door_states.clear(); gm.life_flags.clear()
			# replay
			sm.start(id, dm.get_door(id)["story"])
			var ok := true
			for h: Dictionary in a["history"]:
				if sm.node_id != String(h["node"]): ok = false; break
				_apply_step(h)
			ok = ok and sm.node_id == a["ending"] and sm.own_flags() == a["flags"]
			total += 1
			if not ok: mism += 1
			sm.stop()
			# branch: replay up to a random card, take the other side, play on
			var cards: Array = []
			for i in a["history"].size():
				if String(a["history"][i]["choice"]) in ["left", "right"]: cards.append(i)
			if cards.is_empty(): continue
			var k: int = cards[rng.randi() % cards.size()]
			sm.start(id, dm.get_door(id)["story"])
			for i in k: _apply_step(a["history"][i])
			var other := "right" if String(a["history"][k]["choice"]) == "left" else "left"
			sm.choose(other)
			branched += 1
			var steps := 0
			while steps < 4000 and String(sm.current().get("type", "")) != "ending":
				var v: Dictionary = sm.current()
				var t := String(v.get("type", ""))
				if t == "card": sm.choose("left" if rng.randf() < 0.5 else "right")
				elif t == "hub":
					var o: Array = v["options"]
					if o.is_empty(): sm.advance()
					else: sm.choose_option(int(o[rng.randi() % o.size()]["index"]))
				else: sm.advance()
				steps += 1
			if String(sm.current().get("type", "")) == "ending": branch_ok += 1
			if sm.history.size() != a["history"].size() or sm.own_flags() != a["flags"]: branch_diff += 1
			sm.stop()
	res["replays"] = total; res["replay_mismatch"] = mism
	res["branches"] = branched; res["branch_reached_ending"] = branch_ok; res["branch_differs"] = branch_diff
	check("gecmis_yeniden_oynatma_birebir", mism == 0, "%d/%d" % [total - mism, total])
	check("karar_noktasindan_dallanma_sona_ulasir", branch_ok == branched, "%d/%d" % [branch_ok, branched])

# --- 5. build v1 saves for the migration tests ---------------------------
func _build() -> void:
	save.new_game()
	var what := OS.get_environment("BUILD")
	for part in what.split(",", false):
		var p := part.split("@")
		var id := p[0]; var sd := int(p[1]) if p.size() > 1 else 1
		if id == "MID":
			var mid := p[2] if p.size() > 2 else "200_tl"
			rng.seed = sd
			gm.get_state(mid)["entered"] = true
			sm.start(mid, dm.get_door(mid)["story"])
			for i in int(p[3]) if p.size() > 3 else 15:
				var v: Dictionary = sm.current(); var t := String(v.get("type", ""))
				if t == "ending": break
				if t == "card": sm.choose("left" if rng.randf() < 0.5 else "right")
				elif t == "hub":
					var o: Array = v["options"]
					if o.is_empty(): sm.advance()
					else: sm.choose_option(int(o[rng.randi() % o.size()]["index"]))
				else: sm.advance()
		elif id == "FINALE":
			gm.finale_seen = true
		else:
			_play(id, sd)
	gm.session_started = true
	save.save()
	res["built"] = what

# --- 6. kill -9 while saving: is save.json ever left half-written? ------
func _hammer() -> void:
	var f := FileAccess.open(OS.get_environment("READY"), FileAccess.WRITE)
	f.store_string("ready"); f.close()
	gm.session_started = true
	var n := 0
	while true:
		gm.get_state("200_tl")["peeks"] = n
		save.save()
		n += 1

func _timing() -> void:
	gm.session_started = true
	var data := {"version": 1, "game": gm.to_dict(), "story": sm.to_dict()}
	var n := 300
	var t0 := Time.get_ticks_usec()
	for i in n: save.save()
	var t1 := Time.get_ticks_usec()
	for i in n: var _s := JSON.stringify(data, "\t")
	var t2 := Time.get_ticks_usec()
	res["save_us"] = (t1 - t0) / n
	res["stringify_us"] = (t2 - t1) / n
	res["bytes"] = JSON.stringify(data, "\t").length()
	res["story"] = sm.door_id
	res["history"] = sm.history.size()

# --- 7. a 0.4 story inside a BV run, with today's single StoryManager ----
func _step_random() -> void:
	var v: Dictionary = sm.current(); var t := String(v.get("type", ""))
	if t == "card": sm.choose("left" if rng.randf() < 0.5 else "right")
	elif t == "hub":
		var o: Array = v["options"]
		var pick := -1
		for x: Dictionary in o:
			if String(x["label"]) == "EKRAN": pick = int(x["index"])
		if pick < 0 and not o.is_empty(): pick = int(o[0]["index"])
		if pick < 0: sm.advance()
		else: sm.choose_option(pick)
	else: sm.advance()

func _nest() -> void:
	save.new_game()
	_play("200_tl", 1)   # played earlier in the player's corridor (profile level)
	var corridor_flags: Dictionary = gm.life_flags["200_tl"].duplicate(true)
	sm.start("bos_vardiya", dm.get_door("bos_vardiya")["story"])
	var guard := 0
	while not String(sm.node_id).begins_with("B13") and guard < 3000:
		_step_random(); guard += 1
	res["outer_at"] = sm.node_id
	var snap: Dictionary = sm.to_dict().duplicate(true)
	var snap_text := JSON.stringify(snap)
	# inner story: today StoryManager.start reads GameManager.life_flags (global)
	sm.start("yanlis_kapi", dm.get_door("yanlis_kapi")["story"])
	var inh: Array = sm.flags.keys().filter(func(k): return String(k).begins_with("200_tl:"))
	check("ic_hikaye_profil_duzeyi_200tl_okur_(K-49_ile_celisir)", inh.size() > 0, inh.size())
	_step_random(); _step_random()   # first inner screens: each one saves
	var outer_saved := JSON.parse_string(FileAccess.get_file_as_string("user://save.json")) as Dictionary
	check("ic_hikaye_basinda_dis_oturum_kayittan_duser", String(outer_saved["story"].get("door_id", "")) != "bos_vardiya",
		"save.json tek oturum tutar: " + String(outer_saved["story"].get("door_id", "")))
	while String(sm.current().get("type", "")) != "ending": _step_random()
	var inner_flags: Dictionary = sm.own_flags()
	sm.stop()
	gm.complete_life("yanlis_kapi", inner_flags)
	check("ic_hikaye_tamamlanmasi_koridor_kapisini_kapatir", bool(gm.get_state("yanlis_kapi")["completed"]))
	# back to the outer session
	sm.from_dict(snap)
	var back: Dictionary = sm.to_dict()
	check("dis_oturum_dugumu_geri_gelir", back["node_id"] == snap["node_id"])
	check("dis_oturum_gecmisi_geri_gelir", JSON.stringify(back["history"]) == JSON.stringify(snap["history"]))
	var extra: Array = []
	for k in back["flags"]:
		if not snap["flags"].has(k): extra.append(k)
	res["outer_extra_flags"] = extra
	check("dis_oturum_bayraklari_birebir_geri_gelir", extra.is_empty(), extra)
	while String(sm.current().get("type", "")) != "ending" and guard < 6000:
		_step_random(); guard += 1
	check("dis_hikaye_sona_ulasir", String(sm.current().get("type", "")) == "ending", sm.node_id)
	res["corridor_200tl_flags"] = corridor_flags.size()
	res["snap_len"] = snap_text.length()

# --- 8. the prototype tree story through today's engine --------------------
func _proto() -> void:
	save.new_game()
	var path := OS.get_environment("STORY")
	var runs := int(OS.get_environment("RUNS"))
	var out_runs: Array = []
	for r in runs:
		rng.seed = 5000 + r
		sm.start("bos_vardiya", path)
		var screens := 0
		var reached: Array = []
		while String(sm.current().get("type", "")) != "ending" and screens < 3000:
			reached.append(sm.node_id)
			var v: Dictionary = sm.current(); var t := String(v.get("type", ""))
			if t == "card": sm.choose("left" if rng.randf() < 0.5 else "right")
			else: sm.advance()
			screens += 1
		var log: Array = []
		for h: Dictionary in sm.history:
			if String(h["choice"]) in ["left", "right"]: log.append([h["node"], h["choice"]])
		out_runs.append({"log": log, "flags": sm.own_flags(), "end": sm.node_id, "screens": screens + 1, "b1": reached.has("B1")})
		sm.stop()
	res["runs"] = out_runs
