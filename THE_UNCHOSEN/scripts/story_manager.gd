extends Node
## Runs a life written in data/stories/*.json.
##
## Node types:  chapter · text · card (swipe left/right) · interlude · branch · ending
## Interlude:   a short scene lived step by step — "beats" (strings or
##              {"text","if","variants"}), tapped through; "walk" adds steps.
## Pause:       "pause": seconds of silence after a weighty card is decided.
## Conditions:  {"flag": value, ...} AND-ed; a missing flag counts as false.
## Variants:    the first entry whose "if" matches replaces the text — this
##              is how earlier choices come back later, sometimes through
##              someone else's eyes.
## World facts:  "@name" conditions from data/world.json, shared by all lives.
## Other lives:  "<life>:<flag>" — present only if that life was lived;
##               "<life>:lived" marks it. Inside a life its own flags can be
##               written either way, so facts read the same everywhere.
## Options:      a card option may carry "variants" ({"if", "label", "set",
##               "next"}): earlier choices open, close or change a choice.
## Lines:        any text may also be a list of lines — strings or
##               {"text", "if", "variants"} — each shown only if its own
##               condition holds, joined with line breaks. A plain string
##               behaves exactly as before.
## Hub:          a node of up to three doors ("options": [{"label", "if",
##               "set", "next"}]); only the options whose "if" holds are
##               offered. With none left it is passed like a text ("next").
## Echo:         a shown text whose condition holds "echoes" an earlier
##               choice (a sound, a warmer colour). A story may set
##               "echo": "positive": then only a condition with a flag that
##               is true echoes (something that was done, not left undone).
##               A node may set "echo": false (a hub's own doors).
## Pick:         a pool of scenes ("storylets") instead of a fixed path:
##               {"type": "pick", "pool": [ids], "take": n, "next": id}.
##               Each time it is entered it goes to the first scene of the
##               pool, in order, whose own "when" holds and which has not been
##               shown yet, at most "take" times; then on to "next". A scene
##               ends by leading back to its pick. So a choice does not open a
##               branch: it changes which scenes can still happen, and when.
##               Bookkeeping flags start with "_" and stay inside the life.
## Counters:     a node or an option may also carry "add": {"name": n}; the
##               counter starts at 0. A condition compares it with
##               {"name": {"gte": n}} (also "lte", "eq"). Counters stay hidden:
##               they decide what happens, the player only ever reads words.
## There are no meters and no scores on screen. Choices set flags and,
## at most, quietly count.

const HUB_MAX := 3

const WORLD_PATH := "res://data/world.json"

signal node_changed

var door_id: String = ""
var story_path: String = ""
var story: Dictionary = {}
var node_id: String = ""
var flags: Dictionary = {}
## [{ "node": id, "choice": "left"/"right"/"" }]
var history: Array = []
var _facts: Dictionary = {}
## "echo": "positive" in the story: only conditions with a true flag echo.
var _echo_positive := false


func is_active() -> bool:
	return node_id != "" and not story.is_empty()


func start(id: String, path: String) -> void:
	door_id = id
	story_path = path
	flags = {}
	history = []
	if not _load(path):
		node_id = ""
		return
	# what happened in lives already lived, readable as "<life>:<flag>"
	for life in GameManager.life_flags:
		if life == id:
			continue
		flags["%s:lived" % life] = true
		var lf: Dictionary = GameManager.life_flags[life]
		for k in lf:
			flags["%s:%s" % [life, k]] = lf[k]
	_enter(String(story.get("start", "")))


func stop() -> void:
	door_id = ""
	story_path = ""
	story = {}
	node_id = ""
	flags = {}
	history = []


func _load(path: String) -> bool:
	var f := FileAccess.open(path, FileAccess.READ)
	if f == null:
		push_error("StoryManager: cannot open %s" % path)
		return false
	var parsed: Variant = JSON.parse_string(f.get_as_text())
	if typeof(parsed) != TYPE_DICTIONARY:
		push_error("StoryManager: %s is not valid JSON" % path)
		return false
	story = parsed
	_echo_positive = String(story.get("echo", "")) == "positive"
	return true


