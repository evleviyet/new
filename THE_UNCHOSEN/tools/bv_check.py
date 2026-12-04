#!/usr/bin/env python3
"""Checks data/stories/bos_vardiya.json against docs/stories/bos_vardiya/06_SCENES.md.

usage: python3 tools/bv_check.py [--games 400] [-v]

T3  text fidelity   every word on screen comes from 06, in 06's order, and
                    every piece of 06 is on some screen (titles, captions,
                    labels included). Read with its own simple parser, not
                    bv_build.py's, so a parser mistake cannot hide itself.
T4  independence    a door (A, B, C) reads only the prologue's flags and its
                    own; and played in all six orders with the same choices,
                    each door shows exactly the same screens.
T5  flags           every flag written is read, every flag read is written.
T6  reach           every conditional line, variant, option variant, branch
                    case and hub door is shown at least once; every screen's
                    *(condition)* header holds whenever it is shown.
    echo            how often a screen plays the "earlier choice" echo.
    pages           worst-case length of every page (estimate; the real
                    measure is tools/bv_fit_check.gd).
Exit code 1 on any failure.
"""
import itertools
import json
import os
import random
import re
import sys
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import story_logic as L  # noqa: E402

DOC = os.path.join(ROOT, "docs", "stories", "bos_vardiya", "06_SCENES.md")
STORY = os.path.join(ROOT, "data", "stories", "bos_vardiya.json")
HUB_LABELS = {"FREN", "EKRAN", "EV"}
PROLOGUE = {"p_answered", "p_tea", "k_texted"}
DOORS = ["A", "B", "C"]

errors = []


def err(msg):
    errors.append(msg)


# --- the document, read independently --------------------------------------

def clean(s):
    return s.replace("**", "").replace("*", "").replace("`", "").strip()


def doc_screens():
    out, order, cur = {}, [], None
    head = re.compile(r"^\*\*\[([^\]]+)\] (BÖLÜM|METİN|KART|ARA SAHNE|DALLANMA|SON)(?: · ([^*]*?))?\*\*(.*)$")
    for raw in open(DOC, encoding="utf-8").read().split("\n"):
        m = head.match(raw)
        if m:
            cm = re.search(r"\*\(([^)]*)\)\*", m.group(4))
            cur = {"id": m.group(1), "type": m.group(2), "meta": (m.group(3) or "").strip(),
                   "cond": cm.group(1) if cm else "", "lines": [], "labels": [], "bullets": []}
            out[cur["id"]] = cur
            order.append(cur["id"])
            continue
        if cur is None:
            continue
        if raw.startswith("## ") or raw.startswith("---"):
            cur = None
        elif raw.startswith("> "):
            body = raw[2:].strip()
            if not re.fullmatch(r"⇢ \S+", body):
                cur["lines"].append(body)
        elif raw.startswith("- ") and cur["type"] == "KART":
            s = re.sub(r"→ `[a-z_]+`", "", raw[2:]).replace("◀", "").replace("▶", "")
            s = re.sub(r"⇢ \S+", "", s)
            for part in s.split(" / "):
                cur["labels"].append(clean(re.sub(r"⟨[^⟩]*⟩", "", part)))
        elif raw.startswith("- ") and cur["type"] == "DALLANMA":
            cur["bullets"].append(clean(raw[2:]))
    return out, order


def segments(line):
    """A document line -> its pieces: text outside and between ⟨…⟩ marks."""
    parts = re.split(r"⟨[^⟩]*⟩", line)
    return [clean(p) for p in parts if clean(p)]


# --- the story ------------------------------------------------------------------

story = json.load(open(STORY, encoding="utf-8"))
nodes = story["nodes"]
facts = L.load_world()


def screens_of(nid):
    d = nodes[nid].get("doc", nid.split("~")[0])
    return d if isinstance(d, list) else [d]


def screen_of(nid):
    return screens_of(nid)[-1]


def door_of(nid):
    c = nid[0]
    return c if c in "ABC" else None


