"""Synthesizes an original soundtrack for a reel from its cue sheet.

Music richness follows the budget tier ("jemon khajna temon bajna"):
  level 0: tanpura drone only   level 1: + santoor melody   level 2: + tabla (keherwa)
  level 3: + string pad          level 4: + bass + dhak
SFX (impact, whoosh, bell, ...) come from the cue list exported by the page.
Usage: python audio.py out/<id>.cues.json out/<id>.wav
"""
import json, sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 44100
RNG = np.random.default_rng(7)
BPM = 84
BEAT = 60 / BPM
EIGHTH = BEAT / 2
BAR = BEAT * 4


def ta(d):
    return np.arange(int(d * SR)) / SR


def filt(x, kind, f, order=2):
    sos = butter(order, f, btype=kind, fs=SR, output='sos')
    return sosfilt(sos, x)


def place(buf, sig, t0, gain=1.0, pan=0.0):
    i = int(round(t0 * SR))
    if sig.ndim == 1:
        a = np.pi / 4 * (pan + 1)
        sig = np.vstack([sig * np.cos(a), sig * np.sin(a)]) * 1.4142
    if i < 0:
        sig = sig[:, -i:]
        i = 0
    n = min(sig.shape[1], buf.shape[1] - i)
    if n > 0:
        buf[:, i:i + n] += sig[:, :n] * gain


# ---------------------------------------------------------------- instruments
def santoor(f, dur=2.4, bright=1.0):
    t = ta(dur)
    y = np.zeros_like(t)
    for m, a in [(1, 1.0), (2.0, .45 * bright), (3.0, .22 * bright), (4.01, .12 * bright), (5.02, .07 * bright), (6.6, .03 * bright)]:
        dec = 2.2 + 1.5 * m
        y += a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * dec)
        y += .55 * a * np.sin(2 * np.pi * f * m * 1.0035 * t + .7) * np.exp(-t * (dec + .3))
    y *= 1 - np.exp(-t * 900)
    hit = filt(RNG.standard_normal(len(t)), 'highpass', 2500) * np.exp(-t * 140) * .12
    return (y + hit) * .45


def bell(f=1318.5, dur=3.2, idx=4.0):
    t = ta(dur)
    I = idx * np.exp(-t * 3)
    y = np.sin(2 * np.pi * f * t + I * np.sin(2 * np.pi * f * 1.4 * t)) * np.exp(-t * 1.5)
    y += .45 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 3.2)
    y += .25 * np.sin(2 * np.pi * f * 3.98 * t) * np.exp(-t * 5)
    return y * (1 - np.exp(-t * 700)) * .45


def tanpura(f, dur=3.4):
    t = ta(dur)
    y = np.zeros_like(t)
    for m in range(1, 16):
        env = np.exp(-t * (.8 + .12 * m)) * (1 - np.exp(-t * (40 / m)))
        y += (1 / m ** .85) * np.sin(2 * np.pi * f * m * t + m * .3) * env
    return filt(y, 'lowpass', 3200) * .1


def pad_chord(freqs, dur, bright=2600):
    t = ta(dur + .8)
    L = np.zeros_like(t)
    R = np.zeros_like(t)
    for f in freqs:
        for det, side in [(-.0045, 0), (.0045, 1), (0, 2)]:
            ff = f * (1 + det)
            ph = RNG.uniform(0, 6.28)
            y = sum((1 / m) * np.sin(2 * np.pi * ff * m * t + ph * m) for m in range(1, 10))
            if side == 0:
                L += y
            elif side == 1:
                R += y
            else:
                L += .7 * y
                R += .7 * y
    env = np.minimum(1, t / .55) * np.where(t > dur, np.exp(-(t - dur) * 5), 1)
    L = filt(L * env, 'lowpass', bright)
    R = filt(R * env, 'lowpass', bright)
    return np.vstack([L, R]) * .05


def bass(f, dur=1.2):
    t = ta(dur)
    y = (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 2.6) * (1 - np.exp(-t * 300))
    return y * .55


def tabla_na(f=587.3, dec=9, amp=1.0):
    t = ta(.9)
    y = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * dec * (1 + .4 * k)) for k, (m, a) in enumerate([(1, 1), (2, .5), (3, .3), (4.2, .15)]))
    click = filt(RNG.standard_normal(len(t)), 'bandpass', [2000, 6000]) * np.exp(-t * 180) * .4
    return (y * (1 - np.exp(-t * 2000)) + click) * .35 * amp


def tabla_ge(amp=1.0):
    t = ta(.8)
    f = 72 + 40 * np.exp(-t * 9)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5) * (1 - np.exp(-t * 600))
    return y * .7 * amp


def tabla_ti():
    t = ta(.12)
    return filt(RNG.standard_normal(len(t)), 'bandpass', [2500, 7000]) * np.exp(-t * 60) * .22


def tabla_ka():
    t = ta(.12)
    return filt(RNG.standard_normal(len(t)), 'lowpass', 900) * np.exp(-t * 45) * .45


