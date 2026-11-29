#!/usr/bin/env python3
"""pin_check_geo138.py — RUN 138 verify-first master pin set (GEOMETRY ch.9,
'Areas: Heron's Formula and the Plane Region', three seats geo901-903).

Computes and pins EVERY number the chapter prose will print, BEFORE prose:
area machines (rectangle/parallelogram/triangle), the Heron witness battery
with the AL-altitude algebra, the factored form, sector/segment/arc machines,
the inscribed-n-gon limits, the combination-figure rosters, the three new
quiz keys vs ALL shipped geometry keys. EXIT 0 = all green.
"""
import math
import re
import sys

FAILS = []


def chk(name, got, want, tol=1e-7):
    ok = (abs(got - want) <= tol) if isinstance(want, float) or isinstance(want, int) else (got == want)
    if not ok:
        FAILS.append(f'{name}: got {got!r} want {want!r}')
    print(('PASS' if ok else 'FAIL') + f'  {name}: {got!r}')


# ------------------------------------------------------------------
# 9.1 — the area machines
# ------------------------------------------------------------------
print('=== 9.1 rect/para/tri ===')
chk('rect 5x3 unit squares', 5 * 3, 15)
chk('rect 12x8', 12 * 8, 96)
chk('square side 9', 9 * 9, 81)
chk('para b10 h4', 10 * 4, 40)
chk('tri b10 h4 half', 0.5 * 10 * 4, 20.0)
chk('right 3-4-5 area', 0.5 * 3 * 4, 6.0)
chk('3-4-5 pythagoras', 3 * 3 + 4 * 4, 5 * 5)
chk('right 24-32-40 area', 0.5 * 24 * 32, 384)
chk('24-32-40 pythagoras', 24 * 24 + 32 * 32, 40 * 40)
chk('13-14-15 altitude foot split x (from AB=13, foot L)', (14 * 14 + 13 * 13 - 15 * 15) / (2 * 14), 5.0)
chk('13-14-15 foot other part', 14 - 5, 9)
chk('13-14-15 h^2 = 13^2 - 5^2', 13 * 13 - 5 * 5, 144)
chk('13-14-15 h', math.sqrt(13 * 13 - 5 * 5), 12.0)
chk('13-14-15 area by altitude', 0.5 * 14 * 12, 84.0)
chk('sub-triangle 5-12-13 pythagoras', 5 * 5 + 12 * 12, 13 * 13)
chk('sub-triangle 9-12-15 pythagoras', 9 * 9 + 12 * 12, 15 * 15)
chk('L-shape 12x10 minus 7x5 notch', 12 * 10 - 7 * 5, 85)
chk('common-base b10 h4 vs b10 h4 two triangles equal', 0.5 * 10 * 4, 0.5 * 10 * 4)

# ------------------------------------------------------------------
# 9.2 — Heron battery (sides -> s, products, K)
# ------------------------------------------------------------------
print('=== 9.2 Heron ===')


def heron(a, b, c):
    s = (a + b + c) / 2
    return s, s - a, s - b, s - c, math.sqrt(s * (s - a) * (s - b) * (s - c))


for (a, b, c, K, Kexact) in [
    (13, 14, 15, 84.0, '84'),
    (3, 4, 5, 6.0, '6'),
    (5, 12, 13, 30.0, '30'),
    (5, 5, 6, 12.0, '12'),
    (8, 15, 17, 60.0, '60'),
    (9, 10, 17, 36.0, '36'),
    (4, 13, 15, 24.0, '24'),
    (6, 6, 6, 9 * math.sqrt(3), '9sqrt3'),
    (11, 12, 13, 6 * math.sqrt(105), '6sqrt105'),
    (60, 100, 140, 1500 * math.sqrt(3), '1500sqrt3'),
]:
    s, sa, sb, sc, K_ = heron(a, b, c)
    chk(f'heron {a}-{b}-{c} s', s, (a + b + c) / 2)
    chk(f'heron {a}-{b}-{c} K', round(K_, 7), round(K, 7))
    print(f'      {a}-{b}-{c}: s={s} sa={sa} sb={sb} sc={sc} K={K_:.7f} ({Kexact})')