func _node(id: String) -> Dictionary:
	return story.get("nodes", {}).get(id, {})


func matches(cond: Variant) -> bool:
	if typeof(cond) != TYPE_DICTIONARY:
		return true
	for k: String in cond:
		var want: Variant = cond[k]
		if typeof(want) == TYPE_DICTIONARY:
			if not _compare(_num(value_of(k)), want):
				return false
		elif value_of(k) != want:
			return false
	return true


## A counter's value: a missing flag is 0. Saves bring numbers back as floats.
static func _num(v: Variant) -> int:
	if v is bool:
		return 1 if v else 0
	if v is int or v is float:
		return int(v)
	return 0


static func _compare(have: int, ops: Dictionary) -> bool:
	for op: String in ops:
		var want := int(ops[op])
		match op:
			"gte":
				if have < want:
					return false
			"lte":
				if have > want:
					return false
			"eq":
				if have != want:
					return false
			_:
				push_error("StoryManager: unknown comparison %s" % op)
				return false
	return true


## The value of a flag, a qualified flag of any life, or a world fact.
func value_of(key: String) -> Variant:
	if key.begins_with("@"):
		return fact(key.substr(1))
	var i := key.find(":")
	if i > 0 and key.substr(0, i) == door_id:
		var own := key.substr(i + 1)
		return true if own == "lived" else flags.get(own, false)
	return flags.get(key, false)


func fact(name: String) -> bool:
	if _facts.is_empty():
		_load_facts()
	if not _facts.has(name):
		push_error("StoryManager: unknown world fact @%s" % name)
		return false
	return _eval(_facts[name])


func _eval(expr: Variant) -> bool:
	if expr is String:
		return fact(String(expr).trim_prefix("@"))
	if typeof(expr) != TYPE_DICTIONARY:
		return false
	var d: Dictionary = expr
	if d.has("all"):
		for e: Variant in d["all"]:
			if not _eval(e):
				return false
		return true
	if d.has("any"):
		for e: Variant in d["any"]:
			if _eval(e):
				return true
		return false
	if d.has("not"):
		return not _eval(d["not"])
	return matches(d)


func _load_facts() -> void:
	var f := FileAccess.open(WORLD_PATH, FileAccess.READ)
	if f == null:
		push_error("StoryManager: cannot open %s" % WORLD_PATH)
		_facts = {"_": {}}
		return
	var parsed: Variant = JSON.parse_string(f.get_as_text())
	_facts = parsed.get("facts", {}) if typeof(parsed) == TYPE_DICTIONARY else {}


## A card option after earlier choices have had their say.
func option(n: Dictionary, side: String) -> Dictionary:
	var base: Dictionary = n.get(side, {})
	for v: Dictionary in base.get("variants", []):
		if matches(v.get("if")):
			var o := base.duplicate()
			for k in v:
				if k != "if":
					o[k] = v[k]
			o.erase("variants")
			return o
	return base


func _apply(set_flags: Variant, add: Variant = null) -> void:
	if typeof(set_flags) == TYPE_DICTIONARY:
		for k in set_flags:
			flags[k] = set_flags[k]
	if typeof(add) == TYPE_DICTIONARY:
		for k in add:
			flags[k] = _num(flags.get(k, 0)) + int(add[k])


## Move to a node, applying its flags and resolving branches.
func _enter(id: String) -> void:
	var guard := 0
	while guard < 64:
		guard += 1
		var n := _node(id)
		if n.is_empty():
			push_error("StoryManager: missing node %s" % id)
			node_id = ""
			return
		_apply(n.get("set"), n.get("add"))
		if String(n.get("type", "")) == "branch":
			var nxt := String(n.get("next", ""))
			for c: Dictionary in n.get("cases", []):
				if matches(c.get("if")):
					nxt = String(c["next"])
					break
			id = nxt
			continue
		if String(n.get("type", "")) == "pick":
			id = _pick(id, n)
			continue
		node_id = id
		node_changed.emit()
		return


