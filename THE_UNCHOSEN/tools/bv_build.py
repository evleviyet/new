#!/usr/bin/env python3
"""Builds data/stories/bos_vardiya.json from docs/stories/bos_vardiya/06_SCENES.md.

usage: python3 tools/bv_build.py [--out data/stories/bos_vardiya.json]

06_SCENES.md is the only source of the story's words. This script never
writes a word of its own: every line of text, every option label and every
caption comes from the document. What it adds is structure:

  - pages: a long screen is split into pages at paragraph breaks (blank
    lines), and only if that is not enough, between lines. Never inside a
    line, never in a different order.
  - flow: which screen follows which. Cards take their targets from the
    document's arrows; the rest is the ROUTE table below, which mirrors the
    document's order and its *(condition)* headers.
  - names: conditions ⟨…⟩ become the engine's {"flag": true/false} form.
    Two flags are renamed because B and C share a name the final reads
    separately: B's d_stayed -> d_b_stayed, C's d_stayed -> d_c_stayed.
  - temporary art keys (Stage 4 draws the real ones).

tools/bv_check.py verifies all of this against the document again.
"""
import itertools
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DOC = os.path.join(ROOT, "docs", "stories", "bos_vardiya", "06_SCENES.md")
OUT = os.path.join(ROOT, "data", "stories", "bos_vardiya.json")

# --- page budget (story_scene.gd: StoryText is 616 x 328 px at 720 x 1280) ----
# Estimated here, measured for real by tools/bv_fit_check.gd.
TEXT_W = 616.0
TEXT_H = 328.0                 # the wrap below matches the game on 114 of 119 pages, never short
CHAPTER_MAX_LINES = 5          # chapter text under the big title

PERSPECTIVES = {
    "mert": {"name": "Mert", "color": [0.62, 0.74, 0.92]},
    "derya": {"name": "Derya", "color": [0.93, 0.68, 0.50]},
    "selim": {"name": "Selim", "color": [0.80, 0.74, 0.58]},
    "gulten": {"name": "Gülten", "color": [0.86, 0.64, 0.76]},
}
NAMES = {"MERT": "mert", "DERYA": "derya", "SELİM": "selim", "GÜLTEN": "gulten"}

HUB = "K5"
HUB_LABELS = {"A": "FREN", "B": "EKRAN", "C": "EV"}
DONE = {"A": "a_done", "B": "b_done", "C": "c_done"}

# The flow between screens that are not cards. Default: the next screen in
# the document. Entries here are the exceptions (an alternative is skipped)
# or branches (the document's *(condition)* headers).
ROUTE = {
    "P3a": "P4",
    "K4": "K5",
    "A3a": "A4", "A9a": "A10", "A11a": "A12", "A13a": "A14", "A13b": "A15",
    "A14a": "A15",
    "A15": {"cases": [({"a_taxi": True}, "A18")], "next": "A16"},
    "A17a": "A18",
    "A18": {"cases": [({"a_taxi": True}, "A19-T"), ({"a_book": True}, "A19-B")], "next": "A19-N"},
    "A19-Ta": "A20", "A19-Tb": "A20", "A19-Nb": "A20", "A19-Ba": "A20", "A19-Bb": "A20",
    "A20a": "@hub", "A20b": "@hub",
    "B6a": "B7", "B14a": "B15", "B16a": "B17", "B17a": "B18",
    "B18a": "@hub", "B18b": "@hub",
    "C3a": "C3c", "C7a": "C7c", "C10a": "C10c", "C11a2": "C12", "C13a": "C14",
    "C15a2": "C16", "C16a": "@hub", "C16b": "@hub",
}
# where a door is lived: entering these screens marks it done
DONE_AT = {"A20a": "A", "A20b": "A", "B18a": "B", "B18b": "B", "C16a": "C", "C16b": "C"}

