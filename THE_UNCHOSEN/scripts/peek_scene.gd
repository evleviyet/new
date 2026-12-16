extends Node2D
## A single moment of a life, drawn procedurally and rendered small, so it
## comes out as pixel art. Used for what is seen through a door gap and for
## every card inside a life. Only the moment is shown — never what comes
## after.

@export var style: String = "red_light"
@export var active: bool = true
## Story flags, so a scene can remember what happened (a bag on the table,
## a chocolate wrapper). Empty in the corridor.
var flags: Dictionary = {}
## True once a life has been lived: other doors show traces of it.
var after: bool = false
## The corridor's last moment: three strangers on one platform.
var finale: bool = false
## Interludes: how far the moment has gone (0..1), moved by the player's taps.
var progress: float = 0.0
## True while a figure is walking; legs swing, the step bobs.
var walking: bool = false
var _step: float = 0.0

var t: float = 0.0
var _rain: Array[Vector3] = []
var _city: Array[Vector3] = []


func _ready() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 200
	for i in 90:
		_rain.append(Vector3(rng.randf(), rng.randf(), rng.randf_range(0.6, 1.4)))
	for i in 26:
		_city.append(Vector3(rng.randf(), rng.randf_range(0.30, 0.52), rng.randf_range(0.4, 1.0)))


func set_style(s: String) -> void:
	style = s
	queue_redraw()


func _process(delta: float) -> void:
	if not active:
		return
	t += delta
	if walking:
		_step += delta * 7.0
	queue_redraw()


func _draw() -> void:
	match style:
		"red_light":
			_draw_red_light()
		"letter":
			_draw_letter()
		"wrong_door":
			_draw_wrong_door()
		"waiting":
			_draw_waiting()
		"train":
			_draw_train()
		"bv_crossing":
			_draw_bv_crossing(false)
		"bv_crossing_car":
			_draw_bv_crossing(true)
		"bv_lobby":
			_draw_bv_lobby("selim")
		"bv_lobby_empty":
			_draw_bv_lobby("")
		"bv_lobby_laptop":
			_draw_bv_lobby("laptop")
		"bv_stop":
			_draw_bv_stop(false)
		"bv_stop_two":
			_draw_bv_stop(true)
		"bv_flat":
			_draw_bv_flat(true)
		"bv_flat_dark":
			_draw_bv_flat(false)
		"bv_phone_annem":
			_draw_bv_phone("ANNEM")
		"bv_phone_kaan":
			_draw_bv_phone("KAAN")
		"bv_call":
			_draw_bv_call()
		"bv_hospital":
			_draw_bv_hospital()
		"bv_kitchen":
			_draw_bv_kitchen()
		"bv_214":
			_draw_bv_214()
		"bv_book":
			_draw_bv_book(false)
		"bv_book_open":
			_draw_bv_book(true)
		"bv_bus":
			_draw_bv_bus()
		"bv_street":
			_draw_bv_street()
		"bv_selim_room":
			_draw_bv_selim_room()
		"car_interior":
			_draw_car_interior(false)
		"car_interior_green":
			_draw_car_interior(true)
		"car_window":
			_draw_car_window(false)
		"car_window_open":
			_draw_car_window(true)
		"glass_reflection":
			_draw_glass_reflection()
		"market":
			_draw_market()
		"empty_street":
			_draw_empty_street()
		"uphill":
			_draw_uphill()
		"pickup_cab":
			_draw_pickup_cab()
		"home_door":
			_draw_home_door()
		"home_inside":
			_draw_home_inside()
		"night_door":
			_draw_night_door()
		"child_room":
			_draw_child_room()
		"letter_blank":
			_draw_letter_blank()
		"phone_table":
			_draw_phone_table()
		"postbox":
			_draw_postbox()
		"drawer":
			_draw_drawer()
		"envelope_door":
			_draw_envelope_door()
		"old_room":
			_draw_old_room()
		"apartment_entry":
			_draw_apartment_entry()
		"stairwell":
			_draw_stairwell()
		"door_ajar":
			_draw_door_ajar()
		"door_inside":
			_draw_door_inside()
		"peephole":
			_draw_peephole()
		"window_street":
			_draw_window_street()
		"suitcase":
			_draw_suitcase()
		"walk_to_market":
			_draw_walk_to_market()
		"car_away":
			_draw_car_away()
		"walk_home":
			_draw_walk_home()
		"night_letter":
			_draw_night_letter()
		"stair_wait":
			_draw_stair_wait()
		"uk_building":
			_draw_uk_building()
		"uk_door_bread":
			_draw_uk_door_bread()
		"uk_bakery":
			_draw_uk_bakery()
		"uk_jeweler":
			_draw_uk_jeweler()
		"uk_tower":
			_draw_uk_tower()
		"uk_tremor":
			_draw_uk_tremor()
		"uk_street_night":
			_draw_uk_street_night()
		"uk_column":
			_draw_uk_column()
		"uk_fence":
			_draw_uk_fence()
		"uk_stairs":
			_draw_stairwell(false)
		"uk_phone_kerem":
			_draw_bv_phone("KEREM")
		"z_room":
			_draw_z_room()
		"z_screen":
			_draw_z_screen()
		"z_gate":
			_draw_z_gate()
		"z_armor":
			_draw_z_armor()
		"z_rain":
			_draw_z_rain()
		"z_letters":
			_draw_z_letters()
		"z_door":
			_draw_z_door()
		"z_names":
			_draw_z_names()
		"z_map":
			_draw_z_map()
		"z_bridge":
			_draw_z_bridge()
		"z_merchant":
			_draw_z_merchant()
		"z_guard":
			_draw_z_guard()
		"z_cloak":
			_draw_z_cloak()
		"z_light":
			_draw_z_light()
		"z_peephole":
			_draw_z_peephole()
		"z_altar":
			_draw_z_altar()
		"z_throne":
			_draw_z_throne()
		"z_fight":
			_draw_z_fight()
		"z_win":
			_draw_z_win()
		"z_lose":
			_draw_z_lose()
		"z_hub1":
			_draw_z_hub1()
		"z_hub2":
			_draw_z_hub2()
		"z_empty":
			_draw_z_empty()
		"z_chest":
			_draw_z_chest()
		"z_chests":
			_draw_z_chests()
		"z_mimic":
			_draw_z_mimic()
		"z_gold":
			_draw_z_gold()
		"z_ring":
			_draw_z_ring()
		"z_record":
			_draw_z_record()
		"z_retry":
			_draw_z_retry()
		"z_dead":
			_draw_z_dead()
		_:
			_draw_dark()


func _f(name: String) -> bool:
	return bool(flags.get(name, false))


# --- helpers -------------------------------------------------------------

func _s() -> Vector2:
	return get_viewport_rect().size


func _p(x: float, y: float) -> Vector2:
	var s := _s()
	return Vector2(x * s.x, y * s.y)


func _gradient(top: Color, bottom: Color, y0: float = 0.0, y1: float = 1.0) -> void:
	var a := _p(0, y0)
	var b := _p(1, y1)
	draw_polygon(
		PackedVector2Array([Vector2(a.x, a.y), Vector2(b.x, a.y), Vector2(b.x, b.y), Vector2(a.x, b.y)]),
		PackedColorArray([top, top, bottom, bottom]))


func _rect(x0: float, y0: float, x1: float, y1: float, c: Color) -> void:
	var a := _p(x0, y0)
	var b := _p(x1, y1)
	draw_rect(Rect2(a, b - a), c)


static var _glow_tex: GradientTexture2D


## Soft light falling off from a point. A radial gradient instead of stacked
## circles: no rings, and the dither turns it into a clean pixel falloff.
func _glow(center: Vector2, radius: float, c: Color, strength: float = 1.0) -> void:
	if _glow_tex == null:
		var g := Gradient.new()
		g.set_color(0, Color(1, 1, 1, 1))
		g.set_color(1, Color(1, 1, 1, 0))
		g.add_point(0.15, Color(1, 1, 1, 0.72))
		g.add_point(0.42, Color(1, 1, 1, 0.34))
		g.add_point(0.72, Color(1, 1, 1, 0.11))
		_glow_tex = GradientTexture2D.new()
		_glow_tex.gradient = g
		_glow_tex.fill = GradientTexture2D.FILL_RADIAL
		_glow_tex.fill_from = Vector2(0.5, 0.5)
		_glow_tex.fill_to = Vector2(1.0, 0.5)
		_glow_tex.width = 128
		_glow_tex.height = 128
	var col := c
	col.a = clampf(0.62 * strength, 0.0, 1.0)
	draw_texture_rect(_glow_tex, Rect2(center - Vector2(radius, radius), Vector2(radius, radius) * 2.0), false, col)


## A standing figure. It breathes and shifts its weight a little — nobody in
## these moments is a statue, even when nothing else moves.
func _person(feet: Vector2, h: float, c: Color, ph: float = INF) -> void:
	if ph == INF:
		ph = feet.x * 0.071 + feet.y * 0.013
	var breath := sin(t * 1.5 + ph) * h * 0.006
	var sway := sin(t * 0.45 + ph * 1.7) * h * 0.006
	var r := h * 0.075
	var shoulders := h * 0.13
	var hips := h * 0.09
	var top := Vector2(sway, -breath)
	var mid := Vector2(sway * 0.5, -breath * 0.4)
	var body := PackedVector2Array([
		feet + Vector2(-h * 0.07, 0),
		feet + Vector2(-hips, -h * 0.46) + mid,
		feet + Vector2(-shoulders, -h * 0.74) + top,
		feet + Vector2(-shoulders * 0.7, -h * 0.82) + top,
		feet + Vector2(shoulders * 0.7, -h * 0.82) + top,
		feet + Vector2(shoulders, -h * 0.74) + top,
		feet + Vector2(hips, -h * 0.46) + mid,
		feet + Vector2(h * 0.07, 0),
	])
	draw_colored_polygon(body, c)
	draw_circle(feet + Vector2(0, -h * 0.82 - r * 1.05) + top * 1.2, r, c)


## Silhouette with a thin rim of light so it reads against a dark ground.
func _person_rim(feet: Vector2, h: float, c: Color, rim: Color) -> void:
	var w := maxf(2.0, h * 0.012)
	var ph := feet.x * 0.071 + feet.y * 0.013
	for o: Vector2 in [Vector2(-w, 0), Vector2(w, 0), Vector2(0, -w), Vector2(w * 0.7, -w * 0.7)]:
		_person(feet + o, h, rim, ph)
	_person(feet, h, c, ph)


func _flicker(speed: float, amount: float) -> float:
	return 1.0 - amount * (0.5 + 0.5 * sin(t * speed) * sin(t * speed * 1.73 + 1.1))


# --- styles --------------------------------------------------------------

func _draw_red_light() -> void:
	var s := _s()
	_gradient(Color(0.02, 0.025, 0.07), Color(0.10, 0.03, 0.05), 0.0, 0.64)
	_gradient(Color(0.06, 0.02, 0.03), Color(0.02, 0.01, 0.02), 0.64, 1.0)
	# far city
	for c in _city:
		var col := Color(1.0, 0.8, 0.55, 0.12 * c.z)
		draw_circle(_p(c.x, c.y), 2.0 + 3.0 * c.z, col)
	# traffic light
	var pulse := 0.9 + 0.1 * sin(t * 1.4)
	_rect(0.655, 0.20, 0.665, 0.64, Color(0.03, 0.03, 0.04))
	_rect(0.62, 0.12, 0.70, 0.30, Color(0.04, 0.04, 0.05))
	var red := _p(0.66, 0.155)
	_glow(red, s.x * 0.34, Color(1.0, 0.12, 0.08), 1.6 * pulse)
	draw_circle(red, s.x * 0.026, Color(1.0, 0.35, 0.28))
	draw_circle(_p(0.66, 0.21), s.x * 0.022, Color(0.12, 0.08, 0.02))
	draw_circle(_p(0.66, 0.265), s.x * 0.022, Color(0.02, 0.08, 0.04))
	# wet road reflections
	draw_polygon(
		PackedVector2Array([_p(0.62, 0.66), _p(0.70, 0.66), _p(0.78, 1.0), _p(0.54, 1.0)]),
		PackedColorArray([Color(1, 0.1, 0.08, 0.30 * pulse), Color(1, 0.1, 0.08, 0.30 * pulse),
			Color(1, 0.1, 0.08, 0.0), Color(1, 0.1, 0.08, 0.0)]))
	# the car (side view, facing right) — driver window down
	var car := Color(0.025, 0.022, 0.03)
	draw_colored_polygon(PackedVector2Array([
		_p(0.26, 0.70), _p(0.26, 0.62), _p(0.38, 0.60), _p(0.48, 0.52), _p(0.74, 0.52),
		_p(0.84, 0.60), _p(0.94, 0.62), _p(0.96, 0.70)]), car)
	# lit window, the man inside, his arm out with the folded note
	draw_colored_polygon(PackedVector2Array([_p(0.51, 0.545), _p(0.71, 0.545), _p(0.78, 0.60), _p(0.48, 0.60)]),
		Color(0.22, 0.10, 0.08))
	_person_rim(_p(0.63, 0.64), s.y * 0.16, Color(0.05, 0.03, 0.03), Color(0.45, 0.20, 0.14))
	# the car door hides him below the window
	draw_colored_polygon(PackedVector2Array([_p(0.26, 0.70), _p(0.26, 0.62), _p(0.38, 0.60), _p(0.84, 0.60),
		_p(0.94, 0.62), _p(0.96, 0.70)]), car)
	draw_line(_p(0.58, 0.59), _p(0.49, 0.585), Color(0.06, 0.035, 0.035), s.x * 0.022)
	draw_rect(Rect2(_p(0.445, 0.575), _p(0.05, 0.016)), Color(0.78, 0.55, 0.75))
	# taillight
	draw_circle(_p(0.265, 0.645), s.x * 0.012, Color(1.0, 0.2, 0.15))
	_glow(_p(0.265, 0.645), s.x * 0.08, Color(1.0, 0.1, 0.1), 0.8)
	# wheels
	draw_circle(_p(0.38, 0.70), s.x * 0.05, Color(0.01, 0.01, 0.01))
	draw_circle(_p(0.83, 0.70), s.x * 0.05, Color(0.01, 0.01, 0.01))
	# the child at the window, reaching
	var child := Color(0.015, 0.01, 0.015)
	_person_rim(_p(0.40, 0.75), s.y * 0.15, child, Color(0.75, 0.16, 0.12, 0.9 * pulse))
	draw_line(_p(0.415, 0.65), _p(0.445, 0.595), Color(0.75, 0.16, 0.12, 0.9 * pulse), s.x * 0.024)
	draw_line(_p(0.415, 0.65), _p(0.445, 0.595), child, s.x * 0.014)
	# rain
	for r in _rain:
		var y := fmod(r.y + t * 0.55 * r.z, 1.0)
		var a := _p(r.x, y)
		draw_line(a, a + Vector2(-s.x * 0.006, s.y * 0.028 * r.z), Color(0.7, 0.7, 0.9, 0.22), 1.5)


func _draw_letter() -> void:
	var s := _s()
	var f := _flicker(7.0, 0.12)
	_gradient(Color(0.05, 0.03, 0.02), Color(0.02, 0.01, 0.008))
	# desk
	_gradient(Color(0.16 * f, 0.09 * f, 0.05 * f), Color(0.05, 0.025, 0.015), 0.62, 1.0)
	# lamp cone
	var lamp := _p(0.60, 0.24)
	draw_polygon(PackedVector2Array([lamp + Vector2(-s.x * 0.04, 0), lamp + Vector2(s.x * 0.04, 0), _p(0.95, 0.70), _p(0.25, 0.70)]),
		PackedColorArray([Color(1, 0.7, 0.35, 0.40 * f), Color(1, 0.7, 0.35, 0.40 * f), Color(1, 0.6, 0.3, 0.0), Color(1, 0.6, 0.3, 0.0)]))
	draw_colored_polygon(PackedVector2Array([lamp + Vector2(-s.x * 0.06, s.y * 0.005), lamp + Vector2(s.x * 0.06, s.y * 0.005),
		lamp + Vector2(s.x * 0.03, -s.y * 0.05), lamp + Vector2(-s.x * 0.03, -s.y * 0.05)]), Color(0.08, 0.05, 0.03))
	draw_line(lamp + Vector2(0, -s.y * 0.05), _p(0.80, 0.02), Color(0.06, 0.04, 0.03), 4)
	_glow(lamp + Vector2(0, s.y * 0.01), s.x * 0.22, Color(1, 0.7, 0.35), 1.4 * f)
	# paper, slightly turned
	var c := _p(0.52, 0.71)
	var u := Vector2(cos(-0.08), sin(-0.08)) * s.x * 0.22
	var v := Vector2(-sin(-0.08), cos(-0.08)) * s.y * 0.085
	draw_colored_polygon(PackedVector2Array([c - u - v, c + u - v, c + u + v, c - u + v]), Color(0.86 * f, 0.78 * f, 0.60 * f))
	for i in 6:
		var k := -0.7 + i * 0.26
		var length := 0.85 if i < 5 else 0.32
		var a := c - u * 0.85 + v * k
		draw_line(a, a + u * 1.7 * length, Color(0.15, 0.10, 0.08, 0.7), 2)
	# pen resting where the sentence stops
	var tip := c - u * 0.85 + u * 1.7 * 0.32 + v * 0.6
	draw_line(tip, tip + Vector2(s.x * 0.09, -s.y * 0.06), Color(0.03, 0.02, 0.02), 6)
	# someone sitting in front of it, back to us
	_person(_p(0.20, 1.06), s.y * 0.55, Color(0.012, 0.008, 0.006))


func _draw_wrong_door() -> void:
	var s := _s()
	var tv := 0.75 + 0.25 * sin(t * 13.0) * sin(t * 5.3)
	_gradient(Color(0.03, 0.035, 0.05), Color(0.01, 0.012, 0.02))
	var light := Color(0.70 * tv, 0.80 * tv, 0.98 * tv)
	_glow(_p(0.51, 0.50), s.x * 0.5, Color(0.6, 0.75, 1.0), 1.2 * tv)
	_rect(0.40, 0.22, 0.62, 0.80, light)
	# floor spill
	draw_polygon(PackedVector2Array([_p(0.40, 0.80), _p(0.62, 0.80), _p(0.80, 1.0), _p(0.25, 1.0)]),
		PackedColorArray([Color(light, 0.5), Color(light, 0.5), Color(light, 0.0), Color(light, 0.0)]))
	# open door leaf
	draw_colored_polygon(PackedVector2Array([_p(0.62, 0.22), _p(0.70, 0.18), _p(0.70, 0.86), _p(0.62, 0.80)]), Color(0.05, 0.05, 0.07))
	# the one holding the door, smiling — we only see the shape
	var holder := Color(0.02, 0.02, 0.03)
	_person(_p(0.50, 0.80), s.y * 0.40, holder)
	draw_line(_p(0.55, 0.52), _p(0.62, 0.50), holder, s.x * 0.022)
	# someone waiting in the dark — barely there
	if after:
		_person(_p(0.84, 0.90), s.y * 0.26, Color(0.05, 0.055, 0.07))
		for i in 3:
			_rect(0.88 + i * 0.02, 0.74, 0.895 + i * 0.02, 0.76, Color(0.6, 0.6, 0.6, 0.6))
	else:
		_person(_p(0.86, 0.90), s.y * 0.46, Color(0.045, 0.05, 0.065))
	draw_line(_p(0.80, 0.52), _p(0.80, 0.80), Color(0.25, 0.32, 0.45, 0.25 * tv), 2)


func _draw_waiting() -> void:
	var s := _s()
	var on := 1.0
	var phase := fmod(t * 0.4, 1.0)
	if phase > 0.90:
		on = 0.35 if int(t * 22.0) % 2 == 0 else 1.0
	_gradient(Color(0.20 * on, 0.25 * on, 0.22 * on), Color(0.10, 0.12, 0.11), 0.0, 0.58)
	_gradient(Color(0.16, 0.18, 0.17), Color(0.07, 0.08, 0.08), 0.58, 1.0)
	# fluorescent tube
	_rect(0.25, 0.085, 0.75, 0.10, Color(0.85 * on, 1.0 * on, 0.92 * on))
	_glow(_p(0.5, 0.093), s.x * 0.4, Color(0.7, 1.0, 0.85), 0.9 * on)
	# queue display
	_rect(0.72, 0.20, 0.88, 0.26, Color(0.03, 0.02, 0.02))
	var font := ThemeDB.fallback_font
	draw_string(font, _p(0.735, 0.248), "A 47", HORIZONTAL_ALIGNMENT_LEFT, -1, int(s.x * 0.05), Color(1.0, 0.25, 0.15))
	# chairs
	for i in 5:
		var x := 0.14 + i * 0.16
		var chair := Color(0.22, 0.32, 0.42)
		_rect(x, 0.50, x + 0.12, 0.62, chair.darkened(0.15))
		_rect(x, 0.62, x + 0.12, 0.65, chair)
		_rect(x + 0.01, 0.65, x + 0.02, 0.74, Color(0.1, 0.1, 0.1))
		_rect(x + 0.10, 0.65, x + 0.11, 0.74, Color(0.1, 0.1, 0.1))
	# the woman with the phone, seated on the middle chair
	var w := Color(0.03, 0.035, 0.035)
	var hip := _p(0.52, 0.63)
	draw_circle(hip + Vector2(0, -s.y * 0.21), s.y * 0.026, w)
	draw_colored_polygon(PackedVector2Array([hip + Vector2(-s.x * 0.05, 0), hip + Vector2(-s.x * 0.065, -s.y * 0.17),
		hip + Vector2(s.x * 0.065, -s.y * 0.17), hip + Vector2(s.x * 0.05, 0)]), w)
	draw_colored_polygon(PackedVector2Array([hip + Vector2(-s.x * 0.05, 0), hip + Vector2(s.x * 0.05, -s.y * 0.02),
		hip + Vector2(s.x * 0.06, s.y * 0.11), hip + Vector2(-s.x * 0.02, s.y * 0.11)]), w)
	# phone, turning in her hands
	var pc := hip + Vector2(0, -s.y * 0.06)
	var ang := sin(t * 1.3) * 1.2
	var pu := Vector2(cos(ang), sin(ang)) * s.x * 0.018
	var pv := Vector2(-sin(ang), cos(ang)) * s.x * 0.032
	draw_colored_polygon(PackedVector2Array([pc - pu - pv, pc + pu - pv, pc + pu + pv, pc - pu + pv]), Color(0.75, 0.92, 1.0))
	_glow(pc, s.x * 0.08, Color(0.7, 0.9, 1.0), 0.8)
	if after:
		# a man on the phone, two chairs away
		var mh := _p(0.20, 0.63)
		var m := Color(0.035, 0.035, 0.04)
		draw_circle(mh + Vector2(0, -s.y * 0.23), s.y * 0.028, m)
		draw_colored_polygon(PackedVector2Array([mh + Vector2(-s.x * 0.06, 0), mh + Vector2(-s.x * 0.07, -s.y * 0.19),
			mh + Vector2(s.x * 0.07, -s.y * 0.19), mh + Vector2(s.x * 0.06, 0)]), m)
		draw_line(mh + Vector2(s.x * 0.05, -s.y * 0.18), mh + Vector2(s.x * 0.03, -s.y * 0.23), m, s.x * 0.02)


