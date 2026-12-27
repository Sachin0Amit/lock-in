# spec-tom701.md — seat 7.1 'Turning-Moment Diagrams and the Flywheel' (tom701, ENG RUN 47)

SELF-CONTAINED SPEC. Output: docs/research/tm-ch07-wip/part-tom701.ts — exporting
`const lessonTom701: Lesson` (block grammar of ch-06.ts; helper family `tomV`-style,
palette constant block `c406`, font `f406`, ALL helpers self-contained in the part file —
copy the helper shapes from ch-06.ts's tomV family, rename the constants).

## Lesson identity
- id 'tom-turning-moment-flywheel', number '7.1', title 'Turning-Moment Diagrams and the Flywheel'
- prerequisites: ['tom-torque-planetary-drives']
- sources: ['roymech-flywheel','testbook-flywheel-governors-formulas','gate-2026-me-syllabus']
- concepts (8): 'the crank-effort diagram','the mean-torque line','the energy walk','the maximum fluctuation','the two coefficients','the flywheel sizing law','the rim geometry','the press duty'
- objectives (4): 'read a turning-moment diagram as an energy ledger against crank angle'; 'walk the energy level under and over the mean-torque line to price the maximum fluctuation'; 'size the flywheel inertia from the two fluctuation coefficients'; 'convert rim inertia into mass and cross-section for an engine and a press'

## THE REGISTERS (engine truth — pin_check_tm7.py C1-C2, g = 9.81; every number below is pinned)
REGISTER E (2-stroke engine): N = 300 rpm, ω̄ = 10π = 31.415927 rad s⁻¹, P = 20 kW;
T_mean = 2000/π = 636.619772 N·m; W_cyc = 4000 J EXACT; energy walk [0,+2000,−800,−1200]
→ cumulative [0,2000,1200,0]; ΔE = 2000 J; C_E = 0.5 EXACT; C_s = 0.02 →
I = ΔE/(ω̄²·C_s) = 1000/π² = 101.321184 kg·m²; ω swings 31.101767 ↔ 31.730086 rad s⁻¹
= 297 ↔ 303 rpm EXACT (C_s = 2·6/600 = 0.02); rim k = 0.45 m → m_rim = 500.351439 kg;
ρ = 7200 kg/m³, depth 0.12 m → A_rim = 0.024578 m², thickness 0.204818 m.
REGISTER P (press): 30 punches/min (T = 2 s), E_punch = 1500 J, motor 1 kW over the
0.1 s stroke → ΔE = 1400 J EXACT; ω̄ = 20 rad s⁻¹, C_s = 0.1 → I = 35 kg·m² EXACT;
k = 0.5 m → m_rim = 140 kg EXACT; ω swings 19 ↔ 21 rad s⁻¹ EXACT.

## The arc (write ~6,200 words; floor ≥ 6,000)
1. Opening para: ch.6 priced what a gear train carries; this chapter prices what the
   crank DELIVERS unevenly — the turning-moment diagram as the engine's honest diary.
2. heading 'The crank-effort diagram' — torque against crank angle; the four-stroke
   2π and two-stroke 4π… wait TWO-stroke cycle is 2π, four-stroke is 4π — say it right;
   our register is a 2-stroke at θ_cycle = 2π; the mean-torque line T_mean = W_cyc/θ_cycle;
   P = T_mean·ω̄. fig F1 (the TMD: the torque pulse over the cycle with the mean line and
   the shaded above/below areas) + callout (theorem): 'the areas above and below the mean
   line are EQUAL — the diary balances, or the engine would speed away'.
3. heading 'The energy walk' — integrate the torque-deviation: the energy level climbs
   under the pulse and drains under the resistance; our walk [0,+2000,−800,−1200] →
   cumulative [0,2000,1200,0]; E_max = 2000, E_min = 0; ΔE = 2000 J. fig F2 (the energy
   ladder against θ with the max/min marked). Para: the flywheel is the reservoir that
   absorbs the +2000 and gives it back.
4. heading 'The two coefficients' — C_E = ΔE/W_cyc = 0.5 EXACT; C_s = (ω_max−ω_min)/ω̄ =
   2(ω_max−ω_min)/(ω_max+ω_min); our ω swing 31.101767 ↔ 31.730086 = 297 ↔ 303 rpm EXACT.
   fig F3 (the speed band on the ω̄ axis). Para: the exam-register Cs values (0.002-0.05
   engine class, coarser for presses) named as conventions, not ours.
5. heading 'The flywheel sizing law' — ΔE = I·ω̄²·C_s → I = 1000/π² = 101.321184 kg·m²;
   the thin-rim model I = m·k²; rim mass m_rim = I/k² = 500.351439 kg at k = 0.45 m;
   ρ = 7200, depth 0.12 → A_rim = 0.024578 m² → thickness 0.204818 m. fig F4 (the rim
   cross-section with the pinned dimensions) + callout (warn): the classic trap — sizing
   I at ω_min² or forgetting C_s sits SQUARED inside ω̄².
6. heading 'The press duty' — REGISTER P whole: 30 punches/min, 1500 J per punch, motor
   1 kW over the 0.1 s stroke → ΔE = 1400 J; I = 35 kg·m² EXACT; m_rim = 140 kg at
   k = 0.5 m; ω 19 ↔ 21 rad s⁻¹. fig F5 (the press cycle power profile: the burst, the
   motor line, the flywheel's give-back shaded). Para: why presses run coarse C_s and
   still hold tolerance — the burst is short and the motor replenishes between.
7. heading 'What the flywheel cannot do' — the honest limit: the flywheel smooths the
   CYCLE, never the mean speed under a load change — that is the governor's office
   (7.2's hand-off); the division of labor stated crisply. fig F6 (the two-loop picture:
   cycle-level ripple → flywheel; load-level drift → governor).
8. terms block, quiz (5×5, key [0,0,0,2,4]), exercises census 3/3/3/3/2/1 (13 questions;
   solution step-arrays; solution figures: S1 the second TMD walk on the L2 question
   (a different walk pinned from the same law: [0,+900,−300,−600] → cumulative
   [0,900,600,0], ΔE = 900 J at W_cyc = 1800 J → C_E = 0.5 EXACT); S2 the press rim
   re-sizing panel on the L4 question (motor 1.2 kW over the 0.12 s stroke, E_punch
   = 1800 J → ΔE = 1656 J; ω̄ = 24 rad s⁻¹, C_s = 0.1 → I = 28.75 kg·m² EXACT;
   k = 0.5 → m_rim = 115 kg EXACT — pinned).

## Figure bar
SVG default, zero-overlap absolute, pinned numbers only, badges ≥ 10.5 dark ink on light
disc with the color on the ring, pill text haloed (paint-order stroke), labels ≥ 9.5, no
caret powers (Unicode superscripts only: rad s⁻¹, kg·m², N·m), aria-labels, dark-safe,
every body figure referenced by the prose, solution figures captioned for THEIR question.
All curve/geometry coordinates computed from the register values — never eyeballed.

## Output contract
Write early, enrich often (the staged law). Return: file path + word count + seated key +
figure census (6 body + 2 solution). Never touch any other file. Never change a pinned number.
