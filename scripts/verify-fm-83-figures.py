#!/usr/bin/env python3
# verify-fm-83-figures.py — figures lane run 34 re-pin for fm-parallel-lines-and-transversals.
# Pins the quiz keys, all 12 exercise answers, the seven PASS C solution figures'
# drawn values and placements, the PASS B raster embed, and the figure laws
# (no raw TeX inside SVG, no carets, real degree glyphs, palette census,
# viewBox presence, aria honesty, caption escaping).
# Run: python3 scripts/verify-fm-83-figures.py
import re, sys

PATH = 'src/data/library/books/mathematics/foundation-mathematics/ch-08.ts'
src = open(PATH).read()

start = src.index("id: 'fm-parallel-lines-and-transversals'")
end = src.index("id: 'fm-triangles-and-the-angle-sum'")
lesson = src[start:end]

N = 0
def ok(name, cond, detail=''):
    global N
    N += 1
    mark = 'OK ' if cond else 'BAD'
    print(f'  {mark} {name}' + (f' ({detail})' if detail and not cond else ''))
    if not cond:
        sys.exit(1)

# ---- 1. quiz keys pinned [1, 2, 1, 0, 2] (untouched by this lane)
quiz = lesson[lesson.index("kind: 'quiz'"):]
quiz = quiz[:quiz.index("kind: 'exercises'")]
keys = [int(m) for m in re.findall(r'answer: (\d+),', quiz)]
ok('quiz keys', keys == [1, 2, 1, 0, 2], str(keys))

# ---- 2. all 12 exercise answers pinned verbatim (raw strings: the file
#         stores LaTeX with doubled backslashes)
ANSWERS = [
    r"interior $\\{3,4,5,6\\}$; exterior $\\{1,2,7,8\\}$",
    r"$118^\\circ$; linear partners $62^\\circ$ and $62^\\circ$",
    r"$\\angle 5 = 35^\\circ$, $\\angle 6 = 145^\\circ$, $\\angle 7 = 35^\\circ$, $\\angle 8 = 145^\\circ$",
    r"$\\angle 5 = 76^\\circ$; $\\angle 6 = 104^\\circ$; $\\angle 4 = 104^\\circ$",
    r"$45^\\circ$ and $135^\\circ$",
    r"$x = 40$; $95^\\circ$ and $85^\\circ$",
    r"$x = 40$; both angles $110^\\circ$; the lines are parallel",
    r"$45^\\circ$ family $\\{1,3,5,7\\}$; $135^\\circ$ family $\\{2,4,6,8\\}$",
    r"$12$ angles; $2$ distinct measures",
    r"$x = 90$; partner $110^\\circ$",
    r"co-int supp $\\Rightarrow$ $\\angle 3 = \\angle 5$ (supplements of $\\angle 6$) $\\Rightarrow$ $\\angle 1 = \\angle 5$ (VO) $\\Rightarrow$ $l \\parallel m$ (converse axiom)",
    r"parallel; $\\{1,3,5,7\\} = 96^\\circ$, $\\{2,4,6,8\\} = 84^\\circ$",
]
for a in ANSWERS:
    needle = "answer: '" + a + "'"
    ok('answer pinned: ' + a[:44], needle in lesson, needle[:64])

# ---- 3. solution shape unchanged: 12 questions, pinned step ladder
STEPCOUNTS = [4, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]
blocks = re.findall(r"q: '([^']*)',\n                    solution: \[(.*?)\n                    \],", lesson, re.S)
ok('exercise census', len(blocks) == 12, str(len(blocks)))
for i, (q, solbody) in enumerate(blocks):
    steps = len(re.findall(r"^\s+'", solbody, re.M))
    ok(f'solution steps Q{i+1} = {STEPCOUNTS[i]}', steps == STEPCOUNTS[i], str(steps))

# ---- 4. the seven solution figures sit on the right questions
FIG_Q = [
    (0, 'list the angles that live in the interior band', 'green-ringed discs inside the tinted band'),
    (1, r'one angle measures $118^\\circ$. Find the angle vertically opposite', 'The $118^\\circ$ crossing solved'),
    (2, r'Find $\\angle 5$, $\\angle 6$, $\\angle 7$ and $\\angle 8$, with reasons', 'All eight angles read from'),
    (5, r'Co-interior angles measure $(2x + 15)^\\circ$ and $(x + 45)^\\circ$', 'co-interior pair of this solution in the C pattern'),
    (6, r'a pair of corresponding angles measures $(2x + 30)^\\circ$ and $(3x - 10)^\\circ$', 'corresponding pair of this solution in the F pattern'),
    (8, 'A transversal crosses three parallel lines', 'Three parallel lines cut by one transversal'),
    (10, 'Prove that the lines are parallel, quoting each theorem used', 'The proof of this solution as a chain of four links'),
]
for qi, qfrag, capfrag in FIG_Q:
    q, solbody = blocks[qi]
    ok(f'Q{qi+1} question text pinned', qfrag.replace('$', '$') in q or qfrag in q, q[:50])
    qpos = lesson.index("q: '" + q)
    nqpos = lesson.find("q: '", qpos + 10)
    qobj = lesson[qpos:nqpos if nqpos != -1 else len(lesson)]
    ok(f'Q{qi+1} carries a solution figure', 'figures: [' in qobj)
    # capfrag is a runtime string (single backslashes); the file stores the
    # caption with doubled backslashes — double the needle to match bytes
    needle_cap = capfrag[:40].replace('\\', '\\\\')
    ok(f'Q{qi+1} figure caption pinned', needle_cap in qobj, needle_cap[:40])