func _draw_train() -> void:
	var s := _s()
	_gradient(Color(0.015, 0.015, 0.03), Color(0.03, 0.03, 0.045), 0.0, 0.66)
	# train body
	_rect(-0.1, 0.27, 1.1, 0.66, Color(0.10, 0.11, 0.13))
	for i in 6:
		var x := -0.05 + i * 0.2
		if i == 2:
			continue
		_rect(x, 0.33, x + 0.13, 0.45, Color(0.85, 0.80, 0.66))
	# the open door
	_rect(0.36, 0.30, 0.54, 0.66, Color(0.95, 0.90, 0.76))
	_glow(_p(0.45, 0.48), s.x * 0.35, Color(1.0, 0.92, 0.75), 1.0)
	draw_polygon(PackedVector2Array([_p(0.36, 0.66), _p(0.54, 0.66), _p(0.62, 0.86), _p(0.28, 0.86)]),
		PackedColorArray([Color(1, 0.92, 0.75, 0.35), Color(1, 0.92, 0.75, 0.35), Color(1, 0.92, 0.75, 0.0), Color(1, 0.92, 0.75, 0.0)]))
	# platform
	_gradient(Color(0.09, 0.09, 0.10), Color(0.03, 0.03, 0.035), 0.66, 1.0)
	_rect(0.0, 0.69, 1.0, 0.70, Color(0.65, 0.55, 0.15))
	# one suitcase, nobody
	var sc := Color(0.04, 0.035, 0.035)
	_rect(0.56, 0.74, 0.66, 0.84, sc)
	draw_arc(_p(0.61, 0.74), s.x * 0.025, PI, TAU, 10, sc, 4)
	if after:
		for i in 4:
			_rect(0.565 + i * 0.022, 0.725, 0.583 + i * 0.022, 0.74, Color(0.85, 0.85, 0.80))
	if finale:
		# a man in a coat, a young man, an old man — apart, not looking at each other
		_person_rim(_p(0.36, 0.90), s.y * 0.30, Color(0.03, 0.03, 0.035), Color(1, 0.92, 0.75, 0.5))
		_person_rim(_p(0.50, 0.92), s.y * 0.26, Color(0.03, 0.03, 0.035), Color(1, 0.92, 0.75, 0.5))
		_person_rim(_p(0.65, 0.91), s.y * 0.29, Color(0.03, 0.03, 0.035), Color(1, 0.92, 0.75, 0.5))
	# headlight of the next one sweeping past now and then
	var sweep := fmod(t * 0.18, 1.0)
	if sweep < 0.35:
		var x := lerpf(-0.3, 1.3, sweep / 0.35)
		draw_polygon(PackedVector2Array([_p(x - 0.08, 0.0), _p(x + 0.08, 0.0), _p(x + 0.2, 1.0), _p(x - 0.2, 1.0)]),
			PackedColorArray([Color(1, 1, 0.95, 0.0), Color(1, 1, 0.95, 0.0), Color(1, 1, 0.95, 0.12), Color(1, 1, 0.95, 0.12)]))


# --- shared bits for the life scenes -------------------------------------

func _poly(pts: Array, c: Color) -> void:
	var out := PackedVector2Array()
	for v: Vector2 in pts:
		out.append(_p(v.x, v.y))
	draw_colored_polygon(out, c)


func _rain_layer(col: Color, amount: int = 90, speed: float = 0.55, slant: float = -0.006) -> void:
	var s := _s()
	for i in mini(amount, _rain.size()):
		var r: Vector3 = _rain[i]
		var y := fmod(r.y + t * speed * r.z, 1.0)
		var a := _p(r.x, y)
		draw_line(a, a + Vector2(s.x * slant, s.y * 0.03 * r.z), col, 1.0)


## Drops sitting on glass, sliding now and then.
func _drops(rect: Rect2, col: Color) -> void:
	var s := _s()
	for i in 40:
		var r: Vector3 = _rain[i]
		var slide := fmod(t * 0.04 * r.z + r.y, 1.0) if i % 5 == 0 else r.y
		var p := Vector2(rect.position.x + r.x * rect.size.x, rect.position.y + slide * rect.size.y)
		draw_circle(_p(p.x, p.y), maxf(1.0, s.x * 0.006 * r.z), col)


func _lit_windows(y0: float, y1: float, seed_n: int, col: Color) -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = seed_n
	for i in 14:
		var x := rng.randf()
		var y := rng.randf_range(y0, y1)
		if rng.randf() < 0.55:
			_rect(x, y, x + 0.025, y + 0.02, col * Color(1, 1, 1, rng.randf_range(0.4, 1.0)))


func _draw_dark() -> void:
	_gradient(Color(0.02, 0.02, 0.03), Color(0.0, 0.0, 0.0))
	_rain_layer(Color(0.5, 0.5, 0.6, 0.12), 40, 0.3)


# --- ADAM ----------------------------------------------------------------

func _draw_car_interior(green: bool) -> void:
	var s := _s()
	var sig := Color(0.25, 1.0, 0.45) if green else Color(1.0, 0.14, 0.10)
	_gradient(Color(0.03, 0.03, 0.07), sig * Color(0.18, 0.08, 0.08) + Color(0.04, 0.03, 0.05), 0.0, 0.62)
	# city ahead
	_rect(0.0, 0.40, 0.22, 0.62, Color(0.03, 0.03, 0.05))
	_rect(0.70, 0.34, 1.0, 0.62, Color(0.03, 0.03, 0.05))
	_rect(0.24, 0.46, 0.40, 0.62, Color(0.04, 0.035, 0.05))
	_lit_windows(0.36, 0.58, 7, Color(1.0, 0.8, 0.5, 0.5))
	# road and the light
	_gradient(Color(0.05, 0.04, 0.05), Color(0.02, 0.02, 0.03), 0.62, 1.0)
	var lamp := _p(0.60, 0.26)
	_rect(0.595, 0.30, 0.605, 0.62, Color(0.02, 0.02, 0.03))
	_rect(0.57, 0.18, 0.63, 0.34, Color(0.03, 0.03, 0.04))
	_glow(lamp + (Vector2(0, s.y * 0.05) if green else Vector2.ZERO), s.x * 0.3, sig, 1.4)
	draw_circle(_p(0.60, 0.215), s.x * 0.018, Color(1, 0.35, 0.3) if not green else Color(0.15, 0.05, 0.05))
	draw_circle(_p(0.60, 0.30), s.x * 0.018, Color(0.4, 1.0, 0.55) if green else Color(0.03, 0.08, 0.04))
	draw_polygon(PackedVector2Array([_p(0.56, 0.62), _p(0.64, 0.62), _p(0.70, 0.78), _p(0.50, 0.78)]),
		PackedColorArray([Color(sig, 0.25), Color(sig, 0.25), Color(sig, 0.0), Color(sig, 0.0)]))
	# glass: drops and a wiper
	_drops(Rect2(0.05, 0.05, 0.9, 0.62), Color(0.8, 0.8, 1.0, 0.18))
	var ang := -0.2 - 1.2 * (0.5 + 0.5 * sin(t * 1.6))
	var piv := _p(0.30, 0.80)
	draw_line(piv, piv + Vector2(cos(ang), sin(ang)) * s.x * 0.55, Color(0.01, 0.01, 0.01), maxf(2.0, s.x * 0.012))
	# A-pillars, dashboard, wheel
	_poly([Vector2(0, 0), Vector2(0.10, 0), Vector2(0.0, 0.70)], Color(0.015, 0.012, 0.015))
	_poly([Vector2(0.90, 0), Vector2(1, 0), Vector2(1, 0.70)], Color(0.015, 0.012, 0.015))
	_poly([Vector2(0, 0.70), Vector2(1, 0.66), Vector2(1, 1), Vector2(0, 1)], Color(0.025, 0.02, 0.025))
	draw_arc(_p(0.30, 1.02), s.x * 0.24, PI * 1.08, PI * 1.92, 24, Color(0.01, 0.01, 0.012), maxf(3.0, s.x * 0.035))
	_rect(0.62, 0.74, 0.74, 0.78, sig * Color(0.5, 0.5, 0.5, 0.6))


func _draw_car_window(open: bool) -> void:
	var s := _s()
	# street seen through the side window
	_gradient(Color(0.05, 0.03, 0.06), Color(0.14, 0.04, 0.05), 0.08, 0.70)
	_lit_windows(0.12, 0.40, 3, Color(1.0, 0.75, 0.5, 0.35))
	_glow(_p(0.85, 0.12), s.x * 0.35, Color(1.0, 0.12, 0.08), 1.0)
	_rain_layer(Color(0.7, 0.7, 0.9, 0.22), 60)
	# the child
	var kid := Color(0.02, 0.012, 0.016)
	var rim := Color(0.85, 0.2, 0.15, 0.6)
	var kf := _p(0.52, 1.12)
	_person_rim(kf, s.y * 0.80, kid, rim)
	# tissue packets in a raised hand
	draw_line(_p(0.43, 0.74), _p(0.37, 0.58), kid, s.x * 0.045)
	for i in 3:
		_rect(0.31 + i * 0.035, 0.53, 0.34 + i * 0.035, 0.58, Color(0.85, 0.85, 0.80))
	if not open:
		# glass: reflection and condensation
		_poly([Vector2(0.08, 0.08), Vector2(0.92, 0.08), Vector2(0.92, 0.70), Vector2(0.08, 0.70)], Color(0.6, 0.65, 0.8, 0.10))
		_drops(Rect2(0.08, 0.08, 0.84, 0.62), Color(0.85, 0.85, 1.0, 0.25))
		var knock := absf(sin(t * 3.0))
		if knock > 0.9:
			_glow(_p(0.62, 0.40), s.x * 0.06, Color(1, 1, 1), 0.6)
	else:
		# window down: the note between two hands
		_rect(0.08, 0.66, 0.92, 0.70, Color(0.25, 0.28, 0.35, 0.6))
		draw_line(_p(0.05, 0.92), _p(0.30, 0.66), Color(0.05, 0.035, 0.035), s.x * 0.06)
		_rect(0.27, 0.62, 0.37, 0.66, Color(0.80, 0.56, 0.76))
	# door frame around the window
	_poly([Vector2(0, 0), Vector2(1, 0), Vector2(1, 0.08), Vector2(0, 0.08)], Color(0.03, 0.025, 0.03))
	_poly([Vector2(0, 0), Vector2(0.08, 0), Vector2(0.08, 1), Vector2(0, 1)], Color(0.03, 0.025, 0.03))
	_poly([Vector2(0.92, 0), Vector2(1, 0), Vector2(1, 1), Vector2(0.92, 1)], Color(0.03, 0.025, 0.03))
	_poly([Vector2(0, 0.70), Vector2(1, 0.70), Vector2(1, 1), Vector2(0, 1)], Color(0.045, 0.035, 0.04))
	_rect(0.60, 0.78, 0.78, 0.80, Color(0.12, 0.08, 0.08))


# --- ÇOCUK ---------------------------------------------------------------

func _draw_glass_reflection() -> void:
	var s := _s()
	# the car body and its dark window
	_gradient(Color(0.06, 0.03, 0.05), Color(0.02, 0.01, 0.02))
	_poly([Vector2(0.0, 0.18), Vector2(1.0, 0.12), Vector2(1.0, 0.75), Vector2(0.0, 0.80)], Color(0.05, 0.05, 0.07))
	_poly([Vector2(0.06, 0.22), Vector2(0.94, 0.17), Vector2(0.94, 0.70), Vector2(0.06, 0.74)], Color(0.07, 0.07, 0.10))
	# inside: a man turning his head away, lit by his phone
	_person(_p(0.70, 0.95), s.y * 0.75, Color(0.035, 0.035, 0.05))
	_glow(_p(0.62, 0.55), s.x * 0.12, Color(0.5, 0.7, 1.0), 0.6)
	_rect(0.60, 0.53, 0.635, 0.58, Color(0.6, 0.8, 1.0, 0.8))
	# on the glass: your own face
	var me := Color(0.75, 0.25, 0.2, 0.22)
	draw_circle(_p(0.33, 0.40), s.x * 0.11, me)
	_poly([Vector2(0.18, 0.74), Vector2(0.22, 0.54), Vector2(0.44, 0.54), Vector2(0.48, 0.74)], me)
	_drops(Rect2(0.06, 0.2, 0.88, 0.52), Color(0.9, 0.9, 1.0, 0.25))
	_rain_layer(Color(0.7, 0.7, 0.9, 0.18), 50)
	_glow(_p(0.95, 0.05), s.x * 0.4, Color(1.0, 0.12, 0.08), 0.7)


func _draw_market() -> void:
	var s := _s()
	var hum := 0.96 + 0.04 * sin(t * 50.0)
	_gradient(Color(0.30 * hum, 0.33 * hum, 0.30 * hum), Color(0.16, 0.17, 0.16), 0.0, 0.70)
	_gradient(Color(0.20, 0.21, 0.20), Color(0.10, 0.10, 0.10), 0.70, 1.0)
	for i in 3:
		_rect(0.08 + i * 0.32, 0.04, 0.28 + i * 0.32, 0.06, Color(0.95, 1.0, 0.95))
	# shelves with things on them
	var rng := RandomNumberGenerator.new()
	rng.seed = 11
	for row in 4:
		var y := 0.16 + row * 0.12
		_rect(0.0, y + 0.08, 0.55, y + 0.09, Color(0.35, 0.35, 0.33))
		var x := 0.01
		while x < 0.53:
			var w := rng.randf_range(0.025, 0.05)
			var h := rng.randf_range(0.04, 0.075)
			_rect(x, y + 0.08 - h, x + w, y + 0.08, Color.from_hsv(rng.randf(), 0.5, rng.randf_range(0.4, 0.8)))
			x += w + 0.006
	# window to the street: rain, a red glow
	_rect(0.62, 0.10, 0.98, 0.55, Color(0.05, 0.04, 0.07))
	_glow(_p(0.86, 0.22), s.x * 0.15, Color(1.0, 0.15, 0.1), 0.8)
	for i in 20:
		var r: Vector3 = _rain[i]
		var y := fmod(r.y + t * 0.5 * r.z, 1.0) * 0.45 + 0.10
		var a := _p(0.62 + r.x * 0.36, y)
		draw_line(a, a + Vector2(0, s.y * 0.02), Color(0.7, 0.7, 0.9, 0.3), 1.0)
	# counter, chocolate rack, the queue
	_rect(0.55, 0.62, 1.0, 0.72, Color(0.25, 0.22, 0.20))
	for i in 6:
		_rect(0.58 + i * 0.03, 0.57, 0.605 + i * 0.03, 0.62, Color(0.55, 0.25, 0.15) if i % 2 == 0 else Color(0.85, 0.75, 0.2))
	var q := Color(0.08, 0.08, 0.09)
	_person(_p(0.72, 0.98), s.y * 0.62, q)
	_person(_p(0.56, 1.0), s.y * 0.66, q * Color(1.2, 1.2, 1.2))
	# the child, last in line: water and bread
	var kid := Color(0.05, 0.04, 0.05)
	_person(_p(0.36, 1.0), s.y * 0.42, kid)
	_rect(0.26, 0.80, 0.29, 0.88, Color(0.6, 0.8, 0.95))
	_rect(0.41, 0.80, 0.48, 0.84, Color(0.85, 0.65, 0.35))
	if _f("chocolate"):
		_rect(0.42, 0.85, 0.46, 0.87, Color(0.55, 0.25, 0.15))


func _draw_empty_street() -> void:
	var s := _s()
	_gradient(Color(0.02, 0.03, 0.05), Color(0.03, 0.06, 0.05), 0.0, 0.62)
	_lit_windows(0.10, 0.45, 21, Color(1.0, 0.8, 0.5, 0.25))
	_gradient(Color(0.04, 0.06, 0.05), Color(0.015, 0.02, 0.02), 0.62, 1.0)
	# green, for nobody
	var g := Color(0.25, 1.0, 0.45)
	_rect(0.795, 0.12, 0.805, 0.62, Color(0.02, 0.02, 0.03))
	_rect(0.77, 0.08, 0.83, 0.24, Color(0.03, 0.03, 0.04))
	_glow(_p(0.80, 0.20), s.x * 0.28, g, 1.3)
	draw_circle(_p(0.80, 0.20), s.x * 0.016, Color(0.5, 1.0, 0.6))
	draw_polygon(PackedVector2Array([_p(0.74, 0.64), _p(0.86, 0.64), _p(0.98, 1.0), _p(0.62, 1.0)]),
		PackedColorArray([Color(g, 0.25), Color(g, 0.25), Color(g, 0.0), Color(g, 0.0)]))
	# market door spilling light on the left
	_rect(0.0, 0.30, 0.18, 0.66, Color(0.85, 0.95, 0.85))
	draw_polygon(PackedVector2Array([_p(0.0, 0.66), _p(0.18, 0.66), _p(0.36, 1.0), _p(0.0, 1.0)]),
		PackedColorArray([Color(0.8, 0.95, 0.8, 0.3), Color(0.8, 0.95, 0.8, 0.3), Color(0.8, 0.95, 0.8, 0.0), Color(0.8, 0.95, 0.8, 0.0)]))
	# the curb where the car was
	_rect(0.0, 0.70, 1.0, 0.715, Color(0.12, 0.12, 0.12))
	# a small figure with a bag
	var kid := Color(0.01, 0.012, 0.012)
	_person_rim(_p(0.30, 0.86), s.y * 0.30, kid, Color(0.6, 0.9, 0.65, 0.6))
	_rect(0.33, 0.76, 0.37, 0.81, Color(0.85, 0.85, 0.82))
	_rain_layer(Color(0.7, 0.8, 0.8, 0.22), 80)


func _draw_uphill() -> void:
	var s := _s()
	_gradient(Color(0.03, 0.03, 0.06), Color(0.06, 0.05, 0.08), 0.0, 1.0)
	# houses climbing to the right
	for i in 5:
		var x := 0.15 + i * 0.18
		var top := 0.55 - i * 0.07
		_rect(x, top, x + 0.17, 1.0, Color(0.05 + i * 0.004, 0.045, 0.06))
		_poly([Vector2(x - 0.01, top), Vector2(x + 0.085, top - 0.07), Vector2(x + 0.18, top)], Color(0.04, 0.035, 0.05))
	# one window: warm, with a shadow passing
	var wx := 0.79
	var wy := 0.32
	_rect(wx, wy, wx + 0.07, wy + 0.08, Color(1.0, 0.75, 0.40))
	_glow(_p(wx + 0.035, wy + 0.04), s.x * 0.18, Color(1.0, 0.7, 0.35), 0.9)
	var sh := fmod(t * 0.25, 1.0)
	if sh < 0.5:
		_rect(wx + sh * 0.1, wy, wx + sh * 0.1 + 0.03, wy + 0.08, Color(0.25, 0.15, 0.08))
	# the slope
	_poly([Vector2(0, 1.0), Vector2(0, 0.88), Vector2(1, 0.55), Vector2(1, 1.0)], Color(0.07, 0.065, 0.07))
	# street lamp
	_rect(0.40, 0.40, 0.41, 0.76, Color(0.02, 0.02, 0.02))
	_glow(_p(0.405, 0.40), s.x * 0.2, Color(1.0, 0.85, 0.55), 0.9)
	# the child walking up
	var kid := Color(0.012, 0.01, 0.012)
	_person_rim(_p(0.30, 0.80), s.y * 0.22, kid, Color(1.0, 0.8, 0.5, 0.5))
	if _f("errand") and not _f("returned_goods") and not _f("waited_long"):
		_rect(0.32, 0.72, 0.35, 0.76, Color(0.85, 0.85, 0.82))
	_rain_layer(Color(0.7, 0.7, 0.9, 0.2), 70)


# --- BABA ----------------------------------------------------------------

func _draw_pickup_cab() -> void:
	var s := _s()
	var green := fmod(t * 0.12, 1.0) > 0.6
	var sig := Color(0.25, 1.0, 0.45) if green else Color(1.0, 0.14, 0.10)
	_gradient(Color(0.04, 0.04, 0.06), Color(0.08, 0.06, 0.07), 0.0, 0.60)
	_gradient(Color(0.05, 0.05, 0.06), Color(0.03, 0.03, 0.04), 0.60, 1.0)
	_glow(_p(0.80, 0.14), s.x * 0.25, sig, 1.1)
	draw_circle(_p(0.80, 0.14), s.x * 0.016, sig.lightened(0.3))
	# the car in front — rear view
	var car := Color(0.03, 0.03, 0.04)
	_poly([Vector2(0.22, 0.62), Vector2(0.28, 0.44), Vector2(0.62, 0.44), Vector2(0.68, 0.62)], car)
	_rect(0.18, 0.60, 0.72, 0.74, car)
	_rect(0.30, 0.47, 0.60, 0.56, Color(0.10, 0.08, 0.09))
	for x in [0.22, 0.65]:
		_rect(x, 0.62, x + 0.05, 0.655, Color(1.0, 0.2, 0.15))
		_glow(_p(x + 0.025, 0.64), s.x * 0.07, Color(1.0, 0.15, 0.1), 0.9)
	# a small figure at its window — face lost in the rain
	_person(_p(0.80, 0.74), s.y * 0.28, Color(0.025, 0.02, 0.025))
	for i in 2:
		_rect(0.84, 0.56 + i * 0.025, 0.87, 0.58 + i * 0.025, Color(0.7, 0.7, 0.68))
	_drops(Rect2(0.05, 0.05, 0.9, 0.62), Color(0.8, 0.8, 1.0, 0.2))
	_rain_layer(Color(0.7, 0.7, 0.9, 0.25), 80, 0.7)
	# dashboard, wheel, a hand near the horn
	_poly([Vector2(0, 0.74), Vector2(1, 0.72), Vector2(1, 1), Vector2(0, 1)], Color(0.035, 0.03, 0.03))
	draw_arc(_p(0.48, 1.08), s.x * 0.28, PI * 1.1, PI * 1.9, 24, Color(0.012, 0.01, 0.01), maxf(3.0, s.x * 0.04))
	draw_circle(_p(0.48, 1.0), s.x * 0.07, Color(0.02, 0.018, 0.016))
	_poly([Vector2(0.55, 0.92), Vector2(0.62, 0.86), Vector2(0.70, 0.88), Vector2(0.64, 0.96)], Color(0.12, 0.08, 0.06))
	_rect(0.08, 0.78, 0.20, 0.80, Color(0.6, 0.45, 0.2, 0.5))


