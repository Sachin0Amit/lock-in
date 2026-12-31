# SPEC md402 — seat 4.2 'Riveted Joints and Their Efficiency' (machine-design ch.4, ENG RUN 57)

## Output contract
File: `docs/research/md-ch04-wip/part-md402.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M18, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdN` (palette `c782`, font `f782`; copy the helper PATTERN
from `docs/research/md-ch03-wip/part-md303.ts` lines 24-77 renamed mdN* — no
template literals, no `$` anywhere; the dot helper MUST use `cy=` for circle
centers), body figures F1..F6 as local functions,
then `export const lessonMd402: Lesson = { ... }` and
`export default lessonMd402`.
Lesson: `id: 'md-riveted-joints-efficiency'`, `number: '4.2'`,
`title: 'Riveted Joints and Their Efficiency'`,
`concepts: ['rivet', 'lap joint', 'butt joint', 'pitch', 'tearing', 'single shear', 'double shear', 'bearing', 'efficiency', 'margin']`,
`prerequisites: ['md-bolt-preloaded-spring']`,
`sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-khurmi-rivets', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md4.py 81/81 — write EXACTLY)
- Open INSIDE the child's world (a chain of paper loops: pull hard and the
  paper either rips BETWEEN the staples, or a staple snaps, or the staple
  punches through — three ways to lose, and the loop is only as strong as
  the weakest) BEFORE any formal term; name-and-gloss at first use; the
  formal definition callout carries the 'In five-year-old words: ...' gloss;
  warm coach voice.
- The rivet family named (snap head, cone, the shop-driven hot rivet), lap vs
  butt (single strap / double strap) forms named with OUR figures, pitch p
  named (center to center), the margin m = 1.5*d = 24 mm EXACT edge rule.
- OUR allowables declared: plate sigma_t = 120 MPa, rivet tau = 90 MPa,
  bearing sigma_b = 180 MPa. OUR lap strip: plate t = 10 mm, pitch p = 56 mm,
  rivet d = 16 mm (driven), one rivet per pitch.
- Solid (un-riveted) strip strength: p*t*sigma_t = 67,200 N EXACT.
- Mode 1 TEARING of the plate between holes: (p - d)*t*sigma_t =
  40*10*120 = 48,000 N EXACT; efficiency eta_tearing = 48,000/67,200 = 5/7
  = 0.714286.
- Mode 2 SHEAR of the rivet (single shear in the lap): (pi/4)*d^2*tau =
  5760*pi = 18,095.573685 N; eta_shear = 18,095.573685/67,200 = 0.269279.
- Mode 3 BEARING (crushing) of plate against rivet: d*t*sigma_b =
  16*10*180 = 28,800 N EXACT; eta_bearing = 28,800/67,200 = 3/7 = 0.428571.
- THE GOVERNING LAW: the joint is only as strong as the weakest mode —
  the LAP joint is governed by SHEAR, eta = 0.269279 (the honest number:
  one rivet per 56 mm pitch is shear-thin).
- THE BUTT JOINT (double strap): the rivet shears on TWO planes —
  double-shear capacity 2*5760*pi = 11,520*pi = 36,191.147369 N; eta_shear
  = 0.538559 EXACTLY 2x the lap value. THE MODE FLIP: with shear doubled,
  the governing mode flips to BEARING — the butt joint's eta = 3/7 =
  0.428571. The lesson's signature law: strengthen one mode and ANOTHER
  becomes the weakest — design is the art of the balanced census.
- The honest close: efficiency is the joint's tax on the plate — 27 to 43
  percent on our strip; the designer's levers named (pitch, rivet size and
  count, strap sizing) and the seal question named (riveted boilers leak —
  caulking named, not reproduced).
- Born ELI5 per the master plan; the Cengage staircase in every exercise.

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdNS1, mdNS2); >= 6 body figures (mdNF1..mdNF6) in the c782 design
system — the lap joint's three failure cartoons, the butt double-strap, the
three-bar efficiency census, the mode-flip walk lap -> butt, the pitch strip
anatomy, the margin rule; aria-label on every svg, fontSize >= 9.5,
in-viewBox, labels on plates or haloed never on strokes, NO `^` (unicode
superscripts only), no `$`, no LaTeX commands inside svg text; quiz 5
questions x 5 options with the seated key [4,1,4,2,3] (answers EXACTLY in
that order — option index, zero-based) and every explain >= 60 chars; prereq
chip md-bolt-preloaded-spring; the chapter beats: 4.1 priced the clamp; 4.2
prices the OLDEST joint — the rivet — where the census (tear, shear, bear)
replaces the spring.
