extends SceneTree
# Gece: kayıt v2'nin atomik yazımı, Godot 4.7'nin kendi FileAccess/DirAccess
# işlemleriyle. Oyun dosyalarına dokunmaz; user:// = geçici XDG klasörü.
#   MODE=hammer VARIANT=rr|cr  READY=<dosya>   sürekli yazar (dışarıdan kill -9)
#   MODE=load  OUT=<json>                       yükleme sırasını uygular, sonucu yazar
const SAVE := "user://save.json"
const TMP := "user://save.tmp"
const BAK := "user://save.bak"
var _ran := false

func _process(_d: float) -> bool:
	if _ran: return false
	_ran = true
	match OS.get_environment("MODE"):
		"hammer": _hammer()
		"load": _load_report()
	quit(0)
	return true

func _abs(p: String) -> String:
	return ProjectSettings.globalize_path(p)

## Metin dosya açılmadan önce hazırlanır; save.json'a yalnızca rename dokunur.
func save_atomic(data: Dictionary, variant: String) -> bool:
	var text := JSON.stringify(data, "\t")
	var f := FileAccess.open(TMP, FileAccess.WRITE)
	if f == null: return false
	f.store_string(text)
	f.flush()
	f.close()
	# doğrula: geri oku
	var back: Variant = JSON.parse_string(FileAccess.get_file_as_string(TMP))
	if typeof(back) != TYPE_DICTIONARY or int(back.get("n", -1)) != int(data["n"]): return false
	if FileAccess.file_exists(SAVE):
		if variant == "rr":
			DirAccess.rename_absolute(_abs(SAVE), _abs(BAK))
		else:
			DirAccess.copy_absolute(_abs(SAVE), _abs(BAK))
	return DirAccess.rename_absolute(_abs(TMP), _abs(SAVE)) == OK

func _hammer() -> void:
	var variant := OS.get_environment("VARIANT")
	var big := []
	for i in 300: big.append({"node": "B%d" % i, "choice": "left"})
	var f := FileAccess.open(OS.get_environment("READY"), FileAccess.WRITE)
	f.store_string("ready"); f.close()
	var n := 0
	while true:
		if not save_atomic({"version": 2, "n": n, "history": big}, variant):
			push_error("save failed at %d" % n)
		n += 1

func _try(p: String) -> Dictionary:
	if not FileAccess.file_exists(p): return {}
	var v: Variant = JSON.parse_string(FileAccess.get_file_as_string(p))
	if typeof(v) != TYPE_DICTIONARY or int(v.get("version", 0)) != 2: return {}
	return v

func _load_report() -> void:
	var res := {}
	var chosen := ""
	for p in [SAVE, BAK, TMP]:
		var d := _try(p)
		res[p.get_file()] = -1 if d.is_empty() else int(d["n"])
		if chosen == "" and not d.is_empty(): chosen = p.get_file()
	res["chosen"] = chosen
	var o := FileAccess.open(OS.get_environment("OUT"), FileAccess.WRITE)
	o.store_string(JSON.stringify(res)); o.close()
