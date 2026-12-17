#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real ergonomic-station UI: dark teal background, teal/lime
neon, desk & chair checklist hero, big score ring, priority pills.
Deterministic: fixed fictional demo values, no randomness.
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (3, 33, 31)
PANEL = (8, 47, 46)
PANEL2 = (4, 33, 31)
LINE = (21, 94, 87)
TEAL = (45, 212, 191)
TEAL2 = (13, 148, 136)
LIME = (163, 230, 53)
TEXT = (236, 254, 255)
MUTED = (143, 216, 207)
AMBER = (251, 191, 36)

# (group, name, ideal, score, band color) — same values as the demo.
CHECKLIST = [
    ("DESK", None, None, None, None),
    (None, "Screen distance", "ideal 50-80 cm", 76, TEAL),
    (None, "Elbow angle", "ideal 85-110°", 62.5, TEAL),
    (None, "Mouse position", "close to the body", 30, AMBER),
    (None, "Screen glare", "no reflections", 30, AMBER),
    ("CHAIR", None, None, None, None),
    (None, "Feet support", "feet flat, supported", 20, AMBER),
    (None, "Lumbar support", "lower back resting", 100, LIME),
    (None, "Knee angle", "ideal 90-110°", 70, TEAL),
    ("HABITS", None, None, None, None),
    (None, "Breaks per hour", "ideal 2+ per hour", 60, TEAL),
]
PRIORITIES = [
    ("1. -8 pts lost", "Support your feet flat on the floor or a footrest."),
    ("2. -6 pts lost", "Bring elbows near your body, roughly 85-110°."),
    ("3. -5.6 pts lost", "Take at least two short breaks per hour."),
    ("4. -5.6 pts lost", "Bring the mouse close to your body."),
]
SCORE = 61.28


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_station(d, x, y, s=1.0):
    """Mini monitor/desk/chair/person line diagram (teal + lime)."""
    def P(px, py):
        return (x + px * s, y + py * s)
    d.line([P(0, 118), P(300, 118)], fill=LINE, width=max(2, int(3 * s)))
    rounded(d, [P(14, 14)[0], P(14, 14)[1], P(88, 62)[0], P(88, 62)[1]], int(7 * s),
            fill=(45, 212, 191, 70), outline=TEAL, width=max(2, int(3 * s)))
    d.line([P(51, 62), P(51, 78)], fill=TEAL, width=max(2, int(4 * s)))
    d.line([P(6, 82), P(176, 82)], fill=LIME, width=max(2, int(5 * s)))
    d.line([P(22, 82), P(22, 118)], fill=TEAL2, width=max(2, int(5 * s)))
    d.ellipse([P(128, 70)[0], P(128, 70)[1], P(158, 82)[0], P(158, 82)[1]], outline=TEAL, width=2)
    hx, hy = P(216, 30)
    r = 15 * s
    d.ellipse([hx - r, hy - r, hx + r, hy + r], outline=TEXT, width=max(2, int(4 * s)))
    d.line([P(216, 46), P(210, 84)], fill=TEXT, width=max(2, int(5 * s)))
    d.line([P(214, 58), P(182, 76), P(152, 80)], fill=TEAL, width=max(2, int(5 * s)), joint="curve")
    d.line([P(210, 84), P(172, 88), P(174, 114)], fill=LIME, width=max(2, int(5 * s)), joint="curve")
    d.arc([P(222, 40)[0], P(222, 40)[1], P(256, 96)[0], P(256, 96)[1]], 300, 80,
          fill=TEAL2, width=max(2, int(6 * s)))
    d.line([P(192, 92), P(244, 92)], fill=TEAL2, width=max(2, int(6 * s)))
    d.line([P(220, 92), P(220, 112)], fill=TEAL2, width=max(2, int(5 * s)))
    for px, py, c in [(51, 38, LIME), (182, 76, TEAL), (172, 88, LIME), (174, 114, TEAL), (240, 72, LIME)]:
        cx, cy = P(px, py)
        rr = 5 * s
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=c)


