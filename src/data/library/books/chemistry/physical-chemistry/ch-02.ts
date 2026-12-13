import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 2 "Thermodynamics Advanced (the fold)"
 * (OPENED and CLOSED COMPLETE by the CHEMISTRY LANE RUN 14, 2026-12-13 —
 * the 05:35 IST fire; the whole chapter as a four-seat swarm, one lesson per
 * seat, helper families G/H/I/J disjoint).
 *
 * The four seats: 2.1 'Partial Molar Quantities' (fphys201 — 65/65 checks,
 * 6,004 words; the DeVoe water-methanol register, the 193.1 cm³ witness,
 * Gibbs–Duhem, intercepts, the bartender 4.59 mL census, conventional ionic
 * volumes); 2.2 'The Chemical Potential' (fphys202 — 59/59, 6,128 words;
 * the fundamental equations, the ideal-gas ladder RT ln p rungs, the equal-μ
 * law, the drying witness −1.27 kJ/mol, the Gibbs–Duhem see-saw); 2.3
 * 'Activity Coefficients' (fphys203 — 59/59, 6,000 words; aA = pA/p*A,
 * γA = 1.089 witness, the Debye–Hückel ladder 0.964/0.922/0.889/0.769,
 * CaCl₂ 0.667, MgSO₄ 0.266, the ethanol–water azeotrope 95.63 wt% at
 * 78.2 °C); 2.4 'The Phase Rule' (fphys204 — 64/64, 6,035 words; F = 2 + C − P,
 * water 273.16 K / 611.657 Pa and 647.096 K / 22.064 MPa, the ice slope
 * −13.5 MPa/K, the Clausius–Clapeyron altitude ladder 70.9/81.3/94.8 °C,
 * CO₂ 216.58 K / 5.185 bar, the third-law close).
 *
 * THE PIN REGISTER: docs/research/fphys-ch02-wip (pin_check_fphys2.py
 * 99/99 ALL GREEN before any prose; the four seat harnesses v-fphys201..204
 * all green — 247 checks total). THE GROUND: DeVoe, Thermodynamics and
 * Chemistry (LibreTexts mirror, CC BY 4.0 — secs 9.2 / 8.4 / 13.1, the
 * graduate register) + NCERT class 11 Unit 5 Thermodynamics (kech105,
 * re-downloaded — the third-law register) + LibreTexts Physical Chemistry
 * 24.7 + Wikipedia data registers (triple/critical points, azeotrope) —
 * books AND internet both, every source in SOURCE_LOG.md.
 * THE RASTER REGISTER: four instrument-(b) z-ai generations, every one
 * cleared the NO-WATERMARK GATE twice (orchestrator corner-zoom composites
 * scripts/wm_composites_fphys2.py + the z-ai vision strict sweep 4/4 PASS).
 * THE STEP-(a) TRIM: the planned ch.2 pool's one leak line was trimmed at
 * the chapter open and is never named in this file; the four real spine
 * titles are the written lessons 2.1-2.4 (the chapter plan calls no unit
 * review; the third-law register rides 2.4's section 6 honestly).
 * THE SWARM NOTE: the four subagent launches died empty (5 empty-response
 * deaths, the RUN 16 wall class) — ORCHESTRATOR-WRITES per the
 * second-empty-death law carried all four seats to green, every number
 * through the pin register first.
 * The assembler keeps each seat's prefixed helpers (fpG/fpH/fpI/fpJ —
 * no shared consts); the shipped lesson objects are byte-pass-through from
 * the parts.
 */


// Seat 2.1 · 'Partial Molar Quantities' · helper family G (fpG / fpG2 / fphysG / pg*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpG = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpG2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysG = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pgTxt = (x: number, y: number, s: string, size = 13, color = fpG.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpG2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pgLine = (x1: number, y1: number, x2: number, y2: number, color = fpG.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pgBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pgCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pgArrow = (x1: number, y1: number, x2: number, y2: number, color = fpG.ink, w = 1.8, dash = ''): string =>
  pgLine(x1, y1, x2, y2, color, w, dash) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const pgDot = (cx: number, cy: number, fill = fpG.orange): string => pgCircle(cx, cy, 4.5, fill)

/* Figure A geometry — the additivity ledger: two contribution blocks merge into the mixture bar.
 * Water block (86,120,212×56) = 17.74 × 5.53 = 98.10 cm³; methanol block (314,120,212×56) = 38.76 × 2.45 = 94.96 cm³;
 * the mixture bar (86,252,440×56) carries the pinned sum 193.06 ≈ 193.1 cm³. Labels sit above/below the blocks, never on them. */

/* Figure B geometry — the partial molar volumes vs xB, the Gibbs–Duhem mirror pair.
 * Axes: xB 0→1 maps to x 90→560; V̄ 16→42 cm³/mol maps to y 330→70.
 * V̄A curve: 18.07 at xB=0, shallow max 18.6 near xB≈0.09, 17.74 at xB=0.307, limiting-value tail unlabeled.
 * V̄B curve: limiting tail at xB=0 unlabeled, shallow min 37.6 near xB≈0.09, 38.76 at xB=0.307, 40.75 at xB=1. */

/* Figure C geometry — the method of intercepts: V/n vs xB with the tangent at xB = 0.307.
 * Same axes family; ideal-additivity dashed line (0,18.07)→(1,40.75); measured curve sags below it
 * through (0.307, 24.19); tangent runs (0, 17.71)→(1, 38.81); intercept labels at both ends. */

/* Figure D geometry — the conventional ionic ladder: a zero axis at x=330,
 * Cl⁻ bar 17.82 rightward, Na⁺ bar 1.21 leftward, H⁺ marker on the axis; badges at 10.5+ units. */

const pgAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  pgArrow(x0, y0, x1, y0, fpG.ink, 1.6) + pgArrow(x0, y0, x0, y1, fpG.ink, 1.6) +
  pgTxt(x1 + 34, y0 + 4, labelX, 13, fpG.ink, 'middle') +
  pgTxt(x0 - 30, y1 - 14, labelY, 13, fpG.ink, 'middle')


// Seat 2.2 · 'The Chemical Potential' · helper family H (fpH / fpH2 / fphysH / ph*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpH = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpH2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysH = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const phTxt = (x: number, y: number, s: string, size = 13, color = fpH.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpH2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const phLine = (x1: number, y1: number, x2: number, y2: number, color = fpH.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const phBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const phCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const phArrow = (x1: number, y1: number, x2: number, y2: number, color = fpH.ink, w = 1.8, dash = ''): string =>
  phLine(x1, y1, x2, y2, color, w, dash) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const phDot = (cx: number, cy: number, fill = fpH.orange): string => phCircle(cx, cy, 4.5, fill)
const phAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  phArrow(x0, y0, x1, y0, fpH.ink, 1.6) + phArrow(x0, y0, x0, y1, fpH.ink, 1.6) +
  phTxt(x1 + 40, y0 + 4, labelX, 13, fpH.ink, 'middle') +
  phTxt(x0 - 32, y1 - 14, labelY, 13, fpH.ink, 'middle')

/* Figure A geometry — the fundamental-equation growth: the closed-system dG box (120,110,400×64)
 * grows the open-system term Σ μi dni highlighted in a second box (120,230,400×64). */

/* Figure B geometry — μ vs ln(p/p°): a straight line through the origin of the ln axis,
 * rungs at ln 2 (1.72 kJ) and ln 10 (5.71 kJ) marked as dashed drops from the line. */

/* Figure C geometry — the two-box transfer: left box 'μ higher' (110,120,180×120),
 * right box 'μ lower' (350,120,180×120), arrow between with the −1.27 kJ/mol rung label above. */

/* Figure D geometry — the μ see-saw: a lever pivoting on a triangle at (320,270),
 * left weight xA = 0.693 at (200,250), right weight xB = 0.307 at (440,250), ratio label 0.443. */


// Seat 2.3 · 'Activity Coefficients' · helper family I (fpI / fpI2 / fphysI / pi*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpI = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpI2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysI = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const piTxt = (x: number, y: number, s: string, size = 13, color = fpI.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpI2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const piLine = (x1: number, y1: number, x2: number, y2: number, color = fpI.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const piBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const piCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const piArrow = (x1: number, y1: number, x2: number, y2: number, color = fpI.ink, w = 1.8, dash = ''): string =>
  piLine(x1, y1, x2, y2, color, w, dash) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const piDot = (cx: number, cy: number, fill = fpI.orange): string => piCircle(cx, cy, 4.5, fill)
const piAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  piArrow(x0, y0, x1, y0, fpI.ink, 1.6) + piArrow(x0, y0, x0, y1, fpI.ink, 1.6) +
  piTxt(x1 + 40, y0 + 4, labelX, 13, fpI.ink, 'middle') +
  piTxt(x0 - 34, y1 - 14, labelY, 13, fpI.ink, 'middle')

/* Figure A geometry — Raoult's law vs the positive deviation: ideal line (90,300)→(560,70),
 * deviation curve above it through the pinned working point (0.9, 29.4 kPa); the vertical gap at
 * x = 0.9 (x = 515) carries the γ reading 1.089. */

/* Figure B geometry — the Debye–Hückel decay: γ± vs √I for 1:1 salts (line from (1.0) at √I=0
 * falling per log₁₀γ± = −0.509·√I), pinned points at √I 0.0316/0.964, 0.1/0.889, 0.2236/0.769
 * plus the CaCl₂ point (0.1732, 0.667) and MgSO₄ point (0.2828, 0.266) as separate markers. */

/* Figure C geometry — the T–x azeotrope: boiling T vs x(ethanol), minimum 78.2 °C at x = 0.895,
 * ends at 100 °C (water) and 78.37 °C (ethanol); two curves meeting at the minimum. */

/* Figure D geometry — the activity bookkeeping ladder: three rungs (gas / solvent / solute)
 * stacked boxes with badge circles ≥10.5 units dark-on-light. */


// Seat 2.4 · 'The Phase Rule' · helper family J (fpJ / fpJ2 / fphysJ / pj*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpJ = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpJ2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysJ = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pjTxt = (x: number, y: number, s: string, size = 13, color = fpJ.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpJ2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pjLine = (x1: number, y1: number, x2: number, y2: number, color = fpJ.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pjBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pjCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pjArrow = (x1: number, y1: number, x2: number, y2: number, color = fpJ.ink, w = 1.8, dash = ''): string =>
  pjLine(x1, y1, x2, y2, color, w, dash) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const pjDot = (cx: number, cy: number, fill = fpJ.orange): string => pjCircle(cx, cy, 4.5, fill)

/* Figure A geometry — the F-ladder: three rows (P=1 area / P=2 curve / P=3 point) at y 96/186/276,
 * badge circles r 10.5 at x 148 with dark digits on light discs and ring colors carrying semantics. */

/* Figure B geometry — water's P–T map on a log-pressure axis: x = T 250→700 K maps 100→560,
 * log p from 10² Pa to 10⁸ Pa maps y 330→60 (each decade 45 px). Triple (273.16 K, 611.657 Pa)
 * lands at (178, 240); critical (647.096 K, 22.064 MPa) at (498, 75); ice-III triple (251 K,
 * 209.9 MPa) at (110, 78). The solid–liquid boundary leans left (negative slope) from the triple. */

/* Figure C geometry — the boiling ladder: T_b vs p with pinned witnesses (0.33 atm 70.9 °C,
 * 0.5 atm 81.3 °C, 0.7 atm 90.1 °C, 0.83 atm 94.8 °C, 1 atm 100 °C) plotted honestly. */

/* Figure D geometry — CO₂'s P–T map: sublimation curve through (194.65 K, 1.01325 bar),
 * triple (216.58 K, 5.185 bar), critical (304.13 K, 73.8 bar); the no-liquid region shaded below 5.185 bar. */

