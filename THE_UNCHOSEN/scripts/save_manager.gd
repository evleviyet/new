extends Node
## Local save: one JSON file in user://. Written after every decision, so
## closing the app never loses a choice. Settings live in their own file and
## survive a new game.
##
## 0.5.x (K-58): a save is never half-written and never silently lost.
##   write: the text is built first, written to save.tmp, flushed and read
##          back; the old save.json is COPIED to save.bak; then save.tmp is
##          renamed over save.json. save.json is never empty or missing.
##   load:  save.json, else save.tmp, else save.bak. A file that cannot be
##          read is not deleted: it is moved aside as save.broken.<time>.json
##          and the player is told.

const SAVE_PATH := "user://save.json"
const TMP_PATH := "user://save.tmp"
const BAK_PATH := "user://save.bak"
const SETTINGS_PATH := "user://settings.json"
const VERSION := 1

## What load_game() had to do, told once in the corridor ("" = nothing).
var notice := ""
var notice_sub := ""
## Which file the progress came from ("" = none, new game).
var loaded_from := ""
var _has_save := false


func _ready() -> void:
	load_settings()
	load_game()


func _notification(what: int) -> void:
	if what in [NOTIFICATION_APPLICATION_PAUSED, NOTIFICATION_WM_CLOSE_REQUEST, NOTIFICATION_APPLICATION_FOCUS_OUT]:
		if GameManager.session_started:
			save()


## There is progress to continue (a readable save was loaded or written).
func has_save() -> bool:
	return _has_save


func save() -> void:
	var data := {
		"version": VERSION,
		"game": GameManager.to_dict(),
		"story": StoryManager.to_dict(),
	}
	if _write_atomic(SAVE_PATH, JSON.stringify(data, "\t"), BAK_PATH):
		_has_save = true


func load_game() -> void:
	notice = ""
	notice_sub = ""
	loaded_from = ""
	_has_save = false
	var broken := 0
	# a readable save.tmp is newer than save.bak: it is only left behind when
	# the app stopped after writing it, before it replaced save.json
	for path: String in [SAVE_PATH, TMP_PATH, BAK_PATH]:
		if not FileAccess.file_exists(path):
			continue
		var data := _read_save(path)
		if data.is_empty():
			# unreadable: keep it, but out of the way, so a later save
			# cannot overwrite it (save.tmp is only ever a half-write)
			if path != TMP_PATH:
				_set_aside(path, false)
				broken += 1
			continue
		GameManager.from_dict(data.get("game", {}))
		StoryManager.from_dict(data.get("story", {}))
		var story: Dictionary = data.get("story", {})
		if not story.is_empty() and not StoryManager.is_active():
			# the life in progress could not be resumed: keep a copy of the
			# file as it was before the next save changes it
			_set_aside(path, true)
			notice = "Yarım kalan hayat açılamadı."
			notice_sub = "Kayıt dosyası silinmedi, yanına saklandı."
		if path != SAVE_PATH:
			# put the recovered progress back in save.json at once, so the
			# next save does not start from a file that is its only copy
			_write_atomic(SAVE_PATH, FileAccess.get_file_as_string(path), "")
		loaded_from = path.get_file()
		_has_save = true
		if broken > 0:
			notice = "Son kayıt okunamadı."
			notice_sub = "Bir önceki kayıttan devam ediliyor."
		return
	if broken > 0:
		notice = "Kayıt okunamadı."
		notice_sub = "Dosya silinmedi, yanına saklandı."


func new_game() -> void:
	GameManager.reset()
	StoryManager.stop()
	# the old progress is not deleted first: the new save replaces it in
	# one step and the old one stays as save.bak
	save()


func save_settings() -> void:
	_write_atomic(SETTINGS_PATH, JSON.stringify({"muted": AudioManager.muted}, "\t"), "")


func load_settings() -> void:
	var s := _read(SETTINGS_PATH)
	if not s.is_empty():
		AudioManager.set_muted(bool(s.get("muted", false)))


