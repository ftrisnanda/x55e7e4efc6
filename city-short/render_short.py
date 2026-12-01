#!/usr/bin/env python3
"""Render the 60s Engineers vs Artists city Short (portrait 1080x1920, 30fps).

Pixel-art city: top-down map scenes + voxel-style cutaways + charts.
Internal canvas 360x640, upscaled NEAREST x3 to 1080x1920.
Shard-capable: --start-frame/--end-frame renders only that frame range.

usage:
  python render_short.py build/plan.json --out out/short-silent.mp4
  python render_short.py build/plan.json --png 2,14,25,37,50 --png-dir build/preview
  python render_short.py build/plan.json --start-frame 0 --end-frame 90 --out build/seg_00.mp4
  python render_short.py build/plan.json --bench
"""
import argparse, bisect, json, math, os, random, subprocess, sys, time
import numpy as np
from PIL import Image, ImageDraw, ImageFont

def _find_font(name):
    here = os.path.dirname(os.path.abspath(__file__))
    cands = [os.path.join(here, "assets", "fonts", name),
             os.path.join(here, "..", "assets", "fonts", name),
             os.path.join("/home/hatch/workspace/survival-sim-video/assets/fonts", name)]
    for c in cands:
        if os.path.exists(c):
            return c
    return cands[0]

FONT_B = _find_font("DejaVuSans-Bold.ttf")
FONT_M = _find_font("DejaVuSansMono-Bold.ttf")

IW, IH = 360, 640          # internal pixel-art canvas
OW, OH = 1080, 1920        # output
YELLOW = (255, 214, 10)
TEAL = (43, 179, 163)      # Meridian / Engineers
ORANGE = (240, 138, 36)    # Canvas City / Artists
SKIN = [(236, 188, 150), (198, 140, 100), (150, 100, 70), (110, 72, 50)]
HAIR = [(30, 20, 15), (70, 45, 25), (15, 15, 15), (110, 70, 30)]

_fonts = {}
def font(path, size):
    k = (path, int(size))
    if k not in _fonts:
        _fonts[k] = ImageFont.truetype(path, int(size))
    return _fonts[k]

def txt(d, xy, s, f, fill=(255, 255, 255), anchor="la", stroke=0, sfill=(0, 0, 0)):
    d.text(xy, s, font=f, fill=fill, anchor=anchor, stroke_width=int(round(stroke)), stroke_fill=sfill)

def panel(d, box, fill=(18, 26, 48), outline=(90, 110, 160), w=2):
    d.rectangle(box, fill=fill, outline=outline, width=max(1, w))

def sky(img, mood):
    top, bot = {"day": ((126, 200, 240), (207, 234, 245)),
                "dusk": ((96, 62, 128), (250, 150, 90)),
                "night": ((10, 14, 40), (28, 34, 78))}.get(mood, ((126, 200, 240), (207, 234, 245)))
    g = np.linspace(0, 1, IH, dtype=np.float32)[:, None, None]
    arr = (np.array(top, np.float32) * (1 - g) + np.array(bot, np.float32) * g) * np.ones((1, IW, 1), np.float32)
    img.paste(Image.fromarray(arr.astype(np.uint8)), (0, 0))

def tint(img, mood):
    if mood == "dusk":
        return Image.blend(img, Image.new("RGB", img.size, (255, 170, 110)), 0.18)
    if mood == "night":
        return Image.blend(img, Image.new("RGB", img.size, (20, 26, 70)), 0.35)
    return img

