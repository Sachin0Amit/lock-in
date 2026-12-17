import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell303.ts — the part file for CELL-BIOLOGY lesson 3.3
 * "The Pumps and the Gradient" (EXAM-GAP LANE RUN 30, task 1-c).
 *
 * The lesson: the movement the cell PAYS for. 3.2 priced the free
 * movement (the permeability ladder, Fick, osmosis); this lesson prices
 * the transport the cell buys with ATP — and the gradient the payment
 * buys. The cell's salt paradox: the cytoplasm is a K⁺ lake (140 mM)
 * floating in a Na⁺ ocean (145 mM outside, only 12 mM inside — the
 * 12.08-fold gradient; K⁺ runs 140/4 = the 35-fold gradient; the
 * outside monovalent pair is 149 mM). The sodium-potassium pump walks
 * its E1→E2 cycle — 3 Na⁺ OUT / 2 K⁺ IN per ATP, the electrogenic
 * audit 3 − 2 = 1 net positive charge out per cycle (Skou 1957, the
 * 1997 Nobel) — and the Nernst ladder prices the gradient it builds:
 * the 61.5 mV factor (RT/F ln10 at 37 °C), E_K = 61.5 log10(4/140) ≈
 * −95 mV, E_Na = 61.5 log10(145/12) ≈ +66.5 mV, the resting −70 mV
 * between them; the pump's honest 20–50% ATP share. Then the gradient
 * as currency: secondary transport (SGLT1 2 Na⁺ : 1 glucose; the
 * Na⁺/Ca²⁺ exchanger), the taxonomy tree (passive vs active — primary
 * pumps and the lysosome's proton pump at pH 4.5–5.0, secondary
 * symport/antiport), the cardiac-glycoside clinical record (ouabain
 * binds the extracellular K⁺ site), and the honesty that the nerve
 * impulse belongs to the physiology register.
 *
 * Every number printed here is pinned by docs/research/cellbio-ch03-wip/
 * pin_check_cell301.py section (D) (80/80 GREEN) and re-audited by
 * v-cell303.ts. Palette + helper discipline: the vivid warm table
 * copied verbatim from the ch.2 exemplar renamed c33, helpers prefixed
 * cell3C so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c33 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f33 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell3C SVG helpers (plain text only — no dollar signs in content:   */
/* ranges use                                                          */
/* the en dash, a minus would be U+2212, powers are Unicode            */
/* superscripts; no carets in plain text)                              */
/* ------------------------------------------------------------------ */
const r3C = (v: number): number => Math.round(v * 10) / 10

const cell3CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c33.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3C(x)}" y="${r3C(y)}" font-family="${f33}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

/* the amendment-16 no-halo variant: white text on a saturated fill rides
   BOLD and UNHALOED (a white halo under white fill smudges the counters) */
const cell3CTxtNoHalo = (
  x: number, y: number, s: string,
  size = 12.5, color = c33.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r3C(x)}" y="${r3C(y)}" font-family="${f33}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c33.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3C(x1)}" y1="${r3C(y1)}" x2="${r3C(x2)}" y2="${r3C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3CDot = (x: number, y: number, color = c33.ink, r = 3.4): string =>
  `<circle cx="${r3C(x)}" cy="${r3C(y)}" r="${r}" fill="${color}"/>`

const cell3CRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r3C(x)}" cy="${r3C(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell3CBlock = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r3C(x)}" y="${r3C(y)}" width="${r3C(w)}" height="${r3C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3CRect = (x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r3C(x)}" y="${r3C(y)}" width="${r3C(w)}" height="${r3C(h)}" rx="${r3C(rx)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3CPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<path d="M ${r3C(p1[0]!)} ${r3C(p1[1]!)} L ${r3C(x)} ${r3C(y)} L ${r3C(p2[0]!)} ${r3C(p2[1]!)}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`
}

/* ------------------------------------------------------------------ */
/* figure builders — plain text labels only (the BOOK_FORMAT law)      */
/* ------------------------------------------------------------------ */

/* F1 — the ion census: horizontal bars from the membrane line */
const fig33C1 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(320, 26, 'The ion census — a K⁺ lake inside, a Na⁺ ocean outside', 15, c33.ink, 'middle', '700'))
  // the membrane band (vertical) at x = 340
  parts.push(cell3CBlock(334, 55, 12, 200, c33.panel, c33.amber, 1.6))
  parts.push(cell3CTxt(340, 272, 'the membrane', 10.5, c33.amber, 'middle', '600'))
  // Na row: outside bar left, inside bar right (1 mM = 1.9 px)
  parts.push(cell3CTxt(200, 66, 'Na⁺', 15, c33.ink, 'middle', '700'))
  parts.push(`<rect x="${r3C(64.5)}" y="${r3C(75)}" width="${r3C(275.5)}" height="${r3C(36)}" fill="${c33.orange}" stroke="${c33.amber}" stroke-width="1.6"/>`)
  parts.push(cell3CTxtNoHalo(200, 98, '145 mM', 12.5, c33.white, 'middle', '700'))
  parts.push(`<rect x="340" y="${r3C(75)}" width="${r3C(22.8)}" height="${r3C(36)}" fill="${c33.green}" stroke="${c33.amber}" stroke-width="1.6"/>`)
  parts.push(cell3CTxt(372, 98, '12 mM', 12, c33.ink, 'start', '700'))
  parts.push(cell3CTxt(200, 132, 'out / in = 145 / 12 ≈ 12.08 — the ocean outside', 11.5, c33.orange, 'middle', '700'))
  // K row
  parts.push(cell3CTxt(473, 164, 'K⁺', 15, c33.ink, 'middle', '700'))
  parts.push(`<rect x="${r3C(332.4)}" y="${r3C(175)}" width="${r3C(7.6)}" height="${r3C(36)}" fill="${c33.orange}" stroke="${c33.amber}" stroke-width="1.2"/>`)
  parts.push(cell3CTxt(324, 198, '4 mM', 12, c33.ink, 'end', '700'))
  parts.push(`<rect x="340" y="${r3C(175)}" width="${r3C(266)}" height="${r3C(36)}" fill="${c33.green}" stroke="${c33.amber}" stroke-width="1.6"/>`)
  parts.push(cell3CTxtNoHalo(473, 198, '140 mM', 12.5, c33.white, 'middle', '700'))
  parts.push(cell3CTxt(473, 232, 'in / out = 140 / 4 = 35 — the lake inside', 11.5, c33.green, 'middle', '700'))
  // the honesty strip
  parts.push(cell3CBlock(70, 290, 500, 34, c33.paper, c33.sep, 1.4))
  parts.push(cell3CTxt(320, 304, 'The outside pair: Na⁺ 145 + K⁺ 4 = 149 mM — nearly equal,', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(320, 318, 'the osmotic balance lesson 3.2 priced. The imbalance is INSIDE each ion.', 11.5, c33.ink, 'middle', '600'))
  return `<svg viewBox="0 0 640 332" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The ion census: sodium 12 inside against 145 outside, potassium 140 inside against 4 outside">${parts.join('')}</svg>`
}

/* F2 — the pump cycle E1 -> E2 */
const fig33C2 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(350, 24, 'The sodium–potassium pump — one cycle, one ATP', 15, c33.ink, 'middle', '700'))
  // the membrane band
  parts.push(cell3CBlock(40, 140, 620, 28, c33.panel, c33.amber, 1.4))
  parts.push(cell3CTxt(56, 62, 'OUTSIDE', 12, c33.tealInk, 'start', '700'))
  /* moved off the audit badge (the round-1 finding): the free cytoplasm
     margin left of the E1 box carries the side label */
  parts.push(cell3CTxt(20, 200, 'CYTOPLASM', 12, c33.tealInk, 'start', '700'))
  // E1 (faces the cytoplasm) and E2 (faces the outside)
  parts.push(cell3CRect(110, 112, 140, 86, 14, c33.paper, c33.green, 2.6))
  parts.push(cell3CTxt(180, 156, 'E1', 16, c33.green, 'middle', '700'))
  parts.push(cell3CTxt(180, 176, 'faces in', 10, c33.teal, 'middle', '400'))
  parts.push(cell3CRect(450, 112, 140, 86, 14, c33.paper, c33.green, 2.6))
  parts.push(cell3CTxt(520, 156, 'E2', 16, c33.green, 'middle', '700'))
  parts.push(cell3CTxt(520, 176, 'faces out', 10, c33.teal, 'middle', '400'))
  // 3 Na+ board from the cytoplasm into E1
  for (const x of [140, 180, 220]) {
    parts.push(cell3CDot(x, 262, c33.orange, 5.5))
    parts.push(cell3CLine(x, 254, x, 206, c33.orange, 2.2))
    parts.push(cell3CHead(x, 204, -90, c33.orange, 8))
  }
  parts.push(cell3CTxt(180, 292, '3 Na⁺ board inside', 11.5, c33.orange, 'middle', '700'))
  // ATP payment
  parts.push(cell3CLine(300, 268, 236, 204, c33.amber, 2.2))
  parts.push(cell3CHead(234, 202, -132, c33.amber, 8))
  parts.push(cell3CTxt(360, 292, 'ATP hydrolysed — the pump is phosphorylated', 11.5, c33.amber, 'middle', '700'))
  // the shape change arc E1 -> E2 (top)
  parts.push(cell3CPath('M 256 128 C 320 94, 386 94, 444 128', c33.green, 3))
  parts.push(cell3CHead(444, 128, 20, c33.green, 9))
  parts.push(cell3CTxt(350, 88, 'the shape change: E1 → E2', 12, c33.green, 'middle', '700'))
  // the return arc E2 -> E1 (bottom)
  parts.push(cell3CPath('M 444 186 C 386 226, 320 226, 256 186', c33.teal, 3, '6 4'))
  parts.push(cell3CHead(256, 186, 200, c33.teal, 9))
  parts.push(cell3CTxt(350, 240, 'after 2 K⁺ release inside: E2 → E1', 12, c33.teal, 'middle', '700'))
  // 3 Na+ released out of E2
  for (const x of [470, 500, 530]) {
    parts.push(cell3CDot(x, 70, c33.orange, 5.5))
    parts.push(cell3CLine(x, 108, x, 80, c33.orange, 2.2))
    parts.push(cell3CHead(x, 78, -90, c33.orange, 8))
  }
  parts.push(cell3CTxt(500, 52, '3 Na⁺ released OUT', 11.5, c33.orange, 'middle', '700'))
  // 2 K+ board from the outside into E2
  for (const [x, tx] of [[618, 574], [644, 588]] as Array<[number, number]>) {
    parts.push(cell3CRing(x, 70, 6, c33.paper, c33.green, 2.4))
    parts.push(cell3CLine(x, 80, tx, 108, c33.green, 2.2))
    parts.push(cell3CHead(tx, 110, 65, c33.green, 8))
  }
  parts.push(cell3CTxt(631, 52, '2 K⁺ board outside', 11.5, c33.green, 'middle', '700'))
  // the audit badge
  parts.push(cell3CBlock(70, 310, 560, 30, c33.paper, c33.sep, 1.4))
  parts.push(cell3CTxt(350, 330, 'per ATP: 3 Na⁺ OUT · 2 K⁺ IN · one net + charge leaves — the electrogenic audit', 12, c33.ink, 'middle', '700'))
  return `<svg viewBox="0 0 700 348" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The pump cycle: three sodium ions board inside, ATP is hydrolysed, the shape changes from E1 to E2, three sodium ions are released outside, two potassium ions board, and the pump returns">${parts.join('')}</svg>`
}

