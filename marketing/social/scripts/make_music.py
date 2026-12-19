"""Original romantic lo-fi soundtrack (warm e-piano chords, soft melody, gentle
swung drums, vinyl), composed and synthesized here from scratch so it carries
no third-party copyright. One variation per reel format; a soft e-piano 'ding'
lands on every scene change so the music follows the reveals."""
import json, os, subprocess, wave
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt

SR = 44100
OUT = "/home/claude/reels/out"
REELS = json.load(open("/home/claude/reels/reels.json"))
rng = np.random.default_rng(7)

def midi(n): return 440.0 * 2 ** ((n - 69) / 12)

def cuts_for(r):
    if r["kind"] == "question": d = [2.6] + [1.4] * len(r["opts"]) + [1.2, 2.6, 3.2]
    elif r["kind"] == "list": d = [2.6] + [1.8] * len(r["items"]) + [3.2]
    else: d = [2.8] * len(r["lines"]) + [3.2]
    t, c = 0.0, []
    for x in d: c.append(t); t += x
    return c, t

def epiano(f, dur, vel=0.6):
    """Rhodes-like tone: FM tine + decaying body."""
    n = int(dur * SR); t = np.arange(n) / SR
    idx = 1.6 * np.exp(-t * 6) + 0.25
    body = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t))
    tine = 0.18 * np.sin(2 * np.pi * f * 7.0 * t) * np.exp(-t * 18)
    env = (1 - np.exp(-t / 0.004)) * np.exp(-t * 1.1)
    rel = np.ones(n); r = int(0.12 * SR)
    if n > r: rel[-r:] = np.linspace(1, 0, r)
    return (body + tine) * env * rel * vel

def bass(f, dur, vel=0.5):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.tanh(1.8 * np.sin(2 * np.pi * f * t)) * 0.7 + 0.3 * np.sin(2 * np.pi * f * 2 * t)
    env = (1 - np.exp(-t / 0.01)) * np.exp(-t * 1.6)
    rel = np.ones(n); r = int(0.08 * SR)
    if n > r: rel[-r:] = np.linspace(1, 0, r)
    return s * env * rel * vel

def kick(vel=0.9):
    n = int(0.35 * SR); t = np.arange(n) / SR
    f = 50 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * vel

def snap(vel=0.35):
    n = int(0.18 * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    sos = butter(2, [1200, 6000], btype="band", fs=SR, output="sos")
    return sosfilt(sos, noise) * np.exp(-t * 28) * vel

def hat(vel=0.08):
    n = int(0.06 * SR); t = np.arange(n) / SR
    sos = butter(2, 7000, btype="high", fs=SR, output="sos")
    return sosfilt(sos, rng.standard_normal(n)) * np.exp(-t * 70) * vel

def place(buf, sig, t0):
    i = int(t0 * SR)
    if i >= len(buf): return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i]

# Progressions (root-position voicings as MIDI notes) — warm, romantic, lo-fi.
PROGS = {
    # Fmaj7 – Dm9 – Bbmaj7 – C6/9
    "question": [[53, [64, 69, 72, 76]], [50, [65, 69, 72, 76]], [46, [62, 65, 69, 74]], [48, [64, 67, 69, 74]]],
    # Ebmaj7 – Cm9 – Abmaj7 – Bb13
    "list": [[51, [62, 67, 70, 74]], [48, [63, 67, 70, 74]], [44, [60, 63, 67, 72]], [46, [62, 65, 68, 72]]],
    # Dmaj7 – Bm9 – Gmaj7 – A6
    "story": [[50, [61, 66, 69, 73]], [47, [62, 66, 69, 73]], [43, [59, 62, 66, 71]], [45, [61, 64, 66, 71]]],
}
MELODY = [  # (beat offset in 4-bar loop, scale-degree index into chord top, length beats)
    (1.5, 3, 1.0), (2.5, 2, 0.5), (3.0, 1, 1.0), (5.5, 3, 1.5), (7.0, 2, 1.0),
    (9.5, 3, 1.0), (10.5, 2, 0.5), (11.0, 3, 1.0), (13.0, 2, 1.0), (14.5, 1, 1.5),
]

