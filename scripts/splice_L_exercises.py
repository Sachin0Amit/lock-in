#!/usr/bin/env python3
"""splice_L_exercises.py — RUN 40 orchestrator completes seat L's staged
part (the run-39 seat-D precedent): replaces the __STAGE_EXERCISES__ marker
in part-qchem303.ts with the full 15-exercise census (2/3/3/3/2/2), steps-
array solutions, 3 solution figures, every number from the pinned register."""
P = '/home/z/my-project/docs/research/qchem-ch03-wip/part-qchem303.ts'
src = open(P, encoding='utf-8').read()
assert '/* __STAGE_EXERCISES__ */' in src, 'marker missing'

AP = 'cL.amberPale'
OP = 'cL.orangePale'
INK = 'cL.ink'
MID = 'cL.mid'
TEAL = 'cL.teal'
AMBER = 'cL.amber'
ORANGE = 'cL.orange'
TPALE = 'cL.tealPale'

FIGS = f"""
const qchemLFigRoundtrip = (): string =>
  qchemLSvg(680, 220, 'One microwave line to one bond length', [
    qchemLRect(30, 40, 150, 130, {AP}, {TEAL}, 1.6),
    qchemLTxt(105, 68, 'measured line', 12.5, {INK}, 'middle', 'bold'),
    qchemLTxt(105, 92, '21.1868 cm\\u207b\\u00b9', 12.5, {ORANGE}, 'middle'),
    qchemLTxt(105, 118, '2B\\u0303 \\u2192 B\\u0303 = 10.5934', 11.5, {MID}, 'middle'),
    qchemLArrow(185, 105, 255, 105, {AMBER}),
    qchemLRect(262, 40, 150, 130, {OP}, {TEAL}, 1.6),
    qchemLTxt(337, 68, 'inertia', 12.5, {INK}, 'middle', 'bold'),
    qchemLTxt(337, 92, 'I = h/8\\u03c0\\u00b2cB\\u0303', 12.5, {MID}, 'middle'),
    qchemLTxt(337, 118, '2.6425\\u00d710\\u207b\\u2074\\u2077 kg m\\u00b2', 11.5, {MID}, 'middle'),
    qchemLArrow(417, 105, 487, 105, {AMBER}),
    qchemLRect(494, 40, 156, 130, {AP}, {TEAL}, 1.6),
    qchemLTxt(572, 68, 'geometry', 12.5, {INK}, 'middle', 'bold'),
    qchemLTxt(572, 92, 'r\\u2080 = \\u221a(I/\\u03bc)', 12.5, {MID}, 'middle'),
    qchemLTxt(572, 118, '1.2746 \\u00c5', 13, {ORANGE}, 'middle', 'bold'),
    qchemLLine(30, 190, 650, 190, {TPALE}, 1.2),
    qchemLTxt(340, 210, 'the round trip: spectroscopy is the chemist\\u2019s ruler', 11.5, {TEAL}, 'middle'),
  ])

const qchemLFigAmp = (): string =>
  qchemLSvg(680, 260, 'The v = 0 classical turning amplitude', [
    qchemLLine(80, 210, 620, 210, {INK}, 2.2),
    qchemLLine(80, 210, 80, 40, {INK}, 2.2),
    qchemLLine(80, 210, 350, 60, {TEAL}, 2.6),
    qchemLLine(350, 210, 80, 60, {TEAL}, 2.6),
    qchemLLine(215, 210, 215, 48, {AMBER}, 1.8, '6 4'),
    qchemLDot(215, 210, {ORANGE}, 4.5),
    qchemLDot(138, 135, {ORANGE}, 4.5),
    qchemLDot(292, 135, {ORANGE}, 4.5),
    qchemLLine(138, 135, 292, 135, {AMBER}, 1.6, '4 3'),
    qchemLTxt(215, 232, 'bond length r\\u2080 (well bottom)', 11.5, {MID}, 'middle'),
    qchemLTxt(150, 120, '\\u221210.72 pm', 11.5, {ORANGE}),
    qchemLTxt(300, 120, '+10.72 pm', 11.5, {ORANGE}),
    qchemLTxt(380, 90, 'v = 0 energy floor', 12, {INK}, 'start', 'bold'),
    qchemLTxt(380, 110, '0.185416 eV above the bottom', 11.5, {MID}, 'start'),
    qchemLTxt(380, 130, 'read as geometry: A = \\u221a(2E\\u2080/k) = 10.72 pm', 11.5, {MID}, 'start'),
    qchemLTxt(340, 250, 'the same floor as a length \\u2014 the wave swings a tenth of an \\u00e5ngstr\\u00f6m', 11.5, {TEAL}, 'middle'),
  ])

const qchemLFigContrast = (): string =>
  qchemLSvg(680, 250, 'Hot rotor, frozen spring at 300 K', [
    qchemLRect(40, 50, 290, 150, {AP}, {TEAL}, 1.6),
    qchemLRect(350, 50, 290, 150, {OP}, {TEAL}, 1.6),
    qchemLTxt(185, 76, 'ROTATION \\u2014 hot', 12.5, {INK}, 'middle', 'bold'),
    qchemLTxt(185, 96, '\\u03b8_rot = 15.24 K', 12, {MID}, 'middle'),
    qchemLLine(80, 180, 290, 180, {INK}, 1.8),
    qchemLLine(80, 168, 80, 180, {INK}, 1.8), qchemLLine(150, 158, 150, 180, {INK}, 1.8),
    qchemLLine(220, 146, 220, 180, {INK}, 1.8), qchemLLine(290, 128, 290, 180, {INK}, 1.8),
    qchemLTxt(80, 196, 'J=0', 10.5, {MID}, 'middle'), qchemLTxt(150, 196, '1', 10.5, {MID}, 'middle'),
    qchemLTxt(220, 196, '2', 10.5, {MID}, 'middle'), qchemLTxt(290, 196, '3', 10.5, {ORANGE}, 'middle', 'bold'),
    qchemLTxt(185, 222, 'population peaks at J = 3', 11.5, {TEAL}, 'middle'),
    qchemLTxt(495, 76, 'VIBRATION \\u2014 frozen', 12.5, {INK}, 'middle', 'bold'),
    qchemLTxt(495, 96, '\\u03b8_vib = 4303.7 K', 12, {MID}, 'middle'),
    qchemLLine(390, 180, 600, 180, {INK}, 1.8),
    qchemLLine(390, 120, 390, 180, {TEAL}, 1.8),
    qchemLDot(390, 180, {ORANGE}, 5),
    qchemLTxt(404, 140, 'v = 0 owns the register', 11.5, {MID}, 'start'),
    qchemLTxt(404, 158, 'v \\u2265 1 share: 5.893\\u00d710\\u207b\\u2077', 11.5, {ORANGE}, 'start', 'bold'),
    qchemLTxt(495, 222, 'the floor is unrefundable at 300 K', 11.5, {TEAL}, 'middle'),
    qchemLTxt(340, 244, 'one bond, two thermometers: 15.24 K against 4303.7 K', 11.5, {TEAL}, 'middle'),
  ])
"""

with open('/home/z/my-project/docs/research/qchem-ch03-wip/exL_block.txt', encoding='utf-8') as fh:
    BLOCK = fh.read()

FIGMAP = {
    '__FIG_ROUNDTRIP__': 'qchemLFigRoundtrip()',
    '__FIG_AMP__': 'qchemLFigAmp()',
    '__FIG_CONTRAST__': 'qchemLFigContrast()',
}
block = BLOCK
for k, v in FIGMAP.items():
    block = block.replace(k, v)
assert '__FIG_' not in block, 'placeholder left'

anchor = 'export const lessonQchemL: Lesson'
assert anchor in src
src = src.replace(anchor, FIGS + '\n' + anchor, 1)

marker = '    /* __STAGE_EXERCISES__ */\n'
assert marker in src
src = src.replace(marker, block, 1)
open(P, 'w', encoding='utf-8').write(src)
print('spliced: exercises block + 3 solution-figure builders')