## Write text to path without ever leaving path empty or half-written.
## backup != "": the previous file is copied there first.
func _write_atomic(path: String, text: String, backup: String) -> bool:
	var tmp := path.get_basename() + ".tmp"
	var f := FileAccess.open(tmp, FileAccess.WRITE)
	if f == null:
		push_warning("SaveManager: cannot write %s" % tmp)
		return false
	f.store_string(text)
	f.flush()
	var err := f.get_error()
	f.close()
	if err != OK or FileAccess.get_file_as_string(tmp) != text:
		push_warning("SaveManager: %s did not read back; %s left as it was" % [tmp, path])
		return false
	if backup != "" and FileAccess.file_exists(path):
		DirAccess.copy_absolute(_abs(path), _abs(backup))
	if DirAccess.rename_absolute(_abs(tmp), _abs(path)) != OK:
		# a platform that will not rename over a file: copy instead (the
		# previous file is already in the backup)
		if DirAccess.copy_absolute(_abs(tmp), _abs(path)) != OK:
			push_warning("SaveManager: cannot replace %s" % path)
			return false
	return true


## A save this version can read, or {} (missing, not JSON, newer version or
## wrong types).
func _read_save(path: String) -> Dictionary:
	var data := _read(path)
	if data.is_empty() or not _valid(data):
		return {}
	return data


func _valid(d: Dictionary) -> bool:
	if not _is_num(d.get("version", VERSION)) or int(d.get("version", VERSION)) > VERSION:
		return false
	var game: Variant = d.get("game", {})
	var story: Variant = d.get("story", {})
	if typeof(game) != TYPE_DICTIONARY or typeof(story) != TYPE_DICTIONARY:
		return false
	var ds: Variant = game.get("door_states", {})
	var lf: Variant = game.get("life_flags", {})
	if typeof(ds) != TYPE_DICTIONARY or typeof(lf) != TYPE_DICTIONARY:
		return false
	for id: Variant in ds:
		var st: Variant = ds[id]
		if typeof(st) != TYPE_DICTIONARY:
			return false
		for k in ["peeks", "turned_away"]:
			if st.has(k) and not _is_num(st[k]):
				return false
		for k in ["entered", "completed"]:
			if st.has(k) and typeof(st[k]) != TYPE_BOOL:
				return false
	for id: Variant in lf:
		if typeof(lf[id]) != TYPE_DICTIONARY:
			return false
	if game.has("finale_seen") and typeof(game["finale_seen"]) != TYPE_BOOL:
		return false
	if not story.is_empty():
		for k in ["door_id", "story_path", "node_id"]:
			if typeof(story.get(k, "")) != TYPE_STRING:
				return false
		if typeof(story.get("flags", {})) != TYPE_DICTIONARY or typeof(story.get("history", [])) != TYPE_ARRAY:
			return false
	return true


func _is_num(v: Variant) -> bool:
	return typeof(v) == TYPE_INT or typeof(v) == TYPE_FLOAT


## Move (or copy) a file to save.broken.<time>[.<n>].json; never overwrite.
func _set_aside(path: String, copy: bool) -> void:
	var stem := "user://save.broken.%d" % int(Time.get_unix_time_from_system())
	var to := stem + ".json"
	var n := 1
	while FileAccess.file_exists(to):
		to = "%s.%d.json" % [stem, n]
		n += 1
	var err := DirAccess.copy_absolute(_abs(path), _abs(to)) if copy else DirAccess.rename_absolute(_abs(path), _abs(to))
	if err != OK:
		push_warning("SaveManager: could not set %s aside (%d)" % [path, err])
	else:
		push_warning("SaveManager: %s could not be used; kept as %s" % [path, to.get_file()])


func _abs(p: String) -> String:
	return ProjectSettings.globalize_path(p)


func _read(path: String) -> Dictionary:
	if not FileAccess.file_exists(path):
		return {}
	var f := FileAccess.open(path, FileAccess.READ)
	if f == null:
		return {}
	var json := JSON.new()
	if json.parse(f.get_as_text()) != OK:
		return {}
	return json.data if typeof(json.data) == TYPE_DICTIONARY else {}
