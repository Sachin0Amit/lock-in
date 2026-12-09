# SPEC seat A — therm-systems-boundaries-properties (Thermodynamics ch.1, lesson 1.1)

EXAM-GAP LANE RUN 7, rotation slot 7 (engineering/thermodynamics). The book's FIRST written chapter.
Pin register (GREEN 112/112, run BEFORE prose): docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py
LAW: ENGINE WINS OVER PROSE. You may not cite any number the pin register has not verified. Read it first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/thermodynamics-ch01-wip/part-therm1A.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonTherm1A: Lesson`
2. ENGINE: /home/z/my-project/docs/research/thermodynamics-ch01-wip/v-therm1A.ts
   - imports countLessonWords from '../../../src/data/library/types' and { lessonTherm1A as lesson } from './part-therm1A'
   - ENGINE section recomputes EVERY pinned number (E01..E25+), PINS section audits the part (P01..P20+)
   - final line prints exactly `therm1A TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/thermodynamics-ch01-wip/v-therm1A.ts

## STAGED SAVES (mandatory — write early, often)
Write the skeleton (imports + palette + helpers + empty lesson object with all lesson-level fields + placeholder blocks[]) FIRST, then append/patch sections in order (figures -> prose -> quiz -> exercises -> engine), re-running the engine after each stage.

## Lesson identity
- id: 'therm-systems-boundaries-properties'; number: '1.1'; title: 'Systems, Boundaries, Properties'
- prerequisites: ['mech-the-free-body-diagram-the-engineers-first-instrument']
- concepts (5-8): system, boundary, surroundings, closed/open/isolated system, intensive property, extensive property, continuum, state
- objectives: exactly 5 items ("By the end you will be able to ...")
- sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc'] (keys logged in SOURCE_LOG.md this fire)
- NO 'words' field (honest counts only)

## THE VOICE (Cengage style, binding)
- Definitions open formally — "*X* is said to be ... if ..." — followed by a symbolic restatement on its own line.
- Example runs after a definition: "For example," + `list` with marker: 'roman' ((i),(ii),(iii)).
- Properties lists: plain bullets, one per bullet, each with a verified instance.
- Notes/cautions: single-idea `callout` blocks (insight -> Note, warn -> Caution, definition, exam -> Exam corner).
- Exam corner: map the lesson to GATE 2026 ME Section 3 (the Thermodynamics line) + FE Mechanical item 11 topics A/C/D. Label items exam-style unless from an official paper.
- Every non-trivial formula gets a `derivation` block (steps one move per line, Result in $...$ clauses).
- Terminology: technical terms explained on first use. Depth: explain from zero, intuitive -> formal.

## Numbers you MUST use (from the pin register — no others)
- Gauge census: P_abs = P_atm + P_gauge; 101.325 + 250 = 351.325 kPa; vacuum case 101.325 - 40 = 61.325 kPa; deep vacuum 101.325 - 95 = 6.325 kPa.
- Standard atmosphere: 101,325 Pa = 1.01325 bar = 760 torr = 14.6959 psi.
- Barometer: 13,600 kg/m^3 * 9.81 * 0.760 m = 101,396.16 Pa (~101.4 kPa, a whisker over 101.325 kPa); the exact-101.325 column h = 101,325/(13,600 x 9.80665) = 0.75973 m (~760 mm); 755 mm gives 100,729.08 Pa (~100.73 kPa).
- Density: 8.0 kg in 0.40 m^3 -> rho = 20 kg/m^3, v = 0.05 m^3/kg; oil tank 120 kg / 0.15 m^3 -> rho = 800 kg/m^3, v = 0.00125 m^3/kg.
- Piston force: d = 0.10 m -> A = pi/4 x 0.01 = 0.00785398 m^2; F = 200,000 x 0.00785398 = 1570.80 N (~1.57 kN); flat wall 0.5 m^2 at 150 kPa (vacuum rig) -> 75,000 N.
- Continuum: Loschmidt count ~2.6868e19 molecules/cm^3 at 0 C, 101.325 kPa = 2.6868e16 per mm^3 = 2.6868e7 per cubic micrometre; air mean free path ~68 nm; a 1 um device is ~14.7x the mean free path -> continuum holds.
- Water manometer: 1000 x 9.81 x 0.20 = 1962 Pa (~1.96 kPa).

