extends SceneTree
# Does every page of Boş Vardiya fit on a phone screen?
#   python3 tools/bv_check.py --reach /tmp/reach.json
#   BV_REACH=/tmp/reach.json xvfb-run godot --path . --rendering-driver opengl3 \
#     --resolution 720x1280 --script res://tools/bv_fit_check.gd
# With BV_REACH, only the flag states met in bv_check's games are laid out
# (impossible ones, like both sides of one card, are left out); without it,
# every combination of the flags a page reads.
# Lays each page out in the real story scene (720 x 1280, the smallest
# screen the game supports) for every combination of the flags it reads:
#   - page text: must fit above the card (StoryText, after _fit_text)
#   - chapter text: must fit under the title
#   - hub: its text above the card, its door labels on one line each
#   - card options: each label fits its (grown) button, buttons stay on screen
# Prints every overflow. Exit code 1 if there is one.
# FIT_STORY=res://data/stories/<id>.json checks another story the same way
# (Üst Kat: every flag combination, no BV_REACH).

const STORY := "res://data/stories/bos_vardiya.json"
const MAX_ASSIGN := 256

var scene
var sm
var jobs: Array = []
var idx := 0
var wait := 0
var started := false
var problems: Array = []
var measured := 0
var tallest := {}


func _process(_d: float) -> bool:
	if not started:
		started = true
		sm = root.get_node("StoryManager")
		root.get_node("GameManager").reset()
		var path := OS.get_environment("FIT_STORY")
		if path == "":
			path = STORY
		sm.start(path.get_file().get_basename(), path)
		change_scene_to_file("res://scenes/story_scene.tscn")
		wait = 30
		return false
	if wait > 0:
		wait -= 1
		return false
	if scene == null:
		scene = current_scene
		_make_jobs()
		print("pages x flag combinations to lay out: ", jobs.size())
	if idx > 0:
		_measure(jobs[idx - 1])
	if idx >= jobs.size():
		_report()
		return true
	_layout(jobs[idx])
	idx += 1
	return false


func _keys(v: Variant, out: Dictionary) -> void:
	if v is Array:
		for e in v:
			_keys(e, out)
	elif v is Dictionary:
		for k in v.get("if", {}):
			out[k] = true
		for var_ in v.get("variants", []):
			for k in var_.get("if", {}):
				out[k] = true
			_keys(var_.get("text", ""), out)
		_keys(v.get("text", ""), out)


func _make_jobs() -> void:
	var nodes: Dictionary = sm.story["nodes"]
	var reach := {}
	var rp := OS.get_environment("BV_REACH")
	if rp != "":
		reach = JSON.parse_string(FileAccess.open(rp, FileAccess.READ).get_as_text())
		print("flag states from ", rp)
	for nid: String in nodes:
		var n: Dictionary = nodes[nid]
		var t := String(n.get("type", ""))
		if not t in ["text", "card", "hub", "chapter"]:
			continue
		var ks := {}
		_keys(n.get("text", ""), ks)
		_keys({"variants": n.get("variants", [])}, ks)
		for side in ["left", "right"]:
			for v: Dictionary in n.get(side, {}).get("variants", []):
				for k in v["if"]:
					ks[k] = true
		for o: Dictionary in n.get("options", []):
			for k in o.get("if", {}):
				ks[k] = true
		var keys := ks.keys()
		if not reach.is_empty():
			var done := {}
			for st: Dictionary in reach.get(nid, []):
				var flags := {}
				for k in keys:
					flags[k] = bool(st.get(k, false))
				var key := JSON.stringify(flags)
				if not done.has(key):
					done[key] = true
					jobs.append({"id": nid, "flags": flags})
			continue
		var count := mini(1 << keys.size(), MAX_ASSIGN)
		for i in count:
			var flags := {}
			for b in keys.size():
				flags[keys[b]] = bool((i >> b) & 1)
			jobs.append({"id": nid, "flags": flags})


func _layout(job: Dictionary) -> void:
	sm.flags = job["flags"].duplicate()
	sm.node_id = job["id"]
	var v: Dictionary = sm.current()
	job["view"] = v
	if v["type"] == "chapter":
		scene.chapter_title.text = v["title"]
		scene.chapter_text.text = v["text"]
	else:
		scene.story_text.text = scene._rich(v["text"])
		scene._fit_text()
		scene.story_text.visible_ratio = 1.0
	if v["type"] == "card":
		scene.left_btn.text = "← " + String(v["left"])
		scene.right_btn.text = String(v["right"]) + " →"
		scene._fit_choices()
	if v["type"] == "hub":
		scene._show_hub(v["options"])


func _measure(job: Dictionary) -> void:
	var v: Dictionary = job["view"]
	var id: String = job["id"]
	measured += 1
	if v["type"] == "chapter":
		# the chapter box: title and text must end above the hint at the bottom
		var box: Control = scene.chapter_box
		var need: float = box.get_combined_minimum_size().y
		if need > 1280.0 - 2 * 140.0:
			problems.append("%s chapter %.0f px > %.0f  %s" % [id, need, 1280.0 - 280.0, job["flags"]])
		return
	var h: float = scene.story_text.get_content_height()
	var room: float = scene.story_text.size.y
	if h > tallest.get(id, 0.0):
		tallest[id] = h
	if h > room:
		problems.append("%s text %.0f px > %.0f px  %s" % [id, h, room, job["flags"]])
	if v["type"] == "card":
		# the buttons grow to the longest option (story_scene._fit_choices):
		# every label must fit its button and the buttons must stay on screen
		var bottom: float = scene.choices.get_global_rect().end.y
		if bottom > 1280.0 - 4.0:
			problems.append("%s options end at %.0f px, off screen" % [id, bottom])
		for b: Button in [scene.left_btn, scene.right_btn]:
			var need: float = b.get_combined_minimum_size().y
			if need > b.size.y + 0.5:
				problems.append("%s option '%s' needs %.0f px > %.0f" % [id, b.text, need, b.size.y])
	if v["type"] == "hub":
		for b: Button in scene._hub_box.get_children():
			if b.is_queued_for_deletion():
				continue
			var f: Font = b.get_theme_font("font")
			var w: float = f.get_string_size(b.text, HORIZONTAL_ALIGNMENT_LEFT, -1, 27).x
			if w > b.size.x - 16.0:
				problems.append("%s hub label '%s' %.0f px > %.0f" % [id, b.text, w, b.size.x - 16.0])


func _report() -> void:
	var ids := tallest.keys()
	ids.sort_custom(func(a, b): return tallest[a] > tallest[b])
	print("measured: ", measured, "  (text room above the card: ", scene.story_text.size.y, " px)")
	print("tallest pages: ")
	for i in mini(8, ids.size()):
		print("  %s %.0f px" % [ids[i], tallest[ids[i]]])
	for p in problems:
		print("OVERFLOW ", p)
	print("%d overflows" % problems.size())
	sm.stop()
	root.get_node("SaveManager").new_game()
	quit(1 if problems.size() > 0 else 0)