## The next scene of a pool (see "Pick" above), or the pick's "next".
func _pick(id: String, n: Dictionary) -> String:
	var took := int(flags.get("_took_" + id, 0))
	if took < int(n.get("take", 1)):
		for c: Variant in n.get("pool", []):
			var cid := String(c)
			if bool(flags.get("_seen_" + cid, false)):
				continue
			if matches(_node(cid).get("when")):
				flags["_seen_" + cid] = true
				flags["_took_" + id] = took + 1
				return cid
	return String(n.get("next", ""))


## Resolves any text entry: a plain string, {"text", "variants", "if"}, or a
## list of such entries (one per line). Returns {"text", "echo"} or {} when
## the entry's own "if" does not hold.
## Shared by node texts, interlude beats and ending lines.
func resolve(entry: Variant) -> Dictionary:
	if entry is String:
		return {"text": entry, "echo": false}
	if entry is Array:
		return _resolve_lines(entry)
	if typeof(entry) != TYPE_DICTIONARY:
		return {}
	var e: Dictionary = entry
	if e.has("if") and not matches(e["if"]):
		return {}
	var own_echo: bool = e.has("if") and _echoes(e["if"])
	var body := _body(e.get("text", ""))
	var out := {"text": body["text"], "echo": own_echo or body["echo"]}
	for v: Dictionary in e.get("variants", []):
		if matches(v.get("if")):
			var vb := _body(v["text"])
			out["text"] = vb["text"]
			out["echo"] = own_echo or _echoes(v.get("if", {})) or vb["echo"]
			break
	return out


## Does a condition that holds count as an echo of an earlier choice?
func _echoes(cond: Variant) -> bool:
	if typeof(cond) != TYPE_DICTIONARY or (cond as Dictionary).is_empty():
		return false
	if not _echo_positive:
		return true
	for k in cond:
		if typeof(cond[k]) == TYPE_BOOL and cond[k]:
			return true
	return false


## The text of an entry: a string as it is, a list as its shown lines.
func _body(value: Variant) -> Dictionary:
	if value is Array:
		return _resolve_lines(value)
	return {"text": String(value), "echo": false}


## Lines whose condition holds, in order, joined by line breaks. A shown line
## with a condition counts as an echo of an earlier choice.
func _resolve_lines(lines: Array) -> Dictionary:
	var parts: PackedStringArray = []
	var echo := false
	for l: Variant in lines:
		var r := resolve(l)
		if r.is_empty() or String(r["text"]) == "":
			continue
		parts.append(String(r["text"]))
		echo = echo or bool(r["echo"])
	return {"text": "\n".join(parts), "echo": echo}


## The options of a hub node that are open now: [{"index", "label"}].
func hub_options(n: Dictionary) -> Array[Dictionary]:
	var out: Array[Dictionary] = []
	var opts: Array = n.get("options", [])
	for i in mini(opts.size(), HUB_MAX):
		var o: Dictionary = opts[i]
		if matches(o.get("if")):
			out.append({"index": i, "label": String(o.get("label", ""))})
	return out


