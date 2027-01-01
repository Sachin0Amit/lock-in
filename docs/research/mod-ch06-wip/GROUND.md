# GROUND — modern-physics ch.6 'The Nucleus at First Pass' (EXAM-GAP LANE RUN 66, job 555249, 2027-01-02)

pin_check_mod6.py **188/188 GREEN pre-prose** (the engine wins over prose — every
number below is engine-computed from CODATA-2018 constants + the AME2020
atomic-mass register; textbook roundings are named as roundings). External
anchors validated live this fire: the Fe-56 ledger 56.463399 / −0.528462 u
(AME2020 tables), the deuteron BE 2.224566 MeV (CODATA), the Ni-62 8.7946 /
Fe-58 8.7923 / Fe-56 8.7904 MeV per nucleon peak (AME2020), the WNA fission
registers (~170 MeV prompt for the Ba-141/Kr-92 channel, ~200 MeV total
available, 82 TJ/kg, delayed-neutron fraction 0.66 percent), the pure-C-14
specific activity 1.65e11 Bq/g.

## S0 the constants register

u = 1.66053906660e-27 kg; 1 u = **931.49410242 MeV**; c = 2.99792458e8 m/s
(exact); e = 1.602176634e-19 C (exact); NA = 6.02214076e23 (exact);
h = 6.62607015e-34 J·s; ħ = 1.0545718176e-34 J·s; ħc = 197.3269804 MeV·fm;
e²/4πε₀ = **1.439964 MeV·fm**.
Masses in u: mH-1 ATOM = 1.007825031898; the free neutron = 1.00866491595;
the free proton = 1.007276466621; the electron = 0.000548579909065.
AME2020 atomic masses (u): ²H 2.01410177812, ³H 3.01604928199, ³He
3.01602932265, ⁴He 4.00260325413, ¹²C 12 EXACTLY (the definition, adopted
1961), ¹³C 13.00335483507, ¹⁴C 14.0032419884, ¹⁴N 14.00307400443, ¹⁶O
15.99491461957, ⁴⁰Ar 39.9623831225, ⁴⁰K 39.963998166, ⁴⁰Ca 39.962590863,
⁵⁶Fe 55.93493633, ⁵⁸Fe 57.93327443, ⁶²Ni 61.92834537, ⁹²Kr 91.9261562,
¹⁰⁷Ag 106.9050916, ¹⁰⁹Ag 108.9047553, ¹³¹I 130.9061246, ¹⁴¹Ba 140.914411,
²²⁶Ra 226.0254098, ²³⁵U 235.0439299, ²³⁸U 238.05078826, ²³⁹Pu 239.0521636.

## Lesson 6.1 'Nuclear Arithmetic' (id mod-nuclear-arithmetic)

- the Z·A·N ledger: N = A − Z; U-238 → N = 146; U-235 → N = 143; C-14 →
  N = 8; Fe-56 → N = 30; a neutral atom carries Z electrons (U: 92).
- isotope ladder: ¹H/²H/³H (1.007825031898 / 2.01410177812 / 3.01604928199 u)
  and ¹²C/¹³C/¹⁴C (12 / 13.00335483507 / 14.0032419884 u).
- the A = 40 isobar trio: ⁴⁰Ar 39.9623831225 < ⁴⁰Ca 39.962590863 < ⁴⁰K
  39.963998166 u (the K−Ar gap 0.0016150435 u; K-40 heaviest — why it
  decays); isotones N = 2: ³H and ⁴He; N = 8: ¹⁴C and ¹⁶O.
- the electron bookkeeping: the 26 electrons of a Fe atom weigh 0.014263 u —
  0.0254943 percent of the atom; why ATOMIC masses are the honest currency.
- per-gram arithmetic: 5.018450633e22 atoms per gram of C-12; 2.562123e21
  atoms per gram of U-235.
- the energy ladder: 1 MeV = 1.602176634e-13 J; 200 MeV = 3.204353268e-11 J;
  1 u × c² = 931.49410242 MeV = 1.4924e-10 J.
- history: Rutherford's nucleus 1911; Chadwick's neutron 1932; the C-12 amu
  adopted 1961.

## Lesson 6.2 'The Mass Defect' (id mod-mass-defect)

- THE LAW: EB = Δm·c² with Δm = Z·mH + N·mn − M_atom (ATOMIC masses — the
  electron books cancel).