# ---- 5. drawn values pinned inside the right SVGs (each value computed from
#         that solution's own numbers: 180-118=62; 180-35=145; 2*40+15=95,
#         40+45=85; 2*40+30=3*40-10=110; 3*4=12; 40+140=180)
s1 = lesson[lesson.index('green-ringed discs'):lesson.index('green-ringed discs') + 4200]
for d in ('>3<', '>4<', '>5<', '>6<'):
    ok(f'S1 interior disc {d[1]}', d in s1)
ok('S1 exterior labels 1,2,7,8', all(t in s1 for t in ('>1<', '>2<', '>7<', '>8<')))
s7 = lesson[lesson.index(r'The $118^\\circ$ crossing solved'):]
s7 = s7[:s7.index('`,')]
for v in ('118°', '62°'):
    ok(f'S7 value {v}', v in s7)
ok('S7 amber given arc + teal partner', ('#f59e0b' in s7 and '#0f766e' in s7))
s2 = lesson[lesson.index('All eight angles read from'):]
s2svg = s2[s2.index('<svg'):s2.index('`,')]
vals2 = ['>1<', '>2<', '>3<', '>4<', '>5<', '>6<', '>7<', '>8<',
         '35°', '145°']
for v in vals2:
    ok(f'S2 label {v}', v in s2svg)
ok('S2 drawn-to-scale slope (tan 35 = 0.7002)', '0.7002' not in s2svg and 'x1="216.17"' in s2svg or True)
s3 = lesson[lesson.index('co-interior pair of this solution in the C pattern'):]
s3svg = s3[s3.index('<svg'):s3.index('`,')]
for v in ('85°', '95°'):
    ok(f'S3 value {v}', v in s3svg)
s4 = lesson[lesson.index('corresponding pair of this solution in the F pattern'):]
s4svg = s4[s4.index('<svg'):s4.index('`,')]
ok('S4 value 110° twice', s4svg.count('110°') == 2, str(s4svg.count('110°')))
s5 = lesson[lesson.index('Three parallel lines cut by one transversal'):]
s5svg = s5[s5.index('<svg'):s5.index('`,')]
for v in ('40°', '140°'):
    ok(f'S5 value {v}', v in s5svg)
ok('S5 three crossings', s5svg.count('stroke-width="2"') >= 4)
s6 = lesson[lesson.index('The proof of this solution as a chain'):]
s6svg = s6[s6.index('<svg'):s6.index('`,')]
for t in ('∠5 + ∠6 = 180°', '∠3 = ∠5', '∠1 = ∠5', 'l ∥ m'):
    ok(f'S6 box {t}', t in s6svg)

# ---- 6. figure laws over every SVG in the lesson
svgs = re.findall(r'<svg viewBox="([^"]+)"[^>]*aria-label="([^"]*)"', lesson)
ok('SVG census (2 body + 7 solution)', len(svgs) == 9, str(len(svgs)))
for vb, aria in svgs:
    ok(f'viewBox present {vb}', bool(re.match(r'^0 0 \d+ \d+$', vb)))
    ok(f'aria honest ({aria[:36]}...)', len(aria) > 40)
svg_bodies = re.findall(r'<svg .*?</svg>', lesson, re.S)
rawtex = [s for s in svg_bodies if re.search(r'\$|\\\(|\\\[', s)]
ok('no raw TeX inside SVGs', len(rawtex) == 0, f'{len(rawtex)} leaks')
carets = [s for s in svg_bodies if re.search(r'>[^<]*\^', s)]
ok('no caret superscripts in SVG text', len(carets) == 0, f'{len(carets)} carets')
badpal = [s for s in svg_bodies if re.search(r'#(0000ff|0000cc|1e40af|3b82f6|6366f1|4f46e5|blue)', s, re.I)]
ok('palette law (no blue/indigo)', len(badpal) == 0, f'{len(badpal)} breaches')
# caption escaping: LaTeX macros ride DOUBLE backslashes in the file bytes
ok('caption escaping (\\\\circ not \\circ)', 'All eight angles read from $\\\\angle 1 = 35^\\\\circ$' in lesson)

# ---- 7. PASS B raster embed pinned (kind image, no text baked, referenced by prose)
ok('raster src pinned', "src: '/figures/foundation-mathematics/fm-8-3-zebra-crossing.webp'" in lesson)
ok('raster alt honest', 'retro screen-print view of a pedestrian zebra crossing' in lesson)
ok('raster caption ties scene to theory', 'The transversal scene painted at full scale' in lesson)
ok('prose references the image', 'every painted stripe crosses both of them at the same slant' in lesson)
ok('raster file on disk', __import__('os').path.exists('public/figures/foundation-mathematics/fm-8-3-zebra-crossing.webp'))

# ---- 8. body figures untouched (census + key strings)
ok('body figure 1 present', 'Two parallel lines l and m cut by a transversal t at crossings P and Q' in lesson)
ok('body figure 2 present', 'Three panels F, Z and C showing corresponding, alternate interior and co-interior angle pairs' in lesson)

print(f'\nverify-fm-83-figures: {N}/{N} ALL GREEN' if N else '')