## A resolved, ready-to-show view of the current node.
func current() -> Dictionary:
	var n := _node(node_id)
	if n.is_empty():
		return {}
	var view := {
		"id": node_id,
		"type": String(n.get("type", "text")),
		"perspective": String(n.get("perspective", "")),
		"art": String(n.get("art", "")),
		"speaker": String(n.get("speaker", "")),
		"title": String(n.get("title", "")),
		"sfx": String(n.get("sfx", "")),
		# seconds of silence after a weighty decision
		"pause": float(n.get("pause", 0.0)),
	}
	var r := resolve({"text": n.get("text", ""), "variants": n.get("variants", [])})
	view["text"] = r["text"]
	view["echo"] = r["echo"]
	if view["type"] == "card":
		view["left"] = String(option(n, "left")["label"])
		view["right"] = String(option(n, "right")["label"])
	if view["type"] == "hub":
		view["options"] = hub_options(n)
	if view["type"] == "interlude":
		var beats: Array[Dictionary] = []
		for b: Variant in n.get("beats", []):
			var rb := resolve(b)
			if not rb.is_empty() and String(rb["text"]) != "":
				beats.append(rb)
		view["beats"] = beats
		view["walk"] = bool(n.get("walk", false))
		view["text_at"] = String(n.get("text_at", "top"))
	if view["type"] == "ending":
		var lines: Array[String] = []
		for l: Variant in n.get("lines", []):
			var rl := resolve(l)
			if not rl.is_empty():
				lines.append(String(rl["text"]))
		view["lines"] = lines
		view["closing"] = String(n.get("closing", ""))
	if n.get("echo", true) == false:
		view["echo"] = false
		for b: Dictionary in view.get("beats", []):
			b["echo"] = false
	var p: Dictionary = story.get("perspectives", {}).get(view["perspective"], {})
	view["perspective_name"] = String(p.get("name", ""))
	var col: Array = p.get("color", [0.9, 0.9, 0.9])
	view["perspective_color"] = Color(float(col[0]), float(col[1]), float(col[2]))
	return view


## Swipe on a decision card. side: "left" or "right".
func choose(side: String) -> void:
	var n := _node(node_id)
	if String(n.get("type", "")) != "card" or not n.has(side):
		return
	var o: Dictionary = option(n, side)
	history.append({"node": node_id, "choice": side})
	_apply(o.get("set"), o.get("add"))
	_enter(String(o["next"]))
	SaveManager.save()


## Pick one of a hub's open options (its index in "options").
func choose_option(index: int) -> void:
	var n := _node(node_id)
	if String(n.get("type", "")) != "hub":
		return
	var open := false
	for o: Dictionary in hub_options(n):
		if int(o["index"]) == index:
			open = true
	if not open:
		return
	var o: Dictionary = n["options"][index]
	history.append({"node": node_id, "choice": "hub:%d" % index})
	_apply(o.get("set"), o.get("add"))
	_enter(String(o["next"]))
	SaveManager.save()


## Tap on a chapter, text or (finished) interlude node.
func advance() -> void:
	var n := _node(node_id)
	var t := String(n.get("type", ""))
	if t == "card" or t == "ending":
		return
	if t == "hub" and not hub_options(n).is_empty():
		return
	history.append({"node": node_id, "choice": ""})
	_enter(String(n.get("next", "")))
	SaveManager.save()


func ambience() -> String:
	return String(story.get("ambience", "rain"))


## Flags set inside this life only (not the inherited "<life>:" ones).
func own_flags() -> Dictionary:
	var out := {}
	for k: String in flags:
		if not k.contains(":") and not k.begins_with("_"):
			out[k] = flags[k]
	return out


func to_dict() -> Dictionary:
	if not is_active():
		return {}
	return {"door_id": door_id, "story_path": story_path, "node_id": node_id,
		"flags": flags.duplicate(true), "history": history.duplicate(true)}


func from_dict(d: Dictionary) -> void:
	stop()
	if d.is_empty():
		return
	door_id = String(d.get("door_id", ""))
	story_path = String(d.get("story_path", ""))
	if story_path == "" or not _load(story_path):
		stop()
		return
	flags = d.get("flags", {}).duplicate(true)
	# saves from 0.3 and earlier carry other lives' flags but no "lived" marks
	for k: String in flags.keys():
		var i := k.find(":")
		if i > 0:
			flags["%s:lived" % k.substr(0, i)] = true
	for life in GameManager.life_flags:
		if life != door_id:
			flags["%s:lived" % life] = true
	history = d.get("history", []).duplicate(true)
	node_id = String(d.get("node_id", ""))
	if _node(node_id).is_empty():
		stop()
