# TM_CH10_MASTER_PLAN — theory-of-machines ch.10 'Vibrations' (ENG RUN 53)

**Status:** banked BEFORE any prose (the verify-first + bank-first law). Pin engine
`scripts/pin_check_tm10.py` **172/172 ALL GREEN** (2026-12-29 08:07 UTC, after the
engine caught 22 hand-constant slips — the T_d/log-decrement family, the N_c family,
the safe-speed 23.717082, the whirl-peak r_peak = 1/√(1−2ζ²) = 1.002509). Keys seated
FREE vs the fresh LIVE census (1,182 lessons / 834 distinct keys, dumped
2026-12-29T08:20:57.001Z): tom1001 [1,2,1,3,4], tom1002 [2,0,0,4,3],
tom1003 [1,2,4,4,3], tom1004 [2,1,3,2,4] (pairwise spread ≥ 3, ≥ 4 distinct digits
each, disjoint from the live bank, the tm bank and every chs 1–9 seated key).

**Cadence:** whole chapter in THIS run — 4 seats, one per lesson, born-ELI5
(amendment 17) per docs/project/ELI5_PEDAGOGY.md. On the clean close with ≥ 45 min
left: the theory-of-machines book is COMPLETE (10 of 10 chapters) — book-close duties
run and the pointer advances to machine-design.

**Reference-scan-first ground (SOURCE_LOG keys this run):**
- `eng-tm-ch10-feynman-oscillator` — Feynman Lectures Vol. I ch.21 'The Harmonic
  Oscillator' + ch.23 'Resonance' + ch.24 'Transients' (REAL BOOK, Drive download
  162OIm2HjP-w2jOnC_PexuiwsiaqKBqbk, text-extracted, banked at docs/research/
  tm-ch10-wip/feynman-ch21-oscillator.txt + feynman-ch23-resonance.txt +
  feynman-ch24-transients.txt): the m·ẍ = −k·x equation and its linear-DE ubiquity,
  the general solution A·cos(ωt) + B·sin(ωt), the energy engine (½mv² + ½kx²),
  the damped e^(−βt) envelope and Q = 2π×(energy stored)/(energy lost per cycle),
  the forced steady-state + transient split, the resonance curve and its width ∝ 1/Q.
- `eng-tm-ch10-univphys-periodic` — University Physics 15e ch.14 'Periodic Motion'
  (REAL BOOK, Drive download 19uektj81YE8KvZlVSqUuRofH3agplBH6, ch.14 extracted,
  banked at docs/research/tm-ch10-wip/univphys-ch14-periodic.txt): SHM from the
  spring force, energy in SHM, the T = 2π√(m/k) period, damped oscillations with
  the under/critical/over regimes, forced oscillations and resonance with the
  amplitude-vs-drive-frequency curves (the low-frequency, resonance and
  high-frequency branches).
- `eng-tm-ch10-whirling-hannah` — Hannah & Stephens, Mechanics of Machines ch.15
  'Whirling of Shafts' (REAL BOOK page scans, internet download files.engineering.com,
  banked at docs/research/tm-ch10-wip/whirling.txt): the eccentric disc on the light
  shaft, the centrifugal-pull vs shaft-stiffness balance, the deflection equation,
  the sign behaviour y·e same sign below ω_c and opposite above (G between O and S),
  |y| → e asymptote.
- `eng-tm-ch10-critical-speed-web` — Wikipedia 'Critical speed' (live 2026-12-29):
  the Rayleigh-Ritz ω₁ ≈ g·Σwᵢyᵢ/Σwᵢyᵢ² formula, the n=1 simplification
  ω₁ ≈ √(g/y_max), the 75%-of-critical design practice, the accelerate-through rule.
- `eng-tm-ch10-isolation-web` — the transmissibility ground (Vibromera calculator
  page + Parker NHV isolation theory + NovaSolver/handcalcs formula pages, live
  2026-12-29): T = √(1+(2ζr)²)/√((1−r²)²+(2ζr)²), isolation begins at r > √2,
  T = 1 at r = √2 for EVERY ζ (the corner law), the undamped T = 1/(r²−1).

**STUDY-NEVER-REPRODUCE absolute:** every construction, register and drawing is OURS;
no book figure, example or number appears (University Physics' tuning-fork/athlete
examples, Feynman's 1-second/1000-second numbers, Hannah's own worked pairs are
theirs — ours differ below).

## THE REGISTERS (ours; engine scripts/pin_check_tm10.py, g = 9.81 m·s⁻²)

