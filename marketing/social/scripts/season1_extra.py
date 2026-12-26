"""Season 1 extra reels, one per day (2-15 Jan 2027), three approaches so the feed does not repeat itself:
R = pick a letter (comments), N = count your points (leads into the quiz), V = Lola or Dani? (tag + follow).
Usage: SERIF_TTF=... SANS_TTF=... python3 season1_extra.py OUTDIR [stills] [DAY...]"""
import io, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import make_week as Wk
from PIL import Image, ImageDraw
R = {
 "03": ("espacio", ["Te pide un poco", "de espacio."], "¿Qué haces?", [(0, "Necesito un poco de espacio"), (1, "Vale…")], [("Le escribo al rato.", "Buscas cercanía"), ("Lo respeto y espero.", "Sabes esperar"), ("Pienso que me deja.", "Te pones en lo peor"), ("Pregunto cuánto tiempo.", "Necesitas claridad")]),
 "05": ("regalo", ["Te hace un regalo", "que no te gusta."], "¿Qué haces?", [(0, "¿Te gusta?"), (1, "¡Me encanta!")], [("Se lo digo con cariño.", "Vas de frente"), ("Lo uso una vez, y ya.", "Cuidas sus sentimientos"), ("“¿Tienes el tique?”", "Sinceridad ante todo"), ("Me quedo con el gesto.", "Valoras la intención")]),
 "07": ("mal-dia", ["Tienes un mal día", "y no se da cuenta."], "¿Qué haces?", [(0, "¿Qué tal el día?"), (1, "Bien")], [("Se lo digo.", "Pides lo que necesitas"), ("Espero a que lo note.", "Esperas una señal"), ("Suspiro más fuerte.", "Hablas con pistas"), ("Lo paso a solas.", "Te cuesta pedir ayuda")]),
 "10": ("soluciones", ["Le cuentas un problema", "y te da soluciones."], "¿Qué haces?", [(1, "He tenido un día horrible"), (0, "Haz una lista")], [("Las apunto.", "Vas a lo práctico"), ("“Solo quería contarlo.”", "Pides que te escuche"), ("Dejo de contarlo.", "Te cierras"), ("Pienso: quiere ayudar.", "Ves el cariño")]),
 "13": ("contrasena", ["Te pide la contraseña", "del móvil."], "¿Qué haces?", [(0, "¿Me dejas tu móvil?"), (0, "¿Cuál es la clave?")], [("Se la doy.", "Confías del todo"), ("“¿Para qué la quieres?”", "Necesitas un porqué"), ("No. Es mi espacio.", "Pones límites"), ("Se la doy, pero me molesta.", "Cedes y te lo guardas")]),
}
N = {
 "02": ("confianza", ["Si hacéis 3 de estas,", "hay confianza real."], ["Le robas la sudadera", "Audios de cuatro minutos", "Pide por ti sin preguntar", "Silencio en el coche, y bien", "Sabe qué significa “nada”"], ["Seguís en modo cita", "Ya hay cepillo de dientes", "Pareja de toda la vida"]),
 "06": ("decir", ["Dices “estoy bien”.", "Y no lo estás."], ["Digo “nada” cuando hay algo", "Escribo el mensaje y lo borro", "Cambio de tema con un chiste", "Lo cuento antes a mis amigos", "Lo suelto tres días después"], ["Lo dices claro", "A veces lo insinúas", "Necesitas subtítulos"]),
 "09": ("pistas", ["No es que no te entienda.", "Es que das pistas."], ["Suspiro fuerte", "“Haz lo que quieras”", "Subo una indirecta", "Digo “me da igual”", "Espero a que lo adivine"], ["Pides claro", "Das alguna pista", "Eres una adivinanza"]),
 "12": ("tu-espacio", ["Necesitar espacio", "no es querer menos."], ["Mi lado de la cama es mío", "Un finde sin planes me cura", "Contesto cuando puedo", "Un rato a solas al llegar", "Viajo por mi cuenta, feliz"], ["Pegamento puro", "Cerca, pero con aire", "Tu puerta tiene llave"]),
 "15": ("enamorar", ["Solo haces esto si te", "sigue gustando mucho."], ["Es a quien llamo primero", "Me río de sus chistes malos", "Le guardo el último trozo", "Me gusta oír que ya llega", "Le miro cuando no se da cuenta"], ["Toca una cita", "Ahí sigue la chispa", "Se nota desde aquí"]),
}
V = {
 "04": ("mensajes", ["En toda pareja hay", "una Lola y un Dani."], [("Al contestar mensajes", "En diez segundos", "Mañana, si eso", "hold", "chin"), ("Los audios", "Cuatro minutos", "Un “ok”", "out", "shrug"), ("Si discutís por chat", "Siete mensajes seguidos", "“¿Me llamas?”", "cross", "hips")]),
 "08": ("en-casa", ["Viven juntos. No se", "ponen de acuerdo."], [("El termostato", "Siempre tiene frío", "En manga corta", "cross", "up"), ("La manta", "Se la queda entera", "Ya está dormido", "hips", "front"), ("La nevera", "“Hay de todo”", "“No hay nada”", "out", "shrug")]),
 "11": ("planes", ["Se quieren. Hacer planes", "ya es otra cosa."], [("La maleta", "Tres días antes", "Veinte minutos antes", "hips", "shrug"), ("Elegir una peli", "Cuarenta minutos eligiendo", "Dormido en los créditos", "chin", "front"), ("La hora de salir", "Lista a las ocho", "“Ya casi estoy”", "cross", "up")]),
 "14": ("querer", ["Se quieren igual.", "Lo dicen distinto."], [("Después de discutir", "Hablarlo ya", "Un rato a solas", "out", "down"), ("Para decir “te quiero”", "Lo dice en voz alta", "Te llena el depósito", "up", "smug"), ("Tras un mal día", "Lo cuenta todo", "Pide un abrazo", "out", "out")]),
}
FACE = {("08", 1): ("smug", "sleep"), ("11", 1): ("sus", "sleep"), ("04", 2): ("mad", "nerv"), ("11", 2): ("flat", "nerv"), ("14", 0): ("talk", "sad"), ("14", 1): ("laugh", "happy"), ("14", 2): ("talk", "sad"), ("08", 0): ("nerv", "laugh"), ("11", 0): ("smug", "happy")}
K, C, M = Wk.K, Wk.C, Wk.M
W, H = 1080, 1920
def voice(banner, title, l1, l2):
    C.T["es"] = (banner, title, l1, l2, "Test gratis · 5 minutos"); K.BASE = Image.new("RGB", (W, H), K.BG); C.banner(K.BASE, "es")
