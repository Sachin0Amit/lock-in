# SPEC seat J — qchem-the-box-solved (Quantum Chemistry ch.3, lesson 3.1)

EXAM-GAP LANE RUN 40, rotation slot 10 (chemistry/quantum-chemistry ch.3 'The Schrodinger Craft and the Model Systems'). Chemistry-lane collision check NEGATIVE at STATE (the sibling rides physical-chemistry ch.9).
Pin register (GREEN 266/266, run BEFORE any prose): docs/research/qchem-ch03-wip/pin_check_qchem3.py
LAW: ENGINE WINS OVER PROSE. You may not cite any number your own engine has not recomputed. Read the register first.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/qchem-ch03-wip/part-qchem301.ts
   - starts `import type { Lesson } from '../../../src/data/library/types'`
   - exports `export const lessonQchemJ: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch03-wip/v-qchem301.ts
   - bun-runnable (`bun docs/research/qchem-ch03-wip/v-qchem301.ts`); imports `countLessonWords` from '../../../src/data/library/types' and the lesson from './part-qchem301'; recomputes every pinned number below inline (math only, no other imports) and asserts the lesson census (words >= 6000, quiz 5x5 with key [4,3,1,2,2], exercises 15 questions census L1..L6 = 2/3/3/3/2/2, every solution a steps array >= 2 lines, >= 4 body figures, >= 3 questions carrying solution figures, id/number/title/prereqs exact)
   - final line exactly `qchemJ TOTAL: N pass, M fail`; exit 1 on any fail
## STAGED SAVES MANDATORY — write partial files to the exact paths early and often (you may be killed at any minute; the orchestrator completes staged remains).

## Lesson identity
- id: 'qchem-the-box-solved'; number: '3.1'; title: 'The Box Solved'
- prerequisites: ['qchem-operator-craft', 'qchem-postulates-read']
- concepts: time-independent Schrodinger equation, infinite square well, boundary conditions, normalization, quantum number, node, degeneracy, finite well penetration
- objectives exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics']
- NO 'words' field (countLessonWords computes it).

## Pinned register (recompute EVERY one in your engine; quote only these roundings)
- E_n = n^2 h^2/(8 m L^2); electron, L = 1.0 nm: E1 = 0.376030 eV, E2 = 1.504121, E3 = 3.384272, E4 = 6.016483, E5 = 9.400752 eV
- psi_n(x) = sqrt(2/L) sin(n pi x/L); normalization integral sin^2 -> L/2; <x> = L/2; <x^2> = L^2(1/3 - 1/(2 pi^2)) = 2.82672e-19 m^2 at L = 1 nm
- orthonormality: <n=2|m=2> = L/2; <n=1|m=2> = <n=3|m=5> = 0 (numerical midpoint check)
- nodes: psi_n has n-1 interior nodes at x = kL/(n+1); n = 5 -> 4 nodes
- photon lines: 2->1 at 1099.06 nm; 3->2 at 659.44 nm; 4->1 at 219.81 nm (hc = 1239.841984 eV nm)
- 2D square degeneracies: sum nx^2+ny^2 = 2:1, 5:2, 8:1, 10:2, 13:2, 25:2, 50:3
- 3D cube degeneracies: sum 3:1, 6:3, 9:3, 11:3, 12:1, 14:6, 17:3, 18:3, 21:6, 27:4, 38:9
- cube energies at L = 1 nm: E(1,1,1) = 1.128091 eV, E(1,1,2) = 2.256182 eV, E(1,2,3) = 5.264423 eV
- finite-well penetration: kappa = sqrt(2m(V0-E))/hbar; E = 1 eV below V0 = 2 eV -> kappa = 5.122 nm^-1, decay length 0.195 nm
- v1 = pi hbar/(m L) = 3.64e5 m/s; wall force 2E1/L = 0.120 nN
- Boltzmann: E(1,1,1) = 3E1 vs kT(298.15 K) = 0.025693 eV -> population ratio 8.537e-20 (the ground state owns the cube)

## Content plan (Cengage voice; >= 6000 words)
1. Heading 'The Time-Independent Equation' — TISE from the postulates (cross-ref ch.2's operator craft), the stationarity idea; equation block -hbar^2/2m d^2psi/dx^2 + V psi = E psi.
2. Heading 'The Infinite Well, Solved' — derivation block (general solution -> boundary conditions kill the cosine -> quantization), terms (quantum number, node, degeneracy), the ladder table (n, E_n eV, nodes) at L = 1 nm.
3. Heading 'What the Wavefunction Says' — normalization, probability density, expectation values; Illustration (example block): <x^2> arithmetic.
4. Heading 'Two and Three Dimensions' — the 2D/3D census tables (degeneracies above), the accidental-degeneracy honesty for the cube; figure: the cube level map.
5. Heading 'The Finite Well and the Leak' — penetration depth 0.195 nm; figure: evanescent tail; the Boltzmann honesty (8.537e-20).
6. Quiz (5 items, key [4,3,1,2,2], explain >= 40 chars each).
7. Exercises: 15 questions, census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2, every solution a steps array with a final answer; >= 3 questions carry solution figures. Use ONLY pinned numbers (box_E1_meV 376.0, box_E4_eV 6.0165, box_lam21 1099.1, box_lam32 659.44, box_lam41 219.81, box_delta_nm 0.195, box_v1 3.64, box_F_wall 0.12, box_E111_eV 1.1281, box_E112_eV 2.2562, box_boltz 8.537e-20, box_x2 2.827, box_nodes_n5 4).

## Figure plan (>= 4 body SVGs, vivid palette, every label plain text)
F1 the well with psi_1/psi_2 standing waves (sine curves, nodes marked); F2 the ladder E n^2 with the 1099.06/659.44/219.81 photon arrows; F3 the 3D cube degeneracy map (level bars labelled with (nx,ny,nz) tuples); F4 the finite well with the evanescent tail + 0.195 nm decay length. Solution figures: psi_3 node positions; degeneracy bars; the 4->1 arrow on the ladder.
- KaTeX in TS strings: DOUBLE every backslash ('\\frac{h^2}{8mL^2}'); SVG <text> content is PLAIN (U+2212 minus '−', Unicode superscripts Eₙ, n² — never a caret, never a backslash).
- Vivid palette hexes ONLY: structure #16a34a, primary text #166534, mid #65a30d, teal #0d9488, teal ink #0f766e, amber #d97706, orange #ea580c, red #dc2626, panels #fef3c7/#ffedd5, sep #fcd34d, grid #5eead4, white #ffffff. NEVER blue/indigo (#3b82f6, #6366f1, #818cf8...) nor retired hexes (#3f6212 #365314 #6b7a72 #b45309 #9a6b2f #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd #b9c4bd #7c5a2e).
- No lone backslash-letter in any plain string (outside $...$); result fields of derivations carry math inside $...$ clause-wise; titles/labels plain.
- Exam corner callout: GATE CY prices 'particle in 1D, 2D and 3D-box' verbatim; CSIR-NET prices the well census.
STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and exercise is OUR OWN.
Return: the two file paths + a 6-line content summary.
