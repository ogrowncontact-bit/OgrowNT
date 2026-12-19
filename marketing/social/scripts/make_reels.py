"""Faceless Instagram reels for the INNER love quiz (romantic modern style).
Each reel = a list of scenes; each scene is a still held for N seconds.
Stills are encoded once each and joined with the concat demuxer."""
import os, subprocess, sys, json
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
F = "/home/claude/fonts/"
SERIF = F + "DMSerifDisplay-Regular.ttf.ttf"
SANS = F + "DMSans.ttf"
PAPER = (251, 239, 234); INK = (59, 31, 43); SOFT = (94, 60, 74); MUTED = (122, 90, 104)
ACCENT = (209, 67, 79); ACCENT_SOFT = (246, 201, 196); CARD = (255, 255, 255); LINE = (240, 211, 204)

def font(path, size, weight=None):
    f = ImageFont.truetype(path, size)
    if weight:
        try: f.set_variation_by_axes([weight])
        except Exception: pass
    return f

def wrap(d, text, f, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def circles(d, cx, cy, r):
    o = r * 0.55
    d.ellipse([cx + o - r, cy - r, cx + o + r, cy + r], fill=ACCENT_SOFT)
    d.ellipse([cx - o - r, cy - r, cx - o + r, cy + r], outline=ACCENT, width=max(4, r // 12))

CTA_TITLE = {}

def scene(label, title=None, body=None, options=None, active=None, cta=None, sub=None, small_circles=True):
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    x, maxw = 96, W - 192
    y = 300 if (options or label) else 560
    if small_circles:
        circles(d, 160, y + 40, 46); y += 130
    if label:
        d.text((x, y), label, font=font(SANS, 34, 600), fill=ACCENT); y += 80
    if title:
        f = font(SERIF, 92 if len(title) < 60 else 78)
        for ln in wrap(d, title, f, maxw):
            d.text((x, y), ln, font=f, fill=INK); y += int(f.size * 1.15)
        y += 40
    if body:
        f = font(SANS, 46, 400)
        for ln in wrap(d, body, f, maxw):
            d.text((x, y), ln, font=f, fill=SOFT); y += 66
        y += 30
    if options:
        f = font(SANS, 44, 500)
        for i, opt in enumerate(options):
            lines = wrap(d, opt, f, maxw - 150)
            h = 60 + 58 * len(lines)
            hi = active is not None and i == active
            d.rounded_rectangle([x, y, x + maxw, y + h], radius=36, fill=CARD, outline=ACCENT if hi else LINE, width=5 if hi else 3)
            d.ellipse([x + 30, y + h / 2 - 32, x + 94, y + h / 2 + 32], fill=ACCENT if hi else ACCENT_SOFT)
            letter = "ABCD"[i]
            lf = font(SANS, 34, 700)
            lw = d.textlength(letter, font=lf)
            d.text((x + 62 - lw / 2, y + h / 2 - 22), letter, font=lf, fill=CARD if hi else INK)
            ty = y + 30
            for ln in lines:
                d.text((x + 125, ty), ln, font=f, fill=INK); ty += 58
            y += h + 26
    if cta:
        y = max(y + 20, 1180)
        f = font(SANS, 48, 600)
        tw = d.textlength(cta, font=f)
        bw = min(maxw, tw + 120)
        d.rounded_rectangle([x, y, x + bw, y + 120], radius=60, fill=ACCENT)
        d.text((x + (bw - tw) / 2, y + 30), cta, font=f, fill=CARD)
        y += 160
        if sub:
            d.text((x, y), sub, font=font(SANS, 40, 400), fill=MUTED)
        circles(d, W - 250, 1520, 120)
    return im

def encode_still(img, secs, out):
    png = out + ".png"; img.save(png)
    tmp = out + ".tmp.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", png,
                    "-vf", f"format=yuv420p,loop=-1:1,trim=duration={secs}",
                    "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp], check=True)
    os.replace(tmp, out); os.remove(png)

def reel(name, scenes, outdir):
    work = os.path.join(outdir, "_work", name); os.makedirs(work, exist_ok=True)
    parts = []
    for i, (img, secs) in enumerate(scenes):
        p = os.path.join(work, f"{i:02d}.mp4"); encode_still(img, secs, p); parts.append(p)
    lst = os.path.join(work, "list.txt")
    open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
    tmp = os.path.join(outdir, name + ".tmp.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", tmp], check=True)
    os.replace(tmp, os.path.join(outdir, name + ".mp4"))

def question_reel(label, q, opts, reveal, cta, sub):
    s = [(scene(label, q), 2.6)]
    for k in range(1, len(opts) + 1):
        s.append((scene(label, q, options=opts[:k]), 1.4))
    s.append((scene(label, q, options=opts, body=None), 1.2))
    s.append((scene(None, reveal, small_circles=True), 2.6))
    s.append((scene(None, CTA_TITLE["x"], cta=cta, sub=sub, small_circles=True), 3.2))
    return s

def list_reel(label, hook, items, cta, sub):
    s = [(scene(label, hook), 2.6)]
    for k in range(1, len(items) + 1):
        s.append((scene(label, hook, options=items[:k]), 1.8))
    s.append((scene(None, CTA_TITLE["x"], cta=cta, sub=sub), 3.2))
    return s

def story_reel(label, lines, cta, sub):
    s = [(scene(label, lines[0]), 2.8)]
    for ln in lines[1:]:
        s.append((scene(None, ln), 2.8))
    s.append((scene(None, CTA_TITLE["x"], cta=cta, sub=sub), 3.2))
    return s

REELS = json.load(open(os.path.join(os.path.dirname(__file__), "reels.json")))

if __name__ == "__main__":
    out = "/home/claude/reels/out"; os.makedirs(out, exist_ok=True)
    only = sys.argv[1:]
    for r in REELS:
        if only and r["name"] not in only: continue
        kind = r["kind"]
        CTA_TITLE["x"] = {"pt": "Qual é o seu padrão de amor?", "es": "¿Cuál es tu patrón de amor?", "en": "What's your love pattern?"}[r["name"][:2]]
        if kind == "question": sc = question_reel(r["label"], r["q"], r["opts"], r["reveal"], r["cta"], r["sub"])
        elif kind == "list": sc = list_reel(r["label"], r["hook"], r["items"], r["cta"], r["sub"])
        else: sc = story_reel(r["label"], r["lines"], r["cta"], r["sub"])
        if os.environ.get("PREVIEW"):
            for i, (img, _) in enumerate(sc): img.save(f"{out}/{r['name']}-{i}.jpg", quality=85)
            continue
        reel(r["name"], sc, out); print("done", r["name"])
