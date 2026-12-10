#!/usr/bin/env python3
# patch-fm81-figures.py — insert the six PASS C solution figures into
# fm-points-lines-and-planes (ch-08.ts). Line-anchored with content
# assertions; inserts a `figures: [...]` field after each target answer line.
import sys

PATH = 'src/data/library/books/mathematics/foundation-mathematics/ch-08.ts'
src = open(PATH).read()
lines = src.split('\n')

# (1-based line number of the `answer: ...` line, required substring)
TARGETS = [
    (757, "answer: '$7$',"),
    (771, "answer: 'two — $\\\\overrightarrow{AB}$ and $\\\\overrightarrow{BA}$',"),
    (795, "answer: '$4$ lines',"),
    (829, "answer: '$l$ and $m$ parallel; $m$ and $n$ intersecting',"),
    (853, "answer: '$380$ m',"),
    (879, "answer: 'exactly $3$ lines; they meet pairwise exactly at $A$, $B$, $C$',"),
]

figs = {}
for i in (1, 2, 3, 4, 5, 6):
    figs[i] = open(f'/tmp/fig81/fig{i}.svg').read().rstrip('\n')

CAPTIONS = {
    1: ("The segment from 2 to 9 on the number line: the amber dots wear the two coordinates, "
        "the bracket spans the seven steps between them, and the read-out restates the length "
        "this solution cashed \u2014 |9 \u2212 2| = |7| = 7, with the reversed order |2 \u2212 9| giving the same 7."),
    2: ("The two rays the pair A, B determines: the teal ray starts at A and runs through B "
        "forever; the amber ray starts at B and runs through A forever \u2014 different endpoints, "
        "opposite directions, so ray AB \u2260 ray BA, and exactly these two rays carry the pair\u2019s names."),
    3: ("Why six pairs give only four lines here: P, Q, R sit on one straight line (drawn "
        "horizontally), so their three pairs PQ, QR, PR pool into that single line; the pairs "
        "PS, QS, RS each own a fresh line through S \u2014 1 + 3 = 4, the pool having absorbed the two duplicate names."),
    4: ("The two verdicts of this solution side by side: l and m keep the same lean with a "
        "constant gap \u2014 no common point, parallel; m and n cross at exactly one point, P \u2014 "
        "intersecting. (The window crops n before it could reach l; the named pair is m and n.)"),
    5: ("The mineral shaft as a vertical segment: the platform at +260 m and the working at "
        "\u2212120 m wear their signed names, the zero level sits between them \u2014 234 px above the "
        "working\u2019s side, 108 px below the platform\u2019s, the 260:120 ratio kept at 0.9 px per metre "
        "\u2014 and the bracket spans the whole segment: |260 \u2212 (\u2212120)| = |380| = 380 m."),
    6: ("The three lines this solution counts: one through A and B, one through B and C, one "
        "through C and A \u2014 exactly three, since a fourth would have to hold all three points; "
        "and each pair of lines shares exactly one of the three points, so the pairwise meetings land exactly at A, B and C."),
}

IND_A = ' ' * 18   # properties of a question
IND_F = ' ' * 20   # figures list items
IND_E = ' ' * 22   # each figure object
IND_S = ' ' * 24   # svg string line

def esc(s):
    return s.replace('\\', '\\\\').replace("'", "\\'")

inserts = {}  # line idx (0-based, insert AFTER this index) -> block
for (ln, needle) in TARGETS:
    line = lines[ln - 1]
    if needle not in line:
        # tolerate literal escape sequences in the file for unicode chars
        print(f'ANCHOR MISMATCH at line {ln}: {line!r}')
        sys.exit(1)
    inserts[ln] = needle

# sanity: every anchor unique in the file
for (ln, needle) in TARGETS:
    c = src.count(needle)
    assert c == 1, f'anchor not unique ({c}x): {needle[:50]}'

# build blocks
blocks = {}
for (ln, needle) in TARGETS:
    k = TARGETS[[t[0] for t in TARGETS].index(ln)][0]
    idx = [t[0] for t in TARGETS].index(ln) + 1  # figure number 1..6
    cap = CAPTIONS[idx]
    svg = figs[idx]
    blk = []
    blk.append(f"{IND_F}figures: [")
    blk.append(f"{IND_E}{{")
    blk.append(f'{IND_E}  caption:')
    # caption as wrapped single string (short enough)
    blk.append(f"{IND_E}    '{esc(cap)}',")
    blk.append(f"{IND_E}  svg: `{svg}`,")
    blk.append(f"{IND_E}}},")
    blk.append(f"{IND_F}],")
    blocks[ln] = '\n'.join(blk)

# insert descending so earlier indices stay valid
out = list(lines)
for ln in sorted(inserts, reverse=True):
    out.insert(ln, blocks[ln])

open(PATH, 'w').write('\n'.join(out))
print('inserted', len(inserts), 'figure blocks')
# report new line count
print('file lines:', len(out), '(was', len(lines), ')')