def all_strings(v):
    """Every string a text value can show (all lines, all variants)."""
    if isinstance(v, str):
        return [v] if v else []
    if isinstance(v, list):
        return [s for e in v for s in all_strings(e)]
    out = all_strings(v.get("text", ""))
    for var in v.get("variants", []):
        out += all_strings(var["text"])
    return out


def conds_in(v):
    if isinstance(v, list):
        return [c for e in v for c in conds_in(e)]
    if isinstance(v, dict):
        out = [v["if"]] if "if" in v else []
        out += [var["if"] for var in v.get("variants", [])]
        out += conds_in(v.get("text", ""))
        for var in v.get("variants", []):
            out += conds_in(var["text"])
        return out
    return []


def chain_order(ids):
    """A screen's nodes in the order they are met (following next/options)."""
    inside = set(ids)
    targets = set()
    for nid in ids:
        targets |= {t for t in succ(nid) if t in inside}
    out, todo = [], [i for i in sorted(ids) if i not in targets]
    while todo:
        nid = todo.pop(0)
        if nid in out:
            continue
        out.append(nid)
        todo = [t for t in succ(nid) if t in inside and t not in out] + todo
    return out + [i for i in sorted(ids) if i not in out]


def succ(nid):
    """Successors in reading order: a branch's cases before its fallback."""
    n = nodes[nid]
    out = [c["next"] for c in n.get("cases", [])]
    out += [n[s]["next"] for s in ("left", "right") if s in n]
    out += [n["next"]] if "next" in n else []
    return out


# --- T3 fidelity ----------------------------------------------------------------

def check_fidelity(screens, order):
    by_screen = defaultdict(list)
    for nid, n in nodes.items():
        for sid in screens_of(nid):
            by_screen[sid].append(nid)
    covered = 0
    for sid in order:
        s = screens[sid]
        segs = [seg for line in s["lines"] if line for seg in segments(line)] + s["bullets"]
        allowed = set(segs)
        header = [p.strip() for p in s["meta"].split("·") if p.strip()]
        names = {"MERT", "DERYA", "SELİM", "GÜLTEN"}
        shown = []
        for nid in chain_order(by_screen.get(sid, [])):
            n = nodes[nid]
            if n["type"] == "branch":
                continue
            docs = screens_of(nid)
            # a merged card: its words belong to the first screen, its options to the last
            words_here = sid == docs[0]
            labels_here = sid == docs[-1]
            texts = all_strings(n.get("text", "")) if words_here else []
            if n["type"] == "interlude":
                texts = [t for b in n["beats"] for t in all_strings(b)]
            if n["type"] == "ending":
                texts = [t for l in n["lines"] for t in all_strings(l)] + [n["closing"]]
            for t in texts:
                for piece in t.split("\n"):
                    shown.append((nid, piece.replace("*", "")))   # *italic* marks are not words
            if n["type"] == "chapter":
                shown.append((nid, "#title " + n["title"]))
            if "speaker" in n and words_here:
                cap = n["speaker"]
                if cap != " · ".join(p for p in header if p.upper() not in names and p not in (header[0] if s["type"] == "KART" else ())) \
                        and cap not in header and cap != " · ".join(header[1:]):
                    err(f"T3 {nid}: caption '{cap}' is not this screen's header ({s['meta']})")
            for side in ("left", "right"):
                if side in n and labels_here:
                    o = n[side]
                    for lab in [o["label"]] + [v["label"] for v in o.get("variants", [])]:
                        if lab not in s["labels"]:
                            err(f"T3 {nid}: label '{lab}' not in 06")
                    covered += 1
            for o in n.get("options", []):
                if o["label"] not in HUB_LABELS:
                    err(f"T3 {nid}: hub label '{o['label']}' not allowed")
        used = set()
        for nid, piece in shown:
            if piece.startswith("#title "):
                title = piece[7:]
                ok = title in allowed or title in names or title.upper() in names
                if not ok:
                    err(f"T3 {nid}: chapter title '{title}' not in 06")
                used.add(title)
                continue
            if (piece in header or piece == " · ".join(header) or piece == " · ".join(header[1:])) \
                    and piece not in allowed:
                continue  # a chapter's caption line
            # a shown line is one or more pieces of one document line, joined by spaces
            ok = False
            for line in s["lines"] + s["bullets"]:
                ps = segments(line) if line in s["lines"] else [line]
                for r in range(1, len(ps) + 1):
                    for combo in itertools.combinations(ps, r):
                        if " ".join(combo) == piece:
                            ok = True
                            used.update(combo)
                            break
                    if ok:
                        break
                if ok:
                    break
            if not ok:
                err(f"T3 {nid}: text not in 06: {piece[:70]!r}")
        for seg in segs:
            if seg not in used:
                err(f"T3 {sid}: 06 text never shown: {seg[:70]!r}")
        for lab in s["labels"]:
            if not any(lab == nodes[nid][side]["label"] or lab in [v["label"] for v in nodes[nid][side].get("variants", [])]
                       for nid in by_screen.get(sid, []) for side in ("left", "right") if side in nodes[nid]):
                err(f"T3 {sid}: 06 option label never used: {lab!r}")
        # order: along every way through the screen (page -> next page, through
        # branches), the document's lines come in the document's order
        def idx(piece):
            for i, line in enumerate(s["lines"]):
                segs_ = segments(line) if line else []
                if segs_ and piece.startswith(segs_[0]):
                    return i
            return None
        span = {}
        for nid, piece in shown:
            i = idx(piece)
            if i is None:
                continue
            lo, hi = span.get(nid, (i, i))
            if i < hi and nid in span:
                err(f"T3 {nid}: lines out of the document's order")
            span[nid] = (min(lo, i), max(hi, i))
        inside = set(by_screen.get(sid, []))

        def ahead(nid, seen=None):
            seen = seen or set()
            for t in succ(nid):
                if t in inside and t not in seen:
                    seen.add(t)
                    if nodes[t]["type"] == "branch":
                        yield from ahead(t, seen)
                    else:
                        yield t
        for u in span:
            for v in ahead(u):
                if v in span and span[u][1] > span[v][0]:
                    err(f"T3 {sid}: page {v} comes after {u} but holds earlier lines")
    return covered


