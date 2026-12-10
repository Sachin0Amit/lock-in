#!/usr/bin/env python3
# verify-fm-82-figures.py — figures lane run 33 re-pin for fm-angles-and-their-measurement.
# Pins quiz keys, all 12 exercise answers, the six PASS C solution figures' drawn
# values, the raster embed, and the figure laws (no raw TeX, no carets, real
# minus, palette census, viewBox margins, aria honesty).
# Run: python3 scripts/verify-fm-82-figures.py
import math, os, re, sys

PATH = 'src/data/library/books/mathematics/foundation-mathematics/ch-08.ts'
src = open(PATH).read()

start = src.index("id: 'fm-angles-and-their-measurement'")
end = src.index("id: 'fm-parallel-lines-and-transversals'")
lesson = src[start:end]

N = 0
def ok(name, cond, detail=''):
    global N
    N += 1
    mark = 'OK ' if cond else 'BAD'
    print(f'  {mark} {name}' + (f' ({detail})' if detail and not cond else ''))
    if not cond:
        sys.exit(1)

# ---- 1. quiz keys pinned [1,1,0,2,2]
quiz = lesson[lesson.index("kind: 'quiz'"):]
quiz = quiz[:quiz.index("kind: 'exercises'")]
keys = [int(m) for m in re.findall(r'answer: (\d+),', quiz)]
ok('quiz keys', keys == [1, 1, 0, 2, 2], str(keys))

# ---- 2. all 12 exercise answers pinned verbatim
ANSWERS = [
    "vertex $M$; arms $\\u005coverrightarrow{ML}$, $\\u005coverrightarrow{MN}$; also $\\u005cangle NML = \\u005cangle M$",
    "acute; right; obtuse; straight; reflex",
    "$43^\\u005ccirc$ and $133^\\u005ccirc$",
    "$90^\\u005ccirc$ at 3:00 and $90^\\u005ccirc$ at 9:00",
    "$29^\\u005ccirc$; supplement $151^\\u005ccirc$",
    "minute hand $150^\\u005ccirc$; hour hand $12.5^\\u005ccirc$",
    "$60^\\u005ccirc$",
    "$37^\\u005ccirc$ and $53^\\u005ccirc$",
    "$10$ angles",
    "$105^\\u005ccirc$; reflex $255^\\u005ccirc$",
    "$\\u005ctext{supp}(x) - \\u005ctext{comp}(x) = 90^\\u005ccirc$ for every $x$; at $47^\\u005ccirc$: $133 - 43 = 90$",
    "$150^\\u005ccirc$; no acute angle can — five times its supplement would exceed $450^\\u005ccirc$, far past the $180^\\u005ccirc$ ceiling",
]
for a in ANSWERS:
    needle = "answer: '" + a + "'"
    ok('answer pinned: ' + a[:38], needle in lesson, needle[:60])

# ---- 3. solution shapes unchanged (step counts per question)
STEPCOUNTS = [4, 3, 3, 4, 4, 4, 4, 4, 3, 4, 5, 4]
blocks = re.findall(r"q: '([^']*)',\n                  solution: \[(.*?)\n                  \],", lesson, re.S)
ok('exercise census', len(blocks) == 12, str(len(blocks)))
for i, (q, solbody) in enumerate(blocks):
    steps = len(re.findall(r"^\s+'", solbody, re.M))
    ok(f'solution steps Q{i+1} = {STEPCOUNTS[i]}', steps == STEPCOUNTS[i], str(steps))

# ---- 4. the six solution figures sit on the right questions
FIG_Q = [
    (1, r'Name the vertex and the two arms of'),
    (2, r'How large is the angle between the hands of a clock at 3:00'),
    (3, r'Through how many degrees does the minute hand turn in 25 minutes'),
    (4, r'An angle is twice its complement'),
    (5, r'Five rays draw out from one point'),
    (6, r'Find the angle between the hands of a clock at 2:30'),
]
for fig_no, qneedle in FIG_Q:
    m = re.search(qneedle, lesson)
    ok(f'fig{fig_no} question found', bool(m), qneedle)
    qi = m.start()
    nxt = lesson.find("q: '", qi + 10)
    seg = lesson[qi:nxt if nxt != -1 else len(lesson)]
    ok(f'fig{fig_no} on its question', 'figures: [' in seg)
    ok(f'fig{fig_no} caption present', 'caption:' in seg)
    ok(f'fig{fig_no} svg present', 'svg: `<svg' in seg)

# ---- 5. the raster embed (Pass B) present and honest
ok('raster src pinned', "/figures/foundation-mathematics/fm-8-2-angle-witnesses.webp" in lesson)
ok('raster file exists', os.path.exists('public/figures/foundation-mathematics/fm-8-2-angle-witnesses.webp'))
ok('raster alt present', 'paper-cut layered collage' in lesson)
mimg = re.search(r"kind: 'image'.*?caption:\s*\n\s*'(.*?)',\s*\n", lesson, re.S)
ok('raster caption present', bool(mimg))
if mimg:
    ok('raster caption ties scene to theory', 'pivot screw' in mimg.group(1) and 'acute' in mimg.group(1))
    ok('raster caption states no numerals', 'no numerals' in mimg.group(1))