- the deuteron: Δm = 0.0023881701 u → EB = 2.224566 MeV (the CODATA
  register; = 3.563818e-13 J) → 1.112283 MeV/nucleon.
- helium-4: Δm = 0.030376641 u → EB = 28.2956 MeV (= 4.533396e-12 J) →
  7.0739 MeV/nucleon (the leap: +5.9616 MeV/nucleon over the deuteron).
- the light ladder: ¹²C 92.1617 MeV → 7.6801; ¹⁴N 104.6598 → 7.4750; ¹⁶O
  127.6193 → 7.9762 MeV/nucleon.
- the iron peak: ⁵⁶Fe Δm = 0.528462 u (the ledger 26·mH + 30·mn = 56.463399
  vs 55.93493633) → EB = 492.2537 MeV (= 7.886862e-11 J) → 8.7904
  MeV/nucleon; ⁵⁸Fe 8.7923; ⁶²Ni Δm = 0.585363 u → EB = 545.2612 MeV →
  8.7946 MeV/nucleon — THE TRUE PEAK, ahead of Fe-56 by 0.0042 MeV/nucleon.
- the heavy tail: ²³⁸U Δm = 1.9341924 u → EB = 1801.69 MeV → 7.5701
  MeV/nucleon; ²²⁶Ra → 7.6625 MeV/nucleon.
- the curve's shape: rises steeply to the ~8.5 terrace, peaks at Ni-62,
  falls gently to U-238; the two arms (fusion gain 8.5 − 7.0739 = 1.4261
  MeV/nucleon from ⁴He; fission gain 8.5 − 7.5701 = 0.93 from ²³⁸U).

## Lesson 6.3 'Radioactivity's Law' (id mod-radioactivity-law)

- THE LAW: N = N₀e^(−λt); λ = ln2/T½; mean life τ = 1/λ = T½/ln2 ≈ 1.4427·T½;
  activity A = λN; A/A₀ = N/N₀.
- the Julian year 3.1557600e7 s; λ = ln2/T½ with ln2 = 0.69314718056.
- the curie register: Ra-226 T½ = 1600 y → λ = 1.37278e-11 s⁻¹; τ = 2308.19 y;
  1 g of Ra-226 = 2.664432e21 atoms → A = 3.65658e10 Bq vs the historical
  Ci = 3.7e10 Bq (the computed −1.1749 percent gap NAMED — the 1910 Ci was
  set on crude mass estimates).
- the dating register: C-14 T½ = 5730 y → λ = 3.83330e-12 s⁻¹; τ = 8266.79 y;
  1 g of PURE C-14 → 4.30053e22 atoms → 1.64939e11 Bq/g (the safety-data
  register 1.65e11); living carbon: the 1.2e-12 isotope ratio → 6.022e10
  C-14 atoms per gram → engine A₀ = 0.23078 Bq/g vs the 1950 laboratory
  standard 0.226 Bq/g (the −2.077 percent gap NAMED); ages: half the living
  activity → 5730 y; quarter → 11460 y; a sample at 0.115 Bq/g → 5752.9 y;
  living/16 → 22920 y.
- the medical register: I-131 T½ = 8.0252 d → λ = 9.99668e-7 s⁻¹; τ = 11.5786 d;
  after 24 d → 0.12582 remains; after 48 d → 0.01583; Co-60 T½ = 5.2714 y →
  λ = 4.16673e-9 s⁻¹; Rn-222 3.8235 d.
- the geology register: U-238 T½ = 4.468e9 y → λ = 4.91589e-18 s⁻¹; U-235
  T½ = 7.04e8 y → λ = 3.11996e-17 s⁻¹; the λ ratio 6.3432 (why U-dating
  works).
- the half-life ladder: 1 → 0.5; 2 → 0.25 (75 percent decayed); 3 → 0.125;
  4 → 0.0625; 10 → 9.77e-4; N/N₀ at one mean life = e⁻¹ = 0.36787944.
- history: Becquerel 1896; the Curies' polonium 1898; Rutherford's α/β 1899;
  Villard's γ 1900; the Rutherford-Soddy decay law 1902; Marie's second
  Nobel 1911; Soddy's 'isotope' 1913.

## Lesson 6.4 'Fission and Fusion Previewed' (id mod-fission-fusion-previewed)

