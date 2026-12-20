# SPEC_CORE — physical-chemistry ch.8 'Solutions and Colligative Properties' (CHEMISTRY RUN 25)

Ground: NCERT Class 12 (Rationalised) Unit 1 'Solutions' (refs/ncert-lech101.txt, on disk since
RUN 23) + OpenStax Chemistry 2e ch.11 §11.3-11.4 (real book, CC BY 4.0, fetched live via WebFetch
— refs/extract-ncert-lech101-solutions.md carries the exact example values). Pin engine:
docs/research/fphys-ch08-wip/pin_check_fphys8.py 78/78 ALL GREEN pre-prose. Key census:
scripts/fphys8_key_census2.ts probed vs the LIVE 1025-key bank (1015 lessons at ch.7 close + the
sibling lanes' shipped work) — the strict-permutation pool nearly exhausted (49 free candidates);
every number below is engine-pinned — quote engine truth, never a memorised figure.

## Chapter contract
- 4 seats, one lesson per agent, ONE file each: docs/research/fphys-ch08-wip/part-fphys80{1..4}.ts
- Part export names: lessonFphys8A .. lessonFphys8D (typed : Lesson, import type
  from '../../../src/data/library/types' — relative to the wip dir)
- Helper families per seat (DISJOINT across the 4 seats; ch.7 used f7A..f7K/g7A..g7K/fphys7A..K/
  t7a..t7k + l/b/c/a/d7a..7k, ch.6 used fpA..fpG/pa..pg/fphysA..G — ALL forbidden here because
  the assembled ch-08.ts must not clash with ch-06.ts/ch-07.ts):
  - color const f8A..f8D (one per seat)
  - font const g8A..g8D (one per seat)
  - SVG wrapper fphys8A..fphys8D(w, h, aria, inner)
  - helpers t8a..t8d (text), l8a..l8d (line), b8a..b8d (box), c8a..c8d (circle),
    a8a..a8d (arrow), d8a..d8d (dot) — seat letter matches (seat A -> t8a/l8a/b8a/c8a/a8a/d8a)
- Import line: `import type { Lesson } from '../../../src/data/library/types'` (exact ch.7 form)
- NO other imports. No references to other seats' helpers. Self-contained per file.

## Block census per seat (the ch.5/6/7 house shape — EXACTLY the part-fphys701.ts skeleton)
4 body figures (SVG via own helper family) + 1 image (raster slot, kind:'image',
src '/figures/physical-chemistry/<raster>', alt + caption with NO 'Figure N' prefix)
+ 1 table + 1 derivation + 1 example block + 4 callouts (>=3 distinct tones:
warn|insight|caution|note|history) + 6 headings + 18 paras + 1 quiz (5 items x
4 options, key EXACT per seat, explain >= 40 chars every item) + 1 exercises
block (3 sets L1/L3/L5 x 2 questions; every solution >= 3 steps; >= 2 solution
figures inside exercise items' figures arrays — SVGs from your own family)

## Laws (the verifier will reject violations)
- Word floor >= 6000 (countLessonWords)
- Quiz keys EXACT per seat (below); 5 answers, 4 options each (values 0-3), explain >= 40 chars
- NO caret ^ anywhere outside $...$ KaTeX spans (Unicode superscripts: 10⁻³, s⁻¹, cm⁻³,
  pm, mm Hg; exponents inside math only as $e^{-x}$-style braces)
- NO single-backslash TeX outside $...$; $ pairs even; NO $ inside any SVG string;
  no 'Figure N —' caption prefixes anywhere (the SITE auto-prefixes body figure captions)
- SVG: viewBox + role="img" + aria-label; palette from the house green/teal/amber family
  (hexes like #166534 #65a30d #0d9488 #0f766e #d97706 #ea580c #dc2626 #16a34a #fef3c7
  #ffedd5 #fcd34d #5eead4 #ffffff #fffdf5); NO blue/indigo hexes (#2563eb etc.)
- amendment-16 numbering legibility: circled badges >= 10.5 units dark-ink-on-light-disc
  (ring carries the colour), chip labels >= 9.5 units with pill width computed from the
  label, labels never clipped by canvas edges, no white-on-white self-halo smudge (the
  ch.7 t7a white-halo stroke pattern is ALLOWED but keep text >= 9.5 and always over a
  contrasting fill)
- id/number/title/prereqs/sources/key/raster EXACT per seat (below)
- Every body figure and raster is REFERENCED by the surrounding prose (never decoration-only)
- The raster contains NO text/math (labels live in caption/alt/prose); it is generated with
  `z-ai image -p "<scene>" -o /tmp/<name>.png -s 1344x768`, converted to webp q88 into
  public/figures/physical-chemistry/ (PIL), and inspected at native resolution (z-ai vision)
  for watermarks/logos/overlay text/garbled anatomy — REJECT and regenerate (max 2 retries)
  any candidate carrying one. NO WATERMARK EVER SHIPS.

## Seats (identity + key + raster + witnesses)
8.1 pchem-raoult-ledger 'Raoult's Ledger' key [0,3,2,1,3] raster fphys-8-1-still.webp
    pre ['pchem-polymorphism-allotropy','pchem-acid-strength']
    sources ['ncert-class-12-solutions','openstax-chemistry-2e']
    PINS: molality (2.5/60)/0.075 = 0.556 m; the M->m craft 0.556 M glucose d 1.04 ->
    100.2 g solute / 939.8 g solvent per L -> 0.59 m; Henry x(N2) = 0.987/76480 = 1.29e-5,
    n = 7.16e-4 mol = 0.716 mmol per litre; CO2 soda x = 2.533e5/1.67e8 = 1.5168e-3,
    n = 0.0421 mol, mass 1.85 g in 500 mL; OUR volatile pair P/Q: pP = 0.60 x 280 = 168,
    pQ = 0.40 x 520 = 208, p_total 376 mm Hg, y(Q) = 0.5532 (vapour enriched in the volatile);
    glycerin/ethanol: n_gly 1.000, n_eth 4.003, x_eth 0.800, p_sol = 0.800 x 0.178 = 0.142 atm;
    RLVP urea: x2 = 0.1/10.0 = 0.01, delta-p = 7.4 mm Hg at p1o 740, p_sol 732.6;
    KH rises with T -> solubility falls; scuba 11.7% He/56.2% N2/32.1% O2; azeotropes
    ethanol/water 351.5 K at 95.4% mass (min-boiling), HNO3/water 393.7 K at 68% mass (max-boiling)
    witnesses: '0.556','0.59','1.29e-5','0.716','1.85','376','0.5532','0.800','0.142','0.01','7.4','732.6'
    figure plan: F1 the concentration-units census map (mass %, ppm, x, M, m with the
    temperature-dependence split); F2 the Henry solubility-vs-pressure curve (the x = p/KH
    walk with the 0.716 mmol read); F3 the Raoult volatile-pair bar map (pP 168 / pQ 208 /
    total 376 with the vapour-enrichment arrow); F4 the deviation mirror (ideal line vs the
    positive and negative curves with the ethanol-acetone and chloroform-acetone registers).
    S1: the M->m conversion walk (1040 g -> 100.2/939.8 -> 0.59); S2: the RLVP walk
    (0.1 + 9.9 -> x2 0.01 -> 7.4 mm Hg -> 732.6).
    raster scene (8.1): two identical glass beakers on a bench — one pure water, one
    salt-water — with mist/vapour visibly denser above the pure beaker (VP lowering, no text).
8.2 pchem-elevation-depression 'Elevation and Depression' key [1,2,3,2,0] raster fphys-8-2-pond.webp
    pre ['pchem-raoult-ledger','pchem-acid-strength']
    sources ['ncert-class-12-solutions','openstax-chemistry-2e']
    PINS: glucose 18 g/1 kg -> m 0.1, DTb = 0.52 x 0.1 = 0.052 K, boils 373.202 K;
    Kb derivation R Tb² M/(1000 dHvap) = 8.314 x 373.15² x 18.015/(1000 x 40656) = 0.513;
    Kf derivation = 8.314 x 273.15² x 18.015/(1000 x 6010) = 1.859; benzene register
    M2 = 2.53 x 1.8 x 1000/(0.88 x 90) = 57.5 (the NCERT print rounds to 58); OUR elevation
    world M2 = 3.20 x 2.40 x 1000/(0.30 x 120) = 213.3; antifreeze n = 45/62 = 0.726,
    m = 1.21, DTf = 1.86 x 1.21 = 2.25 K (register rounds 2.2), fp 273.15 - 2.25 = 270.90
    (register read 270.95); OUR depression world M2 = 4.60 x 0.480 x 1000/(0.600 x 64.0) = 57.5;
    NCERT Ex 1.10 M2 = 256; Kf/Kb(water) = 1.86/0.52 = 3.577; camphor Kf ~ 39.7 register;
    CaCl2 3 ions preview
    witnesses: '0.052','373.202','0.513','1.859','57.5','213.3','2.25','270.90','256','3.577'
    figure plan: F1 the two-graph vapour-pressure map (solution curve inside the pure
    curve — the DTb and DTf gaps emerge); F2 the DTb = Kb m walk (glucose 0.052 ->
    373.202 K); F3 the Kf constants bar map (water 1.86/0.52, benzene 5.12/2.53,
    camphor 39.7); F4 the antifreeze walk (1.21 m -> 2.25 K -> 270.90 K with the
    register rounding note). S1: the benzene molar-mass walk (57.5 -> register 58);
    S2: the OUR-world 213.3 walk.
    raster scene (8.2): a winter road at dawn with a municipal truck spreading salt on
    icy asphalt (the depression register at street scale, no text).
8.3 pchem-osmotic-pressure 'Osmotic Pressure' key [1,3,1,0,2] raster fphys-8-3-crisps.webp
    pre ['pchem-elevation-depression','pchem-raoult-ledger']
    sources ['ncert-class-12-solutions','openstax-chemistry-2e']
    PINS: protein n = 2.57e-3 x 0.200/(0.083 x 300) = 2.064e-5 mol, M2 = 1.26/n = 61,039
    (register prints 61,022 by rounding); OUR polymer world n = 4.98e-3 x 0.250/24.9 =
    5.00e-5, M2 = 10,000; saline 9/58.44 = 0.154 M, osmolarity x2 = 0.308 osmol/L;
    sucrose 0.1 M pi = 2.49 bar, NaCl 0.1 M i=2 pi = 4.98 bar; R register 0.083 L bar =
    0.0821 L atm; isotonic/hypertonic/hypotonic census; reverse osmosis p > pi law
    witnesses: '61,039','10,000','0.154','0.308','2.49','4.98','0.083','isotonic'
    figure plan: F1 the osmometer anatomy (thistle funnel, SP membrane, the rise, the
    pressure arrow); F2 the pi = nRT/V walk (protein 61,039); F3 the isotonic ladder
    (hypotonic < 0.9% = 0.154 M < hypertonic with cell-shrink/swell arrows); F4 the
    reverse-osmosis panel (normal flow vs p > pi reversed flow). S1: the polymer walk
    (10,000); S2: the sucrose-vs-NaCl bar walk (2.49 vs 4.98).
    raster scene (8.3): wilted lettuce leaves standing fresh and crisp in a glass of clear
    water on a kitchen counter (the hypotonic revival register, no text).
8.4 pchem-abnormal-register 'The Abnormal Register' key [2,0,1,2,3] raster fphys-8-4-electrolyte.webp
    pre ['pchem-osmotic-pressure','pchem-acid-strength']
    sources ['ncert-class-12-solutions','openstax-chemistry-2e']
    PINS: benzoic M2 = 4.9 x 2 x 1000/(25 x 1.62) = 241.98, i = 122/241.98 = 0.504,
    i = 1 - x/2 -> x = 0.992 = 99.2% associated; acetic: n = 0.6 x 1.06/60 = 0.0106,
    DTf(calc) = 1.86 x 0.0106 = 0.0197, i = 0.0205/0.0197 = 1.041, alpha = 0.041,
    Ka = (0.0106 x 0.041)²/(0.0106 x 0.959) = 1.86e-5; OUR 3-ion world m = (1.20/90)/0.100
    = 0.1333, DTf(calc) = 0.248, i = 0.744/0.248 = 3.00; OUR MX world m = (0.501/58.5)/0.100
    = 0.08564, DTf(calc) = 0.1593, i = 1.927, alpha = (i-1)/(n-1) = 0.927 = 92.7%;
    Table 1.4 register NaCl 1.87/1.94/1.97->2.00, KCl 1.85/1.94/1.98->2.00, MgSO4
    1.21/1.53/1.82->2.00, K2SO4 2.32/2.70/2.84->3.00; i = normal/abnormal = observed/calculated
    = moles after/before; M2(abnormal) = M2(normal)/i
    witnesses: '241.98','0.504','99.2','0.0197','1.041','1.86e-5','3.00','1.927','92.7','2.84'
    figure plan: F1 the particle-count mirror (dissociation 1->2.4 vs association 2->1.6
    with the i arrows up/down); F2 the benzoic dimer walk (241.98 -> 0.504 -> 99.2%);
    F3 the i-vs-dilution curves (NaCl/MgSO4/K2SO4 converging to 2.00/2.00/3.00);
    F4 the modified-equations card (DTb = i Kb m, DTf = i Kf m, pi = i nRT/V).
    S1: the 3-ion world walk (i = 3.00); S2: the MX 92.7% walk.
    raster scene (8.4): a macro shot of a salt crystal dissolving in clear water with
    particles dispersing (the dissociation register, no text).

## Raster pipeline (per seat, instrument (b) — ONE per seat)
1. `z-ai image -p "<scene>" -o /tmp/fphys8-<n>.png -s 1344x768`
2. PIL convert: 1344x768 webp q88 -> public/figures/physical-chemistry/fphys-8-<n>-<tag>.webp
3. z-ai vision strict pass at native resolution: NO watermark, NO site logo, NO overlay
   credit, NO text/numerals inside the raster, NO garbled anatomy — REJECT + regenerate
   (max 2 retries) on any hit; the honest FAIL -> re-source law binds.
4. Embed via kind:'image' with teaching alt + caption (NO 'Figure N' prefix), referenced
   by the prose above it.