## Figures (>= 4 body, kind:'figure', self-contained SVG via builders therm1AFig1..N)
Palette: DLD SLATE census — const c1A = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8', white:'#ffffff', paper:'#ffffff' } — HARD-CODED hexes ONLY; these 11 hexes are the WHOLE allowed census (no other hex anywhere; no currentColor).
Font const f1A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif".
SVG laws: structure strokes >= 1.2 px; text via helper `therm1ATxt` with stroke="#ffffff" stroke-width="3" paint-order="stroke" halo; minus is U+2212 (−) NEVER ASCII hyphen in figure text; NO caret ^ anywhere in SVG text args — write superscripts as Unicode (m³, kg/m³, 10⁻⁸) or reword; labels match prose terminology; viewBox sized so 390px viewport stays readable; no label overlaps (compute clearances; labels >= 30 px off strokes).
Body figure plan:
  Fig1 System taxonomy — three panels (closed: energy only crosses; open: mass + energy cross; isolated: nothing crosses), arrows labelled.
  Fig2 Piston-cylinder closed system — boundary line, gas region, piston, labels (system, boundary, surroundings).
  Fig3 Continuum two-panel — (left) molecular view of dots, (right) smooth density field; mean-free-path note.
  Fig4 Pressure measurement — mercury barometer column + a vessel with U-tube gauge, labels P_atm, h, P_gauge.
Solution figures (>= 3, embedded in exercise questions' figures arrays): barometer-column panel for L3Q3/L4Q1, manometer panel for L5Q2, force-on-piston panel for L3Q1. Every drawn value computed from that solution's own numbers.

## Quiz (kind:'quiz' BLOCK inside blocks[] — NOT a lesson field)
5 items x 5 options; pinned key [0,2,4,1,3] (the answer INDICES in order):
  Q1 (answer 0): which system allows BOTH mass and energy to cross the boundary -> 'an open system'
  Q2 (answer 2): vessel gauge reads 250 kPa at 101.325 kPa atmosphere -> absolute pressure 351.325 kPa
  Q3 (answer 4): which is extensive -> volume (others: pressure, temperature, density, specific volume)
  Q4 (answer 1): 760 mm mercury column ~ how many kPa -> 101.4 (options spread 98.1..105.1)
  Q5 (answer 3): the continuum assumption breaks down when -> the device scale approaches the mean free path
Every explain >= 40 chars and says WHY the wrong options fail.

## Exercises (kind:'exercises' BLOCK; sets L1..L6 census 2/3/3/3/2/2 = 15 questions)
Every question: full worked solution as a steps ARRAY (>= 2 lines, one move per line, Cengage connectives: Split/Take/Now,/So,/Check/Hence) + a terminal `answer` string (no 'Answer:' prefix). 3 of the 15 questions carry a `figures` array (the solution figures).
  L1 (2): Q1 classify a sealed piston-cylinder gas = closed system; Q2 tank 0.40 m^3 / 8.0 kg -> rho = 20 kg/m^3.
  L2 (3): Q1 gauge 250 kPa -> 351.325 kPa; Q2 gauge -40 kPa -> 61.325 kPa; Q3 why specific volume is intensive though built from two extensives (ratio cancels size).
  L3 (3): Q1 piston d 0.10 m at 200 kPa -> F = 1570.8 N ~ 1.57 kN [SOL FIG]; Q2 oil tank 120 kg/0.15 m^3 -> 800 kg/m^3, 0.00125 m^3/kg; Q3 barometer 755 mm -> 100.73 kPa [SOL FIG].
  L4 (3): Q1 the exact-101.325 column -> h = 0.7597 m [SOL FIG]; Q2 the state postulate (two independent intensive properties); Q3 vacuum-rig wall 0.5 m^2 at 150 kPa -> 75,000 N.
  L5 (2): Q1 molecules per cubic micrometre 2.69e7 -> continuum holds; Q2 water manometer 0.20 m -> 1962 Pa [SOL FIG].
  L6 (2): Q1 gauge -95 kPa -> P_abs = 6.325 kPa deep vacuum; Q2 which property pairs are independent: (T, v) always single-phase vs (P, T) locking inside the two-phase dome.

## Hygiene gates the engine must check
- P: quiz rides as kind:'quiz' BLOCK; key == [0,2,4,1,3]; explains >= 40 chars.
- P: exercises 15; census 2/3/3/3/2/2; solutions string arrays >= 2 lines; answer field on every question.
- P: body figures >= 4 (blocks + >= 4 therm1AFig builders in source); solution figures >= 3 questions with figures arrays.
- P: word count >= 6000 (countLessonWords; target 6,100-7,000).
- P: NO 'words' field; concepts 5-8; objectives exactly 5; prerequisites = the mech id.
- P: self-contained namespace: const c1A/f1A/therm1A* only; NO cross-seat refs (no c1B/c1C/therm1B/therm1C tokens).
- P: no lone backslash-letter TeX escapes (every TeX command double-backslashed in TS strings: \\frac, \\Delta, \\rho).
- P: U+2212 present in figure strings; no caret in therm1ATxt(...) args.
- E: recompute EVERY number listed above.
