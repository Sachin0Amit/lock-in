# SPEC seat B — therm-zeroth-law-temperature (Thermodynamics ch.1, lesson 1.2)

EXAM-GAP LANE RUN 7, rotation slot 7 (engineering/thermodynamics). The book's FIRST written chapter.
Pin register (GREEN 112/112, run BEFORE prose): docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py
LAW: ENGINE WINS OVER PROSE. You may not cite any number the pin register has not verified. Read it first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/thermodynamics-ch01-wip/part-therm1B.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonTherm1B: Lesson`
2. ENGINE: /home/z/my-project/docs/research/thermodynamics-ch01-wip/v-therm1B.ts
   - imports countLessonWords from '../../../src/data/library/types' and { lessonTherm1B as lesson } from './part-therm1B'
   - ENGINE section recomputes EVERY pinned number (E01..E25+), PINS section audits the part (P01..P20+)
   - final line prints exactly `therm1B TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/thermodynamics-ch01-wip/v-therm1B.ts

## STAGED SAVES (mandatory — write early, often)
Write the skeleton (imports + palette + helpers + empty lesson object with all lesson-level fields + placeholder blocks[]) FIRST, then append/patch sections in order (figures -> prose -> quiz -> exercises -> engine), re-running the engine after each stage.

## Lesson identity
- id: 'therm-zeroth-law-temperature'; number: '1.2'; title: 'The Zeroth Law and Temperature'
- prerequisites: ['therm-systems-boundaries-properties']
- concepts (5-8): thermal equilibrium, the zeroth law, thermometry, Kelvin scale, Celsius scale, Fahrenheit scale, thermal expansion, triple point
- objectives: exactly 5 items
- sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'si-brochure-2019']
- NO 'words' field (honest counts only)

## THE VOICE (Cengage style, binding — same rules as spec A: formal definitions + symbolic restatement, roman-list example runs, single-idea callouts, Exam corner mapping GATE 2026 ME Section 3 + FE item 11 topic C, derivations for every non-trivial formula)

## Numbers you MUST use (from the pin register — no others)
- The zeroth law logic: A in equilibrium with C, B in equilibrium with C -> A in equilibrium with B. Formalized in the 1930s, usually credited to R. H. Fowler (1931) — AFTER the first and second laws, hence 'zeroth'. The law is what makes thermometry possible: the thermometer reads ITS OWN equilibrium state and thereby certifies the body's.
- Conversions: T_K = T_C + 273.15; 25 C = 298.15 K; 300 K = 26.85 C; -40 C = 233.15 K; T_F = 1.8 T_C + 32; 37 C = 98.6 F; 100 C = 212 F = 671.67 R (T_R = T_F + 459.67); 0 K = -273.15 C = -459.67 F = 0 R.
- The crossover: the reading equal on both scales solves T = 1.8T + 32 -> -0.8T = 32 -> T = -40 (so -40 C = -40 F exactly).
- SI anchors: triple point of water = 273.16 K = 0.01 C exactly, at 611.657 Pa (the old kelvin definition: 1 K = 1/273.16 of the triple-point temperature); the 2019 SI fixed the Boltzmann constant k = 1.380649e-23 J/K EXACTLY (26th CGPM, effective 20 May 2019); R_ideal = k x N_A = 1.380649e-23 x 6.02214076e23 = 8.31446 J/(mol K).
- Thermal expansion: dL = alpha L0 dT. Aluminium rod 2.000 m, alpha = 23e-6 /K, dT = 50 K -> dL = 2.30 mm. Steel rail 20 m, alpha = 12e-6 /K, dT = 40 K -> dL = 9.60 mm. beta = 3 alpha; Al beta = 69e-6 /K; Al sphere 1.000 L over 50 K -> dV = 3.45 mL. Mercury beta = 1.8e-4 /K; a 100 cm^3 flask over 50 K -> dV = 0.90 cm^3. The bimetallic strip bends because alpha_brass > alpha_steel.
- The water anomaly: liquid water's density is maximum ~999.97 kg/m^3 at ~4 C; ice ~917 kg/m^3; ice floats (917 < 999.97); both colder and warmer water expand.

