"""Two single-image pins a day for season 1 (2:3, with the quiz invitation) and the Pinterest bulk CSV.
Usage: SERIF_TTF=... SANS_TTF=... python3 season1_pins.py OUTDIR"""
import csv, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import season1 as Z
from PIL import Image, ImageDraw
K, Y, S = Z.K, Z.Y, 2
RAW = "https://raw.githubusercontent.com/ogrowncontact-bit/OgrowNT/main/marketing/social/temporada-1/pins/"
# day: ((frame, title, description), (frame, title, description))
T = {
"02": ((2, "“Todo bien.” Con punto final", "Hay un “todo bien” que da miedo. ¿Tu pareja también dice que no le pasa nada?"), (1, "Cuando dice “nada, nada”", "Llevar dos horas pensándolo y decir “nada”. Comunicación en pareja, versión real.")),
"03": ((0, "Gestos de amor que no se dicen: el café hecho", "Hay quien dice “te quiero” con una taza. ¿Cómo lo demuestra tu pareja?"), (3, "Te deja el último trozo: eso es amor", "Pequeños gestos de amor en pareja que dicen mucho más que una frase.")),
"04": ((2, "“Ok.” con punto: qué significa de verdad", "Un punto lo cambia todo en los mensajes de pareja. ¿Tú qué escribes?"), (4, "Si te contesta “K”", "Mensajes de pareja y malentendidos. ¿Cuál te da más miedo?")),
"05": ((0, "Lo que toda pareja pide a los Reyes", "Un día sin decidir qué cenamos. ¿Y tú, qué pedirías?"), (2, "Regalo ideal para parejas cansadas: una siesta", "Sin alarma y sin culpa. Humor de pareja para la noche de Reyes.")),
"06": ((0, "Cuando tu pareja dice “elige tú”", "Lo que se dice y lo que se piensa en pareja. ¿Te suena?"), (1, "“No tengo hambre” y otras mentiras de pareja", "Comeré de lo tuyo. Todos hemos salido con alguien así.")),
"07": ((0, "Una fecha de pareja que nadie celebra", "El día que dejasteis de decir “da igual”. Aniversarios que sí importan."), (3, "La primera pelea que acabó en risa", "Fechas de pareja que habría que apuntar en el calendario.")),
"08": ((0, "Cuando la suegra viene “solo un finde”", "Humor de pareja y familia. ¿Cuánto duró la última visita?"), (2, "Señales de que la visita se queda", "Una olla enorme, por si no tenéis. Vida en pareja con familia incluida.")),
"09": ((0, "Tareas de casa en pareja: orgullo máximo", "“Hoy he puesto la lavadora.” ¿Quién hace más en tu casa?"), (4, "Dar las gracias también es querer", "Lo que hace tu pareja y nadie ve merece un gracias.")),
"10": ((3, "Lo que descubres en un domingo sin wifi", "Resulta que tu pareja es graciosa. Planes en pareja sin pantallas."), (1, "Un domingo sin wifi en pareja", "Reiniciar el router dos veces, por si acaso. ¿Cuánto aguantaríais?")),
"11": ((1, "Cosas de casa que “se hacen solas”", "El regalo de tu madre lo envuelve el aire. Carga mental en pareja, con humor."), (0, "El papel higiénico no aparece solo", "Tareas invisibles en pareja. Etiqueta a quien las hace de verdad.")),
"12": ((0, "Crees que ya no te quiere. Y está pensando esto", "Preguntar cansa menos que adivinar. Inseguridad en pareja, explicada con humor."), (3, "Crees que ni te ha mirado", "Lo que imaginas y lo que piensa tu pareja casi nunca coinciden.")),
"13": ((0, "Celos del móvil: ¿te pasa?", "Los celos pequeños también se hablan. ¿Cuál es el tuyo?"), (1, "Celos de su serie favorita", "La ha visto sin ti. Celos en pareja que nadie admite.")),
"14": ((2, "“No estoy gritando”: montar un mueble en pareja", "La prueba definitiva para cualquier pareja. ¿Qué frase dices tú?"), (3, "“Déjame a mí”: tres palabras peligrosas", "Humor de pareja para quien tiene un mueble a medias en casa.")),
"15": ((2, "La primera cita: antes y ahora", "De contestar en dos minutos a “compra leche”. Y seguir queriéndose."), (3, "De las mariposas a la calma", "El amor cambia con el tiempo. Calma también es amor.")),
}
out = sys.argv[1]; os.makedirs(out, exist_ok=True); rows = []
for d, pair in T.items():
    v = Z.DAYS[d]; cel = d == "13"
    for k, (i, title, desc) in zip("ab", pair):
        skin, a, b, sc = v["frames"][i]; im = Image.new("RGB", (1080, 1620), K.BG); s = Z.slide(skin, a, b, sc); g = ImageDraw.Draw(s)
        g.text((96, 96), v["cover"], font=K.sans(17, 600), fill=Y.SKIN[skin][1], anchor="ls"); im.paste(s, (0, 0)); big = Image.new("RGB", (2160, 540), K.BG); g = ImageDraw.Draw(big); f = K.sans(48, 700); t = "Test gratis: ¿cómo vives los celos?" if cel else "Test gratis: ¿cómo amas tú?"
        w = f.getlength(t) + 130; x = (2160 - w) / 2; g.rounded_rectangle((x, 110, x + w, 330), 110, fill=K.ACC); g.text((1080, 220), t, font=f, fill=K.WHITE, anchor="mm"); g.text((1080, 420), "5 minutos · toca el pin", font=K.sans(36, 600), fill=K.INK, anchor="mm")
        im.paste(big.resize((1080, 270), Image.LANCZOS), (0, 1350)); n = f"s1-{d}-{k}"; im.save(f"{out}/{n}.jpg", quality=92)
        link = f"https://ogrownt.vercel.app/{'jealousy' if cel else 'love'}?lang=es&utm_source=pinterest&utm_medium=organic&utm_campaign=temporada1&utm_content={n}"
        rows.append([title, RAW + n + ".jpg", "Love Pattern Quiz | Relationships", "", desc + (" Test de celos gratis, 5 minutos." if cel else " Test de pareja gratis, 5 minutos."), link, f"2027-01-{d}T{'09' if k == 'a' else '16'}:00:00", ("celos, celos en la pareja, test de celos" if cel else "test de pareja, amor, humor de pareja") + ", relaciones"])
        assert len(title) <= 100
with open(out + "/pinterest-temporada-1.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f); w.writerow(["Title", "Media URL", "Pinterest board", "Thumbnail", "Description", "Link", "Publish date", "Keywords"]); w.writerows(rows)
print(len(rows))
