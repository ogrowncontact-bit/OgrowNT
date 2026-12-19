"""'Os 8 padrões de amor' carousel (1080x1350, 4:5) in pt/es/en."""
import os
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1350
F = "/home/claude/fonts/"
SERIF = F + "DMSerifDisplay-Regular.ttf.ttf"; SANS = F + "DMSans.ttf"
PAPER = (251, 239, 234); INK = (59, 31, 43); SOFT = (94, 60, 74); MUTED = (122, 90, 104)
ACCENT = (209, 67, 79); ACCENT_SOFT = (246, 201, 196)

def font(p, s, w=None):
    f = ImageFont.truetype(p, s)
    if w:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f

def wrap(d, t, f, mw):
    out, cur = [], ""
    for w in t.split():
        x = (cur + " " + w).strip()
        if d.textlength(x, font=f) <= mw: cur = x
        else: out.append(cur); cur = w
    if cur: out.append(cur)
    return out

# (offset factor between circle centres, right-circle radius factor) per pattern
SHAPES = {
    "independent_connector": (1.15, 1.0),
    "deep_connector": (0.25, 1.0),
    "selective_heart": (0.0, 0.55),
    "secure_explorer": (0.6, 1.0),
    "careful_observer": (1.45, 0.8),
    "reassurance_seeker": (0.75, 1.15),
    "self_protector": (0.0, 1.35),
    "balanced_connector": (0.95, 1.0),
}

def motif(d, cx, cy, r, shape):
    off, rf = shape
    r2 = r * rf
    lx, rx = cx - off * r / 2, cx + off * r / 2
    d.ellipse([rx - r2, cy - r2, rx + r2, cy + r2], fill=ACCENT_SOFT)
    d.ellipse([lx - r, cy - r, lx + r, cy + r], outline=ACCENT, width=14)

TEXT = {
    "pt": {
        "cover_label": "QUIZ DO AMOR · INNER", "cover": "Os 8 padrões de amor", "cover_sub": "Qual é o seu? E o do seu par? Arrasta →",
        "tag": "Marca quem é assim ↓", "end": "Descubra o seu em 5 minutos", "end_sub": "Grátis · resultado na hora · link na bio",
        "names": ["O Conector Independente", "O Conector Profundo", "O Coração Seletivo", "O Explorador Seguro", "O Observador Cuidadoso", "O Buscador de Segurança", "O Autoprotetor", "O Conector Equilibrado"],
        "lines": ["Ama de verdade, mas precisa do próprio espaço pra respirar.", "Quando se entrega, é por inteiro.", "Pouca gente entra. Quem entra, fica.", "Se sente em casa no amor — e curioso(a) pelo novo.", "Observa muito antes de se abrir.", "Ama muito e precisa sentir que é recíproco.", "Guarda o coração até ter certeza de que é seguro.", "Proximidade e espaço, na medida certa."],
    },
    "es": {
        "cover_label": "TEST DEL AMOR · INNER", "cover": "Los 8 patrones de amor", "cover_sub": "¿Cuál es el tuyo? ¿Y el de tu pareja? Desliza →",
        "tag": "Etiqueta a quien es así ↓", "end": "Descubre el tuyo en 5 minutos", "end_sub": "Gratis · resultado al instante · enlace en la bio",
        "names": ["El Conector Independiente", "El Conector Profundo", "El Corazón Selectivo", "El Explorador Seguro", "El Observador Cuidadoso", "El Buscador de Seguridad", "El Autoprotector", "El Conector Equilibrado"],
        "lines": ["Ama de verdad, pero necesita su propio espacio para respirar.", "Cuando se entrega, es por completo.", "Entra poca gente. Quien entra, se queda.", "Se siente en casa en el amor — y con curiosidad por lo nuevo.", "Observa mucho antes de abrirse.", "Ama mucho y necesita sentir que es mutuo.", "Guarda el corazón hasta estar seguro/a de que es seguro.", "Cercanía y espacio, en su justa medida."],
    },
    "en": {
        "cover_label": "LOVE QUIZ · INNER", "cover": "The 8 love patterns", "cover_sub": "Which one are you? And your partner? Swipe →",
        "tag": "Tag someone who's this ↓", "end": "Find yours in 5 minutes", "end_sub": "Free · instant result · link in bio",
        "names": ["The Independent Connector", "The Deep Connector", "The Selective Heart", "The Secure Explorer", "The Careful Observer", "The Reassurance Seeker", "The Self-Protector", "The Balanced Connector"],
        "lines": ["Loves for real, but needs their own space to breathe.", "When they commit, it's all in.", "Few people get in. Those who do, stay.", "Feels at home in love — and curious about what's new.", "Watches closely before opening up.", "Loves deeply and needs to feel it's mutual.", "Guards their heart until it's clearly safe.", "Closeness and space, in the right measure."],
    },
}
KEYS = list(SHAPES)

