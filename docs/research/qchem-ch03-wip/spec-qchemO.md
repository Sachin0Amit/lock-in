# SPEC seat O — qchem-hydrate-nmr-tour (Quantum Chemistry ch.3, lesson 3.6)

EXAM-GAP LANE RUN 40, rotation slot 10. Pin register (GREEN 266/266): docs/research/qchem-ch03-wip/pin_check_qchem3.py
LAW: ENGINE WINS OVER PROSE. No number outside your engine.

## Output files (exact paths)
1. PART: /home/z/my-project/docs/research/qchem-ch03-wip/part-qchem306.ts — `import type { Lesson } from '../../../src/data/library/types'` + `export const lessonQchemO: Lesson`
2. ENGINE: /home/z/my-project/docs/research/qchem-ch03-wip/v-qchem306.ts — bun-runnable; imports countLessonWords from '../../../src/data/library/types' + the lesson from './part-qchem306'; recomputes every pin below + the census (words >= 6000, quiz 5x5 key [3,1,1,1,0], exercises 15 = 2/3/3/3/2/2, steps arrays >= 2, >= 4 body figures, >= 3 solution-figure questions, identity exact); final line `qchemO TOTAL: N pass, M fail`; exit 1 on fail.
## STAGED SAVES MANDATORY.

