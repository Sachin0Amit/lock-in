import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 1 "Chemical Thermodynamics"
 * (OPENED and CLOSED COMPLETE by the CHEMISTRY LANE RUN 13, 2026-12-13 —
 * the 23:35 IST fire; the whole chapter as a six-seat swarm, one lesson per
 * seat, helper families A/B/C/D/E/R disjoint).
 *
 * The six seats: 1.1 'The Enthalpy Ledger' (fphys101 — 26/26 + 39/39, 7,438
 * words); 1.2 'Hess's Craft' (fphys102 — 24/24 + 28/28, 7,243 words; its
 * agent caught the orchestrator's own benzene sign slip pre-prose — engine
 * wins, ΔfH(C6H6,l) = +48.51 kJ/mol endothermic); 1.3 'Entropy's Direction'
 * (fphys103 — 20/20 + 29/29, 7,623 words); 1.4 'The Gibbs Engine' (fphys104
 * — 25/25 + 36/36, 6,555 words); 1.5 'Thermochemistry: Heat Capacities and
 * Reaction Enthalpies' (fphys105 — 24/24 + 35/35, 9,010 words); 1.R 'Unit 1
 * Completion Review' (fphys1R — 31/31 + 32/32, 5,552 words).
 *
 * THE PIN REGISTER: docs/research/fphys-ch01-wip (pin_check_fphys1.py 98/98
 * ALL GREEN before any prose; the six seat harnesses v-fphys101..1R all
 * ENGINE + PINS green — 349 checks total). THE GROUND: NCERT class 11 Unit 5
 * Thermodynamics (kech105, downloaded + pdftotext this run — the real-book
 * reference), cross-checked against the standard tables (LibreTexts standard
 * molar entropies; Lange's ΔfG° register; ethanol ΔcH and the O–H/O=O bond
 * enthalpies via web) — every source in SOURCE_LOG.md.
 * THE RASTER REGISTER: six instrument-(b) z-ai generations (the generation
 * path alive per the pointer), every one cleared the NO-WATERMARK GATE twice
 * (orchestrator native-resolution + corner-zoom composites; the z-ai vision
 * strict sweep 6/6 PASS). THE STEP-(a) TRIM: the planned ch.1 pool's two
 * leak lines (the bare one-word GATE-section line and the IB syllabus
 * artifact) were trimmed at the chapter open and are never named in this
 * file; the measuring-enthalpy-calorimetry content folds into 1.1 (section
 * 5) and 1.5 (section 2), the five real spine titles are the written
 * lessons 1.1-1.5, and 1.R completes the unit.
 * The assembler keeps each seat's prefixed helpers (fpA/fpB/fpC/fpD/fpE/fpR —
 * no shared consts); the shipped lesson objects are byte-pass-through from
 * the parts.
 */

// Seat 1.1 · 'The Enthalpy Ledger' · helper family A (fpA / fpA2 / fphysA / pa*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpA = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpA2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysA = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const paTxt = (x: number, y: number, s: string, size = 13, color = fpA.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpA2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const paLine = (x1: number, y1: number, x2: number, y2: number, color = fpA.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const paBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const paCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const paArrow = (x1: number, y1: number, x2: number, y2: number, color = fpA.ink, w = 1.8, dash = ''): string =>
  paLine(x1, y1, x2, y2, color, w, dash) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const paDot = (cx: number, cy: number, fill = fpA.orange): string => paCircle(cx, cy, 4.5, fill)

// Seat 1.2 · 'Hess's Craft' · helper family B (fpB / fpB2 / fphysB / pb*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpB = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpB2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysB = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pbTxt = (x: number, y: number, s: string, size = 13, color = fpB.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpB2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pbLine = (x1: number, y1: number, x2: number, y2: number, color = fpB.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pbBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pbCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pbArrow = (x1: number, y1: number, x2: number, y2: number, color = fpB.ink, w = 1.8): string =>
  pbLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

/* Figure A geometry — the benzene Hess cycle, a two-route loop.
 * Elements shelf (30,316,204×92) → benzene shelf (278,56,204×92) → products shelf (526,316,204×92).
 * Route 1 = the direct bottom arrow (−3218.49). Route 2 = up the left edge (x = +48.51) then
 * down the right edge (−3267.0). Edge labels are offset perpendicular from each arrow so no
 * text touches a line or a box (clearance ≥ 18 px everywhere). */
const benzeneCycleSvg = fphysB(760, 480, 'The benzene Hess cycle loop: the element shelf climbs to benzene with unknown formation enthalpy x, benzene burns to carbon dioxide and water releasing 3267.0, and the direct route from elements to the same products releases 3218.49, so x closes at plus 48.51 kJ per mole', [
  pbTxt(380, 26, 'the benzene Hess cycle: two routes, one total', 14, fpB.tealInk, 'middle', '700'),
  pbTxt(380, 44, 'route 1 is measurable; route 2 carries the formation step no lab can run', 12, fpB.mid),
  pbBox(278, 56, 204, 92, fpB.panel, fpB.amber, 10),
  pbTxt(380, 80, 'C₆H₆(l) + 15/2 O₂(g)', 13, fpB.ink, 'middle', '700'),
  pbTxt(380, 102, 'one mole of benzene', 12, fpB.mid),
  pbTxt(380, 122, 'formation is the unknown x', 12.5, fpB.orange),
  pbBox(30, 316, 204, 92, fpB.paper, fpB.sep, 10),
  pbTxt(132, 340, 'THE ELEMENT SHELF', 12.5, fpB.tealInk, 'middle', '700'),
  pbTxt(132, 362, '6 C(graphite) + 3 H₂(g)', 12.5, fpB.ink),
  pbTxt(132, 384, '+ 15/2 O₂(g)', 12.5, fpB.ink),
  pbBox(526, 316, 204, 92, fpB.paper, fpB.sep, 10),
  pbTxt(628, 340, 'COMBUSTION PRODUCTS', 12.5, fpB.tealInk, 'middle', '700'),
  pbTxt(628, 362, '6 CO₂(g) + 3 H₂O(l)', 12.5, fpB.ink),
  pbTxt(628, 384, 'the same shelf either way', 12, fpB.mid),
  pbArrow(200, 312, 316, 152, fpB.teal, 2),
  pbTxt(252, 202, 'route 2 · step 1', 12, fpB.mid, 'end'),
  pbTxt(252, 220, 'form benzene: x = +48.51 kJ/mol', 12.5, fpB.ink, 'end'),
  pbArrow(446, 152, 560, 312, fpB.teal, 2),
  pbTxt(508, 202, 'route 2 · step 2', 12, fpB.mid, 'start'),
  pbTxt(508, 220, 'combust benzene: −3267.0', 12.5, fpB.ink, 'start'),
  pbArrow(238, 362, 522, 362, fpB.orange, 2.2),
  pbTxt(380, 350, 'route 1 · combust the elements directly', 12.5, fpB.mid),
  pbTxt(380, 382, '−3218.49 kJ/mol', 12.5, fpB.ink),
  pbTxt(380, 440, 'Hess closes the loop: x + (−3267.0) = −3218.49', 13, fpB.tealInk, 'middle', '700'),
  pbTxt(380, 462, 'x = −3218.49 + 3267.0 = +48.51 kJ/mol — endothermic formation', 13, fpB.ink),
])

/* Figure B geometry — the methane formation-sum plate, two ledgers side by side.
 * Bars scale at 0.2 px per kJ: 393.5→79, 571.6→114, 890.3→178, 74.8→15, 965.1→193.
 * Left panel (30,62,344×300): the derivation stack. Right panel (390,62,340×300): the forward check. */
const methanePlateSvg = fphysB(760, 420, 'Two ledger panels: the left stacks the element combustions, minus 393.5 for carbon dioxide, minus 571.6 for two waters, plus 890.3 for the reversed methane combustion, netting minus 74.8; the right rebuilds the combustion as minus 965.1 minus minus 74.8, landing on minus 890.3 exactly', [
  pbTxt(380, 26, 'the methane register: build the formation, then run the forward check', 14, fpB.tealInk, 'middle', '700'),
  pbTxt(380, 44, 'left: combust the elements and reverse the compound — right: rebuild the combustion from formation sums', 12, fpB.mid),
  pbBox(30, 62, 344, 300, fpB.paper, fpB.sep, 10),
  pbTxt(202, 86, 'route A · build CH₄ from element combustions', 12.5, fpB.tealInk),
  pbTxt(46, 113, 'C(graphite) + O₂ → CO₂', 12, fpB.ink, 'start'),
  pbBox(46, 122, 79, 24, fpB.red, fpB.red, 4),
  pbTxt(133, 139, '−393.5', 12.5, fpB.ink, 'start'),
  pbTxt(46, 161, '2 H₂ + O₂ → 2 H₂O(l)', 12, fpB.ink, 'start'),
  pbBox(46, 170, 114, 24, fpB.red, fpB.red, 4),
  pbTxt(168, 187, '2 × −285.8 = −571.6', 12.5, fpB.ink, 'start'),
  pbTxt(46, 209, 'reverse of CH₄ combustion', 12, fpB.ink, 'start'),
  pbBox(46, 218, 178, 24, fpB.green, fpB.green, 4),
  pbTxt(232, 235, '+890.3', 12.5, fpB.ink, 'start'),
  pbLine(46, 258, 358, 258, fpB.sep, 1.2, '4 4'),
  pbTxt(46, 280, 'ΔfH(CH₄) — the net of the stack', 12.5, fpB.orange, 'start'),
  pbBox(46, 288, 15, 24, fpB.red, fpB.red, 4),
  pbTxt(69, 305, '−74.8 kJ/mol', 12.5, fpB.ink, 'start'),
  pbBox(390, 62, 340, 300, fpB.paper, fpB.sep, 10),
  pbTxt(560, 86, 'route B · rebuild the combustion from ΔfH sums', 12.5, fpB.tealInk),
  pbTxt(406, 113, 'products: CO₂ + 2 H₂O(l)', 12, fpB.ink, 'start'),
  pbBox(406, 122, 193, 24, fpB.red, fpB.red, 4),
  pbTxt(607, 139, '−965.1', 12.5, fpB.ink, 'start'),
  pbTxt(406, 161, 'subtract the reactant: − (−74.8)', 12, fpB.ink, 'start'),
  pbBox(406, 170, 15, 24, fpB.green, fpB.green, 4),
  pbTxt(429, 187, '+74.8', 12.5, fpB.ink, 'start'),
  pbLine(406, 210, 714, 210, fpB.sep, 1.2, '4 4'),
  pbTxt(406, 232, 'ΔcH(CH₄) — the forward check', 12.5, fpB.orange, 'start'),
  pbBox(406, 240, 178, 24, fpB.red, fpB.red, 4),
  pbTxt(592, 257, '−890.3 kJ/mol', 12.5, fpB.ink, 'start'),
  pbBox(406, 280, 308, 56, fpB.panel, fpB.amber, 8),
  pbTxt(560, 302, 'matches the tabulated −890.3 EXACTLY', 12.5, fpB.ink),
  pbTxt(560, 322, 'two routes, one number — the register closes', 12, fpB.mid),
  pbTxt(380, 396, 'the sum law: ΔcH = Σν·ΔfH(products) − Σν·ΔfH(reactants) — the same law, run in both directions', 12.5, fpB.ink),
])

/* Figure C geometry — the bond-enthalpy bridge: estimate vs register.
 * Left panel: bars at 0.18 px per kJ (685→123, 926→167, 241→43). Right panel: the two-bar
 * comparison at 0.6 px per kJ (241→145, 241.8→145). */
const bondBridgeSvg = fphysB(760, 400, 'The bond-enthalpy bridge for steam formation: breaking one H-H bond and half an O=O bond costs 685, making two O-H bonds pays out 926, so the estimate is minus 241 kJ per mole; the table value minus 241.8 sits beside it, a gap under one kJ', [
  pbTxt(380, 26, 'the bond-enthalpy estimate against the formation register', 14, fpB.tealInk, 'middle', '700'),
  pbTxt(380, 44, 'H₂(g) + ½ O₂(g) → H₂O(g): count bonds broken, count bonds made, subtract', 12, fpB.mid),
  pbBox(30, 62, 344, 280, fpB.paper, fpB.sep, 10),
  pbTxt(202, 86, 'route · count the bonds', 12.5, fpB.tealInk),
  pbTxt(46, 113, 'break 1 H–H + ½ O=O', 12, fpB.ink, 'start'),
  pbBox(46, 122, 123, 24, fpB.amber, fpB.amber, 4),
  pbTxt(177, 139, '685 kJ in', 12.5, fpB.ink, 'start'),
  pbTxt(46, 161, 'make 2 O–H', 12, fpB.ink, 'start'),
  pbBox(46, 170, 167, 24, fpB.red, fpB.red, 4),
  pbTxt(221, 187, '926 kJ out', 12.5, fpB.ink, 'start'),
  pbLine(46, 210, 358, 210, fpB.sep, 1.2, '4 4'),
  pbTxt(46, 232, 'estimate: 685 − 926', 12.5, fpB.orange, 'start'),
  pbBox(46, 240, 43, 24, fpB.green, fpB.green, 4),
  pbTxt(97, 257, '−241 kJ/mol', 12.5, fpB.ink, 'start'),
  pbTxt(202, 320, 'bond enthalpies are averages over many molecules', 12, fpB.mid),
  pbBox(390, 62, 340, 280, fpB.paper, fpB.sep, 10),
  pbTxt(560, 86, 'the check against the register', 12.5, fpB.tealInk),
  pbTxt(406, 113, 'bond estimate', 12, fpB.ink, 'start'),
  pbBox(406, 122, 145, 24, fpB.teal, fpB.teal, 4),
  pbTxt(559, 139, '−241.0', 12.5, fpB.ink, 'start'),
  pbTxt(406, 161, 'table: ΔfH of H₂O(g)', 12, fpB.ink, 'start'),
  pbBox(406, 170, 145, 24, fpB.green, fpB.green, 4),
  pbTxt(559, 187, '−241.8', 12.5, fpB.ink, 'start'),
  pbBox(406, 210, 308, 66, fpB.panel, fpB.amber, 8),
  pbTxt(560, 234, 'the gap: 0.8 kJ — under 1 kJ', 12.5, fpB.ink),
  pbTxt(560, 256, 'the averages caught the truth', 12, fpB.tealInk),
  pbTxt(560, 320, 'when they disagree, the table wins', 12, fpB.mid),
  pbTxt(380, 376, 'estimates navigate; formation sums decide — never present the estimate as the measurement', 12.5, fpB.ink),
])

/* Solution figure 1 — the ethanol derivation ladder: four cards, one net.
 * Cards 164 wide at x = 18/202/386/570, arrows in the 20 px gaps at y = 121. */
const ethanolLadderSvg = fphysB(760, 250, 'The ethanol derivation ladder in four cards: two carbon dioxides sum to minus 787.0, three waters to minus 857.49, the products total minus 1644.49, and reversing the combustion adds plus 1366.8 for a formation enthalpy of minus 277.69 kJ per mole', [
  pbTxt(380, 32, 'the ethanol derivation ladder: combustion data → formation register', 14, fpB.tealInk, 'middle', '700'),
  pbBox(18, 56, 164, 130, fpB.paper, fpB.sep, 8),
  pbTxt(100, 84, 'products', 12, fpB.mid),
  pbTxt(100, 112, '2 CO₂', 13, fpB.ink, 'middle', '700'),
  pbTxt(100, 140, '2 × −393.5 = −787.0', 12, fpB.ink),
  pbBox(202, 56, 164, 130, fpB.paper, fpB.sep, 8),
  pbTxt(284, 84, 'products', 12, fpB.mid),
  pbTxt(284, 112, '3 H₂O(l)', 13, fpB.ink, 'middle', '700'),
  pbTxt(284, 140, '3 × −285.83 = −857.49', 12, fpB.ink),
  pbBox(386, 56, 164, 130, fpB.paper, fpB.sep, 8),
  pbTxt(468, 84, 'products sum', 12, fpB.mid),
  pbTxt(468, 112, '−787.0 + (−857.49)', 12, fpB.ink),
  pbTxt(468, 140, '−1644.49', 13, fpB.orange, 'middle', '700'),
  pbBox(570, 56, 164, 130, fpB.panel2, fpB.orange, 8),
  pbTxt(652, 84, 'reverse the combustion', 12, fpB.orange),
  pbTxt(652, 112, '+1366.8 − 1644.49', 12, fpB.ink),
  pbTxt(652, 140, 'ΔfH = −277.69', 13, fpB.ink, 'middle', '700'),
  pbArrow(186, 121, 198, 121, fpB.teal),
  pbArrow(370, 121, 382, 121, fpB.teal),
  pbArrow(554, 121, 566, 121, fpB.teal),
  pbTxt(380, 216, 'the ladder re-derives the table value −277.7 from one calorimeter number and the register', 12.5, fpB.ink),
])

/* Solution figure 2 — the CO two-route strip: nodes at (10/295/580, 56, 170×76),
 * step arrows in the gaps at y = 94, the direct route on stubs at y = 170. */
const coStripSvg = fphysB(760, 250, 'The CO two-route strip: carbon burns directly to carbon dioxide releasing 393.5 kJ per mole, or stepwise through carbon monoxide releasing 110.5 then 283.0, the two routes summing to the same total', [
  pbTxt(380, 32, 'the CO two-route strip: the direct burn vs the stepwise climb', 14, fpB.tealInk, 'middle', '700'),
  pbBox(10, 56, 170, 76, fpB.paper, fpB.sep, 8),
  pbTxt(95, 86, 'C(graphite) + O₂(g)', 12.5, fpB.ink, 'middle', '700'),
  pbTxt(95, 110, 'direct route start', 12, fpB.mid),
  pbBox(295, 56, 170, 76, fpB.paper, fpB.sep, 8),
  pbTxt(380, 86, 'CO(g) + ½ O₂(g)', 12.5, fpB.ink, 'middle', '700'),
  pbTxt(380, 110, 'after step 1', 12, fpB.mid),
  pbBox(580, 56, 170, 76, fpB.panel2, fpB.orange, 8),
  pbTxt(665, 86, 'CO₂(g)', 12.5, fpB.ink, 'middle', '700'),
  pbTxt(665, 110, 'the product shelf', 12, fpB.mid),
  pbArrow(186, 94, 289, 94, fpB.teal),
  pbTxt(237, 78, 'C + ½O₂ → CO', 12, fpB.tealInk),
  pbTxt(237, 116, '−110.5', 12.5, fpB.orange, 'middle', '700'),
  pbArrow(471, 94, 574, 94, fpB.teal),
  pbTxt(517, 78, 'CO + ½O₂ → CO₂', 12, fpB.tealInk),
  pbTxt(517, 116, '−283.0', 12.5, fpB.orange, 'middle', '700'),
  pbLine(95, 132, 95, 170, fpB.orange, 1.6),
  pbLine(665, 132, 665, 170, fpB.orange, 1.6),
  pbArrow(95, 170, 665, 170, fpB.orange, 2),
  pbTxt(380, 192, 'the direct route: C + O₂ → CO₂ — −393.5 kJ/mol', 12.5, fpB.ink),
  pbBox(120, 208, 520, 30, fpB.panel, fpB.amber, 8),
  pbTxt(380, 228, 'Hess: −110.5 + (−283.0) = −393.5 — the loop closes exactly', 12, fpB.ink),
])

// Seat 1.3 · 'Entropy's Direction' · helper family C (fpC / fpC2 / fphysC / pc*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpC2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysC = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pcTxt = (x: number, y: number, s: string, size = 13, color = fpC.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpC2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pcLine = (x1: number, y1: number, x2: number, y2: number, color = fpC.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pcBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pcCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pcArrow = (x1: number, y1: number, x2: number, y2: number, color = fpC.ink, w = 1.8): string =>
  pcLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const pcDot = (cx: number, cy: number, fill = fpC.orange, r = 4.5): string => pcCircle(cx, cy, r, fill)

/* Figure A geometry: three-phase census strip — three 216-px panels from x=26. */
const paX = (col: number): number => 26 + col * 248
const paCX = (col: number): number => paX(col) + 108
/* Figure A scatters: solid lattice — 5 columns × 6 rows, computed */
const pcLattice = (x0: number, y0: number, dx = 36, dy = 30): string => {
  const out: string[] = []
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) out.push(pcDot(x0 + c * dx, y0 + r * dy, fpC.teal, 4))
  return out.join('')
}
/* Figure A scatters: liquid crowd (22 particles, absolute coords in panel 2) */
const pcLiquidDots: string = [[50, 106], [88, 100], [124, 110], [160, 102], [196, 106], [66, 132], [104, 138], [140, 128], [178, 134], [52, 160], [92, 164], [128, 156], [166, 162], [202, 158], [68, 190], [106, 192], [142, 184], [180, 192], [84, 216], [120, 210], [156, 218], [188, 212]].map((p) => pcDot(274 + p[0], p[1], fpC.teal, 4)).join('')
/* Figure A scatters: gas sparse nine (absolute coords in panel 3) */
const pcGasDots: string = [[16, 106], [92, 120], [176, 104], [44, 158], [128, 176], [192, 156], [24, 230], [108, 244], [182, 238]].map((p) => pcDot(522 + p[0], p[1], fpC.teal, 4)).join('')

// Seat 1.4 · 'The Gibbs Engine' · helper family D (fpD / fpD2 / fphysD / pd*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpD = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpD2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysD = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pdTxt = (x: number, y: number, s: string, size = 12.5, color = fpD.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="${fpD.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpD2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pdTxtBare = (x: number, y: number, s: string, size = 12.5): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + fpD2 + '" font-size="' + size + '" fill="#ffffff" text-anchor="middle" font-weight="700">' + s + '</text>'
const pdLine = (x1: number, y1: number, x2: number, y2: number, color = fpD.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pdBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pdRect = (x: number, y: number, w: number, h: number, fill: string, opacity = 1): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${opacity !== 1 ? ` fill-opacity="${opacity}"` : ''}/>`
const pdCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pdArrow = (x1: number, y1: number, x2: number, y2: number, color = fpD.ink, w = 1.8): string =>
  pdLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const pdDot = (cx: number, cy: number, fill = fpD.orange): string => pdCircle(cx, cy, 4.5, fill)
// pdPill: light disc/pill badge, dark ink text — pill width computed from the label.
const pdPill = (cx: number, cy: number, label: string, stroke = fpD.amber, ink = fpD.ink, fill = fpD.white, size = 12.5): string => {
  const w = Math.ceil(label.length * 7.4 + 20)
  return pdBox(cx - w / 2, cy - 12.5, w, 25, fill, stroke, 12.5) + pdTxt(cx, cy + 4.5, label, size, ink, 'middle', '700')
}

// Seat 1.5 · 'Thermochemistry: Heat Capacities and Reaction Enthalpies' · helper family E (fpE / fpE2 / fphysE / pe*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpE = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpE2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysE = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const peTxt = (x: number, y: number, s: string, size = 13, color = fpE.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpE2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const peLine = (x1: number, y1: number, x2: number, y2: number, color = fpE.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const peBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8, fo = 1): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${fo < 1 ? ` fill-opacity="${fo}"` : ''}${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="2"` : ''}/>`
const peCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const peEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`
const peArrow = (x1: number, y1: number, x2: number, y2: number, color = fpE.ink, w = 1.8): string =>
  peLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`

// Seat 1.R · 'Unit 1 Completion Review' · helper family R (fpR / fpR2 / fphysR / pr*)
// — names disjoint from every sibling seat's helpers, per the chapter contract.

const fpR = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpR2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysR = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const prTxt = (x: number, y: number, s: string, size = 13, color = fpR.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpR2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const prLine = (x1: number, y1: number, x2: number, y2: number, color = fpR.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const prBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const prCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const prArrow = (x1: number, y1: number, x2: number, y2: number, color = fpR.ink, w = 1.8): string =>
  prLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const prDot = (cx: number, cy: number, fill = fpR.orange): string => prCircle(cx, cy, 4.5, fill)

/* Figure A geometry: five stations along one reading line. */
const fpRmapX = (i: number): number => [96, 240, 384, 528, 672][i]
const fpRmapY = 150

/* Figure B geometry: ten witness rows on one strip. */
const fpRrowY = (i: number): number => 76 + i * 34

/* Figure C geometry: three doors on one strip. */
const fpRdoorX = (i: number): number => [40, 280, 520][i]

/* Figure B data: the witness table rows (witness · pinned value · owner). */
const fpRwitnessRows: Array<[string, string, string]> = [
  ['ΔU = q + w', '701 − 394 → +307 J', '1.1 · ledger'],
  ['the three expansion works', '0 / −810.6 / −3988 J', '1.1 · ledger'],
  ['ΔfH(C₆H₆,l)', '+48.51 kJ mol⁻¹', '1.2 · craft'],
  ['ΔfH(CH₄,g)', '−74.8 kJ mol⁻¹', '1.2 · craft'],
  ['bond estimate, steam', '−241 vs −241.8 kJ mol⁻¹', '1.2 · craft'],
  ['phase entropies, water', '22.1 / 109.9 J K⁻¹ mol⁻¹', '1.3 · direction'],
  ['ΔS, CH₄ combustion', '−242.8 J K⁻¹ mol⁻¹', '1.3 · direction'],
  ['limestone ΔH / ΔS / ΔG(298)', '+178.3 / +160.6 / +130.4', '1.4 · engine'],
  ['flip temperature · ozone ΔG°', '1110 K · +163 kJ mol⁻¹', '1.4 · engine'],
  ['q(Al) · freezing path', '1067 J · −7151 J', '1.5 · register'],
]

/* Figure B body builder (no $ anywhere; Unicode superscripts only). */
const fpRwitnessSvg = (): string =>
  fphysR(760, 470, 'Witness table figure: ten rows of flagship pinned values with signs and units, one row per register from the ledger through the register', [
    prTxt(380, 26, 'the witness table: the flagship numbers, one row per register', 14, fpR.tealInk),
    prBox(24, 44, 712, 32, fpR.panel, fpR.sep, 6),
    prTxt(36, 64, 'the witness', 12.5, fpR.ink, 'start', '700'),
    prTxt(300, 64, 'the pinned value', 12.5, fpR.ink, 'start', '700'),
    prTxt(566, 64, 'owns', 12.5, fpR.ink, 'start', '700'),
    ...fpRwitnessRows.map((r, i) => [
      prBox(24, fpRrowY(i), 712, 34, i % 2 === 0 ? fpR.white : fpR.paper, fpR.sep, 0),
      prTxt(36, fpRrowY(i) + 22, r[0], 12.5, fpR.ink, 'start'),
      prTxt(300, fpRrowY(i) + 22, r[1], 12.5, fpR.ink, 'start', '700'),
      prTxt(566, fpRrowY(i) + 22, r[2], 12, fpR.teal, 'start'),
    ]).flat(),
    prTxt(380, 446, 'every value is the green pin register’s own — cover the middle column and call each number cold', 12.5, fpR.ink),
  ])

/* Figure C body builder (no $ anywhere; Unicode only). */
const fpRdoorsSvg = (): string =>
  fphysR(760, 310, 'Doorstep doors strip: three doors out of the unit — the Q register at chemical equilibrium, the speed book at chemical kinetics, and the graduate fold of partial molar quantities and activity', [
    prTxt(380, 26, 'the doorstep: three doors out of unit 1, each honest about what it owns', 14, fpR.tealInk),
    prBox(fpRdoorX(0), 56, 200, 184, fpR.paper, fpR.teal, 10),
    prTxt(fpRdoorX(0) + 100, 78, 'the Q register', 13.5, fpR.teal, 'middle', '700'),
    prTxt(fpRdoorX(0) + 100, 104, 'equilibrium owns this door', 12.5, fpR.ink),
    prTxt(fpRdoorX(0) + 100, 126, 'ΔG = ΔG° + RT ln Q', 12.5, fpR.ink),
    prTxt(fpRdoorX(0) + 100, 152, 'witness: K = 2.4 × 10²', 12.5, fpR.mid),
    prTxt(fpRdoorX(0) + 100, 174, 'from ΔG° = −13.6 kJ mol⁻¹', 12.5, fpR.mid),
    prTxt(fpRdoorX(0) + 100, 208, 'every ΔG verdict becomes', 12, fpR.red),
    prTxt(fpRdoorX(0) + 100, 226, 'a position statement', 12, fpR.red),
    prBox(fpRdoorX(1), 56, 200, 184, fpR.paper, fpR.amber, 10),
    prTxt(fpRdoorX(1) + 100, 78, 'the speed book', 13.5, fpR.amber, 'middle', '700'),
    prTxt(fpRdoorX(1) + 100, 104, 'chemical kinetics owns it', 12.5, fpR.ink),
    prTxt(fpRdoorX(1) + 100, 126, 'ΔG signs, never times', 12.5, fpR.ink),
    prTxt(fpRdoorX(1) + 100, 152, 'witness: rust ΔG −1484.3', 12.5, fpR.mid),
    prTxt(fpRdoorX(1) + 100, 174, 'kJ mol⁻¹, yet years pass', 12.5, fpR.mid),
    prTxt(fpRdoorX(1) + 100, 208, 'never answer “how fast”', 12, fpR.red),
    prTxt(fpRdoorX(1) + 100, 226, 'with a Gibbs number', 12, fpR.red),
    prBox(fpRdoorX(2), 56, 200, 184, fpR.paper, fpR.orange, 10),
    prTxt(fpRdoorX(2) + 100, 78, 'the graduate fold', 13.5, fpR.orange, 'middle', '700'),
    prTxt(fpRdoorX(2) + 100, 104, 'ch.2 reopens the books', 12.5, fpR.ink),
    prTxt(fpRdoorX(2) + 100, 126, 'partial molar quantities', 12.5, fpR.ink),
    prTxt(fpRdoorX(2) + 100, 152, 'activity: honest mixtures', 12.5, fpR.mid),
    prTxt(fpRdoorX(2) + 100, 174, 'real solutions, real ΔG', 12.5, fpR.mid),
    prTxt(fpRdoorX(2) + 100, 208, 'the first pass was the', 12, fpR.red),
    prTxt(fpRdoorX(2) + 100, 226, 'price of the deeper one', 12, fpR.red),
    prTxt(380, 282, 'each door keeps what unit 1 built — the books stay open beyond it', 12.5, fpR.ink),
  ])

/* Figure A body builder (no $ anywhere; Unicode only). */
const fpRmapSvg = (): string =>
  fphysR(760, 340, 'Chapter concept map: five stations on one reading line — the ledger, the craft, the direction lesson, the engine and the register — each labelled with its lesson number and flagship witness values', [
    prTxt(380, 26, 'the chapter map: five stations, one arc — the review re-runs every register', 14, fpR.tealInk),
    prArrow(120, fpRmapY, 216, fpRmapY, fpR.mid, 2.2),
    prArrow(264, fpRmapY, 360, fpRmapY, fpR.mid, 2.2),
    prArrow(408, fpRmapY, 504, fpRmapY, fpR.mid, 2.2),
    prArrow(552, fpRmapY, 648, fpRmapY, fpR.mid, 2.2),
    prCircle(fpRmapX(0), fpRmapY, 24, fpR.panel, fpR.orange, 2.2),
    prTxt(fpRmapX(0), fpRmapY + 6, '1', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(0), fpRmapY + 46, '1.1 · the ledger', 12.5, fpR.ink),
    prTxt(fpRmapX(0), fpRmapY + 64, '307 J · −810.6 · −3988 J', 12, fpR.mid),
    prCircle(fpRmapX(1), fpRmapY, 24, fpR.panel, fpR.teal, 2.2),
    prTxt(fpRmapX(1), fpRmapY + 6, '2', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(1), fpRmapY - 40, '1.2 · the craft', 12.5, fpR.ink),
    prTxt(fpRmapX(1), fpRmapY - 58, '+48.51 and −74.8', 12, fpR.mid),
    prCircle(fpRmapX(2), fpRmapY, 24, fpR.panel, fpR.green, 2.2),
    prTxt(fpRmapX(2), fpRmapY + 6, '3', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(2), fpRmapY + 46, '1.3 · the direction', 12.5, fpR.ink),
    prTxt(fpRmapX(2), fpRmapY + 64, '−242.8 and +13.4', 12, fpR.mid),
    prCircle(fpRmapX(3), fpRmapY, 24, fpR.panel, fpR.amber, 2.2),
    prTxt(fpRmapX(3), fpRmapY + 6, '4', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(3), fpRmapY - 40, '1.4 · the engine', 12.5, fpR.ink),
    prTxt(fpRmapX(3), fpRmapY - 58, 'the 1110 K flip', 12, fpR.mid),
    prCircle(fpRmapX(4), fpRmapY, 24, fpR.panel, fpR.red, 2.2),
    prTxt(fpRmapX(4), fpRmapY + 6, '5', 15, fpR.ink, 'middle', '700'),
    prTxt(fpRmapX(4), fpRmapY + 46, '1.5 · the register', 12.5, fpR.ink),
    prTxt(fpRmapX(4), fpRmapY + 64, '1067 J · −7.15 kJ', 12, fpR.mid),
    prTxt(380, 320, 'read left to right: book the energy, price the routes, find the arrow, merge the verdicts, log the heat', 12.5, fpR.ink),
  ])

/* Solution figure S1: the synthesis-monster ladder (L5, limestone mini-cycle). */
const fpRladderSvg = (): string =>
  fphysR(760, 250, 'Synthesis ladder for limestone: four pinned steps from formation enthalpy plus entropy to Gibbs energy at 298 K and the flip temperature near 1110 K', [
    prTxt(380, 24, 'the synthesis ladder: four pinned steps, one verdict', 13.5, fpR.tealInk),
    prArrow(190, 88, 218, 88, fpR.mid, 2),
    prArrow(378, 88, 406, 88, fpR.mid, 2),
    prArrow(566, 88, 594, 88, fpR.mid, 2),
    prBox(30, 48, 160, 80, fpR.panel, fpR.amber, 8),
    prTxt(110, 70, 'ΔH from ΔfH sums', 12.5, fpR.ink),
    prTxt(110, 94, '+178.3 kJ mol⁻¹', 13, fpR.ink, 'middle', '700'),
    prTxt(110, 114, 'CaO + CO₂ − CaCO₃', 12, fpR.mid),
    prBox(218, 48, 160, 80, fpR.panel, fpR.teal, 8),
    prTxt(298, 70, 'ΔS from the S° table', 12.5, fpR.ink),
    prTxt(298, 94, '+160.6 J K⁻¹ mol⁻¹', 13, fpR.ink, 'middle', '700'),
    prTxt(298, 114, '39.8 + 213.7 − 92.9', 12, fpR.mid),
    prBox(406, 48, 160, 80, fpR.panel, fpR.green, 8),
    prTxt(486, 70, 'ΔG at 298 K', 12.5, fpR.ink),
    prTxt(486, 94, '+130.4 kJ mol⁻¹', 13, fpR.ink, 'middle', '700'),
    prTxt(486, 114, '178.3 − 47.9', 12, fpR.mid),
    prBox(594, 48, 160, 80, fpR.panel, fpR.red, 8),
    prTxt(674, 70, 'the flip: ΔG = 0', 12.5, fpR.ink),
    prTxt(674, 94, 'T ≈ 1110 K', 13, fpR.ink, 'middle', '700'),
    prTxt(674, 114, '178300 / 160.6', 12, fpR.mid),
    prTxt(380, 160, 'signs travel with the numbers: +ΔS keeps paying as T climbs — the verdict flips at 1110 K', 12.5, fpR.ink),
    prTxt(380, 190, 'at 298 K ΔG = +130.4 kJ mol⁻¹ — the kiln must wait for the flip', 12.5, fpR.orange, 'middle', '700'),
  ])

/* Solution figure S2: the law-table strip (L5 tool census). */
const fpRlawstripSvg = (): string =>
  fphysR(760, 260, 'Law table strip: five laws with formulas and honest caveats — first law, Hess, second law, Gibbs, and the heat-capacity gap', [
    prTxt(380, 24, 'the law-table strip: five laws, five honest edges', 13.5, fpR.tealInk),
    ...[
      ['first law', 'ΔU = q + w', 'q and w are path functions'],
      ['Hess', 'ΔH adds over routes', 'same standard states only'],
      ['second law', 'ΔS(total) > 0', 'system drop can still run'],
      ['Gibbs', 'ΔG = ΔH − TΔS', 'a verdict holds at its T'],
      ['Cp − Cv = R', 'the gap = 8.314 J K⁻¹ mol⁻¹', 'ideal gases only'],
    ].map((r, i) => [
      prBox(24, 44 + i * 36, 712, 36, i % 2 === 0 ? fpR.white : fpR.paper, fpR.sep, 0),
      prTxt(36, 44 + i * 36 + 23, r[0], 12.5, fpR.ink, 'start', '700'),
      prTxt(180, 44 + i * 36 + 23, r[1], 12.5, fpR.ink, 'start'),
      prTxt(470, 44 + i * 36 + 23, r[2], 12.5, fpR.mid, 'start'),
    ]).flat(),
    prTxt(380, 244, 'match the exam question to its row — then quote the witness, never a slogan', 12.5, fpR.ink),
  ])

export const lessonFphys101: Lesson = {
  id: 'pchem-enthalpy-ledger',
  number: '1.1',
  title: 'The Enthalpy Ledger',
  concepts: ['first law of energetics', 'system and surroundings', 'internal energy', 'heat and work as path entries', 'expansion work', 'reversible isothermal expansion', 'enthalpy', 'state functions', 'standard state', 'the ΔH–ΔU bridge', 'calorimetry registers'],
  objectives: [
    'Post every energy change through the two-door ledger ΔU = q + w with the book’s sign conventions, and reproduce the pinned witness q = +701 J, w = −394 J → ΔU = +307 J',
    'Compute expansion work in all three registers — vacuum (w = 0), constant external pressure (w = −pₑₓ ΔV) and reversible isothermal (w = −2.303 nRT log(Vf/Vi)) — converting L·atm and L·bar to joules honestly',
    'Separate state functions (U, H, P, T) from path entries (q, w) and explain why the same volume change can bill three different works',
    'Define H = U + pV and use ΔH = qp at constant pressure as the chemist’s heat ledger, including standard states at 1 bar and 298 K',
    'Run the Δng census (gas moles only) across the ΔH–ΔU bridge and reproduce the pinned conversions 41.00 → 37.904, 44.01 → 41.53 and −742.7 → −743.9 kJ/mol',
    'Choose the measuring instrument honestly — bomb (ΔU) versus coffee-cup (ΔH) — and state what each actually reports',
  ],
  prerequisites: ['fchem-mole-ledger', 'fchem-octet-rule'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · The Ledger and Its Walls                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Ledger and Its Walls' },
    { kind: 'para', text: 'Open any kitchen at seven in the morning and the ledger this lesson teaches is already running. On the stove sits a pressure cooker: the flame pours heat into the water inside, the water boils, and the weighted valve lifts a little against the air outside, letting a plume of steam whistle out. The photograph below freezes that scene at the moment the valve is open — heat flowing in through the metal base, work being done as the steam pushes the valve up against the weight of the atmosphere. Two words in that sentence, heat and work, are the entire subject of this lesson. Everything a physical change or a chemical reaction does to the energy of a piece of the world arrives at the books as one of those two entries, and by the end of this lesson you will be able to keep those books without guessing.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1-1-steam.webp', alt: 'A pressure cooker venting a plume of steam in a warm kitchen, the stove flame glowing beneath it and the valve lifted against the air', caption: 'The kitchen register: a pressure cooker venting steam — heat flowing in from the flame, work being done as the valve lifts against the atmosphere. Every entry in this lesson’s ledger is one of these two.' },
    { kind: 'para', text: 'Read the photograph like an accountant and the two entries separate cleanly. Heat is the entry that crosses a boundary because of a temperature difference: the flame is hot, the water is cooler, and energy flows downhill from hot to cold — that crossing is $q$. Work is the entry that crosses a boundary by mechanical means: the steam pushes the valve upward, displacing the air above it, and pushing something through a distance is work — that crossing is $w$. The steam itself is the third character in the scene: the water and vapour inside the cooker hold a stock of internal energy, the ledger’s balance, and both entries move that balance. Internal energy carries the symbol $U$, and its movements are what the ledger exists to record.' },
    { kind: 'para', text: 'Before the entries can be posted, the ledger needs a boundary, and choosing the boundary is the auditor’s first act. The system is the piece of the world you have decided to audit — the water and steam inside the cooker, the reacting chemicals in a beaker, the gas trapped in a syringe. Everything beyond the boundary is the surroundings: the flame, the air, the room, and eventually the rest of the universe, because system plus surroundings must always account for everything. The wall between them — real or imagined, rigid or movable, insulating or conducting — decides which entries can be posted at all. Draw the wall differently and you draw a different ledger; the energy of the universe never changes, only the bookkeeping split does.' },
    { kind: 'para', text: 'Walls come in exactly three kinds, and the census is worth memorising. An open wall lets both entries through: matter crosses it (steam escaping, reactants poured in) and energy crosses it. A closed wall seals matter but not energy: nothing material moves across, yet heat can still flow and a piston can still move. An isolated wall posts nothing at all — no matter, no energy — and a system behind one has the simplest ledger in physics: the balance cannot move. Figure A draws the three kinds with their computed arrow counts, and the panel is the audit’s first reference card.' },
    { kind: 'figure', caption: 'The system-walls panel: three wall kinds drawn with their computed arrow counts — open posts two matter and two energy crossings, closed blocks matter at the wall while two energy arrows cross, isolated posts nothing. The wall decides which ledger entries can exist at all.', svg: fphysA(760, 330, 'Three wall panels: open with two matter and two energy arrows crossing, closed with energy crossing but matter blocked at the wall, isolated with no arrows at all', [
        paTxt(380, 28, 'the system-walls panel: what crosses the wall decides what can be posted', 14, fpA.tealInk),
        paTxt(380, 48, 'amber solid arrows = energy entries · teal dashed arrows = matter entries', 12, fpA.mid),
        paBox(24, 72, 224, 142, fpA.paper, fpA.sep, 10),
        paTxt(136, 64, 'OPEN', 14, fpA.ink, 'middle', '700'),
        paBox(60, 106, 152, 74, fpA.white, fpA.teal, 8),
        paTxt(136, 148, 'system', 12, fpA.mid),
        paArrow(8, 143, 56, 143, fpA.amber, 2.2),
        paArrow(216, 143, 264, 143, fpA.amber, 2.2),
        paArrow(46, 232, 46, 184, fpA.teal, 2, '5 4'),
        paArrow(226, 184, 226, 232, fpA.teal, 2, '5 4'),
        paTxt(136, 250, 'matter: 2 · energy: 2', 12.5, fpA.ink),
        paTxt(136, 270, 'q and w both postable', 12.5, fpA.ink),
        paBox(268, 72, 224, 142, fpA.paper, fpA.sep, 10),
        paTxt(380, 64, 'CLOSED', 14, fpA.ink, 'middle', '700'),
        paBox(304, 106, 152, 74, fpA.white, fpA.teal, 8),
        paTxt(380, 148, 'system', 12, fpA.mid),
        paArrow(252, 143, 300, 143, fpA.amber, 2.2),
        paArrow(460, 143, 508, 143, fpA.amber, 2.2),
        paLine(290, 232, 290, 216, fpA.teal, 2, '5 4'),
        paCircle(290, 214, 3.5, fpA.red),
        paLine(470, 232, 470, 216, fpA.teal, 2, '5 4'),
        paCircle(470, 214, 3.5, fpA.red),
        paTxt(380, 250, 'matter: blocked · energy: 2', 12.5, fpA.ink),
        paTxt(380, 270, 'q and w postable, matter sealed', 12.5, fpA.ink),
        paBox(512, 72, 224, 142, fpA.paper, fpA.sep, 10),
        paTxt(624, 64, 'ISOLATED', 14, fpA.ink, 'middle', '700'),
        paBox(548, 106, 152, 74, fpA.white, fpA.teal, 8),
        paTxt(624, 148, 'system', 12, fpA.mid),
        paTxt(624, 250, 'matter: 0 · energy: 0', 12.5, fpA.ink),
        paTxt(624, 270, 'no entries — ΔU frozen at 0', 12.5, fpA.ink),
        paTxt(380, 300, 'the audit’s first question: which wall am I facing?', 12.5, fpA.ink),
        paTxt(380, 318, 'a pressure cooker is closed — matter sealed by the lid, heat and valve-work crossing freely', 12, fpA.mid),
      ]) },
    { kind: 'para', text: 'Read Figure A row by row and the arrow counts do the auditing. The open wall posts four crossings — two of matter, two of energy — which is the ledger of every beaker and every cup on a bench. The closed wall stops the matter arrows dead at the boundary (the red marks in the middle panel) but lets both energy arrows through, which is the ledger of the cooker: steam sealed in, heat and valve-work free. The isolated wall posts zero of either, and that is not a cartoon case — a sealed vacuum flask is its everyday approximation. When any later question stalls, return to this panel first: identify the wall, and half the ledger is already filled in.' },
    { kind: 'para', text: 'With the wall drawn, the first law of energetics posts its balance line in one stroke: $\\Delta U = q + w$. The change in the system’s internal energy equals the heat that crossed the wall plus the work that crossed it, sign conventions included. The convention this book runs — the one NCERT runs, and the one to write inside every exam cover — is inflow positive: heat absorbed BY the system is a credit, $q > 0$; heat released is a debit, $q < 0$. Work done ON the system is a credit, $w > 0$; work done BY the system is a debit, $w < 0$. The ledger credits what enters and debits what leaves, and nothing deeper than that hides in the signs.' },
    { kind: 'para', text: 'Run the balance line once on a pinned witness and it sticks for good. NCERT’s exercise 5.7 describes a process in which a system absorbs 701 J of heat while doing 394 J of work on the surroundings. Heat absorbed is a credit: $q = +701$ J. Work done BY the system is an outflow: $w = -394$ J. The balance line closes without drama: $\\Delta U = q + w = 701 + (-394) = +307$ J. The system’s internal energy rose by 307 J — heat came in faster than work left, so the books ended higher than they began. And note what the ledger does not claim: nothing about how much internal energy the system holds in total, only that its balance moved up by 307 J — ledgers record changes, not absolutes.' },
    { kind: 'callout', tone: 'insight', title: 'Two doors, one balance', text: 'The balance line ΔU = q + w is not one formula among many; it is a completeness claim: ANY internal-energy change a system can experience must arrive as heat, as work, or as a signed mixture of the two — there is no third door. When a sentence like "the energy went somewhere" stalls, force it through the ledger: how much heat crossed, how much work crossed, what was the net? If neither entry moved, ΔU is exactly zero, whatever drama the molecules performed. The 701 − 394 = 307 J witness shows the whole audit in one line, and the discipline of forcing every change through two doors is the law itself.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · Work: the Piston's Signature                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Work: the Piston’s Signature' },
    { kind: 'para', text: 'Give the system a movable wall — a piston — and the work entry acquires a formula. When the gas inside pushes the piston out by a volume $\\Delta V$ against an external pressure $p_{ex}$, the work is $w = -p_{ex}\\,\\Delta V$: the system expands, displaces the surroundings, and pays for the displacement. The minus sign is the convention doing its job — expansion (positive $\\Delta V$) bills the system, because pushing the world back is work done BY the system. The pressure that matters is the EXTERNAL one, $p_{ex}$, the resistance the piston actually feels — not the pressure of the gas inside, which matters only in the special reversible register below. That small print decides every work answer in this chapter, so read it twice.' },
    { kind: 'para', text: 'The formula also names its own zeros. If the piston does not move, $\\Delta V = 0$ and the work is zero no matter how hard the gas pushes. And if the external pressure is zero — the piston faces vacuum — the work is zero no matter how far the gas travels. Between those zeros and full expansion lies the whole craft of this section: three registers in which the same 2 → 10 L expansion bills three entirely different works, all pinned, all worth memorising.' },
    { kind: 'para', text: 'Register one: the vacuum. NCERT’s Problem 5.2 releases a gas held at 10 atm from a 2 L bulb into an evacuated 10 L vessel — free expansion into vacuum. The external pressure is zero, so $w = -p_{ex}\\,\\Delta V = 0 \\times 8 = 0$: the gas billows from 2 L to 10 L and does exactly no work, because pushing nothing back costs nothing. In the usual insulated register the heat entry is also zero, and the balance line closes at $\\Delta U = 0 + 0 = 0$. The 10 atm printed on the initial state is the exam’s red herring: work cares about the resistance at the piston, and a vacuum offers none. Free expansion is the ledger’s cleanest zero, and it is a favourite distractor for exactly that reason.' },
    { kind: 'para', text: 'Register two: the constant opposing pressure. NCERT’s Problem 5.3 runs the same 2 → 10 L expansion, but now against a constant external pressure of 1 atm. The piston actually pushes the atmosphere back, 8 litres of it, and the bill is $w = -p_{ex}\\,\\Delta V = -1 \\times (10 - 2) = -8$ L·atm. The unit needs converting, and the conversion is pinned: 1 L·atm = 101.325 J, so $w = -8 \\times 101.325 = -810.6$ J. Same gas, same 8-litre travel as the vacuum case — and a bill of −810.6 J where the vacuum charged nothing. The route has started charging.' },
    { kind: 'para', text: 'Register three: the reversible limit, the most work the route can possibly bill. A reversible expansion keeps the external pressure always equal to the gas’s own pressure minus an infinitesimal sliver, so the piston never outruns its cause and every slice of volume is pushed out at nearly full price. NCERT’s Problem 5.4 pins the arithmetic: 1 mol of ideal gas at 298 K expands reversibly and isothermally from 2 L to 10 L, and the work is $w = -2.303\\,nRT\\,\\log(V_f/V_i)$ with $V_f/V_i = 5$ and $\\log 5 = 0.6990$. That prices to $-2.303 \\times 1 \\times 0.08206 \\times 298 \\times 0.6990 = -39.37$ L·atm, and the pinned conversion gives $-39.37 \\times 101.325 = -3988$ J, about $-3.99$ kJ. The SI-route arithmetic ($2.303 \\times 8.314 \\times 298 \\times 0.6990$) returns 3989 J — a rounding shade apart, not a disagreement. Same endpoints as the other two registers; nearly five times the constant-pressure bill.' },
    { kind: 'para', text: 'The reversible register pays a heat dividend too, and it is worth the aside. Isothermal and ideal means the internal energy depends on temperature alone, so $\\Delta U = 0$ across the run; the balance line then forces $q = -w = +3988$ J — every joule of work the gas did was replenished as heat drawn from the thermostat. That heat inflow, divided by the temperature, is the seed of the entropy story: $q_{rev}/T = 3988/298 = +13.4$ J/K, a number lesson 1.3 will plant properly. Here it is only a preview, handed honestly to lesson 1.3.' },
    { kind: 'para', text: 'Figure B stacks the three bills to scale, and the picture is the section’s whole argument: one expansion, three works, ordered by how much resistance the piston met.' },
    { kind: 'figure', caption: 'The expansion-work ladder, drawn to scale: the same 2 → 10 L expansion bills 0 J into vacuum, 810.6 J against a constant 1 atm, and 3988 J reversibly at 298 K. The route — the resistance the piston meets — sets the bill; the endpoints alone do not.', svg: fphysA(760, 380, 'Work ladder to scale: three bars at 0, 810.6 and 3988 joules for free expansion, constant 1 atmosphere and reversible expansion of the same 2 to 10 litre change', [
        paTxt(380, 22, 'the expansion-work ladder: one 2 → 10 L expansion, three bills', 14, fpA.tealInk),
        paTxt(80, 40, 'bars to scale · work done BY the gas', 12, fpA.mid, 'start'),
        paLine(64, 60, 64, 320, fpA.ink, 2),
        paLine(58, 320, 70, 320, fpA.ink, 1.5),
        paTxt(52, 324, '0', 12, fpA.mid, 'end'),
        paLine(58, 254.8, 70, 254.8, fpA.ink, 1.5),
        paTxt(52, 258.8, '1000', 12, fpA.mid, 'end'),
        paLine(58, 189.6, 70, 189.6, fpA.ink, 1.5),
        paTxt(52, 193.6, '2000', 12, fpA.mid, 'end'),
        paLine(58, 124.4, 70, 124.4, fpA.ink, 1.5),
        paTxt(52, 128.4, '3000', 12, fpA.mid, 'end'),
        paLine(58, 59.2, 70, 59.2, fpA.ink, 1.5),
        paTxt(52, 63.2, '4000', 12, fpA.mid, 'end'),
        paLine(140, 320, 280, 320, fpA.teal, 4),
        paTxt(210, 308, '0 J', 12.5, fpA.ink),
        paTxt(210, 344, 'free · vacuum', 12.5, fpA.mid),
        paBox(340, 267.2, 120, 52.8, fpA.amber, fpA.amber, 4),
        paTxt(400, 259, '810.6 J', 13, fpA.ink),
        paTxt(400, 344, 'constant 1 atm', 12.5, fpA.mid),
        paBox(530, 60, 120, 260, fpA.orange, fpA.orange, 4),
        paTxt(590, 52, '3988 J (≈ 3.99 kJ)', 13, fpA.ink),
        paTxt(590, 344, 'reversible · 298 K', 12.5, fpA.mid),
        paTxt(380, 366, 'the same ΔV bills 0, 810.6 and 3988 J — the route alone decides', 12, fpA.ink),
      ]) },
    { kind: 'para', text: 'Read the ladder honestly, because it is the section that breaks the naive reading of the ledger. Three routes connect the same two states of the same gas, and the work column reads 0, −810.6 and −3988 J: a factor of nearly five between the middle and top bars, and everything versus nothing between the outer ones. The heat column, where the thermostat provides it, differs to match. Yet the balance line’s result — the internal-energy change — is the same number for the isothermal pair, because the endpoints are the same. The route, not the endpoints, sets the bill — and section 3 names that split properly.' },
    { kind: 'para', text: 'One more register, ours rather than NCERT’s, because exams love clean numbers: a piston held at a constant external pressure of 1.00 bar, pushed out from 2.00 L to 6.00 L. Here $\\Delta V = 4.00$ L and $p_{ex} = 1.00$ bar $= 10^5$ Pa, so in SI units $w = -10^5 \\times 4.00 \\times 10^{-3}\ \\text{m}^3 = -400$ J exactly. The shortcut that makes it instant: 1 L·bar $= 10^5$ Pa $\\times 10^{-3}\ \\text{m}^3 = 100$ J, so 4 L·bar is 400 J by inspection. Notice the honesty of the two registers: the L·atm route needs the pinned 101.325, the L·bar route needs only 100 — same physics, friendlier arithmetic. This 400 J witness returns in the exercises, where it belongs.' },
    { kind: 'example', title: 'One gas, three works', steps: [
      'Vacuum first (Problem 5.2): $p_{ex} = 0$, so $w = -p_{ex}\\,\\Delta V = 0$ regardless of the 8-litre travel. The piston pushes nothing; nothing pushes back; the bill is the cleanest zero in the chapter.',
      'Constant register (Problem 5.3): $w = -1 \\times (10 - 2) = -8$ L·atm, and the pinned conversion makes it $-8 \\times 101.325 = -810.6$ J — real work against the atmosphere.',
      'Reversible register (Problem 5.4): $w = -2.303 \\times 1 \\times 0.08206 \\times 298 \\times 0.6990 = -39.37$ L·atm $= -3988$ J ≈ $-3.99$ kJ — the maximum the route can bill, met by matching the external pressure to the gas’s own at every slice.',
    ], answer: '0 J, −810.6 J, −3988 J — same endpoints, three bills: the work is a path entry, and the route sets the price.' },
    { kind: 'callout', tone: 'exam', title: 'What the examiner asks about work', text: 'Every work question is three small questions wearing one coat. First: WHICH register? Vacuum (pₑₓ = 0 → w = 0), constant external pressure (w = −pₑₓ ΔV), or reversible (w = −2.303 nRT log(Vf/Vi)) — quote the formula that matches the physics described. Second: WHICH units? L·atm converts at 101.325 J; L·bar converts at 100 J; SI wants pₑₓ in pascals and ΔV in m³. Third: WHICH sign? Expansion (ΔV > 0) bills the system negative; compression bills it positive. The pinned ladder — 0, −810.6, −3988 J for the same 2 → 10 L run — is the benchmark that separates all three registers in one line, and "10 atm of gas into vacuum" remains the classic red herring: the gas’s own pressure never enters w = −pₑₓ ΔV.' },
    /* -------------------------------------------------------------- */
    /* Section 3 · Heat and the State Trick                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Heat and the State Trick' },
    { kind: 'para', text: 'The work ladder of section 2 proved something quietly revolutionary, and it deserves the headline: the same two endpoints of the same gas produced three different work bills — 0, −810.6 and −3988 J — yet any auditor computing the internal-energy change between those endpoints would return one fixed number, because the endpoints fix it. That is the state trick, and it splits the ledger’s cast into two families. A state function is a quantity fixed entirely by the system’s current state — its pressure, temperature, volume and composition — with no memory of how it got there. A path entry is a quantity that only exists in transit, and its value depends on the specific route taken. Altitude is the classic analogy: the village’s height is fixed by its location, while the distance you walk to reach it depends entirely on the road.' },
    { kind: 'para', text: 'The census for this chapter is short enough to memorise. State-function members: pressure $P$, temperature $T$, volume $V$, internal energy $U$ — and, once section 3 has defined it, enthalpy $H$. Path members: exactly two, heat $q$ and work $w$. The two path members are precisely the two doors of the first law, which is no coincidence: $q$ and $w$ are how energy crosses the wall, and crossings belong to routes rather than to states. Note the careful wording of a classic exam line: it is wrong to say a system "contains heat" or "contains work" — a system contains internal energy; heat and work are the transfers, visible only while they cross. Section 3’s warn box nails that misread down.' },
    { kind: 'table', head: ['Ledger member', 'Family', 'What fixes it'], rows: [
      ['U (internal energy)', 'state function', 'the state alone — pressure, temperature, composition'],
      ['H (enthalpy)', 'state function', 'the state alone, through H = U + pV'],
      ['P, T, V', 'state functions', 'the state alone; each pins the others for a given gas'],
      ['q (heat)', 'path entry', 'the route — how much crossed, through which door, in which order'],
      ['w (work)', 'path entry', 'the route — the ladder’s 0, −810.6 and −3988 J is the proof'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'Joule’s paddle-wheel era', text: 'The one-ledger idea — heat and work as two currencies of the same account — was hard-won. In the 1840s James Prescott Joule churned water with a falling-weight paddle wheel and watched the temperature rise: mechanical work, spent carefully, produced exactly the effect heat produces. His measurements established the mechanical equivalence of heat, the experimental bedrock beneath $\\Delta U = q + w$: the two entries can be traded, and the ledger keeps one balance in one unit. The SI unit of energy, the joule, remembers him. One honest note travels with the story: Joule’s values were measured with the instruments of his era, and modern registers re-price them — but the equivalence itself, the two-door bookkeeping, has never been caught failing.' },
    { kind: 'para', text: 'Now the second state function, and the one chemists actually live on. Define the enthalpy of a system as $H = U + pV$ — internal energy plus pressure times volume. The definition looks arbitrary until you ask what a bench chemist’s wall is like: nearly every reaction in a beaker, a flask or a living cell runs at (essentially) constant pressure — the atmosphere above the surface, unmoving. Combine the first law with the expansion-work formula in that constant-pressure register, where the only work is $w = -p\\,\\Delta V$: rearranging, $q = \\Delta U + p\\,\\Delta V = \\Delta(U + pV) = \\Delta H$. The heat that crosses the wall equals the change in this new quantity exactly. That is the state trick paying off: a path entry (heat) has been pinned to a state function (enthalpy) whenever the pressure is constant and expansion is the only work.' },
    { kind: 'para', text: 'This identity — $\\Delta H = q_p$ at constant pressure — is why enthalpy is called the chemist’s heat ledger, and why the word appears in the title of this lesson. Calorimetry at constant pressure measures ΔH directly; enthalpy tables are what a chemist reaches for; the ΔH of a reaction is the heat it releases or absorbs on the bench, at the pressure of the room. The balance line $\\Delta U = q + w$ remains the deeper law, the one that works for engines and explosions and sealed bombs; enthalpy is the constant-pressure dialect of it, and chapters from here on speak that dialect almost exclusively.' },
    { kind: 'para', text: 'Two properties of the new function are worth their own sentences. Enthalpy is extensive: double the system, double the ΔH — a reaction run on 2 mol bills twice the enthalpy change of 1 mol, which is why tables quote per mole. And the standard register: when enthalpy changes appear in data tables with a superscript ° (as ΔH°), they are quoted for pure substances in their standard states — each at a pressure of exactly 1 bar — and most tables carry data for 298 K. The ° is a bookkeeping label meaning "at 1 bar", not a temperature; the accompanying kelvins are stated separately in honest tables, and 298 K is the usual default.' },
    { kind: 'callout', tone: 'warn', title: 'The misread: "heat contained in a body"', text: 'The most persistent error in this chapter is the phrase "the heat contained in the water". FALSE — and worth marks. Heat is a transfer entry: it exists only in transit, crossing a wall because of a temperature difference, and once the crossing is done the account holds internal energy, not heat. A body of water contains U; it never contains q. The same discipline applies to work: a compressed gas is not "full of work"; raising its pressure raised its internal energy, and the work was the transfer that did it. Older books occasionally call enthalpy "heat content" — read that as legacy shorthand for the constant-pressure identity ΔH = qp, never as a claim that heat sits stored in a substance. Say "internal energy" for the stock, "heat" and "work" for the crossings, and the misread is dead.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · The ΔH–ΔU Bridge                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The ΔH–ΔU Bridge' },
    { kind: 'para', text: 'Chemists quote ΔH; bombs measure ΔU; the bridge converts between them, and the bridge is one line of bookkeeping. Start from the definition: $\\Delta H = \\Delta U + \\Delta(pV)$. For the gases in the ledger, $pV = nRT$ for each gas mole, so the pressure-volume term changes only when the NUMBER of gas moles changes: $\\Delta(pV) = \\Delta n_g\\,RT$, where Δng is the gas-mole census — gas moles in the products minus gas moles in the reactants. Condensed phases barely contribute: a liquid’s or solid’s $pV$ is a rounding-scale term at bench pressures, so the census counts gases only. The bridge reads $\\Delta H = \\Delta U + \\Delta n_g\\,RT$, and it is the difference between the two enthalpy dialects of every reaction this chapter prices.' },
    { kind: 'para', text: 'The census drill is pure bookkeeping, and it has three rules. Count only GAS moles — solids, liquids and solutions contribute zero. Respect the coefficients — three-halves of a mole of gas is 1.5 in the census, and fractional census values are legal. Keep the direction straight — products minus reactants, so making gas gives a positive Δng and consuming gas gives a negative one. Vaporising water, H₂O(l) → H₂O(g), counts +1: one gas mole made, none consumed. The cyanamide combustion below will count −0.5. Run the census first, every time; the bridge is silent until it is done.' },
    { kind: 'para', text: 'Witness one: water vapourising at its normal boiling point. NCERT’s Problem 5.5 pins the enthalpy of vaporisation at 373 K as ΔH = +41.00 kJ/mol, and asks for the internal-energy change. The census: liquid becomes vapour, $\\Delta n_g = +1$. The bridge rearranges to $\\Delta U = \\Delta H - \\Delta n_g\\,RT$: $\\Delta U = 41.00 - 8.3 \\times 373 / 1000 = 41.00 - 3.096 = 37.904$ kJ/mol. The honest footnote is about R: NCERT’s register carries R = 8.3, giving the tax 3.096; the fuller constant R = 8.314 gives 3.101 and ΔU = 37.899 — a third-decimal difference that is rounding, not disagreement. Either way the read is the same: of the 41.00 kJ the kettle pours in, 3.096 goes to pushing the atmosphere back, and 37.904 stays in the ledger as internal energy of the vapour.' },
    { kind: 'figure', caption: 'The ΔH–ΔU bridge as a number line for water vapourising at 373 K: ΔH = 41.00 kJ/mol walks down to ΔU = 37.904 kJ/mol by paying the gas-expansion tax Δng RT = 3.096 kJ/mol (census Δng = +1). With R = 8.314 the tax reads 3.101 and the landing is 37.899 — rounding, not disagreement.', svg: fphysA(760, 270, 'Number line bridge: enthalpy 41.00 kilojoules per mole at the right tick, internal energy 37.904 at the left tick, arrow labelled subtract 3.096 kilojoules per mole', [
        paTxt(380, 26, 'the ΔH–ΔU bridge for water vapourising at 373 K', 14, fpA.tealInk),
        paTxt(380, 46, 'H₂O(l) → H₂O(g): one gas mole made, Δng = +1', 12, fpA.mid),
        paLine(90, 170, 670, 170, fpA.ink, 2),
        paLine(130, 162, 130, 178, fpA.ink, 2),
        paLine(590, 162, 590, 178, fpA.ink, 2),
        paTxt(130, 198, 'ΔU = 37.904 kJ mol⁻¹', 13, fpA.ink),
        paTxt(590, 198, 'ΔH = 41.00 kJ mol⁻¹', 13, fpA.ink),
        paArrow(590, 130, 130, 130, fpA.amber, 2.4),
        paTxt(360, 112, 'subtract Δng RT = 8.3 × 373 ÷ 1000 = 3.096 kJ mol⁻¹', 13, fpA.ink),
        paTxt(380, 228, 'the tax is the atmosphere-pushing work: heat arrives as ΔH, expansion bills it, ΔU keeps the rest', 12.5, fpA.ink),
        paTxt(380, 250, 'with R = 8.314 the tax reads 3.101 and the landing is 37.899 — same ledger, better rounding', 12, fpA.mid),
      ]) },
    { kind: 'para', text: 'Read Figure C as the section’s whole story in one line: the enthalpy you measure in a kettle and the internal energy the molecules actually bank differ by exactly the atmosphere-pushing tax, and the tax is computable from a mole census. The same number line, with different ticks, serves every gas-making or gas-consuming process in the chapter — and the two witnesses below walk it in both directions.' },
    { kind: 'para', text: 'Witness two: the swimmer. NCERT’s Problem 5.7 asks what a swimmer loses evaporating water from the skin: 18 g of water at 298 K, with the standard enthalpy of vaporisation at 298 K pinned as ΔH° = 44.01 kJ/mol. The mole ledger runs first: 18 g at 18 g/mol is exactly 1 mol, so the per-mole numbers price the whole event. The census is again +1 (liquid to vapour), and the bridge gives $\\Delta U = 44.01 - 8.314 \\times 298 / 1000 = 44.01 - 2.478 = 41.53$ kJ/mol. One honest aside is owed here: the two witnesses quote two vaporisation enthalpies — 41.00 kJ/mol at 373 K, 44.01 kJ/mol at 298 K — and both are correct, because the escape becomes harder as the temperature falls and the enthalpy bill rises. Same bridge, same census, different registers; quote the kelvins whenever you quote the number.' },
    { kind: 'para', text: 'Witness three runs the bridge the other way, from a bomb to a bench. NCERT’s exercise 5.8 burns cyanamide, NH₂CN(s), in dioxygen inside a bomb calorimeter at 298 K — a rigid steel vessel, so volume never changes, work is zero, and the instrument reports internal energy directly: ΔU = −742.7 kJ/mol. The reaction is NH₂CN(s) + 3/2 O₂(g) → N₂(g) + CO₂(g) + H₂O(l). Run the census: products carry 2 gas moles (one N₂, one CO₂; the water is liquid); reactants carry 1.5 gas moles (the solid cyanamide counts zero); $\\Delta n_g = 2 - 1.5 = -0.5$. The bridge then prices the constant-pressure register: $\\Delta H = \\Delta U + \\Delta n_g\\,RT = -742.7 + (-0.5 \\times 8.314 \\times 298 / 1000) = -742.7 - 1.239 = -743.9$ kJ/mol. The reaction consumes gas, so the bridge walks ΔH below ΔU — and the process is strongly exothermic in either dialect.' },
    { kind: 'callout', tone: 'exam', title: 'The Δng census: three traps', text: 'The census is one subtraction, and examiners set three traps around it. Trap one: counting condensed phases — NH₂CN(s) and H₂O(l) contribute ZERO to Δng; only gases enter. Trap two: dropping coefficients — 3/2 O₂(g) contributes 1.5, not 1, and fractional census values like −0.5 are legal and common. Trap three: sign direction — Δng = products − reactants, so the bridge’s correction carries the census sign: gas made (Δng = +1, vaporisation) lifts ΔH above ΔU; gas consumed (Δng = −0.5, cyanamide) pushes ΔH below ΔU; Δng = 0 (equal gas moles on both sides) makes the bridge silent and ΔH = ΔU exactly. Quote Δng, state R and T, convert to kJ — and the conversion marks are yours.' },
    { kind: 'para', text: 'When does the bridge actually matter? Honest scaling: RT at bench temperatures is 2.4–3.1 kJ/mol, so the correction is small beside a ΔH of hundreds of kilojoules — cyanamide’s 1.2 kJ shift against a 742.7 kJ ledger is a rounding-scale item for most purposes. But the bridge is not optional in the other direction: for processes whose whole bill is the phase change itself, the tax is a real slice of a small number, and quoting ΔU as if it were ΔH (or the reverse) is a genuine error, not a rounding one. The census tells you which case you are in.' },
    /* -------------------------------------------------------------- */
    /* Section 5 · Measuring the Ledger                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Measuring the Ledger' },
    { kind: 'para', text: 'Everything so far has been bookkeeping on paper — but the ledger’s entries are measured things, and this section tours the instruments that measure them. The craft has a name, calorimetry, and its idea is beautifully blunt: build a wall, let the process run inside it, and price the energy that crossed by watching the wall’s own temperature move. The instrument is the calorimeter — a vessel whose walls turn an invisible energy crossing into a thermometer reading. Two instruments dominate the bench, and they differ in exactly one design decision: what is held constant while the process runs.' },
    { kind: 'para', text: 'The first instrument holds volume constant: the bomb calorimeter, a heavy steel vessel built to survive combustion inside it. A measured sample, oxygen at pressure, a fuse — fire it, and the temperature of the steel and its surrounding water bath rises. Because the walls are rigid, the system cannot expand: ΔV = 0, the expansion-work term is $w = 0$, and the first law collapses to $\\Delta U = q_v$ — the heat that crossed equals the internal-energy change exactly. A bomb is therefore a ΔU instrument. It is no toy: the cyanamide witness of section 4 was a bomb read, and every combustion enthalpy in the fuel tables travelled through one. Note the honest subtlety: combustion runs hot and gas-hungry, so a bomb is the only vessel that survives it — and the census-plus-bridge of section 4 is what converts its ΔU answer into the bench’s ΔH.' },
    { kind: 'para', text: 'The second instrument holds pressure constant: the coffee-cup calorimeter, an insulated open vessel at the mercy of the atmosphere — which is precisely its virtue. Reactions that run gently in solution (neutralisations, dissolutions, dilutions) sit in the cup at atmospheric pressure, and the same collapse as section 3 applies: with only expansion work and constant $p$, $q_p = \\Delta H$. A coffee-cup is therefore a ΔH instrument, reporting the chemist’s dialect directly. Its wall is imperfect — a foam lid, not a vacuum jacket — and honest labs price that imperfection with calibration. The physics, though, is exact: the wall is constant-pressure, so the heat it catches is enthalpy by definition.' },
    { kind: 'para', text: 'So the register decides the quantity, and that is the exam’s favourite subtlety. Same reaction, same chemistry — but the bomb answers in ΔU and the cup answers in ΔH, and the two differ by Δng RT wherever the gas census moves. Choosing an instrument is choosing a dialect; the bridge of section 4 is the interpreter between them. When a question hands you a calorimeter result, your first act is the census of walls: rigid vessel? ΔU. Open cup? ΔH. Only then does the arithmetic begin.' },
    { kind: 'example', title: 'Which instrument measures which', steps: [
      'Burning a fuel: combustion needs pressurised oxygen and runs fierce and hot — the bomb. Rigid walls, $w = 0$, so the instrument reports ΔU directly; the cyanamide run returned ΔU = −742.7 kJ/mol this way.',
      'Neutralising acid in solution: gentle, aqueous, open to the room — the coffee-cup. Constant pressure, only expansion work, so the instrument reports ΔH directly.',
      'Converting between them: run the Δng census first. Δng = 0 makes the registers coincide; otherwise $\\Delta H = \\Delta U + \\Delta n_g\\,RT$ at the stated temperature, with R = 8.314 and T in kelvin.',
    ], answer: 'bomb → ΔU; coffee-cup → ΔH; the Δng census plus the bridge converts between the two dialects.' },
    { kind: 'para', text: 'An honest handoff now, in the book’s own style: this lesson has priced the wall, not the thermometer. The full calorimetry arithmetic — heat capacities, $q = mC\\Delta T$, and the calibrated bomb witnesses with their honesty labels — is lesson 1.5’s cargo, and it will be delivered there in full. Here you own the two questions that come before any arithmetic: which wall is holding the process, and which entry of the ledger does this instrument therefore report? Get those two answers right and lesson 1.5 becomes arithmetic; get them wrong and no calculator saves you.' },
    { kind: 'para', text: 'One last measurement habit belongs to this lesson: the standard register. Tables quote ΔH° values — pure substances, each at 1 bar, most rows at 298 K — because the standard state makes tables from different books comparable to the decimal. A bench rarely sits exactly at the standard conditions, and honest treatments say so when the difference matters. What the standard register buys is a shared ledger: when this chapter says ΔH = −743.9 kJ/mol for cyanamide, every reader in every library prices the same reaction at the same state and lands on the same number.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · Reading the Ledger Honestly                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading the Ledger Honestly' },
    { kind: 'para', text: 'Everything the lesson built now compresses into a three-question reading drill you can run on any process a question describes. Question one: which entries crossed the wall, and with what signs? Question two: which register does the question price — ΔU, ΔH, or both — and does the bridge need running? Question three: which claims are state-function claims, checkable from the endpoints alone, and which are path claims that need the route? The three worked reads below run the drill on the lesson’s pinned witnesses; the table at the end is the exam register.' },
    { kind: 'para', text: 'READ ONE, the sign read. Classify by direction of the heat door: ΔH negative means heat LEFT the system at constant pressure — exothermic; ΔH positive means heat ENTERED — endothermic. The lesson’s witnesses calibrate both directions: cyanamide at ΔH = −743.9 kJ/mol is strongly exothermic (the bomb vessel and its water bath visibly warm), while vapourising water at ΔH = +41.00 kJ/mol is strongly endothermic (the kettle stays cold until the heat arrives). The read works per-mole only when you quote the mole basis with it — extensive quantities travel with their amounts, and a sign without a per-mole label is half an answer.' },
    { kind: 'para', text: 'READ TWO, the work read. Predict w from the volume story before any arithmetic: expansion against a resisting pressure bills the system ($w < 0$); compression charges it ($w > 0$); a rigid wall ($\\Delta V = 0$) posts nothing; and vacuum ($p_{ex} = 0$) posts nothing regardless of how far the gas travels. The ladder calibrates the middle: same 2 → 10 L, three routes, three bills — 0, −810.6, −3988 J. When a question describes an apparatus, sketch the piston and ask: did the volume change, and what was pushing back?' },
    { kind: 'para', text: 'READ THREE, the family read. Any claim about U, H, P or T is a state claim: verify it from the endpoints and refuse route evidence as irrelevant. Any claim about q or w is a path claim: demand the route, and treat two different routes between the same endpoints as legitimately different answers. The classic exam sentence — "the heat of the system" — trips both wires at once: heat is not contained (warn box, section 3), and heat is not fixed by the state (the ladder). Rewrite it honestly as "the heat that crossed during this route" and the question becomes answerable.' },
    { kind: 'table', head: ['Entry', 'Positive when', 'Negative when', 'Exactly zero when'], rows: [
      ['q (heat)', 'absorbed by the system', 'released by the system', 'the wall insulates, or no temperature difference drives it'],
      ['w (work)', 'done ON the system (compression)', 'done BY the system (expansion)', 'ΔV = 0 (rigid wall) or pₑₓ = 0 (vacuum)'],
      ['ΔU', 'ledger rose: energy entered overall', 'ledger fell: energy left overall', 'free expansion of an ideal gas: q = w = 0'],
      ['Δng RT (the bridge tax)', 'gas made, Δng > 0: ΔH above ΔU', 'gas consumed, Δng < 0: ΔH below ΔU', 'Δng = 0: the registers coincide'],
    ] },
    { kind: 'example', title: 'Three reads on the pinned registers', steps: [
      'The reversible run, read fully: $w = -3988$ J (the bill), and because the run is isothermal on an ideal gas, $\\Delta U = 0$, so the balance line forces $q = +3988$ J — heat in exactly pays work out. State claim and path claim separated in one line.',
      'The cyanamide bomb, read fully: rigid wall → $w = 0$ → ΔU = −742.7 kJ/mol measured; census Δng = −0.5 → ΔH = −743.9 kJ/mol bridged; sign negative → exothermic in both dialects.',
      'The swimmer, read fully: 18 g = 1 mol, ΔH° = +44.01 kJ/mol at 298 K (endothermic — the skin pays), bridge tax −2.478 → ΔU = +41.53 kJ/mol banked in the vapour; quote the kelvins.',
    ], answer: 'Signs classify, volumes bill work, the census bridges the registers — three reads, every ledger question.' },
    { kind: 'para', text: 'A closing word on what the ledger bought. You can now audit any single process: draw the wall, post the two doors, name the state functions, and bridge the registers when the census moves. The next lesson, Hess’s Craft, turns the ledger from processes to reactions — and its central trick (reaction enthalpies add and subtract like bookkeeping rows, whatever route the reaction actually takes) is the state-function property of ΔH, weaponised. The ladder’s moral becomes Hess’s licence: if the endpoints fix the number, any route that reaches them will do. Keep the sign table within reach; the next chapter’s arithmetic is built on these conventions, unchanged.' },
    { kind: 'callout', tone: 'insight', title: 'The lesson in one breath', text: 'Energy crosses a wall by exactly two doors — heat q and work w — and the balance line ΔU = q + w audits every crossing; enthalpy H = U + pV repackages the same law for the constant-pressure bench, where ΔH = qp makes heat itself a state function at last. The work ladder (0, −810.6, −3988 J) proves q and w are path entries while U and H are state functions; the Δng census bridges the two dialects (41.00 → 37.904, 44.01 → 41.53, −742.7 → −743.9 kJ/mol); the bomb and the coffee-cup measure ΔU and ΔH respectively. When any later lesson stalls, return here: which wall, which doors, which register — the ledger answers first, and the arithmetic follows.' },
    { kind: 'quiz', items: [
      { q: 'A system absorbs 701 J of heat and does 394 J of work on the surroundings. What is ΔU for the process?', options: ['+1095 J — heat and work both enter the ledger as credits', '−1095 J — both entries leave the system, so both are debits', '−307 J — the work doubles the heat in the balance line', '+307 J — $q = +701$, $w = -394$, and $701 + (-394) = 307$'], answer: 3, explain: 'The convention is inflow positive: heat absorbed is $q = +701$ J, but work done BY the system is an outflow, $w = -394$ J, so the balance line reads $\\Delta U = q + w = 701 + (-394) = +307$ J. Options one and two both fail the sign convention on work (adding 394 instead of subtracting), and option three flips the total outright — the ledger rose, not fell.' },
      { q: 'A gas expands from 2 L to 10 L into an evacuated vessel — free expansion into vacuum. What is w?', options: ['w = 0 — the external pressure is zero, so pushing nothing back costs nothing', 'w = −8 L·atm — the gas still displaced eight litres of space', 'w = +8 L·atm — the surroundings did the pushing on the gas', 'w = −3988 J — every expansion pays at least the reversible price'], answer: 0, explain: 'Expansion work is $w = -p_{ex}\\,\\Delta V$, and the vacuum register sets $p_{ex} = 0$: zero resistance multiplied by eight litres of travel is still zero (NCERT Problem 5.2). The −8 L·atm answer belongs to the constant-1-atm register (Problem 5.3) and the −3988 J answer to the reversible register (Problem 5.4) — different routes, different bills. The gas’s own 10 atm never enters the formula, which is why that figure is the classic red herring.' },
      { q: 'Which statement about state functions and path entries is correct?', options: ['q and w are state functions; U and H depend on the route taken', 'U, H, q and w are all state functions — everything is fixed by the state', 'q is a state function because heat is contained in a body', 'U and H are state functions fixed by the state alone; q and w are path entries that depend on the route'], answer: 3, explain: 'The work ladder is the proof: the same 2 → 10 L endpoints billed 0, −810.6 and −3988 J of work by three routes, so w belongs to the route — and q follows the same law. U and H, by contrast, are fixed by the endpoints alone. "Heat contained in a body" is the chapter’s flagged misread: heat is a transfer entry, not an inventory, and no system contains it.' },
      { q: 'Water vapourises at 373 K with ΔvapH = +41.00 kJ/mol (census Δng = +1). What is ΔU for the vaporisation?', options: ['+41.00 kJ/mol — for a phase change the two quantities coincide', '+37.904 kJ/mol — the bridge subtracts Δng RT = 3.096 from ΔH', '+44.01 kJ/mol — the swimmer register at 298 K carries the answer', '+41.90 kJ/mol — the bridge adds RT because Δng is positive'], answer: 1, explain: 'The bridge reads $\\Delta H = \\Delta U + \\Delta n_g\\,RT$, so going from ΔH to ΔU SUBTRACTS the gas-making tax: $\\Delta U = 41.00 - 8.3 \\times 373/1000 = 41.00 - 3.096 = 37.904$ kJ/mol (NCERT Problem 5.5). Option one ignores the atmosphere-pushing work; option three quotes the 298 K register, a different temperature with a different enthalpy (44.01); option four runs the bridge backwards — making gas lifts ΔH above ΔU, so ΔU must sit below ΔH.' },
      { q: 'Cyanamide burns in a bomb calorimeter: NH₂CN(s) + 3/2 O₂(g) → N₂(g) + CO₂(g) + H₂O(l), with ΔU = −742.7 kJ/mol at 298 K. Why is ΔH = −743.9 kJ/mol?', options: ['Δng = −0.5, so the bridge charges Δng RT = −1.239 kJ/mol: ΔH = −742.7 − 1.239 = −743.9', 'the bomb’s steel walls absorb extra heat, which always makes ΔH more negative than ΔU', 'Δng = +0.5, so the bridge adds +1.239 kJ/mol and ΔH should read −741.5', 'ΔH must equal ΔU here, because combustion reactions never change the gas census'], answer: 0, explain: 'The census counts gas moles only: products carry 2 (N₂ + CO₂; the H₂O is liquid), reactants carry 1.5 (the 3/2 O₂; the solid cyanamide counts zero), so $\\Delta n_g = 2 - 1.5 = -0.5$ and $\\Delta H = -742.7 + (-0.5 \\times 8.314 \\times 298/1000) = -743.9$ kJ/mol. Option two mistakes the calorimeter constant for a bridge term; option three inverts the census direction; option four is false because the gas census moved from 1.5 to 2.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A gas in a piston rig absorbs 810.6 J of heat while pushing its piston out against a constant external pressure of 1 atm, expanding from 2 L to 10 L. Compute w and ΔU for the process.', solution: [
          'Identify the register first: constant external pressure, $p_{ex} = 1$ atm, expansion of $\\Delta V = 10 - 2 = 8$ L.',
          'Price the work: $w = -p_{ex}\\,\\Delta V = -1 \\times 8 = -8$ L·atm, and the pinned conversion gives $-8 \\times 101.325 = -810.6$ J.',
          'Post the heat entry: $q = +810.6$ J (absorbed, a credit).',
          'Close the balance line: $\\Delta U = q + w = 810.6 + (-810.6) = 0$ J — the heat that entered exactly paid the work the gas did.',
        ], answer: 'w = −810.6 J; ΔU = 0 J — the two doors balanced exactly.' },
        { q: 'Predict the sign (and value where possible) of w for each process: (a) 2 L → 10 L against a constant 1 atm; (b) 10 L → 2 L against a constant 1 atm; (c) 2 L → 10 L into vacuum; (d) heating a gas sealed in a rigid 5 L vessel.', solution: [
          'The formula carries the signs: $w = -p_{ex}\\,\\Delta V$ — expansion (positive ΔV) bills negative, compression (negative ΔV) bills positive.',
          '(a) Expansion against 1 atm: $w = -1 \\times 8 = -8$ L·atm = −810.6 J — the system pays.',
          '(b) Compression at 1 atm: $\\Delta V = -8$, so $w = +8$ L·atm = +810.6 J — the surroundings charge the system.',
          '(c) Vacuum: $p_{ex} = 0$, so $w = 0$ whatever the volume change.',
          '(d) Rigid vessel: $\\Delta V = 0$, so $w = 0$ — no displacement, no displacement work; the heat entry alone moves ΔU.',
        ], answer: '(a) −810.6 J; (b) +810.6 J; (c) 0 J; (d) 0 J — the sign is the volume story, and the zeros are the formula’s own.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A swimmer’s skin evaporates 18 g of water at 298 K, where ΔvapH° = +44.01 kJ/mol. Compute the internal-energy change ΔU, and account for the difference between the two numbers.', solution: [
          'Run the mole ledger first: 18 g ÷ 18 g/mol = exactly 1 mol, so the per-mole table values price the whole event.',
          'Run the census: H₂O(l) → H₂O(g) makes one gas mole, $\\Delta n_g = +1$.',
          'Bridge from enthalpy to internal energy: $\\Delta U = \\Delta H - \\Delta n_g\\,RT = 44.01 - 8.314 \\times 298/1000 = 44.01 - 2.478 = 41.53$ kJ/mol.',
          'Account for the gap honestly: 2.478 kJ of every 44.01 goes to pushing the atmosphere back — expansion work — and the rest, 41.53 kJ, banks in the vapour as internal energy. The process is endothermic: the skin pays the whole bill.',
        ], answer: 'ΔU = 44.01 − 2.478 = +41.53 kJ/mol — the atmosphere-pushing tax is 2.478 kJ of the 44.01 kJ heat bill.', figures: [{ caption: 'The swimmer’s bridge as a number line: ΔH = 44.01 kJ/mol at 298 K walks down to ΔU = 41.53 kJ/mol by paying the Δng RT tax of 2.478 kJ/mol (18 g of water = exactly 1 mol).', svg: fphysA(760, 230, 'Number line for the swimmer: enthalpy 44.01 kilojoules per mole at the right tick, internal energy 41.53 at the left tick, arrow labelled subtract the tax of 2.478 kilojoules per mole', [
              paTxt(380, 26, 'the swimmer’s bridge: 18 g of water evaporating at 298 K', 14, fpA.tealInk),
              paTxt(380, 46, '18 g = 1.00 mol, so the per-mole values price the whole sample', 12, fpA.mid),
              paLine(90, 150, 670, 150, fpA.ink, 2),
              paLine(130, 142, 130, 158, fpA.ink, 2),
              paLine(590, 142, 590, 158, fpA.ink, 2),
              paTxt(130, 178, 'ΔU = 41.53 kJ mol⁻¹', 13, fpA.ink),
              paTxt(590, 178, 'ΔH = 44.01 kJ mol⁻¹', 13, fpA.ink),
              paArrow(590, 110, 130, 110, fpA.amber, 2.4),
              paTxt(360, 92, 'subtract Δng RT = 8.314 × 298 ÷ 1000 = 2.478 kJ mol⁻¹', 13, fpA.ink),
              paTxt(380, 206, 'heat in 44.01 · stored in the vapour 41.53 · paid to the atmosphere 2.478', 12.5, fpA.ink),
            ]) }] },
        { q: 'A piston carries a gas at a constant external pressure of 1.00 bar. It expands from 2.00 L to 6.00 L, and later an external agent compresses it back from 6.00 L to 2.00 L at the same 1.00 bar. Compute w for both strokes and for the round trip.', solution: [
          'Expansion stroke: $\\Delta V = 6.00 - 2.00 = +4.00$ L, so $w = -1.00 \\times 4.00 = -4.00$ L·bar.',
          'Convert with the clean register: 1 L·bar = 100 J, so $w = -400$ J — the pinned piston witness, exact.',
          'Compression stroke: $\\Delta V = 2.00 - 6.00 = -4.00$ L, so $w = +4.00$ L·bar $= +400$ J — the surroundings charge the system for pushing it back.',
          'Round trip: $w = -400 + 400 = 0$ J — the two bills cancel in the bookkeeping, though each stroke alone moved real energy.',
        ], answer: 'expansion w = −400 J; compression w = +400 J; round trip w = 0 — signs are the volume story at 1 L·bar = 100 J.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Cyanamide, NH₂CN(s), burns in dioxygen inside a bomb calorimeter at 298 K: NH₂CN(s) + 3/2 O₂(g) → N₂(g) + CO₂(g) + H₂O(l), and the instrument reports ΔU = −742.7 kJ/mol. Run the full audit: why does the bomb report ΔU, what is the gas census, and what is ΔH at 298 K? Classify the process and explain why the two registers differ.', solution: [
          'Why ΔU: the bomb is a rigid steel vessel, so ΔV = 0 and the expansion-work term $w = 0$; the first law collapses to $\\Delta U = q_v$ — the instrument reports internal energy directly.',
          'Run the census, gases only: products carry 2 gas moles (one N₂ plus one CO₂; H₂O(l) counts zero); reactants carry 1.5 gas moles (the 3/2 O₂; NH₂CN(s) counts zero); $\\Delta n_g = 2 - 1.5 = -0.5$.',
          'Bridge to the constant-pressure register: $\\Delta H = \\Delta U + \\Delta n_g\\,RT = -742.7 + (-0.5 \\times 8.314 \\times 298/1000) = -742.7 + (-1.239) = -743.9$ kJ/mol.',
          'Read the signs: both quantities are negative and large — strongly exothermic in either dialect; the reaction consumes gas, so the bridge walks ΔH below the bomb’s ΔU.',
          'Scale the correction honestly: 1.239 kJ against a 742.7 kJ ledger is a rounding-scale slice — but it is the difference between two registers, and quoting −742.7 where ΔH is asked is still a bookkeeping error.',
        ], answer: 'Bomb: w = 0 → ΔU = −742.7 kJ/mol measured; census Δng = −0.5 → ΔH = ΔU + Δng RT = −743.9 kJ/mol at 298 K — exothermic, gas-consuming.', figures: [{ caption: 'The cyanamide Δng census strip: count gas moles only — NH₂CN(s) counts zero, 3/2 O₂(g) brings 1.5, the products N₂ and CO₂ bring 2 — so Δng = 2 − 1.5 = −0.5, and the bridge walks ΔH to −743.9 kJ/mol.', svg: fphysA(760, 310, 'Census strip for cyanamide combustion: solid cyanamide counts zero gas moles, three halves O2 brings 1.5, products N2 and CO2 bring two gas moles and liquid water zero, so the census is minus 0.5', [
              paTxt(380, 26, 'the cyanamide Δng census: count only the gas moles', 14, fpA.tealInk),
              paTxt(380, 46, 'NH₂CN(s) + 3/2 O₂(g) → N₂(g) + CO₂(g) + H₂O(l) · bomb at 298 K', 12, fpA.mid),
              paBox(24, 66, 190, 90, fpA.paper, fpA.sep, 8),
              paTxt(119, 96, 'NH₂CN (s)', 14, fpA.ink, 'middle', '700'),
              paTxt(119, 122, 'gas census 0', 12, fpA.mid),
              paTxt(226, 116, '+', 16, fpA.ink, 'middle', '700'),
              paBox(238, 66, 150, 90, fpA.paper, fpA.sep, 8),
              paTxt(313, 96, '3/2 O₂ (g)', 14, fpA.ink, 'middle', '700'),
              paTxt(313, 122, 'gas census 1.5', 12, fpA.mid),
              paArrow(392, 111, 430, 111),
              paBox(438, 66, 96, 90, fpA.panel, fpA.amber, 8),
              paTxt(486, 96, 'N₂ (g)', 14, fpA.ink, 'middle', '700'),
              paTxt(486, 122, 'census 1', 12, fpA.mid),
              paBox(546, 66, 96, 90, fpA.panel, fpA.amber, 8),
              paTxt(594, 96, 'CO₂ (g)', 14, fpA.ink, 'middle', '700'),
              paTxt(594, 122, 'census 1', 12, fpA.mid),
              paBox(654, 66, 82, 90, fpA.paper, fpA.sep, 8),
              paTxt(695, 96, 'H₂O (l)', 14, fpA.ink, 'middle', '700'),
              paTxt(695, 122, 'census 0', 12, fpA.mid),
              paTxt(380, 196, 'gas census: products 1 + 1 = 2 · reactants 1.5 · Δng = 2 − 1.5 = −0.5', 13, fpA.ink),
              paTxt(380, 224, 'ΔH = ΔU + Δng RT = −742.7 + (−0.5 × 8.314 × 298 ÷ 1000) = −743.9 kJ mol⁻¹', 13, fpA.ink),
              paTxt(380, 252, 'gas-consuming, so ΔH lands below the bomb’s ΔU — exothermic in either register', 12, fpA.orange),
              paTxt(380, 282, 'the bomb reports ΔU at fixed volume; the census and bridge convert to the bench register', 12, fpA.mid),
            ]) }] },
        { q: 'One mole of an ideal gas at 298 K expands from 2 L to 10 L three ways: into vacuum, against a constant external pressure of 1 atm, and reversibly and isothermally. Compute w for each route, compute q for the reversible route, and state the state-function moral the three runs prove.', solution: [
          'Vacuum register: $p_{ex} = 0$, so $w = -p_{ex}\\,\\Delta V = 0$ — eight litres of travel, zero bill.',
          'Constant register: $w = -1 \\times (10 - 2) = -8$ L·atm $= -810.6$ J — the pinned Problem 5.3 bill.',
          'Reversible register: $w = -2.303\\,nRT\\,\\log(V_f/V_i) = -2.303 \\times 1 \\times 0.08206 \\times 298 \\times 0.6990 = -39.37$ L·atm $= -3988$ J ≈ $-3.99$ kJ — the maximum bill, the pinned Problem 5.4 result.',
          'Heat on the reversible route: isothermal ideal gas fixes $\\Delta U = 0$, so the balance line forces $q = -w = +3988$ J — every joule of work out was replenished as heat in.',
          'The moral: the same endpoints returned three different w bills (0, −810.6, −3988 J) and a route-matched q — while ΔU, a state function, stayed fixed at 0 for the isothermal pair. Path entries report the route; state functions report the destination.',
        ], answer: 'w = 0, −810.6 J, −3988 J by route; q(reversible) = +3988 J with ΔU = 0 — same endpoints, path entries differ, state functions do not.' },
      ] },
    ] },
  ],
}

export const lessonFphys102: Lesson = {
  id: 'pchem-hesss-craft',
  number: '1.2',
  title: 'Hess’s Craft',
  concepts: [
    'Hess’s law of constant heat summation',
    'path independence of enthalpy',
    'standard enthalpy of formation',
    'the zero census of elements in standard states',
    'enthalpy of combustion cycles',
    'bond enthalpy estimates and averages',
    'atomisation enthalpies',
    'flip-and-scale equation algebra',
  ],
  objectives: [
    'State Hess’s law from the route-blindness of enthalpy and justify it as a corollary of the first law',
    'Run the formation register: define ΔfH, apply the zero census to elements in their standard states, and compute reaction enthalpies as the formation sums of products minus reactants',
    'Derive formation enthalpies the calorimeter cannot measure directly — benzene +48.51, methane −74.8, ethanol −277.69 kJ/mol — by cycling combustion data through Hess’s law',
    'Verify a register with the forward check: rebuild a combustion enthalpy from formation sums and confirm the exact match (−890.3 kJ/mol for methane)',
    'Price bonds honestly: estimate reaction enthalpies from average bond enthalpies (−241 vs the table’s −241.8 kJ/mol for steam formation) and extract average bond strengths from atomisation enthalpies (416.25 kJ/mol for C–H)',
    'Execute the four-step exam craft: write the target, arrange the data equations, flip-and-scale with sign discipline, sum and check',
  ],
  prerequisites: ['pchem-enthalpy-ledger', 'fchem-covalent-ledger'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · Paths That Cost the Same                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Paths That Cost the Same' },
    { kind: 'para', text: 'Before any law is named, look at the photograph below. Several switchback trails climb the same mountain face, each one longer and gentler than the last, all of them ending at the identical summit. The trails disagree about distance, about gradient, about how many times they double back on themselves; they agree, exactly and always, about one thing — the height you gain between trailhead and top. Altitude is a property of where you stand, never of how you walked there. Hold that picture for the whole lesson: every number this lesson computes is that photograph doing arithmetic.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1-2-mountain.webp', alt: 'Several switchback trails climbing one steep mountain face toward the same high summit, each path different in length and steepness yet ending at the identical peak', caption: 'One mountain, one summit, many switchbacks: whichever trail you take, the net rise is identical — path independence made visible before Hess’s law is even named.' },
    { kind: 'para', text: 'The picture is chosen deliberately, because this book’s habit is to earn each law with a counted witness before naming it, and here the witness costs nothing to believe. You have climbed stairs; you know the top floor sits at the same height whichever staircase you use, and you know the elevator does not cheat the building by skipping floors. Some physical quantities behave like the floor’s height: fixed by the state you occupy, indifferent to the path that brought you. Others behave like the effort of climbing, which depends on every step of the route. Sorting the world’s quantities into those two shelves is the previous lesson’s chief deliverable, and this lesson spends the whole inheritance in one afternoon.' },
    { kind: 'para', text: 'The ledger lesson pinned the sorting: internal energy U and enthalpy H are STATE FUNCTIONS — fixed by the system’s boundaries, blind to mechanism — while heat q and work w are PATH FUNCTIONS, the tolls that vary with the road. The pin that powers everything here is enthalpy’s: at constant pressure, $\\\Delta H = q_p$, the enthalpy change equals the heat the reaction actually exchanges. One number per pair of boundary states, whichever mechanism connects them. If you trust that line, you already believe everything that follows; the lesson’s job is to make you USE it, with a straight face, on reactions no calorimeter can touch.' },
    { kind: 'para', text: 'Now the leverage. If ΔH between two fixed states is one number, then you may measure it along any route you can actually run and CLAIM that value for every route between the same states. The measurable detour and the impossible direct path are interchangeable bookkeeping. This is not an approximation and not a mathematical trick; it is what a state function means, applied without flinching. The craft of this lesson is precisely that substitution: reactions that cannot be isolated — warm graphite in hydrogen and you collect soot and tar, not benzene — become computable, because a clean detour between identical endpoints delivers their enthalpy.' },
    { kind: 'para', text: 'The law, stated only after its witness: HESS’S LAW OF CONSTANT HEAT SUMMATION. When a reaction can be written as the sum of steps, its enthalpy change is the sum of the steps’ enthalpy changes, whatever route the steps take, provided every route starts and ends in the same states. In symbols, $\\\Delta H_{total} = \\\Delta H_1 + \\\Delta H_2 + \\\cdots$ across any number of steps. The boundary condition is not decoration: additivity is legitimate only between identical endpoints, which is why careful writers say ‘the same initial and final states’ and mean it. Write your equations so the endpoints match, and the law does the rest.' },
    { kind: 'para', text: 'Two mechanical rules run the machine, and the ledger lesson earned both. FLIP: reversing an equation negates its ΔH — walking the trail backwards undoes the forward trip exactly, because a state function must return to its start with nothing left over. SCALE: multiplying an equation by any factor multiplies its ΔH by the same factor — enthalpy is extensive, pinned when double the amount released double the heat. Flip-and-scale is the entire algebra of this craft: arrange the given equations so species sit on matching sides, flip them, scale them, add them, and the unwanted species cancel like terms in an algebra class while the target equation survives.' },
    { kind: 'callout', tone: 'insight', title: 'Path independence, in one breath', text: 'The mountain says it all: the summit does not care which switchback carried you, so every trail’s altitude log closes at the same net rise. The laboratory version: ΔH is a state function, so every route between fixed start and end states totals the same number. The working consequence is bold — you may add and subtract whole chemical equations like numbers, because their enthalpies ARE numbers. When an exam hands you three equations and asks for a fourth, it is not testing memory; it is testing whether you trust additivity enough to cancel terms and let the target fall out.' },
    { kind: 'callout', tone: 'historical', title: '1840: the sum rule before the first law', text: 'Germain Henri Hess, a Swiss-born physician-chemist working in St Petersburg, published the constant heat summation rule in 1840, built on meticulous calorimetry of neutralisation and related reactions. The dates carry the honesty: Hess measured the additivity BEFORE the first law it follows from had been articulated — before Joule’s paddle wheel churned water, before the conservation of energy was a named principle. He could report that enthalpy totals summed consistently; he could not yet say why, because ‘enthalpy’ was not yet his to say. Once the first law stood, the rule fell out of it as an immediate corollary: state functions are additive between fixed boundaries. Hess’s law is thus a rare thing in science — an empirical sum rule that ran for years ahead of its own justification, and never needed correcting when the justification arrived.' },
    { kind: 'para', text: 'One more piece of shelf before the registers, and it is notation. ΔrH names a reaction’s enthalpy change. ΔfH, the formation enthalpy, is section 2’s subject. ΔcH, the combustion enthalpy, is the raw data of sections 3 and 4. ΔaH, the atomisation enthalpy, enters in section 5’s bond work. The four names ride on one verb — enthalpy — and one law — additivity between fixed states. The equipment list for the whole lesson is short: three registers (formation, combustion, bond) and one machine (the cycle). The formation register comes first, because every cycle that follows ends by reading an entry out of it.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Formation Register                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Formation Register' },
    { kind: 'para', text: 'The standard enthalpy of formation, ΔfH, is the enthalpy change when ONE MOLE of a compound forms from its elements, each element taken in its STANDARD STATE — the pure substance’s most stable form at 1 bar, with data conventionally reported at 298 K, the standard-state conditions the ledger lesson pinned. Water forms from hydrogen gas and oxygen gas; carbon dioxide from graphite and oxygen gas; methane from graphite and hydrogen gas. Two phrases in the definition carry all the load. ONE MOLE: the register is per mole, always, which is what makes entries comparable and what the scale rule of the ledger lesson demands. ELEMENTS: the reactants must be the elements themselves — not oxides, not mixtures, not convenient stand-ins.' },
    { kind: 'para', text: 'Read the definition backwards and the register’s reference shelf appears. Forming an element from itself is no reaction at all, so every element in its standard state carries ΔfH = 0 BY CONVENTION: graphite, zero; O₂ gas, zero; H₂ gas, zero. The zero is not a measurement and not a claim that elements are ‘stable’; it is where the scale is tared — the datum the trailhead sign prints. And the convention has teeth, which is where careless readers slip: carbon’s standard state is graphite, NOT diamond, so diamond does not get the free zero. Turning graphite into diamond is a real reaction with a real, positive enthalpy of formation. Tare the scale at the wrong shelf and every reading in the register shifts; the convention exists so nobody does.' },
    { kind: 'para', text: 'The zeros earn their keep the moment a reaction involves two compounds. To compute any reaction’s ΔrH from the register, route the bookkeeping through the element shelf: DECOMPOSE the reactants into their elements — each reactant’s formation run in reverse, sign flipped by the flip rule — then FORM the products from those elements at their formation enthalpies. Hess additivity closes the loop between the two routes, and the sum law falls out: ΔrH = Σν·ΔfH(products) − Σν·ΔfH(reactants), with ν each species’ stoichiometric coefficient from the balanced equation. Notice what the route does to the elements: they appear on both sides of the cycle and cancel, so the shelf itself contributes nothing but zeros — the law’s machinery runs on the compounds alone.' },
    { kind: 'table', head: ['Substance', 'ΔfH (kJ/mol)', 'Register note'], rows: [
      ['C(graphite)', '0', 'element in its standard state — the tared shelf'],
      ['O₂(g)', '0', 'element in its standard state'],
      ['H₂(g)', '0', 'element in its standard state'],
      ['CO₂(g)', '−393.5', 'graphite burning cleanly — the register’s workhorse datum'],
      ['H₂O(l)', '−285.83', 'hydrogen burning to liquid water (NCERT table value)'],
      ['H₂O(g)', '−241.8', 'the steam entry — sits 44.01 kJ/mol (the pinned ΔvapH°) above the liquid, within table rounding'],
    ] },
    { kind: 'para', text: 'Two of the table’s entries deserve a paragraph of their own, because exam papers hunt there. Liquid water and gaseous water are DIFFERENT register entries: −285.83 and −241.8 kJ/mol. The gap between them is the enthalpy of vapourisation — the 44.01 kJ/mol the ledger lesson pinned at 298 K — because turning liquid into steam is a real step on the route, with a real toll. Which entry a calculation needs is decided by the state of the water your reaction actually produces. Confuse the pair and every downstream number drifts by 44 kJ; the combustion cycles of sections 3 and 4 pin the liquid value, section 5’s bond estimate needs the gas value, and the reason is exactly this paragraph.' },
    { kind: 'para', text: 'Now run the zero arithmetic once, slowly, so the machine is seen working rather than trusted blindly. Take H₂(g) + ½ O₂(g) → H₂O(l). The sum law reads: ΔrH equals the product side’s formation sum minus the reactant side’s formation sum; the product side carries −285.83, the reactant side carries $0 + 0 = 0$ because hydrogen and oxygen are elements in their standard states. So $\\\Delta_r H = -285.83 - 0 = -285.83$ kJ/mol. The reaction enthalpy and the formation enthalpy coincide here for a visible reason: the reactants happen to BE the tared shelf. The same read gives graphite combustion, C(graphite) + O₂(g) → CO₂(g), as −393.5. Those two coincidences are why combustion data builds the register — burning things to CO₂ and H₂O measures formation-shaped routes with one clean calorimeter run.' },
    { kind: 'example', title: 'Zero arithmetic on the water pair', steps: [
      'Write the target in register form: H₂(g) + ½ O₂(g) → H₂O(l), with ΔrH the unknown.',
      'Take formation sums: the product side contributes −285.83 kJ/mol; the reactant side is an element and half an element, $0 + 0 = 0$.',
      'Subtract: $\\\Delta_r H = -285.83 - 0 = -285.83$ kJ/mol — the reaction is the formation itself, so the table entry and the reaction enthalpy are the same number.',
      'Repeat against steam: the same arithmetic with H₂O(g) returns −241.8 kJ/mol, and the pair differ by about 44 kJ/mol — the pinned ΔvapH° at 298 K, with the residual 0.02 kJ being table rounding, not physics.',
    ], answer: 'Liquid water: −285.83 kJ/mol. Steam: −241.8 kJ/mol. The 44 kJ gap is vapourisation — the state of the water decides which entry your calculation must read.' },
    { kind: 'para', text: 'Stand back and see what the register promises. Once a table of ΔfH values exists, EVERY reaction between registered species is computable by subtraction — no calorimeter, no new experiment, just the sum law and the balanced equation. The promise has a catch, and the next section faces it head-on: the table itself must be BUILT, and the definition of ΔfH demands a reaction — compound from elements — that the laboratory often cannot run. Benzene from graphite and hydrogen will not proceed cleanly; methane will not either. Every hard-won entry in the register rides on a route that goes around the impossible reaction, and those routes are Hess’s law doing measurable work.' },
    { kind: 'callout', tone: 'exam', title: 'The zero-census trap', text: 'Examiners ask for ΔfH of O₂(g) precisely because the answer is zero BY CONVENTION, and ‘because oxygen is very stable’ scores nothing: the zero is a taring convention, not a stability claim, and it attaches ONLY to the standard state. Two misses recur. Quoting a zero for a non-standard allotrope — ozone is not oxygen’s standard state, so its formation register is not zero. Quoting a zero for a compound — no compound ever carries ΔfH = 0; only elements in their standard states sit on the tared shelf. Say ‘zero by convention, the register’s reference shelf’ and both traps close.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · The Benzene Cycle                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Benzene Cycle' },
    { kind: 'para', text: 'Write benzene’s formation reaction exactly as the definition demands: 6 C(graphite) + 3 H₂(g) → C₆H₆(l), with enthalpy change x, unknown. No calorimeter can run it. Warm graphite in hydrogen and the flask gives you soot, tar, and a soup of hydrocarbons — everything except one clean mole of benzene. The reaction is chemically meaningful and experimentally impossible, and the register still demands its number, because ΔfH is the entry every benzene calculation will be read from. The way forward is the mountain route from section 1: find a measurable detour between the same two states, and let path independence hand over the value.' },
    { kind: 'para', text: 'What the laboratory measures beautifully is combustion, and NCERT’s Problem 5.9 supplies the pinned register: ΔcH of benzene(l) = −3267.0 kJ/mol, ΔfH of CO₂(g) = −393.5, ΔfH of H₂O(l) = −285.83. Route 1 combusts the ELEMENTS directly: 6 C + 3 H₂ + 15/2 O₂ → 6 CO₂ + 3 H₂O(l). Its enthalpy is the formation sum of the products, because the reactants are the tared shelf: $6 \\\times (-393.5) = -2361.0$ for the carbon dioxide and $3 \\\times (-285.83) = -857.49$ for the water, totalling $-2361.0 + (-857.49) = -3218.49$ kJ/mol. Every piece of this route is a clean burn — graphite burns to CO₂, hydrogen burns to water — and a bomb calorimeter holds each one without complaint.' },
    { kind: 'para', text: 'Route 2 climbs through benzene. Step 1 is the impossible formation itself: 6 C + 3 H₂ → C₆H₆(l), enthalpy x. Unmeasured is fine; x is just a name for what the cycle will extract. Step 2 is the measured combustion: C₆H₆(l) + 15/2 O₂ → 6 CO₂ + 3 H₂O(l), ΔH = −3267.0. Route 2’s total is $x + (-3267.0) = x - 3267.0$. Both routes start on the element shelf and end on the identical product shelf, so path independence forces the totals equal — and the figure below draws exactly this: one loop, two edges, one unknown.' },
    { kind: 'figure', caption: 'The benzene Hess cycle: two routes from the element shelf to the same combustion products. Route 1 burns the elements directly (−3218.49 kJ/mol); route 2 climbs through benzene with the unknown formation enthalpy x, then burns it (−3267.0). Hess closes the loop at x = +48.51 kJ/mol — endothermic formation.', svg: benzeneCycleSvg },
    { kind: 'para', text: 'Set the routes equal and solve: $x - 3267.0 = -3218.49$, so $x = -3218.49 + 3267.0 = +48.51$ kJ/mol. The loop closes with one unknown and the unknown comes out POSITIVE. Read that sign honestly rather than smoothing it away: ΔfH(C₆H₆, l) = +48.51 kJ/mol means benzene’s formation is ENDOTHERMIC — a mole of benzene sits 48.51 kJ above its element shelf, one of the rare common compounds arranged that way. The molecule is enthalpy-rich relative to its elements, and that surplus joins the combustion payout when benzene burns, which is part of why the fuel register treats benzene as heavyweight stock. The cycle measured what the lab cannot: that is the whole sentence this lesson exists to teach.' },
    { kind: 'para', text: 'One honesty note on the decimals, because the register’s precision is part of its discipline. The arithmetic above uses the NCERT table’s H₂O(l) at −285.83; the exercise data elsewhere in the unit round water to −285.8, and that rounding moves the answer: $3 \\\times (-285.8) = -857.4$, giving $x = -3218.4 + 3267.0 = +48.6$ kJ/mol. The table keeps two decimals on liquid water precisely so the last digit of ΔfH survives the cycle. If an exam supplies −285.8, carry −285.8 through every step and report +48.6 — the method is identical, and the marker wants the arithmetic of YOUR data, not the table’s.' },
    { kind: 'para', text: 'Return to the loop diagram and read it as a machine, because section 4 runs the same machine three more times. Two routes, one total. The measurable route calibrates the diagram; the impossible route carries the unknown; subtraction isolates the unknown. Nothing in the computation ever touched a calorimeter reading for benzene’s FORMATION — the value was extracted from three combustions, exactly as the altitude between two valleys can be extracted from trail maps that never cross the direct path. The general recipe deserves one line before the worked chain: for a compound with a carbons and b hydrogens, ΔfH = [a·ΔfH(CO₂) + (b/2)·ΔfH(H₂O, l)] − ΔcH(compound). Benzene just ran a = 6, b = 6.' },
    { kind: 'example', title: 'The benzene cycle as an equation chain', steps: [
      'Target: 6 C(graphite) + 3 H₂(g) → C₆H₆(l), ΔH = x.',
      'Measured: C₆H₆(l) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l), ΔH = −3267.0 kJ/mol.',
      'Measured: 6 C(graphite) + 3 H₂(g) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l), ΔH = $6 \\\times (-393.5) + 3 \\\times (-285.83) = -3218.49$ kJ/mol.',
      'Flip the benzene combustion (its ΔH becomes +3267.0) and add it to the elements’ combustion: the products and the 15/2 O₂ cancel term by term, leaving the target with $x = -3218.49 + 3267.0 = +48.51$ kJ/mol.',
    ], answer: 'ΔfH(C₆H₆, l) = +48.51 kJ/mol — endothermic formation, extracted from three clean burns and one flip.' },
    { kind: 'para', text: 'Check the chain against the figure and notice how literally it reads: route 1 plus the right edge walked backwards equals the left edge. The loop closed without the left edge ever being run, and the cancellation was term-by-term — species appearing on both sides vanish, which is the visual proof that the endpoints matched and the additivity was legitimate. Every cycle you will ever draw lives or dies on that check: if the cancellation leaves a stray species behind, some equation was flipped or scaled wrongly, and the arithmetic will lie to you with perfect confidence. Cancel first, compute second.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · Combustion Routes                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Combustion Routes' },
    { kind: 'para', text: 'Section 3 built one formation value by hand; this section runs the recipe until it hums. NCERT’s exercise 5.11 supplies the methane register: ΔcH of methane = −890.3 kJ/mol, of graphite = −393.5, of dihydrogen to liquid water = −285.8. Route 1 combusts the elements: C(graphite) + O₂(g) → CO₂(g) carries −393.5, and 2 H₂(g) + O₂(g) → 2 H₂O(l) carries $2 \\\times (-285.8) = -571.6$; the elements’ route totals $-393.5 - 571.6 = -965.1$ kJ/mol. Route 2 climbs through methane: the unknown formation, then the combustion, reversed to +890.3. Hess closes the loop: ΔfH(CH₄) = $-965.1 + 890.3 = -74.8$ kJ/mol — a negative formation, methane sitting just below its element shelf.' },
    { kind: 'para', text: 'The forward check is the step that turns arithmetic into a register entry, and it runs the sum law in the OTHER direction: rebuild the combustion from formation sums and see whether the original calorimeter number comes back. Products first: CO₂ + 2 H₂O(l) carries $-393.5 + (-571.6) = -965.1$. The reactant methane carries −74.8. Subtract: $\\\Delta_r H = -965.1 - (-74.8) = -965.1 + 74.8 = -890.3$ kJ/mol — EXACT, digit for digit, against the tabulated ΔcH. Two independent routes through Hess’s law agreeing to the last decimal is the self-test that separates a register from a wish list; the plate below draws the deal in both directions.' },
    { kind: 'figure', caption: 'The methane formation-sum plate: route A stacks the element combustions (−393.5, −571.6) and the reversed compound combustion (+890.3) to net −74.8 kJ/mol; route B rebuilds the combustion from formation sums, (−965.1) − (−74.8) = −890.3, matching the tabulated value exactly.', svg: methanePlateSvg },
    { kind: 'para', text: 'Read the plate as one object with two faces. The left ledger BUILDS the register: element combustions stacked, the compound’s combustion reversed, the net is a formation value no methane-formation experiment ever produced directly. The right ledger AUDITS it: the finished register entry goes back into the sum law, and the combustion it came from is reassembled exactly. Every formation value this lesson computes will pass through both faces, and the discipline generalises beyond chemistry — a ledger you cannot run backwards is a ledger you cannot trust forwards.' },
    { kind: 'para', text: 'Ethanol runs the same ladder with three waters. ΔcH(C₂H₅OH, l) = −1366.8 kJ/mol — the CRC/NIST register’s value; many texts round it to −1367, and the rounding’s consequences are the next paragraph’s honesty note. The combustion products are 2 CO₂ + 3 H₂O(l). Their formation sums: $2 \\\times (-393.5) = -787.0$ and $3 \\\times (-285.83) = -857.49$, totalling −1644.49 kJ/mol. Reverse the combustion and add: ΔfH(C₂H₅OH, l) = $-1644.49 + 1366.8 = -277.69$ ≈ −277.7 kJ/mol — the table value, built from one calorimeter number and the register’s two workhorses.' },
    { kind: 'para', text: 'Watch what rounding does to the last digit, because the register is honest about its seams. Using the rounded combustion −1367 instead of −1366.8 gives $-1644.49 + 1367.0 = -277.49$, which reports as −277.5 — a 0.2 kJ wobble that lands on a DIFFERENT final digit. Neither result is wrong; each is the honest arithmetic of its own inputs. The register’s rule: carry every digit you were given, round once at the end, and say which data you used. A marker who sees −277.7 from −1366.8 and −277.5 from −1367 is looking at two correct answers, not one right and one wrong — and the reverse check works identically for both.' },
    { kind: 'example', title: 'The ethanol ladder', steps: [
      'Formation sums of the combustion products: $2 \\\times (-393.5) = -787.0$ for the CO₂; $3 \\\times (-285.83) = -857.49$ for the water; total −1644.49 kJ/mol.',
      'Reverse the measured combustion: ΔcH(C₂H₅OH, l) = −1366.8 becomes +1366.8 when the equation flips.',
      'Add the reversed combustion to the products’ sum: ΔfH(C₂H₅OH, l) = $-1644.49 + 1366.8 = -277.69$ kJ/mol.',
      'Forward check: rebuild the combustion from the register — $-1644.49 - (-277.69) = -1366.8$ kJ/mol, the exact input value; the ladder is self-consistent end to end.',
    ], answer: 'ΔfH(C₂H₅OH, l) = −277.69 ≈ −277.7 kJ/mol, and the forward check returns −1366.8 exactly.' },
    { kind: 'para', text: 'Two more combustion numbers anchor the fuel shelf, pinned straight from the NCERT chapter text: glucose burns at ΔcH = −2802.0 kJ/mol, butane at −2658.0 kJ/mol. Per MOLE, a mole of glucose oxidising fully to CO₂ and H₂O(l) releases slightly more enthalpy than a mole of butane — and per mole is the only comparison the register licenses. The per-gram question needs molar masses and is a different calculation with different units; resist dividing until a problem actually asks. What the two numbers do show at a glance: the body’s sugar and the camping stove’s gas live on the same fuel shelf, measured by the same calorimetry, entered in the same register.' },
    { kind: 'table', head: ['Fuel', 'ΔcH (kJ/mol)', 'Route note'], rows: [
      ['methane CH₄(g)', '−890.3', 'the forward-check witness of this section; formation −74.8 rides on it'],
      ['benzene C₆H₆(l)', '−3267.0', 'section 3’s route data; formation +48.51 was extracted from it'],
      ['ethanol C₂H₅OH(l)', '−1366.8', 'the ladder above; formation −277.69 rides on it'],
      ['butane C₄H₁₀(g)', '−2658.0', 'fuel-shelf entry, NCERT chapter text'],
      ['glucose C₆H₁₂O₆(s)', '−2802.0', 'fuel-shelf entry, NCERT chapter text'],
    ] },
    { kind: 'para', text: 'Step back and the division of labour is visible. Combustion owns data collection, because everything burns to the same two shelves — CO₂ and H₂O — and a bomb calorimeter reduces even a messy fuel to one clean number. The formation register owns storage, because its entries compose through the sum law into reaction enthalpies for every reaction anyone will ever ask about. The dependency chain is worth saying out loud, because it disciplines how much you trust each table: formation values are exactly as good as the combustion data they were built from, and every ΔfH in this lesson was a combustion number wearing a different label.' },
    { kind: 'callout', tone: 'exam', title: 'The two recipes and their sign traps', text: 'Two recipes cover every Hess question. GIVEN FORMATIONS: apply the sum law directly, ν-scaled — products minus reactants. GIVEN COMBUSTIONS: sum the elements’ combustions (a·ΔcH of C plus b/2·ΔcH of H₂) and SUBTRACT the compound’s combustion — the subtraction is the reversed combustion, the step examiners watch you drop. Three traps grade half the class down: forgetting to flip the compound’s combustion; forgetting the stoichiometric scaling (two waters for methane, three for ethanol, six for benzene); and reading the H₂O(g) entry where the reaction actually made H₂O(l) — a silent 44 kJ error. Write the target equation first, every time; the coefficients ARE the recipe.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · The Bond-Enthalpy Estimate                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Bond-Enthalpy Estimate' },
    { kind: 'para', text: 'A third register works without any compound at all: the bond enthalpy, the enthalpy change to break ONE MOLE of a named bond in the GAS PHASE, everything gaseous. The pinned table reads H–H 436 kJ/mol, O=O 498, O–H 463. The route it licenses is counting: ΔH ≈ (bonds broken) − (bonds made). Broken bonds take energy IN — positive contributions; made bonds pay energy OUT — negative contributions. No formation data, no combustion data, just a census of who holds which bond before and after the reaction — the covalent-ledger skill list, redeployed as enthalpy bookkeeping.' },
    { kind: 'para', text: 'Run the witness: H₂(g) + ½ O₂(g) → H₂O(g), the formation of steam. Broken: one H–H and half an O=O, $436 + 498/2 = 685$ kJ/mol in. Made: two O–H bonds, $2 \\\times 463 = 926$ kJ/mol out. Subtract: ΔH = $685 - 926 = -241$ kJ/mol. The only data read were bond entries; no formation table, no calorimeter, no cycle diagram — a two-line estimate from the census of bonds.' },
    { kind: 'para', text: 'Now the check, and it is the paragraph’s whole point: the formation register lists ΔfH of H₂O(g) as −241.8 kJ/mol. The estimate missed the table by 0.8 kJ — under one. Water is the estimate’s home ground: a small molecule, two chemically identical O–H bonds, every species gaseous, no solid lattice and no solution in sight. The two registers agree because nothing in the averaging had room to drift. The figure below draws the bridge — 685 minus 926 on the estimate side, the table’s −241.8 on the register side, and the gap between them smaller than the rounding inside either number.' },
    { kind: 'figure', caption: 'The bond-enthalpy bridge for H₂ + ½ O₂ → H₂O(g): bonds broken (685 kJ in) minus bonds made (926 kJ out) estimates −241 kJ/mol, and the formation register’s −241.8 sits within 1 kJ — the averages caught the truth.', svg: bondBridgeSvg },
    { kind: 'para', text: 'The agreement is partly the luck of the molecule, and the honesty law of this section says so plainly: bond enthalpies are AVERAGES. The 463 kJ/mol for O–H is averaged across water, methanol, sugars and every other O–H-bearing molecule the tables have surveyed; the FIRST O–H bond you break in water costs more than the second, and the single tabulated number smooths that spread into one figure. Methanol’s O–H is not water’s; a sugar’s is neither. Averaging is what makes the register usable — one number per bond name — and it is also what caps its precision. The estimate is a compass, not a map: excellent for orientation, wrong by a few kJ whenever the molecule is not average.' },
    { kind: 'table', head: ['Register entry', 'Value (kJ/mol)', 'What it counts'], rows: [
      ['H–H bond enthalpy', '436', 'break one mole of H–H bonds in H₂(g)'],
      ['O=O bond enthalpy', '498', 'break one mole of O=O bonds in O₂(g)'],
      ['O–H bond enthalpy', '463', 'an AVERAGE over many molecules — the honesty seam of this section'],
      ['ΔaH of H₂', '435.0', 'atomisation of H₂ — note the 1 kJ seam against the 436 entry; registers are human tables'],
      ['ΔaH of CH₄', '1665', 'atomise methane: all four C–H bonds of one mole broken to gaseous atoms'],
      ['average C–H from CH₄', '416.25', '1665 ÷ 4 — methane is the rare case where the average is exact'],
    ] },
    { kind: 'para', text: 'Atomisation is the register’s purest entry: ΔaH is the enthalpy to break ALL the bonds of one mole of a substance, delivering gaseous atoms. The pinned values: ΔaH of H₂ = 435.0 — one mole of H–H broken in the gas phase; ΔaH of CH₄ = 1665 — all four C–H bonds of a mole of methane. Divide the atomisation by the number of bonds and the AVERAGE bond enthalpy falls out: $1665/4 = 416.25$, which the tables quote as about 416 kJ/mol for the average C–H. Methane is the rare honest case — its four C–H bonds are chemically equivalent, so the average IS the truth rather than a smoothing over differences. And notice the register’s own seam, reported without embarrassment: the atomisation table carries H–H at 435.0 while the bond table carries 436 — the same bond, one kJ of rounding between two reference tables. Registers are human artefacts; the discipline is knowing which table your exam wants.' },
    { kind: 'para', text: 'So when does the estimate serve, and when must the formation sums answer? The estimate serves at design time: a reaction with no table entries, a gas-phase feasibility check, a homework molecule the register never met — counting bonds gives an honest number in a minute. The formation sums answer whenever the number will be USED: final answers, exam marks, and any cycle whose output feeds another calculation, because the sum law carries exact register values, not smoothed averages. The hierarchy, top to bottom: measured cycles (section 3), formation sums (section 4), bond estimates (here). Use the estimate to navigate; use the register to decide; never hand in the estimate as if it were the measurement.' },
    { kind: 'callout', tone: 'warn', title: 'Averages carry a spread — say “estimate”', text: 'Two failure modes live in bond-enthalpy work, and both are grade-killers. The first: presenting the estimate AS the measured value — write ‘estimate’ beside the number, because mark schemes distinguish the bond route’s −241 from the register’s −241.8 and reward labelling the method. The second, quieter and more expensive: checking the gas-phase estimate against the WRONG table entry — ΔfH of water is −285.83 for the LIQUID and −241.8 for the GAS, and this estimate legitimately computes steam. Compare −241 with −285.83 and you will diagnose a 45 kJ error that is really the 44 kJ vapourisation gap wearing a lab coat. Gas against gas, liquid against liquid; the state column decides.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · Hess in the Exam Register                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Hess in the Exam Register' },
    { kind: 'para', text: 'The exam version of this craft compresses to four steps, and every question in the exercises below runs them. ONE: write the TARGET equation, balanced, with the states your data support — the coefficients are the recipe and the states are the safety rail. TWO: arrange the GIVEN equations beneath it so each species stands on the same side as it does in the target. THREE: flip-and-scale — reverse an equation and its ΔH changes sign; multiply an equation by ν and its ΔH multiplies by ν. FOUR: sum the enthalpies and CHECK the cancellation: every species except the target’s must vanish, and a survivor is a flipped or scaled equation confessing. The check is not decoration; it is how you catch your own error before the marker does.' },
    { kind: 'para', text: 'Ground the two mechanical rules in one counted instance each, straight from the register. FLIP: graphite’s combustion C + O₂ → CO₂ carries −393.5 kJ/mol; run backwards, six moles at a time, 6 CO₂ → 6 C + 6 O₂ carries $6 \\\times (+393.5) = +2361.0$ kJ/mol — decomposing six moles of carbon dioxide costs exactly what forming them released, scaled by the coefficient six. The flip changed the sign, the scale changed the size, and both together are the state-function promise made arithmetic: the round trip cancels to zero, $-393.5$ per mole out and $+2361.0$ for six moles back. Any cycle that violates that cancellation is mis-flipped somewhere, and the numbers will say so.' },
    { kind: 'para', text: 'The section’s worked cycle is the classical CO witness, and its punchline is a value no calorimeter measured directly. The direct burn C(graphite) + O₂(g) → CO₂(g) is pinned at −393.5 kJ/mol. The stepwise route starts with C(graphite) + ½ O₂(g) → CO(g), the formation of carbon monoxide, pinned at −110.5 kJ/mol. What no calorimeter cleanly measures is the second step, CO + ½ O₂ → CO₂: burn carbon in limited oxygen and you collect a MIX of CO and CO₂ with soot, not one clean reaction. Hess measures the step by subtraction instead: $-393.5 - (-110.5) = -283.0$ kJ/mol. The step was never run; the cycle ran it.' },
    { kind: 'para', text: 'Verify the closure, because verification is the craft: $-110.5 + (-283.0) = -393.5$ — the stepwise route lands exactly on the direct route, to the decimal. This subtraction is the classical route by which the oxidation enthalpy of CO entered the tables, and fuel-gas chemistry leaned on it, because its working ingredient was carbon monoxide burned at the point of use. One subtraction, carefully justified, and an unmeasurable step became a table entry — the same move as benzene’s +48.51 and methane’s −74.8, wearing industrial overalls.' },
    { kind: 'example', title: 'The four-step craft on the CO cycle', steps: [
      'Target: CO(g) + ½ O₂(g) → CO₂(g), ΔH = x.',
      'Given: C(graphite) + O₂(g) → CO₂(g), ΔH = −393.5 kJ/mol; and C(graphite) + ½ O₂(g) → CO(g), ΔH = −110.5 kJ/mol.',
      'Flip the formation: CO(g) → C(graphite) + ½ O₂(g), ΔH = +110.5 kJ/mol — the sign changed, nothing else did.',
      'Add it to the direct burn: the C cancels, the O₂ sheds half a mole, and the target stands with $x = 110.5 - 393.5 = -283.0$ kJ/mol; check by the two-route sum, $-110.5 + (-283.0) = -393.5$, exact.',
    ], answer: 'ΔH for CO(g) + ½ O₂(g) → CO₂(g) is −283.0 kJ/mol — measured by subtraction, the cycle not the calorimeter.' },
    { kind: 'callout', tone: 'exam', title: 'The craft, graded', text: 'Markers grade three things, in order: the target equation written with correct states (one glance); the flip signs (the single most common casualty); the ν scaling (the second). A cycle that cancels cleanly with consistent signs earns the method marks even if the final arithmetic slips; a cycle with a survivor species earns nothing after step one, because every later number is compromised. The professional habit is checking the cancellation BEFORE multiplying out any enthalpy — cancellation is cheap to verify and expensive to fake. And when a question says ‘hence’ or ‘show that’, it is inviting exactly this craft: the target sits one subtraction away from the given register.' },
    { kind: 'para', text: 'The lesson compresses to one sentence now, and it is worth writing in your own hand at the top of your notes: enthalpy is route-blind, so equations are interchangeable algebra and the registers are the data. Formation, combustion, bond — three shelves, one machine. When a reaction can be run, the calorimeter speaks; when it cannot, the cycle speaks, and it has been speaking since 1840 with a perfect record. The next lesson turns from how much enthalpy a route carries to which way the enthalpy actually drives — entropy enters, and the arithmetic of direction begins.' },

    /* -------------------------------------------------------------- */
    /* Quiz                                                            */
    /* -------------------------------------------------------------- */
    { kind: 'quiz', items: [
      { q: 'Hess’s law lets you add and subtract chemical equations like numbers. What property of enthalpy makes that legitimate?', options: [
        'Enthalpy is a path function, so its value depends on the route taken between the states',
        'Enthalpy is a state function — it depends only on the initial and final states, so every route between them totals the same ΔH',
        'Hess measured the additivity in 1840 and it has simply never failed in a laboratory since',
        'At constant volume, the enthalpy change equals the heat exchanged, which is always additive',
      ], answer: 1, explain: 'The legitimate ground is route-blindness: U and H are state functions (the ledger lesson’s pin), so between fixed boundaries every route must total identically, and Hess’s 1840 measurements were the empirical confirmation of exactly that. Option 1 states the property; option 0 is its opposite, option 2 is a true historical fact but not the justification, and option 3 misstates the condition — ΔH = qp holds at constant pressure, not constant volume.' },
      { q: 'What is the standard enthalpy of formation of O₂(g), and why?', options: [
        'A large negative number — oxygen is a very stable element',
        'It depends on how much oxygen you take, because the register is extensive',
        'Exactly zero, by the taring convention that sets elements in their standard states as the register’s reference shelf',
        'A positive number, because energy must be supplied to separate oxygen from air',
      ], answer: 2, explain: 'Forming an element from itself is no reaction at all, so ΔfH = 0 by convention for every element in its standard state — and oxygen’s standard state is O₂ gas. Option 3’s stability language is not the reason and scores nothing; option 1 confuses the per-mole register with total amounts; option 4 invents a separation toll that the definition never charges.' },
      { q: 'Given ΔcH(C₆H₆, l) = −3267.0 kJ/mol and the elements’ combustion route totalling −3218.49 kJ/mol, what is ΔfH(C₆H₆, l)?', options: [
        '−6485.49 kJ/mol — the two routes add',
        '−48.51 kJ/mol — the combustion reverses, so the answer must stay negative',
        '+48.51 kJ/mol — the cycle reads x + (−3267.0) = −3218.49, so x = −3218.49 + 3267.0, an endothermic formation',
        '0 kJ/mol — benzene, like carbon, is an element in its standard state',
      ], answer: 2, explain: 'The loop forces route 2 (x − 3267.0) to equal route 1 (−3218.49), so x = −3218.49 + 3267.0 = +48.51 kJ/mol: benzene sits above its element shelf and its formation is endothermic. Option 0 double-counts by adding the routes, option 1 drops the sign that the positive 3267.0 forces, and option 3 forgets that compounds never carry the zero — only elements in standard states do.' },
      { q: 'Using bond enthalpies (H–H 436, O=O 498, O–H 463 kJ/mol), the estimate for H₂(g) + ½ O₂(g) → H₂O(g) is:', options: [
        '+241 kJ/mol — the bonds made outweigh the bonds broken',
        '−1711 kJ/mol — all three bond energies added together',
        '−926 kJ/mol — the cost of making the two O–H bonds',
        '−241 kJ/mol, from 685 broken minus 926 made — within 1 kJ of the table’s −241.8 for the gas',
      ], answer: 3, explain: 'Broken bonds cost 436 + 498/2 = 685 kJ/mol in; made bonds pay 2 × 463 = 926 out; the estimate is 685 − 926 = −241 kJ/mol, and the formation register lists −241.8 for steam — agreement within 1 kJ. Option 0 flips the sign of the whole estimate, option 1 adds energies that should subtract, and option 2 counts only the made side while ignoring the 685 paid in.' },
      { q: 'From ΔcH for C(graphite) + O₂(g) → CO₂(g) of −393.5 kJ/mol and ΔfH for C(graphite) + ½ O₂(g) → CO(g) of −110.5 kJ/mol, the enthalpy of CO(g) + ½ O₂(g) → CO₂(g) is:', options: [
        '−503.5 kJ/mol — the two data values sum',
        '−283.0 kJ/mol — subtract: −393.5 − (−110.5), because the stepwise route must close onto the direct one',
        '+283.0 kJ/mol — the second step must undo the first',
        '−393.5 kJ/mol — each partial step releases the same heat as the direct burn',
      ], answer: 1, explain: 'Hess forces the stepwise total (−110.5 + x) to equal the direct route (−393.5), so x = −393.5 − (−110.5) = −283.0 kJ/mol. Option 0 sums two enthalpies whose equations do not compose into the target, option 2 invents an undoing the target never asks for, and option 3 assigns the whole direct burn to every partial step — the mixing error the state column exists to catch.' },
    ] },

    /* -------------------------------------------------------------- */
    /* Exercises                                                       */
    /* -------------------------------------------------------------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Using the formation register only (ΔfH: H₂O(l) −285.83 kJ/mol, H₂(g) 0, O₂(g) 0), compute the reaction enthalpy for H₂(g) + ½ O₂(g) → H₂O(l), and state which terms contribute nothing.', solution: [
          'Split by the sum law: $\\\Delta_r H = \\\Delta_f H(H_2O, l) - [\\\Delta_f H(H_2) + \\\frac{1}{2}\\\, \\\Delta_f H(O_2)]$.',
          'Substitute the register entries: the product side carries −285.83 kJ/mol; the reactant shelf carries $0 + 0 = 0$ — hydrogen and oxygen are elements in their standard states, the tared shelf.',
          'Subtract: $\\\Delta_r H = -285.83 - 0 = -285.83$ kJ/mol.',
          'Check the state column: the reaction makes LIQUID water, so the liquid entry is the right one — the steam entry −241.8 would misread the reaction by the 44.01 kJ/mol vapourisation gap.',
        ], answer: 'ΔrH = −285.83 kJ/mol; the element terms contribute zero by convention — the tared shelf.' },
        { q: 'State ΔfH for C(graphite), O₂(g) and H₂(g), and explain in one line each why the zero is a convention rather than a measurement. Then say why diamond does NOT carry the zero.', solution: [
          'Each of the three is an element in its standard state — graphite for carbon, O₂ gas for oxygen, H₂ gas for hydrogen — so each carries ΔfH = 0 by the taring convention.',
          'Why a convention, not a measurement: forming an element from itself is no reaction at all, so there is nothing to measure; the zero is the register’s chosen datum, the height printed on the trailhead sign.',
          'The convention attaches to the STANDARD STATE only: carbon’s standard state is graphite, so diamond does not get the free zero — turning graphite into diamond is a real reaction with a real, positive enthalpy.',
          'Practical upshot: any cycle that quietly substitutes diamond for graphite shifts every reading by the size of that reaction; the state column of the register decides, every time.',
        ], answer: 'C(graphite), O₂(g), H₂(g): all ΔfH = 0 by convention — the tared shelf; diamond is not carbon’s standard state, so its formation register is not zero.' },
      ] },
      { level: 'L3', questions: [
        { q: 'From the combustion register (ΔcH: C₂H₅OH(l) −1366.8 kJ/mol; ΔfH: CO₂(g) −393.5, H₂O(l) −285.83), derive ΔfH of ethanol and close the circle with the forward check.', solution: [
          'Stack the combustion products’ formations: $2 \\\times (-393.5) = -787.0$ for the CO₂ and $3 \\\times (-285.83) = -857.49$ for the water, totalling −1644.49 kJ/mol.',
          'Flip the ethanol combustion: −1366.8 becomes +1366.8 when the equation is reversed — the flip rule changes the sign and nothing else.',
          'Add: ΔfH(C₂H₅OH, l) = $-1644.49 + 1366.8 = -277.69$ kJ/mol, reported as −277.7.',
          'Forward check: run the sum law forward — $-1644.49 - (-277.69) = -1366.8$ kJ/mol, the exact input combustion; the ladder closes and the register entry is trustworthy.',
        ], answer: 'ΔfH(C₂H₅OH, l) = −277.69 ≈ −277.7 kJ/mol; the forward check rebuilds −1366.8 exactly.', figures: [{ caption: 'The ethanol derivation ladder: two CO₂ sum to −787.0, three H₂O(l) to −857.49, the products total −1644.49, and reversing the combustion adds +1366.8 — net −277.69 kJ/mol.', svg: ethanolLadderSvg }] },
        { q: 'A classmate computes ΔfH(CH₄) as −74.8 kJ/mol using water at −285.8, and another carries −285.83 throughout. Reconcile the two answers honestly and state which inputs each used.', solution: [
          'Methane’s cycle: the elements’ route is −393.5 plus twice the water value. With −285.8: $-393.5 + (-571.6) = -965.1$, so ΔfH = $-965.1 + 890.3 = -74.8$ kJ/mol.',
          'With the fuller table value −285.83: $2 \\\times (-285.83) = -571.66$, elements’ route −965.16, so ΔfH = $-965.16 + 890.3 = -74.86$ kJ/mol, reported −74.9.',
          'Both are honest arithmetic on their own inputs; the 0.06 kJ difference is the table’s rounding of water, not a method error — neither student flipped or scaled anything wrongly.',
          'The register’s discipline: carry the digits you were given, round once at the end, and name your inputs — a marker wants YOUR data’s arithmetic, consistently applied, not the table’s decimals recited.',
        ], answer: '−74.8 (water at −285.8) and −74.86, reported −74.9 (water at −285.83): same cycle, different table rounding — both honest, both declared.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Carbon burned in limited oxygen gives a mixture, so the step C(graphite) + ½ O₂(g) → CO(g) is measurable (−110.5 kJ/mol) but the step CO(g) + ½ O₂(g) → CO₂(g) is not directly measurable. Using the direct burn (−393.5 kJ/mol), extract the second step’s enthalpy by the four-step craft, verify the two-route closure, and explain why the subtraction is legitimate.', solution: [
          'Target: CO(g) + ½ O₂(g) → CO₂(g), ΔH = x — the step the soot problem makes unmeasurable.',
          'Arrange the given register: the direct burn C + O₂ → CO₂ at −393.5 kJ/mol, and the formation C + ½ O₂ → CO at −110.5 kJ/mol.',
          'Flip the formation: CO → C + ½ O₂ carries +110.5; add it to the direct burn — the C cancels, the O₂ sheds half a mole, and the target stands with $x = 110.5 - 393.5 = -283.0$ kJ/mol.',
          'Verify the closure: $-110.5 + (-283.0) = -393.5$ — the stepwise route lands exactly on the direct route, to the decimal.',
          'Why legitimate: both routes share identical endpoints (elements plus oxygen on the way in, CO₂ on the way out), enthalpy is a state function, so the difference of two state functions is itself a state function — the subtraction MEASURES the step no calorimeter ever ran.',
        ], answer: 'CO(g) + ½ O₂(g) → CO₂(g) carries −283.0 kJ/mol, extracted by subtraction and verified by the exact closure −110.5 + (−283.0) = −393.5.', figures: [{ caption: 'The CO two-route strip: the direct burn releases −393.5 kJ/mol; the stepwise climb releases −110.5 then −283.0, and the two routes sum to the same total.', svg: coStripSvg }] },
        { q: 'The benzene register reads ΔfH(C₆H₆, l) = +48.51, ΔfH(CO₂, g) = −393.5, ΔfH(H₂O, l) = −285.83 kJ/mol. WITHOUT using the tabulated ΔcH, reconstruct the combustion enthalpy of benzene from the formation sums, confirm it reproduces −3267.0, and state what this reverse run demonstrates about the register.', solution: [
          'Write the combustion: C₆H₆(l) + 15/2 O₂(g) → 6 CO₂(g) + 3 H₂O(l), ΔH = x.',
          'Formation sums of the products: $6 \\\times (-393.5) = -2361.0$ and $3 \\\times (-285.83) = -857.49$, totalling −3218.49 kJ/mol.',
          'The reactant benzene carries +48.51 and the 15/2 O₂ carries 0 — an element on the tared shelf.',
          'Subtract: $x = -3218.49 - (+48.51) = -3267.0$ kJ/mol — the tabulated combustion returns digit for digit.',
          'What the reverse run demonstrates: the register is closed under its own sum law — the formation values rebuild the very combustion they were extracted from, so the cycle works in BOTH directions and the +48.51 entry is consistent with the data that produced it.',
        ], answer: 'ΔcH(C₆H₆, l) reconstructed as −3218.49 − (+48.51) = −3267.0 kJ/mol, exact — the register closes in both directions.' },
      ] },
    ] },
  ],
}

export const lessonFphys103: Lesson = {
  id: 'pchem-entropys-direction',
  number: '1.3',
  title: 'Entropy’s Direction',
  concepts: ['entropy', 'second law', 'spontaneous change', 'microstate census', 'standard molar entropy', 'phase-change entropy', 'reaction entropy change', 'surroundings share', 'third law'],
  objectives: [
    'State the second law in its ledger form — a process runs only when the system-plus-surroundings census widens — and show why the first law alone cannot supply direction',
    'Read S° tables as particle censuses: predict the ordering diamond < graphite, H₂O(l) < H₂O(g), He < Ne, and the gas ladder H₂ < N₂ < O₂ from rigidity, phase, mass and complexity',
    'Compute phase entropies from ΔH/T at the transition temperature (fusion 6030/273 = 22.1, vapourisation 41000/373 = 109.9 J K⁻¹ mol⁻¹) and explain the five-fold census gap between them',
    'Compute reaction entropies ΔS_r = Σν·S(products) − Σν·S(reactants) for methane combustion (−242.8) and ammonia formation (−198.1) and connect each sign to the gas-mole census',
    'Run the universe ledger ΔS_total = ΔS_sys + ΔS_surr on the iron-oxidation witness and the reversible expansion, and preview ΔG = ΔH − TΔS as the ledger’s compressed form',
    'State the third law S(0 K, perfect crystal) = 0 and use it to explain why entropies are absolute while enthalpies are differences',
  ],
  prerequisites: ['pchem-enthalpy-ledger', 'fchem-particulate-nature'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [

    /* -------------------------------------------------------------- */
    /* Section 1 · Why Heat Needs a Hill                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Heat Needs a Hill' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1-3-inkdrop.webp', alt: 'A single drop of dark ink dispersing through a clear glass of water, spreading from a dense blob into a uniform pale haze', caption: 'The direction you can watch: a drop of ink released into water spreads on its own and never gathers itself back — the one-way widening this lesson turns into a law.' },
    { kind: 'para', text: 'Set a hot cup of tea on the bench and no one needs a law to predict the outcome: the tea cools, the room warms by an unmeasurable whisker, and the two settle at one temperature. Lesson 1.1 taught the bookkeeping for every stage of that handover — the first law, $\\\Delta U = q + w$, energy shifted between system and surroundings but never created or destroyed. Now run the film backwards. The room gives up its whisker of energy, the tea draws it home and re-warms itself, and the ledger still balances: every joule accounted for, the round trip nets $\\\Delta U = 0$. The first law has nothing to say against this reverse showing — it balances just as the real one does. Yet you have never seen a cold tea warm itself on a cold bench, and no one ever will. Energy conservation alone, it turns out, cannot tell you which way anything runs.' },
    { kind: 'para', text: 'The rule that carries direction is the second law, and its vocabulary starts with one word: spontaneous. A spontaneous change is one that, once started, runs on its own toward equilibrium with no outside help — the tea cooling, sugar dissolving in stirred tea, iron rusting in damp air. Spontaneous says nothing about speed: rust takes seasons, the tea takes minutes, and both are spontaneous because they run one way and finish there. The honest experimental fact underneath the second law is that every change ever observed runs in one direction and settles; the reverse showings — tea re-warming, sugar un-dissolving, rust un-rusting — are never observed, not once, not slowly, not secretly. Direction is data, as stubborn as any enthalpy you have ever weighed.' },
    { kind: 'para', text: 'Look at the spontaneous set again and one signature repeats. In every case, something that started concentrated ends up spread out. The tea’s energy, crowded into one cup, ends up distributed through the whole room. The sugar, stacked in a cube, ends up dispersed through the solution. The ink, dropped as a dense blob, ends up as an even pale haze. The second law converts that signature into a bookkeeping rule: a change runs in the direction that widens the total census of arrangements — the arrangements available to the system AND its surroundings counted together. A new quantity is needed to keep that count, and the name it carries is entropy.' },
    { kind: 'para', text: 'You can watch the count work in the image above. Shrink yourself to molecule scale inside that glass and watch one collision: one ink particle striking one water molecule bounces off in a way a reversed film would show equally well — nothing one-way anywhere in the collision. The one-way direction lives in the count, not the collision. The dense drop heads one narrow family of arrangements; the spread haze heads an immensely wider family; and random collisions walk the system into the wider family overwhelmingly more often than the reverse. The film never runs backwards because there is no drive to gather the ink back into a drop. When an exam question asks you for the direction of a change, it is asking about this count — nothing more mysterious and nothing less.' },
    { kind: 'para', text: 'Entropy, symbol $S$, is the bookkeeper for the count, and the definition is a division. For heat exchanged reversibly at temperature $T$, the entropy change is $\\\Delta S = q_{rev}/T$ — reversible heat divided by temperature, with units of joules per kelvin, J K⁻¹, and per mole when substances are compared, J K⁻¹ mol⁻¹. The subscript rev is doing honest work: $q_{rev}$ is the heat exchanged on the perfectly balanced road, the road lesson 1.1 walked when it computed 3989 J for one mole of gas expanding reversibly and isothermally from 2 L to 10 L at 298 K. Divide that reversible heat by the temperature and the system’s share opens up: $\\\Delta S_{sys} = 3989/298 = 13.4$ J K⁻¹ for that expansion. The gas ended more spread out than it began, and the number says by how much.' },
    { kind: 'para', text: 'Two properties of $S$ to carry forward. First, entropy is a state function, like $U$ and $H$ from lesson 1.1: its change depends only on the start and finish, never on the road taken — which is exactly why the reversible road, a bookkeeping convenience no real process quite achieves, is allowed to define it. Second, the definition only hands you the SYSTEM’s share. The surroundings collect their own share of the same heat with the opposite sign, and the two shares added together — the universe’s ledger, section 5’s whole subject — are what actually decide direction. The tea cools because spreading its energy through the room widens the surroundings’ census far more than the tea’s own census narrows. Keep both ledgers in view and every paradox in this chapter dissolves.' },
    { kind: 'callout', tone: 'insight', title: 'Direction is a count, not a push', text: 'Keep the hierarchy straight: the first law audits energy, the second law audits arrangement. No force pushes the tea to cool; there is simply an overwhelming majority of arrangements with the energy spread through the room, and a vanishing minority with it gathered back in the cup. Entropy is the instrument that measures the size gap between those majorities, and $\\\Delta S$ is its read-out. When the later sections compute entropies for phase changes and reactions, they are measuring exactly this — the widening or narrowing of the census — never hunting for a hidden push.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Census of Disorder                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Census of Disorder' },
    { kind: 'para', text: 'The census needs a unit of account, and the unit is the microstate: one complete specification of the system with every particle placed and every share of energy assigned. Nothing more detailed exists to describe — a microstate is one full frame of the molecular film. What makes the second law quantitative is sheer number. Even a thimbleful of air carries more microstates than any census could ever list, and different starting situations carry different list sizes: the dense ink drop heads one short list, the spread haze heads an immense one. The honest first-pass move in this book is not to count the list — nobody can — but to compare list sizes: which family of arrangements is bigger, and by which dial does the size turn. Every entropy statement you will ever use is a statement about those dial turns.' },
    { kind: 'para', text: 'The first dial is phase, and Figure A draws it with particles you can see. In the solid, every molecule owns a lattice site: it vibrates about one home and never visits another, so the arrangement list is the smallest of the three. In the liquid, molecules still touch but they slide — neighbours change from moment to moment, sites are exchanged, and the list widens. In the gas, the box itself is the home: molecules roam the whole container, and the list widens again by an enormous margin. The particle count never changed across the three panels — only the room the particles own. Solid < liquid < gas is the census reading of the phases, and it is the most-used prediction in this lesson.' },
    { kind: 'figure', caption: 'The particle census across the three phases: the same molecules drawn in a rigid lattice (solid), a sliding crowd (liquid) and a near-empty box (gas). The count of particles never changes; what changes is the number of distinct arrangements the particles can occupy.', svg: fphysC(760, 430, 'Three-phase census strip: a solid panel with a tight five by six particle lattice, a liquid panel with twenty-two particles loosely scattered, a gas panel with nine particles spread across the whole box', [
        pcTxt(380, 30, 'the particle census: same molecules, three homes', 14, fpC.tealInk),
        pcTxt(380, 50, 'the particle COUNT never changes — what changes is the room the particles own', 12, fpC.mid),
        pcBox(paX(0), 70, 216, 270, fpC.paper, fpC.sep, 10),
        pcTxt(paCX(0), 90, 'solid — the lattice', 13, fpC.ink, 'middle', '700'),
        pcLattice(52, 106),
        pcTxt(paCX(0), 318, 'fewest homes · S° lowest', 12, fpC.mid),
        pcBox(paX(1), 70, 216, 270, fpC.paper, fpC.sep, 10),
        pcTxt(paCX(1), 90, 'liquid — the crowd', 13, fpC.ink, 'middle', '700'),
        pcLiquidDots,
        pcTxt(paCX(1), 318, 'sliding crowd · census grows', 12, fpC.mid),
        pcBox(paX(2), 70, 216, 270, fpC.paper, fpC.sep, 10),
        pcTxt(paCX(2), 90, 'gas — the open box', 13, fpC.ink, 'middle', '700'),
        pcGasDots,
        pcTxt(paCX(2), 318, 'whole box home · S° highest', 12, fpC.mid),
        pcArrow(244, 205, 270, 205),
        pcArrow(492, 205, 518, 205),
        pcTxt(380, 368, 'melting widens the census a little; vaporising widens it a lot', 13, fpC.ink),
        pcTxt(380, 392, 'entropy counts the ways the molecules can sit — the census of homes', 12, fpC.mid),
      ]) },
    { kind: 'para', text: 'Tables make the reading numerical. The standard molar entropy S° of a substance is the census per mole in its standard state — pure, at 1 bar, usually tabulated at 298 K — with units J K⁻¹ mol⁻¹. Two things about the tables deserve emphasis before any value is read. First, they are ABSOLUTE numbers, not differences: unlike enthalpies, which can only be measured as changes, entropies have a true zero to measure from, and section 6 explains it — the perfect crystal at absolute zero. Second, the tabulated census already includes everything the substance can do at 298 K: its translations, its rotations, its vibrations, its phase. When you read S° = 188.8 for steam and 69.9 for liquid water, you are reading two complete census accounts, and their difference is the widening from liquid to gas.' },
    { kind: 'para', text: 'Read the pinned ladder one rung at a time and the dials become usable. Diamond sits at S° = 2.4 J K⁻¹ mol⁻¹ — among the smallest standard entropies on any table — and its rung-mate graphite, the very same element, sits higher at 5.7. Both are solids; both are carbon; the difference is RIGIDITY. Diamond locks every atom into a stiff tetrahedral cage with nowhere to go but a tight vibration, so its arrangement list is minimal. Graphite stacks flat sheets that slide over one another and flex more freely, so more arrangements exist even at the same temperature. The rigid crystal takes the lower census — a lesson worth marking, because it repeats across every solid table you will ever read.' },
    { kind: 'para', text: 'The phase dial next, at full strength. Liquid water carries 69.9 J K⁻¹ mol⁻¹; steam carries 188.8 — a census nearly three times wider, same molecules, same temperature, purely because the gas owns the whole container. Then the mass dial, isolated in the noble gases: helium 126.2, neon 146.3. Same phase, same single-atom shape, same census rules — and the heavier atom carries the wider census, because heavier particles pack their allowed energies more closely together and offer more ways to hold the same total energy. Phase first, then mass: two dials, one reading order, and the table starts predicting itself.' },
    { kind: 'para', text: 'The gas ladder finishes the dials. H₂ sits at 130.7, N₂ at 191.6, O₂ at 205.0 — mass and complexity rising together up the rungs, heavier and more-atomed molecules carrying wider censuses. Complexity is its own dial: CO₂ at 213.7 tops the diatomic register not by mass alone but by architecture — three atoms offer more ways to store and shuffle energy than two. NH₃ at 192.8 and CH₄ at 186.3 sit between their lighter and heavier neighbours exactly as their atom counts suggest. The condensed register closes the table: Cl₂ at 223.1, NaCl at 72.1, Na at 51.2, CaO at 39.8, CaCO₃ at 92.9, liquid ethanol at 160.7 — stiff ionic lattices low, mobile molecular liquids higher. Two dials and the phase override: that is the whole reading skill, and the exercise set drills it.' },
    { kind: 'table', head: ['Substance', 'Phase at 298 K', 'S° (J K⁻¹ mol⁻¹)', 'The census reading'], rows: [
      ['diamond', 'solid', '2.4', 'the most rigid crystal tabulated — fewest arrangements'],
      ['graphite', 'solid', '5.7', 'same atoms as diamond; sliding sheets widen the census'],
      ['Na', 'solid', '51.2', 'metal lattice — soft vibrations, still a solid census'],
      ['CaO', 'solid', '39.8', 'stiff ionic lattice, compact formula unit — very low'],
      ['NaCl', 'solid', '72.1', 'ionic lattice sitting between CaO and CaCO₃'],
      ['CaCO₃', 'solid', '92.9', 'many atoms per formula unit — the widest solid census here'],
      ['H₂O(l)', 'liquid', '69.9', 'sliding crowd of small molecules'],
      ['C₂H₅OH(l)', 'liquid', '160.7', 'bigger molecule, more ways to hold energy'],
      ['He', 'gas', '126.2', 'lightest atom — the mass dial at its minimum'],
      ['Ne', 'gas', '146.3', 'same shape as He, heavier — wider census'],
      ['H₂', 'gas', '130.7', 'lightest molecule'],
      ['O₂', 'gas', '205.0', 'heavier diatomic — wider census than H₂'],
      ['CO₂', 'gas', '213.7', 'three atoms — the complexity dial on top of mass'],
      ['Cl₂', 'gas', '223.1', 'heaviest in this register — widest census of the table'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'Boltzmann counts the census', text: 'The census reading has an exact ancestor: Ludwig Boltzmann’s formula $S = k \\\log W$, engraved on his tombstone in Vienna. Here $W$ is the number of microstates — the census itself — and $k$ is Boltzmann’s constant, the per-particle bridge between energy and temperature. The logarithm is the quiet genius of the formula: it makes the count behave like an energy ledger, adding when two systems are combined, so entropies can be tabulated per substance and summed over reactions. This book works at first-pass census level and never needs to count $W$ directly; but every S° value you read above is, at bottom, that logarithm evaluated by calorimetry, one careful heating measurement at a time.' },
    { kind: 'callout', tone: 'warn', title: 'Retire the messy-desk metaphor', text: '“Entropy is disorder — like a messy desk” is the most durable bad metaphor in science, and it fails precisely where it matters. A messy desk is not a particle census; it is one macroscopic arrangement among a handful, not a count of molecular arrangements. The metaphor also reverses under pressure: a crystal’s “neat” order is low in census because RIGIDITY narrows the list, not because tidiness is a virtue; and a gas spread evenly through a room — which looks maximally untidy to nobody — is the widest census there is. Replace the word disorder, wherever you are tempted by it, with the census spread: where can the particles and their energy be, and how many answers are there? That question, not the desk, is what every S° value in this lesson reports.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · Phase Entropies                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Phase Entropies' },
    { kind: 'para', text: 'Phase changes give the cleanest window into the definition, because at the change-over temperature the two phases sit in equilibrium and the heat exchange is reversible by construction. Melt ice at exactly 273 K: add heat and some ice becomes water; remove heat and some water freezes — the system balanced on a knife edge, the definition’s $q_{rev}$ honest at last. With the temperature pinned at the transition, every joule that arrives goes straight into widening the census — none of it speeds the molecules along, because the temperature does not move. The entropy change of a transition is therefore one division: $\\\Delta S = \\\Delta H_{trans}/T_{trans}$, the latent heat already tabulated in lesson 1.1’s register, paid out per kelvin of transition temperature.' },
    { kind: 'para', text: 'Run the division for melting. Ice melts at 273 K (0 °C) with a fusion enthalpy of 6030 J per mole, so $\\\Delta S_{fus} = 6030/273 = 22.1$ J K⁻¹ mol⁻¹. The number is modest, and Figure B’s short bar draws it honestly: melting unlocks the lattice into a sliding crowd, but the molecules stay shoulder to shoulder — one home site traded for a crowded neighbourhood. The census widens, but only by the distance between rigid and touching. It is the smallest entropy bill a phase change ever presents, which is why ice can melt in your hand without drama.' },
    { kind: 'figure', caption: 'The two transition entropies of water drawn to scale on one axis: melting bills 22.1 J K⁻¹ mol⁻¹ while vaporising bills 109.9 — a census jump of nearly five times, because steam opens the whole room while melting only unlocks the lattice.', svg: fphysC(760, 380, 'Two-bar entropy chart to scale: the fusion bar reaches 22.1 J K per mole while the vapourisation bar reaches 109.9, with the fusion height marked as a dashed line on the taller bar', [
        pcTxt(380, 30, 'two transition entropies, drawn to scale', 14, fpC.tealInk),
        pcTxt(380, 44, 'ΔS = ΔH ÷ T at the change-over temperature — one census bill per phase change', 12, fpC.mid),
        pcLine(100, 310, 680, 310, fpC.ink, 2),
        pcTxt(100, 330, '0', 12, fpC.mid),
        pcBox(180, 258, 130, 52, fpC.faint, fpC.teal, 6),
        pcTxt(245, 245, '22.1', 16, fpC.ink, 'middle', '700'),
        pcTxt(245, 332, 'fusion · ice → water', 13, fpC.ink),
        pcTxt(245, 350, '273 K · 6030 ÷ 273', 12, fpC.mid),
        pcBox(450, 50, 130, 260, fpC.panel2, fpC.orange, 6),
        pcTxt(515, 78, '109.9', 16, fpC.ink, 'middle', '700'),
        pcTxt(515, 332, 'vapourisation · water → steam', 13, fpC.ink),
        pcTxt(515, 350, '373 K · 41000 ÷ 373', 12, fpC.mid),
        pcLine(310, 258, 450, 258, fpC.mid, 1.5, '4 4'),
        pcTxt(595, 262, 'fusion height, marked', 12, fpC.mid, 'start'),
        pcTxt(380, 372, 'nearly five times the entropy bill: steam owns the whole room; liquid water owns only its box', 12.5, fpC.ink),
      ]) },
    { kind: 'para', text: 'Boiling runs the same division and lands far higher. Water vaporises at 373 K (100 °C) with a vapourisation enthalpy of 41000 J per mole: $\\\Delta S_{vap} = 41000/373 = 109.9$ J K⁻¹ mol⁻¹. The census story explains the gap without any new physics. Vaporising does not unlock a lattice into a crowd — it empties the crowd into the open box, the widest jump Figure A drew, nearly five times the fusion bill even though the transition temperature is higher and dividing by a larger number shrinks the result. Steam’s molecules own the whole container; the arrangement list explodes; the entropy bill follows. Figure B’s two bars, drawn to one scale, are the whole argument in one glance: the steam bar towers over the ice bar because a gas owns a room a liquid never sees.' },
    { kind: 'para', text: 'The S° table offers a second route to a vapourisation entropy, and comparing the two routes is an honesty exercise worth doing once. At 298 K the tables carry S°(H₂O, g) = 188.8 and S°(H₂O, l) = 69.9, so the census gap between liquid water at 298 K and steam at 298 K is $188.8 - 69.9 = 118.9$ J K⁻¹ mol⁻¹. That is NOT a rival to the 109.9 above — the two numbers answer two different questions. The 109.9 is the bill for the actual boiling transition at 373 K: latent heat divided by boiling temperature. The 118.9 is the census difference between the two tabulated 298 K states, which bundles the vaporisation itself with the wider steam census carried down to 298 K. Both numbers are pinned; neither substitutes for the other; exam questions routinely test whether you know which question each one answers.' },
    { kind: 'para', text: 'Notice what the denominator did. The vapourisation enthalpy is nearly seven times the fusion enthalpy — $41000/6030 = 6.8$ — yet the entropy ratio is only 4.98, because boiling happens at a higher temperature and each joule counts for less. That denominator is the honest voice of the definition: the same heat buys less census widening in a hot system than in a cold one. Hold that thought for section 5, where it becomes the engine of direction itself — energy leaving a hot system widens the surroundings’ census by more than it narrows the system’s, and the total keeps widening until the temperatures meet.' },
    { kind: 'para', text: 'One unit note before the example, because exams probe it. The fusion and vapourisation bills above are PER MOLE — J K⁻¹ mol⁻¹ — and the per-mole matters the way it did for enthalpy in lesson 1.1: ΔS is extensive, scaling with the amount that melts or boils. Melt two moles of ice and the universe’s census widens by $2 \\\times 22.1 = 44.2$ J K⁻¹; the kelvin in the denominator is the intensive part, the same widening counting for less at high temperature. Every transition-entropy number you write should carry all three tickets: joules, kelvin, and the mole it was priced for.' },
    { kind: 'example', title: 'One transition, one division', steps: [
      'Write the rule: at a phase transition the temperature is pinned, so $\\\Delta S = \\\Delta H_{trans}/T_{trans}$ — latent heat divided by the transition temperature in kelvin.',
      'Fusion: $\\\Delta H_{fus} = 6030$ J mol⁻¹ at $T = 273$ K, so $\\\Delta S_{fus} = 6030/273 = 22.1$ J K⁻¹ mol⁻¹.',
      'Vapourisation: $\\\Delta H_{vap} = 41000$ J mol⁻¹ at $T = 373$ K, so $\\\Delta S_{vap} = 41000/373 = 109.9$ J K⁻¹ mol⁻¹.',
      'Read the ratio: $109.9/22.1 = 4.98$ — vaporising widens the census nearly five times as far as melting, because steam owns the whole box.',
      'Check the direction: both bills are positive — every arrow solid → liquid → gas widens the census, and the reverse transitions carry the same numbers negative.',
    ], answer: 'ΔS_fus = 22.1 J K⁻¹ mol⁻¹; ΔS_vap = 109.9 J K⁻¹ mol⁻¹; ratio 4.98 — one division each, direction read off the phase arrow.' },
    { kind: 'callout', tone: 'exam', title: 'Transition entropy is division with dressed-up data', text: 'Examiners dress the division in costumes — a latent heat quoted in kilojoules, a temperature quoted in Celsius, a mass quoted instead of a mole — but the machine never changes. Convert kilojoules to joules, Celsius to kelvin, mass to moles; then divide heat by temperature. The classic trap is the kelvin conversion: dividing by 0 °C is meaningless, and dividing by 273 is what 0 °C actually means. The second trap is sign drift: melting is +22.1 and freezing is −22.1, always, because the sign reads the direction of the arrow. Quote the units J K⁻¹ mol⁻¹ in the final line and the mark is yours.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · Reaction Entropies                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reaction Entropies' },
    { kind: 'para', text: 'Reactions carry the census arithmetic from substances to equations, and the bookkeeping rule is the one lesson 1.2 taught for enthalpies, transplanted whole: $\\\Delta S_r = \\\Sigma \\\nu S(products) - \\\Sigma \\\nu S(reactants)$ — every product’s standard entropy multiplied by its stoichiometric coefficient, every reactant’s likewise, products minus reactants. The coefficients matter because each S° is per mole: one mole of O₂ carries 205.0 J K⁻¹ mol⁻¹, so two moles carry 410.0. The result comes out in J K⁻¹ mol⁻¹ for the equation AS WRITTEN — scale the equation and you scale the entropy change, exactly as you scaled enthalpies through the Hess cycles. One new honesty point: the values inside the sum are absolute (section 6), so unlike formation enthalpies there is no element shelf to build; you simply add and subtract.' },
    { kind: 'para', text: 'Before computing anything, make the first guess, because the guess is right remarkably often. The gas register sits tens of units above the condensed register — O₂ at 205.0 against H₂O(l) at 69.9 and graphite at 5.7 — so a reaction’s census is usually decided by one question: how many moles of GAS does each side carry? Fewer gas moles on the product side means a collapsed census and a negative ΔS; more gas moles means a widened census and a positive ΔS. Gas moles are the first dial of reaction direction — the phase dial of section 2 in its most consequential costume.' },
    { kind: 'para', text: 'Run the machine on the biggest everyday reaction on the books. Methane burns as CH₄ + 2 O₂ → CO₂ + 2 H₂O(l), and Figure C counts both sides card by card. Reactants: one mole of methane at 186.3 plus two moles of oxygen at 205.0 each — $186.3 + 2 \\\times 205.0 = 596.3$ J K⁻¹ mol⁻¹ of census going in. Products: one mole of CO₂ gas at 213.7 plus two moles of LIQUID water at 69.9 each — $213.7 + 2 \\\times 69.9 = 353.5$ coming out. The subtraction closes the ledger: $\\\Delta S_r = 353.5 - 596.3 = -242.8$ J K⁻¹ mol⁻¹. Three gas molecules walk in; one gas molecule and two parcels of liquid walk out. The census collapses, and the read-out on Figure C’s light disc is that collapse measured: −242.8, pinned.' },
    { kind: 'figure', caption: 'The methane combustion census: one methane and two oxygen molecules (three gas molecules, S° summing to 596.3) become one carbon dioxide gas molecule plus two liquid waters (353.5). The read-out on the light disc is the pinned collapse: −242.8 J K⁻¹ mol⁻¹.', svg: fphysC(760, 400, 'Reaction census strip for methane combustion: three reactant gas cards worth 596.3 J K per mole become two product cards worth 353.5, with a light disc carrying the read-out minus 242.8', [
        pcTxt(380, 30, 'the methane combustion census: 3 gas molecules in → 1 gas out + liquid', 14, fpC.tealInk),
        pcTxt(380, 50, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O(l) — count each side, subtract, keep the sign', 12, fpC.mid),
        pcBox(46, 84, 128, 100, fpC.paper, fpC.sep, 8),
        pcTxt(110, 118, 'CH₄', 15, fpC.ink, 'middle', '700'),
        pcTxt(110, 142, 'gas · S° 186.3', 12, fpC.ink),
        pcTxt(110, 166, '1 molecule', 12, fpC.mid),
        pcTxt(186, 132, '+', 16, fpC.ink, 'middle', '700'),
        pcBox(198, 84, 128, 100, fpC.paper, fpC.sep, 8),
        pcTxt(262, 118, '2 O₂', 15, fpC.ink, 'middle', '700'),
        pcTxt(262, 142, 'gas · S° 205.0 each', 12, fpC.ink),
        pcTxt(262, 166, '2 × 205.0 = 410.0', 12, fpC.mid),
        pcArrow(338, 132, 378, 132),
        pcBox(388, 84, 128, 100, fpC.paper, fpC.sep, 8),
        pcTxt(452, 118, 'CO₂', 15, fpC.ink, 'middle', '700'),
        pcTxt(452, 142, 'gas · S° 213.7', 12, fpC.ink),
        pcTxt(452, 166, '1 molecule', 12, fpC.mid),
        pcTxt(528, 132, '+', 16, fpC.ink, 'middle', '700'),
        pcBox(540, 84, 128, 100, fpC.panel2, fpC.orange, 8),
        pcTxt(604, 118, '2 H₂O(l)', 15, fpC.ink, 'middle', '700'),
        pcTxt(604, 142, 'liquid · S° 69.9 each', 12, fpC.ink),
        pcTxt(604, 166, '2 × 69.9 = 139.8', 12, fpC.mid),
        pcCircle(380, 260, 42, fpC.panel, fpC.amber, 2),
        pcTxt(380, 266, '−242.8', 17, fpC.ink, 'middle', '700'),
        pcTxt(380, 318, 'J K⁻¹ mol⁻¹ for the equation as written', 12, fpC.mid),
        pcTxt(380, 348, '(213.7 + 139.8) − (186.3 + 410.0) = 353.5 − 596.3 = −242.8', 13, fpC.ink),
        pcTxt(380, 376, 'three gas molecules in, one gas molecule out plus liquid: the census collapses, ΔS is negative', 12.5, fpC.ink),
      ]) },
    { kind: 'para', text: 'Ammonia formation runs the same arithmetic on a subtler cast: N₂ + 3 H₂ → 2 NH₃, every species a gas, no phase change anywhere to blame. Reactants: $191.6 + 3 \\\times 130.7 = 583.7$; products: $2 \\\times 192.8 = 385.6$; the difference is $\\\Delta S_r = 385.6 - 583.7 = -198.1$ J K⁻¹ mol⁻¹. Four gas molecules enter, two leave — and the mole collapse swamps everything else. Notice the honest subtlety: two ammonia molecules are bigger and more complex than the four small ones they replace, and the complexity dial alone would have guessed the census wider. It is not. Four homes collapsing into two is the bigger fact, and −198.1 is its size. The exercise set rebuilds this ledger step by step with its census drawn.' },
    { kind: 'para', text: 'The guess earns its keep by being checkable — and by having edges you can name. When the gas-mole count TIES, the first dial goes silent and the smaller dials take over: equal gas moles with heavier or more-atomed products usually push ΔS positive, a revision the mass and complexity registers of section 2 price. When the count moves against a phase change, the phase override dominates — H₂ + ½O₂ → H₂O(l) sheds one and a half gas moles into a liquid and lands at $69.9 - (130.7 + 205.0/2) = -163.3$ J K⁻¹ mol⁻¹, negative on sight. And when a solid simply exhales a gas — CaCO₃ → CaO + CO₂ — the guess and the table agree at $39.8 + 213.7 - 92.9 = +160.6$: zero gas moles become one, and the census widens. Guess, then compute; never trust the guess past the subtraction.' },
    { kind: 'para', text: 'The equation-as-written rule has two consequences worth naming, because exams test both. Scale the equation and you scale the census: write the methane combustion with integer-free halves — ½ CH₄ + O₂ → ½ CO₂ + H₂O(l) — and every term in the ledger halves, landing at $-242.8/2 = -121.4$ J K⁻¹ mol⁻¹. Same reaction, different scaling, and the convention of the moment decides which number is the correct one to quote. Reverse the equation and the sign flips, for the same reason every Hess cycle in lesson 1.2 flipped: the reverse of a census collapse is a census widening, so CO₂(g) + 2 H₂O(l) → CH₄(g) + 2 O₂(g) carries $+242.8$ J K⁻¹ mol⁻¹. Signs belong to directions, never to substances — there is no such thing as methane having a negative entropy, only differences carrying the arrow’s sign. The table gives the census sizes; the equation gives the arrow; the subtraction gives the sign.' },
    { kind: 'callout', tone: 'exam', title: 'Predict the sign in three lines', text: 'Sign-prediction items are free marks if you run the drill: one, count gas moles on each side of the equation. Two, apply the phase override — any liquid or solid forming from gas pushes negative; any gas exhaling from a condensed phase pushes positive. Three, only when gas moles tie, weigh mass and complexity. Run the three lines on this lesson’s witnesses: vaporising water, one gas mole more, positive (+118.9 by the S-route). Ammonia formation, four gas moles to two, negative (−198.1). Limestone decomposition, zero gas moles to one, positive (+160.6). Sodium burning in chlorine, one gas mole to none with a lattice forming, negative. Every one of these is a subtraction you can now check.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · The Universe's Ledger                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Universe’s Ledger' },
    { kind: 'para', text: 'Everything so far audited the system alone, and the audit is incomplete — that is the second law’s sharpest edge. The surroundings are the rest of the universe; for the everyday reactions of this book they are a heat bath held at temperature T. When the system’s enthalpy changes by $\\\Delta H_{sys}$ at constant temperature, the bath absorbs the opposite heat, and its census change is one division again: $\\\Delta S_{surr} = -\\\Delta H_{sys}/T$. Exothermic systems (ΔH negative) dump heat into the bath and widen its census; endothermic systems suck heat out and narrow it. The surroundings’ ledger needs no molecular detail at all — just the enthalpy you already know, divided by the temperature, with a sign flip.' },
    { kind: 'para', text: 'Add the two ledgers and the second law takes its bookkeeping form: $\\\Delta S_{total} = \\\Delta S_{sys} + \\\Delta S_{surr}$, and a change runs spontaneously only when the total is positive. Reversible exchanges — the balanced knife-edge roads of section 3 — sit exactly at zero: whatever census the system gains, the surroundings lose, to the last decimal. No process anywhere leaves the total negative; a proposal that does is impossible, not merely difficult. This one inequality is the whole content of direction: the tea cools because the total widens, the reverse showing would narrow it, and nothing in the universe negotiates with that count.' },
    { kind: 'para', text: 'Now the witness that makes the ledger unforgettable. Iron rusts on a grand scale in the register NCERT problem 5.11 carries: the oxidation written as 4 Fe + 3 O₂ → 2 Fe₂O₃ with $\\\Delta_r H° = -1648$ kJ per equation and $\\\Delta S_{sys} = -549.4$ J K⁻¹ at 298 K. The system’s census collapses enormously — three gas moles of oxygen vanish into a solid oxide — and a census-only verdict would call rusting impossible. The surroundings disagree loudly: $\\\Delta S_{surr} = -(-1648000)/298 = +5530$ J K⁻¹, the bath’s census widening under 1648 kJ of released heat. The universe’s total is $+5530 - 549.4 = +4981$ J K⁻¹ — overwhelmingly positive, so the rusting runs. Lesson 1.4 will compress this exact accounting into one subtraction: $T \\\Delta S_{sys} = -163.7$ kJ, so $\\\Delta G = \\\Delta H - T \\\Delta S = -1648 + 163.7 = -1484.3$ kJ per equation — the same verdict at one glance.' },
    { kind: 'para', text: 'The reversible expansion from section 1 closes the loop from the other side. The system gained $+13.4$ J K⁻¹ (3989 divided by 298); the bath that supplied the heat lost exactly the same: $\\\Delta S_{surr} = -13.4$ J K⁻¹. The total is zero, to the last decimal — the signature of the reversible road. No real process sits on that knife edge; every actual expansion, reaction and rusting runs with the total strictly positive, and the further from zero, the more relentlessly one-way. Reversibility is not a kind of process you will meet in the lab; it is the boundary line the second law draws between possible and impossible, and every entropy number in this lesson is measured against it.' },
    { kind: 'para', text: 'The ledger also explains the temperature stories of section 3 with no new machinery. Ice melting above 0 °C is endothermic — the bath pays — yet spontaneous, because the system’s census gain (+22.1 per mole) outgrows the bath’s narrowing loss ($-6030/T$) once T is high enough that the division shrinks it. Below 0 °C the bath is colder, the loss per kelvin grows, and the narrowing wins: freezing runs. Same numbers, two temperatures, two directions — the denominator doing the deciding. The worked example below runs the ledger twice; the exercise set returns to the same ledger for the reversible expansion’s zero.' },
    { kind: 'para', text: 'Why can the surroundings’ share be computed from enthalpy alone, with no molecular detail? Because the bath is enormous: it absorbs or releases the system’s heat with almost no temperature change, so its census change is the same division that defined entropy — reversible heat over temperature — with the heat actually exchanged standing in for $q_{rev}$. At the contact surface the exchange is effectively reversible, the bath’s temperature barely moving, which is what licenses $\\\Delta S_{surr} = -\\\Delta H_{sys}/T$ as an honest number rather than an estimate. One honest limit: the universe itself has no bath around it and no vantage point outside, so “the entropy of the universe increases” is a verdict about every ledger you can actually write — system plus surroundings — not one more number you can compute.' },
    { kind: 'callout', tone: 'warn', title: 'ΔS_sys alone is never the verdict', text: 'The classic exam disaster: compute a negative ΔS for a reaction and declare it impossible. Iron oxidation is the standing counterexample — ΔS_sys = −549.4 J K⁻¹ and the rusting runs anyway, because the surroundings gained +5530. The system’s entropy is one column of a two-column ledger; spontaneity lives in the SUM. Whenever a question hands you an entropy change with no enthalpy, you are looking at an incomplete audit — say so, and reach for the surroundings’ share before saying anything about direction.' },
    { kind: 'example', title: 'The ice knife edge, worked twice', steps: [
      'Write the two shares: melting is endothermic, $\\\Delta H_{fus} = 6030$ J mol⁻¹, so the system gains $\\\Delta S_{sys} = +6030/273 = +22.1$ J K⁻¹ mol⁻¹ and the bath pays $\\\Delta S_{surr} = -6030/T$.',
      'Above the melting point, T = 298 K: the bath loses $6030/298 = 20.2$ J K⁻¹ mol⁻¹. Total: $+22.1 - 20.2 = +1.9$ J K⁻¹ mol⁻¹ — positive, so ice melts.',
      'Below the melting point, T = 263 K: the bath loses $6030/263 = 22.9$ J K⁻¹ mol⁻¹. Total: $+22.1 - 22.9 = -0.8$ J K⁻¹ mol⁻¹ — negative, so melting is impossible and freezing runs.',
      'Check the boundary: at exactly 273 K the two shares cancel, the total sits at zero, and ice and water coexist — the reversible knife edge in your freezer.',
      'Honesty note: carrying the 273 K transition value across a few degrees is the first-pass approximation — the heat-capacity correction is smaller than the verdict, and later chapters own it. The mechanism is the point: one division, $\\\Delta S_{surr} = -\\\Delta H/T$, turns one latent heat into a verdict that flips with temperature.',
    ], answer: 'Above 273 K the total is +1.9 J K⁻¹ mol⁻¹ and ice melts; below it the total is −0.8 and water freezes; at 273 K the total is zero and the phases coexist.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · The Third Law and the Zero                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Third Law and the Zero' },
    { kind: 'para', text: 'The last law of the lesson sets the floor everything stands on. Cool a perfect crystal toward absolute zero and its arrangements drain away one by one — vibrations still, positions locked — until at 0 K exactly one arrangement remains: every particle in its place, every energy share at its minimum. A census with a single member sits at the logarithm’s floor, and the third law states it outright: the entropy of a perfect crystal at absolute zero is zero. $S(0) = 0$. A crystal with one microstate has no census to widen, and the whole direction bookkeeping of this lesson rests on that floor.' },
    { kind: 'para', text: 'The zero is what makes the S° tables ABSOLUTE — the property that separates them from every enthalpy table you have met. Enthalpies can only be measured as differences; lesson 1.2 needed an element shelf of formation values because there is no known zero of enthalpy to stand on. Entropy has its zero, so each substance’s census can be measured from the floor up: warm the crystal in measured steps, add up $q/T$ slice by slice, through every phase change with its $\\\Delta H/T$, up to 298 K. The tabulated S° is that accumulation. When the table says graphite carries 5.7 and diamond 2.4, those are absolute census sizes measured from the same floor — which is exactly why you may add and subtract them across reactions with no shelf-building.' },
    { kind: 'para', text: 'The floor also polices the readings. No tabulated value can come out negative, because no substance can carry fewer arrangements than the one the perfect crystal owns; and every value in section 2’s table is bigger than zero because every real substance at 298 K sits above the floor. The dials of section 2 — rigidity, phase, mass, complexity — all measure the climb away from that single floor state, which is why the values behave so consistently once you know what they are counting. Even diamond, the most rigid crystal tabulated, is a measurable step above the floor at 2.4 J K⁻¹ mol⁻¹; nothing is ever all the way back down.' },
    { kind: 'callout', tone: 'definition', title: 'The third law, in one line', text: 'S(0 K, perfect crystal) = 0 — a perfect crystal at absolute zero owns exactly one arrangement, so its census is empty and its entropy is zero. Everything the S° tables report is measured upward from this floor, which is why standard entropies are absolute where standard enthalpies are only differences. One line of law buys the whole table’s additivity.' },
    { kind: 'para', text: 'Honesty note, because the floor has a known soft edge: a few real crystals freeze their disorder in place and arrive at 0 K still carrying a census — carbon monoxide is the classic witness, its C and O ends so nearly identical that the molecules orient randomly as they solidify and never quite settle. Such leftover width is called residual entropy, and it does not break the third law: the law speaks of a PERFECT crystal, and a crystal with frozen-in orientations is not perfect. The tables you use simply carry the small excess inside their values — one more reason the census dials of section 2 are measurements, not pure arithmetic.' },
    { kind: 'para', text: 'The zero also explains why this chapter’s language could be so confident. When section 2 said steam’s census is 188.8 wide, that was not a comparison dressed up as a measurement — it was a measurement from a shared floor, the same floor every other value in the table stood on. Differences of absolute numbers are honest differences; differences of arbitrary registers, like the element shelf that formation enthalpies needed in lesson 1.2, are bookkeeping conventions. Direction deserves the honest kind, because direction is what the universe actually keeps.' },
    { kind: 'para', text: 'The exam register closes the lesson by re-running its witnesses as sign predictions, the way NCERT’s own exercises do. Vaporising water at 298 K: liquid census to gas census, $188.8 - 69.9 = +118.9$ — positive, gas wins. Freezing water: the fusion ledger reversed, −22.1 per mole at 273 K — negative, census collapses. Decomposing limestone, CaCO₃ → CaO + CO₂: $39.8 + 213.7 - 92.9 = +160.6$ — a solid exhales a gas, the widest positive a table can hand you. Burning sodium, 2 Na + Cl₂ → 2 NaCl: $144.2 - 325.5 = -181.3$ — a gas swallowed into a lattice. Four predictions, four subtractions, all checkable — and every one of them a direction the universe actually keeps.' },
    { kind: 'para', text: 'Stand back and the lesson is one machine with five moving parts. Direction is a count: the second law says a change runs when the total census widens. Entropy $S$ keeps the count, defined by the reversible division $\\\Delta S = q_{rev}/T$, and the tables report each substance’s census absolutely from the third law’s floor. Phase changes bill the widening by one division, reactions by one subtraction, and the universe’s ledger adds the surroundings’ share to decide what actually runs. Lesson 1.4 compresses the whole ledger into the Gibbs engine, $\\\Delta G = \\\Delta H - T \\\Delta S$ — you have already watched it price iron rusting at −1484.3 kJ per equation. The census is the machine; the engine is its compression; direction is what both are for.' },
    { kind: 'quiz', items: [
      { q: 'A cup of hot tea stands on a cold bench and cools. What does the FIRST law alone say about the reverse showing — the tea warming itself by drawing energy from the room?', options: ['Nothing against it — the reverse balances energy perfectly; direction lies outside the first law, in the second', 'It forbids the reverse, because energy cannot flow from a colder body to a hotter one', 'It permits the reverse and even predicts how fast the tea re-warms', 'It forbids the reverse unless the room is warmer than the tea'], answer: 0, explain: 'Run the books on the reverse showing: every joule is still accounted for, ΔU nets zero, and no conservation law complains. The first law audits energy only; direction is the second law’s census verdict — which is why the tea’s reverse showing, though perfectly legal on energy, never happens.' },
      { q: 'Which set of standard-molar-entropy comparisons is correct at 298 K?', options: ['diamond (2.4) > graphite (5.7), because a tetrahedral cage packs atoms more tightly', 'H₂O(g) (69.9) > H₂O(l) (188.8), because gas molecules move faster', 'He (146.3) > Ne (126.2), because helium is the lighter atom', 'graphite (5.7) > diamond (2.4), H₂O(g) (188.8) > H₂O(l) (69.9), and Ne (146.3) > He (126.2)'], answer: 3, explain: 'Rigidity puts graphite above diamond — sliding sheets widen the census beyond a rigid tetrahedral cage. Phase puts steam far above liquid water — owning the whole container beats owning one lattice site. Mass puts neon above helium — heavier particles pack more arrangements into the same energy window. Option 3 is the only choice that reads all three dials the right way.' },
      { q: 'Water vaporises at 373 K with ΔH_vap = 41000 J mol⁻¹. What is ΔS_vap, and what does the number measure?', options: ['41000/373 = 109.9 J K⁻¹ mol⁻¹ — the census widening when the liquid’s crowd empties into the whole box', '41000 × 373 = 15.3 million J K⁻¹ mol⁻¹ — heat multiplied by temperature', '41000/298 = 137.6 J K⁻¹ mol⁻¹ — the latent heat divided by room temperature', '−41000/373 = −109.9 J K⁻¹ mol⁻¹ — negative because vaporising loses order'], answer: 0, explain: 'At the transition temperature the two phases sit in equilibrium, the exchange is reversible, and the whole latent heat goes into widening the census at pinned T — one division: 41000/373 = 109.9 J K⁻¹ mol⁻¹. Dividing by 298 answers a different question, multiplying is not the machine, and the sign is positive because vaporising widens the census.' },
      { q: 'For CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l), ΔS_r = −242.8 J K⁻¹ mol⁻¹. Which census statement is the honest reason for the sign?', options: ['The reaction is exothermic, and exothermic reactions always carry negative entropy changes', 'Carbon dioxide is heavier than methane, so the products carry less entropy', 'The water product sits at a higher temperature than the reactants, which collapses the census', 'Three gas molecules on the left become one gas molecule plus liquid on the right — the census collapses, and liquid water’s 69.9 each cannot replace two oxygens at 205.0 each'], answer: 3, explain: 'Count the census: three gas molecules go in, one comes out, and the two product waters are liquid at 69.9 each — far below the 205.0 each the two oxygens carried. The subtraction (213.7 + 139.8) − (186.3 + 410.0) lands at −242.8. Exothermicity prices the SURROUNDINGS’ share, not the system’s; the system’s sign here is read straight off the phase and mole counts.' },
      { q: 'Iron oxidation (4 Fe + 3 O₂ → 2 Fe₂O₃) carries ΔS_sys = −549.4 J K⁻¹ at 298 K, yet rusting runs. Why?', options: ['Because the system’s entropy only looks negative — oxides are actually more disordered than metals', 'Because the surroundings gain ΔS_surr = −(−1648000)/298 = +5530 J K⁻¹, and the universe’s total of +4981 J K⁻¹ is positive — spontaneity lives in the total', 'Because the reaction is fast enough to overcome the negative entropy change', 'Because the negative ΔS_sys only applies above 298 K and reverses at room temperature'], answer: 1, explain: 'The second law’s verdict is the universe’s ledger: the bath widens by 1648 kJ ÷ 298 K = +5530 J K⁻¹, swamping the system’s −549.4, and the total of +4981 J K⁻¹ is decisively positive. Speed has nothing to do with direction, the census collapse of the system is real, and lesson 1.4 compresses the same audit into ΔG = −1648 + 163.7 = −1484.3 kJ per equation.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Use the standard entropy table to compute ΔS for H₂O(l) → H₂O(g) at 298 K by the S-route, and state what the number measures.', solution: [
          'Read the two accounts: S°(H₂O, l) = 69.9 J K⁻¹ mol⁻¹ and S°(H₂O, g) = 188.8 J K⁻¹ mol⁻¹.',
          'Apply the reaction rule: ΔS = S(products) − S(reactants) = 188.8 − 69.9.',
          'Subtract: 188.8 − 69.9 = 118.9 J K⁻¹ mol⁻¹.',
          'Read the number: it is the census gap between liquid water and steam at 298 K — the room a gas owns that a liquid never sees. The bill for boiling at 373 K is the different pinned number 109.9; the two answer different questions, so never mix them in one sum.',
        ], answer: 'ΔS = 188.8 − 69.9 = +118.9 J K⁻¹ mol⁻¹ — the liquid-to-steam census gap at 298 K.' },
        { q: 'Compute the entropy of fusion and the entropy of vapourisation of water from the transition data (6030 J mol⁻¹ at 273 K; 41000 J mol⁻¹ at 373 K), and explain why the second is nearly five times the first.', solution: [
          'Fusion: divide latent heat by transition temperature — ΔS_fus = 6030/273 = 22.1 J K⁻¹ mol⁻¹.',
          'Vapourisation: ΔS_vap = 41000/373 = 109.9 J K⁻¹ mol⁻¹.',
          'Ratio: 109.9/22.1 = 4.98 — just under five.',
          'Explain the gap: melting only unlocks the lattice into a touching crowd; vaporising empties the crowd into the whole container. The room a gas owns is nearly five censuses wider than the crowd a liquid forms — and the higher transition temperature actually shrank the second bill, since each joule counts for less at 373 K than at 273 K.',
        ], answer: 'ΔS_fus = 22.1 J K⁻¹ mol⁻¹; ΔS_vap = 109.9 J K⁻¹ mol⁻¹; ratio 4.98 — vaporising opens the whole box, melting only unlocks the lattice.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute ΔS_r for N₂(g) + 3 H₂(g) → 2 NH₃(g) using S°(N₂) = 191.6, S°(H₂) = 130.7 and S°(NH₃) = 192.8 J K⁻¹ mol⁻¹, and connect the sign to the gas-mole census.', solution: [
          'Products first: 2 NH₃ carries 2 × 192.8 = 385.6 J K⁻¹ mol⁻¹.',
          'Reactants: 1 N₂ + 3 H₂ carries 191.6 + 3 × 130.7 = 191.6 + 392.1 = 583.7 J K⁻¹ mol⁻¹.',
          'Subtract: ΔS_r = 385.6 − 583.7 = −198.1 J K⁻¹ mol⁻¹ for the equation as written.',
          'Read the sign: four gas molecules become two — the mole collapse decides, even though two NH₃ molecules are more complex than the four small reactants. Complexity loses to mole count here: the first dial does the work, and −198.1 is its size.',
        ], answer: 'ΔS_r = 385.6 − 583.7 = −198.1 J K⁻¹ mol⁻¹ — four gas moles collapse to two, and the census narrows.', figures: [{ caption: 'The ammonia-formation census: one N₂ and three H₂ carry 583.7 J K⁻¹ mol⁻¹ between them; two NH₃ carry 385.6. Four gas molecules collapse to two, and the pinned read-out is −198.1 J K⁻¹ mol⁻¹.', svg: fphysC(760, 250, 'Ammonia formation census: N2 at 191.6 plus three H2 at 130.7 each total 583.7, two NH3 total 385.6, read-out minus 198.1 J K per mole', [
              pcTxt(380, 30, 'the ammonia-formation census: 4 gas molecules in → 2 out', 14, fpC.tealInk),
              pcTxt(380, 50, 'N₂ + 3 H₂ → 2 NH₃ — count each side, subtract, keep the sign', 12, fpC.mid),
              pcBox(40, 64, 120, 96, fpC.paper, fpC.sep, 8),
              pcTxt(100, 96, 'N₂', 15, fpC.ink, 'middle', '700'),
              pcTxt(100, 118, 'gas · S° 191.6', 12, fpC.ink),
              pcTxt(172, 112, '+', 16, fpC.ink, 'middle', '700'),
              pcBox(184, 64, 140, 96, fpC.paper, fpC.sep, 8),
              pcTxt(254, 96, '3 H₂', 15, fpC.ink, 'middle', '700'),
              pcTxt(254, 118, 'gas · S° 130.7 each', 12, fpC.ink),
              pcTxt(254, 142, '3 × 130.7 = 392.1', 12, fpC.mid),
              pcArrow(336, 112, 372, 112),
              pcBox(380, 64, 150, 96, fpC.panel2, fpC.orange, 8),
              pcTxt(455, 96, '2 NH₃', 15, fpC.ink, 'middle', '700'),
              pcTxt(455, 118, 'gas · S° 192.8 each', 12, fpC.ink),
              pcTxt(455, 142, '2 × 192.8 = 385.6', 12, fpC.mid),
              pcArrow(540, 112, 576, 112),
              pcCircle(640, 112, 38, fpC.panel, fpC.amber, 2),
              pcTxt(640, 118, '−198.1', 16, fpC.ink, 'middle', '700'),
              pcTxt(380, 196, '385.6 − 583.7 = −198.1 J K⁻¹ mol⁻¹', 13, fpC.ink),
              pcTxt(380, 224, 'four gas molecules in, two out — the census narrows, mole count beats complexity', 12.5, fpC.ink),
            ]) }] },
        { q: 'Compute ΔS_r for 2 Na(s) + Cl₂(g) → 2 NaCl(s) using S°(Na) = 51.2, S°(Cl₂) = 223.1 and S°(NaCl) = 72.1 J K⁻¹ mol⁻¹, and predict the sign from the gas-mole census before you subtract.', solution: [
          'Predict first: the left side carries one mole of gas (Cl₂ at 223.1); the right carries none — a gas swallowed into an ionic lattice. Guess: negative.',
          'Products: 2 NaCl carries 2 × 72.1 = 144.2 J K⁻¹ mol⁻¹.',
          'Reactants: 2 Na + 1 Cl₂ carries 2 × 51.2 + 223.1 = 102.4 + 223.1 = 325.5 J K⁻¹ mol⁻¹.',
          'Subtract: ΔS_r = 144.2 − 325.5 = −181.3 J K⁻¹ mol⁻¹ for the equation as written — the guess confirmed, and its size is the census the chlorine gas gave up by locking into the lattice.',
        ], answer: 'ΔS_r = 144.2 − 325.5 = −181.3 J K⁻¹ mol⁻¹ — one gas mole swallowed into a lattice, exactly as the census guess said.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Run the full universe ledger on iron oxidation: 4 Fe + 3 O₂ → 2 Fe₂O₃ with ΔrH° = −1648 kJ per equation and ΔS_sys = −549.4 J K⁻¹ at 298 K. Compute the surroundings’ share, the total, and the compressed ΔG verdict; then state why the reaction runs despite the census collapse.', solution: [
          'System’s column: ΔS_sys = −549.4 J K⁻¹ — three gas moles of oxygen vanish into a solid oxide, and a census-only audit would call the change impossible.',
          'Surroundings’ column: ΔS_surr = −ΔH_sys/T = −(−1648000)/298 = +5530 J K⁻¹ — the bath’s census widens under 1648 kJ of released heat.',
          'Total: ΔS_total = +5530 − 549.4 = +4981 J K⁻¹ — decisively positive, so the second law’s verdict is RUN.',
          'Compressed form: T ΔS_sys = 298 × (−549.4)/1000 = −163.7 kJ, so ΔG = ΔH − TΔS = −1648 + 163.7 = −1484.3 kJ per equation — negative at a glance, the same ledger in one subtraction (lesson 1.4’s engine).',
          'Read the witness: the enthalpy drive dominates the census collapse. The surroundings’ +5530 swamps the system’s −549.4 roughly tenfold — the pattern that makes almost every strongly exothermic reaction spontaneous.',
        ], answer: 'ΔS_surr = +5530 J K⁻¹; ΔS_total = +4981 J K⁻¹ > 0, so the rusting runs; ΔG = −1648 + 163.7 = −1484.3 kJ per equation — ΔH dominates ΔS.', figures: [{ caption: 'The iron-oxidation universe ledger: the system’s census collapses by −549.4 J K⁻¹ while the bath gains +5530 from 1648 kJ of released heat; the total +4981 J K⁻¹ runs the reaction, and the compressed ΔG reads −1484.3 kJ per equation.', svg: fphysC(760, 300, 'Universe ledger for iron oxidation: system column minus 549.4 J K per mole, surroundings column plus 5530, total disc plus 4981, compressed verdict minus 1484.3 kJ', [
              pcTxt(380, 30, 'the universe ledger: two columns, one verdict', 14, fpC.tealInk),
              pcTxt(380, 50, 'ΔS_total = ΔS_sys + ΔS_surr — positive runs, zero balances, negative never', 12, fpC.mid),
              pcBox(40, 70, 300, 120, fpC.paper, fpC.sep, 8),
              pcTxt(190, 92, 'SYSTEM', 12.5, fpC.mid, 'middle', '700'),
              pcTxt(190, 116, 'ΔS_sys = −549.4 J K⁻¹', 13, fpC.ink),
              pcTxt(190, 140, '3 gas mol → solid oxide', 12, fpC.mid),
              pcTxt(190, 162, 'the census collapses', 12, fpC.mid),
              pcTxt(357, 130, '+', 16, fpC.ink, 'middle', '700'),
              pcBox(375, 70, 300, 120, fpC.paper, fpC.sep, 8),
              pcTxt(525, 92, 'SURROUNDINGS', 12.5, fpC.mid, 'middle', '700'),
              pcTxt(525, 116, 'ΔS_surr = +5530 J K⁻¹', 13, fpC.ink),
              pcTxt(525, 140, '1648 kJ ÷ 298 K', 12, fpC.mid),
              pcTxt(525, 162, 'the census widens', 12, fpC.mid),
              pcArrow(380, 196, 380, 214),
              pcCircle(380, 250, 34, fpC.panel, fpC.amber, 2),
              pcTxt(380, 256, '+4981', 16, fpC.ink, 'middle', '700'),
              pcTxt(430, 246, 'total > 0 → the rusting runs', 12.5, fpC.ink, 'start'),
              pcTxt(430, 268, 'ΔG = −1648 + 163.7 = −1484.3 kJ', 12.5, fpC.tealInk, 'start'),
            ]) }] },
        { q: 'One mole of an ideal gas expands reversibly and isothermally at 298 K from 2 L to 10 L, absorbing 3989 J on the reversible road (lesson 1.1’s witness). Compute ΔS_sys, ΔS_surr and ΔS_total, and explain why reversibility puts the process exactly on the second law’s boundary.', solution: [
          'System’s share: ΔS_sys = q_rev/T = 3989/298 = +13.4 J K⁻¹ — the gas’s census widens with the volume, on the pinned arithmetic.',
          'Surroundings’ share: the bath supplies the 3989 J reversibly, so ΔS_surr = −3989/298 = −13.4 J K⁻¹ — its census narrows by exactly what the gas gained.',
          'Total: ΔS_total = +13.4 − 13.4 = 0, to the last decimal.',
          'Read the boundary: reversible means every stage balanced — no census wasted anywhere, the system’s gain and the bath’s loss cancelling exactly. The total sits at zero, the knife edge between the positive totals that run and the negative totals that never happen; a real expansion runs the total positive, and its distance from zero measures how one-way the real road is.',
        ], answer: 'ΔS_sys = +13.4 J K⁻¹, ΔS_surr = −13.4 J K⁻¹, ΔS_total = 0 — the reversible road rides the second law’s boundary exactly.' },
      ] },
    ] },
  ],
}

export const lessonFphys104: Lesson = {
  id: 'pchem-the-gibbs-engine',
  number: '1.4',
  title: 'The Gibbs Engine',
  concepts: ['Gibbs energy', 'spontaneity', 'the quadrant map', 'flip temperature', 'the equilibrium bridge', 'standard formation Gibbs energy', 'thermodynamics versus kinetics', 'maximum non-expansion work'],
  objectives: [
    'Define Gibbs energy as the one temperature-tagged number that weighs the enthalpy and entropy drivers together, ΔG = ΔH − TΔS, and read its sign as a verdict',
    'Classify any reaction onto the quadrant map from the signs of ΔH and ΔS, and compute the flip temperature T = ΔH/ΔS for the two temperature-divided cards',
    'Work the limestone decomposition completely — ΔH +178.3 kJ mol⁻¹, ΔS +160.6 J K⁻¹ mol⁻¹, ΔG(298) +130.4 kJ mol⁻¹ by two agreeing routes, flip ≈ 1110 K',
    'Run the equilibrium bridge both directions: ΔG° = −2.303 RT log K, with the ozone witness (+163 kJ mol⁻¹ from Kp 2.47 × 10⁻²⁹) and the Problem 5.13 witness (K = 2.4 × 10² from ΔG° −13.6)',
    'Use the ΔfG° formation table honestly — elements carry zero, products minus reactants, and the result must agree with the ΔH − TΔS engine within table rounding',
    'Separate the two registers a ΔG verdict touches: direction (thermodynamics, settled once) and speed (kinetics, a different chapter entirely)',
  ],
  prerequisites: ['pchem-hesss-craft', 'pchem-entropys-direction'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* Section 1 · Two Drivers, One Engine                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Drivers, One Engine' },
    { kind: 'para', text: 'Every reaction you have met so far answered one question at a time. Lesson 1.2 asked HOW MUCH: Hess’s craft turned a handful of measured combustions into any formation enthalpy you needed, and the ledger closed to the joule. Lesson 1.3 asked WHICH WAY: the entropy census counted how energy and matter disperse, and ΔS declared a direction. But reactions do not run one question at a time. Real chemistry carries both ledgers simultaneously — heat flows in or out AND particles order or disperse — and the two verdicts can point in opposite directions. This lesson builds the single number that weighs both at once, at a stated temperature, and that one number runs the rest of this book’s reaction register.' },
    { kind: 'para', text: 'Start with the sharpest disagreement you already own. Iron rusting — the oxidation 4 Fe + 3 O₂ → 2 Fe₂O₃ — carries ΔH = −1648 kJ mol⁻¹: heat pours out, and the energy driver says go, loudly. The same reaction carries ΔS = −549.4 J K⁻¹ mol⁻¹: dispersed gaseous oxygen is caged into an ordered oxide lattice, and the dispersion driver says stop — that much ordering is a huge entropy debt. So which ledger wins? Watch the world answer: gates rust, chains rust, whole cliffs of iron rust. The honest conclusion is not that one driver always beats the other. It is that the verdict depends on TEMPERATURE, and neither of the two numbers you own so far can price that dependence alone.' },
    { kind: 'para', text: 'What the two seats left you is a pair of dials and no instrument to combine them. What you need is one number that weighs the enthalpy ledger AND the entropy ledger at a stated temperature — because the entropy ledger’s weight genuinely changes with temperature. Heat dumped into the surroundings buys more entropy at 298 K than the same heat at 1000 K: the surroundings’ gain is −ΔH divided by T, so a bigger T returns less ordering credit per kilojoule. Temperature is the exchange rate between the two currencies, and any honest referee must carry it inside the arithmetic rather than bolt it on afterwards.' },
    { kind: 'para', text: 'The instrument is Gibbs energy. For a reaction at temperature T, define $\\Delta G = \\Delta H - T\\Delta S$ — the enthalpy change minus the entropy change multiplied by the temperature that prices it. The definition carries its units honestly: keep ΔH in kJ mol⁻¹ and convert ΔS to kJ K⁻¹ mol⁻¹ (divide the tabulated J value by 1000) before multiplying by T. The sign of ΔG is the whole verdict. ΔG < 0 and the combined ledger sits downhill — the reaction can proceed, whether or not anyone has found the route yet. ΔG > 0 and it sits uphill: only the reverse runs. ΔG = 0 exactly, and the drivers cancel — that register is equilibrium, where forward and reverse proceed at identical pace.' },
    { kind: 'para', text: 'Run the engine on the iron witness and the disagreement dissolves. At 298 K the entropy debt is priced at $T\\Delta S = 298 \\times (-0.5494) = -163.7$ kJ mol⁻¹ — the ordering claws back 163.7 of the 1648 kJ the oxidation pays out. The engine nets the two: ΔG = −1648 + 163.7 = −1484.3 kJ mol⁻¹, still enormously negative. Energy wins this round by an order of magnitude, which is why rust wins on Earth. But notice the terms are not symmetric: ΔH is roughly fixed while the penalty TΔS grows in strict proportion to T. Push T high enough and ANY entropy debt becomes unpayable — and that one line of reasoning is the flip temperature this lesson’s whole geography hangs on.' },
    { kind: 'para', text: 'Two disciplines before the map. First, ΔG is a state function computed from state functions: its value depends only on the two registers’ endpoints, never on the route between them — which is exactly why a table can hand you a verdict with no experiment at all. Second, ΔG < 0 is a licence, not a schedule: it says the reaction CAN proceed and says nothing about how fast. Section 5 owns that distinction properly; carry it loosely until then.' },
    { kind: 'callout', tone: 'insight', title: 'The two-driver ledger, in one breath', text: 'Every reaction carries two drivers: enthalpy (heat out is favourable) and entropy (dispersion is favourable). Gibbs energy prices them in one line — ΔG = ΔH − TΔS — with temperature as the exchange rate between them. Negative ΔG means the combined ledger sits downhill and the reaction can proceed; zero means equilibrium; positive means the reverse owns the register. When the two drivers agree, the verdict is permanent. When they disagree, temperature decides which voice is louder — and that decision has an address: the flip temperature.' },
    { kind: 'callout', tone: 'historical', title: 'Yale, 1873–1878: the engine’s architect', text: 'Josiah Willard Gibbs, professor of mathematical physics at Yale, built the engine in a run of papers from 1873 to 1878, the longest titled On the Equilibrium of Heterogeneous Substances. The work was dense, quiet and decades ahead of its audience: American journals barely noticed it, and the register only caught fire when Ostwald translated it into German in 1892 and Le Chatelier into French soon after. The energy function ΔH − TΔS carries his name — Gibbs energy, still often called Gibbs free energy — and the equilibrium bridge of section 4 is his construction too. One of the most consequential instruments in chemistry very nearly sat unread in a library drawer.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · The Quadrant Map                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Quadrant Map' },
    { kind: 'para', text: 'Four sign combinations, four cards. The Gibbs engine sorts every reaction in this chapter onto a two-sign map: ΔH across (negative on the left, positive on the right) and ΔS up (positive on top, negative below). Figure A draws all four cards with their verdicts. The whole skill of this section is reading a reaction onto the correct card in ten seconds: signs first, temperature second, verdict third.' },
    { kind: 'figure', caption: 'The quadrant map: the signs of ΔH and ΔS pick each reaction’s card, and the flip temperature T = ΔH/ΔS divides the two split cards — the −50 kJ witness flips at 500 K, limestone at 1110 K.', svg: fphysD(760, 560, 'The quadrant map of Gibbs spontaneity with four cards: always spontaneous when dH is negative and dS positive, never spontaneous when both signs flip, and two temperature-divided cards split at the flip temperature — the minus fifty kilojoule witness at 500 kelvin and limestone at 1110 kelvin', [
        pdTxt(380, 30, 'the quadrant map: ΔG = ΔH − TΔS sorts every reaction into a card', 14, fpD.tealInk),
        pdTxt(380, 50, 'ΔH across, ΔS up — the signs pick the card, temperature splits the divided cards', 12, fpD.mid),
        pdLine(380, 70, 380, 532, fpD.ink, 1.2),
        pdLine(28, 301, 732, 301, fpD.ink, 1.2),
        pdBox(32, 74, 328, 218, fpD.paper, fpD.sep, 10),
        pdTxt(196, 104, 'ALWAYS SPONTANEOUS', 15, fpD.green, 'middle', '700'),
        pdTxt(196, 126, 'ΔH < 0 · ΔS > 0', 13, fpD.ink, 'middle', '700'),
        pdTxt(196, 148, 'both drivers pull downhill at once:', 12.5, fpD.mid),
        pdTxt(196, 166, 'ΔG = ΔH − TΔS stays negative', 12.5, fpD.ink),
        pdTxt(196, 188, 'at every temperature — no flip exists', 12, fpD.mid),
        pdTxt(196, 214, 'border witness: free expansion,', 12, fpD.ink),
        pdTxt(196, 232, 'ΔH ≈ 0, ΔS +13.4 J K⁻¹ mol⁻¹,', 12, fpD.ink),
        pdTxt(196, 250, 'so ΔG stays negative at every T', 12, fpD.ink),
        pdBox(400, 74, 328, 218, fpD.paper, fpD.sep, 10),
        pdTxt(564, 104, 'SPONTANEOUS ABOVE THE FLIP', 14, fpD.amber, 'middle', '700'),
        pdTxt(564, 126, 'ΔH > 0 · ΔS > 0', 13, fpD.ink, 'middle', '700'),
        pdTxt(564, 148, 'heat in — but dispersion pays it back', 12.5, fpD.mid),
        pdTxt(564, 166, 'once T passes the flip T = ΔH/ΔS', 12.5, fpD.ink),
        pdLine(484, 190, 644, 180, fpD.orange, 1.8, '5 4'),
        pdPill(564, 214, '1110 K'),
        pdTxt(564, 244, 'limestone: ΔH +178.3, ΔS +160.6', 12, fpD.ink),
        pdTxt(564, 262, 'water boiling: flip ≈ 370 K (true: 373 K)', 12, fpD.ink),
        pdBox(32, 310, 328, 218, fpD.paper, fpD.sep, 10),
        pdTxt(196, 340, 'SPONTANEOUS BELOW THE FLIP', 14, fpD.amber, 'middle', '700'),
        pdTxt(196, 362, 'ΔH < 0 · ΔS < 0', 13, fpD.ink, 'middle', '700'),
        pdTxt(196, 384, 'heat out — but ordering charges rent', 12.5, fpD.mid),
        pdTxt(196, 402, 'that grows with T: runs while T < ΔH/ΔS', 12.5, fpD.ink),
        pdLine(116, 430, 276, 420, fpD.orange, 1.8, '5 4'),
        pdPill(196, 450, '500 K'),
        pdTxt(196, 480, 'witness: ΔH −50, ΔS −100 J K⁻¹ mol⁻¹', 12, fpD.ink),
        pdTxt(196, 498, 'iron rusting: ΔS −549.4, flip ≈ 3000 K', 12, fpD.ink),
        pdTxt(196, 516, 'so iron rusts at every practical temperature', 12, fpD.ink),
        pdBox(400, 310, 328, 218, fpD.paper, fpD.sep, 10),
        pdTxt(564, 340, 'NEVER SPONTANEOUS', 15, fpD.red, 'middle', '700'),
        pdTxt(564, 362, 'ΔH > 0 · ΔS < 0', 13, fpD.ink, 'middle', '700'),
        pdTxt(564, 384, 'both drivers pull uphill at once:', 12.5, fpD.mid),
        pdTxt(564, 402, 'ΔG = ΔH − TΔS stays positive', 12.5, fpD.ink),
        pdTxt(564, 424, 'no temperature rescues the forward', 12, fpD.mid),
        pdTxt(564, 442, 'direction — only the reverse runs', 12, fpD.mid),
        pdTxt(564, 468, 'witness: the reverse of every', 12, fpD.ink),
        pdTxt(564, 486, 'always-spontaneous reaction', 12, fpD.ink),
        pdTxt(380, 552, 'ΔH < 0 left · ΔH > 0 right · ΔS > 0 up · ΔS < 0 down — signs pick the card, T divides the splits', 12.5, fpD.ink),
      ]) },
    { kind: 'para', text: 'Two cards never consult a thermometer. Top-left — ΔH < 0 with ΔS > 0 — heat out AND dispersion up: both drivers pull downhill, ΔG = ΔH − TΔS stays negative at every temperature, and no flip exists. The register’s cleanest witness sits on this card’s edge: the free expansion of lesson 1.1, where an ideal gas spreads into a vacuum with ΔH ≈ 0 and ΔS = +13.4 J K⁻¹ mol⁻¹ — the engine returns ΔG = −T × 0.0134, negative at every positive temperature, which is exactly why the gas needs no push at all. Bottom-right is the same verdict inverted: ΔH > 0 with ΔS < 0, both drivers uphill, ΔG positive at every temperature, never spontaneous. Nothing you do to the temperature rescues the forward direction; only the reverse reaction — an always-card reaction — can run.' },
    { kind: 'para', text: 'The two diagonal cards are where temperature earns its seat at the table. Bottom-left — ΔH < 0 with ΔS < 0 — heat out but ordering in: the enthalpy driver pays and the entropy driver charges, and the charge grows in strict proportion to T. Set ΔG = ΔH − TΔS = 0 and solve: $T_{\\text{flip}} = \\Delta H / \\Delta S$ — the flip temperature, where the two drivers exactly cancel. Below it ΔG is negative and the reaction runs; above it the entropy bill outgrows the enthalpy payout and the reverse takes over. Top-right — ΔH > 0 with ΔS > 0 — is the same bargain mirrored: heat must be paid in, but dispersion pays it back at a rate set by T, so the reaction is refused below its flip and runs above it.' },
    { kind: 'para', text: 'Work the chapter’s own witness and watch the map compute. A reaction carries ΔH = −50 kJ mol⁻¹ and ΔS = −100 J K⁻¹ mol⁻¹ — heat out, ordering in, the bottom-left card, so a flip must exist: $T_{\\text{flip}} = 50000 / 100 = 500$ K. Probe below it: $\\Delta G(300) = -50 - 300 \\times (-0.100) = -20$ kJ mol⁻¹ — it runs. Probe above: $\\Delta G(600) = -50 + 60 = +10$ kJ mol⁻¹ — refused, and the reverse now owns the register. One reaction, two verdicts, divided cleanly at 500 K; on Figure A that reaction is the pill in the bottom-left card.' },
    { kind: 'para', text: 'The same arithmetic prices reactions you have already met, and the flip temperatures it returns are worth keeping as landmarks. Iron oxidation: 1648000 ÷ 549.4 ≈ 3000 K — the flip sits far above every temperature Earth offers, so rust wins everywhere here. Methane combustion: ΔS = −242.8 J K⁻¹ mol⁻¹ (three gas molecules collapse to one plus a liquid) against ΔH = −890.3 kJ mol⁻¹ gives 890300 ÷ 242.8 ≈ 3667 K — combustion is spontaneous below a furnace no domestic flame reaches. Water vapourisation is the finest check of all: ΔH = +44.01 kJ mol⁻¹ with ΔS = +118.9 J K⁻¹ mol⁻¹ puts the flip at 44010 ÷ 118.9 ≈ 370 K — and water actually boils at 373 K. The three-kelvin gap is the honest aside this book keeps making: ΔH and ΔS were tabulated at 298 K and drift slowly as T rises, so the engine’s first pass lands within one percent of the truth.' },
    { kind: 'para', text: 'So the working craft is a three-step scan, and it is the same scan in every costume the examiner wears. Read the signs of ΔH and ΔS and name the card. If the card is a divided one, compute the flip — with the unit trap disarmed first. Compare the probe temperature with the flip and read the verdict off the correct side. The exercises run this scan on all four cards, and the quiz holds the misreads up for inspection.' },
    { kind: 'callout', tone: 'warn', title: 'The unit trap in T = ΔH/ΔS', text: 'The flip formula only works when the two drivers share units: ΔH in kJ mol⁻¹ demands ΔS in kJ K⁻¹ mol⁻¹, so divide the tabulated J value by 1000 before dividing. Limestone’s flip is 178300 ÷ 160.6 ≈ 1110 K — not 178.3 ÷ 160.6 = 1.1 K, which would return absurd warmth and a wrong verdict. Make the conversion a reflex: the moment a J K⁻¹ mol⁻¹ value enters a Gibbs computation, it leaves as kJ.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · The Limestone Flip                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Limestone Flip' },
    { kind: 'para', text: 'The chapter’s full-length witness is the reaction sitting on every classroom shelf: limestone. Chalk, limestone and marble are all calcium carbonate, and every lime kiln in history exists to roast it into quicklime: CaCO₃ → CaO + CO₂. The question this section answers completely, from raw tables to verdict, is the one a kiln operator actually asks: at 298 K, in the cool register, does the decomposition run — and if not, where does the verdict change?' },
    { kind: 'para', text: 'Take the enthalpy ledger first, with lesson 1.2’s craft. The formation enthalpies are pinned: CaO −635.1, CO₂ −393.5, calcite (the mineral register of CaCO₃) −1206.9 kJ mol⁻¹. Products minus reactants: $\\Delta H = (-635.1 + (-393.5)) - (-1206.9) = -1028.6 + 1206.9 = +178.3$ kJ mol⁻¹. Strongly endothermic — a decomposition must be paid for in heat, as anyone who has watched a kiln burn fuel already suspects. But endothermic does not mean impossible; the second driver still has a vote.' },
    { kind: 'para', text: 'Now the entropy ledger, with lesson 1.3’s census. The standard molar entropies are CaO 39.8, CO₂ 213.7, calcite 92.9 J K⁻¹ mol⁻¹. Products minus reactants: $\\Delta S = 39.8 + 213.7 - 92.9 = +160.6$ J K⁻¹ mol⁻¹. The direction is unmistakable: a solid splits into a solid plus a GAS, and gas-forming is the most reliable dispersion win in the chapter. One driver demands payment (+178.3), the other drives forward (+160.6) — the top-right card of Figure A, spontaneous above the flip, refused below it.' },
    { kind: 'para', text: 'Figure B draws the engine’s output as a thermometer, and the first reading on it is the room-temperature verdict. At 298 K the entropy rebate has only been priced at $298.15 \\times 0.1606 = 47.9$ kJ mol⁻¹, so ΔG = 178.3 − 47.9 = +130.4 kJ mol⁻¹. Decisively positive: limestone holds together at room temperature, on a shelf, in a quarry, in the bones of a cathedral. No kiln, no quicklime — the engine refuses the decomposition at 298 K by a margin larger than most reaction enthalpies.' },
    { kind: 'figure', caption: 'The limestone flip thermometer, drawn to scale: ΔG = 178.3 − 0.1606·T descends from +130.4 kJ mol⁻¹ at 298 K, crosses zero on the light disc at 1110 K, and keeps falling — quicklime becomes the favoured register above the flip.', svg: fphysD(760, 480, 'The limestone flip thermometer drawn to scale: the line dG equals 178.3 minus 0.1606 times T falls from plus 130.4 at 298 kelvin, crosses zero at 1110 kelvin on a light disc badge, and keeps falling to about minus 63 at 1500 kelvin', [
        pdTxt(380, 28, 'the limestone flip thermometer: ΔG = 178.3 − 0.1606·T in kJ mol⁻¹', 14, fpD.tealInk),
        pdTxt(380, 48, 'CaCO₃ → CaO + CO₂ — the decomposition turns favourable above the 1110 K flip', 12, fpD.mid),
        pdPill(300, 72, 'T < 1110 K → ΔG > 0'),
        pdPill(613, 72, 'T > 1110 K → ΔG < 0'),
        pdRect(90, 90, 426.6, 310, '#fff7ed'),
        pdRect(516.6, 90, 193.4, 310, '#ecfdf5'),
        pdLine(90, 90, 710, 90, fpD.sep, 1),
        pdLine(90, 161.5, 710, 161.5, fpD.sep, 1),
        pdLine(90, 233.1, 710, 233.1, fpD.sep, 1),
        pdLine(90, 376.2, 710, 376.2, fpD.sep, 1),
        pdLine(90, 304.6, 710, 304.6, fpD.ink, 1.6),
        pdTxt(84, 94, '+180', 12, fpD.mid, 'end'),
        pdTxt(84, 165.5, '+120', 12, fpD.mid, 'end'),
        pdTxt(84, 237.1, '+60', 12, fpD.mid, 'end'),
        pdTxt(84, 308.6, '0', 12, fpD.ink, 'end', '700'),
        pdTxt(84, 380.2, '−60', 12, fpD.mid, 'end'),
        pdLine(90, 90, 90, 400, fpD.ink, 1.6),
        pdLine(90, 400, 710, 400, fpD.ink, 1.6),
        pdLine(90, 400, 90, 406, fpD.ink, 1.2), pdLine(214, 400, 214, 406, fpD.ink, 1.2), pdLine(338, 400, 338, 406, fpD.ink, 1.2),
        pdLine(462, 400, 462, 406, fpD.ink, 1.2), pdLine(586, 400, 586, 406, fpD.ink, 1.2), pdLine(710, 400, 710, 406, fpD.ink, 1.2),
        pdTxt(90, 420, '250', 12, fpD.ink), pdTxt(214, 420, '500', 12, fpD.ink), pdTxt(338, 420, '750', 12, fpD.ink),
        pdTxt(462, 420, '1000', 12, fpD.ink), pdTxt(586, 420, '1250', 12, fpD.ink), pdTxt(710, 420, '1500', 12, fpD.ink),
        pdLine(90, 139.9, 710, 380.6, fpD.orange, 2.5),
        pdDot(113.8, 149.0),
        pdPill(240, 120, 'ΔG(298) = +130.4'),
        pdTxt(280, 262, 'ΔG > 0: refused', 12, fpD.orange),
        pdTxt(580, 360, 'ΔG < 0: favoured', 12, fpD.green),
        pdCircle(516.6, 304.6, 26, fpD.white, fpD.amber, 2),
        pdTxt(516.6, 308.6, '1110 K', 12, fpD.ink, 'middle', '700'),
        pdLine(516.6, 330.6, 516.6, 400, fpD.ink, 1.2, '4 4'),
        pdTxt(400, 442, 'T in kelvin', 12.5, fpD.ink),
        pdTxt(400, 464, 'left of the flip ΔG > 0: calcite holds · right of it ΔG < 0: quicklime + CO₂ favoured', 12, fpD.mid),
      ]) },
    { kind: 'para', text: 'One number from one route is a claim; the same number from two independent routes is a result. The formation table of Gibbs energies — Lange’s register — carries ΔfG°(CaO) = −603.3, ΔfG°(CO₂) = −394.4, ΔfG°(calcite) = −1129.1 kJ mol⁻¹. Products minus reactants: (−603.3 − 394.4) − (−1129.1) = −997.7 + 1129.1 = +131.4 kJ mol⁻¹. The two routes agree within 1 kJ — 130.4 against 131.4 — and on Figure B’s scale the two answers are the same dot. The 0.98 kJ gap is table rounding, not physics: each table carries its own sig-figs and its own reference measurements. Chemguide’s independent register returns the same witness once more, at +178 kJ and +0.1604 kJ K⁻¹ mol⁻¹, computing +131 kJ at 293 K — the same dot again, at a slightly different temperature. When two routes and three tables land within a kilojoule of one another, the verdict is as solid as this book’s arithmetic gets.' },
    { kind: 'para', text: 'The thermometer’s real payload is the crossing. Set ΔG = 0 and solve: $T = \\Delta H / \\Delta S = 178300 / 160.6 \\approx 1110$ K. Below 1110 K the decomposition is uphill; above it, downhill — and the line keeps falling at 0.1606 kJ mol⁻¹ per kelvin, so at 1500 K ΔG sits near −62.6 kJ mol⁻¹ and the decomposition is firmly the favoured register. That crossing explains the geography of the lime industry: limestone sits inert in quarries at 298 K, and kilns are run well above 1110 K to force the flip. Quicklime plus carbon dioxide is not a worse register — it is a hotter one, and the driver arithmetic says so to the kelvin.' },
    { kind: 'para', text: 'Read the numbers back off Figure B and the engine’s structure is naked. At every temperature the verdict is +178.3 — the unpaid heat bill — minus 0.1606·T, the dispersion rebate. At 298 the rebate is 47.9 and the bill wins by 130.4. At 1110 the two cancel exactly. Above 1110 the rebate wins and the sign flips for good. One straight line, one crossing, one kiln industry’s worth of consequences.' },
    { kind: 'callout', tone: 'exam', title: 'The flip-temperature question', text: 'Flip-temperature questions are three-liners, and examiners set them because each line is a distinct skill. Line one: ΔH by products minus reactants from formation enthalpies — limestone gives +178.3 kJ mol⁻¹. Line two: ΔS the same way from entropy tables, converted to kJ K⁻¹ mol⁻¹ — +160.6 ÷ 1000. Line three: divide and STATE THE SIDE: T = ΔH/ΔS ≈ 1110 K, spontaneous above it because both drivers are positive, refused below. Full marks live on the final clause — a bare number without the side is half an answer.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · The Equilibrium Bridge                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Equilibrium Bridge' },
    { kind: 'para', text: 'So far ΔG has answered verdicts at a standard state: pure reactants becoming pure products, everything at 1 bar and 298 K. But a positive ΔG° does not mean NO products form — it means equilibrium sits on the reactant side, and the size of ΔG° measures how far. The Gibbs engine connects the verdict register to the position register with one line: $\\Delta G^\\circ = -2.303\\,RT\\log K$, where K is the equilibrium constant of the reaction and the logarithm is base ten. That line is the equilibrium bridge, and it runs in both directions.' },
    { kind: 'para', text: 'Read what the bridge charges. At 298 K the constant is 2.303 × 8.314 × 298 = 5705.8 J mol⁻¹ ≈ 5.706 kJ mol⁻¹, so every single unit of log K costs 5.706 kJ mol⁻¹ of ΔG°. A reaction with K = 1 sits exactly at equilibrium and carries ΔG° = 0. Push K down to 0.1 — log K = −1 — and the standard register is charged +5.7 kJ mol⁻¹; push K up to 10 and the register pays out 5.7. Ten powers of ten in K is 57 kJ mol⁻¹; twenty-nine is 163. The bridge prices distance-from-equilibrium in kilojoules, one decade at a time.' },
    { kind: 'para', text: 'The register’s ozone witness runs the bridge in its natural direction. NCERT Problem 5.12 gives Kp = 2.47 × 10⁻²⁹ for the formation 3 O₂ → 2 O₃ at 298 K — a number so small the reaction barely manufactures ozone at all. Convert: log Kp = −28.6, so ΔG° = −5.706 × (−28.6) = +163 kJ mol⁻¹. The verdict register confirms it independently: Lange’s formation table lists ΔfG°(O₃) = +163.2 kJ mol⁻¹, and the bridge returns 163.2 on the nose. Ozone is the rare compound that sits UPHILL of its elements — which is why stratospheric ozone exists only because sunlight pays the bill, and why it collapses back to O₂ the moment it can.' },
    { kind: 'para', text: 'Figure C lays the bridge out as a number line, and its reverse crossing is just as useful. NCERT Problem 5.13 hands you ΔG° = −13.6 kJ mol⁻¹ and asks for K. Run the bridge backwards: $\\log K = 13.6 / 5.706 = 2.38$, so $K = 10^{2.38} = 2.4 \\times 10^{2}$ — products dominate the register, exactly what a negative ΔG° promises. Two problems, one machine: +163 kJ mol⁻¹ buys a K near 10⁻²⁹, −13.6 buys one near 10², and the exchange rate is the same 5.706 kJ mol⁻¹ per decade in both directions.' },
    { kind: 'figure', caption: 'The equilibrium bridge at 298 K: every ΔG° lands on a log K — ozone’s +163 kJ mol⁻¹ pins Kp near 10⁻²⁹ (reactants rule), Problem 5.13’s −13.6 kJ mol⁻¹ lifts K to 2.4 × 10² (products rule).', svg: fphysD(760, 340, 'The K bridge number line at 298 kelvin: upper row reads dG standard in kilojoules per mole from plus 171 at log K minus 30 down to minus 171 at plus 30; ozone marks log K near minus 28.6 and Problem 5.13 marks log K at plus 2.38', [
        pdTxt(380, 28, 'the K bridge at 298 K: ΔG° = −2.303 RT log K', 14, fpD.tealInk),
        pdTxt(380, 48, 'log K = −ΔG° ÷ 5.706 — every standard Gibbs energy converts to an equilibrium register', 12, fpD.mid),
        pdTxt(380, 118, 'upper row: ΔG° in kJ mol⁻¹ · lower row: log K', 12, fpD.mid),
        pdTxt(70, 138, '+171', 12, fpD.mid), pdTxt(176.7, 138, '+114', 12, fpD.mid), pdTxt(283.3, 138, '+57', 12, fpD.mid),
        pdTxt(390, 138, '0', 12, fpD.ink, 'middle', '700'), pdTxt(496.7, 138, '−57', 12, fpD.mid), pdTxt(603.3, 138, '−114', 12, fpD.mid), pdTxt(710, 138, '−171', 12, fpD.mid),
        pdLine(390, 146, 390, 168, fpD.ink, 1.5),
        pdLine(70, 155, 710, 155, fpD.ink, 2.2),
        pdLine(70, 150, 70, 160, fpD.ink, 1.2), pdLine(176.7, 150, 176.7, 160, fpD.ink, 1.2), pdLine(283.3, 150, 283.3, 160, fpD.ink, 1.2),
        pdLine(390, 150, 390, 160, fpD.ink, 1.2), pdLine(496.7, 150, 496.7, 160, fpD.ink, 1.2), pdLine(603.3, 150, 603.3, 160, fpD.ink, 1.2), pdLine(710, 150, 710, 160, fpD.ink, 1.2),
        pdTxt(70, 180, '−30', 12, fpD.ink, 'middle', '700'), pdTxt(176.7, 180, '−20', 12, fpD.ink, 'middle', '700'), pdTxt(283.3, 180, '−10', 12, fpD.ink, 'middle', '700'),
        pdTxt(390, 180, '0', 12, fpD.ink, 'middle', '700'), pdTxt(496.7, 180, '+10', 12, fpD.ink, 'middle', '700'), pdTxt(603.3, 180, '+20', 12, fpD.ink, 'middle', '700'), pdTxt(710, 180, '+30', 12, fpD.ink, 'middle', '700'),
        pdTxt(215, 210, 'K < 1 — reactants dominate', 12, fpD.orange),
        pdTxt(545, 210, 'K > 1 — products dominate', 12, fpD.green),
        pdLine(84.9, 160, 84.9, 242, fpD.orange, 1.6, '4 4'),
        pdCircle(84.9, 258, 16, fpD.white, fpD.orange, 2),
        pdTxt(84.9, 262.5, 'O₃', 12.5, fpD.ink, 'middle', '700'),
        pdPill(222, 258, 'Kp = 2.47×10⁻²⁹ → ΔG° = +163', fpD.orange),
        pdLine(415.4, 160, 415.4, 242, fpD.teal, 1.6, '4 4'),
        pdCircle(415.4, 258, 16, fpD.white, fpD.teal, 2),
        pdTxt(415.4, 262.5, '13.6', 12, fpD.ink, 'middle', '700'),
        pdPill(540, 258, 'ΔG° = −13.6 → K = 2.4×10²', fpD.teal),
        pdTxt(380, 322, '5.706 kJ mol⁻¹ = 2.303 × 8.314 × 298 ÷ 1000 — the 298 K bridge constant', 12, fpD.ink),
      ]) },
    { kind: 'para', text: 'The bridge is what makes the formation table of Gibbs energies usable, and the convention is lesson 1.2’s ported over intact. Every element in its standard state carries ΔfG° = 0 — graphite, O₂, N₂, H₂, Na, Cl₂ all sit at zero by agreement — and every compound’s ΔfG° is the Gibbs energy of forming one mole of it FROM those elements, measured against that shared zero. Because formation is the common origin, any reaction’s standard Gibbs energy is products minus reactants with coefficients counted: $\\Delta_r G^\\circ = \\sum \\nu \\Delta_f G^\\circ(\\text{products}) - \\sum \\nu \\Delta_f G^\\circ(\\text{reactants})$. Section 3 already ran the machinery on limestone and landed +131.4; the table below is the shelf the machinery reads from.' },
    { kind: 'table', head: ['Substance', 'ΔfG° in kJ mol⁻¹', 'How to read the entry'], rows: [
      ['CO₂ (g)', '−394.4', 'burnt carbon: forming it from graphite and O₂ pays out heavily'],
      ['H₂O (l)', '−237.1', 'liquid water, deep and stable below its elements'],
      ['H₂O (g)', '−228.6', 'the vapour sits 8.5 kJ mol⁻¹ higher — the dispersion it carries is not free'],
      ['NH₃ (g)', '−16.4', 'barely negative: ammonia sits close to equilibrium with its elements'],
      ['NaCl (s)', '−384.1', 'the ionic lattice lands in a deep register'],
      ['C₂H₅OH (l)', '−174.8', 'ethanol: moderately stable against its elements'],
      ['glucose (s)', '−910.6', 'the deep store biology runs on — and combustion pays it all back'],
      ['O₃ (g)', '+163.2', 'the one positive entry: ozone is uphill of its elements, and the bridge says Kp ≈ 10⁻²⁹'],
    ] },
    { kind: 'para', text: 'Why does assigning elements zero work at all? Because Gibbs energy, like enthalpy, is only ever measured as a difference — ΔG is a state function, and state functions have no absolute altitude, only separations. Picking the elements as the shared origin is bookkeeping, not a claim that elements are worthless; it is the same agreement that made ΔfH tables usable in lesson 1.2, ported to a second register. The payoff is the same too: any reaction you can write, you can price — products minus reactants, one table, no calorimeter, no kiln.' },
    { kind: 'callout', tone: 'insight', title: 'One bridge, two registers', text: 'ΔG° and K are the same fact written in two languages. ΔG° = −2.303 RT log K converts a verdict into a position: at 298 K, every 5.706 kJ mol⁻¹ of ΔG° is exactly one power of ten in K. Ozone’s +163 kJ mol⁻¹ is Kp ≈ 10⁻²⁹ — reactants rule; Problem 5.13’s −13.6 kJ mol⁻¹ is K ≈ 240 — products rule. When the equilibrium chapter later asks where a reaction actually settles, this bridge is the road it arrives on.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Reading ΔG in the Real Register                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading ΔG in the Real Register' },
    { kind: 'para', text: 'The most misread number in the chapter is a negative ΔG. It does not say the reaction is running. It does not say the reaction is running soon. It says the register sits downhill — that the reaction CAN proceed — and that is all it says. The cleanest proof is one you can watch: rust. The engine priced iron oxidation at ΔG = −1484.3 kJ mol⁻¹ at 298 K, one of the most decisively negative verdicts in the whole Gibbs register, and yet the photograph beside this paragraph shows the consequence taking years to cross a chain. Spontaneity you can watch — moving at the speed of patience.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1-4-rust.webp', alt: 'Macro photograph of orange rust blooming across the twisted links of an old iron chain, the visible face of a Gibbs-decisive oxidation running at years per millimetre', caption: 'Spontaneity you can watch: the Gibbs engine signed iron rusting long ago — ΔG ≈ −1484 kJ mol⁻¹ — and kinetics sets the pace, millimetre by patient millimetre.' },
    { kind: 'para', text: 'Diamond makes the second, sharper witness. Graphite is carbon’s standard-state reference — ΔfG° = 0 by convention — and diamond sits slightly above that zero: the allotropic register diamond occupies is not the favoured one at 298 K. The engine’s verdict for diamond → graphite is therefore negative — the conversion is downhill — and yet every diamond ever handed down a generation is still a diamond. Two Gibbs-negative processes, rusting and graphitising, both licensed by the engine and both proceeding at speeds no laboratory session will ever display. The verdict register and the stopwatch register are simply different books.' },
    { kind: 'para', text: 'What stands between a licence and a pace is the activation barrier, and that barrier belongs to a different discipline: kinetics. The Gibbs engine reads only the endpoints — the altitude of reactants versus products — and declares the slope. Kinetics reads the road between them: the pass the molecules must climb, how many carry enough energy to climb it, and how often a climb ends in the product valley. Rusting is Gibbs-decisive and kinetically stingy: the pass is high, the climb is slow, and so the most decisively spontaneous reaction you own takes years to finish a sentence. The full machinery of barriers and rates is the kinetics chapters’ business — but from this lesson forward keep the two books separate: direction from ΔG, speed from kinetics, and never let one borrow the other’s vocabulary.' },
    { kind: 'para', text: 'A negative ΔG also carries a second, quieter meaning that the engine’s accounting makes natural: the Gibbs energy change is the MAXIMUM non-expansion work the reaction can deliver. A reaction with ΔG = −1484.3 kJ mol⁻¹ can hand over at most 1484.3 kJ mol⁻¹ of useful work — electrical, mechanical, chemical — before the ledger is spent, and the word maximum is doing the honest work: real machines harvest some fraction of the ceiling, never more than it. This first-pass statement is enough to explain why the register bothers with Gibbs energy at all — it is not merely a verdict but a price, the currency every engine, cell and battery later trades in.' },
    { kind: 'para', text: 'One more register habit worth owning: because ΔG is a state function, the number you quote does not depend on the route the reaction actually takes. The engine reads endpoints, tables supply endpoints, and the verdict follows — the route matters enormously to kinetics and to engineering, and not at all to the sign of ΔG. That route-independence is precisely why two independent tables could return the same limestone verdict within a kilojoule in section 3: state functions make table bookkeeping lawful, and the two-route agreement was the audit of that lawfulness.' },
    { kind: 'callout', tone: 'warn', title: 'ΔG < 0 is NOT “fast”', text: 'If you remember one misread from this lesson, make it this one. Negative ΔG licenses a process; the pace is kinetics’ property, set by the activation barrier — rust is the everyday proof, diamond the heirloom proof. Conversely, a positive ΔG does not mean nothing happens: it means the REVERSE runs, and the forward direction needs feeding — a kiln held above 1110 K, or sunlight paying for ozone. Say direction, say kinetics, or say both — never confuse them.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · The Exam Craft                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Craft' },
    { kind: 'para', text: 'Every Gibbs question this chapter’s examiner can set is one of three questions wearing different clothes. Question one: compute ΔG at 298 K. Question two: find the flip temperature. Question three: classify the quadrant and read the verdict at an arbitrary T. Master the three ladders and the chapter is yours; the worked witnesses below re-run the two you already own — the quadrant witness and the limestone flip — in exam format.' },
    { kind: 'para', text: 'Ladder one, compute ΔG at 298. Collect ΔH by formation sums (products minus reactants), collect ΔS the same way from entropy tables, convert ΔS to kJ K⁻¹ mol⁻¹, then price: ΔG = ΔH − TΔS at T = 298 — or 298.15 when the register is feeling precise; on these witnesses the difference is under 0.1 kJ. The limestone run: +178.3 − 298.15 × 0.1606 = +130.4 kJ mol⁻¹. Cross-check against the ΔfG° table whenever the question offers one: +131.4, agreement within 1 kJ, and say so — the honesty clause is worth marks in this book’s register.' },
    { kind: 'para', text: 'Ladder two, the flip temperature. Set ΔG = 0 and divide: T = ΔH/ΔS, units converted, SIDE stated. Limestone: 178300 ÷ 160.6 ≈ 1110 K, spontaneous above. The quadrant witness: 50000 ÷ 100 = 500 K, spontaneous below — because the signs differ, the side differs, and quoting the side is the half-answer examiners withhold marks for.' },
    { kind: 'para', text: 'Ladder three, the quadrant. Name the card from the two signs; the card names whether a flip exists at all. The always and never cards end the question immediately — every temperature shares one verdict — and the two divided cards hand you to ladder two with the probe temperature in hand. At the census level this is a ten-second read, and it is the read the exercise set drills on all four cards at once.' },
    { kind: 'para', text: 'One further distinction belongs in every exam answer: the standard register versus the actual one. ΔG° is computed for pure substances at 1 bar — a bookkeeping state, not the state of your beaker. The actual Gibbs energy tracks the mixture you actually have through $\\Delta G = \\Delta G^\\circ + RT\\ln Q$, where Q is the reaction quotient — products over reactants, each raised to its coefficient, evaluated at the moment in question. When Q = 1 the two registers coincide; when Q < 1 (reactant-heavy) the actual ΔG sits lower than ΔG° and the reaction is more willing than its standard verdict suggests; when Q > 1 it sits higher. This lesson names the machinery and its logic; the equilibrium chapter owns the full Q arithmetic — and the bridge of section 4 is precisely the Q = 1 station on that line.' },
    { kind: 'example', title: 'Three ladder runs on pinned witnesses', steps: [
      'Run one — verdict at 298: the quadrant witness (ΔH −50 kJ mol⁻¹, ΔS −100 J K⁻¹ mol⁻¹) prices to ΔG(298) = −50 + 29.8 = −20.2 kJ mol⁻¹ — spontaneous, two kelvin-shifted from the pinned ΔG(300) = −20.',
      'Run two — the flip: limestone divides at 178300 ÷ 160.6 ≈ 1110 K; the same division on the witness gives 500 K. The two numbers are the chapter’s two temperature addresses.',
      'Run three — the quadrant read: witness (−, −) is the below-flip card, so 300 K runs and 600 K refuses; limestone (+, +) is the above-flip card, so 298 K refuses and any kiln temperature above 1110 K runs.',
    ], answer: 'Compute ΔG, divide for the flip, name the card and the side — three ladders, every Gibbs question.' },
    { kind: 'callout', tone: 'exam', title: 'What full marks look like', text: 'A full-mark Gibbs answer carries four items: the drivers (ΔH and ΔS, with units), the engine’s number at the stated temperature, the flip temperature when the card is divided, and the VERDICT WITH ITS SIDE — spontaneous above ≈ 1110 K, not merely 1110 K. Two honest extras earn credit: acknowledging table rounding when two routes disagree by under a kJ, and refusing to claim speed from ΔG. Memorise the limestone register — +178.3, +160.6, +130.4, +131.4, 1110 K — it is the chapter’s benchmark, and it travels.' },
    { kind: 'para', text: 'The engine is built, mapped, bridged and drilled. One register of the chapter’s machinery remains, and it is the most practical one: what happens to heat itself when reactions run — heat capacities, calorimetry, and the measurement side of everything this lesson has priced. Lesson 1.5 picks up the calorimeter exactly where lesson 1.1 left it.' },

    { kind: 'quiz', items: [
      { q: 'A reaction carries ΔH = −50 kJ mol⁻¹ and ΔS = −100 J K⁻¹ mol⁻¹. What does the Gibbs engine return at 600 K?', options: ['ΔG = −90 kJ mol⁻¹ — strongly spontaneous at 600 K', 'ΔG = −10 kJ mol⁻¹ — still spontaneous at 600 K', 'ΔG = +10 kJ mol⁻¹ — the ordering driver has won and the reaction refuses', 'ΔG = 0 — 600 K is exactly the flip temperature'], answer: 2, explain: 'The engine prices $T\\Delta S = 600 \\times (-0.100) = -60$ kJ mol⁻¹, so ΔG = −50 + 60 = +10 kJ mol⁻¹: past the 500 K flip the growing entropy bill outweighs the fixed enthalpy payout. −90 and −10 both fumble the sign of the TΔS term, and 600 K is not the flip — at 500 K exactly, ΔG would be zero.' },
      { q: 'Limestone decomposition carries ΔH = +178.3 kJ mol⁻¹ and ΔS = +160.6 J K⁻¹ mol⁻¹. Near which temperature does its ΔG cross zero?', options: ['≈ 370 K — the register where water boils', '≈ 1110 K — the lime-kiln register', '≈ 500 K — the quadrant witness register', '≈ 298 K — it flips at room temperature'], answer: 1, explain: 'The flip temperature is T = ΔH/ΔS = 178300 ÷ 160.6 ≈ 1110 K, which is why limestone sits as calcite on a shelf and gives quicklime only inside a kiln. 370 K belongs to water vapourisation, 500 K to the −50 kJ witness, and at 298 K the verdict is still +130.4 kJ mol⁻¹ — decisively not spontaneous.' },
      { q: 'A reaction has ΔH < 0 and ΔS > 0. Which verdict does the quadrant map return?', options: ['Spontaneous at every temperature — both drivers pull downhill and no flip exists', 'Spontaneous only above its flip temperature ΔH/ΔS', 'Spontaneous only below its flip temperature ΔH/ΔS', 'Never spontaneous at any temperature, because heat is released'], answer: 0, explain: 'ΔG = ΔH − TΔS with ΔH negative and TΔS negative for every positive T, so ΔG stays negative at every temperature — the always-spontaneous card of Figure A. A flip temperature only exists when the drivers disagree, as in the two divided cards, and option 3 misreads the sign of the enthalpy driver: heat OUT is favourable.' },
      { q: 'NCERT Problem 5.12 gives Kp = 2.47 × 10⁻²⁹ for 3 O₂ → 2 O₃ at 298 K. What does the bridge return?', options: ['ΔG° = −163 kJ mol⁻¹ — ozone formation is strongly favoured', 'ΔG° = −13.6 kJ mol⁻¹ — the Problem 5.13 register', 'ΔG° = 0 — a Kp that tiny means the reaction is already at equilibrium', 'ΔG° = +163 kJ mol⁻¹ — ozone sits far above the equilibrium line, matching Lange’s ΔfG°(O₃) = 163.2'], answer: 3, explain: 'ΔG° = −2.303 RT log Kp = −5.706 × (−28.6) = +163 kJ mol⁻¹: a Kp near 10⁻²⁹ means the standard register sits far above equilibrium, and the bridge charges that distance as a large positive Gibbs energy. The negative options reverse the bridge’s direction, and Lange’s independent table value of 163.2 confirms the arithmetic to the decimal.' },
      { q: 'Old iron gates rust through over years although ΔG for the oxidation is about −1484 kJ mol⁻¹. What does this register teach?', options: ['Kinetics owns speed — the activation barrier keeps a Gibbs-favourable process slow, so the verdict covers direction only', 'The ΔG must be wrong — a truly spontaneous process finishes in seconds', 'Rust is actually non-spontaneous; it merely looks that way in wet weather', 'The gate sits above the flip temperature, which is why rusting eventually completes'], answer: 0, explain: 'A negative ΔG licenses the process; it says nothing about how fast the activation pass is climbed — that is kinetics’ territory, and the rusted chain in the photograph is the everyday proof. Option 3 inverts the logic (rusting is spontaneous BELOW its ≈ 3000 K flip), and options 1 and 2 discard a verdict the ledger genuinely returned.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A candidate reaction carries ΔH = −50 kJ mol⁻¹ and ΔS = −100 J K⁻¹ mol⁻¹. Compute ΔG at 300 K and at 600 K, locate the flip temperature, and state the verdict at each temperature.', solution: [
          'Convert the entropy driver to the enthalpy scale first: ΔS = −100 J K⁻¹ mol⁻¹ = −0.100 kJ K⁻¹ mol⁻¹, so the engine reads ΔG = −50 − T × (−0.100) kJ mol⁻¹.',
          'Take: at 300 K, $\\Delta G = -50 - 300 \\times (-0.100) = -50 + 30 = -20$ kJ mol⁻¹ — negative, the reaction runs.',
          'Now: at 600 K, $\\Delta G = -50 + 60 = +10$ kJ mol⁻¹ — positive, the reaction refuses and the reverse owns the register.',
          'Check: the flip sits where the two drivers cancel, $T = 50000 / 100 = 500$ K — between the two probe temperatures, exactly as the sign change demands.',
        ], answer: 'ΔG(300) = −20 kJ mol⁻¹ (runs); ΔG(600) = +10 kJ mol⁻¹ (refuses); flip at 500 K — spontaneous below it only.' },
        { q: 'Use standard formation Gibbs energies (CaO −603.3, CO₂ −394.4, calcite −1129.1 kJ mol⁻¹) to compute ΔG° for CaCO₃ → CaO + CO₂ at 298 K, and cross-check it against the ΔH − TΔS route’s +130.4 kJ mol⁻¹.', solution: [
          'Split: products first — ΔfG° sum = −603.3 + (−394.4) = −997.7 kJ mol⁻¹.',
          'Now: the reactant — calcite carries ΔfG° = −1129.1 kJ mol⁻¹, so $\\Delta_r G^\\circ = -997.7 - (-1129.1) = +131.4$ kJ mol⁻¹.',
          'Check: the engine route returned +130.4 kJ mol⁻¹ at 298 K — the two independent routes agree within 1 kJ, which is table rounding, not error.',
          'Hence: ΔG° is decisively positive — calcite holds together at 298 K and the decomposition must wait for a kiln above ≈ 1110 K.',
        ], answer: 'ΔG° = +131.4 kJ mol⁻¹ via the formation table, agreeing with +130.4 from ΔH − TΔS within 1 kJ — non-spontaneous at 298 K.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Classify four pinned reactions onto the quadrant map and compute each flip temperature: iron oxidation (ΔH −1648 kJ mol⁻¹, ΔS −549.4 J K⁻¹ mol⁻¹), water vapourisation (ΔH +44.01, ΔS +118.9), methane combustion (ΔH −890.3, ΔS −242.8), and limestone decomposition (ΔH +178.3, ΔS +160.6). State each verdict at 298 K.', solution: [
          'Iron: flip = 1648000 ÷ 549.4 ≈ 3000 K; the signs are (−, −), the below-the-flip card, and 298 K sits far below 3000 K — the reaction runs (rust).',
          'Water: flip = 44010 ÷ 118.9 ≈ 370 K; signs (+, +), the above-the-flip card — refused at 298 K, and the true boiling point of 373 K lands right where the estimate says.',
          'Methane: flip = 890300 ÷ 242.8 ≈ 3667 K; signs (−, −) — 298 K is far below the flip, so combustion runs, the ordering entropy notwithstanding.',
          'Limestone: flip = 178300 ÷ 160.6 ≈ 1110 K; signs (+, +) — refused at 298 K, quicklime only above 1110 K.',
          'The strip below lines the four up in one pass. Notice that three of the four verdicts never change anywhere on Earth, because their flips sit at 370 K or in the thousands of kelvin.',
        ], answer: 'Iron (−, −) runs below ≈ 3000 K; water (+, +) runs above ≈ 370 K; methane (−, −) runs below ≈ 3667 K; limestone (+, +) runs above ≈ 1110 K — at 298 K only iron and methane proceed.', figures: [{ caption: 'The quadrant classifier strip: each pinned reaction’s drivers compute a flip temperature, and 298 K lands on one side of it — methane and iron run, water and limestone refuse.', svg: fphysD(760, 430, 'The quadrant classifier strip: four reactions with their drivers, flip temperatures near 1110, 370, 3667 and 3000 kelvin, and verdicts at 298 kelvin', [
              pdTxt(380, 28, 'the quadrant classifier strip: four pinned reactions, one machine', 14, fpD.tealInk),
              pdTxt(380, 48, 'drivers → flip temperature → verdict at 298 K — tint marks the verdict side', 12, fpD.mid),
              pdTxt(105, 74, 'reaction', 12.5, fpD.mid), pdTxt(305, 74, 'drivers (ΔH · ΔS)', 12.5, fpD.mid),
              pdTxt(470, 74, 'flip T = ΔH/ΔS', 12.5, fpD.mid), pdTxt(645, 74, 'verdict at 298 K', 12.5, fpD.mid),
              pdBox(10, 84, 190, 66, '#fff7ed', fpD.sep, 8), pdBox(210, 84, 190, 66, fpD.paper, fpD.sep, 8),
              pdBox(410, 84, 120, 66, fpD.paper, fpD.sep, 8), pdBox(540, 84, 210, 66, '#fff7ed', fpD.sep, 8),
              pdTxt(105, 124, 'CaCO₃ → CaO + CO₂', 12.5, fpD.ink),
              pdTxt(305, 112, 'ΔH +178.3 kJ mol⁻¹', 12, fpD.ink), pdTxt(305, 132, 'ΔS +160.6 J K⁻¹ mol⁻¹', 12, fpD.ink),
              pdTxt(470, 112, '≈ 1110 K', 12, fpD.ink, 'middle', '700'), pdTxt(470, 132, '(+ , +) card', 12, fpD.mid),
              pdTxt(645, 112, 'above 1110 K only —', 12, fpD.ink), pdTxt(645, 132, 'refused at 298 K', 12, fpD.orange, 'middle', '700'),
              pdBox(10, 156, 190, 66, '#fff7ed', fpD.sep, 8), pdBox(210, 156, 190, 66, fpD.paper, fpD.sep, 8),
              pdBox(410, 156, 120, 66, fpD.paper, fpD.sep, 8), pdBox(540, 156, 210, 66, '#fff7ed', fpD.sep, 8),
              pdTxt(105, 196, 'H₂O(l) → H₂O(g)', 12.5, fpD.ink),
              pdTxt(305, 184, 'ΔH +44.01 kJ mol⁻¹', 12, fpD.ink), pdTxt(305, 204, 'ΔS +118.9 J K⁻¹ mol⁻¹', 12, fpD.ink),
              pdTxt(470, 184, '≈ 370 K', 12, fpD.ink, 'middle', '700'), pdTxt(470, 204, '(+ , +) card', 12, fpD.mid),
              pdTxt(645, 184, 'true boiling 373 K —', 12, fpD.ink), pdTxt(645, 204, 'refused at 298 K', 12, fpD.orange, 'middle', '700'),
              pdBox(10, 228, 190, 66, '#ecfdf5', fpD.sep, 8), pdBox(210, 228, 190, 66, fpD.paper, fpD.sep, 8),
              pdBox(410, 228, 120, 66, fpD.paper, fpD.sep, 8), pdBox(540, 228, 210, 66, '#ecfdf5', fpD.sep, 8),
              pdTxt(105, 268, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', 12, fpD.ink),
              pdTxt(305, 256, 'ΔH −890.3 kJ mol⁻¹', 12, fpD.ink), pdTxt(305, 276, 'ΔS −242.8 J K⁻¹ mol⁻¹', 12, fpD.ink),
              pdTxt(470, 256, '≈ 3667 K', 12, fpD.ink, 'middle', '700'), pdTxt(470, 276, '(− , −) card', 12, fpD.mid),
              pdTxt(645, 256, 'spontaneous at 298 K —', 12, fpD.ink), pdTxt(645, 276, 'flip far above any flame', 12, fpD.green, 'middle', '700'),
              pdBox(10, 300, 190, 66, '#ecfdf5', fpD.sep, 8), pdBox(210, 300, 190, 66, fpD.paper, fpD.sep, 8),
              pdBox(410, 300, 120, 66, fpD.paper, fpD.sep, 8), pdBox(540, 300, 210, 66, '#ecfdf5', fpD.sep, 8),
              pdTxt(105, 340, '4 Fe + 3 O₂ → 2 Fe₂O₃', 12, fpD.ink),
              pdTxt(305, 328, 'ΔH −1648 kJ mol⁻¹', 12, fpD.ink), pdTxt(305, 348, 'ΔS −549.4 J K⁻¹ mol⁻¹', 12, fpD.ink),
              pdTxt(470, 328, '≈ 3000 K', 12, fpD.ink, 'middle', '700'), pdTxt(470, 348, '(− , −) card', 12, fpD.mid),
              pdTxt(645, 328, 'spontaneous at 298 K —', 12, fpD.ink), pdTxt(645, 348, 'rust wins at any Earth T', 12, fpD.green, 'middle', '700'),
              pdTxt(380, 398, 'flip = ΔH ÷ ΔS with ΔS converted to kJ K⁻¹ mol⁻¹ — the two split cards own the flip', 12, fpD.mid),
            ]) }] },
        { q: 'Run the equilibrium bridge both ways at 298 K. (a) NCERT Problem 5.12 gives Kp = 2.47 × 10⁻²⁹ for 3 O₂ → 2 O₃ — find ΔG°. (b) A reaction with ΔG° = −13.6 kJ mol⁻¹ (Problem 5.13) — find K.', solution: [
          'Bridge constant first: 2.303 × 8.314 × 298 = 5705.8 J mol⁻¹ = 5.706 kJ mol⁻¹ at 298 K, so ΔG° in kJ mol⁻¹ equals −5.706 × log K.',
          'Take (a): log Kp = log(2.47 × 10⁻²⁹) = −28.6, so $\\Delta G^\\circ = -5.706 \\times (-28.6) = +163$ kJ mol⁻¹ — and Lange’s table ΔfG°(O₃) = 163.2 corroborates.',
          'Now (b), the reverse crossing: $\\log K = 13.6 / 5.706 = 2.38$.',
          'Hence: $K = 10^{2.38} = 2.4 \\times 10^{2}$ — products dominate the register, exactly what a negative ΔG° promises.',
          'Check the symmetry: +163 kJ mol⁻¹ buys a K near 10⁻²⁹ and −13.6 buys one near 10² — the bridge charges or pays 5.706 kJ mol⁻¹ per decade of log K, both directions.',
        ], answer: '(a) ΔG° = +163 kJ mol⁻¹ (Lange: 163.2); (b) log K = 2.38, K = 2.4 × 10².' },
      ] },
      { level: 'L5', questions: [
        { q: 'Work the limestone decomposition from raw tables to verdict. (a) ΔH from formation enthalpies (CaO −635.1, CO₂ −393.5, calcite −1206.9 kJ mol⁻¹). (b) ΔS from standard molar entropies (CaO 39.8, CO₂ 213.7, calcite 92.9 J K⁻¹ mol⁻¹). (c) ΔG at 298 K by both routes. (d) The flip temperature. (e) The Chemguide cross-check (+178 kJ, +0.1604 kJ K⁻¹ mol⁻¹, +131 kJ at 293 K).', solution: [
          'Take (a): $\\Delta H = (-635.1 - 393.5) - (-1206.9) = -1028.6 + 1206.9 = +178.3$ kJ mol⁻¹ — strongly endothermic, as a decomposition should be.',
          'Now (b): $\\Delta S = 39.8 + 213.7 - 92.9 = +160.6$ J K⁻¹ mol⁻¹ = +0.1606 kJ K⁻¹ mol⁻¹ — the gas product more than pays for the solid it leaves.',
          'So (c): route one, ΔG = 178.3 − 298.15 × 0.1606 = +130.4 kJ mol⁻¹; route two, the ΔfG° table (CaO −603.3, CO₂ −394.4, calcite −1129.1) gives (−603.3 − 394.4) − (−1129.1) = +131.4 kJ mol⁻¹.',
          'Check (e): the routes disagree by 0.98 kJ — under 1 kJ, pure table rounding; on Figure B’s scale the two answers are the same dot. Chemguide’s register (+178, +0.1604 → +131 at 293 K) lands in the same place.',
          'Hence (d): T = ΔH/ΔS = 178300 ÷ 160.6 ≈ 1110 K, ΔG = 0 there and negative above it — calcite on the shelf, quicklime in the kiln; every lime kiln in history runs this equation uphill of its flip.',
        ], answer: 'ΔH +178.3 kJ mol⁻¹; ΔS +160.6 J K⁻¹ mol⁻¹; ΔG(298) = +130.4 (engine route) and +131.4 (table route), within 1 kJ; flip ≈ 1110 K — decomposition favourable only above it.' },
        { q: 'Build the full Gibbs ledger for iron oxidation (4 Fe + 3 O₂ → 2 Fe₂O₃): ΔH = −1648 kJ mol⁻¹ and ΔS = −549.4 J K⁻¹ mol⁻¹ at 298 K. Compute ΔG, the surroundings’ entropy change, the total entropy change, and the flip temperature; then explain what the ledger does and does not promise about the rust you can see on old chains.', solution: [
          'Convert: ΔS = −0.5494 kJ K⁻¹ mol⁻¹, so $T\\Delta S = 298 \\times (-0.5494) = -163.7$ kJ mol⁻¹ at 298 K.',
          'Take: $\\Delta G = -1648 - (-163.7) = -1648 + 163.7 = -1484.3$ kJ mol⁻¹ — hugely negative despite the heavy ordering.',
          'Second-law cross-check: the surroundings receive the 1648 kJ, so ΔS(surr) = 1648000 ÷ 298 = +5530 J K⁻¹ mol⁻¹, and the total ΔS = −549.4 + 5530 = +4981 J K⁻¹ mol⁻¹ — positive, exactly what a spontaneous process owes the universe.',
          'Now the flip: T = 1648000 ÷ 549.4 ≈ 3000 K — no Earthly temperature un-rusts iron; the verdict is permanent here, and the ledger below shows why the sliver reclaimed never dents the payout.',
          'What it does NOT promise: speed. The maximum non-expansion work is 1484.3 kJ mol⁻¹, but the activation barrier is kinetics’ property — the chain rusts over years, not seconds. The Gibbs engine signed the verdict; kinetics sets the schedule.',
        ], answer: 'ΔG = −1484.3 kJ mol⁻¹; ΔS(surr) = +5530 J K⁻¹ mol⁻¹; ΔS(total) = +4981 J K⁻¹ mol⁻¹ > 0; flip ≈ 3000 K — spontaneous at every practical temperature, yet slow because kinetics owns speed.', figures: [{ caption: 'The iron-oxidation ledger: ΔH = −1648 kJ mol⁻¹ pays everything up front, the ordered lattice claws back only TΔS = +163.7 kJ mol⁻¹ at 298 K, and the net ΔG = −1484.3 kJ mol⁻¹ stays enormously negative.', svg: fphysD(760, 270, 'The iron-oxidation Gibbs ledger at 298 kelvin: a red bar of minus 1648 kilojoules with a green sliver of plus 163.7 reclaimed, net dG minus 1484.3 kilojoules per mole, flip near 3000 kelvin', [
              pdTxt(380, 28, 'the iron-oxidation ΔG ledger at 298 K', 14, fpD.tealInk),
              pdTxt(380, 48, 'ΔH pays the whole bill; TΔS claws back a sliver; ΔG stays deep in the red', 12, fpD.mid),
              pdTxt(380, 96, 'ΔH = −1648 kJ mol⁻¹ — the oxidation pays everything up front', 12.5, fpD.ink),
              pdRect(70, 110, 620, 40, '#dc2626'),
              pdRect(70, 110, 61.6, 40, '#16a34a'),
              pdTxtBare(100.8, 134, '+163.7', 12.5),
              pdTxtBare(410.8, 134, 'ΔH −1648', 12.5),
              pdLine(131.6, 158, 131.6, 168, fpD.ink, 1.5), pdLine(690, 158, 690, 168, fpD.ink, 1.5), pdLine(131.6, 168, 690, 168, fpD.ink, 1.5),
              pdTxt(410.8, 188, 'ΔG = ΔH − TΔS = −1648 + 163.7 = −1484.3 kJ mol⁻¹ — the net the reaction keeps', 12.5, fpD.ink),
              pdTxt(380, 220, 'flip temperature ≈ 3000 K — rust wins at every Earth temperature', 12, fpD.ink),
              pdTxt(380, 240, 'surroundings check: 1648000 ÷ 298 = +5530 J K⁻¹ mol⁻¹; total ΔS = −549.4 + 5530 = +4981 > 0', 12, fpD.ink),
            ]) }] },
      ] },
    ] },
  ],
}

export const lessonFphys105: Lesson = {
  id: 'pchem-thermochemistry-ledger',
  number: '1.5',
  title: 'Thermochemistry: Heat Capacities and Reaction Enthalpies',
  concepts: [
    'heat capacity',
    'molar and specific registers',
    'calorimetry',
    'coffee-cup versus bomb calorimeter',
    'ΔH and ΔU registers',
    'Cp − Cv = R bridge',
    'reaction enthalpy from formation sums',
    'the freezing path',
    'combustion enthalpies',
    'kJ per gram fuel census',
  ],
  objectives: [
    'Read the two heat-capacity registers — molar J mol⁻¹ K⁻¹ and specific J g⁻¹ K⁻¹ — and convert between them through the molar mass (75.3 ÷ 18.015 = 4.18 for water)',
    'Run the calorimetry law both ways: $q = nC\\\Delta T$ with molar registers (the aluminium 1067 J witness) and $q = mc\\\Delta T$ with specific ones (the 250 g water 7845 J witness)',
    'Decide which calorimeter answers which question: the coffee-cup at constant pressure reads ΔH, the bomb at constant volume reads ΔU, and ΔH = ΔU + ΔngRT links the two',
    'Price a bomb-calorimeter measurement honestly: calibrate by C, scale per mole, and keep the toy arithmetic (−248.4 kJ/mol) clearly labelled apart from the real register (−393.5 kJ/mol, a 1.58 K rise on the same vessel)',
    'Use the bridge Cp − Cv = R = 8.314 J mol⁻¹ K⁻¹ for ideal gases and say WHY the constant-pressure register must be the bigger one',
    'Total multi-step enthalpy paths (the −7151 J freezing ladder) and convert combustion registers into kJ per gram for the fuel census (45.8, 29.7, 15.6)',
  ],
  prerequisites: ['pchem-enthalpy-ledger', 'fchem-mole-ledger'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* Section 1 · The Heat-Capacity Register                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Heat-Capacity Register' },
    { kind: 'para', text: 'Lesson 1.1 left you holding a ledger: $\\\Delta U = q + w$, with heat and work as the two currencies a system trades. Before this chapter can price reactions — before it can tell you what a gram of fuel or a mole of reactant is worth — it has to price the currency itself. Heat is the harder of the two to price, because heat is not a substance a body contains; it is energy in transit, flowing from hot to cold and stopping when the temperatures meet. You cannot ask how much heat a cup of coffee HAS; you can only ask how much heat it takes to raise that coffee by one kelvin. That per-kelvin price is this section\u2019s whole subject, and the instrument that reads it — the calorimeter — is the next section\u2019s. The name on the price tag is heat capacity.' },
    { kind: 'para', text: 'Define it cleanly: the heat capacity $C$ of a body is the heat absorbed per unit temperature rise, $C = q/\\\Delta T$, quoted in joules per kelvin. Feed the body 100 J and watch it climb 4 K; its heat capacity is 25 J K⁻¹. But the definition hides one degree of freedom — per WHAT? Heat capacity measured on a whole body is EXTENSIVE: double the water in the pot and you double the joules needed for the same rise. Chemistry prices things per amount, so the register splits into two entries. The MOLAR heat capacity prices one mole and is quoted in J mol⁻¹ K⁻¹. The SPECIFIC heat capacity prices one gram and is quoted in J g⁻¹ K⁻¹. Both are intensive — water\u2019s molar heat capacity is the same 75.3 J mol⁻¹ K⁻¹ whether you warm a drop or a reservoir — because numerator and denominator scale together, and the per-mole price survives any change of sample size.' },
    { kind: 'para', text: 'The chapter\u2019s pinned ladder comes from the data table behind NCERT\u2019s Problem 5.10, and it carries two rows for the same compound. Liquid water: $C_p = 75.3$ J mol⁻¹ K⁻¹. Ice: $C_p = 36.8$ J mol⁻¹ K⁻¹. Convert the first through the molar mass — $75.3 \u00f7 18.015 = 4.18$ — and the specific register reads 4.18 J g⁻¹ K⁻¹, the famous number every candidate eventually memorises. Convert the second the same way, $36.8 \u00f7 18.015 = 2.04$, and ice lands at 2.04 J g⁻¹ K⁻¹. Notice the discipline the conversion enforces: the two registers are one fact written per mole and per gram, so they MUST agree once the molar mass is applied — multiply 4.18 back by 18.015 and you return to 75.3 within rounding. A candidate who quotes \u201c4.18\u201d as \u201cthe heat capacity of water\u201d without naming the register — specific, per gram, for the liquid — has quoted a number stripped of its meaning, and examiners mark it accordingly.' },
    { kind: 'para', text: 'Now see why water\u2019s row is the ocean of the table. Aluminium sits at 24 J mol⁻¹ K⁻¹ on the molar register — respectable-looking, until you convert: $24 \u00f7 27 \u2248 0.89$ J g⁻¹ K⁻¹. Per gram, water takes roughly $4.18 \u00f7 0.89 \u2248 4.7$ times the heat aluminium takes for the same rise. That ratio is why a saucepan\u2019s metal wall is at cooking temperature seconds after the flame lights while its water needs minutes; why an empty kettle clicks hot while a full one stays cool to the touch near the base; why coastal towns swing less wildly between day and night than inland ones at the same latitude — the sea is a colossal body with a colossal specific heat, and it absorbs the day\u2019s heat without volunteering much of a rise. None of that is exotic physics. It is one number, 4.18 J g⁻¹ K⁻¹, refusing to be small.' },
    { kind: 'para', text: 'One subscript needs naming before the craft begins: the letter p in $C_p$. Both of water\u2019s pinned values — 75.3 for the liquid, 36.8 for the ice — are Cp values, meaning they were measured with the pressure held constant, which is how nearly all laboratory and kitchen warming actually happens. A second register, $C_v$, measured at constant volume, exists for every substance and matters enormously for gases; section 4 prices the gap between the two and shows that for an ideal gas the gap is exactly R. For liquids and solids the gap is small and tables quote Cp, so from here on the symbol Cp is the default register of this lesson — until the bomb calorimeter forces the volume question in section 3.' },
    { kind: 'table', head: ['Body', 'Molar register Cp (J mol⁻¹ K⁻¹)', 'Specific register c (J g⁻¹ K⁻¹)', 'The read'], rows: [
      ['H₂O (l), liquid', '75.3', '4.18 — 75.3 ÷ 18.015', 'the ocean of the table: the slowest warming per gram you will meet in daily life'],
      ['H₂O (s), ice', '36.8', '2.04 — 36.8 ÷ 18.015', 'about half its own liquid: ice warms twice as eagerly as the water it melts into'],
      ['Al (s)', '24', '≈ 0.89 — 24 ÷ 27', 'a metal takes and sheds heat fast — why the metal spoon in hot soup stings before the soup does'],
    ] },
    { kind: 'para', text: 'Read the table across, not down, and the intensive/extensive census of section 1 locks in. Down the columns, the numbers differ because the substances differ. Across each row, the two entries are the same substance at the same conditions, priced per mole and per gram; the molar mass is the exchange rate between them, and the exchange is exact. Whenever a question hands you one register and asks for the other, the molar mass is the bridge — and when a question hands you a number with no register named, the honest first move is to demand one: molar or specific, per mole or per gram, liquid or ice. Register confusion, not arithmetic, causes most of the lost marks in this topic.' },
    { kind: 'para', text: 'Where do liquids and solids sit on the bridge between the two registers? Close together. Pushing a piston is the only way Cp can outrun Cv, and a condensed phase barely changes volume when it warms — so for liquids and solids the two registers nearly coincide, and tables quote Cp without ceremony. Gases are the opposite extreme, and section 4 prices their gap exactly. Keep that census in mind when a question hands you a heat capacity and asks what it is: for condensed phases the p is nearly a formality; for gases it is the whole story. And notice what this does for lesson 1.1\u2019s first-law ledger: warming a liquid or solid at ordinary pressure changes U and H almost equally, so the bill you charge to either register is the same to within rounding — one more way the condensed world forgives what the gas world charges for.' },
    { kind: 'callout', tone: 'insight', title: 'Heat is a flow; the capacity is a receipt', text: 'Heat capacity is the receipt book of a flow. The thermometer reads a temperature rise, and the register converts that reading into the joules that must have arrived: rise times capacity, nothing more. Nothing in the number says how fast the heat came or from where — only how much. Keep that flow picture whenever the wording gets slippery: a body never \u201ccontains heat\u201d the way it contains mass; it contains internal energy, and heat is the name for energy while it is moving. A heat capacity, therefore, is not a tank size. It is an exchange rate between a temperature change you can see and an energy transfer you cannot — which is precisely what makes the calorimeter, the instrument that watches the rise and bills the flow, the workhorse of this whole lesson.' },

    /* -------------------------------------------------------------- */
    /* Section 2 · Calorimetry: the q = mCΔT Craft                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Calorimetry: the q = mCΔT Craft' },
    { kind: 'para', text: 'The craft is one line used twice: heat gained equals amount times capacity times rise. On the molar register it reads $q = nC\\\Delta T$; on the specific register, $q = mc\\\Delta T$. Same law, two bookkeeping styles, and every calorimetry computation in this lesson — and in your exam — is three moves. Move one: name the AMOUNT, in moles or grams, and let that choose the register. Move two: name the CAPACITY, molar or specific, and check it belongs to the right phase — liquid water and ice are different rows of the table. Move three: name the RISE, final minus initial, and note that a temperature difference needs no unit juggling: a climb of 20 °C is a climb of 20 K, because the kelvin and celsius degree are the same size. What changes between scales is a reading, never a difference.' },
    { kind: 'para', text: 'Witness one, straight from NCERT\u2019s exercise 5.9: a 60.0 g block of aluminium, molar heat capacity 24 J mol⁻¹ K⁻¹, warmed from 35 °C to 55 °C. Amount first: $n = 60.0 \u00f7 27 = 2.222$ mol — the molar mass of aluminium is 27, so 60.0 g carries 2.222 mol. Rise next: $55 - 35 = 20$ K. Then the law: $q = nC\\\Delta T = 2.222 \u00d7 24 \u00d7 20 = 1067$ J. About a kilojoule and a tenth, into a metal block the size of a fist, for a twenty-degree climb — the small payout is the aluminium register doing exactly what section 1 promised: metals price heat cheaply per gram.' },
    { kind: 'para', text: 'Witness two, our own, using water\u2019s famous specific register: heat 250 g of water from 24.0 °C to 31.5 °C. Amount: 250 g on the gram register, no mole arithmetic needed. Capacity: $c = 4.184$ J g⁻¹ K⁻¹. Rise: $31.5 - 24.0 = 7.5$ K. Law: $q = mc\\\Delta T = 250 \u00d7 4.184 \u00d7 7.5 = 7845$ J, or 7.85 kJ. Put the two witnesses side by side and the registers earn their keep: the water batch took $7845 \u00f7 1067 \u2248 7.35$ times the heat of the aluminium batch — a bigger capacity per gram times a bigger amount, doing the warming the ocean does in miniature. Figure B draws both payouts to scale; the ratio of the bars is the ratio of the joules, and no rounding trick hides it.' },
    { kind: 'figure', caption: 'The q = mCΔT plate: the aluminium witness (60.0 g, 2.222 mol, register 24 J mol⁻¹ K⁻¹, rise 20 K) beside the water witness (250 g, register 4.184 J g⁻¹ K⁻¹, rise 7.5 K), drawn to scale — 1067 J against 7845 J.', svg: fphysE(760, 320, 'Bar plate comparing two calorimetry witnesses to scale: an aluminium bar of 65 pixels for 1067 joules beside a water bar of 480 pixels for 7845 joules', [
        peTxt(380, 30, 'the q = mCΔT plate: two witnesses, one law', 14, fpE.tealInk, 'middle', '700'),
        peTxt(380, 50, 'heat absorbed = amount × heat capacity × temperature rise', 12, fpE.mid),
        peTxt(245, 84, 'aluminium · 60.0 g = 2.222 mol', 12, fpE.ink, 'end'),
        peBox(250, 92, 65, 44, fpE.amber, 'none', 4),
        peTxt(325, 120, '1067 J', 13, fpE.ink, 'start', '700'),
        peTxt(250, 152, 'molar C = 24 J mol⁻¹ K⁻¹ · ΔT = 20 K (35 → 55 °C)', 12, fpE.mid, 'start'),
        peTxt(245, 184, 'water · 250 g · ΔT = 7.5 K', 12, fpE.ink, 'end'),
        peBox(250, 192, 480, 44, fpE.teal, 'none', 4),
        peTxt(712, 186, '7845 J', 13, fpE.ink, 'end', '700'),
        peTxt(250, 252, 'specific c = 4.184 J g⁻¹ K⁻¹ (75.3 ÷ 18.015) · 24.0 → 31.5 °C', 12, fpE.mid, 'start'),
        peTxt(380, 296, 'to scale: 1067 : 7845 — the water batch took 7.35× the heat of the aluminium batch', 12.5, fpE.ink),
      ]) },
    { kind: 'para', text: 'Now the instrument that turns this arithmetic into measurement. A calorimeter is, literally, a heat measurer: an insulated vessel in which a known quantity absorbs whatever a reaction releases, plus a thermometer that reads the bill. The desktop version — and the one your practical syllabus lives in — is the coffee-cup calorimeter: a styrofoam or insulated cup, a lid pierced so a thermometer can dip and a stirrer can turn, and the reacting mixture inside. The photograph below shows the setup exactly: nothing about it is sealed. The cup stands open to the atmosphere, so the pressure on the contents never changes — it is whatever the sky presses that day, 1 atmosphere on the bench. Constant pressure is not an incidental detail; it is the property that decides WHAT the cup measures.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1-5-calorimeter.webp', alt: 'A simple coffee-cup calorimeter on a clean laboratory bench: an insulated cup holding reaction liquid, closed by a lid pierced with two holes through which a thermometer dips into the liquid and a stirring rod turns', caption: 'The coffee-cup register as it actually sits on a bench — insulated cup, pierced lid, thermometer, stirrer. Nothing is sealed: the atmosphere leans on the contents at 1 atm throughout, which is exactly why the heat this cup logs is a ΔH.' },
    { kind: 'para', text: 'Lesson 1.1 already proved the conversion this vessel needs: at constant pressure, the heat a system absorbs equals its enthalpy change, $\\Delta H = q_p$. So the coffee-cup calorimeter is a ΔH machine. Dissolve something in the cup, watch the temperature move, and the bill it signs is the reaction\u2019s enthalpy change at atmospheric pressure — the same register the formation and combustion tables are written in. Neutralisations, dissolutions, everyday solution chemistry: all of them are run and quoted as ΔH, and the humble cup is the instrument that measures them. When the temperature RISES, the reaction pushed heat out and ΔH is negative; when it FALLS, the reaction pulled heat in from the water and ΔH is positive. The cup\u2019s thermometer is reading the sign of the ledger directly.' },
    { kind: 'example', title: 'Reading the cup backwards: the water witness as a ΔH bill', steps: [
      'Reframe the pinned witness as a measurement: a coffee-cup holds 250 g of water, something reacting inside it releases heat, and the thermometer climbs from 24.0 °C to 31.5 °C.',
      'The water\u2019s receipt: $q = mc\\\Delta T = 250 \\\times 4.184 \\\times 7.5 = 7845$ J absorbed — the specific register, worked exactly as witness two ran it.',
      'The reaction\u2019s bill: whatever the water absorbed, the reaction released — so for the amount that reacted, $\\\Delta H = -7845$ J = −7.85 kJ, negative because heat LEFT the reacting system.',
      'The honest footnote: school work bills the cup\u2019s own heat capacity to the surroundings; a real lab prices the vessel too. State the assumption, keep the sign discipline — released is negative — and the marks follow.',
    ], answer: 'ΔH = −7.85 kJ for the amount that reacted: the cup reads the reaction\u2019s enthalpy bill through the water\u2019s temperature rise.' },
    { kind: 'para', text: 'The second register trades openness for containment. The bomb calorimeter seals the sample with excess oxygen inside a rigid steel shell, sinks that shell in a known mass of water, and fires the reaction with a heated wire. Nothing can enter or leave, and — the decisive point — the contents cannot expand: the steel walls hold the volume fixed. With volume locked, the system cannot push a piston, so no pV work leaves, and by the first law every joule the reaction releases stays as heat delivered to the steel and the water jacket. Constant volume therefore measures $q_v$, and at constant volume lesson 1.1\u2019s ledger says $\\Delta U = q_v$: the bomb is a ΔU machine. Figure A puts the two vessels side by side — the open cup that reads ΔH against the sealed bomb that reads ΔU — and the pairing is worth memorising as a picture, not a sentence.' },
    { kind: 'figure', caption: 'The two-calorimeter census: left, the coffee-cup register — insulated cup open to the atmosphere, thermometer and stirrer through the lid, measuring at constant pressure; right, the bomb register — a sealed steel shell holding sample and oxygen under water, ignition leads in, thermometer out, measuring at constant volume.', svg: fphysE(760, 460, 'Side-by-side schematic of the two calorimeter registers: left, an insulated coffee-cup open to the atmosphere with thermometer and stirrer, reading heat at constant pressure; right, a sealed steel bomb submerged in a water jacket with ignition leads and thermometer, reading heat at constant volume', [
        peTxt(380, 32, 'two calorimeters, one question: where does the released heat go?', 14, fpE.tealInk, 'middle', '700'),
        peTxt(380, 52, 'the coffee-cup holds pressure constant; the bomb holds volume constant', 12, fpE.mid),
        peLine(380, 68, 380, 415, fpE.sep, 2),
        peTxt(190, 80, 'COFFEE-CUP · CONSTANT PRESSURE', 13, fpE.ink, 'middle', '700'),
        peTxt(190, 98, 'measures ΔH (heat at constant pressure)', 12, fpE.tealInk),
        peBox(95, 172, 190, 130, fpE.paper, fpE.ink, 10),
        peBox(103, 206, 174, 88, fpE.faint, 'none', 6, 0.35),
        peBox(85, 158, 210, 14, fpE.panel, fpE.sep, 4),
        peBox(150, 122, 10, 108, fpE.white, fpE.ink, 4),
        peCircle(155, 236, 7, fpE.orange),
        peLine(240, 122, 240, 288, fpE.ink, 2.5),
        peCircle(240, 118, 4, fpE.ink),
        peTxt(142, 132, 'thermometer', 12, fpE.ink, 'end'),
        peTxt(250, 132, 'stirring rod', 12, fpE.ink, 'start'),
        peTxt(190, 322, 'open to the atmosphere: p stays at 1 atm', 12, fpE.mid),
        peBox(120, 338, 140, 28, fpE.panel, fpE.amber, 8),
        peTxt(190, 357, 'ΔH = q at fixed p', 12.5, fpE.ink),
        peTxt(190, 392, 'so the coffee-cup register reads ΔH', 12.5, fpE.ink, 'middle', '700'),
        peTxt(570, 80, 'BOMB · CONSTANT VOLUME', 13, fpE.ink, 'middle', '700'),
        peTxt(570, 98, 'measures ΔU (heat at constant volume)', 12, fpE.tealInk),
        peBox(440, 150, 260, 150, fpE.paper, fpE.ink, 10),
        peBox(448, 186, 244, 106, fpE.faint, 'none', 6, 0.3),
        peEllipse(570, 232, 58, 42, fpE.panel2, fpE.orange),
        peArrow(570, 276, 570, 302, fpE.orange, 1.5),
        peLine(556, 192, 556, 152, fpE.red, 2),
        peLine(584, 192, 584, 152, fpE.red, 2),
        peBox(544, 142, 52, 10, fpE.red, 'none', 3),
        peBox(460, 118, 10, 122, fpE.white, fpE.ink, 4),
        peCircle(465, 246, 7, fpE.orange),
        peTxt(570, 320, 'steel bomb: sample + O₂, sealed and submerged', 12, fpE.ink),
        peTxt(570, 338, 'nothing enters, nothing leaves', 12, fpE.mid),
        peTxt(476, 130, 'thermometer', 12, fpE.ink, 'start'),
        peTxt(602, 144, 'ignition leads', 12, fpE.red, 'start'),
        peBox(500, 350, 140, 28, fpE.panel, fpE.amber, 8),
        peTxt(570, 369, 'ΔU = q at fixed V', 12.5, fpE.ink),
        peTxt(570, 402, 'so the bomb register reads ΔU', 12.5, fpE.ink, 'middle', '700'),
        peTxt(380, 436, 'one reaction, two registers — the exam question is which vessel the data came from', 12.5, fpE.ink),
      ]) },
    { kind: 'para', text: 'One honest caution closes the craft. A real calorimeter absorbs some of the reaction\u2019s heat itself — the cup\u2019s walls, the stirrer, the thermometer bulb all warm up alongside the water. Careful work therefore calibrates the VESSEL, not just the contents: a known heat input goes in, the rise is read, and the assembly\u2019s own heat capacity is priced so it can be billed to the reaction. The bomb register takes this seriously — its steel shell is far too heavy to ignore — and section 3 runs that calibration, and the honesty it demands, in full. The coffee-cup\u2019s styrofoam is light enough that school-level work bills it to the surroundings instead; state that assumption in your write-up and the marks follow.' },
    { kind: 'callout', tone: 'exam', title: 'Which register does the examiner want?', text: 'Read the vessel first, the equation second. An open cup means constant pressure, so the measured heat is ΔH. A sealed bomb means constant volume, so the measured heat is ΔU. To convert between the registers, count the GAS moles on each side of the balanced equation — that census is Δng — and apply ΔH = ΔU + ΔngRT. When Δng = 0 the two registers coincide exactly, which is why graphite\u2019s combustion (1 mol gas in, 1 mol gas out) lets a bomb measurement serve as a ΔH directly. When Δng does not vanish, the correction is one line wide — but it is the line most candidates forget, and the examiner is standing on it.' },

    /* -------------------------------------------------------------- */
    /* Section 3 · The Bomb Calorimeter, Honesty Included              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Bomb Calorimeter, Honesty Included' },
    { kind: 'para', text: 'Work the bomb\u2019s register once, end to end, with the numbers NCERT\u2019s Problem 5.6 method supplies for the classroom: a calorimeter whose whole assembly — steel shell, water jacket, bucket, stirrer, thermometer — has been calibrated at $C = 20.7$ kJ K⁻¹, and 1.00 g of graphite burnt in oxygen inside it. The jacket climbs one kelvin. The calorimeter\u2019s own receipt book does the rest: heat absorbed equals capacity times rise, $q = 20.7 \u00d7 1 = 20.7$ kJ, so burning one gram of graphite in this vessel releases 20.7 kJ at constant volume. That is the measurement, complete. Everything that follows is scaling — and one large act of honesty about what the scaling produces.' },
    { kind: 'para', text: 'How is a capacity like 20.7 kJ K⁻¹ obtained in the first place? The vessel is calibrated before it is trusted: a known heat goes in, and the rise it produces prices the assembly. Two routes do this. Electrical calibration drives a measured current through a resistance coil inside the vessel for a measured time, delivering joules the operator counts exactly. Chemical calibration burns a standard substance whose combustion enthalpy the wider register has pinned with exquisite care — benzoic acid is the world\u2019s chosen standard — and lets the same receipt book price the vessel. Either way, the capacity on the calorimeter\u2019s nameplate is itself a measurement, made with the same q = CΔT arithmetic this lesson teaches in reverse. Calibration is the quiet foundation of every number in the chapter\u2019s tables: capacity first, combustion second, table entry third.' },
    { kind: 'para', text: 'Scale to a mole first. Graphite is carbon, molar mass 12 g mol⁻¹, so one mole weighs twelve times the burnt sample: per mole, the constant-volume heat of combustion is $20.7 \u00d7 12 = 248.4$ kJ, and as a ledger entry with its sign — released, therefore negative — $\\Delta cU = -248.4$ kJ mol⁻¹. Now the census that decides whether a second register is needed: the combustion equation is C(s) + O₂(g) → CO₂(g). Gas moles in: one. Gas moles out: one. $\\Delta ng = 1 - 1 = 0$, so the constant-pressure and constant-volume registers coincide exactly — $\\Delta cH = \\Delta cU$ for this reaction, no correction, no R paid. The bomb\u2019s answer doubles as the enthalpy table\u2019s answer. That clean coincidence is precisely why graphite combustion is the standard textbook vehicle for the bomb method.' },
    { kind: 'para', text: 'And now the honesty, which this lesson owes you because the numbers above are TOY numbers. Problem 5.6\u2019s register — 20.7 kJ K⁻¹, one gram, one kelvin — was chosen to make the arithmetic visible: capacity times rise, twelve grams, done. The real world disagrees. The accepted standard value for graphite\u2019s enthalpy of combustion is $\\Delta cH = -393.5$ kJ mol⁻¹, pinned in this chapter\u2019s formation table since seat 1.2 priced CO₂ from it. Convert to the per-gram register the same way the toy did: $393.5 \u00f7 12 = 32.8$ kJ per gram. Feed that to the SAME calorimeter, capacity 20.7 kJ K⁻¹, and the rise would be $32.8 \u00f7 20.7 = 1.58$ K — not one kelvin, but one and a bit, more than half as much again. The method is identical; only the witnesses differ. A candidate who quotes the toy figure as graphite\u2019s real combustion enthalpy is low by $393.5 - 248.4 = 145$ kJ — roughly 37 per cent — which is not a rounding error but a different universe of claim.' },
    { kind: 'para', text: 'So hold both numbers with their labels, and the labels are the examinable content. The toy census — 20.7 kJ K⁻¹, 1 K, −248.4 kJ mol⁻¹ — teaches the METHOD: calibrate the vessel, read the rise, bill the heat, scale by the molar mass, check the gas census before naming the register. The real register — −393.5 kJ mol⁻¹, 32.8 kJ per gram, 1.58 K on the same vessel — prices the WORLD. Exam questions draw on both, sometimes in the same paper, and the tell is always in the data given: a capacity and a rise mean compute; a tabulated standard value means quote. This lesson\u2019s rule is the book\u2019s rule everywhere: never let a method illustration masquerade as a measurement. Section 5\u2019s exercises drill the pair until quoting one while meaning the other becomes impossible.' },
    { kind: 'para', text: 'One more instrument honesty, before the labels are pinned on: the bomb\u2019s own furnishings take a cut. The ignition wire burns back a little when it fires; the combustion is forced to completion in oxygen-rich conditions rather than air; and the products leave the vessel cooled back to the starting temperature by design — which is exactly the standard-state convention the tables are written in. Each of these is a small, correctable bias that careful work prices and school work states in a sentence; none of them is a mystery. The method\u2019s genius is that every correction is itself ordinary calorimetry — known heat in, rise read, bill computed — so the instrument audits itself with the same three-move arithmetic it measures with. When a question hands you a capacity, a rise and a mass, that bookkeeping has already been done; your job is the scaling, the census, and the honesty to say which kind of number you are holding.' },
    { kind: 'para', text: 'Why does the bomb deserve its own section at all, when the coffee-cup is so much friendlier? Because the cup cannot hold the interesting reactions. Combustion needs excess oxygen and steady burning; a solution in an open cup can burn nothing. Solids, fuels, foods, explosives-adjacent chemistry — anything that must burn to be measured — goes into the bomb, which is why every published combustion enthalpy in this chapter\u2019s tables, from methane\u2019s −890.3 to the fuel census of section 6, traces back to bomb-style constant-volume measurements converted to the enthalpy register. The apparatus is nineteenth-century; the receipt book it keeps is still the foundation of the chapter\u2019s entire price list.' },
    { kind: 'callout', tone: 'historical', title: 'Berthelot\u2019s bomb and the birth of a vocabulary', text: 'The bomb calorimeter is the child of Marcellin Berthelot (1827–1907), the French chemist who made heat measurement a chemistry of its own and who gave the subject the words it still speaks — EXOTHERMIC and ENDOTHERMIC were his coinages, and his laboratory\u2019s refined bomb vessels turned combustion from a demonstration into a measurement. Berthelot believed heat alone decided whether reactions run; the free-energy work of Gibbs and Helmholtz, which this chapter reaches in seat 1.4, corrected him. But his instrument survived the correction untouched: when a later section prices fuels by their combustion registers, it is reading Berthelot\u2019s thermometers.' },
    { kind: 'callout', tone: 'warn', title: 'The honesty label on the 20.7 kJ K⁻¹ witness', text: 'This lesson\u2019s required warning, in full: the bomb calculation in this section — C = 20.7 kJ K⁻¹, 1.00 g of graphite, ΔT = 1 K, ΔcU = −248.4 kJ mol⁻¹ — is a method-toy register, built to keep the arithmetic clean, NOT a measurement claim. The real enthalpy of combustion of graphite is −393.5 kJ mol⁻¹, which on the same vessel means 32.8 kJ per gram and a rise of 1.58 K. Write the toy figure into an answer as if it were the standard value and you are wrong by 145 kJ; write it as \u201cthe method, worked on toy numbers\u201d and you are exactly right. Label your witnesses. Every honest ledger in this book — the bond-enthalpy estimates of seat 1.2, this bomb census — carries its label in plain sight, and so should your answers.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · The Cp − Cv = R Bridge                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Cp − Cv = R Bridge' },
    { kind: 'para', text: 'Gases deserve their own register law, and it is the shortest exact statement in this lesson: for an ideal gas, $C_p - C_v = R$, with $R = 8.314$ J mol⁻¹ K⁻¹. Read it as a sentence: the heat capacity measured at constant pressure exceeds the one measured at constant volume by exactly the gas constant, per mole, for every ideal gas there is — helium, hydrogen, methane, anything that obeys $pV = nRT$. The gap does not depend on the gas\u2019s identity, on the temperature, or on the pressure. It depends on one thing only: at constant pressure the gas has room to move, and at constant volume it does not. Everything else in this section is that sentence unpacked.' },
    { kind: 'para', text: 'Why must the constant-pressure register be the bigger one? Watch the two warmings run. At constant volume — gas sealed in a rigid flask — every joule fed in has one job: raise the temperature. The molecules cannot spend energy on anything else, because pushing a piston is the only expenditure an ideal gas knows, and there is no piston to push. At constant pressure — gas trapped under a freely sliding piston loaded to stay at 1 atm — the same joules have two jobs. They must raise the temperature AND they must fund the expansion, because a warming gas at fixed pressure must grow in volume, and growing volume means pushing the atmosphere back. That second job is a real bill: the piston\u2019s extra room is bought with heat. So to produce the SAME temperature rise at constant pressure, you must feed MORE heat than at constant volume — which is precisely the statement $C_p > C_v$.' },
    { kind: 'para', text: 'The ledger pins the gap at exactly R, and the derivation is three lines on one mole. At constant volume, all the heat becomes internal energy: $\\Delta U = C_v \\Delta T$. At constant pressure, the heat becomes enthalpy: $\\Delta H = C_p \\Delta T$. But lesson 1.1\u2019s definition says $\\Delta H = \\Delta U + \\Delta(pV)$, and for one mole of ideal gas $pV = RT$, so a rise of ΔT inflates $pV$ by exactly $\\Delta(pV) = R\\Delta T$ — the expansion bill, computed from the gas law itself. Substitute: $C_p \\Delta T = C_v \\Delta T + R\\Delta T$, cancel the common rise, and the bridge stands: $C_p - C_v = R$. The R that appears is the SAME R that lives in $pV = RT$ — the gas constant is, literally, the price of expanding one mole of ideal gas by one kelvin at constant pressure.' },
    { kind: 'example', title: 'The bridge is extensive: it scales with moles', steps: [
      'One mole of any ideal gas: the gap is $C_p - C_v = R = 8.314$ J mol⁻¹ K⁻¹ — its size does not care which gas, only that the gas is ideal.',
      'Two moles: the vessel must push the piston twice as far per kelvin, so the per-SAMPLE gap doubles: $2 \u00d7 8.314 = 16.628$ J K⁻¹.',
      'Half a mole: the per-sample gap halves to 4.157 J K⁻¹ for the vessel — while the PER MOLE gap stays 8.314 J mol⁻¹ K⁻¹, because the bridge, like every per-mole register, is intensive.',
      'Check the logic against the meaning: the gap IS the expansion work per kelvin, and expansion work scales with the amount that expands — so the extensivity of the gap follows from the physics before the formula confirms it.',
    ], answer: 'Per mole, Cp − Cv = R = 8.314 J mol⁻¹ K⁻¹ for any amount; per sample, the gap is nR — 16.628 J K⁻¹ for 2 mol, 4.157 J K⁻¹ for 0.5 mol.' },
    { kind: 'para', text: 'The bridge has a reaction-sized sibling, and seat 1.1 already met it: ΔH = ΔU + ΔngRT. Same idea, different ledger. When a reaction changes the number of gas moles, its enthalpy and internal-energy registers differ by exactly the pV work that the gas-mole change performs against the atmosphere — Δng moles\u2019 worth of expansion or contraction, priced at R per mole per kelvin at the reaction temperature. The graphite combustion of section 3 sat at Δng = 0 and the registers coincided; methane\u2019s combustion, three gas moles in and one out, does not sit so conveniently, and a bomb measurement of it would need the one-line correction before joining the enthalpy table. Heat-capacity registers and reaction registers obey the same law for the same reason: the atmosphere is a creditor, and it charges R.' },
    { kind: 'para', text: 'Three registrations make the bridge exam-ready. First, direction: $C_p$ is ALWAYS the bigger register for a gas — any option, table or argument that claims otherwise has quietly ignored the expansion bill, and the expansion bill never refunds. Second, magnitude: the gap is exactly 8.314 J mol⁻¹ K⁻¹ per mole for ideal gases, small for real liquids and solids but exact and unavoidable for the ideal model. Third, usage: the tables this lesson quotes — water\u2019s 75.3, ice\u2019s 36.8 — are $C_p$ values, because benches, beakers and atmospheres hold pressure constant, not volume; $C_v$ for the same liquid exists and differs, but the difference is a few per cent and rarely reaches classroom arithmetic. The bridge earns its exam marks in one move: given any two of $C_p$, $C_v$ and R, produce the third — and say, in one clause, that the piston paid the difference.' },
    { kind: 'callout', tone: 'insight', title: 'The piston tax', text: 'Here is the whole section compressed into one image: at constant pressure, every kelvin of warming hires the atmosphere. The gas must lift the piston — push back the entire sky standing on it — by whatever extra volume the warming demands, and the gas law prices that lift at $p\\Delta V = R\\Delta T$ per mole: 8.314 joules of work for every kelvin, per mole. That bill is the entire gap $C_p - C_v$. Nothing about the gas\u2019s chemistry appears in it, because pushing a piston is chemistry-free; it is geometry against pressure. At constant volume the atmosphere is never employed, no bill arrives, and the registers collapse into one. Heat capacities differ for exactly one reason: room to move.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · Reaction Enthalpies from the Formation Table        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reaction Enthalpies from the Formation Table' },
    { kind: 'para', text: 'Sections 1 to 4 priced heat; this section prices REACTIONS, and the instrument is a table rather than a vessel. The formation table carries one entry per compound — the enthalpy change when one mole of it is assembled from its elements in their standard states — and it comes with a built-in zero: the formation enthalpy of an element in its standard state, oxygen gas among them, is exactly 0, because forming an element from itself is no change at all. From that table, every reaction enthalpy is one subtraction away: $\\Delta H_r = \u03a3\\nu\\Delta H_f(\\text{products}) - \u03a3\\nu\\Delta H_f(\\text{reactants})$, where ν is each species\u2019 stoichiometric coefficient. Seat 1.2 built that machinery; here it is worth one full audit, because the audit\u2019s result is the strongest self-consistency check in the chapter.' },
    { kind: 'para', text: 'Run the audit on methane combustion: $CH_4(g) + 2O_2(g) \u2192 CO_2(g) + 2H_2O(l)$. The formation register reads: CO₂ −393.5 kJ mol⁻¹, H₂O(l) −285.8 kJ mol⁻¹, CH₄ −74.8 kJ mol⁻¹, O₂ zero by definition. Products first, coefficients included: $-393.5 + 2 \u00d7 (-285.8) = -965.1$ kJ. Reactants: $-74.8 + 2 \u00d7 0 = -74.8$ kJ. Subtract: $\\Delta H_r = -965.1 - (-74.8) = -890.3$ kJ mol⁻¹. Now the audit: the tables also list methane\u2019s combustion enthalpy directly — measured in a bomb, as section 3 explained — at exactly −890.3 kJ mol⁻¹. The formation-sum route and the direct measurement agree to the final decimal. That exact agreement is not luck; it is Hess\u2019s additivity audited forward, the whole chapter\u2019s price list checked against itself. When your own sum misses the tabulated figure, the error is yours, not the table\u2019s.' },
    { kind: 'para', text: 'The table prices reactions between COMPOUNDS; state functions price every route between any two states, and the freezing path is the cleanest witness of that power in this lesson. Take one mole of liquid water at 10 °C and walk it to ice at 0 °C. No vessel measures that change directly — liquid and ice would trade heat unevenly, supercool and slush, and no single thermometer reading could bill it. But H is a state function, so ANY route between the same two states totals the same, and a three-leg route through ordinary measurements exists: cool the liquid from 10 °C to 0 °C (a plain $q = C\\\Delta T$ leg on the liquid register); freeze at 0 °C (the phase change, the pinned ΔfusH of 6.03 kJ mol⁻¹ leaving as 6030 J); then cool the ice below, on its own cheaper register. Three legs, each one measurable on its own: two slopes on two registers, one plateau between them.' },
    { kind: 'para', text: 'The journey, stated precisely so that every leg is measurable on its own: cool the LIQUID from 10 °C down to 0 °C; FREEZE at 0 °C; then cool the ICE — which has just formed at 0 °C — down ten degrees further. Read the pinned ledger for the full path as NCERT\u2019s Problem 5.10 runs it: leg one, cooling the liquid ten degrees, releases $75.3 \u00d7 10 = 753$ J; leg two, the freezing itself, releases 6030 J; leg three, cooling the newly formed ice a further ten degrees, releases $36.8 \u00d7 10 = 368$ J. The route therefore runs 10 °C liquid → 0 °C liquid → 0 °C ice → −10 °C ice — three legs, two slope legs on two different registers, one plateau leg in between. Total: $-753 - 6030 - 368 = -7151$ J, or −7.15 kJ for the journey. Figure C draws the ladder: two modest steps of cooling and one long drop of freezing between them, the plateau at 0 °C where temperature holds while phase trades for bond energy.' },
    { kind: 'figure', caption: 'The freezing-path ladder: one mole of water walks from liquid at 10 °C down to ice at −10 °C by three legs — cool the liquid (−753 J, register 75.3), freeze at the 0 °C plateau (−6030 J), cool the ice (−368 J, register 36.8). The state-function total is −7151 J = −7.15 kJ.', svg: fphysE(760, 420, 'Descending staircase of the freezing path: a start platform for liquid water at 283 kelvin, a small drop of 753 joules cooling the liquid, a large drop of 6030 joules freezing at 273 kelvin, a small drop of 368 joules cooling the ice, ending at ice at 263 kelvin, totalling 7151 joules released', [
        peTxt(380, 30, 'the freezing-path ladder: one journey, three legs', 14, fpE.tealInk, 'middle', '700'),
        peTxt(380, 50, '1 mol of water: 10 °C liquid → 0 °C liquid → 0 °C ice → −10 °C ice', 12, fpE.mid),
        peTxt(130, 88, 'liquid water · 283 K', 12, fpE.ink),
        peLine(60, 100, 200, 100, fpE.ink, 2.5),
        peLine(200, 100, 552, 100, fpE.amber, 1.5, '5 5'),
        peBox(556, 84, 184, 48, fpE.panel, fpE.amber, 8),
        peTxt(648, 104, 'ΔH(total) = −7151 J', 13, fpE.ink, 'middle', '700'),
        peTxt(648, 122, '= −7.15 kJ for the path', 12, fpE.ink),
        peArrow(200, 100, 200, 125, fpE.orange, 2.5),
        peLine(200, 125, 340, 125, fpE.ink, 2.5),
        peTxt(208, 116, '−753 J · cool the liquid (75.3 × 10)', 12, fpE.orange, 'start'),
        peArrow(340, 125, 340, 328, fpE.orange, 2.5),
        peLine(340, 328, 480, 328, fpE.ink, 2.5),
        peTxt(348, 232, '−6030 J · freeze at 273 K (−6.03 kJ)', 12, fpE.orange, 'start'),
        peArrow(480, 328, 480, 340, fpE.orange, 2.5),
        peLine(480, 340, 620, 340, fpE.ink, 2.5),
        peTxt(395, 356, 'the freeze plateau: 0 °C throughout', 12, fpE.tealInk),
        peTxt(560, 316, '−368 J · cool the ice', 12, fpE.orange, 'start'),
        peLine(556, 318, 486, 334, fpE.orange, 1.5),
        peTxt(628, 356, 'ice · 263 K', 12, fpE.ink, 'start'),
        peTxt(380, 390, 'two slope legs on two registers, one plateau leg at the phase change', 12, fpE.mid),
        peTxt(380, 412, 'H is a state function: whichever route you walk, the total is −7151 J', 12.5, fpE.ink),
      ]) },
    { kind: 'para', text: 'Look once at the plateau, because it carries the deepest idea in the path. While water freezes, the temperature does not move: the 6030 J leave as bonds settle, not as molecular speed. That is why the middle leg is a cliff in Figure C rather than a slope — enthalpy falls while the thermometer sleeps. The two cooling legs behave opposite: enthalpy and temperature fall together, each billed by its own register, 75.3 for the liquid and 36.8 for the ice — and the ice\u2019s cheaper register is exactly section 1\u2019s ladder showing up inside a path sum. One journey, three legs, two registers, one plateau: the freezing path is the whole lesson wearing a single worked example.' },
    { kind: 'para', text: 'The formation table also converts per-mole registers into total bills, and NCERT\u2019s exercise 5.11 is the pocket-size witness. Carbon burns to carbon dioxide at ΔcH = −393.5 kJ mol⁻¹. How much heat leaves when enough carbon burns to make 35.2 g of CO₂? Amount first, as always: the molar mass of CO₂ is $12 + 2 \u00d7 16 = 44$ g mol⁻¹, so the bill covers $35.2 \u00f7 44 = 0.8$ mol. Then the table: $0.8 \u00d7 393.5 = 314.8$ kJ released — a ledger entry of $\\Delta H = -314.8$ kJ. The same three moves as the calorimetry craft, run in reverse: there the rise told you the heat; here the table tells you the heat per mole and the amount stretches it to the bill. Master both directions and the table stops being a page of numbers and becomes what it is — a currency converter between moles and joules.' },
    { kind: 'para', text: 'The table\u2019s built-in zero quietly hands you free entries. Because elements define the zero, the combustion of an element in oxygen IS its compound\u2019s formation entry wearing a different name: burn H₂ in O₂ to make liquid water, and the reaction enthalpy is ΔfH of H₂O(l) = −285.8 kJ mol⁻¹ — one reaction, two register names, one number. That is why the formation table and the combustion table can audit each other at all: they are the same bookkeeping read from two directions, elements-to-compound and compound-to-oxidised-products. Exercise 5.11\u2019s witness worked because carbon\u2019s combustion and CO₂\u2019s formation are literally the same reaction — same equation, same enthalpy, −393.5 kJ mol⁻¹ — quoted in whichever register the question reached for. When a question\u2019s wording leaves the register unclear, ask which journey the number describes: assembled, or burned.' },
    { kind: 'para', text: 'Same compound, two table entries — and the census of which entry a question means is half the battle. Methane carries a FORMATION entry, −74.8 kJ mol⁻¹, the price of assembling CH₄ from graphite and hydrogen; it carries a COMBUSTION entry, −890.3 kJ mol⁻¹, the payout of burning it in oxygen. The two numbers describe different journeys from different reference points, so they are not interchangeable — and the formation-sum machinery of this section exists precisely because combustion entries and formation entries must be reconciled on one stage. When a question quotes a table value, read the subscript before the arithmetic: ΔfH means assembled-from-elements, ΔcH means burned-in-oxygen, and the exactness audit of this section — formation sums reproducing combustion tables to the digit — is what makes the two registers one system rather than two disconnected lists.' },
    { kind: 'example', title: 'The methane audit, line by line', steps: [
      'Write the equation and count its gas census: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l) — three moles of gas in, one out, so this combustion WILL need the ΔngRT correction if a bomb ever measures it directly.',
      'Open the formation register: CO₂ −393.5 kJ mol⁻¹; H₂O(l) −285.8 kJ mol⁻¹; CH₄ −74.8 kJ mol⁻¹; O₂ exactly 0 — an element in its standard state defines the zero.',
      'Sum the products, coefficients included: $-393.5 + 2 \u00d7 (-285.8) = -965.1$ kJ.',
      'Sum the reactants the same way: $-74.8 + 2 \u00d7 0 = -74.8$ kJ.',
      'Subtract: $\\Delta H_r = -965.1 - (-74.8) = -890.3$ kJ mol⁻¹ — matching the tabulated ΔcH of methane EXACTLY. The formation table has audited its own combustion column, and the audit closes to the digit.',
    ], answer: 'ΔrH = −890.3 kJ mol⁻¹, identical to the tabulated combustion value — the formation-sum route is exact, not an estimate.' },
    { kind: 'callout', tone: 'exam', title: 'Three legs, one total: the path-sum discipline', text: 'Path questions reward one discipline: make every leg a measurable event, then let the state function add them. A leg must be either a slope on a named register ($q = C\\\Delta T$, with the right Cp for the phase) or a plateau at a named phase change (ΔfusH, ΔvapH — take the sign from the direction: freezing and condensing release, melting and boiling absorb). Reverse the journey and every sign flips: the mirror path, ice at −10 °C back to water at 10 °C, absorbs exactly $+7151$ J. And mind the phase trap: cooling WATER uses 75.3, cooling ICE uses 36.8 — quote the wrong register on the wrong leg and both legs are wrong. The ladder in Figure C is the shape of nearly every path answer the examiner sets.' },

    /* -------------------------------------------------------------- */
    /* Section 6 · The Fuel Census                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fuel Census' },
    { kind: 'para', text: 'Every register this lesson built now meets its biggest customer: fuel. A fuel is stored combustion — a compound whose enthalpy of combustion is large and negative, waiting for oxygen to come and collect. Three pinned witnesses span the everyday and the biological. Glucose: $\\Delta cH = -2802.0$ kJ mol⁻¹, the body\u2019s own combustion — every living cell runs this exact ledger, oxidising glucose to carbon dioxide and water. Butane: $\\Delta cH = -2658.0$ kJ mol⁻¹, the camping cylinder and the lighter refill. Ethanol: $\\Delta cH = -1366.8$ kJ mol⁻¹, the fermentation fuel and the spirit thermometer\u2019s subject. All three were priced by the bomb-era calorimetry of section 3; all three sit in this chapter\u2019s tables; and each now needs one more conversion before it can do the job fuels are compared for.' },
    { kind: 'para', text: 'The per-mole totals are the wrong currency for that job, and the reason is weight. One mole of glucose weighs 180 g; one mole of butane weighs 58 g. Per mole, glucose\u2019s 2802.0 out-scores butane\u2019s 2658.0 — and per gram, the ranking runs the other way. Fuels are bought, carried and burned by the gram, so the honest fuel register is kJ per gram: divide each combustion enthalpy by the molar mass, and build the molar masses from the atomic census (C 12, H 1, O 16) exactly as anywhere else in this book. Butane, C₄H₁₀: $4 \u00d7 12 + 10 \u00d7 1 = 58$ g mol⁻¹, so $2658 \u00f7 58 = 45.8$ kJ per gram. Glucose, C₆H₁₂O₆: $6 \u00d7 12 + 12 \u00d7 1 + 6 \u00d7 16 = 180$ g mol⁻¹, so $2802 \u00f7 180 = 15.6$ kJ per gram. Ethanol, C₂H₆O: $2 \u00d7 12 + 6 \u00d7 1 + 16 = 46$ g mol⁻¹, so $1366.8 \u00f7 46 = 29.7$ kJ per gram. Three divisions, and the census is made.' },
    { kind: 'para', text: 'Read the census and it tells one coherent story. Butane carries $45.8 \u00f7 15.6 \u2248 2.9$ times glucose\u2019s payout per gram — no accident, but arithmetic in disguise: glucose is already PARTLY oxidised, carrying six of its own oxygens that contribute mass but no further combustion, while butane is pure hydrocarbon, every gram of it pure C-and-H waiting to burn. Ethanol sits between at 29.7, its single oxygen diluting an otherwise rich hydrocarbon skeleton. So why does the body run on the weakest fuel in the census? Because fuel choice is never only about density. Glucose dissolves in water and travels through an aqueous plumbing system; it burns gently, enzyme-catalysed, at body temperature, instead of exploding; and its combustion\u2019s gas census — six moles of CO₂ out against six moles of O₂ in — gives $\\Delta ng = 0$, so the enthalpy ledger it lives by needs no volume correction. Density is one column of the census, not the whole table.' },
    { kind: 'para', text: 'The exam craft in this section is register selection, the same skill as section 2\u2019s vessel question, now applied to quotes and claims. A food label\u2019s \u201cenergy content\u201d is a per-gram combustion figure with the sign removed — glucose\u2019s −15.6 printed as 15.6 — and its unit discipline is the whole question: kJ per gram, not kJ per mole, unless the molar mass has been applied. A bomb measurement in a problem set is a ΔU until the gas census clears it: for glucose\u2019s combustion Δng = 0, so the bomb\u2019s ΔU serves as ΔH unchanged; for a fuel whose census does not clear, one ΔngRT correction stands between the vessel and the table. And every conversion between per-mole and per-gram runs through the molar mass — the same bridge section 1 used between Cp registers, now carrying combustion joules instead of heat-capacity joules. One bookkeeping habit, four sections of mileage.' },
    { kind: 'para', text: 'One more honest limit closes the census: a combustion enthalpy prices a PERFECT burn — all the heat out, all products settled into their table states. Reality discounts. An engine dumps part of its payout as exhaust heat and unburnt fractions; a body stores some of its glucose and spends the rest on its own schedule. None of that revises the register: 45.8 kJ per gram remains what a complete burn of butane delivers, and the census\u2019s job is to price the FUEL, not the machine that wastes it. So when an exam asks for the heat released by burning a stated amount, the register answers exactly; when it asks what a real stove or a real muscle extracts, the honest answer is \u201clesser than the register, by whatever the machine decides\u201d — a distinction worth writing down before any efficiency question is attempted, because the register sets the ceiling and the machine decides the discount.' },
    { kind: 'callout', tone: 'insight', title: 'You are a constant-pressure engine', text: 'The body is a walking coffee-cup calorimeter: it burns its fuel in solution, open to the atmosphere, at constant pressure close to 1 atm and a steady body temperature. So the ledger your cells actually live on is ΔH — the enthalpy register, not the internal-energy register — which is why the formation and combustion tables serve biology directly. The laboratory prices your food in a bomb, at constant volume; the census then checks the gas arithmetic: glucose\u2019s combustion has Δng = 0, so the bomb\u2019s ΔU and the body\u2019s ΔH agree without correction. When a register disagreement does appear — a fuel whose combustion changes gas-mole count — the correction is the one line seat 1.1 and section 2 taught. The engine and the instrument, it turns out, keep the same books.' },
    { kind: 'callout', tone: 'warn', title: 'The per-mole mirage', text: 'Rank fuels by their per-mole combustion enthalpies and the census lies to you: glucose at −2802.0 out-scores butane at −2658.0, and a candidate concludes the lunchbox holds the denser energy. Per gram — the register any physical comparison actually runs in — the verdict reverses: butane 45.8 kJ g⁻¹ against glucose 15.6 kJ g⁻¹, a factor of about 2.9 the other way. The mirage is weight: a mole of glucose carries 180 g against butane\u2019s 58, and the extra mass buys no combustion. The rule is mechanical and non-negotiable: CONVERT before you RANK. Per-mole registers compare reactions; per-gram registers compare fuels, foods and batteries of the everyday kind — and an exam question that hands you both masses and moles is testing precisely which comparison you choose to make.' },

    { kind: 'quiz', items: [
      { q: 'Water\u2019s molar heat capacity is 75.3 J mol⁻¹ K⁻¹. Which statement is the honest read of that number?', options: [
        'One mole of liquid water needs 75.3 J to climb 1 K — and one gram needs 75.3 ÷ 18.015 = 4.18 J for the same climb',
        'One gram of liquid water needs 75.3 J to climb 1 K',
        'One mole of water needs 75.3 J to heat from room temperature to boiling point',
        'The number shrinks when you warm a bigger pot of water, since heat spreads out',
      ], answer: 0, explain: 'The molar register prices ONE mole, and the specific register prices one gram through the same fact divided by the molar mass: 75.3 ÷ 18.015 = 4.18 J g⁻¹ K⁻¹. Option 1 quotes the molar value on the wrong register, option 2 confuses a heat capacity with the far larger enthalpy of vaporisation, and option 3 misstates intensivity — molar and specific registers are per-amount properties and do not care how big the pot is.' },
      { q: 'The same neutralisation is run twice: once in an insulated cup open to the atmosphere, once in a sealed steel bomb submerged in a known mass of water. Which pairing of measured quantities is correct?', options: [
        'Both vessels measure ΔH, because both measure heat',
        'Both vessels measure ΔU, because both contain the whole reaction',
        'The cup measures ΔU and the bomb measures ΔH',
        'The cup measures ΔH (constant pressure); the bomb measures ΔU (constant volume)',
      ], answer: 3, explain: 'The vessel fixes the variable that names the quantity. Open to the atmosphere means constant pressure, and at constant pressure the heat absorbed equals the enthalpy change, qp = ΔH. The sealed bomb locks the volume, blocks all pV work, and at constant volume qv = ΔU. \u201cBoth measure heat\u201d is true but answers nothing — which state function the heat equals depends entirely on what was held constant while it flowed.' },
      { q: 'A bomb calorimeter carries C = 20.7 kJ K⁻¹. The toy method burns 1.00 g of graphite and reads a rise of 1 K. The real register says ΔcH(graphite) = −393.5 kJ mol⁻¹. What rise would the SAME vessel show for 1.00 g of real graphite?', options: [
        'Still 1 K — the vessel fixes the rise, not the fuel',
        '12 K — one kelvin for every gram in a mole of carbon',
        '0.52 K — real graphite burns cooler than the toy assumes',
        'About 1.58 K: one gram releases 393.5 ÷ 12 = 32.8 kJ, and 32.8 ÷ 20.7 = 1.58',
      ], answer: 3, explain: 'The vessel fixes the PRICE per kelvin, not the rise: 20.7 kJ K⁻¹. Real graphite pays 393.5 ÷ 12 = 32.8 kJ into every gram, so the same vessel climbs 32.8 ÷ 20.7 ≈ 1.58 K — the honesty arithmetic this lesson insists on. The toy\u2019s clean 1 K was chosen to make the method visible, not measured from the world, and option 1 confuses the 12 g molar mass with the 1 g sample actually burned.' },
      { q: 'For one mole of ANY ideal gas, Cp − Cv equals —', options: [
        '0 — it is the same gas whatever holds it',
        'R = 8.314 J mol⁻¹ K⁻¹ — the per-kelvin cost of the expansion work a constant-pressure warming must fund',
        'Cv × Cp, the product of the two registers',
        '2R — one R for the warming and one for the pushing',
      ], answer: 1, explain: 'At constant volume every fed joule warms the gas; at constant pressure part of the feed must also push the piston, and the gas law prices that push at pΔV = RΔT per mole. The gap is therefore exactly R — independent of the gas\u2019s identity, the temperature and the pressure. Option 0 ignores the expansion bill entirely, and option 3 double-counts a bill that is paid once.' },
      { q: 'One mole of liquid water at 10 °C becomes ice at −10 °C by the three-leg path: cool the liquid (−753 J), freeze at 0 °C (−6030 J), cool the ice (−368 J). The total enthalpy change of the journey is —', options: [
        '−6030 J — the freezing leg dominates, so the small legs cancel',
        '−6398 J — the freezing leg plus one cooling leg',
        '−7151 J, that is −7.15 kJ — the state function totals all three legs, plateau and slopes alike',
        '+7151 J — freezing releases heat, so the ledger ends positive',
      ], answer: 2, explain: 'H is a state function: the route\u2019s total is the signed sum of its legs, −753 − 6030 − 368 = −7151 J = −7.15 kJ, plateau and slopes alike. Option 0 throws away two real legs because they look small, option 1 throws away the liquid\u2019s cooling leg, and option 3 flips the sign — heat RELEASED makes the enthalpy change negative. The mirror journey, ice back to water, would absorb exactly +7151 J with every sign reversed.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Re-run the aluminium witness at half the rise: the same 60.0 g of aluminium (molar C = 24 J mol⁻¹ K⁻¹) warms from 35 °C only to 45 °C. Compute the heat taken, and compare with the pinned 1067 J for the full 20 K climb.', solution: [
          'Amount first: $n = 60.0 \u00f7 27 = 2.222$ mol — the same block as exercise 5.9, so the same mole count.',
          'Rise next: $45 - 35 = 10$ K — exactly half of the original 20 K climb.',
          'The law: $q = nC\\Delta T = 2.222 \u00d7 24 \u00d7 10 = 533$ J.',
          'Compare: 533 is half of the pinned 1067 J within rounding — halve the rise and you halve the bill, because $q$ scales linearly in $\\Delta T$ once amount and capacity are fixed.',
        ], answer: 'q = 533 J — exactly half of the pinned 1067 J, because q scales linearly with the rise.' },
        { q: 'Convert the registers both ways: express water\u2019s molar 75.3 J mol⁻¹ K⁻¹ as a specific heat, and ice\u2019s 36.8 the same way. Then state which phase warms faster per gram, and by what factor.', solution: [
          'Water: $75.3 \u00f7 18.015 = 4.18$ J g⁻¹ K⁻¹ — the molar register divided by the molar mass of water.',
          'Ice: $36.8 \u00f7 18.015 = 2.04$ J g⁻¹ K⁻¹ — the same divisor, since both rows describe the same compound.',
          'Cross-check by multiplying back: $4.18 \u00d7 18.015 \u2248 75.3$ and $2.04 \u00d7 18.015 \u2248 36.8$ — the registers agree in both directions.',
          'Compare per gram: $4.18 \u00f7 2.04 \u2248 2.05$ — liquid water takes about twice the heat per gram, so ICE, with its cheaper register, warms about twice as fast.',
        ], answer: 'Water 4.18 J g⁻¹ K⁻¹; ice 2.04 J g⁻¹ K⁻¹; ice warms about 2.05× faster per gram.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The toy bomb register in action: a calorimeter carries C = 20.7 kJ K⁻¹ and 2.00 g of graphite burns inside it. Compute the heat released, the per-gram register, the per-mole ΔcU — and state, with the gas census, whether ΔcH differs.', solution: [
          'Heat from the vessel\u2019s receipt book: $q = C \u00d7 \\Delta T$. Two grams at the toy\u2019s 20.7 kJ per gram deliver $2 \u00d7 20.7 = 41.4$ kJ, so the jacket climbs $41.4 \u00f7 20.7 = 2.00$ K.',
          'Per-gram register: $41.4 \u00f7 2.00 = 20.7$ kJ g⁻¹ — the toy register itself, unchanged by the sample size.',
          'Per mole: one mole of graphite is 12 g, so $\\Delta cU = -20.7 \u00d7 12 = -248.4$ kJ mol⁻¹, negative because the heat is released.',
          'Gas census: C(s) + O₂(g) → CO₂(g) carries one gas mole on each side, $\\Delta ng = 1 - 1 = 0$, so $\\Delta cH = \\Delta cU$ — no correction, no R paid.',
        ], answer: 'q = 41.4 kJ for the 2.00 g sample (rise 2.00 K); 20.7 kJ g⁻¹; ΔcU = −248.4 kJ mol⁻¹ = ΔcH, since Δng = 0.' },
        { q: 'The honesty check, full arithmetic: the toy witness gave ΔcU = −248.4 kJ mol⁻¹ for graphite on the 20.7 kJ K⁻¹ vessel; the real register says ΔcH = −393.5 kJ mol⁻¹. Compute (a) the real per-gram heat, (b) the rise the same vessel would show for 1.00 g, (c) the percentage by which the toy undershoots the real per-mole value — then give the verdict.', solution: [
          '(a) Per gram, real: $393.5 \u00f7 12 = 32.8$ kJ g⁻¹ — the real combustion register divided by carbon\u2019s molar mass.',
          '(b) Same vessel, same gram: rise equals heat over capacity, $32.8 \u00f7 20.7 = 1.58$ K. The strip below draws both thermometers to scale: the toy lifts its tube 1.00 K, the real register lifts the same tube 1.58 K.',
          '(c) The toy undershoots by $393.5 - 248.4 = 145.1$ kJ mol⁻¹, which is $145.1 \u00f7 393.5 \u2248 37$ per cent of the real value.',
          'Verdict: the toy numbers teach the method — calibrate the vessel, read the rise, scale by the molar mass, check Δng — while the real register prices the world. Quote −248.4 as a measurement and you are wrong by more than a third; quote it as the method\u2019s toy and you are exactly right.',
        ], answer: '(a) 32.8 kJ g⁻¹; (b) 1.58 K on the same vessel; (c) low by about 37% — method-toy numbers, honestly labelled.', figures: [
          { caption: 'The bomb honesty ledger on one strip: the same 20.7 kJ K⁻¹ vessel, the same 1.00 g of graphite — the toy register lifts the tube 1.00 K, the real 32.8 kJ per gram lifts it 1.58 K.', svg: fphysE(760, 330, 'Two thermometer tubes to scale on the same 20.7 kilojoule-per-kelvin vessel: the toy register lifts the mercury one kelvin, the real 32.8 kilojoules per gram lifts it 1.58 kelvin', [
              peTxt(380, 26, 'same calorimeter, same 1 g of graphite — two truths', 14, fpE.tealInk, 'middle', '700'),
              peTxt(215, 48, 'toy method', 13, fpE.ink, 'middle', '700'),
              peTxt(535, 48, 'real graphite', 13, fpE.ink, 'middle', '700'),
              peLine(170, 60, 340, 60, fpE.sep, 1.5, '4 4'),
              peLine(420, 60, 590, 60, fpE.sep, 1.5, '4 4'),
              peLine(170, 160, 340, 160, fpE.sep, 1.5, '4 4'),
              peLine(420, 160, 590, 160, fpE.sep, 1.5, '4 4'),
              peLine(170, 260, 340, 260, fpE.sep, 1.5, '4 4'),
              peLine(420, 260, 590, 260, fpE.sep, 1.5, '4 4'),
              peTxt(380, 64, '2.00 K', 12, fpE.mid),
              peTxt(380, 164, '1.00 K', 12, fpE.mid),
              peTxt(380, 264, '0 (start)', 12, fpE.mid),
              peBox(200, 60, 30, 200, fpE.white, fpE.ink, 6),
              peBox(520, 60, 30, 200, fpE.white, fpE.ink, 6),
              peBox(202, 160, 26, 98, fpE.amber, 'none', 3),
              peBox(522, 102, 26, 156, fpE.red, 'none', 3),
              peTxt(240, 152, 'ΔT = 1.00 K', 12.5, fpE.ink, 'start', '700'),
              peTxt(560, 94, 'ΔT = 1.58 K', 12.5, fpE.ink, 'start', '700'),
              peTxt(215, 284, '20.7 kJ per gram burned', 12, fpE.ink),
              peTxt(215, 302, 'the toy register', 12, fpE.mid),
              peTxt(535, 284, '32.8 kJ per gram burned', 12, fpE.ink),
              peTxt(535, 302, 'the real register', 12, fpE.mid),
              peTxt(380, 322, 'same vessel, same price per kelvin: 32.8 ÷ 20.7 = 1.58 — the real world climbs half a kelvin higher', 12.5, fpE.ink),
            ]) },
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'Build and total the freezing path in both directions. (a) Walk one mole of water from liquid at 10 °C to ice at −10 °C by cool–freeze–cool and give the total. (b) State why the legs may be added at all. (c) Give the enthalpy change of the reverse journey, leg by leg. (d) Name the leg with NO temperature change and say what its joules do instead.', solution: [
          '(a) The three legs: cool the liquid, $75.3 \u00d7 10 = 753$ J released; freeze at 0 °C, the pinned ΔfusH of 6.03 kJ mol⁻¹ leaving as 6030 J; cool the ice, $36.8 \u00d7 10 = 368$ J released. Total: $-753 - 6030 - 368 = -7151$ J = −7.15 kJ.',
          '(b) The legs may be added because H is a state function — its change depends only on the endpoints (ice at −10 °C versus water at 10 °C), so every route between them totals the same, and this route is built entirely from measurable events: two slopes on named registers and one plateau at a named phase change.',
          '(c) Reverse the journey and every sign flips: $+368$ J to warm the ice from −10 °C to 0 °C, $+6030$ J to melt it, $+753$ J to warm the water to 10 °C — total $+7151$ J absorbed, the exact mirror of (a).',
          '(d) The phase-change leg — the plateau at 0 °C. Temperature holds while the phase trades, so the 6030 J go into unsetting the crystal (melting) or out of settling it (freezing), not into molecular speed.',
        ], answer: '(a) −7151 J = −7.15 kJ; (b) H is a state function, so any route between the endpoints totals the same; (c) +7151 J absorbed, leg for leg reversed; (d) the plateau — joules trade phase, not temperature.' },
        { q: 'The fuel census, full craft. For butane (ΔcH = −2658.0 kJ mol⁻¹), ethanol (−1366.8) and glucose (−2802.0): (a) build each molar mass from the atomic census and convert each to kJ per gram; (b) rank the three as fuels on the per-gram register; (c) compute how many grams of glucose deliver the same energy as 10.0 g of butane.', solution: [
          '(a) Molar masses from C 12, H 1, O 16: butane C₄H₁₀ = 58 g mol⁻¹ → $2658 \u00f7 58 = 45.8$ kJ g⁻¹; ethanol C₂H₆O = 46 g mol⁻¹ → $1366.8 \u00f7 46 = 29.7$ kJ g⁻¹; glucose C₆H₁₂O₆ = 180 g mol⁻¹ → $2802 \u00f7 180 = 15.6$ kJ g⁻¹. The bars below draw the census to scale.',
          '(b) Per gram: butane 45.8 > ethanol 29.7 > glucose 15.6. The per-mole ranking (glucose on top) flips once weight is priced, because glucose carries six of its own oxygens as mass that cannot burn.',
          '(c) 10.0 g of butane pays $10.0 \u00d7 45.8 = 458$ kJ. Match it on glucose\u2019s register: $458 \u00f7 15.6 \u2248 29.4$ g — nearly thirty grams of glucose to stand in for ten grams of butane, the 2.9× density gap doing the talking.',
          'Check the craft: every conversion ran through the molar mass, and the ranking only became honest once every entry wore the same per-gram register — convert before you rank.',
        ], answer: '(a) butane 45.8, ethanol 29.7, glucose 15.6 kJ g⁻¹; (b) butane > ethanol > glucose per gram; (c) about 29.4 g of glucose match 10.0 g of butane.', figures: [
          { caption: 'The kJ-per-gram fuel census, to scale: butane 45.8, ethanol 29.7, glucose 15.6 — each bar the combustion enthalpy divided by the molar mass.', svg: fphysE(760, 310, 'Three horizontal bars to scale for the fuel census: butane 45.8, ethanol 29.7 and glucose 15.6 kilojoules per gram', [
              peTxt(380, 30, 'the fuel census: kilojoules per gram, to scale', 14, fpE.tealInk, 'middle', '700'),
              peTxt(380, 50, 'ΔcH ÷ molar mass — the payout each gram carries', 12, fpE.mid),
              peTxt(240, 110, 'butane C₄H₁₀', 12.5, fpE.ink, 'end', '700'),
              peTxt(240, 126, '−2658.0 ÷ 58', 12, fpE.mid, 'end'),
              peBox(250, 92, 460, 40, fpE.orange, 'none', 4),
              peTxt(700, 86, '45.8 kJ/g', 13, fpE.ink, 'end', '700'),
              peTxt(240, 180, 'ethanol C₂H₅OH', 12.5, fpE.ink, 'end', '700'),
              peTxt(240, 196, '−1366.8 ÷ 46', 12, fpE.mid, 'end'),
              peBox(250, 162, 298, 40, fpE.teal, 'none', 4),
              peTxt(538, 156, '29.7 kJ/g', 13, fpE.ink, 'end', '700'),
              peTxt(240, 250, 'glucose C₆H₁₂O₆', 12.5, fpE.ink, 'end', '700'),
              peTxt(240, 266, '−2802.0 ÷ 180', 12, fpE.mid, 'end'),
              peBox(250, 232, 157, 40, fpE.green, 'none', 4),
              peTxt(417, 258, '15.6 kJ/g', 13, fpE.ink, 'start', '700'),
              peTxt(380, 298, 'convert before you rank: per gram, the cylinder beats the lunchbox by about 2.9×', 12.5, fpE.ink),
            ]) },
        ] },
      ] },
    ] },
  ],
}

export const lessonFphys1R: Lesson = {
  id: 'pchem-unit-1-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: ['the five-station arc', 'state functions versus path functions', 'Hess additivity re-run', 'entropy as direction', 'the Gibbs flip temperature', 'calorimetry receipts', 'the craft census', 'honest hand-offs'],
  objectives: [
    'Re-run the chapter\u2019s flagship witnesses cold: $\\\Delta U = 701 - 394 = +307$ J, the three expansion works (0 / \u2212810.6 / \u22123988 J), $\\\Delta_f H$(C\u2086H\u2086,l) = +48.51 kJ mol\u207b\u00b9 endothermic, $\\\Delta_f H$(CH\u2084) = \u221274.8, the bond estimate \u2212241 against \u2212241.8, and the freezing path \u22127151 J',
    'Read the law table as a tool bench: for each law (first law, Hess, second law, Gibbs, Cp \u2212 Cv = R) state its formula, what it computes, and the honest caveat that trims it',
    'Re-run the Gibbs mini-cycle on pinned limestone numbers: \u0394H +178.3, \u0394S +160.6, \u0394G(298) +130.4, flip 1110 K \u2014 and cross-check through the \u0394fG table at +131.4',
    'Match exam question shapes to tools in the craft census \u2014 state function, route, direction, spontaneity, heat size \u2014 each with its pinned witness and its caveat',
    'Name the honest hand-offs: equilibrium owns the Q register, kinetics owns speed, and the advanced fold reopens the books at the graduate register',
  ],
  prerequisites: ['pchem-enthalpy-ledger', 'pchem-hesss-craft', 'pchem-entropys-direction', 'pchem-the-gibbs-engine', 'pchem-thermochemistry-ledger'],
  sources: ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* Section 1 · the chapter map                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Map: Five Stations, One Arc' },
    { kind: 'para', text: 'Unit 1 asked one question in five moves: where does the energy go, and which way does the change run? The ledger (1.1) opened the books — $\\\Delta U = q + w$, $H = U + pV$, state functions separated from path functions — and its opening witness still stands: a system absorbs 701 J, pays out 394 J of work, and ΔU closes at $701 - 394 = +307$ J whichever route connects the same two states. The craft (1.2) made enthalpy movable, adding reactions like signed quantities until benzene’s formation closed at +48.51 kJ mol⁻¹ from combustion data alone. The direction lesson (1.3) mounted the arrow — entropy — and priced it: +13.4 J K⁻¹ for a reversible expansion, −242.8 J K⁻¹ mol⁻¹ for methane’s burning. The engine (1.4) merged both books into one verdict, ΔG = ΔH − TΔS, and found limestone’s flip at 1110 K. The register (1.5) logged the heat — 1067 J into an aluminium block, −7.15 kJ down a freezing path. This review walks the arc again, station by station.' },
    { kind: 'para', text: 'The method is the same at every station, and it is the method the examiner rewards: re-run, never re-state. A slogan (“enthalpy is a state function”) proves nothing on its own; the same slogan with its witness — ΔU closes at +307 J by any of the three expansion routes, whose works run 0, −810.6 and −3988 J — proves the machinery works in your hands. So each station below re-runs the flagship witnesses with their pinned numbers, no new arithmetic, because the pin register is already green. And each law is quoted with its honest edge, the caveat that keeps the tool from lying when it is pushed past its design. Read the map above, then the table: the chapter’s five laws with their one-line statements and their one-line trims — the whole review in ninety words.' },
    { kind: 'table', head: ['The law', 'Its one-line statement', 'Its honest edge'], rows: [
      ['first law — ΔU = q + w', 'energy is booked: heat and work in, ΔU the balance', 'q and w are path functions; only ΔU is a state property'],
      ['Hess’s law', 'ΔH adds over independent routes; the route forgets itself', 'every route must open and close on the same standard states'],
      ['second law', 'ΔS(total) = ΔS(sys) + ΔS(surr) > 0 for anything that runs', 'a negative ΔS(sys) can still run — the surroundings carry it'],
      ['Gibbs energy', 'ΔG = ΔH − TΔS: negative runs, zero is the flip', 'a verdict holds only at the temperature you quoted it'],
      ['Cp − Cv = R', 'the two heat capacities of an ideal gas differ by exactly R', 'ideal gases only — real gases keep a small correction'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'How to run this review', text: 'Cover each re-run and attempt it cold, then check against the pinned value. The witnesses are the same arithmetic the lessons used, so if your run lands elsewhere the error is in your run, not in the register. Signs carry the marks everywhere: work out is negative, heat in is positive, entropy products-minus-reactants, ΔG = ΔH − TΔS with T in kelvin. Finish at the craft census and the doorstep — they are the compression the exam actually asks for, and the doors the next chapters walk through.' },
    { kind: 'figure', caption: 'The chapter map: five stations on one reading line — the ledger books the energy (307 J, three expansion works), the craft moves enthalpy across routes (+48.51), the direction lesson mounts the arrow (−242.8 against +13.4), the engine merges the books (the 1110 K flip), and the register logs the heat (1067 J, −7.15 kJ).', svg: fpRmapSvg() },

    /* -------------------------------------------------------------- */
    /* Section 2 · every witness re-run                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Every Witness, Re-run Cold' },
    { kind: 'para', text: 'A witness, for this chapter’s purposes, is a number you can rebuild from rawer numbers — heat and work from the first law, an enthalpy from formation sums, a direction from an entropy census, a verdict from the Gibbs engine, a heat receipt from calorimetry. The pin register has already checked every rebuild; a review’s job is to make the rebuilds runnable from memory. Two rules govern the re-runs below. First, no new arithmetic: every value is the chapter’s own, quoted with its sign and its conditions. Second, the conditions are part of the answer — a ΔG without its temperature, a ΔS without its standard states, a work term without its opposing pressure are all half-answers, and half-answers are how marks leak.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-1R-tea.webp', alt: 'A stoneware cup of tea on a sunlit windowsill, steam curling upward as the tea cools toward the morning-cool room — heat flowing downhill with a receipt worth logging', caption: 'The chapter in one kitchen image: heat flows downhill from tea to room, $q = mc\\\Delta T$ logs the receipt, and entropy signs the direction — the cup cools because ΔS(total) > 0, never the reverse.' },
    { kind: 'para', text: 'The photograph above is the whole chapter in one kitchen scene. The tea is hotter than the room, so heat flows one way — downhill — and never back on its own; that is the second law wearing a morning robe. The size of the flow is a register question: $q = mc\\\Delta T$, the 1.5 receipt, priced in joules per kelvin of cool-down. The direction is a 1.3 question: the tea loses entropy as it cools, but the room gains more, so ΔS(total) > 0 and the cooling runs. The engine would attach a Gibbs number to the verdict; the ledger books the energy leaving the cup as heat, q — not work, because nothing moves. Five lessons, one cooling cup.' },
    { kind: 'para', text: 'Witness one, the ledger’s opening entry: a system absorbs 701 J of heat and does 394 J of work on its surroundings. The first law books it in one line — $\\\Delta U = q + w = 701 - 394 = +307$ J — and the sign discipline is the whole exam: heat IN is positive, work BY the system is negative. ΔU is a state function, so by any route between the same states the balance reads +307 J; q and w are path functions and change with the route, which is exactly what the expansion registers show next.' },
    { kind: 'para', text: 'Witness two, the three expansion registers — one mole of ideal gas, one volume change (2 L to 10 L), three routes. Free expansion into vacuum: the external pressure is zero, so w = 0, and for the ideal gas at constant temperature q = 0 too — nothing opposes, nothing bills. Constant external pressure at 1 atm: w = −pΔV = −8 L·atm, and $8 \\\times 101.325 = 810.6$, so w = −810.6 J. Reversible isothermal at 298 K: $w = -2.303\\\,nRT\\\log(V_f/V_i)$ = −39.37 L·atm = −3988 J ≈ −3.99 kJ — the reversible path does the most work, and its heat receipt prices the entropy: $\\\Delta S = q_{rev}/T = +13.4$ J K⁻¹.' },
    { kind: 'para', text: 'Witness three converts between the two books. Water vapourising at 373 K: ΔH = 41.00 kJ mol⁻¹ and Δng = −1, so $\\\Delta U = \\\Delta H - \\\Delta n_g RT$ gives $41.00 - 3.096 = 37.904$ kJ mol⁻¹ (NCERT’s R = 8.3; 8.314 lands a hair lower at 37.899). The swimmer at 298 K: ΔvapH° = 44.01 kJ mol⁻¹, one mole evaporating off the skin, Δng = −1 again — ΔU = $44.01 - 2.478 = 41.53$ kJ mol⁻¹. The gas-mole census Δng is the entire difference between the books; when it is zero — graphite’s burning, one gas mole in and one out — ΔH and ΔU coincide.' },
    { kind: 'para', text: 'Witness four is the craft’s flagship cycle, and the sign deserves a full stop. Benzene burns with ΔcH(C₆H₆,l) = −3267.0 kJ mol⁻¹. Its combustion products assemble from the elements for 6 × (−393.5) + 3 × (−285.83) = −3218.49 kJ mol⁻¹. Hess closes the loop: $-3218.49 + 3267.0 = +48.51$ kJ mol⁻¹, so ΔfH(C₆H₆,l) = +48.51 kJ mol⁻¹ — ENDOTHERMIC. The engine wins over the tired slogan: formation enthalpies are not always negative, and benzene is the standing counter-example. The forward check seals it — rebuild the combustion from formation sums and $-3218.49 - 48.51 = -3267.0$, exact.' },
    { kind: 'para', text: 'Witness five re-runs methane the same way. The element plate: graphite to CO₂ for −393.5, two hydrogens to liquid water for 2 × (−285.8) = −571.6, then methane’s own combustion reversed for +890.3. The sum: $-393.5 - 571.6 + 890.3 = -74.8$ kJ mol⁻¹, so ΔfH(CH₄,g) = −74.8 kJ mol⁻¹. The forward check rebuilds the burning from the formation table: (−965.1) − (−74.8) = −890.3, matching the tabulated ΔcH exactly — the register closes in both directions, which is what makes it a register.' },
    { kind: 'para', text: 'Witness six, ethanol: products 2 × (−393.5) + 3 × (−285.83) = −1644.49, then reverse the combustion (ΔcH = −1366.8) and add: $-1644.49 + 1366.8 = -277.69$ kJ mol⁻¹, quoted −277.7. The honesty label rides along: some tables round the combustion to −1367, which would land at −277.5 — a 0.2 kJ wobble born in the input rounding, not in the method. Rounding is honest when you say where it happened.' },
    { kind: 'para', text: 'Witness seven is the honest estimate. For H₂ + ½O₂ → H₂O(g): break H–H (436) and half an O=O (498/2 = 249), charge 685; make two O–H (2 × 463 = 926), pay out; $685 - 926 = -241$ kJ mol⁻¹ against the table’s −241.8 — within 1 kJ. The caveat is the lesson: bond enthalpies are AVERAGES taken across many compounds, so the estimate is honest to about a kilojoule and nothing finer; formation sums are the exact book, the bond route the quick sketch.' },
    { kind: 'para', text: 'Witness eight prices phase changes in entropy at the change itself. Fusion at 0 °C: $6030/273 = 22.1$ J K⁻¹ mol⁻¹. Vapourisation at 100 °C: $41000/373 = 109.9$ J K⁻¹ mol⁻¹ — the larger enthalpy per kelvin, and vapourising wins the entropy census the way it should. At 298 K the S° table tells the same story in kind: 188.8 − 69.9 = 118.9 J K⁻¹ mol⁻¹ for liquid to gas — a different route to the same direction, and the two routes agree on the sign, which is the point.' },
    { kind: 'para', text: 'Witness nine reads direction from the S° table. Methane’s combustion collapses three gas moles into one gas mole plus a liquid: ΔS = (213.7 + 2 × 69.9) − (186.3 + 2 × 205.0) = −242.8 J K⁻¹ mol⁻¹. Negative — yet the burning runs, because the surroundings take the released 890.3 kJ mol⁻¹ and gain more entropy than the system lost. Ammonia’s formation tells the same story from the stoichiometry alone: 2 × 192.8 − (191.6 + 3 × 130.7) = −198.1 J K⁻¹ mol⁻¹, four gas moles to two. The system’s column alone never decides; ΔS(total) does.' },
    { kind: 'para', text: 'Witness ten is the engine’s flagship, run as one chain. CaCO₃ → CaO + CO₂: ΔH = (−635.1 − 393.5) − (−1206.9) = +178.3 kJ mol⁻¹; ΔS = 39.8 + 213.7 − 92.9 = +160.6 J K⁻¹ mol⁻¹; ΔG(298) = $178.3 - 298.15 \\\times 0.1606 = +130.4$ kJ mol⁻¹ — sealed shut at room temperature. The ΔfG table route lands at (−603.3 − 394.4) − (−1129.1) = +131.4 kJ mol⁻¹: two independent routes inside 1 kJ of each other, exactly the agreement Hess’s law demands. And the flip: ΔG = 0 at $T = 178300/160.6 \\\approx 1110$ K — above it, the decomposition runs. Lime kilns held that temperature for centuries before anyone wrote a Gibbs energy.' },
    { kind: 'para', text: 'Witness eleven reads spontaneity backwards through K. Ozone’s formation sits at Kp = 2.47 × 10⁻²⁹ — a vanishing equilibrium — and $\\\Delta G^\\\circ = -2.303\\\,RT\\\,\\\log K_p$ turns that into +163 kJ mol⁻¹ (Lange’s table says 163.2: corroboration, not coincidence). Run the bridge the other way and ΔG° = −13.6 kJ mol⁻¹ opens into log K = 2.38, K = 2.4 × 10². The K register is the doorstep to the equilibrium chapter, and the engine already walks it in both directions.' },
    { kind: 'para', text: 'Witness twelve is the register’s workhorse: $q = nC\\\Delta T$. The aluminium block: 60.0 g is 2.222 mol, molar capacity 24 J K⁻¹ mol⁻¹, warmed through 20 K — $q = 2.222 \\\times 24 \\\times 20 = +1067$ J. Its honesty label comes from the bomb calorimeter: the toy method (20.7 kJ K⁻¹ jacket, 1 g graphite, 1 K rise) prices graphite at −248.4 kJ mol⁻¹, while the true ΔcH is −393.5 — the same jacket would read 1.58 K, not 1. The instrument bills what it sees; the standard states must match before two numbers may be compared.' },
    { kind: 'para', text: 'Witness thirteen walks a path. One mole of water: cool the liquid 10 K (753 J out), freeze it at 0 °C (6030 J out), cool the ice 10 K more (368 J out). The path total: $-753 - 6030 - 368 = -7151$ J ≈ −7.15 kJ. Three different legs — two at capacities 75.3 and 36.8 J K⁻¹ mol⁻¹, one at the 6.03 kJ mol⁻¹ phase change — add cleanly only because the endpoints are fixed states; the legs are the route’s business, the total the state’s. That is witness one’s lesson, executed at the register.' },
    { kind: 'callout', tone: 'exam', title: 'The sign register (how the marks are earned)', text: 'Four conventions grade every re-run, and each has killed a full solution. Work: positive INTO the system, negative BY it — the expansion works 0 / −810.6 / −3988 J all carry minus because the gas pushes out. Heat: positive in, negative out — the freezing path’s legs are all negative because the water pays. Entropy: products minus reactants from the S° table, in J K⁻¹ mol⁻¹, converted with T in kelvin before it touches ΔG. Gibbs: ΔG = ΔH − TΔS, never ΔH + TΔS — the minus is the engine. And one trap with a name: benzene’s +48.51, the endothermic formation the “always negative” slogan will not survive.' },
    { kind: 'figure', caption: 'The witness table: the flagship re-runs compressed to ten rows — one row per register, each value straight from the green pin register with sign and units intact. Cover the middle column and call each number cold before you read on.', svg: fpRwitnessSvg() },

    /* -------------------------------------------------------------- */
    /* Section 3 · the law table                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Law Table' },
    { kind: 'para', text: 'Laws earn their place on a tool bench by what they compute and by where they honestly stop. The table below lays the chapter’s five laws out that way: the formula, the job it does, and the caveat that keeps it from being quoted past its design. Notice the shape of the caveats — they are nearly all about SCOPE, which quantities, which states, which temperatures, not about correctness. A law misused is almost never a wrong law; it is the right law read outside its borders, and the examiner’s trick questions live exactly on those borders.' },
    { kind: 'table', head: ['The law', 'Its formula', 'What it computes', 'The honest caveat'], rows: [
      ['first law', 'ΔU = q + w; ΔH = ΔU + ΔngRT', 'the energy balance; the heat at constant pressure', 'q and w are path functions; Δng needs a gas census'],
      ['Hess’s law', 'ΔH adds over independent routes', 'enthalpies no instrument measures directly (benzene +48.51)', 'same standard states at both ends of every route'],
      ['second law', 'ΔS(total) = ΔS(sys) + ΔS(surr) > 0', 'the direction arrow for any real change', 'ΔS(sys) alone misleads: combustion runs at −242.8 J K⁻¹ mol⁻¹'],
      ['Gibbs energy', 'ΔG = ΔH − TΔS', 'spontaneity at a stated T; the flip where ΔG = 0 (1110 K)', 'a verdict holds only at the temperature quoted'],
      ['Cp − Cv = R', 'Cp − Cv = 8.314 J K⁻¹ mol⁻¹', 'one capacity from the other, for gases', 'ideal gases only — the atmosphere’s exact charge'],
    ] },
    { kind: 'para', text: 'The rows chain, and the chain is the arc. The first law defines the books and separates state from path; Hess inherits route-independence for enthalpy because ΔH rides on state functions; the second law supplies the direction arrow the first law cannot; the Gibbs engine merges the two ledgers into one temperature-dependent verdict; and Cp − Cv = R closes the register with the atmosphere’s exact charge on the gas books. Read downward, each law uses the one above it; read upward, each caveat explains why the law below was needed.' },
    { kind: 'callout', tone: 'historical', title: 'One minute for the bench’s history', text: 'Hess announced the additivity in 1840, from measured heats, decades before anyone could explain it. Gibbs forged the energy that now carries his name in the papers of 1873–1878, and chemists took decades to notice. The 1110 K flip needed no theory at all — lime kilns ran above it for centuries because the mortar business demanded it. The laws were pinned by instruments and use before they were pinned by derivations; the review’s re-runs honour that order.' },

    /* -------------------------------------------------------------- */
    /* Section 4 · the craft census                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Craft Census: Which Tool for Which Question' },
    { kind: 'para', text: 'The exam rarely names the law it wants; it dresses the question until you recognise the shape. Five shapes own this unit’s paper. “Does the route change the bill?” is a state-function question wearing work clothes. “Find the enthalpy you cannot measure” is Hess in a lab coat. “Which way does it run?” hands you the S° table. “Will it run at THIS temperature?” is the Gibbs engine with a thermometer. “How big is the heat?” is calorimetry with a receipt pad. The census below maps each shape to its tool and to the pinned witness that proves the tool works — quote the witness, and the answer stops being a slogan.' },
    { kind: 'table', head: ['The question shape', 'The tool', 'The pinned witness that proves it'], rows: [
      ['Does the route change the bill?', 'first-law bookkeeping; state versus path', 'one ΔU = +307 J against works 0 / −810.6 / −3988 J'],
      ['Find the enthalpy you cannot measure', 'Hess’s craft over formation or combustion routes', 'ΔfH(C₆H₆,l) = +48.51; ΔfH(CH₄) = −74.8; ethanol −277.7'],
      ['Which way does it run?', 'second law: the S° census, ΔS(total)', '−242.8 J K⁻¹ mol⁻¹ for CH₄ burning, carried by the surroundings'],
      ['Will it run at this temperature?', 'Gibbs: ΔG = ΔH − TΔS, the flip', 'limestone +130.4 kJ mol⁻¹ at 298 K; flip 1110 K; ozone +163 from Kp'],
      ['How big is the heat?', 'calorimetry: q = nCΔT and staged legs', 'Al 1067 J; water 7845 J; freezing path −7151 J'],
    ] },
    { kind: 'para', text: 'The full-mark answer has three parts at every shape, and the parts are checkable. Name the tool — not the topic, the tool. Quote the witness: number, sign, units, conditions. State the caveat that trims the tool — path functions, standard states, the surroundings’ share, the quoted temperature, the ideal-gas border. Three parts, one line each, and the examiner can see the machinery rather than the memory. Half of this unit’s lost marks are not wrong numbers; they are right numbers without their conditions.' },
    { kind: 'callout', tone: 'exam', title: 'Run the census against your own revision', text: 'Take five questions from any past paper on this unit and tag each with its shape before solving it. If a question resists tagging, it is usually two shapes stapled together — a heat size feeding a Gibbs verdict, or a formation sum feeding a direction read. Untangle the staple, run the two tools in order, and the stapled question collapses into two easy ones. The census doubles as the revision plan: one cold re-run per row is the unit reviewed.' },

    /* -------------------------------------------------------------- */
    /* Section 5 · the doorstep                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Doorstep: What the Unit Hands Forward' },
    { kind: 'para', text: 'Door one leads to chemical equilibrium, and the unit has already knocked on it. The engine’s bridge ΔG° = −2.303RT log K ran one way here — ozone’s +163 kJ mol⁻¹ read out of a vanishing Kp, and ΔG° = −13.6 kJ mol⁻¹ opened into K = 2.4 × 10². The equilibrium chapter runs the same bridge as a working tool in the other direction: ΔG = ΔG° + RT ln Q, the Q register, where every ΔG verdict becomes a position statement about where the reaction stands right now, not only at standard states. The witness values stay the same; the book they are written in gets wider.' },
    { kind: 'para', text: 'Door two is the speed book, and the unit’s most useful honesty lives here. Gibbs signs the direction; it never stamps a date. Iron’s oxidation owns ΔG ≈ −1484.3 kJ mol⁻¹ — about as decisive as the engine gets — and yet the chain on the riverside rusts over years, because the pace of a change is kinetic ground, not Gibbs ground. The same reserve applies everywhere in this review: methane’s burning is ΔG-decisive and still waits for a spark; limestone’s decomposition needs the flip at 1110 K and then a furnace that can feed the molecules fast enough to matter.' },
    { kind: 'callout', tone: 'warn', title: 'Never answer “how fast” with a Gibbs number', text: 'A large negative ΔG promises the change is downhill, not that it arrives before the exam does; iron rusts under a decisive ΔG for years, and a sealed flask of hydrogen and oxygen sits at ΔG < 0 indefinitely until a spark arrives. When a question asks for rate, the marks live in kinetics; when it asks for direction or extent, the marks live here. Two different books — the strongest candidates keep the covers straight.' },
    { kind: 'para', text: 'Door three is the advanced fold, and it is honest about being a door rather than a wall. Chapter 2 reopens the books at the graduate register: partial molar quantities — what each component of a mixture contributes to a shared property like volume or enthalpy — and activity, the dress that makes ΔG = ΔG° + RT ln Q tell the truth in real solutions rather than ideal ones. Neither idea breaks unit 1; both generalise it. The ledger’s state functions, Hess’s route-independence, entropy’s census and the Gibbs engine all survive the widening — which is what it means for a foundation to be honest.' },
    { kind: 'figure', caption: 'The doorstep: three doors out of unit 1 — equilibrium owns the Q register, kinetics owns the speed book, and the advanced fold reopens the ledger at the graduate register. Each door keeps what the five stations built.', svg: fpRdoorsSvg() },
    { kind: 'para', text: 'One line per station, then, and the review is compressed: the ledger books energy and separates state from path (307 J by any route); the craft moves enthalpy across legal routes (+48.51, −74.8, −277.7); the direction lesson reads the arrow off the S° table and the reversible receipt (+13.4, −242.8, 22.1, 109.9); the engine merges the books into ΔG and finds the flips (130.4 at 298 K, 1110 K at the turn, +163 for ozone); the register prices the heat (1067 J, −7.15 kJ). Five lessons built the books; the re-run keeps them honest; the doors keep them moving.' },

    { kind: 'quiz', items: [
      { q: 'One mole of ideal gas expands from 2 L to 10 L at 298 K. Which option states the three expansion registers correctly?', options: [
        'All three routes bill the same work, because ΔV is the same 8 L in each',
        'Free expansion does the most work because nothing opposes it, then constant pressure (−810.6 J), then reversible (−3988 J)',
        'w = −810.6 J for the reversible route and −3988 J for the constant-pressure route — the two are swapped',
        'Free expansion w = 0 (nothing opposes it); constant 1 atm pressure w = −810.6 J; reversible isothermal w = −3988 J — the reversible path does the most work',
      ], answer: 3, explain: 'The bill depends on the opposing pressure, not on ΔV alone: into vacuum nothing opposes (w = 0), at 1 atm the push prices at 8 L·atm = −810.6 J, and along the reversible path the opposing pressure is maximal at every step, so |w| peaks at −3988 J ≈ −3.99 kJ. Options A and B mis-rank the registers, and option C swaps the two billed routes.' },
      { q: 'The benzene cycle closes at ΔfH(C₆H₆,l) = −3218.49 + 3267.0. The verdict, with its sign, is…', options: [
        '−48.51 kJ mol⁻¹, because formation enthalpies are always negative',
        '−3218.49 kJ mol⁻¹, the products-of-combustion sum itself',
        '+48.51 kJ mol⁻¹ — ENDOTHERMIC formation: benzene burns (−3267.0) more strongly than its elements burn to the same products (−3218.49), so building benzene costs energy',
        '+3267.0 kJ mol⁻¹, the combustion enthalpy reused as the formation value',
      ], answer: 2, explain: 'Hess closes the loop: ΔfH + ΔcH(benzene) = the element-to-products route, giving ΔfH = −3218.49 + 3267.0 = +48.51 kJ mol⁻¹ — positive, and the forward check (−3218.49 − 48.51 = −3267.0) seals it. Option A is the standing trap: the engine wins over the “always negative” slogan, and benzene is its classic counter-example.' },
      { q: 'For CaCO₃(s) → CaO(s) + CO₂(g), ΔH = +178.3 kJ mol⁻¹ and ΔS = +160.6 J K⁻¹ mol⁻¹. The verdict at 298 K and the flip temperature are…', options: [
        'spontaneous at 298 K, because +178.3 kJ mol⁻¹ of heat drives it uphill',
        'ΔG(298) = +130.4 kJ mol⁻¹, and the reaction turns favourable BELOW the flip at 1110 K',
        'ΔG(298) = 178.3 − 160.6 = +17.7 kJ mol⁻¹, because T is negligible at room temperature',
        'ΔG(298) = 178.3 − 298.15 × 0.1606 = +130.4 kJ mol⁻¹ — unfavourable now; ΔG = 0 at T = 178300/160.6 ≈ 1110 K, above which the decomposition runs',
      ], answer: 3, explain: 'The engine needs T inside the entropy term: ΔG = ΔH − TΔS = 178.3 − 298.15 × 0.1606 = +130.4 kJ mol⁻¹, so the kiln stays cold at 298 K. Setting ΔG = 0 gives the flip T = ΔH/ΔS = 178300/160.6 ≈ 1110 K — favourable only ABOVE it, which is option B’s reversed inequality and option C’s missing kelvin conversion.' },
      { q: 'Which re-run states a direction correctly, with its pinned number?', options: [
        'ΔS for CH₄ combustion: (213.7 + 2 × 69.9) − (186.3 + 2 × 205.0) = −242.8 J K⁻¹ mol⁻¹ — three gas moles collapse to one gas mole plus liquid',
        'S°(diamond) = 2.4 beats S°(graphite) = 5.7 J K⁻¹ mol⁻¹, because the harder crystal holds more entropy',
        'ΔS for vapourisation at 373 K is 109.9 J K⁻¹ mol⁻¹ but NEGATIVE, because condensing is the natural direction',
        'The reversible expansion logs ΔS_sys = +13.4 J K⁻¹ and the surroundings lose more, so ΔS(total) > 0 — that is why it runs',
      ], answer: 0, explain: 'Products minus reactants on the S° table gives (213.7 + 139.8) − (186.3 + 410.0) = −242.8 J K⁻¹ mol⁻¹ — the census matches the mole collapse. Option B reverses the rigid-crystal census (graphite wins), option C flips the sign (vapourising stores entropy, +109.9), and option D misstates the reversible signature: ΔS(total) = 0 exactly when the path is reversible.' },
      { q: 'One mole of water: cool the liquid 10 K, freeze it at 0 °C, then cool the ice 10 K more (Cp liquid 75.3, ice 36.8 J K⁻¹ mol⁻¹; ΔfusH = 6.03 kJ mol⁻¹). The path total is…', options: [
        '−6030 J — the freezing step alone; the two cooling legs cancel because both run 10 K',
        '−753 − 6030 − 368 = −7151 J ≈ −7.15 kJ — every leg bills the ledger along the path',
        '+7151 J — freezing stores energy, so the solid ends richer than the liquid started',
        '−6783 J — the ice-cooling leg is dropped because ice needs no heat capacity below 0 °C',
      ], answer: 1, explain: 'The legs price differently because the capacities differ: liquid leg 75.3 × 10 = 753 J, the freeze releases 6030 J, ice leg 36.8 × 10 = 368 J — all signed as heat leaving, summing to −7151 J. Option A forgets that the cooling legs bill at their own capacities and do not cancel, option C flips the sign, and option D invents a zero capacity for ice.' },
    ] },

    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Recall-and-sign run. (a) One mole of ideal gas expands from 2 L to 10 L three ways — into vacuum, against a constant 1 atm, and reversibly and isothermally at 298 K. Give w for each register in joules. (b) A system absorbs 701 J and does 394 J of work on its surroundings: give ΔU.', solution: [
          'Split the question: route first, sign second — the work term carries minus when the system expands, by the system-centred convention.',
          'Free expansion: the external pressure is zero, so w = −pΔV = 0 J — nothing opposes the push, nothing is billed (and for the ideal gas at constant T, q = 0 too).',
          'Constant pressure: w = −pΔV = −1 atm × 8 L = −8 L·atm, and $8 \\\times 101.325 = 810.6$, so w = −810.6 J.',
          'Reversible isothermal at 298 K: $w = -2.303\\\,nRT\\\log(V_f/V_i) = -39.37$ L·atm ≈ −3988 J — the reversible path does the most work.',
          'Check: $\\\Delta U = q + w = 701 + (-394) = +307$ J — heat in positive, work out negative, and the sum is the state-function balance.',
        ], answer: 'w = 0 / −810.6 J / −3988 J for the three registers; ΔU = +307 J.' },
        { q: 'The entropy sign census, cold. State, with pinned values: (a) S° for graphite against diamond; (b) S° for H₂O(g) against H₂O(l); (c) ΔS_sys for one mole expanding reversibly and isothermally, 2 L to 10 L at 298 K; (d) the sign and value of ΔS for methane combustion.', solution: [
          'Rigid-crystal census: diamond is the more rigid lattice, so it owns the smaller entropy — S°(graphite) = 5.7 > S°(diamond) = 2.4 J K⁻¹ mol⁻¹.',
          'Phase census: gas beats liquid for the same substance — S°(H₂O,g) = 188.8 > S°(H₂O,l) = 69.9 J K⁻¹ mol⁻¹.',
          'Reversible expansion: $\\\Delta S = q_{rev}/T = 3988/298 = +13.4$ J K⁻¹ — and the surroundings return exactly that, so ΔS(total) = 0, the reversible signature.',
          'Methane combustion: three gas moles collapse to one gas mole plus liquid — ΔS = (213.7 + 2 × 69.9) − (186.3 + 2 × 205.0) = −242.8 J K⁻¹ mol⁻¹, negative yet running, because the surroundings carry it.',
        ], answer: '5.7 > 2.4; 188.8 > 69.9; ΔS_sys = +13.4 J K⁻¹ (total 0, reversible); ΔS = −242.8 J K⁻¹ mol⁻¹ for CH₄ combustion.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-run the benzene cycle from combustion data — ΔcH(C₆H₆,l) = −3267.0 kJ mol⁻¹, ΔfH(CO₂,g) = −393.5, ΔfH(H₂O,l) = −285.83 kJ mol⁻¹ — and state ΔfH(C₆H₆,l) with its sign. Then run the forward check.', solution: [
          'Write the combustion: C₆H₆(l) + 15/2 O₂ → 6 CO₂ + 3 H₂O(l). The element shelf assembles the same products: 6 C + 3 H₂ releases 6 × (−393.5) = −2361.0 and 3 × (−285.83) = −857.49.',
          'Sum the products-of-combustion plate: $-2361.0 - 857.49 = -3218.49$ kJ mol⁻¹.',
          'Hess closes the loop — formation plus combustion equals the direct route: ΔfH + (−3267.0) = −3218.49, so $\\\Delta_f H = -3218.49 + 3267.0 = +48.51$ kJ mol⁻¹.',
          'Read the sign: POSITIVE — benzene’s formation from its elements is endothermic, and the engine wins over any slogan that formation enthalpies are always negative.',
          'Forward check: rebuild the combustion from formation sums, $-3218.49 - (+48.51) = -3267.0$ — matching the tabulated ΔcH exactly, so the cycle closes both ways.',
        ], answer: 'ΔfH(C₆H₆,l) = +48.51 kJ mol⁻¹ (endothermic); forward check −3267.0 exact.' },
        { q: 'The Gibbs read on iron’s oxidation: 4 Fe + 3 O₂ → 2 Fe₂O₃ carries ΔS = −549.4 J K⁻¹ mol⁻¹ and ΔrH° = −1648 kJ mol⁻¹ at 298 K. Compute ΔG, state the verdict, and name which term dominates.', solution: [
          'Assemble the engine: $\\\Delta G = \\\Delta H - T\\\Delta S$ at 298 K.',
          'Convert the entropy term: $298 \\\times (-549.4)/1000 = -163.7$ kJ mol⁻¹, so −TΔS contributes +163.7 kJ mol⁻¹.',
          'Sum: $-1648 + 163.7 = -1484.3$ kJ mol⁻¹.',
          'Verdict: ΔG is strongly negative — the oxidation runs — DESPITE the system’s entropy drop, because the enthalpy term (−1648) dominates the entropy term (+163.7) by an order of magnitude.',
          'The honest edge: the verdict is silent on speed — rust’s pace belongs to kinetics, the doorstep’s second door.',
        ], answer: 'ΔG = −1484.3 kJ mol⁻¹ at 298 K — spontaneous; ΔH dominates the ΔS term.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The synthesis monster — a full mini-cycle on limestone. For CaCO₃(s) → CaO(s) + CO₂(g): (i) ΔH from formation sums (ΔfH: CaCO₃ −1206.9, CaO −635.1, CO₂ −393.5 kJ mol⁻¹); (ii) ΔS from the S° table (CaCO₃ 92.9, CaO 39.8, CO₂ 213.7 J K⁻¹ mol⁻¹); (iii) ΔG at 298 K; (iv) the ΔfG-table cross-check (CaCO₃ −1129.1, CaO −603.3, CO₂ −394.4 kJ mol⁻¹); (v) the flip temperature; (vi) the verdict above and below the flip.', solution: [
          'Formation sums: ΔH = (−635.1 − 393.5) − (−1206.9) = $-1028.6 + 1206.9 = +178.3$ kJ mol⁻¹ — endothermic, as a decomposition should be.',
          'Table census: ΔS = 39.8 + 213.7 − 92.9 = +160.6 J K⁻¹ mol⁻¹ — a gas is born, so the entropy rises.',
          'The engine at 298 K: $\\\Delta G = 178.3 - 298.15 \\\times 0.1606 = 178.3 - 47.9 = +130.4$ kJ mol⁻¹ — sealed shut at room temperature.',
          'Cross-check through the ΔfG table: (−603.3 − 394.4) − (−1129.1) = +131.4 kJ mol⁻¹ — two independent routes inside 1 kJ, exactly the agreement Hess’s law demands.',
          'The flip: ΔG = 0 at $T = 178300/160.6 \\\approx 1110$ K, and the engine confirms it — $1110 \\\times 0.1606 \\\approx 178.3$, so ΔG closes on zero.',
          'Verdict: below 1110 K the decomposition is non-spontaneous (ΔG > 0); above it the +TΔS term overtakes the +ΔH charge and the reaction runs — limestone calcines in the kiln, not on the bench.',
        ], answer: 'ΔH = +178.3, ΔS = +160.6, ΔG(298) = +130.4, cross-check +131.4, flip ≈ 1110 K — favourable only above the flip.', figures: [
          { caption: 'The synthesis ladder for limestone: four pinned steps — ΔH +178.3 from formation sums, ΔS +160.6 from the S° table, ΔG(298) +130.4 from the engine, and the flip at ≈1110 K where ΔG closes on zero.', svg: fpRladderSvg() },
        ] },
        { q: 'The tool census. Five exam questions arrive — (a) “does the route change the bill?” (b) “find the enthalpy you cannot measure” (c) “which way does it run?” (d) “will it run at this temperature?” (e) “how big is the heat?” — name the law that answers each, quote its pinned witness, and state the law’s honest caveat.', solution: [
          '(a) The first law’s bookkeeping: state functions forget the route — witness: one ΔU = +307 J against three expansion works 0 / −810.6 / −3988 J; caveat: q and w are path functions and bill differently.',
          '(b) Hess’s craft: add independent routes — witness: ΔfH(C₆H₆,l) = +48.51 kJ mol⁻¹ from combustion data; caveat: every route runs between the same standard states.',
          '(c) The second law: ΔS(total) > 0 — witness: CH₄ combustion’s ΔS = −242.8 J K⁻¹ mol⁻¹, carried by the surroundings; caveat: the system’s ΔS alone misleads.',
          '(d) The Gibbs engine: ΔG = ΔH − TΔS — witness: limestone at ΔG(298) = +130.4 kJ mol⁻¹ with the flip at 1110 K; caveat: a verdict holds only at the temperature quoted.',
          '(e) Calorimetry: q = nCΔT and staged legs — witness: Al 1067 J; freezing path −7151 J; caveat: the instrument must match the register (cup reads ΔH, bomb reads ΔU).',
        ], answer: 'First law (307 J against three works); Hess (+48.51); second law (−242.8, carried by the surroundings); Gibbs (130.4, flip 1110 K); calorimetry (1067 J; −7151 J) — each with its own caveat.', figures: [
          { caption: 'The law-table strip: five laws with their formulas and honest edges — the census card for shapes (a) through (e), one row per tool.', svg: fpRlawstripSvg() },
        ] },
      ] },
    ] },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'thermochemical',
  title: 'Chemical Thermodynamics',
  summary:
    'The first law’s chemistry dress — the U/q/w ledger with its piston signatures and the ΔH–ΔU bridge; Hess’s path-independent craft worked through formation and combustion cycles; entropy as the direction bookkeeper with the phase and reaction censuses; Gibbs energy as the spontaneity engine with the limestone flip and the K bridge; and the heat-capacity register that sizes every heat in the first place.',
  status: 'complete',
  lessons: [lessonFphys101, lessonFphys102, lessonFphys103, lessonFphys104, lessonFphys105, lessonFphys1R],
}
