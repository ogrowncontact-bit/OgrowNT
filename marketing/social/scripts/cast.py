"""Lola, Dani, Churro and their props as flat SVG (model A, circles). Ground is y=0, x=0 is the character's middle."""
INK, ACC, SOFT, PAPER, TEAL, TEALD, CREAM, WINE = "#3B1F2B", "#D1434F", "#F6C9C4", "#FBEFEA", "#2E6F73", "#245A5E", "#FFFBF8", "#7A1F2B"
SK, SKD, CAT = "#EDB794", "#C98A64", "#E9A13B"
def ln(d, c=INK, w=7, f="none"): return f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def pa(d, c): return f'<path d="{d}" fill="{c}"/>'
def el(x, y, rx, ry=None, c=INK, extra=""): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry or rx}" fill="{c}" {extra}/>'
def rc(x, y, w, h, r=0, c=INK, extra=""): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}" {extra}/>'
def at(x, y, s, body, r=0, flip=False): return f'<g transform="translate({x} {y}) rotate({r}) scale({-s if flip else s} {s})">{body}</g>'
def tx(x, y, t, size, c=INK, w=700, a="middle", f="DM Sans"): return f'<text x="{x}" y="{y}" font-family="{f}" font-weight="{w}" font-size="{size}" fill="{c}" text-anchor="{a}">{t}</text>'

def face(e, look=0, k=1):
    l, r = -26, 26; o = ""
    def eyes(rx=7.5, ry=9): return el(l + look, 0, rx, ry) + el(r + look, 0, rx, ry)
    shut = ln("M-37 4Q-26 -10 -15 4M15 4Q26 -10 37 4"); down = ln("M-37 0Q-26 10 -15 0M15 0Q26 10 37 0")
    up = ln("M-38 -24Q-26 -32 -14 -24M14 -24Q26 -32 38 -24"); mad = ln("M-40 -33L-13 -18M40 -33L13 -18", w=9); worry = ln("M-38 -17L-13 -30M38 -17L13 -30")
    smile = ln("M-14 28Q0 44 14 28"); blush = el(-42, 20, 12, 8, "#E8948A") + el(42, 20, 12, 8, "#E8948A")
    teeth = f'<rect x="-25" y="24" width="50" height="18" rx="9" fill="{CREAM}" stroke="{INK}" stroke-width="5"/>' + ln("M-9 25V41M9 25V41", w=3)
    openm = pa("M-24 22H24C24 56 -24 56 -24 22Z", WINE) + el(0, 41, 11, 5, ACC)
    tear = pa("M-40 14C-52 32 -30 36 -34 24C-35 20 -38 18 -40 14Z", "#8CC4C8") + pa("M40 14C52 32 30 36 34 24C35 20 38 18 40 14Z", "#8CC4C8")
    sweat = pa("M60 -46C46 -26 74 -22 68 -36C66 -40 62 -42 60 -46Z", "#8CC4C8")
    big = el(l, -1, 15, 17, CREAM) + el(r, -1, 15, 17, CREAM) + el(l + look, 0, 6, 7) + el(r + look, 0, 6, 7)
    hrt = "".join(pa(f"M{x} 14C{x-28} -4 {x-16} -20 {x} -7C{x+16} -20 {x+28} -4 {x} 14Z", ACC) for x in (l, r))
    half = eyes(8, 7) + ln("M-39 -8H-13M13 -8H39", w=6)
    return {"happy": eyes() + up + smile + blush, "laugh": shut + up + openm + blush, "love": shut + up + smile + blush, "mad": eyes() + mad + ln("M-18 40L-9 30L0 39L9 30L18 40"), "nerv": eyes() + worry + teeth + sweat,
            "sad": eyes() + worry + ln("M-14 40Q0 26 14 40"), "cry": shut + worry + pa("M-24 48H24C24 16 -24 16 -24 48Z", WINE) + tear, "wow": big + ln("M-38 -30Q-26 -42 -14 -30M14 -30Q26 -42 38 -30") + el(0, 36, 11, 13, WINE), "sus": half + ln("M-40 -24L-14 -20M14 -34Q26 -42 40 -32") + ln("M-14 34H16"),
            "flat": half + ln("M-14 34H14"), "sleep": down + ln("M-7 34Q0 40 7 34") + tx(64, -40, "z", 40) + tx(92, -70, "z", 54), "heart": hrt + up + openm + blush, "smug": half + ln("M-40 -26Q-26 -34 -13 -26M13 -34Q26 -42 40 -32") + ln("M-14 30Q4 42 20 24"), "talk": eyes() + up + openm}[e]