def dhak(amp=1.0):
    t = ta(.7)
    f = 95 + 70 * np.exp(-t * 14)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6)
    stick = filt(RNG.standard_normal(len(t)), 'bandpass', [700, 3500]) * np.exp(-t * 55) * .6
    return (body + stick) * .55 * amp


# ---------------------------------------------------------------- sfx
def sfx_impact(soft=False):
    d = 2.2
    t = ta(d)
    f = 32 + 48 * np.exp(-t * 6)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2)
    tom = np.sin(2 * np.pi * np.cumsum(70 + 90 * np.exp(-t * 20)) / SR) * np.exp(-t * 7)
    nz = filt(RNG.standard_normal(len(t)), 'lowpass', 2500) * np.exp(-t * 14)
    y = sub * .9 + tom * .5 + nz * .35
    return y * (.5 if soft else 1.0)


def sfx_boom(soft=False):
    t = ta(3.0)
    f = 28 + 30 * np.exp(-t * 3)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.3) + filt(RNG.standard_normal(len(t)), 'lowpass', 400) * np.exp(-t * 4) * .5
    return y * (.55 if soft else .95)


def sfx_whoosh(dur=.5, soft=False):
    t = ta(dur)
    x = t / dur
    n = RNG.standard_normal(len(t))
    lo, mid, hi = filt(n, 'lowpass', 700), filt(n, 'bandpass', [1200, 3500]), filt(n, 'highpass', 5000)
    y = lo * np.clip(1 - 2 * x, 0, 1) + mid * np.sin(np.pi * x) + hi * np.clip(2 * x - 1, 0, 1)
    y *= np.sin(np.pi * x) ** 1.5
    return y * (.18 if soft else .32)


def sfx_riser(dur=.6):
    t = ta(dur)
    x = t / dur
    n = filt(RNG.standard_normal(len(t)), 'highpass', 1500) * x ** 2 * .25
    s = np.sin(2 * np.pi * np.cumsum(200 + 900 * x ** 2) / SR) * x ** 2 * .15
    return n + s


def sfx_shimmer():
    notes = [1174.7, 1318.5, 1480.0, 1760.0, 1975.5, 2349.3, 2637.0, 2960.0]
    out = np.zeros(int(2.2 * SR))
    for k, f in enumerate(notes):
        s = santoor(f, 1.6, bright=.5)
        i = int(k * .045 * SR)
        out[i:i + len(s)] += s[:len(out) - i] * (.8 - k * .05)
    return out * .5


def sfx_pop():
    t = ta(.14)
    f = 300 + 700 * np.exp(-t * 35)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 28) * .35


def sfx_tap():
    t = ta(.1)
    return (np.sin(2 * np.pi * 1300 * t) * np.exp(-t * 70) * .3 + filt(RNG.standard_normal(len(t)), 'bandpass', [1500, 4000]) * np.exp(-t * 120) * .25)


def sfx_stamp():
    t = ta(.5)
    y = np.sin(2 * np.pi * np.cumsum(50 + 60 * np.exp(-t * 25)) / SR) * np.exp(-t * 9)
    return y * .8 + filt(RNG.standard_normal(len(t)), 'lowpass', 1800) * np.exp(-t * 30) * .4


# ---------------------------------------------------------------- composition
SA = 293.66
DEG = {-2: 220.0, -1: 246.94, 0: 293.66, 1: 329.63, 2: 369.99, 3: 440.0, 4: 493.88, 5: 587.33, 6: 659.26, 7: 739.99, 8: 880.0}
MELODY = [
    [5, 3, 4, 3, 2, None, 3, None],
    [2, 1, 2, 3, 2, 1, 0, None],
    [3, 4, 5, 6, 5, None, 4, 3],
    [2, None, 3, 2, 1, None, 0, None],
    [0, 2, 3, 5, 4, 3, 4, 5],
    [7, 6, 5, None, 4, 5, 3, None],
    [2, 3, 4, 3, 2, 1, 2, 3],
    [0, None, None, None, -2, 0, None, None],
]
CHORDS = [  # D  Bm  G  A
    ([146.83, 185.0, 220.0], 73.42), ([123.47, 146.83, 185.0], 61.74),
    ([98.0, 123.47, 146.83], 49.0), ([110.0, 138.59, 164.81], 55.0),
]
KEHERWA = ['dha', 'ge', 'na', 'ti', 'na', 'ka', 'dhi', 'na']