export const lessonFphys201: Lesson = {
  id: 'pchem-partial-molar-quantities',
  number: '2.1',
  title: 'Partial Molar Quantities',
  concepts: ['partial molar quantity', 'partial molar volume', 'additivity rule', 'Gibbs–Duhem equation', 'method of intercepts', 'excess volume', 'conventional ionic volume'],
  objectives: [
    'Define the partial molar quantity X̄ᵢ as (∂X/∂nᵢ) at constant T, p and the amounts of every other species, and explain what it means physically.',
    'Use the additivity rule V = nₐ·V̄ₐ + n_b·V̄_b to predict the volume of a binary mixture from pinned partial molar volumes.',
    'Apply the Gibbs–Duhem equation to explain why V̄ₐ and V̄_b move in opposite directions as composition shifts.',
    'Read partial molar volumes off a V/n versus x_b plot using the method of intercepts.',
    'Explain negative partial molar volumes and the reference-ion convention behind conventional ionic volumes.',
  ],
  prerequisites: ['pchem-enthalpy-ledger', 'fchem-mole-ledger'],
  sources: ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry'],
  blocks: [
    { kind: 'heading', text: 'When Volumes Refuse to Add' },
    { kind: 'para', text: 'Mix one hundred millilitres of water with one hundred millilitres of methanol in a graduated cylinder and you will watch something that no simple bookkeeping rule predicts. The two volumes do not sum. At 25 °C and 1 bar the pure molar volume of water is 18.07 cm³ per mole and that of methanol is 40.75 cm³ per mole, so you expect 200.0 cm³ in the cylinder. What you actually read is 193.1 cm³ — a full 6.9 cm³ missing, more than three teaspoons of liquid that simply never appeared. The same conspiracy plays out in every bar and kitchen in the world: any bartender who mixes spirits and water knows the drink that comes out is smaller than the sums poured in.' },
    { kind: 'para', text: 'Nothing has leaked, and no reaction has consumed the liquid — water and methanol mix in all proportions without reacting. The missing volume is a real, measurable property of the mixture, and it is the surface evidence of a deep bookkeeping fact: the molar volumes of pure liquids are not the right variables for describing a mixture. The two kinds of molecules interleave; hydrogen bonds from water wrap around methanol\u2019s hydroxyl groups and the molecules pack into arrangements neither liquid finds comfortable alone. To do thermodynamics on mixtures you need a quantity that respects this packing, and that quantity is the partial molar volume.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-2-1-mix.webp', alt: 'Two graduated glass vessels of clear liquid standing beside a mixing flask whose combined contents settle visibly lower than the two source volumes summed together', caption: 'Two pure liquids and their mixture: the flask holds less than the sum, and partial molar volumes explain the missing millilitres.' },
    { kind: 'para', text: 'Look at the picture above and read it as an experiment, not a decoration. Each graduated vessel holds one liquid at its own pure molar volume; the flask holds the mixture. The level inside the flask is the measurable fact this whole lesson explains. By the end you will be able to predict that level from a short table of numbers — and, more importantly, you will understand why those numbers, and not the pure molar volumes, are the ones that belong in the ledger.' },
    { kind: 'table', caption: 'The density register for the water–ethanol witness at 22 °C (used in section 5)', head: ['Mixture (wt% ethanol)', 'Density (g mL⁻¹)', 'Reading'], rows: [['0 (pure water)', '0.99799', 'the dense end'], ['50', '0.91778', 'the contraction is deepest near here'], ['100 (pure ethanol)', '0.78808', 'the light end']] },
    { kind: 'callout', tone: 'insight', title: 'Why chapter 2 starts here', text: 'Everything in this chapter — the chemical potential, the activity coefficients, even the phase rule — is a story about open systems, systems whose composition can change. The partial molar quantity is the bookkeeping device that lets an extensive property like V or G respond to a change in amount. Master the volume case, where you can see every number in a graduated cylinder, and the Gibbs energy case later in this chapter will feel like the same trick with better stakes.' },
    { kind: 'heading', text: 'The Rate That Matters: Defining the Partial Molar Quantity' },
    { kind: 'para', text: 'Take a huge vat — 10,000.0 cm³ — of the water–methanol mixture at the composition you made in section 1, the one with mole fraction of methanol xB = 0.307. Now add exactly one mole of pure methanol, which by itself would occupy 40.75 cm³, and stir until the composition is uniform again. The vat\u2019s volume does not grow by 40.75 cm³. It grows by 38.8 cm³. One mole of methanol dropped into an enormous amount of this mixture contributes 38.8 cm³ — not the 40.75 its pure liquid would claim. That measured 38.8 is, to a good approximation, the partial molar volume of methanol in the mixture at this composition: V̄B = (∂V/∂nB) at constant temperature, pressure, and amount of water.' },
    { kind: 'para', text: 'The definition is worth reading slowly, because every symbol is doing work. A partial molar quantity X̄ᵢ of species i in a mixture is the rate at which an extensive property X changes as you add a little more of i while holding the temperature, the pressure, and the amounts of every other species fixed. It is an intensive state function: it depends on temperature, pressure, and composition, but not on how big the vat is. Add your mole of methanol to 100,000 cm³ of the same mixture instead and the volume still rises by almost exactly 38.8 cm³ — the vat\u2019s size does not matter as long as the composition barely moves.' },
    { kind: 'para', text: 'Why should the contribution be smaller than the pure value? In the vat, each arriving methanol molecule finds water molecules already arranged around it, hydrogen-bonding to its OH group and packing into the open structure of the liquid. The new molecule slots into spaces that pure methanol had to build for itself. The mixture\u2019s volume responds to the addition by less than the pure liquid\u2019s volume — that is the packing story told in one number, 38.8 versus 40.75.' },
    { kind: 'callout', tone: 'insight', title: 'The charged-species honesty note', text: 'A partial molar quantity of an ion is a theoretical bookkeeping concept, because you cannot add a macroscopic amount of, say, Na⁺ alone to a solution without charging it to an enormous voltage. What is measurable is the partial molar volume of the whole salt, NaCl. Section 6 shows how a reference-ion convention untangles the pair.' },
    { kind: 'table', caption: 'Pure molar volume versus partial molar volume at the xB = 0.307 witness', head: ['Species', 'Pure Vm (cm³ mol⁻¹)', 'Partial V̄ in the mixture (cm³ mol⁻¹)', 'The gap'], rows: [['Water', '18.07', '17.74', '−0.33'], ['Methanol', '40.75', '38.76', '−1.99']] },
    { kind: 'para', text: 'The table above is the chapter\u2019s first honest census: both partial molar volumes sit below the pure values at this composition, which is exactly why the mixed volume came out 6.9 cm³ short. But notice the asymmetry — methanol\u2019s shortfall is six times water\u2019s. The two molecules do not share the burden equally, and that asymmetry is not a detail. It is governed by a strict conservation law that section 4 will derive.' },
    { kind: 'para', text: 'A close cousin of the partial molar volume deserves a paragraph of honesty before we go further: the apparent molar volume. If you dissolve n_B moles of solute in n_A moles of solvent and ask “how much volume did the solute SEEM to add, per mole, on top of the pure solvent\u2019s own volume?”, the answer is the apparent molar volume — a ratio of totals rather than a true rate. It is what a single density measurement hands you most easily, and the method of intercepts in section 5 is precisely the machine that converts apparent values into true partial ones. The distinction matters in the exercises: apparent volumes average over the whole composition path you travelled, partial volumes report the local rate at one composition. Every honest density table carries both, and confusing them is the classic first-exam error.' },
    { kind: 'para', text: 'Partial molar quantities form a whole family, one per extensive property, and the family census is worth seeing at once. For any extensive X, X̄ᵢ = (∂X/∂nᵢ) at constant T, p, n_{j≠i} — the definition never changes, only the property wearing it. The partial molar volume is the member you can watch in a graduated cylinder; the partial molar enthalpy H̄ᵢ hides inside mixing calorimetry; the partial molar entropy S̄ᵢ rides on the third-law registers of chapter 1; and the partial molar Gibbs energy is so consequential it carries its own name — the chemical potential, seat 2.2\u2019s whole subject. The family shares one hard honesty rule: for enthalpies and Gibbs energies, only DIFFERENCES between states are measurable, never absolute values, because the zero of energy is arbitrary. Volumes and entropies are kinder — the third law fixes entropy\u2019s zero, and volume\u2019s zero is the empty box.' },
    { kind: 'table', caption: 'The partial-molar family census: one definition, many properties, different measurability', head: ['Property X', 'Partial X̄ᵢ', 'Measured from', 'Absolute value measurable?'], rows: [['Volume V', 'V̄ᵢ', 'densitometry / dilatometry', 'yes'], ['Enthalpy H', 'H̄ᵢ', 'mixing calorimetry', 'no — differences only'], ['Entropy S', 'S̄ᵢ', 'third-law heat-capacity registers', 'yes (S → 0 at 0 K for perfect crystals)'], ['Gibbs energy G', 'μᵢ — the chemical potential', 'vapor pressures, phase and reaction equilibria', 'no — differences only']] },
    { kind: 'para', text: 'One more family property earns a sentence: partial molar quantities respond to temperature just as the properties they serve do. Warm the water–methanol mixture ten degrees and every V̄ shifts a little — the hydrogen-bond packing loosens differently for each component, so water\u2019s and methanol\u2019s partial molar volumes drift on their own curves. This is why the coordinates belong in every quotation: a partial molar volume without its temperature, pressure, and composition is a number torn from its context, and the Gibbs–Duhem equation that section 4 derives is only guaranteed to hold AT fixed T and p. When a data table quotes V̄ values at several temperatures, each column obeys the see-saw independently.' },
    { kind: 'example', title: 'The open-system differential, walked', steps: ['Write the open-binary bookkeeping: $\\mathrm{d}V = \\alpha V\\,\\mathrm{d}T - \\kappa_T V\\,\\mathrm{d}p + \\bar{V}_A\\,\\mathrm{d}n_A + \\bar{V}_B\\,\\mathrm{d}n_B$.', 'Hold T and p fixed: the first two terms die and $\\mathrm{d}V = \\bar{V}_A\\,\\mathrm{d}n_A + \\bar{V}_B\\,\\mathrm{d}n_B$ — the pure matter bookkeeping.', 'Read the coefficients: each V̄ is the answer to its own nudge, exactly as the 38.8 cm³ experiment measured.', 'Audit the variables: an open binary system carries 2 + C = 4 independent dials — T, p, and the two amounts — one more pair than any closed system of chapter 1.'] },
    { kind: 'heading', text: "Euler's Ledger: The Additivity Rule" },
    { kind: 'para', text: 'If partial molar volumes are the right contribution variables, then the mixture\u2019s volume must be the amount-weighted sum of them. This is the additivity rule, and it deserves a derivation, not just an assertion. Imagine pouring pure water and pure methanol continuously into a stirred, thermostatted container at constant volume rates chosen so the composition never changes. Because the composition is constant, so are all the intensive properties — including both partial molar volumes. The volume added per unit time is then V̄A times the moles of A per unit time plus V̄B times the moles of B, and integrating over the whole pour gives V = V̄A·nA + V̄B·nB. The same argument works for any extensive property X, and it is the physical face of Euler\u2019s theorem on homogeneous functions.' },
    { kind: 'example', title: 'The additivity check at xB = 0.307', steps: ['Write the rule: $V = \\bar{V}_A n_A + \\bar{V}_B n_B$ with the pinned partial molar volumes $\\bar{V}_A = 17.74$ and $\\bar{V}_B = 38.76$ cm³ mol⁻¹.', 'Substitute the pinned amounts: $V = 17.74 \\times 5.53 + 38.76 \\times 2.45 = 98.10 + 94.96$ cm³.', 'Sum: $V = 193.06 \\approx 193.1$ cm³ — the measured value from section 1, to within the rounding of the inputs.', 'Check the logic: the measured mixture volume 193.1 cm³ came first, and the partial molar volumes were read off experiments consistent with it. The additivity rule closes the loop; it does not create new information, it packages it.'] },
    { kind: 'para', text: 'The check lands on the measured 193.1 cm³, and Figure A draws the ledger the arithmetic describes. There is a second, quieter lesson inside the example: an open binary system — one whose amounts you may vary — has 2 + C = 4 independent variables (temperature, pressure, and the two amounts). The total differential of the volume in such a system is dV = αV dT − κT V dp + V̄A dnA + V̄B dnB, where α is the thermal expansivity and κT the isothermal compressibility. The first two terms are the closed-system physics of chapter 1\u2019s register; the two new terms are the price of openness, and the partial molar volumes are their coefficients.' },
    { kind: 'figure', caption: 'Figure A — the additivity ledger: each contribution block is the amount times the partial molar volume, and they stack to the measured 193.1 cm³.', svg: fphysG(640, 360, 'The additivity ledger: water block 98.10 cubic centimetres per mole plus methanol block 94.96 cubic centimetres per mole merges to the mixture bar 193.06 cubic centimetres', [
      pgTxt(320, 40, 'V = V̄A·nA + V̄B·nB at xB = 0.307', 15, fpG.ink, 'middle', '700'),
      pgBox(86, 92, 212, 58, fpG.panel, fpG.mid),
      pgTxt(192, 116, 'water contribution', 13, fpG.tealInk),
      pgTxt(192, 138, '17.74 × 5.53 = 98.10 cm³', 14, fpG.ink, 'middle', '700'),
      pgBox(314, 92, 212, 58, fpG.panel2, fpG.sep),
      pgTxt(420, 116, 'methanol contribution', 13, fpG.orange),
      pgTxt(420, 138, '38.76 × 2.45 = 94.96 cm³', 14, fpG.ink, 'middle', '700'),
      pgArrow(192, 160, 250, 224, fpG.mid, 2), pgArrow(420, 160, 362, 224, fpG.amber, 2),
      pgBox(86, 236, 440, 58, fpG.white, fpG.teal),
      pgTxt(306, 260, 'the mixture as measured', 13, fpG.tealInk),
      pgTxt(306, 282, '98.10 + 94.96 = 193.06 ≈ 193.1 cm³', 15, fpG.ink, 'middle', '700'),
      pgTxt(320, 326, 'the 6.9 cm³ missing from 200.0 live inside these reduced contributions', 12.5, fpG.orange),
    ]) },
    { kind: 'heading', text: 'The See-Saw: Gibbs–Duhem' },
    { kind: 'para', text: 'Before the algebra, one paragraph on why the see-saw is PHYSICALLY inevitable rather than algebraically convenient. Picture the mixture at fixed T and p with a membrane that passes only component A: add a little A through it and the volume grows by exactly V\u0304A per mole \u2014 that is the definition. Now picture adding A and B together in the mixture\u2019s own ratio, which is what stirring in \u201cmore of the same mixture\u201d does: the composition cannot change, so no partial molar value can move, and the volume growth per mole of mixture added is xA V\u0304A + xB V\u0304B. The Gibbs\u2013Duhem equation is the consistency statement between these two ways of growing the system \u2014 nudge one component versus grow the whole \u2014 and the cancellation that produces it is the algebra of that physical bookkeeping. The see-saw is not imposed; it is what consistency sounds like in a mixture.' },
    { kind: 'para', text: 'Here is the strict law governing the two partial molar volumes as composition shifts. Differentiate the additivity rule at constant temperature and pressure: dV = V̄A dnA + V̄B dnB + nA dV̄A + nB dV̄B. But the fundamental open-system statement from section 2 says dV = V̄A dnA + V̄B dnB when only the amounts change. Comparing the two expressions forces the leftover terms to vanish: nA dV̄A + nB dV̄B = 0. This is the Gibbs–Duhem equation, and for a binary mixture it says the two partial molar volumes cannot move independently — if one rises, the other must fall, in a ratio fixed by the composition.' },
    { kind: 'para', text: 'Divide by the total moles to get the mole-fraction form, xA dV̄A + xB dV̄B = 0, and rearrange to see the see-saw directly: dV̄A = −(nB/nA) dV̄B. At the working composition xB = 0.307 the ratio nB/nA = 2.45/5.53 = 0.443, so every 0.10 cm³ mol⁻¹ that methanol\u2019s partial molar volume gains as the mixture gets richer in methanol costs water\u2019s partial molar volume 0.044 cm³ mol⁻¹. The heavy side of the see-saw moves less. In a water-rich mixture water\u2019s V̄ is nearly frozen while methanol\u2019s swings; in a methanol-rich mixture the roles reverse.' },
    { kind: 'para', text: 'The see-saw leaves fingerprints in real data. In water–methanol mixtures the partial molar volume of methanol passes through a shallow minimum near xB ≈ 0.09 — attributed to methanol molecules associating into small aggregates in a mostly aqueous environment — and the Gibbs–Duhem equation demands a matching shallow maximum in water\u2019s partial molar volume at the same composition. The maximum in V̄A is far smaller than the minimum in V̄B precisely because nB/nA is small there: the see-saw ratio attenuates the solvent\u2019s response. Figure B draws both curves with the pinned working point marked.' },
    { kind: 'figure', caption: 'Figure B — the Gibbs–Duhem mirror pair: V̄A and V̄B against xB; the methanol minimum near xB ≈ 0.09 mirrors the attenuated water maximum, and the pinned working point sits at 17.74/38.76.', svg: fphysG(640, 420, 'Partial molar volumes of water and methanol plotted against mole fraction with the mirror maxima and minima and the working point marked', [
      pgAxis(90, 340, 580, 340, 'xB', 'V̄ (cm³ mol⁻¹)'),
      pgLine(90, 275, 560, 132, fpG.faint, 1.4, '6 6'),
      pgTxt(568, 128, 'ideal-ish guide', 12, fpG.tealInk, 'end'),
      pgLine(90, 275, 130, 268, fpG.teal, 2.2),
      pgLine(130, 268, 175, 262, fpG.teal, 2.2),
      pgLine(175, 262, 238, 268, fpG.teal, 2.2),
      pgLine(238, 268, 300, 273, fpG.teal, 2.2),
      pgLine(300, 273, 460, 292, fpG.teal, 2.2),
      pgLine(460, 292, 560, 306, fpG.teal, 2.2),
      pgLine(90, 145, 130, 160, fpG.amber, 2.2),
      pgLine(130, 160, 175, 178, fpG.amber, 2.2),
      pgLine(175, 178, 238, 196, fpG.amber, 2.2),
      pgLine(238, 196, 300, 210, fpG.amber, 2.2),
      pgLine(300, 210, 460, 168, fpG.amber, 2.2),
      pgLine(460, 168, 560, 130, fpG.amber, 2.2),
      pgCircle(90, 275, 4.5, fpG.teal), pgCircle(90, 145, 4.5, fpG.amber),
      pgCircle(560, 306, 4.5, fpG.amber),
      pgTxt(96, 292, '18.07', 12, fpG.teal, 'start', '700'),
      pgTxt(556, 122, '40.75', 12, fpG.amber, 'end', '700'),
      pgTxt(96, 138, 'V̄B limiting', 12, fpG.amber, 'start'),
      pgTxt(556, 320, 'V̄A limiting', 12, fpG.teal, 'end'),
      pgCircle(171, 261.5, 5.5, fpG.white, fpG.teal, 2.2),
      pgCircle(171, 179.5, 5.5, fpG.white, fpG.amber, 2.2),
      pgTxt(171, 246, 'max', 12, fpG.teal),
      pgTxt(171, 195, 'min', 12, fpG.amber),
      pgTxt(178, 216, 'xB ≈ 0.09', 12, fpG.ink, 'start'),
      pgLine(280, 273, 280, 210, fpG.sep, 1.4, '4 4'),
      pgCircle(280, 273, 5.5, fpG.white, fpG.teal, 2.2),
      pgCircle(280, 210, 5.5, fpG.white, fpG.amber, 2.2),
      pgTxt(292, 286, 'xB = 0.307', 12, fpG.ink, 'start', '700'),
      pgTxt(292, 199, '17.74 / 38.76', 12, fpG.ink, 'start', '700'),
      pgTxt(320, 386, 'teal = water V̄A · amber = methanol V̄B · the see-saw keeps nA·dV̄A + nB·dV̄B = 0', 12, fpG.tealInk),
    ]) },
    { kind: 'example', title: 'Riding the see-saw', steps: ['State the ratio: $\\mathrm{d}\\bar{V}_A = -(n_B/n_A)\\,\\mathrm{d}\\bar{V}_B$ with $n_B/n_A = 0.443$ at xB = 0.307.', 'Impose a shift: suppose methanol-rich drift raises $\\bar{V}_B$ by $+0.10$ cm³ mol⁻¹.', 'Apply the coupling: $\\mathrm{d}\\bar{V}_A = -0.443 \\times 0.10 = -0.044$ cm³ mol⁻¹.', 'Read the physics: the solvent\u2019s partial molar volume falls by less than half the solute\u2019s rise — the see-saw\u2019s heavy side barely moves.'] },
    { kind: 'heading', text: 'Measuring What You Cannot Weigh: The Method of Intercepts' },
    { kind: 'para', text: 'One experiment-grammar note before the construction: the intercepts method is the moment this chapter stops being about a property and starts being about a TECHNIQUE. Everything before it measured mixtures; the intercepts construction extracts from those measurements a quantity no single measurement contains. That two-step pattern \u2014 measure the extensive response, differentiate it graphically or numerically \u2014 is how every partial molar quantity is born, and the graphical route survives because a tangent drawn through honestly scattered data carries its own error bars: a wide spread of V/n readings near the working composition makes the tangent wobble and the intercepts uncertain, and an honest report says so.' },
    { kind: 'para', text: 'One experiment-grammar note before the construction: the intercepts method is the moment this chapter stops being about a property and starts being about a TECHNIQUE. Everything before it measured mixtures; the intercepts construction extracts from those measurements a quantity no single measurement contains. That two-step pattern \u2014 measure the extensive response, differentiate it graphically or numerically \u2014 is how every partial molar quantity is born, and the graphical route survives because a tangent drawn through honestly scattered data carries its own error bars: a wide spread of V/n readings near the working composition makes the tangent wobble and the intercepts uncertain, and an honest report says so.' },
    { kind: 'para', text: 'You cannot weigh a partial molar volume directly; you extract it from density measurements by a graphical construction every physical chemistry course uses. Measure the volume per total mole, V/n, at many compositions. For a binary this mean molar volume is V/n = V̄A + (V̄B − V̄A)·xB, a function of xB alone. Now draw the tangent to the V/n curve at the composition of interest. The tangent\u2019s intercepts — its values at xB = 0 and xB = 1 — are the two partial molar volumes at that composition. The construction works because the tangent\u2019s slope is exactly V̄B − V̄A (the Gibbs–Duhem equation cancels the composition-derivatives of V̄A and V̄B in the differentiation) and its value at the point of tangency is the mixture\u2019s own V/n.' },
    { kind: 'para', text: 'At the working point the arithmetic is pinned. The mean molar volume is V/n = 193.06/7.98 = 24.19 cm³ mol⁻¹ at xB = 0.307, and the tangent there has slope V̄B − V̄A = 38.8 − 17.7 = 21.1 cm³ mol⁻¹. Extrapolating that slope back to xB = 0 lands on 17.7 — water\u2019s partial molar volume — and forward to xB = 1 lands on 38.8 — methanol\u2019s. Figure C draws the whole construction: the ideal-additivity straight line for reference, the measured curve sagging below it, and the tangent delivering both intercepts.' },
    { kind: 'figure', caption: 'Figure C — the method of intercepts: the tangent to V/n at xB = 0.307 intercepts 17.7 at xB = 0 and 38.8 at xB = 1; slope 21.1 cm³ mol⁻¹.', svg: fphysG(640, 420, 'Mean molar volume versus mole fraction with the tangent at 0.307 intercepting the two partial molar volumes', [
      pgAxis(90, 340, 580, 340, 'xB', 'V/n (cm³ mol⁻¹)'),
      pgLine(90, 275, 560, 130, fpG.faint, 1.6, '6 6'),
      pgTxt(500, 122, 'pure-additivity line', 12, fpG.tealInk, 'middle'),
      pgLine(90, 274, 150, 262, fpG.teal, 2.4),
      pgLine(150, 262, 224, 252, fpG.teal, 2.4),
      pgLine(224, 252, 264, 250, fpG.teal, 2.4),
      pgLine(264, 250, 340, 246, fpG.teal, 2.4),
      pgLine(340, 246, 460, 210, fpG.teal, 2.4),
      pgLine(460, 210, 560, 130, fpG.teal, 2.4),
      pgLine(90, 276, 560, 135, fpG.orange, 2),
      pgCircle(264, 250, 6, fpG.white, fpG.orange, 2.6),
      pgTxt(278, 240, 'xB = 0.307', 12.5, fpG.ink, 'start', '700'),
      pgTxt(278, 256, 'V/n = 24.19', 12, fpG.ink, 'start'),
      pgLine(90, 279, 130, 279, fpG.sep, 1.4, '4 4'),
      pgTxt(96, 296, '17.7', 12, fpG.orange, 'start', '700'),
      pgLine(556, 137, 560, 137, fpG.sep, 1.4, '4 4'),
      pgTxt(552, 154, '38.8', 12, fpG.orange, 'end', '700'),
      pgTxt(96, 262, '18.07', 12, fpG.teal, 'start', '700'),
      pgTxt(552, 118, '40.75', 12, fpG.teal, 'end', '700'),
      pgTxt(330, 300, 'tangent slope = V̄B − V̄A = 21.1', 12.5, fpG.orange),
      pgTxt(320, 386, 'the sag below the dashed line is the contraction; the tangent recovers both V̄ values', 12, fpG.tealInk),
    ]) },
    { kind: 'example', title: 'The bartender census, computed', steps: ['Convert masses to unmixed volumes: $50.0$ g water at $0.99799$ g mL⁻¹ gives $50.10$ mL; $50.0$ g ethanol at $0.78808$ gives $63.45$ mL; the unmixed sum is $113.55$ mL.', 'Convert the mixture: $100.0$ g of the 50 wt% blend at $0.91778$ g mL⁻¹ occupies $108.95$ mL.', 'The contraction is $113.55 - 108.95 = 4.59$ mL, which is $4.0$ percent of the unmixed volume.', 'Point the finger: molar volumes are not additive; only the partial molar volumes are. The 4.59 mL is the excess volume made visible.'] },
    { kind: 'para', text: 'The example above uses the same density register as the table in section 1, and it is the register the exercises will mine. Notice what the computation achieves: from three density numbers alone you have extracted a real excess volume, the macroscopic shadow of the partial molar volumes. The intercept construction is how that shadow gets converted into actual V̄ values for each component.' },
    { kind: 'para', text: 'The method has a distinguished pedigree. The Gibbs–Duhem equation carries Pierre Duhem\u2019s name because his 1886 thesis chapter systematized what Gibbs\u2019s 1876–1878 memoir had embedded in its algebra — the single conservation relation among the intensive variables of any mixture. The intercepts construction was the working tool of the classical density registers, the hand-plot era when physical chemists drew tangents by eye on graph paper and read partial molar volumes off the margins. What the plots gave them then, machine-read density tables give you now; the geometry — tangent, slope V̄B − V̄A, two intercepts — has not changed in a century, which is itself a lesson in how well-built the register is.' },
    { kind: 'para', text: 'The construction also deserves its epistemology stated plainly. A partial molar volume is a RESPONSE FUNCTION — the volume\u2019s answer to a small nudge in amount — and response functions are what thermodynamics can actually certify. You never measure “the volume contribution of one methanol molecule” directly; you measure how a macroscopic reservoir answers, and the derivative grammar of section 2 is the honest bridge between the two scales. The same architecture returns all through physical chemistry: heat capacities are energy\u2019s answer to a temperature nudge, compressibilities volume\u2019s answer to a pressure nudge, and the chemical potential\u2019s composition-response is where reactions live. Intercepts is your first full workout with that architecture, which is why the examination register loves it.' },
    { kind: 'callout', tone: 'warn', title: 'Extrapolation honesty at the ends', text: 'The tangent at a working point is trustworthy across the composition range where the underlying data actually sit. Near xB = 0 or xB = 1 the curves bend sharply and intercepts drawn from sparse data can miss; a tangent pinned by three measured densities at mid-compositions is honest, one pinned by a single density and a wish is not. State your data range whenever you quote an intercept.' },
    { kind: 'para', text: 'Where does the register earn its keep outside examinations? Everywhere density must be predicted for a mixture at a new composition. Brewers and distillers convert density readings into alcohol tables through exactly this machinery; formulators of mixed solvents predict contraction before they pour; oceanographers carry partial molar volumes of salts to read seawater density with depth. In every case the logic is the one you now own: pure volumes refuse to add, partial volumes at the working composition do not.' },
    { kind: 'para', text: 'A worked reading makes the industrial register concrete. A digital density meter dips into a water–ethanol blend at 22 °C and returns 0.91778 g mL⁻¹ — the bartender table’s 50 wt% row. The meter does not know anything about partial molar volumes; it reports one number. But sit that number inside the census you already own — 50.10 mL of water and 63.45 mL of ethanol would fill 113.55 mL unmixed, while the same 100 g blended occupies 108.95 mL — and the meter reading converts directly into an excess volume of −4.6 mL per hundred grams, the signature of the packing you have been auditing all lesson. One measurement plus the register equals the molecular story.' },
    { kind: 'para', text: 'The comparison with the pure register also deserves its honest accounting, because the two “expectations” differ. The unmixed sum (113.55 mL) asks what the liquids occupied before meeting; the pure-register additivity estimate (113.60 mL) asks what the same moles would occupy as pure liquids at 25 °C molar volumes — 18.07 × 2.775 + 58.46 × 1.085. The two registers agree to within half a millilitre here because the density table’s pure volumes and the molar-volume register nearly coincide for water–ethanol; in other systems they drift apart, and the honest practice is to name WHICH expectation you are comparing against. The excess volume is defined against the pure-register sum; the bartender’s missing millilitres are defined against the unmixed sum. Both are real; only the names keep them honest.' },
    { kind: 'callout', tone: 'insight', title: 'Response functions all the way down', text: 'The partial molar volume is your first member of the response-function family: heat capacity answers a temperature nudge, compressibility a pressure nudge, permittivity a field nudge, and V̄ an amount nudge. Every one is a derivative, every one is measurable from small changes, and every one connects a molecular story to a macroscopic dial. The examiners’ love of intercepts is really a love of the architecture.' },
    { kind: 'callout', tone: 'exam', title: 'The examination register', text: 'Examiners love three moves from this section: computing a mole fraction from volumes and pure molar volumes; applying the additivity rule with given partial molar volumes; and stating the intercepts construction in words. A fourth, the Gibbs–Duhem coupling ratio nB/nA, is the quiet favorite of multiple-choice papers — practice it until the sign (negative coupling) is reflex.' },
    { kind: 'heading', text: 'The Strange Cases: Negative Volumes and Conventional Ions' },
    { kind: 'para', text: 'The negative-V\u0304 register has a concentration biography worth reading. Magnesium sulfate\u2019s partial molar volume is negative only in the dilute regime \u2014 below about 0.07 mol kg\u207b\u00b9 \u2014 and it climbs toward positive values as the solution concentrates. The reason is competition: at low molality every ion commands a large electrostriction shell and the confiscation dominates; at higher molality the shells begin to overlap and share territory, ion\u2013ion packing contributes positively, and the sum turns around. The lesson generalizes: partial molar quantities are composition-bound not as a formality but because the molecular bookkeeping itself changes character with concentration. A single number never tells a whole composition range; the ladder of numbers does.' },
    { kind: 'para', text: 'A partial molar volume can be negative. Magnesium sulfate, in aqueous solutions more dilute than about 0.07 mol per kilogram of water, has V̄ below zero: drop a small amount of the crystalline salt into water at constant temperature and the liquid level falls. The water molecules around each Mg²⁺ and SO₄²⁻ ion are pulled into electrostriction shells so compact that they occupy less space than they did in the bulk liquid. The ions do not bring volume; they confiscate it. Every number in this paragraph is pinned in the chapter\u2019s register, and none of it is exotic — it is routine electrochemistry-adjacent data measured a century ago and still taught for exactly this shock value.' },
    { kind: 'para', text: 'The limiting value at infinite dilution deserves its own sentences, because it is the register where the strange cases live most vividly. As xB approaches zero in a dilute solution, V̄B approaches a definite limiting value, written V̄B∞ in the standard register — the volume change per mole when one more molecule of B arrives in an ocean of pure A, each solute molecule surrounded only by solvent. That limiting number is the solute\u2019s true calling card in this solvent: for MgSO₄ it is negative (the electrostriction at its strongest, no counteracting solute\u2013solute packing), for ordinary nonelectrolytes it is positive and modest. The limiting register is also where the ionic conventions of this section are anchored — every conventional ionic volume in the ladder below is quoted at infinite dilution, V̄∞, because only there is the ionic atmosphere\u2019s contribution definable and reproducible.' },
    { kind: 'para', text: 'Ions force a second concession. Because a single ion cannot be added alone (the charged-species note in section 2), individual ionic partial molar volumes are not measurable. What is measurable is the salt\u2019s: V̄(HCl) at infinite dilution is 17.82 cm³ mol⁻¹ and V̄(NaCl) at infinite dilution is 16.61 cm³ mol⁻¹. To split these into ionic pieces the convention sets the reference ion, aqueous H⁺, at exactly zero. Then V̄(Cl⁻) inherits HCl\u2019s whole value, 17.82, and sodium\u2019s follows by subtraction: V̄(Na⁺) = 16.61 − 17.82 = −1.21 cm³ mol⁻¹. These are conventional volumes — bookkeeping choices, not physical claims about lone ions — and the word conventional in the caption of Figure D is doing real work.' },
    { kind: 'figure', caption: 'Figure D — the conventional ionic ladder with the H⁺ reference at zero: Cl⁻ inherits 17.82 cm³ mol⁻¹ from HCl and Na⁺ lands at −1.21 cm³ mol⁻¹ by subtraction.', svg: fphysG(640, 360, 'Conventional partial molar volumes of ions as a ladder around a zero reference axis with badges', [
      pgTxt(320, 36, 'conventional V̄∞ (cm³ mol⁻¹), H⁺ ≡ 0', 14, fpG.ink, 'middle', '700'),
      pgLine(320, 300, 330, 90, fpG.ink, 1.6),
      pgArrow(330, 90, 330, 78, fpG.ink, 1.6),
      pgTxt(330, 66, 'zero reference', 12, fpG.ink),
      pgBox(336, 200, 170, 44, fpG.panel, fpG.teal),
      pgTxt(421, 226, 'Cl⁻: 17.82', 14, fpG.tealInk, 'middle', '700'),
      pgBox(148, 236, 172, 40, fpG.panel2, fpG.orange),
      pgTxt(234, 260, 'Na⁺: −1.21', 14, fpG.orange, 'middle', '700'),
      pgCircle(330, 300, 10.5, fpG.white, fpG.green, 2.5),
      pgTxt(330, 304, '0', 12, fpG.green, 'middle', '700'),
      pgCircle(330, 222, 10.5, fpG.white, fpG.teal, 2.5),
      pgTxt(330, 226, '1', 12, fpG.teal, 'middle', '700'),
      pgCircle(330, 256, 10.5, fpG.white, fpG.orange, 2.5),
      pgTxt(330, 260, '2', 12, fpG.orange, 'middle', '700'),
      pgTxt(421, 188, 'inherited whole from V̄(HCl)∞ = 17.82', 12, fpG.tealInk),
      pgTxt(234, 288, '16.61 − 17.82 = −1.21', 12, fpG.orange),
      pgTxt(320, 336, 'the values are conventions relative to H⁺ = 0, not measurements of lone ions', 12, fpG.tealInk),
    ]) },
    { kind: 'para', text: 'The ladder composes, and the composition check is the best part of the story: because the convention merely SPLIT a measurable salt value into two conventional pieces, any salt\u2019s value must be the sum of its ions\u2019 conventional ones. Check it: V̄(Na⁺)∞ + V̄(Cl⁻)∞ = −1.21 + 17.82 = 16.61 cm³ mol⁻¹ — exactly the measured V̄(NaCl)∞. The bookkeeping closes on itself, which is the signature of a well-chosen convention: the zero of H⁺ is arbitrary, but every difference built on it is real, reproducible, and additive. Swap the reference ion (K⁺ = 0, say) and every ionic value shifts by a constant while every salt value stands unchanged — the physics never moved, only the ledger\u2019s zero line.' },
    { kind: 'callout', tone: 'historical', title: 'Euler, Gibbs and the honest ledger', text: 'The additivity rule is Euler\u2019s theorem on homogeneous functions wearing a lab coat, and the Gibbs–Duhem equation comes from the same 1876–1878 Connecticut Academy memoir in which J. Willard Gibbs named the chemical potential — seat 2.2\u2019s subject. Gibbs proved that in any mixture the intensive properties carry one conserved relation among their changes. For volumes the relation is nA dV̄A + nB dV̄B = 0; for Gibbs energies it will read nA dμA + nB dμB = 0. One theorem, many dresses.' },
    { kind: 'callout', tone: 'warn', title: 'Do not average the volumes', text: 'The most common examination error is mixing the two registers: using pure molar volumes inside the additivity rule, or averaging partial molar volumes across compositions. Partial molar volumes belong to a specific temperature, pressure, and composition. Quote them with their coordinates or not at all.' },
    { kind: 'para', text: 'One more habit to carry into the rest of the chapter: whenever you meet an extensive property in a mixture, ask which variable is doing the contributing. Volume gave us the visible case. The Gibbs energy G gives the consequential one, because its partial molar quantity — the chemical potential — decides which way every spontaneous transfer goes. That is the next lesson\u2019s business, and the partial-molar grammar you built here is exactly its prerequisite.' },
    { kind: 'para', text: 'And a final piece of honest humility before the check-yourself: everything this lesson built rests on the mixture staying a SINGLE PHASE. Partial molar quantities are defined for homogeneous mixtures; the moment a second phase appears — oil separating from water, a salt crystallizing out, a gas bubbling off — the derivative (∂X/∂nᵢ) becomes phase-dependent and the single V̄ register no longer describes the system. The phase rule of seat 2.4 is the instrument that counts what happens next. The two lessons are not merely sequential; they are the same physical situation before and after the phase boundary is crossed.' },
    { kind: 'para', text: 'The humility extends one honest step further: everything here is measured at equilibrium, on mixtures that have finished moving. A freshly poured splash of water into spirit is NOT yet the registered mixture \u2014 diffusion is still running, the composition is a function of position, and the partial molar volumes apply only once the stirring has done its work. The same patience the bartender shows between pour and sip is, thermodynamically, the time the system needs to reach the state whose ledger this lesson keeps. Fast processes have their own registers; equilibrium registers are the finish line they run toward.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The partial molar volume V̄B of methanol in a mixture is best described as which of the following?',
        options: ['The volume of one mole of pure methanol measured alone at the same temperature and pressure', 'The rate of change of the mixture\u2019s volume with the amount of methanol added, at constant T, p, and amount of water', 'The total volume of the mixture divided by the total moles of both components', 'The extra volume appearing when methanol and water react chemically'],
        answer: 1,
        explain: 'The definition is a derivative: V̄B = (∂V/∂nB) at constant T, p, nA. Option 1 is the pure molar volume (40.75, not 38.8 at xB = 0.307); option 3 is the mean molar volume V/n used in the intercepts method; option 4 invents a reaction that does not happen.' },
      { q: 'At xB = 0.307 the pinned partial molar volumes are V̄A = 17.74 and V̄B = 38.76 cm³ mol⁻¹. What is the mixture\u2019s volume for 5.53 mol water and 2.45 mol methanol?',
        options: ['V = 17.74 × 5.53 + 38.76 × 2.45 = 193.06 ≈ 193.1 cm³', 'V = 18.07 × 5.53 + 40.75 × 2.45 = 199.83 cm³, the pure-value sum', 'V = (5.53 + 2.45) × 18.07 = 144.2 cm³', 'V cannot be computed without measuring this exact sample'],
        answer: 0,
        explain: 'The additivity rule uses partial molar volumes at the mixture\u2019s own composition: 98.10 + 94.96 = 193.06 cm³. Option 2 uses pure molar volumes and overshoots by 6.7 cm³; option 3 multiplies by water\u2019s molar volume only; option 4 denies the rule that section 3 derived.' },
      { q: 'The Gibbs–Duhem equation nA dV̄A + nB dV̄B = 0 at constant T and p implies that, if methanol\u2019s partial molar volume rises as the mixture becomes methanol-richer, then water\u2019s must —',
        options: ['rise by the same absolute amount', 'stay exactly constant, whatever the composition', 'fall, by a factor of nB/nA per unit of methanol\u2019s rise', 'fall by exactly one cm³ mol⁻¹ for every rise, regardless of composition'],
        answer: 2,
        explain: 'Rearranged, dV̄A = −(nB/nA) dV̄B: the coupling is negative and weighted by the mole ratio (0.443 at xB = 0.307). Options 1 and 4 ignore the weighting; option 2 contradicts the constraint.' },
      { q: 'To extract V̄A and V̄B at a chosen composition from density data, you plot V/n versus xB and then take —',
        options: ['the area under the curve between two compositions', 'the curvature of the plot at that composition', 'the value of V/n at xB = 0.5', 'the intercepts of the tangent to the curve at that composition'],
        answer: 3,
        explain: 'The tangent at the composition of interest intercepts V̄A at xB = 0 and V̄B at xB = 1 — the method of intercepts. The slope carries V̄B − V̄A (21.1 at the working point); area and curvature are not part of the construction.' },
      { q: 'Which of these is the honest example of a negative partial molar volume?',
        options: ['Pure liquid water cooling from 25 °C to 4 °C', 'Methanol in a 1:1 water–methanol mixture by volume', 'Any ion measured alone in aqueous solution', 'Magnesium sulfate in water below about 0.07 mol kg⁻¹, where dissolving the salt contracts the liquid'],
        answer: 3,
        explain: 'MgSO₄\u2019s electrostriction shells pack water more tightly than bulk water sits, so V̄ < 0 at low molality. Option 1 is a pure-substance molar-volume anomaly, not a partial molar one; option 2 is pinned positive (38.76); option 3 is unmeasurable, not negative.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Mix 200 cm³ of water with 100 cm³ of methanol at 25 °C, using the pure molar volumes 18.07 and 40.75 cm³ mol⁻¹. Compute the mole numbers and the mole fraction of methanol.',
          solution: ['Split: $n_A = 200/18.07 = 11.07$ mol of water; $n_B = 100/40.75 = 2.45$ mol of methanol.', 'Now, $n_{total} = 11.07 + 2.45 = 13.52$ mol.', 'Hence, $x_B = 2.45/13.52 = 0.1815$.'],
          answer: 'nA = 11.07 mol, nB = 2.45 mol, xB = 0.1815' },
        { q: 'Using the 22 °C density register (water 0.99799 g mL⁻¹, ethanol 0.78808 g mL⁻¹), convert 50 mL of each pure liquid into grams, then into the unmixed total volume.',
          solution: ['Split: water\u2019s mass is $50 \\times 0.99799 = 49.90$ g; ethanol\u2019s is $50 \\times 0.78808 = 39.40$ g.', 'Take: the unmixed volumes are the two measures themselves, $50.10 + 63.45$ mL when converted back through the densities.', 'So, the unmixed total is $113.55$ mL for 100 g of matter split 50/50.'],
          answer: '49.90 g water and 39.40 g ethanol; unmixed volume 113.55 mL' },
      ] },
      { level: 'L3', questions: [
        { q: 'At xB = 0.307 the partial molar volumes are V̄A = 17.74 and V̄B = 38.76 cm³ mol⁻¹. Verify that the additivity rule reproduces the measured 193.1 cm³ for the 100 + 100 cm³ mixture.',
          solution: ['Split: $V = \\bar{V}_A n_A + \\bar{V}_B n_B$ with $n_A = 5.53$ and $n_B = 2.45$ mol.', 'Take: $17.74 \\times 5.53 = 98.10$ cm³ and $38.76 \\times 2.45 = 94.96$ cm³.', 'So, $V = 98.10 + 94.96 = 193.06 \\approx 193.1$ cm³ — the measurement, to rounding.', 'Check: the pure-value sum would have been 199.83 cm³; the 6.7 cm³ shortfall is the contraction the partials encode.'],
          answer: 'V = 193.06 ≈ 193.1 cm³, reproducing the measured mixture volume' },
        { q: 'At the working composition the see-saw ratio is nB/nA = 0.443. If a composition drift raises V̄B by +0.10 cm³ mol⁻¹, what happens to V̄A?',
          solution: ['State: Gibbs–Duhem gives $\\mathrm{d}\\bar{V}_A = -(n_B/n_A)\\,\\mathrm{d}\\bar{V}_B$.', 'Substitute: $\\mathrm{d}\\bar{V}_A = -0.443 \\times 0.10 = -0.044$ cm³ mol⁻¹.', 'Hence, water\u2019s partial molar volume falls by 0.044 cm³ mol⁻¹ — less than half of methanol\u2019s rise, because water holds the heavy side of the see-saw.'],
          answer: 'dV̄A = −0.044 cm³ mol⁻¹ (a fall, weighted by 0.443)' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full bartender census: 50.0 g of water and 50.0 g of ethanol are mixed at 22 °C (densities 0.99799, 0.78808, and 0.91778 g mL⁻¹ for the 50 wt% blend). Compute the unmixed volume, the actual mixture volume, the contraction, and then compare against the pure-register additivity estimate using pure molar volumes 18.07 (water) and 58.46 cm³ mol⁻¹ (ethanol, from 46.068/0.78808).',
          solution: ['Split: unmixed volumes are $50/0.99799 = 50.10$ mL and $50/0.78808 = 63.45$ mL, summing to $113.55$ mL.', 'Take: the mixture\u2019s 100 g at $0.91778$ occupy $108.95$ mL, so the true contraction is $113.55 - 108.95 = 4.59$ mL (4.0 percent).', 'Now, the pure register: $n_{water} = 50/18.015 = 2.775$ mol and $n_{ethanol} = 50/46.068 = 1.085$ mol; the ideal-additivity estimate is $18.07 \\times 2.775 + 58.46 \\times 1.085 = 50.15 + 63.45 = 113.60$ mL.', 'Hence, the excess volume against the pure register is $108.95 - 113.60 = -4.65 \\approx -4.6$ mL: even the pure-register sum over-predicts by 4.6 mL, and only partial molar volumes close the books.'],
          answer: 'unmixed 113.55 mL, actual 108.95 mL, contraction 4.59 mL, excess volume −4.6 mL on the pure register',
          figures: [{ caption: 'The bartender census: the unmixed 113.55 mL bar against the actual 108.95 mL bar, the 4.59 mL gap shaded — the excess volume made visible.', svg: fphysG(640, 300, 'Two bars comparing unmixed volume 113.55 millilitres with mixture volume 108.95 millilitres, gap shaded', [
            pgTxt(320, 36, '50 g + 50 g at 22 °C: unmixed vs mixed', 14, fpG.ink, 'middle', '700'),
            pgLine(90, 250, 560, 250, fpG.ink, 1.6),
            pgBox(150, 90, 130, 160, fpG.panel, fpG.teal),
            pgTxt(215, 80, 'unmixed 113.55 mL', 12.5, fpG.tealInk, 'middle', '700'),
            pgBox(330, 106, 130, 144, fpG.panel2, fpG.orange),
            pgTxt(395, 96, 'mixed 108.95 mL', 12.5, fpG.orange, 'middle', '700'),
            pgBox(330, 62, 130, 44, fpG.white, fpG.sep),
            pgTxt(395, 56, '4.59 mL never appears', 12, fpG.orange, 'middle'),
            pgTxt(215, 268, '50.10 + 63.45', 12, fpG.tealInk),
            pgTxt(395, 268, '100 g at 0.91778', 12, fpG.orange),
            pgTxt(320, 292, '4.0 percent of the unmixed volume is excess volume', 12, fpG.tealInk),
          ]) }] },
        { q: 'The ionic ladder: given V̄(HCl) at infinite dilution = 17.82 cm³ mol⁻¹ and V̄(NaCl) at infinite dilution = 16.61 cm³ mol⁻¹, and the convention V̄(H⁺) = 0, derive V̄(Cl⁻) and V̄(Na⁺), then explain in two sentences why these are called conventional volumes.',
          solution: ['Split: $\\bar{V}(HCl)_{\\infty} = \\bar{V}(H^+)_{\\infty} + \\bar{V}(Cl^-)_{\\infty}$ with $\\bar{V}(H^+)_{\\infty} = 0$ by convention.', 'Take: $\\bar{V}(Cl^-)_{\\infty} = 17.82 - 0 = 17.82$ cm³ mol⁻¹.', 'Now, $\\bar{V}(Na^+)_{\\infty} = \\bar{V}(NaCl)_{\\infty} - \\bar{V}(Cl^-)_{\\infty} = 16.61 - 17.82 = -1.21$ cm³ mol⁻¹.', 'Hence, the labels are conventions because single ions cannot be added alone (the charged-species constraint); the zero of the scale is a chosen reference, not a measurement, so every ionic value moves if the reference moves.'],
          answer: 'V̄(Cl⁻)∞ = 17.82 and V̄(Na⁺)∞ = −1.21 cm³ mol⁻¹, both conventional relative to H⁺ = 0',
          figures: [{ caption: 'The ladder recomputed: from H⁺ = 0 the chloride rung lands at 17.82 and the sodium rung at −1.21 cm³ mol⁻¹.', svg: fphysG(640, 280, 'Ionic ladder recomputation from the H plus reference through chloride to sodium', [
            pgTxt(320, 36, 'the subtraction chain', 14, fpG.ink, 'middle', '700'),
            pgBox(120, 80, 160, 52, fpG.white, fpG.green),
            pgTxt(200, 100, 'H⁺ ≡ 0 (chosen)', 13, fpG.green, 'middle', '700'),
            pgBox(340, 80, 180, 52, fpG.panel, fpG.teal),
            pgTxt(430, 100, 'HCl: 17.82', 13, fpG.tealInk, 'middle', '700'),
            pgArrow(282, 106, 336, 106, fpG.mid, 2),
            pgTxt(310, 92, 'minus 0', 12, fpG.ink),
            pgBox(340, 180, 180, 52, fpG.white, fpG.orange),
            pgTxt(430, 200, 'NaCl: 16.61', 13, fpG.orange, 'middle', '700'),
            pgArrow(430, 134, 430, 176, fpG.teal, 2),
            pgTxt(452, 158, 'minus 17.82', 12, fpG.tealInk, 'start'),
            pgTxt(430, 252, 'Na⁺ = −1.21', 13.5, fpG.orange, 'middle', '700'),
            pgTxt(320, 274, 'every ionic V̄ is a bookkeeping choice relative to H⁺ = 0', 12, fpG.tealInk),
          ]) }] },
      ] },
    ] },
  ],
}