A = {"down": ((-104, -78), (104, -78)), "up": ((-138, -246), (132, -252)), "out": ((-160, -150), (160, -150)), "front": ((-40, -122), (40, -122)), "cross": ((36, -140), (-36, -128)), "chin": ((-104, -78), (34, -196)), "hold": ((-104, -78), (118, -176)), "hips": ((-70, -96), (70, -96)), "point": ((-104, -78), (178, -206)), "shrug": ((-150, -196), (150, -196)), "side": ((-150, -120), (104, -78))}
def arms(p, col, hand, sh, w, elbow=26):
    o = ""
    for (hx, hy), s in zip(A[p], (-1, 1)):
        sx = s * sh; mx, my = (sx + hx) / 2 + s * elbow, (-170 + hy) / 2 + 18
        o += ln(f"M{sx} -172Q{mx} {my} {hx} {hy}", col, w) + el(hx, hy, 18, c=hand)
    return o
def _w(e, pose, look, tilt, hair, dress, skin, extra="", bunx=-8, front=""):
    body = ln("M-20 -80V-14M20 -80V-14", skin, 22) + ln("M-36 -8H-12M20 -8H44", INK, 20); ar = arms(pose, dress, skin, 62, 32)
    dr = pa("M-1 -198C65 -198 83 -132 107 -54H-105C-81 -132 -63 -198 -1 -198Z", dress)
    head = el(0, -18, 97, c=hair) + el(bunx, -122, 40, c=hair) + el(-72, 2, 16, c=skin) + el(72, 2, 16, c=skin) + el(0, 0, 72, c=skin) + pa("M-73 -8C-70 -80 66 -84 73 -8C40 -14 14 -30 -4 -50C-18 -28 -46 -12 -73 -8Z", hair) + el(-76, 24, 8, c=ACC if dress != ACC else ACC) + el(76, 24, 8, c=ACC) + at(0, 8, 1, face(e, look)) + extra
    infront = pose in ("front", "cross", "chin", "hips")
    return body + ("" if infront else ar) + dr + (ar if infront else "") + front + at(0, -282, 1, head, tilt)
def lola(e="happy", pose="down", look=0, tilt=0, front="", extra=""): return _w(e, pose, look, tilt, INK, ACC, SK, extra, front=front)
def suegra(e="happy", pose="down", look=0, tilt=0, front=""):
    g = f'<circle cx="-26" cy="8" r="22" fill="none" stroke="{WINE}" stroke-width="6"/><circle cx="26" cy="8" r="22" fill="none" stroke="{WINE}" stroke-width="6"/>' + ln("M-5 6H5", WINE, 6)
    return _w(e, pose, look, tilt, "#CDBEC4", "#8A5A83", SKD, g, 0, front + "".join(el(x, -196 + abs(x) * -.12 + 14, 8, c=CREAM) for x in (-32, -16, 0, 16, 32)))
