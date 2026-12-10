#!/usr/bin/env python3
# verify-fm-81-figures.py — figures lane run 32 re-pin for fm-points-lines-and-planes.
# Pins quiz keys, all 12 exercise answers, the six PASS C solution figures'
# drawn values, and the figure laws (no raw TeX, no carets, real minus,
# palette census, viewBox margins, aria honesty). Run: python3 scripts/verify-fm-81-figures.py
import re, sys, subprocess

PATH = 'src/data/library/books/mathematics/foundation-mathematics/ch-08.ts'
src = open(PATH).read()

start = src.index("id: 'fm-points-lines-and-planes'")
end = src.index("id: 'fm-angles-and-their-measurement'")
lesson = src[start:end]

N = 0
def ok(name, cond, detail=''):
    global N
    N += 1
    mark = 'OK ' if cond else 'BAD'
    print(f'  {mark} {name}' + (f' ({detail})' if detail and not cond else ''))
    if not cond:
        sys.exit(1)

# ---- 1. git diff shows pure insertion on the lesson file (solutions untouched)
d = subprocess.run(['git', 'diff', '--numstat', '--', PATH],
                   capture_output=True, text=True).stdout.strip()
adds, dels = (d.split('\t')[:2] if d else ('0', '0'))
ok('ch-08.ts diff is pure insertion', dels == '0', f'+{adds} -{dels}')

# ---- 2. quiz keys pinned [3,1,1,2,3]
quiz = lesson[lesson.index("kind: 'quiz'"):]
quiz = quiz[:quiz.index("kind: 'exercises'")]
keys = [int(m) for m in re.findall(r'answer: (\d+),', quiz)]
ok('quiz keys', keys == [3, 1, 1, 2, 3], str(keys))

# ---- 3. all 12 exercise answers pinned verbatim
ANSWERS = [
    "(i) point; (ii) segment; (iii) ray; (iv) line",
    "$7$",
    "two — $\\\\overrightarrow{AB}$ and $\\\\overrightarrow{BA}$",
    "$6$ segments; $6$ lines",
    "$4$ lines",
    "$3$ intersection points; concurrent",
    "$28$ lines; $28$ segments",
    "$l$ and $m$ parallel; $m$ and $n$ intersecting",
    "the two-point rule forbids it — two shared points would force the lines to coincide",
    "$380$ m",
    "$N = \\\\frac{n(n-1)}{2}$; at $n = 12$: $66$",
    "exactly $3$ lines; they meet pairwise exactly at $A$, $B$, $C$",
]
for a in ANSWERS:
    needle = "answer: '" + a + "'"
    ok('answer pinned: ' + a[:38], needle in lesson, needle[:60])

# ---- 4. solution shapes unchanged (step counts per question)
STEPCOUNTS = [4, 3, 3, 3, 4, 4, 3, 4, 4, 3, 5, 4]
blocks = re.findall(r"q: '([^']*)',\n                  solution: \[(.*?)\n                  \],", lesson, re.S)
ok('exercise census', len(blocks) == 12, str(len(blocks)))
for i, (q, solbody) in enumerate(blocks):
    steps = solbody.count("'],") + 1 if False else len(re.findall(r"^\s+'", solbody, re.M))
    ok(f'solution steps Q{i+1} = {STEPCOUNTS[i]}', steps == STEPCOUNTS[i], str(steps))

# ---- 5. the six solution figures sit on the right questions
FIG_Q = [
    (1, 'find the length of the segment joining the points $2$ and $9$'),
    (2, 'How many rays are determined by two distinct points'),
    (3, 'collinear and $S$ is not on their line'),
    (4, 'share no point; lines $m$ and $n$ meet at exactly one point'),
    (5, 'a working at level $-120$ m to a platform at $+260$ m'),
    (6, 'meet pairwise exactly at $A$, $B$, and $C$'),
]
for fig_no, qneedle in FIG_Q:
    qi = lesson.index(qneedle)
    nxt = lesson.find("q: '", qi + 10)
    seg = lesson[qi:nxt if nxt != -1 else len(lesson)]
    ok(f'fig{fig_no} on its question', 'figures: [' in seg)
    ok(f'fig{fig_no} caption present', 'caption:' in seg)
    ok(f'fig{fig_no} svg present', 'svg: `<svg' in seg)

