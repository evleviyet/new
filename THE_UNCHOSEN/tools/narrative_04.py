#!/usr/bin/env python3
"""0.4 'Narrative Depth & Causal Connections' pass over the three lives.

Every change below is tied to docs/narrative/NARRATIVE_MAP.md (chains A–E,
consequences for decisions that had none, contradiction fixes). Shared
conditions live in data/world.json as @facts. Idempotent: running it again
changes nothing.

usage: python3 tools/narrative_04.py data/stories
"""
import json
import os
import sys

D = sys.argv[1] if len(sys.argv) > 1 else "data/stories"


def load(name):
    with open(os.path.join(D, name + ".json"), encoding="utf-8") as f:
        return json.load(f)


def save(name, story):
    with open(os.path.join(D, name + ".json"), "w", encoding="utf-8") as f:
        json.dump(story, f, ensure_ascii=False, indent="\t")


def node(N, nid, **kw):
    """Add a node once."""
    if nid not in N:
        N[nid] = kw


def variant_first(n, cond, text):
    """A more specific variant goes before the existing ones."""
    vs = n.setdefault("variants", [])
    if not any(v.get("if") == cond for v in vs):
        vs.insert(0, {"if": cond, "text": text})


def variant_before(n, before_cond, cond, text):
    vs = n.setdefault("variants", [])
    if any(v.get("if") == cond for v in vs):
        return
    idx = next((i for i, v in enumerate(vs) if v.get("if") == before_cond), len(vs))
    vs.insert(idx, {"if": cond, "text": text})


def beat(n, entry):
    """A conditional beat before the last beat of an interlude."""
    if entry not in n["beats"]:
        n["beats"].insert(len(n["beats"]) - 1, entry)


def line_first(n, which, cond, text):
    vs = n["lines"][which]["variants"]
    if not any(v.get("if") == cond for v in vs):
        vs.insert(0, {"if": cond, "text": text})


def line_before_default(n, which, cond, text):
    vs = n["lines"][which]["variants"]
    if not any(v.get("if") == cond for v in vs):
        vs.insert(len(vs) - 1, {"if": cond, "text": text})


def option_variant(n, side, cond, **change):
    vs = n[side].setdefault("variants", [])
    if not any(v.get("if") == cond for v in vs):
        vs.append(dict({"if": cond}, **change))


def prune(n, cond, reason):
    """Remove a variant no playthrough can reach any more (narrative_check
    reports it as 'never shown'); `reason` documents what superseded it."""
    n["variants"] = [v for v in n.get("variants", []) if v.get("if") != cond]
    if not n["variants"]:
        del n["variants"]


def redirect(n, key_path, old, new):
    ref = n
    for k in key_path[:-1]:
        ref = ref[k]
    if ref[key_path[-1]] == old:
        ref[key_path[-1]] = new


def unset(n, side, *flags):
    """Drop flags that were written but never read (the path itself is the consequence)."""
    tgt = n[side] if side else n
    for f in flags:
        tgt.get("set", {}).pop(f, None)
    if "set" in tgt and not tgt["set"]:
        del tgt["set"]


def retext(n, old, new):
    """Fix a line that contradicts the world (see NARRATIVE_MAP §3)."""
    if n.get("text") == old:
        n["text"] = new
    for v in n.get("variants", []):
        if v["text"] == old:
            v["text"] = new


# ===================================================================== 200 TL
s = load("200_tl")
N = s["nodes"]

# dead flags: the path already carries the consequence
unset(N["a2"], "left", "window_closed")
unset(N["a3_closed"], "right", "window_closed")

# --- Chain A: a place in the queue, a run, a white pickup ------------------
node(N, "c_queue", type="card", perspective="cocuk", art="market", speaker="Kadın",
     text="Önündeki kadın sana dönüyor. Beyaz bir önlük, yakasında bir eczane rozeti. “Acelen var galiba. Önden geç.”",
     left={"label": "Önden geç", "next": "c_market3", "set": {"c_ahead": True}},
     right={"label": "“Sıram gelsin.”", "next": "c_market3"})
redirect(N["c_market2"], ["left", "next"], "c_market3", "c_queue")
redirect(N["c_market2"], ["right", "next"], "c_market3", "c_queue")
variant_first(N["c_market3"], {"c_ahead": True},
              "Kasada paranı uzatırken dışarıdan bir korna sesi geliyor. Bir tane daha. Arkandaki kadın pencereye bakıyor.")