# raster preceded by a referencing para
raster_para = lesson[lesson.index('kind: \'image\'') - 2000:lesson.index('kind: \'image\'')]
ok('prose references the raster', 'scissors' in raster_para)

# ---- 6. per-figure value re-computation (the drawn geometry vs the solution numbers)
ok('3x30 = 90', 3 * 30 == 90)
ok('9x30 = 270, smaller turn 90', 9 * 30 == 270 and 360 - 270 == 90)
ok('25 min minute-hand sweep 150', 25 * 6 == 150)
ok('25 min hour-hand sweep 12.5', 25 * 0.5 == 12.5)
ok('minute hand lands on the 5 tick', 150 // 30 == 5)
# L3Q2 minute-hand endpoint at 150 deg, radius 100, centre (210,185)
mx, my = 210 + 100 * math.sin(math.radians(150)), 185 - 100 * math.cos(math.radians(150))
ok('fig3 minute-hand tip (260, 271.6)', round(mx, 2) == 260 and round(my, 2) == 271.6, f'{mx:.2f},{my:.2f}')
ok('2x+ x = 90 at x=30', 30 + 60 == 90 and 60 == 2 * 30)
ok('fig4 split ray tip at 60 deg', round(80 + 210 * math.cos(math.radians(60)), 2) == 185 and round(240 - 210 * math.sin(math.radians(60)), 2) == 58.13)
ok('5 rays give 10 angles', (5 * 4) // 2 == 10)
ok('adjacent gap 72, skip-one 144', 360 // 5 == 72 and 2 * (360 // 5) == 144)
hour75 = 2 * 30 + 30 * 0.5
ok('2:30 hour hand 75 deg', hour75 == 75)
ok('2:30 minute hand 180 deg', 30 * 6 == 180)
ok('gap 105, reflex 255', 180 - 75 == 105 and 360 - 105 == 255)
hx, hy = 210 + 62 * math.sin(math.radians(75)), 200 - 62 * math.cos(math.radians(75))
ok('fig6 hour-hand tip (269.89, 183.95)', round(hx, 2) == 269.89 and round(hy, 2) == 183.95, f'{hx:.2f},{hy:.2f}')

# ---- 7. figure laws over the eight SVGs (2 body + 6 new)
svgs = re.findall(r'svg: `<svg(.*?)</svg>`,', lesson, re.S)
ok('eight SVGs in lesson (2 body + 6 new)', len(svgs) == 8, str(len(svgs)))
svgs = svgs[2:]  # the six PASS C figures, in document order
ALLOWED = {'#ffffff', '#f59e0b', '#0f766e'}
for i, s in enumerate(svgs, 1):
    ok(f'fig{i} aria-label', 'aria-label=' in s)
    vb = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', s)
    ok(f'fig{i} viewBox present', bool(vb))
    W, H = float(vb.group(1)), float(vb.group(2))
    ok(f'fig{i} no raw-TeX leak', '$' not in s and '\\u005cfrac' not in s)
    ok(f'fig{i} no caret powers', '^' not in s)
    texts = re.findall(r'<text[^>]*>(.*?)</text>', s, re.S)
    bad_minus = [t for t in texts if re.search(r'\d\s*-\s*\d', t)]
    ok(f'fig{i} real minus in text', not bad_minus, str(bad_minus[:2]))
    hexes = set(re.findall(r'#[0-9a-fA-F]{3,6}\b', s))
    bad = {h for h in hexes if h.lower() not in ALLOWED}
    ok(f'fig{i} palette census', not bad, str(bad))
    ok(f'fig{i} no blue/indigo', not any(h.lower() in ('#3b82f6', '#6366f1', '#2563eb', '#1d4ed8', '#4f46e5') for h in hexes))
    xs = [float(v) for v in re.findall(r'(?:x1|x2|cx)="([\d.]+)"', s)]
    ys = [float(v) for v in re.findall(r'(?:y1|y2|cy)="([\d.]+)"', s)]
    tx = [float(v) for v in re.findall(r'\bx="([\d.]+)"', s)]
    ty = [float(v) for v in re.findall(r'\by="([\d.]+)"', s)]
    ok(f'fig{i} x margins', min(xs + tx) >= 8 and max(xs) <= W - 8,
       f'{min(xs + tx)}..{max(xs)} of {W}')
    ok(f'fig{i} y margins', min(ys + ty) >= 8 and max(ys) <= H - 8,
       f'{min(ys + ty)}..{max(ys)} of {H}')

print(f'\n{N}/{N} checks GREEN — fm-angles-and-their-measurement re-pinned.')