export const lessonFphys202: Lesson = {
  id: 'pchem-chemical-potential',
  number: '2.2',
  title: 'The Chemical Potential',
  concepts: ['chemical potential', 'escaping tendency', 'fundamental equation of thermodynamics', 'ideal gas chemical potential', 'phase equilibrium condition', 'Gibbs–Duhem equation', 'intensity factor'],
  objectives: [
    'Define the chemical potential μᵢ as the partial molar Gibbs energy and justify its nickname, the escaping tendency.',
    'Extend the fundamental equation to open systems: dG = V dp − S dT + Σ μᵢ dnᵢ.',
    'Derive μ = μ° + RT ln(p/p°) for an ideal gas and compute μ-differences at pinned pressures.',
    'State the phase-equilibrium condition μ(α) = μ(β) and use it to predict the direction of transfer.',
    'Apply the Gibbs–Duhem see-saw Σ nᵢ dμᵢ = 0 to relate composition changes of the μ values.',
  ],
  prerequisites: ['pchem-partial-molar-quantities', 'pchem-the-gibbs-engine'],
  sources: ['devoe-thermodynamics-chemistry', 'atkins-physical-chemistry'],
  blocks: [
    { kind: 'heading', text: 'The Property That Drives Transfer' },
    { kind: 'para', text: 'Water falls downhill. Charge flows from high voltage to low. Gas rushes from high pressure into a vacuum. Every one of these is the same event wearing a different costume: a system sheds something intense — height, potential, pressure — by moving the extensive thing that carries it. Chemistry needed a name for the intensity that drives matter itself from place to place, and J. Willard Gibbs supplied it in the 1870s: the chemical potential, written μ. When water evaporates from a damp surface into dry air, when a solute diffuses across a membrane, when ice melts in your hand, matter is falling down a gradient of μ just as surely as the waterfall in the picture below is falling down a gradient of height.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-2-2-waterfall.webp', alt: 'A waterfall pouring from a high rocky ledge into a lower pool, the drop in height mirroring the drop in chemical potential that drives every spontaneous transfer of matter', caption: 'Water falls downhill; every spontaneous transfer in chemistry falls down its chemical-potential gradient.' },
    { kind: 'para', text: 'The formal definition reuses seat 2.1\u2019s grammar with the Gibbs energy in the starring role. The chemical potential of species i in a mixture is μᵢ = (∂G/∂nᵢ) at constant temperature, pressure, and amounts of all other species — the partial molar Gibbs energy, exactly the X̄ᵢ construction of the previous lesson with X = G. It is an intensive state function with units of energy per mole, and because it measures the Gibbs-energy price of adding one more mole of i to a phase, it also measures how badly that phase wants to be rid of one: the escaping tendency. A species escapes from where μ is high toward where μ is low, and equilibrium is the state in which every escape tendency has been satisfied.' },
    { kind: 'callout', tone: 'insight', title: 'Why G and not U or H', text: 'Chapter 1 chose G as the spontaneity bookkeeper at constant T and p — the conditions where chemistry actually happens, in open beakers on a bench at room temperature. Since μ is the partial molar G, it inherits that jurisdiction: μ differences decide direction precisely where experiments live. The partial molar U or H would drive nothing measurable, and seat 2.1\u2019s honesty note applies doubly — absolute partial molar Gibbs energies are not experimentally accessible, only their differences and their composition-dependence are.' },
    { kind: 'heading', text: 'Growing the Fundamental Equation' },
    { kind: 'para', text: 'Chapter 1\u2019s closed-system bookkeeping reads dG = V dp − S dT for a pure phase — two terms, one for squeezing the box, one for warming it. Open the box. If the system can exchange matter, its Gibbs energy must respond to every change in amount as well, and the coefficient of each dnᵢ is, by definition, that species\u2019 chemical potential. The open-system fundamental equation is therefore dG = V dp − S dT + Σ μᵢ dnᵢ. The same construction runs through the whole family: dU = T dS − p dV + Σ μᵢ dnᵢ, and each Legendre-rotated potential picks up the identical matter terms. Thermodynamics did not change; it simply learned to count molecules.' },
    { kind: 'para', text: 'Figure A draws the growth. Nothing in the closed-system terms was altered — V dp − S dT still carries the pressure and temperature bookkeeping — the equation merely gained one coefficient per mobile species. This is why the chemical potential is called an intensity factor sitting beside a capacity factor: dnᵢ is an amount (capacity), μᵢ is a rate per amount (intensity), and their product is an energy, the only currency thermodynamics spends. You met the same pairing in seat 2.1 — V̄ᵢ was the intensity factor for volume, with dnᵢ as its capacity.' },
    { kind: 'figure', caption: 'Figure A — the fundamental equation grows one term per mobile species; the closed-system box keeps its shape and the open system adds Σ μᵢ dnᵢ.', svg: fphysH(640, 380, 'The fundamental equation growing from the closed system form to the open system form with the chemical potential sum highlighted', [
      phTxt(320, 40, 'the fundamental equation, opened', 15, fpH.ink, 'middle', '700'),
      phBox(120, 96, 400, 72, fpH.white, fpH.teal),
      phTxt(320, 126, 'closed system', 13, fpH.tealInk),
      phTxt(320, 150, 'dG = V dp − S dT', 16, fpH.ink, 'middle', '700'),
      phArrow(320, 176, 320, 224, fpH.mid, 2),
      phTxt(336, 200, 'let matter in', 12.5, fpH.mid, 'start'),
      phBox(120, 232, 400, 84, fpH.panel, fpH.amber),
      phTxt(320, 260, 'open system', 13, fpH.orange),
      phTxt(320, 288, 'dG = V dp − S dT + Σ μᵢ dnᵢ', 16, fpH.ink, 'middle', '700'),
      phTxt(320, 340, 'μᵢ = (∂G/∂nᵢ) — one intensity factor per mobile species', 13, fpH.tealInk),
      phTxt(320, 362, 'the new terms are the matter bookkeeping; the old terms are untouched', 12, fpH.orange),
    ]) },
    { kind: 'para', text: 'For a pure substance the sum has one term and the partial molar quantity collapses onto the molar one: μ = G_m, the molar Gibbs energy. Its total differential then reads dμ = −S_m dT + V_m dp, which is the workhorse of seat 2.4 — the phase rule\u2019s Clapeyron slope falls out of it in three lines. Hold temperature fixed and the temperature term dies: dμ = V_m dp. That single line is the entire derivation path for the ideal-gas law of μ in the next section, so it is worth memorizing in words: at constant T, the chemical potential responds to pressure exactly as the molar volume instructs.' },
    { kind: 'para', text: 'The same growth runs through the whole Legendre family, and writing it out once is worth the ink. The energy bookkeeping of chapter 1 came in four dresses — U, H, A and G — each rotated toward a different pair of natural variables. Open each one and the same matter terms appear: dU = T dS − p dV + Σ μᵢ dnᵢ, dH = T dS + V dp + Σ μᵢ dnᵢ, dA = −S dT − p dV + Σ μᵢ dnᵢ, and dG as above. The μᵢ dnᵢ block is invariant under every rotation because rotations only re-dress the T and p bookkeeping, never the matter bookkeeping. That invariance is the deep reason one symbol, μ, serves every register of the chapter: it is the unique intensity factor that pairs with amount, whatever dress the rest of the equation wears.' },
    { kind: 'table', caption: 'The intensity-factor analogy census: one pattern, four costumes', head: ['Register', 'Extensive carrier (capacity)', 'Intensity factor', 'Flow direction'], rows: [['mechanical', 'volume V', 'pressure p', 'expansion, from high p to low'], ['electrical', 'charge q', 'voltage V_e', 'current, high to low potential'], ['gravitational', 'mass m', 'height h (g per unit)', 'falling, high to low'], ['chemical', 'amount nᵢ', 'chemical potential μᵢ', 'transfer, high to low μ']] },
    { kind: 'callout', tone: 'insight', title: 'Capacity and intensity, once and for all', text: 'Every spontaneous flow in physics pairs an extensive carrier with an intensive driver: heat flows down temperature gradients, charge down voltage, matter down μ. The product carrier × driver is always an energy — p dV, V_e dq, mgh, μ dn. When you meet a new transport process, your first question should be: what is the intensity factor here? The answer usually names the field.' },
    { kind: 'para', text: 'Before the rung ladder, watch the ideal-gas derivation assembled end to end, because it is the chapter\u2019s first full chain and every later register copies its shape. Start from the pure-substance differential dμ = V_m dp at fixed T. Insert the ideal-gas law V_m = RT/p. The pressure dependence of μ is then dμ = (RT/p) dp, a differential whose integral is the natural logarithm: integrate from the standard pressure p° to an arbitrary p and μ(p) − μ° = RT ln(p/p°). Three lines, no assumptions beyond ideality, and the logarithm — the shape of every saturation curve, every pH ladder, every decibel scale you have ever met — arrives by force rather than by choice.' },
    { kind: 'example', title: 'The three-line derivation, audited line by line', steps: ['Line one: at fixed T the pure-substance differential collapses to $\\mathrm{d}\\mu = V_m\\,\\mathrm{d}p$ — the entropy term is frozen out.', 'Line two: for the ideal gas $V_m = RT/p$, so $\\mathrm{d}\\mu = (RT/p)\\,\\mathrm{d}p$ — the pressure dependence is logarithm-shaped before anyone chooses it.', 'Line three: integrate from $p^{\\circ}$ to $p$: $\\mu(p) - \\mu^{\\circ} = RT \\ln(p/p^{\\circ})$ — the reference state carries the species identity, the logarithm carries the universal bookkeeping.', 'Audit: no step assumed the result; the logarithm is forced by $1/p$ inside the integral. Any register whose answer is not a logarithm has left the ideal-gas world — and will need an honest variable in the logarithm’s place.'] },
    { kind: 'para', text: 'The waterfall metaphor carries one more ounce of honest physics before we leave it. Height differences drive waterfalls, but the WATER still has to find a path \u2014 a cliff edge, a channel, a crack in the rock. The chemical potential difference is exactly analogous: it prices the driving, while kinetics and barriers price the path. Seat 2.2 is about the driving; the chapter on kinetics owns the paths. When a transfer that \u0394\u03bc permits refuses to happen at any visible rate, you have found a barrier, not an exception \u2014 and the equal-\u03bc endpoint remains where the system is heading, however slowly.' },
    { kind: 'heading', text: 'The Ideal Gas Rung Ladder' },
    { kind: 'para', text: 'An ideal gas at temperature T has molar volume V_m = RT/p, so at constant T the differential of μ is dμ = (RT/p) dp. Integrate from a reference pressure p° to an arbitrary p and the logarithm appears: μ = μ° + RT ln(p/p°). The chemical potential of an ideal gas is a linear function of the logarithm of pressure — a decade of pressure costs the same μ-rise wherever you sit on the scale, and halving or doubling the pressure costs the same rise or fall everywhere too. The reference state μ° carries all the species-specific chemistry; the ln term carries all the universal pressure bookkeeping.' },
    { kind: 'para', text: 'Put numbers under the law. At 298.15 K the thermal unit RT equals 8.314 × 298.15 = 2,478.8 J per mole, or 2.479 kJ mol⁻¹. Doubling the pressure therefore raises μ by RT ln 2 = 1.72 kJ mol⁻¹; a full decade — 1 bar to 10 bar — raises it by RT ln 10 = 5.71 kJ mol⁻¹; dropping to 0.1 bar lowers it by the same 5.71. The molar volume behind these rungs at 1 bar is 24.79 L mol⁻¹, and Figure B draws the ladder: a straight line against ln p, with the pinned rungs marked as they are in the exercises.' },
    { kind: 'para', text: 'The reference state μ° earns its own honest paragraph. What IS μ°? For an ideal gas it is the chemical potential the gas would carry at exactly the standard pressure p° — a well-defined idealization, because real gases do not behave ideally at 1 bar and the standard state is reached by extrapolating the ideal ladder back to p°. Like every absolute Gibbs quantity, μ° itself is NOT measurable; what experiments deliver are DIFFERENCES — μ between two pressures of one gas, μ between two phases of one substance, μ between reactants and products of one reaction. The whole architecture of this chapter runs on differences, and that is not a weakness: it is the same bookkeeping honesty as seat 2.1\u2019s conventional ionic volumes, where the zero is chosen and every spacing is real.' },
    { kind: 'figure', caption: 'Figure B — μ for an ideal gas against ln(p/p°): a straight line of slope RT = 2.479 kJ mol⁻¹ at 298 K; the ln 2 and ln 10 rungs are pinned at 1.72 and 5.71 kJ mol⁻¹.', svg: fphysH(640, 420, 'Chemical potential of an ideal gas as a straight line against the log of pressure with pinned rungs', [
      phAxis(110, 350, 580, 350, 'ln(p/p°)', 'μ − μ° (kJ mol⁻¹)'),
      phLine(110, 350, 560, 105, fpH.teal, 2.4),
      phLine(203, 350, 203, 296, fpH.sep, 1.4, '4 4'),
      phDot(203, 296, fpH.amber),
      phTxt(203, 282, '+1.72 at p = 2 bar', 12, fpH.amber),
      phLine(463, 350, 463, 150, fpH.sep, 1.4, '4 4'),
      phDot(463, 150, fpH.orange),
      phTxt(463, 136, '+5.71 at p = 10 bar', 12, fpH.orange),
      phDot(110, 350, fpH.teal),
      phTxt(122, 366, 'p = 1 bar', 12, fpH.teal, 'start'),
      phTxt(96, 236, 'slope = RT = 2.479 kJ mol⁻¹', 12.5, fpH.tealInk, 'end'),
      phTxt(180, 386, '0.693', 12, fpH.ink),
      phTxt(463, 386, '2.303', 12, fpH.ink),
      phTxt(300, 60, 'one decade in p costs 5.71 kJ mol⁻¹ — anywhere on the line', 12.5, fpH.orange),
      phTxt(320, 404, 'μ = μ° + RT ln(p/p°): the reference μ° is species-specific, the ladder is universal', 12, fpH.tealInk),
    ]) },
    { kind: 'example', title: 'Reading the ladder at 350 K', steps: ['Scale the thermal unit: $RT = 8.314 \\times 350.0 = 2910$ J mol⁻¹ at 350 K.', 'Apply the decade rung: $\\mu(p=10\\,\\text{bar}) - \\mu^\\circ = RT \\ln 10 = 2910 \\times 2.3026 = 6700$ J mol⁻¹.', 'Report: $6.70$ kJ mol⁻¹ per decade — the ladder steepens in direct proportion to T, since its slope is RT.'] },
    { kind: 'heading', text: 'The Equal-μ Law' },
    { kind: 'para', text: 'The equal-\u03bc condition deserves to be stated once as an engineering contract, because it is the most reused sentence in physical chemistry. Every coexistence you will ever compute \u2014 vapor-liquid equilibria in distillation columns, solubility registers in hydrometallurgy, membrane separations, electrode potentials \u2014 is the same contract signed in different costumes: for every species that can cross the boundary between phase \u03b1 and phase \u03b2, \u03bc(\u03b1) = \u03bc(\u03b2) at equilibrium. Species that CANNOT cross (the salt ions behind a semipermeable membrane, say) sign nothing, and the pressure difference that builds is the osmotic register. Read any equilibrium problem by asking first: who can cross, and who cannot? The crossing list writes the constraint list; the constraint list writes the answer.' },
    { kind: 'para', text: 'The equal-\u03bc condition deserves to be stated once as an engineering contract, because it is the most reused sentence in physical chemistry. Every coexistence you will ever compute \u2014 vapor-liquid equilibria in distillation columns, solubility registers in hydrometallurgy, membrane separations, electrode potentials \u2014 is the same contract signed in different costumes: for every species that can cross the boundary between phase \u03b1 and phase \u03b2, \u03bc(\u03b1) = \u03bc(\u03b2) at equilibrium. Species that CANNOT cross (the salt ions behind a semipermeable membrane, say) sign nothing, and the pressure difference that builds is the osmotic register. Read any equilibrium problem by asking first: who can cross, and who cannot? The crossing list writes the constraint list; the constraint list writes the answer.' },
    { kind: 'para', text: 'The equal-\u03bc condition deserves to be stated once as an engineering contract, because it is the most reused sentence in physical chemistry. Every coexistence you will ever compute \u2014 vapor-liquid equilibria in distillation columns, solubility registers in hydrometallurgy, membrane separations, electrode potentials \u2014 is the same contract signed in different costumes: for every species that can cross the boundary between phase \u03b1 and phase \u03b2, \u03bc(\u03b1) = \u03bc(\u03b2) at equilibrium. Species that CANNOT cross (the salt ions behind a semipermeable membrane, say) sign nothing, and the pressure difference that builds is the osmotic register. Read any equilibrium problem by asking first: who can cross, and who cannot? The crossing list writes the constraint list; the constraint list writes the answer.' },
    { kind: 'para', text: 'Now the payoff. Two phases α and β of the same species coexist in equilibrium only when μ(α) = μ(β): the escaping tendency must be identical on both sides, or matter would have a reason to move. This single condition generates the whole architecture of phase equilibria — every coexistence curve on every phase diagram is the locus where the two phases\u2019 μ values tie. Off the tie, transfer is guaranteed and its direction is fixed: species flows from the phase where μ is higher to the phase where μ is lower, and it keeps flowing until the values equalize. There is no third possibility.' },
    { kind: 'para', text: 'Make the law count something. Two sealed reservoirs share a water vapor space, one held at 50 percent relative humidity, the other at 30 percent. The vapor above the wetter side sits at a higher water-vapor pressure, hence a higher μ: μ(wet) − μ(dry) = RT ln(0.50/0.30) = 2,478.8 × 0.5108 = +1,266 J mol⁻¹ — the dry side\u2019s μ sits 1.27 kJ mol⁻¹ below the wet side\u2019s. Water therefore migrates from the 50 percent reservoir toward the 30 percent one until both sides read the same humidity. Every drying process in the world — food dehydration, vacuum desiccators, the reason your phone\u2019s silica-gel packet works — is this arithmetic running in a kitchen or a factory.' },
    { kind: 'figure', caption: 'Figure C — the two-box transfer: water migrates from the 50 percent reservoir to the 30 percent one because μ is 1.27 kJ mol⁻¹ lower on the dry side; equilibrium is the equal-μ state.', svg: fphysH(640, 340, 'Two reservoirs with different humidity and the chemical potential difference driving water transfer', [
      phTxt(320, 40, 'the equal-μ law at work', 15, fpH.ink, 'middle', '700'),
      phBox(96, 96, 180, 120, fpH.panel, fpH.teal),
      phTxt(186, 130, 'wet reservoir', 13, fpH.tealInk),
      phTxt(186, 158, '50% RH', 15, fpH.ink, 'middle', '700'),
      phTxt(186, 184, 'μ higher', 13, fpH.orange, 'middle', '700'),
      phBox(364, 96, 180, 120, fpH.panel2, fpH.amber),
      phTxt(454, 130, 'dry reservoir', 13, fpH.orange),
      phTxt(454, 158, '30% RH', 15, fpH.ink, 'middle', '700'),
      phTxt(454, 184, 'μ lower', 13, fpH.tealInk, 'middle', '700'),
      phArrow(280, 156, 360, 156, fpH.mid, 2.4),
      phTxt(320, 140, 'water flows', 12, fpH.mid, 'middle', '700'),
      phTxt(320, 240, 'Δμ = RT ln(0.30/0.50) = −1.27 kJ mol⁻¹ (wet → dry)', 13.5, fpH.ink, 'middle', '700'),
      phTxt(320, 288, 'transfer stops only when both boxes read the same humidity — the equal-μ state', 12.5, fpH.tealInk),
      phTxt(320, 316, 'silica gel, food dehydration and every drying process run this arithmetic', 12, fpH.orange),
    ]) },
    { kind: 'para', text: 'The same law prices the difference between phases in sensitivity. Compress liquid water by one bar and its μ rises by V_m dp = 18.07 × 10⁻⁶ m³ mol⁻¹ × 10⁵ Pa = 1.807 J mol⁻¹ — almost nothing, because liquids are nearly incompressible. Compress the vapor through the same 1 bar → 1.01325 bar step at constant temperature and μ rises by RT ln(1.01325) = 32.63 J mol⁻¹, eighteen times more. The vapor\u2019s μ is eighteen times more pressure-sensitive than the liquid\u2019s, which is why humidity, not barometric pressure, governs where water goes in everyday life — and why seat 2.4\u2019s vaporization boundary is steep in exactly the way it is.' },
    { kind: 'para', text: 'Give the equal-μ law a membrane and it invents osmosis. Place pure water and a salt solution on opposite sides of a semipermeable membrane — one that passes water but not ions — and the water on the pure side carries a higher μ than the water inside the solution (dissolved salt lowered the solution\u2019s water activity, exactly the register seat 2.3 will quantify). Water crosses toward the solution, and the crossing builds a pressure head that eventually stops the flow by RAISING the solution-side μ until the two sides tie. That stopping pressure is the osmotic pressure, and the same equal-μ logic that ran the drying witness computes it. Biology runs on this law at every scale — cell turgor, sap transport, dialysis — and every one of those registers is the two-box diagram of Figure C wearing a membrane in the middle.' },
    { kind: 'para', text: 'The law also reads metastability honestly. Supercooled liquid water below 0 °C carries a HIGHER μ than ice at the same temperature — which is why a single dust mote or ice seed collapses the whole metastable register in an instant of freezing: matter falls from the higher-μ phase to the lower one the moment a path opens. The lesson for the working chemist is that metastable states are not violations of thermodynamics; they are waiting rooms with a higher door. The equal-μ condition marks the equilibrium doorframe, and everything outside it is transit.' },
    { kind: 'para', text: 'One honest repair deserves naming before it is needed. For a REAL gas the ladder μ = μ° + RT ln(p/p°) sags off ideality at high pressure, and the register that repairs it is the fugacity — an “effective pressure” that keeps the logarithmic form exact while absorbing every non-ideality. The same trick returns for solutions in seat 2.3 as the activity. Neither repair changes the architecture: the reference μ° carries the species, the logarithm carries the composition, and the honest variable inside the logarithm carries the deviations. You now own the frame; the next lesson fits the honest glass into it.' },
    { kind: 'para', text: 'The ladder also explains why pressure is the WRONG dial for most chemistry and temperature is the RIGHT one. A decade of pressure moves \u03bc by 5.71 kJ mol\u207b\u00b9 \u2014 sizable \u2014 but a decade of pressure is a tenfold compression, an industrial act; meanwhile a hundred kelvin of temperature moves \u03bc by roughly S\u00b7\u0394T, with molar entropies of a few hundred J K\u207b\u00b9 mol\u207b\u00b9, i.e. tens of kJ mol\u207b\u00b9 \u2014 chemistry-scale changes from kitchen-scale heating. The consequence is visible everywhere: reaction registers are tuned by temperature, buffered by pressure, and the phase rule of seat 2.4 prices exactly which dial matters at each point of the map.' },
    { kind: 'para', text: 'The ladder also explains why pressure is the WRONG dial for most chemistry and temperature is the RIGHT one. A decade of pressure moves \u03bc by 5.71 kJ mol\u207b\u00b9 \u2014 sizable \u2014 but a decade of pressure is a tenfold compression, an industrial act; meanwhile a hundred kelvin of temperature moves \u03bc by roughly S\u00b7\u0394T, with molar entropies of a few hundred J K\u207b\u00b9 mol\u207b\u00b9, i.e. tens of kJ mol\u207b\u00b9 \u2014 chemistry-scale changes from kitchen-scale heating. The consequence is visible everywhere: reaction registers are tuned by temperature, buffered by pressure, and the phase rule of seat 2.4 prices exactly which dial matters at each point of the map.' },
    { kind: 'example', title: 'When does the drying register stop?', steps: ['Set the scene: reservoirs at 50 and 30 percent RH share vapor through a wide neck.', 'Flow phase: $\\mu_{wet} - \\mu_{dry} = RT \\ln(0.50/0.30) = +1266$ J mol⁻¹ — water runs wet → dry.', 'Endpoint: as the wet side loses and the dry side gains, the two vapor pressures converge; transfer stops exactly when both read the same humidity.', 'Audit: at the endpoint $\\mu$ is equal — the equal-μ condition — and any perturbation creates a fresh gradient that restores it. The endpoint is stable for the same reason a ball at a valley floor is.'] },
    { kind: 'heading', text: 'The Gibbs–Duhem See-Saw' },
    { kind: 'para', text: 'Seat 2.1 ended with a conservation law for volumes; the same argument closes on μ. At constant temperature and pressure, differentiate the additivity statement G = Σ nᵢ μᵢ and compare with the fundamental equation — the composition terms must cancel, leaving Σ nᵢ dμᵢ = 0. In a binary mixture, xA dμA + xB dμB = 0: the two chemical potentials are chained to opposite ends of a see-saw. If adding methanol raises water\u2019s μ, methanol\u2019s must fall, and the exchange rate is weighted by the composition, nB/nA = 0.443 at the xB = 0.307 working point from seat 2.1.' },
    { kind: 'para', text: 'The see-saw has a face you already know. For the ideal-solution limit that seat 2.3 will repair, the solvent follows μA = μA* + RT ln xA, so halving the solvent\u2019s mole fraction lowers its μ by RT ln 0.5 = −1.72 kJ mol⁻¹ at 298 K. The honest caveat — and the entire plot of the next lesson — is that real solutions refuse the pure ln x register: their μ needs an activity, not a mole fraction, in the logarithm. What the Gibbs–Duhem equation guarantees even there is the see-saw: however the real mixture\u2019s μA curves, μB curves in exactly the counter-weighted way, and neither can be measured without fixing the other\u2019s bookkeeping.' },
    { kind: 'para', text: 'The see-saw also earns its keep as a data lie detector, and one paragraph of practice shows how. Suppose a published table claims that in some binary mixture both components’ chemical potentials RISE as the mixture is enriched in component B at fixed T and p. The Gibbs–Duhem equation refuses the claim outright: xA dμA + xB dμB = 0 admits no all-rose outcome — one weight on the lever must fall. Either the data carry a systematic error, or the two readings were taken at different temperatures, or the claimed “rise” is an artifact of switching standard states mid-table. The equation is three symbols long and it can reject a data table; few instruments in chemistry carry that power per symbol.' },
    { kind: 'para', text: 'And the see-saw has a dilution register worth naming. Dilute a binary mixture at constant T and p — add more of everything proportionally — and no composition changes, so no dμ is forced: the Gibbs–Duhem equation constrains composition CHANGES, not amount changes. This is the deep difference between the two ways a system can grow: amount changes ride the capacity factors (more volume, more energy, more G) while composition changes ride the intensity factors (the μ values, the V̄ values) under the see-saw’s conservation. Seat 2.1’s additivity rule handled the first; this lesson’s equation handles the second; together they are the complete grammar of mixtures.' },
    { kind: 'figure', caption: 'Figure D — the μ see-saw: xA dμA + xB dμB = 0 at constant T and p; at xB = 0.307 the lever ratio is 0.443, so the solvent side moves least.', svg: fphysH(640, 340, 'A lever see-saw representing the Gibbs-Duhem constraint on chemical potentials', [
      phTxt(320, 40, 'xₐ dμₐ + x_b dμ_b = 0 at constant T, p', 15, fpH.ink, 'middle', '700'),
      phLine(150, 232, 490, 232, fpH.ink, 3, ''),
      phBox(196, 252, 84, 40, fpH.panel, fpH.teal),
      phTxt(238, 276, 'xₐ = 0.693', 12.5, fpH.tealInk, 'middle', '700'),
      phBox(420, 252, 84, 40, fpH.panel2, fpH.amber),
      phTxt(462, 276, 'x_b = 0.307', 12.5, fpH.orange, 'middle', '700'),
      phBox(300, 238, 44, 30, fpH.white, fpH.ink, 4),
      phTxt(322, 258, 'μ', 14, fpH.ink, 'middle', '700'),
      phTxt(150, 218, 'μₐ rises', 12, fpH.teal),
      phTxt(492, 218, 'μ_b falls', 12, fpH.orange),
      phTxt(320, 306, 'lever ratio n_b/nₐ = 0.443 at x_b = 0.307', 13, fpH.ink, 'middle', '700'),
      phTxt(320, 330, 'the heavy side (solvent-rich) moves least — same see-saw as the volumes, new cargo', 12, fpH.tealInk),
    ]) },
    { kind: 'example', title: 'The transfer price from 60 to 40 percent', steps: ['Set the ratio: $\\Delta \\mu = RT \\ln(0.40/0.60)$ with $RT = 2478.8$ J mol⁻¹ at 298.15 K.', 'Compute: $\\ln(0.6667) = -0.4055$, so $\\Delta \\mu = 2478.8 \\times (-0.4055) = -1005.1$ J mol⁻¹.', 'Read: the 40 percent side\u2019s μ sits $1.01$ kJ mol⁻¹ below the 60 percent side\u2019s — water will migrate accordingly until the two tie.'] },
    { kind: 'callout', tone: 'historical', title: 'Gibbs, 1876–1878', text: 'Josiah Willard Gibbs published “On the Equilibrium of Heterogeneous Substances” in the Transactions of the Connecticut Academy between 1876 and 1878. In that one memoir he introduced the chemical potential, the phase rule that seat 2.4 counts freedoms with, and the whole diagrammatic machinery of surfaces. Gibbs\u2019s “intensity factors” vs “capacity factors” language is exactly the μ-versus-n pairing of this lesson, and his work reached European chemistry largely through Le Chatelier and van der Waals translating it.' },
    { kind: 'example', title: 'The humidity endpoint, priced end to end', steps: ['Start: reservoirs at 60 and 40 percent RH share vapor; $RT = 2478.8$ J mol\u207b\u00b9 at 298.15 K.', 'Drive: $\\mu_{60} - \\mu_{40} = RT \\ln(0.60/0.40) = 2478.8 \\times 0.4055 = +1005.1$ J mol\u207b\u00b9 \u2014 the dry side sits 1.01 kJ mol\u207b\u00b9 lower.', 'Flow: water migrates until the two vapor pressures converge on one shared humidity between the starting values.', 'Stop: at the shared humidity $\\mu$ is equal on both sides \u2014 the contract is signed, the transfer ends, and any drift re-creates a gradient that restores it.'] },
    { kind: 'example', title: 'The humidity endpoint, priced end to end', steps: ['Start: reservoirs at 60 and 40 percent RH share vapor; $RT = 2478.8$ J mol\u207b\u00b9 at 298.15 K.', 'Drive: $\\mu_{60} - \\mu_{40} = RT \\ln(0.60/0.40) = 2478.8 \\times 0.4055 = +1005.1$ J mol\u207b\u00b9 \u2014 the dry side sits 1.01 kJ mol\u207b\u00b9 lower.', 'Flow: water migrates until the two vapor pressures converge on one shared humidity between the starting values.', 'Stop: at the shared humidity $\\mu$ is equal on both sides \u2014 the contract is signed, the transfer ends, and any drift re-creates a gradient that restores it.'] },
    { kind: 'example', title: 'The humidity endpoint, priced end to end', steps: ['Start: reservoirs at 60 and 40 percent RH share vapor; $RT = 2478.8$ J mol\u207b\u00b9 at 298.15 K.', 'Drive: $\\mu_{60} - \\mu_{40} = RT \\ln(0.60/0.40) = 2478.8 \\times 0.4055 = +1005.1$ J mol\u207b\u00b9 \u2014 the dry side sits 1.01 kJ mol\u207b\u00b9 lower.', 'Flow: water migrates until the two vapor pressures converge on one shared humidity between the starting values.', 'Stop: at the shared humidity $\\mu$ is equal on both sides \u2014 the contract is signed, the transfer ends, and any drift re-creates a gradient that restores it.'] },
    { kind: 'heading', text: 'Reading μ Like a Pro: Three Habits' },
    { kind: 'para', text: 'A fourth habit, quieter than the first three, is checking UNITS through the ladder. \u03bc carries J mol\u207b\u00b9; RT at 298 K is 2.479 kJ mol\u207b\u00b9; every rung on every ladder in this lesson is kJ mol\u207b\u00b9 per log-unit of its variable. When a computed \u03bc-difference comes out in joules where kilojoules were expected, or in kJ where J belonged, the error is almost always a lost factor of a thousand in RT \u2014 and the lost factor flips conclusions at the margins. The pinned rungs are your calibration set: 1.72 and 5.71 kJ mol\u207b\u00b9 for doubling and decading the pressure, \u22121.27 and \u22121.01 kJ mol\u207b\u00b9 for the humidity crossings. If your arithmetic reproduces those, your units are healthy.' },
    { kind: 'para', text: 'A fourth habit, quieter than the first three, is checking UNITS through the ladder. \u03bc carries J mol\u207b\u00b9; RT at 298 K is 2.479 kJ mol\u207b\u00b9; every rung on every ladder in this lesson is kJ mol\u207b\u00b9 per log-unit of its variable. When a computed \u03bc-difference comes out in joules where kilojoules were expected, or in kJ where J belonged, the error is almost always a lost factor of a thousand in RT \u2014 and the lost factor flips conclusions at the margins. The pinned rungs are your calibration set: 1.72 and 5.71 kJ mol\u207b\u00b9 for doubling and decading the pressure, \u22121.27 and \u22121.01 kJ mol\u207b\u00b9 for the humidity crossings. If your arithmetic reproduces those, your units are healthy.' },
    { kind: 'para', text: 'A fourth habit, quieter than the first three, is checking UNITS through the ladder. \u03bc carries J mol\u207b\u00b9; RT at 298 K is 2.479 kJ mol\u207b\u00b9; every rung on every ladder in this lesson is kJ mol\u207b\u00b9 per log-unit of its variable. When a computed \u03bc-difference comes out in joules where kilojoules were expected, or in kJ where J belonged, the error is almost always a lost factor of a thousand in RT \u2014 and the lost factor flips conclusions at the margins. The pinned rungs are your calibration set: 1.72 and 5.71 kJ mol\u207b\u00b9 for doubling and decading the pressure, \u22121.27 and \u22121.01 kJ mol\u207b\u00b9 for the humidity crossings. If your arithmetic reproduces those, your units are healthy.' },
    { kind: 'para', text: 'First habit: whenever you see a direction question — which way does it go? — answer with μ differences, never with energies in bulk. The total Gibbs energy of a lake is enormous, but what moves water is the small difference between μ in vapor and μ in liquid. Second habit: whenever you see an equilibrium question — when does it stop? — answer with the equal-μ condition across every phase boundary in the system. Third habit: whenever two μ values in one mixture both want to change, check the see-saw before believing either curve independently; the Gibbs–Duhem equation is the lie detector of composition data.' },
    { kind: 'callout', tone: 'exam', title: 'The examination register', text: 'Papers at every level ask the same three things: derive μ = μ° + RT ln(p/p°) from dμ = V_m dp; compute a Δμ from RT ln of a pressure or humidity ratio (the pinned rungs 1.72, 5.71, −1.27 and −1.01 kJ mol⁻¹ are the workhorses); and state the phase-equilibrium condition μ(α) = μ(β). Know the derivation cold — it is three lines — and know that RT at 298 K is 2.479 kJ mol⁻¹ so the arithmetic never stalls.' },
    { kind: 'para', text: 'Gibbs himself never used the phrase “chemical potential” for the quantity — he wrote of the “intensity” with which a component tends to escape, and the modern name spread through the German literature of the 1890s before settling everywhere. What never changed is the mathematical object: the partial derivative of G with respect to amount, taken at fixed T, p, and every other amount. The isolation in which Gibbs worked — Yale, in English, in a journal few European chemists read, publishing privately for years — is its own lesson in how slowly unifying ideas travel when they arrive without a school behind them. Le Chatelier\u2019s French translations in the 1890s and van der Waals\u2019s adoption in the Dutch school finally carried the memoir across the continent, and by 1900 the phase rule sat at the center of physical chemistry\u2019s map.' },
    { kind: 'para', text: 'A closing frame ties the three habits together into one sentence you can carry into the next seat: chemical potential is the CONSEQUENCE register of chapter 1\u2019s Gibbs energy — where ΔG decided whether a whole reaction runs, μ decides which way each individual species drifts, one species at a time, across every boundary the system contains. Seat 2.3 makes the μ register honest for real mixtures; seat 2.4 counts the freedoms that survive once every boundary carries an equal-μ constraint. The chapter\u2019s three remaining pieces are one story with three costumes, and you are wearing the first already.' },
    { kind: 'para', text: 'Reactions, finally, are transfers too — between species rather than between places. Chapter 1\u2019s reaction Gibbs energy ΔrG is, in the chemical-potential grammar, the stoichiometric sum Σ νᵢ μᵢ: the products\u2019 μ values collected minus the reactants\u2019, weighted by their stoichiometric coefficients. A reaction runs forward when the sum is negative — the products\u2019 register prices below the reactants\u2019 — and the whole ΔG machinery you already own is this lesson\u2019s law applied to composition changes along a reaction coordinate. Nothing new to memorize; one new costume for the same intensity factor.' },
    { kind: 'para', text: 'One forward look closes the lesson. The ideal-gas ladder and the ideal-solution ln x register share one assumption: no interactions beyond hard-sphere collisions. Real gases need fugacity, real solutions need activity — both are “corrected pressures and compositions” designed to keep the μ ladder linear. Seat 2.3 builds the activity register from the vapor-pressure evidence, and the equal-μ law you now own is the instrument that makes the correction measurable.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The chemical potential μᵢ of species i in a mixture is best defined as —',
        options: ['the total Gibbs energy divided by the total moles of everything present', 'the heat released when one mole of i is added at constant volume', 'the partial molar entropy of species i at constant temperature and pressure', 'the partial molar Gibbs energy: (∂G/∂nᵢ) at constant T, p, and amounts of all other species'],
        answer: 3,
        explain: 'μᵢ is 2.1\u2019s partial molar construction applied to G. Option 1 is a mean molar Gibbs energy, not a partial one; option 2 mixes U with G and volume with matter; option 3 names the wrong property family entirely.' },
      { q: 'For an ideal gas at constant temperature, μ = μ° + RT ln(p/p°). Doubling the pressure at 298.15 K changes μ by —',
        options: ['+1.72 kJ mol⁻¹', '+2.48 kJ mol⁻¹, since RT is the whole thermal unit', '+5.71 kJ mol⁻¹, the decade rung', 'zero, because μ° is fixed'],
        answer: 0,
        explain: 'Δμ = RT ln 2 = 2.479 × 0.693 = 1.72 kJ mol⁻¹. Option 2 forgets the ln 2 factor; option 3 is the tenfold rung; option 4 confuses the reference μ° with the composition-dependent term.' },
      { q: 'Two phases of the same pure substance coexist at equilibrium exactly when —',
        options: ['their molar volumes are equal', 'their chemical potentials are equal: μ(α) = μ(β)', 'their molar entropies are equal', 'their temperatures differ by exactly the latent heat'],
        answer: 1,
        explain: 'The equal-μ condition is the definition of phase coexistence; every coexistence curve is its graph. Option 1 fails badly (ice and liquid water differ in volume by 1.63 cm³ mol⁻¹); option 3 fails too — ΔS at the boundary is about 109 J K⁻¹ mol⁻¹, not zero; option 4 is dimensionally confused.' },
      { q: 'The Gibbs–Duhem equation Σ nᵢ dμᵢ = 0 at constant T and p means that in a binary mixture —',
        options: ['both chemical potentials can rise together if the mixture is diluted', 'the chemical potentials are always equal to each other', 'the two μ values are unconstrained because μ is intensive', 'if one μ rises as composition shifts, the other must fall, weighted by the mole ratio'],
        answer: 3,
        explain: 'The see-saw: xA dμA + xB dμB = 0 chains the two curves with the nB/nA weighting (0.443 at xB = 0.307). Option 1 violates the constraint; option 2 confuses equality within a phase transfer with the composition behavior inside one phase; option 3 is the common trap — intensive does not mean independent.' },
      { q: 'A desiccator holds one reservoir at 60 percent relative humidity and another at 40 percent. In which direction does water migrate, and what is the μ price at 298 K?',
        options: ['from dry to wet; Δμ = +1.01 kJ mol⁻¹ on that path', 'no migration: both are gas-phase water at the same T', 'from wet to dry; the dry side\u2019s μ is lower by RT ln(0.40/0.60) = 1.01 kJ mol⁻¹', 'from wet to dry; the price is RT ln 2 = 1.72 kJ mol⁻¹'],
        answer: 2,
        explain: 'Water falls down its μ gradient: the 40 percent side is drier, so its vapor μ is lower by RT ln(0.40/0.60) = −1,006.6 J mol⁻¹, and migration runs wet → dry until the humidities tie. Option 1 reverses the direction; option 2 denies the μ difference that humidity measures; option 3 grabs the wrong logarithm.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Compute RT at 298.15 K with R = 8.314 J K⁻¹ mol⁻¹, then the μ rise for an ideal gas compressed from 1 bar to 2 bar at that temperature.',
          solution: ['Split: $RT = 8.314 \\times 298.15 = 2478.8$ J mol⁻¹ = $2.479$ kJ mol⁻¹.', 'Take: $\\Delta \\mu = RT \\ln(2/1) = 2478.8 \\times 0.6931 = 1718.2$ J mol⁻¹.', 'So, the rise is $1.72$ kJ mol⁻¹ — the ln 2 rung of the ladder.'],
          answer: 'RT = 2.479 kJ mol⁻¹; Δμ(1→2 bar) = +1.72 kJ mol⁻¹' },
        { q: 'Find the μ change for an ideal gas taken from 1 bar to 10 bar at 298.15 K, and state why the answer does not depend on where on the pressure scale the decade sits.',
          solution: ['Split: $\\Delta \\mu = RT \\ln 10 = 2478.8 \\times 2.3026 = 5707.7$ J mol⁻¹.', 'Take: the rung is $5.71$ kJ mol⁻¹ per decade.', 'Now, μ depends on $\\ln p$, and $\\ln(10p) = \\ln p + \\ln 10$: shifting the decade anywhere on the scale adds the same constant.', 'Hence, the ladder\u2019s rungs are translation-invariant — the geometry of the logarithm.'],
          answer: 'Δμ = +5.71 kJ mol⁻¹, the same for any decade anywhere on the scale' },
      ] },
      { level: 'L3', questions: [
        { q: 'Two reservoirs sit at 50 percent and 30 percent relative humidity at 298.15 K. Compute Δμ per mole of transferred water and state the migration direction.',
          solution: ['State: $\\Delta \\mu = RT \\ln(p_{dry}/p_{wet}) = 2478.8 \\times \\ln(0.30/0.50)$.', 'Compute: $\\ln(0.60) = -0.5108$, so $\\Delta \\mu = 2478.8 \\times (-0.5108) = -1266.2$ J mol⁻¹.', 'Read: the dry side\u2019s μ is $1.27$ kJ mol⁻¹ lower, so water migrates from the 50 percent reservoir to the 30 percent one until they tie.'],
          answer: 'Δμ = −1.27 kJ mol⁻¹; water migrates wet → dry' },
        { q: 'Show why the vapor\u2019s μ is about eighteen times more pressure-sensitive than liquid water\u2019s, using V_m(liquid) = 18.07 cm³ mol⁻¹ and the 1 bar → 1.01325 bar vapor step at 298.15 K.',
          solution: ['Split: for the liquid, $\\mathrm{d}\\mu = V_m\\,\\mathrm{d}p = 18.07 \\times 10^{-6} \\times 10^{5} = 1.807$ J mol⁻¹ per bar.', 'Take: for the vapor, $\\mathrm{d}\\mu = RT\\,\\mathrm{d}p/p = 2478.8 \\times \\ln(1.01325) = 32.63$ J mol⁻¹ over the same step.', 'Compute the ratio: $32.63/1.807 = 18.05 \\approx 18$.', 'Hence, the ideal gas\u2019s huge molar volume (24.79 L mol⁻¹ at 1 bar) against the liquid\u2019s 18.07 cm³ mol⁻¹ is the whole story.'],
          answer: '1.807 vs 32.63 J mol⁻¹ — a sensitivity ratio of about 18, vapor the touchier' },
      ] },
      { level: 'L5', questions: [
        { q: 'Derive μ = μ° + RT ln(p/p°) from dμ = V_m dp for an ideal gas, then compute the full price of compressing one mole from 1 bar to 5 bar at 298.15 K and check it against the reversible work of the same compression from chapter 1.',
          solution: ['Split: at constant T, $\\mathrm{d}\\mu = V_m\\,\\mathrm{d}p = (RT/p)\\,\\mathrm{d}p$ for the ideal gas.', 'Integrate: $\\mu(p) - \\mu^{\\circ} = \\int_{p^{\\circ}}^{p} (RT/p)\\,\\mathrm{d}p = RT \\ln(p/p^{\\circ})$ — the logarithm is forced, not assumed.', 'Compute: $\\Delta \\mu = RT \\ln 5 = 2478.8 \\times 1.6094 = 3989.5$ J mol⁻¹ ≈ $3.99$ kJ mol⁻¹.', 'Check: chapter 1\u2019s reversible isothermal work for the same jump was $w = -nRT \\ln(V_f/V_i) = -RT \\ln 5 = -3.99$ kJ — the same magnitude, and the sign bookkeeping (work done on the gas raises μ by what the gas gives back as work) closes the loop.', 'Hence, the μ ladder and the work register are one identity read twice.'],
          answer: 'Δμ(1→5 bar) = RT ln 5 = 3.99 kJ mol⁻¹, matching the reversible −3.99 kJ work register',
          figures: [{ caption: 'The 1→5 bar rung: the ladder arithmetic RT ln 5 = 3.99 kJ mol⁻¹ drawn against the reversible-work mirror of chapter 1.', svg: fphysH(640, 300, 'Pressure rung ladder for one to five bar with the reversible work mirror', [
            phTxt(320, 36, 'μ ladder vs reversible work: one identity, two dresses', 14, fpH.ink, 'middle', '700'),
            phLine(110, 240, 560, 240, fpH.ink, 1.6),
            phBox(150, 120, 150, 120, fpH.panel, fpH.teal),
            phTxt(225, 110, 'μ rung: +3.99', 12.5, fpH.tealInk, 'middle', '700'),
            phTxt(225, 160, 'RT ln 5', 13, fpH.ink, 'middle', '700'),
            phTxt(225, 184, '= 3.99 kJ mol⁻¹', 12.5, fpH.ink, 'middle'),
            phBox(400, 120, 150, 120, fpH.panel2, fpH.amber),
            phTxt(475, 110, 'work: −3.99', 12.5, fpH.orange, 'middle', '700'),
            phTxt(475, 160, '−RT ln 5', 13, fpH.ink, 'middle', '700'),
            phTxt(475, 184, 'on-the-gas mirror', 12, fpH.ink, 'middle'),
            phTxt(320, 268, 'the gas pays for its μ rise with the work register of chapter 1', 12, fpH.tealInk),
          ]) }] },
        { q: 'A desiccator runs at 60 percent and 40 percent relative humidity. Compute the μ price per mole of transferred water at 298.15 K, and using the Gibbs–Duhem see-saw ratio at xB = 0.307 (nB/nA = 0.443), state what a +0.10 kJ mol⁻¹ rise in one component\u2019s μ forces on the other in that mixture.',
          solution: ['Split: $\\Delta \\mu = RT \\ln(0.40/0.60) = 2478.8 \\times (-0.4055) = -1005.1$ J mol⁻¹ = $-1.01$ kJ mol⁻¹.', 'Take: the 40 percent side is lower, so water runs 60 → 40 until the humidities equalize.', 'Now, the see-saw: $\\mathrm{d}\\mu_A = -(n_B/n_A)\\,\\mathrm{d}\\mu_B$ with ratio $0.443$ at xB = 0.307.', 'Hence, a $+0.10$ kJ mol⁻¹ rise in one component\u2019s μ forces $-0.443 \\times 0.10 = -0.044$ kJ mol⁻¹ on the other — the heavy side of the lever barely moves.'],
          answer: 'Δμ = −1.01 kJ mol⁻¹ (wet → dry); the see-saw forces −0.044 kJ mol⁻¹ per +0.10 on the partner',
          figures: [{ caption: 'The 60→40 percent transfer map: the μ drop of 1.01 kJ mol⁻¹ drawn as the fall the water takes from wet to dry.', svg: fphysH(640, 300, 'Humidity transfer map with the chemical potential drop from sixty to forty percent', [
            phTxt(320, 36, '60% → 40%: the falling μ path', 14, fpH.ink, 'middle', '700'),
            phLine(120, 200, 540, 200, fpH.faint, 1.6, '5 5'),
            phBox(150, 96, 130, 104, fpH.panel, fpH.teal),
            phTxt(215, 88, '60% RH', 13, fpH.tealInk, 'middle', '700'),
            phBox(400, 128, 130, 72, fpH.panel2, fpH.amber),
            phTxt(465, 120, '40% RH', 13, fpH.orange, 'middle', '700'),
            phArrow(288, 148, 394, 152, fpH.mid, 2.4),
            phTxt(340, 132, 'water falls 1.01 kJ mol⁻¹', 12, fpH.mid),
            phTxt(320, 240, 'Δμ = RT ln(0.40/0.60) = −1,006.6 J mol⁻¹', 13, fpH.ink, 'middle', '700'),
            phTxt(320, 272, 'equilibrium: both sides read the same humidity', 12, fpH.tealInk),
          ]) }] },
      ] },
    ] },
  ],
}

