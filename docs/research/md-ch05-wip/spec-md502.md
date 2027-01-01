# SPEC md502 — seat 5.2 'Keys and Splines Priced' (machine-design ch.5, ENG RUN 59)

## Output contract
File: `docs/research/md-ch05-wip/part-md502.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M22, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdR` (palette `c822`, font `f822`; copy the helper PATTERN
from `docs/research/md-ch04-wip/part-md401.ts` — the mdM family lines ~24-77 —
renamed mdR*: the Svg/Txt/Halo/Line/Circ/Dot/Arrow/Poly/Rect/Pill helpers with
`c822 = { ink: '#1f2937', mid: '#6b7280', teal: '#115e59', tealInk: '#1c4d48', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#166534', panel: '#e7ebe6', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }`,
`f822 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`;
no template literals, no `$` anywhere; the dot helper uses `cy=` for centers),
body figures F1..F6 as local functions (mdRF1..mdRF6), then
`export const lessonMd502: Lesson = { ... }` and
`export default lessonMd502`.
Lesson: `id: 'md-keys-splines-priced'`, `number: '5.2'`,
`title: 'Keys and Splines Priced'`,
`concepts: ['keys', 'square key', 'flat key', 'keyway stress concentration', 'shear and bearing pricing', 'splines', 'torque capacity', 'axial slide']`,
`prerequisites: ['md-shaft-design-equation']`,
`sources: ['eng-md-ch5-shigley-shafts', 'eng-md-ch5-childs-shafts', 'eng-md-ch5-khurmi-shafts', 'eng-md-ch5-gate-lines']`.

## The pins (scripts/pin_check_md5.py 92/92 — write EXACTLY)
- Open INSIDE the child's world (a stick of chalk in a chalk-holder: the
  little screw is a key — twist the chalk and ask WHO breaks first, the chalk
  or the holder's grip) BEFORE any formal term; home-first analogies;
  name-and-gloss at first use; the formal definition callout carries the
  'In five-year-old words: ...' gloss inside it; warm coach voice.
- Chapter-arc beats: 5.1 sized the shaft AROUND its keyway (Kf 1.5 was priced
  FOR the keyway: the end-milled keyway band Kt 2.0-2.14 with q ~0.75 gives
  Kf ~1.5 — say the cross-seat edge honestly); 5.2 prices the key itself and
  then the spline that shares the job.
- The SAME 40-mm shaft of 5.1 at the SAME T = 200,000 N·mm continues (the
  chapter thread): OUR square key 12x12x70 (the 12x12 band serves 38-44 mm
  shafts; L = 70 declared).
- THE SURFACE FORCE: F = 2T/d = 2*200,000/40 = 10,000 N EXACT — the key
  works at the shaft SURFACE, so the arm is the radius.
- Shear plane (the mid-height seam w x L): A_shear = 12*70 = 840 mm² EXACT;
  tau = F/A = 11.904762 MPa. Bearing face (the projected half-depth (t/2) x L
  against the hub): A_bearing = 6*70 = 420 mm² EXACT; sigma_b = 23.809524 MPa.
- Allowables declared (mild-steel key band): tau_allow = 60, sigma_b_allow =
  100. Margins: n_shear = 60/11.904762 = 5.04 EXACT; n_bearing = 100/23.809524
  = 4.2 EXACT — BEARING GOVERNS (the crushing face is always the smaller
  area: exactly HALF the shear's height).
- THE CAPACITY LADDER (the design read): T_shear = tau_allow*w*L*d/2 =
  60*12*70*20 = 1,008,000 N·mm = 1008 N·m; T_bearing =
  sigma_b_allow*(t/2)*L*d/2 = 100*6*70*20 = 840,000 N·mm = 840 N·m —
  governing; n = 840/200 = 4.2 EXACT, the same 4.2 read both ways.
- REQUIRED-LENGTH walk: L_shear = 2T/(tau_allow*w*d) = 13.888889 mm,
  L_bearing = 2T/(sigma_b_allow*(t/2)*d) = 16.666667 mm — bearing again;
  the shipped 70 mm clears both with room (the honest truth: keys are sized
  by the shaft's diameter band and hub length, and the arithmetic PROVES the
  margin instead of guessing it).
- THE FLAT-KEY PRICE: 12x8 flat on the same shaft: bearing face (t/2) = 4:
  capacity = 100*4*70*20 = 560,000 N·mm = 560 N·m — EXACTLY 2/3 of the
  square's 840 (the shallower face pays exactly the depth ratio); the flat
  buys a shallower shaft slot (less Kf penalty on a thin shaft).
- SPLINES: OUR 8-spline register (N = 8 straight-sided, effective height
  h = 4, effective length L_s = 60, mean radius r_m = 21, tau_allow = 15
  declared — splines ride lower: hardened, sliding, many faces):
  capacity = tau_allow*N*h*L_s*r_m = 15*8*4*60*21 = 604,800 N·mm = 604.8 N·m
  (0.72 of the key's 840 — the spline's faces are shallower); per-face force
  F_face = T/(N*r_m) = 1190.476 N over h*L_s = 240 mm²: tau_face = 4.960317,
  n = 3.024 EXACT. The two honest differences: a key concentrates on TWO
  faces and forbids axial motion; a spline shares over SIXTEEN faces and
  INVITES axial slide (the sliding gear's home).
- Born ELI5 per the master plan; the Cengage staircase in every exercise.

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdRS1, mdRS2); >= 6 body figures (mdRF1..mdRF6) in the c822 design
system — the shaft-key-hub anatomy, the two failure planes (shear seam vs
bearing face), the surface-force split at the radius, the margin bars vs the
two allowables, the capacity ladder (square/flat/spline), the key-vs-spline
face-share panel; aria-label on every svg, fontSize >= 9.5, in-viewBox,
labels on plates or haloed never on strokes, NO `^` (unicode superscripts
only — mm², N·mm fine as unicode), no `$`, no LaTeX commands inside svg
text; quiz 5 questions x 5 options with the seated key [4,2,0,0,3] (answers
EXACTLY in that order — option index, zero-based) and every explain >= 60
chars; prereq chip md-shaft-design-equation.
