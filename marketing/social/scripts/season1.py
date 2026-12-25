"""Season 1 of the Lola & Dani stories, 2-15 January 2027 (es): illustrated carousels, A/B polls, chat videos.
Usage: SERIF_TTF=... SANS_TTF=... python3 season1.py OUTDIR [slides] [chats [stills]] [DAY...]"""
import io, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import make_week as Y, cast as P
from cast import *
from PIL import Image, ImageDraw
import cairosvg
K, C, S = Y.K, Y.C, 2
HEX = {"paper": "#FBEFEA", "rose": "#F6C9C4", "coral": "#D1434F", "teal": "#2B6B6F", "plum": "#3B1F2B"}
FLOOR = {"paper": "#F3D9D1", "rose": "#EBAFA9", "coral": "#B93641", "teal": "#235A5E", "plum": "#2E1721"}
def draw(im, body, w, h, ground, skin):
    who = "M-1 -198C65" in body or 'y="-288"' in body   # people need a light arch on the dark skins
    arch = at(w / 2, ground, 1, rc(-480, -632, 960, 700, 300, SOFT)) if who and skin in ("coral", "teal", "plum") else ""
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{arch}{rc(0, ground - 24, w, h, 0, FLOOR[skin])}{at(w / 2, ground, 1, body)}</svg>'
    l = Image.open(io.BytesIO(cairosvg.svg2png(svg.encode(), scale=im.width / w))).convert("RGBA"); im.paste(l, (0, 0), l)
def slide(skin, text, small, scene, n=None, cover=False):
    bg, ink, acc, soft = Y.SKIN[skin]; im, d = Y.new(skin); draw(im, scene, 1080, 1350, 1220, skin); d = ImageDraw.Draw(im)
    if n: d.text((984 * S, 112 * S), n, font=K.sans(32, 600), fill=ink, anchor="rs")
    y0, mh = (150, 440) if small else (140, 480); 
    if cover: d.text((96 * S, 120 * S), "LOLA Y DANI", font=K.sans(34, 700), fill=acc, anchor="ls")
    y = Y.block(d, text, 96, y0, mh - (76 if small else 0), ink, 124 if cover else 104, valign="top")
    if small:
        f = K.sans(46, 600)
        for i, l in enumerate(Y.wrap(d, small, f, 888 * S)): d.text((96 * S, (y + 58 + i * 60) * S), l, font=f, fill=acc if skin != "paper" else Y.ACC, anchor="ls")
    if cover: d.text((96 * S, 1312 * S), "Desliza", font=K.sans(38, 700), fill=ink, anchor="ls"); C.arrow(d, 270 * S, 1299 * S, 400 * S, 1299 * S, 14, acc)
    return Y.done(im)
def poll(q, a, b, sa, sb):
    im, d = Y.new("paper"); d.rectangle((0, 470 * S, 540 * S, 1350 * S), fill=Y.ACC); d.rectangle((540 * S, 470 * S, 1080 * S, 1350 * S), fill=Y.TEAL)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350">{rc(50, 800, 440, 700, 200, SOFT)}{rc(590, 800, 440, 700, 200, SOFT)}{at(270, 1330, 1, sa)}{at(810, 1330, 1, sb)}</svg>'
    l = Image.open(io.BytesIO(cairosvg.svg2png(svg.encode(), scale=S))).convert("RGBA"); im.paste(l, (0, 0), l); d = ImageDraw.Draw(im)
    d.text((96 * S, 100 * S), "ENCUESTA", font=K.sans(34, 700), fill=Y.ACC, anchor="ls"); d.text((984 * S, 100 * S), "Vota en comentarios", font=K.sans(34, 600), fill=Y.MUT, anchor="rs"); Y.block(d, q, 96, 125, 320, Y.INK, 112)
    for x, L, t in ((40, "A", a), (580, "B", b)):
        d.ellipse((x * S, 510 * S, (x + 92) * S, 602 * S), fill=Y.WHITE); d.text(((x + 46) * S, 556 * S), L, font=K.sans(50, 700), fill=Y.INK, anchor="mm"); Y.block(d, t, x, 615, 160, Y.WHITE, 64, 460, "top")
    return Y.done(im)

