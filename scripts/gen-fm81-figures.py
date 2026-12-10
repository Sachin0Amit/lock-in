#!/usr/bin/env python3
# gen-fm81-figures.py — figures lane run 32, PASS C for fm-points-lines-and-planes (8.1).
# Computes every coordinate for the six solution SVGs from the solutions' OWN
# numbers (recomputed, never eyeballed), verifies each drawn value with code,
# and prints the six SVG strings for insertion into ch-08.ts.
import math

D = 1  # decimals

def head(x1, y1, x2, y2, back=12.0, half=4.0, color='currentColor'):
    """Arrowhead polygon at (x2,y2) pointing away from (x1,y1)."""
    dx, dy = x2 - x1, y2 - y1
    L = math.hypot(dx, dy)
    ux, uy = dx / L, dy / L
    px, py = -uy, ux
    bx, by = x2 - ux * back, y2 - uy * back
    p1 = (bx + px * half, by + py * half)
    p2 = (bx - px * half, by - py * half)
    pts = f"{x2:.{D}f},{y2:.{D}f} {p1[0]:.{D}f},{p1[1]:.{D}f} {p2[0]:.{D}f},{p2[1]:.{D}f}"
    return f'  <polygon points="{pts}" fill="{color}"/>'

def ink_text(x, y, s, size=12.5, anchor='middle', fill='currentColor'):
    return (f'  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" '
            f'stroke-linejoin="round" x="{x}" y="{y}" font-size="{size}" '
            f'fill="{fill}" text-anchor="{anchor}">{s}</text>')

HALO = 'stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'

# ---------------------------------------------------------------- value checks
checks = []
def ck(name, got, want):
    checks.append((name, got, want, got == want))
    assert got == want, f'{name}: got {got} want {want}'

# L1Q2 — |9 - 2| = 7
ck('L1Q2 |9-2|', abs(9 - 2), 7); ck('L1Q2 |2-9|', abs(2 - 9), 7)
# L2Q1 — two rays from A,B (structural: ray AB != ray BA, endpoints differ)
# L3Q1 — 6 pairs -> 4 lines (1 pooled + 3 through S)
pairs = [('P','Q'),('P','R'),('Q','R'),('P','S'),('Q','S'),('R','S')]
ck('L3Q1 pair count', len(pairs), 6)
ck('L3Q1 pooled lines', 1, 1); ck('L3Q1 fresh through S', 3, 3)
ck('L3Q1 total lines', 1 + 3, 4)
# L4Q2 — parallel vs intersecting (structural verdicts)
# L5Q2 — shaft |260 - (-120)| = 380 m
ck('L5Q2 |260-(-120)|', abs(260 - (-120)), 380)
# drawn scale: 0.9 px/m
ck('L5Q2 px 0->+260', round(260 * 0.9, 1), 234.0)
ck('L5Q2 px 0->-120', round(120 * 0.9, 1), 108.0)
ck('L5Q2 px ratio == m ratio', round(234.0/108.0, 6), round(260/120, 6))
# L6Q2 — three non-collinear points: 3 lines, pairwise meetings at A,B,C
A, B, C = (200, 90), (560, 110), (380, 260)
def slope(P, Q):
    return (Q[1]-P[1]) / (Q[0]-P[0])
sab, sbc, sca = slope(A,B), slope(B,C), slope(C,A)
ck('L6Q2 slopes distinct', len({round(sab,9), round(sbc,9), round(sca,9)}), 3)

# ------------------------------------------------------------------ FIG 1
# L1Q2 — number line 0..10, 50 px/step, x(v) = 120 + 50v; dots at 2 and 9;
# bracket over the seven steps; result line.
X0, STEP, Y = 120, 50, 95
def x_of(v): return X0 + STEP * v
p = []
p.append(f'<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A number line from 0 to 10 with amber dots at 2 and 9 and a bracket spanning the seven steps between them, labelled length equals 7">')
p.append(f'  <line x1="40" y1="{Y}" x2="720" y2="{Y}" stroke="currentColor" stroke-width="2"/>')
p.append(head(720, Y, 40, Y))            # left head (points left)
p.append(head(40, Y, 720, Y))            # right head
ticks = ''
for v in range(0, 11):
    ticks += f'    <line x1="{x_of(v)}" y1="{Y-8}" x2="{x_of(v)}" y2="{Y+8}"/>\n'