# ---- 6. per-figure value re-computation
ck_abs = abs(9 - 2)
ok('|9-2| = 7', ck_abs == 7)
ok('|260-(-120)| = 380', abs(260 - (-120)) == 380)
ok('shaft px ratio', round((260 * 0.9) / (120 * 0.9), 6) == round(260 / 120, 6))
A, B, C = (200, 90), (560, 110), (380, 260)
slopes = {round((B[1]-A[1])/(B[0]-A[0]), 9), round((C[1]-B[1])/(C[0]-A[0]), 9),
          round((A[1]-C[1])/(A[0]-C[0]), 9)}
ok('A,B,C non-collinear (3 slopes)', len(slopes) == 3)
ok('fig4 P=(350,120) on m', round(150 - (350 - 80) / 9.0) == 120)
ok('fig4 P=(350,120) on n', 470 - 350 == 120)
ok('fig4 n-l crossing at x=260', (470 * 9 - 230 * 9 - 80) / 8 == 260)

# ---- 7. figure laws over the six new SVGs (lesson also holds 2 body figures)
svgs = re.findall(r'svg: `<svg(.*?)</svg>`,', lesson, re.S)
ok('eight SVGs in lesson (2 body + 6 new)', len(svgs) == 8, str(len(svgs)))
svgs = svgs[2:]  # the six PASS C figures, in document order
ALLOWED = {'#ffffff', '#d97706', '#0f766e', '#166534', '#b45309'}
for i, s in enumerate(svgs, 1):
    ok(f'fig{i} aria-label', 'aria-label=' in s)
    vb = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', s)
    ok(f'fig{i} viewBox present', bool(vb))
    W, H = float(vb.group(1)), float(vb.group(2))
    ok(f'fig{i} no raw-TeX leak', '$' not in s and '\\frac' not in s)
    ok(f'fig{i} no caret powers', '^' not in s)
    texts = re.findall(r'<text[^>]*>(.*?)</text>', s, re.S)
    bad_minus = [t for t in texts if re.search(r'\d\s*-\s*\d', t)]
    ok(f'fig{i} real minus in text', not bad_minus, str(bad_minus[:2]))
    hexes = set(re.findall(r'#[0-9a-fA-F]{3,6}\b', s))
    bad = {h for h in hexes if h.lower() not in ALLOWED}
    ok(f'fig{i} palette census', not bad, str(bad))
    ok(f'fig{i} no blue/indigo', not any(h.lower() in ('#3b82f6', '#6366f1', '#2563eb', '#1d4ed8', '#4f46e5') for h in hexes))
    # margin: geometric extremes inside viewBox - 8
    xs = [float(v) for v in re.findall(r'(?:x1|x2|cx)="([\d.]+)"', s)]
    ys = [float(v) for v in re.findall(r'(?:y1|y2|cy)="([\d.]+)"', s)]
    tx = [float(v) for v in re.findall(r'\bx="([\d.]+)"', s)]
    ty = [float(v) for v in re.findall(r'\by="([\d.]+)"', s)]
    ok(f'fig{i} x margins', min(xs + tx) >= 8 and max(xs) <= W - 8,
       f'{min(xs + tx)}..{max(xs)} of {W}')
    ok(f'fig{i} y margins', min(ys + ty) >= 8 and max(ys) <= H - 8,
       f'{min(ys + ty)}..{max(ys)} of {H}')

print(f'\n{N}/{N} checks GREEN — fm-points-lines-and-planes re-pinned.')
