# SPEC_CORE — physical-chemistry ch.3 'Chemical Equilibrium' (CHEMISTRY RUN 15, 2026-12-14)

## The contract
Four seats: 3.1-3.4, one agent each, one file each — NEVER two writers on one file.
Write ONLY your own file at docs/research/fphys-ch03-wip/part-fphys<NNN>.ts and return the path + a content summary.
The orchestrator assembles, gates and ships; your part is a byte-pass-through into
src/data/library/books/chemistry/physical-chemistry/ch-03.ts.

## Structural template (copy the ch.2 part shape EXACTLY)
```ts
import type { Lesson } from '../../../src/data/library/types'

const fpX = { ink:'#166534', mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', amber:'#d97706', orange:'#ea580c', red:'#dc2626', green:'#16a34a', panel:'#fef3c7', panel2:'#ffedd5', sep:'#fcd34d', faint:'#5eead4', white:'#ffffff', paper:'#fffdf5' }  // YOUR OWN helper prefix letter (see your brief)
const fpX2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
// helper family prefix fpX/fpX2 + function names fphysX/pg* — YOUR BRIEF NAMES YOUR PREFIX (disjointness law: never reuse another seat's helper names; ch.3 owns K/L/M/N)
export const lessonFphys<K|L|M|N>: Lesson = { id, number, title, concepts(≥6), objectives(≥4), prerequisites, sources, blocks:[...] }
```
Lesson field order: id, number, title, concepts, objectives, prerequisites, sources, blocks.
BLOCK KINDS: heading, para, callout {tone: insight|exam|historical|warn}, table {head, rows},
figure {caption, svg}, image {src, alt, caption}, example {title, steps[]}, quiz {items[5]},
exercises {sets: L1/L3/L5 × 2 questions each}. NO glossary block.

## The absolute laws (v9.7 + amendments 12-16)
1. **KaTeX dollar law**: ALL math inside $...$ pairs; every $ has its closing partner; NO raw $ anywhere else (SVG text NEVER carries $; superscripts in plain text/SVG are Unicode: Kc, Kp, kJ mol⁻¹, mol L⁻¹, Δn, ΔH°, ΔG°, ΔS°, N₂, NH₃, NO₂, PCl₅, SO₃, CaCO₃ — Greek Δ and subscripts ARE ALLOWED as plain Unicode text).
2. **Caret law**: `^` appears ONLY inside $...$ spans. Never in prose, SVG, tables, quiz, captions. Superscripts in prose/tables/captions are Unicode, never caret.
3. **THE TEX-ESCAPE LAW**: TeX commands inside single-quoted TS strings carry DOUBLED backslashes — write '\\Delta', '\\times', '\\;', '\\ln', '\\log', '\\frac', '\\sqrt', '\\left', '\\right', '\\rightleftharpoons'. A single backslash in a single-quoted string is EATEN by JS string parsing. Audit your own file before returning (the orchestrator runs scripts/fix_fphys2_tex.py adapted).
4. **Word floor**: body ≥ 6,000 words (countLessonWords, src/data/library/types.ts) — write ~6,200-7,400 to be safe.
5. **Figures**: ≥4 body `figure` blocks (teaching SVGs, computed coordinates, viewBox + role="img" + aria-label, labels ≥12px, ZERO overlapping labels — amendment-16: badges ≥10.5 units dark-ink-on-light-disc, pill width computed from label, no white-on-white, no TEXT/TEXT or TEXT/LINE crossings). ≥1 raster `image` block with the EXACT src your brief names (under /figures/physical-chemistry/), teaching alt ≥30 chars + caption ≥20 chars, surrounding prose MUST reference the image. Solution figures ≥2 inside exercise `figures:` fields. NO text inside raster images.
6. **Quiz**: exactly 5 items × 4 options, intended answer key EXACTLY as your brief pins (the correct option text sits at the pinned index); every explain ≥1 sentence teaching the WHY; plausible distractors; answer index 0-3.
7. **Exercises**: one `exercises` block, 3 sets L1/L3/L5, 2 questions each (6 total), every question: q, solution[] (≥3 steps), answer (one line); L5 the multi-step monster with a figure where it helps.
8. **Tones**: callouts across insight/exam/historical/warn (the chapter census wants ≥4 distinct tones chapter-wide).
9. **Honesty**: every number you write must appear in your brief's PINNED list or be trivially derivable arithmetic on pinned numbers (the pin register is GREEN 48/48 — pin_check_fphys3.py).
10. **No leaks**: the trimmed pool lines ('The Extent of Reaction: Equilibrium Constants', 'Calculations with the Equilibrium Constan', 'Chemical Equilibria') are NEVER named as headings/titles/prose lines in the shipped chapter.
11. **Prereq chains**: use EXACTLY the prerequisite ids in your brief (they resolve to shipped lessons).
12. **Self-contained**: valid TS importing ONLY `import type { Lesson } from '../../../src/data/library/types'` — no imports from other parts, no shared consts with sibling seats (helper prefix disjointness), no top-level side effects.
13. **Write-early-often (staged saves, mandatory)**: skeleton first, then sections in order (figures -> prose -> quiz -> exercises), re-running checks after each stage. A partial file on disk beats a perfect file in memory.