variant_first(N["c_car_gone"], {"c_ahead": True},
              "Dışarı çıkıyorsun. Işık yeşil. Arabanın stop lambaları köşeyi dönüyor.")
option_variant(N["c_car_gone"], "left", {"c_ahead": True},
               label="Arkasından koş", next="c_ran", set={"c_ran": True})
node(N, "c_ran", type="text", perspective="cocuk", art="empty_street", sfx="horn",
     text="Köşeye kadar koşuyorsun. Araba ikinci ışıkta duruyor, sonra yeşil. Arkasından beyaz bir kamyonet geçiyor; su birikintisi yüzüne çarpıyor.",
     next="c_after_run")
node(N, "c_after_run", type="card", perspective="cocuk", art="empty_street",
     text="Poşet elinde, nefes nefese. Araba gitti. Kamyonet de.",
     left={"label": "Poşeti markete geri ver", "next": "c_return", "set": {"returned_goods": True}},
     right={"label": "Eve dön", "next": "c_walk", "set": {"brought_bag": True}})
# the same splash, from inside the pickup
variant_first(N["b2"], {"c_ran": True},
              "Öndeki araba sarsılarak hareket ediyor. Arkasından geçiyorsun. Kaldırımdan koşan bir çocuğu ıslatıyorsun; aynada küçülüyor. Aklında eczane.")

# --- Chain D: the shadow at the window was a father waiting -----------------
variant_before(N["b3"], {"gift": True}, {"gift": True, "went_home_early": True},
               "Akşam. Eve giriyorsun. Oğlun mutfakta, saçları kurumuş. Masada dörde katlanmış bir 200 lira; yanında kimse yok gibi duruyor.")
variant_before(N["b3"], {"gift": True}, {"gift": True, "stayed_late": True},
               "Akşam, geç. Kapıyı sen açıyorsun; bir saattir pencerede bekliyordun. Oğlun sırılsıklam. Avucunda dörde katlanmış bir 200 lira ve kırk lira bozukluk.")
variant_first(N["b3"], {"c_ran": True, "brought_bag": True},
              "Akşam. Kapı açılıyor. Oğlun baştan aşağı ıslak; yüzünde çamur izleri. Elinde bir poşet.")
variant_before(N["b3"], {"gift": True}, {"stayed_late": True, "gift": False},
               "Akşam, geç. Kapıyı sen açıyorsun; bir saattir pencerede bekliyordun. Oğlun sırılsıklam. Avucunda altmış beş lira.")
variant_before(N["b3"], {"brought_bag": True}, {"waited_for_man": True, "brought_bag": True},
               "Akşam, geç. Kapıyı sen açıyorsun; pencereden yokuşu kaç kez kontrol ettiğini saymadın. Oğlun sırılsıklam. Elinde bir poşet: su ve ıslak bir ekmek.")

# what the boy says now depends on what he saw
variant_first(N["b4"], {"@boy_saw_the_car_go": True, "brought_bag": True, "c_ran": False},
              "“Bir adam 200 verdi, markete gönderdi. Çıktığımda arabası köşeyi dönüyordu baba. Arkasından beyaz bir kamyonet geçti.”")
variant_first(N["b4"], {"c_ran": True, "brought_bag": True},
              "“Adamın arabası gidiyordu baba. Arkasından koştum. Bir beyaz kamyonet beni ıslattı.”")
variant_before(N["b4"], {"gift": True}, {"stayed_late": True, "gift": False},
               "“Kimse almadı baba. Yağmur vardı. Bir saat daha kaldım.”")
variant_before(N["b4"], {"brought_bag": True}, {"waited_for_man": True, "brought_bag": True},
               "“Bir adam 200 verdi, markete gönderdi. Döndüğümde gitmişti. Yarım saat bekledim baba.”")

# --- Chain C: a woman's fear opens a new choice --------------------------
option_variant(N["b4"], "right", {"@courier_saw_her_fear": True},
               label="Bir havlu getir", set={"father_tender": True})
