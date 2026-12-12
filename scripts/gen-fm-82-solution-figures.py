#!/usr/bin/env python3
"""gen-fm-82-solution-figures.py — exact-geometry generator for the six
Pass C solution SVGs of fm-angles-and-their-measurement (run 33).
Every drawn value computed from the solution's OWN numbers (verified first):
  L1Q1 nominal naming diagram (no numbers)
  L2Q2  clocks 3:00 (3x30=90) and 9:00 (9x30=270 -> smaller 90)
  L3Q2  25 min: minute 25x6=150 deg, hour 25x0.5=12.5 deg
  L4Q1  right angle split 60+30=90, 60=2x30
  L5Q1  five rays: 5x72 + 5x144 = 10 angles = 5x4/2
  L5Q2  clock 2:30: hour 75, minute 180, gap 105, reflex 255
Outputs the six SVG strings to /tmp/fig-gen/.
"""
import math, os

OUT = "/tmp/fig-gen"
os.makedirs(OUT, exist_ok=True)

HALO = 'stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'
AMBER = "#f59e0b"
TEAL = "#0f766e"
GREEN = "#16a34a"
AMBER_L = "#fef3c7"
ORANGE_L = "#ffedd5"


def P(cx, cy, r, a_deg, from_top=True):
    """Point at radius r, angle a_deg clockwise from top (from_top=True)
    or math-CCW from east (from_top=False). Screen coords (y down)."""
    if from_top:
        x = cx + r * math.sin(math.radians(a_deg))
        y = cy - r * math.cos(math.radians(a_deg))
    else:
        x = cx + r * math.cos(math.radians(a_deg))
        y = cy - r * math.sin(math.radians(a_deg))
    return x, y


