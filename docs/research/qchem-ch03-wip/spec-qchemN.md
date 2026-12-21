# SPEC seat N — qchem-delocalization-conjugation (Quantum Chemistry ch.3, lesson 3.5)

EXAM-GAP LANE RUN 40, rotation slot 10. Pin register (GREEN 266/266): docs/research/qchem-ch03-wip/pin_check_qchem3.py
LAW: ENGINE WINS OVER PROSE. No number outside your engine.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/qchem-ch03-wip/part-qchem305.ts — `import type { Lesson } from '../../../src/data/library/types'` + `export const lessonQchemN: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch03-wip/v-qchem305.ts — bun-runnable; imports countLessonWords from '../../../src/data/library/types' + the lesson from './part-qchem305'; recomputes every pin below + the census (words >= 6000, quiz 5x5 key [2,3,0,2,4], exercises 15 = 2/3/3/3/2/2, steps arrays >= 2, >= 4 body figures, >= 3 solution-figure questions, identity exact); final line `qchemN TOTAL: N pass, M fail`; exit 1 on fail.
## STAGED SAVES MANDATORY.

## Lesson identity
- id: 'qchem-delocalization-conjugation'; number: '3.5'; title: 'Delocalization and conjugation'
- prerequisites: ['qchem-conjugation-application', 'qchem-the-box-solved']
- concepts: particle on a ring, angular momentum quantization, cyclic polyene, aromatic 4n+2 census, degeneracy, annulene, delocalization
- objectives exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'atkins-mqm']
- NO 'words' field. (Lesson 3.2 priced the LINEAR polyenes — this lesson closes the CYCLIC census; never re-run butadiene's L_eff.)

## Pinned register (recompute EVERY one)
- constants: h = 6.62607015e-34, hbar = 1.054571817e-34, me = 9.1093837015e-31, e = 1.602176634e-19; hc = 1239.841984 eV nm
- particle on a ring: E_m = m^2 hbar^2/(2I), I = m_e r^2, the +-m degeneracy (m = 0 non-degenerate, every other level doubly degenerate); the quantization from psi(theta + 2pi) = psi(theta)
- benzene (r = 1.40 Å): I = 1.7854e-50 kg m^2; the ring quantum E_ring = hbar^2/(2I) = 1.9448 eV
- the 6-pi-electron census: m = 0 holds 2e, m = +-1 holds 4e -> CLOSED shell; HOMO m = +-1, LUMO m = +-2; dE = (4-1)E_ring = 5.8316 eV -> lambda = 212.5 nm
- benzene's observed register: the strong band ~203.5 nm, the weak ~254 nm — the free-ring model lands BETWEEN them (212.5); the vibronic detail is what the model misses (the honesty)
- cyclobutadiene (4 electrons): m = 0 filled (2e), the +-1 pair HALF-filled -> an open-shell census — the model's antiaromatic honesty (4n vs 4n+2 read straight off the level census)
- the annulene length census (uniform 1.40 Å per segment, r = N x 1.40/(2 pi)): filled m = (N-2)/4; dE = (2m+1) E_ring(N):
  [10]annulene: m = 2, r = 2.228 Å, E_ring = 0.7674 eV, dE = 3.8369 eV -> lambda = 323.0 nm
  [14]annulene: m = 3, r = 3.119 Å, E_ring = 0.3916 eV, dE = 2.7414 eV -> lambda = 452.3 nm
- the gap-closure law: dE ~ (2m+1)/r^2 with r ~ N — the redder-with-length law now on a ring; [14] lands on the carotenoid visible register
- benzene closed shell vs cyclobutadiene open shell = the 4n+2 rule read from the census (Huckel-adjacent honesty; the full MO machinery rides ch.6)

## Content plan (>= 6000 words)
1. Heading 'Around the Ring' — the craft: psi(theta) = e^{i m theta}, periodicity quantizes m; E_m = m^2 hbar^2/2I; the +-m degeneracy law; derivation block; figure: the ring + ladder.
2. Heading 'Benzene's Census' — the 6e closed-shell fill; dE 5.8316 eV -> 212.5 nm; the observed-register honesty (203.5/254 nm bands, the model lands between); Illustration: the census; figure: the fill map.
3. Heading 'The Open-Shell Honesty' — cyclobutadiene's half-filled +-1 census; the 4n/4n+2 rule read off the levels; the antiaromatic distortion note.
4. Heading 'The Annulene Census' — r = N x 1.40/2pi; the (2m+1)E_ring law; the [10] -> 323 nm and [14] -> 452 nm predictions (model predictions, honestly labeled); figure: the annulene lambda bars; the gap-closure law stated.
5. Heading 'What Delocalization Is Worth' — the model's worth and its edges (electron-electron repulsion ignored, the MO chapter cross-ref); exam corner (GATE CY 'Rotational motion: Angular momentum operators' + CSIR-NET's cyclic-census register).
6. Quiz (5 items, key [2,3,0,2,4]).
7. Exercises: 15, census 2/3/3/3/2/2; use ONLY pinned numbers (ring_E_m1 1.9448, ring_dE_bz 5.8316, ring_lam_bz 212.5, ring_lam10 323.0, ring_lam14 452.3, ring_Er14 0.3916, ring_r14 3.119, ring_m14 3, ring_dE14 2.7414, ring_dE10 3.8369, ring_r10 2.228); >= 3 solution figures.

## Figure plan
F1 the ring + the m-ladder (+-m degeneracy drawn); F2 benzene's 6e fill map (m = 0, +-1 closed shell); F3 cyclobutadiene's open-shell census; F4 the annulene lambda bars (212.5/323.0/452.3). Solution figures: the benzene HOMO-LUMO arrow strip; the r-proportional-N geometry sketch; the [10]-annulene census strip.
- KaTeX double-backslashed; SVG text plain (U+2212 minus, Unicode superscripts, no carets, no backslashes); vivid palette ONLY (#16a34a #166534 #65a30d #0d9488 #0f766e #d97706 #ea580c #dc2626 #fef3c7 #ffedd5 #fcd34d #5eead4 #ffffff); never blue/indigo; retired hexes banned (#3f6212 #365314 #6b7a72 #b45309 #9a6b2f #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd #b9c4bd #7c5a2e).
STUDY-NEVER-REPRODUCE: everything OUR OWN.
Return: the two file paths + a 6-line content summary.
