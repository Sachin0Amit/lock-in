# TM_CH09_MASTER_PLAN — theory-of-machines ch.9 'The Gyroscopic Couple' (ENG RUN 52)

**Status:** banked BEFORE any prose (the verify-first + bank-first law). Pin engine
`scripts/pin_check_tm9.py` **134/134 ALL GREEN** (2026-12-29 02:20 UTC). Keys seated
FREE vs the fresh LIVE census (1,179 lessons / 831 distinct keys, dumped
2026-12-29T02:16:16.877Z): tom901 [4,0,3,1,1], tom902 [3,1,3,4,2], tom903 [1,4,0,3,3]
(pairwise spread ≥ 3, ≥ 4 distinct digits each, disjoint from the live bank, the tm
bank and every chs 1–8 seated key).

**Cadence:** whole chapter in THIS run — 3 seats, one per lesson, born-ELI5
(amendment 17) per docs/project/ELI5_PEDAGOGY.md. AMENDMENT 20 (protocol v9.10):
the gated chapter is PUSHED IMMEDIATELY at gate.

**Reference-scan-first ground (SOURCE_LOG keys this run):**
- `eng-tm-ch09-gyro-ground` — Mustansiriya University lecture PDF "Gyroscopic couple
  and Precession Motion" (10 pp, banked at docs/research/tm-ch09-wip/mustansiriya-gyro-ref.txt):
  the active/reactive force-couple distinction, the α_t/α_c decomposition (α_c = ω·ω_p
  = gyroscopic acceleration), the C = I·ω·ω_p derivation via δθ, the active/reactive
  gyroscopic couple planes (XOY active plane, OZ axis), the disc-on-arm Example 1 family.
- `feynman-vol1-ch20-gyro` — Feynman Lectures Vol. I §20-3 "The gyroscope" (REAL BOOK,
  banked at docs/research/tm-ch09-wip/feynman-vol1-ch20-gyro-ref.txt): the swivel-chair
  angular-momentum conservation demo, τ = Ω × L, the physical particle-path explanation
  of the sideways push, the honesty that uniform precession is A solution (nutation
  wobbles about the mean), "it moves sidewise instead of falling".
- `eng-tm-ch09-vehicle-register` — Coventry Arncademy gyroscopic-effects page (live
  2026-12-29): C_g = IωΩ_p, the ship pitching→yaw / rolling→none register, the aircraft
  pitch→yaw register, the four-wheel/two-wheel vehicle treatments, worked numerical
  archetypes (re-created with OUR numbers only).

**STUDY-NEVER-REPRODUCE absolute:** every construction, register and drawing is OURS;
no book figure, example or number appears (Coventry's 15/2400/0.5 aircraft example and
500/1.2/1500 stabilizer example are theirs — ours differ below).

## THE REGISTERS (ours; engine scripts/pin_check_tm9.py, g = 9.81 m·s⁻²)

**R9a — the spun disc (seat 9.1):** m = 8 kg, r = 0.20 m → I = ½·m·r² = 0.16 kg·m²
EXACT. N = 3000 rpm → ω = 314.159265 rad·s⁻¹ (= 100π EXACT). L = I·ω = 50.265482
kg·m²·s⁻¹ (= 16π EXACT). Precession ω_p = 2 EXACT rad·s⁻¹ (a full precession circle in
π = 3.141593 s). **G = I·ω·ω_p = 100.530965 N·m (= 32π EXACT)**. Gyroscopic
acceleration α_c = ω·ω_p = 628.318531 rad·s⁻². In δt = 0.01 s the axis turns δθ =
0.02 rad EXACT and |ΔL| = L·δθ = 1.005310 kg·m²·s⁻¹ = G·δt EXACT.
**S1b direction table (engine cross products):** spin +Y (left), precession +Z (up) →
active couple −X·G; spin +X, precession +Z → active +Y·G; spin +Z, precession +X →
active −Y·G. Reactive = −active ALWAYS. The couple axis ⟂ BOTH the spin and the
precession axes. Parallel spin/precession → G = 0 EXACT.
**S1d fat-spin law:** same G from ω = 628.318531 needs ω_p = 1 EXACT (doubled spin
HALVES the precession at fixed couple); I = 0.32 needs ω_p = 1 EXACT likewise.

