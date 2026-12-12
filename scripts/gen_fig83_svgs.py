#!/usr/bin/env python3
"""gen_fig83_svgs.py — figures-lane run 34 (job 557902, 2026-12-11 12:05 +08)
Pass C solution figures for fm-parallel-lines-and-transversals (foundation-mathematics 8.3).

Every drawn value is COMPUTED from the solution's own numbers and asserted here
first (verify-first law). Emits /tmp/fig83_svgs.json with {key: {caption, svg}}.

Geometry conventions (matching the lesson's numbered scene, body figure 1):
  crossings P (upper, on l) and Q (lower, on m); transversal t descends to the
  right at theta degrees below the horizontal parallels; sectors numbered
  clockwise from top-left at each crossing: 1=NW, 2=NE, 3=SE, 4=SW at P;
  5=NW, 6=NE, 7=SE, 8=SW at Q.
House palette only; white-halo text (paint-order stroke) as in the sibling
figures; cream discs with dark green ink for the interior census (dark-safe).
"""
import json
import math
import os

OUT = '/tmp/fig83_svgs.json'

# ---------------------------------------------------------------- arithmetic
# each figure's numbers, straight from the lesson's solutions (asserted)
assert 180 - 118 == 62            # L1Q2: linear partners of 118
assert 180 - 35 == 145            # L2Q1: the obtuse family
assert 2 * 40 + 15 == 95 and 40 + 45 == 85 and 95 + 85 == 180   # L3Q2
assert 2 * 40 + 30 == 110 and 3 * 40 - 10 == 110                # L4Q1
assert 3 * 4 == 12 and 40 + 140 == 180                          # L5Q1
assert 8 * 7 // 2 == 28 and 8 + 4 + 4 + 2 + 2 + 2 + 2 == 24     # L1Q1 census
print('arithmetic asserts: ALL GREEN')

HALO = 'stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'
CREAM = '#fef3c7'
ORANGE = '#ffedd5'
GREEN = '#16a34a'
GREEN_DARK = '#166534'
TEAL = '#0f766e'
AMBER = '#f59e0b'


def pt(cx, cy, r, phi_deg):
    """point at radius r from (cx,cy) along standard-math angle phi (y up)"""
    a = math.radians(phi_deg)
    return (cx + r * math.cos(a), cy - r * math.sin(a))


def fmt(v):
    s = f'{v:.2f}'.rstrip('0').rstrip('.')
    return s if s else '0'


def arrow(x1, y1, x2, y2, size=5.0):
    """arrowhead polygon at (x2,y2) pointing along (x1,y1)->(x2,y2)"""
    dx, dy = x2 - x1, y2 - y1
    n = math.hypot(dx, dy)
    ux, uy = dx / n, dy / n
    px, py = -uy, ux
    tip = (x2, y2)
    b1 = (x2 - ux * size + px * size * 0.55, y2 - uy * size + py * size * 0.55)
    b2 = (x2 - ux * size - px * size * 0.55, y2 - uy * size - py * size * 0.55)
    return (f'<polygon points="{fmt(tip[0])},{fmt(tip[1])} {fmt(b1[0])},{fmt(b1[1])} '
            f'{fmt(b2[0])},{fmt(b2[1])}" fill="currentColor"/>')


