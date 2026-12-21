# SPEC seat L — qchem-oscillator-and-rotor (Quantum Chemistry ch.3, lesson 3.3)

EXAM-GAP LANE RUN 40, rotation slot 10. Pin register (GREEN 266/266): docs/research/qchem-ch03-wip/pin_check_qchem3.py
LAW: ENGINE WINS OVER PROSE. No number outside your engine.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/qchem-ch03-wip/part-qchem303.ts — `import type { Lesson } from '../../../src/data/library/types'` + `export const lessonQchemL: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch03-wip/v-qchem303.ts — bun-runnable; imports countLessonWords from '../../../src/data/library/types' + the lesson from './part-qchem303'; recomputes every pin below + the census (words >= 6000, quiz 5x5 key [1,1,4,4,0], exercises 15 = 2/3/3/3/2/2, steps arrays >= 2, >= 4 body figures, >= 3 solution-figure questions, identity exact); final line `qchemL TOTAL: N pass, M fail`; exit 1 on fail.
## STAGED SAVES MANDATORY.

## Lesson identity
- id: 'qchem-oscillator-and-rotor'; number: '3.3'; title: 'The Oscillator-and-Rotor'
- prerequisites: ['qchem-the-box-solved', 'qchem-uncertainty-applied']
- concepts: harmonic oscillator, Hermite polynomials, zero-point energy, Morse potential, anharmonicity, rigid rotor, rotational constant, isotope shift
- objectives exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'hcl-spectroscopic-register', 'herzberg-handbook']
- NO 'words' field. (ch.2 already told the CO register — this lesson is the HCl register; never re-price CO's numbers.)

## Pinned register (recompute EVERY one)
- constants: h = 6.62607015e-34, hbar = 1.054571817e-34, c = 299792458, e = 1.602176634e-19, u = 1.66053906660e-27, NA = 6.02214076e23, kB = 1.380649e-23; hc/kB = 1.43877 cm·K; kT(300 K) = 0.025852 eV
- HCl reduced mass: mu = 1.00782503223 x 34.968852682/(1.00782503223+34.968852682) = 0.979593 u
- oscillator (omega~e = 2990.955 cm^-1, the Herzberg/CCCBDB register): hbar-omega = 0.370831 eV; ZPE = 0.185416 eV = 17.89 kJ/mol; v=1 = 0.556247 eV; v=2 = 0.927078 eV
- force constant k = mu omega^2 (omega = 2 pi c omega~) = 517.0 N/m; v=0 classical amplitude A = sqrt(hbar/(mu omega)) = 10.72 pm
- anharmonic Morse register (omega~e xe~ = 52.82 cm^-1): E_v = (v+1/2)omega~e - (v+1/2)^2 omega~xe: v=0 -> 1482.28, v=1 -> 4367.59 cm^-1; the 0->1 fundamental = 2885.31 cm^-1 (BELOW omega~e — the anharmonic honesty); D_e(model) = omega~e^2/(4 omega~xe) = 42350 cm^-1 = 5.250 eV; measured D0 = 427.8 kJ/mol = 4.433 eV -> D_e = 4.618 eV — the Morse overprices by ~0.6 eV; the census E_v peaks at v = 28
- rotor (B~e = 10.5934 cm^-1): I = h/(8 pi^2 c B~) = 2.6425e-47 kg m^2; r0 = sqrt(I/mu) = 1.2746 Å (the round-trip); E_J = B~ J(J+1): J=1 -> 21.1868, J=2 -> 63.5604, J=3 -> 127.1208 cm^-1; lines J->J+1 at 2B~(J+1): 0->1 = 472.0 um, 1->2 = 236.0 um
- temperatures: theta_rot = 1.43877 x 10.5934 = 15.24 K; theta_vib = 1.43877 x 2990.955 = 4303.7 K; J_max census (2J+1)exp(-hcB~J(J+1)/kT): 300 K -> J=3; 100 K -> J=1
- the population contrast: Boltzmann v>=1 at 300 K = 5.893e-07 (the oscillator is FROZEN while the rotor is HOT)
- isotopes: mu(DCl) = 2.01410177812 x 34.968852682/(2.01410177812+34.968852682) = 1.90441 u; B~(DCl) = B~(HCl) x mu(HCl)/mu(DCl) = 5.4490 cm^-1; omega~(DCl) = omega~(HCl) x sqrt(mu(HCl)/mu(DCl)) = 2145.12 cm^-1 (ratio 0.717203)

## Content plan (>= 6000 words)
1. Heading 'The Harmonic Craft' — TISE with the parabola; Hermite polynomials named (GATE CY prices them verbatim); the equally-spaced ladder + the ZPE floor; figure: parabola + ladder.
2. Heading 'HCl on the Parabola' — the mu arithmetic, hbar-omega, ZPE 17.89 kJ/mol, k = 517.0 N/m, amplitude 10.72 pm; Illustration: the amplitude.
3. Heading 'The Morse Honesty' — anharmonicity, the fundamental 2885.31 < 2990.955, D_e model 5.250 vs measured 4.618 eV; figure: Morse vs harmonic curve; table of E_v.
4. Heading 'The Rigid Rotor' — I, B~, the J ladder, the 472.0/236.0 um lines; the r0 round-trip honesty (spectroscopy measures bond lengths); figure: the comb.
5. Heading 'Hot Rotor, Frozen Spring' — theta_rot 15.24 K vs theta_vib 4303.7 K; J_max = 3 at 300 K vs v>=1 population 5.893e-07; exam corner (rotational/vibrational spectroscopy of diatomics is priced verbatim by GATE CY; CSIR-NET prices the constants craft).
6. Heading 'The Isotope Split' — DCl B~ 5.4490, omega~ 2145.12 (the sqrt-mu law).
7. Quiz (5 items, key [1,1,4,4,0]).
8. Exercises: 15, census 2/3/3/3/2/2; use ONLY pinned numbers (osc_mu 0.97959, osc_hw_eV 0.37083, osc_zpe 0.18542, osc_k 517.0, osc_A0 10.72, osc_fund 2885.31, osc_De_model 5.25, osc_De_actual 4.618, osc_theta_rot 15.24, osc_theta_vib 4303.7, osc_Jmax_300 3, osc_boltz_v1 5.893e-07, rot_r0 1.2746, rot_I 2.6425, rot_lam01 472.0, rot_lam12 236.0, rot_B_DCl 5.449, rot_w_DCl 2145.12, rot_EJ3 127.1208); >= 3 solution figures.

## Figure plan
F1 parabola + ladder + ZPE floor; F2 Morse vs harmonic with the D_e honest shortfall marked; F3 the rotor comb with the 2B~ spacing; F4 the hot-rotor/frozen-spring contrast panel (population bars). Solution figures: the amplitude sketch; the DCl isotope-shift double comb; the J->J+1 line census strip.
- KaTeX double-backslashed; SVG text plain (U+2212, Unicode superscripts like cm⁻¹, no carets, no backslashes); vivid palette ONLY (#16a34a #166534 #65a30d #0d9488 #0f766e #d97706 #ea580c #dc2626 #fef3c7 #ffedd5 #fcd34d #5eead4 #ffffff); never blue/indigo; retired hexes banned (#3f6212 #365314 #6b7a72 #b45309 #9a6b2f #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd #b9c4bd #7c5a2e).
STUDY-NEVER-REPRODUCE: everything OUR OWN.
Return: the two file paths + a 6-line content summary.
