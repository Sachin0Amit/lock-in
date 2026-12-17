# Extract — NCERT Class 12 Chemistry, Unit 3 "Chemical Kinetics" (lech103.pdf)

Source PDF: `refs/ncert-lech103.pdf` (3,984,702 bytes, PDF 1.6)
Text layer: `refs/ncert-lech103.txt` (pdftotext -layout, 1,575 lines)
Edition identification (from PDF metadata + page footers): "RATIONALISED 2022-23" Chemistry Part I, Unit 3; footers read "Reprint 2026-27"; book pages 62–88. PDF title string: `D:\TEXTBOOKS\RATIONALISED 20222-23\Neha\12085 — Chemistry Part_I\1 Source Files\2 Chapters\Unit_3\Unit 3.pmd`.
Retrieved: 2026-12-17 from https://ncert.nic.in/textbook/pdf/lech103.pdf (see REF_LOG.md).

> **Coverage note for the chapter author (important):** this is the *rationalised* NCERT unit. It contains NO dedicated sections on catalysis classes (the old pre-2022 units 4.5/4.6 "Catalysis", "Shape-selective catalysis by zeolites", "Enzyme catalysis" were dropped), NO chain reactions, NO steady-state approximation, NO photochemistry. Catalysis survives only as §3.4.1 "Effect of a Catalyst" (intermediate-complex theory, alternate path/lower Ea, does not alter ΔG or K). For homogeneous/heterogeneous/enzymatic catalysis register use OpenStax 12.7 (see extract-openstax-ch12.md); for pseudo-first-order and inversion of cane sugar NCERT is the anchor.

## 1. Section list (verbatim)

- Unit 3: Chemical Kinetics — Objectives box (define average & instantaneous rate; express rate via concentration change; distinguish elementary/complex reactions; differentiate molecularity vs order; define rate constant; dependence of rate on concentration, temperature, catalyst; derive integrated rate equations for zero & first order; determine rate constants for zeroth & first order; describe collision theory)
- 3.1 Rate of a Chemical Reaction
- 3.2 Factors Influencing Rate of a Reaction
  - 3.2.1 Dependence of Rate on Concentration
  - 3.2.2 Rate Expression and Rate Constant
  - 3.2.3 Order of a Reaction
  - 3.2.4 Molecularity of a Reaction
- 3.3 Integrated Rate Equations
  - 3.3.1 Zero Order Reactions
  - 3.3.2 First Order Reactions
  - 3.3.3 Half-Life of a Reaction
- 3.4 Temperature Dependence of the Rate of a Reaction
  - 3.4.1 Effect of a Catalyst
- 3.5 Collision Theory of Chemical Reactions
- Summary
- Exercises (3.1–3.30)
- Answers to Some Intext Questions

## 2. Intext Examples (numbered, with the actual numbers)