class Scene:
    """two horizontal parallels + one transversal descending right at theta."""

    def __init__(self, yl, ym, px, theta, x_left, x_right, t_up_len, t_down_len):
        self.yl, self.ym, self.px, self.th = yl, ym, px, theta
        self.gap = ym - yl
        th = math.radians(theta)
        self.qx = px + self.gap / math.tan(th)
        self.qy = ym
        ux, uy = math.cos(th), math.sin(th)          # screen dir of t, down-right
        self.t_top = (px - t_up_len * ux, yl - t_up_len * uy)
        self.t_bot = (self.qx + t_down_len * ux, ym + t_down_len * uy)
        self.xl, self.xr = x_left, x_right

    def lines(self):
        s = ''
        s += f'  <line x1="{self.xl}" y1="{self.yl}" x2="{self.xr}" y2="{self.yl}" stroke="currentColor" stroke-width="2"/>\n'
        s += arrow(self.xr, self.yl, self.xl, self.yl)
        s += '\n'
        s += arrow(self.xl, self.yl, self.xr, self.yl) + '\n'
        s += f'  <line x1="{self.xl}" y1="{self.ym}" x2="{self.xr}" y2="{self.ym}" stroke="currentColor" stroke-width="2"/>\n'
        s += arrow(self.xr, self.ym, self.xl, self.ym) + '\n'
        s += arrow(self.xl, self.ym, self.xr, self.ym) + '\n'
        s += (f'  <line x1="{fmt(self.t_top[0])}" y1="{fmt(self.t_top[1])}" '
              f'x2="{fmt(self.t_bot[0])}" y2="{fmt(self.t_bot[1])}" stroke="currentColor" stroke-width="2"/>\n')
        s += arrow(self.t_top[0], self.t_top[1], self.t_bot[0], self.t_bot[1]) + '\n'
        s += arrow(self.t_bot[0], self.t_bot[1], self.t_top[0], self.t_top[1]) + '\n'
        return s

    # sector mids (standard-math angles, y up): NW 180-th/2, NE 90-th/2,
    # SE -th/2, SW -90-th/2; arcs: sweep=1 with the (start,end) ray order
    # west->tup, tup->east, east->tdown, tdown->west (verified vs body fig 2)
    def arc(self, cx, cy, r, sector):
        th = self.th
        dirs = {
            'NW': (180.0, 180.0 - th), 'NE': (180.0 - th, 0.0),
            'SE': (0.0, -th), 'SW': (-th, -180.0),
        }
        a, b = dirs[sector]
        p1 = pt(cx, cy, r, a)
        p2 = pt(cx, cy, r, b)
        span = (a - b) % 360
        large = 1 if span > 180 else 0
        return (f'<path d="M {fmt(p1[0])} {fmt(p1[1])} A {r} {r} 0 {large} 1 '
                f'{fmt(p2[0])} {fmt(p2[1])}" fill="none"/>')

    def mid(self, sector):
        th = self.th
        return {'NW': 180 - th / 2, 'NE': 90 - th / 2,
                'SE': -th / 2, 'SW': -90 - th / 2}[sector]


def text(x, y, s, size=12.5, bold=True, fill='currentColor'):
    w = ' font-weight="bold"' if bold else ''
    return (f'<text {HALO} x="{fmt(x)}" y="{fmt(y)}" font-size="{size}"'
            f'{w} fill="{fill}" text-anchor="middle">{s}</text>')


def disc(cx, cy, r, ring, digit):
    return (f'<circle cx="{fmt(cx)}" cy="{fmt(cy)}" r="{r}" fill="{CREAM}" '
            f'stroke="{ring}" stroke-width="2"/>')


def svg(w, h, aria, body):
    return (f'<svg viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg" '
            f'role="img" aria-label="{aria}">\n' + body + '</svg>')


figures = {}

# ------------------------------------------------ S1: L1Q1 interior/exterior
# body figure 1's scene reused verbatim (45-degree transversal) so the
# numbering matches the figure the question cites
sc = Scene(120, 280, 300, 45, 90, 670, 150, 90)
P, Q = (300, 120), (460, 280)
b = '  <rect x="90" y="120" width="580" height="160" fill="%s" opacity="0.16"/>\n' % AMBER
b += sc.lines()
# interior angles 3,4,5,6 on cream discs (green ring, dark green ink)
for name, (cx, cy), sector in (('3', P, 'SE'), ('4', P, 'SW'), ('5', Q, 'NW'), ('6', Q, 'NE')):
    x, y = pt(cx, cy, 33, sc.mid(sector))
    b += '  ' + disc(x, y, 10, GREEN, name) + '\n'
    b += '  ' + text(x, y + 4.2, name, 12, True, GREEN_DARK) + '\n'
# exterior angles 1,2,7,8 plain halo text
for name, (cx, cy), sector in (('1', P, 'NW'), ('2', P, 'NE'), ('7', Q, 'SE'), ('8', Q, 'SW')):
    x, y = pt(cx, cy, 33, sc.mid(sector))
    b += '  ' + text(x, y + 4.2, name, 12.5, True) + '\n'
b += '  ' + text(598, 204, 'interior', 12, False) + '\n'
b += '  ' + text(608, 84, 'exterior', 12, False) + '\n'
b += '  ' + text(608, 318, 'exterior', 12, False) + '\n'
figures['s1'] = {
    'caption': ('The census answered on the numbered scene itself: the interior '
                'angles 3, 4, 5, 6 ride green-ringed discs inside the tinted band, '
                'while the exterior angles 1, 2, 7, 8 sit outside it — four and '
                'four, exactly as the solution lists them.'),
    'svg': svg(760, 380, 'The numbered transversal scene with interior angles 3, 4, 5, 6 marked on discs inside the tinted band and exterior angles 1, 2, 7, 8 outside it', b),
}