**R10a — the register oscillator (seat 10.1):** m = 2 kg, k = 800 N/m →
**ωₙ = √(k/m) = 20 EXACT rad·s⁻¹**. fₙ = 3.183099 Hz; **Tₙ = π/10 = 0.314159 s
EXACT-family** (quarter period 0.078540 s = π/40). Amplitude A = 0.05 m:
**v_max = A·ωₙ = 1 EXACT m·s⁻¹**, **a_max = A·ωₙ² = 20 EXACT m·s⁻²**.
**Energy ledger: ½kA² = 1 EXACT J = ½m·v_max²** (the swap closes exactly).
At x = A/2: PE 0.25 J (¼), KE 0.75 J (¾). At x = 0.03 m (the 3-4-5 phase triangle,
x/A = 0.6): **v = 0.8 EXACT m·s⁻¹**, KE 0.64 J + PE 0.36 J = 1 J EXACT.
At t = Tₙ/8: x = A/√2 = 0.035355 m.
**S10b the stiffness-family law:** m = 8, k = 800 → ωₙ = 10 EXACT (4× mass halves);
k = 200, m = 2 → 10 EXACT; k = 3200 → 40 EXACT (4× k doubles); k = 1600 OR m = 1 →
ωₙ = 20√2 = 28.284271 (both give the same — the √ ratio law).
**S10c the Rayleigh/static-deflection engine:** δ_st = m·g/k = 0.024525 m;
g/δ_st = 400 EXACT → √ = 20 EXACT — the third engine agrees exactly. The compressor
preview: m = 50, k = 20000 → δ_st = 0.024525 m, ωₙ = 20 EXACT (same squash,
same ωₙ).

**R10b — the damped register (seat 10.2; same oscillator):** **c_c = 2m·ωₙ = 80
EXACT N·s·m⁻¹**. ζ = 0.25 → c = 20 EXACT. **ω_d = 20√0.9375 = 19.364917 rad·s⁻¹**;
T_d = 0.324462 s; log decrement δ = ζ·ωₙ·T_d = 1.622311; per-cycle amplitude ratio
e^−δ = 0.197442; per-cycle ENERGY ratio 0.038983; envelope at t = 1 s: e^(−5) =
0.006738. **Q = 1/(2ζ) = 2 EXACT.** ζ = 0.05 → c = 4 EXACT, ω_d = 19.974984
(within 0.13% of ωₙ — damping barely retunes). ζ = 0.5 → ω_d = 10√3 = 17.320508;
ζ = 0.9 → ω_d = 8.717798, T_d = 0.720731 s.
**Critical ζ = 1 (c = 80 EXACT):** release x₀ = 0.05 at rest → x(t) =
x₀(1+ωₙt)e^(−ωₙt), no overshoot; at t = 1 s: 0.05·21·e⁻²⁰ = 4.27e−8 m (gone).
Underdamped first zero crossing at T_d/4 = 0.081116 s.
**Overdamped ζ = 2 (c = 160 EXACT):** roots −ωₙ(2±√3): fast −74.641016, slow
−5.358984; slow time constant 0.186603 s; release from 0.05 at rest → at t = 0.5 s
still 0.003695 m (7.4% left — sluggish). Critical damping family: m = 8, k = 800 →
c_c = 160 EXACT.

**R10c — the compressor register (seat 10.3):** m = 50 kg, k = 20,000 N/m →
**ωₙ = 20 EXACT rad·s⁻¹**; δ_st = 0.024525 m. Mount damping ζ = 0.1 → c = 200
EXACT N·s·m⁻¹. Run speed 1450 rpm → **ω = 151.843645 rad·s⁻¹**; **r = 7.592182**;
r² = 57.641239. **Undamped T = 1/(r²−1) = 0.017655.** Damped: 2ζr = 1.518436,
numerator √(1+(2ζr)²) = 1.818144, denominator 56.661581 → **T = 0.032088**
(**96.791% isolated**). **The corner law: T = 1 EXACT at r = √2 for EVERY ζ**
(engine-verified ζ ∈ {0, 0.1, 0.25, 0.5}); corner speed for this mount:
ω = 20√2 = 28.284271 rad·s⁻¹ → 270.094895 rpm.
**At r = 1:** T_res = √1.04/0.2 = 5.099020; magnifier M ≈ 1/(2ζ) = 5 EXACT at r = 1,
true peak M_peak = 1/(2ζ√(1−ζ²)) = 5.025189 at r_peak = √0.98 = 0.989949.
**Force ledger:** unbalance F₀ = 400 N → transmitted 12.835 N damped vs 7.062 N
undamped — damping WORSENS isolation at high r (the honest lesson). Magnifier at
the run speed = 0.017649 (far-field ~ r⁻²).
**Softer mounts k = 5000:** ωₙ = 10 EXACT; δ_st = 0.098100 m; r = 15.184365;
T_und = 0.004356 (halving ωₙ ≈ quarters the transmitted share in the far field).