- the fission channel (ATOMIC masses — the 92 electron books balance 56+36):
  n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n; the mass ledger 235.0439299 + 1.00866491595 −
  140.914411 − 91.9261562 − 3×1.00866491595 = 0.18603287 u → the PROMPT
  release **173.2927 MeV** (the WNA register for this channel ~170 MeV); the
  fragment β-cascades + gammas + delayed-neutron carry ≈ 26.7 MeV more → the
  canonical **~200 MeV total available** (= 3.204353268e-11 J per fission;
  0.734293 MeV/nucleon of the 236-nucleon system).
- the gram register: 2.562123e21 fissions per gram of U-235 → 8.21066e10 J =
  82.1 TJ/kg (the WNA register 82 TJ/kg) = 22807.4 kWh = the coal equivalent
  2736.89 kg at 30 MJ/kg (2802.27 kg at 29.3 MJ/kg).
- the chain register: ~2.43 prompt neutrons per fission; the delayed-neutron
  fraction 0.66 percent (0.016038 neutrons per fission); k = 1 criticality.
- the fusion ledger: 4 ¹H → ⁴He + 2e⁺ + 2ν (ATOMIC ledger 4×1.007825031898 −
  4.00260325413 = 0.0286968735 u) → **26.7309 MeV** total (6.6827
  MeV/nucleon); the D-T primed shot: Δm = 0.01888289 u → **17.5886 MeV**
  (3.5177 MeV/nucleon); fusion carries 9.1016× more energy per nucleon than
  fission; the positron rest-mass book 2×0.511 = 1.022 MeV named.
- the Sun's ledger: L = 3.846e26 W → ṁ = L/c² = 4.27925e9 kg/s; the
  lifetime ledger (10 percent core, 0.7 percent mass→energy) = 3.25347e17 s
  = 10.309 Gyr.
- the barrier honesty: D-T touching distance 3.24258 fm → the classical
  Coulomb barrier 0.444126 MeV; the solar-core kT at 1.57e7 K = 1.35387 keV
  (0.003049 of the barrier — tunneling carries the Sun).
- the ignition register: NIF Dec 2022, 2.05 MJ in → 3.15 MJ out (gain 1.5366).
- history: Hahn-Strassmann 1938; Meitner-Frisch 1939 (the biology borrow of
  the name); CP-1 1942; Bethe's p-p paper 1938; NIF 2022.

## Lesson 6.5 'Size of Nuclei' (id mod-size-of-nuclei)

- THE LAW: R = R₀A^(1/3) with R₀ = 1.2 fm: A = 1 → 1.2; 4 → 1.90488; 12 →
  2.74731; 16 → 3.02389; 27 → 3.6 EXACTLY (the cube root of 27); 56 →
  4.59103; 63 → 4.77487; 107 → 5.69695; 197 → 6.98238; 208 → 7.10999; 238 →
  7.43659 fm.
- the constant density: ρ = 3u/(4πR₀³) = 2.29412e17 kg/m³ — independent of A
  (the V/A identity verified for A = 56 vs 238); a 5 cm³ teaspoon carries
  1.14706e12 kg (≈ 2e-13 of Earth's mass); the ratios: 2.02304e13 vs lead
  (11340), 2.29412e14 vs water.
- the closest-approach bound (Rutherford 1911): a 5.5 MeV α on Au (Z = 79)
  reaches r = 1.439964×2×79/5.5 = 41.3626 fm — the upper bound vs the TRUE
  radius 6.98238 fm (the bound missed by 5.9244×); 5 MeV α on Cu → 16.7036
  fm; the 7.7 MeV Geiger-Marsden register on Au → 29.5484 fm.
- the electron probe (Hofstadter's register): ħc = 197.3269804 MeV·fm; a
  200 MeV electron's de Broglie λ = pc ≈ E → 0.986635 fm (< 1 fm — it
  RESOLVES the nucleus); 500 MeV → 0.394654 fm; Nobel 1961.

## S6 THE FIVE QUIZ KEYS (pin_check_mod6.py, probed FREE vs the live census)

- mod-nuclear-arithmetic **[3, 4, 0, 3, 1]**
- mod-mass-defect **[4, 2, 3, 1, 3]**
- mod-radioactivity-law **[3, 0, 4, 4, 2]**
- mod-fission-fusion-previewed **[3, 2, 1, 4, 1]**
- mod-size-of-nuclei **[2, 1, 4, 0, 2]**
Book-wide: the 22 shipped keys (ch.1-5) + these 5 = 27 pairwise distinct;
all five probed FREE against the live shipped library (>= 700-key bank).