## Sources keys (verbatim in every seat's sources field):
- 3.1: ['ncert-class11-chem-equilibrium', 'devoe-thermodynamics-chemistry']
- 3.2: ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-equilibrium']
- 3.3: ['ncert-class11-chem-equilibrium', 'devoe-thermodynamics-chemistry']
- 3.4: ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry']

## The chapter's pinned arithmetic (pin_check_fphys3.py 48/48 GREEN — write against THESE)

### Seat 3.1 The Constant Arithmetic (id pchem-constant-arithmetic, key [2,3,0,1,1], prefix fpK/fphysK, raster fphys-3-1-reactor.webp)
- Law of mass action: for aA + bB ⇌ cC + dD, Kc = [C]^c[D]^d / ([A]^a[B]^b) with equilibrium concentrations; dynamics: equilibrium = forward rate == reverse rate, concentrations constant.
- HI register: H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 57.0 at 700 K. Reverse: K'c = 1/57.0 = 0.0175; halved: √Kc = 7.550; doubled: Kc² = 3249.
- Q example (mix before equilibrium): [H₂] = 0.10 M, [I₂] = 0.20 M, [HI] = 0.40 M → Qc = (0.40)²/(0.10×0.20) = 8.0 < 57 → net forward. (Q lives in seat 3.2's register but 3.1 may NAME it as the teaser.)
- N₂O₄ pressure register (400 K, 1 L): n = 0.15 mol, R = 0.083 bar L mol⁻¹ K⁻¹ → p_init = 0.15×0.083×400 = 4.98 bar. At equilibrium p_total = 9.15 bar → x = 4.17 bar → p(N₂O₄) = 0.81 bar, p(NO₂) = 2x = 8.34 bar. Kp = (8.34)²/0.81 = 85.87. Kc = Kp/(RT)^Δn = 85.87/33.2 = 2.586 ≈ 2.6 (Δn = +1).
- PCl₅ register (380 K, 1 L): 3.00 mol PCl₅, Kc = 1.80; x²/(3−x) = 1.8 → x² + 1.8x − 5.4 = 0 → x = (−1.8 + √24.84)/2 = 1.592. [PCl₅]eq = 1.408 M, [PCl₃] = [Cl₂] = 1.592 M; α = x/3 = 0.5307. Kp = Kc(RT)^1 = 1.80×31.54 = 56.77.
- Kp = Kc(RT)^Δn with R = 0.083 bar L mol⁻¹ K⁻¹; Δn = gaseous moles products − reactants. Δn(HI) = 0 → Kp = Kc; Δn(N₂O₄→2NO₂) = +1; Δn(N₂+3H₂→2NH₃) = −2.
- NCERT named register: N₂O₄ ⇌ 2NO₂, Kc = 4.64×10⁻³ at 25 °C (298.15 K) → Kp = Kc(RT) = 4.64e−3 × 24.75 = 0.1148.
- Heterogeneous: CaCO₃(s) ⇌ CaO(s) + CO₂(g) — pure solids' concentrations constant → Kp = p(CO₂) alone.
- Manipulation ladder (all four rules, worked on the HI register): reverse → reciprocal; multiply coefficients by n → Kⁿ; add steps → multiply K's; the reciprocal-of-reciprocal returns K.
- Figure plan (4 body): F1 the dynamic balance (forward/reverse rate arrows equalizing at equilibrium — twin arrow curves over a concentration plateau); F2 the manipulation ladder (4-step flow: original → reverse → scaled → summed with the K transforms labeled); F3 the Kp↔Kc converter map (Δn decision: Δn = 0 identity; Δn > 0 multiply; Δn < 0 divide — three-branch); F4 the N₂O₄ bar register (p_init 4.98 → eq 0.81/8.34 with p_total 9.15 read-out). Solution figures: the PCl₅ quadratic construction (the parabola y = x² + 1.8x − 5.4 crossing zero at x = 1.592); the α meter (α = 0.5307 bar).
- Prereqs: ['pchem-enthalpy-ledger', 'fchem-mole-ledger'].

### Seat 3.2 The Quotient Teller (id pchem-quotient-teller, key [3,2,0,1,0], prefix fpL/fphysL, raster fphys-3-2-bench.webp)
- Q defined by the SAME expression as K but on ARBITRARY concentrations; Q < K → net forward; Q > K → net reverse; Q = K → equilibrium (the direction teller).
- The HI teller register: Kc = 57.0 at 700 K; mix [H₂] 0.10/[I₂] 0.20/[HI] 0.40 → Q = 8.0 < 57 forward; a Q = 200 mixture → reverse; the walk as the reaction proceeds: [HI] grows, Q climbs to 57 and stops (57 is a wall, not a destination speed).
- ΔrG = ΔrG° + RT ln Q (the ch.2 chemical-potential register wired to reactions); at equilibrium ΔrG = 0 and Q = K → ΔrG° = −RT ln K, K = exp(−ΔrG°/RT).
- RT at 298.15 K = 2,478.8 J/mol = 2.479 kJ/mol (the ch.2 named rung). RT ln 10 = 5,707.8 J/mol = 5.708 kJ/mol.
- The ladder: K = 1 → ΔrG° = 0; K = 10 → −5.708 kJ/mol; K = 0.1 → +5.708 kJ/mol; K = 50 → −9.70 kJ/mol. Backward: ΔrG° = −11.5 kJ/mol → K = exp(11500/2478.8) = 103.4.
- The spontaneity reading (kech106): ΔrG° < 0 → K > 1 (products predominant); ΔrG° > 0 → K < 1; ΔrG° = 0 → K = 1.
- ICE tables: Initial → Change → Equilibrium bookkeeping; the worked ICE on the HI register: 1.00 mol H₂ + 1.00 mol I₂ in a 10 L vessel at 700 K, Kc = 57.0 → let x = moles consumed: (2x)²/((1−x)(1−x)) = 57 → 2x/(1−x) = √57 = 7.550 → x = 7.550/9.550 = 0.7906 → [HI]eq = 2×0.7906/10 = 0.158 M, [H₂] = [I₂] = 0.0209 M. Replay: (0.1581)²/(0.0209)² = 57 ✓. (Careful: the ICE walk uses CONCENTRATIONS: start 0.100/0.100 M, x consumed → eq (0.100−x)/(0.100−x)/(2x); 2x/(0.100−x)... NO — pin the mol-arithmetic version above exactly as stated: (2x)²/((1−x)²) = 57 on moles, vessel 10 L at the end for the concentration conversion. State it that way.)
- Heterogeneous equilibria: pure solids and pure liquids OMITTED from Q and K (activity 1); CaCO₃(s) ⇌ CaO(s) + CO₂(g): Kp = p(CO₂); the lime-kiln register: CO₂ escapes → reaction drives forward; sealed → stops at p(CO₂)eq.
- Extent teaser: the advancement ξ register (DeVoe 11.7): ΔrG = (∂G/∂ξ) at T,p; G(ξ) minimum at equilibrium — the curve F2.
- Figure plan (4 body): F1 the Q-vs-K gauge (a three-zone horizontal gauge: Q<K forward zone, Q=K needle at center, Q>K reverse zone, with the HI numbers as zone labels); F2 the G(ξ) curve (smooth bowl, minimum at ξeq, slope = ΔrG annotated at left/right/center); F3 the ICE anatomy (the three-row ledger with x-grammar); F4 the ΔG°→K ladder (log-scale K axis vs ΔrG° bar: 0→1, ±5.708→10/0.1, −11.5→103.4). Solution figures: the ICE walk diagram for the HI vessel (the mol ledger steps); the lime-kiln register sketch (open vs sealed CO₂ escape arrows).
- Prereqs: ['pchem-activity-coefficients', 'pchem-the-gibbs-engine'].

### Seat 3.3 Le Chatelier Priced (id pchem-le-chatelier-priced, key [0,1,3,2,2], prefix fpM/fphysM, raster fphys-3-3-field.webp)
- The principle, BOTH wordings carried: NCERT — 'a change in any of the factors that determine the equilibrium conditions of a system will cause the system to change in such a manner so as to reduce or to counteract the effect of the change'; DeVoe — 'When a change is made to a closed system at equilibrium, the equilibrium shifts in the direction that tends to oppose the change.'
- Concentration: added reactant consumed (the H₂+I₂ register: H₂ added → forward, more HI; new equilibrium sits between the old and the spike).
- Pressure: N₂ + 3H₂ ⇌ 2NH₃ (4 → 2 moles): compression favors NH₃; PCl₅ ⇌ PCl₃ + Cl₂ (1 → 2): compression favors PCl₅; N₂O₄ ⇌ 2NO₂ (1 → 2): compression favors N₂O₄ — the Q arithmetic: compressing to half the volume doubles every partial pressure → Q multiplies by 2^Δn; Δn = +1 → Q = 2K > K → reverse until Q returns to K.
- Inert gas at CONSTANT VOLUME: partial pressures unchanged → Q unchanged → NO shift (DeVoe's caution verbatim named honestly); at constant PRESSURE (piston held at p_total): volume grows → dilution → shifts toward more moles.
- Temperature: exothermic forward → heating shifts reverse (the Haber case); endothermic forward → heating favors products (the N₂O₄ case, ΔrH° = +57.2 kJ/mol); temperature is the ONE stress that changes K itself.
- Catalyst: speeds BOTH directions equally — equilibrium arrives sooner, composition unchanged (kech106: the iron catalyst register).
- The honest edge (DeVoe 11.9, the sodium acetate witness): dissolving 15 mol sodium acetate per kg water at saturation is exothermic (negative integral ΔH), YET its solubility RISES with temperature — Le Chatelier reads the differential (van't Hoff) enthalpy at saturation, which is positive; the principle is a heuristic, thermodynamics is the arbiter. The warn callout carries this.
- Industrial registers (kech106 named): Haber — optimum conditions ~500 °C and 200 atm with the iron catalyst (Fritz Haber), world production ~100 million tonnes/yr primarily for fertilizers; the yield-vs-rate compromise (low T good yield slow rate, high T fast rate poor yield — the catalyst bridges). Contact process teaser: 2SO₂ + O₂ ⇌ 2SO₃ exothermic ΔrH° = −197.8 kJ/mol (the 3.4 register computes its K ladder).
- Figure plan (4 body): F1 the stress-response map (4 stress rows: concentration/pressure/temperature/catalyst → shift arrows + 'K changes?' column — only temperature flips K); F2 the compression piston register (N₂O₄/NO₂ before/after compression with the Q = 2K arrow returning); F3 the Haber trade-off plot (NH₃ yield % falls with T on one curve and rises with p — two curves + the 500 °C/200 atm operating point marked); F4 the inert-gas contrast panel (const-V: no shift; const-p: dilution shift — two mini-pistons). Solution figures: the compression Q-comparison walk; the sodium-acetate differential-vs-integral enthalpy sketch (two enthalpy bars: integral negative, differential positive).
- Prereqs: ['pchem-quotient-teller', 'pchem-phase-rule'].

### Seat 3.4 van't Hoff Named (id pchem-vant-hoff-named, key [0,3,2,0,1], prefix fpN/fphysN, raster fphys-3-4-furnace.webp)
- The van't Hoff equation, differential form: d ln K/dT = ΔrH°/(RT²).
- Integrated form: ln(K₂/K₁) = −(ΔrH°/R)(1/T₂ − 1/T₁) = (ΔrH°/R)(1/T₁ − 1/T₂).
- The reading: exothermic (ΔrH° < 0) → T up → K down; endothermic (ΔrH° > 0) → T up → K up. Le Chatelier made QUANTITATIVE.
- The fusion register: ΔrG° = ΔrH° − TΔrS° and ΔrG° = −RT ln K together give ln K = ΔrS°/R − ΔrH°/(RT) — a straight line in 1/T with slope −ΔrH°/R and intercept ΔrS°/R.
- N₂O₄ register: ΔrH° = +57.2 kJ/mol (endothermic), Kp(298.15) = 0.1148 (3.1's register) → ln(K₂/K₁) = (57200/8.314)(1/298.15 − 1/350) = 6879.5 × 4.9687×10⁻⁴ = 3.418 → Kp(350 K) = 0.1148 × e^3.418 = 3.505. The brown NO₂ deepens as T rises — the visible equilibrium.
- Water register: H₂O(l) ⇌ H₂O(g); K(373.15) = 1.01325 (the boiling point, p/p°); ΔvapH = 40.66 kJ/mol (the ch.2 named CRC value) → backward to 298.15 K: ln(K₂₉₈/K₃₇₃) = −(40660/8.314)(1/298.15 − 1/373.15) = −3.297 → K₂₉₈ = 1.01325 × e^−3.297 = 0.0375 → p(H₂O, 25 °C) = 3.75 kPa. Measured: 3.17 kPa — the constant-ΔH model gap named honestly (ΔvapH itself varies with T — the Kirchhoff preview).
- Haber register: N₂ + 3H₂ ⇌ 2NH₃; ΔrG°(298.15) = −32.9 kJ/mol → K(298.15) = exp(32900/2478.8) = 5.81×10⁵; ΔrH° = −92.2 kJ/mol → ln(K₆₀₀/K₂₉₈) = −(−92200/8.314)(1/600 − 1/298.15) = −18.71 → K(600 K) = 5.81×10⁵ × e^−18.71 = 4.34×10⁻³. K falls by a factor of e^18.71 ≈ 1.3×10⁸ — why the Haber plant runs hot ONLY because the catalyst buys the rate.
- Slope register: on a ln K vs 1/T plot the slope is −ΔrH°/R — Haber's slope = −(−92200)/8.314 = +11089 K (positive slope on 1/T axis = K falls as 1/T falls, i.e. K rises as T falls; the plot's sign grammar carried carefully).
- ΔrS° register: ΔrS° = (ΔrH° − ΔrG°)/T = (−92200 + 32900)/298.15 = −198.9 J mol⁻¹ K⁻¹; the K = 1 crossover T* = ΔrH°/ΔrS° = 92200/198.9 = 463.6 K.
- Contact register: 2SO₂ + O₂ ⇌ 2SO₃, ΔrG°(298.15) = −70.9 kJ/mol → K(298.15) = 2.64×10¹²; ΔrH° = −197.8 kJ/mol → ln(K₇₀₀/K₂₉₈) = −18.7... NO — compute: ln(K₇₀₀/K₂₉₈) = (197800/8.314)(1/298.15 − 1/700) = 23791 × 1.9254×10⁻³ = 45.81 → K(700 K) = 2.64×10¹² × e^−45.81 = 3.37×10⁻⁸. The contact-process operating register: hot enough for the V₂O₅ catalyst's rate, cool enough that K still means something.
- Figure plan (4 body): F1 the ln K vs 1/T plane (two lines: exothermic positive-slope, endothermic negative-slope, slope = −ΔrH°/R annotated); F2 the van't Hoff equation anatomy (d ln K/dT = ΔrH°/(RT²) with each symbol's role labeled in a side census — NO $ in SVG, Unicode only); F3 the Haber K ladder (log-scale bars: K 5.81×10⁵ at 298 K → 4.34×10⁻³ at 600 K with the e^−18.71 drop arrow); F4 the T* crossover map (K = 1 line crossed at 463.6 K for the Haber register — K > 1 left, K < 1 right). Solution figures: the N₂O₄ forward computation walk (3.418 → e^3.418 → 3.505 steps); the water-register model-gap panel (model 3.75 vs measured 3.17 kPa bars).
- Prereqs: ['pchem-le-chatelier-priced', 'pchem-the-gibbs-engine'].

## Quiz keys (banked-free, fphys3_key_census.ts evidence)
- 3.1 [2,3,0,1,1] · 3.2 [3,2,0,1,0] · 3.3 [0,1,3,2,2] · 3.4 [0,3,2,0,1]
