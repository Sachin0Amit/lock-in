#!/usr/bin/env python3
"""gen_fm84_figures.py — generates the 6 Pass-C solution SVGs for fm-triangles-and-the-angle-sum.

Every coordinate computed from the solution's OWN numbers (values verified by verify_fm84_values.py).
Arc law: sweep = 1 if sin(a1-a2) > 0 else 0 (short arc, a1->a2, y-flip screen) — matches house figures.
Asserts: viewBox margins >= 8px, no backslash anywhere (the caption tab-leak class), no '${'
template-literal leak, palette-only accents, label sizes >= 10.5.
"""
import math, json, re

def arc_path(cx, cy, r, a1, a2):
    x1, y1 = cx + r*math.cos(math.radians(a1)), cy - r*math.sin(math.radians(a1))
    x2, y2 = cx + r*math.cos(math.radians(a2)), cy - r*math.sin(math.radians(a2))
    sweep = 1 if math.sin(math.radians(a1 - a2)) > 0 else 0
    return f'M {x1:.2f} {y1:.2f} A {r} {r} 0 0 {sweep} {x2:.2f} {y2:.2f}'

def wl(cx, cy, r, amid):
    return cx + r*math.cos(math.radians(amid)), cy - r*math.sin(math.radians(amid))

HALO = 'stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'
TEAL, AMBER, GREEN, GREEN_D, RED = '#0f766e', '#f59e0b', '#16a34a', '#166534', '#dc2626'
AMBER_L, ORANGE_L = '#fef3c7', '#ffedd5'
svgs = {}

# ---------------- S1: L1Q1 — the 180 ledger: 71 + 52 + 57 ----------------
cx, cy = 380, 250
bounds = [180, 109, 57, 0]
vals, mids = ['71°', '52°', '57°'], [144.5, 83, 28.5]
accents = ['currentColor', 'currentColor', TEAL]
p = [f'<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Straight angle on a line at O split into three consecutive arcs of 71, 52 and 57 degrees which sum to 180">',
     f'  <text {HALO} x="380" y="26" font-size="12.5" fill="currentColor" text-anchor="middle">the angle-sum ledger for 71°, 52° and the unknown third angle</text>',
     f'  <line x1="60" y1="{cy}" x2="700" y2="{cy}" stroke="currentColor" stroke-width="1.8"/>']
for a in (109, 57):
    x2, y2 = cx + 92*math.cos(math.radians(a)), cy - 92*math.sin(math.radians(a))
    p.append(f'  <line x1="{cx}" y1="{cy}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 3"/>')
for i, (b1, b2) in enumerate(zip(bounds[:-1], bounds[1:])):
    p.append(f'  <path d="{arc_path(cx, cy, 44, b1, b2)}" fill="none" stroke="{accents[i]}" stroke-width="2"/>')
    lx, ly = wl(cx, cy, 70, mids[i])
    w = 'bold' if i == 2 else 'normal'
    p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="{accents[i]}" text-anchor="middle" font-weight="{w}">{vals[i]}</text>')
p += [f'  <circle cx="{cx}" cy="{cy}" r="4" fill="currentColor"/>',
      f'  <text {HALO} x="380" y="302" font-size="12.5" fill="currentColor" text-anchor="middle">71° + 52° + 57° = 180° — the ledger closes on the straight angle</text>',
      '</svg>']
svgs['S1'] = '\n'.join(p)

# ---------------- S2: L2Q1 — the 12-part budget bar: 3x/5x/7x = 36/60/84 ----------------
scale = 640/180.0
bar_x, bar_y, bar_h = 60, 150, 48
groups = [(3, 36, AMBER_L), (5, 60, ORANGE_L), (7, 84, AMBER_L)]
p = [f'<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The 180 degree angle budget as a bar of 15 equal parts grouped 3, 5 and 7 giving 36, 60 and 84 degrees">',
     f'  <text {HALO} x="380" y="30" font-size="12.5" fill="currentColor" text-anchor="middle">fifteen equal parts x share the 180° budget: groups 3x, 5x and 7x</text>']
