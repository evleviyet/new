#!/usr/bin/env python3
"""Exports Boş Vardiya's whole story as plain Markdown for outside review.

usage: python3 tools/bv_export.py [--out docs/stories/bos_vardiya/disa_aktarim]

Nothing here is written by hand about the story. Every story sentence is
copied from the design documents as it is (06_SCENES.md and the documents
it relies on); the indexes and the flow are derived mechanically from
06_SCENES.md and from the game data (data/stories/bos_vardiya.json), which
tools/bv_check.py keeps identical to the document.
"""
import json
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, "docs", "stories", "bos_vardiya")
DATA = os.path.join(ROOT, "data", "stories", "bos_vardiya.json")
OUT = os.path.join(SRC, "disa_aktarim")

SECTIONS = [("P", "PROLOG"), ("K", "KIRILMA"), ("A", "A · FREN"), ("B", "B · EKRAN"),
            ("C", "C · EV"), ("F", "FİNAL")]
HEAD = re.compile(r"^\*\*\[([^\]]+)\] (.*?)\*\*(.*)$")


def read(name):
    with open(os.path.join(SRC, name), encoding="utf-8") as f:
        return f.read()


def relink(text):
    """Links between the source documents point back to them from the export folder."""
    return re.sub(r"\]\((\d\d_[A-Z0-9_]+\.md)\)", r"](../\1)", text)


# --- 06_SCENES.md as blocks ----------------------------------------------------

def parse_scenes(text):
    lines = text.split("\n")
    blocks, order, cur = {}, [], None
    intros, sec, sec_lines = {}, None, []
    for ln in lines:
        m = HEAD.match(ln)
        if ln.startswith("## "):
            if sec:
                intros.setdefault(sec, "\n".join(sec_lines).strip())
            sec, sec_lines, cur = ln[3:].strip(), [], None
            continue
        if ln.strip() == "---":
            cur = None
            continue
        if m:
            sid = m.group(1)
            rest = m.group(2).split(" · ", 1)
            cur = {"id": sid, "type": rest[0].strip(), "meta": rest[1].strip() if len(rest) > 1 else "",
                   "tail": m.group(3).strip(), "lines": [ln], "section": sec}
            blocks[sid] = cur
            order.append(sid)
            continue
        if cur is not None:
            cur["lines"].append(ln)
        elif sec:
            sec_lines.append(ln)
    if sec:
        intros.setdefault(sec, "\n".join(sec_lines).strip())
    for b in blocks.values():
        while b["lines"] and b["lines"][-1].strip() == "":
            b["lines"].pop()
        b["raw"] = "\n".join(b["lines"])
        c = re.search(r"\*\(([^)]*)\)\*", b["tail"])
        b["cond"] = c.group(1) if c else ""
    return blocks, order, intros


FLAG = re.compile(r"(?:[ABC]:)?[a-z][a-z_]+")


def flags_in(expr):
    return set(FLAG.findall(expr))


def options(block):
    """Card options as written: (side, raw line, flags written, next screen)."""
    out = []
    for ln in block["lines"]:
        if not ln.startswith("- "):
            continue
        if "◀" not in ln and "▶" not in ln:
            continue
        side = "◀ sol" if ln.lstrip("- ").startswith("◀") else "▶ sağ"
        sets = re.findall(r"→ `([^`]+)`", ln)
        nxt = re.findall(r"⇢ (\S+)", ln)
        out.append((side, ln[2:], sets, nxt[0] if nxt else ""))
    return out


def cond_lines(block):
    """Lines of a block that carry a ⟨condition⟩, verbatim."""
    out = []
    for ln in block["lines"][1:]:
        for expr in re.findall(r"⟨([^⟩]*)⟩", ln):
            out.append((expr, ln))
    return out


# --- game data: flow between screens ------------------------------------------

def fmt_cond(c):
    if not c:
        return ""
    return " ∧ ".join(k if v else "¬" + k for k, v in c.items())


