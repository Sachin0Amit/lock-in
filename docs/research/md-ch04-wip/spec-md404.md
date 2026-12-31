# SPEC md404 — seat 4.4 'Eccentric Loads on Weld Groups' (machine-design ch.4, ENG RUN 57)

## Output contract
File: `docs/research/md-ch04-wip/part-md404.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M20, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdP` (palette `c802`, font `f802`; copy the helper PATTERN
from `docs/research/md-ch03-wip/part-md303.ts` lines 24-77 renamed mdP* — no
template literals, no `$` anywhere; the dot helper MUST use `cy=` for circle
centers), body figures F1..F6 as local functions,
then `export const lessonMd404: Lesson = { ... }` and
`export default lessonMd404`.
Lesson: `id: 'md-eccentric-weld-groups'`, `number: '4.4'`,
`title: 'Eccentric Loads on Weld Groups'`,
`concepts: ['eccentric load', 'weld group', 'centroid', 'direct shear', 'secondary shear', 'polar moment', 'resultant', 'factor of safety']`,
`prerequisites: ['md-fillet-butt-welds']`,
`sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-weld-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md4.py 81/81 — write EXACTLY)
- Open INSIDE the child's world (a two-handle pot held by ONE handle: the
  handle near the load barely strains; the far handle is twisted hardest —
  distance turns force into twist) BEFORE any formal term; name-and-gloss at
  first use; the formal definition callout carries the 'In five-year-old
  words: ...' gloss; warm coach voice.
- The bracket problem named: a load P applied OFF the weld group's centroid
  splits into (1) the direct shear, shared evenly, and (2) the TWIST — the
  moment M = P*e that rotates the group. OUR group: two vertical fillets,
  each L = 120 mm, separated b = 100 mm; weld h = 6 mm -> throat
  t = 0.707*6 = 4.242 mm EXACT; weld area A = 2*L*t = 1,018.08 mm squared
  EXACT. Load P = 24,000 N at eccentricity e = 150 mm.
- Direct shear: tau' = P/A = 24,000/1,018.08 = 23.573786 N/mm squared —
  same everywhere in the group, pointing down.
- THE LINE METHOD (welds priced as lines of unit thickness — the honest shop
  method): the group's polar moment about the centroid J = L*b^2/2 + L^3/6 =
  120*100^2/2 + 120^3/6 = 600,000 + 288,000 = 888,000 EXACT (mm cubed, line
  units). The farthest point r_max = sqrt((b/2)^2 + (L/2)^2) = sqrt(6100) =
  78.102497 mm (the TOP corner of either weld).
- M = P*e = 24,000*150 = 3,600,000 N.mm EXACT. The twist shear at r_max:
  tau'' = M*r_max/(J*t) = 74.642089 N/mm squared — pointing PERPENDICULAR to
  the weld (horizontal at the top point).
- THE COMPOSITION LAW: tau' is vertical, tau'' is horizontal at the worst
  point — perpendicular vectors compose by the square root:
  tau_max = sqrt(tau'^2 + tau''^2) = 78.276209 N/mm squared.
- The margin: tau_allow = 96 MPa declared -> n = 96/78.276209 = 1.226426 —
  SAFE but thin (the honest verdict: legal, uncomfortable).
- THE SIZE WALK (the fix): grow h from 6 to 10 mm -> throat 0.707*10 =
  7.07 mm EXACT; both shears scale 1/t: tau'' = 44.785254, tau' = 14.144272;
  tau_max = 46.965725; n = 96/46.965725 = 2.044044 — the weld-size lever
  priced exactly.
- THE LOAD WALK: at h = 6 the group carries tau_allow = 96 exactly at
  P = 29,434.230747 N (the linear scaling law: stress grows with P, the
  margin trades place for size).
- The honesty note: the line method is the classical treatment; codes also
  price weld groups in torsion and bending section-by-section (named, not
  reproduced); the rivet-group parallel (eccentrically loaded rivet joints)
  shares the census shape — named, one line.
- Born ELI5 per the master plan; the Cengage staircase in every exercise;
  the chapter close beats: 4.1 stretched the bolt, 4.2 counted the rivet's
  three ways to lose, 4.3 priced the throat, 4.4 twists the group — the
  joint family whole: removable, drilled-out, melted, and the off-center
  case that makes designers think twice.

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdPS1, mdPS2); >= 6 body figures (mdPF1..mdPF6) in the c802 design
system — the bracket with its eccentric load, the group plan with centroid
and r_max, the direct vs twist shear vector walk, the perpendicular
composition triangle, the size-walk bars, the load-walk line; aria-label on
every svg, fontSize >= 9.5, in-viewBox, labels on plates or haloed never on
strokes, NO `^` (unicode superscripts only), no `$`, no LaTeX commands inside
svg text; quiz 5 questions x 5 options with the seated key [4,2,1,0,1]
(answers EXACTLY in that order — option index, zero-based) and every explain
>= 60 chars; prereq chip md-fillet-butt-welds; the chapter-close summary
named above.