x0 = bar_x
for n, deg, fill in groups:
    w = deg * scale
    p.append(f'  <rect x="{x0:.2f}" y="{bar_y}" width="{w:.2f}" height="{bar_h}" fill="{fill}" stroke="{GREEN_D}" stroke-width="1.2"/>')
    gc = x0 + w/2
    p.append(f'  <path d="M {x0+4:.2f} {bar_y-14} L {x0+4:.2f} {bar_y-10} L {gc:.2f} {bar_y-10} L {gc:.2f} {bar_y-16}" fill="none" stroke="currentColor" stroke-width="1.2"/>')
    p.append(f'  <path d="M {x0+w-4:.2f} {bar_y-14} L {x0+w-4:.2f} {bar_y-10} L {gc:.2f} {bar_y-10}" fill="none" stroke="currentColor" stroke-width="1.2"/>')
    p.append(f'  <text {HALO} x="{gc:.2f}" y="{bar_y-22}" font-size="13" fill="currentColor" text-anchor="middle" font-weight="bold">{n}x = {deg}°</text>')
    x0 += w
for k in range(1, 15):
    xt = bar_x + k*12*scale
    p.append(f'  <line x1="{xt:.2f}" y1="{bar_y+bar_h-8}" x2="{xt:.2f}" y2="{bar_y+bar_h}" stroke="{GREEN_D}" stroke-width="0.8"/>')
p += [f'  <text {HALO} x="380" y="{bar_y+bar_h+36}" font-size="12.5" fill="currentColor" text-anchor="middle">15x = 180° → one part x = 12° → 3x = 36°, 5x = 60°, 7x = 84°</text>',
      f'  <text {HALO} x="380" y="{bar_y+bar_h+60}" font-size="12.5" fill="{TEAL}" text-anchor="middle" font-weight="bold">36° + 60° + 84° = 180° — all acute (largest 84°)</text>',
      '</svg>']
svgs['S2'] = '\n'.join(p)

# ---------------- S3: L2Q2 — exterior chase: ext 134 at B, A=41, C=93, B=46 ----------------
A3 = (470.0, 250.0); B3 = (150.0, 250.0)
C3 = (A3[0] + 230*math.cos(math.radians(139)), A3[1] - 230*math.sin(math.radians(139)))
assert abs(math.hypot(C3[0]-B3[0], C3[1]-B3[1]) - 210) < 1.5
dir_BC = math.degrees(math.atan2(B3[1]-C3[1], C3[0]-B3[0]))   # B->C ~+45.84 (up-right)
dir_CtoA = math.degrees(math.atan2(C3[1]-A3[1], A3[0]-C3[0])) # C->A ~-41 (down-right)
dir_CtoB = math.degrees(math.atan2(C3[1]-B3[1], B3[0]-C3[0])) # C->B ~-134.16 (down-left)
assert abs(dir_BC-45.84) < 0.2 and abs(dir_CtoA+41) < 0.2 and abs(dir_CtoB+134.16) < 0.2
p = [f'<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle with exterior angle 134 degrees at B equal to the remote interiors 41 at A and 93 at C, the adjacent interior B measuring 46">',
     f'  <text {HALO} x="380" y="26" font-size="12.5" fill="currentColor" text-anchor="middle">the exterior-angle chase: 41° + 93° = 134°, so ∠B = 180° − 134° = 46°</text>',
     f'  <line x1="{A3[0]}" y1="{A3[1]}" x2="30" y2="{A3[1]}" stroke="currentColor" stroke-width="1.8"/>',
     f'  <polygon points="30,{A3[1]} 41,{A3[1]+4.5} 41,{A3[1]-4.5}" fill="currentColor"/>',
     f'  <line x1="{A3[0]}" y1="{A3[1]}" x2="{C3[0]:.2f}" y2="{C3[1]:.2f}" stroke="currentColor" stroke-width="1.8"/>',
     f'  <line x1="{B3[0]}" y1="{B3[1]}" x2="{C3[0]:.2f}" y2="{C3[1]:.2f}" stroke="currentColor" stroke-width="1.8"/>']
for (px, py) in (A3, B3, C3):
    p.append(f'  <circle cx="{px:.2f}" cy="{py:.2f}" r="4" fill="currentColor"/>')
