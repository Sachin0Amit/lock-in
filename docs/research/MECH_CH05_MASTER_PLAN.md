# MECH_CH05_MASTER_PLAN — ENGINEERING-MECHANICS ch.5 "Centroids, Centre of Gravity and Moments of Inertia" (ENG RUN 8, 2026-12-13)

On the MECH_CH04 pattern. Whole-chapter cadence: the chapter closes COMPLETE this run (4 seats, the live plannedLessons shape VERIFIED at book.ts lines 57-60 — FOUR lines, no fifth, no duplicate this time; no unit review is planned in this book's registry).

## The arc

Beer & Johnston's ch.9 'Distributed Forces: Moments of Inertia' (register RE-VERIFIED LIVE at the RUN 7 fire via catdir.loc.gov) compressed to four lessons, plus the GATE application census:

| # | id | title | Beer register | Others |
|---|---|---|---|---|
| 5.1 | `mech-centroids-by-composite-parts` | Centroids by Composite Parts | 9.1-9.5 (first moments, centroids by integration, composite plates/bodies, centre of gravity) | Hibbeler 9.1 'Centre of Gravity and Centroid'; NPTEL 112103108 M6 lecture 'Centroids Center of Mass' |
| 5.2 | `mech-pappus-guldinus-theorems` | Theorems of Pappus-Guldinus | 9.6-9.7 (surfaces and bodies of revolution) | Hibbeler 9.5; NPTEL M6 'Centroids Area of Moments' (the revolution register) |
| 5.3 | `mech-moments-of-inertia-parallel-axis` | Moments of Inertia and the Parallel-Axis Theorem | 9.8-9.11 (second moments, rectangular/polar, parallel axis, radius of gyration, composite areas) | Hibbeler 9.2-9.4 (area moment of inertia, composite sections, radius of gyration); NPTEL M6 |
| 5.4 | `mech-products-of-inertia-principal-axes` | Products of Inertia and Principal Axes | 9.12-9.14 (product of inertia, principal axes and principal moments, Mohr's circle for inertia) | Hibbeler 9.4 (principal moments of inertia); NPTEL M6 'Product of Inertia, Rotation of Axis and Principle Moments of Inertia' |

**Reference-scan law (v9.2 amendment 9) — this run's pass:** the Beer 9e ch.9 register was already live-verified at the RUN 7 fire (SOURCE_LOG 2026-12-12 block, re-read this run); the NPTEL 112103108 module-M6 register was fetched LIVE this run (three lectures: 'Centroids Center of Mass' 57:02, 'Centroids Area of Moments' 1:03:28, 'Product of Inertia, Rotation of Axis and Principle Moments of Inertia' 59:00 — nptel.ac.in/courses/112103108); the Hibbeler 14e ch.9 register via the Engineers Academy chapter playlist index (9-1 through 9-13 'Center of Gravity and Centroid' + the 10-series composite-area problems); the Drive inventory (`temporary-references/inventory.json`, 89 items) was scanned — NO statics text is on the Drive (Goldstein/Griffiths only for mechanics) — so the books-internet pair is Beer (book register) + NPTEL/Hibbeler (internet). SOURCE_LOG key: `eng-mech-ground-ch05`.

## The pin register (scripts/pin_check_mech5.py — 167/167 GREEN, engine-truth; the first draft's 58 hand slips were all caught by the engine and fixed from computed truth, none argued; the T-section Ix investigation caught the classic double-count: the flange shift term rides the CENTROID distance 185, not the edge distance 170)

**5.1 (centroids by composite parts):**
- W1 the chapter T-section (flange 200×30 on web 30×170, origin bottom-centre): A = 11,100 mm²; **ȳ = 5145/37 = 139.054054 mm**; x̄ = 0 by the mirror law.
- W2 semicircle r = 60: A = **5654.866776 mm²**, ȳ = 4r/3π = **25.464791 mm** (numeric strip-integration agrees).
- W3 triangle b = 120, h = 90: A = 5400, centroid h/3 = **30 mm** from the base.
- W4 quarter-circle area r = 80: x̄ = ȳ = 4r/3π = **33.953055 mm**; semicircular arc r = 100: ȳ = 2r/π = **63.661977 mm**.
- W5 the composite crown plate (T + semicircle crown r = 60 on the flange top at y = 200): A_plate = **16,754.866776 mm²**, ȳ_plate = **168.218190 mm**; minus the hole d = 40 at crown mid-height (y = 230): A_net = **15,498.229715 mm²**, ȳ_net = **163.208759 mm**; hole moved to y = 240 (E3): **162.397932 mm**.
- W6 composite body CG (120/80/60 N at x = 0/0.5/1.1 m): **x̄ = 106/260 = 0.407692 m**.
- W7 L-section (90×90 outer, 60×60 cut at the TOP-LEFT): A = 4500, x̄ = **57 mm**, ȳ = **33 mm** (two routes agree exactly: part-sum and whole-minus-cut).
- Exercises: E1 U-channel (base 160×30 + two webs 40×120 above): A = 14,400, ȳ = **65 mm**; E2 trapezoid (a = 80 top, b = 160 bottom, h = 120): A = 14,400, ȳ = h(2a+b)/3(a+b) = **160/3 = 53.333333 mm**.

**5.2 (Pappus-Guldinus):** T1 A = 2πȳL; T2 V = 2πȳA. Generation axis law: ȳ is measured from the AXIS OF REVOLUTION.
- W1 the torus (r = 50, R = 120): V = 2π²Rr² = **5,921,762.639635 mm³**; A = 4π²Rr = **236,870.505585 mm²**.
- W2 the cone (axis-leg 120, radius-leg 90): V = 2π·(90/3)·(120·90/2) = **1,017,876.019763 mm³** — agrees with (1/3)πr²h exactly.
- W3 the sphere (r = 75): V = 2π·(4r/3π)·(πr²/2) = **1,767,145.867644 mm³** = (4/3)πr³; surface = 2π·(2r/π)·(πr) = **70,685.834706 mm²** = 4πr².
- W4 the bowl (quarter-circle area r = 40 about the vertical flat edge): V = **134,041.286553 mm³** = 2πr³/3.
- W5 the machine part (cylinder r = 30, h = 80 + cone nozzle r = 30, h = 45): **226,194.671058 + 42,411.500823 = 268,606.171881 mm³**.
- W6 hemisphere shell (arc r = 120): A = **90,477.868423 mm²** = 2πr².
- E1 torus R = 90, r = 25: V = **1,110,330.495123 mm³**.

**5.3 (moments of inertia, parallel axis):**
- R1 rectangle 120×180: Ix = bh³/12 = **58,320,000 mm⁴**; I_base = bh³/3 = **233,280,000 mm⁴**; A·d² = **174,960,000 mm⁴** (PA identity exact).
- T1 the chapter T-section: flange I_base = b·tf³/12 + A_fl·185² = **205,800,000**; web I_base = **49,130,000**; **Ix_base = 254,930,000 mm⁴ EXACT**; centroidal part-sum: 450,000 + 12,666,179.693207 + 12,282,500 + 14,901,387.874361 = **Ic_T = 40,300,067.568 mm⁴** (cross-route Ibase − A·ȳ² agrees to 1e-9; d_fl = 1700/37, d_web = 2000/37); **k_base = 151.547483 mm, k_c = 60.254765 mm**.
- W2 circle r = 70: I = πr⁴/4 = **18,857,409.903173 mm⁴**; J = πr⁴/2 = **37,714,819.806345 mm⁴**; semicircle about the diameter = **9,428,704.951586 mm⁴**.
- W3 quarter-circle r = 90 about the edge: πr⁴/16 = **12,882,493.375127 mm⁴**; A·x̄² = 4r⁴/9π = **9,281,916.281119 mm⁴**; centroidal = **3,600,577.094008 mm⁴**.
- W4 U-channel Ix base = **47,520,000 mm⁴** exact. W5 hollow box (160×120 outer, 120×80 inner): **17,920,000 mm⁴** exact.
- E2 triangle 150×120: base **21,600,000**, centroidal **7,200,000**, PA closure A = 9000, d = 40 exact. E3 annulus R = 90, r = 50: **46,621,234.979273 mm⁴**.
- NUM law: the quarter-circle and L-section Ix re-integrated on a 400×400 grid (y² dA), both agree to 2e-3 relative; L-section Ix_base = 810,000 + 7,020,000 = **7,830,000 mm⁴ exact**.

**5.4 (products of inertia, principal axes):** P1 rectangle 100×80 about corner axes: Ixy = b²h²/4 = **16,000,000 mm⁴**; centroidal 0 by symmetry; product-PA identity Ixy = Ixy_c + A·x̄·ȳ exact.
- W2 right triangle (legs 120 on x, 90 on y) about the corner axes: Ixy = b²h²/24 = **4,860,000 mm⁴**; centroidal = −b²h²/72 = **−1,620,000 mm⁴**; closure −1,620,000 + 5400·40·30 = 4,860,000 exact.
- P3 quarter circle r = 90 about the corner axes: Ixy = r⁴/8 = **8,201,250 mm⁴**; centroidal = 8,201,250 − 29,160,000/π = **−1,080,666.281119 mm⁴**.
- P6 the corner-axes rectangle rotated 30°: Ix' = **5,610,260.206116**, Iy' = **38,123,073.127218**, Ixy' = **3,843,078.061835 mm⁴** (invariants: sum 43,733,333.33 fixed; det fixed to 1e-3).
- P7 principal axes about the corner: tan 2θ = −2Ixy/(Ix−Iy) = 32,000,000/9,600,000 = **10/3 exactly**; 2θ = **73.300757°**, θ₁ = **36.650378°**; Imean = **21,866,666.666667**, R = √(4,800,000² + 16,000,000²) = **16,704,490.414257**; **Imax = 38,571,157.080923, Imin = 5,162,176.252410 mm⁴**; det invariant at principal.
- P8 the 90° doubling read: Ix'(45°) = Imean − Ixy = **5,866,666.666667 mm⁴**.
- E1 unequal-leg composite (100×80 at the corner + 40×30 top-right): Ixy = 16,000,000 + 1200·120·95 = **29,680,000 mm⁴ exact**; Ix = **27,986,666.666667**; Iy = **44,106,666.666667 mm⁴**.

**Quiz keys (banked-disjoint against the 201-tuple live census + the mech chs 1-4 bank, pairwise spread ≥ 4):** 5.1 **[2,3,1,2,0]**; 5.2 **[3,1,0,2,2]**; 5.3 **[1,3,2,0,3]**; 5.4 **[0,2,3,1,3]**.

## The palette + detector contract

- DLD slate (2284c81f law, authored DIRECT on the slate — no warm hexes): ink `#1e293b`, mid `#64748b`, teal `#059669`, tealInk `#334155`, amber `#d97706` (the highlight seat), orange `#7c3aed`, red `#dc2626`, green `#2563eb`, panel `#e2e8f0`, sep `#fcd34d`→`#94a3b8`, faint `#94a3b8`, white `#ffffff`, paper `#ffffff`. The census is the 11-color slate; the verifier's Z4 pins it.
- Amendment-16 numbering-visibility law: circled badges ≥ 10.5 units, dark ink on a light disc, the semantic colour on the RING; chip labels ≥ 9.5 units with the pill width computed from the label; no white-on-white self-halo; the P17 detector (audit-svg-overlaps.page.js: TINY/BADGE + TINY/PILL + SMUDGE/SELF-HALO + label clearance) must return 0 issues per lesson at BOTH viewports.
- Amendment-15 superscript law: mm⁴, mm³, mm², m s⁻² as true Unicode superscripts in ALL plain-text fields; powers inside $...$ KaTeX only where Unicode cannot express them; no carets outside KaTeX/code.
- 8 SVG figures per lesson (body + solution figures), every solution figure referenced by its solution text, captions teaching, true-to-scale geometry recomputed by code (the pin engine is the source).

## The census reconcile (honest, recorded)

The live plannedLessons carries FOUR lines — 'Centroids by Composite Parts', 'Theorems of Pappus-Guldinus', 'Moments of Inertia and the Parallel-Axis Theorem', 'Products of Inertia and Principal Axes' — verified at book.ts lines 51-62 this run. No duplicate, no fifth line, no unit review in the plan. The verifier's Z census asserts plannedLessons [] after close and the four titles swapped into the lessons array.

## Seat specs

`docs/research/mech-ch05-wip/spec-501.md` … `spec-504.md` (four staged specs, self-contained per STEP 3b; the swarm wave runs 5.1+5.2 first, then 5.3+5.4; any empty response → ORCHESTRATOR-WRITES per the pointer, one seat at a time, commit-and-push immediately per seat).