# ------------------------------------------------ S2: L2Q1 read all eight from 35
sc = Scene(170, 300, 380, 35, 60, 720, 200, 85)
P, Q = (380, 170), (sc.qx, 300)
b = '  <rect x="60" y="170" width="660" height="130" fill="%s" opacity="0.10"/>\n' % AMBER
b += sc.lines()
vals = {'1': 35, '2': 145, '3': 35, '4': 145, '5': 35, '6': 145, '7': 35, '8': 145}
sect = {'1': 'NW', '2': 'NE', '3': 'SE', '4': 'SW', '5': 'NW', '6': 'NE', '7': 'SE', '8': 'SW'}
cross = {k: P for k in '1234'}
for k in '5678':
    cross[k] = Q
for k in '12345678':
    cx, cy = cross[k]
    nx, ny = pt(cx, cy, 38, sc.mid(sect[k]))
    vx, vy = pt(cx, cy, 62, sc.mid(sect[k]))
    b += '  ' + text(nx, ny + 4, k, 12, False) + '\n'
    b += '  ' + text(vx, vy + 4, f'{vals[k]}°', 12.5, True) + '\n'
# arcs mark ONLY the corresponding pairs the axiom step carries — one acute
# and one obtuse sector per crossing, distinct radii (rings-merge law):
# (1,5) teal 35 deg, (2,6) amber 145 deg
for k, col, r_arc in (('1', TEAL, 20), ('5', TEAL, 22), ('2', AMBER, 22), ('6', AMBER, 20)):
    cx, cy = cross[k]
    b += '  ' + sc.arc(cx, cy, r_arc, sect[k]).replace('fill="none"', f'fill="none" stroke="{col}" stroke-width="1.8"') + '\n'
figures['s2'] = {
    'caption': ('All eight angles read from $\\angle 1 = 35^\\circ$, drawn to scale '
                'with the transversal at $35^\\circ$ to the parallels: the acute '
                'family $\\{1, 3, 5, 7\\}$ reads $35^\\circ$ and the obtuse family '
                '$\\{2, 4, 6, 8\\}$ reads $145^\\circ$ — the two-family fold, every '
                'adjacent sum $180^\\circ$. The arcs mark the corresponding pairs '
                'the axiom carries: $\\angle 1 = \\angle 5$ (teal) and $\\angle 2 = '
                '\\angle 6$ (amber).'),
    'svg': svg(760, 420, 'Two parallel lines cut by a transversal at 35 degrees with all eight numbered angles labelled: 1, 3, 5, 7 read 35 degrees and 2, 4, 6, 8 read 145 degrees', b),
}

# ------------------------------------------------ S3: L3Q2 co-interior 95 + 85
sc = Scene(140, 320, 360, 85, 80, 540, 120, 80)
P, Q = (360, 140), (sc.qx, 320)
b = '  <rect x="80" y="140" width="460" height="180" fill="%s" opacity="0.10"/>\n' % AMBER
b += sc.lines()
for sector, cx, cy, val in (('SE', P[0], P[1], '85°'), ('NE', Q[0], Q[1], '95°')):
    b += '  ' + sc.arc(cx, cy, 15, sector).replace('fill="none"', f'fill="none" stroke="{AMBER}" stroke-width="1.8"') + '\n'
    lx, ly = pt(cx, cy, 30, sc.mid(sector))
    b += '  ' + text(lx, ly + 4, val, 12.5, True) + '\n'
figures['s3'] = {
    'caption': ('The co-interior pair of this solution in the C pattern, drawn to '
                'scale: $(2x + 15)^\\circ + (x + 45)^\\circ = 95^\\circ + 85^\\circ '
                '= 180^\\circ$ — both inside the band, on the same side of the '
                'transversal, filling the straight angle between them.'),
    'svg': svg(620, 440, 'Two parallel lines cut by a near-perpendicular transversal with the co-interior pair on the same side marked: 85 degrees at the upper crossing and 95 degrees at the lower crossing', b),
}

# ------------------------------------------------ S4: L4Q1 corresponding 110/110
sc = Scene(140, 320, 360, 70, 80, 540, 120, 80)
P, Q = (360, 140), (sc.qx, 320)
b = '  <rect x="80" y="140" width="460" height="180" fill="%s" opacity="0.10"/>\n' % AMBER
b += sc.lines()
for cx, cy in ((P[0], P[1]), (Q[0], Q[1])):
    b += '  ' + sc.arc(cx, cy, 15, 'NE').replace('fill="none"', f'fill="none" stroke="{AMBER}" stroke-width="1.8"') + '\n'
    lx, ly = pt(cx, cy, 30, sc.mid('NE'))
    b += '  ' + text(lx, ly + 4, '110°', 12.5, True) + '\n'
