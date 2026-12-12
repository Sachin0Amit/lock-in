# SPEC seat D — mod-the-curves-read (Modern Physics ch.1 'The Quantum Crisis', lesson 1.4)

EXAM-GAP LANE RUN 8, rotation slot 9 (physics/modern-physics). Pin register (GREEN 143/143):
docs/research/mod-ch01-wip/pin_check_mod1.py
LAW: ENGINE WINS OVER PROSE. You may not cite any number the pin register has not verified. Read it first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/mod-ch01-wip/part-mod1D.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonMod1D: Lesson`
2. ENGINE: /home/z/my-project/docs/research/mod-ch01-wip/v-mod1D.ts
   - imports countLessonWords + { lessonMod1D as lesson } from './part-mod1D'
   - ENGINE recomputes EVERY pinned number (E01..E25+), PINS audits the part (P01..P20+)
   - final line prints exactly `mod1D TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/mod-ch01-wip/v-mod1D.ts

## STAGED SAVES (mandatory). Skeleton first, then figures -> prose -> quiz -> exercises -> engine, engine each stage.

## Lesson identity
- id: 'mod-the-curves-read'; number: '1.4'; title: 'The Curves Read'
- prerequisites: ['mod-the-radiation-laws', 'mod-the-classical-failure']
- concepts (5-8): Planck isotherm, spectral peak, the short-wavelength wall, the long-wavelength tail, T^4 area vs T^5 peak,
  Kirchhoff's universality, the crisis resolved
- objectives: exactly 5
- sources: ['codata-2018', 'ipho-syllabus', 'ap-physics-2-ced']
- NO 'words' field

## THE VOICE: same Cengage law. Exam corner: JEE Main 2026 physics (blackbody conceptuals, Wien/Stefan applications),
NEET, AP Physics 2 Unit 7, IPhO style.

## Numbers you MUST use (from the pin register — no others)
- c2 = hc/k = 1.438776877e-2 m K (the second radiation constant, used at every x = c2/(lambda T) read).
- u_lambda(lambda,T) = 8 pi h c/lambda^5/(e^{c2/(lambda T)} - 1) isotherm table at lambda = 500 nm:
  3000 K -> 1.09096e4 J/m^4; 4000 K -> 1.20096e5 J/m^4; 5778 K -> 1.10559e6 J/m^4.
- Peak heights grow as T^5: doubling T multiplies u_max by 32 exactly (verified numerically from the Planck curve itself).
- u_max(5778 K) = 1.10561e6 J/m^4 at lambda_max = 501.5 nm.
- The short-lambda wall at (3000 K, 300 nm): x = 15.986410, e^x = 8.79e6 (the suppression factor).
- The long-lambda tail: exact/RJ ratio at (30 um, 3000 K) = 0.92200 (the -1/2 expansion term made visible).
- The area law: integral of u_lambda over lambda = a T^4 (numerically verified on the curve; the T^4 area vs T^5 peak
  reconciliation = the curve narrows as 1/T).
- Room-temperature census: lambda_max(300 K) = 9.65924 um; two 300 K walls trade 459.3 W/m^2 each way (net zero).
- The universal peak: x at (1.06322 mm, 2.72548 K) = 4.9651 = x_lambda (every body peaks at the SAME dimensionless x);
  x at (500 nm, 5778 K) = 4.980190 (near-peak).
- Historical close: Ehrenfest 1911 named the catastrophe; Einstein 1905 (photons) and 1907 (specific heats) as the next
  confirmations — named as ch.2's doorway (Photons and the Photoelectric Effect, planned); Kirchhoff's universality claim.
  All in our own words.

## Figures (>= 4 body; builders mod1DFig1..N; SAME slate census + SVG laws — const c1D, f1D, mod1DTxt)
  Fig1 The isotherm family — Planck curves at 3000/4000/5778 K on one axes (log-ish y acceptable), peaks marked, the
       peak-trace curve drawn through them.
  Fig2 The wall and the tail — one 3000 K isotherm with the x = 15.986410 wall at 300 nm and the 0.92200 RJ-tail ratio
       at 30 um both annotated.
  Fig3 The T^4-area vs T^5-peak census — two isotherms (3000 vs 6000 K) with the 32x peak arrow and the 16x area arrow,
       the narrowing width marked.
  Fig4 The universal peak line — lambda_max T = b read off the family (the peak trace is the hyperbola), the CMB point
       (1.06322 mm, 2.72548 K) marked in the same frame.
Solution figures (>= 3): the wall-tail panel for L3Q1/L2Q3, the 32x/16x panel for L2Q2/L6Q1, the CMB-universal-peak panel
for L4Q2. Drawn values from each solution's own numbers.

## Quiz — 5 items x 5 options; pinned key [1,4,3,0,2]: Q1 (1) reading an isotherm; Q2 (4) the T^5 peak law;
Q3 (3) the wall's exponential cause; Q4 (0) the tail regime; Q5 (2) the universal peak. explain > 40 chars.

## Exercises (census 2/3/3/3/2/2 = 15, steps arrays, terminal answers)
Pinned answers: L2Q1 u_lambda(500 nm,3000 K) = 1.09096e4 J/m^4; L2Q2 the 32x peak; L3Q1 exact/RJ = 0.92200;
L3Q3 room peak 9.65924 um; L4Q1 459.3 W/m^2 wall trade; L4Q2 the CMB peak at x = 4.9651; L4Q3 x(500 nm,5778) = 4.980190;
L6Q1 the narrowing-width reconciliation. >= 3 solution figures.

## Formula cards: u_\lambda(\lambda,T) = 8\pi h c/\lambda^5 \cdot 1/(e^{hc/\lambda kT}-1); u_{max} \propto T^5;
\int u_\lambda d\lambda = aT^4; x_{peak} = 4.9651.

## Word floor: >= 6000 counted words (target 6,100-6,800).