def draw_frame(w=1280, h=800, highlight=-1, ring_frac=1.0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 560, -280, w + 180, 320], fill=(45, 212, 191, 46))
    d.ellipse([-280, 320, 340, 800], fill=(163, 230, 53, 26))
    d.text((48, 36), "ARA 1133 · Posture Support", font=font(40, True), fill=TEXT)
    d.text((50, 88), "Practical ergonomic support for your desk and chair — fix what loses the most points first",
           font=font(18), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 38, x + 202, 82], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 44, bx + 58, 76], 16, fill=LIME)
            d.text((bx + 16, 51), lab, font=font(17, True), fill=(4, 33, 31))
        else:
            d.text((bx + 16, 51), lab, font=font(17, True), fill=MUTED)
    # left hero card: station diagram + checklist
    rounded(d, [48, 128, 748, 716], 24, fill=PANEL, outline=LINE, width=2)
    d.text((76, 146), "Desk & chair checklist", font=font(23, True), fill=TEXT)
    draw_station(d, 400, 140, 1.05)
    y = 282
    row_i = -1
    for group, name, ideal, score, color in CHECKLIST:
        if group:
            d.text((76, y), group, font=font(14, True), fill=TEAL)
            y += 26
            continue
        row_i += 1
        active = row_i == highlight
        rounded(d, [76, y, 720, y + 36], 13, fill=(10, 60, 56) if active else PANEL2,
                outline=TEAL if active else LINE, width=3 if active else 1)
        d.ellipse([92, y + 11, 106, y + 25], fill=color)
        d.text((118, y + 7), name, font=font(17, True), fill=TEXT)
        d.text((400, y + 9), ideal, font=font(14), fill=MUTED)
        label = f"{score:g}"
        d.text((700 - d.textlength(label, font=font(19, True)), y + 6), label,
               font=font(19, True), fill=TEAL)
        y += 43
    # right card: score ring + priorities
    rounded(d, [772, 128, 1232, 716], 24, fill=PANEL, outline=LINE, width=2)
    d.text((1002 - d.textlength("Ergonomic score", font=font(21, True)) / 2, 146),
           "Ergonomic score", font=font(21, True), fill=TEXT)
    cx, cy, r = 1002, 292, 92
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(10, 58, 54), width=20)
    sweep = 360 * (SCORE / 100) * ring_frac
    steps = max(2, int(sweep / 3))
    for i in range(steps + 1):
        ang = math.radians(-90 + sweep * i / steps)
        frac = i / steps
        col = tuple(int(TEAL[k] + (LIME[k] - TEAL[k]) * frac) for k in range(3))
        px, py = cx + r * math.cos(ang), cy + r * math.sin(ang)
        d.ellipse([px - 10, py - 10, px + 10, py + 10], fill=col)
    shown = f"{SCORE * ring_frac:.2f}" if ring_frac < 1 else f"{SCORE:g}"
    d.text((cx - d.textlength(shown, font=font(46, True)) / 2, cy - 36), shown,
           font=font(46, True), fill=TEXT)
    d.text((cx - d.textlength("/ 100", font=font(16)) / 2, cy + 20), "/ 100",
           font=font(16), fill=MUTED)
    rounded(d, [cx - 52, 404, cx + 52, 440], 18, fill=PANEL2, outline=LINE, width=2)
    d.text((cx - d.textlength("Fair", font=font(17, True)) / 2, 412), "Fair",
           font=font(17, True), fill=TEAL)
    d.text((800, 462), "Fix first (most points lost)", font=font(19, True), fill=TEXT)
    y = 496
    for lost, fix in PRIORITIES:
        rounded(d, [800, y, 1204, y + 46], 13, fill=PANEL2, outline=LINE, width=1)
        d.rectangle([800, y + 6, 806, y + 40], fill=AMBER)
        d.text((818, y + 5), lost, font=font(14, True), fill=AMBER)
        d.text((818, y + 24), fix, font=font(13), fill=TEXT)
        y += 54
    d.text((48, 736), "Local only · 127.0.0.1:11330 · fictional demo station · not medical advice — persistent pain, tingling or weakness: see a health professional",
           font=font(15), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: ring fills, checklist highlight walks
        frac = min(1.0, (i + 1) / 10)
        frames.append(draw_frame(highlight=i % 8, ring_frac=frac)
                      .resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
