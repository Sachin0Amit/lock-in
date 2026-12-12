# SPEC seat A — mod-the-classical-failure (Modern Physics ch.1 'The Quantum Crisis', lesson 1.1)

EXAM-GAP LANE RUN 8, rotation slot 9 (physics/modern-physics — the book's FIRST written chapter).
Slot 8 (cs/DBMS ch.1) was SKIPPED this fire: cs-lane collision (CS RUN 43 closed DBMS ch.1; CS RUN 44 pointed at ch.2).
Pin register (GREEN 143/143, run BEFORE prose): docs/research/mod-ch01-wip/pin_check_mod1.py
LAW: ENGINE WINS OVER PROSE. You may not cite any number the pin register has not verified. Read it first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/mod-ch01-wip/part-mod1A.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonMod1A: Lesson`
2. ENGINE: /home/z/my-project/docs/research/mod-ch01-wip/v-mod1A.ts
   - imports countLessonWords from '../../../src/data/library/types' and { lessonMod1A as lesson } from './part-mod1A'
   - ENGINE section recomputes EVERY pinned number (E01..E25+), PINS section audits the part (P01..P20+)
   - final line prints exactly `mod1A TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/mod-ch01-wip/v-mod1A.ts

## STAGED SAVES (mandatory — write early, often)
Skeleton first (imports + palette + helpers + empty lesson object with all lesson-level fields + placeholder blocks[]),
then append/patch sections in order (figures -> prose -> quiz -> exercises -> engine), re-running the engine after each stage.

## Lesson identity
- id: 'mod-the-classical-failure'; number: '1.1'; title: 'The Classical Failure'
- prerequisites: ['pf-temperature-versus-heat', 'therm-zeroth-law-temperature']
- concepts (5-8): blackbody, cavity radiator, spectral energy density, equipartition theorem, electromagnetic mode,
  Rayleigh-Jeans law, Wien's law, ultraviolet catastrophe
- objectives: exactly 5 items ("By the end you will be able to ...")
- sources: ['codata-2018', 'ipho-syllabus', 'ap-physics-2-ced'] (keys logged in SOURCE_LOG.md this fire)
- NO 'words' field (honest counts only)

## THE VOICE (Cengage style, binding)
- Definitions open formally — "*X* is said to be ... if ..." — followed by a symbolic restatement on its own line.
- Example runs after a definition: "For example," + `list` with marker: 'roman' ((i),(ii),(iii)).
- Notes/cautions: single-idea `callout` blocks (insight -> Note, warn -> Caution, definition, exam -> Exam corner).
- Exam corner: map the lesson to JEE Main 2026 physics (the blackbody/Wien ground inside the modern-physics units),
  NEET physics, AP Physics 2 Unit 7, IB/A-Level option ground, IPhO Category/style. Label items exam-style unless official.
- Every non-trivial formula gets a `derivation` block (steps one move per line, Result in $...$ clauses, clause-wise).
- Terminology explained on first use. Depth: explain from zero, intuitive -> formal.

## Numbers you MUST use (from the pin register — no others)
- Constants: h = 6.62607015e-34 J s, k = 1.380649e-23 J/K, c = 299792458 m/s, e = 1.602176634e-19 C (all exact, 2019 SI).
- kT at 1500 K = 2.0709735e-20 J. Mode density g(nu) = 8*pi*nu^2/c^3: at 6e14 Hz = 3.357997e5 modes/m^3/Hz.
- u_RJ(6e14 Hz, 1500 K) = 6.95444e-15 J/m^3/Hz. Truncated RJ integral to 2e15 Hz (1500 K) = 51.5135 J/m^3; to 1e15 Hz = 6.4392 J/m^3;
  doubling the cutoff x8s the integral (nu^3 growth).
- 1/(e^0.01-1) = 99.500833 vs 1/x = 100; 1/(e^0.1-1) = 9.508332 vs 10 (the small-x expansion 1/x - 1/2 + x/12).
- u_RJ(1e12 Hz, 300 K) = 3.86351e-21 J/m^3/Hz. Mode density at 3e14 Hz = 8.394991e4 /m^3/Hz.
- Wien/RJ normalized ratio x*e^{-x} at x=0.1 = 0.090484 (Wien crashes the far IR); the crossover deficit 1-e^-0.1 = 0.095163.
- Wien previews: Sun 5778 K -> 501.5 nm; body 310 K -> 9.348 um.
- Historical: Kirchhoff 1859-60 (the cavity definition), Stefan 1879 (T^4 empirical), Boltzmann 1884 (radiation pressure p = u/3),
  Wien 1893 (displacement), Wien 1896 (the exponential fit), Lummer-Pringsheim 1899-1900 + Rubens-Kurlbaum 1900 (the far-IR data),
  Rayleigh 1900, Jeans 1905 (the 8 pi counting), Lord Kelvin's 1900 'two clouds' address, Ehrenfest 1911 coined 'ultraviolet catastrophe'.
  All narrated honestly in our own words — no invented quotes.

## Figures (>= 4 body, kind:'figure', self-contained SVG via builders mod1AFig1..N)
Palette: DLD SLATE census — const c1A = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706',
orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8',
white:'#ffffff', paper:'#ffffff' } — HARD-CODED hexes ONLY; these 11 hexes are the WHOLE allowed census (no other hex; no currentColor).
Font const f1A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
SVG laws: structure strokes >= 1.2 px; text via helper `mod1ATxt` with stroke="#ffffff" stroke-width="3" paint-order="stroke"
halo; minus is U+2212 NEVER ASCII hyphen in figure text; NO caret ^ in SVG text args — superscripts as Unicode (10⁻³, m⁴, s⁻¹)
or reword; labels match prose terminology; viewBox sized for 390px readability; no label overlaps (>= 30 px clearance).
Body figure plan:
  Fig1 The cavity radiator — cross-section of a hollow cavity, the small hole, trapped rays zig-zagging, labels.
  Fig2 Mode-density growth — the g(nu) = 8*pi*nu^2/c^3 parabola with the two pinned points marked (3e14 -> 8.394991e4,
       6e14 -> 3.357997e5).
  Fig3 Equipartition flat line vs the observed spectrum — kT per mode horizontal (at 1500 K) against a rising experimental
       curve, the divergence arrow at high nu.
  Fig4 Wien-vs-observation two-panel — (left) Wien's exponential fit good near the peak, (right) the far-IR crash
       (x*e^{-x} = 0.090484 at x=0.1).
