# TM_CH07_MASTER_PLAN.md — 'Flywheels, Turning Moments and Governors' (ENG RUN 47)

Registry order: theory-of-machines ch.7, THREE planned lessons (book.ts plannedLessons,
read this fire): 7.1 'Turning-Moment Diagrams and the Flywheel' (tom701),
7.2 'The Governor Family' (tom702), 7.3 'Sensitiveness, Stability, Hunting' (tom703).
Whole-chapter cadence; the 35-minute law may honestly stage 7.3 to RUN 48 (the
RUN 53 staged-close precedent) — specs bank always-parse, a staged seat never ships.

## REFERENCE GROUND (reference-scan-first, amendment 9; ≥2 sources, ≥1 real book)
1. `eng-tm-ch07-governor-chapter` — the Governors chapter PDF (rskr.irimee.in,
   TOM_Ch_6_Governor.pdf, 18 pp, fetched live 2026-12-27, transcribed to /tmp/tm7-refs/gov.txt):
   the classification arc (centrifugal vs inertia), Watt/Porter/Proell gravity family,
   Hartnell spring family, governor effort & power (the c-factor construction),
   sensitiveness/isochronism/hunting (§6.6), controlling-force stability F = ar−b / ar / ar+b
   (§6.7), insensitiveness (§6.8). Arc anchors + definitional ground only.
2. `roymech-flywheel` — Roy Mech 'Flywheels' page (roymech.org Useful_Tables/Cams_Springs/
   Flywheels.html, live-fetched 2026-12-27): E = I·ω²/2, I = M·k², the FES application census,
   the sizing pipeline (ω_min..ω_max against E_min..E_max), rotating-ring stresses.
3. `testbook-flywheel-governors-formulas` — the exam-register formula sheet (fetched live
   2026-12-27): flywheel-vs-governor master distinction, TMD work/mean-torque relations,
   ΔE, C_E, C_s, I = ΔE/(ω̄²C_s), Watt h = 895/N², Porter N² = (895/h)·(m+M(1+q)/2)/m,
   Proell with the a/e arm extension, Hartnell s = 2(a/b)²·ΔFc/Δr, effort P = mean sleeve
   force for the % change, power = effort × lift.
