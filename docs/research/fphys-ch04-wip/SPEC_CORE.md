# SPEC_CORE — physical-chemistry ch.4 'Ionic Equilibria' (CHEMISTRY RUN 17 open bank, 2026-12-14)

## The contract
Seven seats: 4.1-4.7, one agent each, one file each — NEVER two writers on one file.
Write ONLY your own file at docs/research/fphys-ch04-wip/part-fphys<NNN>.ts and return the path + a content summary.
The orchestrator assembles, gates and ships; your part is a byte-pass-through into
src/data/library/books/chemistry/physical-chemistry/ch-04.ts.

## Structural template (copy the ch.3 part shape EXACTLY)
```ts
import type { Lesson } from '../../../src/data/library/types'

const fpX = { ink:'#166534', mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', amber:'#d97706', orange:'#ea580c', red:'#dc2626', green:'#16a34a', panel:'#fef3c7', panel2:'#ffedd5', sep:'#fcd34d', faint:'#5eead4', white:'#ffffff', paper:'#fffdf5' }  // YOUR OWN helper prefix letter (see your brief)
const fpX2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
// helper family prefix fpX/fpX2 + function names fphysX/pg* — YOUR BRIEF NAMES YOUR PREFIX (disjointness law: never reuse another seat's helper names; ch.4 owns O/P/Q/R/S/T/U)
export const lessonFphys<O|P|Q|R|S|T|U>: Lesson = { id, number, title, concepts(≥6), objectives(≥4), prerequisites, sources, blocks:[...] }
```
Lesson field order: id, number, title, concepts, objectives, prerequisites, sources, blocks.
BLOCK KINDS: heading, para, callout {tone: insight|exam|historical|warn}, table {head, rows},
figure {caption, svg}, image {src, alt, caption}, example {title, steps[]}, quiz {items[5]},
exercises {sets: L1/L3/L5 × 2 questions each}. NO glossary block.

## The absolute laws (v9.7 + amendments 12-16)
1. **KaTeX dollar law**: ALL math inside $...$ pairs; every $ has its closing partner; NO raw $ anywhere else (SVG text NEVER carries $; superscripts in plain text/SVG are Unicode: Kc, Kp, Ka, Kb, Kw, Ksp, Kh, kJ mol⁻¹, mol L⁻¹, H₃O⁺, OH⁻, CH₃COOH, CH₃COO⁻, NH₄⁺, ZnCl₂, Mg(OH)₂, CaF₂, CuBr, Hg₂Cl₂, PbCrO₄ — Greek Δ and subscripts ARE ALLOWED as plain Unicode text).
2. **Caret law**: `^` appears ONLY inside $...$ spans. Never in prose, SVG, tables, quiz, captions. Superscripts in prose/tables/captions are Unicode, never caret.
3. **THE TEX-ESCAPE LAW**: TeX commands inside single-quoted TS strings carry DOUBLED backslashes — write '\\Delta', '\\times', '\\;', '\\ln', '\\log', '\\frac', '\\sqrt'. A single backslash in a single-quoted string is EATEN by JS string parsing. Audit your own file before returning (the orchestrator runs scripts/fix_fphys3_tex.py adapted).
4. **Word floor**: body ≥ 6,000 words (countLessonWords, src/data/library/types.ts) — write ~6,200-7,400 to be safe.
5. **Figures**: ≥4 body `figure` blocks (teaching SVGs, computed coordinates, viewBox + role="img" + aria-label, labels ≥12px, ZERO overlapping labels — amendment-16: badges ≥10.5 units dark-ink-on-light-disc, pill width computed from label, no white-on-white, no TEXT/TEXT or TEXT/LINE crossings; a strikethrough of a label is a detector issue — express 'discarded' with a crossed-circle chip BESIDE the text instead). ≥1 raster `image` block with the EXACT src your brief names (under /figures/physical-chemistry/), teaching alt ≥30 chars + caption ≥20 chars, surrounding prose MUST reference the image. Solution figures ≥2 inside exercise `figures:` fields. NO text inside raster images. NO 'Figure N —' caption prefixes (P11b).
6. **Quiz**: exactly 5 items × 4 options, intended answer key EXACTLY as your brief pins (the correct option text sits at the pinned index); every explain ≥1 sentence teaching the WHY; plausible distractors; answer index 0-3.
7. **Exercises**: one `exercises` block, 3 sets L1/L3/L5, 2 questions each (6 total), every question: q, solution[] (≥3 steps), answer (one line); L5 the multi-step monster with a figure where it helps.
8. **Tones**: callouts across insight/exam/historical/warn (the chapter census wants ≥4 distinct tones chapter-wide).
9. **Honesty**: every number you write must appear in your brief's PINNED list or be trivially derivable arithmetic on pinned numbers (the pin register is GREEN 66/66 — pin_check_fphys4.py).
10. **No leaks**: the folded pool lines are NEVER named as headings/titles/prose lines in the shipped chapter: 'Calculation of pH of Extremely Dilute (<10⁻⁶ M) Solution of Strong Acids and Strong Bases', 'DI- and Polybasic Acids and DI- and Polyacidic Bases', 'Change in pH of an Acidic Buffer (When an Acid or a Base is Added)', 'Calculation of Degree of Hydrolysis (h), Hydrolysis Constant (Kh), and pH of a Salt (ZnCl₂) of Weak Diacidic Base (Zn(OH)₂ and Monobasic Acid (HCl)', 'Titration Curves Reveal the pKa of Weak Acids'.
11. **Prereq chains**: use EXACTLY the prerequisite ids in your brief (they resolve to shipped lessons).
12. **Self-contained**: valid TS importing ONLY `import type { Lesson } from '../../../src/data/library/types'` — no imports from other parts, no shared consts with sibling seats (helper prefix disjointness), no top-level side effects. Your svg wrapper function must type its inner parameter to accept the ARRAY you pass (string | string[]) — the ch.3 lesson: `function fphysX(w: number, h: number, aria: string, inner: string | string[]): string`.
13. **Write-early-often (staged saves, mandatory)**: skeleton first, then sections in order (figures -> prose -> quiz -> exercises), re-running checks after each stage. A partial file on disk beats a perfect file in memory.