p.append(f'  <path d="{arc_path(B3[0], B3[1], 34, dir_BC, 180)}" fill="none" stroke="{TEAL}" stroke-width="2"/>')
lx, ly = wl(B3[0], B3[1], 58, (dir_BC+180)/2)
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="{TEAL}" text-anchor="middle" font-weight="bold">134°</text>')
p.append(f'  <path d="{arc_path(A3[0], A3[1], 30, 180, 139)}" fill="none" stroke="{AMBER}" stroke-width="2"/>')
lx, ly = wl(A3[0], A3[1], 50, 159.5)
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="currentColor" text-anchor="middle">41°</text>')
p.append(f'  <path d="{arc_path(B3[0], B3[1], 30, 0, dir_BC)}" fill="none" stroke="currentColor" stroke-width="1.6"/>')
lx, ly = wl(B3[0], B3[1], 50, dir_BC/2)
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="currentColor" text-anchor="middle">46°</text>')
p.append(f'  <path d="{arc_path(C3[0], C3[1], 30, dir_CtoB, dir_CtoA)}" fill="none" stroke="{AMBER}" stroke-width="2"/>')
lx, ly = wl(C3[0], C3[1], 50, (dir_CtoA+dir_CtoB)/2)  # mid ~-87.6, inside the triangle below C
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="currentColor" text-anchor="middle">93°</text>')
p += [f'  <text {HALO} x="{A3[0]+16}" y="{A3[1]+24}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">A</text>',
      f'  <text {HALO} x="{B3[0]}" y="{B3[1]+26}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">B</text>',
      f'  <text {HALO} x="{C3[0]-16:.2f}" y="{C3[1]-12:.2f}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">C</text>',
      f'  <text {HALO} x="380" y="310" font-size="12.5" fill="currentColor" text-anchor="middle">remote pair 41° + 93° = 134° (teal) — the linear-pair mate ∠B takes what the exterior leaves: 46°</text>',
      '</svg>']
svgs['S3'] = '\n'.join(p)