func _draw_home_door() -> void:
	var s := _s()
	_gradient(Color(0.06, 0.045, 0.035), Color(0.025, 0.02, 0.018))
	# the stairwell light behind the open door
	_rect(0.32, 0.12, 0.68, 0.92, Color(0.55, 0.50, 0.35))
	_glow(_p(0.5, 0.25), s.x * 0.3, Color(0.9, 0.8, 0.5), 0.8)
	_poly([Vector2(0.68, 0.12), Vector2(0.80, 0.06), Vector2(0.80, 0.98), Vector2(0.68, 0.92)], Color(0.10, 0.07, 0.05))
	# the boy in the doorway, wet
	var kid := Color(0.02, 0.016, 0.014)
	_person(_p(0.50, 0.92), s.y * 0.48, kid)
	for i in 8:
		var r: Vector3 = _rain[i]
		var y := fmod(r.y + t * 0.3, 1.0) * 0.06 + 0.90
		draw_circle(_p(0.44 + r.x * 0.12, y), 1.0, Color(0.6, 0.6, 0.7, 0.6))
	if _f("brought_bag"):
		_rect(0.56, 0.70, 0.62, 0.78, Color(0.85, 0.85, 0.82))
	elif _f("gift") or _f("returned_goods") or _f("waited_long"):
		_rect(0.40, 0.66, 0.44, 0.68, Color(0.80, 0.56, 0.76))
	# floor and the father's room around
	_poly([Vector2(0, 0.92), Vector2(1, 0.92), Vector2(1, 1), Vector2(0, 1)], Color(0.05, 0.035, 0.03))
	_poly([Vector2(0, 0), Vector2(0.32, 0), Vector2(0.32, 1), Vector2(0, 1)], Color(0.035, 0.028, 0.024))


func _draw_home_inside() -> void:
	var s := _s()
	_gradient(Color(0.07, 0.05, 0.035), Color(0.03, 0.022, 0.018))
	# bare bulb
	draw_line(_p(0.45, 0.0), _p(0.45, 0.16), Color(0.02, 0.02, 0.02), 1.0)
	_glow(_p(0.45, 0.18), s.x * 0.45, Color(1.0, 0.8, 0.5), 1.2)
	draw_circle(_p(0.45, 0.18), s.x * 0.02, Color(1.0, 0.95, 0.8))
	# the boy's door, closed, a line of light under it
	_rect(0.72, 0.28, 0.92, 0.80, Color(0.10, 0.07, 0.05))
	_rect(0.72, 0.795, 0.92, 0.805, Color(1.0, 0.85, 0.55))
	# table and what is on it
	_rect(0.10, 0.64, 0.62, 0.67, Color(0.18, 0.12, 0.08))
	_rect(0.14, 0.67, 0.16, 0.86, Color(0.12, 0.08, 0.05))
	_rect(0.56, 0.67, 0.58, 0.86, Color(0.12, 0.08, 0.05))
	if _f("brought_bag"):
		_rect(0.28, 0.56, 0.38, 0.64, Color(0.82, 0.82, 0.80))
		_rect(0.40, 0.60, 0.48, 0.64, Color(0.80, 0.62, 0.35))
	elif _f("gift") or _f("returned_goods") or _f("waited_long"):
		_rect(0.32, 0.625, 0.40, 0.64, Color(0.80, 0.56, 0.76))
	else:
		for i in 3:
			draw_circle(_p(0.34 + i * 0.03, 0.635), maxf(1.0, s.x * 0.008), Color(0.7, 0.65, 0.5))
	# the father, sitting, head down
	var dad := Color(0.025, 0.02, 0.018)
	draw_circle(_p(0.22, 0.42), s.x * 0.05, dad)
	_poly([Vector2(0.12, 0.66), Vector2(0.14, 0.47), Vector2(0.30, 0.47), Vector2(0.32, 0.66)], dad)
	_rect(0.0, 0.86, 1.0, 1.0, Color(0.04, 0.03, 0.025))


func _draw_night_door() -> void:
	var s := _s()
	_gradient(Color(0.012, 0.012, 0.02), Color(0.0, 0.0, 0.0))
	# a hallway, a door, and the light under it — like the corridor
	_rect(0.30, 0.12, 0.70, 0.86, Color(0.035, 0.03, 0.03))
	_rect(0.32, 0.14, 0.68, 0.86, Color(0.05, 0.04, 0.035))
	var f := 0.8 + 0.2 * sin(t * 2.0)
	_rect(0.32, 0.855, 0.68, 0.865, Color(1.0, 0.82, 0.5) * Color(f, f, f))
	draw_polygon(PackedVector2Array([_p(0.32, 0.865), _p(0.68, 0.865), _p(0.85, 1.0), _p(0.15, 1.0)]),
		PackedColorArray([Color(1, 0.8, 0.5, 0.35 * f), Color(1, 0.8, 0.5, 0.35 * f), Color(1, 0.8, 0.5, 0.0), Color(1, 0.8, 0.5, 0.0)]))
	draw_circle(_p(0.63, 0.52), maxf(1.0, s.x * 0.01), Color(0.3, 0.25, 0.15))
	_rect(0.625, 0.56, 0.635, 0.575, Color(1.0, 0.8, 0.5, 0.7 * f))


func _draw_child_room() -> void:
	var s := _s()
	_gradient(Color(0.05, 0.04, 0.035), Color(0.015, 0.012, 0.01))
	# small lamp
	_glow(_p(0.80, 0.42), s.x * 0.3, Color(1.0, 0.75, 0.4), 1.0)
	_rect(0.78, 0.40, 0.82, 0.46, Color(1.0, 0.85, 0.6))
	# radiator with tissue packets drying on it
	_rect(0.06, 0.48, 0.40, 0.62, Color(0.18, 0.16, 0.14))
	for i in 6:
		_rect(0.07 + i * 0.055, 0.44, 0.11 + i * 0.055, 0.48, Color(0.85, 0.85, 0.80))
	# bed and the boy
	_rect(0.30, 0.66, 0.95, 0.80, Color(0.20, 0.16, 0.20))
	_rect(0.30, 0.80, 0.95, 0.84, Color(0.10, 0.08, 0.08))
	var kid := Color(0.06, 0.05, 0.06)
	draw_circle(_p(0.40, 0.63), s.x * 0.05, kid)
	_poly([Vector2(0.44, 0.60), Vector2(0.92, 0.58), Vector2(0.92, 0.67), Vector2(0.44, 0.68)], Color(0.30, 0.24, 0.30))
	if _f("chocolate"):
		draw_circle(_p(0.56, 0.62), s.x * 0.04, kid)
		_rect(0.48, 0.56, 0.53, 0.58, Color(0.55, 0.25, 0.15))
	if _f("gift") and not _f("father_harsh"):
		_rect(0.36, 0.69, 0.40, 0.70, Color(0.80, 0.56, 0.76))
	# seen through a crack: dark edges
	_rect(0.0, 0.0, 0.12, 1.0, Color(0, 0, 0, 0.85))
	_rect(0.88, 0.0, 1.0, 1.0, Color(0, 0, 0, 0.6))


# --- SON MEKTUP ----------------------------------------------------------

func _desk_lamp(f: float) -> void:
	var s := _s()
	_gradient(Color(0.05, 0.035, 0.025), Color(0.02, 0.012, 0.01))
	_glow(_p(0.72, 0.30), s.x * 0.45, Color(1.0, 0.72, 0.38), 1.3 * f)
	_poly([Vector2(0.64, 0.30), Vector2(0.80, 0.30), Vector2(0.76, 0.22), Vector2(0.68, 0.22)], Color(0.09, 0.06, 0.04))
	draw_line(_p(0.72, 0.22), _p(0.86, 0.02), Color(0.06, 0.04, 0.03), 2)
	_gradient(Color(0.20 * f, 0.12 * f, 0.07 * f), Color(0.06, 0.035, 0.02), 0.58, 1.0)


func _paper(c: Vector2, lines: int, last: float, f: float) -> void:
	var s := _s()
	var u := Vector2(cos(-0.06), sin(-0.06)) * s.x * 0.24
	var v := Vector2(-sin(-0.06), cos(-0.06)) * s.y * 0.17
	var pc := _p(c.x, c.y)
	draw_colored_polygon(PackedVector2Array([pc - u - v, pc + u - v, pc + u + v, pc - u + v]), Color(0.88 * f, 0.82 * f, 0.66 * f))
	for i in lines:
		var k := -0.75 + i * 0.2
		var length := 0.85 if i < lines - 1 else last
		var a := pc - u * 0.85 + v * k
		draw_line(a, a + u * 1.7 * length, Color(0.18, 0.12, 0.10, 0.75), 1.0)


func _hand_with_pen(at: Vector2) -> void:
	var s := _s()
	var hand := Color(0.10, 0.07, 0.05)
	draw_circle(_p(at.x, at.y), s.x * 0.05, hand)
	draw_line(_p(at.x - 0.02, at.y + 0.01), _p(at.x + 0.25, at.y + 0.25), hand, s.x * 0.06)
	draw_line(_p(at.x - 0.03, at.y - 0.02), _p(at.x - 0.08, at.y + 0.02), Color(0.02, 0.02, 0.02), 2)


func _draw_letter_blank() -> void:
	var f := _flicker(6.0, 0.1)
	_desk_lamp(f)
	_paper(Vector2(0.45, 0.72), 0, 0.0, f)
	_hand_with_pen(Vector2(0.62, 0.70))
	# a cup that went cold
	_rect(0.10, 0.56, 0.18, 0.66, Color(0.30, 0.28, 0.26) * f)
	_rect(0.11, 0.565, 0.17, 0.58, Color(0.12, 0.07, 0.04))


func _draw_phone_table() -> void:
	var s := _s()
	var f := _flicker(6.0, 0.08)
	_desk_lamp(f)
	_paper(Vector2(0.30, 0.74), 6, 0.4, f)
	# old phone, screen lit, a name
	var ring := 0.5 + 0.5 * sin(t * 9.0)
	_rect(0.56, 0.62, 0.76, 0.86, Color(0.04, 0.04, 0.05))
	_rect(0.575, 0.635, 0.745, 0.80, Color(0.55 + 0.3 * ring, 0.75, 0.95))
	_glow(_p(0.66, 0.72), s.x * 0.22, Color(0.6, 0.8, 1.0), 0.6 + 0.6 * ring)
	draw_string(ThemeDB.fallback_font, _p(0.585, 0.70), "Oğlum", HORIZONTAL_ALIGNMENT_LEFT, -1, int(s.x * 0.06), Color(0.05, 0.08, 0.12))


func _draw_postbox() -> void:
	var s := _s()
	_gradient(Color(0.05, 0.05, 0.08), Color(0.09, 0.08, 0.10), 0.0, 0.7)
	_lit_windows(0.1, 0.5, 31, Color(1.0, 0.8, 0.5, 0.3))
	_gradient(Color(0.08, 0.07, 0.08), Color(0.03, 0.03, 0.035), 0.7, 1.0)
	_glow(_p(0.25, 0.25), s.x * 0.3, Color(1.0, 0.85, 0.55), 0.8)
	_rect(0.245, 0.25, 0.255, 0.75, Color(0.02, 0.02, 0.02))
	# the yellow box
	var y := Color(0.85, 0.68, 0.12)
	_rect(0.46, 0.38, 0.70, 0.80, y)
	_poly([Vector2(0.46, 0.38), Vector2(0.58, 0.32), Vector2(0.70, 0.38)], y.darkened(0.2))
	_rect(0.50, 0.46, 0.66, 0.49, Color(0.08, 0.06, 0.02))
	draw_string(ThemeDB.fallback_font, _p(0.52, 0.60), "PTT", HORIZONTAL_ALIGNMENT_LEFT, -1, int(s.x * 0.07), Color(0.15, 0.10, 0.02))
	# the envelope, half in
	var drop := clampf(fmod(t * 0.3, 1.0) * 1.5, 0.0, 1.0)
	_rect(0.53, 0.40 + drop * 0.06, 0.63, 0.47, Color(0.92, 0.90, 0.84))
	_rect(0.585, 0.58, 0.62, 0.80, Color(0.02, 0.02, 0.02))
	_rain_layer(Color(0.7, 0.7, 0.9, 0.18), 50, 0.45)


func _draw_drawer() -> void:
	var s := _s()
	_gradient(Color(0.06, 0.045, 0.03), Color(0.02, 0.015, 0.01))
	_glow(_p(0.5, 0.0), s.x * 0.6, Color(1.0, 0.8, 0.5), 0.6)
	# the desk front and an open drawer seen from above
	_rect(0.05, 0.20, 0.95, 0.42, Color(0.16, 0.10, 0.06))
	_poly([Vector2(0.12, 0.42), Vector2(0.88, 0.42), Vector2(0.96, 0.92), Vector2(0.04, 0.92)], Color(0.10, 0.065, 0.04))
	_poly([Vector2(0.18, 0.46), Vector2(0.82, 0.46), Vector2(0.88, 0.86), Vector2(0.12, 0.86)], Color(0.05, 0.035, 0.025))
	# envelope with a stamp; an old photo under it
	_poly([Vector2(0.26, 0.60), Vector2(0.62, 0.56), Vector2(0.66, 0.76), Vector2(0.30, 0.80)], Color(0.80, 0.75, 0.62))
	_rect(0.55, 0.59, 0.60, 0.645, Color(0.75, 0.25, 0.20))
	draw_line(_p(0.34, 0.68), _p(0.52, 0.66), Color(0.2, 0.15, 0.1, 0.7), 1.0)
	_poly([Vector2(0.58, 0.66), Vector2(0.80, 0.64), Vector2(0.82, 0.80), Vector2(0.60, 0.82)], Color(0.35, 0.30, 0.25))
	_rect(0.6, 0.44, 0.7, 0.46, Color(0.5, 0.4, 0.25))


func _draw_envelope_door() -> void:
	var s := _s()
	_gradient(Color(0.04, 0.04, 0.05), Color(0.015, 0.015, 0.02))
	# a front door from inside, the floor, light from the stairwell under it
	_rect(0.22, 0.04, 0.78, 0.80, Color(0.09, 0.07, 0.06))
	_rect(0.26, 0.08, 0.74, 0.40, Color(0.075, 0.058, 0.05))
	_rect(0.26, 0.44, 0.74, 0.78, Color(0.075, 0.058, 0.05))
	_rect(0.66, 0.42, 0.70, 0.45, Color(0.5, 0.45, 0.3))
	_rect(0.22, 0.795, 0.78, 0.805, Color(1.0, 0.85, 0.55, 0.8))
	_gradient(Color(0.06, 0.05, 0.045), Color(0.03, 0.025, 0.02), 0.80, 1.0)
	# the envelope on the floor
	_poly([Vector2(0.36, 0.84), Vector2(0.62, 0.82), Vector2(0.66, 0.92), Vector2(0.38, 0.95)], Color(0.86, 0.82, 0.70))
	draw_line(_p(0.36, 0.84), _p(0.51, 0.90), Color(0.5, 0.45, 0.35), 1.0)
	draw_line(_p(0.62, 0.82), _p(0.51, 0.90), Color(0.5, 0.45, 0.35), 1.0)
	_glow(_p(0.5, 0.82), s.x * 0.25, Color(1.0, 0.85, 0.55), 0.4)


func _draw_old_room() -> void:
	var s := _s()
	_gradient(Color(0.10, 0.09, 0.08), Color(0.05, 0.045, 0.04))
	# daylight through a window, dust in it
	_rect(0.62, 0.12, 0.90, 0.50, Color(0.75, 0.78, 0.80))
	draw_polygon(PackedVector2Array([_p(0.62, 0.12), _p(0.90, 0.12), _p(0.60, 1.0), _p(0.20, 1.0)]),
		PackedColorArray([Color(0.9, 0.9, 0.85, 0.18), Color(0.9, 0.9, 0.85, 0.18), Color(0.9, 0.9, 0.85, 0.0), Color(0.9, 0.9, 0.85, 0.0)]))
	for i in 18:
		var r: Vector3 = _rain[i]
		var y := fmod(r.y + t * 0.02 * r.z, 1.0)
		draw_circle(_p(0.35 + r.x * 0.4, 0.2 + y * 0.7), 1.0, Color(1, 1, 0.9, 0.4))
	# the desk, the chair, boxes
	_rect(0.10, 0.60, 0.50, 0.63, Color(0.20, 0.13, 0.08))
	_rect(0.12, 0.63, 0.14, 0.85, Color(0.15, 0.10, 0.06))
	_rect(0.46, 0.63, 0.48, 0.85, Color(0.15, 0.10, 0.06))
	_rect(0.20, 0.54, 0.32, 0.60, Color(0.85, 0.82, 0.72))
	_rect(0.55, 0.70, 0.75, 0.88, Color(0.45, 0.35, 0.22))
	_rect(0.58, 0.62, 0.74, 0.70, Color(0.50, 0.40, 0.26))
	_rect(0.0, 0.88, 1.0, 1.0, Color(0.09, 0.07, 0.06))


# --- YANLIŞ KAPI ----------------------------------------------------------

func _draw_apartment_entry() -> void:
	var s := _s()
	_gradient(Color(0.05, 0.05, 0.07), Color(0.08, 0.08, 0.09), 0.0, 1.0)
	# building front and the glass door
	_rect(0.10, 0.0, 0.90, 0.86, Color(0.12, 0.11, 0.11))
	_rect(0.30, 0.18, 0.62, 0.86, Color(0.25, 0.30, 0.28))
	_rect(0.32, 0.20, 0.60, 0.84, Color(0.55, 0.62, 0.50, 0.6))
	_glow(_p(0.46, 0.35), s.x * 0.25, Color(0.8, 0.95, 0.75), 0.6)
	# buzzer panel
	_rect(0.66, 0.40, 0.76, 0.62, Color(0.35, 0.33, 0.30))
	for i in 5:
		_rect(0.68, 0.42 + i * 0.038, 0.74, 0.45 + i * 0.038, Color(0.75, 0.70, 0.55) if i == 1 else Color(0.55, 0.52, 0.45))
	_rect(0.0, 0.86, 1.0, 1.0, Color(0.05, 0.05, 0.055))
	# the courier with a box, and the man with flowers
	var c := Color(0.03, 0.03, 0.035)
	_person(_p(0.22, 0.98), s.y * 0.58, c)
	_rect(0.20, 0.62, 0.32, 0.72, Color(0.55, 0.40, 0.25))
	var m := Color(0.045, 0.04, 0.05)
	_person_rim(_p(0.80, 0.98), s.y * 0.62, m, Color(0.75, 0.85, 0.75, 0.35))
	for i in 5:
		draw_circle(_p(0.70 + (i % 3) * 0.025, 0.56 + (i / 3) * 0.025), maxf(1.5, s.x * 0.014), Color(0.85, 0.25 + i * 0.1, 0.35))
	_rain_layer(Color(0.7, 0.7, 0.9, 0.12), 30, 0.5)


func _draw_stairwell(flowers: bool = true) -> void:
	var s := _s()
	var on := 1.0 if fmod(t * 0.2, 1.0) < 0.9 else 0.6
	_gradient(Color(0.20 * on, 0.21 * on, 0.18 * on), Color(0.07, 0.07, 0.065))
	_glow(_p(0.5, 0.05), s.x * 0.5, Color(0.9, 1.0, 0.85), 0.7 * on)
	# zig-zag stairs and railing
	for i in 7:
		var y := 0.95 - i * 0.1
		var x := 0.1 + i * 0.09
		_rect(x, y, x + 0.5, y + 0.03, Color(0.30, 0.30, 0.28))
		_rect(x, y + 0.03, x + 0.5, y + 0.10, Color(0.16, 0.16, 0.15))
	draw_line(_p(0.08, 0.80), _p(0.70, 0.18), Color(0.05, 0.05, 0.05), 3)
	for i in 8:
		var x := 0.10 + i * 0.08
		draw_line(_p(x, 0.80 - i * 0.08), _p(x, 0.90 - i * 0.08), Color(0.05, 0.05, 0.05), 1)
	# a figure waiting one floor down, phone light on the face
	_person(_p(0.30, 0.90), s.y * 0.34, Color(0.03, 0.03, 0.035))
	_rect(0.32, 0.66, 0.34, 0.68, Color(0.7, 0.85, 1.0))
	if flowers and not _f("y_refused"):
		for i in 3:
			draw_circle(_p(0.24 + i * 0.02, 0.72), maxf(1.0, s.x * 0.012), Color(0.85, 0.35, 0.4))


func _draw_door_ajar() -> void:
	var s := _s()
	_gradient(Color(0.14, 0.14, 0.12), Color(0.06, 0.06, 0.055))
	_rect(0.25, 0.08, 0.75, 0.96, Color(0.18, 0.12, 0.08))
	# the gap: warm room light, a chain, half a face
	_rect(0.50, 0.10, 0.60, 0.96, Color(0.95, 0.80, 0.55))
	_glow(_p(0.55, 0.45), s.x * 0.3, Color(1.0, 0.8, 0.5), 0.8)
	draw_line(_p(0.50, 0.40), _p(0.60, 0.43), Color(0.6, 0.6, 0.6), 2)
	draw_circle(_p(0.57, 0.33), s.x * 0.05, Color(0.20, 0.12, 0.08))
	_rect(0.535, 0.40, 0.60, 0.70, Color(0.25, 0.15, 0.12))
	_rect(0.25, 0.08, 0.50, 0.96, Color(0.20, 0.13, 0.09))
	_rect(0.44, 0.50, 0.47, 0.53, Color(0.6, 0.5, 0.3))
	_rect(0.0, 0.96, 1.0, 1.0, Color(0.05, 0.05, 0.05))


func _draw_door_inside() -> void:
	var s := _s()
	_gradient(Color(0.10, 0.08, 0.07), Color(0.04, 0.035, 0.03))
	# inside her flat: the door, double lock, the stairwell light under it
	_rect(0.28, 0.06, 0.72, 0.90, Color(0.20, 0.15, 0.11))
	_rect(0.64, 0.46, 0.68, 0.50, Color(0.7, 0.6, 0.4))
	_rect(0.64, 0.38, 0.68, 0.41, Color(0.7, 0.6, 0.4))
	draw_circle(_p(0.50, 0.30), maxf(1.5, s.x * 0.012), Color(0.9, 0.9, 0.8))
	_rect(0.28, 0.895, 0.72, 0.905, Color(0.95, 1.0, 0.85, 0.8))
	var sh := fmod(t * 0.3, 1.0)
	if _f("y_let_in") and sh < 0.6:
		_rect(0.36 + sh * 0.2, 0.895, 0.44 + sh * 0.2, 0.905, Color(0.05, 0.05, 0.05))
	# boxes not yet unpacked
	_rect(0.04, 0.70, 0.22, 0.92, Color(0.45, 0.34, 0.22))
	_rect(0.78, 0.76, 0.98, 0.94, Color(0.42, 0.32, 0.20))
	_rect(0.0, 0.92, 1.0, 1.0, Color(0.06, 0.05, 0.045))


