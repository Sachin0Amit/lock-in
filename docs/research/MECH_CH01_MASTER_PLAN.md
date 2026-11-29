# MECH_CH01_MASTER_PLAN — ENGINEERING-MECHANICS ch.1 "The Statics Frame" (ENG RUN 1, 2026-11-27)

Owner directive 2026-11-27 (the eng lane's first fire). Written on the GEO_CH03 pattern.

## The arc

The Engineering shelf's first book opens the way Beer & Johnston do (ch.1 Introduction → ch.2 Statics of Particles) but compressed to three lessons:

| # | id | title | Beer register |
|---|---|---|---|
| 1.1 | `mech-the-free-body-diagram-the-engineers-first-instrument` | The Free-Body Diagram: the Engineer's First Instrument | 1.1-1.5, 2.9-2.11 (the discipline: idealizations, units, the force species, Newton's laws, the FBD checklist) |
| 1.2 | `mech-force-vectors-and-their-resultants` | Force Vectors and Their Resultants | 2.2-2.8, 2.12-2.14 + ch.3's product sections (parallelogram law, components, rectangular components, unit vectors, direction cosines; the dot/cross identities FOLD here per the pointer's artifact trim) |
| 1.3 | `mech-equilibrium-of-a-particle-2d-and-3d` | Equilibrium of a Particle: 2D and 3D | 2.9, 2.11, 2.15 (the equilibrium equations, the two-cable solve, the pulley law, forces in space) |

**The artifact trim (pointer (b), recorded):** ch.1's plannedLessons carried the fold leak `'Identities'` — trimmed; the dot/cross identities live INSIDE 1.2 as its identities fold (a full section, not a lesson). Honest shape: **3 lessons, no unit-review lesson planned** — the chapter closes on this census (verifier Z asserts the 3 + 0 shape).

**The trim law going forward:** the ch.3 plan carries `'Engineering Aptitude Covering Logical Reasoning And Analytical Ability'` (a Drive-TOC leak, not a mechanics lesson) — rides ENG RUN 2's reconciliation. ch.2's shape (2 lessons) is honest as planned.

## The pin register (pin_check_mech101.py — 68/68 GREEN, engine-truth; FIRST DRAFT HAD 8 CATCHES, all engine-corrected)

**Global:** g = 9.80665 m/s² standard (exactly); 1 kg → 9.80665 N; 10 kg → 98.0665 N; 75 kg → 735.49875 N; a 600 N load ↔ 61.182973 kg; 1 kgf = 9.80665 N.

**1.1:** structural pins (the five FBD steps; the four force species; N3 pair = equal magnitude, opposite direction, different bodies).

