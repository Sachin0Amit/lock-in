#!/usr/bin/env python3
# verify-fm-84-figures.py — figures lane run 35 re-pin for fm-triangles-and-the-angle-sum.
# Pins the quiz keys, all 13 exercise answers, the six PASS C solution figures'
# drawn values (each computed from the solution's own numbers), the figure laws
# (no raw TeX inside SVG, no carets, real degree glyphs, palette census,
# viewBox presence, aria honesty, no backslash captions), and the Pass A census.
# Run: python3 scripts/verify-fm-84-figures.py
import re, sys

PATH = 'src/data/library/books/mathematics/foundation-mathematics/ch-08.ts'
src = open(PATH).read()

start = src.index("id: 'fm-triangles-and-the-angle-sum'")
end = src.index("id: 'fm-perimeter-and-area-rectangles-triangles-circles'")
lesson = src[start:end]

N = 0
def ok(name, cond, detail=''):
    global N
    N += 1
    mark = 'OK ' if cond else 'BAD'
    print(f'  {mark} {name}' + (f' ({detail})' if detail and not cond else ''))
    if not cond:
        sys.exit(1)

# ---- 1. quiz keys pinned [1, 2, 1, 1, 2] (untouched by this lane)
quiz = lesson[lesson.index("kind: 'quiz'"):]
quiz = quiz[:quiz.index("kind: 'exercises'")]
keys = [int(m) for m in re.findall(r'answer: (\d+),', quiz)]
ok('quiz keys', keys == [1, 2, 1, 1, 2], str(keys))

# ---- 2. all 13 exercise answers pinned verbatim (file stores LaTeX with doubled backslashes)
ANSWERS = [
    r"$57^\\circ$",
    r"$62^\\circ$",
    r"$36^\\circ$, $60^\\circ$, $84^\\circ$; acute",
    r"$41^\\circ$, $46^\\circ$, $93^\\circ$",
    r"$52^\\circ$ each",
    r"$70^\\circ$",
    r"$x = 30$; $30^\\circ$, $60^\\circ$, $90^\\circ$; right",
    r"$(5,7,12)$ no; $(5,7,11)$ yes",
    r"$x = 30$; exterior $80^\\circ$; third interior $100^\\circ$",
    r"$80^\\circ$, $40^\\circ$, $60^\\circ$",
    r"$36^\\circ$ and $54^\\circ$",
    r"$\\angle ACD = 180^\\circ - \\angle ACB$ (linear pair) $= 180^\\circ - (180^\\circ - \\angle A - \\angle B)$ (tag 1) $= \\angle A + \\angle B$",
    r"$110^\\circ$ by both routes (exterior sum $40 + 70$; linear pair $180 - 70$)",
]
for a in ANSWERS:
    needle = "answer: '" + a + "'"
    ok('answer pinned: ' + a[:44], needle in lesson, needle[:64])

# ---- 3. solution shape unchanged: 13 questions, pinned step ladder
STEPCOUNTS = [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]
blocks = re.findall(r"q: '([^']*)',\n                    solution: \[(.*?)\n                    \],", lesson, re.S)
ok('exercise census', len(blocks) == 13, str(len(blocks)))
for i, (q, solbody) in enumerate(blocks):
    steps = len(re.findall(r"^\s+'", solbody, re.M))
    ok(f'solution steps Q{i+1} = {STEPCOUNTS[i]}', steps == STEPCOUNTS[i], str(steps))

# ---- 4. the six solution figures sit on the right questions (in order after their answers)
FIG_ORDER = [
    ('71 + 52 + 57 re-sums to 180', 0),
    ('the bar re-sums to the full 180', 2),
    ('both routes land on the same triple', 3),
    ('the triangle exists. Radii follow the alphabetical dress', 7),
    ('36 + 54 re-fills the right angle', 10),
    ('the chain at the bottom is the derivation itself', 11),
]
figs = re.findall(r"figures: \[\n                      \{\n                        caption: '([^']*)'", lesson)
ok('six solution figures present', len(figs) == 6, str(len(figs)))
for i, (frag, qi) in enumerate(FIG_ORDER):
    ok(f'figure {i+1} caption on Q{qi+1}', frag in figs[i], figs[i][:60])

# ---- 5. drawn values computed from the solution's own numbers
svgs = re.findall(r"svg: `<svg(.*?)`", lesson, re.S)
ok('svg census: 3 body + 6 solution = 9', len(svgs) == 9, str(len(svgs)))
sol_svgs = svgs[3:]
joined = '\n'.join(sol_svgs)
for needle in ['71°', '52°', '57°', '3x = 36°', '5x = 60°', '7x = 84°',
               '134°', '41°', '93°', '46°', 'r = 7', 'r = 5', 'c = 12', 'c = 11',
               '36°', '54°', '2x + 3x = 90']:
    ok('drawn value pinned: ' + needle, needle in joined, 'missing')

# ---- 6. figure laws
for i, s in enumerate(sol_svgs):
    ok(f'svg{i+3} viewBox', 'viewBox="0 0 760' in s)
    ok(f'svg{i+3} aria', 'aria-label=' in s)
    ok(f'svg{i+3} no raw TeX $', '$' not in s)
    ok(f'svg{i+3} no caret', '^' not in s)
    ok(f'svg{i+3} no backslash', chr(92) not in s)
    ok(f'svg{i+3} no template leak', '${' not in s)
breach = [c for c in re.findall(r'(?:stroke|fill)="(#[0-9a-fA-F]{6})"', joined)
          if c.lower() not in {'#0f766e', '#f59e0b', '#16a34a', '#166534', '#dc2626',
                               '#fef3c7', '#ffedd5', '#ffffff', '#1a1611'}]
ok('palette census (solution svgs)', breach == [], str(set(breach)))

# ---- 7. captions carry real glyphs, no escapes
for i, c in enumerate(figs):
    ok(f'caption {i+1} no backslash', chr(92) not in c)
    ok(f'caption {i+1} no raw TeX', '$' not in c)

print(f'ALL {N} CHECKS GREEN')
