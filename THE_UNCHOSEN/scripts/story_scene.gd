extends Control
## Inside a life. Cards in the manner of Reigns — swipe left or right — but
## there are no meters: a choice only changes what happens later, sometimes
## to someone else, sometimes seen through someone else's eyes.

const UIStyle := preload("res://scripts/ui_style.gd")
const Fx := preload("res://scripts/fx.gd")
## Screens shown since the last chapter title; music leaves after the first.
const MUSIC_SCREENS := 1

var _view: Dictionary = {}
var _busy: bool = false
var _pressing: bool = false
var _press_pos := Vector2.ZERO
var _last_perspective := ""
var _reveal: Tween
var _beat := 0
var _since_chapter := 0
## The doors of a hub node, side by side where the card buttons sit.
var _hub_box: HBoxContainer

const DIALOGUE_COLOR := "#f1d9ae"

@onready var background: TextureRect = $Background
@onready var background_old: TextureRect = $BackgroundOld
@onready var interlude: SubViewportContainer = $Interlude
@onready var interlude_scene = $Interlude/View/Scene
@onready var perspective: Label = $Perspective
@onready var story_text: RichTextLabel = $StoryText
@onready var text_shade: TextureRect = $TextShade
@onready var card = $CardHolder/Card
@onready var speaker: Label = $Speaker
@onready var choices: Control = $Choices
@onready var left_btn: Button = $Choices/Left
@onready var right_btn: Button = $Choices/Right
@onready var hint: Label = $Hint
@onready var chapter_box: Control = $Chapter
@onready var chapter_title: Label = $Chapter/Title
@onready var chapter_text: Label = $Chapter/Text
@onready var ending_box: Control = $Ending
@onready var ending_lines: VBoxContainer = $Ending/Lines
@onready var ending_closing: Label = $Ending/Closing
@onready var ending_btn: Button = $Ending/Back
@onready var fade: ColorRect = $Fade


func _ready() -> void:
	theme = UIStyle.make_theme()
	UIStyle.style_title(perspective, 26)
	UIStyle.style_title(speaker, 24)
	UIStyle.style_title(chapter_title, 88)
	UIStyle.style_title(hint, 22)
	chapter_text.add_theme_font_override("font", UIStyle.italic())
	story_text.add_theme_font_override("normal_font", UIStyle.serif())
	story_text.add_theme_font_override("italics_font", UIStyle.italic())
	text_shade.texture = _shade_texture()
	for b: Button in [left_btn, right_btn, ending_btn]:
		b.add_theme_font_override("font", UIStyle.italic())
		b.add_theme_font_size_override("font_size", 27)
	perspective.add_theme_font_override("font", UIStyle.spaced_pixel())
	ending_closing.add_theme_font_override("font", UIStyle.italic())
	card.choice_label.add_theme_font_override("font", UIStyle.italic())
	card.choice_label.add_theme_font_size_override("font_size", 32)
	for b: Button in [left_btn, right_btn]:
		b.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	background.texture = card.art_texture()
	card.decided.connect(_on_decided)
	left_btn.pressed.connect(func() -> void: _choose_button("left"))
	right_btn.pressed.connect(func() -> void: _choose_button("right"))
	ending_btn.pressed.connect(_leave_life)
	_make_hub_box()
	AudioManager.clear_doors()
	AudioManager.clear_memory()
	AudioManager.play_ambience(StoryManager.ambience() if StoryManager.is_active() else "rain")
	# music only where it means something: chapters and the ending
	AudioManager.stop_music(2.0)
	for c: CanvasItem in [perspective, story_text, speaker, choices, hint, chapter_box, ending_box, interlude, background_old]:
		c.modulate.a = 0.0
	interlude.visible = false
	interlude_scene.active = false
	ending_box.visible = false
	fade.color = Color(1, 0.97, 0.92, 1)
	var tw := create_tween()
	tw.tween_property(fade, "color:a", 0.0, 1.6)
	if not StoryManager.is_active():
		# nothing to live (missing story file): go back rather than hang
		tw.tween_callback(GameManager.return_to_corridor)
		return
	_show(StoryManager.current())


# --- showing nodes -------------------------------------------------------