# The picture of every screen: Boş Vardiya's own scenes in scripts/peek_scene.gd
# (bv_*), drawn in the corridor's palette. "suitcase" is the one older scene
# that fits as it is.
ART = {
    "bv_flat": "P1 P3b K1 K2 K3 K3a B3 B5 B6 B6a B6b B15 B16 B16a B16b B17 B17a B17b C10a F2",
    "bv_flat_dark": "C2 C8 C9 C10 C10b C11 C11a C11a2 C11b",
    "bv_phone_kaan": "P2 A12 A20",
    "bv_phone_annem": "P3 P3a B3b C3 C3a C3b",
    "bv_crossing": "P4 P8 A3a A3b C4 C13b F5",
    "bv_crossing_car": "K4 K5 A1 A2 B1",
    "bv_lobby": "P5 P6 P7 P7a A6 A15 B7 B9b B10 B11 C7 C7a C7b C15 C15a",
    "bv_lobby_empty": "A4 A13 A13b A19-N A19-Na B8 B9 B13b B18 B18a C3c C5 C6 C7c C16 C16a C16b F4",
    "bv_lobby_laptop": "P9 A20a A20b F1",
    "bv_stop": "P8b A17 A17a A17b A18 A19-Nb",
    "bv_stop_two": "A19-T A19-Ta A19-Tb B14 B14a",
    "bv_street": "A5 C2b",
    "bv_call": "A7 A8 A9 A9a A9b A10 A11 A11a A11b",
    "bv_hospital": "A13a A14 A14a A14b B2 C1",
    "bv_kitchen": "B4 C10c F3",
    "bv_book": "B12 A19-Bb",
    "bv_book_open": "A16 A19-B A19-Ba B13 B14b C15b",
    "bv_214": "B18b C15a2",
    "bv_bus": "C13 C13a",
    "bv_selim_room": "C14",
    "suitcase": "C12",
}
ART_OF = {sid: art for art, ids in ART.items() for sid in ids.split()}
DEFAULT_ART = "bv_lobby_empty"

# Sounds that the text itself names (all in assets/audio).
SFX = {
    "P2": "tap", "P3": "tap", "A12": "tap", "B3b": "tap", "C3": "tap",   # a phone
    "P9": "keys", "K2": "keys", "B5": "keys",                            # typing
    "K4": "horn",                                                         # the crossing
    "B1": "siren",                                                        # far away
    "A4": "kettle", "C8": "kettle",                                       # tea
    "B10": "door_open", "C5": "door_open",                                # the revolving door
    "A16": "paper", "B12": "paper", "C15b": "paper", "A19-B": "paper",    # the book
    "C15a2": "steps", "A1": "car_door",
}

HEAD = re.compile(r"^\*\*\[(?P<id>[^\]]+)\] (?P<type>BÖLÜM|METİN|KART|ARA SAHNE|DALLANMA|SON)"
                  r"(?: · (?P<meta>[^*]*?))?\*\*(?P<rest>.*)$")
COND = re.compile(r"⟨([^⟩]+)⟩")
ARROW = re.compile(r"⇢ ([A-Z][A-Za-z0-9\-]*)")


# --- document ------------------------------------------------------------

def clean(s):
    """Markdown off, words untouched: **bold**, *italic* and `code` marks go."""
    return s.replace("**", "").replace("*", "").replace("`", "").strip()


def clean_em(s):
    """For text the story scene shows: *italic* stays as *…*, the rest goes."""
    return s.replace("**", "").replace("`", "").strip()


def strip_em(v):
    """A text value without *italic* marks (for labels that cannot show them)."""
    if isinstance(v, str):
        return v.replace("*", "")
    if isinstance(v, list):
        return [strip_em(e) for e in v]
    out = dict(v)
    if "text" in out:
        out["text"] = strip_em(out["text"])
    if "variants" in out:
        out["variants"] = [dict(x, text=strip_em(x["text"])) for x in out["variants"]]
    return out


def parse_doc(path=DOC):
    screens = {}
    order = []
    cur = None
    for raw in open(path, encoding="utf-8").read().split("\n"):
        m = HEAD.match(raw)
        if m:
            rest = m.group("rest")
            cm = re.search(r"\*\(([^)]*)\)\*", rest)
            cur = {"id": m.group("id"), "type": m.group("type"), "meta": (m.group("meta") or "").strip(),
                   "cond": cm.group(1) if cm else "", "lines": [], "options": [], "bullets": [], "goto": None}
            screens[cur["id"]] = cur
            order.append(cur["id"])
            continue
        if cur is None:
            continue
        if raw.startswith("## ") or raw.startswith("---"):
            cur = None
            continue
        if raw.startswith(">"):
            body = raw[1:].strip()
            am = re.fullmatch(r"⇢ ([A-Z][A-Za-z0-9\-]*)", body)
            if am:
                cur["goto"] = am.group(1)
            else:
                cur["lines"].append(body)
        elif raw.startswith("- ") and cur["type"] == "KART":
            cur["options"].append(parse_option(raw[2:]))
        elif raw.startswith("- ") and cur["type"] == "DALLANMA":
            cur["bullets"].append(raw[2:])
    for s in screens.values():
        while s["lines"] and s["lines"][-1] == "":
            s["lines"].pop()
    return screens, order


