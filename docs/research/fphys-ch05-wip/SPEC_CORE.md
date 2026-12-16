# SPEC_CORE — physical-chemistry ch.5 'Electrochemistry (the fold)' (CHEMISTRY RUN 18 open bank, 2026-12-16)

## The contract
Five seats: 5.1-5.5, one agent each, one file each — NEVER two writers on one file.
Write ONLY your own file at docs/research/fphys-ch05-wip/part-fphys5NN.ts and return the path + a content summary.
The orchestrator assembles, gates and ships; your part is a byte-pass-through into
src/data/library/books/chemistry/physical-chemistry/ch-05.ts.

## Structural template (copy the ch.4 part shape EXACTLY)
```ts
import type { Lesson } from '../../../src/data/library/types'

const fpX = { ink:'#166534', mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', amber:'#d97706', orange:'#ea580c', red:'#dc2626', green:'#16a34a', panel:'#fef3c7', panel2:'#ffedd5', sep:'#fcd34d', faint:'#5eead4', white:'#ffffff', paper:'#fffdf5' }  // YOUR OWN helper prefix letter (see your brief)
const fpX2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
// helper family prefix fpX/fpX2 + function names fphysX/pg* — YOUR BRIEF NAMES YOUR PREFIX (disjointness law: never reuse another seat's helper names; ch.5 owns V/W/X/Y/Z; ch.4 used O-U — never reuse ANY of them)
export const lessonFphysX: Lesson = { id, number, title, concepts(≥6), objectives(≥4), prerequisites, sources, blocks:[...] }
```
Lesson field order: id, number, title, concepts, objectives, prerequisites, sources, blocks.
BLOCK KINDS: heading, para, callout {tone: insight|exam|historical|warn}, table {head, rows},
figure {caption, svg}, image {src, alt, caption}, example {title, steps[]}, derivation {title, statement, steps[{label, formula?, explanation}], result}, quiz {items[5]},
exercises {sets: L1/L3/L5 × 2 questions each}. NO glossary block.