def dani(e="happy", pose="down", look=0, tilt=0, front="", extra=""):
    body = ln("M-26 -80V-20M24 -80V-20", INK, 32) + ln("M-42 -10H-20M22 -10H48", WINE, 22) + rc(-76, -288, 152, 240, 70, TEAL)
    pose_arms = "".join(ln(f"M{s*60} -232Q{(s*60+hx)/2+s*34} {(-232+hy-20)/2+20} {hx} {hy-20}", TEALD, 34) + el(hx, hy - 20, 18, c=SKD) for (hx, hy), s in zip(A[pose], (-1, 1)))
    head = el(-62, 6, 14, c=SKD) + el(62, 6, 14, c=SKD) + el(0, 0, 62, 78, SKD) + pa("M-62 2C-60 104 60 104 62 2C50 22 34 20 0 20C-34 20 -50 22 -62 2Z", INK) + el(0, 37, 31, 19, SKD) + pa("M-64 -6C-78 -98 70 -112 65 -6C52 -40 30 -46 4 -44C-24 -42 -50 -36 -64 -6Z", INK) + at(0, 4, 1, face(e, look)) + extra
    return body + pose_arms + front + at(0, -366, 1, head, tilt)
def catface(m="judge"):
    h = pa("M-52 -20L-46 -74L-10 -46ZM52 -20L46 -74L10 -46Z", CAT) + el(0, 0, 58, c=CAT) + pa("M-8 -57H8L4 -34H-4ZM-28 -52L-16 -56L-16 -38ZM28 -52L16 -56L16 -38Z", "#C67C1E"); mouth = pa("M-5 14H5L0 20Z", INK) + ln("M0 20V25M-10 30Q0 22 10 30", w=4)
    ey = el(-21, -2, 14, c=CREAM) + el(21, -2, 14, c=CREAM)
    if m == "sleep": return h + ln("M-32 0Q-21 9 -10 0M10 0Q21 9 32 0", w=5) + mouth
    if m == "wide": return h + el(-21, -2, 17, c=CREAM) + el(21, -2, 17, c=CREAM) + el(-21, -1, 9) + el(21, -1, 9) + mouth
    return h + ey + pa("M-37 -4H-5V-20H-37ZM5 -4H37V-20H5Z", CAT) + ln("M-36 -4H-6M6 -4H36", w=5) + el(-19, 3, 6) + el(23, 3, 6) + mouth
def churro(m="judge", extra=""):
    return ln("M58 -26C120 -42 100 -122 72 -108", CAT, 22) + pa("M-66 0C-74 -82 -44 -122 0 -122C44 -122 74 -82 66 0Z", CAT) + el(0, -42, 30, 38, "#F6CF8E") + el(-28, -4, 22, 12, CAT) + el(28, -4, 22, 12, CAT) + at(0, -160, 1, catface(m)) + extra
def catlying(): return ln("M120 -26C190 -30 190 -90 160 -84", CAT, 22) + pa("M-110 0C-120 -70 -40 -92 30 -84C110 -76 134 -40 128 0Z", CAT) + at(-92, -52, 1, catface("sleep"))