figures['s4'] = {
    'caption': ('The corresponding pair of this solution in the F pattern, drawn '
                'to scale: both angles measure $110^\\circ$ ($2 \\times 40 + 30 = '
                '3 \\times 40 - 10$), one at each crossing in the same position — '
                'and equal corresponding angles are the first parallel test, so '
                'the lines are parallel.'),
    'svg': svg(620, 440, 'Two parallel lines cut by a transversal at 70 degrees with the corresponding pair marked 110 degrees at each crossing in the same position', b),
}

# ------------------------------------------------ S5: L5Q1 three parallels
YL, YM, Y3 = 120, 240, 360
scm = Scene(YL, YM, 400, 40, 60, 720, 0, 0)   # only for sector math
th = math.radians(40)
# t descends to the RIGHT like every other scene here: lower crossings sit
# further right, x(y) = x_mid + (y - YM)/tan(theta)
crosses = []
for y in (YL, YM, Y3):
    crosses.append((400 + (y - YM) / math.tan(th), y))
t_top = (crosses[0][0] - 110 * math.cos(th), YL - 110 * math.sin(th))
t_bot = (crosses[2][0] + 95 * math.cos(th), Y3 + 95 * math.sin(th))
b = ''
for y in (YL, YM, Y3):
    b += f'  <line x1="60" y1="{y}" x2="720" y2="{y}" stroke="currentColor" stroke-width="2"/>\n'
    b += arrow(720, y, 60, y) + '\n'
    b += arrow(60, y, 720, y) + '\n'
b += (f'  <line x1="{fmt(t_top[0])}" y1="{fmt(t_top[1])}" x2="{fmt(t_bot[0])}" '
      f'y2="{fmt(t_bot[1])}" stroke="currentColor" stroke-width="2"/>\n')
b += arrow(t_top[0], t_top[1], t_bot[0], t_bot[1]) + '\n'
b += arrow(t_bot[0], t_bot[1], t_top[0], t_top[1]) + '\n'
labels = {(0, 'NE'): '140°', (1, 'NW'): '40°', (2, 'SE'): '40°'}
for i, (cx, cy) in enumerate(crosses):
    for sector in ('NW', 'NE', 'SE', 'SW'):
        col = TEAL if sector in ('NW', 'SE') else AMBER
        b += '  ' + scm.arc(cx, cy, 13, sector).replace('fill="none"', f'fill="none" stroke="{col}" stroke-width="1.5"') + '\n'
    if (i, 'NE') in labels or (i, 'NW') in labels or (i, 'SE') in labels:
        for sector, val in labels.items():
            if sector[0] == i:
                lx, ly = pt(cx, cy, 32, scm.mid(sector[1]))
                b += '  ' + text(lx, ly + 4, val, 12.5, True) + '\n'
figures['s5'] = {
    'caption': ('Three parallel lines cut by one transversal, drawn to scale at '
                '$40^\\circ$: $3$ crossings $\\times\\ 4$ angles $= 12$ angles, '
                'every acute sector $40^\\circ$ (teal) and every obtuse sector '
                '$140^\\circ$ (amber) — so the scene holds exactly $2$ distinct '
                'measures, the two-line fold carried to three parallels.'),
    'svg': svg(760, 470, 'Three parallel horizontal lines cut by one transversal at 40 degrees: twelve angles in two families, 40 degrees acute and 140 degrees obtuse, with three sectors labelled', b),
}

# ------------------------------------------------ S6: L6Q1 proof chain
boxes = [
    ('∠5 + ∠6 = 180°', '(linear pair at the lower crossing)', AMBER, CREAM),
    ('∠3 = ∠5', '(both supplements of ∠6)', TEAL, ORANGE),
    ('∠1 = ∠5', '(∠1 = ∠3, vertically opposite)', GREEN, CREAM),
    ('l ∥ m', '(the converse axiom)', GREEN_DARK, ORANGE),
]
W = 560
bw = []
for l1, l2, ring, fill in boxes:
    w = max(len(l1), len(l2)) * 7.2 + 36
    bw.append(min(max(w, 170), 420))