func _draw_peephole() -> void:
	var s := _s()
	_rect(0.0, 0.0, 1.0, 1.0, Color(0.0, 0.0, 0.0))
	var c := _p(0.5, 0.5)
	var r := s.x * 0.44
	draw_circle(c, r, Color(0.20, 0.21, 0.18))
	# bent corridor through the lens
	var n := 18
	for i in n:
		var a0 := TAU * i / n
		var a1 := TAU * (i + 1) / n
		var shade := 0.10 + 0.06 * sin(a0 * 2.0)
		draw_colored_polygon(PackedVector2Array([c, c + Vector2(cos(a0), sin(a0)) * r, c + Vector2(cos(a1), sin(a1)) * r]),
			Color(shade + 0.05, shade + 0.06, shade + 0.04))
	draw_circle(c + Vector2(0, -r * 0.1), r * 0.45, Color(0.30, 0.32, 0.27))
	_glow(c + Vector2(0, -r * 0.7), r * 0.6, Color(0.9, 1.0, 0.85), 0.6)
	# who stands there
	if _f("y_let_in") and not _f("n_spoke"):
		_person_rim(c + Vector2(r * 0.05, r * 0.95), r * 1.25, Color(0.03, 0.03, 0.035), Color(0.8, 0.9, 0.8, 0.3))
		for i in 4:
			draw_circle(c + Vector2(-r * 0.30 + i * r * 0.07, r * 0.15), maxf(1.5, r * 0.05), Color(0.85, 0.3, 0.4))
	elif _f("y_refused") or _f("y_handed"):
		_person(c + Vector2(-r * 0.2, r * 0.95), r * 1.1, Color(0.04, 0.04, 0.045))
		_rect(0.40, 0.55, 0.52, 0.64, Color(0.55, 0.40, 0.25))
	# the brass ring of the lens
	draw_arc(c, r, 0, TAU, 48, Color(0.35, 0.28, 0.12), maxf(3.0, s.x * 0.03))


func _draw_window_street() -> void:
	var s := _s()
	_gradient(Color(0.03, 0.03, 0.06), Color(0.06, 0.05, 0.07))
	# the street below, a lamp, a man with flowers looking up
	_rect(0.0, 0.62, 1.0, 1.0, Color(0.06, 0.06, 0.07))
	_rect(0.58, 0.20, 0.59, 0.72, Color(0.02, 0.02, 0.02))
	_glow(_p(0.585, 0.22), s.x * 0.28, Color(1.0, 0.85, 0.55), 1.1)
	draw_polygon(PackedVector2Array([_p(0.585, 0.22), _p(0.585, 0.22), _p(0.78, 0.84), _p(0.40, 0.84)]),
		PackedColorArray([Color(1, 0.85, 0.55, 0.3), Color(1, 0.85, 0.55, 0.3), Color(1, 0.85, 0.55, 0.0), Color(1, 0.85, 0.55, 0.0)]))
	_person_rim(_p(0.60, 0.84), s.y * 0.22, Color(0.03, 0.03, 0.035), Color(1, 0.85, 0.55, 0.4))
	for i in 3:
		draw_circle(_p(0.56 + i * 0.015, 0.72), maxf(1.0, s.x * 0.01), Color(0.85, 0.3, 0.4))
	_rain_layer(Color(0.7, 0.7, 0.9, 0.15), 40, 0.4)
	# window frame and curtain edge
	_rect(0.0, 0.0, 1.0, 0.04, Color(0.12, 0.10, 0.09))
	_rect(0.0, 0.96, 1.0, 1.0, Color(0.12, 0.10, 0.09))
	_rect(0.0, 0.0, 0.05, 1.0, Color(0.12, 0.10, 0.09))
	_rect(0.95, 0.0, 1.0, 1.0, Color(0.12, 0.10, 0.09))
	_rect(0.48, 0.0, 0.52, 1.0, Color(0.12, 0.10, 0.09))
	_poly([Vector2(0.05, 0.04), Vector2(0.22, 0.04), Vector2(0.16, 0.96), Vector2(0.05, 0.96)], Color(0.35, 0.18, 0.20, 0.9))
	_drops(Rect2(0.05, 0.04, 0.9, 0.92), Color(0.8, 0.8, 1.0, 0.18))


func _draw_suitcase() -> void:
	var s := _s()
	_gradient(Color(0.06, 0.06, 0.09), Color(0.02, 0.02, 0.03))
	_glow(_p(0.85, 0.20), s.x * 0.3, Color(0.6, 0.7, 1.0), 0.5)
	# bed and, on it or above the wardrobe, a suitcase
	_rect(0.05, 0.62, 0.95, 0.80, Color(0.22, 0.20, 0.26))
	_rect(0.05, 0.80, 0.95, 0.86, Color(0.10, 0.09, 0.12))
	if _f("y_let_in"):
		_poly([Vector2(0.25, 0.62), Vector2(0.70, 0.62), Vector2(0.74, 0.48), Vector2(0.21, 0.48)], Color(0.30, 0.18, 0.12))
		_rect(0.27, 0.50, 0.68, 0.60, Color(0.12, 0.08, 0.06))
		for i in 4:
			_rect(0.30 + i * 0.09, 0.52, 0.37 + i * 0.09, 0.58, Color.from_hsv(0.1 * i, 0.3, 0.6))
	else:
		_rect(0.62, 0.06, 0.95, 0.56, Color(0.14, 0.11, 0.09))
		_rect(0.66, 0.0, 0.90, 0.06, Color(0.30, 0.18, 0.12))
	_rect(0.0, 0.86, 1.0, 1.0, Color(0.05, 0.05, 0.06))


# --- INTERLUDES ------------------------------------------------------------
# Short moments lived step by step. `progress` (0..1) is moved by taps;
# the same streets, rooms and people as the cards, only longer.

## A walking figure: legs and arms swing while `walking`, the step bobs.
func _walker(feet: Vector2, h: float, c: Color, rim: Color = Color(0, 0, 0, 0), facing: float = 1.0) -> void:
	var sw := sin(_step) if walking else 0.0
	var bob := absf(sin(_step)) * h * 0.02 if walking else 0.0
	var f := feet - Vector2(0, bob)
	var hip := f + Vector2(0, -h * 0.46)
	var leg := maxf(1.0, h * 0.075)
	for side: float in [-1.0, 1.0]:
		var foot := f + Vector2(sw * side * h * 0.13 * facing, 0)
		if rim.a > 0.0:
			draw_line(hip, foot, rim, leg + 2.0)
		draw_line(hip, foot, c, leg)
	var shoulder := f + Vector2(0, -h * 0.76)
	for side: float in [-1.0, 1.0]:
		var hand := shoulder + Vector2(-sw * side * h * 0.10 * facing, h * 0.30)
		draw_line(shoulder, hand, c, maxf(1.0, h * 0.05))
	var body := PackedVector2Array([hip + Vector2(-h * 0.09, 0), shoulder + Vector2(-h * 0.12, 0),
		shoulder + Vector2(h * 0.12, 0), hip + Vector2(h * 0.09, 0)])
	if rim.a > 0.0:
		var grown := PackedVector2Array()
		for v in body:
			grown.append(v + (v - (hip + shoulder) * 0.5).normalized() * 1.5)
		draw_colored_polygon(grown, rim)
		draw_circle(f + Vector2(0, -h * 0.88), h * 0.075 + 1.5, rim)
	draw_colored_polygon(body, c)
	draw_circle(f + Vector2(0, -h * 0.88), h * 0.075, c)


func _draw_walk_to_market() -> void:
	var s := _s()
	_gradient(Color(0.02, 0.025, 0.06), Color(0.08, 0.03, 0.05), 0.0, 0.70)
	_lit_windows(0.18, 0.55, 41, Color(1.0, 0.8, 0.5, 0.35))
	_rect(0.0, 0.30, 0.30, 0.70, Color(0.03, 0.03, 0.05))
	_rect(0.55, 0.22, 1.0, 0.70, Color(0.035, 0.03, 0.05))
	# the red light behind, the car waiting under it
	_glow(_p(0.10, 0.20), s.x * 0.45, Color(1.0, 0.12, 0.08), 1.2)
	draw_circle(_p(0.10, 0.20), s.x * 0.02, Color(1.0, 0.4, 0.3))
	_gradient(Color(0.06, 0.03, 0.04), Color(0.02, 0.015, 0.02), 0.70, 1.0)
	_poly([Vector2(-0.05, 0.74), Vector2(-0.05, 0.66), Vector2(0.10, 0.63), Vector2(0.20, 0.66), Vector2(0.22, 0.74)], Color(0.02, 0.02, 0.025))
	_rect(0.17, 0.675, 0.21, 0.69, Color(1.0, 0.2, 0.15))
	_glow(_p(0.19, 0.68), s.x * 0.12, Color(1.0, 0.15, 0.1), 0.8)
	# the market, lit, at the end of the street
	_rect(0.80, 0.50, 0.98, 0.72, Color(0.85, 0.95, 0.85))
	_glow(_p(0.89, 0.60), s.x * 0.35, Color(0.8, 1.0, 0.85), 1.0)
	draw_polygon(PackedVector2Array([_p(0.80, 0.72), _p(0.98, 0.72), _p(1.0, 1.0), _p(0.62, 1.0)]),
		PackedColorArray([Color(0.8, 0.95, 0.8, 0.3), Color(0.8, 0.95, 0.8, 0.3), Color(0.8, 0.95, 0.8, 0.0), Color(0.8, 0.95, 0.8, 0.0)]))
	draw_string(ThemeDB.fallback_font, _p(0.80, 0.47), "MARKET", HORIZONTAL_ALIGNMENT_LEFT, -1, int(s.x * 0.05), Color(0.9, 1.0, 0.9, 0.8))
	# the child, walking towards it
	var x := lerpf(0.26, 0.76, progress)
	_walker(_p(x, 0.80), s.y * 0.13, Color(0.015, 0.012, 0.015), Color(0.8, 0.2, 0.15, 0.55 * (1.0 - progress) + 0.15))
	# puddle reflections of the market light grow as the child gets near
	_rect(x - 0.03, 0.805, x + 0.03, 0.812, Color(0.7, 0.9, 0.8, 0.25 * progress))
	_rain_layer(Color(0.7, 0.7, 0.9, 0.22), 90, 0.55)


func _draw_car_away() -> void:
	var s := _s()
	var sig := Color(0.25, 1.0, 0.45)
	_gradient(Color(0.02, 0.03, 0.05), Color(0.03, 0.06, 0.05), 0.0, 0.62)
	_glow(_p(0.62, 0.30), s.x * 0.5, sig, 1.0)
	_lit_windows(0.25, 0.55, 53, Color(1.0, 0.8, 0.5, 0.25))
	_gradient(Color(0.04, 0.05, 0.05), Color(0.02, 0.02, 0.03), 0.62, 1.0)
	# road lines rushing towards the car
	for i in 5:
		var k := fmod(float(i) / 5.0 + t * 0.6, 1.0)
		var y := lerpf(0.64, 0.98, k * k)
		_rect(0.49 - 0.01 * k, y, 0.51 + 0.01 * k, y + 0.01 + 0.02 * k, Color(0.7, 0.7, 0.6, 0.5))
	_drops(Rect2(0.05, 0.05, 0.9, 0.55), Color(0.8, 0.8, 1.0, 0.18))
	# the rear-view mirror: the market door, smaller with every tap
	var m0 := _p(0.24, 0.07)
	var m1 := _p(0.76, 0.19)
	draw_rect(Rect2(m0 - Vector2(3, 3), m1 - m0 + Vector2(6, 6)), Color(0.01, 0.01, 0.01))
	draw_rect(Rect2(m0, m1 - m0), Color(0.04, 0.03, 0.05))
	var k := 1.0 - 0.85 * progress
	var c := (m0 + m1) * 0.5 + Vector2(0, (m1.y - m0.y) * 0.15)
	var dw := (m1.x - m0.x) * 0.22 * k
	var dh := (m1.y - m0.y) * 0.75 * k
	draw_rect(Rect2(c - Vector2(dw * 0.5, dh * 0.5), Vector2(dw, dh)), Color(0.85, 0.95, 0.85))
	_glow(c, s.x * 0.14 * k + 2.0, Color(0.8, 1.0, 0.85), 0.8)
	if progress > 0.55:
		# something small steps out of the door — or nothing does
		var fig := c + Vector2(dw * 0.6, dh * 0.5)
		draw_rect(Rect2(fig - Vector2(1, maxf(2.0, dh * 0.6)), Vector2(2, maxf(2.0, dh * 0.6))), Color(0.02, 0.02, 0.02))
	# dashboard, wheel, hands
	_poly([Vector2(0, 0.72), Vector2(1, 0.68), Vector2(1, 1), Vector2(0, 1)], Color(0.025, 0.02, 0.025))
	draw_arc(_p(0.36, 1.03), s.x * 0.30, PI * 1.08, PI * 1.92, 24, Color(0.01, 0.01, 0.012), maxf(3.0, s.x * 0.04))
	draw_circle(_p(0.20, 0.86), s.x * 0.04, Color(0.10, 0.07, 0.06))
	draw_circle(_p(0.52, 0.86), s.x * 0.04, Color(0.10, 0.07, 0.06))


func _draw_walk_home() -> void:
	var s := _s()
	_gradient(Color(0.03, 0.03, 0.06), Color(0.06, 0.05, 0.08))
	for i in 5:
		var x := 0.05 + i * 0.2
		var top := 0.62 - i * 0.08
		_rect(x, top, x + 0.19, 1.0, Color(0.05 + i * 0.004, 0.045, 0.06))
		_poly([Vector2(x - 0.01, top), Vector2(x + 0.095, top - 0.06), Vector2(x + 0.2, top)], Color(0.04, 0.035, 0.05))
	# the window: warm; a shadow passes until the child arrives
	var wx := 0.80
	var wy := 0.26
	_rect(wx, wy, wx + 0.09, wy + 0.06, Color(1.0, 0.75, 0.40))
	_glow(_p(wx + 0.045, wy + 0.03), s.x * 0.28, Color(1.0, 0.7, 0.35), 1.0)
	var sh := fmod(t * 0.25, 1.0)
	if sh < 0.5 and progress < 0.95:
		_rect(wx + sh * 0.12, wy, wx + sh * 0.12 + 0.035, wy + 0.06, Color(0.25, 0.15, 0.08))
	elif progress >= 0.95:
		_rect(wx + 0.03, wy, wx + 0.065, wy + 0.06, Color(0.25, 0.15, 0.08))
	_poly([Vector2(0, 1.0), Vector2(0, 0.94), Vector2(1, 0.60), Vector2(1, 1.0)], Color(0.07, 0.065, 0.07))
	_rect(0.45, 0.48, 0.457, 0.79, Color(0.02, 0.02, 0.02))
	_glow(_p(0.453, 0.48), s.x * 0.3, Color(1.0, 0.85, 0.55), 0.9)
	# the child climbing the slope
	var x := lerpf(0.10, 0.78, progress)
	var y := lerpf(0.955, 0.665, progress)
	_walker(_p(x, y), s.y * 0.10, Color(0.012, 0.01, 0.012), Color(1.0, 0.8, 0.5, 0.45))
	if _f("brought_bag"):
		_rect(x + 0.025, y - 0.05, x + 0.055, y - 0.02, Color(0.85, 0.85, 0.82))
	_rain_layer(Color(0.7, 0.7, 0.9, 0.2), 80, 0.5)


func _draw_night_letter() -> void:
	var s := _s()
	var f := _flicker(6.0, 0.08)
	_gradient(Color(0.035, 0.025, 0.02), Color(0.012, 0.008, 0.006))
	# window with rain, a clock on the wall
	_rect(0.08, 0.08, 0.36, 0.30, Color(0.04, 0.05, 0.08))
	for i in 25:
		var r: Vector3 = _rain[i]
		var y := fmod(r.y + t * 0.4 * r.z, 1.0)
		draw_line(_p(0.08 + r.x * 0.28, 0.08 + y * 0.22), _p(0.08 + r.x * 0.28, 0.08 + y * 0.22 + 0.012), Color(0.6, 0.65, 0.8, 0.35), 1.0)
	_rect(0.215, 0.08, 0.225, 0.30, Color(0.06, 0.04, 0.03))
	var cc := _p(0.72, 0.16)
	draw_circle(cc, s.x * 0.07, Color(0.55, 0.50, 0.42) * f)
	draw_arc(cc, s.x * 0.07, 0, TAU, 24, Color(0.12, 0.09, 0.06), 1.5)
	var hour := -PI * 0.5 + (2.0 + progress * 1.5) * TAU / 12.0
	var minute := -PI * 0.5 + progress * TAU * 1.5 + t * 0.05
	draw_line(cc, cc + Vector2(cos(hour), sin(hour)) * s.x * 0.035, Color(0.08, 0.05, 0.03), 2)
	draw_line(cc, cc + Vector2(cos(minute), sin(minute)) * s.x * 0.055, Color(0.08, 0.05, 0.03), 1)
	# the desk, the lamp, the paper filling up line by line
	_glow(_p(0.62, 0.50), s.x * 0.7, Color(1.0, 0.72, 0.38), 1.4 * f)
	_gradient(Color(0.20 * f, 0.12 * f, 0.07 * f), Color(0.06, 0.035, 0.02), 0.56, 1.0)
	_poly([Vector2(0.56, 0.50), Vector2(0.72, 0.50), Vector2(0.68, 0.43), Vector2(0.60, 0.43)], Color(0.09, 0.06, 0.04))
	var lines := 1 + int(progress * 7.0)
	_paper(Vector2(0.44, 0.74), lines, 0.25 + 0.6 * fmod(progress * 7.0, 1.0), f)
	var line_y := 0.74 + (-0.75 + (lines - 1) * 0.2) * 0.17 * 0.5
	var pen_x := 0.30 + 0.30 * (0.5 + 0.5 * sin(t * 1.7))
	_hand_with_pen(Vector2(pen_x, line_y + 0.02))
	# steam from a cup going cold
	_rect(0.10, 0.62, 0.18, 0.70, Color(0.32, 0.30, 0.28) * f)
	for i in 3:
		var yy := fmod(t * 0.08 + i * 0.33, 1.0)
		draw_circle(_p(0.14 + 0.02 * sin(t + i), 0.60 - yy * 0.12), 1.5, Color(1, 1, 1, 0.12 * (1.0 - yy) * (1.0 - progress)))


func _draw_stair_wait() -> void:
	var s := _s()
	# the stair light runs on a timer; it goes out on the third floor
	var dark := progress > 0.55 and progress < 0.82
	var on := 0.15 if dark else 1.0
	_gradient(Color(0.20 * on, 0.21 * on, 0.18 * on), Color(0.06 * on, 0.06 * on, 0.055 * on))
	if not dark:
		_glow(_p(0.5, 0.04), s.x * 0.6, Color(0.9, 1.0, 0.85), 0.7)
	# zig-zag flights
	for i in 9:
		var y := 0.96 - i * 0.1
		var x := 0.10 + (i % 2) * 0.30
		_rect(x, y, x + 0.55, y + 0.025, Color(0.30, 0.30, 0.28) * on)
		_rect(x, y + 0.025, x + 0.55, y + 0.07, Color(0.16, 0.16, 0.15) * on)
	for i in 8:
		var x := 0.12 + (i % 2) * 0.62
		draw_line(_p(x, 0.94 - i * 0.1), _p(x + (0.18 if i % 2 == 0 else -0.18), 0.86 - i * 0.1), Color(0.05, 0.05, 0.05), 2)
	# the light switch: a small red eye in the dark
	_rect(0.90, 0.50, 0.93, 0.52, Color(1.0, 0.25, 0.15) if dark else Color(0.5, 0.2, 0.15))
	if dark:
		_glow(_p(0.915, 0.51), s.x * 0.06, Color(1.0, 0.2, 0.1), 0.6)
	# floor number
	var floor_n := 1 + int(progress * 3.0 + 0.001)
	draw_string(ThemeDB.fallback_font, _p(0.84, 0.12), str(mini(floor_n, 4)), HORIZONTAL_ALIGNMENT_LEFT, -1, int(s.x * 0.1), Color(0.9, 0.9, 0.8, 0.6 * on + 0.2))
	# the courier climbing with the parcel
	var cy := lerpf(0.90, 0.30, progress)
	var cx := 0.30 + 0.25 * sin(progress * PI * 3.0)
	var courier := Color(0.03, 0.03, 0.035)
	_walker(_p(cx, cy), s.y * 0.13, courier, Color(0.9, 1.0, 0.85, 0.25 * on))
	_rect(cx + 0.03, cy - 0.09, cx + 0.12, cy - 0.04, Color(0.55, 0.40, 0.25) * maxf(on, 0.3))
	# one flight behind, keeping step: a man with flowers
	if _f("y_let_in"):
		var fy := minf(0.96, cy + 0.17)
		var fx := 0.30 + 0.25 * sin((progress - 0.12) * PI * 3.0)
		_walker(_p(fx, fy), s.y * 0.13, Color(0.04, 0.04, 0.045))
		for i in 3:
			draw_circle(_p(fx - 0.05 + i * 0.02, fy - 0.07), maxf(1.0, s.x * 0.012), Color(0.85, 0.3, 0.4) * maxf(on, 0.5))
		if dark:
			# his phone lights his chin in the dark
			_rect(fx + 0.01, fy - 0.10, fx + 0.03, fy - 0.085, Color(0.7, 0.85, 1.0))


# --- BOŞ VARDİYA --------------------------------------------------------------
# A small hotel by a bus terminal, a crossing, a stop across the road, a flat,
# a kitchen in Eskişehir. The same night palette as the corridor: deep blue,
# tungsten amber, a cold tube light, rain on everything.

const BV_AMBER := Color(1.0, 0.76, 0.44)
const BV_TUBE := Color(0.72, 0.95, 0.85)
const BV_SIGN := Color(1.0, 0.42, 0.30)


func _bv_rain_glass(rect: Rect2) -> void:
	_drops(rect, Color(0.8, 0.85, 1.0, 0.16))


## The sign with its dead second L: OTEL ALE.
func _bv_sign(x: float, y: float, size: float) -> void:
	var s := _s()
	var f := 0.85 + 0.15 * sin(t * 3.1) * sin(t * 1.7)
	_glow(_p(x + 0.12, y), s.x * 0.22, BV_SIGN, 0.9 * f)
	var fs := int(s.x * size)
	draw_string(ThemeDB.fallback_font, _p(x, y + 0.015), "OTEL", HORIZONTAL_ALIGNMENT_LEFT, -1, fs, Color(1.0, 0.75, 0.62) * Color(f, f, f))
	draw_string(ThemeDB.fallback_font, _p(x + size * 2.55, y + 0.015), "L", HORIZONTAL_ALIGNMENT_LEFT, -1, fs, Color(0.16, 0.10, 0.10))
	draw_string(ThemeDB.fallback_font, _p(x + size * 3.15, y + 0.015), "ALE", HORIZONTAL_ALIGNMENT_LEFT, -1, fs, Color(1.0, 0.75, 0.62) * Color(f, f, f))