variant_first(N["b5"], {"father_tender": True},
              "Bir havlu getiriyorsun. Saçlarını kuruluyorsun; oğlun kıpırdamadan duruyor. Ne olduğunu anlamıyor. Sen de anlatmıyorsun.")
line_first(s["nodes"]["end"], 2, {"father_tender": True}, "Baba o akşam bir havlu getirdi. Nedenini kimseye söylemedi.")
line_first(s["nodes"]["end"], 1, {"c_ran": True}, "Çocuk o akşam bir arabanın arkasından koştu. Onu kimin ıslattığını hiç öğrenmedi.")
prune(N["b3"], {"gift": True}, "every gift path is now either went_home_early or stayed_late")
save("200_tl", s)

# ================================================================ Yanlış Kapı
s = load("yanlis_kapi")
N = s["nodes"]

# chronology: the red light was at three, the delivery is at five
retext(N["y1"], "Eski bir apartman. Zil paneli. Dördüncü kat, daire 9: S. A. Az önce bir kırmızı ışıkta korna çaldın; elin hâlâ direksiyondaymış gibi.",
       "Eski bir apartman. Zil paneli. Dördüncü kat, daire 9: S. A. Öğleden sonra bir kırmızı ışıkta korna çalmıştın; elin hâlâ direksiyondaymış gibi.")

# --- Chain B: she knows him; he owes her pharmacy -------------------------
redirect(N["y_hand"], ["next"], "y_leave", "y_meet")
node(N, "y_meet", type="branch", cases=[{"if": {"y_let_in": True}, "next": "y_debt"}], next="y_known")
node(N, "y_known", type="text", perspective="kurye", art="door_ajar",
     text="Kadın bir an sana bakıyor. “Siz… eczaneye gelen beysiniz.” Defterde adının yanında bir borç olduğunu ikiniz de biliyorsunuz. Kimse söylemiyor.",
     next="y_leave")
node(N, "y_debt", type="card", perspective="kurye", art="door_ajar", speaker="Kadın", pause=2.0,
     text="Kadın seni tanıyor: “Eczanedeki borcunuz… neyse, sonra.” Gözü merdivende; sesi titriyor.",
     left={"label": "“Merdivendeki adam sizinle mi?”", "next": "y_stand", "set": {"y_stayed": True}},
     right={"label": "Başını eğ, in", "next": "y_leave"})
node(N, "y_stand", type="text", perspective="kurye", art="stairwell",
     text="Kadının yüzü cevap veriyor. Merdivenin başında duruyorsun. Adam bir süre yukarı bakıyor, gülümsemesini bozmadan iniyor. Teslimata geç kalıyorsun.",
     next="y_leave")
# he can no longer forget her face (it contradicted the pharmacy link)
retext(N["y_leave"], "Merdivenlerden iniyorsun. Aklında eczane. Kimsenin yüzünü uzun süre hatırlamayacaksın.",
       "Merdivenlerden iniyorsun. Aklında eczane; ve artık eczanedeki o yüz.")
variant_first(N["y_leave"], {"y_stayed": True},
              "Adamın kapıdan çıktığını duyduktan sonra iniyorsun. Teslimata geç kaldın. Aklında eczane; ve artık eczanedeki o yüz.")
variant_before(N["y_leave"], {"y_left_quick": True}, {"y_let_in": True, "y_handed": True},
               "Merdivenlerden iniyorsun. Adamın yanından geçiyorsun; çiçekleri tutuşu hiç değişmemiş. Aklında eczanedeki o yüz.")

# her side: the morning, the market, the man on the stairs
variant_first(N["s_ch"], {"@she_let_him_ahead": True},
              "Yirmi dokuz yaşında. Üç ay önce taşındı.\nBugün markette ıslak bir çocuğa sırasını verdi. Yeni şehir, yeni iş. Eski bir korku.")
# a handed parcel means the door was opened; no contradiction with the peephole
variant_first(N["s_peep"], {"y_let_in": True, "y_handed": True},
              "Delikten bakıyorsun. Kurye. Arkasında, merdiven boşluğunda, çiçek tutan bir el. O eli tanıyorsun. Kapıyı yine de zincirli aralıyorsun; paketini almadan kurye gitmeyecek.")
