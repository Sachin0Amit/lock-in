# SPEC_CORE — physical-chemistry ch.7 'The Solid State' (CHEMISTRY RUN 23)

Ground: OpenStax Chemistry 2e ch.10 'Liquids and Solids' §10.5-§10.6 (real book,
CC BY 4.0, refs/extract-openstax-ch10-solids.md — Examples 10.14/10.15 + the
packing/coordination/ionic-structures censuses) + the school solid-state register
(engine-computed canons: NaCl 564 pm -> 2.165, the radius-ratio windows, the
Born-Haber NaCl census). Pin engine: scripts/pin_check_fphys7.py 106/106 ALL
GREEN pre-prose; key census scripts/fphys7_key_census.ts probed vs the LIVE
985-key bank (all 11 keys free, min intra-chapter L1 spread 4). Every number
below is engine-pinned — quote engine truth, never a memorised figure.

## Chapter contract
- 11 seats, one lesson per agent, ONE file each: docs/research/fphys-ch07-wip/part-fphys7{01..11}.ts
- Part export names: lessonFphys7A .. lessonFphys7K (typed : Lesson, import type
  from '../../../src/data/library/types' — relative to the wip dir)
- Helper families per seat (DISJOINT across the 11 seats; ch.6 used fpA..fpG/pa..pg/fphysA..G —
  those names are FORBIDDEN here because the assembled ch-07.ts must not clash with ch-06.ts):
  - color const f7A..f7K (one per seat)
  - font const g7A..g7K (one per seat)
  - SVG wrapper fphys7A..fphys7K(w, h, aria, inner)
  - helpers t7a..t7k (text), l7a..l7k (line), b7a..b7k (box), c7a..c7k (circle),
    a7a..a7k (arrow), d7a..d7k (dot) — seat letter matches (seat A -> t7a/l7a/b7a/c7a/a7a/d7a)
- Import line: `import type { Lesson } from '../../../src/data/library/types'` (exact ch.6 part form)
- NO other imports. No references to other seats' helpers. Self-contained per file.