def count(day, music):
    name, title, items, res = N[day]; ttl = K.text(title, K.serif(82), K.INK, 98); sub = K.text(["Un punto por cada sí."], K.sans(48, 600), K.ACC, 64)
    def row(s, on):
        def d(g):
            g.rounded_rectangle((3, 3, 1773, 241), 56, fill=K.SOFT if on else K.WHITE, outline=K.ACC if on else M.LINE, width=5); g.rounded_rectangle((44, 66, 156, 178), 28, fill=K.ACC if on else K.WHITE, outline=K.ACC, width=7)
            if on: g.line([(72, 124), (94, 148), (132, 98)], fill=K.WHITE, width=16, joint="curve")
            g.text((204, 122), s, font=K.sans(46, 600 if on else 500), fill=K.INK, anchor="lm")
        assert K.sans(46, 600).getlength(s) < 1540, s; return K.layer(888, 122, d)
    A, B = [row(s, 0) for s in items], [row(s, 1) for s in items]
    def rr(n, s):
        def d(g): g.rounded_rectangle((0, 0, 1775, 299), 60, fill=K.ACC); g.text((70, 150), n, font=K.serif(80), fill=K.WHITE, anchor="lm"); g.text((420, 150), s, font=K.sans(48, 600), fill=K.WHITE, anchor="lm")
        assert K.sans(48, 600).getlength(s) < 1300, s; return K.layer(888, 150, d)
    RR = [rr(n, s) for n, s in zip(("0–1", "2–3", "4–5"), res)]; q = K.text(["¿Cuántos puntos?"], K.serif(82), K.ACC, 98); com = K.text(["Mándaselo a tu pareja y comparad." if day in ("02", "15") else "Escribe tu número en comentarios."], K.sans(44, 600), K.INK, 60)
    ti = [.9 + i * 1.8 for i in range(5)]; tk = [x + .95 for x in ti]; sw = 10.6; end = 15.6
    def frame(t):
        im = K.base(); a = 1 - K.smooth((t - sw) / .3); K.put(im, ttl, 96, 320); K.put(im, sub, 96, 530, a * K.smooth((t - .5) / .3))
        for i in range(5):
            y = 640 + i * 142; k = K.smooth((t - ti[i]) / .28); on = t >= tk[i]; K.put(im, B[i] if on else A[i], 96 + 60 * (1 - k), y, k * a, 1 + .03 * max(0, 1 - (t - tk[i]) / .18) if on else 1)
        K.put(im, q, 96, 540, 1 - a)
        for i in range(3): k = K.smooth((t - sw - .4 - i * .7) / .3); K.put(im, RR[i], 96, 690 + i * 178 + 40 * (1 - k), k)
        K.put(im, com, 96, 1260, K.smooth((t - sw - 2.8) / .3)); return im
    snd = [(x, "in") for x in ti] + [(x, "k") for x in tk] + [(sw + .4 + i * .7, "me") for i in range(3)]
    K.MUSIC["x"] = music; return f"s1-{day}-puntos-{name}", "x", frame, end, 0, snd, [.9, 7.0, 14.6]