**R10d — the shaft register (seat 10.4):** disc m = 6 kg, shaft stiffness k = 6000
N·m⁻¹ → **ω_c = √(k/m) = √1000 = 31.622777 rad·s⁻¹**; f_c = 5.032921 Hz;
**N_c = 301.975273 rpm**. δ_st = m·g/k = 0.009810 m; **g/δ_st = 1000 EXACT** →
√ = ω_c (the Rayleigh single-mass law, n = 1 of the Wikipedia Rayleigh-Ritz
formula).
**Eccentricity e = 0.0002 m (0.2 mm).** Whirl deflection undamped y = e·r²/(1−r²):
r = 0.5 → **+e/3 = 0.000066667 m** (heavy side out); r = 0.8 → +1.777778e =
0.000355556 m; r = 2 → **−4/3·e = −0.000266667 m** (self-centering); r = 5 →
−25/24·e = −0.000208333 m; r = 10 → −100/99·e = −0.000202020 m → |y| → e
asymptote. Speeds: r = 0.5 → 150.987636 rpm; r = 0.8 → 241.580218 rpm; r = 2 →
603.950545 rpm; r = 5 → 1509.876363 rpm.
**Damped whirl ζ = 0.05:** y/e at r = 1 = 1/(2ζ) = 10 EXACT; true peak y/e =
10.012523 at r_peak = 1/√(1−2ζ²) = 1.002509 (slightly ABOVE critical — the whirl
peak leans supercritical, unlike the magnifier's subcritical lean).
**The 75% rule:** safe ω = 0.75·ω_c = 23.717082 rad·s⁻¹ → 226.481454 rpm.
**Stiffness law:** k doubled → ω_c = 44.721360 (×√2), δ_st halved 0.004905,
g/δ_st = 2000 EXACT. Mass law: m doubled → ω_c = 22.360680 (÷√2).

## SEAT PLAN (one lesson each; ids tom- prefixed; prereq chain 9.3 → 10.1 → 10.2 → 10.3 → 10.4)

- **10.1 tom1001 'Natural Frequency by Three Engines'** (id
  `tom-natural-frequency-three-engines`, helper family tomD, palette c512): the
  spring-mass toy, m·ẍ = −k·x, ωₙ = √(k/m), the three engines (stiffness / energy /
  Rayleigh static deflection), the energy swap ledger, the 3-4-5 phase triangle, the
  stiffness-family laws, the compressor preview. Key [1,2,1,3,4]. Prereq
  `tom-gyroscopic-stability-priced`.
- **10.2 tom1002 'Damping: the Three Regimes'** (id `tom-damping-three-regimes`,
  helper family tomE, palette c513): the dashpot, c_c = 2m·ωₙ, ζ, the three regimes
  (under/critical/over) with the release witnesses, ω_d and the retuning law, the
  envelope walk, log decrement, Q. Key [2,0,0,4,3]. Prereq
  `tom-natural-frequency-three-engines`.
- **10.3 tom1003 'Isolation and Transmissibility'** (id
  `tom-isolation-transmissibility`, helper family tomF, palette c514): the forced
  oscillator, the magnifier M(r), resonance, the transmissibility curve, the corner
  law T = 1 at r = √2 for every ζ, the compressor ledger (96.791% isolated), the
  honest damping-hurts-at-high-r lesson, softer mounts. Key [1,2,4,4,3]. Prereq
  `tom-damping-three-regimes`.
- **10.4 tom1004 'Critical Speed and Whirling of Shafts'** (id
  `tom-critical-speed-whirling`, helper family tomG, palette c515): the Jeffcott
  light-shaft + eccentric disc, the whirl equation, y/e curve with the sign flip,
  self-centering, ω_c = √(k/m) = √(g/δ_st), the damped whirl peak leaning
  supercritical, the 75% rule, the stiffness/mass laws, the accelerate-through
  honesty. Key [2,1,3,2,4]. Prereq `tom-isolation-transmissibility`.

Every seat: ≥ 6 body figures + ≥ 2 solution figures (code-computed SVG, aria-labels,
amendment-16 label floors, dark-safe), quiz 5×5 on the seated key with explains ≥ 60,
exercises census 3/3/3/3/2/1 with step-array solutions on the Cengage staircase
(Sol. inline, Now,/So,/Hence, terminal ∴, NO step numbers), word floor ≥ 6000 counted,
caret law (no `^` outside KaTeX), raw-$ law, EVERY number from this plan at 6 dp with
EXACT ones marked proudly.

## CLOSE CHAIN (after assembly: assemble_tm10.py → ch-10.ts + book.ts)
verify-tm-ch10.ts (grown on the tm-ch08 verifier pattern) → scoped tsc
(tsconfig.tm-ch10.json) → eslint → bun run lib:pack (+4 exactly) + lib:check →
BUILD → e2e-tm10.sh (4 seats, PROD standalone, desktop/mobile/dark, quiz live on
seated keys) → amendment-16 SVG audit 0 issues ×4 → VLM sample light+dark →
ledgers (WORKLOG/PROGRESS/SOURCE_LOG/DETAILED_LOG/WORK_INVENTORY) → **commit + PUSH
at the gate (the RUN 52 amendment-20 precedent)** → ls-remote verify. Book-close
duties (tm book 10/10 COMPLETE) + pointer → machine-design IF ≥ 45 min remain.