func _show(view: Dictionary) -> void:
	_view = view
	_busy = true
	var type := String(view.get("type", ""))
	if type != "interlude":
		_crossfade_background()
		card.set_scene(view.get("art", ""), StoryManager.flags)
	_since_chapter += 1
	if _since_chapter > MUSIC_SCREENS and type != "ending":
		AudioManager.stop_music(10.0)
	if type != "interlude" and interlude.visible:
		_close_interlude()
	if type != "hub" and _hub_box.visible:
		_hide_hub()
	match type:
		"chapter":
			_show_chapter(view)
		"ending":
			_show_ending(view)
		"interlude":
			_show_interlude(view)
		_:
			_show_card(view)


## The old picture lingers for a moment while the new one arrives.
func _crossfade_background() -> void:
	if background.modulate.a <= 0.01:
		return
	background_old.texture = ImageTexture.create_from_image(card.art_texture().get_image())
	background_old.modulate.a = background.modulate.a
	Fx.fade(background_old, 0.0, 0.9)


func _show_chapter(view: Dictionary) -> void:
	_last_perspective = view["perspective"]
	_since_chapter = 0
	AudioManager.play_music("life", 3.0)
	_fade(perspective, 0.0, 0.3)
	_fade(story_text, 0.0, 0.3)
	_fade(speaker, 0.0, 0.3)
	_fade(choices, 0.0, 0.3)
	_fade(hint, 0.0, 0.3)
	card.leave(0.0)
	_fade(background, 0.0, 0.6)
	AudioManager.sfx("chapter")
	chapter_title.text = view["title"]
	chapter_title.add_theme_color_override("font_color", view["perspective_color"])
	chapter_text.text = view["text"]
	var tw := create_tween()
	tw.tween_interval(0.5)
	tw.tween_property(chapter_box, "modulate:a", 1.0, 1.2)
	tw.tween_callback(func() -> void:
		hint.text = "dokun"
		_fade(hint, 0.6, 0.8)
		_busy = false)


func _show_card(view: Dictionary) -> void:
	_place_text("top")
	_fade(chapter_box, 0.0, 0.5)
	_fade(background, 0.32, 0.8)
	perspective.text = String(view["perspective_name"]).to_upper()
	perspective.add_theme_color_override("font_color", view["perspective_color"])
	_fade(perspective, 0.85, 0.6)
	story_text.text = _rich(view["text"])
	story_text.modulate.a = 1.0
	_typewrite()
	var tw := create_tween()
	tw.tween_interval(0.15)
	if view.get("echo", false):
		# an earlier choice has come back
		AudioManager.sfx("echo", -4.0)
		story_text.add_theme_color_override("default_color", Color(1.0, 0.94, 0.83))
	else:
		story_text.add_theme_color_override("default_color", Color(0.93, 0.91, 0.86))
	speaker.text = String(view.get("speaker", ""))
	_fade(speaker, 0.7 if speaker.text != "" else 0.0, 0.6)
	card.appear()
	AudioManager.sfx("card", -6.0)
	if String(view.get("sfx", "")) != "":
		AudioManager.sfx(view["sfx"], -3.0)
	if view["type"] == "card":
		card.left_label = view["left"]
		card.right_label = view["right"]
		left_btn.text = "← " + String(view["left"])
		right_btn.text = String(view["right"]) + " →"
		_fit_choices()
		var decided := 0
		for h: Dictionary in StoryManager.history:
			if h.get("choice", "") != "":
				decided += 1
		if decided < 2:
			# first cards only: show how a card is decided
			hint.text = "← kartı kaydır →"
			_fade(hint, 0.55, 0.8)
		else:
			_fade(hint, 0.0, 0.3)
		_fade(choices, 1.0, 0.6)
		tw.tween_callback(func() -> void:
			card.interactive = true
			_busy = false)
	elif view["type"] == "hub" and not (view.get("options", []) as Array).is_empty():
		_fade(choices, 0.0, 0.3)
		_fade(hint, 0.0, 0.3)
		_show_hub(view["options"])
		tw.tween_callback(func() -> void: _busy = false)
	else:
		_fade(choices, 0.0, 0.3)
		hint.text = "dokun"
		tw.tween_callback(func() -> void:
			_fade(hint, 0.5, 0.6)
			_busy = false)


