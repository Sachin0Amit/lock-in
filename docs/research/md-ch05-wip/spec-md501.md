# SPEC md501 — seat 5.1 'The Shaft Design Equation' (machine-design ch.5, ENG RUN 59)

## Output contract
File: `docs/research/md-ch05-wip/part-md501.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M21, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdQ` (palette `c812`, font `f812`; copy the helper PATTERN
from `docs/research/md-ch04-wip/part-md401.ts` — the mdM family lines ~24-77 —
renamed mdQ*: the Svg/Txt/Halo/Line/Circ/Dot/Arrow/Poly/Rect/Pill helpers with
`c812 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#15803d', panel: '#e8ece7', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }`,
`f812 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`;
no template literals, no `$` anywhere; the dot helper uses `cy=` for centers),
body figures F1..F6 as local functions (mdQF1..mdQF6), then
`export const lessonMd501: Lesson = { ... }` and
`export default lessonMd501`.
Lesson: `id: 'md-shaft-design-equation'`, `number: '5.1'`,
`title: 'The Shaft Design Equation'`,
`concepts: ['shaft design', 'combined bending and torsion', 'distortion energy', 'DE-Goodman', 'ASME elliptic', 'shock and fatigue factors', 'size factor iteration', 'critical speed']`,
`prerequisites: ['md-eccentric-weld-groups']`,
`sources: ['eng-md-ch5-shigley-shafts', 'eng-md-ch5-childs-shafts', 'eng-md-ch5-khurmi-shafts', 'eng-md-ch5-gate-lines']`.

## The pins (scripts/pin_check_md5.py 92/92 — write EXACTLY)
- Open INSIDE the child's world (a rolling pin held between two hands while
  you twist it AND bend it at once — two hidden squeezes at every point of
  the wood, and the wood reports the WORST one) BEFORE any formal term;
  home-first analogies; name-and-gloss at every term's first use; the formal
  definition callout carries the 'In five-year-old words: ...' gloss inside
  it; warm coach voice.
- Chapter-arc beats: ch.3 taught stresses to survive; ch.4 taught joints; ch.5
  turns to the shaft — the rotating spine every element sits on, and the first
  lesson prices the whole spine with ONE equation.
- OUR countershaft register: alternating bending M_a = 300,000 N·mm (a
  rotating shaft sees bending FULLY REVERSED — name why: the grain on top
  becomes the grain on the bottom every half turn) and steady torque
  T_m = 200,000 N·mm (power flows one way). Axial neglected (small).
- Steel: S_ut = 700 MPa, S_y = 0.8*700 = 560 MPa EXACT; Se' = 0.5*700 =
  350 MPa EXACT; ka = 4.51*700^-0.265 = 0.794741 (the machined-surface
  register of ch.3, same alphabet); ke = 0.897 (90 percent reliability);
  kc = 1 bending. Kf = 1.5 / Kfs = 1.4 DECLARED (the shoulder/keyway
  concentration priced; the end-milled keyway band Kt 2.0-2.14 with q ~0.75
  is named here and priced in 5.2). Design factor n_f = 2 declared.
- The two stress engines on one element: sigma_a = 32*Kf*M_a/(pi*d^3) and
  tau_m = 16*Kfs*T_m/(pi*d^3). Combined by distortion energy:
  sigma_a' = 16*A/(pi*d^3) with A = sqrt(4*(Kf*M_a)^2 + 3*(Kfs*T_a)^2) —
  OUR A = 2*Kf*M_a = 900,000 EXACT (T_a = 0); sigma_m' = 16*B/(pi*d^3) with
  B = sqrt(4*(Kf*M_m)^2 + 3*(Kfs*T_m)^2) = sqrt(3)*Kfs*T_m = 484,974.226119.
- The FOUR design loci, diameter form (each derived from ch.3's locus by
  substituting the shaft stress forms): DE-Goodman
  d^3 = (16*n_f/pi)*(A/Se + B/S_ut); DE-ASME-elliptic
  d^3 = (16*n_f/pi)*sqrt((A/Se)^2 + (B/S_y)^2); DE-Soderberg same as Goodman
  with S_y; DE-Gerber the permissive parabola (the load-line quadratic —
  name it, do not ship its diameter form on OUR register).
- THE ITERATION WALK (the honest size-factor loop — kb depends on d, the
  answer): guess kb0 = 0.85 -> Se1 = 350*0.794741*0.85*0.897 = 212.082568 ->
  d1 DE-Goodman = 36.909512 and d1 DE-ASME-elliptic = 35.334530 — GOODMAN
  GOVERNS (36.91 > 35.33): the straight line adds the two ratios LINEARLY
  while the ellipse takes the quadrature, so the line punishes harder even
  though the ellipse borrows the SMALLER yield strength for the mean term.
  Re-iterate: kb1 = 1.24*36.909512^-0.107 = 0.842826 -> Se2 = 210.292574 ->
  d2 = 36.999319; kb2 = 0.842607 -> Se3 = 210.237898 -> d3 = 37.002079 —
  drift below 0.001 percent, CONVERGED (ASME at the same Se: 35.433483).
- THE LADDER: round UP to 40 mm (OUR shop ladder 32/36/40/45/50/56 — never
  down). At 40: kb = 0.835605, Se = 208.491001, shipped margin
  n = 2.508481 >= n_f ✓. The margin walk at 40 mm: sigma_a = 71.619724,
  tau_m = 22.281692, sigma_m(vm) = 38.593023, sigma'_max = 96.864999,
  n_y = 560/96.864999 = 5.781242; the quick-conservative check
  sigma_a + sigma_m = 110.212747 -> n 5.081082, always >= the honest value
  (that is its ONLY job: a floor you can compute in your head).
- Engine-truth honesty note (never shipped as numbers): the four loci were
  cross-validated against a corroborated university walk at the notes' own
  rounding — the ENGINE reproduces 1.62/1.86/1.87/1.55 for Goodman/Gerber/
  elliptic/Soderberg. Name the cross-check in prose as 'the formulas were
  race-tested against a published worked walk' WITHOUT quoting its numbers.
- The close: deflection and CRITICAL SPEED — stiffness is a second gate the
  strength equation never sees; a long skinny shaft that passes strength can
  still whirl (cross-reference OUR theory-of-machines lesson
  tom-critical-speed-whirling by name); the coupling mass added in 5.3 lowers
  the first critical speed — the chapter's thread.
- Born ELI5 per the master plan; the Cengage staircase in every exercise.

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdQS1, mdQS2); >= 6 body figures (mdQF1..mdQF6) in the c812 design
system — the power-path layout of OUR countershaft, the two moments on one
element (bending window + torque band), the DE map of the four loci, the
iteration ladder (kb/d converging), the ladder round-UP walk, the
sigma_a/tau_m margin panel; aria-label on every svg, fontSize >= 9.5,
in-viewBox, labels on plates or haloed never on strokes, NO `^` (unicode
superscripts only — d³, mm², 10⁻³ fine as unicode), no `$`, no LaTeX
commands inside svg text; quiz 5 questions x 5 options with the seated key
[2,1,3,4,1] (answers EXACTLY in that order — option index, zero-based) and
every explain >= 60 chars; prereq chip md-eccentric-weld-groups.