# ---------------- S4: L4Q1 — two-circle existence test, degenerate vs crossing ----------------
s1 = 15.0  # px per unit, panel 1
A4a, B4a = (126.0, 150.0), (306.0, 150.0)          # AB = 12 units = 180px
rA1, rB1 = 7*s1, 5*s1                              # 105 / 75 -> touch at (231,150)
s2 = 15.0
A4b, B4b = (486.0, 150.0), (651.0, 150.0)          # AB = 11 units = 165px
rA2, rB2 = 7*s2, 5*s2                              # 105 / 75
x2u = (11**2 + 7**2 - 5**2) / (2*11)               # 6.5909 units from A
h2u = math.sqrt(7**2 - x2u**2)                     # 2.3579 units
C4 = (A4b[0] + x2u*s2, A4b[1] - h2u*s2)            # (584.9, 114.6)
assert abs(C4[0] - 584.86) < 1 and abs(C4[1] - 114.63) < 1
p = [f'<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two-circle existence test: circles of radii 5 and 7 around A and B touch on the line for lengths 5, 7, 12 giving no triangle, and cross off the line for 5, 7, 11 giving a triangle">',
     f'  <text {HALO} x="216" y="40" font-size="13" fill="currentColor" text-anchor="middle" font-weight="bold">(5, 7, 12)</text>',
     f'  <text {HALO} x="568" y="40" font-size="13" fill="currentColor" text-anchor="middle" font-weight="bold">(5, 7, 11)</text>',
     f'  <circle cx="{A4a[0]}" cy="{A4a[1]}" r="{rA1}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/>',
     f'  <circle cx="{B4a[0]}" cy="{B4a[1]}" r="{rB1}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/>',
     f'  <line x1="{A4a[0]}" y1="{A4a[1]}" x2="{B4a[0]}" y2="{B4a[1]}" stroke="currentColor" stroke-width="1.8"/>',
     f'  <circle cx="231" cy="150" r="4" fill="{RED}"/>',
     f'  <text {HALO} x="152" y="106" font-size="12.5" fill="currentColor" text-anchor="middle">r = 7</text>',
     f'  <text {HALO} x="286" y="116" font-size="12.5" fill="currentColor" text-anchor="middle">r = 5</text>',
     f'  <text {HALO} x="216" y="172" font-size="12.5" fill="currentColor" text-anchor="middle">c = 12</text>',
     f'  <text {HALO} x="{A4a[0]-14}" y="{A4a[1]+24}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">A</text>',
     f'  <text {HALO} x="{B4a[0]+14}" y="{B4a[1]+24}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">B</text>',
     f'  <circle cx="{A4b[0]}" cy="{A4b[1]}" r="{rA2}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/>',
     f'  <circle cx="{B4b[0]}" cy="{B4b[1]}" r="{rB2}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4"/>',
     f'  <line x1="{A4b[0]}" y1="{A4b[1]}" x2="{B4b[0]}" y2="{B4b[1]}" stroke="currentColor" stroke-width="1.8"/>',
     f'  <line x1="{A4b[0]}" y1="{A4b[1]}" x2="{C4[0]:.2f}" y2="{C4[1]:.2f}" stroke="{GREEN}" stroke-width="1.8"/>',
     f'  <line x1="{B4b[0]}" y1="{B4b[1]}" x2="{C4[0]:.2f}" y2="{C4[1]:.2f}" stroke="{GREEN}" stroke-width="1.8"/>',
     f'  <circle cx="{C4[0]:.2f}" cy="{C4[1]:.2f}" r="4" fill="{GREEN}"/>',
     f'  <circle cx="{C4[0]:.2f}" cy="{2*A4b[1]-C4[1]:.2f}" r="4" fill="none" stroke="{GREEN}" stroke-width="1.6"/>',
     f'  <text {HALO} x="512" y="106" font-size="12.5" fill="currentColor" text-anchor="middle">r = 7</text>',
     f'  <text {HALO} x="632" y="116" font-size="12.5" fill="currentColor" text-anchor="middle">r = 5</text>',
     f'  <text {HALO} x="568.5" y="252" font-size="12.5" fill="currentColor" text-anchor="middle">c = 11</text>',
     f'  <text {HALO} x="{C4[0]-24:.2f}" y="{C4[1]-6:.2f}" font-size="14" fill="{GREEN_D}" text-anchor="middle" font-weight="bold">C</text>',
     f'  <text {HALO} x="{A4b[0]-14}" y="{A4b[1]+24}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">A</text>',
     f'  <text {HALO} x="{B4b[0]+14}" y="{B4b[1]+24}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">B</text>',
     f'  <text {HALO} x="216" y="300" font-size="12.5" fill="{RED}" text-anchor="middle">5 + 7 = 12 — the circles touch on the line: collinear, NO triangle</text>',
     f'  <text {HALO} x="568" y="300" font-size="12.5" fill="{GREEN_D}" text-anchor="middle">5 + 7 = 12 &gt; 11 — the circles cross: triangle YES</text>',
     '</svg>']
svgs['S4'] = '\n'.join(p)

# ---------------- S5: L5Q2 — right triangle, acutes 2:3 = 36/54 ----------------
C5 = (170.0, 290.0)
CB = 302.8  # CA/tan(36) with CA=220: tan36=0.7265 -> CB=302.8
CA = 220.0
B5 = (170+CB, 290.0)
A5 = (170.0, 290.0-CA)
ang_A = math.degrees(math.atan(CA/CB))  # at B: 36
assert abs(ang_A - 36) < 0.3, ang_A
p = [f'<svg viewBox="0 0 760 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right triangle with the right angle at C, acute angles 54 at A and 36 at B, the acute pair summing to 90">',
     f'  <text {HALO} x="380" y="30" font-size="12.5" fill="currentColor" text-anchor="middle">the acute pair shares the right angle: 36° + 54° = 90°</text>',
     f'  <line x1="{C5[0]}" y1="{C5[1]}" x2="{B5[0]}" y2="{B5[1]}" stroke="currentColor" stroke-width="1.8"/>',
     f'  <line x1="{C5[0]}" y1="{C5[1]}" x2="{A5[0]}" y2="{A5[1]}" stroke="currentColor" stroke-width="1.8"/>',
     f'  <line x1="{A5[0]}" y1="{A5[1]}" x2="{B5[0]}" y2="{B5[1]}" stroke="currentColor" stroke-width="1.8"/>',
     f'  <polyline points="{C5[0]+16},{C5[1]} {C5[0]+16},{C5[1]-16} {C5[0]},{C5[1]-16}" fill="none" stroke="currentColor" stroke-width="1.5"/>']