## Figures (>= 4 body, kind:'figure', self-contained SVG via builders therm1BFig1..N)
Palette: DLD SLATE census — const c1B = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8', white:'#ffffff', paper:'#ffffff' } — HARD-CODED hexes ONLY; these 11 hexes are the WHOLE allowed census.
Font f1B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif". SVG laws: strokes >= 1.2 px; text via therm1BTxt with white halo; minus U+2212 in figure text; NO caret ^ in SVG text args (Unicode superscripts: 10⁻²³, kg/m³); labels match prose; no label overlaps (>= 30 px off strokes).
Body figure plan:
  Fig1 The zeroth law transitivity — three boxes A, B, C; A-C contact and B-C contact both X-ed 'no change', the implied A-B contact 'no change' — the law as inference.
  Fig2 The four-scale ladder — vertical temperature axis with anchors 0 K / -273.15 C, 0 C = 273.15 K, 25 C = 298.15 K, 100 C = 373.15 K and the -40 crossover marked; side ticks for F and R.
  Fig3 The bimetallic strip — two bonded metals, curvature arrow when heated; a calibration-dial sketch.
  Fig4 The water anomaly — density vs temperature curve peaking at ~4 C (999.97) with the ice point 917 marked.
Solution figures (>= 3, embedded in exercise figures arrays): the conversion-ladder panel (L2Q3), the expansion before/after rod panel (L3Q1), the crossover number-line panel (L5Q1).

## Quiz (kind:'quiz' BLOCK inside blocks[] — NOT a lesson field)
5 items x 5 options; pinned key [3,4,0,1,2]:
  Q1 (answer 3): the zeroth law justifies -> thermometry (the use of calibrated thermometers)
  Q2 (answer 4): 25 C in kelvin -> 298.15 (options 248.15, 273.15, 288.15, 298.15, 308.15)
  Q3 (answer 0): -40 C in degrees Fahrenheit -> -40 (options -40, -8, 0, 8, 40)
  Q4 (answer 1): the 2019-SI Boltzmann constant -> 1.380649x10^-23 J/K exactly — write the options with Unicode superscripts: 1.380649×10⁻²³ (others: 6.022×10²³, 9.81, 8.314, 1.987)
  Q5 (answer 2): aluminium rod 2 m over 50 K, alpha = 23×10⁻⁶ /K -> dL = 2.30 mm (options 0.23, 1.15, 2.30, 4.60, 23.0 mm)
Every explain >= 40 chars, says why wrong options fail.

## Exercises (kind:'exercises' BLOCK; sets L1..L6 census 2/3/3/3/2/2 = 15)
Steps-array solutions (>= 2 lines, Cengage connectives) + terminal `answer`; 3 questions carry figures arrays.
  L1 (2): Q1 25 C -> 298.15 K; Q2 300 K -> 26.85 C.
  L2 (3): Q1 37 C -> 98.6 F; Q2 -40 C -> -40 F; Q3 212 F -> 100 C -> 373.15 K [SOL FIG].
  L3 (3): Q1 Al rod 2.000 m over 50 K -> 2.30 mm [SOL FIG]; Q2 steel rail 20 m over 40 K -> 9.60 mm; Q3 why a bimetallic strip bends (alpha_brass > alpha_steel).
  L4 (3): Q1 Al sphere 1.000 L over 50 K -> 3.45 mL; Q2 mercury 100 cm^3 over 50 K -> 0.90 cm^3; Q3 0 K in degrees Celsius -> -273.15.
  L5 (2): Q1 the crossover proof: -0.8T = 32 -> T = -40 [SOL FIG]; Q2 the water anomaly and why ice floats (999.97 vs 917).
  L6 (2): Q1 the 2019 SI kelvin via the exact Boltzmann constant 1.380649×10⁻²³ J/K; Q2 the triple point 273.16 K = 0.01 C at 611.657 Pa and why it anchored the old kelvin.

## Hygiene gates the engine must check
(Same battery as spec A, adapted: quiz key [3,4,0,1,2]; namespace c1B/f1B/therm1B only; no cross-seat tokens; no lone backslash TeX; U+2212 in figure strings; no caret in therm1BTxt args; word count >= 6000; NO words field; exercises census 2/3/3/3/2/2; explains >= 40 chars.)
