"""Vertical Pinterest pins (1080x1620) holding a whole carousel's text on one image.
Usage: SERIF_TTF=... SANS_TTF=... python3 make_pins.py OUTDIR"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import make_week as Y
from PIL import Image, ImageDraw
K, S = Y.K, 2; W, H = 1080, 1620
P = [("p1-lo-que-dices", "coral", "Lo que dices y lo que quieres decir", [("“Haz lo que quieras.”", "“Me gustaría que te quedaras.”"), ("“No pasa nada.”", "“Pasa algo y no sé cómo decirlo.”"), ("“Ya veo que estás a lo tuyo.”", "“¿Tienes un rato para mí?”"), ("“¿Y esa quién es?”", "“Necesito sentir que te importo.”")], Y.LOVE),
     ("p2-celos-sin-pelea", "plum", "Celos: 4 formas de decirlo sin acabar en pelea", [("En vez de “¿Quién es esta vez?”", "“Me ha entrado inseguridad. ¿Me cuentas?”"), ("En vez de “Siempre haces lo mismo.”", "“Esto de hoy me ha dolido.”"), ("En vez de “Enséñame el móvil.”", "“Necesito calma. ¿Hablamos?”"), ("En vez de tres horas de silencio", "“Dame un rato y luego lo hablamos.”")], Y.CEL),
     ("p3-reyes", "teal", "Reyes: qué regalarle según cómo ama", [("Si necesita su espacio", "Una tarde libre, sin preguntas."), ("Si se entrega del todo", "Una carta escrita a mano."), ("Si tarda en abrirse", "Un plan tranquilo, solo de dos."), ("Si necesita oírlo", "Un “te quiero” sin venir a cuento.")], Y.LOVE),
     ("p4-preguntas", "rose", "5 preguntas para hacerle a tu pareja", [("1", "¿Qué gesto mío te alegra el día?"), ("2", "¿Cuándo me sentiste más cerca este año?"), ("3", "¿Qué te cuesta pedirme?"), ("4", "¿Qué tenemos que repetir en 2027?"), ("5", "¿Qué no hemos hablado todavía?")], Y.LOVE),
     ("p5-lo-que-oye", "plum", "Lo que dices y lo que oye tu pareja", [("“Luego hablamos.”", "“Prepárate.”"), ("“Necesito espacio.”", "“Te estoy dejando.”"), ("“Da igual.”", "“Ya no me importa.”"), ("“¿Has cenado ya?”", "“Has cenado sin mí.”")], Y.LOVE),
     ("p6-propositos", "coral", "4 propósitos de pareja que no son ir al gimnasio", [("“¿Te pasa algo conmigo?” ahorra tres días.", "Preguntar antes de suponer."), ("Lo que se guarda en enero sale en agosto.", "Decirlo el mismo día."), ("Una vez por semana ya cuenta.", "Cenar sin móvil."), ("Suspirar fuerte no es pedir.", "Pedir sin indirectas.")], Y.LOVE),
     ("p7-te-quiero", "rose", "4 formas de decir “te quiero” sin decirlo", [("Traducción: te quiero.", "“Avisa cuando llegues.”"), ("Traducción: te quiero mucho.", "“Te he guardado el último trozo.”"), ("Traducción: te quiero y va a refrescar.", "“Coge una chaqueta.”"), ("Traducción: te quiero a todas horas.", "“He visto esto y me he acordado de ti.”")], Y.LOVE)]
def pin(skin, title, rows, test):
    bg, ink, acc, soft = Y.SKIN[skin]; im = Image.new("RGB", (W * S, H * S), bg); d = ImageDraw.Draw(im)
    Y.block(d, title, 72, 70, 320, ink, 104, 936, "mid"); n = len(rows); top, bot, gap = 430, 1450, 18; h = (bot - top - gap * (n - 1)) / n
    for i, (a, b) in enumerate(rows):
        y = top + i * (h + gap); d.rounded_rectangle((72 * S, y * S, 1008 * S, (y + h) * S), 36 * S, fill=Y.WHITE)
        num = len(a) == 1
        if num: d.ellipse((104 * S, (y + h / 2 - 40) * S, 184 * S, (y + h / 2 + 40) * S), fill=Y.ACC); d.text((144 * S, (y + h / 2) * S), a, font=K.sans(42, 700), fill=Y.WHITE, anchor="mm"); Y.block(d, b, 214, y + 12, h - 24, Y.INK, 54, 764)
        else: d.text((112 * S, (y + 62) * S), a, font=K.sans(34, 600), fill=Y.ACC, anchor="ls"); Y.block(d, b, 112, y + 78, h - 96, Y.INK, 58, 860)
    d.text((72 * S, 1545 * S), "INNER", font=K.sans(34, 700), fill=ink, anchor="ls"); f = K.sans(36, 700); w = f.getlength(test) + 90 * S; x = 1008 * S - w
    d.rounded_rectangle((x, 1490 * S, 1008 * S, 1576 * S), 43 * S, fill=ink); d.text((x + w / 2, 1533 * S), test, font=f, fill=bg, anchor="mm"); return im.resize((W, H), Image.LANCZOS)
if __name__ == "__main__":
    os.makedirs(sys.argv[1], exist_ok=True)
    for n, *a in P: pin(*a).save(f"{sys.argv[1]}/{n}.jpg", quality=93)
