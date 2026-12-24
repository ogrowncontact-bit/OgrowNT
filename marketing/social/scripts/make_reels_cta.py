"""Reels with a visible path to the quiz: a small banner from the first second
and an animated last card whose arrow points at the account name (bottom left
on Shorts and Reels). Wording works on both apps, so one file serves both.
Usage: SERIF_TTF=... SANS_TTF=... python3 make_reels_cta.py OUTDIR NAME..."""
import math, os, subprocess, sys, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_reels as M, make_music as U
from PIL import Image, ImageDraw, ImageFont

M.SERIF = os.environ.get("SERIF_TTF", M.SERIF); M.SANS = os.environ.get("SANS_TTF", M.SANS)
def font(path, size, weight=None):
    f = ImageFont.truetype(path, size)
    if weight: f.set_variation_by_axes([14, weight] if len(f.get_variation_axes()) == 2 else [weight])
    return f
M.font = font
T = {"es": ("Test gratis · toca nuestro nombre", "¿Cuál es tu patrón de amor?", "Toca nuestro nombre", "Abre el enlace del perfil", "Test gratis · 5 minutos"),
     "en": ("Free quiz · tap our name", "What's your love pattern?", "Tap our name", "Open the link on our profile", "Free quiz · 5 minutes")}
END = 4.8

def arrow(d, x0, y0, x1, y1, w, col):
    a = math.atan2(y1 - y0, x1 - x0); h = w * 3.2
    bx, by = x1 - h * .8 * math.cos(a), y1 - h * .8 * math.sin(a)
    d.line([x0, y0, bx, by], fill=col, width=w)
    d.ellipse([x0 - w / 2, y0 - w / 2, x0 + w / 2, y0 + w / 2], fill=col)
    d.polygon([(x1, y1)] + [(x1 - h * math.cos(a + s), y1 - h * math.sin(a + s)) for s in (.5, -.5)], fill=col)

def banner(im, lang):
    d = ImageDraw.Draw(im); f = font(M.SANS, 38, 700); t = T[lang][0]; w = d.textlength(t, font=f)
    d.rounded_rectangle([96, 188, 96 + w + 132, 266], radius=39, fill=M.ACCENT_SOFT)
    d.text((132, 227), t, font=f, fill=M.INK, anchor="lm"); x = 96 + w + 88
    arrow(d, x, 206, x, 250, 8, M.ACCENT); return im

def end_card(lang, t):
    k = min(1, t / .35); S = 2
    im = Image.new("RGB", (M.W, M.H), M.PAPER); d = ImageDraw.Draw(im)
    M.circles(d, 160, 360, 46)
    f = font(M.SERIF, 96); y = 450
    for ln in M.wrap(d, T[lang][1], f, 888): d.text((96, y), ln, font=f, fill=M.INK); y += 110
    y += 50
    for i, s in enumerate(T[lang][2:4]):
        if t < .35 + .55 * i: continue
        cy = y + 56 + i * 140
        d.rounded_rectangle([96, cy - 56, 984, cy + 56], radius=56, fill=M.CARD, outline=M.LINE, width=3)
        d.ellipse([116, cy - 36, 188, cy + 36], fill=M.ACCENT)
        d.text((152, cy), str(i + 1), font=font(M.SANS, 42, 700), fill=M.CARD, anchor="mm")
        d.text((222, cy), s, font=font(M.SANS, 48, 600), fill=M.INK, anchor="lm")
    y += 300
    f = font(M.SANS, 50, 700); w = d.textlength(T[lang][4], font=f)
    d.rounded_rectangle([96, y, 96 + w + 110, y + 116], radius=58, fill=M.ACCENT)
    d.text((96 + w / 2 + 55, y + 58), T[lang][4], font=f, fill=M.CARD, anchor="mm")
    o = 22 * abs(math.sin(t * 4.2))
    box = (120, y + 150, 560, 1540); lay = Image.new("RGB", ((box[2] - box[0]) * S, (box[3] - box[1]) * S), M.PAPER)
    arrow(ImageDraw.Draw(lay), (430 - box[0]) * S, (y + 180 - box[1]) * S, (215 - o - box[0]) * S, (1490 + o - box[1]) * S, 22 * S, M.ACCENT)
    im.paste(lay.resize((box[2] - box[0], box[3] - box[1]), Image.LANCZOS), box[:2])
    return im

def build(r, out):
    lang = r["name"][:2]; M.CTA_TITLE["x"] = T[lang][1]
    fn = {"question": lambda: M.question_reel(r["label"], r["q"], r["opts"], r["reveal"], "", ""),
          "list": lambda: M.list_reel(r["label"], r["hook"], r["items"], "", ""),
          "story": lambda: M.story_reel(r["label"], r["lines"], "", "")}[r["kind"]]
    sc = [(banner(im, lang), s) for im, s in fn()[:-1]]
    cuts, _ = U.cuts_for(r); total = sum(s for _, s in sc) + END
    wav = os.path.join(out, r["name"] + ".wav")
    with wave.open(wav, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(U.SR); w.writeframes(U.compose(r["kind"], total, cuts).tobytes())
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{M.W}x{M.H}", "-r", "30", "-i", "-", "-i", wav,
        "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
        "-shortest", "-movflags", "+faststart", os.path.join(out, r["name"] + ".mp4")], stdin=subprocess.PIPE)
    for im, s in sc:
        b = im.tobytes()
        for _ in range(round(s * 30)): p.stdin.write(b)
    for i in range(round(END * 30)): p.stdin.write(end_card(lang, i / 30).tobytes())
    p.stdin.close()
    if p.wait(): raise SystemExit("ffmpeg failed: " + r["name"])
    os.remove(wav)

if __name__ == "__main__":
    os.makedirs(sys.argv[1], exist_ok=True)
    for r in M.REELS:
        if r["name"] in sys.argv[2:]: build(r, sys.argv[1]); print("ok", r["name"])
