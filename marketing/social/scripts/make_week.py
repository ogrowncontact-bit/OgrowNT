"""One week of Spanish feed content: carousels, single images, pick-a-letter reels.
Usage: SERIF_TTF=... SANS_TTF=... python3 make_week.py OUTDIR [images] [reels [stills]]"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import make_celos as K, soft_music as Q
from PIL import Image, ImageDraw
C, M = K.C, K.M
W, H = 1080, 1350
PAPER, INK, ACC, SOFT, WHITE, TEAL, PLUM, MUT = K.BG, K.INK, K.ACC, K.SOFT, (255, 255, 255), K.TEAL, (59, 31, 43), K.MUT
SKIN = {"paper": (PAPER, INK, ACC, SOFT), "coral": (ACC, WHITE, WHITE, (228, 112, 120)), "plum": (PLUM, (251, 239, 234), (240, 150, 150), (92, 54, 70)), "teal": (TEAL, WHITE, (250, 214, 190), (72, 134, 136)), "rose": (SOFT, INK, ACC, (251, 226, 221))}
S = 2
def wrap(d, t, f, mw):
    out = []
    for part in t.split("\n"):
        cur = ""
        for w in part.split():
            x = (cur + " " + w).strip()
            if d.textlength(x, font=f) <= mw: cur = x
            else: out.append(cur); cur = w
        out.append(cur)
    return out
def fit(d, t, mw, mh, big=128, small=36):
    for s in range(big, small, -4):
        f = K.serif(s); ls = wrap(d, t, f, mw * S)
        if len(ls) * s * 1.16 <= mh and all(d.textlength(l, font=f) <= mw * S for l in ls): return f, ls, s * 1.16
    raise SystemExit("does not fit: " + t)
def block(d, t, x, y0, mh, col, big=128, mw=888, valign="mid"):
    f, ls, lh = fit(d, t, mw, mh, big); y = y0 + ((mh - len(ls) * lh) / 2 if valign == "mid" else 0)
    for i, l in enumerate(ls): d.text((x * S, (y + (i + .78) * lh) * S), l, font=f, fill=col, anchor="ls")
    return y + len(ls) * lh
def new(skin): im = Image.new("RGB", (W * S, H * S), SKIN[skin][0]); return im, ImageDraw.Draw(im)
def done(im): return im.resize((W, H), Image.LANCZOS)
def rings(d, cx, cy, r, line, fill, w=9):
    d.ellipse([(cx - r * .1) * S, (cy - r) * S, (cx + r * 1.9) * S, (cy + r) * S], fill=fill); d.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], outline=line, width=w * S)
def foot(d, col, t="INNER"): d.text((96 * S, 1262 * S), t, font=K.sans(30, 700), fill=col, anchor="ls")

def cover(skin, label, title, more="Desliza"):
    bg, ink, acc, soft = SKIN[skin]; im, d = new(skin); rings(d, 800, 1075, 205, acc, soft, 11)
    d.text((96 * S, 150 * S), label, font=K.sans(34, 700), fill=acc, anchor="ls"); block(d, title, 96, 200, 620, ink, 136, valign="top")
    foot(d, ink); f = K.sans(38, 700); x = 96; d.text((x * S, 1180 * S), more, font=f, fill=ink, anchor="ls"); C.arrow(d, x * S + f.getlength(more) + 40, 1167 * S, x * S + f.getlength(more) + 190, 1167 * S, 14, acc); return done(im)
def duo(l1, t1, l2, t2, n, skin="coral"):
    im, d = new("paper"); bg, ink, acc, soft = SKIN[skin]; d.rectangle((0, 675 * S, W * S, H * S), fill=bg)
    d.text((96 * S, 130 * S), l1, font=K.sans(36, 700), fill=ACC, anchor="ls"); block(d, t1, 96, 170, 440, INK, 116)
    d.text((96 * S, 790 * S), l2, font=K.sans(36, 700), fill=acc, anchor="ls"); block(d, t2, 96, 825, 370, ink, 116)
    d.text((984 * S, 130 * S), n, font=K.sans(32, 600), fill=MUT, anchor="rs"); return done(im)
def one(skin, big, small, n):
    bg, ink, acc, soft = SKIN[skin]; im, d = new(skin); rings(d, 170, 200, 62, acc, soft, 6)
    d.text((984 * S, 130 * S), n, font=K.sans(32, 600), fill=ink, anchor="rs"); y = block(d, big, 96, 330, 560, ink, 124, valign="top")
    if small:
        f = K.sans(48, 500)
        for i, l in enumerate(wrap(d, small, f, 888 * S)): d.text((96 * S, (y + 80 + i * 66) * S), l, font=f, fill=acc if skin != "paper" else M.SOFT, anchor="ls")
    foot(d, ink); return done(im)
def last(title, act, test):
    im, d = new("paper"); rings(d, 196, 230, 100, ACC, SOFT); y = block(d, title, 96, 400, 420, INK, 116, valign="top")
    f = K.sans(46, 600)
    for i, l in enumerate(wrap(d, act, f, 888 * S)): d.text((96 * S, (y + 70 + i * 64) * S), l, font=f, fill=M.SOFT, anchor="ls")
    f = K.sans(44, 700); w = f.getlength(test) + 110 * S; d.rounded_rectangle((96 * S, 1030 * S, 96 * S + w, 1146 * S), 58 * S, fill=ACC); d.text((96 * S + w / 2, 1088 * S), test, font=f, fill=WHITE, anchor="mm")
    d.text((96 * S, 1205 * S), "Enlace en el perfil · 5 minutos", font=K.sans(34), fill=MUT, anchor="ls"); return done(im)
def quote(skin, t, small=None, mark=True):
    bg, ink, acc, soft = SKIN[skin]; im, d = new(skin); rings(d, 800, 1180, 240, acc, soft, 11)
    y = block(d, t, 96, 140, 700, ink, 148, valign="top")
    if small: d.text((96 * S, (y + 70) * S), small, font=K.sans(46, 600), fill=acc, anchor="ls")
    foot(d, ink); return done(im)
def typing():
    im, d = new("plum"); f = K.sans(40, 600); d.ellipse((96 * S, 130 * S, 176 * S, 210 * S), fill=TEAL); d.text((136 * S, 170 * S), "D", font=K.sans(38, 700), fill=WHITE, anchor="mm")
    d.text((200 * S, 184 * S), "Dani", font=f, fill=WHITE, anchor="ls")
    for i, (t, a) in enumerate((("escribiendo…", 1), ("en línea", .7), ("escribiendo…", 1), ("últ. vez hoy a las 23:41", .55))):
        y = 290 + i * 128; g = K.sans(46, 600); w = g.getlength(t) + 90 * S; c = tuple(int(p + (q - p) * a) for p, q in zip(PLUM, (251, 239, 234))); d.rounded_rectangle((96 * S, y * S, 96 * S + w, (y + 100) * S), 50 * S, fill=(92, 54, 70)); d.text((96 * S + 45 * S, (y + 50) * S), t, font=g, fill=c, anchor="lm")
    block(d, "El mensaje que nunca llegó.", 96, 850, 330, (251, 239, 234), 120); foot(d, (240, 150, 150)); return done(im)

def pairs(l1, l2, items, skin): return [duo(l1, a, l2, b, f"{i + 1}/{len(items)}", skin) for i, (a, b) in enumerate(items)]
def singles(items, skins): return [one(skins[i % len(skins)], a, b, f"{i + 1}/{len(items)}") for i, (a, b) in enumerate(items)]
LOVE, CEL = "Test gratis: ¿cómo amas?", "Test de celos gratis"
def carousels():
    yield "c1-lo-que-dices", [cover("coral", "PAREJA · TRADUCTOR", "Lo que dices y lo que quieres decir")] + pairs("LO QUE DICES", "LO QUE QUIERES DECIR", [("“Haz lo que quieras.”", "“Me gustaría que te quedaras.”"), ("“No pasa nada.”", "“Pasa algo y no sé cómo decirlo.”"), ("“Ya veo que estás a lo tuyo.”", "“¿Tienes un rato para mí?”"), ("“¿Y esa quién es?”", "“Necesito sentir que te importo.”")], "coral") + [last("¿Cuál has dicho esta semana?", "Pon el número en comentarios.", LOVE)]
    yield "c2-celos-sin-pelea", [cover("plum", "CELOS", "4 formas de decirlo sin acabar en pelea")] + pairs("EN VEZ DE", "PRUEBA CON", [("“¿Quién es esta vez?”", "“Me ha entrado inseguridad. ¿Me cuentas?”"), ("“Siempre haces lo mismo.”", "“Esto de hoy me ha dolido.”"), ("“Enséñame el móvil.”", "“Necesito calma. ¿Hablamos?”"), ("Tres horas de silencio.", "“Dame un rato y luego lo hablamos.”")], "plum") + [last("Guárdalo para la próxima.", "Y mándaselo a quien lo necesite, con cariño.", CEL)]
    yield "c3-reyes", [cover("teal", "REYES · IDEAS SIN ENVOLVER", "Qué regalarle según cómo ama")] + pairs("SI TU PAREJA", "REGÁLALE", [("Necesita su espacio", "Una tarde libre, sin preguntas."), ("Se entrega del todo", "Una carta escrita a mano."), ("Tarda en abrirse", "Un plan tranquilo, solo de dos."), ("Necesita oírlo", "Un “te quiero” sin venir a cuento.")], "teal") + [last("¿Y a ti, qué te regalarían?", "Etiqueta a tu Rey Mago. Que tome nota.", LOVE)]
    yield "c4-preguntas", [cover("rose", "PARA ESTA NOCHE", "5 preguntas para hacerle a tu pareja")] + singles([("¿Qué gesto mío te alegra el día?", None), ("¿Cuándo me sentiste más cerca este año?", None), ("¿Qué te cuesta pedirme?", None), ("¿Qué tenemos que repetir en 2027?", None), ("¿Qué no hemos hablado todavía?", "Esta, con calma y sin móvil.")], ["paper", "coral", "teal", "rose", "plum"]) + [last("Guárdalas para la cena.", "¿Cuál te da más miedo hacer? Dinos el número.", LOVE)]
    yield "c5-lo-que-oye", [cover("plum", "MALENTENDIDOS", "Lo que dices y lo que oye tu pareja")] + pairs("TÚ DICES", "TU PAREJA OYE", [("“Luego hablamos.”", "“Prepárate.”"), ("“Necesito espacio.”", "“Te estoy dejando.”"), ("“Da igual.”", "“Ya no me importa.”"), ("“¿Has cenado ya?”", "“Has cenado sin mí.”")], "teal") + [last("¿Os suena?", "Etiqueta a quien oye siempre la segunda parte.", LOVE)]
    yield "c6-propositos", [cover("coral", "2027", "4 propósitos de pareja que no son ir al gimnasio")] + singles([("Preguntar antes de suponer.", "“¿Te pasa algo conmigo?” ahorra tres días."), ("Decirlo el mismo día.", "Lo que se guarda en enero sale en agosto."), ("Cenar sin móvil.", "Una vez por semana ya cuenta."), ("Pedir sin indirectas.", "Suspirar fuerte no es pedir.")], ["paper", "teal", "rose", "plum"]) + [last("¿Con cuál empezáis?", "Mándaselo a tu pareja y elegid uno.", LOVE)]
    yield "c7-te-quiero", [cover("rose", "SIN DECIRLO", "4 formas de decir “te quiero” sin decirlo")] + singles([("“Avisa cuando llegues.”", "Traducción: te quiero."), ("“Te he guardado el último trozo.”", "Traducción: te quiero mucho."), ("“Coge una chaqueta.”", "Traducción: te quiero y va a refrescar."), ("“He visto esto y me he acordado de ti.”", "Traducción: te quiero a todas horas.")], ["paper", "coral", "teal", "plum"]) + [last("¿Cuál es la tuya?", "Escríbela en comentarios. Las leemos todas.", LOVE)]
def images():
    yield "i1-memoria", quote("coral", "No son celos. Es buena memoria.")
    yield "i2-estoy-bien", quote("paper", "“Estoy bien” tiene 47 significados.", "Hoy toca el 12.")
    yield "i3-haz-lo-que-quieras", quote("teal", "“Haz lo que quieras” no es un permiso.")
    yield "i4-que-cenamos", quote("rose", "Amor es preguntar “¿qué cenamos?” y decir que no a todo.")
    yield "i5-escribiendo", typing()
    yield "i6-me-gustaria", quote("coral", "En 2027, menos “da igual” y más “me gustaría”.")
    yield "i7-primer-mensaje", quote("teal", "¿Para quién fue tu primer mensaje del año?", "Sin nombres. O con ellos.")

# ---------- reels: chat card, four options, flip to meaning ----------
R = [("es-8-visto", ["Te deja en visto", "desde hace 3 horas."], "¿Qué haces?", [(1, "¿Cenamos hoy?"), (2, "Visto a las 18:42")], [("Nada. Ya contestará.", "Das espacio"), ("Miro si está en línea.", "Buscas señales"), ("Escribo “?”", "Necesitas respuesta"), ("Yo también tardaré.", "Te proteges")], ("celesta", 53)),
     ("es-9-tenemos-que-hablar", ["Te escribe: “tenemos", "que hablar”."], "¿Qué haces?", [(0, "Tenemos que hablar"), (0, "Luego te cuento")], [("Pregunto: “¿de qué?”", "Vas de frente"), ("Repaso todo lo que hice.", "Te culpas rápido"), ("Preparo mi defensa.", "Te proteges"), ("Espero sin agobiarme.", "Te sale confiar")], ("guitar", 56)),
     ("es-10-despues-de-discutir", ["Acabáis de tener una", "discusión fuerte."], "¿Qué necesitas?", [(1, "Estoy bien"), (0, "Yo también")], [("Hablarlo ya.", "Buscas cercanía"), ("Un rato a solas.", "Necesitas espacio"), ("Un abrazo, sin palabras.", "Hablas con gestos"), ("Que dé el primer paso.", "Necesitas una señal")], ("piano", 59)),
     ("es-11-nochevieja", ["Nochevieja. Quiere", "salir. Tú, sofá."], "¿Qué haces?", [(0, "¿Salimos esta noche?"), (1, "¿Y si… sofá y manta?")], [("Salgo, por no fallarle.", "Cedes rápido"), ("Cada cual a su plan.", "Valoras tu espacio"), ("Cena en casa y luego salir.", "Buscas acuerdos"), ("Digo “me da igual”. Mentira.", "Te lo guardas")], ("guitar", 62)),
     ("es-12-te-quiero", ["Te dice “te quiero”", "por primera vez."], "¿Qué haces?", [(0, "Oye"), (0, "Te quiero")], [("“Yo también”, sin dudar.", "Te entregas"), ("Me entra la risa nerviosa.", "Te cuesta decirlo"), ("Pido un poco de tiempo.", "Vas a tu ritmo"), ("Respondo con un beso.", "Quieres con gestos")], ("piano", 65))]
def reel(r):
    name, title, ask, chat, opts, music = r; ttl, q = K.text(title, K.serif(82), INK, 98), K.text([ask], K.serif(82), ACC, 98)
    b = [K.bubble(t, me == 1) if me < 2 else K.text([t], K.sans(36, 500), MUT, 50, 400) for me, t in chat]
    def row(l, s, on):
        def d(g):
            g.rounded_rectangle((3, 3, 1773, 261), 60, fill=ACC if on else WHITE, outline=ACC if on else M.LINE, width=5); g.ellipse((40, 72, 160, 192), fill=WHITE if on else SOFT)
            g.text((100, 132), l, font=K.sans(36, 700), fill=ACC if on else INK, anchor="mm"); g.text((204, 132), s, font=K.serif(56) if on else K.sans(46, 500), fill=WHITE if on else INK, anchor="lm")
        return K.layer(888, 132, d)
    A, B = [row("ABCD"[i], o[0], 0) for i, o in enumerate(opts)], [row("ABCD"[i], o[1], 1) for i, o in enumerate(opts)]
    pick, com = K.text(["Elige una letra…"], K.sans(44, 600), MUT, 60), K.text(["¿Cuál eres? Déjala en comentarios."], K.sans(44, 600), INK, 60)
    ti, bar, flip, end = [2.9, 3.7, 4.5, 5.3], (6.0, 8.6), [8.8, 9.9, 11.0, 12.1], 14.6; tb = (.35, 1.25)
    def frame(t):
        im = K.base(); g = ImageDraw.Draw(im); K.put(im, ttl, 96, 320); k = K.smooth((t - 2.5) / .35)
        if k < 1:
            y = 640 + 60 * k
            for (me, _), l, t0 in zip(chat, b, tb):
                if t >= t0: K.put(im, l, 984 - l.width if me == 1 else (984 - l.width + 60 if me == 2 else 96), y, 1 - k, K.back((t - t0) / .28))
                y += 128
        K.put(im, q, 96, 516, K.smooth((t - 2.6) / .3))
        for i in range(4):
            y = 680 + i * 154; a = K.smooth((t - ti[i]) / .28); u = K.clamp((t - flip[i]) / .36)
            if u in (0, 1): K.put(im, B[i] if u else A[i], 96 + 60 * (1 - a), y, a)
            else: l = A[i] if u < .5 else B[i]; h = max(1, int(132 * abs(math.cos(u * math.pi)))); l = l.resize((888, h), Image.BILINEAR); im.paste(l, (96, y + (132 - h) // 2), l)
        if bar[0] < t < flip[0]:
            K.put(im, pick, 96, 1312); k = K.clamp((t - bar[0]) / (bar[1] - bar[0])); g.rounded_rectangle((96, 1396, 984, 1416), 10, fill=SOFT)
            if k < .98: g.rounded_rectangle((96, 1396, 96 + max(20, 888 * (1 - k)), 1416), 10, fill=ACC)
        K.put(im, com, 96, 1330, K.smooth((t - flip[3] - .6) / .3)); return im
    snd = [(x, "me" if c[0] == 1 else "in") for x, c in zip(tb, chat)] + [(x, "in") for x in ti] + [(6 + i * .65, "k") for i in range(4)] + [(x + .15, "me") for x in flip]
    K.MUSIC["week"] = music; return name, "week", frame, end, 0, snd, [1.9, 5.8, 13.5]

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    if "images" in sys.argv:
        for n, sl in carousels():
            os.makedirs(f"{out}/{n}", exist_ok=True); [s.save(f"{out}/{n}/{i:02d}.jpg", quality=93) for i, s in enumerate(sl, 1)]
        for n, im in images(): im.save(f"{out}/{n}.jpg", quality=93)
    if "reels" in sys.argv:
        C.T["es"] = ("Test gratis · toca nuestro nombre", "¿Cuál es tu patrón de amor?", "Toca nuestro nombre", "Abre el enlace del perfil", "Test gratis · 5 minutos")
        for r in R: K.build(reel(r), out, "stills" in sys.argv)
