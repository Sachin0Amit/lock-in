# SPEC seat C — therm-processes-and-cycles (Thermodynamics ch.1, lesson 1.3)

EXAM-GAP LANE RUN 7, rotation slot 7 (engineering/thermodynamics). The book's FIRST written chapter.
Pin register (GREEN 112/112, run BEFORE prose): docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py
LAW: ENGINE WINS OVER PROSE. You may not cite any number the pin register has not verified. Read it first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/thermodynamics-ch01-wip/part-therm1C.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonTherm1C: Lesson`
2. ENGINE: /home/z/my-project/docs/research/thermodynamics-ch01-wip/v-therm1C.ts
   - imports countLessonWords from '../../../src/data/library/types' and { lessonTherm1C as lesson } from './part-therm1C'
   - ENGINE section recomputes EVERY pinned number (E01..E25+), PINS section audits the part (P01..P20+)
   - final line prints exactly `therm1C TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/thermodynamics-ch01-wip/v-therm1C.ts

## STAGED SAVES (mandatory — write early, often)
Skeleton first (imports + palette + helpers + lesson object with lesson-level fields + placeholder blocks[]), then append/patch (figures -> prose -> quiz -> exercises -> engine), re-running the engine after each stage.

## Lesson identity
- id: 'therm-processes-and-cycles'; number: '1.3'; title: 'Processes and Cycles'
- prerequisites: ['therm-systems-boundaries-properties', 'therm-zeroth-law-temperature']
- concepts (5-8): process, path, cycle, quasi-static process, isobaric, isochoric, isothermal, polytropic
- objectives: exactly 5 items
- sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc']
- NO 'words' field (honest counts only)

## THE VOICE (Cengage style, binding — formal definitions + symbolic restatement, roman-list example runs, single-idea callouts, Exam corner mapping GATE 2026 ME Section 3 'Thermodynamic systems and processes' + FE item 11 topics D/F, derivations for every non-trivial formula, terms explained on first use)

## Numbers you MUST use (from the pin register — no others)
- Definitions: process = a system passing from one equilibrium state to another along a path; cycle = a closed chain of processes returning to the INITIAL state. Point functions (P, v, T) have no path memory; work and heat are path functions; the cyclic integral of dU is ZERO on ANY cycle while deltaQ and deltaW do not integrate to zero in general.
- The quasi-static idealization: a process slow enough that every intermediate state is an equilibrium state (the tractable idealization; named fully in ch.2).
- Air at 200 kPa, 0.02 m^3 compressed to 0.01 m^3:
  isothermal (PV = C): P2 = 200 x 0.02/0.01 = 400 kPa.
  adiabatic (PV^1.4 = C, gamma = 1.4 for air): 2^1.4 = 2.6390158215457884; P2 = 200 x 2.6390... = 527.80 kPa.
  the ratio = 2^0.4 = 1.3195079107728942 (~1.32x) — compression heats the gas.