## The absolute laws (v9.7 + amendments 12-16)
1. **KaTeX dollar law**: ALL math inside $...$ pairs; every $ has its closing partner; NO raw $ anywhere else (SVG text NEVER carries $; superscripts in plain text/SVG are Unicode: Zn²⁺, Cu²⁺, SO₄²⁻, OH⁻, H⁺, e⁻, Λm, Λ°m, λ°, S cm² mol⁻¹, S m² mol⁻¹, 10⁻⁵, 10²², cm⁻¹ — Greek Δ and subscripts/superscripts ARE ALLOWED as plain Unicode text).
2. **Caret law**: `^` appears ONLY inside $...$ spans. Never in prose, SVG, tables, quiz, captions. Superscripts in prose/tables/captions are Unicode, never caret.
3. **THE TEX-ESCAPE LAW**: TeX commands inside single-quoted TS strings carry DOUBLED backslashes — write '\\Delta', '\\times', '\\;', '\\ln', '\\log', '\\frac', '\\sqrt'. A single backslash in a single-quoted string is EATEN by JS string parsing. Audit your own file before returning (the orchestrator runs scripts/fix_fphys5_tex.py adapted).
4. **Word floor**: body ≥ 6,000 words (countLessonWords, src/data/library/types.ts) — write ~6,200-7,400 to be safe.
5. **Figures**: ≥4 body `figure` blocks (teaching SVGs, computed coordinates, viewBox + role="img" + aria-label, labels ≥12px, ZERO overlapping labels — amendment-16: badges ≥10.5 units dark-ink-on-light-disc, pill width computed from label, no white-on-white, no TEXT/TEXT or TEXT/LINE crossings; a strikethrough of a label is a detector issue — express 'discarded' with a crossed-circle chip BESIDE the text instead). ≥1 raster `image` block with the EXACT src your brief names (under /figures/physical-chemistry/), teaching alt ≥30 chars + caption ≥20 chars, surrounding prose MUST reference the image. Solution figures ≥2 inside exercise `figures:` fields. NO text inside raster images. NO 'Figure N —' caption prefixes (P11b).
6. **Quiz**: exactly 5 items × 4 options, intended answer key EXACTLY as your brief pins (the correct option text sits at the pinned index); every explain ≥1 sentence teaching the WHY; plausible distractors; answer index 0-3.
7. **Exercises**: one `exercises` block, 3 sets L1/L3/L5, 2 questions each (6 total), every question: q, solution[] (≥3 steps), answer (one line); L5 the multi-step monster with a figure where it helps.
8. **Tones**: callouts across insight/exam/historical/warn (the chapter census wants ≥4 distinct tones chapter-wide).
9. **Honesty**: every number you write must appear in your brief's PINNED list or be trivially derivable arithmetic on pinned numbers (the pin register is GREEN 87/87 — pin_check_fphys5.py).
10. **No leaks**: no heading/title/prose line names any of the sibling chapters' planned pool lines (ch.6 'The Rate-Law Census' etc. — do not name other chapters' titles); never name a 'unit review' that does not exist here.
11. **Prereq chains**: use EXACTLY the prerequisite ids in your brief (they resolve to shipped lessons).
12. **Self-contained**: valid TS importing ONLY `import type { Lesson } from '../../../src/data/library/types'` — no imports from other parts, no shared consts with sibling seats (helper prefix disjointness), no top-level side effects. Your svg wrapper function must type its inner parameter to accept the ARRAY you pass (string | string[]) — the ch.4 shape: `function fphysX(w: number, h: number, aria: string, inner: string | string[]): string`.
13. **Write-early-often (staged saves, mandatory)**: skeleton first, then sections in order (figures -> prose -> quiz -> exercises), re-running checks after each stage. A partial file on disk beats a perfect file in memory.
14. **Self-verify before returning**: run `bun run docs/research/fphys-ch05-wip/v-fphys5NN.ts` (your seat harness) — it must print ALL GREEN; fix and re-run until green, then return the path + summary.

## Sources keys (verbatim in every seat's sources field):
- 5.1: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e']
- 5.2: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e']
- 5.3: ['openstax-chemistry-2e', 'ncert-class12-chem-electrochemistry']
- 5.4: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e']
- 5.5: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e']

## The chapter's pinned arithmetic (pin_check_fphys5.py 87/87 GREEN — write against THESE)
Ground keys: Table 2.1 potentials (F₂ +2.87 / Cl₂ +1.36 / O₂+4H⁺ +1.23 / Br₂ +1.09 / Ag⁺ +0.80 / Fe³⁺+e⁻ +0.77 / I₂ +0.54 / Cu²⁺ +0.34 / H⁺ 0.00 / Pb²⁺ −0.13 / Sn²⁺ −0.14 / Ni²⁺ −0.25 / Fe²⁺ −0.44 / Cr³⁺ −0.74 / Zn²⁺ −0.76 / 2H₂O+2e⁻ −0.83 / Al³⁺ −1.66 / Mg²⁺ −2.36 [−2.37 the exercise-given] / Na⁺ −2.71 / Ca²⁺ −2.87 / K⁺ −2.93 / Li⁺ −3.05), F = 96487 C mol⁻¹, the Nernst 0.059 V constant at 298 K, Table 2.4 λ° values (H⁺ 349.6 / OH⁻ 199.1 / Na⁺ 50.1 / K⁺ 73.5 / Ca²⁺ 119.0 / Mg²⁺ 106.0 / Cl⁻ 76.3 / Br⁻ 78.1 / CH₃COO⁻ 40.9 / SO₄²⁻ 160.0), Λ°m(NaCl) 126.4 / (HCl) 425.9 / (NaAc) 91.0 / (KCl Λ°m 150.0, A 87.46), the KCl Λm–√c register, OpenStax 17.x (F 96485; the 0.0592 form; Examples 17.6 Fe+2Ag⁺ E° +1.247 → K 1.3×10⁴², ΔG° −240.6 kJ/mol; 17.6-CYL Sn+2Cu²⁺ E° +0.291 → ΔG° −56.2 kJ/mol, K 6.8×10⁹; 17.7 Co/Fe²⁺ E° −0.17, Q 0.077 → E −0.14 V; 17.8 Zn concentration cell 0.10||0.50 → +0.021 V).

