# GROUND — thermodynamics ch.6 'Entropy' (EXAM-GAP LANE RUN 49, 2026-12-25)

The two-independent-references law satisfied: (1) a REAL BOOK banked (Cengel & Boles 10e,
the full 18-chapter TOC read 2026-11-16, book.ts header — ch.8 'Entropy' is this chapter's
shape: the Clausius inequality, entropy as a property, the TdS relations, entropy change of
ideal gases and incompressibles, isentropic efficiencies, entropy balance and generation,
the statistical face S = k ln W); (2) a LIVE internet read this fire (LibreTexts Yan ch.6
sections 6.06/6.07/6.08 fetched whole 2026-12-25 — see SOURCE_LOG `thermo-ch06-ground`);
(3) the official exam register RE-VERIFIED this fire (GATE 2026 ME syllabus PDF fetched from
the organiser gate2026.iitg.ac.in — the Thermodynamics line verbatim, organiser IIT Guwahati).
Study-never-reproduce absolute: every roster, figure, quiz item and exercise below is OUR OWN
arithmetic; the LibreTexts wordings are pinned as STATEMENT register, our prose paraphrases.

## LibreTexts (Yan) 6.06 'Entropy and entropy generation' — live-read pins (verbatim register)
- The Clausius inequality: `∮ δQ/T ≤ 0` with `=` for reversible cycles and `<` for
  irreversible cycles; δQ positive into the system, T the absolute temperature at the
  boundary where the heat transfer occurs.
- Entropy introduced from a reversible cycle: `∮ (δQ/T)_rev = 0` → a state function exists
  with `ΔS = ∫ (δQ/T)_rev` between two states (path A vs path B argument).
- The closed-system relation with generation: `S2 − S1 = ∫ (δQ/T) + S_gen`, `S_gen ≥ 0`,
  `=` reversible / `>` irreversible.
- Entropy IS a thermodynamic property / state function; `S_gen` is NOT a property — it is
  path-dependent and measures the irreversibilities (more irreversible ⇒ larger).
- The universe treated as an isolated system: `S_gen ≥ 0` ⇒ the entropy of the universe
  always increases because irreversibilities exist in nature and all human activities.

## LibreTexts (Yan) 6.07 'The second law for closed systems' — live-read pins
- `Δ entropy = + in − out + gen`; entropy is transferred by (1) heat transfer and
  (2) mass transfer; work does NOT transfer entropy.
- `S2 − S1 = Σ Q_k/T_k + S_gen (S_gen ≥ 0)` — the entropy balance for closed systems,
  Q_k measured at the boundary temperature T_k.

## LibreTexts (Yan) 6.08 'Specific entropy of a state' — live-read pins
- Solids/liquids: `s2 − s1 = C_p ln(T2/T1)` (temperature-driven only).
- The R134a cooling worked example's honest nuance (our own register, no numbers reused):
  a real process CAN decrease a substance's entropy while the entropy GENERATION of the
  universe is still positive — system entropy and generated entropy are different books.

## GATE 2026 ME — official organiser PDF (gate2026.iitg.ac.in, fetched 2026-12-25)
- Section 3 Thermodynamics verbatim: "Thermodynamic systems and processes; properties of
  pure substances, behavior of ideal and real gases; zeroth and first laws of thermodynamics,
  calculation of work and heat in various processes; second law of thermodynamics;
  thermodynamic property charts and tables, availability and irreversibility;
  thermodynamic relations." — the second-law line and 'availability and irreversibility'
  are ch.6/ch.7's direct register; organiser for 2026 is IIT Guwahati.
- Applications line verbatim (power engineering / IC engines / refrigeration / turbomachinery)
  — priced by chs 8-9, cross-referenced not repeated.

## The chapter's numeric skeleton (all computed in code, double precision — pin_check_thermo6.py asserts every one)
### 6.1 Entropy Earned from the Inequality
- Reversible Carnot engine QH = 900 kJ at TH = 600 K, QL = 450 kJ at TL = 300 K:
  ΔS_hot = −900/600 = −1.5 kJ/K; ΔS_cold = +450/300 = +1.5 kJ/K; total = 0 (reversible).
  W = 450 kJ; η = 0.5 = the 5.3 ceiling 1 − 300/600 = 0.5.
- Clausius coinage 1865 (from the Greek tropē, transformation).
- T-s area read: rectangle T = 400 K over ΔS = 1.5 kJ/K ⇒ Q = 600 kJ.
- Small read: 2000 J reversibly at 500 K ⇒ ΔS = 4 J/K.
- Carnot rectangle stroke: TH = 600 K, TL = 300 K, ΔS = 0.4 kJ/K ⇒ Q_in = 240 kJ,
  Q_out = 120 kJ, W = 120 kJ, η = 0.5.
### 6.2 The TdS Relations
- Air constants: R = 0.287 kJ/(kg·K), cp = 1.005, cv = 0.718, γ = 1.4, (γ−1)/γ = 0.2857.
- Constant volume 300→600 K: Δs = 0.718 ln 2 = 0.4977 kJ/(kg·K) (ln 2 = 0.6931).
- Constant pressure 300→600 K: Δs = 1.005 ln 2 = 0.6966.
- Isothermal compression 100→500 kPa: Δs = −0.287 ln 5 = −0.4619 (ln 5 = 1.6094).
- Combined 300 K 100 kPa → 600 K 500 kPa: Δs = 1.005 ln 2 − 0.287 ln 5 = 0.6966 − 0.4619
  = 0.2347.