func _bv_traffic_light(x: float, y: float, which: String) -> void:
	var s := _s()
	_rect(x - 0.005, y + 0.08, x + 0.005, 0.66, Color(0.03, 0.03, 0.04))
	_rect(x - 0.04, y - 0.02, x + 0.04, y + 0.16, Color(0.04, 0.04, 0.05))
	var cols := {"red": Color(1.0, 0.14, 0.08), "yellow": Color(1.0, 0.72, 0.12)}
	var c: Color = cols[which]
	var at := _p(x, y + (0.015 if which == "red" else 0.065))
	var pulse := 0.9 + 0.1 * sin(t * 1.4)
	_glow(at, s.x * 0.30, c, 1.5 * pulse)
	draw_circle(at, s.x * 0.022, c.lightened(0.3))
	for k in [0.015, 0.065, 0.115]:
		if absf(_p(x, y + k).y - at.y) > 1.0:
			draw_circle(_p(x, y + k), s.x * 0.018, Color(0.06, 0.05, 0.04))
	draw_polygon(PackedVector2Array([_p(x - 0.04, 0.68), _p(x + 0.04, 0.68), _p(x + 0.12, 1.0), _p(x - 0.10, 1.0)]),
		PackedColorArray([Color(c, 0.28 * pulse), Color(c, 0.28 * pulse), Color(c, 0.0), Color(c, 0.0)]))


func _bv_road(top: float) -> void:
	_gradient(Color(0.05, 0.04, 0.06), Color(0.015, 0.015, 0.02), top, 1.0)
	for i in 5:
		_rect(0.08 + i * 0.2, top + 0.14, 0.16 + i * 0.2, top + 0.155, Color(0.55, 0.55, 0.50, 0.35))


func _draw_bv_crossing(car: bool) -> void:
	var s := _s()
	_gradient(Color(0.02, 0.025, 0.07), Color(0.07, 0.04, 0.07), 0.0, 0.62)
	for c in _city:
		draw_circle(_p(c.x, c.y), 2.0 + 3.0 * c.z, Color(1.0, 0.8, 0.55, 0.10 * c.z))
	# the hotel on the left, four floors, a few lit rooms, the sign
	_rect(0.0, 0.10, 0.34, 0.62, Color(0.05, 0.045, 0.05))
	_lit_windows(0.14, 0.50, 214, Color(BV_AMBER, 0.5))
	_bv_sign(0.03, 0.08, 0.055)
	_rect(0.10, 0.48, 0.24, 0.62, Color(0.85, 0.70, 0.45, 0.55))
	# the stop across the road, someone in it
	_rect(0.72, 0.40, 0.98, 0.42, Color(0.10, 0.10, 0.12))
	_rect(0.73, 0.42, 0.735, 0.62, Color(0.10, 0.10, 0.12))
	_rect(0.965, 0.42, 0.97, 0.62, Color(0.10, 0.10, 0.12))
	_rect(0.74, 0.43, 0.96, 0.60, Color(0.30, 0.38, 0.45, 0.18))
	_person_rim(_p(0.86, 0.62), s.y * 0.15, Color(0.02, 0.02, 0.03), Color(0.75, 0.80, 0.95, 0.5))
	_bv_road(0.62)
	_bv_traffic_light(0.56, 0.16, "yellow" if car else "red")
	if car:
		# headlights from the left, too close
		var f := 0.9 + 0.1 * sin(t * 6.0)
		_glow(_p(0.08, 0.74), s.x * 0.55, Color(1.0, 0.95, 0.80), 1.8 * f)
		_glow(_p(0.24, 0.75), s.x * 0.40, Color(1.0, 0.95, 0.80), 1.4 * f)
		draw_polygon(PackedVector2Array([_p(0.0, 0.70), _p(0.30, 0.73), _p(1.0, 0.92), _p(1.0, 1.0), _p(0.0, 1.0)]),
			PackedColorArray([Color(1, 0.95, 0.8, 0.30), Color(1, 0.95, 0.8, 0.25), Color(1, 0.95, 0.8, 0.0), Color(1, 0.95, 0.8, 0.0), Color(1, 0.95, 0.8, 0.10)]))
	else:
		# a scooter's small light, waiting
		_glow(_p(0.40, 0.84), s.x * 0.14, Color(1.0, 0.92, 0.75), 1.0)
		_rect(0.36, 0.82, 0.44, 0.86, Color(0.03, 0.03, 0.035))
	_rain_layer(Color(0.7, 0.7, 0.9, 0.22), 90)


## The lobby: desk and lamp, key board, the armchair by the window, the
## revolving door. who: "selim" (in the chair), "" (empty chair), "laptop".
func _draw_bv_lobby(who: String) -> void:
	var s := _s()
	var f := _flicker(5.0, 0.06)
	_gradient(Color(0.07, 0.055, 0.045), Color(0.03, 0.024, 0.02))
	# tube light on the ceiling, cold, a little unsure
	var tube := 0.75 + 0.25 * (1.0 if fposmod(t * 0.23, 1.0) < 0.95 else 0.2)
	_rect(0.30, 0.03, 0.62, 0.045, Color(BV_TUBE, 0.9 * tube))
	_glow(_p(0.46, 0.04), s.x * 0.5, BV_TUBE, 0.35 * tube)
	# window on the right: the street, rain, the stop's light
	_rect(0.62, 0.14, 0.96, 0.62, Color(0.03, 0.04, 0.07))
	_glow(_p(0.86, 0.30), s.x * 0.18, Color(0.7, 0.8, 1.0), 0.5)
	_rain_layer(Color(0.7, 0.75, 0.95, 0.18), 40, 0.5)
	_bv_rain_glass(Rect2(0.62, 0.14, 0.34, 0.48))
	_rect(0.62, 0.14, 0.96, 0.155, Color(0.13, 0.10, 0.08))
	_rect(0.78, 0.14, 0.79, 0.62, Color(0.13, 0.10, 0.08))
	_rect(0.60, 0.62, 0.98, 0.65, Color(0.13, 0.10, 0.08))
	# the armchair
	var chair := Color(0.22, 0.12, 0.09)
	_rect(0.70, 0.64, 0.92, 0.84, chair)
	_rect(0.68, 0.70, 0.72, 0.86, chair.darkened(0.2))
	_rect(0.90, 0.70, 0.94, 0.86, chair.darkened(0.2))
	_rect(0.72, 0.56, 0.90, 0.66, chair.darkened(0.1))
	if who == "selim":
		var man := Color(0.025, 0.02, 0.02)
		draw_circle(_p(0.80, 0.55), s.x * 0.04, man)
		_poly([Vector2(0.72, 0.76), Vector2(0.74, 0.59), Vector2(0.86, 0.59), Vector2(0.88, 0.76)], man)
		# coat on his knees, and the book on the coat
		_rect(0.73, 0.74, 0.90, 0.78, Color(0.12, 0.10, 0.09))
		_rect(0.77, 0.725, 0.84, 0.745, Color(0.55, 0.32, 0.20))
	# revolving door on the left, dark glass turning
	_rect(0.02, 0.18, 0.20, 0.86, Color(0.05, 0.05, 0.06))
	var turn := fmod(t * 0.15, 1.0)
	for k in 3:
		var x := 0.03 + fmod(turn + k / 3.0, 1.0) * 0.16
		_rect(x, 0.20, x + 0.006, 0.84, Color(0.4, 0.45, 0.55, 0.35))
	_rect(0.02, 0.86, 0.20, 0.87, Color(BV_AMBER, 0.5))
	# key board behind the desk
	_rect(0.26, 0.22, 0.52, 0.42, Color(0.12, 0.08, 0.06))
	for r in 3:
		for c in 6:
			var kx := 0.28 + c * 0.04
			var ky := 0.25 + r * 0.06
			draw_circle(_p(kx, ky), maxf(1.0, s.x * 0.005), Color(0.45, 0.38, 0.25))
			if not (r == 1 and c == 3):
				_rect(kx - 0.005, ky + 0.008, kx + 0.005, ky + 0.035, Color(0.75, 0.62, 0.35))
	# the desk and its lamp
	_glow(_p(0.40, 0.56), s.x * 0.40, BV_AMBER, 1.2 * f)
	_poly([Vector2(0.34, 0.56), Vector2(0.46, 0.56), Vector2(0.43, 0.50), Vector2(0.37, 0.50)], Color(0.10, 0.07, 0.04))
	_rect(0.22, 0.62, 0.58, 0.86, Color(0.17, 0.11, 0.07))
	_rect(0.22, 0.60, 0.58, 0.63, Color(0.30, 0.20, 0.12) * Color(f, f, f))
	if who == "laptop":
		_glow(_p(0.32, 0.58), s.x * 0.18, Color(0.6, 0.75, 1.0), 0.9)
		_poly([Vector2(0.26, 0.60), Vector2(0.38, 0.60), Vector2(0.37, 0.52), Vector2(0.27, 0.52)], Color(0.55, 0.70, 0.95))
		_rect(0.30, 0.545, 0.315, 0.585, Color(0.10, 0.12, 0.20))
	_rect(0.0, 0.86, 1.0, 1.0, Color(0.06, 0.045, 0.035))
	_rect(0.0, 0.86, 1.0, 0.87, Color(BV_AMBER, 0.12 * f))


## The stop across from the hotel. two: an old man stands near her.
func _draw_bv_stop(two: bool) -> void:
	var s := _s()
	_gradient(Color(0.02, 0.03, 0.06), Color(0.05, 0.05, 0.08), 0.0, 0.66)
	_lit_windows(0.10, 0.40, 74, Color(BV_AMBER, 0.25))
	_bv_sign(0.06, 0.12, 0.045)
	_bv_road(0.66)
	# streetlight
	_rect(0.12, 0.18, 0.13, 0.68, Color(0.02, 0.02, 0.03))
	_glow(_p(0.13, 0.19), s.x * 0.35, BV_AMBER, 1.2)
	# shelter
	_rect(0.30, 0.30, 0.96, 0.33, Color(0.10, 0.10, 0.12))
	_rect(0.31, 0.33, 0.32, 0.68, Color(0.10, 0.10, 0.12))
	_rect(0.94, 0.33, 0.95, 0.68, Color(0.10, 0.10, 0.12))
	_rect(0.33, 0.34, 0.93, 0.64, Color(0.35, 0.45, 0.55, 0.12))
	_rect(0.80, 0.36, 0.90, 0.44, Color(0.85, 0.85, 0.70))
	draw_string(ThemeDB.fallback_font, _p(0.815, 0.425), "74", HORIZONTAL_ALIGNMENT_LEFT, -1, int(s.x * 0.06), Color(0.10, 0.10, 0.12))
	var rim := Color(0.8, 0.82, 0.95, 0.45)
	_person_rim(_p(0.50, 0.68), s.y * 0.26, Color(0.02, 0.02, 0.03), rim)
	# the envelope she holds to her chest
	_rect(0.48, 0.51, 0.53, 0.545, Color(0.80, 0.76, 0.62))
	if two:
		_person_rim(_p(0.74, 0.68), s.y * 0.27, Color(0.025, 0.02, 0.02), Color(BV_AMBER, 0.4))
	_rain_layer(Color(0.7, 0.75, 0.9, 0.22), 85)


## Mert's room: a desk, the laptop's light or, closed, the bag by the door.
func _draw_bv_flat(lit: bool) -> void:
	var s := _s()
	_gradient(Color(0.035, 0.035, 0.05), Color(0.02, 0.018, 0.022))
	# window, a block across the road, rain
	_rect(0.56, 0.10, 0.92, 0.48, Color(0.04, 0.05, 0.08))
	_lit_windows(0.14, 0.40, 29, Color(BV_AMBER, 0.35))
	_rain_layer(Color(0.7, 0.75, 0.95, 0.14), 30, 0.45)
	_bv_rain_glass(Rect2(0.56, 0.10, 0.36, 0.38))
	_rect(0.56, 0.10, 0.92, 0.115, Color(0.10, 0.09, 0.10))
	_rect(0.735, 0.10, 0.745, 0.48, Color(0.10, 0.09, 0.10))
	_rect(0.54, 0.48, 0.94, 0.50, Color(0.10, 0.09, 0.10))
	# the door, a line of hall light under it
	_rect(0.04, 0.18, 0.22, 0.86, Color(0.07, 0.06, 0.06))
	_rect(0.04, 0.855, 0.22, 0.862, Color(BV_AMBER, 0.6))
	# desk
	_rect(0.30, 0.66, 0.92, 0.69, Color(0.15, 0.10, 0.07))
	_rect(0.32, 0.69, 0.34, 0.88, Color(0.10, 0.07, 0.05))
	_rect(0.88, 0.69, 0.90, 0.88, Color(0.10, 0.07, 0.05))
	if lit:
		var f := 0.9 + 0.1 * sin(t * 2.3)
		_glow(_p(0.60, 0.58), s.x * 0.42, Color(0.55, 0.70, 1.0), 1.1 * f)
		_poly([Vector2(0.48, 0.66), Vector2(0.72, 0.66), Vector2(0.70, 0.52), Vector2(0.50, 0.52)], Color(0.45, 0.58, 0.85) * Color(f, f, f))
		# on the screen: a lobby and its door, nobody behind it
		_rect(0.53, 0.55, 0.67, 0.63, Color(0.12, 0.14, 0.24))
		_rect(0.61, 0.56, 0.645, 0.625, Color(0.03, 0.03, 0.06))
		_rect(0.55, 0.60, 0.59, 0.615, Color(0.35, 0.25, 0.15))
		_rect(0.46, 0.66, 0.74, 0.675, Color(0.10, 0.10, 0.12))
		# a cold toast, a phone face down
		_rect(0.34, 0.645, 0.42, 0.66, Color(0.62, 0.45, 0.25))
		_rect(0.78, 0.65, 0.86, 0.66, Color(0.05, 0.05, 0.06))
	else:
		_glow(_p(0.74, 0.30), s.x * 0.35, Color(0.6, 0.7, 1.0), 0.35)
		# the laptop bag by the door, untouched
		_rect(0.24, 0.74, 0.36, 0.86, Color(0.10, 0.10, 0.12))
		_rect(0.27, 0.70, 0.33, 0.74, Color(0.06, 0.06, 0.07))
		_rect(0.0, 0.86, 1.0, 1.0, Color(0.035, 0.03, 0.035))
		return
	_rect(0.0, 0.88, 1.0, 1.0, Color(0.035, 0.03, 0.035))


## A phone on a table, ringing; its screen says who.
func _draw_bv_phone(who: String) -> void:
	var s := _s()
	var f := _flicker(6.0, 0.08)
	_desk_lamp(f)
	var ring := 0.5 + 0.5 * sin(t * 9.0)
	var shake := Vector2(sin(t * 60.0), 0) * s.x * 0.003 * ring
	var a := _p(0.40, 0.56) + shake
	var b := _p(0.62, 0.86) + shake
	draw_rect(Rect2(a, b - a), Color(0.04, 0.04, 0.05))
	var sa := a + Vector2(s.x * 0.015, s.y * 0.02)
	var sb := b - Vector2(s.x * 0.015, s.y * 0.05)
	draw_rect(Rect2(sa, sb - sa), Color(0.45 + 0.3 * ring, 0.68, 0.92))
	_glow((a + b) * 0.5, s.x * 0.26, Color(0.6, 0.8, 1.0), 0.5 + 0.6 * ring)
	draw_string(ThemeDB.fallback_font, sa + Vector2(s.x * 0.012, s.y * 0.09), who, HORIZONTAL_ALIGNMENT_LEFT, -1, int(s.x * 0.042), Color(0.04, 0.07, 0.12))


## The collections floor: a monitor with a list, a headset, partitions.
func _draw_bv_call() -> void:
	var s := _s()
	_gradient(Color(0.06, 0.07, 0.08), Color(0.03, 0.035, 0.04))
	for i in 3:
		_rect(0.10 + i * 0.30, 0.02, 0.26 + i * 0.30, 0.035, Color(BV_TUBE, 0.8))
	_glow(_p(0.5, 0.03), s.x * 0.6, BV_TUBE, 0.3)
	# partitions, other heads above them
	_rect(0.0, 0.40, 1.0, 0.52, Color(0.16, 0.18, 0.20))
	for x in [0.12, 0.80]:
		draw_circle(_p(x, 0.37), s.x * 0.035, Color(0.04, 0.045, 0.05))
	# her monitor and its list; one line is red: her own name
	_rect(0.24, 0.46, 0.76, 0.78, Color(0.03, 0.03, 0.035))
	_rect(0.26, 0.48, 0.74, 0.75, Color(0.62, 0.72, 0.80))
	_glow(_p(0.5, 0.62), s.x * 0.35, Color(0.6, 0.75, 0.9), 0.6)
	for i in 7:
		var c := Color(0.20, 0.24, 0.30) if i != 3 else Color(0.80, 0.15, 0.12)
		_rect(0.29, 0.51 + i * 0.033, 0.29 + (0.40 if i != 3 else 0.30), 0.52 + i * 0.033, c)
	_rect(0.47, 0.78, 0.53, 0.83, Color(0.05, 0.05, 0.06))
	_rect(0.0, 0.83, 1.0, 1.0, Color(0.12, 0.13, 0.14))
	# headset on the desk
	draw_arc(_p(0.84, 0.86), s.x * 0.06, PI, TAU, 12, Color(0.03, 0.03, 0.03), 3.0)
	draw_circle(_p(0.78, 0.86), s.x * 0.02, Color(0.03, 0.03, 0.03))
	draw_circle(_p(0.90, 0.86), s.x * 0.02, Color(0.03, 0.03, 0.03))


## A hospital room at night: the bed, a leg in plaster, the blinds.
func _draw_bv_hospital() -> void:
	var s := _s()
	_gradient(Color(0.05, 0.07, 0.08), Color(0.02, 0.03, 0.035))
	_rect(0.60, 0.10, 0.94, 0.44, Color(0.10, 0.14, 0.20))
	for i in 9:
		_rect(0.60, 0.12 + i * 0.036, 0.94, 0.13 + i * 0.036, Color(0.20, 0.24, 0.28))
	_glow(_p(0.30, 0.10), s.x * 0.4, BV_TUBE, 0.45)
	# drip stand
	_rect(0.16, 0.16, 0.17, 0.80, Color(0.35, 0.38, 0.40))
	_rect(0.14, 0.18, 0.19, 0.26, Color(0.75, 0.85, 0.90, 0.7))
	# bed, sheet, a raised leg in white plaster
	_rect(0.22, 0.60, 0.96, 0.70, Color(0.70, 0.74, 0.76))
	_rect(0.22, 0.70, 0.96, 0.74, Color(0.25, 0.28, 0.30))
	_rect(0.24, 0.52, 0.40, 0.60, Color(0.85, 0.87, 0.88))
	_poly([Vector2(0.62, 0.60), Vector2(0.92, 0.52), Vector2(0.93, 0.56), Vector2(0.64, 0.64)], Color(0.92, 0.92, 0.90))
	draw_circle(_p(0.32, 0.50), s.x * 0.04, Color(0.08, 0.07, 0.07))
	var blink := 1.0 if fposmod(t, 1.2) < 0.15 else 0.4
	draw_circle(_p(0.10, 0.62), maxf(1.5, s.x * 0.008), Color(0.3, 1.0, 0.5, blink))
	_rect(0.0, 0.84, 1.0, 1.0, Color(0.06, 0.07, 0.075))


## Eskişehir, a kitchen before dawn: two glasses of tea, the clock at ten past four.
func _draw_bv_kitchen() -> void:
	var s := _s()
	var f := _flicker(4.0, 0.05)
	_gradient(Color(0.09, 0.07, 0.05), Color(0.04, 0.03, 0.025))
	_glow(_p(0.45, 0.12), s.x * 0.5, BV_AMBER, 1.1 * f)
	draw_line(_p(0.45, 0.0), _p(0.45, 0.10), Color(0.02, 0.02, 0.02), 1.0)
	draw_circle(_p(0.45, 0.12), s.x * 0.018, Color(1.0, 0.92, 0.75))
	# window, still dark
	_rect(0.64, 0.16, 0.92, 0.46, Color(0.03, 0.04, 0.08))
	_rect(0.775, 0.16, 0.785, 0.46, Color(0.18, 0.14, 0.10))
	_bv_rain_glass(Rect2(0.64, 0.16, 0.28, 0.30))
	# clock: 04:10
	var c := _p(0.22, 0.24)
	var r := s.x * 0.07
	draw_circle(c, r, Color(0.85, 0.80, 0.68))
	draw_arc(c, r, 0, TAU, 24, Color(0.15, 0.10, 0.06), 2.0)
	var hour := -PI / 2 + TAU * (4.17 / 12.0)
	var minute := -PI / 2 + TAU * (10.0 / 60.0)
	draw_line(c, c + Vector2(cos(hour), sin(hour)) * r * 0.5, Color(0.1, 0.07, 0.05), 2.5)
	draw_line(c, c + Vector2(cos(minute), sin(minute)) * r * 0.8, Color(0.1, 0.07, 0.05), 1.5)
	# stove and a teapot, steam
	_rect(0.64, 0.56, 0.94, 0.62, Color(0.25, 0.24, 0.22))
	_rect(0.72, 0.48, 0.86, 0.56, Color(0.70, 0.45, 0.25))
	for i in 3:
		var y := fmod(t * 0.08 + i * 0.33, 1.0)
		draw_circle(_p(0.79 + sin(t + i) * 0.02, 0.46 - y * 0.18), s.x * (0.015 + y * 0.02), Color(1, 1, 1, 0.10 * (1.0 - y)))
	# table, two thin-waisted glasses of tea, one pale
	_rect(0.06, 0.66, 0.60, 0.69, Color(0.22, 0.15, 0.10))
	_rect(0.08, 0.69, 0.10, 0.88, Color(0.15, 0.10, 0.06))
	_rect(0.56, 0.69, 0.58, 0.88, Color(0.15, 0.10, 0.06))
	for g in [[0.24, Color(0.75, 0.30, 0.10, 0.85)], [0.40, Color(0.95, 0.62, 0.28, 0.75)]]:
		var x: float = g[0]
		_poly([Vector2(x - 0.025, 0.58), Vector2(x + 0.025, 0.58), Vector2(x + 0.012, 0.62), Vector2(x + 0.022, 0.66),
			Vector2(x - 0.022, 0.66), Vector2(x - 0.012, 0.62)], g[1])
	_rect(0.0, 0.88, 1.0, 1.0, Color(0.06, 0.045, 0.035))