for (px, py) in (A5, B5, C5):
    p.append(f'  <circle cx="{px}" cy="{py}" r="4" fill="currentColor"/>')
dir_BA = math.degrees(math.atan2(CA, -CB))  # B->A ~144
p.append(f'  <path d="{arc_path(B5[0], B5[1], 34, dir_BA, 180)}" fill="none" stroke="{AMBER}" stroke-width="2"/>')
lx, ly = wl(B5[0], B5[1], 58, (dir_BA+180)/2)
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="currentColor" text-anchor="middle" font-weight="bold">36°</text>')
dir_AB = math.degrees(math.atan2(-CA, CB)) + 360  # A->B ~324
p.append(f'  <path d="{arc_path(A5[0], A5[1], 34, 270, dir_AB)}" fill="none" stroke="{AMBER}" stroke-width="2"/>')
lx, ly = wl(A5[0], A5[1], 58, 297)
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="currentColor" text-anchor="middle" font-weight="bold">54°</text>')
p += [f'  <text {HALO} x="{A5[0]-20}" y="{A5[1]-10}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">A</text>',
      f'  <text {HALO} x="{B5[0]+20}" y="{B5[1]+24}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">B</text>',
      f'  <text {HALO} x="{C5[0]-20}" y="{C5[1]+24}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">C</text>',
      f'  <text {HALO} x="380" y="330" font-size="12.5" fill="{TEAL}" text-anchor="middle" font-weight="bold">2x + 3x = 90 → x = 18 → 36° and 54° (ratio 2 : 3 held)</text>',
      '</svg>']
svgs['S5'] = '\n'.join(p)

# ---------------- S6: L6Q1 — the proof figure: exterior = remote sum ----------------
A6, B6, C6 = (300.0, 80.0), (120.0, 300.0), (560.0, 300.0)
D6 = (680.0, 300.0)
p = [f'<svg viewBox="0 0 760 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Proof figure: triangle ABC with BC produced past C to D, the exterior angle ACD in teal equal to the two remote interior angles at A and B marked in amber">',
     f'  <text {HALO} x="380" y="26" font-size="12.5" fill="currentColor" text-anchor="middle">BC produced past C to D: the exterior angle collects the two remote interiors</text>',
     f'  <line x1="{B6[0]}" y1="{B6[1]}" x2="{D6[0]}" y2="{D6[1]}" stroke="currentColor" stroke-width="1.8"/>',
     f'  <polygon points="{D6[0]},{D6[1]} {D6[0]-11},{D6[1]+4.5} {D6[0]-11},{D6[1]-4.5}" fill="currentColor"/>',
     f'  <line x1="{A6[0]}" y1="{A6[1]}" x2="{B6[0]}" y2="{B6[1]}" stroke="currentColor" stroke-width="1.8"/>',
     f'  <line x1="{A6[0]}" y1="{A6[1]}" x2="{C6[0]}" y2="{C6[1]}" stroke="currentColor" stroke-width="1.8"/>']
for (px, py) in (A6, B6, C6):
    p.append(f'  <circle cx="{px}" cy="{py}" r="4" fill="currentColor"/>')