- Water (c = 4.18) 20°C→80°C: Δs = 4.18 ln(353.15/293.15) = 4.18 × 0.1862 = 0.7784.
### 6.3 Isentropic Processes and Efficiency
- 8^0.2857 = 1.8114. Compressor ratio 8, T1 = 300 K: T2s = 543.4 K;
  w_s = 1.005 × (543.4 − 300) = 244.7 kJ/kg; η_C = 0.8 ⇒ w_a = 305.8 kJ/kg,
  T2a = 300 + 305.8/1.005 = 604.3 K.
- Turbine ratio 8 (expanding), T1 = 1200 K: T2s = 1200/1.8114 = 662.5 K;
  w_s = 1.005 × (1200 − 662.5) = 540.2 kJ/kg; η_T = 0.85 ⇒ w_a = 459.2 kJ/kg,
  T2a = 1200 − 459.2/1.005 = 743.1 K.
- Other ratios: 4^0.2857 = 1.4860; 10^0.2857 = 1.9307; 16^0.2857 = 2.2082.
### 6.4 Entropy Generation Priced
- The 6.1 engine made irreversible: QL = 540 kJ (η = 0.4): ΔS_univ = −1.5 + 1.8 = +0.3
  kJ/K = S_gen; W_lost = T0 S_gen = 300 × 0.3 = 90 kJ.
- Direct contact transfer 1200 kJ from 600 K to 400 K: ΔS_univ = −2 + 3 = +1.0 kJ/K;
  W_lost at T0 = 300 K = 300 kJ.
- Adiabatic throttle of air 500→100 kPa (ideal gas, T constant): S_gen = 0.287 ln 5
  = 0.4619 kJ/(kg·K) with zero heat transfer.
- Second ledger: 2000 J direct from 500 K to 300 K: S_gen = −4 + 6.6667 = 2.6667 J/K;
  W_lost = 300 × 2.6667 = 800 J.
### 6.5 Spontaneous Processes and Entropy
- Free expansion doubling (air): Δs = R ln 2 = 0.1989 kJ/(kg·K); tripling: R ln 3 = 0.3153.
- Boltzmann S = k ln W, k = 1.380649×10⁻²³ J/K (exact, SI 2019): k ln 2 = 9.570×10⁻²⁴ J/K;
  k ln 8 = 2.871×10⁻²³ J/K.
- Ice melting at 273.15 K (latent 333.5 kJ/kg): Δs = 1.2209 kJ/(kg·K).
- Water vaporizing at 373.15 K (latent 2257 kJ/kg): Δs = 6.0485 kJ/(kg·K) — the bigger
  spread of states.
- Mixing two different ideal gases at same T, P: each expands to double its volume:
  Δs_mix per mole of the pair = 2 × 8.314 × ln 2 = 11.5257 ≈ 11.53 J/(mol·K).
- Fair coin: H = log2 2 = 1 bit (the information glimpse).

## Quiz keys (pairwise distinct across the WHOLE book — checked programmatically)
- 6.1 [2,0,1,4,3]; 6.2 [4,1,0,2,3]; 6.3 [0,3,1,4,2]; 6.4 [3,0,2,1,4]; 6.5 [2,3,0,1,4].
- Existing book census (14 lessons): 1.1 [0,2,4,1,3]; 1.2 [3,4,0,1,2]; 1.3 [4,3,2,0,1];
  2.1 [0,0,1,3,4]; 2.2 [1,1,0,2,3]; 3.1 [3,0,4,1,4]; 3.2 [2,4,0,1,2]; 4.1 [3,2,0,4,0];
  4.2 [4,0,3,1,0]; 4.3 [2,4,1,3,1]; 4.4 [3,1,4,2,4]; 5.1 [1,3,4,3,0]; 5.2 [1,0,2,4,2];
  5.3 [1,4,3,0,4].

## Lesson identities (ids globally unique, kebab-case, `therm-` prefix)
- 6.1 `therm-entropy-earned-from-inequality` — prerequisites [therm-carnot-ceiling,
  therm-reversibility-honest-census]; sources [thermo-ch06-ground]
- 6.2 `therm-tds-relations` — prerequisites [therm-entropy-earned-from-inequality,
  therm-work-heat-path-functions]; sources [thermo-ch06-ground]
- 6.3 `therm-isentropic-processes-efficiency` — prerequisites [therm-tds-relations,
  therm-carnot-ceiling]; sources [thermo-ch06-ground]
- 6.4 `therm-entropy-generation-priced` — prerequisites [therm-entropy-earned-from-inequality,
  therm-steady-flow-device-census]; sources [thermo-ch06-ground]
- 6.5 `therm-spontaneous-processes-entropy` — prerequisites [therm-entropy-earned-from-inequality,
  therm-kelvin-planck-clausius-equivalent]; sources [thermo-ch06-ground]