def parse_option(s):
    side = "left" if s.startswith("◀") else "right"
    s = s.replace("◀", "").replace("▶", "").strip()
    nxt = ARROW.search(s).group(1)
    s = s[:ARROW.search(s).start()].strip()
    flag = None
    fm = re.search(r"→ `([a-z_]+)`", s)
    if fm:
        flag = fm.group(1)
        s = s[:fm.start()].strip()
    labels = []
    for part in s.split(" / ") if "⟨" in s else [s]:
        cm = COND.match(part.strip())
        cond = cm.group(1) if cm else ""
        text = part.strip()[cm.end():] if cm else part.strip()
        labels.append((cond, clean(text)))
    return {"side": side, "labels": labels, "flag": flag, "next": nxt}


# --- conditions -------------------------------------------------------------

def flag_name(name, section):
    """Document flag -> data flag (see module doc)."""
    if name == "B:d_stayed":
        return "d_b_stayed"
    if name == "C:d_stayed":
        return "d_c_stayed"
    if ":" in name:
        return name.split(":", 1)[1]
    if name == "d_stayed":
        return {"B": "d_b_stayed", "C": "d_c_stayed"}[section]
    return name


def dnf(expr, section):
    """⟨…⟩ expression -> list of conjunctions (dicts). ¬ ∧ ∨ and ( )."""
    toks = re.findall(r"\(|\)|¬|∧|∨|[A-Za-z_:]+", expr)
    pos = [0]

    def peek():
        return toks[pos[0]] if pos[0] < len(toks) else None

    def take():
        pos[0] += 1
        return toks[pos[0] - 1]

    def p_or():
        terms = p_and()
        while peek() == "∨":
            take()
            terms = terms + p_and()
        return terms

    def p_and():
        terms = p_not()
        while peek() == "∧":
            take()
            rhs = p_not()
            terms = [merge(a, b) for a in terms for b in rhs]
            terms = [t for t in terms if t is not None]
        return terms

    def p_not():
        if peek() == "¬":
            take()
            inner = p_atom()
            if len(inner) != 1 or len(inner[0]) != 1:
                raise ValueError("¬ only on a single flag: " + expr)
            (k, v), = inner[0].items()
            return [{k: not v}]
        return p_atom()

    def p_atom():
        t = take()
        if t == "(":
            r = p_or()
            assert take() == ")"
            return r
        return [{flag_name(t, section): True}]

    out = p_or()
    if pos[0] != len(toks):
        raise ValueError("cannot read condition " + expr)
    return out


def merge(a, b):
    out = dict(a)
    for k, v in b.items():
        if out.get(k, v) != v:
            return None
        out[k] = v
    return out


# --- lines -------------------------------------------------------------------

def parse_line(line, section):
    """A document line -> list of engine line entries (usually one).

    ⟨c⟩ text            -> {"text", "if"}            (one entry per ∨-term)
    pre ⟨x⟩ a ⟨¬x⟩ b    -> {"text", "variants"}      (inline alternatives)
    """
    toks = COND.split(line)
    pre = toks[0].strip()
    segs = [(toks[i], toks[i + 1].strip()) for i in range(1, len(toks), 2)]
    if not segs:
        return [clean_em(line)]
    if pre == "" and len(segs) == 1:
        cond, text = segs[0]
        return [{"text": clean_em(text), "if": c} for c in dnf(cond, section)]
    # inline: each segment's condition must be one flag (or its negation)
    lits = []
    for cond, _ in segs:
        terms = dnf(cond, section)
        if len(terms) != 1 or len(terms[0]) != 1:
            raise ValueError("inline condition must be one flag: " + line)
        lits.append(terms[0])
    flags = sorted({k for l in lits for k in l})
    variants = []
    texts = {}
    for vals in itertools.product([False, True], repeat=len(flags)):
        a = dict(zip(flags, vals))
        parts = [clean_em(pre)] if pre else []
        parts += [clean_em(t) for (c, t), l in zip(segs, lits) if all(a[k] == v for k, v in l.items())]
        texts[vals] = " ".join(p for p in parts if p)
        variants.append({"if": a, "text": texts[vals]})
    base = texts[tuple(False for _ in flags)]
    return [{"text": base, "variants": [v for v in variants if any(v["if"].values())]}]