- Boundary work = the area under the P-v curve: w_b = integral of P dV (the full derivation is ch.2's job; the AREA is priced here). THE UNIT BRIDGE: 1 kPa*m^3 = 1,000 N/m^2 x 1 m^3 = 1,000 N*m = 1 kJ EXACTLY.
  isobaric 200 kPa, 0.02 -> 0.03 m^3: W = 200 x 0.01 = +2.0 kJ.
  isothermal 200 kPa, 0.02 -> 0.03 m^3: W = 200 x 0.02 x ln(1.5) = 4.000 x 0.4054651081081644 = 1.62186 kJ (~1.622 kJ).
- The three-process teaching cycle (the triangle) on P-v: state1 (200 kPa, 0.02 m^3) -> state2 (200 kPa, 0.03 m^3) isobaric -> state3 (100 kPa, 0.03 m^3) isochoric -> back to state1 along the straight line:
  W12 = +2.0 kJ; W23 = 0 (no piston motion); W31 = trapezoid = 0.5 x (100+200) x (0.02-0.03) = -1.5 kJ;
  W_net = 2.0 + 0 - 1.5 = +0.5 kJ per cycle; the loop area = 0.5 x deltaP x deltaV = 0.5 x 100 x 0.01 = 0.5 kJ — the same number. The loop runs CLOCKWISE (expansion over compression) = a work-PRODUCING cycle.
- The polytropic family PV^n = C: n = 0 isobaric; n = 1 isothermal (ideal gas); n = 1.4 adiabatic (air); n -> infinity isochoric. Census: 150 kPa, 0.03 -> 0.01 m^3 at n = 1.3: 3^1.3 = 4.171167510947728; P2 = 150 x 4.1711675 = 625.68 kPa. The solve census: P doubles while V halves -> (0.02/0.01)^n = 2 -> 2^n = 2 -> n = 1.
- The plant skeleton: boiler -> turbine -> condenser -> pump (the Rankine shape named, depth in ch.9); steady vs unsteady flows named (depth ch.4).

## Figures (>= 4 body, kind:'figure', builders therm1CFig1..N)
Palette: DLD SLATE census — const c1C = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8', white:'#ffffff', paper:'#ffffff' } — HARD-CODED hexes ONLY; the 11 hexes are the WHOLE census.
Font f1C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif". SVG laws: strokes >= 1.2 px; therm1CTxt white halo; minus U+2212; NO caret ^ in SVG text args (Unicode: m³, kJ, 10⁻¹); labels match prose; no overlaps (>= 30 px off strokes).
Body figure plan:
  Fig1 The four named processes from ONE initial state on a P-v diagram — horizontal isobar, vertical isochore, isothermal hyperbola (PV = C), steeper adiabatic (PV^1.4 = C), each labelled.
  Fig2 The triangle cycle — the three states plotted, the three process lines, arrows, the enclosed area shaded and labelled '0.5 kJ'.
  Fig3 The polytropic exponent ladder — four curves from one state for n = 0, 1, 1.4, and a vertical line for n -> infinity.
  Fig4 The plant skeleton — boiler -> turbine -> condenser -> pump in a loop with direction arrows (the cycle machine).
Solution figures (>= 3, embedded in exercise figures arrays): the P-v compression panel showing 400 vs 527.8 kPa (L2Q1/L2Q2), the triangle-cycle W_net panel (L5Q1), the polytropic P2 panel (L4Q1).

## Quiz (kind:'quiz' BLOCK inside blocks[] — NOT a lesson field)
5 items x 5 options; pinned key [4,3,2,0,1]:
  Q1 (answer 4): a series of processes returning the system to its initial state -> a cycle (options: a state, a path, a polytropic, a steady flow, a cycle)
  Q2 (answer 3): isothermal 200 kPa, 0.02 -> 0.01 m^3 -> P2 = 400 kPa (options 100, 200, 380, 400, 527.8)
  Q3 (answer 2): adiabatic (gamma = 1.4), same states -> P2 = 527.8 kPa (options 400, 480, 527.8, 560, 800)
  Q4 (answer 0): PV^n with n = 0 is -> isobaric (constant pressure)
  Q5 (answer 1): the triangle cycle's net work -> +0.5 kJ (options -0.5, +0.5, +1.5, +2.0, +3.5)
Every explain >= 40 chars, says why wrong options fail.

## Exercises (kind:'exercises' BLOCK; sets L1..L6 census 2/3/3/3/2/2 = 15)
Steps-array solutions (>= 2 lines, Cengage connectives) + terminal `answer`; 3 questions carry figures arrays.
  L1 (2): Q1 the closed loop of processes = a cycle; Q2 isochoric = constant volume.
  L2 (3): Q1 isothermal 200->0.01: P2 = 400 kPa [SOL FIG]; Q2 adiabatic gamma 1.4: P2 = 527.8 kPa [SOL FIG]; Q3 isobaric 0.02->0.03 at 200 kPa: W = +2.0 kJ.
  L3 (3): Q1 isothermal work 0.02->0.03: W = 1.622 kJ; Q2 the unit bridge: show 1 kPa*m^3 = 1 kJ; Q3 match n = 0 and n -> infinity to isobaric and isochoric.
  L4 (3): Q1 polytropic 150 kPa, 0.03->0.01, n = 1.3: P2 = 625.68 kPa [SOL FIG]; Q2 P doubles while V halves -> n = 1; Q3 pressure is a point function, work/heat are path functions (name the cyclic consequence: dU integrates to 0).
  L5 (2): Q1 the triangle cycle W_net = +0.5 kJ [SOL FIG]; Q2 the loop area 0.5 kJ equals W_net.
  L6 (2): Q1 the adiabatic/isothermal ratio 2^0.4 = 1.3195 (~1.32x); Q2 why dU integrates to zero on a cycle while Q and W do not (state vs path functions; net Q = net W per cycle).

## Hygiene gates the engine must check
(Same battery as spec A, adapted: quiz key [4,3,2,0,1]; namespace c1C/f1C/therm1C only; no cross-seat tokens; no lone backslash TeX; U+2212 in figure strings; no caret in therm1CTxt args; word count >= 6000; NO words field; exercises census 2/3/3/3/2/2; explains >= 40 chars.)