def versus(day, music):
    import season1 as Z
    name, title, rounds = V[day]; ttl = K.text(title, K.serif(82), K.INK, 98); cards = []
    for i, (topic, a, b, pa, pb) in enumerate(rounds):
        fa, fb = FACE.get((day, i), ("happy", "smug")); pb = "front" if pb == "smug" else pb
        im = Image.new("RGB", (W * 2, 1000 * 2), K.BG); d = ImageDraw.Draw(im)
        d.text((96 * 2, 70 * 2), topic, font=K.sans(54, 700), fill=K.ACC, anchor="ls")
        for x, col, who, s in ((60, K.ACC, "Lola", a), (556, K.TEAL, "Dani", b)):
            d.rounded_rectangle((x * 2, 110 * 2, (x + 464) * 2, 930 * 2), 80, fill=col); f = K.serif(60); ls = Wk.wrap(d, s, f, 404 * 2); assert len(ls) <= 3, s
            d.text(((x + 32) * 2, 176 * 2), who, font=K.sans(36, 700), fill=K.WHITE, anchor="ls")
            for j, l in enumerate(ls): d.text(((x + 32) * 2, (250 + j * 68) * 2), l, font=f, fill=K.WHITE, anchor="ls")
        svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1000" width="1080" height="1000">{Z.rc(90, 420, 404, 510, 180, Z.SOFT)}{Z.rc(586, 420, 404, 510, 180, Z.SOFT)}{Z.at(292, 915, 1, Z.L(0, fa, pa, s=1.08))}{Z.at(788, 915, 1, Z.D(0, fb, pb, s=1.02))}</svg>'
        l = Image.open(io.BytesIO(Z.cairosvg.svg2png(svg.encode(), scale=2))).convert("RGBA"); im.paste(l, (0, 0), l); cards.append(im.resize((W, 1000), Image.LANCZOS))
    clos = K.closing(["¿Quién eres tú?"], ["Mándaselo a tu pareja", "y que elija también."]); D0, T0 = 3.6, .9; end = T0 + D0 * 3
    def frame(t):
        if t >= end: return clos(t - end)
        im = K.base(); K.put(im, ttl, 96, 300)
        if t >= T0 - .3:
            i = min(2, max(0, int((t - T0) / D0))); u = K.smooth((t - T0 - i * D0 + (.3 if i == 0 else 0)) / .32); prev = cards[i - 1] if i else None
            if prev and u < 1: im.paste(prev, (int(-W * u), 530))
            im.paste(cards[i], (int(W * (1 - u)), 530))
        return im
    snd = [(T0 + i * D0, "in") for i in range(3)] + [(end, "thud")]; K.MUSIC["x"] = music
    return f"s1-{day}-lola-o-dani-{name}", "x", frame, end, 3.0, snd, [2.5, 6.3, 10.2, end + 2]
if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); days = [a for a in sys.argv[2:] if a.isdigit()] or [f"{d:02d}" for d in range(2, 16)]; st = ("celesta", "guitar", "piano")
    for d in days:
        mu = (st[int(d) % 3], 100 + int(d) * 7)
        if d in R:
            voice("Test gratis · toca nuestro nombre", "¿Cuál es tu patrón de amor?", "Toca nuestro nombre", "Abre el enlace del perfil"); n, title, ask, chat, opts = R[d]; v = Wk.reel((f"s1-{d}-letra-{n}", title, ask, chat, opts, mu))
        elif d in N: voice("Test gratis · toca nuestro nombre", "¿Y tú, cómo amas?", "Toca nuestro nombre", "Haz el test del enlace"); v = count(d, mu)
        else: voice("Lola y Dani · síguenos", "Una historia nueva cada día", "Toca nuestro nombre", "Síguenos y haz el test"); v = versus(d, mu)
        K.build(v, out, "stills" in sys.argv)