def compose(kind, total, cuts, bpm=80):
    beat = 60 / bpm; bar = 4 * beat
    n = int((total + 1.5) * SR)
    keys, low, drums = np.zeros(n), np.zeros(n), np.zeros(n)
    prog = PROGS[kind]
    bars = int(np.ceil(total / bar)) + 1
    for b in range(bars):
        root, chord = prog[b % 4]
        t0 = b * bar
        for k, note in enumerate(chord):  # slightly rolled chord, like a player
            place(keys, epiano(midi(note), bar * 0.98, 0.32), t0 + k * 0.018)
        place(low, bass(midi(root - 12), beat * 1.8, 0.55), t0)
        place(low, bass(midi(root - 12), beat * 1.4, 0.4), t0 + 2.5 * beat)
        if b >= 1:  # drums enter after the first bar
            place(drums, kick(), t0); place(drums, kick(0.6), t0 + 2.5 * beat)
            place(drums, snap(), t0 + beat); place(drums, snap(), t0 + 3 * beat)
            for e in range(8):
                swing = 0.06 * beat if e % 2 else 0.0
                place(drums, hat(0.09 if e % 2 == 0 else 0.06), t0 + e * beat / 2 + swing)
    # melody over the loop
    loop = 4 * bar
    for rep in range(int(np.ceil(total / loop)) + 1):
        for off, deg, ln in MELODY:
            t = rep * loop + off * beat
            if t > total: break
            chord = prog[int(off // 4) % 4][1]
            place(keys, epiano(midi(chord[deg] + 12), ln * beat + 0.4, 0.22), t)
    # soft 'ding' on each reveal (skip t=0, the chord already starts there)
    for c in cuts[1:]:
        root, chord = prog[int(c // bar) % 4]
        place(keys, epiano(midi(chord[-1] + 24), 1.2, 0.12), c)

    # mix + lo-fi treatment
    mix = keys * 0.9 + low * 0.8 + drums * 0.55
    sos = butter(2, 4800, btype="low", fs=SR, output="sos")
    mix = sosfilt(sos, mix)
    ir_t = np.arange(int(1.6 * SR)) / SR
    ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 3.2); ir[0] = 0
    wet = fftconvolve(keys, ir)[:n] * 0.035
    mix = mix + sosfilt(sos, wet)
    crackle = np.zeros(n); pops = rng.integers(0, n, int(total * 6))
    crackle[pops] = rng.uniform(-0.25, 0.25, len(pops))
    mix += sosfilt(butter(2, 2500, btype="high", fs=SR, output="sos"), crackle) * 0.5
    mix += sosfilt(butter(1, 900, btype="low", fs=SR, output="sos"), rng.standard_normal(n)) * 0.004
    mix = mix[: int(total * SR)]
    fi, fo = int(0.05 * SR), int(1.0 * SR)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    mix = np.tanh(mix / (np.abs(mix).max() + 1e-9) * 1.2) * 0.9
    st = np.stack([mix, np.roll(mix, int(0.0006 * SR))], axis=1)  # tiny width
    return (st / np.abs(st).max() * 0.89 * 32767).astype(np.int16)

if __name__ == "__main__":
    final = os.path.join(OUT, "com-musica"); os.makedirs(final, exist_ok=True)
    os.makedirs(os.path.join(OUT, "_music"), exist_ok=True)
    for r in REELS:
        cuts, total = cuts_for(r)
        pcm = compose(r["kind"], total, cuts)
        wav = os.path.join(OUT, "_music", r["name"] + ".wav")
        with wave.open(wav, "wb") as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
        tmp = os.path.join(final, r["name"] + ".tmp.mp4")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(OUT, r["name"] + ".mp4"), "-i", wav,
                        "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9",
                        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", "-movflags", "+faststart", tmp], check=True)
        os.replace(tmp, os.path.join(final, r["name"] + ".mp4"))
        print("ok", r["name"])