def doc_flow(story):
    """For every document screen: where play goes next, and on which condition."""
    N = story["nodes"]
    edges = {}

    def first(d):
        return d[0] if isinstance(d, list) else d

    def add(doc, target, how, sets=None):
        tdoc = first(N[target].get("doc", target.split("~")[0])) if target in N else target
        if tdoc == doc:
            return
        key = (tdoc, how, tuple(sorted((sets or {}).items())))
        lst = edges.setdefault(doc, [])
        if key not in lst:
            lst.append(key)

    def doc_of(nid):
        return N[nid].get("doc", nid.split("~")[0])

    # a screen whose two alternatives are written as one block (A15): the pages
    # of each alternative carry the branch's condition
    arm = {}
    for nid, n in N.items():
        if n["type"] != "branch" or doc_of(nid) != nid:
            continue
        arms = [(c["next"], fmt_cond(c["if"])) for c in n["cases"]]
        if len(n["cases"]) == 1:
            arms.append((n["next"], fmt_cond({k: not v for k, v in n["cases"][0]["if"].items()})))
        for start, cond in arms:
            todo = [start]
            while todo:
                x = todo.pop()
                if x not in N or doc_of(x) != nid or x in arm:
                    continue
                arm[x] = cond
                todo += [N[x].get("next")] + [c["next"] for c in N[x].get("cases", [])]

    for nid, n in N.items():
        doc = doc_of(nid)
        if isinstance(doc, list):
            # a card without its own text shows the screen before it as its question
            for a, b in zip(doc, doc[1:]):
                if (b, "sonra", ()) not in edges.setdefault(a, []):
                    edges[a].append((b, "sonra", ()))
            doc = doc[-1]
        t = n["type"]
        if t == "branch":
            for c in n["cases"]:
                add(doc, c["next"], "koşul: " + fmt_cond(c["if"]))
            add(doc, n["next"], "aksi hâlde")
        elif t == "card":
            for side, mark in (("left", "◀"), ("right", "▶")):
                o = n[side]
                base = "%s %s" % (mark, o["label"])
                if o.get("variants"):
                    base += " (varsayılan hâli)"
                add(doc, o["next"], base, o.get("set"))
                for v in o.get("variants", []):
                    add(doc, v.get("next", o["next"]), "%s %s (⟨%s⟩)" % (mark, v.get("label", o["label"]), fmt_cond(v["if"])),
                        v.get("set", o.get("set")))
        elif t == "hub":
            for o in n["options"]:
                add(doc, o["next"], "kapı %s (⟨%s⟩)" % (o["label"], fmt_cond(o.get("if"))), o.get("set"))
            add(doc, n["next"], "açılmamış kapı kalmadıysa")
        elif t == "ending":
            pass
        else:
            add(doc, n["next"], "koşul: " + arm[nid] if nid in arm else "sonra")
    # alternatives that end in the same place need no condition
    for doc, es in edges.items():
        if len({e[0] for e in es}) == 1 and all(e[1].startswith("koşul") or e[1] in ("sonra", "aksi hâlde") for e in es):
            edges[doc] = [(es[0][0], "sonra", ())]
    sets = {}
    for nid, n in N.items():
        if n.get("set"):
            d = n.get("doc", nid)
            sets.setdefault(d[-1] if isinstance(d, list) else d, {}).update(n["set"])
    return edges, sets


# --- writing ---------------------------------------------------------------------

def write(path, text):
    with open(path, "w", encoding="utf-8") as f:
        f.write(text.rstrip() + "\n")


