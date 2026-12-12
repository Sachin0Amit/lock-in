# SPEC seat C — mod-the-radiation-laws (Modern Physics ch.1 'The Quantum Crisis', lesson 1.3)

EXAM-GAP LANE RUN 8, rotation slot 9 (physics/modern-physics). Pin register (GREEN 143/143):
docs/research/mod-ch01-wip/pin_check_mod1.py
LAW: ENGINE WINS OVER PROSE. You may not cite any number the pin register has not verified. Read it first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/mod-ch01-wip/part-mod1C.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonMod1C: Lesson`
2. ENGINE: /home/z/my-project/docs/research/mod-ch01-wip/v-mod1C.ts
   - imports countLessonWords + { lessonMod1C as lesson } from './part-mod1C'
   - ENGINE recomputes EVERY pinned number (E01..E25+), PINS audits the part (P01..P20+)
   - final line prints exactly `mod1C TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/mod-ch01-wip/v-mod1C.ts

## STAGED SAVES (mandatory). Skeleton first, then figures -> prose -> quiz -> exercises -> engine, engine each stage.

## Lesson identity
- id: 'mod-the-radiation-laws'; number: '1.3'; title: 'The Radiation Laws'
- prerequisites: ['mod-plancks-postulate']
- concepts (5-8): Stefan-Boltzmann law, radiated flux, Wien displacement law, energy density constant, radiation pressure,
  planetary equilibrium temperature, cosmic microwave background
- objectives: exactly 5
- sources: ['codata-2018', 'ipho-syllabus', 'ap-physics-2-ced']
- NO 'words' field

## THE VOICE: same Cengage law (formal definitions + symbolic restatement; roman example runs; single-idea callouts;
Exam corner: JEE Main 2026 physics, NEET, AP Physics 2 Unit 7, IPhO; derivation blocks; first-use terminology).

## Numbers you MUST use (from the pin register — no others)
- sigma = 2 pi^5 k^4/(15 h^3 c^2) = 5.670374419e-8 W m^-2 K^-4 (the identity is DERIVED in a derivation block and pinned).
- sigma T^4 census: 300 K -> 459.3002 W/m^2; 400 K -> 1451.615 W/m^2; 600 K -> 7348.803 W/m^2 (x16 on 2x T); 5778 K -> 6.32007e7 W/m^2.
- Wien b = h c/(k x_lambda) = 2.897771955e-3 m K with x_lambda = 4.965114231730742 solving 5(1 - e^-x) = x.
- lambda_max census: 5778 K -> 501.5 nm; 310 K -> 9.348 um; 2.72548 K (CMB) -> 1.06322 mm; 2700 K filament -> 1.07325 um;
  9940 K Sirius A -> 291.5 nm; 1450 K furnace -> 1.99846 um; 300 K -> 9.65924 um.
- The two-peak census at 5778 K: nu_max = x_nu kT/h = 3.39684e14 Hz (x_nu = 2.8214393721220787 solving 3(1-e^-x) = x);
  c/nu_max = 882.6 nm != lambda_max 501.5 nm — the peaks differ because the variable changes (honest teaching census).
- Earth's equilibrium temperature: T_eff = [S(1-A)/(4 sigma)]^(1/4) = 254.031 K with S = 1361 W/m^2, A = 0.306;
  without albedo 278.321 K. Earth intercepts pi R^2 S = 1.73545e17 W (R = 6.371e6 m).
- Energy density constant a = 4 sigma/c = 7.565733250280555e-16 J m^-3 K^-4; u_total(5778 K) = 0.843259 J/m^3;
  radiation pressure p = u/3 = 0.281086 Pa (Boltzmann's 1884 derivation lever).
- Photon energy at the Sun's peak: E = hc/lambda_max = 2.472178 eV.
- Historical: Stefan 1879 empirical, Boltzmann 1884 theoretical (radiation pressure), Wien 1893 displacement,
  the CMB at 2.72548 K (COBE/FIRAS). All in our own words.

## Figures (>= 4 body; builders mod1CFig1..N; SAME slate census + SVG laws — const c1C, f1C, mod1CTxt)
  Fig1 The sigma T^4 growth curve — flux vs T with the pinned census points (300->459.30, 400->1451.6, 600->7348.8).
  Fig2 The Wien hyperbola — lambda_max T = b as the rectangular hyperbola with the five pinned bodies marked
       (Sun 501.5 nm, filament 1073 nm, furnace 1998 nm, body 9348 nm, CMB 1.06322 mm) on a log axis sketch.
  Fig3 The two-peak census — the u(nu) peak at 3.39684e14 Hz vs the u(lambda) peak at 501.5 nm on one T axis, the
       882.6-vs-501.5 mismatch arrowed.
  Fig4 The Earth energy balance — the intercepted disc pi R^2 S, the re-radiating sphere 4 pi R^2 sigma T^4, the 254.031 K census.
Solution figures (>= 3): the flux-ratio panel for L4Q3 (16x), the hyperbola panel for L2Q1/L2Q3, the energy-balance panel
for L3Q1/L5Q2. Drawn values from each solution's own numbers.

## Quiz — 5 items x 5 options; pinned key [2,3,1,0,4]: Q1 (2) sigma T^4 growth; Q2 (3) Wien's hyperbola;
Q3 (1) the two-peak mismatch reason; Q4 (0) radiation pressure p = u/3; Q5 (4) Earth's 254.031 K census. explain > 40 chars.

## Exercises (census 2/3/3/3/2/2 = 15, steps arrays, terminal answers)
Pinned answers: L1Q1 sigma T^4 at 400 K = 1451.62 W/m^2; L2Q1 lambda_max at 1450 K = 1.99846 um; L2Q3 CMB 1.06322 mm;
L3Q1 Earth T_eff 254.031 K; L3Q3 u_total(5778) = 0.843259 J/m^3; L4Q1 solar surface flux 6.32007e7 W/m^2;
L4Q2 E_photon(501.5 nm) = 2.472178 eV; L5Q2 Earth intercepts 1.73545e17 W; L6Q1 the sigma-from-constants derivation;
L6Q2 the 882.6-vs-501.5 census. >= 3 solution figures.

## Formula cards: \sigma T^4; \lambda_{max} T = b; T_{eff} = [S(1-A)/(4\sigma)]^{1/4}; p = u/3; a = 4\sigma/c.

## Word floor: >= 6000 counted words (target 6,100-6,800).
