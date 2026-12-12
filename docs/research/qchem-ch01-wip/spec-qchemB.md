# SPEC seat B — qchem-bohrs-chemical-seed (Quantum Chemistry ch.1, lesson 1.2)

EXAM-GAP LANE RUN 9, rotation slot 10 (chemistry/quantum-chemistry — the book's FIRST written chapter).
Pin register (GREEN 128/128): docs/research/qchem-ch01-wip/pin_check_qchem1.py
LAW: ENGINE WINS OVER PROSE. No number outside the register. Read it first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/qchem-ch01-wip/part-qchemB.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonQchemB: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch01-wip/v-qchemB.ts
   - imports countLessonWords + { lessonQchemB as lesson } from './part-qchemB'
   - ENGINE (E01..E30+ recompute every pinned number) + PINS (P01..P30+ audit the part)
   - final line exactly `qchemB TOTAL: N pass, M fail`; process.exit(1) if fail > 0
   - run: cd /home/z/my-project && bun docs/research/qchem-ch01-wip/v-qchemB.ts

## STAGED SAVES mandatory (skeleton -> figures -> prose -> quiz -> exercises -> engine).

## Lesson identity
- id: 'qchem-bohrs-chemical-seed'; number: '1.2'; title: "Bohr's Chemical Seed"
- prerequisites: ['qchem-the-crisis-registers']
- concepts: Bohr model, stationary state, angular momentum quantization, Bohr radius, Rydberg constant, spectral series,
  hydrogenic ion, ionization energy
- objectives: exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'nist-h-ionization']
- NO 'words' field.

## THE VOICE
Cengage rules as seat A. The lesson is the MODEL lesson: postulates stated formally, then the arithmetic ladder derived
step by step (derivation blocks), then the spectral census, then the hydrogenic ions, then the CHEMICAL reading (the
ionization-energy ladder of the periodic table as the seed Bohr planted). Definitions formal; example runs roman-listed.

## Numbers you MUST use (no others)
- Postulate ledger: stationary states; L = n hbar (hbar = 1.054571817e-34 J s); radiation only on jumps.
- R_inf = 10973731.568160 m^-1; R_H = 10967758.34 m^-1; mu/me = 0.9994556794; R_H c = 3.28805123e15 Hz.
- E ladder: R_inf hc = 13.605693123 eV; Bohr E_1 (reduced mass) = 13.598287264 eV; NIST ionization 13.598434599702 eV;
  the gap 1.08e-5 is the relativistic+QED margin (alpha^2 order); textbook rounding 13.6 eV; 1312.0 kJ/mol.
- Virial pair: KE_1 = 13.598287 eV (E = -KE); PE_1 = -27.196575 eV. KE via m v^2/2 = 13.605693 eV = R_inf hc (bare-mass).
- a0 = 4 pi eps0 hbar^2/(me e^2) = 5.29177210903e-11 m = 0.529177 A; r_2 = 2.1167 A; r_3 = 4.7626 A.
- Speeds: v_1 = alpha c = 2.187691e6 m/s (v_1/c = 1/137.036); v_3 = 7.29230e5 (1/n scaling).
- Series census (R_H, vacuum): Lyman alpha 121.568 nm (10.19872 eV); Balmer alpha 656.470 (1.88865 eV); Balmer beta
  486.274 (2.54968); Balmer gamma 434.173; Paschen alpha 1875.63 (0.66103); Brackett alpha 4052.28; Pfund alpha 7459.88;
  Balmer alpha frequency 4.56674e14 Hz; limits: Balmer 364.705 nm, Lyman 91.176 nm.
- Hydrogenic ions: He+ 54.393149 eV (4 x E_1), 5248.1 kJ/mol; Li2+ 122.384585 eV (9 x E_1), 11808.3 kJ/mol.
- Pickering coincidences: He+ 6->4, 8->4, 10->4 coincide EXACTLY with H Balmer alpha/beta/gamma (656.470/486.274/434.173 nm).
- Historical: Bohr 1913 ('Great Model' trilogy); Ritz combination principle 1908; Rydberg 1888; Pickering 1896 (the
  star series); Fowler 1912-13; Evans 1913 (the pure He+ tube that settled it). No invented quotes.

## Figures (>= 4 body, builders qchemBFig1..N; same slate census + helper laws as seat A, prefix qchemB*)
  Fig1 The energy ladder — n = 1..6 levels at -13.60/n^2 eV with the three series arrows (Lyman/Balmer/Paschen) color-coded.
  Fig2 The orbit census — r_n (n^2 growth) and v_n (1/n decay) side-by-side, the pinned values labelled.
  Fig3 The hydrogenic ladder — Z = 1, 2, 3 ground states at 13.598/54.393/122.385 eV with the Z^2 rule named.
  Fig4 The Balmer strip — Balmer alpha/beta/gamma on a wavelength axis with the 364.705 nm limit tick.
Solution figures >= 3 (the ladder panel, the hydrogenic panel, the strip panel — rebuilt from each solution's own numbers).

## Quiz (kind:'quiz' BLOCK; pinned key [3,1,2,4,0])
Q themes: the angular-momentum postulate L = n hbar; the n^2 radius law; the 13.6 eV ionization; the Z^2 hydrogenic
scaling; why He+ lines coincide with every other H Balmer line. 5 options each, explains > 40 chars, no carets.

## Exercises (census 2/3/3/3/2/2; steps-array solutions; terminal answer)
Pinned answers include: r_3 = 4.7626 A; v_3 = 7.2923e5 m/s; the He+ ionization 54.3931 eV (5248.1 kJ/mol);
the Balmer-alpha wavelength 656.470 nm from the R_H arithmetic; the Li2+ ground energy 122.3846 eV;
the Lyman-alpha photon 10.19872 eV; the He+ 8->4 line at 486.274 nm. >= 3 solution figures.

## Formula cards (>= 4, double-backslashed KaTeX)
E_n = -R_H hc/n^2 (in eV: -13.5983/n^2); r_n = n^2 a0; v_n = alpha c/n; 1/lambda = R_H (1/n1^2 - 1/n2^2).

## Word floor >= 6000 (target 6,100-6,800).