# --- T5 flags -------------------------------------------------------------------

def written_read():
    w, r = Counter(), Counter()
    for nid, n in nodes.items():
        for k in n.get("set", {}):
            w[k] += 1
        for side in ("left", "right"):
            if side in n:
                for k in n[side].get("set", {}):
                    w[k] += 1
                for v in n[side].get("variants", []):
                    for k in v["if"]:
                        r[k] += 1
        for o in n.get("options", []):
            for k in o.get("set", {}):
                w[k] += 1
            for k in o.get("if", {}):
                r[k] += 1
        for c in n.get("cases", []):
            for k in c["if"]:
                r[k] += 1
        texts = [n.get("text", "")] + n.get("beats", []) + n.get("lines", []) + n.get("variants", [])
        for t in texts:
            for c in conds_in(t):
                for k in c:
                    r[k] += 1
    return w, r


# --- simulation -----------------------------------------------------------------

class Game:
    def __init__(self, order, rngs, record=False):
        self.order = list(order)
        self.rngs = rngs
        self.flags = {}
        self.record = record
        self.shown = []          # (nid, text)
        self.seen = set()        # (nid, kind, key)
        self.echo_screens = 0
        self.echo_by_door = Counter()
        self.screens = 0
        self.cards = 0
        self.chars = 0

    def ctx(self):
        c = L.Ctx("bos_vardiya", self.flags, facts)
        c.echo_positive = story.get("echo") == "positive"
        return c

    def mark_text(self, nid, value, path="t"):
        """Mark which conditional pieces of a text value are shown."""
        ctx = self.ctx()
        if isinstance(value, list):
            for i, e in enumerate(value):
                self.mark_text(nid, e, f"{path}.{i}")
            return
        if isinstance(value, dict):
            if "if" in value:
                if not ctx.matches(value["if"]):
                    return
                self.seen.add((nid, "line", path))
            for vi, v in enumerate(value.get("variants", [])):
                if ctx.matches(v["if"]):
                    self.seen.add((nid, "variant", f"{path}/{vi}"))
                    self.mark_text(nid, v["text"], f"{path}/{vi}")
                    return
            self.mark_text(nid, value.get("text", ""), path + "/base")

    def play(self, start="P0"):
        nid = start
        steps = 0
        while steps < 2000:
            steps += 1
            n = nodes[nid]
            self.flags.update(n.get("set", {}))
            ctx = self.ctx()
            t = n["type"]
            if t == "branch":
                nxt = n["next"]
                for ci, c in enumerate(n["cases"]):
                    if ctx.matches(c["if"]):
                        nxt = c["next"]
                        self.seen.add((nid, "case", ci))
                        break
                else:
                    self.seen.add((nid, "case", "else"))
                nid = nxt
                continue
            self.seen.add((nid, "node", ""))
            REACHED.setdefault(nid, set()).add(tuple(sorted((k, v) for k, v in self.flags.items() if v)))
            self.check_header(nid)
            if t == "ending":
                lines = [r[0] for r in (L.resolve(ctx, l) for l in n["lines"]) if r]
                self.shown.append((nid, "\n".join(lines)))
                for i, l in enumerate(n["lines"]):
                    self.mark_text(nid, l, f"l{i}")
                return True
            if t == "interlude":
                beats = [r for r in (L.resolve(ctx, b) for b in n["beats"]) if r and r[0]]
                if len(beats) < 3:
                    err(f"T6 {nid}: interlude shows fewer than 3 beats")
                text = "\n".join(b[0] for b in beats)
                echo = any(b[1] for b in beats)
                for i, b in enumerate(n["beats"]):
                    self.mark_text(nid, b, f"b{i}")
            else:
                text, echo, vi = L.resolve(ctx, {"text": n.get("text", ""), "variants": n.get("variants", [])})
                self.mark_text(nid, n.get("text", ""))
                if t != "chapter" and not text.strip():
                    err(f"T6 {nid}: empty screen with flags {self.flags}")
            if n.get("echo", True) is False:
                echo = False
            self.screens += 1
            self.chars += len(text)
            if echo:
                self.echo_screens += 1
                self.echo_by_door[door_of(nid) or nid[0]] += 1
            self.shown.append((nid, text))
            if t == "card":
                self.cards += 1
                door = door_of(nid) or "P"
                side = "left" if self.rngs[door].random() < 0.5 else "right"
                o = L.option(ctx, n, side)
                if "_variant" in o:
                    self.seen.add((nid, "option", f"{side}/{o['_variant']}"))
                self.flags.update(o.get("set", {}))
                nid = o["next"]
            elif t == "hub":
                opts = L.hub_options(ctx, n)
                if opts:
                    want = self.order.pop(0)
                    pick = [o for i, o in opts if o["label"] == want]
                    if not pick:
                        err(f"T4 hub: door {want} not open")
                        return False
                    self.seen.add((nid, "door", want))
                    self.flags.update(pick[0].get("set", {}))
                    nid = pick[0]["next"]
                else:
                    self.seen.add((nid, "door", "none"))
                    nid = n["next"]
            else:
                nid = n["next"]
        err("T6 game did not end")
        return False

    def check_header(self, nid):
        for sid in screens_of(nid):
            cond = HEADERS.get(sid)
            if not cond:
                continue
            if not any(all(self.flags.get(k, False) == v for k, v in term.items()) for term in COND_DNF[sid]):
                err(f"T6 {nid}: shown although {sid}'s header *({cond})* does not hold")