## Sources keys (verbatim in every seat's sources field):
- 4.1: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e']
- 4.2: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e']
- 4.3: ['openstax-chemistry-2e', 'ncert-class11-chem-equilibrium']
- 4.4: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e']
- 4.5: ['openstax-chemistry-2e', 'ncert-class11-chem-equilibrium']
- 4.6: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e']
- 4.7: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e']

## The chapter's pinned arithmetic (pin_check_fphys4.py 66/66 GREEN — write against THESE)
Ground keys: Table 6.6 census (HF 3.5e-4 / HNO₂ 4.5e-4 / HCOOH 1.8e-4 / acetic 1.74e-5 / benzoic 6.5e-5 / HClO 3.0e-8 / HCN 4.9e-10 / phenol 1.3e-10), the 0.02 M quadratic register (Ka 3.2e-4, α² + 1.6×10⁻²α − 1.6×10⁻² = 0), problem 6.43's conjugate ladder (HF 6.8e-4 / HCOOH 1.8e-4 / HCN 4.8e-9 → Kb 1.47e-11 / 5.56e-11 / 2.08e-6), Ka(NH₄⁺) 5.6e-10 + Kb(NH₃) 1.8e-5, OpenStax 14.6 (pKa acetic 4.74; 0.10/0.10 → 4.74; +1.0 mL 0.10 M NaOH → 4.75; blood pKa 6.4, 0.024/0.0012 → 7.70), OpenStax 15.1 (CuBr 6.3e-9 s 7.94e-5; Ca(OH)₂ 1.3e-6 s 6.87e-3; Hg₂Cl₂ 1.1e-18 s 6.5e-7; PbCrO₄ 2.0e-16 s 1.4e-8; CaF₂ 3.98e-11 s 2.15e-4; Mg(OH)₂ 8.9e-12 s 1.31e-4; AgCl Ksp 1.6e-10, the Q = 1.0e-8 mix teller).

