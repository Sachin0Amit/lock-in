# GROUND — modern-physics ch.7 'Semiconductor Devices' (EXAM-GAP LANE RUN 67, job 555249, 2027-01-02)

pin_check_mod7.py **139/139 GREEN pre-prose** (the engine wins over prose — every
number below is engine-computed from CODATA-2018 constants + the standard
semiconductor register; textbook roundings are named as roundings).

## S0 the constants register

V_T = kT/e at 300 K = **25.852 mV**; V_T·ln10 = **59.53 mV** (the '60 mV per
decade' register named); ε₀ = 8.8541878128e-12 F/m; ε_Si = 11.7 ε₀ =
1.035939e-10 F/m; e = 1.602176634e-19 C (exact).

## Lesson 7.1 'Doping and Carriers' (id mod-doping-and-carriers)

- the band-gap register: Si 1.12 eV (the exam 1.1 register named), Ge 0.72
  (the exam 0.7 register named).
- n_i(Si): the published register **1.0e10 /cm³** (Misiakos/Green); the
  textbook **1.5e10 register** (named, the exam arithmetic's currency); the
  Ge register 2.4e13; the naive √(NcNv)exp(−Eg/2kT) formula gives **6.676e9**
  — the honesty beat: the formula misses the temperature-dependent gap.
- the mass-action ladders (1.5e10 register arithmetic): n_i² = 2.25e20;
  N_D = 1e16 → p = 2.25e4 /cm³; N_D = 5e16 → p = 4.5e3; N_A = 1e15 →
  n = 2.25e5; the np = n_i² identity.
- conductivity/resistivity (µn = 1350, µp = 480 cm²/V·s): σ at N_D = 1e16 →
  **2.162938 (Ω·cm)⁻¹** → ρ = **0.462334 Ω·cm**; intrinsic σ = 4.3979749e-6
  → ρ = 227377.4 Ω·cm (the ~2.3e5 register); copper 5.96e5 (Ω·cm)⁻¹ —
  275551× the doped Si, ~1.36e11× the intrinsic Si.
- the donor/acceptor levels: P 0.045 eV below Ec, B 0.045 eV above Ev;
  kT/level = 0.5745 (ionization near-complete at 300 K).
- history: the transistor 1947, the Nobel 1956.

## Lesson 7.2 'The p-n Junction' (id mod-pn-junction)

- V_bi (symmetric 1e16 cm⁻³ doping): engine **0.693353 V** — the 0.7 register
  named; Ge ~0.3 V; the asymmetric pair (1e15 × 1e17): **0.693353 V** — the
  same PRODUCT N_A·N_D = 1e32 → the SAME V_bi (the teaching beat).
- the depletion width (symmetric 1e16): **4.2378e-7 m = 0.42378 µm** (half
  each side); asymmetric (1e15 × 1e17): **9.516231e-7 m = 0.9516231 µm**,
  0.0099010 of it into the light side (the light side pays).
- the diode equation arithmetic: e^(0.6/0.025852) − 1 = 1.2010370e10;
  e^(0.1/0.025852) − 1 = 46.8549; +60 mV → ×10.18487 (the ≈60 mV/decade
  register); reverse −0.5 V → I/I₀ = −1 (saturation).
- the knee register: Si 0.7 V, Ge 0.3 V.
- history: Braun 1874, Shockley's junction theory 1949.

## Lesson 7.3 'Rectifiers and Transistors' (id mod-rectifiers-and-transistors)

- half-wave: V_dc = V_m/π = **0.31831 V_m**; ripple **1.21** (engine
  1.2112); efficiency **40.6%**; PIV = V_m; f_out = f_in.
- full-wave: V_dc = 2V_m/π = **0.63662 V_m**; ripple **0.48** (engine
  0.4834); efficiency **81.2%** (= 2 × 40.6); center-tap PIV = 2V_m, bridge
  PIV = V_m; f_out = 2f_in.
- the capacitor filter: ripple ≈ I/(2fC); the worked ledger V_m = 10 V,
  C = 100 µF, I = 50 mA, f = 50 Hz → Vr = **5.0 V**, V_dc ≈ 7.5 V.
- the worked dc ledgers at V_m = 20 V: HW 6.3662 V, FW 12.7324 V.
- history: Kilby 1958, Noyce 1959.

## Lesson 7.4 'Logic Gates Previewed' (id mod-logic-gates-previewed)

- truth tables (2-input rows): AND [0,0,0,1]; OR [0,1,1,1]; NAND [1,1,1,0];
  NOR **[1,0,0,0]**; XOR [0,1,1,0]; NOT [1,0].
- the identities: NAND = NOT·AND; NOR = NOT+OR; De Morgan (A·B)' = A'+B'
  → [1,1,1,0] and (A+B)' = A'·B' → [1,0,0,0].
- the transistor-as-switch regions: cutoff (both reverse), saturation (both
  forward), active (BE forward, BC reverse); the diode-logic OR/AND register.
- CROSS-REFERENCE: the CS shelf's digital-logic-design book owns the deep
  (dld-boolean-algebra-axioms, dld-gate-census-ic-families are WRITTEN).

## Lesson 7.5 'Three Configurations of a Transistor' (id mod-three-configurations-of-a-transistor)

- the α↔β ledger: β = 100 → α = 0.990099; β = 200 → α = 0.995025;
  β = 49 → α = 0.98; α = 0.99 → β = 99; α = 0.98 → β = 49; α = 0.975 →
  β = 39; α < 1 always (β = 1e6 → α = 0.999999).
- the configuration registers: CE — 180° phase inversion, input ~1 kΩ,
  output ~50 kΩ, the highest power gain; CB — no inversion, current gain
  α < 1; CC — no inversion, gain ~1 (the buffer), input ~750 kΩ register,
  output ~50 Ω register.

## Lesson 7.6 'Current Gains in a Transistor' (id mod-current-gains-in-a-transistor)

- the worked ledger: I_E = 5.0 mA, I_B = 0.05 mA → I_C = 4.95 mA, α = 0.99,
  β = 99; the I_E = I_B + I_C identity; β = α/(1−α).
- the base-fraction ladder: I_B = 2% of I_E → β = 49; 1% → 99; 0.5% → 199.
- the load line (V_CC = 10 V, R_C = 1 kΩ): I_C(sat) = 10 mA, V_CE(off) =
  10 V; the Q-point ledger I_B = 40 µA, β = 100 → I_C = 4 mA, V_CE = 6.0 V
  (in the active region).

## Lesson 7.7 'Special Purpose Diodes' (id mod-special-purpose-diodes)

- the Zener series-resistor ledgers: V_in = 12, V_z = 6.2, I_z = 20 mA →
  R_s = **290 Ω**; V_z = 5.1 → R_s = **345 Ω**; reverse-biased operation;
  the load holds V_z.
- the LED energy register: E(eV) = 1240/λ(nm): red 660 nm → **1.8788 eV**;
  green 550 → **2.2545**; blue 470 → **2.6383**; IR GaAs 940 → **1.3191**;
  the red LED knee ~1.9 V.
- the photodiode (reverse-biased), the solar cell (forward-biased
  generator, V_oc ~0.62 V register), the varactor (named).

## S8 THE SEVEN QUIZ KEYS (pin_check_mod7.py, probed FREE vs the live census)

- mod-doping-and-carriers **[2, 4, 0, 1, 0]**
- mod-pn-junction **[4, 2, 0, 0, 1]**
- mod-rectifiers-and-transistors **[2, 0, 0, 4, 1]**
- mod-logic-gates-previewed **[3, 1, 1, 2, 4]**
- mod-three-configurations-of-a-transistor **[0, 2, 3, 4, 0]**
- mod-current-gains-in-a-transistor **[0, 3, 2, 1, 1]**
- mod-special-purpose-diodes **[4, 1, 3, 4, 2]**
Book-wide: the 27 shipped keys (ch.1-6) + these 7 = 34 pairwise distinct;
all seven probed FREE against the live shipped library (>= 700-key bank).
