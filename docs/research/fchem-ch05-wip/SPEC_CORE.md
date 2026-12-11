# SPEC_CORE — foundation-chemistry ch.5 'Chemical Bonding at First Pass' (CHEMISTRY RUN 10, 2026-12-11)

## The contract
Six seats: 5.1-5.5 + 5.R, one agent each, one file each — NEVER two writers on one file.
Write ONLY your own file at docs/research/fchem-ch05-wip/part-fchem<NNN>.ts and return the path + a content summary.
The orchestrator assembles, gates and ships; your part is a byte-pass-through into
src/data/library/books/chemistry/foundation-chemistry/ch-05.ts.

## Structural template (copy the ch.4 part shape EXACTLY)
```ts
import type { Lesson } from '../../../src/data/library/types'

const fcC = { ink:'#166534', mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', amber:'#d97706', orange:'#ea580c', red:'#dc2626', green:'#16a34a', panel:'#fef3c7', panel2:'#ffedd5', sep:'#fcd34d', faint:'#5eead4', white:'#ffffff', paper:'#fffdf5' }  // YOUR OWN helper prefix letter (see your brief)
const fC2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
// helper family prefix fcC/fc… + function names fchemC/cc… — YOUR BRIEF NAMES YOUR PREFIX (disjointness law: never reuse another seat's helper names)
export const lessonFchem<NNN>: Lesson = { id, number, title, concepts(≥6), objectives(≥4), prerequisites, sources, blocks:[...] }
```
Lesson field order: id, number, title, concepts, objectives, prerequisites, sources, blocks.
BLOCK KINDS: heading, para, callout {tone: insight|exam|historical|warn}, table {head, rows},
figure {caption, svg}, image {src, alt, caption}, example {title, steps[]}, quiz {items[5]},
exercises {sets: L1/L3/L5 × 2 questions each}, glossary? NOT in ch.4/5 (skip; review seats may use term blocks? NO — 4R used none; keep none).