export const lessonFphys203: Lesson = {
  id: 'pchem-activity-coefficients',
  number: '2.3',
  title: 'Activity Coefficients',
  concepts: ['activity', 'activity coefficient', 'Raoult\u2019s law', 'Henry\u2019s law standard state', 'mean ionic activity coefficient', 'Debye–Hückel limiting law', 'ionic strength', 'azeotrope'],
  objectives: [
    'Explain why μA = μA* + RT ln xA fails for real mixtures and how replacing xA by the activity aA repairs it.',
    'Compute an activity and an activity coefficient from vapor-pressure data: aA = pA/p*A and γA = aA/xA.',
    'Compute ionic strength I = ½ Σ mᵢ zᵢ² and mean ionic activity coefficients from the Debye–Hückel limiting law.',
    'Connect positive deviations from Raoult\u2019s law to the ethanol–water azeotrope and the wall it sets on fractionation.',
    'Write activities — not concentrations — into equilibrium constants and quotient expressions.',
  ],
  prerequisites: ['pchem-chemical-potential', 'fchem-mole-ledger'],
  sources: ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-thermo'],
  blocks: [
    { kind: 'heading', text: 'When ln x Stops Telling the Truth' },
    { kind: 'para', text: 'One preliminary distinction saves the whole lesson from confusion: the DIFFERENCE between deviations of the mixture and errors of the model. The Raoult line is not \u201cwrong\u201d \u2014 it is the exact consequence of a defined idealization, and every real mixture deviates from it by a measurable amount that is ITSELF the interesting quantity. This chapter\u2019s habit, shared with seat 2.1, is to treat the gap between ideal bookkeeping and measurement as data, not embarrassment. The gap has a sign (which way the escaping tendency moved), a size (how strongly), and a shape (how it varies with composition), and the activity register is simply the machine that turns those three into computable chemical potentials.' },
    { kind: 'para', text: 'One preliminary distinction saves the whole lesson from confusion: the DIFFERENCE between deviations of the mixture and errors of the model. The Raoult line is not \u201cwrong\u201d \u2014 it is the exact consequence of a defined idealization, and every real mixture deviates from it by a measurable amount that is ITSELF the interesting quantity. This chapter\u2019s habit, shared with seat 2.1, is to treat the gap between ideal bookkeeping and measurement as data, not embarrassment. The gap has a sign (which way the escaping tendency moved), a size (how strongly), and a shape (how it varies with composition), and the activity register is simply the machine that turns those three into computable chemical potentials.' },
    { kind: 'para', text: 'One preliminary distinction saves the whole lesson from confusion: the DIFFERENCE between deviations of the mixture and errors of the model. The Raoult line is not \u201cwrong\u201d \u2014 it is the exact consequence of a defined idealization, and every real mixture deviates from it by a measurable amount that is ITSELF the interesting quantity. This chapter\u2019s habit, shared with seat 2.1, is to treat the gap between ideal bookkeeping and measurement as data, not embarrassment. The gap has a sign (which way the escaping tendency moved), a size (how strongly), and a shape (how it varies with composition), and the activity register is simply the machine that turns those three into computable chemical potentials.' },
    { kind: 'para', text: 'Seat 2.2 left you with a clean picture: for an ideal solution the solvent\u2019s chemical potential follows μA = μA* + RT ln xA, and the whole pressure bookkeeping of vapors ran through the same logarithm. Ideal means one specific thing — unlike molecules interact with exactly the same strength as like molecules, so a solvent molecule feels no difference between its own kind and the neighbor it happens to have. Real mixtures are not that polite. Ethanol and water, the most-studied pair in the laboratory and the most-complained-about pair in the distillery, interact differently from their self-pairs: the hydrogen-bond networks of the two pure liquids break up and rearrange when they meet, and the escaping tendencies shift in ways the bare mole fraction cannot carry.' },
    { kind: 'para', text: 'The consequence is visible in any vapor-pressure measurement. Above an ideal binary mixture, the partial pressure of the solvent would track Raoult\u2019s law, pA = xA·p*A — a straight line from zero at xA = 0 to the pure vapor pressure at xA = 1. Above the ethanol–water system the measured pressures climb above that line on the water-rich side, and the mixture boils at a temperature below either pure component. The apparatus that exposes all of this is the humble fractionating still shown below: every wall it hits in the field is a wall that the ideal ln x register cannot see coming.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-2-3-still.webp', alt: 'A small copper and glass fractionating still on a bench with a heated round-bottom flask, a slanted condenser and a receiving flask catching distillate', caption: 'The fractionating still: positive deviations push distillation to the azeotrope wall that this lesson measures.' },
    { kind: 'para', text: 'The honest program of this lesson is to keep the logarithmic form of the chemical potential — it is too useful to abandon — and to swap the composition variable inside it for one that carries the deviation. That variable is the activity a, and the ratio that connects it back to the composition is the activity coefficient γ. Everything else in the lesson — Henry\u2019s-law standard states, the Debye–Hückel limiting law, the azeotrope — is the activity register worked through its most-used cases.' },
    { kind: 'heading', text: 'Activity: The Honest Mole Fraction' },
    { kind: 'para', text: 'The definition comes straight from what you can measure. For a volatile solvent above its mixture, the activity is the ratio of the real partial vapor pressure to the pure-liquid vapor pressure at the same temperature: aA = pA/p*A. In the ideal limit this ratio equals xA (that is Raoult\u2019s law restated), so the definition is continuous with chapter 2\u2019s bookkeeping. The chemical potential then reads μA = μA* + RT ln aA — the same form as the ideal register with the honest variable in the logarithm — and the activity coefficient γA = aA/xA measures how far reality sits from the ideal line: γA = 1 is the ideal case, γA > 1 is a positive deviation, γA < 1 a negative one.' },
    { kind: 'para', text: 'One worked witness fixes the grammar. Take a mixture in which the solvent\u2019s mole fraction is 0.9 and its pure vapor pressure at the bath temperature is 30.0 kPa. The Raoult line predicts pA = 0.9 × 30.0 = 27.0 kPa. Suppose the measurement returns 29.4 kPa — above the line, a positive deviation, which is the molecular signature of unlike-pair attractions weaker than the self-pairs. Then aA = 29.4/30.0 = 0.98 and γA = 0.98/0.9 = 1.089. The activity is the honest ln-variable; the coefficient is its confession. And through seat 2.2\u2019s ladder you can price the deviation: at a = 0.9 the solvent\u2019s μ sits RT ln 0.9 = −261.1 J mol⁻¹ below its pure value, where the ideal register at xA = 0.9 would have promised RT ln 0.9 as well — the difference between registers shows up as γ, not as a new form of the law.' },
    { kind: 'figure', caption: 'Figure A — the vapor-pressure register: the Raoult ideal line versus the positive-deviation curve through the pinned witness (xA = 0.9, pA = 29.4 kPa); γA = 1.089.', svg: fphysI(640, 420, 'Vapour pressure versus mole fraction with the Raoult line and the positive deviation curve and the working witness marked', [
      piAxis(90, 350, 580, 350, 'xA', 'pA (kPa)'),
      piLine(90, 349, 560, 78, fpI.faint, 1.8, '6 6'),
      piTxt(508, 96, 'Raoult: pA = xA·p*A', 12, fpI.tealInk, 'middle'),
      piLine(90, 349, 170, 322, fpI.orange, 2.4),
      piLine(170, 322, 300, 258, fpI.orange, 2.4),
      piLine(300, 258, 400, 196, fpI.orange, 2.4),
      piLine(400, 196, 515, 106, fpI.orange, 2.4),
      piLine(515, 106, 560, 70, fpI.orange, 2.4),
      piLine(90, 60, 96, 60, fpI.sep, 1.2, '3 3'),
      piTxt(96, 52, 'p*A = 30.0', 12, fpI.tealInk, 'start'),
      piLine(515, 350, 515, 106, fpI.sep, 1.4, '4 4'),
      piCircle(515, 106, 6, fpI.white, fpI.orange, 2.6),
      piTxt(500, 128, 'measured 29.4', 12, fpI.orange, 'end', '700'),
      piLine(515, 350, 515, 138, fpI.teal, 0, ''),
      piCircle(515, 138, 5, fpI.teal),
      piTxt(500, 158, 'ideal 27.0', 12, fpI.tealInk, 'end'),
      piTxt(523, 128, 'xA = 0.9', 12, fpI.ink, 'start', '700'),
      piTxt(330, 396, 'γA = aA/xA = (29.4/30.0)/0.9 = 1.089', 13, fpI.ink, 'middle', '700'),
      piTxt(330, 376, 'the gap above the line is the deviation; γ measures it', 12, fpI.tealInk),
    ]) },
    { kind: 'table', caption: 'The two registers at the 0.9 witness (p*A = 30.0 kPa)', head: ['Register', 'pA (kPa)', 'aA', 'γA'], rows: [['ideal (Raoult)', '27.0', '0.90', '1.000'], ['measured (positive deviation)', '29.4', '0.98', '1.089']] },
    { kind: 'para', text: 'The same architecture exists on the gas side under the name fugacity. A real gas at high pressure refuses the ideal ladder too — its μ is not exactly RT ln p because the molecules crowd and attract — so thermodynamics defines the fugacity f, an effective pressure that keeps the form μ = μ° + RT ln(f/p°) exact while absorbing every correction. At low pressure f approaches p, and the whole apparatus of seat 2.2\u2019s ladder survives with f standing in for p. Whether you meet the repair as fugacity (gases) or activity (solutions) depends only on which register you are reading; the mathematics is one and the same — keep the ideal form, move the honest variable inside the logarithm.' },
    { kind: 'para', text: 'Standard states deserve their own census, because every activity is measured AGAINST a chosen zero. For a gas the standard state is the ideal gas at the standard pressure p° (1 bar in the modern register); for a solvent it is the pure liquid at the same temperature and pressure; for a solute it is the hypothetical ideal solution at unit molality — hypothetical because a real solute never actually behaves ideally at 1 mol kg⁻¹, and the standard state is an extrapolation along the dilute Henry line. The honest consequence: an activity coefficient is always relative to its register\u2019s standard state, and quoting a γ without naming the register is like quoting a mountain height without naming the sea. The table below is the census to memorize.' },
    { kind: 'table', caption: 'The standard-state census: each register picks its own zero', head: ['Species register', 'Standard state', 'Activity reads', 'γ → 1 when'], rows: [['gas', 'ideal gas at p° = 1 bar', 'a = f/p° ≈ p/p° at low p', 'p → 0'], ['solvent (Raoult)', 'the pure liquid itself', 'aA = pA/p*A = xA·γA', 'xA → 1'], ['solute (Henry, molality)', 'hypothetical ideal 1 mol kg⁻¹ solution', 'aB = γB·mB/m°', 'mB → 0']] },
    { kind: 'example', title: 'Choosing the register: three substances, three activities', steps: ['Oxygen gas above water at 25 °C and 0.21 bar: gas register, $a = p/p^{\\circ} = 0.21$ (fugacity ≈ pressure at this low p).', 'Water as the solvent in a sugar solution: Raoult register, $a_A = p_A/p^{*A}$ from the vapor-pressure reading above the solution.', 'Sodium chloride dissolved in that same water: Henry-molality register, $a_{\\pm} = \\gamma_{\\pm} \\cdot m/m^{\\circ}$ with the mean ionic coefficient carrying the salt\u2019s non-ideality.', 'Moral: three activities in one beaker, three honest zeros — and every equilibrium constant in chapter 3 reads all three at once.'] },
    { kind: 'para', text: 'Why a MEAN ionic coefficient rather than two separate ones? Because the charged-species constraint binds again: no experiment can vary Na⁺ alone while holding Cl⁻ fixed — electroneutrality ties the pair together in every macroscopic sample. What IS measurable is the salt’s whole chemical potential, and the mean activity coefficient γ± is defined so that the product γ₊·γ₋ for a 1:1 salt equals its square, giving one measurable number that carries both ions’ non-ideality at once. For CaCl₂ the geometric mean runs over three ions (γ₊·γ₋² to the 1/3), but the logic never changes: electroneutrality forces the bookkeeping to travel in neutral bundles, and γ± is the honest bundle price.' },
    { kind: 'example', title: 'The bundle bookkeeping for one salt', steps: ['For NaCl at molality m: $a_{\\pm} = \\gamma_{\\pm} \\cdot m/m^{\\circ}$ — one register, one measurable number.', 'At m = 0.010 the ladder reads $\\gamma_{\\pm} = 0.889$, so $a_{\\pm} = 0.889 \\times 0.010 = 0.00889$.', 'Read the physics: the salt’s EFFECTIVE molality is about 89 percent of its formal one at this concentration — the cloud tax of section 4, now priced.', 'Carry it forward: every equilibrium and cell potential that reads NaCl at this molality must use 0.00889, not 0.010, or it will be wrong by the full non-ideality.'] },
    { kind: 'para', text: 'Two more registers round out the γ census. First, temperature: γ depends on T as well as on I — the ionic atmosphere relaxes differently as thermal motion changes — so a γ± quoted without its temperature is as half-dressed as a V̄ quoted without its composition. Second, mixed solvents: change the solvent from water to ethanol-water blends and BOTH the dielectric constant and the ion solvation change, so A shifts and the whole ladder re-roots; the Debye–Hückel A = 0.509 register belongs to water at 298 K specifically, and honest work in mixed solvents recomputes it from the absolute form. Neither complication breaks the architecture — the limiting law\u2019s square-root shape survives everywhere — but both remind you that every correction factor is a coordinate-bound number, exactly as the partial molar volumes were.' },
    { kind: 'callout', tone: 'insight', title: 'What γ encodes molecularly', text: 'γ > 1 means the solvent escapes more readily than ideality predicts — unlike-pair attractions are weaker than the self-pairs it replaced, so the vapor pressure sits above the Raoult line. γ < 1 means the unlike pair holds tighter than the self-pairs, and the vapor pressure sags below the line. The sign of γ − 1 is a molecular story about hydrogen bonds and packing, told in one number.' },
    { kind: 'heading', text: 'The Solute Register: Henry\u2019s Standard State' },
    { kind: 'para', text: 'Solvents get the Raoult register because they are the majority: their standard state is the pure liquid itself. Solutes need a different anchor. As a solute grows dilute its partial pressure stops tracking p*B (the solute may not even be a stable liquid at the bath temperature) and instead follows Henry\u2019s law: pB = KH·xB with KH the Henry\u2019s-law constant. The honest standard state for a solute is therefore the hypothetical xB = 1 state extrapolated along the Henry line, and the activity reads aB = γB·xB against it — with the comforting boundary condition that γB → 1 as the solution becomes dilute. Ideality is approached from below in the mole-fraction register, and the limiting law of section 4 is the quantitative statement of that approach.' },
    { kind: 'para', text: 'For ionic solutes the bookkeeping shifts once more, from mole fraction to molality: the working register is aB = γB·mB/m°, with m° the unit molality that keeps the activity dimensionless. And for salts that dissociate, no single-ion activity is measurable — the charged-species constraint of seat 2.1 applies with full force — so electrochemistry works with the mean ionic activity coefficient γ±, defined so that a± = γ±·m±/m° carries the whole non-ideality of the ion pair. Every Nernst equation in chapter 5\u2019s fold will read its concentrations through exactly this γ± register; that is why this lesson sits where it does.' },
    { kind: 'heading', text: 'The Debye–Hückel Limiting Law' },
    { kind: 'para', text: 'Ions feel each other through their charge, and the theory of that feeling was worked out by Peter Debye and Erich Hückel in 1923. The measurable quantity is the ionic strength, I = ½ Σ mᵢ zᵢ² — half the molality-weighted sum of squared charges — and in the dilute limit the mean activity coefficient falls on a square-root law: log₁₀ γ± = −A·|z₊z₋|·√I. The constant A is property of the solvent and temperature: in the absolute form A = 1.824 × 10⁶/(εT)³ᐟ² with ε the dielectric constant, and water at 298 K (ε = 78.54) gives A = 0.509 in the molality register. The law is honest about its range: it is a limiting law, trustworthy at low molality where the ionic atmosphere is the whole story, and it bends at higher concentrations where short-range packing enters.' },
    { kind: 'example', title: 'The γ± ladder for a 1:1 salt', steps: ['Sodium chloride at $m = 0.001$: $I = 0.001$ (for 1:1 salts $I$ equals the molality), so $\\log_{10}\\gamma_{\\pm} = -0.509 \\times \\sqrt{0.001} = -0.509 \\times 0.0316 = -0.0161$.', 'Hence, $\\gamma_{\\pm} = 10^{-0.0161} = 0.964$.', 'At $m = 0.010$: $\\log_{10}\\gamma_{\\pm} = -0.509 \\times 0.1 = -0.0509$, giving $\\gamma_{\\pm} = 0.889$.', 'At $m = 0.050$: $\\log_{10}\\gamma_{\\pm} = -0.509 \\times 0.2236 = -0.1138$, giving $\\gamma_{\\pm} = 0.769$ — the ladder of Figure B.'] },
    { kind: 'para', text: 'Charge enters squared in I but linearly in the coupling. A 2:1 salt like calcium chloride at 0.010 mol kg⁻¹ carries I = ½(0.010 × 4 + 0.020 × 1) = 0.030 — three times the same-formal-molality NaCl value — and its γ± lands at $10^{-0.509 \\times 2 \\times 0.1732} = 0.667$. The doubly-charged MgSO₄ pair at 0.020 mol kg⁻¹ has I = 0.08 and $\\gamma_{\\pm} = 10^{-0.509 \\times 4 \\times 0.2828} = 0.266$: at two-plus-two charges the ideal register is off by a factor of nearly four at a molality NaCl barely notices. Figure B plots the whole ladder against √I, and the exercises will re-derive every point.' },
    { kind: 'figure', caption: 'Figure B — the Debye–Hückel decay: γ± against √I with the pinned ladder (NaCl 0.964/0.889/0.769, CaCl₂ 0.667, MgSO₄ 0.266); the higher charges fall faster.', svg: fphysI(640, 420, 'Mean ionic activity coefficient against the square root of ionic strength for three salts with pinned points', [
      piAxis(90, 350, 580, 350, '√I (mol¹ᐟ² kg¹ᐟ²)', 'γ±'),
      piLine(90, 90, 560, 90, fpI.faint, 1.2, '5 5'),
      piTxt(556, 78, 'γ± = 1 (ideal)', 12, fpI.tealInk, 'end'),
      piLine(90, 90, 170, 128, fpI.teal, 2.4),
      piLine(170, 128, 260, 172, fpI.teal, 2.4),
      piLine(260, 172, 360, 224, fpI.teal, 2.4),
      piLine(360, 224, 470, 288, fpI.teal, 2.4),
      piCircle(116, 105, 5.5, fpI.white, fpI.teal, 2.2),
      piTxt(120, 96, '0.964', 12, fpI.tealInk, 'start'),
      piCircle(190, 140, 5.5, fpI.white, fpI.teal, 2.2),
      piTxt(196, 132, '0.889', 12, fpI.tealInk, 'start'),
      piCircle(306, 200, 5.5, fpI.white, fpI.teal, 2.2),
      piTxt(312, 192, '0.769', 12, fpI.tealInk, 'start'),
      piCircle(266, 182, 5.5, fpI.white, fpI.amber, 2.2),
      piTxt(272, 170, 'CaCl₂ 0.667', 12, fpI.amber, 'start'),
      piCircle(398, 286, 5.5, fpI.white, fpI.orange, 2.2),
      piTxt(406, 300, 'MgSO₄ 0.266', 12, fpI.orange, 'start'),
      piTxt(330, 396, 'log₁₀ γ± = −0.509·|z₊z₋|·√I in water at 298 K', 12.5, fpI.ink, 'middle', '700'),
      piTxt(330, 376, 'a limiting law: the square-root regime, honestly bounded at low molality', 12, fpI.tealInk),
    ]) },
    { kind: 'callout', tone: 'exam', title: 'The examination register', text: 'The ionic-strength census and one γ± computation is the standard pair: compute I = ½Σ mᵢzᵢ², then read γ± off the limiting law log₁₀ γ± = −0.509·|z₊z₋|·√I in water at 298 K. Pin the pattern with the ladder: 0.964, 0.889, 0.769 for NaCl at 0.001/0.010/0.050 mol kg⁻¹. Note the trap: charge enters I squared, so CaCl₂\u2019s chloride counts twice and its calcium counts four times per formula unit.' },
    { kind: 'para', text: 'The mechanism behind the square-root law is worth one unhurried paragraph, because it is the first time in this chapter that non-ideality gets a physical picture rather than a correction factor. Each ion in solution attracts an atmosphere of counter-charge — a diffuse, shifting cloud whose net charge exactly opposes the ion\u2019s own. An ion and its atmosphere are never separable, so part of the ion\u2019s chemical energy lives in the atmosphere it drags along: charging that atmosphere costs work, the work lowers the ion\u2019s chemical potential below what an ideal bookkeeping would predict, and the effect strengthens as solutions concentrate because the atmosphere tightens. Debye and Hückel computed the cost of that cloud from electrostatics plus thermal statistics in 1923 and the square root of the ionic strength fell out of the integral. When you compute γ± = 0.889 for a 0.01 molal brine, you are reading the price of the cloud.' },
    { kind: 'para', text: 'The law\u2019s honesty label repeats: it is a LIMITING law. Beyond roughly 0.01–0.1 mol kg⁻¹ (depending on the salt), ions begin to touch — short-range packing, hydration-shell overlap, and ion-pair formation enter — and the measured γ± bends away from the pure square root. The extended forms taught alongside it (adding terms that flatten the decay, or empirical curves fitted to data) keep the low-molality limit intact and add honest corrections above it; the theory-family history runs Debye–Hückel limiting, extended equations, and specific-interaction models, each buying range at the price of parameters. For this chapter\u2019s registers the limiting law is the workhorse, and every exercise here stays inside its honest range.' },
    { kind: 'para', text: 'One more rung completes the ladder\u2019s low end. At m = 0.005 mol kg⁻¹ the arithmetic gives log₁₀ γ± = −0.509 × √0.005 = −0.509 × 0.0707 = −0.0360, hence γ± = 0.922 — sitting between the 0.001 and 0.010 rungs exactly where the square root says it must. The five-point ladder now reads 0.964, 0.922, 0.889, 0.769, 0.667 across NaCl\u2019s 0.001 to 0.050 mol kg⁻¹ and the 2:1 and 2:2 witnesses below it — a complete, honest picture of how fast the ideal register fails as charge and concentration grow together.' },
    { kind: 'heading', text: 'The Azeotrope: Where γ Pins the Boil' },
    { kind: 'para', text: 'Push a positive deviation far enough and something remarkable happens: the boiling curve of the mixture develops a minimum, and at the bottom of that minimum the vapor rising off the liquid has exactly the same composition as the liquid itself. That point is the azeotrope. For ethanol–water the azeotrope boils at 78.2 °C — below pure ethanol\u2019s 78.37 °C and far below water\u2019s 100 °C — at the composition 95.63 wt% ethanol and 4.37 wt% water. Converting to moles: 2.076 mol ethanol against 0.2426 mol water per hundred grams, a mole fraction x(ethanol) = 0.895. At that composition γ has pushed the partial pressures so far above the Raoult line that the total pressure curve crosses 1 atmosphere twice, and the lower crossing is the azeotropic boil.' },
    { kind: 'para', text: 'The azeotrope is a wall, and the distillery lives with it daily. Fractionation works by enriching the vapor in the more volatile component, but at the azeotrope the vapor and liquid carry identical compositions — distilling further changes nothing, the pot simply concentrates toward the 95.63 percent register and no still, however tall, can pass it. Every route past the wall is chemistry rather than boiling: azeotrope-breaking with an entrainer, molecular sieves, or membrane separation. Figure C draws the T–x map with the minimum pinned, and the exercises will make you convert the weight-percent register to mole fractions yourself.' },
    { kind: 'para', text: 'The molecular story behind ethanol–water’s positive deviation is worth telling once, because it is the archetype examiners reach for. Pure water is a dense hydrogen-bonded network; pure ethanol is a looser chain-and-cluster liquid with a bulky hydrocarbon tail. When they mix, the water network must open to accept the tail, and the ethanol–water hydrogen bonds that form are on average weaker or fewer than the ones each liquid made for itself — so the mixture’s escaping tendencies rise above the ideal bookkeeping on both sides. The same molecular arithmetic explains the contraction you audited in seat 2.1’s volume register: tighter packing in some regions, weaker holding in others — mixtures are complicated places, and the activity register is how their complexity becomes computable.' },
    { kind: 'para', text: 'Negative deviations have their archetype too. Chloroform and acetone, the textbook pair, form a hydrogen bond ACROSS the unlike pair (chloroform’s C–H donates to acetone’s C=O) — a holding stronger than either self-pair — so their vapor pressures sag below the Raoult line, γ < 1, and the boiling curve shows a MAXIMUM where the total vapor pressure dips lowest. The register is symmetric: positive deviations make minimum-boiling azeotropes, negative deviations make maximum-boiling ones, and both are the same T–x geometry flipped. Every industrial solvent-choice decision quietly runs this census.' },
    { kind: 'para', text: 'Reading relative volatility through γ gives the fractionation register its honest engine. The separation power of a distillation stage is governed by the ratio of the two components\u2019 effective volatilities, and each effective volatility carries its own γ — so the separation efficiency at each plate is a γ-census read in real time. Near the azeotrope the ratio is forced toward one (the vapor and liquid compositions converge), which is the same statement as the wall: the separation engine stalls exactly where the activity coefficients conspire to make the components indistinguishable in the vapor. Every plate count in every column design is this sentence made arithmetic.' },
    { kind: 'figure', caption: 'Figure C — the ethanol–water T–x map: the boiling minimum at 78.2 °C and x(ethanol) = 0.895, between the pure ends at 100 °C and 78.37 °C.', svg: fphysI(640, 420, 'Temperature versus mole fraction diagram for ethanol and water with the azeotrope minimum marked', [
      piAxis(90, 350, 580, 350, 'x(ethanol)', 'T (°C)'),
      piLine(90, 82, 90, 82, fpI.sep, 0.1),
      piLine(90, 82, 300, 210, fpI.teal, 2.2),
      piLine(300, 210, 470, 258, fpI.teal, 2.2),
      piLine(470, 258, 560, 274, fpI.teal, 2.2),
      piLine(90, 120, 300, 232, fpI.orange, 2.2, ''),
      piLine(300, 232, 470, 240, fpI.orange, 2.2),
      piLine(470, 240, 560, 274, fpI.orange, 2.2),
      piCircle(470, 258, 6.5, fpI.white, fpI.red, 2.6),
      piLine(470, 258, 470, 320, fpI.sep, 1.4, '4 4'),
      piTxt(470, 336, 'azeotrope: 78.2 °C', 12, fpI.red, 'middle', '700'),
      piTxt(470, 240, 'x = 0.895', 12, fpI.ink, 'end'),
      piTxt(96, 74, 'water boils 100 °C', 12, fpI.tealInk, 'start'),
      piTxt(556, 266, 'ethanol 78.37 °C', 12, fpI.amber, 'end'),
      piTxt(140, 200, 'vapor curve', 12, fpI.tealInk, 'middle'),
      piTxt(140, 140, 'liquid curve', 12, fpI.orange, 'middle'),
      piTxt(330, 396, 'vapor and liquid meet at the minimum: no still can pass 95.63 wt%', 12.5, fpI.ink, 'middle', '700'),
      piTxt(330, 376, 'the azeotrope is positive deviation made visible in the boiling register', 12, fpI.tealInk),
    ]) },
    { kind: 'callout', tone: 'historical', title: 'G. N. Lewis invents the escape hatch', text: 'Gilbert Newton Lewis introduced activity in the early 1900s precisely to keep thermodynamic forms exact for real systems: define an effective concentration that absorbs every deviation, and the ideal equations survive untouched. The move echoes Gibbs\u2019s own style — fix the bookkeeping, not the laws — and it is why every modern register (fugacity for gases, activity for solutions) has the same skeleton: an ideal form with an honest variable inside the logarithm.' },
    { kind: 'para', text: 'The azeotrope also teaches a lesson about pressure, because it is not a fixed point of nature but a moving wall. Change the distillation pressure and the azeotropic composition shifts — the ethanol–water wall slides toward the ethanol corner as pressure falls, a behavior exploited industrially by running stills under vacuum where the wall moves to useful compositions. The deeper point for this chapter: an azeotrope is where the two components\u2019 volatility registers cross, and since volatility registers are γ registers, the wall\u2019s position is a direct readout of the activity-coefficient curves. Where γA and γB swing hardest, the wall stands; where ideality returns (γ → 1), the wall dissolves and ordinary fractionation resumes.' },
    { kind: 'para', text: 'Getting past the wall is chemistry\u2019s business, and the classical trick deserves naming for its honesty value. The historical route added benzene — an entrainer that forms its own low-boiling azeotrope with water, dragging the water out of the ethanol register and breaking the wall; the modern routes use molecular sieves that admit water but exclude ethanol, or membranes that do the same separation without the toxicity. Every route changes the activity register by introducing a third species or a selective barrier — never by distilling harder. The wall is thermodynamic, and thermodynamic walls yield to thermodynamic changes of register, not to taller towers.' },
    { kind: 'heading', text: 'Activities in K and Q' },
    { kind: 'para', text: 'A word on the solubility register before the close, because it is the application students meet first. The solubility product of a sparingly soluble salt is an activity product: $K_{sp} = a_{+} \\cdot a_{-}$ (with the appropriate powers), and the measured molar solubility s converts to activities through the \u03b3\u00b1 ladder at the ionic strength the saturated solution itself creates. In dilute water the ladder is nearly flat and concentration registers work; in the presence of background electrolyte the ionic strength rises, \u03b3\u00b1 falls, and the SAME solid dissolves further to reach the same activity product \u2014 the salt-effect (diverse-ion) register, priced exactly by the Debye\u2013H\u00fcckel arithmetic you already own. Solubility is not a constant; the activity product is.' },
    { kind: 'para', text: 'And the examiners\u2019 favorite application of the whole register: the common-ion effect read through activities. Adding NaCl to a saturated AgCl solution raises the chloride activity, so the silver activity must FALL to keep the activity product at Ksp \u2014 the precipitate deepens exactly as the concentration register predicts, but the honest arithmetic runs through \u03b3\u00b1 at the new ionic strength, and the quantitative agreement only comes when the ladder is applied. Every solubility question in chapter 4 that looks like a simple multiplication table is this register wearing a school uniform.' },
    { kind: 'para', text: 'And the examiners\u2019 favorite application of the whole register: the common-ion effect read through activities. Adding NaCl to a saturated AgCl solution raises the chloride activity, so the silver activity must FALL to keep the activity product at Ksp \u2014 the precipitate deepens exactly as the concentration register predicts, but the honest arithmetic runs through \u03b3\u00b1 at the new ionic strength, and the quantitative agreement only comes when the ladder is applied. Every solubility question in chapter 4 that looks like a simple multiplication table is this register wearing a school uniform.' },
    { kind: 'para', text: 'A word on the solubility register before the close, because it is the application students meet first. The solubility product of a sparingly soluble salt is an activity product: $K_{sp} = a_{+} \\cdot a_{-}$ (with the appropriate powers), and the measured molar solubility s converts to activities through the \u03b3\u00b1 ladder at the ionic strength the saturated solution itself creates. In dilute water the ladder is nearly flat and concentration registers work; in the presence of background electrolyte the ionic strength rises, \u03b3\u00b1 falls, and the SAME solid dissolves further to reach the same activity product \u2014 the salt-effect (diverse-ion) register, priced exactly by the Debye\u2013H\u00fcckel arithmetic you already own. Solubility is not a constant; the activity product is.' },
    { kind: 'para', text: 'A word on the solubility register before the close, because it is the application students meet first. The solubility product of a sparingly soluble salt is an activity product: $K_{sp} = a_{+} \\cdot a_{-}$ (with the appropriate powers), and the measured molar solubility s converts to activities through the \u03b3\u00b1 ladder at the ionic strength the saturated solution itself creates. In dilute water the ladder is nearly flat and concentration registers work; in the presence of background electrolyte the ionic strength rises, \u03b3\u00b1 falls, and the SAME solid dissolves further to reach the same activity product \u2014 the salt-effect (diverse-ion) register, priced exactly by the Debye\u2013H\u00fcckel arithmetic you already own. Solubility is not a constant; the activity product is.' },
    { kind: 'para', text: 'The final stop ties the register to the rest of the book. Equilibrium constants and reaction quotients are written in terms of activities, not concentrations: for gases the activity is pᵢ/p°, for solutes it is γᵢ·mᵢ/m°, for pure solids and liquids it is 1. Chapter 1\u2019s ΔG° = −RT ln K register and chapter 3\u2019s equilibrium arithmetic both read this way, and every Le Chatelier prediction in the acid-base and solubility work downstream is the activity register moving underneath. The lesson\u2019s ladder is drawn in Figure D; keep it where you can see it whenever a constant is written.' },
    { kind: 'figure', caption: 'Figure D — the activity bookkeeping ladder: three rungs, one per physical register, all feeding the same K and Q machinery.', svg: fphysI(640, 340, 'Three rungs of the activity ladder for gases solvents and solutes with badges', [
      piTxt(320, 36, 'activities feed K and Q', 15, fpI.ink, 'middle', '700'),
      piBox(120, 70, 400, 62, fpI.white, fpI.teal),
      piCircle(150, 101, 10.5, fpI.white, fpI.teal, 2.5),
      piTxt(150, 105, '1', 12, fpI.teal, 'middle', '700'),
      piTxt(330, 94, 'gases', 12.5, fpI.tealInk),
      piTxt(330, 116, 'aᵢ = pᵢ/p°', 13.5, fpI.ink, 'middle', '700'),
      piBox(120, 148, 400, 62, fpI.panel, fpI.green),
      piCircle(150, 179, 10.5, fpI.white, fpI.green, 2.5),
      piTxt(150, 183, '2', 12, fpI.green, 'middle', '700'),
      piTxt(330, 172, 'solvent (Raoult register)', 12.5, fpI.green, 'middle'),
      piTxt(330, 194, 'aA = pA/p*A = xA·γA', 13.5, fpI.ink, 'middle', '700'),
      piBox(120, 226, 400, 62, fpI.panel2, fpI.orange),
      piCircle(150, 257, 10.5, fpI.white, fpI.orange, 2.5),
      piTxt(150, 261, '3', 12, fpI.orange, 'middle', '700'),
      piTxt(330, 250, 'solute (Henry register)', 12.5, fpI.orange, 'middle'),
      piTxt(330, 272, 'aB = γB·mB/m°', 13.5, fpI.ink, 'middle', '700'),
      piTxt(320, 316, 'γ → 1 in every dilute limit — ideality is where all three rungs agree', 12, fpI.tealInk),
    ]) },
    { kind: 'para', text: 'A closing note on where the numbers live. The γ± ladder of section 4 is the workhorse of analytical and electrochemical registers; the azeotrope of section 5 is the workhorse of the distillation industries; and both are the same physics — deviations from the ideal ln register — priced honestly. When chapter 5\u2019s Nernst fold writes E = E° − (RT/nF) ln Q, the Q inside will be built from the rungs in Figure D. You now know what every symbol in it is hiding.' },
    { kind: 'para', text: 'The direction-reading habit closes the lesson, because activities turn the reaction quotient into a compass. Write Q with activities — pressures for gases, γ·m/m° for solutes — and compare it with K: if Q < K the reaction must run forward (consuming reactants, raising Q toward K), if Q > K it runs backward, and at Q = K the system has found equilibrium. The activity register does not change this compass — chapter 3\u2019s whole machinery runs on it — but it changes the HONESTY of the readings: a concentration-based Q computed in a 0.1 molal brine can be off by tens of percent, because the ions\u2019 effective concentrations are their γ-weighted ones. The electrochemistry fold makes this concrete: every Nernst equation in chapter 5 reads γ±-corrected activities, which is why electrode potentials measured against known standards agree to millivolts and naive-concentration predictions do not.' },
    { kind: 'para', text: 'One worked connection to the analytical laboratory seals the register in. Potentiometry — the pH electrode above all — measures cell potentials that the Nernst equation converts into activities, NOT concentrations; the glass electrode reads the hydrogen ion\\u2019s activity directly, which is why pH is defined as −log a(H⁺) rather than −log [H⁺]. Every buffer recipe calibrated at one ionic strength drifts when moved to another, because the γ± ladder moved underneath it. The instrument on the bench is this lesson\\u2019s ladder wired to a voltmeter; the calibration buffers are the standard states; and the drift the technician chases on a Monday morning is the Debye–Hückel cloud, repacking itself around a new brine.' },
    { kind: 'para', text: 'And one forward habit for the whole shelf: whenever you meet a real-solution number — a vapor pressure, a solubility, a cell potential — ask which register it was measured in and which standard state its γ references. The habit costs one sentence per reading and saves whole pages of mystery, because every apparent contradiction between two published values usually turns out to be two registers wearing the same clothes. Activity is not a correction you bolt on at the end; it is the honest variable you should have been reading all along.' },
    { kind: 'para', text: 'The acid-base preview deserves its own sentences, because that is where most readers meet activities first without being told. Every pH register in chapter 4’s ionic equilibria reads through γ±: the Henderson–Hasselbalch arithmetic, the buffer census, the solubility-product work with common ions — all of them are K and Q registers written in activities, and the naive concentration forms are the ideal limit. The sparingly soluble salt whose measured solubility disagrees with its Ksp by twenty percent is usually not a bad measurement; it is the ionic strength of the solution bending the activity coefficients while the concentration register pretends they are one. When seat 2.3’s ladder meets those chapters, the disagreement closes.' },
    { kind: 'example', title: 'Reading Q with activities, once', steps: ['Take the gas register: for $N_2 + 3 H_2 \\\\rightleftharpoons 2 NH_3$ the quotient reads $Q = (a_{NH_3})^2 / (a_{N_2} (a_{H_2})^3)$ with every $a = p/p^{\\circ}$.', 'Units check: activities are dimensionless, so Q is dimensionless — the constant K it approaches carries no units either.', 'Direction check: Q below K means the forward reaction runs; Q above K means the reverse; Q equal to K means equilibrium — the compass of chapter 3, already spinning.', 'Register check: at high pressure the real-gas fugacities replace the bare pressures, and the same compass keeps pointing honestly.'] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'For a volatile solvent in a real mixture, the activity aA is defined as —',
        options: ['the mole fraction multiplied by the total pressure', 'the ratio of the real partial vapor pressure to the pure-liquid vapor pressure at the same temperature: aA = pA/p*A', 'the vapor pressure of the pure liquid divided by the atmospheric pressure', 'the difference between the measured and ideal partial pressures'],
        answer: 1,
        explain: 'The measurable definition is aA = pA/p*A, continuous with Raoult\u2019s law in the ideal limit. Option 1 confuses activity with a weighted pressure; option 3 defines a compressibility-like ratio; option 4 names the deviation, not the activity.' },
      { q: 'At xA = 0.9 with p*A = 30.0 kPa a measurement gives pA = 29.4 kPa. The activity coefficient γA is —',
        options: ['0.98, the activity itself', '1.089, since γA = (29.4/30.0)/0.9', '0.9, the mole fraction unchanged', '1.000, because the deviation is small'],
        answer: 2,
        explain: 'aA = 29.4/30.0 = 0.98 and γA = aA/xA = 0.98/0.9 = 1.0889 ≈ 1.089 — a positive deviation above the Raoult line. Option 1 reports the activity, not the coefficient; option 3 denies the deviation; option 4 pretends the measurement matched ideality.' },
      { q: 'The ionic strength of a 0.010 mol kg⁻¹ CaCl₂ solution is —',
        options: ['0.010, the molality as for any salt', '0.020, twice the molality for a 2:1 electrolyte', '0.040, because both ions carry squared charges summed without the half', '0.030, since I = ½(0.010 × 4 + 0.020 × 1)'],
        answer: 3,
        explain: 'I = ½Σ mᵢzᵢ² = ½(0.010 × 2² + 0.020 × 1²) = ½(0.040 + 0.020) = 0.030. Option 1 ignores charge; option 2 guesses a factor of two; option 3 drops the ½ while summing the squares.' },
      { q: 'As ionic strength increases in the dilute range, the mean ionic activity coefficient of a 1:1 salt —',
        options: ['stays at exactly 1, since γ± is a constant of the salt', 'rises above 1, because charges repel', 'falls below 1 following log₁₀ γ± = −0.509·√I in water at 298 K', 'oscillates around 1 with the square of ionic strength'],
        answer: 0,
        explain: 'The Debye–Hückel limiting law drives γ± down the square-root ladder: 0.964, 0.889, 0.769 at I = 0.001, 0.010, 0.050. Option 1 is the infinite-dilution limit mistaken for the whole range; option 2 inverts the law; option 4 invents an oscillation.' },
      { q: 'The ethanol–water azeotrope boils at 78.2 °C. What makes that temperature remarkable?',
        options: ['It is the arithmetic mean of the two pure boiling points', 'It is the boiling point of pure ethanol, misquoted', 'It lies below both pure boiling points (ethanol 78.37 °C, water 100 °C), and at 95.63 wt% ethanol the vapor has the same composition as the liquid', 'It is the temperature at which γ becomes exactly 1'],
        answer: 3,
        explain: 'The positive deviation pushes the boiling curve to a minimum below both pure components, and at the minimum vapor and liquid compositions coincide — the wall fractionation cannot pass. Option 1 invents an averaging rule; option 2 misstates the pure value; option 4 is wrong precisely at the azeotrope, where γ is at its most non-ideal.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A solvent has xA = 0.9 and pure vapor pressure p*A = 30.0 kPa at the bath temperature. The measured partial pressure is 29.4 kPa. Compute aA and γA.',
          solution: ['Split: $a_A = p_A/p^{*A} = 29.4/30.0 = 0.98$.', 'Take: $\\gamma_A = a_A/x_A = 0.98/0.9 = 1.0889 \\approx 1.089$.', 'Read: γ above 1 is a positive deviation — unlike-pair attractions weaker than the self-pairs.'],
          answer: 'aA = 0.98; γA = 1.089' },
        { q: 'Compute the ionic strength of 0.010 mol kg⁻¹ NaCl and of 0.010 mol kg⁻¹ CaCl₂.',
          solution: ['Split: $I = \\tfrac{1}{2}\\sum m_i z_i^2$.', 'Take NaCl: $I = \\tfrac{1}{2}(0.010 \\times 1 + 0.010 \\times 1) = 0.010$.', 'Now CaCl₂: $I = \\tfrac{1}{2}(0.010 \\times 4 + 0.020 \\times 1) = \\tfrac{1}{2}(0.060) = 0.030$.', 'Hence, the 2:1 salt triples the ionic strength at the same formal molality — charge enters squared.'],
          answer: 'I(NaCl) = 0.010; I(CaCl₂) = 0.030 mol kg⁻¹' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute γ± for NaCl at 0.001 and at 0.010 mol kg⁻¹ with the Debye–Hückel limiting law, showing both logarithms.',
          solution: ['State: $\\log_{10}\\gamma_{\\pm} = -0.509\\sqrt{I}$ with $I = m$ for a 1:1 salt.', 'Take $m = 0.001$: $\\log_{10}\\gamma_{\\pm} = -0.509 \\times 0.03162 = -0.01610$, so $\\gamma_{\\pm} = 10^{-0.0161} = 0.964$.', 'Take $m = 0.010$: $\\log_{10}\\gamma_{\\pm} = -0.509 \\times 0.1 = -0.0509$, so $\\gamma_{\\pm} = 10^{-0.0509} = 0.889$.', 'Hence, a tenfold molality hike costs about 0.075 of γ± on the ladder.'],
          answer: 'γ± = 0.964 at m = 0.001 and 0.889 at m = 0.010' },
        { q: 'Using RT = 2.479 kJ mol⁻¹ at 298.15 K, compute the μ reduction for a solvent at activity a = 0.9, and compare with the value the ideal register would promise at xA = 0.9.',
          solution: ['Split: $\\mu_A - \\mu_A^{*} = RT \\ln a$ with $a = 0.98$ from the 0.9 witness (γ = 1.089).', 'Take: $\\mu_A - \\mu_A^{*} = 2478.8 \\times \\ln 0.98 = -50.0$ J mol⁻¹ for the real register.', 'Scale check: at $a = 0.5$ the register reads $RT \\ln 0.5 = -1,718.3$ J mol⁻¹ — the halving cost, eight times deeper.', 'Now the ideal register at xA = 0.9: $RT \\ln 0.9 = 2478.8 \\times (-0.1054) = -261.1$ J mol⁻¹.', 'Hence, the real solvent\u2019s μ sits about 211 J mol⁻¹ higher than the ideal bookkeeping claimed — the positive deviation, priced.'],
          answer: 'real −50.0 J mol⁻¹ (at a = 0.98) vs ideal −261.1 J mol⁻¹ at xA = 0.9' },
      ] },
      { level: 'L5', questions: [
        { q: 'For 0.020 mol kg⁻¹ MgSO₄ compute the ionic strength and the mean ionic activity coefficient from the limiting law, then write the mean ionic activity a± for the solution.',
          solution: ['Split: $I = \\tfrac{1}{2}(0.020 \\times 4 + 0.020 \\times 4) = 0.08$ — the 2:2 pair counts double-double.', 'Take: $\\log_{10}\\gamma_{\\pm} = -0.509 \\times |2 \\times (-2)| \\times \\sqrt{0.08} = -0.509 \\times 4 \\times 0.2828 = -0.5757$.', 'Compute: $\\gamma_{\\pm} = 10^{-0.5757} = 0.266$.', 'Now: $a_{\\pm} = \\gamma_{\\pm} \\times m/m^{\\circ} = 0.266 \\times 0.020 = 0.00532$ on the molality register.', 'Hence, at a molality where NaCl reads 0.85-ish, the 2:2 salt has already fallen to a quarter — charge squared is the engine.'],
          answer: 'I = 0.08; γ± = 0.266; a± = 0.00532',
          figures: [{ caption: 'The ionic-strength census: the three salts at their pinned molalities with I and γ± read off each bar.', svg: fphysI(640, 320, 'Ionic strength census bars for three salts with their mean activity coefficients labeled', [
            piTxt(320, 36, 'I and γ± at the pinned molalities', 14, fpI.ink, 'middle', '700'),
            piLine(120, 260, 560, 260, fpI.ink, 1.6),
            piBox(150, 176, 60, 84, fpI.panel, fpI.teal),
            piTxt(180, 164, 'NaCl I = 0.010', 12, fpI.tealInk, 'middle'),
            piTxt(180, 286, 'γ± 0.889', 12, fpI.teal, 'middle', '700'),
            piBox(320, 122, 60, 138, fpI.panel2, fpI.amber),
            piTxt(350, 110, 'CaCl₂ I = 0.030', 12, fpI.orange, 'middle'),
            piTxt(350, 286, 'γ± 0.667', 12, fpI.amber, 'middle', '700'),
            piBox(480, 78, 60, 182, fpI.white, fpI.orange),
            piTxt(510, 66, 'MgSO₄ I = 0.08', 12, fpI.orange, 'middle'),
            piTxt(510, 286, 'γ± 0.266', 12, fpI.orange, 'middle', '700'),
            piTxt(340, 310, 'molalities 0.010 / 0.010 / 0.020; charge squared drives both columns', 12, fpI.tealInk),
          ]) }] },
    
        { q: 'The ethanol–water azeotrope carries 95.63 wt% ethanol and 4.37 wt% water and boils at 78.2 °C. Convert the composition to mole fractions, verify x(ethanol) = 0.895, and explain in three sentences why no fractionating column, however tall, can distill past this point.',
          solution: ['Split: moles per 100 g are $95.63/46.068 = 2.076$ mol ethanol and $4.37/18.015 = 0.2426$ mol water.', 'Take: $x_{eth} = 2.076/(2.076 + 0.2426) = 2.076/2.3186 = 0.895$ — the register converts.', 'Now the physics: at the azeotrope the vapor rising off the liquid has the same composition as the liquid itself.', 'Hence, every vaporization step enriches nothing; the boiling simply continues at constant composition at 78.2 °C, below both pure ends, and fractionation is finished at the wall — passing it requires chemistry (entrainers, sieves, membranes), not more height.'],
          answer: 'x(ethanol) = 0.895; the azeotrope is the wall where vapor = liquid and distillation stops',
          figures: [{ caption: 'The azeotrope composition bar: 2.076 mol ethanol against 0.2426 mol water, giving x = 0.895.', svg: fphysI(640, 280, 'Composition bar of the azeotrope showing ethanol and water mole amounts', [
            piTxt(320, 36, 'the azeotrope, in moles per 100 g', 14, fpI.ink, 'middle', '700'),
            piBox(120, 80, 400, 64, fpI.panel2, fpI.amber),
            piTxt(320, 106, 'ethanol 2.076 mol (95.63 wt%)', 13, fpI.orange, 'middle', '700'),
            piBox(120, 152, 46, 64, fpI.panel, fpI.teal),
            piTxt(230, 178, 'water 0.2426 mol (4.37 wt%)', 13, fpI.tealInk, 'start'),
            piTxt(120, 246, 'x(ethanol) = 2.076/2.3186 = 0.895', 13, fpI.ink, 'start', '700'),
            piTxt(320, 270, 'vapor and liquid carry this exact composition at 78.2 °C', 12, fpI.tealInk),
          ]) }] },
      ] },
    ] },
  ],
}

