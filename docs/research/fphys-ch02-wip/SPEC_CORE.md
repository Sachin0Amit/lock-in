# SPEC_CORE — physical-chemistry ch.2 'Thermodynamics Advanced (the fold)' (CHEMISTRY RUN 14, 2026-12-13)

## The contract
Four seats: 2.1-2.4, one agent each, one file each — NEVER two writers on one file.
Write ONLY your own file at docs/research/fphys-ch02-wip/part-fphys<NNN>.ts and return the path + a content summary.
The orchestrator assembles, gates and ships; your part is a byte-pass-through into
src/data/library/books/chemistry/physical-chemistry/ch-02.ts.

## Structural template (copy the ch.1 part shape EXACTLY)
```ts
import type { Lesson } from '../../../src/data/library/types'

const fpX = { ink:'#166534', mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', amber:'#d97706', orange:'#ea580c', red:'#dc2626', green:'#16a34a', panel:'#fef3c7', panel2:'#ffedd5', sep:'#fcd34d', faint:'#5eead4', white:'#ffffff', paper:'#fffdf5' }  // YOUR OWN helper prefix letter (see your brief)
const fpX2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
// helper family prefix fpX/fpX2 + function names fphysX/pg* — YOUR BRIEF NAMES YOUR PREFIX (disjointness law: never reuse another seat's helper names)
export const lessonFphys<NNN>: Lesson = { id, number, title, concepts(≥6), objectives(≥4), prerequisites, sources, blocks:[...] }
```
Lesson field order: id, number, title, concepts, objectives, prerequisites, sources, blocks.
BLOCK KINDS: heading, para, callout {tone: insight|exam|historical|warn}, table {head, rows},
figure {caption, svg}, image {src, alt, caption}, example {title, steps[]}, quiz {items[5]},
exercises {sets: L1/L3/L5 × 2 questions each}. NO glossary block.