### Seat 5.1 The Cell Architecture (id pchem-cell-architecture, key [0,3,3,2,0], prefix fpV/fphysV, raster fphys-5-1-cell.webp)
- Galvanic cell anatomy: oxidation at the anode (Zn → Zn²⁺ + 2e⁻), reduction at the cathode (Cu²⁺ + 2e⁻ → Cu), the salt bridge completes the circuit and keeps the solutions neutral; electrons flow anode → cathode through the wire, current convention runs the other way.
- SHE convention: E°(H⁺/H₂) = 0.00 V is the arbitrary zero; a positive E° means the couple is a weaker reducing agent than H₂; negative means stronger.
- E°cell = E°cathode − E°anode (reduction potentials both sides): Daniell E° = 0.34 − (−0.76) = 1.10 V.
- Cell notation: Zn(s)|Zn²⁺(1 M)||Cu²⁺(1 M)|Cu(s) — anode left, cathode right, || the salt bridge; inert electrodes (Pt) carried for gas/ion couples (Pt|H₂|H⁺).
- The Table 2.1 census as the oxidant/reductant strength ladder: F₂ +2.87 strongest oxidant → Li⁺/Li −3.05 (Li metal strongest reductant).
- The zinc-pot register (Intext 2.2): CuSO₄ stored in a zinc pot dissolves the pot — E°cell = 1.10 > 0 spontaneous copper deposition.
- Standard conditions: 1 M, 1 bar, 298 K.
- Figure plan (4 body): F1 the Daniell cell anatomy (two half-cells, salt bridge, electron flow arrows anode→cathode, the 1.10 V read-out); F2 the SHE-referenced potential ladder (the pinned values seated on a vertical scale: Li −3.05 / Zn −0.76 / H 0.00 / Cu +0.34 / F₂ +2.87); F3 the galvanic-vs-electrolytic mirror (energy-flow arrows opposite); F4 the cell-notation anatomy strip (Zn|Zn²⁺||Cu²⁺|Cu read left-to-right). Solution figures: the zinc-pot verdict walk; the Zn+2Ag⁺ notation construction (E° 1.56 V).
- Prereqs: ['pchem-the-gibbs-engine', 'pchem-constant-arithmetic'].

### Seat 5.2 The EMF Ledger (id pchem-emf-ledger, key [0,3,1,2,2], prefix fpW/fphysW, raster fphys-5-2-emf.webp)
- ΔrG° = −nFE°cell with F = 96487 C mol⁻¹: Daniell ΔrG° = −2 × 96487 × 1.10 = −212.27 kJ mol⁻¹ (NCERT's own line).
- The spontaneity teller: ΔG° < 0 ⟺ E° > 0 ⟺ K > 1; the sign census across all three lenses (thermodynamic, electrical, equilibrium).
- E°cell = (2.303RT/nF) log Kc → log Kc = nE°/0.059 at 298 K: Daniell log Kc = 2×1.10/0.059 = 37.288 → Kc = 2×10³⁷.
- NCERT Example 2.2: Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s): E°cell = 0.46 V, log Kc = 15.6, Kc = 3.92×10¹⁵.
- The same-n law: both half-reactions must carry the same electron count (the Ni + 2Ag⁺ register from the text).
- OUR OWN register: Zn + 2Ag⁺ → Zn²⁺ + 2Ag: E° = 1.56 V, ΔrG° = −2×96487×1.56 = −301.04 kJ/mol, log K = 52.88.
- OpenStax 17.4 register (the 96485/0.0592 form): Fe + 2Ag⁺, E° +1.247 V → K = 1.3×10⁴², ΔG° = −240.6 kJ/mol; Sn + 2Cu²⁺, E° +0.291 V → ΔG° = −56.2 kJ/mol, K = 6.8×10⁹ — the two books' constants differ in the fifth digit (96487 vs 96485; 0.059 vs 0.0592), both carried honestly.
- Figure plan (4 body): F1 the sign-teller gauge (ΔG°/E°/K three-lens quadrant); F2 the ΔG° = −nFE° strip with the Daniell numbers riding it; F3 the E°→K converter ladder (37.288 and 15.6 seated); F4 the EMF arithmetic anatomy (cathode − anode with the two half-potentials). Solution figures: the 0.4596→0.46 rounding walk; the Zn/Ag⁺ ledger construction.
- Prereqs: ['pchem-cell-architecture', 'pchem-the-gibbs-engine'].

