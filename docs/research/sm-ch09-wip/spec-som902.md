# SPEC som902 — 9.2 "Slenderness: Buckling versus Crushing"
ENG RUN 33, strength-of-materials ch.9 (the FINAL chapter of the book). ONE
seat of a four-seat swarm; write ONE file:
`/home/z/my-project/lock-in/docs/research/sm-ch09-wip/part-som902.ts`
(Typescript, compile-clean against `src/data/library/types.ts`), then report
the file path + a content summary. Hard window: write EARLY, stage in order
(helpers + figures -> prose -> example/exercises/quiz); the file must ALWAYS
parse (the STAGED SEATS law).

## THE MODULE CONTRACT (verbatim pattern from the banked ch.8 seats)
```ts
import type { Block, Lesson } from '../../../src/data/library/types'
```
Helper FAMILY (seat-only names, family somQ): palette const
`c902 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }`, font `f902 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, seat-prefixed helpers `somQSvg/somQTxt/somQLine/somQRect/somQCirc/somQDot/somQPoly/somQArrow/somQBadge/somQPill/somQHalo` — copy the EXACT helper bodies from the banked pattern (Svg viewBox + role/aria; Txt anchor middle weight 600; Arrow polygon head; Badge r 11 panel + 10.5 dark digit; Pill width computed `Math.ceil(s.length*size*0.62+24)`; Halo paint-order white plate + dark ink). SIX body-figure builders `somQF1()..somQF6()`. Export:
```ts
export const lessonSom902: Lesson = { id: 'som-slenderness-buckling-versus-crushing', number: '9.2', title: 'Slenderness: Buckling versus Crushing', concepts: [7-9 chips], objectives: [4], prerequisites: ['som-euler-column-end-condition-census'], sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'], blocks: [...] }
```
BLOCK BUDGET: >= 4 heading, >= 19 para, 6 figure, 1 example (8 steps +
answer), 1 exercises (12, L1-L6 spread 3/3/2/2/1/1, >= 2 with solution
figures), 1 quiz (5 items, seated key). countLessonWords floor 6,000.

## THE LESSON'S TEACHING ARC
Last lesson priced the Euler loads; THIS lesson prices WHERE Euler is
allowed to speak. The radius of gyration r = sqrt(I/A) as the section's
own slenderness currency; lambda = Le/r; the Euler stress read
$\sigma_{cr} = \pi^2 E/\lambda^2$; the two honest transition slendernesses
— the yield-intersect $\pi\sqrt{E/\sigma_Y} = 88.8576588$ where the Euler
stress equals yield, and the PRACTICAL validity cap
$\pi\sqrt{2E/\sigma_Y} = 125.6637061$ (experiments cap elastic buckling
near half-yield — labeled as the practical convention); the Johnson
parabolic transition $\sigma_{cr} = \sigma_Y[1 - \lambda/(2\lambda_c)]$ on
the intermediate regime with its continuity read (both formulas meet at
125 MPa = 0.5 sigma_y at lambda_c); the crushing cap sigma_y·A = 6,000 kN
EXACT as the short-column limit; the secant formula's honest one-read for
eccentric loading (the amplification factor, the pi/2 singularity landing
exactly on Euler's load); Rankine NAMED (not priced) as the empirical
design family; the three-step recipe (calculate lambda and lambda_c,
compare, choose Euler or Johnson); the both-conventions honesty on the
carried 4 m weak-axis column (above the yield-intersect, just below the
strict practical cap — both reads quoted).

## THE PINNED NUMBERS (engine scripts/pin_check_sm9.py 43/43 GREEN —
quote EXACTLY)
- r_z = 57.7350269 mm; r_y = 34.6410162 mm; lambda_z = 69.2820323;
  lambda_y = 115.4700538 (Le = L = 4 m).
- lambda_yield-intersect = pi*sqrt(E/sigma_y) = 88.8576588;
  lambda_c = pi*sqrt(2E/sigma_y) = 125.6637061.
- Euler stress reads: 411.2335153 MPa at lambda_z (INVALID > 250);
  148.0440660 MPa at lambda_y (valid < 250).
- Johnson reads: 181.0838881 MPa at lambda_z; 135.1398135 MPa at lambda_y;
  continuity at lambda_c: both = 125.0 MPa = 0.5 sigma_y EXACT.
- Crushing cap: sigma_y·A = 6,000 kN EXACT (A 24,000 mm², sigma_y 250).
- Euler-validity length levers: weak axis lambda_c·r_y = 4.3531185 m;
  strong axis lambda_c·r_z = 7.2551975 m.
- The secant one-read: e = 20 mm, c = 60 mm, ec/r² = 1.0 EXACT; at
  P = 1,000 kN: theta = 0.8333333 rad, sec(theta) = 1.4871829,
  sigma_max = (1000/24)(1 + sec) = 103.6326214 MPa; theta(Pcr) = pi/2
  EXACT; the RK4 two-roads M_max = 29,743.6582632 N·m.
- Weak-axis Euler Pcr 3,553.0575844 kN (sigma 148.0440660); the 2.7777778
  EI ratio identity.

## FIGURE PLAN (6 body figures, seat helpers, no overlap, DLD palette)
- somQF1 DECK: r as the section's currency — the WS2 section with both
  axes, the two r arrows (57.7350 vs 34.6410 mm), the A/I/r table.
- somQF2 DECK: the sigma_cr vs lambda curve drawn TO SCALE (Euler
  hyperbola branch), the 250 MPa yield line, the 125 MPa (0.5 sigma_y)
  line, the two transition slendernesses 88.8577 / 125.6637 marked.
- somQF3 DECK: the regime map — stocky / intermediate / slender bands with
  the crushing cap 6,000 kN, the Johnson parabola segment, the Euler
  branch, the carried column's two lambdas dropped onto their regimes.
- somQF4 DECK: the Johnson parabola anatomy — the continuity read at
  lambda_c (both 125 MPa), the two Johnson reads 181.0839 / 135.1398 MPa
  as badges.
- somQF5 DECK: the secant formula — the eccentric P on the column, the
  amplified deflection shape, the e/theta/sec anatomy with theta = 0.8333
  rad and the sigma_max 103.6326 MPa read, the pi/2 singularity note.
- somQF6 DECK: the three-step recipe as a flow (calculate -> compare ->
  choose) with the length levers 4.3531 / 7.2552 m and the carried
  column's honest both-conventions verdict strip.
Solution figures (>= 2): S1 the sigma_cr-lambda graph with the worked
exercise's lambda located; S2 the eccentric-column deflected shape with
the maximum-moment section marked.

## THE EXERCISE ROSTER (12, L1-L6 3/3/2/2/1/1; every answer rides the
pins) — sketch: L1 x3 (r/lambda concept reads); L2 x3 (lambda and regime
computations on the carried column); L3 x2 (Euler vs Johnson choice at the
two lambdas); L4 x2 (the 6,000 kN crushing cap; the length levers); L5 x1
(the secant read 103.6326 MPa); L6 x1 (the both-conventions synthesis).

## THE QUIZ (5 items, seated key [3,2,0,0,1] EXACTLY — answer indices
3, 0, 4, 1, 2 in order? NO — the key is [3,2,0,0,1]: item answers are
3, 2, 0, 0, 1 in order). Every distractor a real misconception; explains
name the trap; >= 60 chars.
Suggested skeletons: (1) what r measures [idx 3]; (2) the lambda_y read
[ans 2]; (3) which formula governs at lambda 69.28 [idx 0]; (4) the
crushing load [idx 0]; (5) the secant's singularity [idx 1].

## LAWS (absolute)
- CARET LAW: no ASCII ^; Unicode superscripts (m², mm⁴, λ², 10⁻³) or $...$
  KaTeX; SVG text likewise.
- SVG-TEXT ESCAPING for & and <.
- AMENDMENT-16: badges >= 10.5 dark-on-light; pill width computed; the
  Halo helper the only sanctioned halo; no white-on-white.
- DLD PALETTE ONLY (c902); no retired hexes; no lone backslashes; no
  undefined/NaN literals.
- STUDY-NEVER-REPRODUCE: all our own; the references informed concepts only
  (the Purdue notes' conventions and the LibreTexts/NPTEL/Gere/Beer arcs
  are concept sources, never text).
- Word floor 6,000; figures 6 body + 2 solution; prereq
  `som-euler-column-end-condition-census`; id
  `som-slenderness-buckling-versus-crushing`.
- Every figure prose-referenced; captions accurate.