/* F3 — the Nernst ladder on one mV axis */
const fig33C3 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(320, 24, 'The Nernst ladder — the two gradients on one mV axis', 15, c33.ink, 'middle', '700'))
  // the vertical axis: 0 mV at y = 190, 1.6 px per mV
  parts.push(cell3CLine(160, 46, 160, 348, c33.ink, 2.2))
  parts.push(cell3CHead(160, 42, -90, c33.ink, 9))
  const rung = (mv: number, y: number, col: string, label: string, tick: string) => {
    parts.push(cell3CLine(160, y, 560, y, col, 1.6, '5 4'))
    parts.push(cell3CTxt(150, y + 4, tick, 11, c33.amber, 'end', '700'))
    parts.push(cell3CTxt(172, y - 8, label, 12.5, col, 'start', '700'))
  }
  rung(66.5, 84, c33.tealInk, 'E_Na = +66.5 mV — Na⁺: 145 out / 12 in', '+66.5')
  parts.push(cell3CLine(154, 190, 166, 190, c33.amber, 2.2))
  parts.push(cell3CTxt(150, 194, '0', 11, c33.amber, 'end', '700'))
  rung(-70, 302, c33.orange, 'the resting potential ≈ −70 mV — between them', '−70')
  rung(-95, 342, c33.green, 'E_K = −95 mV — K⁺: 4 out / 140 in', '−95')
  // the annotation box
  parts.push(cell3CBlock(360, 116, 240, 96, c33.paper, c33.sep, 1.4))
  parts.push(cell3CTxt(480, 140, 'At the resting −70 the leaks run:', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(480, 160, 'K⁺ leaks out (its pull sits at −95),', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(480, 180, 'Na⁺ leaks in (its pull at +66.5) —', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(480, 200, 'the pump undoes both, paying ATP.', 11.5, c33.ink, 'middle', '600'))
  parts.push(cell3CTxt(160, 372, 'voltage inside relative to outside (mV)', 11, c33.teal, 'middle', '400'))
  return `<svg viewBox="0 0 640 384" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Nernst ladder: E of plus 66.5 millivolts for sodium, the resting minus 70, and E of minus 95 for potassium on one vertical axis">${parts.join('')}</svg>`
}

/* F4 — the transport taxonomy tree */
const fig33C4 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(350, 24, 'The transport taxonomy — who pays, and how', 15, c33.ink, 'middle', '700'))
  // root
  parts.push(cell3CRect(270, 40, 160, 34, 10, c33.paper, c33.green, 2.2))
  parts.push(cell3CTxt(350, 62, 'membrane transport', 13, c33.green, 'middle', '700'))
  // branches
  parts.push(cell3CLine(350, 74, 180, 108, c33.teal, 2))
  parts.push(cell3CLine(350, 74, 520, 108, c33.orange, 2))
  parts.push(cell3CRect(60, 108, 240, 34, 10, c33.paper, c33.teal, 2.2))
  parts.push(cell3CTxt(180, 130, 'PASSIVE — down the gradient, no ATP', 11.5, c33.tealInk, 'middle', '700'))
  parts.push(cell3CRect(400, 108, 240, 34, 10, c33.panel, c33.orange, 2.2))
  parts.push(cell3CTxt(520, 130, 'ACTIVE — the cell pays', 12, c33.orange, 'middle', '700'))
  // passive leaves
  parts.push(cell3CLine(180, 142, 175, 178, c33.teal, 1.6))
  parts.push(cell3CLine(180, 142, 175, 250, c33.teal, 1.6))
  parts.push(cell3CBlock(40, 178, 270, 56, c33.paper, c33.faint, 1.6))
  parts.push(cell3CTxt(175, 200, 'simple diffusion', 11.5, c33.ink, 'middle', '700'))
  parts.push(cell3CTxt(175, 218, 'O₂, CO₂ — straight through the lipid', 10.5, c33.teal, 'middle', '400'))
  parts.push(cell3CBlock(40, 250, 270, 56, c33.paper, c33.faint, 1.6))
  parts.push(cell3CTxt(175, 272, 'facilitated diffusion', 11.5, c33.ink, 'middle', '700'))
  parts.push(cell3CTxt(175, 290, 'channels and carriers — 3.2\u2019s ladder', 10.5, c33.teal, 'middle', '400'))
  // active primary box
  parts.push(cell3CLine(520, 142, 535, 174, c33.orange, 1.6))
  parts.push(cell3CLine(520, 142, 535, 284, c33.orange, 1.6))
  parts.push(cell3CBlock(390, 174, 290, 96, c33.paper, c33.green, 1.8))
  parts.push(cell3CTxt(535, 194, 'PRIMARY — the pumps split ATP', 11.5, c33.green, 'middle', '700'))
  parts.push(cell3CTxt(535, 216, 'the Na⁺/K⁺ pump — 3 Na⁺ : 2 K⁺ : 1 ATP', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(535, 236, 'SERCA — 2 Ca²⁺ per ATP into the ER', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(535, 256, 'the lysosome\u2019s H⁺ pump — pH 4.5–5.0', 10.5, c33.ink, 'middle', '400'))
  // active secondary box
  parts.push(cell3CBlock(390, 284, 290, 84, c33.panel, c33.amber, 1.8))
  parts.push(cell3CTxt(535, 304, 'SECONDARY — riding the Na⁺ gradient', 11.5, c33.orange, 'middle', '700'))
  parts.push(cell3CTxt(535, 326, 'symport — SGLT1: 2 Na⁺ : 1 glucose', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(535, 346, 'antiport — the Na⁺/Ca²⁺ exchanger, 3 : 1', 10.5, c33.ink, 'middle', '400'))
  // the closing strip
  parts.push(cell3CTxt(350, 396, 'The Na⁺ gradient is the common currency — the pump built it, the secondary transporters spend it.', 11.5, c33.ink, 'middle', '700'))
  return `<svg viewBox="0 0 700 412" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The transport taxonomy tree: passive simple and facilitated diffusion, active primary pumps and secondary symport and antiport">${parts.join('')}</svg>`
}

/* S1 — the electrogenic audit ledger (solution figure) */
const sol33C1 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(190, 22, 'The electrogenic audit — 100 cycles', 12.5, c33.ink, 'middle', '700'))
  parts.push(cell3CBlock(30, 36, 320, 34, c33.paper, c33.amber, 1.4))
  parts.push(cell3CTxt(190, 58, '3 Na⁺ out × 100 cycles = 300 out', 12, c33.ink, 'middle', '600'))
  parts.push(cell3CBlock(30, 76, 320, 34, c33.paper, c33.amber, 1.4))
  parts.push(cell3CTxt(190, 98, '2 K⁺ in × 100 cycles = 200 in', 12, c33.ink, 'middle', '600'))
  parts.push(cell3CBlock(30, 116, 320, 38, c33.panel, c33.orange, 1.6))
  parts.push(cell3CTxt(190, 140, 'net: 300 − 200 = 100 charges leave', 12.5, c33.ink, 'middle', '700'))
  parts.push(cell3CTxt(190, 172, 'the pump is electrogenic — one net + out per cycle', 11.5, c33.green, 'middle', '700'))
  parts.push(cell3CTxt(190, 188, 'a tiny direct current; the main gift is the gradient', 10.5, c33.teal, 'middle', '400'))
  return `<svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The audit ledger: 300 charges out minus 200 in leaves 100 net charges over 100 cycles">${parts.join('')}</svg>`
}

/* S2 — the Nernst computation ladder (solution figure) */
const sol33C2 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(210, 22, 'E_K end to end — the four-step ladder', 12.5, c33.ink, 'middle', '700'))
  const step = (y: number, txt: string, col: string, stroke: string, fill = c33.paper) => {
    parts.push(cell3CBlock(40, y, 250, 34, fill, stroke, 1.6))
    parts.push(cell3CTxt(165, y + 22, txt, 11.5, col, 'middle', '600'))
  }
  step(36, 'the ratio: out / in = 4 / 140 = 0.0286', c33.ink, c33.amber)
  step(80, 'the log: log₁₀(0.0286) = −1.544', c33.ink, c33.amber)
  step(124, 'the factor: −1.544 × 61.5 mV', c33.ink, c33.amber)
  step(168, 'the answer: E_K ≈ −95 mV', c33.green, c33.green, c33.panel)
  for (const y of [72, 116, 160]) {
    parts.push(cell3CLine(165, y + 2, 165, y + 6, c33.orange, 2))
    parts.push(cell3CHead(165, y + 8, 90, c33.orange, 7))
  }
  parts.push(cell3CTxt(340, 62, 'out / in < 1,', 10.5, c33.amber, 'middle', '600'))
  parts.push(cell3CTxt(340, 80, 'so E is negative', 10.5, c33.amber, 'middle', '600'))
  parts.push(cell3CTxt(340, 150, 'z = +1 — no', 10.5, c33.amber, 'middle', '600'))
  parts.push(cell3CTxt(340, 168, 'division needed', 10.5, c33.amber, 'middle', '600'))
  return `<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The four-step ladder from the ratio 4 over 140 to E of about minus 95 millivolts">${parts.join('')}</svg>`
}