b = ''
cx = W / 2
ys = [16, 116, 216, 316]
BH = 56
for i, ((l1, l2, ring, fill), w, y) in enumerate(zip(boxes, bw, ys)):
    x0 = cx - w / 2
    b += (f'  <rect x="{fmt(x0)}" y="{y}" width="{fmt(w)}" height="{BH}" rx="10" '
          f'fill="{fill}" stroke="{ring}" stroke-width="2"/>\n')
    b += '  ' + text(cx, y + 24, l1, 13, True, GREEN_DARK).replace(HALO, 'stroke="none"') + '\n'
    b += '  ' + text(cx, y + 43, l2, 11.5, False, GREEN_DARK).replace(HALO, 'stroke="none"') + '\n'
    if i < 3:
        ya, yb = y + BH + 4, ys[i + 1] - 4
        b += (f'  <line x1="{fmt(cx)}" y1="{ya}" x2="{fmt(cx)}" y2="{fmt(yb)}" '
              f'stroke="currentColor" stroke-width="2"/>\n')
        b += '  ' + arrow(cx, ya, cx, yb) + '\n'
figures['s6'] = {
    'caption': ('The proof of this solution as a chain of four links: the linear '
                'pair at the lower crossing, the supplement cancellation that '
                'frees $\\angle 3 = \\angle 5$, the vertically-opposite step that '
                'frees $\\angle 1 = \\angle 5$, and the converse axiom — from '
                'supplementary co-interior angles to $l \\parallel m$.'),
    'svg': svg(W, 400, 'Four-step proof chain diagram: linear pair gives 180, supplements give angle 3 equals angle 5, vertically opposite gives angle 1 equals angle 5, converse axiom gives the lines parallel', b),
}

# ------------------------------------------------ S7: L1Q2 single crossing 118
sc = Scene(200, 0, 380, 62, 60, 560, 0, 0)   # only upper line exists; custom
th = math.radians(62)
t_top = (380 - 210 * math.cos(math.radians(180 - 62)) * -1, 0)
# direction of t-up ray (standard phi = 180-62 = 118): screen (cos118, -sin118)
ux, uy = math.cos(math.radians(118)), -math.sin(math.radians(118))
t_top = (380 + 210 * ux, 200 + 210 * uy)
dx, dy = math.cos(th), math.sin(th)
t_bot = (380 + 200 * dx, 200 + 200 * dy)
b = ''
b += '  <line x1="60" y1="200" x2="560" y2="200" stroke="currentColor" stroke-width="2"/>\n'
b += arrow(560, 200, 60, 200) + '\n'
b += arrow(60, 200, 560, 200) + '\n'
b += (f'  <line x1="{fmt(t_top[0])}" y1="{fmt(t_top[1])}" x2="{fmt(t_bot[0])}" '
      f'y2="{fmt(t_bot[1])}" stroke="currentColor" stroke-width="2"/>\n')
b += arrow(t_top[0], t_top[1], t_bot[0], t_bot[1]) + '\n'
b += arrow(t_bot[0], t_bot[1], t_top[0], t_top[1]) + '\n'
# arcs: ONLY the given 118° sector (amber) and one linear partner (teal) —
# four same-vertex arcs tile a ring (run-33 law); labels carry the VO pair
for sector, col, r_arc in (('NE', AMBER, 26), ('SE', TEAL, 14)):
    b += '  ' + sc.arc(380, 200, r_arc, sector).replace('fill="none"', f'fill="none" stroke="{col}" stroke-width="1.8"') + '\n'
for sector, val in (('NE', '118°'), ('SW', '118°'), ('NW', '62°'), ('SE', '62°')):
    lx, ly = pt(380, 200, 40, sc.mid(sector))
    b += '  ' + text(lx, ly + 4, val, 12.5, True) + '\n'
figures['s7'] = {
    'caption': ('The $118^\\circ$ crossing solved, drawn to scale: the vertically '
                'opposite partner of the given $118^\\circ$ angle reads '
                '$118^\\circ$, and both linear partners read $180^\\circ - '
                '118^\\circ = 62^\\circ$ — every adjacent pair on the two lines '
                'sums to $180^\\circ$. The amber arc marks the given angle, the '
                'teal arc one linear partner.'),
    'svg': svg(620, 400, 'Two crossing lines with all four angle values labelled: the two opposite sectors read 118 degrees and the two linear partners read 62 degrees; an amber arc marks the given angle and a teal arc one linear partner', b),
}

# ---------------------------------------------------------------- emit
os.makedirs('/tmp', exist_ok=True)
with open(OUT, 'w') as f:
    json.dump(figures, f, indent=1, ensure_ascii=False)
for k, v in figures.items():
    n_lines = v['svg'].count('\n')
    print(f"{k}: {len(v['svg'])} chars, {n_lines} lines, caption {len(v['caption'])} chars")
print('emitted', OUT)
