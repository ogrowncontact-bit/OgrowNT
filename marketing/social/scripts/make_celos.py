"""Three jealousy videos (es): a chat with deleted drafts, a pick-a-letter quiz
and a late-night profile scroll. All end on the shared card from make_reels_cta.
Usage: SERIF_TTF=... SANS_TTF=... python3 make_celos.py OUTDIR [stills] [1 2 3]"""
import math, os, random, subprocess, sys, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import make_reels_cta as C, soft_music as Q
from PIL import Image, ImageDraw
M, U = C.M, C.U
W, H, FPS = 1080, 1920, 30
BG, INK, ACC, SOFT, WHITE, MUT, TEAL = M.PAPER, M.INK, M.ACCENT, M.ACCENT_SOFT, (255, 255, 255), (140, 110, 118), (43, 107, 111)
KEY = (243, 224, 217)
C.T["es"] = ("Test gratis · toca nuestro nombre", "¿Cómo vives los celos?", "Toca nuestro nombre", "Elige “Test de celos”", "Test gratis · 5 minutos")
sans = lambda s, w=500: C.font(M.SANS, s * 2, w)
serif = lambda s: C.font(M.SERIF, s * 2)
clamp = lambda x: min(1, max(0, x))
smooth = lambda x: clamp(x) ** 2 * (3 - 2 * clamp(x))
def back(x): x = clamp(x); c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2

def layer(w, h, fn):
    im = Image.new("RGBA", (w * 2, h * 2), (0, 0, 0, 0)); fn(ImageDraw.Draw(im)); return im.resize((w, h), Image.LANCZOS)
def text(lines, f, col, lh, w=920, anchor="ls"):
    return layer(w, lh * len(lines) + 30, lambda g: [g.text((w if anchor[0] == "m" else 0, (i + .78) * lh * 2), l, font=f, fill=col, anchor=anchor) for i, l in enumerate(lines)])
def put(im, l, x, y, a=1.0, s=1.0):
    if a <= 0 or s <= 0.02: return
    if s != 1: x += l.width * (1 - s) / 2; y += l.height * (1 - s) / 2; l = l.resize((max(1, int(l.width * s)), max(1, int(l.height * s))), Image.BILINEAR)
    if a < 1: l = l.copy(); l.putalpha(l.getchannel("A").point(lambda v: int(v * a)))
    im.paste(l, (int(x), int(y)), l)
def heart(size, col):
    def d(g):
        pts = [(16 * math.sin(t) ** 3, -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))) for t in np.linspace(0, 2 * math.pi, 160)]
        g.polygon([(size + x * size / 17.5, size * .95 + y * size / 17.5) for x, y in pts], fill=col)
    return layer(size, size, d)
BASE = Image.new("RGB", (W, H), BG); C.banner(BASE, "es")
def base(): return BASE.copy()
def closing(lines, sub=None):
    big, small = text(lines, serif(96), INK, 116), text(sub, sans(48, 500), MUT, 66) if sub else None
    def f(t):
        im = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(im); M.circles(d, 160, 560, 46)
        k = smooth(t / .4); put(im, big, 96, 640 + 40 * (1 - k), k)
        if small: k = smooth((t - .8) / .4); put(im, small, 96, 640 + 116 * len(lines) + 50 + 30 * (1 - k), k)
        return im
    return f

# ---------- 1. the drafts you delete ----------
def bubble(t, me):
    f = sans(50, 500); w = int(f.getlength(t) / 2) + 76; h = 104; fill = ACC if me else WHITE
    def d(g):
        g.rounded_rectangle((0, 0, w * 2 - 1, h * 2 - 1), 80, fill=fill)
        g.rounded_rectangle((w * 2 - 90 if me else 0, h * 2 - 90, w * 2 - 1 if me else 90, h * 2 - 1), 18, fill=fill)
        g.text((w, h), t, font=f, fill=WHITE if me else INK, anchor="mm")
    return layer(w, h, d)
def dots(k):
    def d(g):
        g.rounded_rectangle((0, 0, 339, 183), 80, fill=WHITE)
        for i in range(3): y = 92 - 14 * max(0, math.sin(k * 7 - i * .8)); g.ellipse((88 + i * 66 - 16, y - 16, 88 + i * 66 + 16, y + 16), fill=MUT)
    return layer(170, 92, d)