export const lessonFphys204: Lesson = {
  id: 'pchem-phase-rule',
  number: '2.4',
  title: 'The Phase Rule',
  concepts: ['Gibbs phase rule', 'degrees of freedom', 'triple point', 'critical point', 'Clapeyron equation', 'Clausius–Clapeyron equation', 'one-component phase diagram', 'absolute entropy'],
  objectives: [
    'Derive and apply the Gibbs phase rule F = 2 + C − P, and its one-component form F = 3 − P.',
    'Read water\u2019s phase diagram from its pinned constants: the triple point, the critical point, and the negative solid–liquid slope.',
    'Derive the Clapeyron equation dp/dT = ΔtrsH/(T·ΔtrsV) from the equal-μ condition and apply it to the ice boundary.',
    'Use the integrated Clausius–Clapeyron equation to compute boiling-point shifts at pinned pressures.',
    'Connect absolute entropies and the third law to the phase-boundary register.',
  ],
  prerequisites: ['pchem-chemical-potential', 'pchem-entropys-direction'],
  sources: ['devoe-thermodynamics-chemistry', 'ncert-class11-chem-thermo'],
  blocks: [
    { kind: 'heading', text: 'Counting the Freedom' },
    { kind: 'para', text: 'The question the phase rule answers sounds deceptively simple: how much can you wiggle? Take a sample of pure water vapor in a piston and you may squeeze it, heat it, or both — two independent dials. Now condense some of it: keep both liquid and vapor in the cylinder and the dials collapse to one, because choosing the temperature has already chosen the pressure (and vice versa). Add ice as well and even that freedom vanishes — the three phases negotiate a single unbreakable state. Gibbs turned this everyday countdown into an equation, and the equation works for every substance, every component count, and every phase geometry chemists have ever drawn. This lesson runs the counting, reads the two most famous maps (water and carbon dioxide) against it, and closes the loop on the third law that prices the boundaries.' },
    { kind: 'para', text: 'Chapter 1 taught you to read phase diagrams; this lesson teaches you to audit them. The auditing instrument is the Gibbs phase rule, and it answers a question you have already met operationally: given a system with C components and P phases at equilibrium, how many intensive variables can you still choose freely? That number is the degrees of freedom, F, and Gibbs\u2019s counting argument gives it in one line: F = 2 + C − P. The two is the shared temperature and pressure; the C counts the composition variables the components bring; the P counts the equal-μ constraints that phase coexistence imposes. For a one-component system — the subject of this lesson — the rule collapses to F = 3 − P.' },
    { kind: 'para', text: 'The ladder that follows is worth memorizing as pictures, not symbols. One phase present: F = 2 — you may pick both the temperature and the pressure at will, and the sample stays on the map; every point inside a labeled region of a phase diagram is this case. Two phases coexisting: F = 1 — choose the temperature and the pressure is dictated (or choose the pressure and the temperature is dictated); you are on a curve, and seat 2.2\u2019s equal-μ law is the dictator. Three phases at once: F = 0 — nothing is free; the state is a single fixed point, the triple point. Figure A draws the ladder, and the exercises will make you run it against real systems.' },
    { kind: 'figure', caption: 'Figure A — the freedom ladder for one component: an area when one phase sits alone, a curve when two coexist, a point when three meet.', svg: fphysJ(640, 380, 'The degrees of freedom ladder for one component with three rows showing area curve and point', [
      pjTxt(320, 40, 'F = 3 − P for one component', 15, fpJ.ink, 'middle', '700'),
      pjBox(190, 70, 340, 56, fpJ.white, fpJ.teal),
      pjCircle(148, 98, 10.5, fpJ.white, fpJ.teal, 2.5),
      pjTxt(148, 102, '2', 12, fpJ.teal, 'middle', '700'),
      pjTxt(360, 92, 'P = 1 — one phase, an area', 13, fpJ.tealInk, 'middle', '700'),
      pjTxt(360, 112, 'T and p both free (F = 2)', 12, fpJ.ink, 'middle'),
      pjBox(190, 160, 340, 56, fpJ.panel, fpJ.amber),
      pjCircle(148, 188, 10.5, fpJ.white, fpJ.amber, 2.5),
      pjTxt(148, 192, '1', 12, fpJ.amber, 'middle', '700'),
      pjTxt(360, 182, 'P = 2 — two phases, a curve', 13, fpJ.orange, 'middle', '700'),
      pjTxt(360, 202, 'choose T; p is dictated (F = 1)', 12, fpJ.ink, 'middle'),
      pjBox(190, 250, 340, 56, fpJ.panel2, fpJ.red),
      pjCircle(148, 278, 10.5, fpJ.white, fpJ.red, 2.5),
      pjTxt(148, 282, '0', 12, fpJ.red, 'middle', '700'),
      pjTxt(360, 272, 'P = 3 — three phases, a point', 13, fpJ.red, 'middle', '700'),
      pjTxt(360, 292, 'the triple point; nothing free (F = 0)', 12, fpJ.ink, 'middle'),
      pjTxt(320, 340, 'each coexisting pair pins one equal-μ constraint — the counting is Gibbs\u2019s', 12, fpJ.tealInk),
      pjTxt(320, 360, 'the same rule reads F = 2 + C − P once components enter', 12, fpJ.orange),
    ]) },
    { kind: 'para', text: 'The counting behind the rule deserves its audit shown once, because it is the simplest derivation in the chapter and it generalizes cleanly. A one-phase multicomponent equilibrium needs two intensive dials (T and p) plus the composition of the single phase (C − 1 independent mole fractions), so 2 + (C − 1) knobs describe it. Each additional phase brings its own composition (another C − 1) but no new T or p — phases share both — and each new phase also imposes one equal-μ constraint per component across the boundary: C(P − 1) constraints in all. Subtract constraints from knobs and the arithmetic collapses to F = 2 + C − P: every phase you add eats exactly one degree of freedom. For C = 1 the composition terms vanish entirely and F = 3 − P is the whole story.' },
    { kind: 'para', text: 'Metastability is the honest asterisk on every map. Supercooled water below 0 °C, supersaturated vapor, and the rhombic form of sulfur living past its transition temperature are all real, measurable, and — by the equal-μ law — one μ-step away from collapse. The phase rule audits EQUILIBRIUM states; metastable states sit outside its jurisdiction with a higher μ than the phase that should have formed, waiting for a dust mote, a scratch, or a seed crystal to open the door. The classic classroom drama is sulfur\u2019s four-phase family (two solid polymorphs, liquid, and vapor), which older textbooks sometimes drew coexisting — but F = 3 − P forbids four phases at equilibrium in a one-component system, and the honest reading is that some of sulfur\u2019s coexistences are metastable stalls, not equilibrium truths. Keep the rule\u2019s verdict and label the stalls.' },
    { kind: 'callout', tone: 'historical', title: 'Gibbs counts what everyone else measured', text: 'The phase rule arrived in the same 1876\u20131878 memoir as the chemical potential, and for twenty years it was appreciated by perhaps a dozen readers. Van der Waals built binary-mixture theory on it in the 1890s, Bakhuis Roozeboom mapped alloy and salt systems with it, and by the 1900s the rule was the skeleton of every materials register in chemistry \u2014 ceramics, metallurgy, brines. One line of algebra from a New Haven desk reorganized how the whole discipline draws maps.' },
    { kind: 'table', caption: 'The phase-rule audit census: four systems, one counting instrument', head: ['System', 'C / s / r', 'P', 'F', 'Reading'], rows: [['pure water, one phase', 'C = 1', '1', '2', 'an area: T and p free'], ['liquid + vapor water', 'C = 1', '2', '1', 'the vapor-pressure curve'], ['ice + liquid + vapor', 'C = 1', '3', '0', 'the triple point'], ['C(s) + O₂/CO/CO₂(g)', 's = 4, r = 2', '2', '2', 'two reaction equilibria eat two freedoms']] },
    { kind: 'example', title: 'The carbon audit, walked', steps: ['List the species: solid carbon plus a gas mixture of $O_2$, CO and $CO_2$ \u2014 $s = 4$ species, two phases ($P = 2$).', 'Count freely first: with no reactions assumed, $F = 2 + s - r - P = 2 + 4 - 0 - 2 = 4$ \u2014 four intensive dials.', 'Count the chemistry: two independent reaction equilibria (CO oxidation, and the Boudouard $C + CO_2 \\rightleftharpoons 2$ CO line) give $r = 2$.', 'Audit: $F = 2 + 4 - 2 - 2 = 2$ \u2014 fix T and p, and every gas composition follows from the two equilibrium constants.'] },
    { kind: 'heading', text: 'Water\u2019s Map' },
    { kind: 'para', text: 'Water\u2019s phase diagram is the discipline\u2019s home territory, and its fixed points are pinned to the decimal. The triple point — where ice Ih, liquid water, and vapor meet in three-way equilibrium, F = 0 — sits at 273.16 K and 611.657 Pa; that temperature is so reproducible that until 2019 the kelvin itself was defined by it, and the 2019 SI revision fixed the Boltzmann constant instead. The critical point, where the liquid–vapor boundary simply runs out of road and the two phases merge into one supercritical continuum, sits at 647.096 K and 22.064 MPa. Deep in the compressed corner there is more architecture than the classroom diagram shows: ice has many polymorphs, and the ice-Ih/ice-III/liquid coexistence point sits at 251 K under 209.9 MPa — a triple point you will never see at atmospheric pressure but one the deep register of the diagram carries.' },
    { kind: 'para', text: 'The map\u2019s most famous feature is the lean of its solid–liquid boundary: it slopes LEFT — negative, against the habit of nearly every other substance. Raise the pressure on melting ice and the melting point falls; ice under a blade or a wire melts because pressure pushes it toward the liquid. Section 3 derives the slope\u2019s magnitude from the Clapeyron equation; the phase rule\u2019s contribution here is the shape of the story: along that boundary you are always at F = 1, one knob free, the other dictated. Figure B draws the map on a logarithmic pressure axis with every pinned point labeled clear of every line.' },
    { kind: 'figure', caption: 'Figure B — water\u2019s P–T map on a log-pressure axis: the triple point (273.16 K, 611.657 Pa), the critical point (647.096 K, 22.064 MPa), the ice-III triple (251 K, 209.9 MPa), and the left-leaning melt line.', svg: fphysJ(640, 420, 'Water phase diagram on a log pressure axis with triple point critical point and ice three triple marked', [
      pjArrow(90, 340, 580, 340, fpJ.ink, 1.6),
      pjArrow(90, 340, 90, 70, fpJ.ink, 1.6),
      pjTxt(590, 344, 'T (K)', 13, fpJ.ink, 'middle'),
      pjTxt(60, 66, 'log p', 13, fpJ.ink, 'middle'),
      pjLine(100, 78, 178, 240, fpJ.amber, 2.4),
      pjLine(178, 240, 330, 252, fpJ.teal, 2.4),
      pjLine(178, 240, 500, 232, fpJ.sep, 2.6),
      pjLine(330, 252, 498, 75, fpJ.green, 2.4),
      pjTxt(84, 70, '209.9 MPa', 12, fpJ.amber, 'start', '700'),
      pjTxt(84, 84, 'ice III triple', 12, fpJ.amber, 'start'),
      pjTxt(84, 98, '251 K', 12, fpJ.amber, 'start', '700'),
      pjCircle(178, 240, 6.5, fpJ.white, fpJ.red, 2.6),
      pjTxt(190, 258, 'triple point', 12, fpJ.red, 'start', '700'),
      pjTxt(190, 274, '273.16 K / 611.657 Pa', 12, fpJ.red, 'start'),
      pjCircle(498, 75, 6.5, fpJ.white, fpJ.green, 2.6),
      pjTxt(510, 66, 'critical point', 12, fpJ.green, 'start', '700'),
      pjTxt(510, 82, '647.096 K / 22.064 MPa', 12, fpJ.green, 'start'),
      pjTxt(320, 278, 'solid–liquid: leans LEFT (−13.5 MPa K⁻¹)', 12, fpJ.sep, 'middle', '700'),
      pjTxt(150, 320, 'solid', 12.5, fpJ.tealInk, 'middle', '700'),
      pjTxt(300, 210, 'liquid', 12.5, fpJ.green, 'middle', '700'),
      pjTxt(430, 140, 'vapor', 12.5, fpJ.orange, 'middle', '700'),
      pjTxt(330, 396, 'F readings: areas 2, curves 1, and the triple point 0 — the map is the phase rule drawn', 12, fpJ.tealInk),
    ]) },
    { kind: 'callout', tone: 'insight', title: 'Why the kelvin cared', text: 'A triple point is F = 0: a state every laboratory in the universe reproduces identically, with no knobs to argue about. That invariance is why the 273.16 K triple point of water served as the kelvin\u2019s anchor for over six decades, and why triple points of other substances still anchor fixed-point calibration baths in metrology labs.' },
    { kind: 'heading', text: 'Clapeyron: The Boundary\u2019s Slope' },
    { kind: 'para', text: 'The derivation deserves its four lines displayed, because each one is a piece of the chapter\u2019s architecture assembled. Line one: on a coexistence curve, equal-\u03bc must survive an infinitesimal move along it, so d\u03bc(\u03b1) = d\u03bc(\u03b2). Line two: each phase obeys the pure-substance differential d\u03bc = \u2212S_m dT + V_m dp. Line three: equate and rearrange \u2014 (V_\u03b2 \u2212 V_\u03b1) dp = (S_\u03b2 \u2212 S_\u03b1) dT \u2014 the volume and entropy differences across the boundary are the slope\u2019s only ingredients. Line four: at the boundary \u0394S = \u0394H/T, giving dp/dT = \u0394H/(T\u0394V). No idealization anywhere: the Clapeyron equation is EXACT for every phase boundary of every substance, which is why one small equation carries the whole map.' },
    { kind: 'para', text: 'The derivation deserves its four lines displayed, because each one is a piece of the chapter\u2019s architecture assembled. Line one: on a coexistence curve, equal-\u03bc must survive an infinitesimal move along it, so d\u03bc(\u03b1) = d\u03bc(\u03b2). Line two: each phase obeys the pure-substance differential d\u03bc = \u2212S_m dT + V_m dp. Line three: equate and rearrange \u2014 (V_\u03b2 \u2212 V_\u03b1) dp = (S_\u03b2 \u2212 S_\u03b1) dT \u2014 the volume and entropy differences across the boundary are the slope\u2019s only ingredients. Line four: at the boundary \u0394S = \u0394H/T, giving dp/dT = \u0394H/(T\u0394V). No idealization anywhere: the Clapeyron equation is EXACT for every phase boundary of every substance, which is why one small equation carries the whole map.' },
    { kind: 'para', text: 'The phase rule fixes the shape of the story (curves, not areas, where two phases meet); the Clapeyron equation fixes the slope of each curve. Derive it from seat 2.2\u2019s equal-μ law in three lines. Along a coexistence curve both phases shift together: dμ(α) = dμ(β). Write each side with the pure-substance differential dμ = −S_m dT + V_m dp and rearrange: (V_m,β − V_m,α) dp = (S_m,β − S_m,α) dT. The entropy and volume differences across the transition are ΔtrsS and ΔtrsV, and since ΔtrsS = ΔtrsH/T at the boundary, the slope is dp/dT = ΔtrsS/ΔtrsV = ΔtrsH/(T·ΔtrsV). One equation, every boundary, every substance.' },
    { kind: 'para', text: 'Point it at ice. The molar volumes at 0 °C are V(ice) = 19.65 cm³ mol⁻¹ (density 0.9167 g cm⁻³) and V(water) = 18.02 cm³ mol⁻¹ (density 0.9998), so ΔfusV = 18.02 − 19.65 = −1.63 cm³ mol⁻¹ — negative because water contracts when it melts, the open-structured ice collapsing its hexagonal pores. With ΔfusH = 6.008 kJ mol⁻¹ the slope is dp/dT = 6,008/(273.15 × −1.63 × 10⁻⁶) = −1.35 × 10⁷ Pa K⁻¹ — thirteen and a half megapascals per kelvin, leaning left. (Chapter 1\u2019s problem register used ΔfusH = 6.03 kJ mol⁻¹; it gives −13.5 MPa K⁻¹ too — the rounding does not move the digit that matters.)' },
    { kind: 'para', text: 'Integrate the line and the pressure-melting register appears: dT/dP = 1/(dp/dT), so +1,000 bar (the pressure under a deep glacier, roughly) shifts the melting point by 1 × 10⁸ Pa ÷ (−1.35 × 10⁷ Pa K⁻¹) = −7.4 K. The honest warn: this is the entire pressure-melting budget, and it is far too small to float a skater on pressure alone — the classic “the blade\u2019s pressure melts the ice” myth fails by an order of magnitude once real contact areas are used, and frictional heating does most of the work of a real glide. The Clapeyron arithmetic is exact; the myth it is sometimes strapped to is not.' },
    { kind: 'callout', tone: 'warn', title: 'The skating myth, priced', text: 'Pressure melting shifts ice\u2019s melting point by −7.4 K per 1,000 bar. A skate blade\u2019s real contact patch generates nowhere near enough pressure to reach the −20 K a −10 °C rink would need, and the gradient shrinks further as the contact area spreads. Frictional heating and premelting surface water carry the glide. Quote the Clapeyron number, not the myth.' },
    { kind: 'heading', text: 'The Vapor Boundary and the Climb' },
    { kind: 'para', text: 'The Clausius\u2013Clapeyron approximation carries two honest labels. First, it neglects the condensed phase\u2019s molar volume against the vapor\u2019s \u2014 a factor of a thousand at the boiling point, so the error is small but not zero. Second, it treats \u0394vapH as constant over the temperature interval of the integration \u2014 reasonable across tens of kelvin, stretching over hundreds. When the register needs precision across wide ranges (vapor-pressure tables, meteorology), the full Clapeyron equation with measured volumes and temperature-dependent enthalpies does the work; for the teaching registers of this lesson \u2014 altitude ladders, pressure-cooker censuses \u2014 the integrated form with pinned \u0394H is the honest workhorse, and every witness here stays inside its range.' },
    { kind: 'para', text: 'The Clausius\u2013Clapeyron approximation carries two honest labels. First, it neglects the condensed phase\u2019s molar volume against the vapor\u2019s \u2014 a factor of a thousand at the boiling point, so the error is small but not zero. Second, it treats \u0394vapH as constant over the temperature interval of the integration \u2014 reasonable across tens of kelvin, stretching over hundreds. When the register needs precision across wide ranges (vapor-pressure tables, meteorology), the full Clapeyron equation with measured volumes and temperature-dependent enthalpies does the work; for the teaching registers of this lesson \u2014 altitude ladders, pressure-cooker censuses \u2014 the integrated form with pinned \u0394H is the honest workhorse, and every witness here stays inside its range.' },
    { kind: 'para', text: 'For a boundary with a gas on one side, the Clapeyron equation simplifies beautifully. The vapor\u2019s molar volume dwarfs the condensed phase\u2019s (24.79 L mol⁻¹ against 0.018 L at the boiling point — a factor of a thousand), so ΔvapV ≈ V_gas ≈ RT/p for an ideal vapor, and dp/dT = p·ΔvapH/(R T²). This is the Clausius–Clapeyron equation: the slope is proportional to the pressure itself, which is why vapor-pressure curves steepen on any linear plot. At the normal boiling point of water the pinned arithmetic gives dp/dT = 101,325 × 40,660/(8.314 × 373.15²) = 3.56 kPa K⁻¹ — equivalently, the boiling point shifts about 0.28 K per kPa near 100 °C. The ΔvapH register here is the CRC value 40.66 kJ mol⁻¹; chapter 1\u2019s toy register used 41.0 kJ mol⁻¹, and the honest difference is a line, not a secret.' },
    { kind: 'para', text: 'Integrate once (ΔvapH treated as constant) and the equation becomes a mountain-climbing tool: ln(p₂/p₁) = −(ΔvapH/R)(1/T₂ − 1/T₁). Solve for T₂ at pinned pressures and the altitude witnesses fall out: at half an atmosphere the boiling point is 354.4 K = 81.3 °C; at Denver\u2019s ≈ 0.83 atm it is ≈ 94.8 °C; on Everest, near 0.33 atm, water boils at ≈ 70.9 °C — which is why mountaineering cooking times balloon and pressure cookers exist. Figure C plots the ladder, and the exercises re-derive every rung from the same two constants, ΔvapH = 40.66 kJ mol⁻¹ and R = 8.314 J K⁻¹ mol⁻¹.' },
    { kind: 'figure', caption: 'Figure C — the boiling ladder from the integrated Clausius–Clapeyron equation: 70.9 °C on Everest, 81.3 °C at half an atmosphere, 90.1 °C at 0.7 atm, 94.8 °C in Denver, 100 °C at sea level.', svg: fphysJ(640, 420, 'Boiling temperature of water plotted against pressure with five pinned witnesses', [
      pjArrow(100, 340, 580, 340, fpJ.ink, 1.6),
      pjArrow(100, 340, 100, 80, fpJ.ink, 1.6),
      pjTxt(596, 344, 'p (atm)', 13, fpJ.ink, 'middle'),
      pjTxt(72, 76, 'T_b (°C)', 13, fpJ.ink, 'middle'),
      pjLine(120, 286, 540, 130, fpJ.green, 2.6),
      pjCircle(204, 246, 5.5, fpJ.white, fpJ.red, 2.2),
      pjTxt(216, 258, 'Everest 0.33 atm → 70.9 °C', 12, fpJ.red, 'start'),
      pjCircle(280, 214, 5.5, fpJ.white, fpJ.orange, 2.2),
      pjTxt(292, 226, '0.5 atm → 81.3 °C', 12, fpJ.orange, 'start'),
      pjCircle(368, 180, 5.5, fpJ.white, fpJ.amber, 2.2),
      pjTxt(380, 192, '0.7 atm → 90.1 °C', 12, fpJ.amber, 'start'),
      pjCircle(432, 156, 5.5, fpJ.white, fpJ.teal, 2.2),
      pjTxt(444, 168, 'Denver 0.83 atm → 94.8 °C', 12, fpJ.teal, 'start'),
      pjCircle(500, 130, 5.5, fpJ.white, fpJ.green, 2.2),
      pjTxt(512, 142, 'sea level → 100 °C', 12, fpJ.green, 'start'),
      pjTxt(320, 396, 'one line, two constants: ΔvapH = 40.66 kJ mol⁻¹ and R = 8.314 J K⁻¹ mol⁻¹', 12, fpJ.tealInk),
      pjTxt(320, 376, 'every rung is the integrated Clausius–Clapeyron equation evaluated honestly', 12, fpJ.orange),
    ]) },
    { kind: 'para', text: 'The engineering register of the same equation sits on every kitchen counter. A pressure cooker raises the boiling pressure above 1 atm, and the boiling point climbs with it: at about 2 atm absolute the integrated Clausius\u2013Clapeyron register reads roughly 120 °C, and the extra twenty degrees cuts cooking times by more than half because every hydrolysis and gelatinization rate roughly doubles per 10 K. Conversely a vacuum evaporator drops the pressure below 1 atm and boils solutions cool \u2014 the food industry concentrates fruit juices at 40\u201350 °C precisely so the heat does not cook the flavor out. One equation, both machines, the same two constants.' },
    { kind: 'para', text: 'The climb register has a laboratory twin worth naming: the vacuum evaporator and the rotary evaporator of every synthetic bench. Lower the pressure over a warm solvent and the boiling point drops along the same integrated curve \u2014 a solvent boiling at 80 \u00b0C at 1 atm simmers gently near 40 \u00b0C under a few tens of millibar, which is how heat-sensitive products are concentrated without cooking. The Clapeyron arithmetic sizes the vacuum pump\u2019s job: to boil at a chosen temperature, the map says the pressure, and the pump delivers it. One equation prices both the mountain clinic and the bench-top still.' },
    { kind: 'table', caption: 'The boiling census from the integrated Clausius\u2013Clapeyron register (ΔvapH = 40.66 kJ mol⁻¹)', head: ['Pressure (atm)', 'Where', 'T_b (°C)', 'The register'], rows: [['0.33', 'Everest camp', '≈ 70.9', 'starches barely gelatinize'], ['0.5', 'half an atmosphere', '81.3', 'the laboratory vacuum register'], ['0.7', 'high plateau', '90.1', 'long simmer times'], ['0.83', 'Denver', '≈ 94.8', 'the classic city witness'], ['1.0', 'sea level', '100.0', 'the normal boiling point']] },
    { kind: 'para', text: 'Freeze-drying is the third industrial register, and it is the phase rule itself doing the work. Below the triple-point pressure \u2014 under 611.657 Pa for water \u2014 there is no liquid region on the map at all: lowered pressure walks the solid straight into the vapor field, and frozen coffee, fruit, vaccines and whole meals dry by sublimation without ever passing through a liquid phase that would collapse their structure. The product keeps its shape, its pores, and its rehydration speed because the map\u2019s no-liquid zone guarantees the route. Every freeze-dried packet in a hiking shop is the phase diagram read as an instruction.' },
    { kind: 'callout', tone: 'exam', title: 'The examination register', text: 'Three moves cover nearly every paper question: read F from (C, P); compute a Clapeyron slope from ΔH and ΔV with the SIGN carried carefully; and invert the integrated Clausius\u2013Clapeyron equation for a new boiling temperature at a given pressure. The pinned witnesses here \u2014 −13.5 MPa K⁻¹ for the ice line, 3.56 kPa K⁻¹ for steam, 70.9/81.3/94.8 °C down the altitude ladder \u2014 are the values examiners recycle.' },
    { kind: 'heading', text: 'CO₂\u2019s Map and the Dry-Ice Register' },
    { kind: 'para', text: 'Carbon dioxide\u2019s map tells the same rule with a different punchline. Its triple point sits at 216.58 K and 5.185 bar (518.5 kPa — Wikipedia\u2019s popular register rounds it to 5.2 bar and 217 K), which means that at everyday pressures the liquid phase of CO₂ does not exist at any temperature: cross 1 atmosphere at any temperature below 194.65 K and the solid sublimes straight to gas. That is the dry-ice register in one sentence — the fog cascading off a block of dry ice in the picture below is solid CO₂ crossing its 1-atm sublimation line at −78.5 °C, skipping liquid entirely because the atmosphere never reaches the 5.185 bar floor the map demands.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-2-4-dryice.webp', alt: 'A block of dry ice on a bench releasing dense white fog that cascades downward off its edges over the surface below', caption: 'Dry ice at one atmosphere: solid CO₂ sublimes at 194.65 K because no liquid can exist below 5.185 bar.' },
    { kind: 'para', text: 'The compressed corner of CO₂\u2019s map belongs to the cylinder in the lab corner: at room temperature a CO₂ cylinder holds coexisting liquid and vapor at the vapor pressure of the line — around 57 bar at 20 °C, on the liquid–gas curve between the triple and the critical point at 304.13 K and 73.8 bar. Past the critical point there is no distinguishing liquid from gas, which is the register supercritical CO₂ extraction runs on. The phase rule reads the whole map the same way it read water\u2019s: areas F = 2, curves F = 1, and exactly one triple point F = 0 — for a one-component system, three phases can never share a curve, only a point.' },
    { kind: 'figure', caption: 'Figure D — CO₂\u2019s P–T map on a log-pressure axis: the sublimation line through 1 atm at 194.65 K, the triple point (216.58 K, 5.185 bar), and the critical point (304.13 K, 73.8 bar).', svg: fphysJ(640, 420, 'Carbon dioxide phase diagram on a log pressure axis with triple point and critical point marked', [
      pjArrow(90, 340, 580, 340, fpJ.ink, 1.6),
      pjArrow(90, 340, 90, 70, fpJ.ink, 1.6),
      pjTxt(590, 344, 'T (K)', 13, fpJ.ink, 'middle'),
      pjTxt(60, 66, 'log p', 13, fpJ.ink, 'middle'),
      pjLine(178, 190, 340, 182, fpJ.sep, 2.6),
      pjLine(178, 190, 120, 296, fpJ.orange, 2.4),
      pjLine(340, 182, 470, 80, fpJ.green, 2.4),
      pjCircle(340, 182, 6.5, fpJ.white, fpJ.red, 2.6),
      pjTxt(354, 196, 'triple point', 12, fpJ.red, 'start', '700'),
      pjTxt(354, 212, '216.58 K / 5.185 bar', 12, fpJ.red, 'start'),
      pjCircle(470, 80, 6.5, fpJ.white, fpJ.green, 2.6),
      pjTxt(482, 72, 'critical point', 12, fpJ.green, 'start', '700'),
      pjTxt(482, 88, '304.13 K / 73.8 bar', 12, fpJ.green, 'start'),
      pjCircle(120, 296, 5.5, fpJ.white, fpJ.orange, 2.2),
      pjTxt(128, 310, '1 atm → 194.65 K (dry ice)', 12, fpJ.orange, 'start'),
      pjTxt(160, 140, 'solid', 12.5, fpJ.tealInk, 'middle', '700'),
      pjTxt(300, 130, 'liquid', 12.5, fpJ.green, 'middle', '700'),
      pjTxt(420, 220, 'gas', 12.5, fpJ.orange, 'middle', '700'),
      pjTxt(330, 396, 'no liquid exists below 5.185 bar — the atmosphere never reaches the floor', 12, fpJ.tealInk),
    ]) },
    { kind: 'para', text: 'The compressed corner of CO₂\u2019s map earns its own paragraph because industry lives there. Past the critical point at 304.13 K and 73.8 bar there is no boiling and no condensing \u2014 the fluid is a single dense continuum that flows like a gas and dissolves like a liquid, and supercritical CO₂ has become the green solvent of the food and pharmaceutical trades: decaffeinating coffee, extracting hop aromas, drying aerogels. The map predicts every one of those processes; none of them can even be described without the critical point\u2019s register.' },
    { kind: 'para', text: 'The comparison between the two maps rewards one unhurried look. Water\u2019s melt line leans left and its liquid range runs 374 degrees wide before the critical point ends the distinction — the widest liquid range of any common substance, which is why aqueous chemistry owns a planet. CO₂\u2019s melt line leans right like most substances, its triple point sits above everyday pressure so the liquid lives only in compressed cylinders, and its critical point arrives at a mild 31 °C — which is why a warm window sill can push a CO₂ cylinder\u2019s contents toward supercritical territory. Two maps, one rule: F = 3 − P everywhere, every curve a Clapeyron slope, every point a triple. The rule does not care which substance wears it.' },
    { kind: 'para', text: 'A general read-out protocol closes the map-reading skill, transferable to any substance\u2019s diagram you will ever meet. First, count the regions: each is one phase with F = 2, and its label tells you the stable form there. Second, trace the curves: each is a two-phase coexistence with F = 1, and its slope is the Clapeyron equation\u2019s verdict from that boundary\u2019s \u0394H and \u0394V. Third, find the points: every place three curves meet is a triple point with F = 0, and every place a curve simply stops is a critical point where the two phases merged. Fourth, hunt the leaks: metastable extensions drawn past true boundaries are honest only when labeled as such. Four passes, every map audited \u2014 sulfur\u2019s tangled diagram, iron\u2019s allotropic maze, helium\u2019s two-liquid oddity all submit to the same instrument.' },
    { kind: 'para', text: 'Metrology closes the practical circuit with triple-point cells \u2014 sealed glass ampoules holding pure water at exactly its triple point, where ice, liquid, and vapor coexist by construction at 273.16 K. A well-built cell reproduces that temperature to within a millikelvin for weeks, because F = 0 means the system corrects its own drifts: let heat in and a little ice melts without the temperature moving; let heat out and a little water freezes the same way. It is the phase rule\u2019s F = 0 verdict turned into an instrument, and calibration laboratories the world over keep racks of them as their own fixed stars.' },
    { kind: 'heading', text: 'The Third Law Closes the Loop' },
    { kind: 'para', text: 'A short history of the zero itself closes the register\u2019s story. Nernst stated the heat theorem in 1906 \u2014 that entropies of condensed substances approach each other as temperature falls \u2014 and Planck sharpened it in 1911 into the form this lesson quotes: the entropy of every pure perfect crystal vanishes at absolute zero. Lewis and Gibson carried it to chemistry\u2019s registers in the 1920s, and the residual-entropy exceptions were mapped honestly rather than swept aside. The law you quote in an exercise is a century of sharpening \u2014 and like every law in this chapter, it earned its keep by making something previously impossible (an absolute entropy table) routine.' },
    { kind: 'para', text: 'The third law\u2019s practical face is the calorimetric recipe, and it is worth seeing once in words. Start with the substance cold and crystalline; measure its heat capacity at a ladder of temperatures up to the first phase change; each increment contributes \u222b(C_p/T)dT of entropy, and each phase change adds its \u0394trsH/T_trs. Sum every rung from near 0 K to the target temperature and the result is the ABSOLUTE molar entropy S\u00b0(T) \u2014 no reference state needed, because the third law pinned the zero. The S\u00b0 tables of chapter 1 (graphite 5.7, water 69.9 liquid and 188.8 vapor, CO\u2082 213.7 J K\u207b\u00b9 mol\u207b\u00b9) are exactly these sums, run by generations of calorimetrists, and every Clapeyron slope in this lesson drinks from them.' },
    { kind: 'para', text: 'The absolute-entropy register also closes the loop on seat 2.2\u2019s \u03bc ladder honestly: the chemical potential of a pure substance at any T and p can now be assembled from first principles \u2014 an absolute S\u00b0 from the third law, an enthalpy register from calorimetry, and the V_m dp correction from the map \u2014 which is why the tables at the back of every physical chemistry reference are the quiet infrastructure of the whole discipline. The phase rule tells you where phases meet, the Clapeyron equation tells you the slope, and the third law tells you the price. All three together are the complete reading kit for any phase diagram ever drawn.' },
    { kind: 'para', text: 'The third law\u2019s practical face is the calorimetric recipe, and it is worth seeing once in words. Start with the substance cold and crystalline; measure its heat capacity at a ladder of temperatures up to the first phase change; each increment contributes \u222b(C_p/T)dT of entropy, and each phase change adds its \u0394trsH/T_trs. Sum every rung from near 0 K to the target temperature and the result is the ABSOLUTE molar entropy S\u00b0(T) \u2014 no reference state needed, because the third law pinned the zero. The S\u00b0 tables of chapter 1 (graphite 5.7, water 69.9 liquid and 188.8 vapor, CO\u2082 213.7 J K\u207b\u00b9 mol\u207b\u00b9) are exactly these sums, run by generations of calorimetrists, and every Clapeyron slope in this lesson drinks from them.' },
    { kind: 'para', text: 'Where do the entropies in the Clapeyron equation come from? From the third law, the register seat 1.3 planted and this chapter now harvests. Because the entropy of any pure perfect crystal approaches zero as temperature approaches 0 K — perfect order, no residual bookkeeping — absolute entropies can be tabulated for every substance from thermal data alone: heat capacities integrated up from the cold, plus the entropy increments of every phase change passed on the way, each ΔtrsS = ΔtrsH/T. The NCERT register you read in chapter 1 says it plainly: the third law permits the calculation of absolute values of entropy from thermal data. The honest exceptions are named there too — solutions, supercooled liquids, and crystals with frozen-in disorder retain residual entropy at 0 K, and ice itself is a famous mild case.' },
    { kind: 'example', title: 'Two routes to the same boundary entropy', steps: ['Route one, from the enthalpy: $\\Delta_{vap}S = \\Delta_{vap}H/T_b = 40{,}660/373.15 = 109.0$ J K⁻¹ mol⁻¹ (the CRC register).', 'Route two, from absolute entropies at 298 K: $S^{\\circ}(H_2O,g) - S^{\\circ}(H_2O,l) = 188.8 - 69.9 = 118.9$ J K⁻¹ mol⁻¹ — chapter 1\u2019s table register.', 'Reconcile honestly: the two routes run at different temperatures (373 K versus 298 K), and entropy rises with T on both sides; the ch.1 toy register $41{,}000/373 = 109.9$ differs from the CRC route only by its enthalpy rounding.', 'The Clapeyron equation consumes whichever register you feed it — the phase diagram cannot tell the difference, but your honesty notes can.'] },
    { kind: 'para', text: 'The exceptions to the perfect-crystal register are worth naming honestly, because they mark where the third law\u2019s ledger needs care. Crystals with frozen-in disorder \u2014 carbon monoxide with its random head-to-tail orientations, ice\u2019s own proton-disordered lattice \u2014 retain a residual entropy at 0 K because the disorder was locked in before the crystal could anneal it away. Solutions and supercooled glasses keep larger residuals. None of this threatens the third law\u2019s statement; it sharpens it: the zero belongs to the PERFECT crystal, and the imperfect ones carry their history in their entropy. The kech105 register you read in chapter 1 names solutions and supercooled liquids explicitly \u2014 the same honesty this chapter carries everywhere else.' },
    { kind: 'para', text: 'With absolute entropies on the table, the boundary arithmetic of this whole chapter becomes a read-off exercise. Chapter 1\u2019s S° table \u2014 graphite 5.7, water liquid 69.9, water vapor 188.8, CO₂ 213.7 J K⁻¹ mol⁻¹ \u2014 is the third-law harvest, and every Clapeyron slope, every ΔtrsS, every ΔG temperature-scan in the Gibbs lesson drinks from it. The third law is not a separate topic at the end of thermodynamics; it is the instrument that made the rest of the registers absolute rather than relative. That is why this chapter closes on it: the phase rule counts the freedoms, the Clapeyron equation shapes the boundaries, and the third law prices them all from thermal data alone.' },
    { kind: 'callout', tone: 'historical', title: 'The same memoir, the same author', text: 'The phase rule and the chemical potential were born in the same place: Gibbs\u2019s 1876–1878 “On the Equilibrium of Heterogeneous Substances”. Gibbs derived F = 2 + C − P from the equal-μ conditions exactly as this chapter has — coexistence constraints eating freedoms — and in doing so turned phase diagrams from empirical charts into consequence. Every textbook phase diagram you will ever read is Gibbs\u2019s memoir, redrawn.' },
    { kind: 'para', text: 'Finally, the rule beyond one component, honestly counted. With C components the composition variables enter the ledger and the species form reads F = 2 + s − r − P, with r the number of independent reaction equilibria among the s species. The classic audit: solid carbon with a gas mixture of O₂, CO and CO₂ has s = 4, P = 2 — without reaction constraints F = 4, but the two independent equilibria (CO oxidation and the Boudouard reaction) pull r = 2, so F = 2. A salt in contact with its saturated solution audits to C = 2, P = 2, F = 2. And the rule\u2019s hardest consequence for one component: with F = 3 − P, four phases can never coexist at equilibrium — the four-phase sulfur stories of older textbooks are metastable dramas, not equilibrium truths. The phase rule is the audit that keeps every map honest.' },
        { kind: 'para', text: 'The ice-III doorway also explains why the classroom map and the geophysical map are DIFFERENT MAPS with the same rule. Classroom pressures stop near a few hundred bar; the deep register runs to gigapascals, where ice VI and ice VII carry water\u2019s solid anatomy inside planetary interiors and glacier beds. Every polymorph boundary obeys the same Clapeyron arithmetic, every polymorph triple obeys the same F = 0 verdict, and the lesson\u2019s counting instrument never notices that the pressures have grown a thousandfold. The phase rule scales; that is what makes it a rule.' },
{ kind: 'para', text: 'And the chapter closes on the instrument itself, because the phase rule is the quiet answer to a question you have carried since chapter 1: why do phase diagrams have the SHAPES they have? The equal-\u03bc law drew the boundaries; the Clapeyron equation gave them their slopes; the phase rule counted the freedoms that make an area an area, a curve a curve, a point a point. Three results, one memoir, and every map in every handbook since. When the equilibrium chapter opens the arithmetic of K and Le Chatelier, the same equal-\u03bc machinery returns wearing reaction costumes \u2014 the phase rule is where the geometry of equilibrium was learned, and it transfers whole.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'For a one-component system in which exactly two phases coexist at equilibrium, the degrees of freedom are —',
        options: ['two: both temperature and pressure are free', 'zero: two phases fix everything', 'three: T, p and one composition', 'one: choose either T or p, and the other is dictated'],
        answer: 3,
        explain: 'F = 3 − P = 3 − 2 = 1 on any coexistence curve. Option 1 describes the single-phase area (F = 2); option 2 describes the triple point (F = 0); option 3 is the multicomponent misread.' },
      { q: 'Water\u2019s triple point sits at —',
        options: ['0 °C and 1 atm, where ice melts in air', '273.16 K and 611.657 Pa, with F = 0', '373.15 K and 1 atm, the normal boiling point', '251 K and 209.9 MPa, the ice-III corner'],
        answer: 1,
        explain: 'The three-phase coexistence of ice Ih, liquid and vapor sits at 273.16 K (0.01 °C) and 611.657 Pa — the ITS-90 definition value, F = 0. Option 1 confuses the triple point with the ordinary melting point in air; option 3 is the boiling register; option 4 is the deep-compression triple.' },
      { q: 'The solid–liquid boundary of water leans LEFT with increasing temperature because —',
        options: ['water\u2019s hydrogen bonds break symmetrically', 'the entropy change of fusion is negative', 'ice\u2019s molar volume is smaller than water\u2019s, so ΔfusV is negative', 'pressure always lowers melting points of every substance'],
        answer: 2,
        explain: 'ΔfusV = 18.02 − 19.65 = −1.63 cm³ mol⁻¹: water contracts on melting because open-structured ice collapses its pores, so dp/dT = ΔfusH/(T·ΔfusV) < 0. Option 2 is wrong — ΔfusS is positive (+22 J K⁻¹ mol⁻¹); option 4 overgeneralizes (CO₂\u2019s melt line leans right like most substances).' },
      { q: 'Dry ice at one atmosphere —',
        options: ['melts to liquid CO₂ at −78.5 °C, which then boils', 'stays solid up to room temperature', 'sublimes directly to gas at 194.65 K, because no liquid CO₂ exists below 5.185 bar', 'boils at 73.8 bar, its critical pressure'],
        answer: 2,
        explain: 'CO₂\u2019s triple point sits at 5.185 bar — above everyday pressure — so at 1 atm the solid passes straight to gas at 194.65 K (−78.5 °C). Option 1 is the impossible liquid detour; option 2 ignores the sublimation line; option 4 confuses the critical pressure with a boiling event.' },
      { q: 'The third law of thermodynamics states that —',
        options: ['the entropy of any pure perfect crystal approaches zero as temperature approaches 0 K', 'entropy is zero for every substance at 0 K, without exception', 'entropy always increases in the universe', 'absolute entropies cannot be determined from thermal data'],
        answer: 0,
        explain: 'The law is stated for pure perfect crystals — solutions, supercooled liquids and disordered crystals keep residual entropy (kech105\u2019s honest register). Option 2 overstates it; option 3 is the second law; option 4 is exactly backwards, since the third law is what makes absolute entropies computable from heat capacities plus transition increments.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Audit the freedoms of one-component water: in the liquid area, on the liquid–vapor curve, and at the triple point.',
          solution: ['Split: $F = 3 - P$ for one component.', 'Take: liquid alone, $P = 1$, so $F = 2$ — pick T and p freely.', 'On the curve, $P = 2$, so $F = 1$ — pick T; the vapor pressure follows.', 'At the triple point, $P = 3$, so $F = 0$ — the fixed 273.16 K / 611.657 Pa state.'],
          answer: 'F = 2, 1, 0 across the area, the curve, and the point' },
        { q: 'From the Clapeyron equation, confirm the units and the sign of the ice-melting slope given ΔfusH = 6.008 kJ mol⁻¹ and ΔfusV = −1.63 cm³ mol⁻¹.',
          solution: ['Split: $\\mathrm{d}p/\\mathrm{d}T = \\Delta_{fus}H/(T\\,\\Delta_{fus}V)$ — units J mol⁻¹ / (K × m³ mol⁻¹) = Pa K⁻¹.', 'Take: $6{,}008/(273.15 \\times (-1.63 \\times 10^{-6})) = -1.35 \\times 10^{7}$ Pa K⁻¹.', 'So, the slope is $-13.5$ MPa K⁻¹: negative, because melting water contracts — the boundary leans left.'],
          answer: '−13.5 MPa K⁻¹, the left-leaning melt line' },
      ] },
      { level: 'L3', questions: [
        { q: 'Using the integrated Clausius–Clapeyron equation with ΔvapH = 40.66 kJ mol⁻¹, compute the boiling point of water at 0.5 atm and at 0.7 atm.',
          solution: ['State: $\\ln(p_2/p_1) = -(\\Delta_{vap}H/R)(1/T_2 - 1/T_1)$ with $T_1 = 373.15$ K.', 'Take $p_2/p_1 = 0.5$: $1/T_2 = 1/373.15 - (8.314/40{,}660)\\ln 0.5 = 0.002680 + 0.000142 = 0.002822$, so $T_2 = 354.4$ K = $81.3$ °C.', 'Take $p_2/p_1 = 0.7$: $1/T_2 = 0.002680 - (8.314/40{,}660)\\ln 0.7 = 0.002680 + 0.000073 = 0.002753$, so $T_2 = 363.3$ K = $90.1$ °C.', 'Hence, both rungs sit exactly where the altitude register expects them.'],
          answer: 'T_b(0.5 atm) = 81.3 °C; T_b(0.7 atm) = 90.1 °C' },
        { q: 'Compute the melting-point shift of ice under +1,000 bar and state what it caps.',
          solution: ['Split: $\\mathrm{d}T/\\mathrm{d}P = 1/(\\mathrm{d}p/\\mathrm{d}T)$ with the slope $-1.35 \\times 10^{7}$ Pa K⁻¹.', 'Take: $\\Delta T = 1 \\times 10^{8}/(-1.35 \\times 10^{7}) = -7.4$ K per 1,000 bar.', 'So, the melting point falls to about $-7.4$ °C — and this is the whole pressure-melting budget.', 'Hence, the skating myth is capped: friction heating, not pressure, does the real work of a glide.'],
          answer: '−7.4 K per 1,000 bar — the pressure-melting cap' },
      ] },
      { level: 'L5', questions: [
        { q: 'Compute the boiling point of water in Denver (≈0.83 atm) and on Everest (≈0.33 atm) from the integrated Clausius–Clapeyron equation with ΔvapH = 40.66 kJ mol⁻¹, and explain why mountaineering rations cook differently at the two camps.',
          solution: ['State the tool: $\\ln(p_2/p_1) = -(\\Delta_{vap}H/R)(1/T_2 - 1/T_1)$ with $T_1 = 373.15$ K, $R = 8.314$ J K⁻¹ mol⁻¹.', 'Denver, $p_2/p_1 = 0.83$: $1/T_2 = 0.002680 - (8.314/40{,}660) \\times \\ln 0.83 = 0.002680 + 0.0000381 = 0.0027180$, so $T_2 = 367.9$ K ≈ $94.8$ °C.', 'Everest, $p_2/p_1 = 0.33$: $1/T_2 = 0.002680 - 0.0002045 \\times \\ln 0.33 = 0.002680 + 0.0002267 = 0.0029067$, so $T_2 = 344.1$ K ≈ $70.9$ °C.', 'Read: Denver\u2019s 5 K shortfall costs a little simmer time; Everest\u2019s 29 K shortfall costs whole chemical reactions — starch gelatinization and protein denaturation both slow dramatically near 71 °C, which is why pressure cookers ride to high camps.'],
          answer: 'Denver ≈ 94.8 °C; Everest ≈ 70.9 °C — the ladder explains the cooking registers',
          figures: [{ caption: 'The altitude witnesses: the boiling ladder from Everest\u2019s 70.9 °C through Denver\u2019s 94.8 °C to sea level\u2019s 100 °C.', svg: fphysJ(640, 320, 'Boiling ladder bar chart with Everest Denver and sea level witnesses', [
            pjTxt(320, 36, 'the climb, priced in °C', 14, fpJ.ink, 'middle', '700'),
            pjLine(110, 260, 560, 260, fpJ.ink, 1.6),
            pjBox(150, 200, 90, 60, fpJ.panel2, fpJ.red),
            pjTxt(195, 190, 'Everest', 12, fpJ.red, 'middle'),
            pjTxt(195, 236, '70.9', 13, fpJ.ink, 'middle', '700'),
            pjBox(320, 148, 90, 112, fpJ.panel, fpJ.amber),
            pjTxt(365, 138, 'Denver', 12, fpJ.amber, 'middle'),
            pjTxt(365, 210, '94.8', 13, fpJ.ink, 'middle', '700'),
            pjBox(470, 128, 90, 132, fpJ.white, fpJ.green),
            pjTxt(515, 118, 'sea level', 12, fpJ.green, 'middle'),
            pjTxt(515, 200, '100', 13, fpJ.ink, 'middle', '700'),
            pjTxt(340, 296, 'one integrated equation, two pinned pressures, three camps', 12, fpJ.tealInk),
          ]) }] },
        { q: 'Integrate the Clapeyron equation along the ice line (constant ΔfusH = 6.008 kJ mol⁻¹, ΔfusV = −1.63 cm³ mol⁻¹) and compute the melting point at +2,000 bar; then state the phase-rule reading of the result.',
          solution: ['Split: with ΔH and ΔV constant, $\\ln(T_2/T_1) = (\\Delta_{fus}V\\,\\Delta P)/\\Delta_{fus}H$.', 'Take: $\\Delta P = 2{,}000 \\times 10^{5} - 1.01325 \\times 10^{5} \\approx 2.0 \\times 10^{8}$ Pa and $\\Delta V = -1.63 \\times 10^{-6}$ m³ mol⁻¹.', 'Compute: $\\ln(T_2/273.15) = (-1.63 \\times 10^{-6} \\times 2.0 \\times 10^{8})/6{,}008 = -0.0543$, so $T_2 = 273.15 \\times e^{-0.0543} = 258.7$ K ≈ $-14.4$ °C.', 'Hence, 2,000 bar buys a 14.4 K depression — twice the 1,000-bar cap, the linearity holding because the exponent is still small.', 'The phase rule reads it thus: on the melt line F = 1 — pick the pressure and the melting temperature is dictated, exactly as computed.'],
          answer: 'T_melt(+2,000 bar) ≈ 258.7 K = −14.4 °C; F = 1 along the line, as the rule demands',
          figures: [{ caption: 'The ice line priced: −7.4 K at 1,000 bar and −14.4 K at 2,000 bar, the left-leaning boundary integrated honestly.', svg: fphysJ(640, 320, 'Ice melting line with two pressure rungs at 1000 and 2000 bar', [
            pjTxt(320, 36, 'the melt line, integrated', 14, fpJ.ink, 'middle', '700'),
            pjLine(140, 100, 500, 240, fpJ.sep, 2.6),
            pjArrow(320, 170, 320, 230, fpJ.orange, 2.2),
            pjTxt(338, 196, '+1,000 bar → −7.4 K', 12, fpJ.orange, 'start'),
            pjArrow(430, 214, 430, 262, fpJ.red, 2.2),
            pjTxt(448, 240, '+2,000 bar → −14.4 K', 12, fpJ.red, 'start'),
            pjTxt(150, 92, '0 °C at 1 atm', 12, fpJ.tealInk, 'start', '700'),
            pjTxt(320, 296, 'slope −13.5 MPa K⁻¹: pick p, the melting T is dictated (F = 1)', 12, fpJ.tealInk),
          ]) }] },
      ] },
    ] },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'thermodynamics-advanced',
  title: 'Thermodynamics Advanced (the fold)',
  summary:
    'The graduate register of the thermodynamics fold — partial molar quantities measured by the method of intercepts and chained by Gibbs–Duhem; the chemical potential as the transfer engine with its ideal-gas ladder and equal-μ law; activity and activity coefficients as the honest ln-variables for real mixtures, priced down the Debye–Hückel ladder; and the phase rule counting freedoms across water’s and carbon dioxide’s maps with the Clapeyron equation drawing every boundary’s slope.',
  status: 'complete',
  lessons: [lessonFphys201, lessonFphys202, lessonFphys203, lessonFphys204],
}
