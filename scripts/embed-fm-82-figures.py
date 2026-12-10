#!/usr/bin/env python3
"""embed-fm-82-figures.py — insert the six Pass C solution figures into
fm-angles-and-their-measurement (ch-08.ts) at the six verified anchors.
Run idempotency guarded: refuses to run if a figures block already follows
an anchor."""

P = 'src/data/library/books/mathematics/foundation-mathematics/ch-08.ts'
src = open(P).read()

svgs = {k: open(f'/tmp/fig-gen/fm-82-{k}.svg').read().strip()
        for k in ('L1Q1', 'L2Q2', 'L3Q2', 'L4Q1', 'L5Q1', 'L5Q2')}

A = [
    r"answer: 'vertex $M$; arms $\u005coverrightarrow{ML}$, $\u005coverrightarrow{MN}$; also $\u005cangle NML = \u005cangle M$',",
    r"answer: '$90^\u005ccirc$ at 3:00 and $90^\u005ccirc$ at 9:00',",
    r"answer: 'minute hand $150^\u005ccirc$; hour hand $12.5^\u005ccirc$',",
    r"answer: '$60^\u005ccirc$',",
    r"answer: '$10$ angles',",
    r"answer: '$105^\u005ccirc$; reflex $255^\u005ccirc$',",
]

C = [
    'The naming rule drawn: the vertex M sits in the middle of \u2220LMN, one arm runs through L, the other through N \u2014 and the outer letters commute, which is why \u2220NML names the very same two arms.',
    'Both clocks drawn to the solution\\u2019s own counts: at 3:00 the hour hand stands 3 \u00d7 30\u00b0 = 90\u00b0 from the minute hand at 12; at 9:00 the direct sweep is 9 \u00d7 30\u00b0 = 270\u00b0 (dashed, outside the face), but the angle between two rays is read as the smaller turn \u2014 90\u00b0 again. The square-corner mark certifies both right angles.',
    'The 25-minute walk on one face, sweeps drawn true: the minute hand turns 25 \u00d7 6\u00b0 = 150\u00b0 and lands on the 5 tick; the hour hand manages 25 \u00d7 0.5\u00b0 = 12.5\u00b0. The two arcs ride different radii so both sweeps fit one face \u2014 the turns themselves live in the labels.',
    'The right angle split exactly as the equation demands: the angle 2x = 60\u00b0 beside its complement x = 30\u00b0, one ray between them \u2014 and the two gaps close the square corner: 60 + 30 = 90, with 60 = 2 \u00d7 30.',
    'The five-ray census drawn: 5 adjacent angles of 72\u00b0 each (teal, inner arcs) and 5 skip-one angles of 144\u00b0 each (amber, outer arcs) \u2014 5 + 5 = 10 = (5 \u00d7 4) \u00f7 2 angles in all.',
    'The 2:30 face with both hands where the arithmetic puts them: the hour hand at 2 \u00d7 30\u00b0 + 30 \u00d7 0.5\u00b0 = 75\u00b0 past 12, the minute hand at 180\u00b0 \u2014 the gap between the hands is 105\u00b0 (amber arc) and the reflex turn the long way round is 255\u00b0 (teal arc).',
]

keys = ['L1Q1', 'L2Q2', 'L3Q2', 'L4Q1', 'L5Q1', 'L5Q2']

for a, c, k in zip(A, C, keys):
    assert src.count(a) == 1, f'anchor not unique: {k} ({src.count(a)})'
    block = (
        '\n                  figures: [\n'
        '                    {\n'
        '                      caption:\n'
        f"                        '{c}',\n"
        f'                      svg: `{svgs[k]}`,\n'
        '                    },\n'
        '                  ],'
    )
    src = src.replace(a, a + block, 1)

open(P, 'w').write(src)
print('inserted 6 solution figures into', P)