def slide_cover(t):
    im = Image.new("RGB", (W, H), PAPER); d = ImageDraw.Draw(im)
    for i, k in enumerate(KEYS):
        motif(d, 190 + (i % 4) * 233, 300 + (i // 4) * 230, 62, SHAPES[k])
    y = 640
    d.text((96, y), t["cover_label"], font=font(SANS, 34, 600), fill=ACCENT); y += 80
    f = font(SERIF, 112)
    for ln in wrap(d, t["cover"], f, W - 192):
        d.text((96, y), ln, font=f, fill=INK); y += 128
    y += 30
    for ln in wrap(d, t["cover_sub"], font(SANS, 46, 400), W - 192):
        d.text((96, y), ln, font=font(SANS, 46, 400), fill=SOFT); y += 64
    return im

def slide_pattern(t, i):
    im = Image.new("RGB", (W, H), PAPER); d = ImageDraw.Draw(im)
    d.text((96, 110), f"{i + 1}/8", font=font(SANS, 36, 600), fill=ACCENT)
    motif(d, W // 2, 430, 190, SHAPES[KEYS[i]])
    y = 720
    f = font(SERIF, 88)
    for ln in wrap(d, t["names"][i], f, W - 192):
        d.text((96, y), ln, font=f, fill=INK); y += 100
    y += 30
    f2 = font(SANS, 50, 400)
    for ln in wrap(d, t["lines"][i], f2, W - 192):
        d.text((96, y), ln, font=f2, fill=SOFT); y += 70
    d.text((96, H - 150), t["tag"], font=font(SANS, 40, 500), fill=MUTED)
    return im

def slide_end(t):
    im = Image.new("RGB", (W, H), PAPER); d = ImageDraw.Draw(im)
    motif(d, W // 2, 380, 170, SHAPES["balanced_connector"])
    y = 680
    f = font(SERIF, 96)
    for ln in wrap(d, t["end"], f, W - 192):
        w = d.textlength(ln, font=f); d.text(((W - w) / 2, y), ln, font=f, fill=INK); y += 110
    y += 40
    f2 = font(SANS, 44, 600); txt = t["end_sub"]
    tw = d.textlength(txt, font=f2); bw = tw + 110
    d.rounded_rectangle([(W - bw) / 2, y, (W + bw) / 2, y + 116], radius=58, fill=ACCENT)
    d.text(((W - tw) / 2, y + 32), txt, font=f2, fill=(255, 255, 255))
    return im

if __name__ == "__main__":
    for lang, t in TEXT.items():
        out = f"/home/claude/insta/carrossel-{lang}"; os.makedirs(out, exist_ok=True)
        slides = [slide_cover(t)] + [slide_pattern(t, i) for i in range(8)] + [slide_end(t)]
        for n, s in enumerate(slides, 1):
            s.save(f"{out}/{n:02d}.jpg", quality=92)
    print("ok")