## Room 214, the back of its door: pencil lines, D 4, D 5 — and, if she said it, D 27.
func _draw_bv_214() -> void:
	var s := _s()
	_gradient(Color(0.10, 0.085, 0.07), Color(0.05, 0.04, 0.035))
	_glow(_p(0.80, 0.10), s.x * 0.45, BV_AMBER, 0.7)
	_rect(0.24, 0.04, 0.76, 0.94, Color(0.30, 0.24, 0.17))
	_rect(0.26, 0.06, 0.74, 0.92, Color(0.34, 0.27, 0.19))
	_rect(0.30, 0.48, 0.36, 0.52, Color(0.65, 0.55, 0.35))
	draw_string(ThemeDB.fallback_font, _p(0.62, 0.14), "214", HORIZONTAL_ALIGNMENT_LEFT, -1, int(s.x * 0.045), Color(0.60, 0.50, 0.32))
	var marks := [[0.70, "D 4"], [0.62, "D 5"]]
	if _f("d_c_named"):
		marks.append([0.22, "D 27"])
	for m in marks:
		var y: float = m[0]
		draw_line(_p(0.44, y), _p(0.56, y), Color(0.10, 0.08, 0.07, 0.85), 1.5)
		draw_string(ThemeDB.fallback_font, _p(0.57, y + 0.012), m[1], HORIZONTAL_ALIGNMENT_LEFT, -1, int(s.x * 0.04), Color(0.10, 0.08, 0.07, 0.85))
	_rect(0.0, 0.94, 1.0, 1.0, Color(0.07, 0.055, 0.045))


## The children's book: a bear, a night train. open: the first page, in ink.
func _draw_bv_book(open: bool) -> void:
	var s := _s()
	var f := _flicker(6.0, 0.06)
	_desk_lamp(f)
	if not open:
		_poly([Vector2(0.30, 0.60), Vector2(0.70, 0.58), Vector2(0.72, 0.88), Vector2(0.32, 0.90)], Color(0.20, 0.30, 0.45) * Color(f, f, f))
		_poly([Vector2(0.30, 0.60), Vector2(0.33, 0.60), Vector2(0.35, 0.90), Vector2(0.32, 0.90)], Color(0.12, 0.16, 0.25))
		# soft corners: twenty years of carrying
		draw_circle(_p(0.48, 0.70), s.x * 0.05, Color(0.62, 0.42, 0.25))
		draw_circle(_p(0.455, 0.665), s.x * 0.016, Color(0.62, 0.42, 0.25))
		draw_circle(_p(0.505, 0.665), s.x * 0.016, Color(0.62, 0.42, 0.25))
		_rect(0.44, 0.78, 0.68, 0.82, Color(0.80, 0.20, 0.16))
		for i in 4:
			_rect(0.46 + i * 0.05, 0.79, 0.48 + i * 0.05, 0.805, Color(1.0, 0.85, 0.45))
		draw_circle(_p(0.62, 0.66), s.x * 0.014, Color(1.0, 0.95, 0.7))
	else:
		_poly([Vector2(0.14, 0.60), Vector2(0.50, 0.62), Vector2(0.50, 0.92), Vector2(0.15, 0.90)], Color(0.86, 0.82, 0.70) * Color(f, f, f))
		_poly([Vector2(0.50, 0.62), Vector2(0.86, 0.60), Vector2(0.85, 0.90), Vector2(0.50, 0.92)], Color(0.82, 0.78, 0.66) * Color(f, f, f))
		for i in 3:
			draw_line(_p(0.20, 0.68 + i * 0.04), _p(0.20 + (0.24 if i < 2 else 0.12), 0.685 + i * 0.04), Color(0.15, 0.15, 0.35, 0.75), 1.0)
		for i in 5:
			draw_line(_p(0.55, 0.67 + i * 0.04), _p(0.55 + (0.25 if i < 4 else 0.10), 0.665 + i * 0.04), Color(0.15, 0.12, 0.10, 0.6), 1.0)


## A night bus window: seats, the glass, lights going by.
func _draw_bv_bus() -> void:
	var s := _s()
	_gradient(Color(0.03, 0.035, 0.05), Color(0.015, 0.015, 0.02))
	_rect(0.06, 0.12, 0.94, 0.56, Color(0.02, 0.025, 0.05))
	for i in 6:
		var x := fmod(i * 0.21 - t * 0.12, 1.0)
		_glow(_p(0.06 + x * 0.88, 0.38), s.x * 0.10, BV_AMBER, 0.6)
	_bv_rain_glass(Rect2(0.06, 0.12, 0.88, 0.44))
	_rect(0.06, 0.56, 0.94, 0.60, Color(0.08, 0.08, 0.10))
	_rect(0.06, 0.60, 0.48, 0.90, Color(0.16, 0.12, 0.20))
	_rect(0.52, 0.60, 0.94, 0.90, Color(0.16, 0.12, 0.20))
	draw_circle(_p(0.70, 0.54), s.x * 0.045, Color(0.03, 0.03, 0.035))
	draw_circle(_p(0.62, 0.56), s.x * 0.04, Color(0.025, 0.025, 0.03))
	_rect(0.0, 0.90, 1.0, 1.0, Color(0.04, 0.04, 0.05))


## A plain night street: a lamp, a parked old car with a dented wing.
func _draw_bv_street() -> void:
	var s := _s()
	_gradient(Color(0.025, 0.03, 0.06), Color(0.05, 0.05, 0.07), 0.0, 0.64)
	_lit_windows(0.10, 0.48, 61, Color(BV_AMBER, 0.28))
	_bv_road(0.64)
	_rect(0.78, 0.20, 0.79, 0.66, Color(0.02, 0.02, 0.03))
	_glow(_p(0.785, 0.21), s.x * 0.32, BV_AMBER, 1.1)
	var car := Color(0.20, 0.18, 0.15)
	draw_colored_polygon(PackedVector2Array([_p(0.12, 0.80), _p(0.12, 0.72), _p(0.24, 0.70), _p(0.32, 0.63),
		_p(0.56, 0.63), _p(0.66, 0.70), _p(0.74, 0.72), _p(0.74, 0.80)]), car)
	_poly([Vector2(0.34, 0.645), Vector2(0.54, 0.645), Vector2(0.62, 0.70), Vector2(0.28, 0.70)], Color(0.08, 0.09, 0.12))
	_poly([Vector2(0.66, 0.72), Vector2(0.74, 0.73), Vector2(0.72, 0.77)], Color(0.10, 0.09, 0.08))
	draw_circle(_p(0.26, 0.80), s.x * 0.045, Color(0.01, 0.01, 0.01))
	draw_circle(_p(0.62, 0.80), s.x * 0.045, Color(0.01, 0.01, 0.01))
	_rain_layer(Color(0.7, 0.75, 0.9, 0.20), 70)


## Selim's room: a chair, a small lamp, the book on the table, the phone.
func _draw_bv_selim_room() -> void:
	var s := _s()
	var f := _flicker(3.0, 0.05)
	_gradient(Color(0.06, 0.05, 0.04), Color(0.025, 0.02, 0.018))
	_glow(_p(0.66, 0.50), s.x * 0.40, BV_AMBER, 1.0 * f)
	_poly([Vector2(0.60, 0.50), Vector2(0.72, 0.50), Vector2(0.69, 0.44), Vector2(0.63, 0.44)], Color(0.40, 0.25, 0.15))
	_rect(0.52, 0.56, 0.86, 0.59, Color(0.20, 0.13, 0.08))
	_rect(0.56, 0.59, 0.58, 0.86, Color(0.14, 0.09, 0.06))
	_rect(0.80, 0.59, 0.82, 0.86, Color(0.14, 0.09, 0.06))
	_rect(0.60, 0.535, 0.70, 0.56, Color(0.20, 0.30, 0.45))
	_rect(0.74, 0.54, 0.79, 0.56, Color(0.05, 0.05, 0.06))
	var man := Color(0.025, 0.02, 0.02)
	_rect(0.14, 0.60, 0.40, 0.86, Color(0.18, 0.11, 0.08))
	draw_circle(_p(0.28, 0.45), s.x * 0.045, man)
	_poly([Vector2(0.18, 0.66), Vector2(0.20, 0.50), Vector2(0.36, 0.50), Vector2(0.38, 0.66)], man)
	_rect(0.0, 0.86, 1.0, 1.0, Color(0.05, 0.04, 0.03))


# --- Üst Kat ---------------------------------------------------------------
# A three-storey building from 1974 on a slope; the ground floor, the empty
# middle floor, the top floor. Warm for Saniye, cool for the stairwell.

const UK_WARM := Color(1.0, 0.78, 0.48)
const UK_STAIR := Color(0.80, 0.92, 0.78)
const UK_WALL := Color(0.30, 0.27, 0.24)


## A sloping street; returns nothing, draws the asphalt from left (high) to right (low).
func _uk_slope(y_left: float, y_right: float, c: Color) -> void:
	_poly([Vector2(0, y_left), Vector2(1, y_right), Vector2(1, 1), Vector2(0, 1)], c)


## The building at night. The top floor is lit unless Yusuf works nights.
func _draw_uk_building() -> void:
	var s := _s()
	_gradient(Color(0.05, 0.06, 0.10), Color(0.10, 0.09, 0.10))
	_lit_windows(0.10, 0.40, 74, Color(UK_WARM, 0.5))
	# the neighbours: lower, already a building site on the right
	_rect(0.0, 0.34, 0.16, 0.86, Color(0.13, 0.12, 0.12))
	_rect(0.80, 0.50, 1.0, 0.92, Color(0.10, 0.12, 0.16))
	for i in 5:
		_rect(0.80 + i * 0.04, 0.50, 0.81 + i * 0.04, 0.92, Color(0.85, 0.85, 0.90, 0.5))
	# the building: three floors, a flat roof, a water tank
	_rect(0.22, 0.16, 0.74, 0.88, UK_WALL)
	_rect(0.20, 0.14, 0.76, 0.17, Color(0.22, 0.20, 0.18))
	_rect(0.30, 0.08, 0.40, 0.14, Color(0.20, 0.20, 0.22))
	# floor lines
	for y in [0.40, 0.63]:
		_rect(0.22, y, 0.74, y + 0.012, Color(0.24, 0.22, 0.20))
	# stairwell window strip on the left: the timer light
	var on := 1.0 if fmod(t * 0.13, 1.0) < 0.7 else 0.25
	_rect(0.26, 0.20, 0.31, 0.84, Color(UK_STAIR * on, 1.0) * Color(0.55, 0.55, 0.55, 1))
	_glow(_p(0.285, 0.5), s.x * 0.12, UK_STAIR, 0.35 * on)
	# windows: top, middle (dark, empty since spring), ground (Saniye)
	var top_lit := not _f("gece_isi")
	for x in [0.38, 0.56]:
		_rect(x, 0.22, x + 0.12, 0.34, Color(UK_WARM * 0.9, 1) if top_lit else Color(0.05, 0.06, 0.08))
		_rect(x, 0.45, x + 0.12, 0.57, Color(0.05, 0.06, 0.08))
		_rect(x, 0.68, x + 0.12, 0.80, Color(UK_WARM, 1))
	if top_lit:
		_glow(_p(0.50, 0.28), s.x * 0.22, UK_WARM, 0.45)
	_glow(_p(0.50, 0.74), s.x * 0.25, UK_WARM, 0.6)
	# a curtain moves on the ground floor; a radio is on in there
	_rect(0.56, 0.68, 0.60 + 0.01 * sin(t * 0.7), 0.80, Color(0.85, 0.62, 0.38))
	# the entrance and three steps
	_rect(0.32, 0.76, 0.37, 0.88, Color(0.12, 0.10, 0.08))
	_uk_slope(0.86, 0.93, Color(0.07, 0.07, 0.08))
	# a street lamp
	_rect(0.10, 0.40, 0.11, 0.90, Color(0.05, 0.05, 0.06))
	_glow(_p(0.105, 0.40), s.x * 0.25, Color(1.0, 0.85, 0.6), 0.7)
	# a woman standing on the third step, looking up
	_person(_p(0.345, 0.885), s.y * 0.11, Color(0.03, 0.03, 0.035))


## The door of the ground floor at six in the morning: a bag on the handle.
func _draw_uk_door_bread() -> void:
	var s := _s()
	var on := 1.0 if fmod(t * 0.15, 1.0) < 0.8 else 0.5
	_gradient(Color(0.16 * on, 0.17 * on, 0.15 * on), Color(0.06, 0.06, 0.055))
	_glow(_p(0.5, 0.0), s.x * 0.5, UK_STAIR, 0.5 * on)
	_rect(0.26, 0.10, 0.74, 0.94, Color(0.30, 0.20, 0.13))
	_rect(0.29, 0.13, 0.71, 0.50, Color(0.34, 0.23, 0.15))
	_rect(0.29, 0.54, 0.71, 0.91, Color(0.34, 0.23, 0.15))
	# the handle, and a thin white plastic bag; two loaves, still steaming
	_rect(0.62, 0.52, 0.69, 0.54, Color(0.75, 0.65, 0.40))
	_poly([Vector2(0.60, 0.54), Vector2(0.70, 0.54), Vector2(0.73, 0.74), Vector2(0.57, 0.74)], Color(0.88, 0.88, 0.85, 0.85))
	for x in [0.61, 0.66]:
		_rect(x, 0.60, x + 0.045, 0.72, Color(0.78, 0.52, 0.24))
	for i in 3:
		var y := fmod(t * 0.07 + i * 0.33, 1.0)
		draw_circle(_p(0.65 + sin(t + i) * 0.015, 0.54 - y * 0.16), s.x * (0.01 + y * 0.015), Color(1, 1, 1, 0.12 * (1.0 - y)))
	# the doormat, a name on the bell
	_rect(0.30, 0.94, 0.70, 0.97, Color(0.20, 0.16, 0.10))
	_rect(0.78, 0.48, 0.86, 0.53, Color(0.85, 0.82, 0.70))
	_rect(0.0, 0.97, 1.0, 1.0, Color(0.05, 0.05, 0.05))


## Kemal Usta's bakery: the oven mouth, the long peel, trays.
func _draw_uk_bakery() -> void:
	var s := _s()
	var f := _flicker(3.0, 0.12)
	_gradient(Color(0.10, 0.07, 0.05), Color(0.05, 0.035, 0.03))
	# the oven: a brick arch, fire inside
	_rect(0.10, 0.20, 0.70, 0.78, Color(0.30, 0.16, 0.10))
	for i in 6:
		_rect(0.10, 0.22 + i * 0.09, 0.70, 0.225 + i * 0.09, Color(0.22, 0.11, 0.07))
	_rect(0.22, 0.40, 0.58, 0.66, Color(0.04, 0.02, 0.01))
	draw_circle(_p(0.40, 0.40), s.x * 0.18, Color(0.04, 0.02, 0.01))
	_rect(0.25, 0.50, 0.55, 0.66, Color(1.0, 0.45 * f, 0.10, 1.0))
	_glow(_p(0.40, 0.58), s.x * 0.45, Color(1.0, 0.55, 0.2), 1.1 * f)
	# loaves on the hearth
	for i in 4:
		_rect(0.27 + i * 0.07, 0.58, 0.32 + i * 0.07, 0.62, Color(0.55, 0.30, 0.10))
	# trays on a rack, right
	for i in 6:
		_rect(0.76, 0.20 + i * 0.10, 0.98, 0.21 + i * 0.10, Color(0.40, 0.40, 0.42))
		for j in 3:
			_rect(0.78 + j * 0.065, 0.17 + i * 0.10, 0.83 + j * 0.065, 0.20 + i * 0.10, Color(0.80, 0.58, 0.30))
	# a young man with the long peel, flour on his shoulders
	var feet := _p(0.62, 0.95)
	_person(feet, s.y * 0.42, Color(0.04, 0.03, 0.03))
	draw_line(_p(0.58, 0.68), _p(0.38, 0.60), Color(0.45, 0.32, 0.18), 3.0)
	_rect(0.58, 0.58, 0.66, 0.60, Color(0.85, 0.82, 0.78, 0.5))
	# flour in the air
	for i in 18:
		var r: Vector3 = _rain[i]
		var y := fmod(r.y + t * 0.02 * r.z, 1.0)
		draw_circle(_p(r.x, y), maxf(1.0, s.x * 0.004), Color(1, 0.95, 0.85, 0.25))
	_rect(0.0, 0.95, 1.0, 1.0, Color(0.08, 0.06, 0.05))


## Garbis's window at dusk: gold on velvet, one steel watch with a paper tag.
func _draw_uk_jeweler() -> void:
	var s := _s()
	_gradient(Color(0.08, 0.07, 0.09), Color(0.04, 0.035, 0.04))
	# shop front and the lit window
	_rect(0.05, 0.12, 0.95, 0.80, Color(0.12, 0.10, 0.08))
	_rect(0.10, 0.18, 0.90, 0.70, Color(0.95, 0.88, 0.70))
	_glow(_p(0.5, 0.44), s.x * 0.5, Color(1.0, 0.9, 0.7), 0.7)
	# dark red velvet steps
	for i in 3:
		_rect(0.12, 0.34 + i * 0.12, 0.88, 0.44 + i * 0.12, Color(0.36 - i * 0.05, 0.06, 0.08))
	# bracelets and rings: glints
	for i in 14:
		var r: Vector3 = _rain[i + 20]
		var x := 0.15 + r.x * 0.68
		var y := 0.36 + floorf(r.y * 3.0) * 0.12
		var tw := 0.6 + 0.4 * sin(t * (2.0 + r.z) + i)
		draw_arc(_p(x, y + 0.04), s.x * 0.02, 0, TAU, 10, Color(1.0, 0.80, 0.30, tw), 2.0)
	# the steel watch, in the middle, alone on a little stand
	var c := _p(0.50, 0.50)
	_rect(0.47, 0.53, 0.53, 0.58, Color(0.20, 0.20, 0.22))
	draw_circle(c, s.x * 0.05, Color(0.72, 0.74, 0.76))
	draw_circle(c, s.x * 0.04, Color(0.10, 0.12, 0.16))
	draw_line(c, c + Vector2(0, -s.x * 0.03), Color(0.9, 0.9, 0.9), 1.5)
	draw_line(c, c + Vector2(s.x * 0.02, s.x * 0.01), Color(0.9, 0.9, 0.9), 1.5)
	_rect(0.54, 0.52, 0.60, 0.555, Color(0.95, 0.95, 0.90))
	draw_line(_p(0.53, 0.51), _p(0.54, 0.535), Color(0.9, 0.2, 0.2), 1.0)
	# her reflection in the glass
	_person(_p(0.30, 0.98), s.y * 0.55, Color(0.05, 0.05, 0.06, 0.55))
	_rect(0.0, 0.80, 1.0, 1.0, Color(0.06, 0.06, 0.07))


## The fourteenth floor: a window over a car park, two glasses on the sill.
func _draw_uk_tower() -> void:
	var s := _s()
	_gradient(Color(0.30, 0.34, 0.40), Color(0.18, 0.20, 0.24))
	# outside: the car park far below, rows of cars, lamps
	_rect(0.12, 0.14, 0.88, 0.66, Color(0.22, 0.23, 0.25))
	for row in 5:
		for col in 9:
			var x := 0.14 + col * 0.082
			var y := 0.20 + row * 0.09
			var tint := 0.25 + 0.05 * ((row * 3 + col) % 4)
			_rect(x, y, x + 0.05, y + 0.035, Color(tint, tint, tint + 0.03))
	for i in 3:
		draw_circle(_p(0.25 + i * 0.25, 0.17), s.x * 0.008, Color(1.0, 0.9, 0.6))
	# the window frame, PVC white
	_rect(0.10, 0.12, 0.90, 0.14, Color(0.85, 0.86, 0.85))
	_rect(0.10, 0.66, 0.90, 0.70, Color(0.85, 0.86, 0.85))
	_rect(0.10, 0.12, 0.12, 0.70, Color(0.85, 0.86, 0.85))
	_rect(0.88, 0.12, 0.90, 0.70, Color(0.85, 0.86, 0.85))
	_rect(0.49, 0.12, 0.51, 0.70, Color(0.85, 0.86, 0.85))
	# the sill: tea glasses
	for g in [[0.30, Color(0.75, 0.30, 0.10, 0.85)], [0.40, Color(0.75, 0.30, 0.10, 0.85)]]:
		var x: float = g[0]
		_poly([Vector2(x - 0.025, 0.58), Vector2(x + 0.025, 0.58), Vector2(x + 0.012, 0.62), Vector2(x + 0.022, 0.66),
			Vector2(x - 0.022, 0.66), Vector2(x - 0.012, 0.62)], g[1])
	_rect(0.0, 0.70, 1.0, 1.0, Color(0.16, 0.15, 0.15))
	# an old woman looking down
	_person(_p(0.70, 1.0), s.y * 0.50, Color(0.06, 0.06, 0.07))


## 03:12. The stairwell shakes, dust falls. Alone, or with a torch coming down.
func _draw_uk_tremor() -> void:
	var s := _s()
	var k := clampf(1.0 - fmod(t, 9.0) / 4.0, 0.0, 1.0)
	var shake := Vector2(sin(t * 47.0), sin(t * 31.0) * 0.5) * s.x * 0.008 * k
	_gradient(Color(0.05, 0.05, 0.06), Color(0.02, 0.02, 0.025))
	draw_set_transform(shake)
	for i in 7:
		var y := 0.95 - i * 0.1
		var x := 0.1 + i * 0.09
		_rect(x, y, x + 0.5, y + 0.03, Color(0.16, 0.16, 0.15))
		_rect(x, y + 0.03, x + 0.5, y + 0.10, Color(0.08, 0.08, 0.08))
	draw_line(_p(0.08, 0.80), _p(0.70, 0.18), Color(0.03, 0.03, 0.03), 3)
	draw_set_transform(Vector2.ZERO)
	# dust from the ceiling
	for i in 30:
		var r: Vector3 = _rain[i]
		var y := fmod(r.y + t * 0.12 * r.z, 1.0)
		draw_circle(_p(r.x, y), maxf(1.0, s.x * 0.004), Color(0.8, 0.78, 0.7, 0.35 * (0.3 + k)))
	if _f("gece_isi"):
		# alone at the bottom of the stairs, sitting against the street door,
		# its glass lit by a lamp outside; one hand held to her chest
		_rect(0.06, 0.48, 0.30, 0.92, Color(0.18, 0.20, 0.24))
		_rect(0.08, 0.50, 0.28, 0.72, Color(0.42, 0.46, 0.52))
		_glow(_p(0.18, 0.60), s.x * 0.20, Color(0.7, 0.8, 1.0), 0.45)
		_rect(0.10, 0.84, 0.28, 0.92, Color(0.02, 0.02, 0.025))
		_rect(0.14, 0.70, 0.24, 0.86, Color(0.02, 0.02, 0.025))
		draw_circle(_p(0.19, 0.66), s.x * 0.035, Color(0.02, 0.02, 0.025))
		_rect(0.22, 0.76, 0.27, 0.79, Color(0.85, 0.85, 0.82))
	else:
		# a torch coming down, a beam across the steps; she waits below
		var a := _p(0.62, 0.28)
		_poly([Vector2(0.62, 0.28), Vector2(0.20, 0.80), Vector2(0.40, 0.92)], Color(1.0, 0.95, 0.80, 0.18))
		_glow(a, s.x * 0.08, Color(1.0, 0.95, 0.8), 0.9)
		_person(_p(0.66, 0.40), s.y * 0.30, Color(0.03, 0.03, 0.035))
		_person(_p(0.22, 0.92), s.y * 0.30, Color(0.03, 0.03, 0.035))


