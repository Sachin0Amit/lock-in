#!/usr/bin/env python3
"""insert_fig83.py — figures-lane run 34: insert Pass C solution figures
(7 figures from /tmp/fig83_svgs.json) + the Pass B zebra-crossing image block
into src/data/library/books/mathematics/foundation-mathematics/ch-08.ts,
lesson fm-parallel-lines-and-transversals. Idempotence guard: aborts if any
anchor appears twice or any `figures: [` already follows an anchor.
"""
import json

SRC = 'src/data/library/books/mathematics/foundation-mathematics/ch-08.ts'
figs = json.load(open('/tmp/fig83_svgs.json'))

# answer-line anchors (raw source bytes) -> figure key, in insertion order
ANS = [
    (r"answer: 'interior $\\{3,4,5,6\\}$; exterior $\\{1,2,7,8\\}$',", 's1'),
    (r"answer: '$118^\\circ$; linear partners $62^\\circ$ and $62^\\circ$',", 's7'),
    (r"answer: '$\\angle 5 = 35^\\circ$, $\\angle 6 = 145^\\circ$, $\\angle 7 = 35^\\circ$, $\\angle 8 = 145^\\circ$',", 's2'),
    (r"answer: '$x = 40$; $95^\\circ$ and $85^\\circ$',", 's3'),
    (r"answer: '$x = 40$; both angles $110^\\circ$; the lines are parallel',", 's4'),
    (r"answer: '$12$ angles; $2$ distinct measures',", 's5'),
    (r"answer: 'co-int supp $\\Rightarrow$ $\\angle 3 = \\angle 5$ (supplements of $\\angle 6$) $\\Rightarrow$ $\\angle 1 = \\angle 5$ (VO) $\\Rightarrow$ $l \\parallel m$ (converse axiom)',", 's6'),
]

EQ_NOTE = "note: 'the three tests are biconditionals \\u2014 each equivalent to parallelism itself. The script swept both directions over five slopes for the second line: each condition held exactly when the slopes agreed, and never otherwise.',"

PARA_TEXT = ('The tests also explain why the scene feels familiar before it is ever '
             'taught. Paint a zebra crossing: the two kerbs run parallel, and every '
             'painted stripe crosses both of them at the same slant — each stripe is '
             'a **transversal**, and the stripes come out parallel to one another '
             'precisely because each makes the same corresponding angles with both '
             'kerbs. Read any one stripe against one kerb and every other stripe is '
             'already determined: equal corresponding angles and parallel lines are '
             'two descriptions of one situation, and the street is the axiom painted '
             'at full scale.')

IMG_ALT = ('A retro screen-print view of a pedestrian zebra crossing: two long '
           'parallel curbs with bold cream stripes crossing both at the same slant '
           'angle, warm amber sidewalks and a deep teal road, grainy halftone texture.')

IMG_CAPTION = ('The transversal scene painted at full scale: the two kerbs run '
               'parallel, and every zebra stripe cuts both at the same slant — a '
               'family of parallel transversals. Each stripe meets the two kerbs '
               'with the same corresponding angles (the F pattern at every stripe), '
               'which is exactly why all the stripes are parallel to one another. '
               'The picture carries no numerals — the angle ledger stays with the '
               'figures and tests above.')

src = open(SRC).read()
orig_len = len(src)


def esc(s):
    return s.replace('\\', '\\\\')


def figures_block(key):
    f = figs[key]
    # TS single-quoted literal: every runtime backslash must be doubled in the
    # file bytes, else \t -> TAB and \c -> c break the KaTeX macros
    # (the '\\circ' -> '^irc', '\\times' -> 'imes' leak the VLM caught)
    cap = f['caption'].replace('\\', '\\\\').replace("'", "\\'")
    lines = ["                    figures: [", "                      {",
             "                        caption:",
             f"                          '{cap}',", "                        svg: `"]
    lines.append(f['svg'])
    lines.append("`,")
    lines.append("                      },")
    lines.append("                    ],")
    return '\n'.join(lines)


def img_block():
    cap = IMG_CAPTION.replace("'", "\\'")
    out = ["          {", "            kind: 'para',", f"            text: '{PARA_TEXT}',", '          },',
           '          {', "            kind: 'image',",
           "            src: '/figures/foundation-mathematics/fm-8-3-zebra-crossing.webp',",
           f"            alt: '{IMG_ALT}',", '            caption:', f"              '{cap}',", '          },']
    return '\n'.join(out)


# --- sanity: every anchor exactly once, no figures block already present
for anchor, key in ANS:
    n = src.count(anchor)
    assert n == 1, f'anchor count {n} for {key}: {anchor[:60]}...'
n_eq = src.count(EQ_NOTE)
assert n_eq == 1, f'equation note anchor count {n_eq}'
assert "fm-8-3-zebra-crossing" not in src, 'image block already inserted'
for anchor, key in ANS:
    # the line following the anchor must not already be a figures block
    i = src.index(anchor) + len(anchor)
    nxt = src[i:i + 40]
    assert 'figures' not in nxt, f'{key} already has figures'

# --- insert figures blocks (from the bottom up keeps offsets valid)
plan = []
for anchor, key in ANS:
    i = src.index(anchor) + len(anchor)
    plan.append((i, figures_block(key)))
plan.sort(reverse=True)
for i, block in plan:
    src = src[:i] + '\n' + block + src[i:]

# --- insert the Pass B para + image after the biconditional equation block
j = src.index(EQ_NOTE)
k = src.index('},', j) + 2          # end of the equation object
src = src[:k] + '\n' + img_block() + src[k:]

open(SRC, 'w').write(src)
print(f'inserted 7 figures blocks + 1 para + 1 image; {orig_len} -> {len(src)} chars (+{len(src)-orig_len})')