### Seat 5.3 Nernst Applied (id pchem-nernst-applied, key [3,0,1,1,3], prefix fpX/fphysX, raster fphys-5-3-nernst.webp)
- Nernst at 298 K: E(cell) = E°cell − (0.059/n) log Q; the Daniell form: E = 1.10 − (0.059/2) log([Zn²⁺]/[Cu²⁺]).
- NCERT Example 2.1: Mg(s) + 2Ag⁺(0.0001 M) → Mg²⁺(0.130 M) + 2Ag(s), E°cell = 3.17 V: log Q = log(0.130/(0.0001)²) = 7.1139; E = 3.17 − 0.0295×7.1139 = 2.96 V (the 0.21 V step).
- Electrode Nernst (Eq. 2.8): E(Mⁿ⁺/M) = E° − (RT/nF) ln(1/[Mⁿ⁺]).
- OpenStax 17.7 register: Co(s) + Fe²⁺(1.94 M) → Co²⁺(0.15 M) + Fe(s), E° = −0.17 V, Q = 0.077, E = −0.17 + 0.033 = −0.14 V.
- Concentration cell: Zn|Zn²⁺(0.10 M)||Zn²⁺(0.50 M)|Zn, E° = 0.000 V, E = +0.021 V — the potential from dilution alone.
- The E→0 walk: as the cell runs, [Zn²⁺] rises / [Cu²⁺] falls, the voltmeter decays to zero at equilibrium; E = 0 ⟺ Q = Kc — the bridge back to seat 5.2's ledger.
- The exercise register (2.5(i)): Mg|Mg²⁺(0.001 M)||Cu²⁺(0.0001 M)|Cu — with E°(Mg) = −2.37: E°cell = 2.71, E = 2.71 − 0.0295×5 = 2.56 V; the honest note that the Table row −2.36 reads 2.55 V.
- OUR pH register (derived on the pinned 0.059): hydrogen electrode E = −0.059 × pH; pH 7 → −0.414 V, pH 1 → −0.059 V — the cell as a pH meter.
- Figure plan (4 body): F1 the Nernst anatomy strip (E° − (0.059/n)log Q with the pinned cells seated); F2 the E-vs-log Q decay curve (E° at Q=1, zero at K — shape honest, endpoints pinned); F3 the concentration-cell register (the 0.10||0.50 anatomy with +0.021 V); F4 the pH electrode strip (pH 1/7/13 → −0.059/−0.414/−0.767 V). Solution figures: the Mg/Ag walk end-to-end; the E=0 equilibrium ladder.
- Prereqs: ['pchem-emf-ledger', 'pchem-quotient-teller'].