**1.2 (vectors + identities):**
- Law of cosines resultant: P = 40 N, Q = 60 N, angle between = 60°: R² = 7600, R = √7600 = 20√19 = **87.177979 N**, angle from P = asin(60·sin60°/R) = **36.586776°** (law-of-sines agreement holds exactly).
- Components: 300 N → (240, 180); 400 N → (320, 240); 500 N → (400, 300) (the 3-4-5 family, cos = 4/5, sin = 3/5); the 3-4-5 angle = **36.869898°** (NOT 37° — the honest decimal lesson); 5-12-13: 260 N → (100, 240), angle = **67.380135°**.
- Component-sum resultant: F1 = 500 N (3-4-5) = (400, 300); F2 = 260 N (5-12-13, mirrored, x < 0) = (−100, 240); R = (300, 540), |R| = √381600 = 20√954 = **617.737835 N**, θ = **60.945396°**.
- Direction cosines: v = (2, 6, 9), |v| = 11; cos = (2/11, 6/11, 9/11); identity (4+36+81)/121 = 1 exact; axis angles **79.524318° / 56.944269° / 35.096801°**.
- Dot: a = (2,3,6) |a| = 7, b = (1,4,8) |b| = 9: a·b = 62; cos θ = 62/63, θ = **10.222179°**; a·a = |a|² = 49; perpendicular witness (4,1,−3)·(1,2,2) = 0.
- Cross: a×b = (0,−10,5); |a×b| = 5√5 = **11.180340** = |a||b|sinθ (the two identities AGREE exactly — the lesson's signature check); b×a = −a×b; a×a = 0; parallel witness (3,6,9)×(1,2,3) = 0; unit normal = (0,−2,1)/√5; parallelogram area = |a×b|.
- Pythagorean census: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (20,21,29), (9,40,41).

**1.3 (equilibrium):**
- 2D exact witness: W = 600 N down; cable A direction (−3, 4), cable B direction (4, 3): T_A = 96·(−3,4) = (−288, 384) → **480 N**; T_B = 72·(4,3) = (288, 216) → **360 N**; ΣFx = 0, ΣFy = 0 EXACTLY (Fraction arithmetic); the force triangle closes exactly.
- 3D radical witness: W = 600 N down −z; T1 = a(1,0,2)/√5, T2 = a(0,1,2)/√5, T3 = c(−1,−1,2)/√6: a = 100√5 = **223.606798 N**, c = 100√6 = **244.948975 N** (sympy exact; numeric equilibrium verified).
- 3D integer witness: T1 = p(2,3,6)/7, T2 = q(2,−3,6)/7, T3 = r(−4,3,12)/13 balancing 700 N down: p = **102.051282 N**, q = **306.153846 N**, r = 2275/6 = **375.416667 N** (sympy exact, all positive).
- Direction-cosine identity holds for every witness direction.
- Two-force particle: equal, opposite, collinear (structural); frictionless pulley: uniform tension (structural).

**Quiz keys (pinned, pairwise distinct):** 1.1 [1,2,0,3,1] · 1.2 [2,0,3,1,2] · 1.3 [0,3,1,2,0].

## The figure register (v9.2 amendments 10-11)

All computed SVG in the vivid palette (BOOK_FORMAT table; never blue/indigo; paper plate #fffdf5). 1.1: F1 the particle-with-forces census; F2 the incline contact decomposition (normal + friction); F3 the action-reaction pair. 1.2: F1 the parallelogram-law construction; F2 the 3-4-5 component triangle; F3 the 3D axis cage with (2,6,9) + its direction angles; F4 the cross-product right-hand diagram. 1.3: F1 the two-cable FBD with both directions; F2 the force triangle; F3 the 3D cable cage; F4 the closed polygon read. Every lesson ≥ 3 body + ≥ 3 solution figures; SVG text PLAIN (minus = U+2212); aria-labels; every figure referenced by the prose. NO AI rasters anywhere in ch.1 (SVG expresses all).

## Reference ground (amendment 9 — SOURCE_LOG run-1 block)

beer-johnston-9e-toc (LOC, live) · hibbeler-14e-statics (survey + live web) · nptel-noc-engmech (live) · gate2026-me-section2 (banked) · sibling scan (geometry written; linear-algebra planned → forward cross-references). STUDY-NEVER-REPRODUCE absolute.

## Integration plan (the orchestrator's contract)

1. Agents write `docs/research/mech-ch01-wip/v-mech1NN.ts` (engine + pins) and `part-mech1NN.ts` (the Lesson), prefix conventions: palette `const c11 = {...}`, font `f11`, helpers `mech1A*` (1.1), `mech1B*` (1.2), `mech1C*` (1.3); exports `lessonMech101/102/103`.
2. `scripts/assemble_eng1.py` (the assemble_cs8.py / assemble_run129.py pattern): builds `src/data/library/books/engineering/engineering-mechanics/ch-01.ts` from the three parts (Chapter object, `import type { Chapter, Lesson } from '../../../types'`), `scripts/verify-eng-mech-ch01.ts` (wrap the three v-files, redirect part imports to the shipped chapter, + Z section: the 3-lesson closed census, 9 remaining chapters planned), book.ts swap (chapter1 import, planned object → status complete, STATUS comment refreshed, the trim recorded).
3. Gates: verifier ALL GREEN; tsc lane-scoped 0 NEW errors; lint 0; `bun run lib:pack` + `lib:check`; three routes 200 (repack after pull); e2e pairs ×3 viewports (1280/390/dark) on the gen-geo129-e2e.py live-DOM-calibrated pattern; the chapter-wide VLM light+dark sweep.
4. Ledgers + pointer re-point (ch.2 'Moments and Rigid-Body Equilibrium') + PAT push per chapter close.
