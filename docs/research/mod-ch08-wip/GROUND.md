# GROUND — modern-physics ch.8 'The Modern Synthesis' (EXAM-GAP LANE RUN 68)

Every number below is COMPUTED from the CODATA-2018 constants by
`pin_check_mod8.py` (runs GREEN before any prose). Never invent a digit:
if your lesson needs a number, it must be on this register (or computed
from these constants inside your engine v-mod8X.ts). Re-anchor rules:
values already shipped in chs 1-7 are re-quoted EXACTLY as shipped (the
right-hand column says where).

## S0 — the CODATA-2018 constants (exact where marked)

- h = 6.62607015e-34 J·s (SI-2019 exact); e = 1.602176634e-19 C (exact);
  c = 2.99792458e8 m/s (exact); k_B = 1.380649e-23 J/K (exact).
- m_e = 9.1093837015e-31 kg; m_p = 1.67262192369e-27 kg; m_n = 1.67492749804e-27 kg.
- R∞ = 1.0973731568539e7 /m (ch.3 register); R_H (reduced) = 1.0967758e7 /m.
- α = 7.2973525693e-3; 1/α = 137.035999084.
- μ_B = 9.2740100783e-24 J/T = 5.788382e-5 eV/T.
- Wien b = 2.897771955e-3 m·K.
- ε₀ = 8.8541878128e-12 F/m.

## S1 — the derived register (engine-computed; ship these digits)

- ħ = h/(2π) = 1.0545718176e-34 J·s [ch.5]; ħ/2 = h/(4π) = 5.2728591e-35 J·s [ch.5].
- hc = 1.9864458571e-25 J·m; hc = 1239.841984 eV·nm [ch.2/ch.5 register];
  h in eV·s = 4.135667696923859e-15.