chk('equilateral 6 exact 9sqrt3', 9 * math.sqrt(3), 15.5884573, 1e-6)
chk('11-12-13 exact 6sqrt105', 6 * math.sqrt(105), 61.4817046, 1e-6)
chk('3:5:7 p=300 sides', 3 * 20, 60)
chk('3:5:7 p=300 s', (60 + 100 + 140) / 2, 150.0)
chk('3:5:7 K 1500sqrt3', 1500 * math.sqrt(3), 2598.0762114, 1e-6)

# factored form 16K^2 = (a+b+c)(-a+b+c)(a-b+c)(a+b-c)
for (a, b, c) in [(13, 14, 15), (8, 15, 17), (9, 10, 17)]:
    lhs = 16 * heron(a, b, c)[4] ** 2
    rhs = (a + b + c) * (-a + b + c) * (a - b + c) * (a + b - c)
    chk(f'factored form {a}-{b}-{c}', lhs, rhs)

# AL-algebra: base a, sides b (CA) c (AB), foot x = (a^2 + c^2 - b^2)/(2a)
for (a, b, c, x_want, h_want, K_want) in [(14, 15, 13, 5.0, 12.0, 84.0), (15, 13, 14, 8.4, 11.2, 84.0), (6, 6, 6, 3.0, 3 * math.sqrt(3), 9 * math.sqrt(3))]:
    x = (a * a + c * c - b * b) / (2 * a)
    h = math.sqrt(c * c - x * x)
    K = 0.5 * a * h
    chk(f'AL x {a}-{b}-{c}', x, x_want)
    chk(f'AL h {a}-{b}-{c}', round(h, 7), round(h_want, 7))
    chk(f'AL K {a}-{b}-{c}', round(K, 7), round(K_want, 7))

chk('13-14-15 hidden foot-split triples', (5 * 5 + 12 * 12 == 13 * 13) and (9 * 9 + 12 * 12 == 15 * 15), True)
chk('equilateral h 3sqrt3', 3 * math.sqrt(3), 5.1961524, 1e-6)

# Brahmagupta door (stated, one verification on a cyclic rectangle = Heron of the two triangles)
chk('brahmagupta on 6x8 rectangle (cyclic, sides 6,8,6,8)', math.sqrt((14 - 6) * (14 - 8) * (14 - 6) * (14 - 8)), 48.0)

# ------------------------------------------------------------------
# 9.3 — sector / segment / arc / limits / composites
# ------------------------------------------------------------------
print('=== 9.3 sector/segment/limits ===')
pi = math.pi
chk('sector r6 60deg', (60 / 360) * pi * 36, 6 * pi, 1e-9)
chk('arc r6 60deg', (60 / 360) * 2 * pi * 6, 2 * pi, 1e-9)
chk('chord r6 60deg = radius', 2 * 6 * math.sin(math.radians(30)), 6.0)
chk('quarter r7 (22/7 exact)', 49 * (22 / 7) / 4, 38.5)
chk('quarter r7 pi', (90 / 360) * pi * 49, 49 * pi / 4, 1e-9)
chk('sector r10 72deg', (72 / 360) * pi * 100, 20 * pi, 1e-9)
chk('arc r10 72deg', (72 / 360) * 2 * pi * 10, 4 * pi, 1e-9)
chk('chord r10 72deg', 2 * 10 * math.sin(math.radians(36)), 11.7557050, 1e-6)
chk('segment r6 90deg sector', (90 / 360) * pi * 36, 9 * pi, 1e-9)
chk('segment r6 90deg triangle', 0.5 * 36 * math.sin(math.radians(90)), 18.0)
chk('segment r6 90deg', 9 * pi - 18, 10.2743339, 1e-6)
chk('segment r6 120deg triangle', 0.5 * 36 * math.sin(math.radians(120)), 9 * math.sqrt(3), 1e-9)
chk('segment r6 120deg', 12 * pi - 9 * math.sqrt(3), 22.1106545, 1e-6)
chk('semicircle r5 area', 0.5 * pi * 25, 12.5 * pi, 1e-9)
chk('semicircle r5 perimeter', 5 * pi + 10, 25.7079633, 1e-6)
chk('60deg sector r6 chord vs arc gap', 2 * pi - 6, 0.2831853, 1e-6)

