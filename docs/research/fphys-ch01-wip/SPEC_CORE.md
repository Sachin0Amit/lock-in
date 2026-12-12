# SPEC_CORE — physical-chemistry ch.1 'Chemical Thermodynamics' (CHEMISTRY RUN 13, 2026-12-13)

## The contract
Six seats: 1.1-1.5 + 1.R, one agent each, one file each — NEVER two writers on one file.
Write ONLY your own file at docs/research/fphys-ch01-wip/part-fphys<NNN>.ts and return the path + a content summary.
The orchestrator assembles, gates and ships; your part is a byte-pass-through into
src/data/library/books/chemistry/physical-chemistry/ch-01.ts.

## Structural template (copy the ch.5 part shape EXACTLY)
```ts
import type { Lesson } from '../../../src/data/library/types'

const fpX = { ink:'#166534', mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', amber:'#d97706', orange:'#ea580c', red:'#dc2626', green:'#16a34a', panel:'#fef3c7', panel2:'#ffedd5', sep:'#fcd34d', faint:'#5eead4', white:'#ffffff', paper:'#fffdf5' }  // YOUR OWN helper prefix letter (see your brief)
const fpX2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
// helper family prefix fpX/fpX2 + function names pchemX/** — YOUR BRIEF NAMES YOUR PREFIX (disjointness law: never reuse another seat's helper names)
export const lessonFphys<NNN>: Lesson = { id, number, title, concepts(≥6), objectives(≥4), prerequisites, sources, blocks:[...] }
```
Lesson field order: id, number, title, concepts, objectives, prerequisites, sources, blocks.
BLOCK KINDS: heading, para, callout {tone: insight|exam|historical|warn}, table {head, rows},
figure {caption, svg}, image {src, alt, caption}, example {title, steps[]}, quiz {items[5]},
exercises {sets: L1/L3/L5 × 2 questions each}. NO glossary block.

