# GROUND — modern-physics ch.5 'Matter Waves and Uncertainty' (EXAM-GAP LANE RUN 65, job 555249, 2027-01-02)

pin_check_mod5.py **129/129 GREEN pre-prose** (the engine wins over prose — every
number below is engine-computed from CODATA-2018 constants; textbook roundings
are named as roundings).

## S0 the constants register

h = 6.62607015e-34 J·s; ħ = 1.0545718176e-34 J·s; ħ/2 = 5.2728591e-35 J·s =
h/4π (exact identity); c = 2.99792458e8 m/s; e = 1.602176634e-19 C;
me = 9.1093837015e-31 kg; mp = 1.67262192369e-27 kg; mn = 1.67492749804e-27 kg;
mα = 6.6446573357e-27 kg; kB = 1.380649e-23 J/K; a₀ = 5.29177210903e-11 m;
α (fine-structure) = 7.2973525693e-3; hc = 1239.841984 eV·nm;
me·c² = 510998.950 eV; Ry = 13.605693 eV.

## Lesson 5.1 'de Broglie's Matter Waves' (id mod-de-broglie-matter-waves)

- the electron register λ(Å) = 12.27/√V textbook form; ENGINE constant
  λ(1 V) = **12.264260 Å** (the 12.27 rounding is +0.049%): 10 V → **3.878299 Å**;
  50 V → **1.734428 Å**; 54 V → **1.668954 Å**; 100 V → **1.226426 Å**;
  150 V → **1.001373 Å**; 200 V → **0.867214 Å**; 500 V → **0.548473 Å**;
  1000 V → **0.387830 Å**; λ = 1.000 Å exactly at V = **150.412 V**.
- by kinetic energy: λ(1 eV) = **12.264260 Å**; λ(1.5 eV) = **10.013726 Å**;
  λ(2 eV) = **8.672141 Å**; λ(13.6057 eV) = **3.324919 Å**.
- the mass ladder at the same 1 V: proton **0.286211 Å** (√(mp/me) = **42.850352**,
  mp/me = 1836.15267), proton at 100 V = **2.862114 pm**; α particle
  **0.143598 Å**.
- thermal register (300 K, E = kT = 4.141947e-21 J = **0.025852 eV**):
  neutron **1.778856 Å**; electron **76.2765 Å**; He atom **0.892977 Å**.
- why the everyday world hides its waves: dust 1e-9 kg at 1 m/s →
  **6.62607015e-25 m**; bullet 20 g at 300 m/s → **1.104345e-34 m**; car
  1000 kg at 10 m/s → **6.62607015e-38 m**; tennis ball 58 g at 30 m/s →
  **3.808086e-34 m**.