- **Example 3.1 — average rate from a concentration/time table.** Hydrolysis of butyl chloride, C₄H₉Cl + H₂O → C₄H₉OH + HCl. Data: t/s = 0, 50, 100, 150, 200, 300, 400, 700, 800; [C₄H₉Cl] mol L⁻¹ = 0.100, 0.0905, 0.0820, 0.0741, 0.0671, 0.0549, 0.0439, 0.0210, 0.017. Average rate falls 1.90×10⁻⁴ → 0.4×10⁻⁴ mol L⁻¹s⁻¹ (Table 3.1). Companion instantaneous rates from tangents: t = 600 s → 5.12×10⁻⁵ mol L⁻¹s⁻¹; t = 250 s → 1.22×10⁻⁴; t = 350 s → 1.0×10⁻⁴; t = 450 s → 6.4×10⁻⁵ mol L⁻¹s⁻¹.
- **Example 3.2 — stoichiometric averaging + unit conversion.** N₂O₅ decomposition in CCl₄ at 318 K: 2.33 → 2.08 mol L⁻¹ in 184 min; 2N₂O₅ → 4NO₂ + O₂. Average rate = 6.79×10⁻⁴ mol L⁻¹min⁻¹ = 4.07×10⁻² mol L⁻¹h⁻¹ = 1.13×10⁻⁵ mol L⁻¹s⁻¹. Rate of NO₂ production = 4× rate = 2.72×10⁻³ mol L⁻¹min⁻¹.
- **Example 3.3 — overall order from fractional exponents.** (a) Rate = k[A]^1/2[B]^3/2 → order = 2 (second). (b) Rate = k[A]^3/2[B]^−1 → order = 1/2 (half order).
- **Example 3.4 — order from the units of k.** k = 2.3×10⁻⁵ L mol⁻¹s⁻¹ → second order; k = 3×10⁻⁴ s⁻¹ → first order.
- **Example 3.5 — k from first-order integrated law.** N₂O₅(g) → 2NO₂(g) + ½O₂(g); [R]₀ = 1.24×10⁻² mol L⁻¹ at 318 K, [R] = 0.20×10⁻² mol L⁻¹ after 60 min → k = 0.0304 min⁻¹.
- **Example 3.6 — k from gas-phase total-pressure data.** First-order thermal decomposition 2N₂O₅(g) → 2N₂O₄(g) + O₂(g) at constant volume: p₀ = 0.5 atm, p_t = 0.512 atm at t = 100 s; derived p_N₂O₅ = 1.5 − 2p_t = 0.476 atm → k = 4.98×10⁻⁴ s⁻¹. Uses the general gas-phase first-order form k = (2.303/t)·log(p_i/(2p_i − p_t)) for A(g) → B(g) + C(g).
- **Example 3.7 — half-life from k.** k = 5.5×10⁻¹⁴ s⁻¹ (first order) → t½ = 0.693/k = 1.26×10¹³ s.
- **Example 3.8 — 99.9% completion = 10 × t½.** t₉₉.₉% = (2.303/k)·log 1000 = 6.909/k; t½ = 0.693/k; ratio = 10.
- **Example 3.9 — Ea and A from two (k,T) pairs.** k = 0.02 s⁻¹ at 500 K and k = 0.07 s⁻¹ at 700 K → Ea = 18,230.8 J (≈18.2 kJ mol⁻¹), A = 1.61 (via 0.02 = A·e^(−18230.8/8.314×500); e-term = 0.012).
- **Example 3.10 — predict k at T₂.** C₂H₅I(g) → C₂H₄(g) + HI(g); k₁ = 1.60×10⁻⁵ s⁻¹ at 600 K, Ea = 209 kJ/mol → log k₂ = −4.796 + 2.599 = −2.197 → k₂ = 6.36×10⁻³ s⁻¹ at 700 K.

## 3. Intext Questions (numbered + book answers where given)

- 3.1 R → P, 0.03 M → 0.02 M in 25 min: average rate in min⁻¹ and s⁻¹ units. **Answer: 6.66×10⁻⁶ mol L⁻¹s⁻¹ (rav).**
- 3.2 2A → Products, 0.5 → 0.4 mol L⁻¹ in 10 min. **Answer: 0.005 mol L⁻¹min⁻¹.**
- 3.3 Order of r = k[A]^½[B]². **Answer: 2.5.**
- 3.4 Second-order X → Y, [X] tripled → rate ×9.
- 3.5 k = 1.15×10⁻³ s⁻¹; time for 5 g → 3 g. **Answer: 444 s.**
- 3.6 SO₂Cl₂ t½ = 60 min (first order) → k. **Answer: 1.925×10⁻⁴ s⁻¹.**
- 3.7 Effect of temperature on rate constant (qualitative + Arrhenius).
- 3.8 Rate doubles for 10 K rise from 298 K → Ea. **Answer: 52.897 kJ mol⁻¹.**
- 3.9 Ea = 209.5 kJ mol⁻¹ at 581 K for 2HI → H₂ + I₂; fraction of molecules with E ≥ Ea. **Answer: 1.471×10⁻¹⁹ (= e^(−Ea/RT)).**

## 4. Tables

- **Table 3.1 — Average rates of hydrolysis of butyl chloride** (from Example 3.1 data): interval 0–50 s → 1.90×10⁻⁴; 50–100 → 1.70×10⁻⁴; 100–150 → 1.58×10⁻⁴; 150–200 → 1.40×10⁻⁴; 200–300 → 1.22×10⁻⁴; 300–400 → 1.10×10⁻⁴; 400–500 → 1.04×10⁻⁴; 700–800 → 0.4×10⁻⁴ mol L⁻¹s⁻¹. (Demonstrates rate decay with concentration.)
- **Table 3.2 — Initial rate of formation of NO₂ (2NO + O₂ → 2NO₂), method of initial rates:**
  | Exp | [NO]₀ | [O₂]₀ | initial rate (mol L⁻¹s⁻¹) |
  | 1 | 0.30 | 0.30 | 0.096 |
  | 2 | 0.60 | 0.30 | 0.384 |
  | 3 | 0.30 | 0.60 | 0.192 |
  | 4 | 0.60 | 0.60 | 0.768 |
  → Rate = k[NO]²[O₂]. (Here exponents coincide with coefficients, by coincidence.)
