"""Soft, drumless background music, composed and synthesized here (no third-party
rights). Every video gets its own piece: instrument, key, tempo, chords and melody.
Usage: python3 soft_music.py VIDEO.mp4 STYLE SEED   (swaps the video's music)"""
import os, subprocess, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
lp = lambda x, f: sosfilt(butter(2, f, fs=SR, output="sos"), x, axis=0)

def piano(f, d, v, rng):      # felt piano: few partials, soft hammer
    n = int((d + 1.6) * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for k, a in ((1, 1), (2, .32), (3, .12), (4, .05)): s += a * np.sin(2 * np.pi * f * k * (1 + .0003 * k * k) * t) * np.exp(-t * (1.1 + .7 * k) * (f / 262) ** .4)
    return s * (1 - np.exp(-t / .012)) * v
def guitar(f, d, v, rng):     # plucked nylon string (Karplus-Strong)
    n = int((d + 1.4) * SR); p = int(SR / f); b = lp(rng.uniform(-1, 1, p), 2600); out = np.empty(n); prev = b
    for i in range(0, n, p): prev = .994 * .5 * (prev + np.roll(prev, 1)); out[i:i + p] = prev[: n - i]
    t = np.arange(n) / SR; return lp(out, 3200) * (1 - np.exp(-t / .004)) * np.exp(-t * .9) * v * 3.2
def celesta(f, d, v, rng):    # music-box bell, rounded
    n = int((d + 2) * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 1.9) + .18 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 7)) * (1 - np.exp(-t / .006)) * v * .8
def pad(notes, d):
    n = int((d + 1.5) * SR); t = np.arange(n) / SR; s = np.zeros((n, 2))
    for m in notes:
        for c, det in ((0, .9985), (1, 1.0015)):
            f = hz(m) * det; s[:, c] += np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t + 1)
    return s * (np.clip(t / 1.2, 0, 1) * np.clip((d + 1.5 - t) / 1.5, 0, 1))[:, None] * .028
PLAY = {"piano": (piano, 0), "guitar": (guitar, 0), "celesta": (celesta, 12)}
# degrees of a major scale: (bass degree, chord degrees)
PROG = [[(0, (0, 2, 4, 6)), (5, (5, 7, 9, 11)), (3, (3, 5, 7, 9)), (4, (4, 6, 8, 9))],
        [(3, (3, 5, 7, 9)), (0, (0, 2, 4, 8)), (1, (1, 3, 5, 7)), (4, (4, 6, 7, 8))],
        [(5, (5, 7, 9, 11)), (3, (3, 5, 7, 11)), (0, (0, 2, 4, 6)), (4, (4, 6, 8, 11))],
        [(0, (0, 2, 4, 8)), (2, (2, 4, 6, 8)), (3, (3, 5, 7, 8)), (3, (3, 5, 7, 9))]]
ARP = [(0, 2, 1, 3, 2, 1), (0, 1, 2, 3, 2, 1), (0, 2, 3, 1, 3, 2), (0, 1, 3, 2, 3, 1)]
SC = (0, 2, 4, 5, 7, 9, 11); deg = lambda k: 12 * (k // 7) + SC[k % 7]

def compose(total, style, seed):
    rng = np.random.default_rng(seed); play, up = PLAY[style]; key = 48 + int(rng.permutation([0, 2, 3, 5, 7, 9])[0]); step = 60 / rng.uniform(62, 74) / 2; bar = 6 * step
    n = int((total + 5) * SR); dry, pd = np.zeros((n, 2)), np.zeros((n, 2)); prog, arp = PROG[seed % 4], ARP[(seed // 2) % 4]; mel = 9
    def add(buf, s, t, pan=.5):
        i = int(max(0, t) * SR); s = s[: n - i]; buf[i:i + len(s)] += s if s.ndim == 2 else s[:, None] * [1 - pan * .6, .4 + pan * .6]
    for b in range(int(np.ceil(total / bar))):
        root, ch = prog[b % 4]; t0 = b * bar; add(pd, pad([key + deg(c) for c in ch[:3]], bar), t0)
        add(dry, play(hz(key + deg(root) - 12 + up), bar, .30, rng), t0, .4)
        for i, a in enumerate(arp):
            if i: add(dry, play(hz(key + deg(ch[a]) + up), step * 1.6, .17 * rng.uniform(.8, 1.1), rng), t0 + i * step + rng.normal(0, .008), .3 + .1 * i)
        if b % 2 or b > 2:
            for i in ((0, 3) if rng.random() < .6 else (2, 4)):   # sparse melody on chord tones, small leaps
                mel = min((c + 7 for c in ch), key=lambda c: abs(c - mel - rng.integers(-2, 3))); add(dry, play(hz(key + deg(mel) + up), step * 3, .22, rng), t0 + i * step + .01, .6)
    ir_n = int(2.2 * SR); ir = rng.standard_normal((ir_n, 2)) * np.exp(-np.arange(ir_n) / SR * 2.6)[:, None]; ir = lp(ir, 3500) / 60
    x = lp(dry, 5200) + pd; x = x + .32 * np.stack([fftconvolve(x[:, c], ir[:, c])[:n] for c in (0, 1)], 1)
    x = x[: int(total * SR)]; t = np.arange(len(x)) / SR; x *= (np.clip(t / .25, 0, 1) * np.clip((total - t) / 1.6, 0, 1))[:, None]
    return x / np.abs(x).max() * .7

def save(x, path):
    with wave.open(path, "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
AF = ["-af", "loudnorm=I=-18:TP=-2:LRA=11", "-c:a", "aac", "-b:a", "192k", "-ar", "48000"]
def mux(video, wav, out): subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", video, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", *AF, "-shortest", "-movflags", "+faststart", out], check=True)
if __name__ == "__main__":
    v, style, seed = sys.argv[1], sys.argv[2], int(sys.argv[3]); d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v]))
    save(compose(d, style, seed), v + ".wav"); mux(v, v + ".wav", v + ".new.mp4"); os.remove(v + ".wav"); os.replace(v + ".new.mp4", v); print("ok", v, style, seed)