- the Bohr wave count (de Broglie's consistency): v₁ = αc = **2.1876913e6 m/s**;
  p₁ = me·v₁ = **1.992852e-24 kg·m/s**; λ₁ = **3.324918 Å** = 2πa₀ (identity
  to 1e-8); the KE route λ(13.6057 eV) = 3.324919 Å agrees.
- the phase-velocity register: u = c²/v = **4.108236e10 m/s** (n=1);
  u/c = **137.03599** = 1/α; u/v = **18778.86**; group velocity = particle
  speed; the internal clock f = me·c²/h = **1.235589e20 Hz**.
- the photon contrast: a 2 eV photon is **619.920992 nm**; a 2 eV electron is
  **8.672141 Å** — ratio **714.8419**.
- photon momenta: 500 nm → **1.3252140e-27 kg·m/s**; 10 pm →
  **6.6260701e-23 kg·m/s**; electron at 1 eV carries **5.402748e-25 kg·m/s**;
  kick ratios vs that electron: 500-nm light **0.0024533**, 10-pm X-rays
  **122.656**; λ = 0.5 Å ↔ p = **1.3252140e-23 kg·m/s**.
- history: the 1924 thesis; the 1929 Nobel.

## Lesson 5.2 'Davisson-Germer: The Electron Diffracts' (id mod-davisson-germer)

- predicted λ(54 V) = **1.668954 Å**; the Ni Bragg read: effective plane
  spacing d = **0.91 Å**, Bragg angle φ = (180° − 50°)/2 = **65°**,
  λ = 2d·sinφ = **1.649480 Å**; honest agreement within **1.16%**
  (name the rounding, never claim exactness).
- the detector-angle identity: scattering angle = 180° − 2φ → 50° at φ = 65°.
- the voltage scan: 44 V → **1.848907 Å** (> 2d — NO first order, the famous
  empty curve); the onset V where λ = 2d = 1.82 Å: **45.408 V**; 48 V →
  **1.770193 Å**; 59 V → **1.596671 Å**; 64 V → **1.533032 Å**.
- no second order at 54 V: sinφ₂ = λ/d = **1.833887 > 1**.
- the model-geometry honesty: the naive φ(54 V) = asin(λ/2d) = **66.475°**
  gives detector angle **47.050°**, not the observed 50° — the measured
  50°/65° pair is the textbook register; the ~3° gap is the refraction/
  inner-potential correction, NAMED in prose, never hidden.
- the follow-on register: G.P. Thomson's foil rings 1927; Davisson +
  G.P. Thomson share the **1937** Nobel; Stern's He-on-LiF diffraction
  **1930**; neutron diffraction rides λ = **1.778856 Å** (300 K).
- the electron microscope: λ(100 kV) non-relativistic = **3.878299 pm**;
  relativistic pc = **334.957 keV** → λ = **3.70144 pm**; optical
  diffraction limit ≈ 250 nm, EM ≈ 0.1 nm → about **2500×** better
  (approximations named "about").

## Lesson 5.3 'The Uncertainty Pair' (id mod-uncertainty-pair)

- the pair: Δx·Δp ≥ ħ/2 = **5.2728591e-35 J·s** = h/4π (exact identity;
  the exam form is h/4π).
- electron boxed to an atom (Δx = 1e-10 m): Δp_min = **5.2728591e-25 kg·m/s**,
  KE_min = **0.952496 eV**, Δv = **5.788382e5 m/s**.
- nucleon boxed to a nucleus (Δx = 1e-14 m): Δp_min = **5.2728591e-21 kg·m/s**,
  KE_min = **51874.53 eV = 51.875 keV**, Δv = **3.152451e6 m/s =
  1.051545% c**.
- the electron-in-nucleus impossibility: same box, electron KE_min =
  **95.250 MeV** — why electrons cannot live in nuclei.
- the honesty contrast: a nucleon boxed to atom size would need only
  **5.18745e-4 eV**.
- the tour de force: Δx = a₀ → Δp = ħ/a₀ = **1.992852e-24 kg·m/s** =
  me·v₁ (the Bohr momentum, identity to 1e-8) → KE estimate =
  **13.605693 eV** = the Rydberg EXACTLY (rel dev 9.0436e-9).
- the natural linewidth: τ = 1e-8 s → ΔE = ħ/(2τ) = **5.2728591e-27 J =
  3.290962e-8 eV**; Δf = ΔE/h = **7.957747e6 Hz** ≈ 8.0 MHz.
- the single-slit demonstration: a = 1 µm, λ = 500 nm → sinθ₁ = **0.5**,
  θ₁ = **30°**, Δp_x = p·sinθ₁ = **6.6260701e-28 kg·m/s**, and
  a·Δp_x = **h exactly** (h ≥ ħ/2 satisfied).
- the classical-looking world: dust (m = 1e-9 kg) localized to 1 µm has
  Δv = **5.2728591e-20 m/s** — unmeasurable; the macroscopic register is
  classical because ħ is tiny.
- history: the 1927 paper, written at age **25**.

## Lesson 5.4 'Thought Experiments Priced' (id mod-thought-experiments)

- the gamma-ray microscope: d = λ/(2·sinα), Δp_x = (h/λ)·sinα.
  At λ = 10 pm, α = 60°: d = **5.773503e-12 m** = 5.773503 pm;
  Δp_x = **5.738336e-23 kg·m/s**; product = **3.3130351e-34 J·s = h/2
  exactly** (≥ ħ/2 satisfied with room to spare).
- the trade invariance: λ = 1 pm, α = 60° → d = **5.773503e-13 m**,
  Δp_x = **5.738336e-22 kg·m/s**, product IDENTICAL h/2 — shrinking λ
  improves d and worsens the kick by the same factor.
- the α dial: at 30°, d = **1.0e-11 m** (worse); at 90°, d = **5.0e-12 m**
  (best possible for 10 pm).
- the which-path kick ledger: to localize an electron to Δx you need
  λ ≤ Δx; a 500-nm photon carries p = **1.3252140e-27 kg·m/s** = only
  **0.2453%** of a 1-eV electron's momentum (5.402748e-25) — too soft to
  resolve; a 10-pm X-ray carries **6.6260701e-23 kg·m/s = 122.656×**
  that momentum — a hard kick. The trade, priced in numbers.
- the follow-on years: Solvay Congress **1927** (Bohr vs Einstein);
  Jönsson's electron double-slit **1961**; Tonomura's single-electron
  build-up **1989**. Complementarity: the honest reading register.

## S5 the quiz keys (PINNED, probed FREE vs the live shipped bank)

- 5.1 (seat A) **[2, 4, 1, 3, 3]**
- 5.2 (seat B) **[2, 1, 2, 4, 0]**
- 5.3 (seat C) **[4, 4, 0, 2, 3]**
- 5.4 (seat D) **[1, 3, 2, 0, 0]**
Pairwise Hamming ≥ 3; ≥ 4 distinct digits each; distinct from all 18
ch.1-4 book keys and FREE against the LIVE shipped library (regex bank
>= 700, engine-checked).

## Sources (the reference-scan law: 2+ independent references, one a real book)

- **OpenStax University Physics 3e** (openstax.org, real book, free) — Vol. 3,
  ch.6 'De Broglie's Matter Waves' + ch.7 'The Heisenberg Uncertainty
  Principle' — the arc corroborated (fetched LIVE this run; key
  `openstax-up3-matter-waves`).
- **CODATA-2018** (the constants register; key `codata-2018`, banked).
- **JEE Main 2026 official syllabus** (jeemain.nta.nic.in PDF; the Dual
  Nature of Electrons and Atoms unit — banked key `jee-main-2026-syllabus`).
- **NEET 2026 syllabus** (the physics Dual Nature unit — banked key
  `neet-2026-syllabus`).
- the historical primaries named in prose: de Broglie's 1924 thesis /
  1929 Nobel lecture; Davisson's 1927 Physical Review report; Heisenberg's
  1927 Zeitschrift paper (keys `de-broglie-1926-nobel`, `davisson-germer-1927`,
  `heisenberg-1927` — logged at ship).

SOURCE_LOG key: `mod-ch05-ground` (added at ship).