## The absolute laws (v9.7 + amendments)
1. **KaTeX dollar law**: ALL math inside $...$ pairs; every $ has its closing partner; NO raw $ anywhere else (SVG text NEVER carries $; superscripts in plain text/SVG are Unicode: ns², np⁵, e⁻, H₂O, O₂, CO₂, Na⁺, Cl⁻, N₂, 2ⁿ).
2. **Caret law**: `^` appears ONLY inside $...$ spans. Never in prose, SVG, tables, quiz, captions.
3. **Word floor**: body ≥ 6,000 words (5.R ≥ 4,500) counted by countLessonWords (src/data/library/types.ts ~258-330) — glossary-ish term blocks do NOT count; write ~6,200-7,400 to be safe.
4. **Figures**: ≥3 body `figure` blocks (teaching SVGs, computed coordinates, viewBox + role="img" + aria-label, labels ≥12px, ZERO overlapping labels — the amendment-16 detector will audit: no TEXT/TEXT, TEXT/RECT, TEXT/LINE, CLIP flags; badges ≥10.5 units dark-ink-on-light-disc; never white-on-white). ≥1 raster `image` block with the EXACT src your brief names (under /figures/foundation-chemistry/), teaching alt ≥30 chars + caption ≥20 chars, and the surrounding prose MUST reference the image. Solution figures ≥2 inside exercise `figures:` fields (same SVG laws; computed, true-to-scale, accurate captions referenced by the solution text).
5. **Quiz**: exactly 5 items × 4 options, intended answer key EXACTLY as your brief pins; every explain ≥1 sentence teaching the WHY; plausible distractors; answer index 0-3.
6. **Exercises**: 3 sets L1/L3/L5, 2 questions each (6 total), every question: q, solution[] (≥3 steps), answer (one line); L5 the multi-step monster with a figure where it helps; levels spread L1 basics → L5 synthesis.
7. **Tones**: callouts across insight/exam/historical/warn (the chapter census wants ≥4 distinct tones; use your brief's plan).
8. **Honesty**: exam-style items labelled honestly; never invent measurements; every number you write must appear in your brief's PINNED list or be trivially derivable arithmetic on pinned numbers.
9. **No leaks**: never use a trimmed Drive-TOC line as a heading/title (the leak list lives in your brief); folded topics are TAUGHT inside your sections under their folded headings.
10. **Prereq chains**: use EXACTLY the prerequisite ids in your brief (they resolve to shipped lessons).
11. **Self-contained**: your part file must be valid TS importing ONLY `import type { Lesson } from '../../../src/data/library/types'` — no imports from other parts, no shared consts with sibling seats (helper prefix disjointness), no top-level side effects.
12. **Write-early-often**: produce the file EARLY and refine; a partial file on disk beats a perfect file in memory. Final shape must parse (no truncation mid-object).

## The chapter's pinned arithmetic (pin_check_fchem5.py 81/81 GREEN — write against THESE)
- Born-Haber NaCl: sub 108.4 + IE 496 + ½D(Cl₂ 242→121) + EA −348.6 + lattice −788.0 = −411.2 kJ/mol ≈ measured ΔHf −411.
- Bond energies: H–H 436, Cl–Cl 242, H–Cl 431 → ΔH(H₂+Cl₂→2HCl) = (436+242)−2·431 = −184 kJ per equation = −92 per mol HCl.
- Bond order/length: N₂ 109.8 pm (3) < O₂ 121 (2) < F₂ 143 (1); H–H 74, H–Cl 127.
- Valence censuses: CO₂ 16, H₂O 8, CH₄ 8, NH₃ 8, O₂ 12, N₂ 10, HCN 10.
- Formal charges O₃: central +1 (6−2−3), double-terminal 0 (6−4−2), single-terminal −1 (6−6−1), sum 0.
- Octet exceptions: BeCl₂ 4 around Be; BF₃ 6; PCl₅ 10; SF₆ 12; odd-electron NO 11, NO₂ 17, ClO₂ 19; He₂ never (each He complete at 2 — no vacancy, nothing to share).
- ΔEN (Pauling): HCl 0.9, NaCl 2.1, H₂O 1.4, HF 1.9, Cl₂ 0, CH₄ 0.4, C–O 1.0; F 4.0 > O 3.5 > N=Cl 3.0 > C 2.5 > H 2.1 > B 2.0 > Li 1.0 > Na 0.9 > K 0.8 > Cs 0.7.
- Lattice: r₀(NaCl) 95+181=276 pm < r₀(KCl) 133+181=314; NaCl 788 > KCl 715 kJ/mol (direction); MgO charge product 4 vs 1, r₀ 205 pm, crude model predicts ~5.4-5.5×, measured 3795 ≈ 4.8× — the model overshoots, honesty label required.
- Ionic vs molecular ladder: NaCl mp 1074 K bp 1686 K; Cl₂ mp 172 K; naphthalene mp 353 K; gap 902 K.
- Fajans fold: Li⁺ 60 < Na⁺ 95 < K⁺ 133 pm; LiCl more covalent than NaCl than KCl; LiCl mp 878 < NaCl 1074 (covalent character lowers the mp).
- Metallic: Na mp 371 bp 1156 K; Cu 1356; W 3683; conductivity Na ~2.1×10⁷ S/m.
- Hydrogen bond: H-bond 10-40 kJ/mol vs covalent O–H 463; group-16 bp ladder H₂O 373 > H₂Te 271 > H₂Se 232 > H₂S 213 (anomaly); group-17: HF 293 > HI 237 > HBr 207 > HCl 188 (the +105 K HF gap); NH₃ 240 > PH₃ 186; ice 4 H-bonds/water (2 donate + 2 accept); ice density 0.93 < water 1.00; o-nitrophenol intramolecular vs p-nitrophenol intermolecular.
- Sources keys (verbatim in every seat's sources field): 'ncert-class11-chem-bonding', 'jdlee-concise-inorganic'.

## The register (the book ground, study-never-reproduce)
NCERT kech104 (downloaded, temporary-references/kech104.txt): octet rule & Lewis-Langmuir story; covalent bond via Cl₂ sharing; Lewis dot structures; the ionic lattice & lattice enthalpy; bond parameters (length/angle/enthalpy/order); resonance (O₃, CO₃²⁻); formal charge; hydrogen bonding (inter- vs intramolecular, o-nitrophenol). The J.D. Lee arc (survey register) prices the deeper ionic/covalent treatments for the inorganic book — hand off honestly, never promise here.
