# MD_CH06_MASTER_PLAN — machine-design ch.6 'Bearings' (ENG RUN 60)

## Shape
3 seats, one per planned lesson (book.ts order, prereq chain 5.3 -> 6.1 -> 6.2 -> 6.3):

| seat | id | number | title | prereq | helper family | palette | key |
|---|---|---|---|---|---|---|---|
| A | md-journal-petroff-beyond | 6.1 | Journal Bearings: Petroff and Beyond | md-couplings-flexibility | mdT | c842 | [0,3,2,3,1] |
| B | md-rolling-l10-arithmetic | 6.2 | Rolling Bearings: the L10 Arithmetic | md-journal-petroff-beyond | mdU | c852 | [2,0,4,0,3] |
| C | md-selection-mounting-preload | 6.3 | Selection, Mounting, Preload | md-rolling-l10-arithmetic | mdV | c862 | [3,2,0,2,4] |

## Registers (scripts/pin_check_md6.py 77/77 ALL GREEN — write EXACTLY these)
- **M24 (6.1)** OUR full-film journal: **d = 50 mm (r 25), L = 75 (L/D 1.5), c = 0.05 (c/r 0.002)**, n = 1440 rpm (**n_s 24 rev/s**, omega **150.796447** rad/s), W = 3000 N, mu = 0.028 Pa·s (28 mPa·s, the SAE-10-at-60C band declared). **P = W/(d·L) = 0.8 MPa EXACT**; BCN mu·n_s/P = **8.4e-7 EXACT** (dimensionless); **Sommerfeld S = (r/c)²·(mu·n_s/P) = 0.21 EXACT** (deep full-film). **Petroff f = 2*pi²·(mu·n_s/P)·(r/c) = 0.008290467696915061 -> shipped 0.008290**; v = pi·d·n_s = **3.769911 m/s**; **T_f = f·W·r = 0.621785 N·m** and the DIRECT form 4*pi²·mu·n_s·r³·L/c lands the **SAME 0.6217850772686296 EXACT** (two forms, one physics); **Q_gen = T_f·omega = 93.762981 W** = f·W·v (cross EXACT); heat walk: c_oil 1900 declared, delta-T 30 declared -> **oil flow 1.644965 g/s = 5.921872 kg/h**. Petroff linearity (engine truth, never shipped): doubling P halves f.
- **M25 (6.2)** OUR deep-groove shelf 6208/6209/6210/6211 DECLARED: C 29,100/31,900/35,100/43,000 N. Spine seat 6210-class **C = 35,100 N**, pure radial **P_r = 13,000 -> L10 = (C/P)³ = 2.7³ = 19.683 EXACT million rev**; **L_h at n 720 = 455.625 EXACT h**; days at 8 h/day **56.953125 EXACT**. Reliability ladder a1 declared 1.00/0.53/0.21 at 90/96/99 percent: **L96 10.431990, L99 4.133430 EXACT million**. Combined load: X 0.56 / Y 1.4 / V 1 / e 0.42 declared; **Fa/(V·Fr) = 0.375 <= e so X,Y hold -> P_eq = 8680 EXACT N**; L10 = **66.124465 million**, L_h **1530.658921 h**. Roller compare at the SAME C/P: L10 = 2.7^(10/3) = **27.408118**, ratio 2.7^(1/3) = **1.392477**. Duty-cycle cube mean: P1 8000 @ 40%, P2 5000 @ 35%, P3 12000 @ 25% -> **P_m = 8796.029545** (sits between P2 and P3 — the surge owns the cube mean; numerator 6.8055e11 EXACT), **L10 63.542063 million, L_h 1470.881089 h**. Static glance: **C0 23,300 declared, P0 = max(0.6Fr + 0.5Fa, Fr) = max(6300, 8000) = 8000, s0 = 2.9125 EXACT**. Engine truth (never shipped): doubling C/P = 8x life at a = 3; 2^(10/3) = 10.079368.
- **M26 (6.3)** Selection walk on the 6.2 combined duty (P_eq 8680 N at n 720, demanded L_h 16,000 h): **L = 691.2 EXACT million rev**; **C_req = P·L^(1/3) = 8680·8.841676 = 76,745.744180 N — 1.784785x the 6211's 43,000: THE SHELF IS OVERRUN**. Honest routes: the roller exponent (a 10/3: **C_req = 61,716.436787**, still beyond the deep-groove shelf — the NU/cylindrical class territory) or the duty redesign. The 96 percent demand rides a1 0.53: **C_req = 8680·(691.2/0.53)^(1/3) = 94,833.623563** (growth **1.235686** = (1/0.53)^(1/3), +23.6 percent of C for +6 points of reliability). **DUPLEX PRELOAD: F_p = 400 N declared, working thrust F_a = 500: linearized sharing F_loaded = F_p + F_a/2 = 650 EXACT, F_unloaded = F_p − F_a/2 = 150 EXACT > 0 — both rings engaged, preload held; LIFT-OFF BOUNDARY F_a_max = 2·F_p = 800 EXACT** (at 900: F_unloaded = **−50 < 0** — the pair collapses to a single bearing). Hertz beat declared: delta ∝ F^(2/3), k ∝ F^(1/3), **k ratio (650/400)^(1/3) = 1.175667**. Fits declared: k6 on the shaft seat (+0.002/+0.018 mm), H7 in the housing (0/+0.035 mm); **DN = 50·720 = 36,000 EXACT** — grease territory.

