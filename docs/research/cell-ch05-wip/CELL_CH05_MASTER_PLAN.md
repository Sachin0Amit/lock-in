# CELL CH.05 MASTER PLAN — 'The Energy Organelles' (exam-gap RUN 57, 2026-12-29)

Book: biology/cell-biology. Chapter 5, four lessons, whole-chapter swarm on
the ch.1-ch.4 shape (cell401..405 five-seat precedent; here 4 seats).

## The four lessons (exact ids, ship order)

| # | id | title | seat | export | helpers prefix |
|---|----|----|----|----|----|
| 5.1 | cell-the-two-power-plants | The Two Power Plants | A | lessonCell5A | cell5A |
| 5.2 | cell-the-endosymbiotic-evidence | The Endosymbiotic Evidence | B | lessonCell5B | cell5B |
| 5.3 | cell-the-plastid-family | The Plastid Family | C | lessonCell5C | cell5C |
| 5.4 | cell-the-maternal-lineage | The Maternal Lineage | D | lessonCell5D | cell5D |

Prerequisites resolve to WRITTEN lessons only: the 17 shipped ids carry the
`cell-` prefix (ch.1 cell-the-doctrines-arc ... ch.4 cell-membrane-assembly-
and-protein-targeting). Ch.5 lessons may cite each other in ship order only.

## The pin register

`pin_check_cell5.py` (109 checks, ALL GREEN pre-prose, re-run post-staging):
- R5.0 keys seated FREE: [4,1,1,0,2] / [2,2,1,4,3] / [2,1,4,3,4] / [4,2,0,3,4]
  vs the LIVE 1161-lesson 819-distinct census + the 17-key cell bank;
  whole-book 21 pairwise distinct.
- R5.1 the respiration ledger (2 net + 2 NADH glycolysis; link 2; TCA
  6+2+2; 10 NADH; P/O 2.5/1.5 -> 28 oxidative + 4 substrate = 32; GP-shuttle
  30; old register 34+4 = 38, the 36 variant), pmf (59.2 mV per pH unit at
  25 C; 150 + 59 = 209.2 ~= ~200 mV), sizes (mito 0.5-1.0 um x 1-4 um;
  liver 1000-2000; chloroplast 4-6 um; mesophyll 20-40), thylakoids
  (10-20 per granum x 10-100 grana = 100-2000), ribosome S non-additivity
  (50S+30S = 70S though 50+30 = 80; 60S+40S = 80S though 60+40 = 100;
  chloroplast 70S; animal mitoribosome ~55S refinement), Calvin ledger
  (9 ATP + 6 NADPH per G3P; 18 + 12 per glucose; 6 CO2), photolysis
  (2 H2O -> O2 + 4 H+ + 4 e-; 8 photons per O2; 2 NADPH per O2; P680/P700).
- R5.2 dates (1905 Mereschkowsky; 1967 Margulis J. Theor. Biol.), ancestry
  (mito <- alpha-proteobacteria; plastid <- cyanobacteria), gene transfer
  (13 of ~1100 = 1.18% / 98.82% nuclear), fission ladder 1-2-4-8, secondary
  endosymbiosis 2+2 = 4 membranes, the antibiotic register.
- R5.3 plastome 120-160 kb, ~120 genes (7.24x-9.66x mtDNA), chlorophyll
  a C55H72MgN4O5 ~ 893.5 / b C55H70MgN4O6 ~ 907.5 g/mol, lycopene =
  beta-carotene = C40H56 ~ 536.9, a:b ~ 3:1, carbon conservation 5+1 = 6.
- R5.4 mtDNA 16,569 bp circular; 37 = 13 + 22 + 2 (7+1+3+2 rosters; 12S +
  16S; no introns); D-loop ~1100 bp = 6.64%; copies 2-10 per organelle,
  liver 2,000-20,000, oocyte ~100,000; 13/1100 = 1.18%; bottleneck Var
  0.012/SD 0.1095 at n = 20 vs 0.048/0.2191 at n = 5 (the x4 law);
  threshold 60-90%; LHON 11778/MELAS 3243/MERRF 8344; pedigree 3+6 = 9
  descendants, paternal 0; Eve 1987, 150-200 kya.

## Sources (banked in SOURCE_LOG.md as openstax-bio2e-ch7-respiration / openstax-bio2e-ch8-photosynthesis / ncert11-cell / margulis-1967 / cann-1987)

OpenStax Biology 2e ch.7 (Cellular Respiration) + ch.10 (Photosynthesis),
CC BY 4.0 — cited as GROUND, reproduced nowhere. NCERT class 11 ch.8
(cell: the unit of life) — the NEET register (chloroplast dims, 70S
organelle ribosomes, grana). Margulis 1967 J. Theor. Biol. (title/journal
pin only). Cann/Stoneking/Wilson 1987 Nature (the Eve register).

## Seats

Launch 4 agents in ONE message, spec-spec-stat501-style self-contained,
~35-minute staged windows, save-often, engine v-files first (helpers +
figures), then theory, then exercises, then quiz. Output part files:
docs/research/cell-ch05-wip/part-cell501.ts .. part-cell504.ts.
Relaunch ladder on dead seats: smaller spec on staged remains; empty twice
-> orchestrator direct-write (the run-56 precedent).

## Assembly + gates

assemble_cell5.py (the assemble_stat6.py pattern) -> ch-05.ts (palette
deduped by per-seat prefixes; terminator-safe; TOUCH after). verify-cell-ch05.ts
(the verify-stat-ch06.ts pattern: engines re-run + Z census). Gates: scoped
tsc, lint, lib:pack + lib:check, routes 200, audit-svg-overlaps.sh on the 4
ids, e2e battery on the stat6 pattern, verify_topic_coverage + verify_toc_as_lessons.
Run-56 lesson: NO literal '*' in reader-facing fields (\\ast in math,
U+2217 in prose); every TeX command DOUBLE-backslashed; U+2212 minus in SVG.