# ---- scenes: x from the middle, ground = 0
L = lambda x, *a, s=1.35, **k: at(x, 0, s, lola(*a, **k)); D = lambda x, *a, s=1.3, **k: at(x, 0, s, dani(*a, **k)); G = lambda x, m="judge", s=1.2, y=0, **k: at(x, y, s, churro(m, **k)); M = lambda x, *a, s=1.35, **k: at(x, 0, s, suegra(*a, **k))
def t(x, y, s, c=INK, z=64): return tx(x, y, s, z, c, 400, f="DM Serif Display")
CATEND = lambda skin, text, extra="": (skin, text, None, extra)
LOVE, CEL = Y.LOVE, Y.CEL
Q = "“%s”"
DAYS = {
"02": dict(theme="No me pasa nada", cover="5 formas de decir “no me pasa nada”", cs=L(-230, "sus", "cross", look=6) + D(230, "nerv", "hips", look=-8), test=LOVE, ask="¿Cuál es la tuya?", act="Pon el número en comentarios.", frames=[
  ("rose", "“No me pasa nada.”", "Traducción: pasa.", L(0, "mad", "cross")),
  ("teal", "“Nada, nada.”", "Traducción: llevo dos horas pensándolo.", D(-150, "nerv", "hips", look=8) + at(230, 0, 1.25, lamp())),
  ("paper", "“Todo bien.”", "Traducción: con punto final.", L(0, "flat", "hold", look=8, front=at(118, -140, .62, phone()))),
  ("coral", "“Que no, de verdad.”", "Traducción: pregúntame otra vez.", D(0, "nerv", "shrug")),
  ("plum", "“Miau.”", "Traducción: hablad ya.", G(0, s=3))],
  poll=("Cuando dices “no me pasa nada”…", "No pasa nada, de verdad", "Pasa de todo", L(0, "happy", "hips", s=1.05), L(0, "mad", "cross", s=1.05))),
"03": dict(theme="Te quiero sin palabras", cover="5 gestos que son un “te quiero”", cs=L(-200, "love", "front", front=at(0, -116, .9, heart())) + D(200, "love", "front", front=at(0, -130, .9, cup())), test=LOVE, ask="¿Tu pareja cómo lo dice?", act="Cuéntanoslo en comentarios.", frames=[
  ("paper", "Te deja el café hecho.", None, D(-40, "happy", "front", front=at(0, -132, 1.1, cup()))),
  ("rose", "Te carga el móvil antes de que lo pidas.", None, D(-190, "love", "point") + at(170, 0, 2.6, phone(inner=rc(-24, -110, 48, 60, 8, "#8FD3A6") + rc(-10, -120, 20, 10, 3, "#8FD3A6")))),
  ("teal", "Él se moja. Tú no.", None, rain() + D(-230, "laugh", "down") + L(90, "love", "hold", front=at(118, -160, 1.25, umbrella()))),
  ("coral", "Te deja el último trozo.", None, D(-200, "love", "point", s=1.2) + at(200, 0, 1, table(420, 200, "#8E2731")) + at(200, -200, 1.5, plate(at(0, -18, .55, cake())))),
  ("plum", "Hay quien lo dice sin decirlo.", None, L(-240, "love", "front", s=1.25) + D(240, "love", "front", s=1.2) + G(0, "sleep", 1.35))],
  poll=("¿Cómo lo demuestras más?", "Con palabras", "Con hechos", L(0, "laugh", "out", s=1.05), D(0, "love", "front", s=1, front=at(0, -132, 1, cup())))),
"04": dict(theme="El ok", cover="Diccionario del “ok”", cs=L(-190, "sus", "hold", look=8, front=at(118, -140, .62, phone())) + at(230, -160, 1, bubble(260, 170, t(0, 34, "ok", INK, 110))), test=LOVE, ask="¿Cuál te da más miedo?", act="Pon el número en comentarios.", frames=[
  ("paper", "“Ok”", "Te he leído.", D(0, "happy", "hold", front=at(118, -160, .62, phone()))),
  ("rose", "“Okay”", "Estoy de buen humor.", L(0, "laugh", "up")),
  ("plum", "“Ok.”", "Prepárate.", L(0, "mad", "hips")),
  ("teal", "“Okeeey”", "Quiero algo.", D(0, "smug", "chin")),
  ("coral", "“K”", "Corre.", at(0, 0, 1.5, rc(-150, -56, 300, 56, 26, INK) + rc(-132, -50, 264, 20, 10, "#6B4655")) + G(0, s=2.2, y=-78))],
  poll=("Un “ok” a secas es…", "Normal", "Crisis", D(0, "happy", "hold", s=1, front=at(118, -160, .62, phone())), L(0, "cry", "hold", s=1.05, front=at(118, -140, .62, phone())))),
"05": dict(theme="Carta a los Reyes", cover="La carta a los Reyes de una pareja normal", cs=L(-180, "happy", "front", front=at(0, -70, .9, paper())) + D(200, "smug", "point") , test=LOVE, ask="¿Y tú qué pides?", act="Los Reyes leen los comentarios.", frames=[
  ("rose", "“Un día sin decidir qué cenamos.”", "Lola", L(-150, "love", "chin") + at(220, 0, 1.2, pot())),
  ("teal", "“Que su ‘ya casi estoy’ sea verdad.”", "Dani", D(-140, "flat", "hips", look=6) + at(220, 0, 1, door("#D1434F"))),
  ("paper", "“Una siesta. Sin alarma. Sin culpa.”", "Los dos", at(0, 0, 1.05, sofa()) + at(-190, -150, 1, lola("sleep", "front", tilt=14)) + at(150, -140, .95, dani("sleep", "front", tilt=-14))),
  ("coral", "“Que quien pregunte, escuche.”", "Los dos", L(-200, "talk", "out") + D(210, "happy", "chin", look=-8)),
  ("plum", "“La caja. El regalo os lo quedáis.”", "Churro", at(0, 0, 1.6, carton()) + at(0, -190, 1.9, catface("judge")) + at(0, 0, 1.6, rc(-150, -110, 300, 110, 6, "#C99B6D")))],
  poll=("“No me regales nada” significa…", "Nada, de verdad", "Sorpréndeme", D(0, "happy", "shrug", s=1), L(0, "smug", "chin", s=1.05))),
"06": dict(theme="La verdad", cover="Lo que dije y lo que pensaba", cs=L(-200, "smug", "chin") + D(200, "nerv", "shrug", look=-8), test=LOVE, ask="¿Cuál has dicho esta semana?", act="Pon el número en comentarios.", frames=[
  ("rose", "Dije: “elige tú”.", "Pensaba: elige bien.", L(0, "sus", "cross")),
  ("teal", "Dije: “no tengo hambre”.", "Pensaba: comeré de lo tuyo.", D(-170, "smug", "chin", look=8) + at(210, 0, 1, table(380, 200, "#1D4B4E")) + at(210, -200, 1.4, plate(el(-24, -34, 26, 18, "#E0A050") + el(26, -34, 26, 18, "#E0A050") + el(0, -52, 26, 18, "#E8B060")))),
  ("coral", "Dije: “cinco minutos”.", "Pensaba: cuarenta.", L(-120, "laugh", "up") + at(260, 0, 1.3, cup())),
  ("paper", "Dije: “me da igual la peli”.", "Pensaba: esa no.", at(0, 0, 1.05, sofa()) + at(0, -110, 1.05, dani("flat", "front"))),
  ("plum", "Dijimos: “te quiero”.", "Pensábamos: te quiero.", L(-190, "laugh", "hips") + D(190, "laugh", "hips") + at(0, -560, 1.2, heart()))],
  poll=("¿Qué prefieres?", "Verdad incómoda", "Mentira piadosa", D(0, "flat", "cross", s=1), D(0, "nerv", "shrug", s=1))),
"07": dict(theme="Fechas", cover="5 fechas que sí habría que celebrar", cs=L(-200, "happy", "point") + at(220, 0, 1.7, cal("7")), test=LOVE, ask="¿Cuál celebráis vosotros?", act="Escríbela en comentarios.", frames=[
  ("teal", "El día que dejasteis de decir “da igual”.", None, L(-190, "laugh", "up") + D(200, "laugh", "up")),
  ("rose", "La primera vez que cocinó y no saltó la alarma.", None, D(-160, "happy", "up") + at(230, 0, 1.25, pot(TEAL))),
  ("paper", "La noche que te esperó despierto.", None, at(-20, 0, 1.05, sofa()) + at(-40, -110, 1.05, dani("sleep", "front", tilt=10)) + at(400, 0, 1.4, lamp())),
  ("coral", "La primera pelea que acabó en risa.", None, L(-190, "laugh", "front") + D(190, "laugh", "front")),
  ("plum", "El día que llegué yo.", "Churro", at(0, 0, 1.5, carton()) + at(0, -170, 1.9, catface("wide")) + at(0, 0, 1.5, rc(-150, -110, 300, 110, 6, "#C99B6D")))],
  poll=("¿Quién se acuerda de las fechas?", "Yo", "Mi pareja", L(0, "smug", "point", s=1.05), D(0, "nerv", "shrug", s=1))),
"08": dict(theme="Solo un finde", cover="La maleta de “solo un finde”", cs=M(-170, "laugh", "up") + at(200, 0, 1.35, case()) + at(380, 0, .9, case(TEAL)), test=LOVE, ask="¿Cuánto duró la última visita?", act="Sin nombres. Lo entendemos.", frames=[
  ("teal", "“Solo un finde”, dijo.", None, at(170, 0, 1, door("#D1434F")) + M(-170, "happy", "side") + at(-360, 0, 1.1, case("#F0B54A"))),
  ("rose", "Seis abrigos.", "Es enero. Por si refresca.", "".join(at(x, y, 1.35, coat(c)) for x, y, c in ((-300, -250, TEAL), (0, -250, ACC), (300, -250, "#8A5A83"), (-300, 0, "#F0B54A"), (0, 0, WINE), (300, 0, "#E8948A")))),
  ("paper", "Una olla enorme.", "“Por si no tenéis.”", M(-210, "love", "point") + at(190, 0, 1.7, pot())),
  ("coral", "Una lámpara y una foto enmarcada.", "Ya tiene su rincón.", at(-220, 0, 1.9, lamp()) + at(180, -60, 1.5, rc(-130, -250, 260, 250, 10, "#F0B54A") + rc(-106, -226, 212, 202, 4, CREAM) + at(0, -100, .85, catface()))),
  ("plum", "Y él ya ha elegido bando.", None, at(0, 0, 1.7, rc(-190, -150, 380, 150, 26, "#F0B54A") + rc(-190, -330, 380, 170, 26, "#C98F2E")) + at(-10, -150, 1.5, catlying()))],
  poll=("¿Cuánto aguanta una visita?", "Un finde", "Una semana", L(0, "nerv", "shrug", s=1.05), M(0, "laugh", "up", s=1.05))),
"09": dict(theme="La lista invisible", cover="Lo que hace tu pareja y nadie ve", cs=D(-190, "happy", "front", front=at(0, -60, .8, paper())) + L(200, "wow", "chin", look=-6), test=LOVE, ask="¿Qué hace tu pareja que nadie ve?", act="Etiquétala y dale las gracias.", frames=[
  ("rose", "“Hoy he puesto la lavadora.”", "Una línea. Orgullo máximo.", L(0, "smug", "hold", front=at(118, -166, .5, paper(150, 90, 1)))),
  ("teal", "Él, sin decir nada, ha hecho esto.", None, D(-120, "happy", "hold", front=at(118, -190, .001, "")) + at(130, -10, 1.3, paper(200, 420, 11))),
  ("coral", "Y ella, sin decirlo, todo esto.", None, L(-260, "flat", "point") + at(190, 0, 1.3, paper(330, 420, 11)) + pa("M-26 -10H404V20H-26Z", CREAM)),
  ("paper", "Nadie lo había visto.", None, L(-190, "cry", "front", front=at(0, -60, .8, paper())) + D(200, "wow", "front", front=at(0, -70, .8, paper()), look=-8)),
  ("plum", "Dar las gracias también cuenta.", None, at(0, 0, 1.05, fridge()) + at(-20, -390, .8, paper()) + at(40, -520, .8, heart()) + G(290, s=1.2))],
  poll=("¿Quién hace más en casa?", "Yo, está claro", "Somos un equipo", L(0, "smug", "hips", s=1.05), D(0, "love", "up", s=1))),
"10": dict(theme="Domingo sin wifi", cover="Un domingo sin wifi", cs=L(-240, "sad", "hold", front=at(118, -140, .62, phone())) + D(240, "nerv", "shrug") + at(0, 0, 1.3, router(False)), test=LOVE, ask="¿Cuánto aguantaríais?", act="Sé sincero. O sincera.", frames=[
  ("rose", "10:00", "Lola reinicia el router.", L(-130, "flat", "point") + at(230, 0, 1.5, router(False))),
  ("teal", "10:05", "Dani lo reinicia también. Por si ella lo hizo mal.", D(-130, "smug", "point") + at(230, 0, 1.5, router(False))),
  ("paper", "12:00", "Un puzle de mil piezas. Faltan 994.", L(-250, "nerv", "front") + D(250, "flat", "front") + at(0, 0, .95, puzzle())),
  ("coral", "17:00", "Resulta que tu pareja es graciosa.", L(-190, "laugh", "front") + D(200, "laugh", "up")),
  ("plum", "20:00", "Vuelve el wifi. Nadie se entera.", at(-90, 0, .95, sofa()) + at(-240, -120, .95, lola("laugh", "hips")) + at(30, -110, .95, dani("laugh", "hips")) + at(390, 0, 1.1, router(True)))],
  poll=("Un domingo entero sin móvil…", "Lo firmo ya", "Ni de broma", D(0, "love", "up", s=1), L(0, "wow", "hold", s=1.05, front=at(118, -140, .62, phone())))),
"11": dict(theme="Se hace solo", cover="Cosas de casa que “se hacen solas”", cs=D(-170, "happy", "shrug") + at(170, 0, 1.6, roll()) + at(330, 0, 1.3, bag()), test=LOVE, ask="¿Qué se hace “solo” en tu casa?", act="Etiqueta a quien lo hace de verdad.", frames=[
  ("teal", "El papel higiénico.", "Aparece.", D(-170, "wow", "out", look=8) + at(210, 0, 2.6, roll())),
  ("rose", "El regalo de tu madre.", "Lo envuelve el aire.", L(-190, "flat", "point") + at(210, 0, 1.4, box())),
  ("paper", "La cita del médico.", "Se pide sola.", L(-170, "sus", "hold", front=at(118, -140, .62, phone())) + at(220, 0, 1.6, cal("11", TEAL))),
  ("coral", "La nevera.", "Se llena de noche.", at(200, 0, 1.05, fridge()) + D(-170, "happy", "side")),
  ("plum", "Mi comida.", "Esa la pido yo. A las cinco de la mañana.", G(-80, "wide", 2.4) + at(300, -20, 1.6, rc(-80, -40, 160, 40, 14, ACC) + at(0, -46, .7, fish())))],
  poll=("Si os cambiáis las tareas una semana…", "Gano yo", "Ardería la cocina", L(0, "smug", "hips", s=1.05), D(0, "cry", "shrug", s=1))),
"12": dict(theme="Lo que piensa", cover="Lo que crees que piensa y lo que piensa", cs=L(-200, "nerv", "chin", look=8) + D(190, "flat", "down"), test=LOVE, ask="¿Preguntas o adivinas?", act="Dilo en comentarios.", frames=[
  ("rose", "Crees: “ya no me quiere”.", "Piensa: “¿he cerrado el coche?”", D(0, "wow", "chin")),
  ("teal", "Crees: “está enfadado”.", "No piensa en nada. De verdad.", D(0, "flat", "down")),
  ("paper", "Crees: “no le gusta mi plan”.", "Piensa: “¿habrá aparcamiento?”", L(-190, "sad", "front") + D(200, "sus", "chin")),
  ("coral", "Crees: “ni me ha mirado”.", "Piensa: “qué guapa está”.", L(-200, "flat", "cross", look=-8) + D(200, "heart", "front")),
  ("plum", "Yo pienso en atún.", "Churro", G(-90, "wide", 2.2) + at(250, -300, 1.2, think(290, 180, at(-14, 6, 1.1, fish()))))],
  poll=("¿Querrías oír lo que piensa tu pareja?", "Sí, todo", "Mejor no", L(0, "wow", "chin", s=1.05), D(0, "nerv", "shrug", s=1))),
"13": dict(theme="Celos pequeños", cover="5 celos que nadie admite", cs=D(-180, "sus", "cross", look=8) + L(200, "love", "front", front=at(4, -70, .62, churro("sleep"))), test=CEL, ask="¿Cuál es el tuyo?", act="Pon el número. No se lo decimos a nadie.", frames=[
  ("rose", "Celos del móvil.", "Duerme más cerca que tú.", at(0, -10, .95, rc(-420, -300, 60, 300, 20, WINE) + rc(-420, -150, 840, 130, 26, CREAM)) + at(-180, -160, 1.2, lola("sleep", "front")) + at(200, -150, 2.3, phone()) + at(0, -10, .95, rc(-380, -170, 800, 150, 30, TEAL))),
  ("teal", "Celos de su serie.", "La ha visto sin ti.", at(-40, 0, 1.05, sofa(WINE)) + at(-160, -110, 1.05, dani("nerv", "front", look=8)) + L(330, "mad", "hips", look=-8, s=1.2)),
  ("paper", "Celos de su grupo de amigos.", "“¿De qué os reís?”", L(-190, "sus", "cross", look=8) + D(200, "laugh", "hold", front=at(118, -160, .62, phone()))),
  ("coral", "Celos de su siesta.", "La abraza más que a ti.", at(0, 0, 1.05, sofa("#8E2731")) + at(-140, -120, 1.05, dani("sleep", "front", tilt=12)) + L(330, "flat", "hips", look=-8, s=1.2)),
  ("plum", "Celos de mí.", "Normal.", G(0, s=3))],
  poll=("¿Tienes celos alguna vez?", "Alguna vez, sí", "“Yo nunca”", L(0, "nerv", "chin", s=1.05), D(0, "sus", "cross", s=1))),
"14": dict(theme="El mueble", cover="Frases que se oyen montando un mueble", cs=at(170, 0, 1.1, shelf()) + D(-200, "nerv", "hold", front=at(118, -166, .8, driver())), test=LOVE, ask="¿Cuál dices tú?", act="Pon el número en comentarios.", frames=[
  ("teal", "“Eso va al revés.”", "No iba al revés.", L(-190, "smug", "point") + at(230, 0, 1.15, shelf())),
  ("rose", "“¿Me pasas la cosa?”", "¿Qué cosa? La cosa.", D(-190, "talk", "out") + L(210, "flat", "shrug")),
  ("coral", "“No estoy gritando.”", "Estaba gritando.", L(0, "mad", "up")),
  ("paper", "“Déjame a mí.”", "Tres palabras peligrosas.", D(0, "smug", "hold", front=at(118, -166, .8, driver()))),
  ("plum", "“La caja es mía.”", "Lo demás, vuestro.", at(0, 0, 1.6, carton()) + at(0, -190, 1.9, catface()) + at(0, 0, 1.6, rc(-150, -110, 300, 110, 6, "#C99B6D")))],
  poll=("Con un mueble nuevo…", "Leo las instrucciones", "Me sobran piezas", L(0, "happy", "front", s=1.05, front=at(0, -70, .8, paper())), D(0, "nerv", "hold", s=1, front=at(118, -166, .8, driver())))),
"15": dict(theme="Primera cita", cover="La primera cita: antes y ahora", cs=L(-200, "love", "hips") + D(200, "nerv", "front", front=at(0, -120, .95, flowers())), test=LOVE, ask="¿Qué repetirías de la tuya?", act="Cuéntanoslo en comentarios.", frames=[
  ("rose", "Antes: tres horas eligiendo ropa.", "Ahora: el pijama bueno.", L(-160, "happy", "chin") + at(210, -20, 1.9, shirt(TEAL))),
  ("teal", "Antes: “no tengo mucha hambre”.", "Ahora: “¿te vas a comer eso?”", D(-170, "smug", "point", look=8) + at(220, 0, 1, table(360, 200, "#1D4B4E")) + at(220, -200, 1.4, plate(at(0, -18, .5, cake())))),
  ("paper", "Antes: contestaba en dos minutos.", "Ahora: “compra leche”.", D(0, "flat", "hold", look=8, front=at(118, -160, .62, phone()))),
  ("coral", "Antes: mariposas.", "Ahora: calma. También está bien.", at(0, 0, 1.05, sofa("#8E2731")) + at(-150, -120, 1, lola("love", "front", tilt=10)) + at(130, -110, .97, dani("love", "front", tilt=-10))),
  ("plum", "Antes no estaba yo.", "Pobres.", G(0, s=3))],
  poll=("¿Repetirías vuestra primera cita?", "Mañana mismo", "Con cambios", L(0, "heart", "up", s=1.05), D(0, "nerv", "chin", s=1))),
}