## Key law (seated_keys.json, probe_md6_keys.py vs the FRESH LIVE census)
census 1,277 lessons / 922 distinct keys, dumped 2027-01-02T02:10:31.426Z; md bank 16 keys (chs 1-5); 42 carried seated keys excluded; pairwise spreads 5/5/5; each key >= 4 distinct digits; disjoint from LIVE + banks. Keys: md601 [0,3,2,3,1], md602 [2,0,4,0,3], md603 [3,2,0,2,4].

## Born-ELI5 (amendment 17) + hard laws per seat
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/Hence/(therefore ∴) step-array solutions (no step numbers), >= 2 with solution figures; >= 6 body figures in the seat's own design system; aria-label on every svg; fontSize >= 9.5; in-viewBox; labels on plates/haloed; NO caret (unicode superscripts only — mm², ³ fine); no raw $; quiz 5x5 on the seated key with explains >= 60 chars; formal definition callouts carry 'In five-year-old words: ...' glosses; warm coach voice; name-and-gloss at first use; home-first analogies; no template literals, no `$` anywhere in the ts; the dot helper uses `cy=`.

## Sources (SOURCE_LOG keys)
- eng-md-ch6-shigley-bearings — Shigley's (REAL BOOK): ch.11 'Rolling-Contact Bearings' 11.1-11.12 + ch.12 'Lubrication and Journal Bearings' 12.1-12.15, BOTH live-confirmed via the LoC ECIP TOC 2027-01-02.
- eng-md-ch6-khurmi-bearings — Khurmi & Gupta (REAL BOOK, Indian pole): ch.26 'Sliding Contact Bearings' pp. 962-995 + ch.27 'Rolling Contact Bearings' pp. 996-1020, live-confirmed via Google Books TOC 2027-01-02.
- eng-md-ch6-mrcet-bearings — MRCET MD-II UNIT-I 'BEARINGS' line (bearing modulus, full/partial, clearance ratio, heat dissipation), live-confirmed 2027-01-02.
- eng-md-ch6-gate-lines — the GATE ME design register (banked at book research).
- eng-md-ch6-tom-whirling-xref — OUR sibling lesson `tom-critical-speed-whirling` (internal obligation in 6.1's close).

STUDY-NEVER-REPRODUCE absolute: registers, exposition, every figure OURS; no book figure/example/number-table reproduced.
