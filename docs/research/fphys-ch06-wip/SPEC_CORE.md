# SPEC_CORE — physical-chemistry ch.6 'Chemical Kinetics (the fold)' (CHEMISTRY RUN 20)

Ground: NCERT Class 12 lech103 (Rationalised 2022-23, real book, refs/ncert-lech103.pdf)
+ OpenStax Chemistry 2e ch.12 (CC BY 4.0, refs/extract-openstax-ch12.md). Pin engine:
scripts/pin_check_fphys6.py 64/64 ALL GREEN pre-prose. Every number below is engine-pinned.

## Chapter contract
- 7 seats, one lesson per agent, ONE file each: docs/research/fphys-ch06-wip/part-fphys60{1..7}.ts
- Part export names: lessonFphysA..lessonFphysG (typed : Lesson, import type from '../../../src/data/library/types' — relative to the wip dir)
- Helper families: seat 1=A (fpA, fa2, fphysA, pa*), 2=B (fpB, fb2, fphysB, pb*), 3=C (pc*), 4=D (pd*), 5=E (pe*), 6=F (pf*), 7=G (pg*) — DISJOINT from ch.4's O-U and ch.5's V-Z
- Import line: `import type { Lesson } from '../../../src/data/library/types'` (exact ch.5 part form)
- NO other imports. No references to other seats' helpers.