def shared_flag(es):
    """A flag every line of a screen is conditioned on (true or false), if any."""
    lines = [e for e in es if e != ""]
    if not lines or not all(isinstance(e, dict) and "if" in e for e in lines):
        return None
    common = set(lines[0]["if"])
    for e in lines[1:]:
        common &= set(e["if"])
    for k in sorted(common):
        if {e["if"][k] for e in lines} == {True, False}:
            return k
    return None


def strip_flag(e, k):
    rest = {a: b for a, b in e["if"].items() if a != k}
    return dict(e, **{"if": rest}) if rest else e["text"]


def entries(lines, section):
    out = []
    for l in lines:
        out += parse_line(l, section) if l != "" else [""]
    return out


# --- page measure (estimate; bv_fit_check.gd measures for real) -------------

def font_for(n):
    # story_scene.gd _fit_text()
    return 32 if n <= 170 else (29 if n <= 220 else 27)


_FONTS = {}


def _font(size, italic=False):
    key = (size, italic)
    if key not in _FONTS:
        from PIL import ImageFont
        name = "Lora-Italic.ttf" if italic else "Lora.ttf"
        _FONTS[key] = ImageFont.truetype(os.path.join(ROOT, "assets", "fonts", name), size)
    return _FONTS[key]


def _span_len(text, size):
    """Width of a line that may hold *italic* spans (story_scene.gd: italics at size + 1)."""
    w, it = 0.0, False
    for i, part in enumerate(text.split("*")):
        if i:
            it = not it
        if part:
            w += _font(size + 1, True).getlength(part) if it else _font(size).getlength(part)
    return w


_HEIGHTS = {}


def est_height(text):
    """Word-wrap with the game's own fonts (Lora, Lora-Italic) at the size _fit_text picks."""
    if text in _HEIGHTS:
        return _HEIGHTS[text]
    _HEIGHTS[text] = h = _est_height(text)
    return h


def _est_height(text):
    size = font_for(len(text.replace("*", "")))
    lh = size + 19.0                      # line height measured in the game: 27->46, 29->48, 32->52 px
    if "*" in text:
        lh += 2.0                         # the italic face is set one point larger
    width = TEXT_W - 10.0
    rows = 0
    for para in text.split("\n"):
        # an italic span stays italic across the words of its line
        words, it = [], False
        for w in para.split(" "):
            pieces = w.split("*")
            mark = ""
            for i, pc in enumerate(pieces):
                if i:
                    it = not it
                mark += ("*" + pc + "*") if (it and pc) else pc
            words.append(mark)
        line = ""
        r = 1
        for w in words:
            cand = (line + " " + w) if line else w
            if _span_len(cand, size) <= width:
                line = cand
            else:
                r += 1
                line = w
        rows += r
    return rows * lh


REACH = None   # screen -> list of flag states seen in play (second pass)
_SCREEN = [None]


def assignments(es):
    if REACH is not None and _SCREEN[0] in REACH:
        seen = set()
        for st in REACH[_SCREEN[0]]:
            key = tuple(sorted(st.items()))
            if key not in seen:
                seen.add(key)
                yield st
        return
    flags = set()
    for e in es:
        if isinstance(e, dict):
            flags.update(e.get("if", {}).keys())
            for v in e.get("variants", []):
                flags.update(v["if"].keys())
    flags = sorted(flags)
    for vals in itertools.product([False, True], repeat=len(flags)):
        yield dict(zip(flags, vals))


def shown(e, a):
    if isinstance(e, str):
        return e
    if "if" in e and any(a.get(k, False) != v for k, v in e["if"].items()):
        return ""
    for v in e.get("variants", []):
        if all(a.get(k, False) == val for k, val in v["if"].items()):
            return v["text"]
    return e["text"]


_STATES = {}