**R9d — the aircraft (seat 9.2):** rotor I = 12 kg·m², ω = 314.159265 rad·s⁻¹ (3000
rpm), pitch rate ω_p = 0.6 rad·s⁻¹ → **G = 2261.946710 N·m**; at ω_p = 1.2 →
4523.893419 N·m (EXACTLY double).

**R9c — the ship stabilizer (seat 9.2):** rotor m = 480 kg, r = 1.10 m → I = 290.4
EXACT kg·m². N = 1200 rpm → ω = 125.663706 rad·s⁻¹ (= 40π EXACT). L = 36492.740264
kg·m²·s⁻¹. Gimbal precession ω_p = 0.15 rad·s⁻¹ → **G = 5473.911040 N·m (= 1742.4π
EXACT)**. A 6000 N·m wave couple asks ω_p = 0.164416 rad·s⁻¹ (easy range, < 0.2).
**S2e axis law:** rotor spins fore-aft (X): rolling (precession ∥ X) → G = 0 EXACT;
pitching (precession about transverse Y) → couple about vertical Z, magnitude I·ω·ω_p;
steering (precession about vertical Z) → couple about transverse Y, magnitude I·ω·ω_p.
Aircraft propeller: pitch-up → yaw couple; yaw → pitch couple; same law.

**R9e — the four-wheel vehicle (seat 9.2):** m = 1200 kg, I_w = 0.9 kg·m² per wheel
(×4), r_w = 0.30 m, track b = 1.5 m, CG height h = 0.6 m, engine rotor I_E = 2.0
kg·m² on a 2:1 driveline spinning OPPOSITE the wheels, v = 15 m·s⁻¹ (54 km/h), R = 40
m. ω_p = v/R = 0.375 EXACT. ω_w = v/r_w = 50 EXACT. **C_w = 4·I_w·ω_w·ω_p = 67.5
EXACT N·m**. ω_E = 100 EXACT. **C_E = 75 EXACT N·m**. Net reactive couple in the
wheels' press-outer direction: C_w − C_E = **−7.5 EXACT N·m** (the engine sense WINS
→ presses the INNER wheels). F_c = m·v²/R = 6750 EXACT N; centrifugal couple F_c·h =
4050 EXACT N·m. W = 11772 EXACT N; static per wheel 2943 EXACT N. Per-wheel transfer:
gyro |net|/(2b) = 2.5 EXACT N, centrifugal 4050/(2b) = 1350 EXACT N. **Outer wheel =
4290.5 N, inner = 1595.5 N** (sum = W/2 EXACT; inner still grounded). Gyro share of
the transfer = 2.5/1350 = 0.001852 (0.185%). Tip-limit: v²_tip = g·b·R/(2h) = 490.5
EXACT → **v_tip = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹**. Direction identity (engine):
forward-rolling LEFT turn: L along +Y, ω_p along +Z → active on wheel −X, reactive on
frame +X → the left/inner side rises, the right/outer side presses (cross(X,Y) = Z).

**R9b — the disc on an arm (seat 9.3):** m = 6 kg, r = 0.15 m → I = 0.0675 EXACT
kg·m². Arm l = 0.35 m → gravity couple C = m·g·l = 20.601 EXACT N·m. N = 900 rpm →
ω = 94.247780 rad·s⁻¹ (= 30π EXACT). L = 6.361725 kg·m²·s⁻¹ (= 2.025π EXACT). **ω_p
= C/(I·ω) = 3.238273 rad·s⁻¹**. Small-precession law: ω_p/ω = 0.034359 < 0.05. Spin
doubled (1800 rpm, ω = 188.495559): ω_p = 1.619136 rad·s⁻¹ — EXACTLY half. Precession
period T = 2π/ω_p = 1.940289 s. **Forged-rotor law:** same mass at r = 0.20 → I =
0.12 EXACT kg·m² (16/9 = 1.777778×) → ω_p = 1.821528 rad·s⁻¹ = ω_p × (9/16) EXACT.