## Block census per seat (the ch.5 house shape)
4 body figures (SVG via own helper) + 1 image (raster slot, kind:'image', src '/figures/physical-chemistry/<raster>') + 1 table + 1 derivation + 1 example block + 4 callouts (>=3 distinct tones: warn|insight|caution|note|history) + 6 headings + 18 paras + 1 quiz (5 items x 4 options) + 1 exercises (3 sets L1/L3/L5 x 2 questions; every solution >= 3 steps; >= 2 solution figures inside exercise items' figures arrays)

## Laws (PINS will reject violations)
- Word floor >= 6000 (countLessonWords)
- Quiz keys EXACT per seat (below); 5 answers, 4 options each; explain >= 40 chars every item
- NO caret ^ anywhere outside $...$ KaTeX spans (Unicode superscripts: 10⁻³, s⁻¹, e^(−Ea/RT) as $e^{-E_a/RT}$ inside math only)
- NO single-backslash TeX outside $...$; $ pairs even; NO $ inside any SVG string; no 'Figure N' caption prefixes
- SVG: viewBox + role="img" + aria-label; palette hexes from fp* house set (#166534 #65a30d #0d9488 #0f766e #d97706 #ea580c #dc2626 #16a34a #fef3c7 #ffedd5 #fcd34d #5eead4 #ffffff #fffdf5); NO blue/indigo (#2563eb etc.), NO retired muted hexes
- id/number/title/prereqs/sources EXACT per seat (below)

## Seats
6.1 pchem-rate-law-census 'The Rate-Law Census' key [0,2,1,1,3] raster fphys-6-1-race.webp
    pre ['pchem-le-chatelier-priced','pchem-constant-arithmetic']
    PINS: k 2.20×10⁷ (6.60×10⁻⁵/(1.00×10⁻⁶·3.00×10⁻⁶)); ratio 2.25=1.5²; k 3.0 (0.00300/0.0010);
    NCERT T3.2 k 3.56; CH₃CHO 6.73×10⁻⁶; order 2.5; units law L^(1−n)mol^(n−1)s⁻¹; OCl⁻/I⁻ 5.75×10⁴
6.2 pchem-integrated-equations 'Integrated Equations' key [0,3,2,1,2] raster fphys-6-2-clock.webp
    pre ['pchem-rate-law-census','pchem-the-gibbs-engine']
    PINS: k 0.0304 min⁻¹ (Ex 3.5); H₂O₂ 0.1155 h⁻¹; 175 s (ln5/9.2e-3); butadiene 0.179 M/86.8 min;
    t½ 1.26×10¹³ s; 9.97≈10 t½ at 99.9%; 444 s; 1.925×10⁻⁴ s⁻¹; 3.208×10⁻⁵; 77.7 min (Ex 3.19)
6.3 pchem-order-detective 'Zeroth, First and the Reverse Problems' key [1,1,0,3,2] raster fphys-6-3-tungsten.webp
    pre ['pchem-integrated-equations','pchem-ostwald-dilution']
    PINS: NH₃/W 1.3×10⁻⁶ (0.0013/1000 s); 34.6 min; t½ 17.95 min; 1/[A] slope 0.0614; ¹⁴C 1844 y;
    1/16=4 t½; t½ census 3.465e-3 s/0.3465 min/0.17325 y; [A]=0.1353 M
6.4 pchem-inversion-cane-sugar 'Pseudo-First Order: Inverting Cane Sugar' key [2,0,1,1,3] raster fphys-6-4-sugar.webp
    pre ['pchem-order-detective','pchem-ph-families']
    PINS: k 0.231 h⁻¹ (t½ 3.00 h); 0.1575 after 8 h; 4.667×10⁻³; rotations +66.5/+52.7/−92.4;
    full-inversion −19.85°; C₁₂H₂₂O₁₁ → glucose + fructose
6.5 pchem-arrhenius-activation "Arrhenius's Activation" key [3,1,0,0,2] raster fphys-6-5-matches.webp
    pre ['pchem-inversion-cane-sugar','pchem-vant-hoff-named']
    PINS: Ea 18230.8 J + A 1.61 (Ex 3.9); log k₂ −2.197 → 6.36×10⁻³ (Ex 3.10); 52.897 kJ (intext 3.8);
    1.471×10⁻¹⁹ (intext 3.9); 180/182.9 kJ HI; 232.792 kJ (Ex 3.26); 52.79 kJ (Ex 3.30); A 3.932×10¹²;
    e^(−52.9/RT) at 300 K = 6.2×10⁻¹⁰
6.6 pchem-steady-state-chains 'The Steady-State Approximation and Chain Reactions' key [0,1,3,1,2] raster fphys-6-6-chain.webp
    pre ['pchem-arrhenius-activation','pchem-rate-law-census']
    PINS: mechanism swap 225 °C; pre-equilibrium (k₂k₁/k₋₁)[NO]²[Cl₂]; H₂O₂/I⁻ rate k[H₂O₂][I⁻],
    IO⁻ intermediate; H₂+Br₂ chain initiation/propagation/inhibition/termination;
    r(HBr) = k[H₂][Br₂]^½/(1+k′[HBr]/[Br₂]); termolecular < 1/1000
6.7 pchem-catalysis-registers 'Catalysis: Homogeneous, Heterogeneous and Enzymatic' key [1,3,2,0,1] raster fphys-6-7-catalyst.webp
    pre ['pchem-steady-state-chains','pchem-batteries-fuel-corrosion']
    PINS: Ea 26→14 kJ (Ex 12.15); lift ×17.93 at 500 K; ΔG/K untouched; ozone NO+Cl cycles,
    Montreal 1987 Nobel 1995; adsorption→activation→reaction→desorption; MnO₂/KClO₃; Haber Fe; V₂O₅

## Figure plan (body SVGs, all code-computed via own helper family)
6.1: F1 the rate-census anatomy (initial-rates table walk); F2 the order ladder (units of k by order);
     F3 the NO+O₃ initial-rates data map; F4 order-vs-molecularity mirror. S1: k-census computation walk;
     S2: ratio-method decision walk.
6.2: F1 the first-order decay curve with t½ rungs (N₂O₅ 0.0304 walk); F2 the three integrated-law panels
     ([A] vs t, ln[A] vs t, 1/[A] vs t); F3 the half-life ladder (1.26e13 s station); F4 the 99.9% = 10 t½ walk.
     S1: Ex 3.5 computation walk; S2: butadiene 1/[A] construction.
6.3: F1 the zero-order NH₃/W line (slope −1.3e-6); F2 the first vs second order plot mirror (0.0614);
     F3 the reverse-problem decision tree (table → orders → k → predict); F4 the ¹⁴C dating walk (1844 y).
     S1: NH₃/W computation walk; S2: Ex 3.19 → 77.7 min walk.
6.4: F1 the polarimetry register (+66.5 → −19.85 walk); F2 the pseudo-first-order water-shadow diagram;
     F3 the ester hydrolysis ledger; F4 the t½ 3.00 h decay walk to 0.157.
     S1: inversion fraction walk; S2: ester-k construction.
6.5: F1 the ln k vs 1/T line (slope −Ea/R, 18230.8 walk); F2 the Arrhenius parameter anatomy;
     F3 the Boltzmann fraction walk (1.471e-19); F4 the temperature-coefficient doubling map (52.897).
     S1: Ex 3.9 computation walk; S2: Ex 3.10 prediction walk.
6.6: F1 the mechanism swap panels (225 °C); F2 the H₂+Br₂ chain cycle diagram;
     F3 the SSA derivation anatomy; F4 the H₂O₂/I⁻ intermediate walk.
     S1: chain-cycle walk; S2: pre-equilibrium construction.
6.7: F1 the Ea-lowering diagram (26→14 kJ, ΔH unchanged); F2 the homogeneous NO-ozone cycle;
     F3 the heterogeneous 4-step surface register; F4 the enzyme lock-and-key anatomy.
     S1: Boltzmann-lift walk (×17.93); S2: catalytic-converter reaction walk.

## Rasters (AI-generated, NO text/math inside, NO watermark; labels live in caption/alt/prose)
fphys-6-1-race: sprinters bursting from a starting line (reaction speed metaphor)
fphys-6-2-clock: an hourglass beside a row of laboratory flasks fading in color (decay over time)
fphys-6-3-tungsten: a heated metal filament glowing in a dark lab (surface reaction)
fphys-6-4-sugar: sugar cubes dissolving in a glass of tea with a spoon (inversion register)
fphys-6-5-matches: a row of matches igniting in sequence on warm stone (temperature activation)
fphys-6-6-chain: dominoes toppling in a branching line (chain reaction)
fphys-6-7-catalyst: a platinum laboratory mesh catalyst gauze glowing over a burner
