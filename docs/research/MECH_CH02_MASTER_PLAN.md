# MECH_CH02_MASTER_PLAN — ENGINEERING-MECHANICS ch.2 "Moments and Rigid-Body Equilibrium" (ENG RUN 3, 2026-11-29)

On the MECH_CH01_MASTER_PLAN pattern. Owner-approved whole-chapter cadence: the chapter closes COMPLETE this run.

## The arc

Beer & Johnston's chs 3-4 compressed to two lessons (their full section register re-verified live this run at catdir.loc.gov — see the SOURCE_LOG eng-mech-ground-ch02 block):

| # | id | title | Beer register |
|---|---|---|---|
| 2.1 | `mech-moments-couples-and-their-algebra` | Moments, Couples and Their Algebra | 3.3-3.8, 3.11-3.21 (transmissibility, moment about a point, Varignon, moment about an axis, couples, force-couple resolution, system reduction) + 4.2-4.9 (rigid-body equilibrium, supports census, two-/three-force bodies, determinacy, 3D equilibrium) |
| 2.2 | `mech-distributed-loads-and-their-resultants` | Distributed Loads and Their Resultants | 5.8 (distributed loads on beams) + 5.2-5.6 (the centroid machinery that fixes the line of action), Hibbeler 14e ch.4's distributed-load reductions |

**The census reconcile (pointer (b), recorded):** ch.2's plannedLessons are the honest TWO lines — no TOC-scan leaks, no unit-review seat; the chapter closes on this census (verifier Z asserts the 2 + 0 shape). The ch.3 'Engineering Aptitude...' leak line rides ENG RUN 4's reconciliation per the master-plan trim law.

## The pin register (pin_check_mech201.py — 96/96 GREEN, engine-truth; THE FIRST DRAFT HAD 5 CATCHES)

- **B05/B09/L20** were rounding/float-contamination catches (the cable arm 0.24 exact as 6/25; |N_A| = 480.740170 not ...848; 4800 N ↔ 489.463782 kg).
- **D-series REDESIGNED:** the first-draft boom had its cable anchors BELOW the tip — the cables pulled the same sense as the load about the x-axis (moment sum −18000, not 0): NO equilibrium was possible. The shipped witness anchors the cables ABOVE the tip.
- **L16 trapezoid centroid REPAIRED:** the first draft's 20/7 was measured from the WRONG end (self-consistent but physically false). Truth: 15/7 from the steep end, 20/7 from the shallow end; the alternate two-triangle split agrees.