## Block census per seat (the ch.5/6 house shape — EXACTLY the part-fphys601.ts skeleton)
4 body figures (SVG via own helper family) + 1 image (raster slot, kind:'image',
src '/figures/physical-chemistry/<raster>', alt + caption with NO 'Figure N' prefix)
+ 1 table + 1 derivation + 1 example block + 4 callouts (>=3 distinct tones:
warn|insight|caution|note|history) + 6 headings + 18 paras + 1 quiz (5 items x
4 options, key EXACT per seat, explain >= 40 chars every item) + 1 exercises
block (3 sets L1/L3/L5 x 2 questions; every solution >= 3 steps; >= 2 solution
figures inside exercise items' figures arrays — SVGs from your own family)

## Laws (harness PINS will reject violations)
- Word floor >= 6000 (countLessonWords)
- Quiz keys EXACT per seat (below); 5 answers, 4 options each (values 0-3), explain >= 40 chars
- NO caret ^ anywhere outside $...$ KaTeX spans (Unicode superscripts: 10⁻³, s⁻¹,
  cm⁻³, pm; exponents inside math only as $e^{-E_a/RT}$-style braces)
- NO single-backslash TeX outside $...$; $ pairs even; NO $ inside any SVG string;
  no 'Figure N —' caption prefixes anywhere
- SVG: viewBox + role="img" + aria-label; palette from the house green/teal/amber
  family (hexes like #166534 #65a30d #0d9488 #0f766e #d97706 #ea580c #dc2626 #16a34a
  #fef3c7 #ffedd5 #fcd34d #5eead4 #ffffff #fffdf5); NO blue/indigo hexes (#2563eb etc.)
- amendment-16 numbering legibility: circled badges >= 10.5 units dark-ink-on-light-disc
  (ring carries the colour), chip labels >= 9.5 units with pill width computed from the
  label, labels never clipped by canvas edges, no white-on-white self-halo smudge
  (the paTxt white-halo stroke of ch.6 is ALLOWED but keep text >= 9.5 and always over
  a contrasting fill)
- id/number/title/prereqs/sources/key/raster EXACT per seat (below)
- Every body figure and raster is REFERENCED by the surrounding prose (never decoration-only)
- The raster contains NO text/math (labels live in caption/alt/prose); it is generated
  with `z-ai image -p "<scene>" -o /tmp/<name>.png -s 1344x768`, converted to webp
  q88 into public/figures/physical-chemistry/ (PIL), and inspected at native
  resolution (z-ai vision) for watermarks/logos/overlay text — REJECT and regenerate
  (max 2 retries) any candidate carrying one. NO WATERMARK EVER SHIPS.

## Seats (identity + key + raster + witnesses)
7.1 pchem-unit-cell-grammar 'The Unit Cell Grammar' key [0,0,0,3,1] raster fphys-7-1-lattice.webp
    pre ['pchem-catalysis-registers','pchem-enthalpy-ledger']
    PINS: corner 1/8, edge 1/4, face 1/2, body 1; sc 8x(1/8)=1 atom/cell; bcc 8x(1/8)+1=2;
    fcc 8x(1/8)+6x(1/2)=4; NN distance factors bcc sqrt(3)/2=0.866, fcc 1/sqrt(2)=0.7071;
    CN sc 6, bcc 8, fcc 12; square 2-D primitive census 4x(1/4)=1
    witnesses: '1/8','1/4','1/2','0.866','0.7071','six','twelve','lattice'
7.2 pchem-cubic-arithmetic 'The Cubic Arithmetic' key [0,0,1,0,2] raster fphys-7-2-oranges.webp
    pre ['pchem-unit-cell-grammar','pchem-catalysis-registers']
    PINS: PE sc = pi/6 = 52.36% ≈ 52.4; PE bcc = pi*sqrt(3)/8 = 68.02% ≈ 68.0; PE fcc/ccp =
    pi/(3*sqrt2) = 74.05% ≈ 74.0; void fractions 47.6 / 32.0 / 26.0; r relations r=a/2 (0.5),
    r=sqrt(3)a/4 (0.4330), r=a/(2sqrt2) (0.3536); alpha-Po a=336 pm M=209 z=1 -> d=9.16,
    r=168 pm; Ca fcc a=558.8 pm z=4 M=40.078 -> d=1.53, r=197.6 pm; Ag fcc a=409 pm z=4 ->
    r=144.6 pm d=10.5; Ni sc-hypothesis a=352.4 pm -> 2.23 vs actual 8.90 (rules OUT sc)
    witnesses: '52.4','68.0','74.0','0.4330','0.3536','9.16','168','1.53','197.6','10.5','2.23','8.90'
7.3 pchem-defect-census 'The Defect Census' key [0,0,2,3,3] raster fphys-7-3-bricks.webp
    pre ['pchem-cubic-arithmetic','pchem-unit-cell-grammar']
    PINS: Schottky = equal cation+anion vacancies, density DROPS (NaCl/KCl/CsCl/AgBr);
    Frenkel = cation vacancy + cation interstitial, density UNCHANGED (ZnS/AgCl/AgBr/AgI;
    small cation, big CN gap); AgBr shows BOTH; SrCl2 1e-3 mol % in NaCl = 1e-5 mole
    fraction -> 6.02e18 cation vacancies per mol -> 2.23e17 per cm^3 (molar volume 26.99
    cm^3/mol); NaCl ion pairs per cm^3 = 2.23e22; 1-in-1e15 Schottky fraction -> 2.2e7
    pairs per cm^3; relative density drop = vacancy fraction (law); CdCl2 doping = cation
    vacancies; ZnO heated yellow = Zn excess + trapped electron
    witnesses: '6.02e18','2.23e17','26.99','2.23e22','2.2e7','1e-5','unchanged','drops'
7.4 pchem-doping-preview 'The Doping Preview' key [0,0,3,1,0] raster fphys-7-4-wafer.webp
    pre ['pchem-defect-census','pchem-cubic-arithmetic']
    PINS: Si atoms per cm^3 = 2.33*NA/28.09 = 5.0e22; donors at 1e-6 doping = 5.0e16/cm^3;
    group-15 dopant (P/As) = donor -> n-type, electron majority; group-13 dopant (B/Al/Ga)
    = acceptor -> p-type, hole majority; Eg(Si) ~ 1.1 eV, Eg(Ge) ~ 0.67 eV (canonical,
    cross-ref the physics shelf); 13-15 compounds GaAs/InP; 12-16 compounds ZnS/CdS;
    intrinsic = equal carriers; the p-n junction preview (cross-ref physics book honestly)
    witnesses: '5.0e22','5.0e16','1.1','0.67','n-type','p-type','donor','acceptor'
7.5 pchem-radius-ratio-census 'Ionic Radii, Radius Ratio and Nearest Neighbours' key [0,1,0,1,3]
    raster fphys-7-5-marbles.webp
    pre ['pchem-doping-preview','pchem-defect-census']
    PINS: hole ratios tetrahedral sqrt(3/2)-1 = 0.2247, octahedral sqrt(2)-1 = 0.4142,
    cubic sqrt(3)-1 = 0.7320, triangular 2/sqrt(3)-1 = 0.1547; windows CN 4 (0.225-0.414),
    CN 6 (0.414-0.732), CN 8 (>0.732); Na+ 95 / Cl- 181 -> 0.525 in the octahedral window
    -> NaCl 6:6; Cs+ 169 / Cl- 181 -> 0.934 -> cubic hole -> CsCl 8:8; Zn2+ 74 / S2- 184 ->
    0.402 -> tetrahedral window -> ZnS 4:4; the school read cation 100 pm -> anion floor
    100/0.4142 = 241.4 pm; void census per N anions: N octahedral + 2N tetrahedral; fcc
    Cl- cell = 4 Cl- + 4 Na+ = 4 formula units; isoelectronic series N3- 171, O2- 140,
    F- 136, Na+ 95, Mg2+ 65, Al3+ 50 (monotone down with Z)
    witnesses: '0.2247','0.4142','0.7320','0.1547','0.525','0.934','0.402','241.4','171','50'
7.6 pchem-crystal-systems-close-packing 'The Crystal Systems and Close Packing: fcc, bcc and hcp'
    key [0,1,1,2,0] raster fphys-7-6-amethyst.webp
    pre ['pchem-radius-ratio-census','pchem-cubic-arithmetic']
    PINS: seven systems census (cubic a=b=c all 90; tetragonal a=b!=c all 90; orthorhombic
    all different all 90; monoclinic all different alpha=gamma=90 beta!=90; hexagonal
    a=b!=c alpha=beta=90 gamma=120; rhombohedral a=b=c alpha=beta=gamma!=90; triclinic all
    different); 14 Bravais = 3+2+4+2+1+1+1; hcp atoms/cell 12x(1/6)+2x(1/2)+3 = 6; PE(hcp)
    = 74.05%; ideal c/a = sqrt(8/3) = 1.633; ccp ABC vs hcp ABAB, both CN 12; ~2/3 of
    metals close-packed; CCP metals Ag/Al/Ca/Cu/Ni/Pb/Pt, HCP metals Cd/Co/Li/Mg/Na/Zn
    (OpenStax census); per N atoms: 2N tetrahedral + N octahedral voids
    witnesses: '14','3+2+4+2+1+1+1','6','74.05','1.633','ABC','ABAB','twelve'
7.7 pchem-f-centres 'F centres' key [0,1,3,0,3] raster fphys-7-7-fluorite.webp
    pre ['pchem-crystal-systems-close-packing','pchem-defect-census']
    PINS: F centre = anion vacancy + trapped electron (Farbenzentre = colour centre); NaCl
    with F centres = yellow, KCl = violet; trapped electron unpaired -> paramagnetic;
    absorbs visible light -> colour; ZnO heated loses O2 -> yellow (Zn excess route);
    non-stoichiometric metal-excess vs metal-deficiency (FeO Fe2+/Fe3+ census)
    witnesses: 'yellow','violet','Farbenzentre','paramagnetic','FeO'
7.8 pchem-metal-density-calculation 'Calculation of the Density of a Metal by Using Unit Cell
    Dimensions' key [0,2,0,0,1] raster fphys-7-8-balance.webp
    pre ['pchem-f-centres','pchem-cubic-arithmetic']
    PINS: master formula d = z*M/(a^3*NA) with the pm->cm bookkeeping; NaCl a=564 pm z=4
    M=58.44 -> 2.165 g/cm^3; Nb bcc a=330 pm d=8.55 -> M = 92.5 (register ~93, Nb 92.91);
    Al fcc a=405 pm d=2.72 -> M = 27.2 (Al 26.98); Au fcc a=407 pm d=19.3 -> M = 195.9
    (Au 197.0 register); unit cells in 1.00 g NaCl = NA/58.44/4 = 2.58e21 (formula units
    1.03e22); edge back-computed a(Ca) = 558.6 pm, a(Ag) = 409.5 pm
    witnesses: '2.165','92.5','27.2','195.9','2.58e21','1.03e22','558.6','409.5'
7.9 pchem-nanoscience-structured-solids 'Nanoscience and the Nanostructured Solids' key [0,2,2,3,1]
    raster fphys-7-9-gold.webp
    pre ['pchem-metal-density-calculation','pchem-unit-cell-grammar']
    PINS: 1 nm = 1e-9 m = 10 A; atom diameter 0.1-0.2 nm; SA/V of a cube 6/L: 1 cm cube
    6 per cm, 1 nm cube 6e7 per cm; surface-atom fraction 1-((n-2)/n)^3: n=10 -> 48.8%,
    n=100 -> 5.88%, n=1000 -> 0.598%; nano (<100 nm) regime surface atoms dominate; gold
    nanoparticle sols ruby-red vs bulk yellow (surface plasmon, qualitative)
    witnesses: '6e7','48.8','5.88','0.598','1e-9','ruby'
7.10 pchem-ionic-solids-born-haber 'Ionic Solids, Ionic Radii and the Born-Haber Cycle' key [0,3,0,3,2]
    raster fphys-7-10-stairs.webp
    pre ['pchem-nanoscience-structured-solids','pchem-radius-ratio-census']
    PINS: Born-Haber NaCl census dHf -411.2, dHsub 107.3, IE1 495.8, D(Cl2)/2 121.35,
    EA -348.6 -> U(form) = -787.2 kJ/mol -> lattice enthalpy +787.2 (register rounds to
    ~788 by input census); cation shrinks (Na 186 -> Na+ 95), anion swells (Cl ~99 ->
    Cl- 181); 10-electron series Al3+ 50 < Mg2+ 65 < Na+ 95 < F- 136 < O2- 140 < N3- 171;
    MgO lattice enthalpy ~ 3795 kJ/mol >> NaCl 787 (charge x2, smaller radii); Madelung
    NaCl = 1.7476; structure census NaCl 6:6, CsCl 8:8, ZnS 4:4, CaF2 (Ca 8, F 4)
    witnesses: '-411.2','107.3','495.8','121.35','-348.6','787.2','1.7476','3795','186','95'
7.11 pchem-polymorphism-allotropy 'Polymorphism and Allotropy' key [0,3,2,0,0] raster fphys-7-11-carbon.webp
    pre ['pchem-ionic-solids-born-haber','pchem-crystal-systems-close-packing']
    PINS: allotropy = elemental polymorphism; carbon allotropes graphite/diamond/fullerene/
    graphene; dHf(diamond) = +1.897 kJ/mol vs graphite 0; CaCO3 polymorphs calcite/aragonite/
    vaterite; Fe bcc-alpha <912 C, fcc-gamma 912-1394 C, bcc-delta >1394 C; sulfur rhombic->
    monoclinic transition 95.6 C (both S8); ZnS sphalerite (cubic) vs wurtzite (hexagonal);
    tin alpha<->beta 13.2 C (tin pest); polymorph = same composition different unit cells
    witnesses: '1.897','calcite','aragonite','912','1394','95.6','13.2','wurtzite'

## Figure plan (body SVGs, all code-computed via own helper family — 4 per seat)
7.1: F1 the three cubic cell anatomy (corner/face/body shares with the 1/8-1/2-1 census);
     F2 the contribution census table-map (8x1/8, 6x1/2, 1 body); F3 the NN-distance triangle
     read (bcc body diagonal sqrt(3)a/2, fcc face diagonal a/sqrt2); F4 the lattice-vs-basis
     panel (2-D square lattice + motif). S1: atom-count walk for bcc; S2: CN census walk.
7.2: F1 the three packing-efficiency bars (52.36 / 68.02 / 74.05); F2 the radius-relation
     triangles (r=a/2, sqrt(3)a/4, a/(2sqrt2)); F3 the alpha-Po density walk (336 pm -> 9.16);
     F4 the void-fraction map (47.6 / 32.0 / 26.0). S1: Ca density walk; S2: the Ni
     sc-hypothesis falsification walk (2.23 vs 8.90).
7.3: F1 the Schottky pair anatomy (equal vacancies, density arrow down); F2 the Frenkel
     anatomy (cation to interstitial, density flat); F3 the SrCl2 charge-balance ledger
     (1 Sr2+ -> 1 cation vacancy, 6.02e18 per mol); F4 the defect decision tree.
     S1: the 2.23e17-per-cm^3 walk; S2: the vacancy-fraction density-drop walk.
7.4: F1 the band-gap ladder (Si 1.1, Ge 0.67 eV); F2 the n-type donor anatomy (P in Si);
     F3 the p-type acceptor anatomy (B in Si); F4 the doping census map (5.0e16 at 1e-6).
     S1: the 5.0e22 Si census walk; S2: the donor-concentration walk.
7.5: F1 the hole-ratio ladder (0.1547 / 0.2247 / 0.4142 / 0.7320 with CN 3/4/6/8);
     F2 the three structure panels (NaCl 6:6, CsCl 8:8, ZnS 4:4 with ratios 0.525/0.934/0.402);
     F3 the void census (N octa + 2N tetra per N spheres); F4 the isoelectronic shrink walk
     (171 -> 50). S1: the 241.4 pm anion-floor walk; S2: the window-classification walk.
7.6: F1 the seven-systems axis/angle table-map; F2 the 14-Bravais census grid (3+2+4+2+1+1+1);
     F3 the ABAB vs ABC stacking panels; F4 the hcp cell atom census (6 atoms, c/a 1.633).
     S1: the 14 census walk; S2: the hcp packing walk (74.05).
7.7: F1 the F-centre anatomy (anion vacancy + trapped electron, colour arrow); F2 the
     colour census strip (NaCl yellow, KCl violet); F3 the ZnO heating walk (O2 out, Zn
     excess in); F4 the metal-excess vs deficiency mirror (ZnO vs FeO). S1: the
     paramagnetism read; S2: the colour-absorption walk.
7.8: F1 the master-formula anatomy (d = zM/(a^3 NA) with the unit ladder pm->cm); F2 the
     NaCl walk to 2.165; F3 the reverse-M walk (Nb 92.5, Al 27.2, Au 195.9 bars); F4 the
     unit-cell census of 1.00 g NaCl (2.58e21). S1: the edge back-computation walk (558.6);
     S2: the Ag 409.5 walk.
7.9: F1 the scale ladder (atom 0.1 nm -> cell 10 nm -> virus 100 nm); F2 the SA/V collapse
     (6/L: 6 -> 6e7 per cm); F3 the surface-fraction curve (48.8 / 5.88 / 0.598 at
     n = 10/100/1000); F4 the gold-sol colour panel (ruby vs yellow, qualitative).
     S1: the 6e7 walk; S2: the n=10 surface-fraction walk.
7.10: F1 the Born-Haber cycle diagram (five steps, U closing the loop at 787.2); F2 the
     ionic-radius ladder (186->95 shrink, 99->181 swell); F3 the 10-electron series walk
     (50 < 65 < 95 < 136 < 140 < 171); F4 the lattice-energy bars (NaCl 787.2 vs MgO 3795).
     S1: the U computation walk; S2: the Madelung preview panel (1.7476).
7.11: F1 the allotrope mirror (graphite sp2 sheets vs diamond sp3 tetrahedra); F2 the Fe
      phase ladder (912 / 1394 C boundaries); F3 the sulfur transition walk (95.6 C, S8
      rings both); F4 the polymorph census map (CaCO3 three, ZnS two, tin two).
      S1: the diamond stability walk (1.897); S2: the polymorphism-vs-allotropy
      classification walk.

## Rasters (AI-generated, NO text/math inside, NO watermark; labels live in caption/alt/prose)
fphys-7-1-lattice: a single perfect cubic halite salt crystal held by steel tweezers against a dark laboratory bench
fphys-7-2-oranges: a wooden crate of identical oranges packed in neat offset layers seen from above
fphys-7-3-bricks: a close-up of a neat red brick wall with one brick missing and one tilted out of line
fphys-7-4-wafer: a gloved hand holding a shiny circular silicon wafer in a cleanroom
fphys-7-5-marbles: large blue marbles packed in a layer with small steel ball bearings resting in the gaps
fphys-7-6-amethyst: an amethyst geode lined with hexagonal prism crystals catching the light
fphys-7-7-fluorite: a violet fluorite crystal cluster on dark stone under a soft beam of light
fphys-7-8-balance: a precision laboratory balance weighing a small polished metal cube
fphys-7-9-gold: a rack of small glass vials holding ruby-red and purple gold nanoparticle sols beside a beaker of yellow liquid
fphys-7-10-stairs: white stone steps carved into a rock face climbing toward a bright plateau
fphys-7-11-carbon: a rough uncut diamond beside a thick graphite pencil streak on dark slate

## Sources
Lesson sources field: ['openstax-chemistry-2e', 'school-solid-state-register'] (exact, both seats).
SOURCE_LOG.md carries the run-23 ground entries.