def states_for(es):
    """Distinct states of the flags these lines read (cached per screen)."""
    keys = set()
    for e in es:
        if isinstance(e, dict):
            keys.update(e.get("if", {}).keys())
            for v in e.get("variants", []):
                keys.update(v["if"].keys())
    keys = tuple(sorted(keys))
    ck = (_SCREEN[0], keys, REACH is not None)
    if ck not in _STATES:
        out = {}
        for a in assignments(es):
            proj = tuple(bool(a.get(k, False)) for k in keys)
            out[proj] = dict(zip(keys, proj))
        _STATES[ck] = list(out.values())
    return _STATES[ck]


def worst_height(es, extra=0.0):
    best = 0.0
    for a in states_for(es):
        text = "\n".join(t for t in (shown(e, a) for e in es) if t)
        best = max(best, est_height(text))
    return best + extra


def conditional(e):
    return isinstance(e, dict) and "if" in e


def units(para):
    """Lines that must stay on one page: a conditional line stays with the
    always-shown line before it (or, at the start, after it), so that no page
    can end up empty when its conditions do not hold."""
    out = []
    for e in para:
        if out and (conditional(e) or all(conditional(x) for x in out[-1])):
            out[-1].append(e)
        else:
            out.append([e])
    return out


def page_condition(es):
    """If every line of a page shares one condition (e.g. b_told), that condition."""
    lines = [e for e in es if e != ""]
    if not lines or not all(isinstance(e, dict) and "if" in e for e in lines):
        return None
    common = dict(lines[0]["if"])
    for e in lines[1:]:
        common = {k: v for k, v in common.items() if e["if"].get(k) == v}
    return common or None


def never_empty(es):
    """Does this group of lines show something in every state met in play?"""
    return all(any(shown(e, a) for e in es) for a in states_for(es))


def paginate(es, budget=TEXT_H, allow_skip=False):
    """Split at blank lines first, then between lines. Keeps every line, in order."""
    paras, cur = [], []
    for e in es:
        if e == "":
            if cur:
                paras.append(cur)
            cur = []
        else:
            cur.append(e)
    if cur:
        paras.append(cur)
    # every place a page may end: after a line; a paragraph end is preferred
    flat, para_end = [], set()
    for para in paras:
        flat += para
        para_end.add(len(flat))
    n = len(flat)
    if n == 0:
        return []
    INF = float("inf")
    # cost of a page = (overflow, 1 per page, 0.5 per cut inside a paragraph)
    def ends_sentence(e):
        texts = [e] if isinstance(e, str) else [e["text"]] + [v["text"] for v in e.get("variants", [])]
        return all(t.rstrip().rstrip("*")[-1:] in ".!?…”\"'»)" for t in texts if t)

    # a page may end only after a finished sentence (not after "…yazar:")
    can_end = [False] + [ends_sentence(flat[j - 1]) for j in range(1, n + 1)]
    can_end[n] = True
    best = [(INF, None)] * (n + 1)
    best[0] = ((0.0, 0, 0.0), None)
    for j in range(1, n + 1):
        if not can_end[j]:
            continue
        for i in range(j):
            if best[i][0] == INF:
                continue
            pg = flat[i:j]
            skippable = False
            if not never_empty(pg):
                # a page of lines that share one condition can be skipped by a branch
                if page_condition(pg) is None or not allow_skip:
                    continue
                skippable = True
            over = max(0.0, worst_height(pg) - budget)
            prev = best[i][0]
            cost = (prev[0] + over, prev[1] + 1 + (0.25 if skippable else 0),
                    prev[2] + (0 if j in para_end else 0.5))
            if best[j][0] == INF or cost < best[j][0]:
                best[j] = (cost, i)
    if best[n][0] == INF:
        return [flat]
    cuts, j = [], n
    while j > 0:
        i = best[j][1]
        cuts.append((i, j))
        j = i
    return [flat[i:j] for i, j in reversed(cuts)]


# --- building ------------------------------------------------------------

def text_value(es):
    return es[0] if len(es) == 1 and isinstance(es[0], str) else es


def caption(s):
    """Place / time of a screen from its document header, shown as a small caption."""
    parts = [p.strip() for p in s["meta"].split("·") if p.strip()]
    if s["type"] == "KART" and parts and parts[0].upper() not in NAMES:
        parts = parts[1:]          # a card's first name is the document's label for it
    parts = [p for p in parts if p.upper() not in NAMES]
    return " · ".join(parts)


