# SPEC som901 — 9.1 "Euler's Column and the End-Condition Census"
ENG RUN 33, strength-of-materials ch.9 'Columns, Buckling and Energy Methods'
(the FINAL chapter of the book). You are ONE seat of a four-seat swarm; write
ONE file: `/home/z/my-project/lock-in/docs/research/sm-ch09-wip/part-som901.ts`
(Typescript, compile-clean against `src/data/library/types.ts`), then report
the file path + a content summary. Hard window: write the file EARLY — stage
the helpers + figures first, then the prose blocks, then example/exercises/
quiz; never hold everything in memory (the STAGED SEATS law: write-early-
often; if you cannot finish, ship what is complete — the file must ALWAYS
parse).

## THE MODULE CONTRACT (verbatim pattern from the banked ch.8 seats)
```ts
import type { Block, Lesson } from '../../../src/data/library/types'
```
Then: a helper FAMILY (seat-only names, family somP): palette const
`c901 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }`, font `f901 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, and seat-prefixed helpers `somPSvg/somPTxt/somPLine/somPRect/somPCirc/somPDot/somPPoly/somPArrow/somPBadge/somPPill/somPHalo` — copy the EXACT helper bodies from the banked pattern (Svg wraps viewBox + role/aria; Txt text-anchor middle, weight 600 default; Arrow with the polygon head; Badge = circle r 11 panel fill + 10.5 dark digit (amendment-16: badge digits >= 10.5 dark-on-light, the ring carries the color); Pill width COMPUTED `Math.ceil(s.length*size*0.62+24)`; Halo = paint-order stroke white plate behind dark ink). Then SIX body-figure builders `somPF1()..somPF6()` (each returns an SVG string, viewBox ~700x420 class), then the example/exercises/quiz, then:
```ts
export const lessonSom901: Lesson = { id: 'som-euler-column-end-condition-census', number: '9.1', title: 'Euler\u2019s Column and the End-Condition Census', concepts: [...7-9 chips], objectives: [4 strings], prerequisites: ['som-indeterminate-superposition'], sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'], blocks: [ ... ] }
```
BLOCK BUDGET: >= 4 `heading`, >= 19 `para`, 6 `figure`, 1 `example` (steps array 8 steps + answer), 1 `exercises` (12 exercises, levels L1-L6 spread 3/3/2/2/1/1, each with worked `solution` text and >= 2 of them carrying `figures` solution SVGs via the seat helpers), 1 `quiz` (5 items, seated key). countLessonWords floor 6,000.

## THE LESSON'S TEACHING ARC (against the reference ground)
The buckling instability BEFORE the formula: a rigid pin-ended strut with a
restoring stiffness that resists rotation — stable below the critical load,
neutrally then unstably above it (our own pin-and-wind teaching model, NO
text or figure reproduced from any source). Then the Euler column: the P·v
moment arm, the ODE $EI\,\frac{d^2v}{dx^2} + P\,v = 0$ (KaTeX), the general
sine solution, v(0) = v(L) = 0 forcing $\sin(L\sqrt{P/EI}) = 0$ and
$P_{cr} = \pi^2 E I / L^2$ (n = 1 lowest; n = 2, 3 the mode ladder). Then the
end-condition census on the carried WS2 column (L 4 m): the effective-length
idea (each end condition is a pinned-pinned column of a DIFFERENT length),
the four-factor table, the exact fixed-pinned root, the mode ladder, the
weak-axis reality (buckling takes the axis that gives the SMALLER Pcr), and
the honest bridge: the strong-axis reads exceed yield — Euler's elastic
assumption has a jurisdiction, priced next lesson.

## THE PINNED NUMBERS (engine scripts/pin_check_sm9.py 43/43 GREEN — quote
EXACTLY these, never re-derive by hand)
- Registers: E 200 GPa; sigma_y 250 MPa; WS2 rectangle b 120 x h 200;
  A 24,000 mm²; I_z 80.0e6 mm⁴ (strong) / I_y 28.8e6 mm⁴ (weak);
  EI_z 16,000 kN·m² / EI_y 5,760 kN·m²; column L = 4 m.
- Strong-axis census (EI_z): pinned-pinned Le 4 m Pcr 9,869.6044011 kN
  sigma_cr 411.2335167 MPa; fixed-free Le 8 m Pcr 2,467.4011003 kN
  sigma_cr 102.8083792 MPa; fixed-pinned Le 2.8 m Pcr 20,142.0497981 kN
  sigma_cr 839.2520749 MPa; fixed-fixed Le 2 m Pcr 39,478.4176044 kN
  sigma_cr 1644.9340668 MPa.
- The two-roads read: FD eigenvalue lands 9,869.6038938 kN vs the closed
  9,869.6044011 (rel 6e-9).
- The exact fixed-pinned root: tan(nL) = nL -> nL = 4.4934095;
  Le = 0.699156L = 2.7966226 m; Pcr_exact 20,190.7285564 kN (the 0.7L table
  read 20,142.0497981 is 0.24% conservative).
- Mode ladder: Pcr_2 = 39,478.4176044 kN (= 4 x), Pcr_3 = 88,826.4396098 kN
  (= 9 x).
- Weak-axis census (EI_y): pinned-pinned Pcr 3,553.0575844 kN sigma_cr
  148.0440660 MPa (VALID < 250); fixed-free 888.2643961 kN / 37.0110165 MPa;
  fixed-pinned 7,251.1379273 kN / 302.1307470 MPa; fixed-fixed
  14,212.2303376 kN / 592.1762641 MPa.
- The EI ratio identity: EI_z/EI_y = 2.7777778 = (200/120)² = (h/b)² EXACT.
- The honest bridge: strong-axis pinned sigma_cr 411.2335 MPa > sigma_y 250.
- The ch.8 ladder anchors (the specimen's own history, quoted when the
  carried beam register is recalled): EI v(2) = -40, EI v(3) = -46,
  EI v'(0) = -24 kN·m³.

## FIGURE PLAN (6 body figures, all seat helpers, no overlap at 390/1280,
amendment-16 badge/pill laws, dark-mode safe DLD palette only)
- somPF1 DECK: the instability model — deck A the straight strut + small
  tilt theta with the restoring couple, deck B the P-cr stability ladder
  (stable/unstable regimes), deck C the verdict strip. NO raster.
- somPF2 DECK: the Euler ODE earned — deck A the P·v moment arm on the
  deflected column, deck B the sine modes n = 1/2/3 drawn to scale (the
  deflected shapes), deck C the Pcr ladder n² x.
- somPF3 DECK: the end-condition census four-panel — pinned-pinned Le = L,
  fixed-free Le = 2L, fixed-pinned Le = 0.7L, fixed-fixed Le = 0.5L, each
  panel the column drawn + its Le arrow + its Pcr badge (badges >= 10.5,
  dark digits on light discs).
- somPF4 DECK: the strong-axis census ledger — the four Pcr reads as a
  horizontal bar ladder (9,869.6044 / 2,467.4011 / 20,142.0498 / 39,478.4176
  kN) with sigma_cr pills, the 6,000 kN crushing line drawn as the vertical
  cap, the honest INVALID marker on the reads beyond it.
- somPF5 DECK: the weak-axis reality — the WS2 section drawn (120 x 200)
  with both axes + r arrows, the two EI values, the both-axes verdict
  (buckle about the weak axis 3,553.0576 kN < 9,869.6044 kN).
- somPF6 DECK: the exact-root read — the tan(x) = x construction sketched
  (the root at 4.4934), the Le = 0.699156L read vs the 0.7L table read, the
  0.24% conservatism pill.
Solution figures (>= 2, inside the exercises block on the exercises that
need them): S1 the pinned-pinned sine-mode deflected shape with the
boundary conditions stamped; S2 the effective-length equivalence map (each
end condition = a pinned-pinned column of length Le).

## THE EXERCISE ROSTER (12, L1..L6 spread 3/3/2/2/1/1; EVERY answer and
explain rides the pinned numbers; solutions carry S1/S2 figures where they
aid) — sketch: L1 x3 concept/state reads (what buckles first, why the weak
axis, what Le means); L2 x3 census reads (Pcr for one end condition each;
use 2,467.4011 / 3,553.0576 / 888.2644 kN reads); L3 x2 sigma_cr reads
(411.2335 vs 250 invalid; 148.0440 valid); L4 x2 mode-ladder + exact-root
reads (Pcr_2 39,478.4176; the 0.699156L vs 0.7L); L5 x1 both-axes design
read (the 2.7777778 shape law); L6 x1 synthesis (why Euler has a
jurisdiction — forward to 9.2).

## THE QUIZ (5 items, seated key [1,0,4,1,3] EXACTLY — the answer indices
MUST be 1, 0, 4, 1, 3 in order; >= 4 distinct digits across the key holds
by construction; every distractor a real misconception, explains >= 60
chars naming the wrong-option trap).
Suggested item skeletons (reword freely, keep the key): (1) what the
effective length does [ans idx 1]; (2) the pinned-pinned Pcr read [idx 0];
(3) which axis governs when both ends are free pins [idx 4]; (4) the exact
fixed-pinned factor [idx 1]; (5) the honest read of sigma_cr 411 > 250
[idx 3].

## LAWS (absolute)
- CARET LAW: NO ASCII ^ anywhere; powers are Unicode superscripts (m², mm⁴,
  10⁻³, n², Le²) or $...$ KaTeX inside RichText; SVG text likewise.
- SVG-TEXT ESCAPING: ampersands/angle brackets escaped inside SVG strings.
- AMENDMENT-16 VISIBILITY: badges >= 10.5 dark-on-light; pill widths
  computed; no white-on-white self-halo; the Halo helper is the sanctioned
  exemption (dark ink + white plate).
- DLD PALETTE ONLY (the c901 set above); no retired hexes, no #2563eb as a
  fill for text, no lone backslashes in strings, no undefined/NaN.
- STUDY-NEVER-REPRODUCE: every sentence, figure, exercise and quiz item is
  OUR OWN — the references (Beer 7e ch.10 arc, Gere 9e ch.11 arc, NPTEL
  105103684 lecs 44-45, Purdue ME 323 topic 18, LibreTexts ch.15) informed
  concepts only. No quotation, no paraphrase-tracking, no book page pasted.
- Word floor 6,000 counted words; figure floor 6 body + 2 solution; prereq
  `som-indeterminate-superposition`; id `som-euler-column-end-condition-census`.
- Every figure referenced by surrounding prose; every solution figure
  captioned accurately.