def fmt(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


def arc(cx, cy, r, a1, a2, color, width=2, dash=None, from_top=True):
    """Arc from a1 to a2 increasing (CCW math / clockwise-from-top)."""
    x1, y1 = P(cx, cy, r, a1, from_top)
    x2, y2 = P(cx, cy, r, a2, from_top)
    large = 1 if (a2 - a1) % 360 > 180 else 0
    sweep = 1 if from_top else 0
    d = f"M {fmt(x1)} {fmt(y1)} A {r} {r} 0 {large} {sweep} {fmt(x2)} {fmt(y2)}"
    dashattr = f' stroke-dasharray="{dash}"' if dash else ""
    return f'  <path d="{d}" fill="none" stroke="{color}" stroke-width="{width}"{dashattr}/>'


def arrow(x, y, dx, dy, length=10.0, half=4.0):
    """Arrowhead polygon at tip (x,y) pointing along unit (dx,dy)."""
    n = math.hypot(dx, dy)
    ux, uy = dx / n, dy / n
    px, py = -uy, ux
    bx, by = x - length * ux, y - length * uy
    p1 = (bx + half * px, by + half * py)
    p2 = (bx - half * px, by - half * py)
    return (f'  <polygon points="{fmt(x)},{fmt(y)} {fmt(p1[0])},{fmt(p1[1])} '
            f'{fmt(p2[0])},{fmt(p2[1])}" fill="currentColor"/>')


def text(x, y, s, size=13, anchor="middle", weight="normal"):
    w = f' font-weight="{weight}"' if weight != "normal" else ""
    return (f'  <text {HALO} x="{fmt(x)}" y="{fmt(y)}" font-size="{size}" '
            f'fill="currentColor" text-anchor="{anchor}"{w}>{s}</text>')


def line(x1, y1, x2, y2, color="currentColor", width=2):
    return (f'  <line x1="{fmt(x1)}" y1="{fmt(y1)}" x2="{fmt(x2)}" y2="{fmt(y2)}" '
            f'stroke="{color}" stroke-width="{width}"/>')


def dot(cx, cy, r=4):
    return f'  <circle cx="{fmt(cx)}" cy="{fmt(cy)}" r="{r}" fill="currentColor"/>'


def wrap(viewbox, body, aria):
    return (f'<svg viewBox="{viewbox}" xmlns="http://www.w3.org/2000/svg" '
            f'role="img" aria-label="{aria}">\n' + body + "\n</svg>")


# ---------------------------------------------------------------- SVG 1 L1Q1
def svg1():
    b = []
    Mx, My = 185, 250
    Lx, Ly = P(Mx, My, 150, 122, from_top=False)
    Nx, Ny = P(Mx, My, 150, 52, from_top=False)
    b.append(line(Mx, My, Lx, Ly))
    b.append(line(Mx, My, Nx, Ny))
    # arrowheads pointing outward along each arm
    for (tx, ty, a) in ((Lx, Ly, 122), (Nx, Ny, 52)):
        dx = math.cos(math.radians(a))
        dy = -math.sin(math.radians(a))
        b.append(arrow(tx, ty, dx, dy))
    b.append(arc(Mx, My, 40, 52, 122, "currentColor", 1.6, from_top=False))
    b.append(dot(Mx, My))
    b.append(text(94, 108, "L", 14, weight="bold"))
    b.append(text(289, 118, "N", 14, weight="bold"))
    b.append(text(Mx, 272, "M", 14, weight="bold"))
    return wrap("0 0 420 300", "\n".join(b),
                "Angle LMN: two rays from vertex M running through L and N, "
                "the middle letter naming the vertex, with the arc between the arms")


# ---------------------------------------------------------------- SVG 2 L2Q2
def svg2():
    b = []
    for cx, hour_a, label, ra_mark, la_mid in (
        (210, 90, "3:00", "R", 45),   # 3:00: hour hand at 90 deg cw from top
        (550, 270, "9:00", "L", 315),  # 9:00: hour hand at 270 deg cw from top
    ):
        cy = 172
        # 12 hour ticks; hour multiples of 3 longer
        for h in range(12):
            a = h * 30
            r1, r2, w = (96, 110, 2) if h % 3 == 0 else (101, 110, 1.4)
            x1, y1 = P(cx, cy, r1, a)
            x2, y2 = P(cx, cy, r2, a)
            b.append(line(x1, y1, x2, y2, width=w))
        cy_ = cy
        # minute hand: teal, long, at 12 (top)
        b.append(line(cx, cy_, cx, cy_ - 95, TEAL, 3.5))
        # hour hand: amber, short, at hour_a
        hx, hy = P(cx, cy_, 62, hour_a)
        b.append(line(cx, cy_, hx, hy, AMBER, 6))
        b.append(dot(cx, cy_, 5))
        # right-angle mark between the hands
        if ra_mark == "R":
            b.append('  <path d="M %d 148 L %d 148 L %d 172" fill="none" '
                     'stroke="currentColor" stroke-width="1.5"/>' % (cx, cx + 24, cx + 24))
        else:
            b.append('  <path d="M %d 148 L %d 148 L %d 172" fill="none" '
                     'stroke="currentColor" stroke-width="1.5"/>' % (cx, cx - 24, cx - 24))
        b.append(text(P(cx, cy_, 55, la_mid)[0], P(cx, cy_, 55, la_mid)[1] + 4, "90\u00b0", 13, weight="bold"))
        b.append(text(cx, 316, label, 14, weight="bold"))
    # 9:00 direct sweep 270 deg dashed arc outside the face
    b.append(arc(550, 172, 122, 0, 270, AMBER, 1.8, dash="5 5"))
    mx, my = P(550, 172, 140, 135)
    b.append(text(mx - 2, my + 4, "270\u00b0", 13, weight="bold"))
    return wrap("0 0 760 335", "\n".join(b),
                "Two clocks at 3:00 and 9:00, each minute hand at 12 and hour hand "
                "three hours from it: 90 degrees either way, the 9:00 direct sweep "
                "of 270 degrees shown dashed outside the face")


# ---------------------------------------------------------------- SVG 3 L3Q2
def svg3():
    b = []
    cx, cy = 210, 185
    for h in range(12):
        a = h * 30
        if h == 5:
            x1, y1 = P(cx, cy, 100, a); x2, y2 = P(cx, cy, 118, a)
            b.append(line(x1, y1, x2, y2, width=2))
        else:
            x1, y1 = P(cx, cy, 106, a); x2, y2 = P(cx, cy, 118, a)
            b.append(line(x1, y1, x2, y2, width=1.4))
    # minute sweep arc 0 -> 150 (teal), radius 86
    b.append(arc(cx, cy, 86, 0, 150, TEAL, 2))
    # hour sweep arc 0 -> 12.5 (amber), radius 40
    b.append(arc(cx, cy, 40, 0, 12.5, AMBER, 2))
    # minute hand at 150 deg (teal, long thin)
    mx, my = P(cx, cy, 100, 150)
    b.append(line(cx, cy, mx, my, TEAL, 3.5))
    # hour hand at 12.5 deg (amber, short thick)
    hx, hy = P(cx, cy, 58, 12.5)
    b.append(line(cx, cy, hx, hy, AMBER, 6))
    b.append(dot(cx, cy, 5))
    lx, ly = P(cx, cy, 68, 75)
    b.append(text(lx, ly + 4, "150\u00b0", 13, weight="bold"))
    b.append(text(256, 150, "12.5\u00b0", 13, weight="bold"))
    b.append(text(275, 295, "minute hand", 12))
    b.append(text(256, 120, "hour hand", 12))
    return wrap("0 0 430 350", "\n".join(b),
                "Clock 25 minutes past twelve with both sweeps drawn true: the "
                "minute hand has turned 150 degrees onto the 5 tick, the hour hand "
                "12.5 degrees from the top")


# ---------------------------------------------------------------- SVG 4 L4Q1
def svg4():
    b = []
    Vx, Vy = 80, 240
    b.append(line(Vx, Vy, 360, Vy))          # horizontal arm (ray)
    b.append(arrow(360, Vy, 1, 0))
    b.append(line(Vx, Vy, Vx, 60))           # vertical arm (ray)
    b.append(arrow(Vx, 60, 0, -1))
    sx, sy = Vx + 210 * math.cos(math.radians(60)), Vy - 210 * math.sin(math.radians(60))
    b.append(line(Vx, Vy, sx, sy))           # the splitting ray at 60 deg
    b.append(arrow(sx, sy, math.cos(math.radians(60)), -math.sin(math.radians(60))))
    b.append(arc(Vx, Vy, 52, 0, 60, AMBER, 2, from_top=False))
    b.append(arc(Vx, Vy, 52, 60, 90, TEAL, 2, from_top=False))
    b.append(dot(Vx, Vy))
    b.append(text(144.1, 203, "60\u00b0", 13, weight="bold"))
    b.append(text(96, 172, "30\u00b0", 13, weight="bold"))
    return wrap("0 0 420 300", "\n".join(b),
                "A right angle split by one ray into 60 degrees and 30 degrees: "
                "the angle twice its complement, the two gaps summing to the "
                "square corner")


# ---------------------------------------------------------------- SVG 5 L5Q1
def svg5():
    b = []
    Ox, Oy = 240, 225
    angs = [0, 72, 144, 216, 288]
    for a in angs:
        tx, ty = P(Ox, Oy, 190, a, from_top=False)
        b.append(line(Ox, Oy, tx, ty))
        b.append(arrow(tx, ty, math.cos(math.radians(a)), -math.sin(math.radians(a))))
    # 5 adjacent arcs (72 deg each, 7 deg pads), one small radius
    for a in angs:
        b.append(arc(Ox, Oy, 48, a + 7, a + 65, TEAL, 2, from_top=False))
    # 5 skip-one arcs (144 deg each, 9 deg pads), each on its OWN radius
    # (70/92/114/136/158) so overlapping spans never redraw one another; every
    # interior-ray crossing stays at r <= 158, clear of the arrowhead zone
    for a, r in zip(angs, (70, 92, 114, 136, 158)):
        b.append(arc(Ox, Oy, r, a + 9, a + 135, AMBER, 2, from_top=False))
    b.append(dot(Ox, Oy, 4.5))
    b.append(text(236, 252, "O", 13, weight="bold"))
    # legend with colour swatches, clear of every arc and ray
    b.append(line(100, 430, 132, 430, TEAL, 3))
    b.append(text(140, 434, "5 adjacent angles of 72\u00b0 each", 12.5, anchor="start"))
    b.append(line(100, 452, 132, 452, AMBER, 3))
    b.append(text(140, 456, "5 skip-one angles of 144\u00b0 each", 12.5, anchor="start"))
    return wrap("0 0 480 470", "\n".join(b),
                "Five rays from one point O with all ten of their angles drawn as "
                "discrete arcs: five teal adjacent arcs of 72 degrees close to the "
                "point and five amber skip-one arcs of 144 degrees each on its own "
                "radius, with a colour legend below")


# ---------------------------------------------------------------- SVG 6 L5Q2
def svg6():
    b = []
    cx, cy = 210, 200
    for h in range(12):
        a = h * 30
        if h == 6:
            x1, y1 = P(cx, cy, 100, a); x2, y2 = P(cx, cy, 118, a)
            b.append(line(x1, y1, x2, y2, width=2))
        else:
            x1, y1 = P(cx, cy, 106, a); x2, y2 = P(cx, cy, 118, a)
            b.append(line(x1, y1, x2, y2, width=1.4))
    # reflex arc 255 deg (teal): from minute hand 180 cw the long way to 75
    b.append(arc(cx, cy, 92, 180, 435, TEAL, 2))
    # gap arc 105 deg (amber): from hour hand 75 cw to minute hand 180
    b.append(arc(cx, cy, 58, 75, 180, AMBER, 2.5))
    # hour hand at 75 deg (amber), minute hand at 180 (teal)
    hx, hy = P(cx, cy, 62, 75)
    b.append(line(cx, cy, hx, hy, AMBER, 6))
    mx, my = P(cx, cy, 100, 180)
    b.append(line(cx, cy, mx, my, TEAL, 3.5))
    b.append(dot(cx, cy, 5))
    lx, ly = P(cx, cy, 76, 127.5)
    b.append(text(lx, ly + 4, "105\u00b0", 13, weight="bold"))
    b.append(text(160.5, 150.5 + 4, "255\u00b0", 13, weight="bold"))
    b.append(text(cx, 344, "2:30", 14, weight="bold"))
    return wrap("0 0 420 400", "\n".join(b),
                "Clock at 2:30 with the hour hand at 75 degrees past 12 and the "
                "minute hand at 180: the gap between the hands 105 degrees, the "
                "reflex turn the long way round 255 degrees")


svgs = {"L1Q1": svg1(), "L2Q2": svg2(), "L3Q2": svg3(),
        "L4Q1": svg4(), "L5Q1": svg5(), "L5Q2": svg6()}
for k, s in svgs.items():
    with open(f"{OUT}/fm-82-{k}.svg", "w") as f:
        f.write(s)
    print(f"{k}: {len(s)} chars -> {OUT}/fm-82-{k}.svg")