- Compton λ_C = h/(m_e·c) = 2.426310238683092e-12 m = 2.4263102389 pm [ch.2].
- R∞·hc = 13.605693 eV [ch.3's E₁ = −13.6057 register].
- V_T(300 K) = k_B·300/e = 25.851999786435535 mV → the shipped 25.852 mV [ch.7].
- kT(300 K) = 0.025851999786435535 eV = 4.141947e-21 J [ch.5: 0.025852 eV].

## S2 — the photon price ladder (E = hc/λ, engine-computed)

- 500 nm → 2.479684 eV (E(500) = 1239.841984/500 = 2.479683968664005).
- 400 nm → 3.099605 eV; 250 nm → 4.959368 eV; 700 nm → 1.771203 eV.
- 656.47 nm (Balmer-α vacuum) → 1.888650 eV; 121.57 nm (Lyman-α) → 10.198585 eV.
- photon momentum p = h/λ: 500 nm → 1.32521403e-27 kg·m/s (p = E/c register).
- Duane-Hunt re-anchor: λ_min(50 kV) = 1239.841984/50000 = 0.02479684 nm
  = 24.796840 pm [the ch.4 continuous-limit register].

## S3 — the matter-wave ledger (engine-computed; ch.5 re-anchors exact)

- Electron λ(Å) = 12.264259661581493/√V — the shipped constant 12.264260:
  1 V → 12.264260 Å (textbook 12.27 named); 10 V → 3.878299; 54 V → 1.668954;
  100 V → 1.226426; 150 V → 1.001373; 1000 V → 0.387830 [all ch.5].
- λ = 1 Å at V = 150.41206504669498 → the shipped 150.412 V [ch.5].
- Proton: λ(1 V) = 0.2862114093831496 Å → the shipped 0.286211 Å; proton at
  100 V → 2.862114 pm [ch.5] (√(m_p/m_e) = 42.850352 register, m_p/m_e = 1836.15267).
- DG re-anchor [ch.5]: lattice d = 1.65 Å (the row spacing); the Bragg-plane
  register 2d = 1.82 Å; 44 V → λ = 1.848907 Å (NO first order, λ > 2d = 1.82);
  48 V → 1.770193 Å (the engine value at 48 V:
  12.264259661581493/√48 = 1.770193404256386); the 50-degree detector register.
- Thermal registers (E = kT at 300 K = 4.141947e-21 J):
  proton λ = 1.7800814333619646 Å → ship 1.780081 Å;
  neutron λ = 1.7788558509350494 Å → ship 1.778856 Å.
  (The classic 'thermal neutrons diffract like 1.8 Å X-rays' register.)

## S4 — the complementarity registers (engine-computed)

- The Englert duality bound V² + D² ≤ 1 (visibility × which-path knowledge):
  D = 0 → V ≤ 1 (pure wave); D = 0.6 → V ≤ 0.8 EXACT (1−0.36 = 0.64);
  D = 0.8 → V ≤ 0.6 (1−0.64 = 0.36); D = 0.28 → V ≤ 0.96 EXACT (1−0.0784 = 0.9216).
  Both faces at once, each dimmed by the other — the bound never broken.
- The uncertainty grammar re-anchor [ch.5]: Δx·Δp ≥ ħ/2. Electron confined
  to Δx = 0.1 nm → Δp ≥ 5.272859088230783e-25 kg·m/s → Δv ≥ 578838.1806073801
  m/s ≈ 5.79e5 m/s (a third of the Bohr speed α·c = 2.187691e6 m/s [ch.3]).
- α·c = 2187691.2636430627 m/s → the shipped 2.1877e6 m/s [ch.3].

## S5 — the deep-map door registers (engine-computed)

- QM door — particle in a box E_n = n²h²/(8mL²), electron, L = 1 nm:
  E₁ = 0.37603016261673744 eV → ship 0.376030 eV; E₂ = 4E₁ = 1.5041206504669498
  → 1.504121 eV; E₃ = 9E₁ = 3.384271 eV; the 1→2 jump ΔE = 3E₁ = 1.1280904878502123
  eV → photon λ = 1239.841984/1.1280904878502123 = 1099.0625288355668 nm →
  ship 1099.06 nm (the infrared named honestly — a box emits no visible line).
- Atomic door: μ_B = 9.2740100783e-24 J/T = 5.7883818060350026e-5 eV/T →
  ship 5.788382e-5 eV/T; the Zeeman shift at 1 T = one μ_B per unit of the
  level's g-factor. The 21-cm register: ν = 1.42040575177e9 Hz →
  λ = 0.21106114054130082 m = 21.10611405413008 cm → ship 21.106114 cm;
  photon energy = 5.874326184120039e-06 eV → ship 5.874326e-6 eV
  (the radio face of the same photon register).
- Nuclear door — the liquid-drop (Krane register a_v 15.5, a_s 16.8, a_c 0.72,
  a_a 23.0 MeV): Fe-56 (A 56, Z 26) walk: surface 16.8/56^(1/3) = 16.8/3.825862365544778
  = 4.391166852027566 → ship 4.391167; Coulomb 0.72·26·25/56^(4/3) = 468/214.248
  = 2.184381469758611 → ship 2.184381; asymmetry 23·(56−52)²/56² = 368/3136
  = 0.11734693877551021 → ship 0.117347; B/A = 15.5 − 4.391167 − 2.184381 − 0.117347
  = 8.807104739438312 → ship 8.807105 vs the MEASURED 8.7904 [ch.6's AME2020
  register] — the 0.0167 gap is the model's honesty (named, never hidden).
  Magic numbers: 2, 8, 20, 28, 50, 82, 126. Radius re-anchor R = 1.2·A^(1/3):
  27 → 3.6 fm EXACT [ch.6].
- Solid-state door: band gaps Si 1.12 eV (exam 1.1 named), Ge 0.72 eV (0.7 named)
  [ch.7]; n_i(Si) = 1.0e10 /cm³ [ch.7]; kT(300 K) = 0.025852 eV = V_T 25.852 mV
  [ch.7] — the same register this book already priced twice.

## S6 — the arc spine re-anchors (the book-close summary walks these)

- The classical crisis: Wien's b = 2.897771955e-3: Sun 5778 K → λ_max
  = 501.51816458982347 nm → ship 501.518 nm; 300 K → 9659.23985 nm →
  ship 9.66 µm; 966 K → 2999.7639285714286 nm → ship 3.00 µm (the oven glow).
- The photon register: hc = 1239.841984 eV·nm; the 500 nm price 2.479684 eV.
- The atom register: E₁ = 13.605693 eV; the series census from R_H:
  Lyman-α 121.56844938895746 nm → ship 121.57; Balmer n=3..6 = 656.4696267003703 /
  486.27379755582984 / 434.173033531991 / 410.2935166877315 → ship 656.47
  (vacuum; 656.28 air named) / 486.27 / 434.17 / 410.29 [ch.3 register exact].
- The X-ray register: λ_min(50 kV) = 24.796840 pm.
- The wave register: the electron ladder + DG 1.65 Å / 48 V / 1.770193 Å.
- The nuclear register: T½ ladder (Ra-226 1600 y → λ 1.37278e-11 s⁻¹;
  C-14 5730 y → λ 3.83330e-12 s⁻¹ [ch.6]); the Ni-62 peak 8.7946 MeV/n
  [ch.6]; 1 g U-235 → 82.1 TJ/kg [ch.6].
- The device register: Si 1.12 / Ge 0.72; n_i 1.0e10; V_T 25.852 mV [ch.7].

## S7 — the quiz-key + id laws

- The 34 shipped book keys (chs 1-7) pairwise distinct — see
  `probe_mod8_keys.py`'s BOOK_BANK (transcribed from the shipped chapters).
- 4 NEW keys seated FREE vs the LIVE census (1,285 lessons / 930 distinct,
  dumpedAt 2027-01-02T19:25:08.558Z):
  mod-the-duality-ledger [2,1,3,3,4]; mod-complementarity-read [3,1,0,4,3];
  mod-the-deep-map [3,0,2,0,1]; mod-the-doors-named [0,4,1,2,1].
  Pairwise spreads 4-5; min spread vs the 34-key bank 3; ≥ 4 distinct digits each.
- ids FREE: mod-the-duality-ledger, mod-complementarity-read, mod-the-deep-map,
  mod-the-doors-named (verified absent from the live census lesson rows).
- Whole book after ch.8: 38 lessons, 38 keys, all pairwise distinct.