def video1():
    head = layer(W, 620, lambda g: (
        [g.text((192, y * 2), l, font=serif(80), fill=INK, anchor="ls") for y, l in ((370, "Cuando aparece"), (464, "un nombre nuevo…"))],
        g.ellipse((192, 1030, 322, 1160), fill=TEAL), g.text((257, 1095), "D", font=sans(34, 700), fill=WHITE, anchor="mm"),
        g.text((352, 1088), "Dani", font=sans(40, 700), fill=INK, anchor="ls"), g.text((352, 1146), "en línea", font=sans(28), fill=MUT, anchor="ls"),
        g.line((192, 1200, 1968, 1200), fill=SOFT, width=5)))
    rows = ["qwertyuiop", "asdfghjklñ", "zxcvbnm"]; pos = {}
    for r, row in enumerate(rows):
        for i, ch in enumerate(row): pos[ch] = (40 + (r == 2) * 150 + i * 100, 1330 + r * 128)
    pos["DEL"] = (40 + 850, 1330 + 256)
    keys = base(); keys.paste(head, (0, 0), head); g = ImageDraw.Draw(keys); g.rectangle((0, 1300, W, H), fill=KEY)
    def key(g, ch, on=False):
        x, y = pos[ch]; w = 150 if ch == "DEL" else 90
        g.rounded_rectangle((x, y, x + w, y + 112), 16, fill=ACC if on else WHITE); c = WHITE if on else INK
        if ch == "DEL":
            cx, cy = x + w / 2, y + 56; g.polygon([(cx - 40, cy), (cx - 18, cy - 24), (cx + 36, cy - 24), (cx + 36, cy + 24), (cx - 18, cy + 24)], outline=c, width=4)
            g.line((cx - 2, cy - 10, cx + 18, cy + 10), fill=c, width=5); g.line((cx - 2, cy + 10, cx + 18, cy - 10), fill=c, width=5)
        else: g.text((x + 45, y + 56), ch, font=C.font(M.SANS, 46, 500), fill=c, anchor="mm")
    for ch in pos: key(g, ch)
    g.rounded_rectangle((250, 1714, 830, 1826), 16, fill=WHITE)
    # typing script -> states [(t, text, key)]
    st, snd, t = [(0, "", None)], [], 1.7
    drafts = ["¿Quién es Laura?", "¿Y esa quién es?", "No sabía que venía…"]
    norm = str.maketrans("áéíóú", "aeiou")
    for n, s in enumerate(drafts):
        for i in range(1, len(s) + 1): t += .062; st.append((t, s[:i], s[i - 1].lower().translate(norm))); snd.append((t, "k"))
        st.append((t + .08, s, None)); t += .62
        for i in range(len(s) - 1, -1, -1): t += .03; st.append((t, s[:i], "DEL")); snd.append((t, "d"))
        st.append((t + .06, "", None)); t += .25 if n < 2 else .9
    s = "¡Qué bien!"
    for i in range(1, len(s) + 1): t += .07; st.append((t, s[:i], s[i - 1].lower().translate(norm))); snd.append((t, "k"))
    st.append((t + .08, s, None)); t += .45; st.append((t, "", None)); sent = t
    msgs = [(.1, 0, "¡Al final vino Laura a la cena!"), (sent, 1, "¡Qué bien!"), (sent + 1.9, 0, "Te manda un beso"), (sent + 3.0, 0, "Es mi prima, ¿te acuerdas?")]
    bub = [bubble(x, me) for _, me, x in msgs]; end = sent + 5.0
    f50 = C.font(M.SANS, 48, 500); clos = closing(["Lo que borras", "también habla", "de ti."])
    def frame(t):
        if t >= end: return clos(t - end)
        im = keys.copy(); g = ImageDraw.Draw(im); cur = [x for x in st if x[0] <= t][-1]
        if cur[2] in pos: key(g, cur[2], True)
        g.rounded_rectangle((70, 1180, 880, 1276), 48, fill=WHITE); g.text((112, 1228), cur[1] or "Mensaje", font=f50, fill=INK if cur[1] else (200, 178, 182), anchor="lm")
        if cur[2] or t % 1 < .55: x = 112 + (f50.getlength(cur[1]) + 5 if cur[1] else -6); g.rectangle((x, 1202, x + 4, 1254), fill=ACC)
        g.ellipse((904, 1180, 1000, 1276), fill=ACC if cur[1] else SOFT); g.polygon([(936, 1204), (980, 1228), (936, 1252), (946, 1228)], fill=WHITE)
        y = 640
        for (a, me, x), b in zip(msgs, bub):
            if t >= a: s = back((t - a) / .28); l = b if s == 1 else b.resize((max(1, int(b.width * s)), max(1, int(b.height * s))), Image.BILINEAR); im.paste(l, (984 - l.width if me else 96, y + 104 - l.height), l); y += 104 + 16
        if sent + .8 < t < sent + 1.9 or sent + 2.3 < t < sent + 3.0: d = dots(t); im.paste(d, (96, y), d)
        return im
    snd += [(a, "me" if me else "in") for a, me, _ in msgs] + [(end, "thud")]
    return "es-5-celos-borrador", "story", frame, end, 2.6, snd, [2.9, 8.0, end - .3, end + 1.5]