**R9f — the two-wheeler (seat 9.3):** m = 200 kg (machine + rider), CG height h = 0.7
m, I_w = 0.8 kg·m² per wheel (×2), r_w = 0.30 m, engine rotor I_E = 0.4 kg·m² on a
2:1 driveline spinning the SAME sense as the wheels, v = 10 m·s⁻¹ (36 km/h), R = 40
m. ω_p = 0.25 EXACT. ω_w = 33.333333 rad·s⁻¹ (= 100/3 EXACT). C_wheels = 13.333333
N·m; ω_E = 66.666667 (= 200/3 EXACT); C_engine = 6.666667 N·m; **C_g = 20 EXACT
N·m**. F_c = 500 EXACT N; F_c·h = 350 EXACT N·m. W·h = 1373.4 EXACT N·m. Textbook
small-angle: tan θ = v²/(gR) + C_g/(W·h) = 0.269404 → **θ_textbook = 15.077764°**.
Exact solve W·h·sin θ = F_c·h·cos θ + C_g → **θ_exact = 15.105601°** (the
cos-correction costs 0.027837°). Gyro share of the lean demand = C_g/(F_c·h + C_g) =
20/370 = 2/37 EXACT = 0.054054.

## SEAT PLAN (one lesson each; ids tom- prefixed; prereq chain 8.3 → 9.1 → 9.2 → 9.3)

- **9.1 tom901 'The Couple Derived'** (id `tom-gyroscopic-couple-derived`, helper
  family tomA, palette c509): the spinning disc, the three axes (spin/precession/
  couple), α_c = ω·ω_p, the ΔL chord walk → G = I·ω·ω_p, active vs reactive couple,
  the S1b direction table, the fat-spin law. Key [4,0,3,1,1]. Prereq
  `tom-partial-balancing-honest-residue`.
- **9.2 tom902 'Ships, Aircraft and Turning Vehicles'** (id
  `tom-ships-aircraft-turning-vehicles`, helper family tomB, palette c510): the ship
  register (roll → 0 EXACT; pitch → yaw; steer → pitch), the stabilizer G = 5473.911040,
  the aircraft G = 2261.946710, the four-wheel full ledger (67.5 − 75 = −7.5 net;
  outer 4290.5 / inner 1595.5; v_tip 22.147690), the direction identity. Key [3,1,3,4,2].
  Prereq `tom-gyroscopic-couple-derived`.
- **9.3 tom903 'Gyroscopic Stability Priced'** (id `tom-gyroscopic-stability-priced`,
  helper family tomC, palette c511): the disc-on-arm toy (ω_p = 3.238273), the
  ω_p = C/(I·ω) hyperbola + doubling law, the forged-rotor 9/16 law, the two-wheeler
  lean (θ_exact 15.105601° vs textbook 15.077764°, the 2/37 gyro share), the
  stabilizer price (0.164416 vs 1.591550), Feynman's nutation honesty. Key [1,4,0,3,3].
  Prereq `tom-ships-aircraft-turning-vehicles`.

Every seat: ≥ 6 body figures + ≥ 2 solution figures (code-computed SVG, aria-labels,
amendment-16 label floors, dark-safe), quiz 5×5 on the seated key with explains ≥ 60,
exercises census 3/3/3/3/2/1 with step-array solutions on the Cengage staircase
(Sol. inline, Now,/So,/Hence, terminal ∴, NO step numbers), word floor ≥ 6000 counted,
caret law (no `^` outside KaTeX), raw-$ law, EVERY number from this plan at 6 dp with
EXACT ones marked proudly.

## CLOSE CHAIN (after assembly: assemble_tm9.py → ch-09.ts + book.ts)
verify-tm-ch09.ts (grown on the tm-ch08 pattern) → scoped tsc (tsconfig.tm-ch09.json)
→ eslint → bun run lib:pack (+3 exactly) + lib:check → BUILD → e2e-tm9.sh (3 seats,
PROD standalone, desktop/mobile/dark, quiz live on seated keys) → amendment-16 SVG
audit 0 issues ×3 → VLM sample light+dark → ledgers (WORKLOG/PROGRESS/SOURCE_LOG/
DETAILED_LOG/WORK_INVENTORY + pointer → RUN 53) → **commit + PUSH at the gate
(amendment 20)** → ls-remote verify.