# ---- props (origin = bottom centre unless noted)
heart = lambda c=ACC: pa("M0 0C-62 -40 -44 -84 0 -52C44 -84 62 -40 0 0Z", c)
def cup(c=CREAM): return ln("M34 -58C62 -58 62 -20 30 -22", c, 11) + rc(-36, -72, 72, 70, 12, c) + at(0, -20, .5, heart()) + ln("M-14 -90Q-22 -104 -12 -118M12 -90Q4 -104 14 -118", "#C9A9A4", 6)
def phone(c=INK, scr=CREAM, inner=""): return rc(-44, -160, 88, 160, 16, c) + rc(-36, -146, 72, 128, 6, scr) + inner
def box(c=TEAL, r=ACC, w=180, h=130): return rc(-w/2, -h, w, h, 10, c) + rc(-w/2 - 10, -h - 34, w + 20, 44, 8, c) + rc(-16, -h - 34, 32, h + 34, 0, r) + ln(f"M0 {-h-36}C-60 {-h-100} -80 {-h-40} 0 {-h-36}C60 {-h-100} 80 {-h-40} 0 {-h-36}", r, 14)
def carton(w=300, h=170): return rc(-w/2, -h, w, h, 6, "#C99B6D") + pa(f"M{-w/2} {-h}L{-w/2-50} {-h-50}L{-w/2+70} {-h-44}L{-w/2+90} {-h}ZM{w/2} {-h}L{w/2+50} {-h-50}L{w/2-70} {-h-44}L{w/2-90} {-h}Z", "#DDB689")
def case(c=WINE, w=190, h=230): return ln(f"M-34 {-h}V{-h-46}H34V{-h}", INK, 12) + rc(-w/2, -h, w, h, 24, c) + ln(f"M{-w/2+36} {-h+12}V-14M{w/2-36} {-h+12}V-14", "#F6C9C4", 6) + el(-w/2 + 34, 0, 12) + el(w/2 - 34, 0, 12)
def paper(w=150, h=200, n=5, c=CREAM): return rc(-w/2, -h, w, h, 6, c) + ln("".join(f"M{-w/2+22} {-h+34+i*(h-50)/n}H{w/2-22-(i%3)*18}" for i in range(n)), "#D9B8B2", 8)
def bubble(w, h, body="", c=CREAM, tail=1): return rc(-w/2, -h, w, h, min(46, h/2), c) + pa(f"M{tail*20} -8L{tail*70} 34L{tail*66} -20Z", c) + at(0, -h/2, 1, body)
def think(w, h, body="", c=CREAM, tail=-1): return el(0, -h/2, w/2, h/2, c) + el(tail*w*.36, 6, 18, 14, c) + el(tail*w*.46, 38, 10, 8, c) + at(0, -h/2, 1, body)
def sofa(c="#8A5A83", w=760): return rc(-w/2 + 40, -330, w - 80, 270, 60, c) + rc(-w/2, -230, 120, 200, 50, "#75496F") + rc(w/2 - 120, -230, 120, 200, 50, "#75496F") + rc(-w/2 + 90, -170, w - 180, 130, 30, "#9C6B95") + ln(f"M{-w/2+70} -30V-6M{w/2-70} -30V-6", INK, 18)
def table(w=560, h=190, c=WINE): return rc(-w/2, -h, w, 30, 15, c) + ln(f"M{-w/2+50} {-h+26}V-10M{w/2-50} {-h+26}V-10", c, 24)
def plate(b=""): return el(0, -10, 92, 16, "#E9D6D0") + el(0, -14, 92, 16, CREAM) + b
def shirt(c): return pa("M-40 -110L-90 -80L-70 -44L-46 -56V0H46V-56L70 -44L90 -80L40 -110Q0 -84 -40 -110Z", c)
def router(on=True): return rc(-90, -50, 180, 50, 14, INK) + ln("M-60 -50V-120M60 -50V-120", INK, 10) + "".join(el(x, -24, 7, c=("#8FD3A6" if on else ACC)) for x in (-40, -14, 12)) + (ln("M-40 -150Q0 -186 40 -150M-22 -128Q0 -148 22 -128", TEAL, 10) if on else ln("M-24 -168L24 -124M24 -168L-24 -124", ACC, 12))
def cal(t, top=ACC, w=200, h=210): return rc(-w/2, -h, w, h, 18, CREAM) + rc(-w/2, -h, w, 54, 18, top) + rc(-w/2, -h + 30, w, 24, 0, top) + tx(0, -44, t, 96, INK, 400, f="DM Serif Display")
def fridge(): return rc(-130, -560, 260, 560, 30, "#DDE9E6") + ln("M-130 -360H130", "#B9CCC8", 8) + ln("M96 -520V-420M96 -320V-200", "#8FA9A5", 12)
def pot(c=ACC): return ln("M-150 -96H-120M150 -96H120", INK, 18) + rc(-120, -130, 240, 130, 26, c) + rc(-132, -150, 264, 30, 15, WINE) + el(0, -160, 16)
def cake(): return rc(-90, -20, 180, 14, 7, CREAM) + at(0, -20, 1, rc(-76, -64, 152, 64, 12, "#E8948A") + rc(-60, -112, 120, 54, 12, CREAM), -4) + ln("M-4 -134V-156", ACC, 8) + el(-4, -166, 7, 10, "#F0B54A")
def umbrella(): return ln("M0 0V-150Q0 0 0 0", INK, 9) + pa("M-130 -120C-120 -240 120 -240 130 -120Q98 -146 65 -120Q32 -146 0 -120Q-32 -146 -65 -120Q-98 -146 -130 -120Z", ACC)
def rain(): return ln("".join(f"M{x} {y}l-14 40" for x, y in [(-300,-560),(-200,-480),(-330,-380),(230,-540),(310,-430),(180,-600),(-120,-620),(260,-300),(-260,-240)]), "#8CC4C8", 9)
def shelf(): return at(0, 0, 1, rc(-150, -420, 300, 420, 8, "#C99B6D") + rc(-126, -396, 252, 110, 4, "#A97C50") + rc(-126, -262, 252, 110, 4, "#A97C50") + rc(-126, -128, 252, 104, 4, "#A97C50"), 5)
def driver(): return ln("M0 0V-60", "#8FA9A5", 10) + rc(-16, -130, 32, 76, 14, ACC)
def flowers(): return ln("M0 0L-30 -90M0 0L0 -104M0 0L30 -90", TEAL, 9) + "".join(el(x, y, 24, c=c) + el(x, y, 9, c="#F6CF8E") for x, y, c in ((-34, -104, ACC), (0, -126, "#E8948A"), (36, -104, ACC)))
def door(c=TEAL): return rc(-170, -590, 340, 590, 14, "#E9A13B") + rc(-150, -570, 300, 570, 10, c) + rc(-105, -525, 210, 200, 8, "#FFFFFF", "fill-opacity=\".16\"") + rc(-105, -285, 210, 230, 8, "#FFFFFF", "fill-opacity=\".16\"") + el(124, -280, 15, c="#F0B54A")
def roll(): return rc(-46, -80, 92, 80, 10, CREAM) + el(0, -80, 46, 18, "#F1E1DB") + el(0, -80, 16, 7, "#C9A9A4") + rc(30, -70, 16, 100, 2, "#F1E1DB")
def lamp(): return ln("M0 0V-150", INK, 12) + pa("M-70 -140L-40 -240H40L70 -140Z", "#F0B54A") + rc(-50, -12, 100, 14, 7, INK)
def zzz(): return tx(0, 0, "z", 70) + tx(44, -44, "z", 96)
def bed(): return rc(-420, -300, 60, 300, 20, WINE) + rc(-420, -150, 840, 120, 26, CREAM) + rc(-60, -170, 480, 130, 26, TEAL) + rc(-350, -210, 180, 76, 34, "#F1E1DB")
def fish(): return pa("M-60 0C-30 -40 30 -40 56 0C30 40 -30 40 -60 0ZM48 0L92 -30V30Z", "#8CC4C8") + el(-34, -6, 6)
def bag(): return pa("M-60 0C-90 -110 -40 -130 0 -132C40 -130 90 -110 60 0Z", INK) + ln("M-22 -130L0 -168L22 -130", INK, 12)
def puzzle(): return "".join(rc(x, y, 64, 44, 10, c) for x, y, c in ((-190, -44, ACC), (-110, -44, TEAL), (-20, -44, "#F0B54A"), (70, -44, "#E8948A"), (150, -44, TEAL), (-150, -96, "#F0B54A"), (110, -96, ACC)))
def coat(c): return ln("M-44 -140L-78 -52M44 -140L78 -52", c, 34) + pa("M-52 -160Q0 -140 52 -160L64 0H-64Z", c) + ln("M0 -146V-6", CREAM, 4) + "".join(el(14, y, 6, c=CREAM) for y in (-116, -80, -44)) + pa("M-34 -160L0 -112L34 -160Z", CREAM)