# ---------- 2. pick a letter ----------
def video2():
    ttl = text(["Tu pareja le da like a", "la foto de su ex."], serif(82), INK, 98); q = text(["¿Qué haces?"], serif(82), ACC, 98)
    pic = scene(1, 760, 620); hr, hb = heart(300, ACC), heart(64, ACC)
    card = layer(824, 860, lambda g: (g.rounded_rectangle((0, 0, 1647, 1719), 60, fill=WHITE), g.ellipse((64, 40, 148, 124), fill=TEAL), g.text((176, 82), "su ex", font=sans(38, 700), fill=INK, anchor="lm")))
    card.paste(pic, (32, 84))
    liked = text(["A tu pareja le gusta esto"], sans(38, 600), INK, 60)
    O = [("A", "Nada. Ni me fijo.", "Te sale confiar"), ("B", "Me duele, pero no digo nada.", "Te lo guardas"), ("C", "Voy a mirar ese perfil.", "Necesitas saber"), ("D", "Se lo pregunto directamente.", "Prefieres hablarlo")]
    def row(l, s, on):
        def d(g):
            g.rounded_rectangle((3, 3, 1773, 261), 60, fill=ACC if on else WHITE, outline=ACC if on else M.LINE, width=5)
            g.ellipse((40, 72, 160, 192), fill=WHITE if on else SOFT); g.text((100, 132), l, font=sans(36, 700), fill=ACC if on else INK, anchor="mm")
            g.text((204, 132), s, font=serif(56) if on else sans(46, 500), fill=WHITE if on else INK, anchor="lm")
        return layer(888, 132, d)
    A, B = [row(l, s, 0) for l, s, _ in O], [row(l, m, 1) for l, _, m in O]
    pick, com = text(["Elige una letra…"], sans(44, 600), MUT, 60), text(["¿Cuál eres? Déjala en comentarios."], sans(44, 600), INK, 60)
    t_in, bar, flip, end = [2.9, 3.7, 4.5, 5.3], (6.0, 8.6), [8.8, 9.9, 11.0, 12.1], 14.6
    def frame(t):
        im = base(); g = ImageDraw.Draw(im); put(im, ttl, 96, 320)
        if t < 2.9:
            k = smooth((t - 2.5) / .35); y = 560 + 60 * k; put(im, card, 128, y, 1 - k); s = back((t - .7) / .3) if t > .7 else 0
            if t > .7: put(im, hr, 390, y + 244, (1 - k) * (1 - smooth((t - 1.5) / .4)), s); put(im, hb, 168, y + 750, 1 - k, s); put(im, liked, 250, y + 752, (1 - k) * smooth((t - .8) / .2))
        k = smooth((t - 2.6) / .3); put(im, q, 96, 516, k)
        for i in range(4):
            y = 680 + i * 154; a = smooth((t - t_in[i]) / .28)
            u = clamp((t - flip[i]) / .36)
            if u in (0, 1): put(im, B[i] if u else A[i], 96 + 60 * (1 - a), y, a)
            else:
                l = A[i] if u < .5 else B[i]; h = max(1, int(132 * abs(math.cos(u * math.pi)))); l = l.resize((888, h), Image.BILINEAR); im.paste(l, (96, y + (132 - h) // 2), l)
        if bar[0] < t < flip[0]:
            put(im, pick, 96, 1312, 1); k = clamp((t - bar[0]) / (bar[1] - bar[0])); g.rounded_rectangle((96, 1396, 984, 1416), 10, fill=SOFT)
            if k < .98: g.rounded_rectangle((96, 1396, 96 + max(20, 888 * (1 - k)), 1416), 10, fill=ACC)
        put(im, com, 96, 1330, smooth((t - flip[3] - .6) / .3)); return im
    snd = [(.7, "heart")] + [(x, "in") for x in t_in] + [(6 + i * .65, "k") for i in range(4)] + [(x + .15, "me") for x in flip]
    return "es-6-celos-like", "question", frame, end, 0, snd, [1.2, 7.0, 13.5]

# ---------- 3. "just one photo" ----------
def scene(seed, w, h):
    """Small flat holiday-photo stand-ins, no people."""
    r = random.Random(seed * 77 + 3); k = seed % 6; S = 2; im = Image.new("RGB", (w * S, h * S)); g = ImageDraw.Draw(im); w, h = w * S, h * S
    sky = [((250, 190, 160), (253, 226, 200)), ((160, 200, 208), (226, 238, 232)), ((70, 60, 98), (190, 120, 130)), ((245, 214, 150), (252, 238, 210)), ((214, 180, 200), (246, 222, 222)), ((238, 150, 120), (250, 214, 170))][k]
    for y in range(h): a = y / h; g.line((0, y, w, y), fill=tuple(int(p + (q - p) * a) for p, q in zip(*sky)))
    x = w * r.uniform(.25, .75); R = w * .13
    if k in (0, 1, 5): g.ellipse((x - R, h * .34 - R, x + R, h * .34 + R), fill=(255, 244, 224))
    if k == 0:
        for c, y0, a in (((196, 120, 120), .62, 1), ((140, 78, 96), .74, 1.7)): g.polygon([(0, h)] + [(X, h * (y0 + .07 * math.sin(X / w * 6 * a + seed))) for X in range(0, w + 9, 8)] + [(w, h)], fill=c)
    elif k == 1: g.polygon([(0, h * .8), (w * .3, h * .38), (w * .52, h * .66), (w * .72, h * .46), (w, h * .8)], fill=(92, 132, 134)); g.rectangle((0, h * .78, w, h), fill=(60, 100, 100))
    elif k == 2:
        for i in range(7): b = w / 7; t = h * r.uniform(.4, .7); g.rectangle((i * b, t, i * b + b, h), fill=(44, 36, 62)); [g.rectangle((i * b + b * u, t + v * h * .09 + h * .04, i * b + b * u + b * .16, t + v * h * .09 + h * .07), fill=(250, 208, 130)) for u in (.2, .6) for v in range(4) if r.random() > .4]
    elif k == 3:
        g.rectangle((0, h * .68, w, h), fill=(190, 130, 90)); g.rounded_rectangle((w * .3, h * .42, w * .64, h * .74), int(w * .07), fill=WHITE); g.arc((w * .56, h * .48, w * .76, h * .66), -90, 90, fill=WHITE, width=int(w * .04))
        for q in (.4, .54): g.line([(w * q + w * .02 * math.sin(i), h * (.36 - i * .03)) for i in range(7)], fill=(255, 250, 240), width=int(w * .015))
    elif k == 4:
        g.polygon([(w * .36, h * .66), (w * .64, h * .66), (w * .58, h * .92), (w * .42, h * .92)], fill=(200, 96, 84))
        for a in (-60, -30, 0, 30, 60): b = math.radians(a - 90); ex, ey = w * .5 + math.cos(b) * h * .42, h * .66 + math.sin(b) * h * .42; n = (-math.sin(b) * w * .06, math.cos(b) * w * .06); mx, my = (w * .5 + ex) / 2, (h * .66 + ey) / 2; g.polygon([(w * .5, h * .66), (mx + n[0], my + n[1]), (ex, ey), (mx - n[0], my - n[1])], fill=(70, 120, 100))
    else:
        g.rectangle((0, h * .6, w, h), fill=(60, 120, 136)); [g.line((w * r.random() * .7, y, w * (.3 + r.random() * .7), y), fill=(150, 196, 200), width=S * 2) for y in range(int(h * .64), h, int(h * .07))]
        g.polygon([(w * .4, h * .58), (w * .4, h * .3), (w * .58, h * .56)], fill=WHITE); g.polygon([(w * .32, h * .6), (w * .66, h * .6), (w * .58, h * .68), (w * .4, h * .68)], fill=(120, 60, 60))
    return im.resize((w // S, h // S), Image.LANCZOS)
def video3():
    TW, G, ROWS = 292, 6, 34; x0, y0, y1 = 96, 700, 1480
    r = random.Random(4); feed = Image.new("RGB", (888, ROWS * (TW + G) + 20), BG); order = []
    tiles = [scene(i, TW, TW) for i in range(24)]
    for i in range(ROWS * 3):
        c = r.choice([j for j in range(24) if j not in order[-6:] and all(j % 6 != o % 6 for o in order[-1:] + order[-3:-2])]); order.append(c); feed.paste(tiles[c], ((i % 3) * (TW + G), i // 3 * (TW + G)))
    ttl = text(["“Solo voy a mirar", "una foto.”"], serif(92), INK, 108)
    hd = layer(888, 110, lambda g: (g.ellipse((0, 10, 180, 190), fill=TEAL), g.text((90, 100), "E", font=sans(42, 700), fill=WHITE, anchor="mm"), g.text((216, 64), "El perfil de su ex", font=sans(42, 700), fill=INK, anchor="lm"), g.text((216, 146), "Publicaciones", font=sans(30), fill=MUT, anchor="lm")))
    smax = (ROWS - 3) * (TW + G); a, b = 1.3, 7.3; tap, like = 8.0, 9.0; end = 11.6
    def off(t): return smax * (1 - (1 - smooth((t - a) / (b - a))) ** 1.25)
    big = scene(12, 824, 670); hw, hs = heart(330, ACC), heart(76, ACC)
    pc = layer(888, 850, lambda g: g.rounded_rectangle((0, 0, 1775, 1699), 50, fill=WHITE)); pc.paste(big, (32, 32))
    l1 = text(["Te gusta esta foto"], sans(44, 700), INK, 60); l2 = text(["Publicada hace 9 años"], sans(36, 500), MUT, 50)
    ups = text(["No. No, no, no."], serif(92), ACC, 108); f_t, f_y = C.font(M.SANS, 56, 700), C.font(M.SERIF, 120)
    clos = closing(["Todo el mundo", "siente celos."], ["Lo interesante es", "qué haces después."])
    def frame(t):
        if t >= end: return clos(t - end)
        im = base(); g = ImageDraw.Draw(im); o = off(t); p = o / smax
        put(im, ttl, 96, 310, 1 - smooth((t - like - .25) / .2)); k = smooth((t - like - .5) / .25); put(im, ups, 96, 340 + 20 * (1 - k), k)
        put(im, hd, 96, 566); mins = 2 * 60 + 14 + int(43 * p); g.text((984, 622), f"{mins // 60:02d}:{mins % 60:02d}", font=f_t, fill=ACC, anchor="rm")
        im.paste(feed.crop((0, int(o), 888, int(o) + y1 - y0)), (x0, y0))
        if t > a - .2:
            yr = str(2026 - int(9 * p + .02)); al = 1 - smooth((t - tap) / .2)
            if al > 0: put(im, YR[yr], 340, 1010, al * smooth((t - a + .2) / .2))
        if t > tap: s = .35 + .65 * smooth((t - tap) / .28); put(im, pc, 96, 690, smooth((t - tap) / .15), s)
        if t > like: put(im, hw, 375, 890, 1 - smooth((t - like - 1.1) / .4), back((t - like) / .28)); put(im, hs, 136, 1424, 1, back((t - like) / .28)); put(im, l1, 236, 1404, smooth((t - like - .1) / .2)); put(im, l2, 236, 1462, smooth((t - like - .1) / .2))
        for t0 in (tap - .25, like - .25, like - .08):
            q = (t - t0) / .3
            if 0 < q < 1: R = 40 + 50 * q; put(im, layer(200, 200, lambda g: g.ellipse((200 - R * 2, 200 - R * 2, 200 + R * 2, 200 + R * 2), outline=ACC, width=14)), 440, 920, 1 - q)
        if t > like + .1 and t < like + .5: im = im.transform(im.size, Image.AFFINE, (1, 0, 9 * math.sin(t * 75) * (1 - (t - like - .1) / .4), 0, 1, 0), fillcolor=BG)
        return im
    YR = {str(y): layer(400, 190, lambda g, y=y: (g.rounded_rectangle((0, 0, 799, 379), 90, fill=(59, 31, 43, 225)), g.text((400, 186), str(y), font=C.font(M.SERIF, 220), fill=WHITE, anchor="mm"))) for y in range(2017, 2027)}
    snd, last = [], None
    for i in range(int(b * FPS)):
        v = int(off(i / FPS) / (TW + G) / 1.5)
        if v != last and i / FPS > a: snd.append((i / FPS, "d"))
        last = v
    snd += [(tap - .2, "in"), (like, "heart"), (like + .5, "thud"), (end, "thud")]
    return "es-7-celos-una-foto", "list", frame, end, 3.0, snd, [.5, 4.2, 9.6, end + 1.8]

MUSIC = {"story": ("guitar", 5), "question": ("celesta", 10), "list": ("piano", 7)}  # one piece per video
def sound(kind, total, cuts, snd, path):
    pcm = Q.compose(total, *MUSIC[kind]); SR = Q.SR; rng = np.random.default_rng(3)
    P = {"me": (520, 980, .09, .5), "in": (760, 430, .09, .45), "thud": (240, 90, .3, .7), "heart": (180, 620, .22, .7)}
    for t, k in snd:
        i = int(t * SR)
        if k in P: a, b, d, v = P[k]; n = int(d * SR); x = np.arange(n) / SR; s = np.sin(2 * np.pi * np.cumsum(np.linspace(a, b, n)) / SR) * np.exp(-x * (38 if d < .2 else 12)) * v
        else: n = int(.03 * SR); x = np.arange(n) / SR; s = (rng.standard_normal(n) * .5 + np.sin(2 * np.pi * (1900 if k == "k" else 1100) * x)) * np.exp(-x * 260) * (.17 if k == "k" else .11)
        s = .3 * s[: len(pcm) - i]; pcm[i:i + len(s)] += s[:, None]
    with wave.open(path, "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(pcm, -1, 1) * 32767).astype(np.int16).tobytes())

def build(v, out, stills):
    name, kind, frame, end, clos, snd, looks = v; body = end + clos; total = body + C.END
    if "sound" in sys.argv:  # new sound only, picture untouched
        f = f"{out}/{name}"; sound(kind, total, None, snd, f + ".wav"); Q.mux(f + ".mp4", f + ".wav", f + ".new.mp4"); os.remove(f + ".wav"); os.replace(f + ".new.mp4", f + ".mp4"); print("ok", name); return
    if stills:
        fs = [frame(t) for t in looks] + [C.end_card("es", 2.0)]; o = Image.new("RGB", (548 * len(fs), 960), WHITE)
        for i, f in enumerate(fs): o.paste(f.resize((540, 960), Image.LANCZOS), (548 * i, 0))
        o.save(f"{out}/{name}.jpg", quality=90); return
    wav, tmp = f"{out}/{name}.wav", f"{out}/{name}.tmp.mp4"; sound(kind, total, [0, end, body], snd, wav)
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-", "-i", wav, "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-af", "loudnorm=I=-18:TP=-2:LRA=11", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", "-movflags", "+faststart", tmp], stdin=subprocess.PIPE)
    for i in range(round(total * FPS)): t = i / FPS; p.stdin.write((frame(t) if t < body else C.end_card("es", t - body)).tobytes())
    p.stdin.close()
    if p.wait(): raise SystemExit("ffmpeg failed: " + name)
    os.remove(wav); os.rename(tmp, f"{out}/{name}.mp4"); print("ok", name, round(total, 1))

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); pick = [a for a in sys.argv[2:] if a.isdigit()] or ["1", "2", "3"]
    for n in pick: build({"1": video1, "2": video2, "3": video3}[n](), out, "stills" in sys.argv)