# --------------------------------------------------------------------------- characters
# Each named character: distinct silhouette + palette + hat/prop. Pixel art reads
# silhouettes, not faces. Heights are in internal px (canvas 360x640).
def char_base(d, x, by, h, skin, hair_c, shirt, pants, bob=0, expr="neutral"):
    """Simple pixel person. Returns head-top y."""
    y = by - h - bob
    leg = max(4, h // 5)
    torso = h - leg - max(6, h // 4)
    head = max(6, h // 4)
    d.rectangle([x - 2, y + head + torso, x + 2, by - bob], fill=pants)
    d.rectangle([x + 3, y + head + torso, x + 7, by - bob], fill=pants)
    d.rectangle([x - 3, y + head, x + 8, y + head + torso], fill=shirt)
    d.rectangle([x - 5, y + head + 1, x - 4, y + head + torso - 2], fill=skin)   # arms
    d.rectangle([x + 9, y + head + 1, x + 10, y + head + torso - 2], fill=skin)
    d.rectangle([x, y, x + 8, y + head], fill=skin)
    d.rectangle([x, y, x + 8, y + 2], fill=hair_c)
    d.point((x + 2, y + head // 2 + 1), fill=(20, 20, 20))
    d.point((x + 6, y + head // 2 + 1), fill=(20, 20, 20))
    # expression: the face that makes each character "have character"
    if expr == "serious":      # Mara: straight mouth, level brow
        d.line([(x + 2, y + head - 3), (x + 6, y + head - 3)], fill=(120, 60, 50), width=1)
        d.line([(x + 1, y + head // 2 - 2), (x + 7, y + head // 2 - 2)], fill=(60, 40, 30), width=1)
    elif expr == "laugh":      # Tomas: open laughing mouth
        d.ellipse([x + 2, y + head - 4, x + 6, y + head - 1], fill=(120, 40, 40))
    elif expr == "focus":      # June: angled brow, small straight mouth
        d.line([(x + 1, y + head // 2 - 2), (x + 3, y + head // 2 - 1)], fill=(60, 40, 30), width=1)
        d.line([(x + 5, y + head // 2 - 1), (x + 7, y + head // 2 - 2)], fill=(60, 40, 30), width=1)
        d.line([(x + 3, y + head - 3), (x + 5, y + head - 3)], fill=(120, 60, 50), width=1)
    elif expr == "relaxed":    # Felix: easy smile
        d.arc([x + 1, y + head - 5, x + 7, y + head - 1], 0, 180, fill=(120, 60, 50))
    else:
        d.line([(x + 3, y + head - 3), (x + 5, y + head - 3)], fill=(120, 60, 50), width=1)
    return y

def draw_mara(d, x, by, bob=0):
    """Tall thin, teal jacket, yellow hard hat, glasses, blueprint tube on shoulder."""
    y = char_base(d, x, by, 56, SKIN[0], HAIR[2], (32, 120, 110), (70, 78, 90), bob, expr="serious")
    d.ellipse([x - 1, y - 3, x + 9, y + 3], fill=(255, 214, 10))          # hard hat
    d.rectangle([x - 3, y + 2, x + 11, y + 4], fill=(230, 180, 0))
    d.rectangle([x + 1, y + 4, x + 7, y + 6], fill=(255, 255, 255))      # glasses
    d.line([(x + 11, y + 2), (x + 16, y - 8)], fill=(235, 230, 210), width=3)  # blueprint tube
    d.line([(x + 11, y + 2), (x + 16, y - 8)], fill=(120, 140, 180), width=1)

def draw_tomas(d, x, by, bob=0):
    """Short broad, orange hi-vis vest, white helmet, big wrench."""
    y = char_base(d, x, by, 40, SKIN[1], HAIR[0], (240, 120, 20), (40, 48, 80), bob, expr="laugh")
    d.rectangle([x - 3, y + 10, x + 8, y + 24], fill=(255, 140, 30))      # hi-vis vest
    d.rectangle([x - 3, y + 14, x + 8, y + 16], fill=(220, 220, 220))     # reflective stripe
    d.ellipse([x - 1, y - 3, x + 9, y + 3], fill=(245, 245, 245))         # white helmet
    d.rectangle([x - 3, y + 2, x + 11, y + 4], fill=(220, 220, 220))
    d.line([(x + 11, y + 16), (x + 20, y + 4)], fill=(150, 155, 165), width=3)  # wrench
    d.ellipse([x + 17, y + 1, x + 23, y + 7], fill=(150, 155, 165))

def draw_june(d, x, by, bob=0):
    """Tall lanky, red beret, paint-splattered apron, huge brush on back."""
    y = char_base(d, x, by, 54, SKIN[0], HAIR[1], (235, 235, 235), (60, 70, 120), bob, expr="focus")
    d.rectangle([x - 3, y + 10, x + 8, y + 26], fill=(245, 245, 245))     # apron
    for (px, py, c) in [(x, y + 14, (230, 40, 120)), (x + 5, y + 20, (40, 180, 180)),
                        (x + 2, y + 24, (255, 214, 10)), (x + 6, y + 12, (120, 80, 200))]:
        d.point((px, py), fill=c); d.point((px + 1, py), fill=c)
    d.ellipse([x - 1, y - 4, x + 10, y + 2], fill=(200, 40, 50))          # red beret
    d.rectangle([x - 3, y + 1, x + 12, y + 3], fill=(180, 30, 40))
    d.line([(x - 4, y + 2), (x - 10, y - 12)], fill=(120, 74, 40), width=3)   # big brush
    d.ellipse([x - 13, y - 17, x - 7, y - 11], fill=(255, 200, 40))

def draw_felix(d, x, by, bob=0):
    """Medium lean, wide-brim straw hat, rainbow scarf, ukulele."""
    y = char_base(d, x, by, 46, SKIN[2], HAIR[3], (240, 120, 40), (110, 60, 140), bob, expr="relaxed")
    d.ellipse([x - 5, y - 2, x + 13, y + 3], fill=(220, 190, 120))        # straw hat
    d.ellipse([x, y - 5, x + 8, y + 1], fill=(200, 170, 100))
    for i, c in enumerate([(230, 40, 60), (255, 200, 0), (60, 200, 90), (80, 120, 255)]):
        d.rectangle([x - 2 + i * 3, y + 10, x + i * 3, y + 13], fill=c)   # rainbow scarf
    d.ellipse([x + 9, y + 16, x + 17, y + 24], fill=(150, 95, 50))        # ukulele
    d.line([(x + 15, y + 18), (x + 22, y + 10)], fill=(120, 74, 40), width=2)

CHARS = {"Mara Voss": draw_mara, "Tomas Reyes": draw_tomas,
         "June Park": draw_june, "Felix Okafor": draw_felix}

# --------------------------------------------------------------------------- character close-ups (rev 2)
# Fachri (1 Dec 2026): cutaway characters must be CLOSE-UP — big in frame,
# face/silhouette/hat/prop readable, not tiny figures in a wide shot.
# paste_char draws the character on a magenta-keyed canvas, scales it NEAREST
# (keeps the pixel-art look) and pastes it large in the foreground.
# Scale 3.2 -> character ~180 internal px tall (~30% of the 640 frame, ~570
# px on screen); duo scenes use 2.4 so both fit side by side.
def _char_sprite(fn, scale):
    tmp = Image.new("RGB", (96, 96), (255, 0, 255))
    dd = ImageDraw.Draw(tmp)
    fn(dd, 42, 82)
    tmp = tmp.resize((int(96 * scale), int(96 * scale)), Image.NEAREST)
    arr = np.array(tmp)
    mask = ((arr[:, :, 0] != 255) | (arr[:, :, 1] != 0) | (arr[:, :, 2] != 255))
    return tmp, Image.fromarray((mask * 255).astype("uint8"))

def paste_char(img, fn, cx, by, scale):
    """Paste character fn large, feet at (cx, by). Returns head-top y."""
    spr, mask = _char_sprite(fn, scale)
    img.paste(spr, (int(cx - 46 * scale), int(by - 82 * scale)), mask)


# --------------------------------------------------------------------------- portrait close-ups (rev 3)
# Fachri (1 Dec 2026): "kurang besar, closeupnya kaya foto portrait gt lho,
# berekspresi, kaya foto ktp gede gt. jd keliatan personal"
# So cutaways are now ID-PHOTO PORTRAITS: head + shoulders fill ~60-70% of
# frame height, face in the centre and BIG. Faces are drawn directly at
# portrait scale (not a scaled-up tiny sprite), so eyes / brows / nose /
# mouth are several px each and readable without zoom.
# Face geometry per character (head_w, head_h, jaw inset, skin):
PORTRAIT = {
    "Mara Voss":   {"w": 132, "h": 176, "jaw": 14, "skin": SKIN[0], "shirt": (32, 120, 110)},
    "Tomas Reyes": {"w": 168, "h": 152, "jaw": 8,  "skin": SKIN[1], "shirt": (240, 120, 20)},
    "June Park":   {"w": 142, "h": 186, "jaw": 12, "skin": SKIN[0], "shirt": (235, 235, 235)},
    "Felix Okafor": {"w": 152, "h": 168, "jaw": 10, "skin": SKIN[2], "shirt": (110, 60, 140)},
}

def _portrait_face(d, who, cx, top, expr):
    """Draw one big face. Returns (head_top, chin_y, head_w, head_h)."""
    spec = PORTRAIT[who]
    w, h, jaw, skin = spec["w"], spec["h"], spec["jaw"], spec["skin"]
    x0, x1 = cx - w // 2, cx + w // 2
    # jaw: top wide, chin narrower
    d.polygon([(x0, top + 14), (x1, top + 14), (x1 - jaw, top + h),
               (x0 + jaw, top + h)], fill=skin, outline=(90, 60, 45))
    d.rectangle([x0 - 6, top + h * 0.42, x0 + 2, top + h * 0.58], fill=skin)   # ears
    d.rectangle([x1 - 2, top + h * 0.42, x1 + 6, top + h * 0.58], fill=skin)
    # hair at the sides (under the hat)
    hair_c = {"Mara Voss": HAIR[2], "Tomas Reyes": HAIR[0],
              "June Park": HAIR[1], "Felix Okafor": HAIR[3]}[who]
    d.rectangle([x0, top + 8, x0 + 10, top + h * 0.55], fill=hair_c)
    d.rectangle([x1 - 10, top + 8, x1, top + h * 0.55], fill=hair_c)
    if who == "June Park":  # long hair down past the chin
        d.rectangle([x0 - 2, top + h * 0.5, x0 + 10, top + h + 26], fill=hair_c)
        d.rectangle([x1 - 10, top + h * 0.5, x1 + 2, top + h + 26], fill=hair_c)
    ey = top + int(h * 0.40)
    exl, exr = cx - int(w * 0.22), cx + int(w * 0.22)
    # eyes: dark, with a white glint — big enough to read at 1080p
    for ex in (exl, exr):
        d.rectangle([ex - 6, ey - 7, ex + 6, ey + 7], fill=(18, 16, 14))
        d.rectangle([ex - 4, ey - 5, ex - 1, ey - 2], fill=(255, 255, 255))
    # brows — angle carries the expression. Angled-in (inner end LOWER) reads
    # angry/focused: only focus/tense/determined use it. Laugh/relaxed/serious
    # are horizontal — an angled brow on a smiling mouth reads as angry.
    if expr in ("focus", "tense", "determined"):
        slope = {"focus": 6, "tense": 10, "determined": 4}[expr]
        d.line([(exl - 9, ey - 24), (exl + 9, ey - 24 + slope)], fill=(45, 28, 16), width=4)
        d.line([(exr - 9, ey - 24 + slope), (exr + 9, ey - 24)], fill=(45, 28, 16), width=4)
    else:
        d.line([(exl - 9, ey - 20), (exl + 9, ey - 20)], fill=(45, 28, 16), width=4)
        d.line([(exr - 9, ey - 20), (exr + 9, ey - 20)], fill=(45, 28, 16), width=4)
    # nose
    d.rectangle([cx - 4, ey + 16, cx + 4, ey + 34], fill=(170, 125, 90) if skin == SKIN[0] else (140, 95, 65))
    d.rectangle([cx - 7, ey + 32, cx + 7, ey + 36], fill=(150, 105, 75) if skin == SKIN[0] else (120, 80, 55))
    my = top + int(h * 0.80)
    mouth_c = (120, 55, 45)
    if expr == "serious":       # Mara: straight, pressed lips
        d.line([(cx - 18, my), (cx + 18, my)], fill=mouth_c, width=4)
    elif expr == "laugh":       # Tomas: wide open laugh, teeth on top
        d.ellipse([cx - 22, my - 6, cx + 22, my + 16], fill=(110, 35, 35))
        d.rectangle([cx - 22, my - 6, cx + 22, my + 2], fill=(255, 255, 255))
        d.ellipse([cx - 10, my + 6, cx + 10, my + 14], fill=(200, 90, 90))
    elif expr == "focus":       # June: small firm mouth, lips pressed
        d.line([(cx - 12, my), (cx + 12, my)], fill=mouth_c, width=4)
        d.line([(cx - 12, my), (cx - 16, my - 3)], fill=mouth_c, width=3)
    elif expr == "relaxed":     # Felix: easy smile
        d.arc([cx - 20, my - 12, cx + 20, my + 12], 0, 180, fill=mouth_c, width=4)
    elif expr == "tense":       # June in the fire: downturned, gritted mouth
        d.arc([cx - 18, my - 2, cx + 18, my + 16], 180, 360, fill=mouth_c, width=4)
        d.line([(cx - 16, my + 2), (cx + 16, my + 2)], fill=(255, 255, 255), width=3)
    elif expr == "determined":  # June repainting: firm straight mouth, set jaw
        d.line([(cx - 16, my), (cx + 16, my)], fill=mouth_c, width=5)
    if who == "Mara Voss":     # glasses over the eyes
        for ex in (exl, exr):
            d.rectangle([ex - 10, ey - 11, ex + 10, ey + 11], outline=(245, 245, 245), width=2)
        d.line([(exl + 10, ey), (exr - 10, ey)], fill=(245, 245, 245), width=2)
    if who == "June Park":      # paint flecks on the cheek
        for (px, py, c) in [(cx - 34, my - 22, (230, 40, 120)), (cx + 36, my - 14, (40, 180, 180)),
                            (cx - 30, my - 6, (255, 214, 10))]:
            d.rectangle([px, py, px + 5, py + 5], fill=c)
    return top, top + h, w, h

def _portrait_hat(d, who, cx, top):
    spec = PORTRAIT[who]
    w = spec["w"]
    if who == "Mara Voss":
        d.ellipse([cx - w // 2 - 4, top - 22, cx + w // 2 + 4, top + 16], fill=(255, 214, 10))
        d.rectangle([cx - w // 2 - 10, top + 6, cx + w // 2 + 10, top + 14], fill=(230, 180, 0))
        d.rectangle([cx - 6, top - 26, cx + 6, top - 14], fill=(255, 214, 10))
    elif who == "Tomas Reyes":
        d.ellipse([cx - w // 2 - 4, top - 20, cx + w // 2 + 4, top + 14], fill=(245, 245, 245))
        d.rectangle([cx - w // 2 - 10, top + 4, cx + w // 2 + 10, top + 12], fill=(220, 220, 220))
    elif who == "June Park":
        d.ellipse([cx - w // 2 - 14, top - 26, cx + w // 2 + 6, top + 8], fill=(200, 40, 50))
        d.rectangle([cx - w // 2 - 16, top - 2, cx + w // 2 + 8, top + 6], fill=(180, 30, 40))
        d.ellipse([cx + w // 2 - 18, top - 30, cx + w // 2 - 6, top - 22], fill=(200, 40, 50))
    elif who == "Felix Okafor":
        d.ellipse([cx - w // 2 - 26, top - 6, cx + w // 2 + 26, top + 12], fill=(220, 190, 120))
        d.ellipse([cx - w // 2 + 6, top - 24, cx + w // 2 - 6, top + 4], fill=(200, 170, 100))
        d.rectangle([cx - w // 2 + 6, top - 4, cx + w // 2 - 6, top + 2], fill=(150, 110, 60))

def _portrait_shoulders(d, who, cx, chin, half_w):
    spec = PORTRAIT[who]
    shirt = spec["shirt"]
    d.rectangle([cx - half_w, chin + 8, cx + half_w, 446], fill=shirt)
    d.rectangle([cx - 16, chin + 2, cx + 16, chin + 22], fill=spec["skin"])  # neck
    if who == "Mara Voss":
        d.rectangle([cx - 16, chin + 8, cx + 16, chin + 30], fill=(245, 245, 245))  # collar
        d.line([(cx + half_w - 34, chin + 20), (cx + half_w - 8, chin - 28)], fill=(235, 230, 210), width=7)
        d.line([(cx + half_w - 34, chin + 20), (cx + half_w - 8, chin - 28)], fill=(120, 140, 180), width=2)
    elif who == "Tomas Reyes":
        d.rectangle([cx - half_w, chin + 34, cx + half_w, chin + 46], fill=(220, 220, 220))  # reflective stripe
        d.line([(cx - half_w + 14, chin + 10), (cx - half_w + 2, chin - 30)], fill=(150, 155, 165), width=7)  # wrench at outer edge
        d.ellipse([cx - half_w - 2, chin - 44, cx - half_w + 14, chin - 28], fill=(150, 155, 165))
    elif who == "June Park":
        d.rectangle([cx - half_w, chin + 8, cx + half_w, 446], fill=(245, 245, 245))  # apron
        for (px, py, c) in [(cx - 40, chin + 40, (230, 40, 120)), (cx + 20, chin + 60, (40, 180, 180)),
                            (cx - 10, chin + 80, (255, 214, 10)), (cx + 44, chin + 36, (120, 80, 200))]:
            d.rectangle([px, py, px + 6, py + 6], fill=c)
        d.line([(cx - half_w + 8, chin + 6), (cx - half_w - 4, chin - 34)], fill=(120, 74, 40), width=9)  # brush at edge
        d.ellipse([cx - half_w - 12, chin - 46, cx - half_w + 2, chin - 32], fill=(255, 200, 40))
    elif who == "Felix Okafor":
        for i, c in enumerate([(230, 40, 60), (255, 200, 0), (60, 200, 90), (80, 120, 255)]):
            d.rectangle([cx - 40 + i * 20, chin + 10, cx - 40 + i * 20 + 20, chin + 26], fill=c)
        d.ellipse([cx + half_w - 44, chin + 52, cx + half_w - 6, chin + 92], fill=(150, 95, 50))  # ukulele at edge
        d.line([(cx + half_w - 22, chin + 58), (cx + half_w + 2, chin + 30)], fill=(120, 74, 40), width=4)

def draw_portrait(d, who, cx, top, expr, half_w=None):
    """ID-photo portrait: head + shoulders. Head top at `top`; chin returned."""
    spec = PORTRAIT[who]
    hw = half_w if half_w is not None else int(spec["w"] * 0.72)
    _, chin, _, _ = _portrait_face(d, who, cx, top, expr)
    _portrait_hat(d, who, cx, top)
    _portrait_shoulders(d, who, cx, chin, hw)
    return chin

def portrait_bg(img, base, accents):
    """Simple dark portrait background: solid colour + one small context element."""
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, IW, IH], fill=base)
    for kind, xy, c in accents:
        if kind == "grid":
            for gx in range(0, IW, 36):
                d.line([(gx, 0), (gx, 440)], fill=c, width=1)
            for gy in range(0, 440, 36):
                d.line([(0, gy), (IW, gy)], fill=c, width=1)
        elif kind == "splash":
            x, y, r = xy
            d.ellipse([x - r, y - r, x + r, y + r], fill=c)
        elif kind == "light":
            x, y = xy
            d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=c)
        elif kind == "flame":
            x, y, hgt = xy
            d.polygon([(x - 18, y), (x, y - hgt), (x + 18, y)], fill=c)
    return d


# --------------------------------------------------------------------------- crowd
CROWD = {
    "construction workers": {"shirt": (255, 140, 30), "hat": (245, 245, 245), "h": 11},
    "market traders": {"shirt": (90, 160, 90), "hat": (180, 140, 80), "h": 11},
    "kids": {"shirt": (255, 80, 120), "hat": None, "h": 8},
    "elders": {"shirt": (120, 120, 140), "hat": (90, 90, 100), "h": 11},
    "street artists": {"shirt": (200, 60, 140), "hat": (200, 40, 50), "h": 11},
    "tourists": {"shirt": (255, 220, 90), "hat": (240, 220, 140), "h": 11},
}
def draw_crowd_person(d, x, by, kind, t, i, skin_i=0):
    spec = CROWD[kind]
    h = spec["h"]
    bob = 1 if math.sin(t * 3 + i * 1.7) > 0.6 else 0
    y = by - h - bob
    d.rectangle([x, y + 5, x + 2, by - bob], fill=(40, 40, 60))
    d.rectangle([x + 4, y + 5, x + 6, by - bob], fill=(40, 40, 60))
    d.rectangle([x, y + 2, x + 6, y + 6], fill=spec["shirt"])
    d.rectangle([x + 1, y - 2, x + 5, y + 2], fill=SKIN[skin_i % 4])
    if spec["hat"]:
        d.rectangle([x, y - 3, x + 6, y - 1], fill=spec["hat"])
    if kind == "elders":
        d.line([(x + 7, y + 2), (x + 7, by - bob)], fill=(120, 90, 50), width=1)
    if kind == "tourists":
        d.rectangle([x + 7, y + 3, x + 9, y + 5], fill=(30, 30, 30))

# --------------------------------------------------------------------------- map (city plots)
# --------------------------------------------------------------------------- map: TWO SEPARATE ISLANDS
# Revision (Fachri, 1 Dec 2026): the two cities must NOT touch. They are two
# islands separated by a wide sea channel, each with large readable buildings.
# Island geometry (internal canvas 360x640):
#   Meridian (Engineers): centre (180, 205), rx 168, ry 88  -> spans y 117..293
#   Canvas City (Artists): centre (180, 445), rx 168, ry 88 -> spans y 357..533
#   Sea gap between them: y 293..357 (64 px internal = 192 px on screen).
# Buildings are fixed, hand-placed layouts (top-left offsets from island
# centre), drawn large (18-52 px wide) so each one reads at 1080x1920.
# Growth: month 0-12 shows only the first ~3-4 entries (+ survey stakes);
# month 108-120 shows the full layout.

def _island_blob(d, cx, cy, rx, ry, land, beach, seed):
    """Irregular island: sand beach rim + green land, with bumpy edges."""
    d.ellipse([cx - rx - 7, cy - ry - 7, cx + rx + 7, cy + ry + 7], fill=beach)
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=land)
    rr = random.Random(seed)
    for (bx, by, brx, bry) in [(-rx + 30, -ry // 2, 46, 30), (rx - 40, ry // 3, 44, 28),
                               (0, -ry + 8, 60, 26), (-rx // 2, ry - 14, 52, 24)]:
        d.ellipse([cx + bx - brx, cy + by - bry, cx + bx + brx, cy + by + bry], fill=land)
    # beach rim peeks out around the bumps
    d.ellipse([cx - rx - 7, cy - ry - 7, cx + rx + 7, cy + ry + 7], outline=beach, width=2)

def _win(d, x, y, lit):
    d.point((x, y), fill=(255, 220, 100) if lit else (30, 40, 60))

def draw_building(d, x, y, kind, city, lit=False):
    """One large readable building/object. (x, y) = top-left, internal px."""
    if kind == "house":
        w, h = 24, 18
        col = (200, 210, 220) if city == "Meridian" else (240, 120, 90)
        roof = (120, 130, 145) if city == "Meridian" else (255, 180, 40)
        d.rectangle([x, y + 7, x + w, y + h], fill=col, outline=(40, 40, 50))
        d.polygon([(x - 2, y + 8), (x + w // 2, y), (x + w + 2, y + 8)], fill=roof)
        d.rectangle([x + 10, y + 11, x + 14, y + h], fill=(90, 60, 40))
        _win(d, x + 5, y + 11, lit); _win(d, x + 18, y + 11, lit)
    elif kind == "block":
        w, h = 26, 34
        col = (120, 130, 145) if city == "Meridian" else (200, 90, 120)
        d.rectangle([x, y, x + w, y + h], fill=col, outline=(40, 40, 50))
        d.rectangle([x, y, x + w, y + 4], fill=(255, 255, 255))
        for wy in range(y + 8, y + h - 3, 8):
            for wx in (x + 4, x + 12, x + 20):
                _win(d, wx, wy, lit)
    elif kind == "tower":
        w, h = 18, 44
        col = (43, 179, 163) if city == "Meridian" else (160, 90, 200)
        d.rectangle([x, y, x + w, y + h], fill=col, outline=(40, 40, 50))
        d.line([(x + w // 2, y), (x + w // 2, y - 10)], fill=(60, 60, 60), width=2)
        d.ellipse([x + w // 2 - 2, y - 13, x + w // 2 + 2, y - 9], fill=(255, 60, 60))
        for wy in range(y + 6, y + h - 4, 8):
            _win(d, x + 5, wy, lit); _win(d, x + 12, wy, lit)
    elif kind == "glass":
        w, h = 24, 30
        d.rectangle([x, y, x + w, y + h], fill=(70, 130, 200), outline=(40, 40, 50))
        for wy in range(y + 4, y + h - 2, 6):
            d.line([(x + 2, wy), (x + w - 2, wy)], fill=(200, 230, 255), width=2)
    elif kind == "crane":
        d.line([(x + 8, y + 40), (x + 8, y)], fill=(230, 160, 40), width=5)
        d.line([(x + 8, y + 2), (x + 30, y + 2)], fill=(230, 160, 40), width=4)
        d.line([(x + 24, y + 2), (x + 24, y + 14)], fill=(60, 60, 60), width=2)
        d.rectangle([x + 20, y + 14, x + 28, y + 22], fill=(120, 120, 120))
        d.rectangle([x, y + 36, x + 18, y + 40], fill=(150, 150, 155))
    elif kind == "market":
        w, h = 28, 16
        d.rectangle([x, y + 6, x + w, y + h], fill=(140, 70, 50))
        d.polygon([(x - 2, y + 6), (x + w + 2, y + 6), (x + w - 2, y), (x + 2, y)],
                  fill=(255, 120, 80))
        for gx in range(x + 4, x + w - 2, 8):
            d.ellipse([gx, y + 9, gx + 4, y + 13], fill=(255, 220, 120))
    elif kind == "mural":
        w, h = 52, 26
        d.rectangle([x, y, x + w, y + h], fill=(235, 228, 215), outline=(120, 110, 95), width=2)
        cx, cy = x + w // 2, y + h // 2
        for k in range(8):
            ang = k * 45
            px = cx + int(14 * math.cos(math.radians(ang)))
            py = cy + int(10 * math.sin(math.radians(ang)))
            d.ellipse([px - 5, py - 4, px + 5, py + 4], fill=(255, 200, 40))
        d.ellipse([cx - 7, cy - 7, cx + 7, cy + 7], fill=(120, 70, 30))
        for c in [(230, 40, 120), (40, 180, 180), (120, 80, 200)]:
            d.point((x + 4, y + 4), fill=c)
    elif kind == "stage":
        w, h = 44, 20
        d.rectangle([x, y + 12, x + w, y + h], fill=(120, 80, 50))
        d.polygon([(x + 2, y + 12), (x + w - 2, y + 12), (x + w - 8, y), (x + 8, y)],
                  fill=(200, 40, 60))
        d.ellipse([x + 6, y + 14, x + 10, y + 18], fill=(255, 220, 100))
        d.ellipse([x + w - 10, y + 14, x + w - 6, y + 18], fill=(255, 220, 100))
    elif kind == "statue":
        d.rectangle([x + 3, y + 22, x + 11, y + 30], fill=(150, 150, 155))
        d.rectangle([x + 5, y + 10, x + 9, y + 22], fill=(220, 190, 120))
        d.ellipse([x + 3, y + 3, x + 11, y + 11], fill=(220, 190, 120))
    elif kind == "tent":
        d.polygon([(x, y + 12), (x + 9, y), (x + 18, y + 12)], fill=(240, 230, 200))
        d.polygon([(x + 7, y + 12), (x + 9, y + 6), (x + 11, y + 12)], fill=(60, 60, 60))

# Fixed hand-placed layouts: (dx, dy, kind) = top-left offset from island centre.
# Order = order of appearance as the city grows.
MER_BUILDINGS = [
    (-150, -55, "block"), (-95, -60, "house"), (-20, -58, "glass"),
    (55, -55, "house"), (115, -50, "tower"), (-140, 0, "house"),
    (-70, -10, "block"), (10, -20, "tower"), (80, 5, "glass"),
    (-125, 45, "house"), (-50, 35, "block"), (30, 40, "house"),
    (100, 45, "glass"), (-90, 20, "crane"),
]
CAN_BUILDINGS = [
    (-150, -55, "house"), (-95, -60, "house"), (-20, -58, "mural"),
    (55, -55, "house"), (115, -50, "statue"), (-140, 0, "house"),
    (-70, -10, "market"), (10, -20, "stage"), (80, 5, "house"),
    (-125, 45, "house"), (-50, 35, "market"), (30, 40, "house"),
    (100, 45, "market"), (-90, 20, "house"),
]
ISLANDS = {
    "Meridian": {"cx": 180, "cy": 205, "rx": 168, "ry": 88, "buildings": MER_BUILDINGS},
    "Canvas City": {"cx": 180, "cy": 445, "rx": 168, "ry": 88, "buildings": CAN_BUILDINGS},
}

def draw_city(d, city, month, t, dusk=False, night=False):
    """Draw one island: beach + land + streets + visible buildings + landmarks."""
    geo = ISLANDS[city]
    cx, cy, rx, ry = geo["cx"], geo["cy"], geo["rx"], geo["ry"]
    land = (112, 176, 90) if not dusk else (96, 140, 80)
    beach = (222, 207, 150)
    _island_blob(d, cx, cy, rx, ry, land, beach, 42 if city == "Meridian" else 96)
    lit = dusk or night
    # streets inside the island (endpoints chosen inside the ellipse)
    if city == "Meridian":
        for gy in (cy - 30, cy + 18):
            hw = int(rx * math.sqrt(max(0.0, 1 - ((gy - cy) / ry) ** 2))) - 14
            d.line([(cx - hw, gy), (cx + hw, gy)], fill=(90, 90, 95), width=3)
        for gx in (cx - 70, cx + 55):
            vw = int(ry * math.sqrt(max(0.0, 1 - ((gx - cx) / rx) ** 2))) - 12
            d.line([(gx, cy - vw), (gx, cy + vw)], fill=(90, 90, 95), width=3)
    else:
        for gy in (cy - 28, cy + 22):
            hw = int(rx * math.sqrt(max(0.0, 1 - ((gy - cy) / ry) ** 2))) - 14
            d.line([(cx - hw, gy), (cx + hw, gy + 7)], fill=(150, 120, 80), width=3)
    # buildings, in growth order
    layout = geo["buildings"]
    n = 3 if month < 6 else min(len(layout), 3 + int(month / 120.0 * (len(layout) - 3)))
    for i in range(n):
        dx, dy, kind = layout[i]
        draw_building(d, cx + dx, cy + dy, kind, city, lit=lit)
    # survey stakes + tents while nearly empty
    if month < 14:
        for (sx, sy) in [(cx - 120, cy + 55), (cx + 110, cy + 50), (cx - 40, cy + 60)]:
            d.line([(sx, sy), (sx, sy - 10)], fill=(200, 180, 120), width=2)
            d.polygon([(sx, sy - 10), (sx + 8, sy - 8), (sx, sy - 6)], fill=(230, 60, 60))
        draw_building(d, cx + 40, cy + 48, "tent", city)
    # trees at island edges
    rr = random.Random(7 if city == "Meridian" else 9)
    for _ in range(8):
        ang = rr.uniform(0, 6.283)
        rr2 = rr.uniform(0.72, 0.92)
        tx = int(cx + rr2 * rx * math.cos(ang))
        ty = int(cy + rr2 * ry * math.sin(ang))
        d.ellipse([tx - 2, ty - 2, tx + 2, ty + 2], fill=(40, 110, 50))
    # island label pill, centred at the top of the island
    label = "MERIDIAN" if city == "Meridian" else "CANVAS CITY"
    col = TEAL if city == "Meridian" else ORANGE
    f = font(FONT_B, 15)
    w = f.getlength(label)
    ly = cy - ry + 6
    d.rectangle([cx - w / 2 - 7, ly, cx + w / 2 + 7, ly + 19], fill=(18, 26, 48))
    txt(d, (cx, ly + 1), label, f, col, anchor="ma")

def draw_map_scene(ctx, sc, t, p, month):
    W, H = IW, IH
    img = Image.new("RGB", (W, H), (31, 78, 156))
    d = ImageDraw.Draw(img)
    mood = sc.get("mood", "day")
    sky(img, mood)
    # sea: the whole map area below the sky, so the gap between islands is water
    sea = {"day": (28, 90, 160), "dusk": (40, 60, 110), "night": (16, 30, 70)}.get(mood, (28, 90, 160))
    d.rectangle([0, 96, W, H], fill=sea)
    for (cx0, cy0) in [(30, 34), (230, 56)]:
        d.ellipse([cx0, cy0, cx0 + 52, cy0 + 16], fill=(245, 248, 255))
        d.ellipse([cx0 + 14, cy0 - 8, cx0 + 44, cy0 + 10], fill=(245, 248, 255))
    # waves in the sea channel between the islands (y 293..357) and around them
    wave_c = (180, 220, 255) if mood != "night" else (120, 150, 220)
    for wy in (308, 322, 336, 348):
        for wx in range(24, W - 24, 36):
            d.arc([wx, wy, wx + 18, wy + 8], 180, 360, fill=wave_c, width=2)
    for (wx, wy) in [(20, 130), (320, 140), (16, 380), (324, 400), (20, 545), (320, 545)]:
        d.arc([wx, wy, wx + 18, wy + 8], 180, 360, fill=wave_c, width=2)
    draw_city(d, "Meridian", month, t, dusk=(mood == "dusk"))
    draw_city(d, "Canvas City", month, t, dusk=(mood == "dusk"))
    # crowd, kept inside each island (not in the sea)
    kinds = sc.get("crowd", ["construction workers", "kids"])
    rr = random.Random(1234)
    for i in range(26):
        kind = kinds[i % len(kinds)]
        top = i % 2 == 0
        cx = rr.randint(24, W - 32)
        cy = rr.randint(170, 265) if top else rr.randint(405, 505)
        draw_crowd_person(d, cx, cy, kind, t, i, skin_i=i % 4)
    if mood == "dusk":
        img = tint(img, "dusk")
        d = ImageDraw.Draw(img)
    return img


# --------------------------------------------------------------------------- cutaways
def cutaway_base(mood):
    img = Image.new("RGB", (IW, IH), (0, 0, 0))
    d = ImageDraw.Draw(img)
    sky(img, mood)
    ground = {"day": (112, 176, 90), "dusk": (96, 140, 80), "night": (34, 70, 44)}.get(mood, (112, 176, 90))
    d.rectangle([0, 430, IW, IH], fill=ground)
    d.rectangle([0, 430, IW, 438], fill=(222, 207, 150) if mood == "day" else (90, 80, 70))
    if mood == "day":
        for (cx0, cy0) in [(36, 46), (250, 90)]:
            d.ellipse([cx0, cy0, cx0 + 52, cy0 + 16], fill=(245, 248, 255))
            d.ellipse([cx0 + 14, cy0 - 8, cx0 + 44, cy0 + 10], fill=(245, 248, 255))
    if mood == "night":
        rs = random.Random(4)
        for _ in range(30):
            x, y = rs.randint(0, IW - 1), rs.randint(0, 120)
            d.point((x, y), fill=(220, 225, 255))
        d.ellipse([290, 24, 326, 60], fill=(238, 238, 210))
    return img, d

def cut_foundation(d, t, p):
    # REV 3 portrait: Tomas + Mara as two ID-photo portraits side by side.
    img = Image.new("RGB", (IW, IH), (0, 0, 0))
    d = portrait_bg(img, (14, 30, 46), [("grid", None, (40, 90, 140))])
    # small crane silhouette at the top-right edge (context, never over a face)
    d.line([(330, 40), (330, 120)], fill=(230, 160, 40), width=5)
    d.line([(330, 40), (280, 40)], fill=(230, 160, 40), width=4)
    draw_portrait(d, "Tomas Reyes", 100, 72, "laugh", half_w=82)
    draw_portrait(d, "Mara Voss", 260, 72, "serious", half_w=82)
    # caption chip
    panel(d, (24, 448, 336, 512), fill=(18, 26, 48), outline=TEAL)
    txt(d, (180, 460), "THE FIRST FOUNDATION", font(FONT_B, 15), (255, 255, 255), anchor="ma")
    txt(d, (180, 486), "Meridian rises, one slab at a time.", font(FONT_B, 12), (190, 210, 220), anchor="ma")
    return img
def cut_mural(d, t, p, burning=False):
    # REV 3 portrait: June alone, head + shoulders fill the frame.
    img = Image.new("RGB", (IW, IH), (0, 0, 0))
    d = portrait_bg(img, (42, 24, 48), [("splash", (312, 70, 14), (255, 200, 40)),
                                         ("splash", (36, 110, 10), (230, 40, 120)),
                                         ("splash", (326, 200, 9), (40, 180, 180))])
    # one sunflower petal at the right edge (context, never over the face)
    d.ellipse([318, 300, 356, 326], fill=(255, 200, 40))
    d.ellipse([326, 326, 352, 352], fill=(255, 200, 40))
    draw_portrait(d, "June Park", 180, 58, "focus", half_w=128)
    panel(d, (24, 448, 336, 512), fill=(18, 26, 48), outline=ORANGE)
    txt(d, (180, 460), "A WALL THE SIZE OF A HOUSE", font(FONT_B, 15), (255, 255, 255), anchor="ma")
    txt(d, (180, 486), "June paints. Strangers stop.", font(FONT_B, 12), (190, 210, 220), anchor="ma")
    return img
def cut_fire(d, t, p):
    # REV 3 portrait: June, tense while the mural burns (p<0.5), determined
    # while she repaints it bigger (p>=0.5). Same framing, expression changes.
    if p < 0.5:
        img = Image.new("RGB", (IW, IH), (0, 0, 0))
        d = portrait_bg(img, (52, 16, 16), [("flame", (48, 440, 70), (240, 110, 30)),
                                             ("flame", (312, 440, 56), (255, 190, 40))])
        draw_portrait(d, "June Park", 180, 58, "tense", half_w=128)
        panel(d, (24, 448, 336, 512), fill=(60, 16, 16), outline=(240, 110, 30))
        txt(d, (180, 460), "YEAR FIVE — FIRE", font(FONT_B, 15), (255, 200, 120), anchor="ma")
        txt(d, (180, 486), "June's mural burns.", font(FONT_B, 12), (240, 210, 200), anchor="ma")
        return img
    img = Image.new("RGB", (IW, IH), (0, 0, 0))
    d = portrait_bg(img, (24, 44, 30), [("splash", (312, 70, 14), (255, 200, 40)),
                                         ("splash", (36, 110, 10), (230, 40, 120))])
    d.ellipse([318, 300, 356, 326], fill=(255, 200, 40))
    draw_portrait(d, "June Park", 180, 58, "determined", half_w=128)
    panel(d, (24, 448, 336, 512), fill=(18, 26, 48), outline=ORANGE)
    txt(d, (180, 460), "SHE PAINTS IT BIGGER", font(FONT_B, 15), YELLOW, anchor="ma")
    txt(d, (180, 486), "Burn marks showing. She doesn't cry.", font(FONT_B, 12), (190, 210, 220), anchor="ma")
    return img
def cut_market(d, t, p):
    # REV 3 portrait: Felix alone, head + shoulders fill the frame.
    img = Image.new("RGB", (IW, IH), (0, 0, 0))
    d = portrait_bg(img, (10, 14, 40), [("light", (40, 56), (255, 220, 100)),
                                         ("light", (120, 44), (255, 180, 60)),
                                         ("light", (240, 50), (255, 220, 100)),
                                         ("light", (320, 60), (255, 180, 60))])
    d.line([(20, 52), (340, 52)], fill=(90, 70, 50), width=1)
    draw_portrait(d, "Felix Okafor", 180, 62, "relaxed", half_w=128)
    panel(d, (24, 448, 336, 512), fill=(18, 26, 48), outline=ORANGE)
    txt(d, (180, 460), "FOUR STALLS BECOME TWENTY", font(FONT_B, 15), (255, 255, 255), anchor="ma")
    txt(d, (180, 486), "Felix's night market. Everyone follows.", font(FONT_B, 12), (190, 210, 220), anchor="ma")
    return img
def scene_vote(ctx, sc, t, p):
    img = Image.new("RGB", (IW, IH), (0, 0, 0))
    d = ImageDraw.Draw(img)
    # split screen: grey grid plan (left) vs mural sketch (right)
    d.rectangle([0, 0, IW // 2, IH], fill=(120, 125, 135))
    for gx in range(0, IW // 2, 30):
        d.line([(gx, 0), (gx, IH)], fill=(90, 95, 105), width=2)
    for gy in range(0, IH, 30):
        d.line([(0, gy), (IW // 2, gy)], fill=(90, 95, 105), width=2)
    d.rectangle([30, 120, 140, 220], outline=(40, 90, 200), width=3)
    d.rectangle([30, 260, 110, 340], outline=(40, 90, 200), width=3)
    d.rectangle([IW // 2, 0, IW, IH], fill=(250, 180, 90))
    for (sx, sy, c) in [(260, 140, (230, 40, 120)), (300, 220, (40, 180, 180)),
                        (240, 300, (255, 214, 10)), (310, 380, (120, 80, 200)), (270, 470, (230, 40, 120))]:
        d.ellipse([sx - 18, sy - 18, sx + 18, sy + 18], fill=c)
    d.ellipse([250, 180, 320, 250], fill=(255, 200, 40))
    d.ellipse([270, 200, 300, 230], fill=(120, 70, 30))
    # question panel (ends at y566; subtitles start below ~y576)
    panel(d, (18, 400, 342, 566), fill=(16, 24, 46), outline=(120, 140, 190), w=3)
    q = "WHO BUILDS THE"
    q2 = "BETTER HOME?"
    txt(d, (180, 412), q, font(FONT_B, 26), (255, 255, 255), anchor="ma", stroke=2)
    txt(d, (180, 444), q2, font(FONT_B, 26), YELLOW, anchor="ma", stroke=2)
    for k, (label, col, x0) in enumerate([("MERIDIAN", TEAL, 30), ("CANVAS CITY", ORANGE, 186)]):
        d.rectangle([x0, 486, x0 + 144, 542], fill=col, outline=(255, 255, 255), width=2)
        txt(d, (x0 + 72, 494), label, font(FONT_B, 14), (255, 255, 255), anchor="ma", stroke=1)
        txt(d, (x0 + 72, 518), "ENGINEERS" if k == 0 else "ARTISTS", font(FONT_B, 10), (255, 255, 255), anchor="ma")
    return img

def bar(d, x, y, w, h, frac, col, label, value, vmax_label=""):
    d.rectangle([x, y, x + w, y + h], fill=(20, 26, 44), outline=(90, 110, 160), width=2)
    d.rectangle([x + 2, y + 2, x + 2 + max(4, (w - 4) * frac), y + h - 2], fill=col)
    txt(d, (x, y - 20), label, font(FONT_B, 13), (235, 240, 255), anchor="la")
    txt(d, (x + w, y - 20), value, font(FONT_B, 15), (255, 255, 255), anchor="ra")

def scene_chart(ctx, sc, t, p):
    img = Image.new("RGB", (IW, IH), (0, 0, 0))
    d = ImageDraw.Draw(img)
    sky(img, "day")
    d.rectangle([0, 430, IW, IH], fill=(112, 176, 90))
    panel(d, (16, 96, 344, 500), fill=(14, 20, 40), outline=(120, 140, 190), w=3)
    if sc.get("metric") == "score":
        txt(d, (180, 112), "YEAR 10 — LIVEABILITY SCORE", font(FONT_B, 16), (255, 255, 255), anchor="ma")
        txt(d, (180, 136), "After ten years, the two cities are almost tied.", font(FONT_B, 11), (180, 195, 230), anchor="ma")
        a = 19.0 / 25.0 * min(1.0, p * 1.6)
        b = 18.5 / 25.0 * min(1.0, p * 1.6)
        bar(d, 40, 220, 280, 34, a, TEAL, "MERIDIAN — ENGINEERS", "19.0")
        bar(d, 40, 320, 280, 34, b, ORANGE, "CANVAS CITY — ARTISTS", "18.5")
        txt(d, (180, 400), "HALF A POINT APART", font(FONT_B, 20), YELLOW, anchor="ma", stroke=2)
        txt(d, (180, 432), "Nobody saw this coming.", font(FONT_B, 12), (190, 210, 220), anchor="ma")
    else:
        txt(d, (180, 112), "YEAR 10 — UNDER THE SCORE", font(FONT_B, 16), (255, 255, 255), anchor="ma")
        q = min(1.0, p * 1.6)
        bar(d, 40, 200, 280, 30, 242 / 300 * q, TEAL, "POPULATION — MERIDIAN", "242")
        bar(d, 40, 270, 280, 30, 207 / 300 * q, ORANGE, "POPULATION — CANVAS CITY", "207")
        bar(d, 40, 360, 280, 30, 24 / 40 * q, TEAL, "POLLUTION — MERIDIAN", "24")
        bar(d, 40, 430, 280, 30, 15 / 40 * q, ORANGE, "POLLUTION — CANVAS CITY", "15")
        txt(d, (180, 472), "MORE PEOPLE. DIRTIER AIR.", font(FONT_B, 13), YELLOW, anchor="ma")
    return img

def scene_title(ctx, sc, t, p):
    img = Image.new("RGB", (IW, IH), (0, 0, 0))
    d = ImageDraw.Draw(img)
    sky(img, "dusk")
    d.rectangle([0, 430, IW, IH], fill=(60, 50, 70))
    # tiny skyline
    for i, (bx, bh, c) in enumerate([(20, 90, TEAL), (70, 130, (120, 130, 145)), (130, 100, ORANGE),
                                     (190, 140, (90, 110, 140)), (250, 110, (230, 80, 90)), (300, 80, (255, 180, 40))]):
        d.rectangle([bx, 430 - bh, bx + 46, 430], fill=c)
        for wy in range(430 - bh + 8, 424, 14):
            d.point((bx + 10, wy), fill=(255, 220, 100))
            d.point((bx + 30, wy), fill=(255, 220, 100))
    panel(d, (16, 96, 344, 470), fill=(16, 24, 46), outline=YELLOW, w=3)
    txt(d, (180, 116), "100 ENGINEERS", font(FONT_B, 24), TEAL, anchor="ma", stroke=2)
    txt(d, (180, 146), "vs", font(FONT_B, 18), (255, 255, 255), anchor="ma")
    txt(d, (180, 170), "100 ARTISTS", font(FONT_B, 24), ORANGE, anchor="ma", stroke=2)
    txt(d, (180, 210), "BUILD A CITY — 30 YEARS", font(FONT_B, 14), (235, 240, 255), anchor="ma")
    d.rectangle([60, 260, 300, 320], fill=(200, 40, 50), outline=(255, 255, 255), width=2)
    txt(d, (180, 274), "WATCH THE FULL", font(FONT_B, 15), (255, 255, 255), anchor="ma")
    txt(d, (180, 294), "30-YEAR SIMULATION", font(FONT_B, 15), (255, 255, 255), anchor="ma")
    d.rectangle([110, 340, 250, 384], fill=(60, 190, 110), outline=(255, 255, 255), width=2)
    txt(d, (180, 352), "SUBSCRIBE", font(FONT_B, 18), (255, 255, 255), anchor="ma", stroke=1)
    txt(d, (180, 404), "You won't believe the ending.", font(FONT_B, 12), (190, 210, 220), anchor="ma")
    txt(d, (180, 436), "FICTIONAL SIMULATION — NOT RESEARCH DATA", font(FONT_B, 9), (190, 200, 225), anchor="ma")
    return img

# --------------------------------------------------------------------------- HUD + subtitles
def draw_hud(d, sc, month):
    f = font(FONT_B, 13)
    y = 96 + 12
    txt(d, (10, 8), "MERIDIAN", f, TEAL, stroke=1)
    txt(d, (350, 8), "CANVAS CITY", f, ORANGE, anchor="ra", stroke=1)
    yr = int(month // 12) + 1
    pill = f"YEAR {yr}"
    w = font(FONT_B, 13).getlength(pill) + 16
    d.rectangle([(IW - w) / 2, 6, (IW + w) / 2, 26], fill=(18, 26, 48), outline=(110, 74, 40), width=1)
    txt(d, (IW / 2, 9), pill, f, (255, 235, 200), anchor="ma")

def draw_subs(d, sc, t):
    words = sc.get("words", [])
    if not words:
        return
    f = font(FONT_B, 18)
    maxw = IW - 24
    # group words into lines (2-3 words per chunk by width)
    lines, cur, curw = [], [], 0.0
    sp = f.getlength(" ")
    for w, w0, w1 in words:
        ww = f.getlength(w)
        if cur and curw + sp + ww > maxw:
            lines.append(cur); cur, curw = [], 0.0
        cur.append((w, w0, w1)); curw += (sp if curw else 0) + ww
    if cur:
        lines.append(cur)
    lh = 23
    y0 = IH - 16 - lh * len(lines)
    for i, line in enumerate(lines):
        tot = sum(f.getlength(w) for w, _, _ in line) + sp * (len(line) - 1)
        x = (IW - tot) / 2
        for w, w0, w1 in line:
            active = w0 <= t < w1
            txt(d, (x, y0 + i * lh), w, f, YELLOW if active else (255, 255, 255), stroke=2)
            x += f.getlength(w) + sp

# --------------------------------------------------------------------------- frame assembly
class Ctx:
    def __init__(self, plan):
        self.plan = plan
        self.W, self.H = plan["res"]
        self.fps = plan["fps"]
        self.starts = [s["t0"] for s in plan["scenes"]]

    def scene_at(self, t):
        i = max(0, bisect.bisect_right(self.starts, t) - 1)
        return self.plan["scenes"][i], i

def frame_at(ctx, t):
    sc, i = ctx.scene_at(t)
    lt = t - sc["t0"]
    p = max(0.0, min(1.0, lt / max(sc["dur"], 0.01)))
    month = sc.get("month", 0) + (sc.get("month_to", sc.get("month", 0)) - sc.get("month", 0)) * p
    typ = sc["type"]
    if typ == "vote":
        img = scene_vote(ctx, sc, t, p)
    elif typ == "map":
        img = draw_map_scene(ctx, sc, t, p, month)
        d = ImageDraw.Draw(img)
        draw_hud(d, sc, month)
    elif typ == "cutaway":
        props = sc.get("props", "")
        if props == "foundation":
            img = cut_foundation(None, t, p)
        elif props == "mural":
            img = cut_mural(None, t, p)
        elif props == "night_market":
            img = cut_market(None, t, p)
        elif props == "fire":
            img = cut_fire(None, t, p)
        else:
            img, d = cutaway_base(sc.get("mood", "day"))
            img = img
        d = ImageDraw.Draw(img)
        draw_hud(d, sc, month)
    elif typ == "chart":
        img = scene_chart(ctx, sc, t, p)
    elif typ == "title":
        img = scene_title(ctx, sc, t, p)
    else:
        raise SystemExit(f"unknown scene type {typ}")
    d = ImageDraw.Draw(img)
    draw_subs(d, sc, t)
    # dip-to-black at scene edges
    a = 1.0
    if lt < 0.15 and i > 0:
        a = lt / 0.15
    if sc["dur"] - lt < 0.08:
        a = min(a, max(0.0, (sc["dur"] - lt) / 0.08))
    if a < 1.0:
        img = Image.blend(Image.new("RGB", img.size, (0, 0, 0)), img, a)
    return img.resize((OW, OH), Image.NEAREST)

# --------------------------------------------------------------------------- output
def render_range(ctx, f0, f1, path):
    tmp = path + ".part.mp4"
    cmd = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
           "-s", f"{OW}x{OH}", "-r", str(ctx.fps), "-i", "-",
           "-c:v", "libx264", "-preset", "veryfast", "-crf", "21",
           "-tune", "animation", "-pix_fmt", "yuv420p", tmp]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in range(f0, f1):
        img = frame_at(ctx, f / ctx.fps)
        pr.stdin.write(img.tobytes())
    pr.stdin.close()
    if pr.wait() != 0:
        raise SystemExit("ffmpeg failed")
    os.replace(tmp, path)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plan")
    ap.add_argument("--out", default="final.mp4")
    ap.add_argument("--start-frame", type=int, default=0)
    ap.add_argument("--end-frame", type=int, default=None)
    ap.add_argument("--shard", type=int, default=None, help="shard index (0-based)")
    ap.add_argument("--shards", type=int, default=20, help="total shards")
    ap.add_argument("--png", default=None, help="comma list of seconds")
    ap.add_argument("--png-dir", default="build/preview")
    ap.add_argument("--bench", action="store_true")
    a = ap.parse_args()
    plan = json.load(open(a.plan, encoding="utf-8"))
    ctx = Ctx(plan)
    if a.png:
        os.makedirs(a.png_dir, exist_ok=True)
        for s in a.png.split(","):
            t = float(s)
            p = os.path.join(a.png_dir, f"t{int(t):05d}.png")
            frame_at(ctx, t).save(p)
            print(p, ctx.scene_at(t)[0]["id"], flush=True)
        return
    total_frames = plan["frames"]
    if a.bench:
        ts = [x * plan["total"] / 24 for x in range(24)]
        t0 = time.time()
        for t in ts:
            frame_at(ctx, float(t))
        per = (time.time() - t0) / len(ts)
        print(f"{per*1000:.0f} ms/frame -> full render ~ {per*total_frames/60:.1f} min ({OW}x{OH} @ {ctx.fps}fps)")
        return
    f0, f1 = a.start_frame, a.end_frame if a.end_frame is not None else total_frames
    if a.shard is not None:
        per = math.ceil(total_frames / a.shards)
        f0, f1 = a.shard * per, min(total_frames, (a.shard + 1) * per)
        print(f"shard {a.shard}/{a.shards}: frames {f0}-{f1} ({f1-f0} frames)", flush=True)
    t0 = time.time()
    render_range(ctx, f0, f1, a.out)
    print(f"DONE -> {a.out} ({f1-f0} frames, {(time.time()-t0)/60:.1f} min)", flush=True)

if __name__ == "__main__":
    main()