variant_first(N["s_peep"], {"y_stayed": True},
              "Delikten bakıyorsun. Kurye. Arkasında, merdivende, çiçek tutan bir el. Kapıyı zincirli aralıyorsun; kurye paketi uzatıyor ama merdivenden gözünü ayırmıyor.")
variant_first(N["s_open"], {"y_stayed": True},
              "Zinciri takıp aralıyorsun. Kurye paketini uzatıyor ama gitmiyor; merdivene bakıyor. Sen de bakıyorsun. Çiçek tutan el bir kat aşağıda.")
prune(N["s_peep"], {"y_let_in": True}, "every let-in path is now y_stayed, y_handed or y_left_quick")
unset(N["s1"], "left", "s_peeked")
unset(N["s1"], "right", "s_opened")
redirect(N["s_peep"], ["next"], "s2", "s_knows")
redirect(N["s_open"], ["next"], "s2", "s_knows")
node(N, "s_knows", type="text", perspective="kadin", art="door_inside",
     text="Kuryeyi tanıyorsun: eczaneye gelen adam. İlacını hep son anda alır; defterde adının yanında bir borç.",
     variants=[
         {"if": {"y_left_quick": True}, "text": "Kapının önünde bir paket. Merdivenden inen birinin sırtı; tanıdık bir mont. Eczaneye gelen adam mı?"},
         {"if": {"y_warned": True}, "text": "Kuryeyi tanıyorsun: eczaneye gelen adam. Defterde adının yanında bir borç var. Bugün seni o uyardı."},
     ],
     next="s2")
variant_first(N["s3_found"], {"y_stayed": True},
              "Kapı kapalı. Kilit iki tur. Merdivende iki ayrı ayak sesi vardı; biri indi. Aşağıdan sokak kapısının kapandığını duyuyorsun; gitti mi, bekliyor mu bilmiyorsun.")
redirect(N["s4"], ["next"], "n_ch", "s_morning")
node(N, "s_morning", type="text", perspective="kadin", art="suitcase",
     text="Yarın sabah sekizde eczaneyi açacaksın. Önlüğün sandalyenin üstünde.",
     variants=[
         {"if": {"y_let_in": True, "y_stayed": True}, "text": "Sabah eczaneyi son kez açacaksın. Deftere bakacaksın; merdivenin başında duran kuryenin adının yanında bir borç."},
         {"if": {"y_let_in": True}, "text": "Sabah eczaneyi son kez açacaksın. Kimseye veda etmeyeceksin."},
         {"if": {"y_warned": True}, "text": "Sabah sekizde eczaneyi açacaksın. Defterde, seni uyaran kuryenin adının yanında bir borç var."},
     ],
     next="n_ch")
# the neighbour sees what the courier caused: the man is downstairs now
n1 = N["n1"]
if not any(c["if"] == {"y_stayed": True} for c in n1["cases"]):
    n1["cases"].insert(0, {"if": {"y_stayed": True}, "next": "n_window"})
variant_first(N["n_window"], {"y_stayed": True},
              "Pencereden bakıyorsun. Az önce merdivende ayak sesleri vardı; şimdi apartmanın önünde çiçekli bir adam, yukarı bakıyor.")
unset(N["n_hall"], "right", "n_watched")
unset(N["n_window"], "left", "n_went_down")
unset(N["n_window"], "right", "n_watched")
line_first(N["end"], 0, {"y_stayed": True}, "Kurye o akşam bir merdivenin başında durdu. Teslimata geç kaldı.")
save("yanlis_kapi", s)

# ================================================================= Son Mektup
s = load("son_mektup")
N = s["nodes"]
unset(N["m2"], "right", "m_evening")
unset(N["m3_small"], "left", "m_evening")
unset(N["m5"], "left", "m_hung_up")
unset(N["m5b"], "right", "m_hung_up")
unset(N["k_drawer"], "left", "k_deliver")

# 0.3 bug: k_read is only reached when the letter was sent, so this never showed
prune(N["k_read"], {"m_sent": False}, "unreachable since 0.2: k_route sends m_drawer elsewhere")

# --- what the father knew, and what he only half-knew ----------------------
beat(N["m_night"], {"if": {"@boy_ran_after_the_car": True},
                    "text": "O akşam oğlun “Bir beyaz kamyonet beni ıslattı” demişti. Kamyoneti kimin kullandığını ona hiç söylemedin."})