# ---- chat videos. "me" is Lola. ">" = Lola, "<" = Dani, "*Name|" = somebody else, "-" = notice
CH = {
"03": ("Dos pisos sin ascensor", ["<¿Has llegado?", ">Estoy en el portal", "<Vale", "<¿Has subido?", ">Dani, son dos pisos", "<Te he dejado la luz encendida"], ["“¿Has llegado?”", "también es", "un “te quiero”."], ("piano", 71)),
"04": ("“Ok” con punto", [">Llego tarde", "<Ok.", ">¿Ok con punto?", "<Ha sido el corrector", ">El corrector no pone puntos", "<Ok", "<Sin punto"], ["Un punto puede", "arruinar una cena."], ("celesta", 72)),
"05": ("Noche de Reyes", ["<¿Qué quieres para Reyes?", ">Nada, de verdad", "<Vale", ">¿Vale?", "<Has dicho nada", ">¿Desde cuándo me haces caso?", "<Voy a salir un momento"], ["“Nada”", "nunca es nada."], ("guitar", 73)),
"06": ("El corte de pelo", [">¿Te gusta mi corte de pelo?", "~3.2", ">Llevas dos minutos escribiendo", "<Sí", ">¿Sí qué?", "<¿Cuál es la respuesta correcta?"], ["La sinceridad", "tiene un tiempo", "de carga."], ("piano", 74)),
"07": ("Un día señalado", [">¿Qué día es hoy?", "<Jueves", ">¿Y qué más?", "<7", ">¿Y qué pasó un 7?", "~2.6", "<¿Toca bajar la basura?", ">Dani"], ["Hay fechas que", "no salen en", "el calendario."], ("celesta", 75)),
"08": ("El grupo de la familia", ["*Mamá de Dani|¡Ya estoy en el tren!", ">¿Qué tren?", "*Mamá de Dani|¿Dani no te lo ha dicho?", ">Dani", "-Dani ha salido del grupo", "*Mamá de Dani|Llevo croquetas", ">Quédate lo que quieras"], ["Las croquetas", "arreglan casi todo."], ("guitar", 76)),
"09": ("La cena", ["<¿Qué hay de cena?", ">Lo que cocines", "<¿Y si pedimos?", ">¿Y si cocinamos juntos?", "<Tardaremos el doble", ">Ese es el plan"], ["Lo importante", "no era la cena."], ("piano", 77)),
"10": ("Un domingo sin móvil", [">Vale, apagamos los móviles", "<Vale", ">A la de tres", "<1, 2, 3", ">¿Lo has apagado?", "<Sí", ">Me has contestado"], ["Un día sin móvil.", "Mañana, si eso."], ("celesta", 78)),
"11": ("Las toallas", ["<¿Dónde están las toallas?", ">En su sitio", "<¿Cuál es su sitio?", ">Donde siempre", "<Lola, llevo tres años aquí", ">Primer cajón", "<Hay un gato"], ["Vivir juntos", "es saber dónde están", "las toallas."], ("guitar", 79)),
"12": ("¿En qué piensas?", [">¿En qué piensas?", "<En nada", ">Nadie piensa en nada", "<Yo sí", ">¿Ahora mismo?", "<Ahora, en por qué preguntas", ">Entonces ya piensas"], ["Preguntar cansa", "menos que adivinar."], ("piano", 80)),
"13": ("Mi amor", ["<¿Qué haces?", ">En el sofá, con mi amor", "<¿Quién?", ">Churro", ">¿Estás celoso?", "<No", "<¿Qué tiene él que no tenga yo?", ">Bigotes"], ["Los celos pequeños", "también se hablan."], ("celesta", 81)),
"14": ("El mueble", [">¿Cómo va el mueble?", "<Genial", ">Foto", "<Mejor cuando acabe", ">Dani, foto", "<¿Tienes el número de tu tío?", ">¿El carpintero?", "<Ese"], ["Pedir ayuda", "también es", "montarlo juntos."], ("guitar", 82)),
"15": ("Hola, ¿eres Lola?", ["<Hola, ¿eres Lola?", ">Dani, estás en el salón", "<Sígueme el juego", ">Sí, soy Lola. ¿Y tú?", "<El del sofá", "<¿Cenamos esta noche?", ">Depende. ¿Cocinas tú?"], ["Se puede empezar", "otra vez un viernes", "cualquiera."], ("piano", 83)),
}
def avatar(who, size):
    b = {"D": at(0, 20, 1, at(0, 366 - 20, 1, dani("happy"))), "M": at(0, 282, 1, suegra("laugh"))}[who]
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-125 -125 250 250"><defs><clipPath id="c"><circle r="124"/></clipPath></defs><g clip-path="url(#c)">{el(0, 0, 125, c=SOFT)}{at(0, 12, 1, b)}</g></svg>'
    return Image.open(io.BytesIO(cairosvg.svg2png(svg.encode(), output_width=size, output_height=size))).convert("RGBA")
def chat(day):
    title, msgs, end, music = CH[day]; fam = any(m[0] == "*" for m in msgs); ev, snd, t = [], [], .1
    for i, m in enumerate(msgs):
        if m[0] == "~": ev.append((t, "~", float(m[1:]))); t += float(m[1:]); continue
        k = m[0]; s = m[1:]; ty = 0
        if k in "<*" and i: ty = min(1.1, .55 + len(s) * .02); ev.append((t, "~", ty)); t += ty
        if k == "*": s = s.split("|")[1]
        ev.append((t, k, s)); 
        if k != "-": snd.append((t, "me" if k == ">" else "in"))
        t += 1.05 + len(s) * .045
    stop = t + .5; snd.append((stop, "thud"))
    f = K.serif(76); tl = Y.wrap(ImageDraw.Draw(Image.new("RGB", (9, 9))), title, f, 888 * 2); ttl = K.text(tl, f, Y.INK, 90)
    name, sub = ("La familia", "Mamá de Dani, Dani, tú") if fam else ("Dani", "en línea"); av = avatar("M" if fam else "D", 104); hy = 320 + 90 * len(tl)
    nm, sb = K.text([name], K.sans(42, 700), Y.INK, 54, 700), K.text([sub], K.sans(30), Y.MUT, 42, 700)
    bb = []
    for a, k, s in ev:
        if k == "~": bb.append(None); continue
        if k == "-": bb.append(K.layer(888, 60, lambda g, s=s: g.text((888, 60), s, font=K.sans(36, 500), fill=Y.MUT, anchor="mm"))); continue
        b = K.bubble(s, k == ">"); assert b.width <= 880, s
        if k == "*": h = K.layer(b.width if b.width > 420 else 420, 150, lambda g: g.text((20, 70), "Mamá de Dani", font=K.sans(32, 700), fill=(138, 90, 131), anchor="ls")); h.paste(b, (0, 46)); b = h
        bb.append(b)
    assert all(K.serif(96).getlength(l) / 2 <= 900 for l in end), end
    clos = K.closing(end)
    def frame(t):
        if t >= stop: return clos(t - stop)
        im = K.base(); K.put(im, ttl, 96, 300); im.paste(av, (96, hy), av); K.put(im, nm, 222, hy + 4); K.put(im, sb, 222, hy + 54); ImageDraw.Draw(im).line((96, hy + 128, 984, hy + 128), fill=Y.SOFT, width=3)
        y = hy + 160
        for (a, k, s), b in zip(ev, bb):
            if t < a: break
            if k == "~":
                if t < a + s: d = K.dots(t); im.paste(d, (96, y), d)
                continue
            if k == "-": K.put(im, b, 96, y, K.smooth((t - a) / .25)); y += 76; continue
            z = K.back((t - a) / .28); l = b if z == 1 else b.resize((max(1, int(b.width * z)), max(1, int(b.height * z))), Image.BILINEAR); im.paste(l, (984 - l.width if k == ">" else 96, y + b.height - l.height), l); y += b.height + 14
        assert y < 1545, (day, y); return im
    K.MUSIC["s1"] = music; return f"s1-{day}-mensajes", "s1", frame, stop, 2.4, snd, [1.2, stop * .5, stop - .1, stop + 1.5]

if __name__ == "__main__":
    out = sys.argv[1]; days = [a for a in sys.argv[2:] if a in DAYS] or list(DAYS); os.makedirs(out, exist_ok=True)
    for d in days:
        v = DAYS[d]; o = f"{out}/{d}"
        if "slides" in sys.argv:
            os.makedirs(o + "/carrusel", exist_ok=True); ck = v["frames"][1][0]
            sl = [slide(ck, v["cover"], None, v["cs"], cover=True)] + [slide(k, a, b, s, f"{i + 1}/5") for i, (k, a, b, s) in enumerate(v["frames"])] + [Y.last(v["ask"], v["act"], v["test"])]
            for i, s in enumerate(sl, 1): s.save(f"{o}/carrusel/{i:02d}.jpg", quality=93)
            poll(*v["poll"]).save(f"{o}/encuesta.jpg", quality=93); print("ok", d)
        if "chats" in sys.argv and d in CH:
            C.T["es"] = ("Test gratis · toca nuestro nombre", "¿Cómo vives los celos?" if d == "13" else "¿Cómo amas tú?", "Toca nuestro nombre", "Elige “Test de celos”" if d == "13" else "Abre el enlace del perfil", "Test gratis · 5 minutos")
            K.build(chat(d), out, "stills" in sys.argv)
