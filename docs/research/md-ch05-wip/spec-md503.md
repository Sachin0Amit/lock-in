# SPEC md503 — seat 5.3 'Couplings and Their Honest Flexibility' (machine-design ch.5, ENG RUN 59)

## Output contract
File: `docs/research/md-ch05-wip/part-md503.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M23, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdS` (palette `c832`, font `f832`; copy the helper PATTERN
from `docs/research/md-ch04-wip/part-md401.ts` — the mdM family lines ~24-77 —
renamed mdS*: the Svg/Txt/Halo/Line/Circ/Dot/Arrow/Poly/Rect/Pill helpers with
`c832 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#166534', panel: '#e9ede8', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }`,
`f832 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`;
no template literals, no `$` anywhere; the dot helper uses `cy=` for centers),
body figures F1..F6 as local functions (mdSF1..mdSF6), then
`export const lessonMd503: Lesson = { ... }` and
`export default lessonMd503`.
Lesson: `id: 'md-couplings-flexibility'`, `number: '5.3'`,
`title: 'Couplings and Their Honest Flexibility'`,
`concepts: ['shaft couplings', 'muff coupling', 'flange coupling', 'bolt circle share', 'bushed-pin flexible coupling', 'misalignment', 'rubber bush wear', 'critical speed']`,
`prerequisites: ['md-keys-splines-priced']`,
`sources: ['eng-md-ch5-shigley-shafts', 'eng-md-ch5-childs-shafts', 'eng-md-ch5-khurmi-shafts', 'eng-md-ch5-gate-lines']`.

## The pins (scripts/pin_check_md5.py 92/92 — write EXACTLY)
- Open INSIDE the child's world (two garden hoses joined by a connector: the
  connector must line the flows up PERFECTLY or it leaks — and the expensive
  connector with the rubber ring forgives a small kink) BEFORE any formal
  term; home-first analogies; name-and-gloss at first use; the formal
  definition callout carries the 'In five-year-old words: ...' gloss inside
  it; warm coach voice.
- Chapter-arc beats: 5.1 sized the spine, 5.2 priced the grip; 5.3 joins two
  spines — and the honest engineering is ADMITTING what each coupling family
  forgives and what it demands.
- THE MISALIGNMENT TAXONOMY (name-and-gloss, the coupling's whole dictionary):
  ANGULAR (the two axes cross at an angle), PARALLEL (offset, axes stay
  parallel), AXIAL (end float along the line). Declared OUR tolerances: the
  rigid families demand <= 0.05 mm parallel and <= 0.05 degrees angular;
  the flexible family forgives <= 0.5 degrees, <= 1 mm parallel and +/- 3 mm
  axial float (declared OUR shop register, not a code table).
- THE FLANGE COUPLING (protected type, OUR register on the 40-mm pair at
  T = 200,000 N·mm — the SAME torque thread of the chapter): 4 bolts, shank
  d_b = 12, on the bolt circle D1 = 3d = 120; hub 2d = 80, flange t_f = 0.5d
  = 20. THE SHARE: F per bolt = 2T/(n*D1) = 2*200,000/(4*120) = 833.333 N
  (the torque arm is the bolt-circle RADIUS 60: name why 2T lands on the
  circle). Bolt shear: A = pi/4*144 = 113.097 mm², tau = 7.368284 MPa vs
  40 declared: n = 5.428672. THE FLANGE SHEARS AT THE HUB JUNCTION:
  tau = 2T/(pi*d_h^2*t_f) = 400,000/(pi*6400*20) = 0.994718 MPa vs 25
  declared (cast-iron band): n = 25.132741 — the flange is CHUNK BY DESIGN
  (cast iron is cheap in compression and the flange's job is stiffness, not
  strength). The key inside the hub carries the working torque (5.2's key
  reappears — say the continuity).
- THE MUFF (SLEEVE) COUPLING: D = 2d = 80, L = 3.5d = 140: body shear =
  2T/(pi*D^2*L) = 0.142103 MPa — a number SO small it teaches: the sleeve is
  chunk steel and the KEY inside is the working element; the muff's real
  weaknesses are alignment and the single long key slot.
- THE BUSHED-PIN FLEXIBLE COUPLING (same 4 pins, same 833.333 N share):
  each pin projects through the flange with a RUBBER BUSH; declared arm 30
  mm (flange 20 + gap + half-bush): M_pin = 833.333*30 = 25,000 N·mm EXACT;
  pin bending sigma = 32*M/(pi*16^3) = 62.169900 MPa vs 80 declared:
  n = 1.286796; the required pin at 80 MPa: d = (32*M/(pi*80))^(1/3) =
  14.710137 -> the shipped M16 clears it. THE BUSH: projected bearing area
  16 x 28 = 448 mm²: p = 833.333/448 = 1.860119 MPa vs 2.0 declared:
  n = 1.0752 — **THE BUSH GOVERNS**. The payoff sentence of the whole seat:
  flexibility is paid in rubber — the coupling is DESIGNED so the cheap
  wear item (the bush) is its weakest link, not the shaft, not the bolts;
  swap the bush at service, keep the machine.
- The close: the coupling's mass mid-span LOWERS the first critical speed of
  the shaft line (cross-reference md-shaft-design-equation's stiffness gate
  and the library's tom-critical-speed-whirling by name) — the honest
  flexibility buys forgiveness at the price of a slower whirl.
- Born ELI5 per the master plan; the Cengage staircase in every exercise.

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdSS1, mdSS2); >= 6 body figures (mdSF1..mdSF6) in the c832 design
system — the misalignment taxonomy (three arrows), the coupling family map,
the flange-coupling anatomy with the bolt circle, the bolt-share walk
(2T/(n*D1) with the radius arm), the bushed-pin anatomy (pin + rubber bush
+ the bending arm), the flexibility ledger (what each family forgives vs
demands); aria-label on every svg, fontSize >= 9.5, in-viewBox, labels on
plates or haloed never on strokes, NO `^` (unicode superscripts only — mm²,
degrees fine as unicode), no `$`, no LaTeX commands inside svg text; quiz 5
questions x 5 options with the seated key [3,3,4,1,0] (answers EXACTLY in
that order — option index, zero-based) and every explain >= 60 chars; prereq
chip md-keys-splines-priced.
