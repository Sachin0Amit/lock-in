# SPEC seat M — qchem-tunnelling-craft (Quantum Chemistry ch.3, lesson 3.4)

EXAM-GAP LANE RUN 40, rotation slot 10. Pin register (GREEN 266/266): docs/research/qchem-ch03-wip/pin_check_qchem3.py
LAW: ENGINE WINS OVER PROSE. No number outside your engine.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/qchem-ch03-wip/part-qchem304.ts — `import type { Lesson } from '../../../src/data/library/types'` + `export const lessonQchemM: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch03-wip/v-qchem304.ts — bun-runnable; imports countLessonWords from '../../../src/data/library/types' + the lesson from './part-qchem304'; recomputes every pin below + the census (words >= 6000, quiz 5x5 key [4,0,2,3,4], exercises 15 = 2/3/3/3/2/2, steps arrays >= 2, >= 4 body figures, >= 3 solution-figure questions, identity exact); final line `qchemM TOTAL: N pass, M fail`; exit 1 on fail.
## STAGED SAVES MANDATORY.

## Lesson identity
- id: 'qchem-tunnelling-craft'; number: '3.4'; title: 'The Tunnelling Craft'
- prerequisites: ['qchem-the-box-solved', 'qchem-postulates-read']
- concepts: finite square well, barrier penetration, evanescent wave, transmission coefficient, Gamow factor, alpha decay, ammonia inversion, scanning tunnelling microscope
- objectives exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'libretexts-rioux-ammonia', 'cern-ra226-chain']
- NO 'words' field. (GATE CY prices 'infinite and finite square wells; concept of tunnelling' verbatim.)

## Pinned register (recompute EVERY one)
- constants: h = 6.62607015e-34, hbar = 1.054571817e-34, me = 9.1093837015e-31, e = 1.602176634e-19, u = 1.66053906660e-27, alpha-structure = 7.2973525693e-3, c = 299792458; m_alpha = 4.001506179127 u = 6.6447e-27 kg
- kappa = sqrt(2m(V0-E))/hbar; the 4 eV work-function register: kappa = 1.0244e10 m^-1, decay length 0.976 Å
- STM: transmission per extra 1 Å gap = exp(-2 kappa a) = 0.1286 — each additional Å cuts the current by 7.78x (the exponential-craft honesty that makes the STM atomic-resolution)
- rectangular barrier, E << V0: T ~ 16 (E/V0) exp(-2 kappa a); electron E = 1 eV, V0 = 2 eV, a = 1 nm: kappa = 5.122 nm^-1, T = 2.8390e-04
- alpha decay register: Ra-226 -> Rn-222 (Z_d = 86), main alpha line 4.784 MeV (decay energy Q = 4.871 MeV), T½ = 1600 y; Po-214 -> Pb-210 (Z_d = 82), 7.833 MeV, T½ = 164.3 microseconds; Po-218 (Z_d = 84), 6.115 MeV, T½ = 3.10 min
- alpha speed at 4.784 MeV: v = 1.5186e7 m/s = 0.05067 c
- Gamow exponent G = 2 pi Z_d Z_alpha alpha c/v: Ra-226 -> G = 155.75 (G/2 = 77.88); Po-214 -> G = 115.99; Po-218 -> G = 134.48; delta-G = 39.76
- the naive-Gamow rate ratio e^(delta-G) = 1.689e17 vs the observed half-life ratio 3.073e14 — the naive model overprices by ~550x; the finite nuclear radius + pre-formation corrections close the gap (THE alpha-honesty)
- the Coulomb barrier top at the nuclear radius R = 1.2 x 222^(1/3) fm = 7.24 fm: V = 2 x 86 x 1.439965/7.24 = 34.20 MeV (vs the 4.784 MeV alpha — the impossible-classical crossing)
- Geiger-Nuttall: log T½ roughly linear in 1/sqrt(E_alpha) (slopes 280.5 vs 393.8 across the chain — same order; the Z-correction rides)
- ammonia inversion: double well, splitting 0.7933 cm^-1 -> 23.79 GHz = 9.84e-05 eV; the accepted barrier register ~2020 cm^-1 = 24.15 kJ/mol; the classical umbrella clock (950 cm^-1) vs the tunnelling clock ratio = 1197x

## Content plan (>= 6000 words)
1. Heading 'The Wall You Can Walk Through' — the finite well/barrier TISE craft, the evanescent exponential, kappa; figure: the barrier with decay tails.
2. Heading 'The Transmission Craft' — the 16(E/V0)exp(-2 kappa a) law; the 2.8390e-04 Illustration; terms (evanescent wave, transmission coefficient, penetration depth).
3. Heading 'The Alpha Craft' — the Coulomb barrier 34.20 MeV vs the 4.784 MeV alpha; Gamow's exponent; the Ra-226/Po-218/Po-214 census (1600 y / 3.10 min / 164 microseconds); figure: the Coulomb barrier with turning points; the naive-Gamow honesty (1.689e17 vs 3.073e14, the ~550x overprice and what closes it); figure: the Geiger-Nuttall line.
4. Heading 'The Ammonia Clock' — the double well, the 0.7933 cm^-1 split = 23.79 GHz, the 24.15 kJ/mol barrier, the 1197x clock ratio; the maser register.
5. Heading 'The STM Register' — the 7.78x per Å law; why the craft earns atomic resolution; exam corner (GATE CY 'concept of tunnelling'; CSIR-NET prices the barrier craft; the NEET/JEE modern register rides).
6. Quiz (5 items, key [4,0,2,3,4]).
7. Exercises: 15, census 2/3/3/3/2/2; use ONLY pinned numbers (tun_delta_4eV 0.976, tun_T_per_A 0.1286, tun_cut_factor 7.78, tun_T_rect 2.8390e-04, tun_v_alpha 1.5186, tun_G_Ra 155.75, tun_G_Po214 115.99, tun_dG 39.76, tun_V_top 34.2, tun_R_Rn 7.24, tun_rate_ratio 1.689e17, tun_T_ratio_obs 3.073e14, tun_nh3_GHz 23.79, tun_nh3_eV 9.84e-05, tun_barrier_kJ 24.15, tun_clock_ratio 1197.0, tun_G_Po218 134.48); >= 3 solution figures.

## Figure plan
F1 the barrier + evanescent tails (0.976 Å decay marked); F2 the Coulomb barrier + alpha line + turning points; F3 the NH3 double well + the splitting arrow; F4 the Geiger-Nuttall line with the three nuclides plotted. Solution figures: the STM gap-with-decay sketch; the G-comparison bars; the chain timeline (1600 y -> 3.10 min -> 164 microseconds).
- KaTeX double-backslashed; SVG text plain (U+2212 minus, Unicode superscripts, no carets, no backslashes); vivid palette ONLY (#16a34a #166534 #65a30d #0d9488 #0f766e #d97706 #ea580c #dc2626 #fef3c7 #ffedd5 #fcd34d #5eead4 #ffffff); never blue/indigo; retired hexes banned (#3f6212 #365314 #6b7a72 #b45309 #9a6b2f #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd #b9c4bd #7c5a2e).
STUDY-NEVER-REPRODUCE: everything OUR OWN.
Return: the two file paths + a 6-line content summary.