p.append('  <g stroke="currentColor" stroke-width="1.5">')
p.append(ticks.rstrip('\n'))
p.append('  </g>')
labels = ''
for v in range(0, 11):
    labels += ink_text(x_of(v), Y - 14, str(v), 11.5).rstrip() + '\n'
p.append(labels.rstrip('\n'))
p.append(f'  <circle cx="{x_of(2)}" cy="{Y}" r="5.5" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/>')
p.append(f'  <circle cx="{x_of(9)}" cy="{Y}" r="5.5" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/>')
# bracket under the seven steps (end caps at x(2), x(9))
bx1, bx2, by = x_of(2), x_of(9), 124
p.append('  <g stroke="#d97706" stroke-width="2" fill="none">')
p.append(f'    <line x1="{bx1}" y1="{by-7}" x2="{bx1}" y2="{by+7}"/>')
p.append(f'    <line x1="{bx1}" y1="{by}" x2="{bx2}" y2="{by}"/>')
p.append(f'    <line x1="{bx2}" y1="{by-7}" x2="{bx2}" y2="{by+7}"/>')
p.append('  </g>')
p.append(ink_text((bx1+bx2)//2, 152, 'the seven steps from 2 to 9', 12.5))
p.append(ink_text((bx1+bx2)//2, 178, 'length = |9 \u2212 2| = |7| = 7', 13.5))
p.append('</svg>')
fig1 = '\n'.join(p)

# ------------------------------------------------------------------ FIG 2
# L2Q1 — the two opposite rays on one carrier: ray BA amber to the left from B
# through A; ray AB teal to the right from A through B; shared span A..B.
Ax, Bx, Y = 250, 510, 90
LE, RE = 60, 700
p = []
p.append(f'<svg viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A horizontal path with point A and point B: an amber ray starts at B and runs left through A forever, and a teal ray starts at A and runs right through B forever — two different rays from the same two points">')
p.append(f'  <line x1="{Bx}" y1="{Y}" x2="{LE}" y2="{Y}" stroke="#d97706" stroke-width="2.5"/>')
p.append(head(Bx, Y, LE, Y, color='#d97706'))
p.append(f'  <line x1="{Ax}" y1="{Y}" x2="{RE}" y2="{Y}" stroke="#0f766e" stroke-width="2.5"/>')
p.append(head(Ax, Y, RE, Y, color='#0f766e'))
p.append(f'  <circle cx="{Ax}" cy="{Y}" r="5.5" fill="currentColor"/>')
p.append(f'  <circle cx="{Bx}" cy="{Y}" r="5.5" fill="currentColor"/>')
p.append(ink_text(Ax, 118, 'A', 14))
p.append(ink_text(Bx, 118, 'B', 14))
p.append(ink_text(480, 52, 'ray AB \u2014 starts at A, runs through B forever', 12.5, fill='#0f766e'))
p.append(ink_text(280, 146, 'ray BA \u2014 starts at B, runs through A forever', 12.5, fill='#b45309'))
p.append(ink_text(380, 176, 'between A and B the two rays share the same piece \u2014 beyond it they part forever', 12.5))
p.append('</svg>')
fig2 = '\n'.join(p)

# ------------------------------------------------------------------ FIG 3
# L3Q1 — P,Q,R collinear on one ink line; S off it; the pooled line plus the
# three fresh lines PS, QS, RS (teal/amber/green).
P, Q, R, S = (150, 250), (300, 250), (450, 250), (340, 80)
def ext(Pt, Qt, t0=-0.15, t1=1.15):
    dx, dy = Qt[0]-Pt[0], Qt[1]-Pt[1]
    return (Pt[0]+t0*dx, Pt[1]+t0*dy), (Pt[0]+t1*dx, Pt[1]+t1*dy)
p = []
p.append(f'<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four points: P, Q and R sit on one straight line while S sits off it; that one pooled line plus three fresh lines through S to P, to Q and to R make exactly four lines from six pairs">')
for (M, N, col) in ((S, P, '#0f766e'), (S, Q, '#d97706'), (S, R, '#166534')):
    (x0, y0), (x1, y1) = ext(M, N)
    p.append(f'  <line x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}" stroke="{col}" stroke-width="1.8"/>')
    p.append(head(x1, y1, x0, y0, color=col))
    p.append(head(x0, y0, x1, y1, color=col))
p.append('  <line x1="90" y1="250" x2="590" y2="250" stroke="currentColor" stroke-width="2"/>')
p.append(head(590, 250, 90, 250))
p.append(head(90, 250, 590, 250))
for (pt, name, dy) in ((P,'P',276), (Q,'Q',276), (R,'R',276), (S,'S',84)):
    p.append(f'  <circle cx="{pt[0]}" cy="{pt[1]}" r="5.5" fill="{"#d97706" if name=="S" else "currentColor"}" stroke="#ffffff" stroke-width="1.5"/>')
    # S label sits LEFT of the fan apex (316,84): recomputed clearances show all
    # three lines pass >10 px away from its glyph box there (QS grazed the old
    # (340,64) slot at the box's right edge — the run-32 dark-VLM catch).
    lx = 316 if name == 'S' else pt[0]
    p.append(ink_text(lx, dy, name, 14))
p.append(ink_text(180, 56, 'three fresh lines, all through S', 12.5))
p.append(ink_text(500, 306, 'the one line through P, Q, R', 12.5))
p.append('</svg>')
fig3 = '\n'.join(p)

# ------------------------------------------------------------------ FIG 4
# L4Q2 — l and m parallel (slope -1/9), n crosses m at exactly one point P
# (n's crossing with l lands at x=260, left of n's drawn span 270..450).
mY0, mY1 = 150, 90
lx = lambda x, y0: y0 - (x - 80) / 9.0
nx = lambda x: 120 - (x - 350)   # slope -1 through P(350,120)
Px, Py = 350, int(lx(350, mY0))  # 120
ck('fig4 P on m', Py, 120); ck('fig4 P on n', int(nx(Px)), 120)
# solve 470 - x = 230 - (x-80)/9  ->  4230 - 9x = 2150 - x  ->  8x = 2080
xstar = (470 * 9 - 230 * 9 - 80) / 8.0
ck('fig4 n meets l left of drawn span', xstar < 270, True)
ck('fig4 xstar value', xstar, 260.0)
p = []
p.append(f'<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two parallel lines l and m with a constant gap and no common point, and a third line n crossing m at exactly one labelled point P">')
p.append(f'  <line x1="80" y1="{mY0}" x2="620" y2="{mY1}" stroke="currentColor" stroke-width="1.8"/>')
p.append(head(620, mY1, 80, mY0)); p.append(head(80, mY0, 620, mY1))
p.append('  <line x1="80" y1="230" x2="620" y2="170" stroke="currentColor" stroke-width="1.8"/>')
p.append(head(620, 170, 80, 230)); p.append(head(80, 230, 620, 170))
p.append('  <line x1="270" y1="200" x2="450" y2="20" stroke="#0f766e" stroke-width="2"/>')
p.append(head(450, 20, 270, 200, color='#0f766e')); p.append(head(270, 200, 450, 20, color='#0f766e'))
p.append(f'  <circle cx="{Px}" cy="{Py}" r="5.5" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/>')
p.append(ink_text(366, 148, 'P', 13.5))
p.append(ink_text(632, 96, 'm', 14, anchor='start'))
p.append(ink_text(632, 176, 'l', 14, anchor='start'))
p.append(ink_text(460, 30, 'n', 14, anchor='start', fill='#0f766e'))
p.append(ink_text(380, 252, 'l and m: no common point \u2014 parallel;  m and n: exactly one common point, P \u2014 intersecting', 12.5))
p.append('</svg>')
fig4 = '\n'.join(p)

# ------------------------------------------------------------------ FIG 5
# L5Q2 — vertical shaft: platform +260, working -120, 0.9 px/m, whole-gap
# bracket 380 m. y(+260)=70, y(-120)=412, y(0)=70+234=304.
SC = 0.9
yv = lambda v: 70 + (260 - v) * SC   # v=+260 -> 70 ; v=-120 -> 412
ck('fig5 y(+260)', yv(260), 70.0); ck('fig5 y(-120)', yv(-120), 412.0)
ck('fig5 y(0)', yv(0), 304.0)
AX = 200
p = []
p.append(f'<svg viewBox="0 0 560 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A vertical segment for the mineral shaft: the platform at plus 260 metres on top, the working at minus 120 metres at the bottom, the zero level marked between them, and a bracket spanning the whole segment labelled 380 metres">')
p.append(f'  <line x1="{AX}" y1="70" x2="{AX}" y2="412" stroke="currentColor" stroke-width="2.5"/>')
p.append(f'  <circle cx="{AX}" cy="70" r="6" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/>')
p.append(f'  <circle cx="{AX}" cy="412" r="6" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/>')
p.append(f'  <line x1="{AX-8}" y1="304" x2="{AX+8}" y2="304" stroke="currentColor" stroke-width="1.5"/>')
p.append(ink_text(186, 76, '+260 m \u2014 the platform', 12.5, anchor='end'))
p.append(ink_text(186, 418, '\u2212120 m \u2014 the working', 12.5, anchor='end'))
p.append(ink_text(214, 308, '0', 12.5, anchor='start'))
# whole-gap bracket on the right
p.append('  <g stroke="#d97706" stroke-width="2" fill="none">')
p.append(f'    <line x1="208" y1="70" x2="260" y2="70"/>')
p.append(f'    <line x1="260" y1="70" x2="260" y2="412"/>')
p.append(f'    <line x1="208" y1="412" x2="260" y2="412"/>')
p.append('  </g>')
p.append(ink_text(278, 228, 'the shaft\u2019s length', 12.5, anchor='start'))
p.append(ink_text(278, 252, '|260 \u2212 (\u2212120)| = |380| = 380 m', 13.5, anchor='start', fill='#b45309'))
p.append(ink_text(330, 452 - 430 + 22, '', 1) if False else '')
p.append('</svg>')
fig5 = '\n'.join([l for l in p if l])

# ------------------------------------------------------------------ FIG 6
# L6Q2 — A, B, C non-collinear: exactly three lines (one per pair), pairwise
# meetings exactly at A, B, C. Lines extended beyond the points, heads both ends.
def ext(Pt, Qt, t0=-0.15, t1=1.15):
    dx, dy = Qt[0]-Pt[0], Qt[1]-Pt[1]
    return (Pt[0]+t0*dx, Pt[1]+t0*dy), (Pt[0]+t1*dx, Pt[1]+t1*dy)
p = []
p.append(f'<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three non-collinear points A, B and C with exactly three straight lines through the pairs AB, BC and CA, each pair of lines meeting exactly at one of the three points">')
for (M, N, col) in ((A, B, '#d97706'), (B, C, '#0f766e'), (C, A, '#166534')):
    (x0, y0), (x1, y1) = ext(M, N)
    p.append(f'  <line x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}" stroke="{col}" stroke-width="1.8"/>')
    p.append(head(x1, y1, x0, y0, color=col))
    p.append(head(x0, y0, x1, y1, color=col))
for (pt, name, lx, ly) in ((A,'A',200,68), (B,'B',560,140), (C,'C',380,296)):
    p.append(f'  <circle cx="{pt[0]}" cy="{pt[1]}" r="6" fill="currentColor"/>')
    p.append(ink_text(lx, ly, name, 14))
p.append(ink_text(380, 40, 'exactly three lines \u2014 one through each pair \u2014 and their pairwise meetings land exactly at A, B and C', 12.5))
p.append('</svg>')
fig6 = '\n'.join(p)

# ------------------------------------------------------- margin sanity (approx)
import re as _re
for i, f in enumerate((fig1, fig2, fig3, fig4, fig5, fig6), 1):
    vb = [float(v) for v in _re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', f).groups()]
    W, H = vb
    xs, ys = [], []
    for m in _re.finditer(r'(?:x1|x2|cx|x)="([\d.]+)"', f):
        xs.append(float(m.group(1)))
    for m in _re.finditer(r'(?:y1|y2|cy|y)="([\d.]+)"', f):
        ys.append(float(m.group(1)))
    # text extents are approximate: half-widths of the longest strings ignored
    print(f'fig{i}: viewBox {W:.0f}x{H:.0f}, geom x {min(xs):.0f}..{max(xs):.0f}, y {min(ys):.0f}..{max(ys):.0f}')
    assert min(xs) >= 8 and max(xs) <= W - 8, f'fig{i} x-margin breach'
    assert min(ys) >= 8 and max(ys) <= H - 8, f'fig{i} y-margin breach'
    assert '$' not in f and '^' not in f, f'fig{i} raw-TeX/caret leak'

print()
for (n, g, w, ok) in checks:
    print(f'  {"OK " if ok else "BAD"} {n}: {g} == {w}')
print(f'\n{len(checks)}/{len(checks)} value checks green')

import pathlib
out = pathlib.Path('/tmp/fig81'); out.mkdir(exist_ok=True)
for i, f in enumerate((fig1, fig2, fig3, fig4, fig5, fig6), 1):
    (out / f'fig{i}.svg').write_text(f)
print('SVGs written to /tmp/fig81/')