def level_env(music, n, thr):
    g = np.zeros(n)
    for s in music:
        if s['level'] >= thr:
            g[int(s['start'] * SR):int(s['end'] * SR)] = 1
    w = int(.25 * SR)
    c = np.cumsum(np.concatenate([[0], g]))
    sm = (c[w:] - c[:-w]) / w
    return np.concatenate([np.full(w // 2, sm[0]), sm, np.full(n - len(sm) - w // 2, sm[-1])])[:n]


def main(cue_path, out_path):
    meta = json.load(open(cue_path, encoding='utf-8'))
    dur = meta['duration']
    music = meta['music']
    n = int((dur + .05) * SR)
    layers = {k: np.zeros((2, n)) for k in ['drone', 'santoor', 'tabla', 'pad', 'low']}
    sfx = np.zeros((2, n))

    # drone runs from the start
    pat = [SA * .75 / 2 * 2, SA, SA, SA / 2]
    t = 0.0
    k = 0
    while t < dur:
        place(layers['drone'], tanpura(pat[k % 4] / 2), t, .9, pan=-.25 + .5 * (k % 2))
        t += .72
        k += 1

    ms = next((s['start'] for s in music if s['level'] >= 1), 0.0)
    bars = int(np.ceil((dur - ms) / BAR)) + 1
    for b in range(bars):
        t0 = ms + b * BAR
        if t0 >= dur:
            break
        phrase = MELODY[b % 8]
        for e, d in enumerate(phrase):
            if d is None:
                continue
            tt = t0 + e * EIGHTH
            place(layers['santoor'], santoor(DEG[d]), tt, .55 if e % 2 == 0 else .42, pan=.18)
            if e % 4 == 3 and b % 2 == 1:  # little santoor roll
                place(layers['santoor'], santoor(DEG[min(8, d + 1)]), tt + EIGHTH / 2, .25, pan=.25)
        for e, bol in enumerate(KEHERWA):
            tt = t0 + e * EIGHTH
            if bol in ('dha', 'ge', 'dhi'):
                place(layers['tabla'], tabla_ge(1.0 if e == 0 else .7), tt, 1.0)
            if bol in ('dha', 'na'):
                place(layers['tabla'], tabla_na(amp=1.0 if e in (0, 4) else .75), tt, 1.0, pan=.1)
            if bol == 'dhi':
                place(layers['tabla'], tabla_na(dec=5, amp=.8), tt, 1.0, pan=.1)
            if bol == 'ti':
                place(layers['tabla'], tabla_ti(), tt, 1.0, pan=.15)
            if bol == 'ka':
                place(layers['tabla'], tabla_ka(), tt, 1.0, pan=-.1)
        chord, root = CHORDS[(b // 2) % 4]
        if b % 2 == 0:
            place(layers['pad'], pad_chord(chord, BAR * 2), t0, 1.0)
        for e in (0, 3, 4):
            place(layers['low'], bass(root * (2 if e == 3 else 1)), t0 + e * EIGHTH, .9 if e == 0 else .6)
        for e, a in [(0, 1.0), (3, .6), (4, .85), (6, .6), (7, .5)]:
            place(layers['low'], dhak(a), t0 + e * EIGHTH, .8, pan=-.15)

    for c in meta['cues']:
        tp, t0 = c['type'], c['t']
        soft = bool(c.get('soft'))
        if tp == 'impact':
            place(sfx, sfx_impact(soft), t0, 1.0)
        elif tp == 'boom':
            place(sfx, sfx_boom(soft), t0, 1.0)
        elif tp == 'whoosh':
            place(sfx, sfx_whoosh(c.get('dur', .5), soft), t0 - c.get('dur', .5) * .5, 1.0)
        elif tp == 'riser':
            d = c.get('dur', .6)
            place(sfx, sfx_riser(d), t0, 1.0)
        elif tp == 'bell':
            place(sfx, bell(880.0) + .7 * bell(1318.5), t0, .9)
        elif tp == 'chime':
            place(sfx, bell(1760.0, idx=2.5), t0, .6)
        elif tp == 'shimmer':
            place(sfx, sfx_shimmer(), t0, .8)
        elif tp == 'pop':
            place(sfx, sfx_pop(), t0, 1.0)
        elif tp == 'tick':
            place(sfx, santoor(DEG[min(8, 3 + c.get('i', 0))] * 2, 1.4), t0, .55, pan=.2)
        elif tp == 'tap':
            place(sfx, sfx_tap(), t0, 1.0)
        elif tp == 'stamp':
            place(sfx, sfx_stamp(), t0, 1.0)

    gains = {'drone': (0, .55), 'santoor': (1, 1.0), 'tabla': (2, .9), 'pad': (3, 1.0), 'low': (4, .75)}
    mix = np.zeros((2, n))
    for k, (thr, g) in gains.items():
        mix += layers[k] * level_env(music, n, thr) * g
    # duck music slightly under sfx-heavy hook
    mix += sfx * 1.1

    # reverb
    ir_t = ta(2.4)
    ir = np.vstack([filt(RNG.standard_normal(len(ir_t)), 'lowpass', 5000) * np.exp(-ir_t * 2.6) for _ in range(2)])
    ir /= np.sqrt((ir ** 2).sum(axis=1, keepdims=True))
    wet = np.vstack([fftconvolve(mix[i], ir[i])[:n] for i in range(2)])
    out = mix + wet * .32
    out = np.vstack([filt(ch, 'highpass', 28) for ch in out])

    fade = np.ones(n)
    fl = int(1.2 * SR)
    fade[-fl:] = np.linspace(1, 0, fl) ** 1.5
    fade[:int(.02 * SR)] = np.linspace(0, 1, int(.02 * SR))
    out *= fade
    out /= np.max(np.abs(out)) + 1e-9
    out = np.tanh(1.6 * out) / np.tanh(1.6) * .93
    wavfile.write(out_path, SR, (out.T * 32767).astype(np.int16))
    print('audio ok', out_path, f'{dur:.2f}s')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