/* S3 — the taxonomy answer map (solution figure) */
const sol33C3 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(190, 22, 'The answer map — who pays?', 12.5, c33.ink, 'middle', '700'))
  parts.push(cell3CBlock(30, 40, 150, 104, c33.paper, c33.teal, 1.8))
  parts.push(cell3CTxt(105, 62, 'PASSIVE', 12, c33.tealInk, 'middle', '700'))
  parts.push(cell3CTxt(105, 84, 'simple diffusion', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(105, 102, 'facilitated diffusion', 10.5, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(105, 124, 'no ATP — straight down', 10, c33.teal, 'middle', '400'))
  parts.push(cell3CTxt(105, 138, 'the gradient', 10, c33.teal, 'middle', '400'))
  parts.push(cell3CBlock(200, 40, 150, 104, c33.panel, c33.orange, 1.8))
  parts.push(cell3CTxt(275, 62, 'ACTIVE', 12, c33.orange, 'middle', '700'))
  parts.push(cell3CTxt(275, 84, 'primary — ATP direct:', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(275, 100, 'Na⁺/K⁺ pump, SERCA,', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(275, 114, 'the lysosome H⁺ pump', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(275, 134, 'secondary — rides Na⁺:', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(275, 148, 'symport · antiport', 10, c33.ink, 'middle', '400'))
  parts.push(cell3CTxt(190, 174, 'every active road ends at ATP or at the Na⁺ gradient', 10.5, c33.ink, 'middle', '600'))
  return `<svg viewBox="0 0 380 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The answer map: passive without ATP against active primary and secondary">${parts.join('')}</svg>`
}

/* S4 — the mirror check (solution figure) */
const sol33C4 = (): string => {
  const parts: string[] = []
  parts.push(cell3CTxt(190, 22, 'The mirror check — both leaks run at rest', 12.5, c33.ink, 'middle', '700'))
  parts.push(cell3CLine(40, 100, 340, 100, c33.teal, 2))
  parts.push(cell3CDot(49, 100, c33.green, 5))
  parts.push(cell3CTxt(49, 122, '−95', 11, c33.green, 'middle', '700'))
  parts.push(cell3CDot(93, 100, c33.orange, 5))
  parts.push(cell3CTxt(93, 122, '−70', 11, c33.orange, 'middle', '700'))
  parts.push(cell3CLine(217, 94, 217, 106, c33.amber, 1.6))
  parts.push(cell3CTxt(217, 122, '0', 10.5, c33.amber, 'middle', '600'))
  parts.push(cell3CDot(334, 100, c33.tealInk, 5))
  parts.push(cell3CTxt(330, 122, '+66.5', 11, c33.tealInk, 'middle', '700'))
  parts.push(cell3CLine(60, 60, 160, 60, c33.orange, 2.2))
  parts.push(cell3CHead(160, 60, 0, c33.orange, 8))
  parts.push(cell3CTxt(190, 48, 'Na⁺ leaks IN — its pull sits at +66.5', 10.5, c33.orange, 'middle', '600'))
  parts.push(cell3CLine(160, 140, 60, 140, c33.green, 2.2))
  parts.push(cell3CHead(60, 140, 180, c33.green, 8))
  parts.push(cell3CTxt(190, 154, 'K⁺ leaks OUT — its pull sits at −95', 10.5, c33.green, 'middle', '600'))
  parts.push(cell3CTxt(190, 176, 'the pump undoes both leaks, paying ATP each cycle', 10.5, c33.ink, 'middle', '600'))
  return `<svg viewBox="0 0 380 188" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The mirror check on one voltage line: sodium leaks in toward plus 66.5, potassium leaks out toward minus 95, the resting minus 70 between">${parts.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonCell303: Lesson = {
  id: 'cell-the-pumps-and-the-gradient',
  number: '3.3',
  title: 'The Pumps and the Gradient',
  concepts: [
    'active transport',
    'sodium-potassium pump',
    'electrogenic',
    'electrochemical gradient',
    'Nernst equation',
    'secondary transport',
    'symport',
    'proton pump',
  ],
  objectives: [
    'Recompute the ion census and the two gradients (Na⁺ 12.08-fold, K⁺ 35-fold) from the in/out table',
    'Walk the pump\u2019s E1→E2 cycle and audit its electrogenic stoichiometry (3 out, 2 in, 1 net + per ATP)',
    'Convert any census ratio into a voltage with the Nernst ladder (61.5 mV × log₁₀ of out/in) and place E_K ≈ −95 mV and E_Na ≈ +66.5 mV around the resting −70 mV',
    'Sort the transporters into passive, primary active and secondary active, and price SGLT1\u2019s 2 Na⁺ : 1 glucose trade',
    'State the cardiac-glycoside record honestly: what ouabain binds, what slows, what strengthens, and why the dose is the poison',
  ],
  prerequisites: ['cell-the-tonicity-arithmetic'],
  sources: ['ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'skou-1997-pump', 'guyton-ion-census'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 3.2 priced the movement that costs the cell nothing: gases and lipids slipping straight through the bilayer, water racing down its channels, glucose riding its carriers — every one of them moving DOWN a gradient, paying nothing because physics pays. But look one level deeper and the free ride carries a hidden invoice. The gradients themselves — the concentration differences every passive flow consumes — are not natural constants. They are manufactured. Left alone, diffusion smears every difference flat; a cell that merely let its ions diffuse would end as the same salt soup inside and out, and every one of 3.2\u2019s passive mechanisms would fall silent for want of a slope to slide down. Something must keep rebuilding the slope, and rebuilding costs energy. This lesson prices that payment: the pumps the cell runs on ATP, and the gradient the payment buys.',
    },
    {
      kind: 'para',
      text: 'The manufactured slope shows up in the strangest census in cell biology. Dissolve a mammalian cell\u2019s cytoplasm and read the salt: it is a potassium lake — K⁺ at about 140 mM, the dominant cation inside — floating in a sodium ocean, for the world outside holds Na⁺ at about 145 mM while the cytoplasm keeps barely 12 mM. The directions are opposite for the two ions, and neither matches the dilute equilibrium diffusion would settle for: Na⁺ is 12-fold more concentrated outside than in, K⁺ is 35-fold more concentrated inside than out. A cell is not a bag of slightly salty water; it is a chemically polarized object, negative inside and potassium-rich, holding itself deliberately unlike its surroundings. That polarization is the theme of everything that follows — the pump that maintains it, the voltages it stores, and the transporters that spend it.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The salt paradox in one sentence',
      text: 'A cell is a K⁺ lake in a Na⁺ ocean — and the border between lake and ocean is a membrane that leaks. Every minute, Na⁺ seeps in down its gradient and K⁺ seeps out down its own; the cell\u2019s steady state is not equilibrium but a standing quarrel between leaks and pumps. The pumps lose the quarrel the moment ATP stops — and the gradients, the membrane voltage and eventually the cell\u2019s volume all go with them.',
    },
    { kind: 'heading', text: 'The Ion Census' },
    {
      kind: 'para',
      text: 'The census deserves a table, because the exam asks it as a table and the rest of the lesson computes from it. Concentrations are quoted in millimoles per litre (mM) for a typical mammalian cell at 37 °C; the exact figures drift a few millimolar by tissue, but the shape never varies — Na⁺ and Cl⁻ dominant outside, K⁺ and fixed anions dominant inside. Two readings of the table are worth pinning before the pump arrives. First, the imbalances are mirror images: the cell is Na⁺-poor and K⁺-rich, each ion carrying a gradient of more than an order of magnitude pointing the opposite way. Second, the OUTSIDE totals nearly balance — Na⁺ at 145 plus K⁺ at 4 gives the monovalent pair 149 mM, matched inside by K⁺ at 140 plus Na⁺ at 12 — which is why the cell does not osmotically burst: the total solute is balanced even though each ion is wildly asymmetric. The asymmetry is chemical and electrical; the balance is osmotic. Lesson 3.2 priced the balance; this lesson prices the asymmetry.',
    },
    {
      kind: 'table',
      caption: 'The ion census of a typical mammalian cell (mM) — the numbers every result in this lesson prices',
      head: ['ion', 'inside (mM)', 'outside (mM)', 'the ratio', 'the verdict'],
      rows: [
        ['Na⁺', '12', '145', '145 / 12 ≈ 12.08', 'the ocean outside — Na⁺ floods in when a path opens'],
        ['K⁺', '140', '4', '140 / 4 = 35', 'the lake inside — the steeper gradient of the pair'],
        ['the outside pair', '—', '145 + 4 = 149', '—', 'the monovalent totals nearly match across the membrane: the osmotic balance 3.2 priced'],
      ],
    },
    {
      kind: 'figure',
      svg: fig33C1(),
      caption: 'The ion census drawn as two tides: the Na⁺ ocean outside (145 mM against 12 — a 12.08-fold push inward) and the K⁺ lake inside (140 mM against 4 — the 35-fold gradient pointing the other way). The outside pair totals 149 mM, so the osmotic balance holds while each ion sits wildly off equilibrium.',
    },
    {
      kind: 'para',
      text: 'Read the ratios once more, because they are the raw material of the whole lesson. The Na⁺ gradient runs 145/12 ≈ 12.08 — an order-of-magnitude push inward waiting for a path. The K⁺ gradient runs 140/4 = 35 — even steeper, and pointing the other way. The pump\u2019s stoichiometry spends ATP to hold exactly these two numbers; the Nernst ladder below converts them into voltages; and the secondary transporters of the later sections spend them to carry glucose and calcium. Note the honest asymmetry of the pair: the K⁺ gradient is the steeper one (35 against 12.08), a fact the exam likes because it is counter-intuitive — the ion with the LOWER absolute concentration outside (a mere 4 mM) owns the bigger ratio.',
    },
    { kind: 'heading', text: 'The Sodium-Potassium Pump' },
    {
      kind: 'para',
      text: 'Into this census walks the single most expensive protein in your body. The sodium–potassium pump — formally the Na⁺/K⁺-ATPase — is an enzyme that hydrolyses ATP and spends the cash swapping ions against both their gradients: three Na⁺ out of the cell and two K⁺ in, every cycle, in exactly the directions that make the census table worse for entropy and better for the cell. It sits in the plasma membrane of essentially every animal cell, in many copies — thousands to millions per cell by tissue — and it runs continuously for the lifetime of the cell. It is the archetypal PRIMARY active transporter: the ATP is split by the transporter itself, directly, with no intermediate currency.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The sodium–potassium pump — the definition',
      text: 'The Na⁺/K⁺-ATPase is a primary active transporter that hydrolyses one ATP per cycle and uses the free energy to export 3 Na⁺ and import 2 K⁺, each against its electrochemical gradient. Its stoichiometry is fixed: 3 Na⁺ OUT, 2 K⁺ IN, 1 ATP per cycle. Because the two ion tallies differ by one, the pump is ELECTROGENIC — every cycle exports one net positive charge.',
    },
    {
      kind: 'para',
      text: 'The discovery is one of the cleanest in biochemistry. In 1957 the Danish physician Jens Christian Skou, working with membrane fragments from crab leg nerves, described an ATPase with an unusual appetite: it split ATP only when Na⁺ AND K⁺ were both present, and a cardiac glycoside shut it off. That triple signature — sodium-dependent, potassium-dependent, glycoside-sensitive — was the pump caught in the act: an enzyme that burns ATP only when fed the two ions it ferries. The inhibitor and the ion dependence together WERE the assay, and they pinned the stoichiometry before a structure existed.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: '1957 → 1997 — the pump\u2019s two dates',
      text: 'Jens Skou published the Na⁺/K⁺-ATPase in 1957: an ATPase from crab nerve that turned over only with Na⁺ and K⁺ both present, and that the cardiac glycoside ouabain switched off. The first ion pump was discovered by its inhibitor and its ion dependence at once. The 1997 Nobel Prize in Chemistry crowned the work; every electrogenic pump found since — SERCA, the gastric H⁺/K⁺-ATPase, the lysosomal proton pump — is read against that 1957 template.',
    },
    {
      kind: 'para',
      text: 'The cycle itself is a shape story, and Figure F2 walks it. The pump is a large membrane protein (a catalytic subunit plus a glycoprotein partner) with exactly two postures. In posture E1 the ion sites face the cytoplasm with high affinity for Na⁺: three Na⁺ board from inside. ATP then phosphorylates the pump — the ATPase in its name is literal — and phosphorylation plus the bound sodium reorganize the architecture: the pump swings to posture E2, the Na⁺ sites open outward and lose affinity, and the three Na⁺ are released into the ocean. Now the E2 sites face outside with high affinity for K⁺: two K⁺ board from outside. K⁺ binding triggers dephosphorylation, the pump relaxes back to E1, and the two K⁺ are released inside. One ATP, three Na⁺ out, two K⁺ in, the shape back where it started — ready to charge again.',
    },
    {
      kind: 'figure',
      svg: fig33C2(),
      caption: 'The pump cycle at one glance: 3 Na⁺ board inside on E1, ATP is hydrolysed, the shape change carries them out as E2 opens outward, 2 K⁺ board outside, dephosphorylation returns E1 and releases the K⁺ inside. Per cycle: 3 Na⁺ OUT · 2 K⁺ IN · 1 ATP — and one net positive charge exported.',
    },
    {
      kind: 'para',
      text: 'Now audit the charge. Each exported Na⁺ carries +1; each imported K⁺ also carries +1. Three positives leave, two positives enter — the accounting is a subtraction, and the subtraction is the pump\u2019s electrical personality. Run the audit honestly, at single-cycle scale and at hundred-cycle scale, and the pump\u2019s whole electrical character falls out of three lines of arithmetic.',
    },
    {
      kind: 'derivation',
      title: 'The electrogenic audit — one net positive charge leaves per cycle',
      statement: 'Show that the sodium–potassium pump is electrogenic: with 3 Na⁺ out and 2 K⁺ in per ATP, one net positive charge leaves the cell each cycle.',
      steps: [
        { label: 'count the exits and the entries', explanation: 'One cycle exports 3 Na⁺ (each +1) and imports 2 K⁺ (each +1). The per-cycle charge ledger is 3 out against 2 in — a difference, not a balance.' },
        { label: 'the per-cycle difference', explanation: '3 − 2 = 1: one net positive charge leaves the cytoplasm per cycle. The inside loses one unit of positive charge per ATP spent — that is what ELECTROGENIC means, and it is a property of the stoichiometry alone.' },
        { label: 'scale to 100 cycles', explanation: 'Over 100 cycles the pump carries 300 Na⁺ out and 200 K⁺ in: 300 − 200 = 100 net positive charges exported. The audit scales linearly — 100 cycles cost 100 ATP and export 100 net charges.' },
        { label: 'the verdict', explanation: 'A net charge flux across a membrane is an electric current: the pump contributes a small steady outward (hyperpolarizing) current wherever it runs. The direct effect is a few millivolts; the indirect effect — holding the two gradients every voltage is computed from — is the whole electrical economy of the cell.' },
      ],
      result: 'Per cycle $3 - 2 = 1$ net positive charge leaves; over 100 cycles $300 - 200 = 100$ charges out — the pump is electrogenic.',
    },
    {
      kind: 'para',
      text: 'Size the direct effect before the exam inflates it. One cycle\u2019s single net charge is tiny; even at a hard-working rate of about 100 cycles per second, ONE pump exports 300 Na⁺/s, imports 200 K⁺/s and delivers a net outward current of 100 charges per second — real, but a whisper against the ion floods a single channel passes (3.2\u2019s census: a fast channel moves of the order of 10⁸ ions per second). The direct electrogenic nudge on the resting voltage is a few millivolts. The pump\u2019s real electrical power is indirect: without the gradients it maintains, there is no voltage to nudge. Keep the two claims separate — electrogenic directly, indispensable indirectly — and neither exam trap can catch you.',
    },
    { kind: 'heading', text: 'Why the Pump Matters: the Nernst Ladder' },
    {
      kind: 'para',
      text: 'Why does the census matter? Because the two gradients are stored energy — a battery charged in concentration units — and there is a standard exchange rate between concentration ratios and volts. The exchange rate is the Nernst equation, and it is the spine of this lesson: everything the pump does is priced twice, once in ATP and once in millivolts. The idea is a force balance. An ion crossing the membrane feels two pushes at once: the CHEMICAL push down its concentration gradient, and the ELECTRICAL push from the membrane voltage (a negative interior attracts cations and repels anions). The electrochemical gradient is the SUM of the two. At one particular voltage the pushes cancel exactly and the ion\u2019s net flux is zero — that voltage is the ion\u2019s equilibrium potential, the voltage its gradient is worth.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Equilibrium potential — the definition',
      text: 'An ion\u2019s EQUILIBRIUM POTENTIAL (its Nernst potential) E is the membrane voltage at which the electrical force on the ion exactly balances the chemical force, so the ion\u2019s net flux is zero. For an ion of valence z at absolute temperature T: E = (RT/zF) ln([out]/[in]), with R the gas constant and F the Faraday constant. For a monovalent cation at 37 °C this collapses to the one-factor form: E = 61.5 mV × log₁₀([out]/[in]).',
    },
    {
      kind: 'derivation',
      title: 'The Nernst ladder — from RT/F ln10 to the 61.5 mV factor',
      statement: 'Derive the one-factor form this lesson prices: at 37 °C, for a monovalent cation, E = 61.5 mV × log₁₀(out/in).',
      steps: [
        { label: 'set the forces against each other', explanation: 'For one mole of ion, the chemical push down the concentration difference is RT ln([out]/[in]); the electrical push opposing it is zF volts. Setting them equal at zero net flux gives E = (RT/zF) ln([out]/[in]) — the Nernst equation in its natural-log form.' },
        { label: 'insert the constants at body temperature', explanation: 'At T = 310.15 K, with R = 8.314 J mol⁻¹ K⁻¹ and F = 96 485 C mol⁻¹, the ratio RT/F = 8.314 × 310.15 / 96 485 ≈ 0.0267 V = 26.7 mV. That is the exchange rate between natural-log ratios and millivolts.' },
        { label: 'convert to base-ten logs', explanation: 'Base-ten logs are what the exam computes with, and switching costs one multiplier: log₁₀(x) = ln(x) / ln 10. So RT/F × ln 10 = 26.7 × 2.303 ≈ 61.5 mV — the lesson\u2019s one-factor constant, good for any monovalent cation at 37 °C.' },
        { label: 'read the sign discipline', explanation: 'For z = +1 the ratio out/in below 1 drives E negative (K⁺: 4/140), above 1 drives E positive (Na⁺: 145/12). An anion carries z = −1, which flips the sign — chloride\u2019s ladder runs the other way. The z discipline is part of the formula, never an afterthought.' },
      ],
      result: 'At 37 °C and z = +1: $E = 61.5\\ \\text{mV} \\times \\log_{10}(\\text{out/in})$ — the factor is $RT/F \\times \\ln 10$.',
    },
    {
      kind: 'formula',
      name: 'The Nernst ladder (37 °C, monovalent cation)',
      latex: 'E = 61.5\\ \\text{mV} \\times \\log_{10}\\!\\left(\\frac{[\\text{out}]}{[\\text{in}]}\\right)',
      note: 'the factor is RT/F ln10 at 37 °C; divide by z for other valences — an anion (z = −1) flips the sign',
    },
    {
      kind: 'para',
      text: 'Run the ladder for potassium and read every step, because the exam grades the steps. The ratio is out/in = 4/140 = 0.0286 — below 1, so the log is negative: log₁₀(0.0286) = −1.544. Multiply by the factor: E_K = 61.5 × (−1.544) ≈ −94.9 mV, which the exam rounds honestly to −95 mV. The sign is the biology: K⁺ is 35-fold concentrated INSIDE, so its chemical push points outward; to cancel an outward chemical push the electrical pull must point inward, and for a cation an inward electrical pull means a negative interior. Potassium\u2019s battery, unopposed, would drag the membrane to −95 mV — the cell\u2019s natural resting pole if K⁺ leaking were the whole story.',
    },
    {
      kind: 'para',
      text: 'Sodium runs the mirror image. The ratio is out/in = 145/12 ≈ 12.08 — above 1, so the log is positive: E_Na = 61.5 × log₁₀(12.08) = 61.5 × 1.082 ≈ +66.5 mV. Sodium\u2019s battery is double-barrelled: at any negative membrane voltage BOTH of its forces point inward — the 12-fold chemical push and the electrical attraction of the negative interior. And now the ladder\u2019s punchline: the cell\u2019s actual resting voltage, about −70 mV, sits BETWEEN the two rungs — closer to E_K (−95) than to E_Na (+66.5), because at rest the membrane leaks mostly K⁺. The resting potential is not a third independent number; it is the weighted middle of the two batteries, set by which leaks dominate. Figure F3 draws the ladder; the table prices it.',
    },
    {
      kind: 'figure',
      svg: fig33C3(),
      caption: 'The Nernst ladder: E_Na at +66.5 mV, the resting potential at about −70 mV, E_K at −95 mV — one axis, two batteries, and the resting voltage hanging between them, held there by a pump that repays every leak.',
    },
    {
      kind: 'table',
      caption: 'The Nernst ladder at 37 °C: each rung priced from its census ratio',
      head: ['the rung', 'the ratio (out/in)', 'the computation', 'the value'],
      rows: [
        ['E_Na — sodium', '145 / 12 ≈ 12.08', '61.5 × log₁₀(12.08) = 61.5 × 1.082', '+66.5 mV'],
        ['the resting membrane', '—', 'the leak-weighted middle of the two rungs', '≈ −70 mV'],
        ['E_K — potassium', '4 / 140 = 0.0286', '61.5 × log₁₀(0.0286) = 61.5 × (−1.544)', '≈ −95 mV'],
      ],
    },
    {
      kind: 'para',
      text: 'The between-verdict rewards a slow read. At −70 mV, K⁺ sits about 25 mV above its equilibrium (−95): the electrical inward pull is too weak to cancel K⁺\u2019s outward chemical push, so K⁺ trickles OUT, dragging the membrane voltage down toward its own battery. Na⁺ sits about 136 mV below its equilibrium (+66.5): both of its forces point in, and Na⁺ trickles IN at full interest. Left alone, the leaks would run both batteries flat — Na⁺ in, K⁺ out — in minutes to hours, depending on the tissue. The pump is the charger: one ATP per cycle pushes the leaks backwards, and the system settles into the steady state the census table records. Battery, load, charger: the cell\u2019s electrical economy is an honest circuit, and the resting −70 mV is the voltage at which that circuit\u2019s books balance.',
    },
    {
      kind: 'para',
      text: 'What does the charger cost? The honest answer is a band, not a census: across tissues the Na⁺/K⁺ pump consumes roughly 20–50% of the resting cell\u2019s ATP — about a fifth in a quiet liver cell, up to half or more in brain, where neurons fire constantly and every impulse spends gradient the pump must repay. Resist the temptation to quote one universal number: the share depends on tissue, temperature and activity, and any source that pins a single figure for all cells is overselling precision. What IS universal is the ranking — in most animal cells the pump is the largest single line item on the energy budget, the standing price of being a K⁺ lake in a Na⁺ ocean.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Battery, load, charger',
      text: 'The gradients are the battery (charged by the pump, one ATP per cycle), the leaks are the load (always running, K⁺ out and Na⁺ in at rest), and the pump is the charger (consuming 20–50% of the resting ATP budget). The secondary transporters of the next section are simply more loads on the same battery — loads that buy something useful with the current they draw.',
    },
    { kind: 'heading', text: 'The Gradient as Currency: Secondary Transport' },
    {
      kind: 'para',
      text: 'A battery this well charged invites customers. The Na⁺ gradient — 12.08-fold, plus a cell interior about 70 mV negative — is a store of free energy sitting across the membrane, and the cell spends it the way a city spends water pressure: open a pipe and the flow through it does work. SECONDARY active transport is the art of opening such pipes: a transporter binds Na⁺ on its high-concentration side, lets Na⁺ flood DOWN its gradient, and uses the energy of that flood to drag a second passenger across AGAINST its own gradient. No ATP is split by the transporter itself — but the transport is active all the same, because the passenger moves uphill, and the ATP was spent upstream by the pump that charged the battery. The pump is the power station; the secondary transporters are the machinery wired to it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Secondary active transport — the definition',
      text: 'Secondary active transport is said to occur when a transporter moves a solute AGAINST its concentration gradient using the electrochemical gradient of a SECOND solute (almost always Na⁺) as the energy source, rather than splitting ATP directly. When both solutes cross in the SAME direction the transporter is a SYMPORTER; when they cross in OPPOSITE directions it is an ANTIPORTER. Primary active transport (the pump itself) splits ATP; secondary transport spends the gradient the primary pump bought.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'electrochemical gradient', def: 'the total driving force on an ion across a membrane — its concentration difference (the chemical part) plus the membrane voltage acting on its charge (the electrical part)' },
        { term: 'equilibrium potential (E)', def: 'the membrane voltage at which the electrical and chemical forces on an ion cancel and its net flux is zero; priced by the Nernst ladder at 61.5 mV × log₁₀(out/in) for a monovalent cation' },
        { term: 'symport', def: 'secondary transport in which the driving ion and the passenger cross in the same direction — SGLT1 takes 2 Na⁺ and 1 glucose into the cell together' },
        { term: 'antiport', def: 'secondary transport in which the two solutes cross in opposite directions — the Na⁺/Ca²⁺ exchanger takes 3 Na⁺ in to push 1 Ca²⁺ out' },
        { term: 'primary active transport', def: 'transport powered by ATP split by the transporter itself — the Na⁺/K⁺ pump, SERCA (2 Ca²⁺ per ATP), the lysosomal proton pump' },
        { term: 'secondary active transport', def: 'transport powered by the Na⁺ gradient the primary pump built — symport and antiport, no ATP split at the transporter' },
      ],
    },
    {
      kind: 'para',
      text: 'The flagship symporter is SGLT1, the gut\u2019s glucose gate. An intestinal epithelial cell must absorb glucose from the intestinal lumen even when luminal glucose is LOWER than blood glucose — absorption must often run uphill, and no passive carrier can climb. SGLT1 solves it with a fixed trade: 2 Na⁺ bind from the lumen, 1 glucose binds, both cross INTO the cell together, and the two-Na⁺ flood down the 12.08-fold gradient pays the freight for the glucose\u2019s uphill ride. The glucose then exits the other side by facilitated diffusion (3.2\u2019s carrier register) into the blood. The bookkeeping is honest at every step: Na⁺ has flooded down its gradient, and the pump — spending ATP — will later push that Na⁺ back out. The ATP bill for glucose absorption is paid by the Na⁺/K⁺ pump indirectly, which is exactly why inhibiting the pump eventually kills glucose uptake too.',
    },
    {
      kind: 'para',
      text: 'The flagship antiporter runs the heart. The Na⁺/Ca²⁺ exchanger trades 3 Na⁺ IN against 1 Ca²⁺ OUT, using the sodium flood to purge calcium from a cardiac muscle cell each beat. Audit its charges as honestly as the pump\u2019s: three cations in, one divalent cation out — 3 − 1 = 2 net positive charges move IN per exchange, an inward depolarizing current, the mirror image of the pump\u2019s outward one. This is the exchanger the cardiac glycosides ultimately corner (the clinical section below): block the pump, Na⁺ accumulates inside, the exchanger loses its sodium flood, and Ca²⁺ lingers — which is precisely how the heart\u2019s contraction strengthens and also how it poisons.',
    },
    {
      kind: 'figure',
      svg: fig33C4(),
      caption: 'The transport taxonomy tree: passive transport (simple and facilitated diffusion — 3.2\u2019s register) needs no ATP; active transport is primary (the pump splits ATP itself — the Na⁺/K⁺ pump, SERCA\u2019s 2 Ca²⁺ per ATP, the lysosome\u2019s H⁺ pump holding pH 4.5–5.0) or secondary (symport and antiport riding the Na⁺ gradient the pump built).',
    },
    {
      kind: 'para',
      text: 'Walk the tree once slowly, because the exam sorts transporters by it. PASSIVE transport (3.2\u2019s register) runs down the gradient and pays nothing: simple diffusion through the lipid itself for the small nonpolar molecules, facilitated diffusion through channels and carriers for the ions and sugars. ACTIVE transport runs uphill and pays: PRIMARY when the transporter splits ATP directly — the Na⁺/K⁺ pump of this lesson, SERCA burying 2 Ca²⁺ per ATP in the ER, and the lysosome\u2019s proton pump, which burns ATP to stuff H⁺ into the organelle until its interior sits at pH 4.5–5.0, the acid bath its digestive enzymes demand; SECONDARY when the transporter spends the Na⁺ gradient instead — the SGLT1 symport and the Na⁺/Ca²⁺ antiport just priced. Every active leaf of the tree, traced backwards, ends at an ATP molecule: directly, or one remove away through the sodium battery.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The four confusions the exam plants',
      text: 'FIRST: the pump is electrogenic — 3 out, 2 in, 1 net positive charge OUT per cycle; calling it electrically neutral is the classic error. SECOND: the stoichiometry\u2019s directions — 3 Na⁺ OUT and 2 K⁺ IN; reversing either flunks the audit. THIRD: the Nernst sign — the ratio is out/in; flip it upside down and the sign of E flips with it. FOURTH: secondary transport IS active transport even though no ATP is split at the transporter — the ATP was spent by the pump upstream; \u201cno ATP directly\u201d is not \u201cno ATP\u201d.',
    },
    { kind: 'heading', text: 'The Clinical Record: the Cardiac Glycosides' },
    {
      kind: 'para',
      text: 'The pump\u2019s pharmacology is centuries older than the pump. Physicians have prescribed the foxglove (Digitalis) for the failing heart since the 1700s, and its active principles — the cardiac glycosides digoxin and digitoxin, with the research tool ouabain beside them — bind the Na⁺/K⁺ pump with exquisite specificity. The binding site is the pump\u2019s EXTRACELLULAR K⁺-binding face: ouabain docks where K⁺ would board on the outside, and K⁺ binding and glycoside binding are mutually exclusive. This is why clinical potassium matters: high extracellular K⁺ competes the glycoside off and weakens the drug; low extracellular K⁺ leaves the site bare and tips the patient toward toxicity. The same lock explains the pump\u2019s own 1957 assay — glycoside sensitivity was the fingerprint that identified it.',
    },
    {
      kind: 'para',
      text: 'The mechanism runs through the exchanger, and every link is arithmetic this lesson has already priced. Block a fraction of the pumps and Na⁺ export slows; intracellular Na⁺ creeps up; the Na⁺/Ca²⁺ exchanger — which needs the sodium flood to purge calcium — loses its driving force, so intracellular Ca²⁺ accumulates; and in cardiac muscle calcium IS the contraction trigger, so the heart beats more forcibly. That is the positive-inotrope register that makes digitalis a heart-failure drug. The same chain, pushed further, is the poison: Na⁺ keeps rising, the pump\u2019s remaining capacity sags, the gradients that hold the resting voltage drain, and the electrical system fails. The dose is the poison, and the therapeutic window is the narrow band of dose between the heart that beats stronger and the heart that stops — one of the narrowest in the pharmacopoeia.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest therapeutic window',
      text: 'The glycosides are a two-edged record: therapeutic doses strengthen the failing heart through the Na⁺ → Ca²⁺ chain; toxic doses collapse the pump\u2019s gradients and the heart\u2019s rhythm. The margin between them is narrow and potassium-dependent — hypokalaemia (low extracellular K⁺) leaves more pump sites bare and pushes patients over the edge. Never quote the glycosides as a simple \u201cpump inhibitor = good\u201d or \u201cinhibitor = poison\u201d: the record is dose-shaped, and the exam prices the shape.',
    },
    { kind: 'heading', text: 'Where This Register Ends' },
    {
      kind: 'para',
      text: 'One boundary closes the lesson honestly. The most famous consequence of the gradients this lesson builds — the NERVE IMPULSE, the action potential that spends the Na⁺ and K⁺ batteries in a millisecond cascade of gated channels and repays them afterwards — does not live here. The impulse belongs to the physiology register, where gated channels, threshold and refractory behaviour are priced in full; this lesson supplies its bank account and stops at the vault door. Likewise the details of channel gating (3.2\u2019s facilitated register covered the passive half) and the full electrocardiographic story are other lessons\u2019 debts. Name the boundary once, price the battery here, and let the physiology book spend it — that is the cross-reference discipline, and it keeps each lesson\u2019s arithmetic load-bearing instead of decorative.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this lesson is asked',
      text: 'NEET Unit III asks this lesson line for line: active transport versus passive, the Na⁺/K⁺ pump\u2019s 3:2:1 stoichiometry and its ATP cost are direct NCERT sentences, and the \u201cK⁺ lake in a Na⁺ ocean\u201d census is the standard matching item. IB, A-Level and AP Biology price the Nernst reasoning and the secondary-transport taxonomy; the MCAT wraps the ladder in bioelectricity passages and the cardiac-glycoside chain in pharmacology vignettes. Compute, never quote: every exam variant of this lesson grades the arithmetic — 12.08, 35, 3 − 2 = 1, 61.5 × log₁₀ — not the vocabulary.',
    },
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'example',
      title: 'Illustration 1 — the electrogenic audit: pricing 100 pump cycles, then 1 second of pumping',
      steps: [
        'Take: the pump\u2019s fixed stoichiometry — 3 Na⁺ OUT, 2 K⁺ IN, 1 ATP per cycle.',
        'Split: audit the charge per cycle — 3 Na⁺ (each +1) leave, 2 K⁺ (each +1) enter.',
        'Compute: 3 − 2 = 1 — one net positive charge leaves the cell per cycle; the pump is electrogenic.',
        'Now, scale to 100 cycles: Na⁺ out = 3 × 100 = 300; K⁺ in = 2 × 100 = 200.',
        'Compute: the net ledger is 300 − 200 = 100 positive charges exported, at a cost of 100 ATP.',
        'Check: at a working rate of 100 cycles per second, one pump exports 300 Na⁺/s, imports 200 K⁺/s, and carries a net outward current of 100 charges per second.',
        'Hence the audit: 3:2:1 per cycle, 300 − 200 = 100 per 100 cycles — a tiny direct current carrying an enormous indirect value, the gradients themselves.',
      ],
      answer: '3 − 2 = 1 net + out per cycle; 100 cycles → 300 Na⁺ out, 200 K⁺ in, 100 net charges out, 100 ATP spent',
      figures: [
        { caption: 'The audit ledger for 100 cycles: 300 out against 200 in leaves 100 net positive charges exported.', svg: sol33C1() },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 2 — E_K end to end: from the census ratio to −95 mV',
      steps: [
        'Take: the census for potassium — 4 mM outside, 140 mM inside — and the ladder\u2019s factor, 61.5 mV for a monovalent cation at 37 °C.',
        'Split: form the ratio out/in = 4/140 = 0.0286 — below 1, so the logarithm must come out negative.',
        'Compute: log₁₀(0.0286) = −1.544 — the chemical push outward is worth 1.544 decades.',
        'Now, multiply by the factor: E_K = 61.5 × (−1.544) ≈ −94.9 mV — the exam\u2019s honest −95 mV.',
        'Check: the sign — a cation concentrated inside drives its equilibrium negative, so the inside must go negative to hold K⁺ still; −95 mV passes the test.',
        'Hence E_K ≈ −95 mV: potassium\u2019s battery is wired to pull the membrane to its own negative pole.',
      ],
      answer: 'E_K = 61.5 × log₁₀(4/140) ≈ −95 mV (−94.9 unrounded)',
      figures: [
        { caption: 'The four-step computation ladder: ratio, log, factor, answer.', svg: sol33C2() },
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the E_Na mirror and the between-verdict',
      steps: [
        'Take: the census for sodium — 145 mM outside, 12 mM inside — and the same 61.5 mV factor.',
        'Split: the ratio out/in = 145/12 ≈ 12.08 — above 1, so the logarithm comes out positive.',
        'Compute: log₁₀(12.08) ≈ 1.082; E_Na = 61.5 × 1.082 ≈ +66.5 mV.',
        'Now, read the mirror: K⁺ gave −95 mV, Na⁺ gives +66.5 mV — the two batteries point at opposite poles.',
        'Check the verdict: the resting potential of about −70 mV satisfies −95 < −70 < +66.5 — it lies between the rungs, nearer E_K because the resting membrane leaks mostly K⁺.',
        'Hence the ladder\u2019s punchline: the resting −70 mV is the leak-weighted middle of the two gradients — and the pump holds it there, one ATP at a time.',
      ],
      answer: 'E_Na ≈ +66.5 mV; and −95 < −70 < +66.5 — the resting voltage sits between the two batteries',
      figures: [
        { caption: 'The mirror check on one voltage line: Na⁺ leaks in toward +66.5, K⁺ leaks out toward −95, the resting −70 between.', svg: sol33C4() },
      ],
    },
    {
      kind: 'para',
      text: 'From the above discussion, the lesson\u2019s ledger closes itself — harvest it once, in order, before the drill set:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the census: Na⁺ 12 in / 145 out (12.08-fold against the cell), K⁺ 140 in / 4 out (35-fold for the cell), the outside pair 149 mM — osmosis balanced, chemistry polarized;',
        'the pump: one ATP buys 3 Na⁺ OUT and 2 K⁺ IN — the electrogenic audit 3 − 2 = 1 net positive charge out per cycle, 300 − 200 = 100 over 100 cycles, 300 Na⁺/s and 200 K⁺/s at 100 cycles per second;',
        'the ladder: at 37 °C, E = 61.5 mV × log₁₀(out/in) for a monovalent cation — E_K ≈ −95 mV, E_Na ≈ +66.5 mV, the resting −70 mV between them, nearer E_K;',
        'the price: the pump takes an honest 20–50% of the resting ATP budget — the standing fee on the salt paradox;',
        'the spending: secondary transport rides the Na⁺ gradient — SGLT1 symports 2 Na⁺ : 1 glucose uphill into the gut cell, the Na⁺/Ca²⁺ exchanger antiports 3 Na⁺ : 1 Ca²⁺ and carries a depolarizing current;',
        'the record: the cardiac glycosides bind the pump\u2019s extracellular K⁺ face — strengthen at a therapeutic dose, poison beyond it; and the impulse that spends all of this belongs to the physiology register.',
      ],
    },
    {
      kind: 'formula',
      name: 'The pump ledger',
      latex: '3\\ \\text{Na}^+ \\text{ out} : 2\\ \\text{K}^+ \\text{ in} : 1\\ \\text{ATP} \\;\\Rightarrow\\; 3 - 2 = 1\\ \\text{net charge out per cycle}',
      note: 'electrogenic; at 100 cycles/s per pump: 300 Na⁺/s out, 200 K⁺/s in, 100 net charges/s',
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the pump and the ladder',
      items: [
        {
          q: 'The sodium–potassium pump\u2019s stoichiometry — per ATP hydrolysed — is:',
          options: [
            '3 Na⁺ out and 2 K⁺ in — one net positive charge exported',
            '2 Na⁺ out and 3 K⁺ in',
            '3 Na⁺ out and 3 K⁺ in — electrically neutral',
            '1 Na⁺ out and 1 K⁺ in',
            '2 Na⁺ in and 2 K⁺ out',
          ],
          answer: 0,
          explain: 'The pump exports 3 Na⁺ and imports 2 K⁺ per ATP; the tallies differ by one, so each cycle exports one net positive charge — the pump is electrogenic. The 2-out/3-in pair reverses both directions; 3:3 would make the pump neutral, which the audit forbids; 1:1 and 2:2 are invented stoichiometries with no ATP arithmetic behind them.',
        },
        {
          q: 'At 37 °C, for a monovalent cation, the Nernst factor — the value of RT/F ln10 — is:',
          options: [
            '25 mV',
            '61.5 mV',
            '12.08 mV',
            '95 mV',
            '149 mV',
          ],
          answer: 1,
          explain: 'At 37 °C the thermal volt RT/F = 26.7 mV, and multiplying by ln 10 ≈ 2.303 gives 61.5 mV — the exchange rate that turns one decade of ratio into 61.5 mV. The 25 mV figure is the room-temperature natural-log form; 12.08 and 149 are census numbers wearing volt clothes; 95 mV is E_K\u2019s value, not the factor.',
        },
        {
          q: 'A transporter carries 2 Na⁺ INTO the cell together with 1 glucose, driving the glucose against its gradient. The transporter is:',
          options: [
            'a primary antiporter splitting ATP directly',
            'a passive channel',
            'a facilitated-diffusion carrier',
            'a primary symporter',
            'a secondary symporter riding the Na⁺ gradient',
          ],
          answer: 4,
          explain: 'Two solutes crossing together in the SAME direction is symport, and the energy source is the Na⁺ gradient rather than ATP split at the transporter — secondary active transport, the SGLT1 pattern. Antiport moves the pair in opposite directions; channels and facilitated carriers only run DOWN gradients; \u201cprimary\u201d would require the transporter itself to hydrolyse ATP.',
        },
        {
          q: 'Ouabain inhibits the pump. Which binding statement is correct?',
          options: [
            'it binds the pump\u2019s intracellular Na⁺ site',
            'it binds the ATP-binding site on the cytoplasmic head',
            'it binds K⁺ ions free in the cytoplasm',
            'it binds the pump\u2019s extracellular K⁺-binding face',
            'it dissolves the membrane bilayer',
          ],
          answer: 3,
          explain: 'The cardiac glycosides dock on the pump\u2019s OUTSIDE face at the K⁺-binding site — K⁺ and ouabain compete for the same extracellular seat, which is why low extracellular potassium deepens the drug\u2019s effect and toxicity. The Na⁺ and ATP sites are cytoplasmic and untouched, and ouabain is a pump ligand, not a membrane detergent.',
        },
        {
          q: 'With the census of this lesson, where does the resting potential (≈ −70 mV) sit on the Nernst ladder?',
          options: [
            'between E_K (−95 mV) and E_Na (+66.5 mV), nearer E_K',
            'above E_Na (+66.5 mV)',
            'below E_K (−95 mV)',
            'exactly at E_K',
            'exactly halfway between the two rungs',
          ],
          answer: 0,
          explain: 'The resting membrane leaks mostly K⁺, so its voltage hugs potassium\u2019s rung: −95 < −70 < +66.5, and nearer −95 than +66.5. Above E_Na or below E_K would put the membrane outside both batteries\u2019 spans; exactly at E_K would demand a zero Na⁺ leak; the halfway value ignores the leak mix that pulls the resting voltage toward potassium.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'The pump and the ladder — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the sodium–potassium pump\u2019s stoichiometry in one line: what leaves, what enters, what is spent.',
              solution: [
                'Take: the pump is the primary active transporter of the plasma membrane.',
                'Split: per cycle it exports 3 Na⁺, imports 2 K⁺, and hydrolyses 1 ATP.',
                'Check: the directions run against both gradients — Na⁺ out of the ocean it already dominates, K⁺ into the lake it already fills.',
                'Hence: 3 Na⁺ out, 2 K⁺ in, 1 ATP per cycle.',
              ],
              answer: '3 Na⁺ out, 2 K⁺ in, 1 ATP per cycle',
            },
            {
              q: 'From the census, compute the K⁺ gradient as a ratio and state which side holds the higher concentration.',
              solution: [
                'Take: the census gives K⁺ 140 mM inside and 4 mM outside.',
                'Split: the in/out ratio is 140 / 4.',
                'Compute: 140 / 4 = 35 — the 35-fold gradient.',
                'Hence: K⁺ is 35-fold more concentrated INSIDE the cell than outside.',
              ],
              answer: '140/4 = 35-fold, higher inside',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The census lists Na⁺ at 12 mM inside and 145 mM outside. Compute the out/in ratio and state which way the chemical push on Na⁺ points at rest.',
              solution: [
                'Take: the ratio the census quotes is out/in.',
                'Compute: 145 / 12 ≈ 12.08 — the 12.08-fold gradient.',
                'Split: Na⁺ is far more concentrated outside, so the chemical push drives Na⁺ INWARD, into the cell.',
                'Hence: out/in ≈ 12.08, and the chemical push on Na⁺ points into the cytoplasm.',
              ],
              answer: '145/12 ≈ 12.08; the push is inward',
            },
            {
              q: 'Sort the four travellers into the taxonomy and name each payment: (a) O₂ crossing the lipid core, (b) SGLT1 in the gut, (c) SERCA in the ER membrane, (d) glucose through GLUT into a liver cell.',
              solution: [
                'Take: the tree — passive (simple, facilitated) versus active (primary, secondary).',
                'Split (a): O₂ crosses the bilayer straight through the lipid, down its gradient — simple diffusion, payment: none.',
                'Split (b): SGLT1 carries glucose against its gradient on a 2 Na⁺ : 1 glucose flood — secondary symport; payment: the Na⁺ gradient the pump built.',
                'Split (c): SERCA buries 2 Ca²⁺ per ATP in the ER — primary active; payment: ATP split at the transporter itself.',
                'Split (d): GLUT runs glucose down its gradient through a carrier — facilitated diffusion; payment: none.',
                'Hence: (a) passive simple, (b) secondary symport, (c) primary active, (d) passive facilitated.',
              ],
              answer: '(a) simple diffusion, (b) secondary symport, (c) primary active (2 Ca²⁺/ATP), (d) facilitated diffusion',
              figures: [{ caption: 'The answer map: who pays, and how — passive against the two active branches.', svg: sol33C3() }],
            },
            {
              q: 'Audit the Na⁺/Ca²⁺ exchanger (3 Na⁺ in, 1 Ca²⁺ out): how many net charges move per exchange, which way, and what kind of current is that?',
              solution: [
                'Take: the trade — 3 Na⁺ (each +1) enter, 1 Ca²⁺ (+2) leaves.',
                'Split: charge IN = 3 × (+1) = 3 units; charge OUT = 1 × (+2) = 2 units.',
                'Compute: 3 − 2 = 1 net positive charge moves IN per exchange.',
                'Hence: one net charge inward per exchange — an inward, depolarizing current, the mirror image of the pump\u2019s outward one.',
              ],
              answer: '1 net positive charge IN per exchange — an inward depolarizing current',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Price 100 pump cycles completely: Na⁺ exported, K⁺ imported, net charges exported, ATP spent.',
              solution: [
                'Take: the stoichiometry 3 out : 2 in : 1 ATP per cycle.',
                'Compute: Na⁺ out = 3 × 100 = 300.',
                'Compute: K⁺ in = 2 × 100 = 200.',
                'Split: the electrogenic audit is the difference — 300 − 200 = 100 net positive charges exported.',
                'Compute: ATP spent = 100 × 1 = 100.',
                'Hence: 300 Na⁺ out, 200 K⁺ in, 100 net charges out, 100 ATP spent.',
              ],
              answer: '300 out, 200 in, 100 net charges, 100 ATP',
              figures: [{ caption: 'The audit ledger: 300 − 200 = 100 over 100 cycles.', svg: sol33C1() }],
            },
            {
              q: 'One pump works at 100 cycles/s. How many Na⁺ and K⁺ does it move per second, and how does that compare with a fast channel\u2019s of the order of 10⁸ ions/s? Name the honest verdict about the two rates.',
              solution: [
                'Take: the rate census — 100 cycles per second.',
                'Compute: Na⁺ = 3 × 100 = 300 ions/s out; K⁺ = 2 × 100 = 200 ions/s in.',
                'Split: the channel\u2019s 10⁸ ions/s against the pump\u2019s ~500 ions/s total is a gap of five orders of magnitude.',
                'Check: the comparison is honest only with directions attached — the channel runs DOWN a gradient; the pump runs UP two of them.',
                'Hence: ~300 Na⁺/s and ~200 K⁺/s per pump — five orders slower than a channel per protein, because every ion it moves is climbing.',
              ],
              answer: '300 Na⁺/s out, 200 K⁺/s in — about five orders below a channel\u2019s flood, because the pump climbs',
            },
            {
              q: 'A lysosome holds its lumen at pH 4.5–5.0 while the cytoplasm sits near pH 7.2. Which branch of the taxonomy owns the acidifying transporter, and what does it spend? Name the transporter.',
              solution: [
                'Take: H⁺ must move from pH 7.2 (low [H⁺]) into pH 4.5–5.0 (high [H⁺]) — against both the chemical gradient of H⁺ and the electrical one (a lumen pumped full of cations turns positive).',
                'Split: uphill transport with ATP split at the transporter itself is PRIMARY active transport.',
                'Now, name it: the lysosomal (V-type) PROTON PUMP — the proton pump of the taxonomy\u2019s primary branch.',
                'Compute the sense of the climb: pH 7.2 to 4.7 is roughly a 300-fold [H⁺] climb (pH 4.5–5.0 is the honest band, 4.7 a fair instance).',
                'Hence: the proton pump — primary active, spending ATP to force H⁺ into the lysosome until the acid bath its digestive enzymes demand holds.',
              ],
              answer: 'primary active transport — the V-type proton pump, spending ATP against a ~300-fold H⁺ climb',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Compute E_K end to end with the 61.5 mV factor, showing the ratio, the log, the sign test and the answer.',
              solution: [
                'Take: the census — K⁺ 4 mM out, 140 mM in — and the factor 61.5 mV (37 °C, z = +1).',
                'Split: ratio = out/in = 4/140 = 0.0286.',
                'Compute: log₁₀(0.0286) = −1.544 — negative because the ratio is below 1.',
                'Compute: E_K = 61.5 × (−1.544) ≈ −94.9 mV ≈ −95 mV.',
                'Check the sign: a cation concentrated inside must have a NEGATIVE equilibrium — the inside goes negative to hold K⁺ still; −95 mV passes.',
                'Hence: E_K ≈ −95 mV.',
              ],
              answer: 'E_K = 61.5 × log₁₀(4/140) ≈ −95 mV (−94.9 unrounded)',
              figures: [{ caption: 'The four-step ladder: ratio, log, factor, answer.', svg: sol33C2() }],
            },
            {
              q: 'Compute E_Na and verify the between-verdict: does the resting −70 mV sit between the two rungs?',
              solution: [
                'Take: Na⁺ 145 mM out, 12 mM in; factor 61.5 mV.',
                'Split: ratio = 145/12 ≈ 12.08.',
                'Compute: log₁₀(12.08) ≈ 1.082; E_Na = 61.5 × 1.082 ≈ +66.5 mV.',
                'Now, line the ladder up: E_K ≈ −95 mV, resting ≈ −70 mV, E_Na ≈ +66.5 mV.',
                'Check: −95 < −70 < +66.5 — the resting voltage sits between the rungs, nearer E_K because the resting membrane leaks mostly K⁺.',
                'Hence: E_Na ≈ +66.5 mV and the between-verdict holds.',
              ],
              answer: 'E_Na ≈ +66.5 mV; −95 < −70 < +66.5 — the verdict holds',
              figures: [{ caption: 'The mirror check: both leaks run at rest, the pump repays them.', svg: sol33C4() }],
            },
            {
              q: 'A student computes chloride\u2019s equilibrium potential as 61.5 × log₁₀(out/in) and, finding Cl⁻ concentrated outside, expects a large POSITIVE voltage. Find the error and fix it.',
              solution: [
                'Take: the full Nernst form — E = (RT/zF) ln(out/in) — carries the valence z.',
                'Split: the 61.5 mV factor already assumes z = +1; chloride carries z = −1.',
                'Compute the fix: E_Cl = (61.5 / −1) × log₁₀(out/in) = −61.5 × log₁₀(out/in).',
                'Check: with Cl⁻ concentrated outside (out/in > 1, log positive), the flipped sign makes E_Cl NEGATIVE — the inside must go negative to repel the anion and hold it still.',
                'Hence: the error is the dropped z; the fix is E_Cl = −61.5 × log₁₀(out/in) — the anion\u2019s ladder runs the other way.',
              ],
              answer: 'divide by z = −1: E_Cl = −61.5 × log₁₀(out/in), negative for chloride concentrated outside',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Therapeutic dose of a cardiac glycoside: walk the four-link chain from \u201cpump partially blocked\u201d to \u201cheart beats more forcibly\u201d, naming the quantity that changes at each link, and state what widens the drug\u2019s toxicity.',
              solution: [
                'Take: ouabain docks the pump\u2019s extracellular K⁺ face; a therapeutic dose slows a FRACTION of pumps, it does not abolish them.',
                'Split, link 1: Na⁺ export falls below the leak, so intracellular Na⁺ rises.',
                'Split, link 2: the Na⁺/Ca²⁺ exchanger (3 Na⁺ in : 1 Ca²⁺ out) loses its sodium flood, so Ca²⁺ export slows.',
                'Split, link 3: intracellular Ca²⁺ accumulates — and in cardiac muscle Ca²⁺ IS the contraction trigger.',
                'Split, link 4: the next beat releases more Ca²⁺ to the contractile machinery — the heart beats more forcibly (positive inotropy).',
                'Check the danger side: further blockade drains the gradients themselves — the resting voltage collapses; and LOW extracellular K⁺ leaves more pump sites bare, widening the toxicity.',
                'Hence: Na⁺ up → Ca²⁺ up → stronger beat; the window is dose-shaped and potassium-dependent.',
              ],
              answer: 'pump slowed → Na⁺ in rises → exchanger stalls → Ca²⁺ in rises → stronger beat; low K⁺ widens the toxicity',
            },
            {
              q: 'A revision sheet claims the pump consumes \u201cexactly 30%\u201d of a cell\u2019s resting ATP. Assess the claim honestly and give the defensible statement, naming two tissues that sit at the band\u2019s edges.',
              solution: [
                'Take: the honest measure across tissues is a band, not a point.',
                'Split: the defensible statement is roughly 20–50% of the resting ATP budget, tissue- and activity-dependent.',
                'Now, the edges: a quiet liver cell sits near the low end (about a fifth); active brain — neurons firing constantly — approaches or passes the half.',
                'Check: \u201cexactly 30%\u201d is a fair INSTANCE inside the band but a false CENSUS; quoting it as universal oversells the precision the data never had.',
                'Hence: claim the band 20–50% (an instance near 30% is honest), with liver low and brain high.',
              ],
              answer: 'the honest band is 20–50% of resting ATP (30% is an instance, not a census); liver low, brain high',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Poison every pump with ouabain at full dose and walk the census forward in time order: intracellular Na⁺, the K⁺ gradient, E_K, the resting voltage, and finally cell volume. Name the time scale honestly.',
              solution: [
                'Take: the steady state is a quarrel between leaks (always running) and pumps (now stopped).',
                'Split, first: Na⁺ export ceases, so intracellular Na⁺ climbs toward its 145 mM ocean; K⁺ import ceases, so intracellular K⁺ drains toward its 4 mM sea.',
                'Split, second: as out/in for K⁺ rises toward 1, log₁₀(out/in) → 0, so E_K climbs from −95 mV toward 0 — the potassium battery discharges.',
                'Split, third: with both batteries flat the resting voltage runs toward 0 mV — the cell depolarizes; every voltage-driven process fails.',
                'Split, fourth: osmotically, the collapsing Na⁺ gradients take 3.2\u2019s tonicity arithmetic with them — solute accumulates inside, water follows, and the cell swells toward lysis.',
                'Check the clock: minutes to hours, not milliseconds — the gradients are a large battery and the leaks a slow load.',
                'Hence: Na⁺ up, K⁺ gradient flat, E_K → 0, resting voltage → 0, then swelling — the pump was the wall holding both the voltage and the volume.',
              ],
              answer: 'Na⁺ climbs, E_K decays toward 0, the resting voltage collapses, the cell swells — minutes to hours',
            },
            {
              q: 'Design argument: a hypothetical pump with a 2 Na⁺ : 2 K⁺ : 1 ATP stoichiometry would still hold both census numbers. What does the REAL 3:2 stoichiometry buy that a neutral 2:2 pump cannot contribute? Argue from the electrogenic audit and the between-verdict.',
              solution: [
                'Take: both stoichiometries maintain the census — the difference is the charge ledger.',
                'Split: 2:2 audits to 2 − 2 = 0 — electrically neutral, no net charge moved; 3:2 audits to 3 − 2 = 1 — one net positive charge OUT per cycle.',
                'Now, the real pump\u2019s purchase: a steady hyperpolarizing current that nudges the resting voltage a few millivolts NEGATIVE — toward E_K — at zero extra ATP cost.',
                'Check the between-verdict: the resting voltage is the leak-weighted middle of the two batteries; a direct negative nudge from the pump helps hold −70 nearer the K⁺ pole, where the leak mix wants it.',
                'Split the cost side: the neutral 2:2 pump contributes NOTHING directly — all its electrical work would be indirect, through the gradients alone.',
                'Hence: the odd stoichiometry buys a free hyperpolarizing current — one net charge per ATP — a direct, if small, vote for the negative pole that a neutral pump could never cast.',
              ],
              answer: 'the 3:2 pump is electrogenic — one net + out per ATP gives a direct hyperpolarizing nudge toward E_K that a neutral 2:2 pump cannot',
            },
          ],
        },
      ],
    },
  ],
}