### Seat 4.1 Ostwald's Dilution Law (id pchem-ostwald-dilution, key [2,0,3,2,3], prefix fpO/fphysO, raster fphys-4-1-flask.webp)
- Ka = cα²/(1−α) ≈ cα² for α << 1; α = √(Ka/c); the 5% rule: the approximation holds when α < 0.05.
- The NCERT 0.02 M register (Ka = 3.2×10⁻⁴): α(quadratic) = 0.1187, [H⁺] = 2.375×10⁻³, pH = 2.624; α(approx) = √(1.6×10⁻²) = 0.1265 — 12.6% error, the 5% rule FAILS, the quadratic is the honest route (the quadratic printed: α² + 1.6×10⁻²α − 1.6×10⁻² = 0).
- The WORKS side: 0.10 M acetic (Ka 1.74×10⁻⁵): α(approx) = 0.0132, exact 0.013105 — 0.6% error, the rule HOLDS.
- pKa = −log Ka: HF 3.456 / acetic 4.759 / HCN 9.310 (the Table 6.6 census).
- Ka replays through the Ostwald form: 0.02 × 0.1187²/(1−0.1187) = 3.2×10⁻⁴ ✓.
- Dilution law honestly named: the weak-acid approximation's validity register, not a law of everything.
- Figure plan (4 body): F1 the α-vs-c ladder (α falls as √c rises — three pinned points 0.10/0.02/0.002 M acetic); F2 the quadratic-vs-approximation bar pair (0.1187 vs 0.1265 with the 12.6% gap read-out); F3 the 5% rule gauge (works 0.6% / fails 12.6% with the 5% line); F4 the Ka→pKa converter strip (the Table 6.6 census on a log scale). Solution figures: the ICE-grid anatomy for the 0.02 M register; the quadratic construction.
- Prereqs: ['pchem-constant-arithmetic', 'pchem-quotient-teller'].