- **Table 3.3 — Units of rate constant:** zero order → mol L⁻¹s⁻¹; first order → s⁻¹; second order → mol⁻¹ L s⁻¹. (Derived from k = (conc)/(time)·(conc)^(1−n).)
- **Table 3.4 — Integrated rate laws, zero vs first order (the summary table):**
  | Order | Differential | Integrated | Straight-line plot | Half-life | Units of k |
  | 0 | d[R]/dt = −k | kt = [R]₀ − [R] | [R] vs t (slope −k) | [R]₀/2k | conc·time⁻¹ (mol L⁻¹s⁻¹) |
  | 1 | d[R]/dt = −k[R] | [R] = [R]₀e^(−kt), i.e. kt = ln([R]₀/[R]) | ln[R] vs t (slope −k) | ln 2/k | time⁻¹ (s⁻¹) |

## 5. Key equations (NCERT numbering)

- (3.1) rate of disappearance = −Δ[R]/Δt; (3.2) rate of appearance = +Δ[P]/Δt; (3.3) instantaneous rate.
- Stoichiometry: for 2HI → H₂ + I₂, rate = −½Δ[HI]/Δt = Δ[H₂]/Δt = Δ[I₂]/Δt; worked also for 5Br⁻ + BrO₃⁻ + 6H⁺ → 3Br₂ + 3H₂O.
- (3.4/3.4a/3.4b) Rate ∝ [A]^x[B]^y; Rate = k[A]^x[B]^y; −d[R]/dt = k[A]^x[B]^y. Order = x + y; can be 0, integer, or fractional.
- Zero order: (3.5–3.7) [R] = −kt + [R]₀; k = ([R]₀ − [R])/t; t½ = [R]₀/2k. Zero-order examples: NH₃ decomposition on hot Pt at 1130 K (Pt surface saturated at high pressure); HI decomposition on gold surface; some enzyme-catalysed reactions.
- First order: (3.8–3.15) ln[R] = −kt + ln[R]₀; k = (1/t)·ln([R]₀/[R]); ln([R]₁/[R]₂) = k(t₂−t₁); [R] = [R]₀e^(−kt); k = (2.303/t)·log([R]₀/[R]). t½ = 0.693/k (3.17), independent of [R]₀.
- Gas-phase first order (3.16): k = (2.303/t)·log(p_i/(2p_i − p_t)) for A(g) → B(g) + C(g); generalized in Example 3.6 for 2N₂O₅ → 2N₂O₄ + O₂ (p_A = 1.5 − 2p_t style working).
- Pseudo first order: hydrolysis of ethyl acetate with 10 mol water (0.01 mol ester; water ~constant → behaves first order); inversion of cane sugar C₁₂H₂₂O₁₁ + H₂O —(H⁺)→ C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose); Rate = k[C₁₂H₂₂O₁₁].
- Arrhenius: (3.18) k = Ae^(−Ea/RT); (3.19) ln k = −Ea/RT + ln A; plot ln k vs 1/T, slope = −Ea/R, intercept = ln A; (3.22) log(k₂/k₁) = Ea/(2.303R)·[(T₂−T₁)/(T₁T₂)]. Statement: rate ≈ doubles per 10 °C rise. Illustration: N₂O₅ decomposition t½ = 12 min at 50 °C, 5 h at 25 °C, 10 days at 0 °C.
- Collision theory (Trautz & Lewis, 1916–18): (3.23) Rate = Z_AB·e^(−Ea/RT), modified to Rate = P·Z_AB·e^(−Ea/RT) with steric/probability factor P; threshold energy = activation energy + energy of reacting species.
- Catalyst (3.4.1): intermediate complex theory; catalyst provides alternate path with lower Ea; does not change ΔG or equilibrium constant; catalyses forward and reverse equally; inhibitor = substance that reduces rate. MnO₂ catalysis of 2KClO₃ → 2KCl + 3O₂.
- Molecularity vs order conclusions: (i) order is experimental, can be zero/fractional; molecularity cannot be zero or non-integer; (ii) molecularity meaningful only for elementary reactions; (iii) for complex reactions order = molecularity of the slowest (rate-determining) step. Worked mechanism: I⁻-catalysed alkaline decomposition of H₂O₂ — rate = k[H₂O₂][I⁻]; steps: H₂O₂ + I⁻ → H₂O + IO⁻ (slow, RDS) and H₂O₂ + IO⁻ → H₂O + I⁻ + O₂ (fast); IO⁻ = intermediate.
- Rate-law examples given in text: CHCl₃ + Cl₂ → CCl₄ + HCl, Rate = k[CHCl₃][Cl₂]^½; CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH, Rate = k[CH₃COOC₂H₅][H₂O]⁰. First-order examples: ethene hydrogenation Rate = k[C₂H₄]; radioactive decay of ²²⁶Ra; N₂O₅ and N₂O decompositions.