def main():
    out = OUT
    if "--out" in sys.argv:
        out = sys.argv[sys.argv.index("--out") + 1]
    os.makedirs(os.path.join(out, "ekler"), exist_ok=True)
    scenes_text = read("06_SCENES.md")
    blocks, order, intros = parse_scenes(scenes_text)
    with open(DATA, encoding="utf-8") as f:
        story = json.load(f)
    edges, node_sets = doc_flow(story)

    def section_of(sid):
        return blocks[sid]["section"]

    cards = [s for s in order if blocks[s]["type"] in ("KART", "DALLANMA")]
    n_types = {}
    for s in order:
        n_types[blocks[s]["type"]] = n_types.get(blocks[s]["type"], 0) + 1

    # ---------------------------------------------------------------- 01
    write(os.path.join(out, "01_HIKAYE_METNI.md"),
          "<!-- Kaynak: docs/stories/bos_vardiya/06_SCENES.md, değiştirilmeden kopyalandı "
          "(yalnızca belge bağlantıları ../ ile düzeltildi). -->\n\n" + relink(scenes_text))

    # ---------------------------------------------------------------- 02
    o = ["# BOŞ VARDİYA — Seçim noktaları ve seçenekler",
         "*Revizyon 02.2 · `06_SCENES.md`'den otomatik çıkarıldı; metinler değiştirilmedi.*", "",
         "Oyunda iki tür seçim var:",
         "- **Kart (KART):** İki seçenek: ◀ sol, ▶ sağ. Seçenek bir bayrak yazabilir (`→ bayrak`) ve sonraki ekranı belirler (`⇢ X`).",
         "- **Kapı seçimi (DALLANMA, K5):** Üç hayattan biri seçilir. Yaşanmış kapı bir daha seçilemez.", "",
         "Toplam **%d kart** ve **1 kapı seçimi** var." % (len(cards) - 1), "",
         "## 1. Özet tablo", "",
         "| # | Ekran | Bölüm | Başlık | Ekranın görünme koşulu | Seçenek | Yazdığı bayrak | Sonraki ekran |",
         "| --- | --- | --- | --- | --- | --- | --- | --- |"]
    i = 0
    for s in cards:
        b = blocks[s]
        if b["type"] == "DALLANMA":
            continue
        i += 1
        for side, raw, sets, nxt in options(b):
            label = re.sub(r"\s*(→ `[^`]+`|⇢ \S+)", "", raw).replace("◀", "").replace("▶", "").strip()
            o.append("| %d | %s | %s | %s | %s | %s %s | %s | %s |" % (
                i, s, section_of(s).split(" — ")[0], b["meta"].replace("|", "/"), b["cond"] or "—",
                side.split()[0], label.replace("|", "/"), ", ".join("`%s`" % x for x in sets) or "—", nxt))
    o += ["", "## 2. Kapı seçimi (K5)", "",
          "Oyuncu kapıları istediği sırayla açar. Oyun verisindeki karşılığı:", "",
          "| Düğme | Açıklama satırı (06'dan) | Görünme koşulu | Gittiği ekran |",
          "| --- | --- | --- | --- |"]
    hub = story["nodes"]["K5~hub"]
    descs = [t for t in hub["text"] if isinstance(t, dict)]
    for opt, d in zip(hub["options"], descs):
        o.append("| %s | %s | ⟨%s⟩ | %s |" % (opt["label"], d["text"], fmt_cond(opt["if"]), opt["next"]))
    o += ["| *(düğme yok)* | — | üç kapı da yaşandıysa | %s |" % hub["next"], "",
          "## 3. Her seçim noktası, belgedeki tam hâliyle", "",
          "Kartın sorusu, koşullu satırları ve seçenekleri aşağıda `06_SCENES.md`'deki gibidir.", ""]
    cur_sec = None
    for s in cards:
        if section_of(s) != cur_sec:
            cur_sec = section_of(s)
            o += ["### " + cur_sec, ""]
        o += [blocks[s]["raw"], ""]
    write(os.path.join(out, "02_SECIM_NOKTALARI.md"), relink("\n".join(o)))

    # ---------------------------------------------------------------- 03
    set_by, read_by_screen, read_by_line = {}, {}, {}
    for s in order:
        b = blocks[s]
        for side, raw, sets, nxt in options(b):
            for f in sets:
                set_by.setdefault(f, []).append((s, raw))
        for f in flags_in(b["cond"]):
            read_by_screen.setdefault(f, []).append(s)
        for expr, ln in cond_lines(b):
            for f in flags_in(expr):
                read_by_line.setdefault(f, []).append((s, ln))
    def flag_key(f):
        base = f.split(":")[-1]
        group = "pkabcd".find(base[0]) if base[0] in "pkabcd" else 9
        return (":" in f, group, base)
    all_flags = sorted(set(set_by) | set(read_by_screen) | set(read_by_line), key=flag_key)
    base_flags = [f for f in all_flags if ":" not in f]
    o = ["# BOŞ VARDİYA — Seçimlerin sonuçları ve koşullu sahneler",
         "*Revizyon 02.2*", "",
         "Bu dosyanın üç bölümü var:",
         "1. **Bayrak dizini:** `06_SCENES.md`'den otomatik çıkarıldı. Her bayrağın hangi seçenekle yazıldığını, hangi ekranları açtığını ve hangi satırları değiştirdiğini gösterir. Satırlar değiştirilmeden alındı.",
         "2. **Choice Matrix:** `05_CHOICE_MATRIX.md`, olduğu gibi. Her kartın doğrudan, gecikmeli ve hayatlar arası sonuçları.",
         "3. **Causal Map:** `04_CAUSAL_MAP.md`, olduğu gibi. Kişiler arası ve dünyalar arası neden-sonuç zincirleri.", "",
         "**Bayrak adları:**",
         "- `p_` Prolog, `k_` Kırılma, `a_` Fren, `b_` Ekran, `c_` Ev.",
         "- `d_…` bayrakları Derya'nın kararlarıdır: `d_a_…` Fren'de, `d_b_…` Ekran'da, `d_c_…` Ev'de.",
         "- `d_stayed` hem B'de (B18) hem C'de (C16) yazılır. Final bu ikisini ayrı okur: belgede `B:d_stayed` / `C:d_stayed`, oyun verisinde `d_b_stayed` / `d_c_stayed`.",
         "- Bayraklar varsayılan olarak kapalıdır. Bir kez açılan bayrak kapanmaz.",
         "- Yalnızca oyun verisinde olan üç bayrak: `a_done`, `b_done`, `c_done`. Bir kapı yaşanınca açılır (A20a/A20b, B18a/B18b, C16a/C16b). Kapı seçimi bunlara bakar; hikâye metni okumaz.", "",
         "## 1. Bayrak dizini", ""]
    for f in all_flags:
        o += ["### `%s`" % f, ""]
        if f in set_by:
            o.append("**Yazan seçenek:**")
            for s, raw in set_by[f]:
                o.append("- **%s** (%s): %s" % (s, blocks[s]["meta"] or blocks[s]["type"], raw))
        else:
            o.append("**Yazan seçenek:** — *(bir kart yazmıyor; yukarıdaki nota bakın)*")
        if f in read_by_screen:
            o.append("")
            o.append("**Koşuluna bağlı ekranlar:**")
            for s in read_by_screen[f]:
                o.append("- **%s** *(%s)*" % (s, blocks[s]["cond"]))
        if f in read_by_line:
            o.append("")
            o.append("**Koşuluna bağlı satırlar:**")
            for s, ln in read_by_line[f]:
                o.append("- **%s:** %s" % (s, ln.lstrip("> ").strip()))
        o.append("")
    o += ["## 2. Koşullu ekranlar (tam liste)", "",
          "| Ekran | Tip | Koşul | Bölüm |", "| --- | --- | --- | --- |"]
    for s in order:
        if blocks[s]["cond"]:
            o.append("| %s | %s | %s | %s |" % (s, blocks[s]["type"], blocks[s]["cond"], section_of(s).split(" — ")[0]))
    o += ["", "---", "", "## 3. Choice Matrix (05_CHOICE_MATRIX.md, olduğu gibi)", ""]
    o.append(demote(read("05_CHOICE_MATRIX.md")))
    o += ["", "---", "", "## 4. Causal Map (04_CAUSAL_MAP.md, olduğu gibi)", ""]
    o.append(demote(read("04_CAUSAL_MAP.md")))
    write(os.path.join(out, "03_SONUCLAR_VE_KOSULLU_SAHNELER.md"), relink("\n".join(o)))

    # ---------------------------------------------------------------- 04
    names = ["Mert", "Derya", "Selim", "Gülten", "Nevin", "Kaan", "Nuri", "Bora", "Hatice", "perşembe amcası"]
    o = ["# BOŞ VARDİYA — Karakterler ve ilişkiler",
         "*Revizyon 02.2*", "",
         "Bu dosyanın üç bölümü var:",
         "1. **Story Bible:** `01_STORY_BIBLE.md`, olduğu gibi. Karakterler, geçmişleri, aralarındaki ilişkiler, mekânlar, nesneler ve ton.",
         "2. **Timeline:** `03_TIMELINE.md`, olduğu gibi. Olayların sırası: hikâyeden önce, ortak gövde ve üç hayat.",
         "3. **Karakter dizini:** `06_SCENES.md`'den otomatik çıkarıldı. Her adın geçtiği ekranlar ve bölüm başlıklarındaki bakış açıları.", "",
         "---", "", "## 1. Story Bible (01_STORY_BIBLE.md, olduğu gibi)", "",
         demote(read("01_STORY_BIBLE.md")), "", "---", "",
         "## 2. Timeline (03_TIMELINE.md, olduğu gibi)", "", demote(read("03_TIMELINE.md")), "", "---", "",
         "## 3. Karakter dizini (otomatik)", "",
         "### 3.1 Bakış açısı değiştiren bölüm başlıkları", "",
         "| Ekran | Başlık |", "| --- | --- |"]
    for s in order:
        if blocks[s]["type"] == "BÖLÜM" and blocks[s]["meta"]:
            o.append("| %s | %s |" % (s, blocks[s]["meta"]))
    o += ["", "### 3.2 Adların geçtiği ekranlar", "",
          "Ad, ekranın herhangi bir satırında geçiyorsa listelenir (ekler dahil: *Derya'nın*, *Kaan'ın*).", "",
          "| Ad | Ekran sayısı | Ekranlar |", "| --- | --- | --- |"]
    for nm in names:
        pat = re.compile(r"(?<![A-Za-zÇĞİÖŞÜçğıöşü])" + re.escape(nm) + r"(?![a-zçğıöşü])", re.I if nm[0].islower() else 0)
        up = re.compile(r"\b" + re.escape(nm.upper()) + r"\b") if nm[0].isupper() else None
        hits = [s for s in order if pat.search(blocks[s]["raw"]) or (up and up.search(blocks[s]["raw"]))]
        o.append("| %s | %d | %s |" % (nm, len(hits), ", ".join(hits)))
    write(os.path.join(out, "04_KARAKTERLER_VE_ILISKILER.md"), relink("\n".join(o)))

    # ---------------------------------------------------------------- 05
    closing = {"A": ["A20", "A20a", "A20b"], "B": ["B18", "B18a", "B18b"], "C": ["C16", "C16a", "C16b"]}
    o = ["# BOŞ VARDİYA — Sonlar",
         "*Revizyon 02.2 · Metinler `06_SCENES.md`'den değiştirilmeden alındı.*", "",
         "**Sonların yapısı:**",
         "- Oyunun tek bir son ekranı var: **F6 · SON**. Metni sabittir.",
         "- Sonu kişiselleştiren, ondan önceki **Son Perşembe** ekranlarıdır (F0–F5). Bu ekranlardaki satırlar, üç hayatta verilen kararlara göre açılır ya da kapanır.",
         "- Her hayat (A, B, C) kendi son kartı ve iki olası kapanış ekranıyla biter. Ardından oyuncu kavşağa, kalan kapılara döner.",
         "- Son Perşembe yalnızca üç kapı da yaşandıktan sonra gelir.", "",
         "## 1. Her hayatın kendi kapanışı", ""]
    for sec, ids in closing.items():
        title = [x for x in intros if x.startswith(sec + " ·")][0]
        o += ["### " + title, "", "**Bölümün tanımı (06'dan):**", "", intros[title], ""]
        for s in ids:
            o += [blocks[s]["raw"], ""]
        o += ["⇢ %s kapısı kapanır." % sec, ""]
    fin = [x for x in intros if x.startswith("FİNAL")][0]
    o += ["## 2. Son Perşembe ve son ekran (F0–F6)", "", "*" + intros[fin].strip("*") + "*", ""]
    for s in [x for x in order if x.startswith("F")]:
        o += [blocks[s]["raw"], ""]
    o += ["## 3. Son Perşembe'deki koşullu satırlar", "",
          "Hangi kararın finalde hangi satırı açtığı:", "",
          "| Ekran | Koşul | Satır |", "| --- | --- | --- |"]
    for s in [x for x in order if x.startswith("F")]:
        for expr, ln in cond_lines(blocks[s]):
            o.append("| %s | ⟨%s⟩ | %s |" % (s, expr, ln.lstrip("> ").strip().replace("|", "/")))
    o += ["", "## 4. Ekran sayımı (06'dan)", "", intros.get("Sayım", "")]
    write(os.path.join(out, "05_SONLAR.md"), relink("\n".join(o)))

    # ---------------------------------------------------------------- 06
    o = ["# BOŞ VARDİYA — Dallanma ve ilerleme mantığı",
         "*Revizyon 02.2 · Oyun verisinden (`data/stories/bos_vardiya.json`) otomatik çıkarıldı.*", "",
         "## 1. Genel akış", "",
         "```mermaid", "flowchart TD",
         "  P[PROLOG · P0–P9<br/>bir önceki perşembe] --> K[KIRILMA · K0–K4<br/>kaza gecesi]",
         "  K --> H{K5 · Kavşak<br/>üç kapı}",
         "  H -->|FREN| A[A · FREN<br/>kaza olmadı]",
         "  H -->|EKRAN| B[B · EKRAN<br/>kaza oldu, oyunu yaptı]",
         "  H -->|EV| C[C · EV<br/>kaza oldu, oyunu yapmadı]",
         "  A -->|A kapısı kapanır| H",
         "  B -->|B kapısı kapanır| H",
         "  C -->|C kapısı kapanır| H",
         "  H -->|üç kapı da yaşandı| F[FİNAL · Son Perşembe<br/>F0–F5]",
         "  F --> S((F6 · SON))", "```", "",
         "## 2. Kurallar", "",
         "1. **Ortak gövde:** Prolog ve Kırılma her oyunda bir kez oynanır.",
         "2. **Kavşak (K5):**",
         "   - Üç kapı istenen sırayla açılır; her biri yalnızca bir kez.",
         "   - Yaşanmış kapının düğmesi ve açıklama satırı görünmez.",
         "   - Bir hayat bitince oyun kavşağa döner ve K5'in kısa hâlini gösterir: son satır ve kalan kapılar.",
         "   - Üç kapı da yaşanınca kavşakta düğme kalmaz ve oyun Son Perşembe'ye geçer.",
         "3. **Dünyalar ayrıdır:**",
         "   - A, B ve C aynı kökten ayrılan üç dünyadır.",
         "   - Bir hayatın bayrakları diğer hayatlardaki metni değiştirmez. Yalnızca Prolog ve Kırılma bayrakları (`p_…`, `k_…`) her yerde okunabilir.",
         "   - Final üç dünyanın bayraklarını birlikte okur.",
         "   - Bu, oyun verisinde doğrulandı: `tools/bv_check.py` T4, dünyalar arası sızıntı 0.",
         "4. **Koşullar:**",
         "   - Bir ekran ya da satır, koşulu doğruysa görünür. `¬` değil, `∧` ve, `∨` veya demektir.",
         "   - Koşulu tutmayan ekranlar atlanır; oyun bir sonraki uygun ekrana geçer.",
         "5. **Bayraklar:** Varsayılan olarak kapalıdır. Bir seçenek bayrağı açar, bir daha kapanmaz.",
         "6. **Kart seçenekleri:**",
         "   - Bir kartın seçeneği önceki bir karara göre farklı yazılabilir. Örnekler: A11 sol seçeneği `d_a_told`'a, C11 sağ seçeneği `c_showed`'a göre değişir.",
         "   - Seçeneğin sonucu aynı kalır.",
         "7. **Tek son:**",
         "   - Son ekran F6 sabittir.",
         "   - Farklılık F1–F4'teki koşullu satırlardan gelir. Ayrıntı için `05_SONLAR.md`.",
         "8. **Ahlak puanı yok:** Hiçbir seçimin doğru ya da yanlış etiketi yok, sayı tutulmaz.", "",
         "## 3. Ekranlar arası geçiş tablosu", "",
         "Her ekrandan nereye gidilebildiğini gösterir. Uzun ekranların sayfalara bölünmesi gösterilmez; tablo belge ekranları düzeyindedir.",
         "- **sonra:** Koşulsuz geçiş.",
         "- **koşul / aksi hâlde:** Bayraklara göre dallanma.",
         "- **◀ / ▶:** Kart seçenekleri.", "",
         "| Ekran | Tip | Ekranın koşulu | Gidiş | Nasıl | Yazılan bayrak |",
         "| --- | --- | --- | --- | --- | --- |"]
    for s in order:
        b = blocks[s]
        es = edges.get(s, [])
        set_here = node_sets.get(s, {})
        first = True
        if not es:
            o.append("| %s | %s | %s | — | %s | %s |" % (s, b["type"], b["cond"] or "—",
                     "oyun biter" if b["type"] == "SON" else "—",
                     ", ".join("`%s`" % k for k in set_here) or "—"))
            continue
        for tdoc, how, sets in es:
            written = [k for k, v in sets] if sets else []
            if first:
                written = list(set_here) + written
            o.append("| %s | %s | %s | %s | %s | %s |" % (
                s if first else "", b["type"] if first else "", (b["cond"] or "—") if first else "",
                tdoc, how, ", ".join("`%s`" % k for k in written) or "—"))
            first = False
    o += ["", "## 4. Bölüm bölüm akış diyagramları", "",
          "Kart seçenekleri ve koşullu dallanmalar etiketli; koşulsuz geçişler etiketsiz.", ""]
    for letter, name in SECTIONS:
        ids = [s for s in order if s.startswith(letter)]
        o += ["### " + name, "", "```mermaid", "flowchart TD"]
        for s in ids:
            nid = s.replace("-", "_")
            o.append('  %s["%s · %s"]' % (nid, s, blocks[s]["type"]))
        for s in ids:
            for tdoc, how, sets in edges.get(s, []):
                a, z = s.replace("-", "_"), tdoc.replace("-", "_").replace("~", "_")
                if tdoc not in blocks:
                    z = z + "_x"
                if how == "sonra":
                    o.append("  %s --> %s" % (a, z))
                else:
                    o.append('  %s -->|"%s"| %s' % (a, how.replace('"', "'"), z))
        o += ["```", ""]
    o += ["## 5. Uygulama notları", "",
          "- **Kaynak:**",
          "  - Oyun verisi `06_SCENES.md`'den `tools/bv_build.py` ile üretilir.",
          "  - `tools/bv_check.py` her oyunda ekrandaki metni belgeyle karşılaştırır: 1.800 oyunda fark yok.",
          "- **Sayfalar:** Uzun ekranlar paragraf ve cümle sınırlarından sayfalara bölünür. Metin değişmez, sıra değişmez.",
          "- **Bilinen açık konu, C13b:**",
          "  - Belgedeki sıra yüzünden C13b'nin bir satırı hiçbir oyunda görünmüyor.",
          "  - Hikâye sahibinin kararıyla metin ve sıra olduğu gibi bırakıldı.",
          "- **Ölçek (gerçek oyun):** Bir oyun 155–174 sayfa sürer ve 24–28 karar içerir (kapı seçimleri dahil).", "",
          "Ekran tipleri (06'daki sayım):", ""]
    for t, c in sorted(n_types.items(), key=lambda x: -x[1]):
        o.append("- %s: %d" % (t, c))
    write(os.path.join(out, "06_DALLANMA_VE_ILERLEME_MANTIGI.md"), relink("\n".join(o)))

    # ---------------------------------------------------------------- ekler
    extra = ["02_NARRATIVE_MAP.md", "07_CONTINUITY_AUDIT.md", "08_QUALITY_REVIEW.md",
             "10_REVISION_02_REPORT.md", "10_REVISION_02_2_REPORT.md"]
    for e in extra:
        shutil.copyfile(os.path.join(SRC, e), os.path.join(out, "ekler", e))

    # ---------------------------------------------------------------- 00
    o = ["# BOŞ VARDİYA — Hikâyenin tam dışa aktarımı",
         "*Revizyon 02.2 · THE UNCHOSEN 0.5.0*", "",
         "Bu klasör Boş Vardiya hikâyesini eksiksiz içerir.",
         "- **Hiçbir şey yeniden yazılmadı, özetlenmedi, kısaltılmadı ya da tamamlanmadı.** Hikâye metinleri kaynak belgelerden olduğu gibi kopyalandı.",
         "- Dizinler, tablolar ve akış şemaları, belgeden ve oyun verisinden `tools/bv_export.py` ile mekanik olarak çıkarıldı.", "",
         "## Dosyalar", "",
         "| Dosya | İçerik | Kaynak |", "| --- | --- | --- |",
         "| [01_HIKAYE_METNI.md](01_HIKAYE_METNI.md) | **Bütün hikâye metni:** %d ekranın tamamı; sahneler, diyaloglar, seçenekler, koşullu satırlar, sonlar | `06_SCENES.md`, olduğu gibi |" % len(order),
         "| [02_SECIM_NOKTALARI.md](02_SECIM_NOKTALARI.md) | %d kart ve kavşaktaki kapı seçimi: özet tablo ve her kartın tam metni | 06'dan çıkarıldı |" % (len(cards) - 1),
         "| [03_SONUCLAR_VE_KOSULLU_SAHNELER.md](03_SONUCLAR_VE_KOSULLU_SAHNELER.md) | Bayrak dizini, koşullu ekranlar, Choice Matrix, Causal Map | 06'dan çıkarıldı · 05 ve 04 olduğu gibi |",
         "| [04_KARAKTERLER_VE_ILISKILER.md](04_KARAKTERLER_VE_ILISKILER.md) | Story Bible, Timeline, karakter dizini | 01 ve 03 olduğu gibi · dizin 06'dan |",
         "| [05_SONLAR.md](05_SONLAR.md) | Her hayatın kapanışı, Son Perşembe, son ekran, finaldeki koşullu satırlar | 06'dan |",
         "| [06_DALLANMA_VE_ILERLEME_MANTIGI.md](06_DALLANMA_VE_ILERLEME_MANTIGI.md) | Genel akış, kurallar, ekranlar arası geçiş tablosu, bölüm diyagramları | Oyun verisinden çıkarıldı |",
         "| [ekler/](ekler/) | Önceki revizyonların analiz ve rapor belgeleri: Narrative Map (Rev 01), Continuity Audit, Quality Review, Revizyon 02 ve 02.2 raporları | olduğu gibi |", "",
         "**Okuma sırası:** 01 → 06 → 03 → 04 → 05 → 02.",
         "- **Güncel metin:** Tek gerçek kaynak 01'dir (`06_SCENES.md`).",
         "- **Ekler:** Tarihsel belgelerdir. Bir ekteki bilgi 01 ile çelişirse 01 geçerlidir.", "",
         "## İşaretler (06'dan)", "",
         "| İşaret | Anlamı |", "| --- | --- |",
         "| `[P3] KART` | Ekran kimliği ve tipi: BÖLÜM, METİN, KART, ARA SAHNE, DALLANMA, SON |",
         "| `⟨p_tea⟩` / `⟨¬p_tea⟩` | Satır yalnızca bu bayrak açıksa / kapalıysa görünür |",
         "| `*(a_taxi)*` (başlıkta) | Ekranın tamamı yalnızca bu koşulda görünür |",
         "| `∧` / `∨` / `¬` | ve / veya / değil |",
         "| `B:d_stayed` | Finalde: B dünyasındaki `d_stayed` |",
         "| `◀ / ▶` | Kartın sol ve sağ seçeneği |",
         "| `→ bayrak` | Seçeneğin yazdığı bayrak |",
         "| `⇢ X` | Sonraki ekran |",
         "| `sfx:` | Ses notu |",
         "| `✚` `✎` `◆` | Revizyon işaretleri: yeni, büyük ölçüde yeniden yazılmış, Rev 02.2'de değişmiş |", "",
         "## Sayılar", "",
         "- **Ekranlar:** %d belge ekranı (%s)." % (len(order), ", ".join("%s %d" % (t, c) for t, c in n_types.items())),
         "- **Kartlar:** %d; tek oyunda 21–25 tanesi görülür." % (len(cards) - 1),
         "- **Bayraklar:** %d hikâye bayrağı ve 3 kapı bayrağı (`a_done`, `b_done`, `c_done`). Finalde ayrıca dünya önekli okumalar var: %s." % (len(base_flags), ", ".join("`%s`" % f for f in all_flags if ":" in f)),
         "- **Akış:** 3 hayat; 6 farklı kapı sırası; 1 son ekran.", "",
         "## Bütünlük", "",
         "- **01_HIKAYE_METNI.md:** `06_SCENES.md` ile bayt bayt aynıdır. Tek fark: en üstteki kaynak notu ve belge bağlantılarına eklenen `../` önekleri.",
         "- **Diğer dosyalardaki alıntılar:** Satırlar 06'daki gibi bırakıldı; Markdown başlık seviyeleri, belgeler iç içe okunabilsin diye bir kademe aşağı alındı.",
         "- **Yeniden üretme:** `python3 tools/bv_export.py`"]
    write(os.path.join(out, "00_OKUBENI.md"), "\n".join(o))
    print("written:", os.path.relpath(out, ROOT), "screens:", len(order), "cards:", len(cards) - 1, "flags:", len(base_flags))


def demote(text):
    """Nest a whole document under an export heading: # -> ###, ## -> ####, ..."""
    out = []
    fence = False
    for ln in text.split("\n"):
        if ln.startswith("```"):
            fence = not fence
        if not fence and re.match(r"^#{1,4} ", ln):
            ln = "##" + ln
        out.append(ln)
    return "\n".join(out).strip()


if __name__ == "__main__":
    main()