### Seat 4.2 The pH Families (id pchem-ph-families, key [1,3,3,0,0], prefix fpP/fphysP, raster fphys-4-2-indicator.webp)
- pH = −log[H⁺]; pKw = 14 at 298.15 K; pKa + pKb = pKw (the kech106 identity); pOH = 14 − pH.
- Strong registers: 0.01 M HCl → pH 2; 0.01 M NaOH → pH 12; pure water 1e-7 → pH 7.
- THE EXTREME-DILUTE FOLD (the debris title folded in honestly): 1e-8 M HCl — the naive pH 8.0 is WRONG; the water correction: [H⁺] = (c + √(c² + 4Kw))/2 = 1.05×10⁻⁷ → pH = 6.979; the acid never makes anything basic.
- The conjugate ladder (NCERT 6.43's own values): Kb(F⁻) = 1e-14/6.8e-4 = 1.47e-11; Kb(HCOO⁻) = 5.56e-11; Kb(CN⁻) = 2.08e-6.
- The NH₄⁺/NH₃ register: Ka 5.6e-10 × Kb 1.8e-5 = 1.008e-14 ✓; pKa(NH₄⁺) = 9.252.
- The weak-acid family pH ladder: [H⁺] ≈ √(Ka·c) — acetic 0.10 M → 1.32×10⁻³ → pH 2.879... compute exactly: √(1.74e-5 × 0.10) = 1.319e-3, pH 2.880 (pin at the engine's 0.0132 α register).
- Figure plan (4 body): F1 the pH thermometer (0-14 with the pinned families seated: 2/4.75/7/9.25/12); F2 the extreme-dilute crossing (naive pH 8.0 crossed out at the 6.979 truth — the water correction visible); F3 the conjugate see-saw (Ka up ↔ Kb down, the pKa + pKb = 14 bar); F4 the strong-vs-weak teller (same 0.01 M, two pH destinations). Solution figures: the 1e-8 ICE-with-water walk; the family census map.
- Prereqs: ['pchem-ostwald-dilution', 'pchem-phase-rule'].

### Seat 4.3 Buffers, Henderson and the Titration Map (id pchem-buffers-henderson, key [1,3,1,0,0], prefix fpQ/fphysQ, raster fphys-4-3-buffer.webp)
- Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA]); equal ratio → pH = pKa exactly.
- The OpenStax register: 0.10 M acetic + 0.10 M acetate → pH 4.74 (pKa 4.74); after 1.0 mL of 0.10 M NaOH into 100 mL: 0.0101/0.0099 → pH 4.749 → 4.75 (the +0.01 resistance witness).
- NCERT's register honestly named: pKa(acetic) = 4.76 (the 1.74×10⁻⁵ table value → 4.759) — the two books differ by rounding, both carried.
- The blood register: pH = 6.4 + log(0.024/0.0012) = 6.4 + 1.301 = 7.701 (OpenStax 14.6's own example).
- The ammonia buffer (kech106 named): pH 9.25 = pKa(NH₄⁺) 9.252 at the equal ratio.
- THE TITRATION FOLD (the debris title folded in honestly): at half-equivalence [A⁻] = [HA] → pH = pKa — the titration curve is the pKa meter; the buffer region spans pKa ± 1.
- THE BUFFER-CHANGE FOLD: adding acid/base shifts the ratio — the ΔpH arithmetic on the log ratio (the +1.0 mL walk IS the worked register).
- Figure plan (4 body): F1 the Henderson strip (pH = pKa + log ratio with the three rungs 1/10 → +1.0); F2 the resistance bar pair (unbuffered water +1.0 mL NaOH → pH 7→10.0 computed? NO — unverified; instead pin the BUFFER's 4.74→4.75 vs the ratio walk 0.0099/0.0101); F3 the blood register (ratio 20:1 → 7.70); F4 the titration map (the S-curve shape with the half-equivalence point marked pH = pKa — SHAPE only, no fabricated endpoint numbers). Solution figures: the 0.0101/0.0099 mol ledger; the ±1 buffer-region band.
- Prereqs: ['pchem-ph-families', 'pchem-the-gibbs-engine'].

### Seat 4.4 Polybasic Acids and Polyacidic Bases (id pchem-polybasic-acids, key [1,1,2,0,0], prefix fpR/fphysR, raster fphys-4-4-carbonate.webp)
- Stepwise ionization: Ka1, Ka2, (Ka3); the universal rule Ka2 << Ka1 (the second proton leaves a NEGATIVE species — harder).
- The verified carbonic register (from the blood pKa 6.4): Ka1 = 10⁻⁶·⁴ = 3.98×10⁻⁷.
- The first-proton dominance: 0.01 M H₂CO₃ → [H⁺] ≈ √(Ka1·c) = 6.31×10⁻⁵ → pH 4.20 — Ka2 ignored honestly (its contribution is buried under the 10⁻⁴-ratio rule).
- The honest honesty callout: the exact Table 6.8 rows are NOT in the banked text layer — the seat builds on the verified registers only (the carbonic pKa1 + the 6.43 ladder); NO fabricated Ka2/Ka3 values.
- Polyacidic bases: the same ladder run in reverse (Kb1 >> Kb2 — e.g. the carbonate CO₃²⁻ taking two protons; the Zn(OH)₂ stepwise cation register rides seat 4.6's family census).
- Figure plan (4 body): F1 the stepwise ladder (three rungs Ka1 > Ka2 > Ka3, the negative-charge honesty); F2 the first-proton dominance (the pH 4.20 register with the Ka2 shadow marked negligible); F3 the speciation fork (H₂CO₃/HCO₃⁻/CO₃²⁻ zones vs pH — shape honest, boundaries at the verified pKa 6.4); F4 the diprotic ICE anatomy (two stages, two constants). Solution figures: the two-stage ICE walk; the Ka2/Ka1 ratio census bar.
- Prereqs: ['pchem-buffers-henderson', 'pchem-constant-arithmetic'].

### Seat 4.5 Solubility Product and the Common Ion (id pchem-solubility-product, key [0,1,3,1,0], prefix fpS/fphysS, raster fphys-4-5-kettle.webp)
- Ksp from molar solubility: CuBr s = √(6.3×10⁻⁹) = 7.94×10⁻⁵; Ca(OH)₂ s = (Ksp/4)^(1/3) = 6.87×10⁻³; Hg₂Cl₂ Ksp = 4s³ = 1.1×10⁻¹⁸ at s 6.5×10⁻⁷; PbCrO₄ Ksp = s² = 2.0×10⁻¹⁶ at s 1.4×10⁻⁸; CaF₂ Ksp = 4s³ = 3.98×10⁻¹¹ at s 2.15×10⁻⁴; Mg(OH)₂ s = (8.9×10⁻¹²/4)^(1/3) = 1.31×10⁻⁴, [OH⁻] = 2s = 2.61×10⁻⁴ → pH 10.417.
- The Q teller: Q > Ksp → precipitates (the OpenStax AgCl mix: 1.0×10⁻⁸ > 1.6×10⁻¹⁰ ✓); Q < Ksp unsaturated; Q = Ksp saturated.
- OUR OWN common-ion register: AgCl (Ksp 1.6×10⁻¹⁰) in 0.10 M NaCl: s = 1.6×10⁻⁹ vs pure s = 1.26×10⁻⁵ — the 7900× suppression (a factor-7900 honesty witness).
- Figure plan (4 body): F1 the Ksp↔s converter map (AB / AB₂ / A₂B / A₂B₂ stoichiometry branches); F2 the salt census (the six OpenStax Ksp values on a log bar); F3 the Q-vs-Ksp gauge (three zones); F4 the common-ion suppression (1.26×10⁻⁵ → 1.6×10⁻⁹ with the 7900× arrow). Solution figures: the Ca(OH)₂ cube-root walk; the Mg(OH)₂ pH register walk.
- Prereqs: ['pchem-constant-arithmetic', 'pchem-ph-families'].

### Seat 4.6 Salt Hydrolysis Priced (id pchem-salt-hydrolysis, key [2,3,2,0,0], prefix fpT/fphysT, raster fphys-4-6-salts.webp)
- The four salt families: strong+strong → neutral (pH 7); weak acid + strong base → basic; weak base + strong acid → acidic; weak+weak → decided by Ka vs Kb.
- The acetic register (the debris title's honest content): CH₃COONa 0.10 M: Kh = Kw/Ka = 5.75×10⁻¹⁰; h = √(Kh/c) = 7.58×10⁻⁵; [OH⁻] = 7.58×10⁻⁶; pOH 5.12 → pH 8.88; the closed form pH = 7 + ½(pKa + log c) = 7 + ½(4.759 − 1) = 8.879 ✓.
- The ammonia-salt register: NH₄Cl 0.10 M: [H⁺] = √(Ka·c) = 7.48×10⁻⁶ → pH 5.126.
- The ZnCl₂ family honesty (the debris title folded in): the cation of a weak DIACIDIC base hydrolyzes stepwise — the first step dominates (Ka1 >> Ka2), pH set by the first route; the general census carried without fabricated constants.
- The weak-weak verdict register: NH₄CN — Kb(NH₃) 1.8×10⁻⁵ > Ka(HCN) 4.9×10⁻¹⁰ → basic.
- Figure plan (4 body): F1 the four-family map (cation/anion strength → pH verdict chips); F2 the acetic-salt walk (Kh → h → [OH⁻] → pH 8.88 four-step); F3 the closed-form strip (pH = 7 + ½(pKa + log c) derivation anatomy); F4 the NH₄CN verdict (Ka vs Kb see-saw → basic). Solution figures: the 0.10 M NH₄Cl walk; the family census table construction.
- Prereqs: ['pchem-solubility-product', 'pchem-ph-families'].

### Seat 4.7 Strength of Binary Acids and Oxyacids (id pchem-acid-strength, key [3,0,3,1,1], prefix fpU/fphysU, raster fphys-4-7-ladder.webp)
- Binary acids down the group: HF < HCl < HBr < HI — bond STRENGTH falls, the H–A bond gives way; across the period: CH₄ < NH₃ < H₂O < HF — bond POLARITY rises.
- Oxyacids with the same central atom: more O = stronger — HClO < HClO₂ < HClO₃ < HClO₄; the Table 6.6 census: Ka(HClO) = 3.0×10⁻⁸ → pKa 7.523.
- The honest Table 6.6 ordering: HNO₂ (4.5×10⁻⁴) > HF (3.5×10⁻⁴) > HCOOH (1.8×10⁻⁴) — same-row family comparisons.
- The electronegativity/bond-strength competition made visual (the kech106 6.11 register).
- Figure plan (4 body): F1 the group ladder (HF→HI with the bond-energy arrow); F2 the period ladder (CH₄→HF polarity chips); F3 the oxyacid O-count ladder (HClO→HClO₄ with the 3.0×10⁻⁸ seat at the bottom); F4 the strength census (the Table 6.6 acids on a log-pKa strip). Solution figures: the pKa ordering walk; the two-competition anatomy.
- Prereqs: ['pchem-salt-hydrolysis', 'pchem-quotient-teller'].

## Quiz keys (banked-free, fphys4_key_census.ts evidence — 6 of the first 7 probed candidates COLLIDED, the bank holds 550 distinct keys)
- 4.1 [2,0,3,2,3] · 4.2 [1,3,3,0,0] · 4.3 [1,3,1,0,0] · 4.4 [1,1,2,0,0] · 4.5 [0,1,3,1,0] · 4.6 [2,3,2,0,0] · 4.7 [3,0,3,1,1]