## After the tremor: the street at night, neighbours in coats and blankets.
func _draw_uk_street_night() -> void:
	var s := _s()
	_gradient(Color(0.04, 0.05, 0.08), Color(0.08, 0.08, 0.09))
	# dark buildings, no electricity; one car's headlights
	for i in 4:
		var x := 0.02 + i * 0.25
		_rect(x, 0.12 + 0.05 * (i % 2), x + 0.22, 0.70, Color(0.09, 0.09, 0.10))
		for j in 4:
			_rect(x + 0.03, 0.20 + j * 0.12, x + 0.07, 0.25 + j * 0.12, Color(0.04, 0.04, 0.05))
	_uk_slope(0.70, 0.78, Color(0.11, 0.11, 0.12))
	_rect(0.78, 0.66, 0.98, 0.74, Color(0.15, 0.15, 0.17))
	_poly([Vector2(0.78, 0.70), Vector2(0.20, 0.86), Vector2(0.20, 0.96), Vector2(0.78, 0.73)], Color(1.0, 0.95, 0.80, 0.10))
	_glow(_p(0.79, 0.70), s.x * 0.06, Color(1.0, 0.95, 0.85), 0.9)
	# people: clusters, some phones lit
	var xs := [0.10, 0.16, 0.30, 0.36, 0.41, 0.58, 0.64]
	for i in xs.size():
		var x: float = xs[i]
		_person(_p(x, 0.92 + 0.01 * (i % 2)), s.y * (0.20 + 0.02 * (i % 3)), Color(0.03, 0.03, 0.035))
		if i % 3 == 0:
			_rect(x + 0.01, 0.78, x + 0.025, 0.80, Color(0.7, 0.85, 1.0))
	# an old woman with a blanket around her, a young man beside her
	_person(_p(0.48, 0.97), s.y * 0.24, Color(0.28, 0.18, 0.22))
	_person(_p(0.53, 0.97), s.y * 0.30, Color(0.03, 0.03, 0.035))


## A column on the ground floor, a core drill against it; two people watch.
func _draw_uk_column() -> void:
	var s := _s()
	_gradient(Color(0.12, 0.12, 0.11), Color(0.05, 0.05, 0.05))
	_glow(_p(0.5, 0.05), s.x * 0.5, UK_STAIR, 0.5)
	# the column
	_rect(0.38, 0.0, 0.56, 0.92, Color(0.50, 0.48, 0.44))
	_rect(0.38, 0.0, 0.40, 0.92, Color(0.40, 0.38, 0.35))
	# the drill on its stand, turning
	_rect(0.58, 0.40, 0.80, 0.52, Color(0.80, 0.25, 0.12))
	_rect(0.56, 0.44, 0.58, 0.48, Color(0.55, 0.55, 0.58))
	_rect(0.68, 0.52, 0.70, 0.92, Color(0.30, 0.30, 0.32))
	_rect(0.62, 0.90, 0.78, 0.92, Color(0.30, 0.30, 0.32))
	var spin := fmod(t * 6.0, 1.0)
	_rect(0.56, 0.45 + 0.01 * spin, 0.565, 0.47, Color(0.9, 0.9, 0.9))
	# grey dust and water running down
	for i in 12:
		var r: Vector3 = _rain[i]
		var y := fmod(r.y + t * 0.15 * r.z, 1.0)
		draw_circle(_p(0.52 + r.x * 0.08, 0.47 + y * 0.45), maxf(1.0, s.x * 0.005), Color(0.75, 0.75, 0.72, 0.5))
	# two on the stairs, left
	_person(_p(0.12, 0.92), s.y * 0.30, Color(0.06, 0.05, 0.06))
	_person(_p(0.24, 0.92), s.y * 0.36, Color(0.03, 0.03, 0.035))
	_rect(0.0, 0.92, 1.0, 1.0, Color(0.08, 0.08, 0.08))


## Where the building was: a building-site fence on the slope, a crane.
func _draw_uk_fence() -> void:
	var s := _s()
	_gradient(Color(0.55, 0.62, 0.70), Color(0.80, 0.78, 0.72))
	# the crane
	_rect(0.70, 0.10, 0.72, 0.70, Color(0.85, 0.65, 0.15))
	_rect(0.30, 0.10, 0.95, 0.12, Color(0.85, 0.65, 0.15))
	var hook := 0.40 + 0.05 * sin(t * 0.5)
	draw_line(_p(0.40, 0.12), _p(0.40, hook), Color(0.2, 0.2, 0.2), 1.0)
	# neighbours on both sides, the gap between them
	_rect(0.0, 0.30, 0.22, 0.80, Color(0.55, 0.50, 0.45))
	_rect(0.78, 0.38, 1.0, 0.82, Color(0.50, 0.48, 0.46))
	_uk_slope(0.78, 0.84, Color(0.35, 0.33, 0.32))
	# the fence: blue and white panels, a printed picture of the new building
	for i in 7:
		var x := 0.20 + i * 0.085
		var c := Color(0.20, 0.35, 0.65) if i % 2 == 0 else Color(0.92, 0.92, 0.94)
		_rect(x, 0.58, x + 0.085, 0.82, c)
	_rect(0.40, 0.62, 0.62, 0.76, Color(0.85, 0.88, 0.92))
	for j in 4:
		_rect(0.43, 0.64 + j * 0.03, 0.59, 0.65 + j * 0.03, Color(0.55, 0.62, 0.72))
	# an old woman in front of it
	_person(_p(0.30, 0.94), s.y * 0.30, Color(0.10, 0.09, 0.10))


# --- ZİNDAN --------------------------------------------------------------
# The game the boy of 200 TL plays that night, on his father's old phone.
# The room is drawn like the rest of 200 TL; the dungeon is drawn inside a
# cracked phone screen, in a cruder, brighter "phone game" palette.

const Z_STONE := Color(0.24, 0.22, 0.34)
const Z_STONE_D := Color(0.13, 0.12, 0.21)
const Z_FLOOR := Color(0.18, 0.15, 0.24)
const Z_HERO := Color(0.35, 0.95, 0.80)
const Z_STEEL := Color(0.62, 0.66, 0.74)
const Z_BOSS := Color(0.30, 0.10, 0.36)
const Z_TORCH := Color(1.0, 0.62, 0.22)
const Z_MAGIC := Color(0.78, 0.35, 1.0)
const Z_GOLD := Color(1.0, 0.86, 0.40)
const Z_TEXT := Color(0.92, 0.95, 1.0)

var _zr := Rect2()


func _zp(x: float, y: float) -> Vector2:
	return _zr.position + Vector2(x * _zr.size.x, y * _zr.size.y)


func _zrect(x0: float, y0: float, x1: float, y1: float, c: Color) -> void:
	var a := _zp(x0, y0)
	var b := _zp(x1, y1)
	draw_rect(Rect2(a, b - a), c)


func _zpoly(pts: Array, c: Color) -> void:
	var out := PackedVector2Array()
	for v: Vector2 in pts:
		out.append(_zp(v.x, v.y))
	draw_colored_polygon(out, c)


func _zcirc(x: float, y: float, r: float, c: Color) -> void:
	draw_circle(_zp(x, y), r * _zr.size.x, c)


func _ztext(x: float, y: float, s: String, size: float, c: Color) -> void:
	draw_string(ThemeDB.fallback_font, _zp(x, y), s, HORIZONTAL_ALIGNMENT_LEFT, -1, int(_zr.size.x * size), c)


## The room around the phone, the phone, and a dungeon room inside it.
func _z_begin(back: Color = Z_STONE, torch: bool = true) -> void:
	var s := _s()
	_gradient(Color(0.01, 0.012, 0.025), Color(0.0, 0.0, 0.005))
	_glow(_p(0.5, 0.48), s.x * 0.62, Color(0.45, 0.62, 1.0), 0.55)
	# the phone, held a little crooked under the blanket
	_rect(0.09, 0.05, 0.91, 0.95, Color(0.035, 0.035, 0.045))
	_rect(0.10, 0.06, 0.90, 0.94, Color(0.06, 0.06, 0.075))
	_zr = Rect2(_p(0.13, 0.10), _p(0.87, 0.90) - _p(0.13, 0.10))
	# a dungeon room: back wall, floor, bricks
	_zrect(0.0, 0.0, 1.0, 0.62, back)
	_zrect(0.0, 0.62, 1.0, 1.0, Z_FLOOR)
	for row in 7:
		var y := 0.04 + row * 0.085
		_zrect(0.0, y, 1.0, y + 0.006, Z_STONE_D)
		for i in 5:
			var x := fposmod(0.1 + i * 0.22 + (0.11 if row % 2 == 1 else 0.0), 1.0)
			_zrect(x, y, x + 0.008, y + 0.085, Z_STONE_D)
	for i in 6:
		_zrect(0.0, 0.66 + i * 0.06, 1.0, 0.663 + i * 0.06, Color(0.12, 0.10, 0.17))
	if torch:
		for x: float in [0.08, 0.92]:
			var f := _flicker(9.0 + x, 0.35)
			draw_circle(_zp(x, 0.30), _zr.size.x * 0.13 * f, Color(Z_TORCH.r, Z_TORCH.g, Z_TORCH.b, 0.18))
			_zrect(x - 0.012, 0.30, x + 0.012, 0.38, Color(0.30, 0.20, 0.12))
			_zrect(x - 0.018, 0.27 - 0.02 * f, x + 0.018, 0.30, Z_TORCH)


## The crack in the top left corner, the screen's glare, the battery.
func _z_end(battery: String = "14") -> void:
	var c := Color(0.85, 0.92, 1.0, 0.55)
	var o := _zp(0.0, 0.0)
	var pts: Array = [Vector2(0.0, 0.0), Vector2(0.07, 0.04), Vector2(0.11, 0.03), Vector2(0.17, 0.09), Vector2(0.24, 0.10)]
	for i in pts.size() - 1:
		draw_line(_zp(pts[i].x, pts[i].y), _zp(pts[i + 1].x, pts[i + 1].y), c, 1.0)
	draw_line(_zp(0.07, 0.04), _zp(0.05, 0.12), c, 1.0)
	draw_line(_zp(0.11, 0.03), _zp(0.13, 0.0), c, 1.0)
	draw_line(o, o + Vector2(_zr.size.x * 0.03, _zr.size.y * 0.07), c, 1.0)
	_zrect(0.0, 0.0, 1.0, 0.035, Color(0, 0, 0, 0.55))
	# every new game starts on less battery (14, 6, 3)
	var n := battery.to_int()
	var d := int(flags.get("deneme", 0))
	if d == 1:
		n = maxi(1, roundi(n * 6.0 / 14.0))
	elif d >= 2:
		n = maxi(1, roundi(n * 3.0 / 14.0))
	var low := 0.45 if n < 10 else 1.0
	_ztext(0.80, 0.028, "%" + str(n), 0.045, Color(1.0, low, low, 0.85))
	# rows of the screen
	var step := maxf(2.0, _zr.size.y / 90.0)
	var y := _zr.position.y
	while y < _zr.end.y:
		draw_line(Vector2(_zr.position.x, y), Vector2(_zr.end.x, y), Color(0, 0, 0, 0.10), 1.0)
		y += step


## The warrior, as a phone game draws him: a few blocks.
func _z_knight(x: float, feet: float, h: float, facing: float = 1.0) -> void:
	var bob := sin(t * 2.2 + x * 7.0) * 0.004
	var armored := _f("zirh")
	var body := Z_STEEL if armored else Z_HERO
	var w := h * (0.30 if armored else 0.24)
	if _f("pelerin"):
		_zpoly([Vector2(x - w * 0.7, feet - h * 0.78 + bob), Vector2(x + w * 0.7, feet - h * 0.78 + bob),
			Vector2(x + w * 0.9, feet - h * 0.10), Vector2(x - w * 0.9, feet - h * 0.10)], Color(0.62, 0.22, 0.16))
	_zrect(x - w * 0.5, feet - h * 0.75 + bob, x + w * 0.5, feet - h * 0.30 + bob, body)
	_zrect(x - w * 0.45, feet - h * 0.30, x - w * 0.10, feet, body * Color(0.8, 0.8, 0.8))
	_zrect(x + w * 0.10, feet - h * 0.30, x + w * 0.45, feet, body * Color(0.8, 0.8, 0.8))
	_zrect(x - w * 0.38, feet - h * 1.0 + bob, x + w * 0.38, feet - h * 0.75 + bob, body if armored else Color(0.95, 0.80, 0.62))
	if armored:
		_zrect(x - w * 0.30, feet - h * 0.90 + bob, x + w * 0.30, feet - h * 0.86 + bob, Color(0.05, 0.05, 0.08))
	var hx := x + facing * w * 0.65
	if _f("balta"):
		_zrect(hx - 0.006, feet - h * 0.95 + bob, hx + 0.006, feet - h * 0.35 + bob, Color(0.35, 0.22, 0.12))
		_zpoly([Vector2(hx, feet - h * 0.95 + bob), Vector2(hx + facing * h * 0.22, feet - h * 1.02 + bob),
			Vector2(hx + facing * h * 0.22, feet - h * 0.70 + bob), Vector2(hx, feet - h * 0.78 + bob)], Color(0.12, 0.12, 0.14))
	else:
		_zrect(hx - 0.005, feet - h * 1.05 + bob, hx + 0.005, feet - h * 0.45 + bob, Color(0.85, 0.88, 0.95))
		_zrect(hx - 0.02, feet - h * 0.50 + bob, hx + 0.02, feet - h * 0.47 + bob, Z_GOLD)
	if _f("kalkan"):
		var sx := x - facing * w * 0.75
		_zrect(sx - h * 0.09, feet - h * 0.72 + bob, sx + h * 0.09, feet - h * 0.38 + bob, Color(0.42, 0.40, 0.36))
		_zrect(sx - h * 0.02, feet - h * 0.66 + bob, sx + h * 0.02, feet - h * 0.44 + bob, Color(0.30, 0.28, 0.26))
	if _f("yuzuk"):
		var rg := 0.6 + 0.4 * sin(t * 4.0)
		draw_circle(_zp(hx, feet - h * 0.47 + bob), _zr.size.x * 0.02, Color(Z_GOLD.r, Z_GOLD.g, Z_GOLD.b, 0.35 * rg))
		_zcirc(hx, feet - h * 0.47 + bob, 0.006, Z_GOLD)
	if _f("altin"):
		for i in 3:
			_zcirc(x - w * 0.3 + i * w * 0.3, feet - h * 0.33 + bob, 0.007, Z_GOLD)
	if _f("isik"):
		var lx := x - facing * w * 1.1
		var ly := feet - h * 0.55 + sin(t * 3.0) * 0.01
		draw_circle(_zp(lx, ly), _zr.size.x * 0.05, Color(1.0, 0.85, 0.5, 0.25))
		_zcirc(lx, ly, 0.012, Color(1.0, 0.92, 0.7))


## The Ruler: a helmet with nothing inside it.
func _z_boss(x: float, feet: float, h: float, kneel: bool = false) -> void:
	var lift := 0.0 if kneel else sin(t * 1.1) * 0.006
	var top := feet - (h * 0.62 if kneel else h)
	var w := h * 0.42
	_zpoly([Vector2(x - w * 0.5, feet), Vector2(x - w * 0.62, top + h * 0.28 + lift), Vector2(x + w * 0.62, top + h * 0.28 + lift), Vector2(x + w * 0.5, feet)], Z_BOSS)
	_zrect(x - w * 0.34, top + lift, x + w * 0.34, top + h * 0.27 + lift, Z_BOSS * Color(1.3, 1.3, 1.3))
	_zrect(x - w * 0.22, top + h * 0.08 + lift, x + w * 0.22, top + h * 0.22 + lift, Color(0, 0, 0))
	for i in 3:
		var cx := x - w * 0.24 + i * w * 0.24
		_zpoly([Vector2(cx - 0.02, top + lift), Vector2(cx, top - h * 0.08 + lift), Vector2(cx + 0.02, top + lift)], Z_GOLD)
	if not kneel:
		# shield on its left, sword raised on its right
		_zrect(x - w * 0.95, top + h * 0.35, x - w * 0.55, top + h * 0.75, Color(0.20, 0.06, 0.24))
		_zrect(x - w * 0.80, top + h * 0.40, x - w * 0.70, top + h * 0.70, Z_GOLD * Color(0.7, 0.7, 0.7))
		var a := sin(t * 1.4) * 0.03
		_zrect(x + w * 0.62, top - h * 0.10 + a, x + w * 0.68, top + h * 0.55, Color(0.55, 0.55, 0.62))
	if _f("zayif_nokta"):
		draw_line(_zp(x - w * 0.55, top + h * 0.30), _zp(x - w * 0.40, top + h * 0.42), Z_TORCH, 1.0)


func _draw_z_room() -> void:
	var s := _s()
	_gradient(Color(0.025, 0.025, 0.04), Color(0.008, 0.008, 0.012))
	# the door, and the strip of light under it (the father's side)
	_rect(0.03, 0.17, 0.25, 0.80, Color(0.09, 0.08, 0.07))
	_rect(0.04, 0.18, 0.24, 0.80, Color(0.06, 0.05, 0.045))
	draw_circle(_p(0.21, 0.50), maxf(1.0, s.x * 0.008), Color(0.28, 0.24, 0.16))
	var f := 0.8 + 0.2 * sin(t * 1.3)
	_rect(0.04, 0.795, 0.24, 0.805, Color(1.0, 0.82, 0.5) * Color(f, f, f))
	# radiator, tissue packets drying on it
	_rect(0.30, 0.50, 0.56, 0.62, Color(0.15, 0.14, 0.13))
	for i in 5:
		_rect(0.31 + i * 0.05, 0.46, 0.35 + i * 0.05, 0.50, Color(0.75, 0.75, 0.72))
	# the brother's bed
	if _f("200_tl:chocolate"):
		_rect(0.62, 0.50, 0.98, 0.58, Color(0.14, 0.12, 0.16))
		draw_circle(_p(0.68, 0.49), s.x * 0.035, Color(0.05, 0.045, 0.05))
		_rect(0.74, 0.475, 0.78, 0.49, Color(0.55, 0.25, 0.15))
	# the bed, and the boy: a lump under the blanket, blue light leaking out
	_rect(0.22, 0.70, 0.98, 0.86, Color(0.16, 0.13, 0.18))
	_rect(0.24, 0.64, 0.38, 0.71, Color(0.32, 0.30, 0.34))
	draw_circle(_p(0.34, 0.64), s.x * 0.045, Color(0.07, 0.06, 0.07))
	_poly([Vector2(0.36, 0.71), Vector2(0.44, 0.62), Vector2(0.80, 0.63), Vector2(0.96, 0.71)], Color(0.24, 0.19, 0.27))
	var g := 0.75 + 0.25 * fposmod(sin(floorf(t * 0.8) * 78.233) * 43758.5453, 1.0)
	_glow(_p(0.55, 0.69), s.x * 0.28, Color(0.45, 0.62, 1.0), 0.9 * g)
	_rect(0.46, 0.685, 0.64, 0.705, Color(0.55, 0.72, 1.0) * Color(g, g, g))


func _draw_z_screen() -> void:
	_z_begin(Color(0.02, 0.02, 0.05), false)
	_zrect(0.0, 0.0, 1.0, 1.0, Color(0.02, 0.02, 0.05))
	_ztext(0.16, 0.40, "ZİNDAN", 0.16, Z_MAGIC)
	_ztext(0.165, 0.395, "ZİNDAN", 0.16, Z_TEXT)
	if fposmod(t, 1.6) < 1.2:
		_ztext(0.28, 0.62, "YENİ OYUN", 0.07, Z_GOLD)
	_z_knight(0.5, 0.88, 0.16)
	_z_end()


func _draw_z_gate() -> void:
	_z_begin()
	_zpoly([Vector2(0.30, 0.62), Vector2(0.30, 0.22), Vector2(0.50, 0.12), Vector2(0.70, 0.22), Vector2(0.70, 0.62)], Color(0.05, 0.04, 0.08))
	_zrect(0.28, 0.16, 0.72, 0.19, Z_STONE_D)
	for i in 6:
		_zrect(0.31 + i * 0.065, 0.165, 0.35 + i * 0.065, 0.18, Color(0.70, 0.68, 0.80))
	if not _f("zirh") and not _f("hafif"):
		_zrect(0.60, 0.72, 0.80, 0.73, Color(0.75, 0.78, 0.85))
	_z_knight(0.42, 0.90, 0.22)
	_z_end()


func _draw_z_armor() -> void:
	_z_begin()
	if not _f("zirh"):
		_zrect(0.52, 0.70, 0.74, 0.80, Z_STEEL)
		_zrect(0.56, 0.64, 0.68, 0.70, Z_STEEL * Color(0.85, 0.85, 0.85))
		_zrect(0.59, 0.66, 0.65, 0.67, Color(0.05, 0.05, 0.08))
	_z_knight(0.32, 0.90, 0.22)
	_z_end()


func _draw_z_rain() -> void:
	_z_begin(Z_STONE * Color(0.8, 0.85, 1.0))
	for i in 14:
		var x := fposmod(i * 0.137, 1.0)
		var y := fposmod(t * (0.5 + 0.05 * i) + i * 0.31, 0.62)
		_zrect(x, y, x + 0.006, y + 0.03, Color(0.55, 0.75, 1.0, 0.8))
		_zrect(x - 0.03, 0.80 + 0.02 * (i % 3), x + 0.04, 0.808 + 0.02 * (i % 3), Color(0.35, 0.45, 0.70, 0.6))
	_z_knight(0.50, 0.90, 0.22)
	_z_end()


func _draw_z_letters() -> void:
	_z_begin()
	var msg := "ÖYLENENİ YAP" if _f("karsi_geldi") else "SÖYLENENİ YAP"
	_ztext(0.04 if not _f("karsi_geldi") else 0.10, 0.30, msg, 0.095, Color(0.85, 0.20, 0.18))
	_ztext(0.04, 0.48, "SÖYLENENİ YAP", 0.095, Color(0.55, 0.14, 0.13))
	_z_knight(0.50, 0.90, 0.20 if not _f("karsi_geldi") else 0.22)
	_z_end()


func _draw_z_door() -> void:
	_z_begin()
	_zrect(0.36, 0.20, 0.64, 0.62, Color(0.22, 0.14, 0.10))
	_zrect(0.38, 0.22, 0.62, 0.62, Color(0.30, 0.19, 0.12))
	_zcirc(0.58, 0.44, 0.012, Z_GOLD)
	# no light under this one
	_zrect(0.36, 0.615, 0.64, 0.625, Color(0, 0, 0))
	_z_knight(0.50, 0.90, 0.22)
	_z_end("11")


func _draw_z_names() -> void:
	_z_begin()
	for row in 6:
		for i in 4:
			_zrect(0.08 + i * 0.22, 0.12 + row * 0.07, 0.20 + i * 0.22 - (row * i % 3) * 0.02, 0.13 + row * 0.07, Color(0.55, 0.52, 0.66))
	_zpoly([Vector2(0.24, 0.12), Vector2(0.25, 0.09), Vector2(0.26, 0.11), Vector2(0.27, 0.09), Vector2(0.28, 0.12)], Z_GOLD)
	_z_knight(0.62, 0.90, 0.22, -1.0)
	_z_end()