beat(N["m_night"], {"if": {"@honk_sent_him_away": True, "@boy_ran_after_the_car": False},
                    "text": "Bir korna sesi geliyor aklına; bir kırmızı ışıkta, yıllar önce. Neden hep o akşamla birlikte geldiğini bilmiyorsun."})

# --- Chain B, 22 years later: the receipt ----------------------------------
beat(N["m_night"], {"if": {"@debt_forgiven": True},
                    "text": "Çekmecede yirmi iki yıllık bir eczane yaprağı: “Silindi. —S.” Nedenini hâlâ bilmiyorsun."})
redirect(N["k1"], ["next"], "k_route", "k_receipt")
node(N, "k_receipt", type="text", perspective="kardes", art="drawer",
     text="Faturaların arasında yirmi iki yıllık bir eczane defteri yaprağı: “Borç: 200 TL.” Bir ödeme tarihi yok.",
     variants=[
         {"if": {"@debt_forgiven": True, "@she_had_to_leave": True}, "text": "Yirmi iki yıllık bir eczane yaprağı: “Borç: 200 TL.” Üstü çizilmiş: “Silindi. —S.” Tarih, o akşamın ertesi sabahı. O sabahtan sonra deftere S.’nin el yazısı hiç girmemiş. Altında babanın el yazısı: “Neden?”"},
         {"if": {"@debt_forgiven": True}, "text": "Faturaların arasında yirmi iki yıllık bir eczane defteri yaprağı: “Borç: 200 TL.” Üstü tek çizgiyle çizilmiş. Yanında başka bir el yazısı: “Silindi. —S.” Altında babanın el yazısı: “Neden?”"},
         {"if": {"@debt_paid_next_day": True}, "text": "Faturaların arasında yirmi iki yıllık bir eczane defteri yaprağı: “Borç: 200 TL.” Altında: “Ödendi.” Tarih, o yağmurlu akşamın ertesi günü."},
         {"if": {"@debt_paid_late": True}, "text": "Faturaların arasında yirmi iki yıllık bir eczane defteri yaprağı: “Borç: 200 TL.” Altında: “Ödendi.” Tarih, bir ay sonra."},
     ],
     next="k_route")

# --- Chain C: the towel and the reason behind it ---------------------------
variant_first(N["o_read"], {"m_apology": True, "200_tl:father_tender": True},
              "“O akşam sana bir havlu getirdim ve hiçbir şey söylemedim. O gün bir kadının merdivende korktuğunu görmüştüm. Sana bunu hiç anlatmadım. Özür dilerim.”")
variant_before(N["o_read"], {"m_explain": True}, {"m_explain": True, "@debt_forgiven": True},
               "“O akşam eczaneye borcumuz vardı. Ertesi sabah borç silinmişti; kim sildiyse bana bir şey sormadı. Ben de sana hiçbir şey sormadım. Sormalıydım.”")

# --- Chain E: the cycle ------------------------------------------------------
variant_first(N["o1"], {"200_tl:man_turned": True},
              "Kırmızı ışık. Camın önünde mendil satan bir çocuk camı tıklatıyor. Bir kez. İki kez.")
variant_first(N["o_end"], {"o_turned": True},
              "Eve giden yokuş. Dikiz aynasında bir çocuk, bir sonraki arabanın camına yürüyor.")
variant_first(N["o_end"], {"o_window": True},
              "Eve giden yokuş. İçinde hafif, sıcak bir şey. Bir pencerede ışık var. Senin pencerende değil.")
line_before_default(N["end"], 1, {"o_later": True}, "Oğul sonra arayacaktı.")

# --- the sister's choices now matter at her brother's door -------------------
variant_first(N["k_door"], {"k_read_first": True},
              "Abinin kapısının önündesin. Zarfta ne yazdığını biliyorsun; o bilmiyor. Altından ince bir ışık sızıyor.")
variant_first(N["k_door"], {"k_asked": True},
              "Abinin kapısının önündesin. Geçen ay sorduğunda “Açacağım” demişti. Altından ince bir ışık sızıyor.")
line_first(N["end"], 2, {"k_read_first": True, "k_slid": True}, "Kız kardeş okuduğu bir cümleyi kapının altından itti.")
save("son_mektup", s)
print("narrative 0.4 pass applied")