Solution figures (>= 3, embedded in exercise questions' figures arrays): the mode-parabola panel for L4Q2/L4Q3,
the divergence-integral panel for L4Q1, the flat-kT-line panel for L3Q3. Every drawn value computed from that solution's own numbers.

## Quiz (kind:'quiz' BLOCK inside blocks[] — NOT a lesson field)
5 items x 5 options; pinned key [0,1,4,2,3] (the answer INDICES in order). Q1 (0) blackbody absorbs all; Q2 (1) cavity hole;
Q3 (4) Wien's far-IR death; Q4 (2) equipartition's kT-per-mode; Q5 (3) the mode density's nu^2 growth. Every option plausible,
`explain` > 40 chars saying why wrong options fail. Prose numbers inside q/options/explain obey the superscript law (no carets).

## Exercises (kind:'exercises' BLOCK; census L1..L6 = 2/3/3/3/2/2 = 15 questions)
Levels: L1 x2, L2 x3, L3 x3, L4 x3, L5 x2, L6 x2. Every question: `q` (full problem statement), full worked `solution`
as a STEPS ARRAY (one move per line, connectives lead: 'Now,'/'So,'/'Hence' — the Cengage chain), terminal `answer` field.
Pinned answers: L2Q1 lambda_max at 6000 K = 482.96 nm; L3Q1 u_RJ(1e12,300) = 3.86351e-21; L4Q1 truncated integral at 1e15
= 6.4392 J/m^3; L4Q2 g(3e14) = 8.394991e4; L4Q3 mode density x4 on doubling nu; L6Q1 the 99.500833-vs-100 census.
>= 3 questions carry `figures` arrays with solution SVGs built from the same helper.

## Formula cards (kind:'formula', KaTeX escaped: every TeX command double-backslashed in TS strings)
mode density g(nu) = 8\pi\nu^2/c^3; Rayleigh-Jeans u(nu,T); Wien displacement preview \lambda_{max} T = b;
equipartition \langle E \rangle = kT.

## Word floor: countLessonWords(lesson) >= 6000 (target 6,100-6,800). Run the engine after every stage.