## The absolute laws (v9.7 + amendments 12-16)
1. **KaTeX dollar law**: ALL math inside $...$ pairs; every $ has its closing partner; NO raw $ anywhere else (SVG text NEVER carries $; superscripts in plain text/SVG are Unicode: kJ mol⁻¹, cm³ mol⁻¹, 10⁻⁰·⁵⁰⁹·√I style avoided — write 10 to the −0.509·√I inside $...$; H₂O, CO₂, MgSO₄, γ±, ΔU, ΔH, ΔS, ΔG, Δμ, V̄ — Greek Δ/γ/μ and V̄ ARE ALLOWED as plain Unicode text).
2. **Caret law**: `^` appears ONLY inside $...$ spans. Never in prose, SVG, tables, quiz, captions. Superscripts in prose/tables/captions are Unicode (10⁻³, mol⁻¹, cm³), never caret.
3. **THE TEX-ESCAPE LAW (the RUN 12 bug class, audit tool scripts/fix_fphys1_tex3.py)**: TeX commands inside single-quoted TS strings carry DOUBLED backslashes — write '\\Delta', '\\times', '\\;', '\\gamma', '\\ln', '\\log', '\\frac', '\\partial', '\\sqrt', '\\left', '\\right'. A single backslash in a single-quoted string is EATEN by JS string parsing. Audit your own file before returning.
4. **Word floor**: body ≥ 6,000 words (countLessonWords, src/data/library/types.ts) — write ~6,200-7,400 to be safe.
5. **Figures**: ≥4 body `figure` blocks (teaching SVGs, computed coordinates, viewBox + role="img" + aria-label, labels ≥12px, ZERO overlapping labels — the amendment-16 detector audits: no TEXT/TEXT, TEXT/RECT, TEXT/LINE, CLIP flags; badges ≥10.5 units dark-ink-on-light-disc; never white-on-white; pill width computed from label). ≥1 raster `image` block with the EXACT src your brief names (under /figures/physical-chemistry/), teaching alt ≥30 chars + caption ≥20 chars, and the surrounding prose MUST reference the image. Solution figures ≥2 inside exercise `figures:` fields (same SVG laws; computed, true-to-scale, accurate captions referenced by the solution text). NO text inside raster images (labels/captions live in HTML/SVG beside them).
6. **Quiz**: exactly 5 items × 4 options, intended answer key EXACTLY as your brief pins (the correct option text sits at the pinned index of each item's options array); every explain ≥1 sentence teaching the WHY; plausible distractors; answer index 0-3.
7. **Exercises**: one `exercises` block, 3 sets L1/L3/L5, 2 questions each (6 total), every question: q, solution[] (≥3 steps), answer (one line); L5 the multi-step monster with a figure where it helps; levels spread L1 basics → L5 synthesis.
8. **Tones**: callouts across insight/exam/historical/warn (the chapter census wants ≥4 distinct tones chapter-wide; use your brief's plan).
9. **Honesty**: exam-style items labelled honestly; never invent measurements; every number you write must appear in your brief's PINNED list or be trivially derivable arithmetic on pinned numbers (the pin register is GREEN 99/99 — pin_check_fphys2.py).
10. **No leaks**: never use a trimmed leak line as a heading/title (your brief's leak list); the trimmed pool line is NEVER named in the shipped chapter.
11. **Prereq chains**: use EXACTLY the prerequisite ids in your brief (they resolve to shipped lessons).
12. **Self-contained**: your part file must be valid TS importing ONLY `import type { Lesson } from '../../../src/data/library/types'` — no imports from other parts, no shared consts with sibling seats (helper prefix disjointness), no top-level side effects.
13. **Write-early-often (staged saves, mandatory)**: produce the file EARLY and refine — skeleton first (imports + palette + helpers + empty lesson object with all lesson-level fields + placeholder blocks[]), then append/patch sections in order (figures -> prose -> quiz -> exercises -> engine), re-running your checks after each stage. A partial file on disk beats a perfect file in memory. Final shape must parse (no truncation mid-object).

## The chapter's pinned arithmetic (pin_check_fphys2.py 99/99 GREEN — write against THESE)
### Seat 2.1 Partial Molar Quantities (the DeVoe water-methanol register)
- Vm*(water) = 18.07 cm³/mol, Vm*(methanol) = 40.75 cm³/mol (25 °C, 1 bar).
- 100.0 + 100.0 cm³ → 193.1 cm³ (contraction 6.9 cm³; the sum would be 200.0).
- nA = 100.0/18.07 = 5.53 mol; nB = 100.0/40.75 = 2.45 mol; xB = 0.307.
- +1 mol methanol (40.75 cm³) into 10,000.0 cm³ of the xB = 0.307 mixture → +38.8 cm³ → V̄B ≈ 38.8 cm³/mol.
- Additivity: V = 17.74×5.53 + 38.76×2.45 = 193.06 ≈ 193.1 cm³ (VA = 17.74, VB = 38.76 cm³/mol).
- Tangent slope at xB = 0.307: VB − VA = 38.8 − 17.7 = 21.1 cm³/mol; intercepts 17.7 (xB=0) / 38.8 (xB=1).
- Gibbs–Duhem (volume): nA dVA + nB dVB = 0 → dVA = −(nB/nA) dVB; nB/nA = 0.443 at xB = 0.307.
- VB minimum at xB ≈ 0.09 mirrored by a VA maximum (Gibbs–Duhem).
- Open binary system: 2 + C = 4 independent variables; dV = αV dT − κT V dp + VA dnA + VB dnB.
- Bartender witness (LibreTexts density table, 22 °C): 50.0 g water (50.10 mL) + 50.0 g ethanol (63.45 mL): unmixed sum 113.55 mL; mixture (100 g at 0.91778 g/mL) 108.95 mL; contraction 4.59 mL = 4.0% of the unmixed volume.
- MgSO₄: negative partial molar volume in aqueous solution below 0.07 mol/kg (the liquid contracts on dissolving).
- Conventional ionic volumes: V̄(HCl)∞ = 17.82 with V̄(H⁺)∞ = 0 → V̄(Cl⁻)∞ = 17.82; V̄(NaCl)∞ = 16.61 → V̄(Na⁺)∞ = −1.21 cm³/mol.
- Ethanol pure molar volume from the 22 °C density: 46.068/0.78808 = 58.46 cm³/mol.
- Exercise pins: nA(200 cm³ water) = 11.07 mol; nB(100 cm³ methanol) = 2.45; xB = 0.1815; 50 mL water = 49.90 g, 50 mL ethanol = 39.40 g; n(50 g water) = 50/18.015 = 2.775 mol; n(50 g ethanol) = 50/46.068 = 1.085 mol; ideal-additivity volume 18.07×2.775 + 58.46×1.085 = 113.36 mL (vs actual 108.95 → the 4.4 mL excess volume at the pure-additivity register).

### Seat 2.2 The Chemical Potential
- μ_i = (∂G/∂n_i)_T,p,nj≠i (partial molar Gibbs energy); G = Σ n_i μ_i; the intensity factor.
- Open-system fundamental equations: dU = T dS − p dV + Σ μ_i dn_i; dG = V dp − S dT + Σ μ_i dn_i.
- Pure substance: dμ = −S_m dT + V_m dp (DeVoe 8.4).
- Ideal gas at constant T: dμ = V_m dp = (RT/p) dp → μ = μ° + RT ln(p/p°).
- RT at 298.15 K = 2,478.8 J/mol = 2.479 kJ/mol; rungs: ln 2 × RT = 1.72 kJ/mol (p: 1→2 bar); ln 10 × RT = 5.71 kJ/mol (a decade in p); p = 0.1 bar → −5.71 kJ/mol.
- V_m(ideal gas) at 298.15 K, 1 bar = 24.79 L/mol.
- Drying witness: μ(50% RH) − μ(30% RH) = RT ln(0.30/0.50) = −1,266 J/mol = −1.27 kJ/mol (water migrates toward the drier side until μ equalizes).
- Liquid sensitivity: dμ(water liquid) per +1 bar = V_m dp = 18.07×10⁻⁶ × 10⁵ = 1.807 J/mol; vapor for 1 bar → 1.01325 bar: RT ln(1.01325) = 32.63 J/mol — the vapor:liquid sensitivity ratio ≈ 18.
- Ideal-solution solvent: μA = μA* + RT ln xA; xA = 0.5 → −1.719 kJ/mol (the 2.3 tease: real solutions swap a for x).
- Gibbs–Duhem for μ at constant T, p: Σ n_i dμ_i = 0 (xA dμA + xB dμB = 0); the see-saw ratio nB/nA = 0.443 at xB = 0.307.
- Phase equilibrium: μ_α(T,p) = μ_β(T,p) for every species across coexisting phases; off-equality → transfer until equal (the two-box law).
- Exercise pins: dμ(1→5 bar, 298 K) = RT ln 5 = 3,988.6 J/mol (echoes ch.1's 3,988 J reversible work); dμ(60%→40% RH) = RT ln(0.4/0.6) = −1,006.6 J/mol = −1.01 kJ/mol; RT ln 10 at 350 K = 6,703 J/mol = 6.70 kJ/mol.

### Seat 2.3 Activity Coefficients
- Ideal: p_A = x_A p*_A (Raoult); μA = μA* + RT ln xA. Real: a_A = p_A/p*_A; μA = μA* + RT ln a_A; γ_A = a_A/x_A.
- γ > 1 = positive deviation (A–B attractions weaker than the self-pairs; p above the Raoult line); γ < 1 = negative deviation.
- Witness: at xA = 0.9 with p* = 30.0 kPa, ideal p = 27.0 kPa; measured 29.4 kPa → a_A = 0.98, γ_A = 1.0889 ≈ 1.089.
- dμ at a = 0.9: RT ln 0.9 = −261.1 J/mol; at a = 0.5: −1,718.3 J/mol.
- Solute register: a_B = γ_B m_B/m°; γ→1 as m→0; mean ionic activity coefficient γ± with a± = γ± m±/m°.
- Debye–Hückel limiting law: log₁₀ γ± = −A |z₊z₋| √I; I = ½ Σ m_i z_i²; A = 1.824×10⁶/(εT)^{3/2} = 0.509 in water at 298 K (ε = 78.54).
- γ± ladder (1:1 NaCl): 0.964 (m = 0.001), 0.889 (m = 0.010), 0.769 (m = 0.050).
- CaCl₂ at m = 0.010: I = 0.030 → γ± = 0.667. MgSO₄ at m = 0.020: I = 0.08 → γ± = 0.266.
- Azeotrope: ethanol–water boils at 78.2 °C at 95.63 wt% ethanol / 4.37 wt% water (below pure ethanol 78.37 °C and water 100 °C — the positive-azeotrope witness); x(ethanol) = 95.63/46.068 ÷ (95.63/46.068 + 4.37/18.015) = 0.895.
- Activities in K and Q: gases a_i = p_i/p°, solutes a_i = γ_i m_i/m° — the ch.3 equilibrium + ch.5 Nernst fold tie.
- Exercise pins: I(0.020 mol/kg MgSO₄) = 0.08; γ± = 0.266; γ±(NaCl, 0.005) = 0.922; a± = γ± × m/m° = 0.889 × 0.010 = 0.00889.

### Seat 2.4 The Phase Rule
- Gibbs phase rule: F = 2 + C − P (DeVoe's species form F = 2 + s − r − P); one component: F = 3 − P.
- Ladder: P = 1 → F = 2 (area); P = 2 → F = 1 (curve); P = 3 → F = 0 (point).
- Water constants: triple point 273.16 K / 611.657 Pa (the ITS-90 definition value; 0.01 °C); critical point 647.096 K / 22.064 MPa; the ice-Ih/ice-III/liquid triple 251 K / 209.9 MPa.
- CO₂: triple point 216.58 K / 5.185 bar (518.5 kPa; Wikipedia rounds 5.2 bar/217 K); sublimation at 1 atm = 194.65 K (−78.5 °C, the dry-ice register); critical point 304.13 K / 73.8 bar (7.38 MPa).
- Clapeyron: dp/dT = ΔtrsS/ΔtrsV = ΔtrsH/(T ΔtrsV) (DeVoe 8.4.4/8.4.5).
- Ice melting slope: ρ_ice 0.9167, ρ_water 0.9998 g/cm³ → V_ice 19.65, V_water 18.02 cm³/mol → ΔfusV = −1.63 cm³/mol; with ΔfusH = 6.008 kJ/mol: dP/dT = 6,008/(273.15 × −1.63×10⁻⁶) = −1.35×10⁷ Pa/K = −13.5 MPa/K (the ch.1 register ΔfusH = 6.03 gives −13.5 too). Negative because ice floats.
- Pressure-melting cap: +1000 bar shifts the melting point −7.4 K (the honest skating warn — friction heating, not pressure, dominates).
- Vaporization register: ΔvapH(373.15 K) = 40.66 kJ/mol (CRC) → ΔS_vap = 108.97 ≈ 109.0 J/K/mol; the ch.1 toy register 41.0 kJ/mol → 109.9 J/K/mol named honestly; the S-table route at 298 K = 188.8 − 69.9 = 118.9 J/K/mol (different T — the honest note).
- Clausius–Clapeyron: dp/dT ≈ p·ΔH/(R T²); slope at 373.15 K = 3.56 kPa/K (dT/dp = 0.281 K/kPa).
- Integrated CC witnesses (ΔvapH = 40.66 kJ/mol): T_b(0.5 atm) = 354.4 K = 81.3 °C; Denver (≈0.83 atm) ≈ 94.8 °C; Everest (≈0.33 atm) ≈ 70.9 °C; 0.7 atm → 90.1 °C.
- Fusion-line integration (constant ΔH, ΔV): +1000 bar → T_melt = 265.83 K (−7.3 °C... exactly −7.42 K from 273.15); +2000 bar → −14.45 K.
- Third law (kech105 register): S → 0 for a perfect crystal at 0 K; absolute entropies computable from thermal data alone; the residual-entropy exceptions (solutions, supercooled liquids, disordered crystals) named honestly.
- Exercise pins: F(liquid+vapor water) = 1; T_b(0.7 atm) = 90.1 °C; T_melt(+2000 bar) = −14.45 K.

## Sources keys (verbatim in every seat's sources field):
- 2.1: ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry']
- 2.2: ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry']
- 2.3: ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-thermo']
- 2.4: ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-thermo']

## LEAK LINE (never as heading/title; never named in the shipped chapter)
'Fields of advanced difficulty releasable only via the annual'

## THE VOICE (Cengage style, binding)
Conversational but precise; second person ('you') for the reader; every abstract law grounded in a counted, pinned witness BEFORE it is named; short declarative sentences; the honest aside when a model is toy or estimate. No motivational filler, no exclamation marks, no 'let's dive in'. Paragraphs 3-5 sentences. Each section 900-1,300 words. Examples carry steps[] with formula + explanation pairs.

## Prerequisite ids (exact)
- 2.1: ['pchem-enthalpy-ledger', 'fchem-mole-ledger']
- 2.2: ['pchem-partial-molar-quantities', 'pchem-the-gibbs-engine']
- 2.3: ['pchem-chemical-potential', 'fchem-mole-ledger']
- 2.4: ['pchem-chemical-potential', 'pchem-entropys-direction']

## Identity rows (exact)
- 2.1 id 'pchem-partial-molar-quantities', number '2.1', title 'Partial Molar Quantities', export lessonFphys201
- 2.2 id 'pchem-chemical-potential', number '2.2', title 'The Chemical Potential', export lessonFphys202
- 2.3 id 'pchem-activity-coefficients', number '2.3', title 'Activity Coefficients', export lessonFphys203
- 2.4 id 'pchem-phase-rule', number '2.4', title 'The Phase Rule', export lessonFphys204

## Helper prefixes (disjointness law)
- 2.1 → family G (fpG, fpG2, fphysG, pgTxt, pgLine, pgBox, pgCircle, pgArrow, pgDot)
- 2.2 → family H (fpH, fpH2, fphysH, phTxt, phLine, phBox, phCircle, phArrow, phDot)
- 2.3 → family I (fpI, fpI2, fphysI, piTxt, piLine, piBox, piCircle, piArrow, piDot)
- 2.4 → family J (fpJ, fpJ2, fphysJ, pjTxt, pjLine, pjBox, pjCircle, pjArrow, pjDot)

## Raster slots (instrument b, z-ai generation, src EXACT)
- 2.1: /figures/physical-chemistry/fphys-2-1-mix.webp
- 2.2: /figures/physical-chemistry/fphys-2-2-waterfall.webp
- 2.3: /figures/physical-chemistry/fphys-2-3-still.webp
- 2.4: /figures/physical-chemistry/fphys-2-4-dryice.webp