## The absolute laws (v9.7 + amendments 12-16)
1. **KaTeX dollar law**: ALL math inside $...$ pairs; every $ has its closing partner; NO raw $ anywhere else (SVG text NEVER carries $; superscripts in plain text/SVG are Unicode: kJ mol⁻¹, J K⁻¹ mol⁻¹, 2ⁿ, H₂O, CO₂, CaCO₃, ΔU, ΔH, ΔS, ΔG, Δng — Greek Δ IS ALLOWED as plain Unicode text).
2. **Caret law**: `^` appears ONLY inside $...$ spans. Never in prose, SVG, tables, quiz, captions. Superscripts in prose tables/captions are Unicode (10⁻³, mol⁻¹), never caret.
3. **Word floor**: body ≥ 6,000 words (1.R ≥ 4,500) counted by countLessonWords (src/data/library/types.ts) — write ~6,200-7,400 (R: ~4,800-5,600) to be safe.
4. **Figures**: ≥3 body `figure` blocks (teaching SVGs, computed coordinates, viewBox + role="img" + aria-label, labels ≥12px, ZERO overlapping labels — the amendment-16 detector audits: no TEXT/TEXT, TEXT/RECT, TEXT/LINE, CLIP flags; badges ≥10.5 units dark-ink-on-light-disc; never white-on-white; pill width computed from label). ≥1 raster `image` block with the EXACT src your brief names (under /figures/physical-chemistry/), teaching alt ≥30 chars + caption ≥20 chars, and the surrounding prose MUST reference the image. Solution figures ≥2 inside exercise `figures:` fields (same SVG laws; computed, true-to-scale, accurate captions referenced by the solution text). NO text inside raster images (labels/captions live in HTML/SVG beside them).
5. **Quiz**: exactly 5 items × 4 options, intended answer key EXACTLY as your brief pins (the correct option text sits at the pinned index of each item's options array); every explain ≥1 sentence teaching the WHY; plausible distractors; answer index 0-3.
6. **Exercises**: 3 sets L1/L3/L5, 2 questions each (6 total), every question: q, solution[] (≥3 steps), answer (one line); L5 the multi-step monster with a figure where it helps; levels spread L1 basics → L5 synthesis.
7. **Tones**: callouts across insight/exam/historical/warn (the chapter census wants ≥4 distinct tones; use your brief's plan).
8. **Honesty**: exam-style items labelled honestly; never invent measurements; every number you write must appear in your brief's PINNED list or be trivially derivable arithmetic on pinned numbers (the pin register is GREEN 98/98).
9. **No leaks**: never use a trimmed leak line as a heading/title (your brief's leak list); folded topics are TAUGHT inside your sections under their folded headings.
10. **Prereq chains**: use EXACTLY the prerequisite ids in your brief (they resolve to shipped lessons).
11. **Self-contained**: your part file must be valid TS importing ONLY `import type { Lesson } from '../../../src/data/library/types'` — no imports from other parts, no shared consts with sibling seats (helper prefix disjointness), no top-level side effects.
12. **Write-early-often (staged saves, mandatory)**: produce the file EARLY and refine — skeleton first (imports + palette + helpers + empty lesson object with all lesson-level fields + placeholder blocks[]), then append/patch sections in order (figures -> prose -> quiz -> exercises -> engine), re-running your engine after each stage. A partial file on disk beats a perfect file in memory. Final shape must parse (no truncation mid-object).

## The chapter's pinned arithmetic (pin_check_fphys1.py 98/98 GREEN — write against THESE)
### Seat 1.1 The Enthalpy Ledger (first law)
- ΔU = q + w; NCERT exercise 5.7: q = +701 J, w = −394 J → ΔU = +307 J.
- Free expansion (pex = 0): w = 0, q = 0 (Problem 5.2: 2 L at 10 atm → 10 L into vacuum).
- Constant pex 1 atm, 2 → 10 L: w = −8 L·atm = −810.6 J (Problem 5.3; 1 L·atm = 101.325 J).
- Reversible isothermal 2 → 10 L, 1 mol, 298 K: w = −2.303 nRT log(Vf/Vi) = −39.37 L·atm = −3988 J ≈ −3.99 kJ (Problem 5.4); ΔS_sys = q_rev/T = +13.4 J/K.
- ΔH = ΔU + Δng RT: H₂O(l)→H₂O(g) at 373 K: ΔU = 41.00 − 3.096 = 37.904 kJ/mol (Problem 5.5, R = 8.3 in NCERT; 8.314 gives 37.899).
- Swimmer (Problem 5.7): 18 g H₂O = 1 mol, ΔvapH° = 44.01 kJ/mol at 298 K → ΔU = 44.01 − 2.478 = 41.53 kJ/mol.
- Cyanamide bomb (exercise 5.8): ΔU = −742.7 kJ/mol, Δng = −0.5 → ΔH = −743.9 kJ/mol.
- Our own piston: 1.00 bar constant, 2.00 → 6.00 L: w = −400 J exactly (−100 kPa × 0.004 m³).
- H = U + pV; ΔH = qp at constant p; U, H are state functions; q, w are path functions; ΔH is extensive; standard state = pure substance at 1 bar, data usually at 298 K.
### Seat 1.2 Hess's Craft
- Benzene (Problem 5.9): ΔcH(C₆H₆,l) = −3267.0; ΔfH CO₂ = −393.5; ΔfH H₂O(l) = −285.83 → 6×−393.5 = −2361.0; 3×−285.83 = −857.49; sum −3218.49; ΔfH(C₆H₆) = −3218.49 + 3267.0 = −48.51 kJ/mol.
- CH₄ (exercise 5.11 data: ΔcH −890.3, C→CO₂ −393.5, H₂→H₂O(l) −285.8): ΔfH(CH₄) = −393.5 − 571.6 + 890.3 = −74.8 kJ/mol.
- Forward check: ΔrH(CH₄ combustion) from formation sums = −890.3 EXACT (matches tabulated).
- Ethanol: ΔcH(C₂H₅OH,l) = −1366.8 (CRC/NIST register; widely rounded −1367) → ΔfH = −1644.49 + 1366.8 = −277.69 ≈ −277.7 kJ/mol.
- Bond-enthalpy estimate H₂ + ½O₂ → H₂O(g): broken 436 + 498/2 = 685; made 2×463 = 926; ΔH = −241 kJ vs table ΔfH H₂O(g) −241.8 (within 1 kJ; averages estimate, formation sums are exact).
- Atomisation: ΔaH H₂ = 435.0; ΔaH CH₄ = 1665 → average C–H 416.25 ≈ 416 kJ/mol.
- ΔcH glucose = −2802.0; ΔcH butane = −2658.0 (kech105 text).
- Two-route CO witness: C→CO₂ direct −393.5 = (−110.5) + (−283.0) via CO.
### Seat 1.3 Entropy's Direction
- S° table (J K⁻¹ mol⁻¹): graphite 5.7 > diamond 2.4 (rigid crystal census); H₂O(g) 188.8 > H₂O(l) 69.9; He 126.2 < Ne 146.3; O₂ 205.0, N₂ 191.6, H₂ 130.7, CO₂ 213.7, NH₃ 192.8, CH₄ 186.3, NaCl 72.1, Na 51.2, Cl₂ 223.1, C₂H₅OH 160.7, CaCO₃ 92.9, CaO 39.8.
- Phase entropies from ΔH/T: Δfus = 6030/273 = 22.1 J/K/mol (0 °C); Δvap = 41000/373 = 109.9 J/K/mol (100 °C).
- S-table route: ΔS(vap, 298) = 188.8 − 69.9 = 118.9 J/K/mol.
- ΔS(CH₄ combustion) = (213.7 + 2×69.9) − (186.3 + 2×205.0) = −242.8 J/K/mol (3 gas mol → 1 gas mol + liquid).
- ΔS(2NH₃ formation) = 2×192.8 − (191.6 + 3×130.7) = −198.1 J/K/mol (4 gas mol → 2 gas mol).
- Iron oxidation (Problem 5.11): ΔS = −549.4 J/K/mol at 298 K; ΔrH° = −1648 kJ/mol → ΔG = −1648 + 163.7 = −1484.3 kJ/mol — spontaneous because ΔH dominates.
- Third law: S(0 K, perfect crystal) = 0; entropy intensive-at-equilibrium statement: ΔS_sys + ΔS_surr > 0 for spontaneous; ΔS = q_rev/T for reversible.
### Seat 1.4 The Gibbs Engine
- CaCO₃ → CaO + CO₂: ΔH = (−635.1 − 393.5) − (−1206.9) = +178.3 kJ/mol; ΔS = 39.8 + 213.7 − 92.9 = +160.6 J/K/mol; ΔG(298) = 178.3 − 298.15×0.1606 = +130.4 kJ/mol.
- ΔfG-table route (Lange: CaO −603.3, CO₂ −394.4, calcite −1129.1): +131.4 kJ/mol — two routes agree within 1 kJ (Chemguide: +178 kJ, +0.1604 kJ/K/mol, +131 kJ at 293 K).
- Flip temperature: T = ΔH/ΔS = 178300/160.6 ≈ 1110 K (ΔG = 0; above it the decomposition turns favourable).
- Ozone (Problem 5.12): ΔG° = −2.303 RT log Kp with Kp = 2.47×10⁻²⁹ → +163 kJ/mol (Lange ΔfG(O₃) = 163.2 corroborates).
- Problem 5.13: ΔG° = −13.6 kJ/mol → log K = 2.38 → K = 2.4×10².
- ΔfG° table (kJ/mol, Lange register): CO₂ −394.4, H₂O(l) −237.1, H₂O(g) −228.6, NH₃ −16.4, NaCl(s) −384.1, C₂H₅OH(l) −174.8, glucose −910.6.
- Our own quadrant witness: ΔH = −50, ΔS = −100 J/K/mol → spontaneous below 500 K; ΔG(300) = −20 kJ; ΔG(600) = +10 kJ.
### Seat 1.5 Thermochemistry
- q = n C ΔT: Al (exercise 5.9): 60.0 g → 2.222 mol × 24 J/mol·K × 20 K = 1067 J.
- Water heating (our own): 250 g × 4.184 J/g·K × 7.5 K = 7845 J = 7.85 kJ.
- Bomb calorimeter (Problem 5.6 method): C_cal = 20.7 kJ/K, 1 g graphite, ΔT = 1 K → q_v = 20.7 kJ/g → ΔcU(12 g) = −248.4 kJ/mol (Δng = 0 so ΔcH = ΔcU) — TOY METHOD NUMBERS, honesty label required; real ΔcH(graphite) = −393.5 kJ/mol → per gram 32.8 kJ → same calorimeter would rise 1.58 K.
- Cp(H₂O,l) = 75.3 J/mol·K; Cp(H₂O,s) = 36.8 J/mol·K (Problem 5.10 data; ΔfusH = 6.03 kJ/mol at 0 °C).
- Freezing path (Problem 5.10): −753 (cool water 10 K) − 6030 (freeze) − 368 (cool ice 10 K) = −7151 J = −7.15 kJ.
- Cp − Cv = R = 8.314 J/mol·K (ideal gas).
- Exercise 5.11: 35.2 g CO₂ = 0.8 mol × 393.5 = 314.8 kJ released.
- Specific heats: water 75.3/18.015 = 4.18 J/g·K; ice 36.8/18.015 = 2.04 J/g·K.

## Sources keys (verbatim in every seat's sources field): 'ncert-class11-chem-thermo', 'atkins-physical-chemistry'
## LEAK LINES (never as headings/titles; the topics are taught inside the sections): 'Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change'

## THE VOICE (Cengage style, binding)
Conversational but precise; second person ('you') for the reader; every abstract law grounded in a counted, pinned witness BEFORE it is named; short declarative sentences; the honest aside when a model is toy or estimate (the bond-enthalpy estimate, the 20.7 kJ/K bomb toy, the two-route ΔG agreement). No motivational filler, no exclamation marks, no 'let's dive in'. Paragraphs 3-5 sentences. Each section 900-1,300 words. Examples carry steps[] with formula + explanation pairs.