## Lesson identity
- id: 'qchem-hydrate-nmr-tour'; number: '3.6'; title: 'A guided tour of the 13C NMR spectra of some hydrate formation'
- prerequisites: ['qchem-tunnelling-craft', 'qchem-the-box-solved']
- concepts: clathrate hydrate, structure I, cage occupancy, spherical box, quasiclassical register, 13C MAS NMR, chemical-shift census, hydration number
- objectives exactly 5; sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'seo2003-hydrate-nmr', 'usgs-kvenvolden-1980', 'mh21-hydrate-equilibrium']
- NO 'words' field. (The planned lesson name is kept verbatim — the chapter's closing tour: the model systems meet a real measurement register — methane clathrate hydrates.)

## Pinned register (recompute EVERY one)
- constants: h = 6.62607015e-34, hbar = 1.054571817e-34, u = 1.66053906660e-27, e = 1.602176634e-19, NA = 6.02214076e23, kB = 1.380649e-23; kT(273.15 K) = 0.023538 eV
- sI geometry: cubic cell edge a = 12.03 Å; 46 water molecules per cell; 2 small 5^12 cages (free radius 3.95 Å) + 6 large 5^12 6^2 cages (free radius 4.33 Å); unit-cell mass = 46 H2O + 8 CH4 (full) = 1.5888e-21 g; density = 0.9124 g/cm^3
- CH4 mass = 16.031300 u = 2.6639e-26 kg
- the spherical-box register: E_n = hbar^2 (n pi)^2/(2 m R^2) = h^2/(8 m R^2) (j0 zeros n pi; note E = h^2/8mL^2 with L = R — the SAME formula as the 1D box, one radius deep)
- CH4 in the small cage (R = 3.95 Å): E1 = 8.2471e-05 eV = 0.6650 cm^-1 = 0.00350 kT — QUASICLASSICAL: level spacing far below kT (the honesty: unlike the electron, a 16 u guest is classical in the cage)
- CH4 in the large cage (R = 4.33 Å): E1 = 6.8631e-05 eV; large/small ratio = (3.95/4.33)^2 = 0.8322
- the honesty ladder: the hard wall UNDERprices the observed rattle (the well's stiffness, not wall-to-wall flight, sets the frequency — the Kihara/vdW-P soft cell prices it); the 2.4 Å five-ring aperture would confine CH4 to only 2.2339e-04 eV = 0.0095 kT — the lock is CLASSICAL van der Waals contact + the hydrogen-bonded lattice, NOT quantum confinement
- occupancy census: hydration number n = 46/(2 theta_s + 6 theta_l); all full -> 5.75 (the ideal); (0.95, 0.99) -> 5.8673; (0.90, 0.97) -> 6.0367; the measured register ~5.9 (published 5.87-6.10)
- the 13C NMR register (Seo 2003, 13C MAS of sI methane hydrate at 243 K): small cage -4.3 ppm, large cage -6.7 ppm; the split 2.4 ppm; full-occupancy intensity ratio I_s/I_l = 2 theta_s : 6 theta_l = 1:3
- the yield + stability register: 170 v/v (1 m^3 hydrate releases ~170 m^3 STP methane — USGS Kvenvolden 1980 verbatim; published range 164-180); = 121.7 kg CH4 per m^3 hydrate; ~6.08 GJ/m^3 on the 50 MJ/kg LHV (6.75 on the 55.5 HHV); equilibrium pressure ~2.6 MPa at 273.15 K (MH21 Japan)

## Content plan (>= 6000 words)
1. Heading 'The Chapter's Closing Tour' — why a hydrate register closes the model-systems chapter: the guest-in-cage IS a model system, now measured; the honest framing of the planned lesson name.
2. Heading 'The Cage Architecture' — sI: 12.03 Å cell, 46 H2O, 2+6 cages, 3.95/4.33 Å radii, density 0.9124; figure: the unit-cell schematic; terms (clathrate, 5^12 cage, 5^12 6^2 cage, occupancy, hydration number).
3. Heading 'The Guest as a Model System' — the spherical-box derivation (j0 zeros; E = h^2/8mR^2, one radius deep); the 0.6650 cm^-1 floor; the QUASICLASSICAL honesty (0.00350 kT); figure: the cage ladder vs the kT marker; the aperture honesty (2.2339e-04 eV, the classical lock).
4. Heading 'Reading the 13C Spectra' — the two-line spectrum (-4.3/-6.7 ppm, split 2.4 ppm), the intensity census 1:3 at full occupancy, the occupancy census n = 46/(2 theta_s + 6 theta_l) with the 5.75 -> 6.04 walk; figure: the two-line spectrum + the intensity bars; the chemical-shift honesty (the cage field shifts the resonance; the SPLIT is the census).
5. Heading 'What the Register Is Worth' — 170 v/v, 121.7 kg/m^3, 6.08 GJ/m^3 (LHV), 2.6 MPa at 0 C; the energy honesty (nature's warehouse); exam corner (CSIR-NET's applied-quantum register; GATE CY materials context; the energy-chemistry crossover).
6. Quiz (5 items, key [3,1,1,1,0]).
7. Exercises: 15, census 2/3/3/3/2/2; use ONLY pinned numbers (hyd_E1_small 8.247e-05, hyd_E1_small_cm 0.6652, hyd_E1_large 6.863e-05, hyd_ratio 0.8322, hyd_kT_273 0.023538, hyd_E1_over_kT 0.0035, hyd_window_E 2.2339e-04 (eV), hyd_hydration_ideal 5.75, hyd_hydration_9599 5.8673, hyd_hydration_9097 6.0367, hyd_split_ppm 2.4, hyd_kg_m3 121.7, hyd_GJ_LHV 6.08, hyd_GJ_HHV 6.75, hyd_rho 0.9124, hyd_m_cell 1.5888); >= 3 solution figures.

## Figure plan
F1 the sI unit cell (2 small + 6 large cages drawn schematically); F2 the spherical-cage E ladder vs kT (the quasiclassical floor); F3 the two-line 13C spectrum (-4.3/-6.7 ppm, 1:3 bars); F4 the hydration-number census strip (5.75/5.87/6.04). Solution figures: the cage-vs-CH4 size sketch; the 170 v/v block arithmetic; the aperture-vs-cage confinement bars.
- KaTeX double-backslashed; SVG text plain (U+2212 minus, Unicode superscripts like 5¹² / cm⁻¹, no carets, no backslashes); vivid palette ONLY (#16a34a #166534 #65a30d #0d9488 #0f766e #d97706 #ea580c #dc2626 #fef3c7 #ffedd5 #fcd34d #5eead4 #ffffff); never blue/indigo; retired hexes banned (#3f6212 #365314 #6b7a72 #b45309 #9a6b2f #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd #b9c4bd #7c5a2e).
STUDY-NEVER-REPRODUCE: everything OUR OWN; the NMR shifts/yields are labeled with their registers (Seo 2003; USGS 1980; MH21).
Return: the two file paths + a 6-line content summary.