## 6. Exercise archetypes (first ~15 of 3.1–3.30)

1. **3.1** Order + dimensions of k from four given rate expressions (3NO → N₂O; H₂O₂ + 3I⁻ + 2H⁺ → 2H₂O + I₃⁻; CH₃CHO → CH₄ + CO with 3/2 order; C₂H₅Cl → C₂H₄ + HCl).
2. **3.2** Numerical initial-rate calculation: 2A + B → A₂B, rate = k[A][B]², k = 2.0×10⁻⁶ mol⁻² L² s⁻¹, [A] = 0.1, [B] = 0.2; then recompute after [A] drops to 0.06.
3. **3.3** Zero-order NH₃ decomposition on Pt; rates of N₂ and H₂ production given k = 2.5×10⁻⁴ mol⁻¹ L s⁻¹.
4. **3.4** Dimethyl ether decomposition, Rate = k(p)^(3/2); units of rate and k in bar/minute.
5. **3.5** List factors affecting reaction rate.
6. **3.6** Second-order single-reactant: effect on rate of (i) doubling, (ii) halving concentration.
7. **3.7** Quantitative representation of temperature effect on k (Arrhenius).
8. **3.8** Pseudo-first-order-in-water data table (t/s: 0, 30, 60, 90; [A]: 0.55, 0.31, 0.17, 0.085 mol L⁻¹) — average rate 30→60 s.
9. **3.9** Rate first order in A, second in B: write differential law; effect of tripling B; doubling both.
10. **3.10** Initial-rate table with three trials ([A] 0.20/0.20/0.40; [B] 0.30/0.10/0.05; r₀ = 5.07×10⁻⁵, 5.07×10⁻⁵, 1.43×10⁻⁴ mol L⁻¹s⁻¹) — find orders w.r.t. A and B.
11. **3.11** Four-trial initial-rate table for 2A + B → C + D (rates 6.0×10⁻³, 7.2×10⁻², 2.88×10⁻¹, 2.40×10⁻² mol L⁻¹min⁻¹) — determine rate law and k.
12. **3.12** Fill-in-the-blanks rate table (first order in A, zero order in B; rates 2.0×10⁻², 4.0×10⁻², ?, 2.0×10⁻²).
13. **3.13** Half-life from k for (i) 200 s⁻¹, (ii) 2 min⁻¹, (iii) 4 years⁻¹.
14. **3.14** Radiocarbon dating: t½(¹⁴C) = 5730 y; artifact has 80% of living-tree ¹⁴C → estimate age.
15. **3.15** Full graphical analysis of N₂O₅ gas-phase data at 318 K (t/s 0–3200; 10²×[N₂O₅] 1.63 → 0.35 mol L⁻¹): plot, half-life, log plot, rate law, k, t½ from k.
(Later themes: 3.16 time to 1/16th; 3.17 ⁹⁰Sr t½ = 28.1 y remaining mass; 3.18 99% vs 90% completion; 3.19 40 min for 30% decomposition → t½; 3.20 azoisopropane pressure data at 543 K; 3.21 SO₂Cl₂ first-order pressure data, rate at p_t = 0.65 atm; 3.22 Arrhenius graph from k(T) table (10⁻⁵×k/s⁻¹ = 0.0787, 1.70, 25.7, 178, 2140 at 0/20/40/60/80 °C) → A, Ea; 3.23 pre-exponential factor from k = 2.418×10⁻⁵ s⁻¹ at 546 K, Ea = 179.9 kJ/mol; 3.24 [A] after 100 s for k = 2.0×10⁻² s⁻¹, [A]₀ = 1.0 M; 3.25 sucrose t½ = 3.00 h, fraction after 8 h; 3.26 k = (4.5×10¹¹ s⁻¹)e^(−28000K/T) → Ea; 3.27 log k = 14.34 − 1.25×10⁴K/T → Ea and T for t½ = 256 min; 3.28 find T₂ for k₂ = 1.5×10⁴ s⁻¹ given k₁ = 4.5×10³ s⁻¹ at 10 °C, Ea = 60 kJ/mol; 3.29 equal times for 10% at 298 K and 25% at 308 K, A = 4×10¹⁰ s⁻¹ → k at 318 K and Ea; 3.30 rate quadruples 293→313 K → Ea.)