### Seat 5.4 Kohlrausch and Faraday (id pchem-kohlrausch-faraday, key [1,0,2,0,1], prefix fpY/fphysY, raster fphys-5-4-kohlrausch.webp)
- The conductance pipeline: G = 1/R; κ = G × G* with G* = l/A the cell constant; Λm = κ/c; unit care — κ in S cm⁻¹ with c in mol L⁻¹ gives Λm in S cm² mol⁻¹ via Λm = 1000κ/c.
- NCERT Example 2.4: G* = 129 m⁻¹, R = 520 Ω, 0.02 M KCl → κ = 0.248 S m⁻¹; Λm = 0.248/20 = 124×10⁻⁴ S m² mol⁻¹ = 124 S cm² mol⁻¹.
- NCERT Example 2.5: 0.05 M NaOH, column d = 1 cm (A = π×0.5² = 0.785 cm²), l = 50 cm, R = 5.55×10³ Ω → G* = 63.66 cm⁻¹, κ = 0.01147 S cm⁻¹, Λm = 229.4 S cm² mol⁻¹.
- Strong vs weak: KCl's Λm–√c line extrapolates to Λ°m = 150.0 (A = 87.46); acetic acid's Λm rises steeply on dilution — Λ°m CANNOT be extrapolated for weak electrolytes.
- Kohlrausch's law of independent migration: Λ°m = ν₊λ°₊ + ν₋λ°₋; the Table 2.4 census (H⁺ 349.6 / OH⁻ 199.1 / Na⁺ 50.1 / K⁺ 73.5 / Ca²⁺ 119.0 / Mg²⁺ 106.0 / Cl⁻ 76.3 / Br⁻ 78.1 / CH₃COO⁻ 40.9 / SO₄²⁻ 160.0); the regularities (KX−NaX ≈ 23.4; NaBr−NaCl = 78.1−76.3 = 1.8 — exact from the table).
- Example 2.7: Λ°m(CaCl₂) = 119.0 + 2×76.3 = 271.6; Λ°m(MgSO₄) = 106.0 + 160.0 = 266.0.
- Example 2.8: Λ°m(CH₃COOH) = Λ°m(HCl) + Λ°m(NaAc) − Λ°m(NaCl) = 425.9 + 91.0 − 126.4 = 390.5 S cm² mol⁻¹.
- Example 2.9: 0.001028 M acetic, κ = 4.95×10⁻⁵ S cm⁻¹ → Λm = 48.15; α = Λm/Λ°m = 0.1233; Ka = cα²/(1−α) = 1.78×10⁻⁵ — the Ostwald reunion (the α = Λm/Λ°m mirror of seat 4.1's dilution law).
- Intext 2.9 register (OUR exercise): methanoic acid 0.025 M, Λm = 46.1; Λ°m = 349.6 + 54.6 = 404.2; α = 0.114; Ka = 3.67×10⁻⁴.
- Faraday's laws: Q = It; F = 96487 C mol⁻¹ = 6.02×10²³ × 1.6021×10⁻¹⁹; 1 F ≈ 96500 C for approximation; moles = Q/(nF); Example 2.10: 1.5 A × 600 s = 900 C → m(Cu) = 63×900/(2×96487) = 0.2938 g; Intext 2.10: 0.5 A × 7200 s = 3600 C → 0.0373 mol e⁻ = 2.246×10²² electrons; Intext 2.12: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ needs 6F = 578,922 C; the commercial register 50,000 A ≈ 0.518 F per second.
- Products of electrolysis: molten NaCl → Na + Cl₂; aqueous NaCl → H₂ + Cl₂ + NaOH (the overpotential honesty — water should oxidise at 1.23 but Cl⁻ wins at the anode); dilute vs concentrated H₂SO₄ (O₂ at 1.23 preferred dilute; S₂O₈²⁻ at 1.96 concentrated).
- Figure plan (4 body): F1 the R→G→κ→Λm pipeline (the Example 2.4 numbers riding each arrow); F2 the strong-vs-weak Λm–√c behaviour (KCl line to 150.0; acetic steep rise, no extrapolation); F3 the Kohlrausch additivity anatomy (CaCl₂ 271.6 and HAc 390.5 constructions); F4 the Faraday ledger (900 C → 0.2938 g Cu walk with the 2F/63 g gate). Solution figures: the NaOH column geometry walk (Example 2.5); the methanoic Ka register.
- Prereqs: ['pchem-nernst-applied', 'pchem-ostwald-dilution'].

### Seat 5.5 Batteries, Fuel Cells and Corrosion (id pchem-batteries-fuel-corrosion, key [2,2,3,0,1], prefix fpZ/fphysZ, raster fphys-5-5-battery.webp)
- Primary batteries: the dry cell (Leclanché) — Zn container anode, carbon rod + MnO₂ cathode, NH₄Cl + ZnCl₂ moist paste; anode Zn → Zn²⁺ + 2e⁻; cathode MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃ (Mn +4 → +3); ~1.5 V; the mercury cell — Zn(Hg) amalgam anode, HgO + carbon cathode, KOH + ZnO paste; Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻ / HgO + H₂O + 2e⁻ → Hg + 2OH⁻; overall Zn(Hg) + HgO → ZnO + Hg; ~1.35 V CONSTANT because no solution-phase ion changes concentration (the constancy register).
- Secondary battery: the lead storage battery — Pb anode, PbO₂ cathode grid, 38% H₂SO₄; discharge anode Pb + SO₄²⁻ → PbSO₄ + 2e⁻, cathode PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O; overall Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O; recharge reverses it; the density register — 2 H₂SO₄ consumed per discharge cycle, the electrolyte thins (the hydrometer honesty).
- Ni-Cd: Cd(s) + 2Ni(OH)₃(s) → CdO(s) + 2Ni(OH)₂(s) + H₂O(l); longer life than lead storage, more expensive; the jelly-roll geometry.
- Fuel cell: cathode O₂ + 2H₂O + 4e⁻ → 4OH⁻; anode 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; overall 2H₂ + O₂ → 2H₂O; efficiency ~70% vs thermal plants ~40%; the Apollo register (the astronauts drank the product water); Pt/Pd catalysts on porous carbon electrodes, concentrated NaOH electrolyte.
- OUR fuel-cell ledger (derived): E° = 1.23 V (the O₂/H₂O couple), ΔrG° = −4F×1.23 ≈ −474.3 kJ per 2 mol H₂.
- Corrosion as electrochemistry: the anodic spot Fe → Fe²⁺ + 2e⁻ (E°(Fe²⁺/Fe) = −0.44 V); the cathodic spot O₂ + 4H⁺ + 4e⁻ → 2H₂O (E° = 1.23 V); E°cell = 1.67 V (NCERT's own arithmetic); rust = hydrated ferric oxide Fe₂O₃·xH₂O after the ferrous → ferric oxidation; prevention: paint/bisphenol coatings, Sn/Zn plating, the sacrificial Mg/Zn electrode that corrodes itself to save the object.
- Figure plan (4 body): F1 the primary-vs-secondary battery map (dry 1.5 V / mercury 1.35 V constant / lead storage / Ni-Cd verdict chips); F2 the lead-storage discharge-charge loop (both plates → PbSO₄, H₂SO₄ consumed/regenerated); F3 the fuel-cell anatomy (H₂ in / O₂ in / water out, the 70%-vs-40% efficiency bar); F4 the corrosion spot map (the anodic and cathodic spots on one iron surface, E° 1.67 V, the sacrificial Mg block). Solution figures: the mercury-cell constancy walk; the corrosion E°cell computation.
- Prereqs: ['pchem-kohlrausch-faraday', 'pchem-emf-ledger'].

## Quiz keys (banked-free, fphys5_key_census.ts evidence — re-probed after the recycle against the live 932-key bank, all seven free)
- 5.1 [0,3,3,2,0] (re-pinned RUN 19: the original [0,2,1,3,1] was banked by the cs lane's alg seat 2.4 after the RUN 18 probe — the live-bank census caught it pre-ship) · 5.2 [0,3,1,2,2] · 5.3 [3,0,1,1,3] · 5.4 [1,0,2,0,1] · 5.5 [2,2,3,0,1] · spares [0,3,3,2,0] / [3,0,1,3,1]