func _show_ending(view: Dictionary) -> void:
	_fade(perspective, 0.0, 0.4)
	_fade(story_text, 0.0, 0.4)
	_fade(speaker, 0.0, 0.4)
	_fade(choices, 0.0, 0.4)
	_fade(hint, 0.0, 0.4)
	_fade(chapter_box, 0.0, 0.4)
	card.leave(0.0)
	_fade(background, 0.0, 1.0)
	AudioManager.play_music("ending", 3.0)
	for c in ending_lines.get_children():
		c.queue_free()
	ending_box.visible = true
	ending_box.modulate.a = 1.0
	ending_closing.text = view.get("closing", "")
	ending_closing.modulate.a = 0.0
	ending_btn.modulate.a = 0.0
	ending_btn.disabled = true
	var tw := create_tween()
	tw.tween_interval(1.2)
	for line: String in view.get("lines", []):
		var l := Label.new()
		l.text = line
		l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		l.add_theme_font_size_override("font_size", 30)
		l.modulate.a = 0.0
		ending_lines.add_child(l)
		tw.tween_property(l, "modulate:a", 1.0, 1.4)
		tw.tween_interval(1.4)
	tw.tween_interval(0.6)
	tw.tween_property(ending_closing, "modulate:a", 1.0, 2.0)
	tw.tween_interval(1.0)
	tw.tween_callback(func() -> void:
		ending_btn.disabled = false
		_busy = false)
	tw.tween_property(ending_btn, "modulate:a", 1.0, 1.0)


# --- input ---------------------------------------------------------------

func _unhandled_input(event: InputEvent) -> void:
	if _busy or _view.is_empty():
		return
	var type := String(_view.get("type", ""))
	if type == "hub" and not (_view.get("options", []) as Array).is_empty():
		# only its doors decide; a tap elsewhere does nothing
		return
	if type == "card":
		if event.is_action_pressed("ui_left"):
			_choose_button("left")
		elif event.is_action_pressed("ui_right"):
			_choose_button("right")
	elif type != "ending" and event.is_action_pressed("ui_accept"):
		_advance()
	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT:
		if event.pressed and type in ["text", "interlude"] and _revealing():
			_reveal.kill()
			story_text.visible_ratio = 1.0
			return
		if event.pressed:
			_pressing = true
			_press_pos = event.position
		elif _pressing:
			_pressing = false
			var moved: float = event.position.x - _press_pos.x
			if type == "card":
				if absf(moved) < 12.0:
					card.nudge()
				else:
					card.release()
					if not card.interactive:
						_busy = true
			elif type != "ending" and (absf(moved) < 30.0 or absf(moved) > 80.0):
				_advance()
	elif event is InputEventMouseMotion and _pressing and type == "card":
		card.drag_to(event.position.x - _press_pos.x)


func _notification(what: int) -> void:
	if what == NOTIFICATION_WM_GO_BACK_REQUEST:
		# there is no stepping out of a life halfway; the app just closes
		SaveManager.save()
		get_tree().quit()


func _choose_button(side: String) -> void:
	if _busy or String(_view.get("type", "")) != "card" or not card.interactive:
		return
	_busy = true
	card.decide(side)


func _on_decided(side: String) -> void:
	_busy = true
	Input.vibrate_handheld(25)
	AudioManager.sfx("swipe")
	_fade(story_text, 0.0, 0.25)
	_fade(choices, 0.0, 0.25)
	_fade(hint, 0.0, 0.25)
	var pause := float(_view.get("pause", 0.0))
	StoryManager.choose(side)
	if pause > 0.0:
		# a weighty choice: the world holds its breath before going on
		AudioManager.duck(pause)
		var dim := create_tween()
		dim.tween_property(fade, "color", Color(0, 0, 0, 0.45), 0.6)
		dim.tween_interval(maxf(0.0, pause - 1.2))
		dim.tween_property(fade, "color", Color(0, 0, 0, 0.0), 0.6)
	_next_after(0.35 + pause)


## --- hub: up to three doors, in the row of the card buttons -------------

func _make_hub_box() -> void:
	_hub_box = HBoxContainer.new()
	_hub_box.name = "HubChoices"
	_hub_box.set_anchors_preset(Control.PRESET_BOTTOM_WIDE)
	_hub_box.offset_left = choices.offset_left
	_hub_box.offset_right = choices.offset_right
	_hub_box.offset_top = choices.offset_top
	_hub_box.offset_bottom = choices.offset_bottom
	_hub_box.grow_vertical = Control.GROW_DIRECTION_BEGIN
	_hub_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_hub_box.add_theme_constant_override("separation", 14)
	_hub_box.visible = false
	_hub_box.modulate.a = 0.0
	add_child(_hub_box)
	move_child(_hub_box, choices.get_index() + 1)


