extends SceneTree
# K-58: oyuncuya kayıt bildiriminin koridorda nasıl göründüğü (yalnızca görüntü).
#   SHOT_OUT=<png> ACTION=new|continue
var t := 0.0
var done := 0
func _initialize() -> void:
	change_scene_to_file("res://scenes/corridor.tscn")
func _process(delta: float) -> bool:
	t += delta
	var c = current_scene
	if c == null: return false
	if done == 0 and t > 3.6:
		done = 1
		if OS.get_environment("ACTION") == "continue": c._on_continue()
		else: c._on_new_game()
	if done == 1 and t > 10.5:
		done = 2
		root.get_texture().get_image().save_png(OS.get_environment("SHOT_OUT"))
		print("menu_note:", c.note.text, " caption:", c.caption.text)
		return true
	return false
