# SPEC som904 — 9.4 "Strain Energy and Impact Loading"
ENG RUN 33, strength-of-materials ch.9 (the FINAL chapter of the book — this
lesson CLOSES THE BOOK). ONE seat of a four-seat swarm; write ONE file:
`/home/z/my-project/lock-in/docs/research/sm-ch09-wip/part-som904.ts`
(Typescript, compile-clean against `src/data/library/types.ts`), then report
the file path + a content summary. Hard window: write EARLY, stage in order;
the file must ALWAYS parse (the STAGED SEATS law).

## THE MODULE CONTRACT (verbatim pattern from the banked ch.8 seats)
```ts
import type { Block, Lesson } from '../../../src/data/library/types'
```
Helper FAMILY (seat-only names, family somS): palette const
`c904 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }`, font `f904 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, seat-prefixed helpers `somSSvg/somSTxt/somSLine/somSRect/somSCirc/somSDot/somSPoly/somSArrow/somSBadge/somSPill/somSHalo` — copy the EXACT helper bodies from the banked pattern (Svg viewBox + role/aria; Txt anchor middle weight 600; Arrow polygon head; Badge r 11 panel + 10.5 dark digit; Pill width computed `Math.ceil(s.length*size*0.62+24)`; Halo paint-order white plate + dark ink). SIX body-figure builders `somSF1()..somSF6()`. Export:
```ts
export const lessonSom904: Lesson = { id: 'som-strain-energy-and-impact-loading', number: '9.4', title: 'Strain Energy and Impact Loading', concepts: [7-9 chips], objectives: [4], prerequisites: ['som-castiglianos-theorem'], sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'], blocks: [...] }
```
BLOCK BUDGET: >= 4 heading, >= 19 para, 6 figure, 1 example (8 steps +
answer), 1 exercises (12, L1-L6 spread 3/3/2/2/1/1, >= 2 with solution
figures), 1 quiz (5 items, seated key). countLessonWords floor 6,000.

## THE LESSON'S TEACHING ARC
The energy ledger closes the book. The member family: axial
$U = P^2L/(2AE)$, bending $U = \int M^2/(2EI)\,dx$ (9.3's own integral),
shear $U_s = f_s\int V^2/(2GA)\,dx$ with the rectangle's f_s = 6/5 — and
the honest shear read (0.312% of bending on the carried specimen:
negligible in slender members, named as a law with its number). Resilience:
the modulus of resilience u_r = sigma_y²/(2E) = 0.15625 N/mm², the yield
bank of the carried bar 15 kJ EXACT, toughness named as the whole-diagram
area beyond yield. Then IMPACT: the falling weight, the static deflection
delta_st, the impact factor IF = 1 + sqrt(1 + 2h/delta_st), the amplified
stress and deflection reads, the energy-conservation identity that checks
every IF computation, the sudden-load limit IF = 2, and the stiffness
tension (a stiffer bar takes MORE punishment per drop). The book-closing
paragraph: the shelf's second book ends where its energy story began.

## THE PINNED NUMBERS (engine scripts/pin_check_sm9.py 43/43 GREEN —
quote EXACTLY)
- The carried bar: WS2 rectangle (A 24,000 mm², L 4 m), E 200 GPa,
  sigma_y 250 MPa, G 76923.0769 MPa.
- Axial: U = P²L/(2AE) = 2.4 kJ at sigma = 100 MPa (P = 2,400 kN).
- u_r = sigma_y²/(2E) = 0.15625 N/mm² EXACT; the yield bank u_r·V =
  15 kJ EXACT (V = 9.6e7 mm³).
- Bending: U = 20P²/(3EI) = 15 J at P = 6 kN (9.3's integral, consistent).
- Shear: U_s = f_s·integral V²/(2GA) dx, f_s = 6/5 = 1.2: 4.68e-5 kN·m =
  0.0468 J = 0.312% of bending — the honest negligible read.
- Impact (W = 10 kN, h = 50 mm): delta_st = WL/(AE) = 0.0083333 mm;
  sigma_st = 0.4166667 MPa; U_st = W·delta_st/2 = 41.6666667 N·mm (two
  roads: W²L/(2AE) identical); IF = 1 + sqrt(1 + 2h/delta_st) =
  110.5490758 (2h/delta_st = 12,000 EXACT); sigma_max = 46.0621149 MPa;
  delta_max = 0.9212423 mm; the energy identity W(h + delta_max) =
  sigma_max²·V/(2E) = 509,212.42298 N·mm both roads.
- The h-lever: IF(h = 0) = 2 EXACT (sudden); IF(h = 0.5 mm) = 12 EXACT
  (sqrt(121) + 1) — the quasi-sudden clean read.
- Torsion named symbolically: U_t = T²L/(2GJ) (the ch.4 register's G).

## FIGURE PLAN (6 body figures, seat helpers, no overlap, DLD palette)
- somSF1 DECK: the energy family — three panels (axial bar, bent beam,
  sheared block) each with its formula and the carried read (2.4 kJ /
  15 J / 0.0468 J), the 0.312% verdict pill.
- somSF2 DECK: the resilience deck — the sigma-epsilon line with the
  0.15625 N/mm² triangle shaded, the yield bank 15 kJ as the bar's whole
  volume read, toughness named beyond yield.
- somSF3 DECK: the impact anatomy — the weight W at height h above the
  bar, delta_st and delta_max drawn to a stated exaggeration, the IF
  ladder.
- somSF4 DECK: the IF curve — IF vs 2h/delta_st (the sqrt shape), the
  three marked reads: h = 0 -> 2 EXACT, h = 0.5 mm -> 12 EXACT, h = 50 mm
  -> 110.5490758; the h -> infinity asymptote note.
- somSF5 DECK: the energy conservation check — the falling block's
  potential bookkeeping W(h + delta_max) = 509,212.42298 N·mm vs the
  stored sigma_max²V/(2E), both-roads equal pills.
- somSF6 DECK: the book-close deck — the stiffness tension (the stiffer
  bar's bigger IF) and the whole-chapter energy map (9.3's U integral ->
  9.4's family -> impact), the som book-closing strip.
Solution figures (>= 2): S1 the IF worked-exercise ladder (the given W/h
to sigma_max walk); S2 the delta_st geometry for the axial exercise.

## THE EXERCISE ROSTER (12, L1-L6 3/3/2/2/1/1; every answer rides the
pins) — sketch: L1 x3 (energy concept reads); L2 x3 (axial U reads: 2.4
kJ at 2,400 kN; the P² doubling law -> 4x; the yield bank 15 kJ); L3 x2
(delta_st and sigma_st reads); L4 x2 (IF computations 110.5490758 and the
h = 0.5 mm EXACT 12); L5 x1 (sigma_max 46.0621149 + the energy identity);
L6 x1 (the book-close synthesis: why energy prices what force only
names).

## THE QUIZ (5 items, seated key [0,3,1,4,4] EXACTLY — answer indices
0, 3, 1, 4, 4 in order). Every distractor a real misconception (U ~ P not
P²; IF = h/delta_st without the +1; the sudden-load IF = 1 slip; shear
energy dominating); explains >= 60 chars.
Suggested skeletons: (1) the axial U law [idx 0]; (2) the modulus of
resilience read [idx 3]; (3) the sudden-load IF [idx 1]; (4) the impact
sigma_max read [idx 4]; (5) the shear-energy verdict [idx 4].

## LAWS (absolute)
- CARET LAW: no ASCII ^; Unicode superscripts (mm², P², 10⁻³, kJ) or
  $...$ KaTeX; SVG text likewise.
- SVG-TEXT ESCAPING for & and <.
- AMENDMENT-16: badges >= 10.5 dark-on-light; pill width computed; Halo
  the only sanctioned halo; no white-on-white self-halo.
- DLD PALETTE ONLY (c904); no retired hexes; no lone backslashes; no
  undefined/NaN literals.
- STUDY-NEVER-REPRODUCE: all our own; NPTEL lec 39 (strain energy) +
  Beer 7e ch.11 arc + Gere 9e energy arc — concepts only, never text.
- Word floor 6,000; figures 6 body + 2 solution; prereq
  `som-castiglianos-theorem`; id `som-strain-energy-and-impact-loading`.
- Every figure prose-referenced; captions accurate.