func _show_hub(options: Array) -> void:
	for c in _hub_box.get_children():
		c.queue_free()
	for o: Dictionary in options:
		var b := Button.new()
		b.text = String(o["label"])
		b.custom_minimum_size = Vector2(0, 110)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		b.add_theme_font_override("font", UIStyle.italic())
		b.add_theme_font_size_override("font_size", 27)
		var i := int(o["index"])
		b.pressed.connect(func() -> void: _choose_hub(i))
		_hub_box.add_child(b)
	_hub_box.visible = true
	_fade(_hub_box, 1.0, 0.6)


func _hide_hub() -> void:
	_hub_box.modulate.a = 0.0
	_hub_box.visible = false


func _choose_hub(index: int) -> void:
	if _busy or String(_view.get("type", "")) != "hub":
		return
	_busy = true
	Input.vibrate_handheld(25)
	AudioManager.sfx("swipe")
	_fade(story_text, 0.0, 0.25)
	_fade(_hub_box, 0.0, 0.25)
	card.leave(-1.0)
	StoryManager.choose_option(index)
	_next_after(0.35)


func _advance() -> void:
	_busy = true
	if String(_view.get("type", "")) == "interlude" and _beat < _view["beats"].size() - 1:
		_next_beat()
		return
	AudioManager.sfx("tap", -6.0)
	if String(_view.get("type", "")) == "text":
		card.leave(-1.0)
		_fade(story_text, 0.0, 0.25)
	else:
		_fade(chapter_box, 0.0, 0.4)
	_fade(hint, 0.0, 0.2)
	StoryManager.advance()
	_next_after(0.35)


func _next_after(delay: float) -> void:
	var tw := create_tween()
	tw.tween_interval(delay)
	tw.tween_callback(func() -> void: _show(StoryManager.current()))


func _leave_life() -> void:
	ending_btn.disabled = true
	AudioManager.sfx("door_close")
	var id := StoryManager.door_id
	var lived := StoryManager.own_flags()
	StoryManager.stop()
	GameManager.complete_life(id, lived)
	var tw := create_tween()
	tw.tween_property(fade, "color", Color(0, 0, 0, 1), 1.4)
	tw.tween_callback(GameManager.return_to_corridor)


## Spoken words — anything between “ ” — are set in italics, warmer.
## Words between *asterisks* (a message, a line of a book) are in italics too.
func _rich(text: String) -> String:
	var t := text.replace("[", "[lb]")
	var em := RegEx.create_from_string("\\*([^*\\n]+)\\*")
	t = em.sub(t, "[i]$1[/i]", true)
	# keep amounts whole: "200 TL" never breaks across lines
	var re := RegEx.create_from_string("(\\d) (TL|lira)")
	t = re.sub(t, "$1\u00a0$2", true)
	var out := ""
	var inside := false
	for ch in t:
		if ch == "“" and not inside:
			inside = true
			out += "[i][color=%s]“" % DIALOGUE_COLOR
		elif ch == "”" and inside:
			inside = false
			out += "”[/color][/i]"
		else:
			out += ch
	if inside:
		out += "[/color][/i]"
	return out


## A long option keeps its size and its words: the buttons grow downwards
## instead, so every line shows. Short options keep the old height.
const CHOICES_TOP := -190.0
const CHOICES_BOTTOM := -70.0


func _fit_choices() -> void:
	choices.offset_top = CHOICES_TOP
	choices.offset_bottom = CHOICES_BOTTOM
	var need := 110.0
	for b: Button in [left_btn, right_btn]:
		var f: Font = b.get_theme_font("font")
		var w := (choices.size.x - 20.0) * 0.5 - 24.0
		var lines := f.get_multiline_string_size(b.text, HORIZONTAL_ALIGNMENT_CENTER, w, 27).y
		need = maxf(need, lines + 40.0)
	# grow downward; if the longest option would leave the screen, grow upward too
	var bottom := minf(CHOICES_TOP + need + 10.0, -24.0)
	choices.offset_bottom = bottom
	choices.offset_top = minf(CHOICES_TOP, bottom - need - 10.0)


## Long passages get a slightly smaller size so nothing hides behind the card.
func _fit_text() -> void:
	var n := story_text.get_parsed_text().length()
	var size := 32 if n <= 170 else (29 if n <= 220 else 27)
	story_text.add_theme_font_size_override("normal_font_size", size)
	story_text.add_theme_font_size_override("italics_font_size", size + 1)


## The text arrives at the pace of reading, not all at once.
func _typewrite() -> void:
	_fit_text()
	if _reveal and _reveal.is_valid():
		_reveal.kill()
	story_text.visible_ratio = 0.0
	var n := story_text.get_total_character_count()
	_reveal = create_tween()
	_reveal.tween_interval(0.2)
	_reveal.tween_property(story_text, "visible_ratio", 1.0, clampf(n * 0.026, 0.4, 2.6))