**Global:** g = 9.80665 m/s² exactly (ch.1's census); W = 1500 N ↔ 152.957432 kg; 4800 N ↔ 489.463782 kg.

**2.1 (moments, couples, rigid-body equilibrium):**
- Scalar wrench witnesses: 200 N ⊥ on 0.25 m → 50 N·m; at 60° → 43.301270 N·m (arm 0.216506 m).
- Cross-product witness: r = (3, 4) m, F = (200, 150) N → M_z = −350 N·m (CW); r×F = (0, 0, −350); |r||F|sinθ = 350 with θ = 16.260205° (cosθ = 0.96).
- Varignon witness (exact): F = 500 N along (4/5, 3/5) at A = (6, 2) → components (400, 300), M_O = 6·300 − 2·400 = 1000 N·m; arm d = |6·(3/5) − 2·(4/5)| = 2 m; F·d = 1000 AGREES. Bracket witness: 260 N along (−5, 12)/13 at (7, 1) → (−100, 240), M = 1780 N·m; arm 89/13 m.
- Moment about an axis: r = (2, 3, 5), F = (30, −20, 60) → r×F = (280, 30, −130); about u = (2, 1, 2)/3 → M_a = 110 N·m exact. Door: 40 N at 0.9 m ⊥ → 36 N·m; at 30° off ⊥ → 31.176915 N·m.
- Couple witness: (0, 120) at (0.4, 0) + (0, −120) at (0.9, 0) → M = −60 N·m about O, P = (2, 1) AND Q = (−3, 5) — a free vector. Equivalent register: 120×0.5 = 60×1.0 = 240×0.25 = 60. Algebra: +45 − 60 = −15.
- Force transport: (0, 400) at (3, 0) → (0, 400) at O + 1200 N·m; moment about P = (1, 5) matches at 800 both ways.
- System reduction: (300, 0) at (0, 2) + (0, −400) at (3, 1) + couple −50 → R = (300, −400), |R| = 500; M_O = −1850; single resultant cuts the x-axis at 4.625 m (receipt 4.625·(−400) = −1850).
- 2D equilibrium: beam witness 1200 N at 2 m of a 6 m span → R_B = 400, R_A = 800 (ΣM_B cross-check 0). Lever: 600 N at 2 m ↔ 750 N at 1.6 m. Crank: cable through (0.4, 0.6) along (4, 3)/5, arm 0.24 m; T = 937.5 N. Cantilever plate: 600 N at 1.2 m → M_A = 720 N·m.
- Three-force ladder: A = (0,0), top B = (4, 3), W = 400 N at (2, 1.5); concurrency at (2, 3) → N_A along (2, 3), t = 400/3: N_A = (800/3, 400), |N_A| = 480.740170 N; N_B = 800/3 = 266.666667 N.
- Determinacy census: 2D has 3 equations; roller+pin = 3 (determinate); fixed = 3; two pins = 4 (indeterminate degree 1).
- 3D boom witness (the redesigned headline): O socket at origin; boom along +y to A = (0, 4, 0); anchors B = (2, 0, 4), C = (−2, 0, 4); cables |AB| = |AC| = 6 (units (1, −2, 2)/3, (−1, −2, 2)/3); W = 1500 N down at A. ΣM_x: −6000 + 2·(8T/3) = 0 → **T = 1125 N each**; forces (375, −750, 750) + (−375, −750, 750); reaction O = (0, 1500, 0) — everything at A sums to (0, −1500, 0), pure axial compression (the two-force-member close). Full force + moment sums zero to 1e-9; per-piece moments (−6000, 0, 0), (3000, 0, −1500), (3000, 0, 1500).
- Bearing census: ball-and-socket 3; journal 2 (radial); thrust 3; 6 equations in 3D. Shaft witness: belt (300 + 100) N on a 0.12 m pulley → couple 48 N·m about x + net force (0, 200, 0); bearings at x = 0, 0.8 → By = 100, Ay = 100; the bearings CANNOT supply the axial couple — the resisting 48 N·m must come from the machine the shaft drives.

**2.2 (distributed loads):**
- Rectangular: w₀L at L/2 (800×6 = 4800 N at 3 m).
- Triangular: w₀L/2; centroid L/3 from the PEAK, 2L/3 from zero (900×6/2 = 2700 N; 2 m from the peak, 4 m from zero; exact-Fraction integration receipts).
- Parabolic w = w₀(1 − x²/L²): R = 2w₀L/3; x̄ = 3L/8 from the peak (2400 over 4 → 6400 N at 1.5 m); the spandrel law y = kxⁿ: A = bh/(n+1), x̄ = (n+1)b/(n+2) from the zero end.
- Signature beam: 8 m, pin A + roller B; uniform 600 on [0, 4] (R₁ = 2400 at 2) + triangular peaking at 1200 N/m at x = 4, falling to zero at x = 8 (R₂ = 2400 at 16/3): R_B = 17600/8 = **2200 N**, R_A = **2600 N**; ΣM_B cross-check 20800 = 20800. (The mech202 engine caught two label slips in the first-draft spec wording — the 2700 N centroid ends and the "rising" description — both corrected to the engine truth here.)
- Cantilever triangle: 3 m, 0 at wall → 1200 at tip: R = 1800 N at 2 m from wall; M_A = 3600 N·m.
- Trapezoid 750 → 300 over 5 m: rectangle+triangle split 1500 + 1125 = 2625 N; x̄ = 15/7 m from the steep end (= 20/7 from shallow); alternate two-triangle split 1875 + 750 = 2625 agrees on 15/7.
- Cantilever uniform + couple: 500 over 4 m → 2000 N at 2 m; M_A = 2000·2 + 600 = 4600 N·m.
- Exercise witnesses (all engine-verified): triangle-full-span 0→1200/6 m → R_B = 1200, R_A = 2400; trapezoid beam 750→300/5 m → R_B = 1125, R_A = 1500; partial uniform 450 on [1, 4] of 6 m → R = 1350 at 2.5, R_B = 562.5, R_A = 787.5; parabolic cantilever M_A = 9600 N·m; composite 300-on-[0,4] + tri-0@4→600@6 → R_B = 2800/3 = 933.333333, R_A = 2600/3 = 866.666667; inverse design M = 3600 over 4 m peak-at-wall → w₀ = 6M/L² = 1350 N/m (R = 2700 at 4/3); superposition uniform 300 + tri peaking at 300 at A over 6 = trapezoid 600 at A → 300 at B: R_A = 1500, R_B = 1200 (x̄ = 8/3 from the steep end, both splits agree).

**Quiz keys (pinned, pairwise distinct, ≠ ch.1's 12031/20312/03120):** 2.1 [3,1,0,2,3] · 2.2 [1,0,2,3,1].

**The mech202 engine catches (recorded):** the first-draft spec wording carried two label slips the seat's engine refused — the 2700 N witness's centroid ends (truth: L/3 = 2 m from the PEAK, 2L/3 = 4 m from zero) and the signature beam's "rising" description (the pinned arithmetic R₂ at 16/3 fixes the triangle peaking at x = 4, falling to zero at B). The shipped lesson carries the engine truth; the master plan's pin lines are corrected to match.

## The figure register (v9.2 amendments 10-11)

All computed SVG in the vivid palette (the ch.1 c11 values, renamed c21; never blue/indigo; paper #fffdf5). 2.1 body: F1 the wrench/moment-definition two-panel (50 N·m ⊥ vs 43.301270 at 60°); F2 the Varignon decomposition (500 N at (6,2), components 400/300, arm 2 m, M = 1000); F3 the couple register (the 120 N pair + the equivalent family); F4 the force transport (equivalence about P = (1,5)); F5 the support census (roller/pin/fixed 2D + ball-socket/journal/thrust 3D with unknown counts); F6 the 3D boom cage (T = 1125, O = (0,1500,0) axial). 2.2 body: F1 the load-intensity concept (area = R at the centroid); F2 the standard-shapes panel (rect/tri/parabola with R and x̄); F3 the signature beam (R₁/R₂ + reactions); F4 the cantilever triangle (M_A = 3600); F5 the trapezoid double split (both give 2625 at 15/7). Every lesson ≥ 3 body + ≥ 3 solution figures (2.1: the beam FBD, the three-force ladder concurrency, the shaft-belt couple, the crank arm; 2.2: the mixed-beam replacement, the parabolic spandrel, the trapezoid split, the cantilever+couple). SVG text PLAIN (minus = U+2212, never a hyphen before a digit); aria-labels; every figure referenced by the prose. NO AI rasters (SVG expresses all of ch.2).

## Reference ground (amendment 9 — SOURCE_LOG eng-mech-ground-ch02 block)

beer-johnston-9e-toc (banked + TODAY's live catdir.loc.gov full section register for chs 3-4-5) · hibbeler-14e-statics (banked + today's ch.4 arc verification) · nptel-noc-engmech (banked + today's live course page 112106286, the K. Ramesh week 1-2 arc: Force Systems I/II → Equilibrium of Rigid Bodies I/II) · gate2026-me-section2 (banked) · sibling scan (engineering-mechanics ch.1 ITSELF — its FBD/component/equilibrium machinery is the direct prerequisite base; the geometry book's area lessons for the distributed-load integrals). Books AND internet both. STUDY-NEVER-REPRODUCE absolute.

## Integration plan (the orchestrator's contract)

1. Agents write `docs/research/mech-ch02-wip/v-mech201.ts`/`v-mech202.ts` (engine + pins, ALL GREEN) and `part-mech201.ts`/`part-mech202.ts` (the Lesson), prefix conventions: palette `const c21 = {...}` (the c11 values), font `f21`, helpers `mech2A*` (2.1) / `mech2B*` (2.2); exports `lessonMech201` / `lessonMech202`.
2. `scripts/assemble_eng2.py` (the assemble_eng1.py pattern): builds `ch-02.ts` from the two parts (drop part 2's byte-identical c21/f21 re-definitions), chapter tail status 'complete' + plannedLessons [], rebuilds `scripts/verify-eng-mech-ch02.ts` (the two v-file harnesses as async sections re-reading the SHIPPED chapter + Z: the CLOSED 2-of-2 census), book.ts swap (chapter2 import replaces the inline ch.2 object; STATUS refreshed).
3. Gates: verifier ALL GREEN; tsc lane-scoped 0 NEW engineering errors; lint 0; `bun run lib:pack` + `lib:check`; two routes 200 (repack first); e2e pairs ×3 viewports (1280/390/dark) on the gen-eng1-e2e.py pattern; the chapter-wide VLM light+dark sweep (sweep_vlm_eng2.sh + audit_vlm_eng2.sh).
4. Ledgers + pointer re-point (ch.3 'Structural Analysis' with the leak-line trim note) + PAT push per chapter close. With ≥45 min left: open ch.3 per amendment 8.