def build():
    screens, order = parse_doc()
    nodes = {}
    persp = "mert"

    def section(sid):
        # the final's panels belong to their worlds: F2 is Ekran (B), F3 is Ev (C)
        return {"F2": "B", "F3": "C"}.get(sid, sid[0] if sid[0] in "ABC" else "")

    def after(sid):
        r = ROUTE.get(sid)
        if r is not None:
            return r
        s = screens[sid]
        if s["goto"]:
            return s["goto"]
        i = order.index(sid)
        return order[i + 1] if i + 1 < len(order) else None

    def chain(sid, pages_nodes, last_next):
        """Give consecutive page nodes their ids and next links."""
        ids = [sid] + ["%s~%d" % (sid, i) for i in range(2, len(pages_nodes) + 1)]
        for i, (nid, n) in enumerate(zip(ids, pages_nodes)):
            if i + 1 < len(ids):
                n["next"] = ids[i + 1]
            elif last_next is not None:
                if isinstance(last_next, dict):
                    bid = sid + "~br"
                    nodes[bid] = {"type": "branch",
                                  "cases": [{"if": c, "next": t} for c, t in last_next["cases"]],
                                  "next": last_next["next"]}
                    n["next"] = bid
                else:
                    n["next"] = last_next
            n.setdefault("doc", sid)
            if i > 0:
                n.pop("sfx", None)      # a sound plays once, on the screen's first page
            nodes[nid] = n
        return ids

    for sid in order:
        s = screens[sid]
        sec = section(sid)
        _SCREEN[0] = sid
        meta_names = [p.strip() for p in s["meta"].split("·")]
        for p in meta_names:
            if p.upper() in NAMES:
                persp = NAMES[p.upper()]
        if sid in ("P0", "A0", "B0", "C0", "F0"):
            persp = "mert"
        es = entries(s["lines"], sec)
        art = ART_OF.get(sid, DEFAULT_ART)
        cap = caption(s)
        base = {"perspective": persp, "art": art}
        if cap:
            base["speaker"] = cap
        if sid in SFX:
            base["sfx"] = SFX[sid]
        nxt = after(sid)
        first_set = {DONE[DONE_AT[sid]]: True} if sid in DONE_AT else None

        if s["type"] == "BÖLÜM":
            pages = []
            # lines before a **NAME** line (PROLOG, A · FREN ...) are a title page
            raw = s["lines"]
            i = 0
            while i < len(raw):
                j = i
                title_line = None
                if raw[i].startswith("**") and raw[i].endswith("**") and clean(raw[i]).upper() in NAMES:
                    title_line = clean(raw[i])
                    persp = NAMES[title_line.upper()]
                    j = i + 1
                block = []
                while j < len(raw) and not (raw[j].startswith("**") and raw[j].endswith("**")
                                            and clean(raw[j]).upper() in NAMES):
                    block.append(raw[j])
                    j += 1
                while block and block[-1] == "":
                    block.pop()
                if title_line is None:
                    if i == 0 and sid in ("P0", "K0", "A0", "B0", "C0", "F0"):
                        title_line = clean(block[0])
                        block = block[1:]
                    else:
                        title_line = PERSPECTIVES[persp]["name"].upper()
                bes = entries(block, sec)
                # chapter text: caption, then as many lines as fit under the title
                head = [cap] if cap and not pages else []
                take = 0
                while take < len(bes) and bes[take] != "" and len(head) + take < CHAPTER_MAX_LINES \
                        and all(isinstance(x, str) for x in bes[:take + 1]):
                    take += 1
                # never leave only conditional lines behind (they could all be hidden)
                while take > 0 and bes[take:] and all(conditional(x) or x == "" for x in bes[take:]):
                    take -= 1
                ch = {"type": "chapter", "perspective": persp, "title": title_line.replace("*", ""),
                      "text": strip_em(text_value(head + bes[:take])) if head + bes[:take] else ""}
                pages.append(ch)
                rest = bes[take:]
                while rest and rest[0] == "":
                    rest = rest[1:]
                for pg in paginate(rest):
                    pages.append(dict(base, type="text", perspective=persp, text=text_value(pg)))
                i = j
            for p in pages:
                p.pop("speaker", None) if p["type"] == "chapter" else None
            if first_set:
                pages[0]["set"] = first_set
            chain(sid, pages, nxt)
            continue

        if s["type"] == "ARA SAHNE":
            n = dict(base, type="interlude", beats=[e for e in es if e != ""])
            chain(sid, [n], nxt)
            continue

        if s["type"] == "SON":
            body = [clean(l) for l in s["lines"]]
            k = body.index("")
            nodes[sid] = {"type": "ending", "perspective": persp, "doc": sid,
                          "lines": [l for l in body[:k] if l], "closing": " ".join(l for l in body[k:] if l)}
            continue

        if s["type"] == "DALLANMA":
            # first time: the frozen moment, then the hub with the doors
            intro = [e for e in es]
            hub_line = intro[-1]
            pre = intro[:-1]
            descs = []
            options = []
            for b in s["bullets"]:
                m = re.match(r"\*\*([ABC]) · ([^:]+):\*\* (.*)$", b)
                letter = m.group(1)
                descs.append({"text": clean(b), "if": {DONE[letter]: False}})
                options.append({"label": HUB_LABELS[letter], "if": {DONE[letter]: False},
                                "next": letter + "0"})
            pages = []
            for pg in paginate(pre):
                pages.append(dict(base, type="text", text=text_value(pg)))
            # the doors are the crossing itself, not an earlier choice: no echo
            hub = dict(base, type="hub", text=[hub_line] + descs, options=options, next="F0", echo=False)
            ids = chain(sid, pages, sid + "~hub")
            hub["doc"] = sid
            nodes[sid + "~hub"] = hub
            continue

        if s["type"] == "METİN":
            split = shared_flag(es)
            if split and any(worst_height(pg) > TEXT_H for pg in paginate(es)):
                # two whole alternatives that cannot share pages (A15): a branch
                # on the flag every line reads, then each alternative's pages
                k = split
                arms = {}
                for val in (True, False):
                    part = [strip_flag(e, k) for e in es if e != "" and e["if"].get(k) == val]
                    ps = [dict(base, type="text", text=text_value(pg)) for pg in paginate(part)]
                    if first_set:
                        ps[0]["set"] = first_set
                    arm_next = nxt
                    if isinstance(nxt, dict) and all(set(c) <= {k} for c, _ in nxt["cases"]):
                        # the route after the screen is decided by the same flag
                        arm_next = next((t for c, t in nxt["cases"] if c.get(k) == val), nxt["next"])
                    arms[val] = chain(f"{sid}~{'y' if val else 'n'}", ps, arm_next)
                for nid in arms[True] + arms[False]:
                    nodes[nid]["doc"] = sid
                nodes[sid] = {"type": "branch", "doc": sid, "cases": [{"if": {k: True}, "next": arms[True][0]}],
                              "next": arms[False][0]}
                continue
            pgs = paginate(es, allow_skip=True)
            pages = [dict(base, type="text", text=text_value(pg)) for pg in pgs]
            if first_set:
                pages[0]["set"] = first_set
            ids = chain(sid, pages, nxt)
            # pages that hold only conditional lines: a branch passes them by
            for k in range(len(pgs) - 1, -1, -1):
                cond = page_condition(pgs[k]) if not never_empty(pgs[k]) else None
                if cond is None:
                    continue
                if k == 0:
                    # the screen opens with such a page: the branch is the way in
                    first = nodes.pop(sid)
                    nodes[sid + "~1"] = first
                    nodes[sid] = {"type": "branch", "doc": sid, "cases": [{"if": cond, "next": sid + "~1"}],
                                  "next": first["next"]}
                    continue
                bid = f"{sid}~skip{k + 1}"
                nodes[bid] = {"type": "branch", "doc": sid, "cases": [{"if": cond, "next": ids[k]}],
                              "next": nodes[ids[k]]["next"]}
                nodes[ids[k - 1]]["next"] = bid
            continue

        if s["type"] == "KART":
            pages = paginate(es) if es else [[]]
            card = dict(base, type="card", text=text_value(pages[-1]) if pages[-1] else "")
            for o in s["options"]:
                opt = {"label": o["labels"][0][1] if not o["labels"][0][0] else None, "next": o["next"]}
                if o["flag"]:
                    opt["set"] = {flag_name(o["flag"], sec): True}
                if o["labels"][0][0]:
                    # label varies with an earlier choice
                    vs = []
                    for cond, text in o["labels"]:
                        for c in dnf(cond, sec):
                            vs.append({"if": c, "label": text})
                    opt["label"] = vs[-1]["label"]
                    opt["variants"] = vs[:-1]
                card[o["side"]] = opt
            if sid == "K5":
                raise AssertionError
            plain = [dict(base, type="text", text=text_value(pg)) for pg in pages[:-1]]
            chain(sid, plain + [card], None)
            continue
        raise ValueError("unknown screen type " + s["type"])

    # a card without words of its own (A11, A14, C10): the question is the
    # previous screen's last page, so that page becomes the card
    for cid in [k for k, n in nodes.items() if n["type"] == "card" and n.get("text") == ""]:
        preds = [k for k, n in nodes.items() if n.get("next") == cid]
        if len(preds) != 1 or nodes[preds[0]]["type"] != "text":
            raise ValueError("card without text and no single page before it: " + cid)
        prev = nodes.pop(preds[0])
        card = nodes[cid]
        card["text"] = prev["text"]
        card["doc"] = [prev["doc"], card["doc"]]
        for k in ("speaker", "set"):
            if k in prev:
                card.setdefault(k, prev[k])
        for n in nodes.values():
            if n.get("next") == preds[0]:
                n["next"] = cid
            for side in ("left", "right"):
                if side in n and n[side]["next"] == preds[0]:
                    n[side]["next"] = cid
            for c in n.get("cases", []):
                if c["next"] == preds[0]:
                    c["next"] = cid
        if story_start_fix := (preds[0] == "P0"):
            raise ValueError(story_start_fix)

    # a door's last screen leads back to the hub itself, not to the frozen moment
    for nid, n in nodes.items():
        if n.get("next") == "@hub":
            n["next"] = HUB + "~hub"
    story = {
        "_doc": "Built by tools/bv_build.py from docs/stories/bos_vardiya/06_SCENES.md. Do not edit by hand.",
        "id": "bos_vardiya",
        "title": "Boş Vardiya",
        "start": "P0",
        "ambience": "lobby",
        "echo": "positive",
        "perspectives": PERSPECTIVES,
        "nodes": nodes,
    }
    return story