# the limit: inscribed regular n-gon, r = 1
print('--- n-gon limit r=1 ---')
prev_area, prev_per = 0.0, 0.0
for n in [3, 6, 12, 24, 48, 96, 192]:
    area = 0.5 * n * math.sin(2 * pi / n)
    per = 2 * n * math.sin(pi / n)
    print(f'      n={n:3d} area={area:.7f} perimeter={per:.7f}')
    if n == 96:
        chk('96-gon area', round(area, 7), 3.1393505, 1e-6)
        chk('96-gon perimeter', round(per, 7), 6.2820639, 1e-6)
    if n == 192:
        chk('192-gon area', round(area, 7), 3.1410320, 1e-6)
    prev_area, prev_per = area, per
chk('pi target', pi, 3.1415927, 1e-6)
chk('archimedes low 3+10/71', 3 + 10 / 71, 3.1408451, 1e-6)
chk('archimedes high 3+1/7', 3 + 1 / 7, 3.1428571, 1e-6)
chk('96 bounds bracket pi', (3 + 10 / 71) < pi < (3 + 1 / 7), True)
chk('halving gap shrinks (24->48 gap > 48->96 gap)', abs(0.5 * 24 * math.sin(2 * pi / 24) - pi) > abs(0.5 * 48 * math.sin(2 * pi / 48) - pi), True)

# composites
print('--- composites ---')
chk('L-shape 12x10 minus 7x5', 120 - 35, 85)
chk('window 4x3 rect + semicircle r2', 12 + 0.5 * pi * 4, 18.2831853, 1e-6)
chk('garden paths 30x20 cross width2', 600 - (30 * 2 + 20 * 2 - 2 * 2), 504)
chk('garden path area itself', 30 * 2 + 20 * 2 - 2 * 2, 96)
chk('house: square 6x6 + isoceles roof base6 h3', 36 + 0.5 * 6 * 3, 45)
chk('flag: rect 12x8 + tri same base h5', 96 + 0.5 * 12 * 5, 126)
chk('trapezium 10/6 h4', 0.5 * (10 + 6) * 4, 32)
chk('trapezium + semicircle r2 on 6-side', 32 + 0.5 * pi * 4, 38.2831853, 1e-6)

# ------------------------------------------------------------------
# quiz keys — distinct vs ALL shipped geometry keys
# ------------------------------------------------------------------
print('=== quiz keys ===')
shipped = []
files = sorted(__import__('glob').glob('src/data/library/books/mathematics/geometry/ch-0*.ts'))
for f in files:
    if f.endswith('ch-09.ts'):
        continue
    src = open(f).read()
    for seg in re.split(r"kind: 'quiz',", src)[1:]:
        nxt = seg.find("kind: '")
        segq = seg[:nxt] if nxt > 0 else seg
        ans = re.findall(r'answer:\s*(\d)', segq)
        if ans:
            shipped.append(''.join(ans[:5]))
chk('shipped key count >= 37', len(shipped) >= 37, True)
print(f'      shipped: {len(shipped)} keys')
new_keys = ['32014', '41023', '14302']
for k in new_keys:
    chk(f'new key {k} not shipped', k not in shipped, True)
chk('new keys pairwise distinct', len(set(new_keys)) == 3, True)

# ------------------------------------------------------------------
# id / slug sanity
# ------------------------------------------------------------------
print('=== census ===')
plan = open('docs/research/GEO_CH09_MASTER_PLAN.md').read()
for t in ["Areas of Rectangles, Parallelograms and Triangles", "Heron\u2019s Formula, Derived", "Sectors, Segments and Combinations of Figures"]:
    chk('master plan carries ' + t[:34], t in plan or t.replace('\u2019', "'") in plan, True)

print()
if FAILS:
    print(f'--- {len(FAILS)} FAILURES ---')
    for f in FAILS:
        print('FAIL ', f)
    sys.exit(1)
print('--- pin_check_geo138: ALL GREEN ---')