4. The GATE 2026 ME syllabus line carried from ENGINEERING_TOC_SURVEY.md ('flywheels and
   governors'), Khurmi & Gupta + Rattan named as the chapter poles in book.ts.
STUDY-NEVER-REPRODUCE absolute: every roster, witness and exercise below is OUR OWN,
engine-pinned in scripts/pin_check_tm7.py (68/68 ALL GREEN pre-prose).

## THE REGISTERS (engine truth — all pinned in pin_check_tm7.py, g = 9.81 m/s²)

### Register E — the engine TMD (seat 7.1)
2-stroke single-cylinder engine, N = 300 rpm, ω̄ = 10π = 31.415927 rad/s, P = 20 kW.
T_mean = 2000/π = 636.619772 N·m EXACT; W_cyc = T_mean·2π = 4000 J EXACT.
Energy walk over the cycle [0, +2000, −800, −1200] → cumulative [0, 2000, 1200, 0]:
E_max = 2000 J, E_min = 0, ΔE = 2000 J; C_E = ΔE/W_cyc = 0.5 EXACT.
C_s = 0.02 → I = ΔE/(ω̄²·C_s) = 1000/π² = 101.321184 kg·m².
ω_max = 31.730086, ω_min = 31.101767 rad/s → N_max = 303, N_min = 297 rpm EXACT
(C_s = 2(303−297)/600 = 0.02 ✓). Rim: k = 0.45 m → m_rim = I/k² = 500.351439 kg;
ρ = 7200 kg/m³, rim depth 0.12 m → A_rim = 0.024578 m², rim thickness 0.204818 m.

### Register P — the punching press (seat 7.1)
30 punches/min (cycle T = 2 s), E_punch = 1500 J, motor 1 kW over the 0.1 s stroke:
ΔE = 1500 − 1000·0.1 = 1400 J EXACT; ω̄ = 20 rad/s, C_s = 0.1 →
I = 1400/(400·0.1) = 35 kg·m² EXACT; k = 0.5 m → m_rim = 140 kg EXACT;
ω swings 19 ↔ 21 rad/s EXACT (C_s = 2·2/40 = 0.1 ✓).

### Register W — Watt & Porter (seat 7.2)
Watt: h = g/ω²; N = 60 → h = 0.248490 m; N = 120 → h = 0.062123 m; h·N² = 894.565
(the textbook's 895 is the rounded convention — stated honestly in prose).
Porter: m = 4 kg, M = 20 kg, equal arms (K = 1), h = 0.2 m → ω² = 294.3,
N = 163.819846 rpm; at h = 0.19 m → N₂, sensitiveness = 0.025978.

### Register H — the Hartnell (seats 7.2 + 7.3)
m = 2 kg balls, a = 0.15 m (ball arm), b = 0.10 m (roller arm), r₁ = 0.10 m at
N₁ = 300 rpm (ω₁ = 31.415927): Fc₁ = 197.392088 N; S₁ = 2(a/b)Fc₁ = 592.176264 N;
spring s = 16000 N/m → preload y₀ = 0.037011 m.
At N₂ = 330 rpm (ω₂ = 34.557519, a +10% step): equilibrium
2(a/b)·m·ω₂²·r = s(y₀ + (b/a)(r−r₁)) → r₂ = 0.135517 m; sleeve lift Δy = 0.023678 m;
S₂ = 971.024692 N; governor effort P = (S₂−S₁)/2 = 189.424214 N;
governor power = P·Δy = 4.485192 J. Sensitiveness = 30/300 = 0.1 EXACT.
Stability: reflected radial stiffness per ball s·b²/(2a²) = 3555.556 N/m > centrifugal
gradient m·ω₂² = 2388.444 N/m → STABLE. The controlling-force line
F(r) = 3555.556·r − 158.163 N — the STABLE form F = ar − b (negative intercept);
crosses N₁'s parabola at r = 0.100000 EXACT and N₂'s at r₂ ✓.
Isochronous comparator F = ar → ω² = a/m → N = 402.633696 rpm for ALL radii.
Unstable comparator F = ar + b named (the intercept sign decides).

### Register F — the friction dead-band (seat 7.3)
Porter sleeve friction F = 12 N, m+M = 24 kg: (N₂²−N₁²)/N² = 2F/((m+M)g) = 0.101937;
the mean-speed approximation (N₂−N₁)/N ≈ F/((m+M)g) = 0.050968 — the insensitiveness
band friction buys.

### Carried law (hand-off from ch.6, re-pinned)
ω_P = −ω_S/(2r) for the ring-fixed sun-driven planetary (the ch.6 F4 curve law),
verified at r = 0.75/0.9/1/2/3.5 — used in 7.3's flywheel-vs-governor division-of-labor
glance back at the planetary's own speed smoothing.

## SEATED KEYS (probed FREE vs the LIVE census, tm-ch06-wip/quiz_census.json,
1142 lessons / 800 distinct; pairwise Hamming ≥ 3; spread ≥ 3 distinct options;
disjoint from the ch.6 seated keys): tom701 [0,0,0,2,4], tom702 [0,0,1,0,3],
tom703 [0,0,2,3,2] (docs/research/tm-ch07-wip/seated_keys.json).

## SEAT SPECS
- spec-tom701.md — 7.1 'Turning-Moment Diagrams and the Flywheel': arc TMD → mean line →
  energy walk → ΔE/C_E/C_s → I sizing → rim geometry, registers E + P; 6 body + 2 solution
  figures; census 3/3/3/3/2/1 (13 exercises); quiz key [0,0,0,2,4].
- spec-tom702.md — 7.2 'The Governor Family': arc flywheel-vs-governor division → Watt →
  Porter → Proell glance → Hartnell → effort & power, registers W + H; 6 body + 2 solution
  figures; census 3/3/3/3/2/1; quiz key [0,0,1,0,3].
- spec-tom703.md — 7.3 'Sensitiveness, Stability, Hunting': arc sensitiveness → isochronism →
  the controlling-force diagram (stable/isochronous/unstable) → hunting → friction
  insensitiveness → the division-of-labor close, registers H + F + the carried law;
  6 body + 2 solution figures; census 3/3/3/3/2/1; quiz key [0,0,2,3,2].