dir_AB6 = math.degrees(math.atan2(B6[1]-A6[1], A6[0]-B6[0]))   # B->A ~+50.7 (up-right)
dir_CB6 = math.degrees(math.atan2(C6[1]-A6[1], A6[0]-C6[0]))   # C->A ~+139.76 (up-left)
assert abs(dir_AB6-50.7) < 0.3 and abs(dir_CB6-139.76) < 0.3
p.append(f'  <path d="{arc_path(A6[0], A6[1], 36, 230.76, 319.76)}" fill="none" stroke="{AMBER}" stroke-width="2"/>')
lx, ly = wl(A6[0], A6[1], 60, 275.26)
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="currentColor" text-anchor="middle" font-weight="bold">∠A</text>')
p.append(f'  <path d="{arc_path(B6[0], B6[1], 36, 0, dir_AB6)}" fill="none" stroke="{AMBER}" stroke-width="2"/>')
lx, ly = wl(B6[0], B6[1], 60, dir_AB6/2)
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="currentColor" text-anchor="middle" font-weight="bold">∠B</text>')
p.append(f'  <path d="{arc_path(C6[0], C6[1], 26, dir_CB6, 180)}" fill="none" stroke="currentColor" stroke-width="1.6"/>')
lx, ly = wl(C6[0], C6[1], 44, (dir_CB6+180)/2)
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="currentColor" text-anchor="middle" font-weight="bold">∠C</text>')
p.append(f'  <path d="{arc_path(C6[0], C6[1], 42, 0, dir_CB6)}" fill="none" stroke="{TEAL}" stroke-width="2"/>')
lx, ly = wl(C6[0], C6[1], 70, dir_CB6/2)
p.append(f'  <text {HALO} x="{lx:.2f}" y="{ly+4:.2f}" font-size="13" fill="{TEAL}" text-anchor="middle" font-weight="bold">∠ACD</text>')
p += [f'  <text {HALO} x="{A6[0]}" y="{A6[1]-12}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">A</text>',
      f'  <text {HALO} x="{B6[0]-14}" y="{B6[1]+20}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">B</text>',
      f'  <text {HALO} x="{C6[0]}" y="{C6[1]+18}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">C</text>',
      f'  <text {HALO} x="{D6[0]+6}" y="{D6[1]-12}" font-size="14" fill="currentColor" text-anchor="middle" font-weight="bold">D</text>',
      f'  <text {HALO} x="380" y="334" font-size="12.5" fill="currentColor" text-anchor="middle">linear pair: ∠ACD = 180° − ∠ACB; angle sum: ∠ACB = 180° − ∠A − ∠B; hence ∠ACD = ∠A + ∠B</text>',
      '</svg>']
svgs['S6'] = '\n'.join(p)

# ---------------- assert gate ----------------
PALETTE = {TEAL, AMBER, GREEN, GREEN_D, RED, AMBER_L, ORANGE_L, '#ffedd5', '#166534', '#16a34a', '#f59e0b', '#0f766e', '#dc2626', 'currentColor', '#ffffff'}
for k, s in svgs.items():
    assert '\\' not in s, (k, 'backslash leak')
    assert '${' not in s, (k, 'template leak')
    assert '$' not in s, (k, 'raw-TeX leak')
    vb = re.search(r'viewBox="0 0 (\d+) (\d+)"', s)
    W_, H_ = int(vb.group(1)), int(vb.group(2))
    # crude coordinate scan: all x= / y= numbers inside margins (text anchors may sit at edges but glyph centers must be in)
    xs = [float(v) for v in re.findall(r'\bx1="([\d.]+)"|\bx2="([\d.]+)"', s) for v in v if v]
    ys = [float(v) for v in re.findall(r'\by1="([\d.]+)"|\by2="([\d.]+)"', s) for v in v if v]
    txs = [float(v) for v in re.findall(r'<text[^>]*\bx="([\d.]+)"', s)]
    tys = [float(v) for v in re.findall(r'<text[^>]*\by="([\d.]+)"', s)]
    assert min(xs+txs) >= 8 and max(xs+txs) <= W_-8, (k, 'x-margin', min(xs+txs), max(xs+txs), W_)
    assert min(ys+tys) >= 8 and max(ys+tys) <= H_-8, (k, 'y-margin', min(ys+tys), max(ys+tys), H_)
    for m in re.finditer(r'font-size="([\d.]+)"', s):
        assert float(m.group(1)) >= 12, (k, 'tiny text', m.group(1))
    for m in re.finditer(r'(stroke|fill)="(#[0-9a-fA-F]{6})"', s):
        assert m.group(2).lower() in PALETTE, (k, 'palette breach', m.group(2))
    assert 'aria-label' in s
print('GEN OK — 6 svgs, all asserts green')
json.dump(svgs, open('/tmp/fig/fm84_svgs.json', 'w'))
for k, v in svgs.items():
    open(f'/tmp/fig/fm84_{k}.svg', 'w').write(v)
