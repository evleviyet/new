extends SceneTree
# K-58 kayıt güvenliği yoklaması. Proje dosyalarına dokunmaz; user:// =
# geçici XDG klasörü. Aynı betik düzeltme öncesi kopyada ve düzeltilmiş
# projede çalışır.
#   MODE=report   [SAVE_AFTER=1]          açılışta yüklenen durum (+ bir kayıt)
#   MODE=hammer   READY=<dosya>           sürekli kayıt (dışarıdan kill -9)
#   MODE=corridor SESSION=0|1 PENDING=0|1 [THEN=quit_in_finale|choose]
#   MODE=timing                           kayıt süresi
var gm; var sm; var save; var dm
var mode := OS.get_environment("MODE")
var out := OS.get_environment("OUT")
var _ran := false
var res := {}

func _process(_d: float) -> bool:
	if _ran: return false
	_ran = true
	gm = root.get_node("GameManager"); sm = root.get_node("StoryManager")
	save = root.get_node("SaveManager"); dm = root.get_node("DoorManager")
	match mode:
		"report": _report()
		"hammer": _hammer(); return false
		"corridor": _corridor(); return false
		"timing": _timing()
	_finish()
	return true

func _finish() -> void:
	var f := FileAccess.open(out, FileAccess.WRITE)
	f.store_string(JSON.stringify(res, "\t"))
	f.close()
	quit(0)

func _state() -> Dictionary:
	return {
		"has_save": save.has_save(),
		"loaded_from": save.get("loaded_from"),
		"notice": save.get("notice"),
		"door_states": gm.door_states.duplicate(true),
		"life_flags": gm.life_flags.duplicate(true),
		"finale_seen": gm.finale_seen,
		"story_active": sm.is_active(),
		"story": sm.to_dict(),
	}

func _report() -> void:
	res["loaded"] = _state()
	if OS.get_environment("SAVE_AFTER") == "1":
		gm.session_started = true
		save.save()   # bir karar, ya da uygulamanın arka plana düşmesi
		res["after_save"] = true

# --- sürekli kayıt: her turda bir sayaç değişir ---------------------------
func _hammer() -> void:
	var f := FileAccess.open(OS.get_environment("READY"), FileAccess.WRITE)
	f.store_string("ready"); f.close()
	var n := 0
	while true:
		gm.get_state("200_tl")["peeks"] = n
		save.save()
		n += 1

# --- koridor: final geliyor mu? -------------------------------------------
var _t := 0.0
var _states: Dictionary = {}
var _phase := 0
func _corridor() -> void:
	gm.session_started = OS.get_environment("SESSION") == "1"
	gm.pending_epilogue = OS.get_environment("PENDING") == "1"
	res["all_lives_completed"] = gm.all_lives_completed()
	res["finale_seen_before"] = gm.finale_seen
	res["story_active_before"] = sm.is_active()
	change_scene_to_file("res://scenes/corridor.tscn")
	process_frame.connect(_tick)

func _tick() -> void:
	var c = current_scene
	_t += 1.0 / 60.0
	if c == null or not c.has_method("_finale"):
		# a life was resumed (story scene): the corridor is not on screen
		if c != null: _states["STORY"] = true
		if _t > 40.0:
			res["states_seen"] = _states.keys()
			res["reached_finale"] = _states.has("FINALE")
			res["final_state"] = "STORY"
			process_frame.disconnect(_tick)
			_finish()
		return
	_states[str(c.State.keys()[c.state])] = true
	if _phase == 0 and _t > 5.0 and c.state == c.State.MENU:
		_phase = 1
		res["menu_continue_visible"] = c.continue_btn.visible
		res["menu_note"] = c.note.text if c.note.modulate.a > 0.0 else ""
		c._on_continue()
	var then := OS.get_environment("THEN")
	if _phase == 1 and c.state == c.State.FINALE and then != "":
		_phase = 2
		_t = 34.0
		if then == "quit_in_finale":
			save._notification(Node.NOTIFICATION_WM_CLOSE_REQUEST)   # uygulama kapanırken
		elif then == "choose":
			c._finale_choice(true)
			_t = 37.0   # jeneriğin ortasında kapanır
	if _t > 40.0:
		res["states_seen"] = _states.keys()
		res["reached_finale"] = _states.has("FINALE")
		res["final_state"] = c.State.keys()[c.state]
		res["finale_seen_after"] = gm.finale_seen
		if _phase == 2:
			save._notification(Node.NOTIFICATION_WM_CLOSE_REQUEST)
		process_frame.disconnect(_tick)
		_finish()

func _timing() -> void:
	gm.session_started = true
	var ts: Array = []
	for i in 300:
		gm.get_state("200_tl")["peeks"] = i
		var t0 := Time.get_ticks_usec()
		save.save()
		ts.append(Time.get_ticks_usec() - t0)
	ts.sort()
	res["median_us"] = ts[ts.size() / 2]
	res["p95_us"] = ts[int(ts.size() * 0.95)]
	res["bytes"] = FileAccess.get_file_as_string("user://save.json").length()
