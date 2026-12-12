# SPEC seat B — mod-plancks-postulate (Modern Physics ch.1 'The Quantum Crisis', lesson 1.2)

EXAM-GAP LANE RUN 8, rotation slot 9 (physics/modern-physics). Pin register (GREEN 143/143):
docs/research/mod-ch01-wip/pin_check_mod1.py
LAW: ENGINE WINS OVER PROSE. You may not cite any number the pin register has not verified. Read it first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/mod-ch01-wip/part-mod1B.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonMod1B: Lesson`
2. ENGINE: /home/z/my-project/docs/research/mod-ch01-wip/v-mod1B.ts
   - imports countLessonWords + { lessonMod1B as lesson } from './part-mod1B'
   - ENGINE recomputes EVERY pinned number (E01..E25+), PINS audits the part (P01..P20+)
   - final line prints exactly `mod1B TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/mod-ch01-wip/v-mod1B.ts

## STAGED SAVES (mandatory — write early, often)
Skeleton first, then append/patch in order (figures -> prose -> quiz -> exercises -> engine), engine re-run each stage.

## Lesson identity
- id: 'mod-plancks-postulate'; number: '1.2'; title: 'Planck's Postulate' (use the Unicode apostrophe Planck\u2019s Postulate)
- prerequisites: ['mod-the-classical-failure']
- concepts (5-8): energy quantisation, Planck's constant, oscillator ladder, Boltzmann distribution, geometric-series average,
  Planck distribution, classical limit, Wien limit
- objectives: exactly 5
- sources: ['codata-2018', 'ipho-syllabus', 'ap-physics-2-ced']
- NO 'words' field

## THE VOICE (Cengage style, binding)
Same law as seat A: formal definitions + symbolic restatement; roman-marker example runs; single-idea callouts;
Exam corner (JEE Main 2026 physics, NEET, AP Physics 2 Unit 7, IPhO); derivation blocks for every non-trivial formula;
terminology on first use; intuitive -> formal.

## Numbers you MUST use (from the pin register — no others)
- h = 6.62607015e-34 J s exact; k = 1.380649e-23 J/K exact; c = 299792458 m/s exact; e = 1.602176634e-19 C exact.
- E_n = n h nu: h nu at 6e14 Hz = 3.97564209e-19 J = 2.481401 eV; h nu at 1e15 Hz = 6.62607015e-19 J = 4.135667 eV.
- Quantum mean energy U = h nu/(e^x - 1) with x = h nu/kT: U/kT = x/(e^x - 1) = 0.157188 at x=3; 0.950842 at x=0.1;
  0.581978 at x=1. (Classical equipartition: U = kT.)
- The geometric-series identity sum n e^{-nx} / sum e^{-nx} = 1/(e^x - 1), verified at x=2 (both sides 0.31304).
- Boltzmann weight P(n h nu)/P(0) = e^{-n x}: P(2)/P(0) = e^{-4} = 0.01831564 at x=2.
- Planck distribution u(nu,T) = (8 pi h nu^3/c^3)/(e^{h nu/kT} - 1): at (6e14 Hz, 1500 K) x = 19.196972,
  u = 6.14255e-22 J/m^3/Hz; at (1e15 Hz, 3000 K) x = 15.997477, u = 6.97297e-20 J/m^3/Hz.
- Both limits: x->0 returns Rayleigh-Jeans (1/(e^0.01-1) = 99.500833 vs 100); x->infty returns Wien's exponential form
  (1/(e^20-1) = e^-20 to 8 digits).
- kT census: 300 K -> 4.14195e-21 J = 0.025852 eV; 5778 K -> 7.97739e-20 J = 0.497910 eV; 1500 K -> 2.0709735e-20 J.
- Planck's 1900 constants (his Dec-14-1900 report): h0 = 6.55e-34 J s (1.148% below modern), k0 = 1.346e-23 J/K
  (2.510% below modern). Historical honesty: quantisation first presented as a formal device inside the entropy argument;
  no invented quotes (the 'act of desperation' phrasing is paraphrased, attributed to his 1931 letter to R. W. Wood only as
  'he later described it in a letter' — no verbatim quotation).

## Figures (>= 4 body; builders mod1BFig1..N; SAME DLD slate census + laws as seat A — const c1B, f1B, mod1BTxt)
  Fig1 The oscillator ladder — energy rungs 0, h nu, 2 h nu, 3 h nu with the Boltzmann populations e^{-nx} shrinking
       (label the e^-4 = 0.01831564 rung ratio).
  Fig2 The geometric-series average — the weighted bars over the rungs summing to the quantum mean vs the flat classical kT.
  Fig3 The three-regime map — Planck's curve with the RJ limit (x->0) and Wien limit (x->infty) regions shaded on an
       x = h nu/kT axis.
  Fig4 The interpolation hostage — Wien's form (short-x side) and the equipartition form (long-x side) joined by Planck's
       1/(e^x-1), the observed far-IR points rejecting the pure Wien join.
Solution figures (>= 3): the ladder-ratio panel for L6Q2 (e^-4), the series-average panel for L6Q1/L2Q3, the regime-map
panel for L3Q2/L3Q3. Every drawn value from that solution's own numbers.

## Quiz — 5 items x 5 options; pinned key [1,2,0,3,4]: Q1 (1) E_n = n h nu; Q2 (2) the quantum average dies exponentially;
Q3 (0) the x->0 limit returns RJ; Q4 (3) the geometric identity; Q5 (4) Boltzmann weights. explain > 40 chars each.

## Exercises (census 2/3/3/3/2/2 = 15, steps-array solutions, terminal answer)
Pinned answers: L2Q1 h nu at 1e15 Hz = 4.135667 eV; L2Q2 U/kT at x=3 = 0.157188; L3Q1 u(1e15,3000) = 6.97297e-20;
L4Q1 h0 1.148% below modern h; L4Q2 k0 2.510% below; L4Q3 kT(5778 K) = 0.497910 eV; L6Q1 the series identity at x=2;
L6Q2 P(2)/P(0) = 0.01831564. >= 3 questions carry solution figures.

## Formula cards (double-backslashed TeX): E = n h \nu; \langle E \rangle = h\nu/(e^{h\nu/kT}-1);
u(\nu,T) = (8\pi h \nu^3/c^3)/(e^{h\nu/kT}-1); the two-limit census.

## Word floor: >= 6000 counted words (target 6,100-6,800). Engine re-run after every stage.