def doc_cond_dnf(expr, sid):
    """Same reading as the builder, done here again: ¬ ∧ ∨ ( ) and the renames."""
    sec = {"F2": "B", "F3": "C"}.get(sid, sid[0] if sid[0] in "ABC" else "")

    def name(t):
        if t == "B:d_stayed":
            return "d_b_stayed"
        if t == "C:d_stayed":
            return "d_c_stayed"
        if ":" in t:
            return t.split(":", 1)[1]
        if t == "d_stayed":
            return "d_%s_stayed" % sec.lower()
        return t
    py = re.sub(r"[A-Za-z_:]+", lambda m: f"V['{name(m.group(0))}']", expr)
    py = py.replace("¬", " not ").replace("∧", " and ").replace("∨", " or ")
    keys = sorted(set(re.findall(r"V\['([^']+)'\]", py)))
    terms = []
    for vals in itertools.product([False, True], repeat=len(keys)):
        V = dict(zip(keys, vals))
        if eval(py, {"V": V}):
            terms.append(V)
    return terms


HEADERS = {}
COND_DNF = {}
REACHED = {}   # node -> flag states (true flags) met in play; tools/bv_fit_check.gd lays these out


def main():
    games = 400
    if "--games" in sys.argv:
        games = int(sys.argv[sys.argv.index("--games") + 1])
    verbose = "-v" in sys.argv
    screens, order = doc_screens()
    for sid, s in screens.items():
        c = s["cond"]
        if c and re.search(r"[a-z]_", c) and not c.startswith("üç"):
            HEADERS[sid] = c
            COND_DNF[sid] = doc_cond_dnf(c, sid)

    # --- T3
    check_fidelity(screens, order)
    missing = [sid for sid in order if not any(sid in screens_of(n) for n in nodes)]
    for sid in missing:
        err(f"T3 {sid}: screen of 06 not in the story")

    # --- T5
    w, r = written_read()
    for terms in COND_DNF.values():
        for t in terms:
            for k in t:
                r[k] += 1
    for k in sorted(set(r) - set(w)):
        err(f"T5 flag read but never written: {k}")
    for k in sorted(set(w) - set(r)):
        err(f"T5 flag written but never read: {k}")
    doc_flags = set()
    for s in screens.values():
        pass
    # --- static independence
    door_flags = {d: set() for d in DOORS}
    for nid, n in nodes.items():
        d = door_of(nid)
        if d:
            for side in ("left", "right"):
                if side in n:
                    door_flags[d].update(n[side].get("set", {}))
    for nid, n in nodes.items():
        d = door_of(nid)
        if not d:
            continue
        reads = set()
        for c in conds_in(n.get("text", "")) + [x for b in n.get("beats", []) for x in conds_in(b)]:
            reads.update(c)
        for c in n.get("cases", []):
            reads.update(c["if"])
        for side in ("left", "right"):
            for v in n.get(side, {}).get("variants", []):
                reads.update(v["if"])
        bad = reads - PROLOGUE - door_flags[d]
        if bad:
            err(f"T4 {nid}: door {d} reads another door's flags: {sorted(bad)}")

    # --- simulation: all six orders
    orders = list(itertools.permutations(["FREN", "EKRAN", "EV"]))
    seen = set()
    stats = defaultdict(list)
    per_door_seq = defaultdict(dict)   # (door, seed) -> {order: sequence}
    letter = {"FREN": "A", "EKRAN": "B", "EV": "C"}
    for seed in range(games):
        for o in orders:
            rngs = {k: random.Random(f"{seed}-{k}") for k in ["P", "K", "A", "B", "C", "F"]}
            g = Game(o, rngs)
            if not g.play():
                continue
            seen |= g.seen
            stats["screens"].append(g.screens)
            stats["cards"].append(g.cards)
            stats["echo"].append(g.echo_screens)
            stats["chars"].append(g.chars)
            for d in DOORS:
                stats["echo_" + d].append(g.echo_by_door[d])
                seq = tuple((nid, t) for nid, t in g.shown if door_of(nid) == d)
                per_door_seq[(d, seed)][o] = seq
    # T4 dynamic
    diverged = 0
    for (d, seed), by_order in per_door_seq.items():
        if len(set(by_order.values())) != 1:
            diverged += 1
            if diverged <= 3:
                err(f"T4 door {d}, seed {seed}: screens differ with the order of doors")
    # T6 reach
    want = set()
    for nid, n in nodes.items():
        if n["type"] == "branch":
            want |= {(nid, "case", i) for i in range(len(n["cases"]))} | {(nid, "case", "else")}
            continue
        want.add((nid, "node", ""))
        g = Game([], {})

        def walk(v, path):
            if isinstance(v, list):
                for i, e in enumerate(v):
                    walk(e, f"{path}.{i}")
            elif isinstance(v, dict):
                if "if" in v:
                    want.add((nid, "line", path))
                for vi, var in enumerate(v.get("variants", [])):
                    want.add((nid, "variant", f"{path}/{vi}"))
                    walk(var["text"], f"{path}/{vi}")
                walk(v.get("text", ""), path + "/base")
        if n["type"] == "interlude":
            for i, b in enumerate(n["beats"]):
                walk(b, f"b{i}")
        elif n["type"] == "ending":
            for i, l in enumerate(n["lines"]):
                walk(l, f"l{i}")
        else:
            walk(n.get("text", ""), "t")
        for side in ("left", "right"):
            for vi, _ in enumerate(n.get(side, {}).get("variants", [])):
                want.add((nid, "option", f"{side}/{vi}"))
        for o in n.get("options", []):
            want.add((nid, "door", o["label"]))
        if n["type"] == "hub":
            want.add((nid, "door", "none"))
    # a variant's base text may be unreachable by design when every case is a variant
    unreached = sorted(want - seen, key=str)
    unreached = [u for u in unreached if not (u[1] == "variant" and False)]
    for u in unreached:
        err(f"T6 never shown: {u[0]} {u[1]} {u[2]}")

    def avg(xs):
        return sum(xs) / len(xs) if xs else 0

    if "--reach" in sys.argv:
        path = sys.argv[sys.argv.index("--reach") + 1]
        with open(path, "w", encoding="utf-8") as f:
            json.dump({nid: [dict(st) for st in sts] for nid, sts in REACHED.items()}, f, ensure_ascii=False)
        print("flag states written for the layout check:", path)
    runs = len(stats["screens"])
    print(f"games: {runs} ({games} per order x 6 orders)")
    print(f"screens per game: {min(stats['screens'])}-{max(stats['screens'])} (avg {avg(stats['screens']):.0f})"
          f"   cards: {min(stats['cards'])}-{max(stats['cards'])}")
    print(f"characters read per game: avg {avg(stats['chars']):.0f}"
          f"  (~{avg(stats['chars']) / 15 / 60 + avg(stats['screens']) * 4 / 60:.0f} min at 15 chars/s + 4 s per screen)")
    print(f"echo screens per game: avg {avg(stats['echo']):.1f}  min {min(stats['echo'])}  max {max(stats['echo'])}"
          f"  = {100 * avg(stats['echo']) / avg(stats['screens']):.0f}% of screens")
    for d in DOORS:
        print(f"   in door {d}: avg {avg(stats['echo_' + d]):.1f}")
    print(f"T4 door sequences compared across 6 orders: {len(per_door_seq)}  diverged: {diverged}")
    print(f"T6 conditional pieces/branches/doors: {len(want & seen)}/{len(want)} shown")
    w, r = written_read()
    print(f"T5 flags written: {len(w)}  read: {len(r)}")
    # Known and deliberately left open (decided after Stage 2): 06 shows C13
    # before C15, where d_c_named is written, so this line cannot appear.
    # It stays visible here on every run until a story revision settles it.
    known = [e for e in errors if e.startswith("T6 never shown: C13b") and "line" in e]
    for e in known:
        print("KNOWN OPEN (06, C13b before C15):", e)
    rest = [e for e in errors if e not in known]
    if rest:
        for e in rest if verbose else rest[:60]:
            print("ERROR", e)
        print(f"{len(rest)} errors")
        return 1
    print("OK" + (f" (with {len(known)} known open issue)" if known else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