func _draw_z_map() -> void:
	_z_begin()
	_zpoly([Vector2(0.25, 0.70), Vector2(0.75, 0.68), Vector2(0.78, 0.86), Vector2(0.22, 0.88)], Color(0.80, 0.72, 0.52))
	_zpoly([Vector2(0.52, 0.69), Vector2(0.75, 0.68), Vector2(0.78, 0.86), Vector2(0.50, 0.87)], Color(0.80, 0.72, 0.52, 0.0))
	draw_line(_zp(0.28, 0.80), _zp(0.40, 0.74), Color(0.30, 0.20, 0.10), 1.0)
	draw_line(_zp(0.40, 0.74), _zp(0.50, 0.78), Color(0.30, 0.20, 0.10), 1.0)
	_zrect(0.52, 0.69, 0.77, 0.87, Color(0.80, 0.72, 0.52, 0.35))
	_z_knight(0.20, 0.66, 0.16)
	_z_end()


func _draw_z_bridge() -> void:
	_z_begin(Z_STONE, false)
	_zrect(0.0, 0.62, 1.0, 1.0, Color(0.0, 0.0, 0.02))
	_zrect(0.0, 0.62, 0.30, 0.70, Z_FLOOR)
	_zrect(0.70, 0.62, 1.0, 0.70, Z_FLOOR)
	for i in 3:
		_zrect(0.30 + i * 0.045, 0.62, 0.335 + i * 0.045, 0.645, Color(0.40, 0.28, 0.16))
		_zrect(0.565 + i * 0.045, 0.62, 0.60 + i * 0.045, 0.645, Color(0.40, 0.28, 0.16))
	for i in 5:
		_zrect(0.10 + i * 0.03, 0.10 + (i % 2) * 0.02, 0.12 + i * 0.03, 0.12 + (i % 2) * 0.02, Color(0.55, 0.32, 0.18))
	if _f("zincir"):
		draw_line(_zp(0.30, 0.60), _zp(0.70, 0.60), Color(0.55, 0.32, 0.18), 2.0)
	var crossed := _f("zincir") or _f("atladi")
	if _f("atladi"):
		var wave := fposmod(t * 0.4, 1.0)
		_zpoly([Vector2(wave - 0.3, 0.80), Vector2(wave, 0.68), Vector2(wave + 0.1, 0.80)], Color(0.40, 0.65, 1.0, 0.7))
	_z_knight(0.82 if crossed else 0.18, 0.62, 0.20, -1.0 if crossed else 1.0)
	_z_end()


func _draw_z_merchant() -> void:
	_z_begin(Z_STONE * Color(0.7, 0.7, 0.8), false)
	var f := _flicker(8.0, 0.3)
	draw_circle(_zp(0.62, 0.52), _zr.size.x * 0.32 * f, Color(1.0, 0.7, 0.3, 0.16))
	_zrect(0.615, 0.50, 0.625, 0.56, Color(0.95, 0.92, 0.80))
	_zrect(0.614, 0.47 - 0.01 * f, 0.626, 0.50, Z_TORCH)
	_zpoly([Vector2(0.66, 0.80), Vector2(0.72, 0.40), Vector2(0.80, 0.34), Vector2(0.88, 0.40), Vector2(0.94, 0.80)], Color(0.10, 0.08, 0.10))
	_zcirc(0.80, 0.42, 0.03, Color(0, 0, 0))
	if not _f("balta"):
		_zrect(0.70, 0.52, 0.71, 0.78, Color(0.35, 0.22, 0.12))
		_zpoly([Vector2(0.71, 0.52), Vector2(0.77, 0.50), Vector2(0.77, 0.60), Vector2(0.71, 0.58)], Color(0.10, 0.10, 0.12))
	_z_knight(0.30, 0.90, 0.22)
	_z_end("9")


func _draw_z_guard() -> void:
	_z_begin()
	for i in 4:
		_zrect(0.40 - i * 0.05, 0.62 + i * 0.06, 0.95, 0.66 + i * 0.06, Z_STONE_D * Color(1.2 + i * 0.1, 1.2 + i * 0.1, 1.2 + i * 0.1))
	var down := _f("zayif_nokta")
	if down:
		_zrect(0.58, 0.76, 0.86, 0.82, Color(0.06, 0.06, 0.08))
		draw_line(_zp(0.60, 0.77), _zp(0.65, 0.79), Z_TORCH, 1.0)
	else:
		_zrect(0.62, 0.30, 0.80, 0.62, Color(0.06, 0.06, 0.08))
		_zrect(0.65, 0.20, 0.77, 0.30, Color(0.06, 0.06, 0.08))
		_zrect(0.67, 0.24, 0.75, 0.255, Color(0.7, 0.1, 0.1))
	if _f("gecit"):
		_zrect(0.04, 0.20, 0.12, 0.62, Color(0, 0, 0))
		_z_knight(0.08, 0.62, 0.12)
	else:
		_z_knight(0.30, 0.90, 0.22)
	_z_end()


func _draw_z_cloak() -> void:
	_z_begin(Color(0.30, 0.26, 0.30))
	_zcirc(0.50, 0.18, 0.012, Color(0.6, 0.6, 0.6))
	if not _f("pelerin"):
		_zpoly([Vector2(0.44, 0.19), Vector2(0.56, 0.19), Vector2(0.62, 0.55), Vector2(0.38, 0.55)], Color(0.62, 0.22, 0.16))
	draw_circle(_zp(0.50, 0.40), _zr.size.x * 0.30, Color(1.0, 0.7, 0.4, 0.10))
	_z_knight(0.50 if _f("pelerin") else 0.24, 0.90, 0.22)
	_z_end()


func _draw_z_light() -> void:
	_z_begin(Z_STONE * Color(0.6, 0.6, 0.7))
	if not _f("isik") and not _f("isik_gitti"):
		var y := 0.62 + sin(t * 2.6) * 0.03
		draw_circle(_zp(0.66, y), _zr.size.x * 0.10, Color(1.0, 0.85, 0.5, 0.22))
		_zcirc(0.66, y, 0.018, Color(1.0, 0.92, 0.7))
	_z_knight(0.40, 0.90, 0.22)
	_z_end()


func _draw_z_peephole() -> void:
	_z_begin()
	_zcirc(0.50, 0.36, 0.10, Color(0.03, 0.02, 0.05))
	var look := 0.5 + 0.5 * sin(t * 0.7)
	_zcirc(0.50, 0.36, 0.07, Color(0.20, 0.06, 0.24))
	_zrect(0.47, 0.31, 0.53, 0.35, Color(0, 0, 0))
	_zrect(0.475 + 0.01 * look, 0.325, 0.49 + 0.01 * look, 0.335, Color(0.9, 0.2, 0.2, 0.8))
	_z_knight(0.50, 0.90, 0.22)
	_z_end()


func _draw_z_altar() -> void:
	_z_begin(Z_STONE * Color(0.8, 0.7, 0.9))
	_zrect(0.36, 0.52, 0.64, 0.70, Color(0.16, 0.14, 0.20))
	_zrect(0.33, 0.50, 0.67, 0.53, Color(0.26, 0.22, 0.32))
	var f := _flicker(7.0, 0.35)
	draw_circle(_zp(0.50, 0.40), _zr.size.x * 0.34 * f, Color(Z_MAGIC.r, Z_MAGIC.g, Z_MAGIC.b, 0.22))
	_zpoly([Vector2(0.43, 0.50), Vector2(0.50, 0.30 - 0.04 * f), Vector2(0.57, 0.50)], Z_MAGIC)
	_zpoly([Vector2(0.47, 0.50), Vector2(0.50, 0.40 - 0.02 * f), Vector2(0.53, 0.50)], Color(1.0, 0.85, 1.0))
	_z_knight(0.22, 0.90, 0.22)
	_z_end("6")


func _draw_z_throne() -> void:
	_z_begin(Color(0.22, 0.12, 0.26))
	_zrect(0.36, 0.20, 0.64, 0.62, Color(0.14, 0.06, 0.16))
	_zrect(0.33, 0.16, 0.67, 0.22, Z_GOLD * Color(0.6, 0.6, 0.6))
	_z_boss(0.50, 0.66, 0.40)
	_z_knight(0.50, 0.95, 0.16)
	_z_end("5")


func _draw_z_fight() -> void:
	_z_begin(Color(0.22, 0.12, 0.26))
	_z_boss(0.66, 0.84, 0.48)
	_z_knight(0.26, 0.92, 0.24)
	var k := fposmod(t * 0.9, 1.0)
	if k < 0.25:
		draw_line(_zp(0.42, 0.40 + k), _zp(0.58, 0.70 - k), Color(1, 1, 1, 0.8 - k * 3.0), 2.0)
	_z_end("4")


func _draw_z_win() -> void:
	_z_begin(Color(0.22, 0.12, 0.26))
	_z_boss(0.62, 0.84, 0.48, true)
	_zrect(0.80, 0.80, 0.90, 0.86, Z_BOSS * Color(1.3, 1.3, 1.3))
	_z_knight(0.30, 0.92, 0.24)
	_ztext(0.28, 0.24, "ZAFER", 0.13, Z_GOLD)
	_z_end("3")


func _draw_z_lose() -> void:
	_z_begin(Color(0.10, 0.04, 0.10), false)
	_zrect(0.0, 0.0, 1.0, 1.0, Color(0, 0, 0, 0.75))
	_ztext(0.14, 0.42, "OYUN BİTTİ", 0.11, Color(0.95, 0.15, 0.12))
	if fposmod(t, 1.4) < 0.8:
		_ztext(0.26, 0.58, "YENİDEN DENE", 0.06, Color(0.75, 0.75, 0.80))
	_z_end("2")


## A doorway in the back wall; lit = something waits inside.
func _z_doorway(x0: float, x1: float, top: float, c: Color = Color(0.03, 0.025, 0.05)) -> void:
	_zrect(x0 - 0.015, top - 0.02, x1 + 0.015, 0.62, Z_STONE_D)
	_zrect(x0, top, x1, 0.62, c)


## A chest; open shows its lid up.
func _z_chest_at(x: float, feet: float, w: float, body: Color, open: bool) -> void:
	var h := w * 0.62
	_zrect(x - w * 0.5, feet - h, x + w * 0.5, feet, body)
	_zrect(x - w * 0.5, feet - h * 0.62, x + w * 0.5, feet - h * 0.52, body * Color(0.6, 0.6, 0.6))
	if open:
		_zrect(x - w * 0.5, feet - h * 1.9, x + w * 0.5, feet - h * 1.0, body * Color(0.75, 0.75, 0.75))
		_zrect(x - w * 0.44, feet - h * 1.02, x + w * 0.44, feet - h * 0.9, Color(0.02, 0.01, 0.02))
	else:
		_zrect(x - w * 0.5, feet - h * 1.25, x + w * 0.5, feet - h, body * Color(1.1, 1.1, 1.1))
		_zrect(x - w * 0.05, feet - h * 0.75, x + w * 0.05, feet - h * 0.55, Z_GOLD * Color(0.7, 0.7, 0.7))


func _draw_z_hub1() -> void:
	_z_begin()
	# the empty room, the merchant's candle, the way down to the bridge
	_z_doorway(0.05, 0.27, 0.24)
	if _f("k1_oda"):
		_zrect(0.10, 0.40, 0.22, 0.41, Color(0.45, 0.42, 0.55))
	_z_doorway(0.39, 0.61, 0.30, Color(0.06, 0.04, 0.06))
	if not _f("k1_tuccar"):
		var f := _flicker(8.0, 0.3)
		draw_circle(_zp(0.50, 0.50), _zr.size.x * 0.09 * f, Color(1.0, 0.7, 0.3, 0.25))
		_zrect(0.495, 0.50, 0.505, 0.55, Color(0.95, 0.92, 0.80))
		_zrect(0.494, 0.47, 0.506, 0.50, Z_TORCH)
	_z_doorway(0.73, 0.95, 0.24, Color(0.0, 0.0, 0.02))
	for i in 4:
		_zrect(0.74 + i * 0.05, 0.40 + i * 0.055, 0.95, 0.42 + i * 0.055, Z_STONE_D * Color(1.6, 1.6, 1.6))
	_z_knight(0.50, 0.92, 0.18)
	_z_end()


func _draw_z_hub2() -> void:
	_z_begin(Z_STONE * Color(0.85, 0.80, 0.95))
	# two chests behind a door, a hole in the wall, the last door
	_z_doorway(0.05, 0.29, 0.28)
	if not _f("k2_sandik"):
		_z_chest_at(0.12, 0.60, 0.07, Color(0.85, 0.70, 0.30), false)
		_z_chest_at(0.22, 0.60, 0.07, Color(0.30, 0.36, 0.22), false)
	_zcirc(0.50, 0.34, 0.045, Color(0.03, 0.02, 0.05))
	if not _f("k2_delik"):
		_zcirc(0.50, 0.34, 0.012, Color(0.9, 0.2, 0.2, 0.7))
	_z_doorway(0.68, 0.95, 0.18, Color(0.10, 0.03, 0.14))
	var f := _flicker(6.0, 0.3)
	_glow(_zp(0.815, 0.50), _zr.size.x * 0.22 * f, Z_MAGIC, 0.45)
	_z_knight(0.48, 0.92, 0.18)
	_z_end()


func _draw_z_empty() -> void:
	_z_begin(Z_STONE * Color(0.75, 0.75, 0.80), false)
	# dust in the air, cobwebs, and one corner the light does not reach
	_zpoly([Vector2(0.62, 0.0), Vector2(1.0, 0.0), Vector2(1.0, 1.0), Vector2(0.78, 1.0), Vector2(0.70, 0.62)], Color(0.0, 0.0, 0.01, 0.92))
	draw_line(_zp(0.0, 0.10), _zp(0.12, 0.0), Color(0.75, 0.75, 0.80, 0.5), 1.0)
	draw_line(_zp(0.0, 0.05), _zp(0.10, 0.08), Color(0.75, 0.75, 0.80, 0.5), 1.0)
	for i in 9:
		var y := fposmod(i * 0.21 + t * 0.03, 0.6) + 0.05
		_zrect(0.1 + i * 0.06, y, 0.106 + i * 0.06, y + 0.006, Color(0.8, 0.8, 0.9, 0.35))
	_z_knight(0.24, 0.92, 0.20)
	_z_end()


func _draw_z_chest() -> void:
	_z_begin(Z_STONE * Color(0.55, 0.55, 0.60), false)
	_zpoly([Vector2(0.62, 0.0), Vector2(1.0, 0.0), Vector2(1.0, 1.0), Vector2(0.78, 1.0), Vector2(0.70, 0.62)], Color(0.0, 0.0, 0.01, 0.55))
	var open := _f("yuzuk")
	_z_chest_at(0.78, 0.86, 0.24, Color(0.34, 0.24, 0.16), open)
	if open:
		var g := 0.6 + 0.4 * sin(t * 3.0)
		draw_circle(_zp(0.78, 0.74), _zr.size.x * 0.09 * g, Color(Z_GOLD.r, Z_GOLD.g, Z_GOLD.b, 0.25))
	_z_knight(0.38, 0.92, 0.22)
	_z_end()


func _draw_z_chests() -> void:
	_z_begin()
	var shine := 0.5 + 0.5 * sin(t * 2.5)
	_z_chest_at(0.30, 0.86, 0.22, Color(0.95, 0.78, 0.30), false)
	draw_circle(_zp(0.24 + 0.12 * shine, 0.70), _zr.size.x * 0.012, Color(1, 1, 1, 0.9 * shine))
	_z_chest_at(0.72, 0.86, 0.22, Color(0.30, 0.34, 0.22), false)
	for i in 4:
		_zrect(0.62 + i * 0.05, 0.71, 0.65 + i * 0.05, 0.73, Color(0.25, 0.55, 0.25))
	if _f("harita"):
		draw_line(_zp(0.24, 0.52), _zp(0.36, 0.62), Color(0.95, 0.15, 0.12), 2.0)
		draw_line(_zp(0.36, 0.52), _zp(0.24, 0.62), Color(0.95, 0.15, 0.12), 2.0)
	_z_knight(0.51, 0.96, 0.16)
	_z_end()


func _draw_z_mimic() -> void:
	_z_begin(Color(0.20, 0.10, 0.14))
	var bite := absf(sin(t * 3.0))
	var x := 0.62
	_zrect(x - 0.16, 0.70, x + 0.16, 0.88, Color(0.95, 0.78, 0.30))
	_zrect(x - 0.15, 0.62 - 0.10 * bite, x + 0.15, 0.70, Color(0.55, 0.05, 0.08))
	_zrect(x - 0.16, 0.50 - 0.12 * bite, x + 0.16, 0.62 - 0.10 * bite, Color(0.95, 0.78, 0.30))
	for i in 6:
		var tx := x - 0.14 + i * 0.056
		_zpoly([Vector2(tx, 0.62 - 0.10 * bite), Vector2(tx + 0.028, 0.66 - 0.10 * bite), Vector2(tx + 0.056, 0.62 - 0.10 * bite)], Color(0.95, 0.95, 0.90))
		_zpoly([Vector2(tx, 0.70), Vector2(tx + 0.028, 0.665), Vector2(tx + 0.056, 0.70)], Color(0.95, 0.95, 0.90))
	_zcirc(x - 0.07, 0.55 - 0.12 * bite, 0.012, Color(1.0, 0.2, 0.1))
	_zcirc(x + 0.07, 0.55 - 0.12 * bite, 0.012, Color(1.0, 0.2, 0.1))
	_z_knight(0.22, 0.92, 0.20)
	_z_end()


func _draw_z_gold() -> void:
	_z_begin()
	_z_chest_at(0.62, 0.88, 0.30, Color(0.30, 0.34, 0.22), true)
	if not _f("altin"):
		for i in 9:
			_zcirc(0.50 + (i % 5) * 0.06, 0.70 - floorf(i / 5.0) * 0.03, 0.02, Z_GOLD * Color(1.0 - 0.06 * (i % 3), 1.0, 1.0))
	if not _f("kalkan"):
		_zrect(0.70, 0.62, 0.80, 0.70, Color(0.42, 0.40, 0.36))
	_z_knight(0.26, 0.92, 0.22)
	_z_end()


func _draw_z_ring() -> void:
	_z_begin(Color(0.22, 0.12, 0.26))
	_z_boss(0.68, 0.84, 0.46)
	_z_knight(0.28, 0.92, 0.24)
	var g := 0.5 + 0.5 * sin(t * 2.0)
	draw_circle(_zp(0.36, 0.74), _zr.size.x * (0.10 + 0.04 * g), Color(Z_GOLD.r, Z_GOLD.g, Z_GOLD.b, 0.22))
	_zcirc(0.36, 0.74, 0.018, Z_GOLD)
	_zcirc(0.36, 0.74, 0.010, Color(0.22, 0.12, 0.26))
	_z_end("4")


func _draw_z_record() -> void:
	_z_begin(Color(0.02, 0.02, 0.05), false)
	_zrect(0.0, 0.0, 1.0, 1.0, Color(0.02, 0.02, 0.05))
	_ztext(0.30, 0.16, "KAYIT", 0.10, Z_TEXT)
	_zrect(0.10, 0.20, 0.90, 0.205, Color(0.4, 0.4, 0.5))
	# what carried you, what cost you, what you left behind: three rows, no numbers
	_zpoly([Vector2(0.14, 0.34), Vector2(0.17, 0.28), Vector2(0.20, 0.34)], Z_GOLD)
	_zrect(0.26, 0.30, 0.82, 0.32, Color(0.75, 0.75, 0.85, 0.6))
	_zcirc(0.17, 0.48, 0.025, Color(0.95, 0.20, 0.18))
	_zrect(0.26, 0.47, 0.70, 0.49, Color(0.75, 0.75, 0.85, 0.6))
	_zrect(0.145, 0.60, 0.195, 0.66, Color(0.45, 0.45, 0.55))
	_zrect(0.155, 0.61, 0.185, 0.65, Color(0.02, 0.02, 0.05))
	_zrect(0.26, 0.63, 0.76, 0.65, Color(0.75, 0.75, 0.85, 0.6))
	_z_knight(0.50, 0.95, 0.14)
	_z_end("6")


func _draw_z_retry() -> void:
	_z_begin(Color(0.02, 0.02, 0.05), false)
	_zrect(0.0, 0.0, 1.0, 1.0, Color(0.02, 0.02, 0.05))
	var on := fposmod(t, 1.4) < 1.0
	_zrect(0.14, 0.40, 0.86, 0.54, Color(0.75, 0.75, 0.80) if on else Color(0.35, 0.35, 0.40))
	_zrect(0.15, 0.41, 0.85, 0.53, Color(0.02, 0.02, 0.05))
	_ztext(0.20, 0.50, "YENİDEN DENE", 0.07, Color(0.85, 0.85, 0.90))
	# the battery, almost empty
	_zrect(0.38, 0.70, 0.58, 0.78, Color(0.85, 0.85, 0.90))
	_zrect(0.385, 0.705, 0.575, 0.775, Color(0.02, 0.02, 0.05))
	_zrect(0.58, 0.725, 0.60, 0.755, Color(0.85, 0.85, 0.90))
	var fill := 0.05 if int(flags.get("deneme", 0)) >= 1 else 0.09
	_zrect(0.39, 0.71, 0.39 + fill, 0.77, Color(0.95, 0.2, 0.15))
	_z_end("6")


func _draw_z_dead() -> void:
	var s := _s()
	_gradient(Color(0.01, 0.012, 0.025), Color(0.0, 0.0, 0.005))
	# the phone under the blanket, its screen gone dark; only the crack catches the light
	_rect(0.09, 0.05, 0.91, 0.95, Color(0.035, 0.035, 0.045))
	_rect(0.10, 0.06, 0.90, 0.94, Color(0.06, 0.06, 0.075))
	_zr = Rect2(_p(0.13, 0.10), _p(0.87, 0.90) - _p(0.13, 0.10))
	_zrect(0.0, 0.0, 1.0, 1.0, Color(0.005, 0.005, 0.01))
	var fade := maxf(0.0, 1.0 - fposmod(t, 6.0) / 2.5)
	if fade > 0.0:
		_glow(_zp(0.5, 0.5), s.x * 0.30, Color(0.45, 0.62, 1.0), 0.35 * fade)
	var c := Color(0.55, 0.60, 0.70, 0.35)
	for seg: Array in [[0.0, 0.0, 0.07, 0.04], [0.07, 0.04, 0.11, 0.03], [0.11, 0.03, 0.17, 0.09], [0.17, 0.09, 0.24, 0.10], [0.07, 0.04, 0.05, 0.12]]:
		draw_line(_zp(seg[0], seg[1]), _zp(seg[2], seg[3]), c, 1.0)