def reach(story, games=200):
    """Flag states actually met at each screen, from random games in all six
    door orders. The second pass paginates for these, not for impossible
    combinations (two sides of one card, two exclusive routes)."""
    import random
    sys.path.insert(0, HERE)
    import story_logic as L
    facts = L.load_world()
    nodes = story["nodes"]
    out = {}
    for order in itertools.permutations(["FREN", "EKRAN", "EV"]):
        for g in range(games):
            rng = random.Random(f"build-{g}-{order}")
            flags, nid, doors = {}, story["start"], list(order)
            for _ in range(5000):
                n = nodes[nid]
                flags.update(n.get("set", {}))
                ctx = L.Ctx("bos_vardiya", flags, facts)
                docs = n.get("doc", nid)
                for d in (docs if isinstance(docs, list) else [docs]):
                    out.setdefault(d, []).append(dict(flags))
                t = n["type"]
                if t == "branch":
                    nid = next((c["next"] for c in n["cases"] if ctx.matches(c["if"])), n["next"])
                elif t == "ending":
                    break
                elif t == "card":
                    o = L.option(ctx, n, rng.choice(["left", "right"]))
                    flags.update(o.get("set", {}))
                    nid = o["next"]
                elif t == "hub" and L.hub_options(ctx, n):
                    w = doors.pop(0)
                    o = [o for i, o in L.hub_options(ctx, n) if o["label"] == w][0]
                    flags.update(o.get("set", {}))
                    nid = o["next"]
                else:
                    nid = n["next"]
    return out


def main():
    global REACH
    out = OUT
    if "--out" in sys.argv:
        out = sys.argv[sys.argv.index("--out") + 1]
    story = build()
    # second pass: paginate for the flag states that can really occur
    states = reach(story)
    REACH = {}
    for sid, sts in states.items():
        uniq = {tuple(sorted(st.items())): st for st in sts}
        REACH[sid] = list(uniq.values())
    story = build()
    with open(out, "w", encoding="utf-8") as f:
        json.dump(story, f, ensure_ascii=False, indent="\t")
        f.write("\n")
    types = {}
    for n in story["nodes"].values():
        types[n["type"]] = types.get(n["type"], 0) + 1
    print("nodes:", len(story["nodes"]), types)
    print("written:", os.path.relpath(out, ROOT))


if __name__ == "__main__":
    main()