func _revealing() -> bool:
	return _reveal != null and _reveal.is_running() and story_text.visible_ratio < 1.0


func _shade_texture() -> Texture2D:
	var g := Gradient.new()
	g.set_color(0, Color(0, 0, 0, 0.0))
	g.set_color(1, Color(0, 0, 0, 0.0))
	g.add_point(0.25, Color(0, 0, 0, 0.5))
	g.add_point(0.75, Color(0, 0, 0, 0.5))
	var tex := GradientTexture2D.new()
	tex.gradient = g
	tex.fill_from = Vector2(0.5, 0.0)
	tex.fill_to = Vector2(0.5, 1.0)
	tex.width = 4
	tex.height = 64
	return tex


func _fade(c: CanvasItem, a: float, d: float) -> void:
	Fx.fade(c, a, d)


# --- interludes: a short moment lived step by step ---------------------

func _show_interlude(view: Dictionary) -> void:
	card.leave(0.0)
	_fade(chapter_box, 0.0, 0.5)
	_fade(background, 0.0, 0.6)
	_fade(choices, 0.0, 0.3)
	# where and when, if the moment says (a small caption, as on the cards)
	speaker.text = String(view.get("speaker", ""))
	_fade(speaker, 0.7 if speaker.text != "" else 0.0, 0.6)
	if String(view.get("sfx", "")) != "":
		AudioManager.sfx(view["sfx"], -3.0)
	perspective.text = String(view["perspective_name"]).to_upper()
	perspective.add_theme_color_override("font_color", view["perspective_color"])
	_fade(perspective, 0.85, 0.6)
	interlude_scene.flags = StoryManager.flags
	interlude_scene.progress = 0.0
	interlude_scene.set_style(view["art"])
	interlude_scene.active = true
	interlude.visible = true
	_fade(interlude, 1.0, 1.2)
	_place_text(view.get("text_at", "top"))
	_beat = 0
	_show_beat()


func _show_beat() -> void:
	var beats: Array = _view["beats"]
	if beats.is_empty():
		_busy = false
		return
	var b: Dictionary = beats[_beat]
	story_text.text = _rich(b["text"])
	story_text.modulate.a = 1.0
	story_text.add_theme_color_override("default_color", Color(1.0, 0.94, 0.83) if b["echo"] else Color(0.93, 0.91, 0.86))
	if b["echo"]:
		AudioManager.sfx("echo", -6.0)
	_typewrite()
	hint.text = "dokun"
	var tw := create_tween()
	tw.tween_interval(0.6)
	tw.tween_callback(func() -> void:
		_fade(hint, 0.45, 0.6)
		_busy = false)


## A tap moves the moment forward: the walk goes on, the night gets later.
func _next_beat() -> void:
	var n: int = _view["beats"].size()
	_beat += 1
	_fade(story_text, 0.0, 0.3)
	_fade(hint, 0.0, 0.2)
	if _view.get("walk", false):
		AudioManager.sfx("steps", -6.0, 0.08)
	interlude_scene.walking = true
	var tw := create_tween()
	tw.tween_property(interlude_scene, "progress", float(_beat) / float(maxi(1, n - 1)), 1.9).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)
	tw.tween_callback(func() -> void:
		interlude_scene.walking = false
		_show_beat())


## top: above the card; middle/bottom: for interludes whose subject is up high.
func _place_text(where: String) -> void:
	var a: Vector2
	var o: Vector2
	match where:
		"bottom":
			a = Vector2(1.0, 1.0)
			o = Vector2(-470.0, -150.0)
		"middle":
			a = Vector2(0.5, 0.5)
			o = Vector2(-190.0, 110.0)
		_:
			a = Vector2(0.0, 0.5)
			o = Vector2(116.0, -196.0)
	story_text.anchor_top = a.x
	story_text.anchor_bottom = a.y
	story_text.offset_top = o.x
	story_text.offset_bottom = o.y
	text_shade.anchor_top = a.x
	text_shade.anchor_bottom = a.y
	text_shade.offset_top = o.x - 20.0
	text_shade.offset_bottom = o.y + 20.0


func _close_interlude() -> void:
	var tw := Fx.fade(interlude, 0.0, 0.8)
	tw.tween_callback(func() -> void:
		interlude.visible = false
		interlude_scene.active = false)
