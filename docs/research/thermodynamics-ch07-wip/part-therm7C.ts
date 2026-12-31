import type { Lesson } from '../../../src/data/library/types'

/**
 * Thermodynamics — chapter 7 "Exergy and Irreversibility" (EXAM-GAP LANE RUN
 * 63, retry wave). Seat C owns lesson 7.3 'Second-Law Efficiency' only.
 *
 * VERIFY-FIRST LAW: docs/research/thermodynamics-ch07-wip/pin_check_thermo7.py
 * (111/111 GREEN) governs every pinned number below; the seat engine
 * v-therm7C.ts re-asserts them over the rendered blocks.
 *
 * PALETTE LAW (seat C): warm census only — greens #16a34a/#166534/#65a30d,
 * teals #0d9488/#0f766e, amber #d97706, orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separator #fcd34d, faint dots #5eead4, white,
 * paper tint #fffdf5. NO blue, NO indigo, NO retired set. Strokes >= 1.2px.
 * Every <text> carries the white paint-order halo, except plain-white
 * in-bar value labels on solid saturated fills. SVG text is PLAIN (no math
 * delimiters, no carets, no markdown); minus is U+2212. Helpers carry the
 * seat-C prefix (c7C, f7C, r7C, therm7C*) so the assembler keeps them beside
 * the other seats without collision.
 *
 * SUPERSCRIPT LAW: powers live in KaTeX inside the math delimiters in prose
 * and in latex fields; plain text (SVG, table cells, headings) uses words or
 * Unicode — never a caret character.
 */

const c7C = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f7C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r7C = (n: number) => Math.round(n * 100) / 100

const therm7CTxt = (x: number, y: number, s: string, size = 12.5, color: string = c7C.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r7C(x)}" y="${r7C(y)}" font-family="${f7C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

// plain-white in-bar value label: sits on a solid saturated fill, no halo by the audit rule
const therm7CWht = (x: number, y: number, s: string, size = 12.5, anchor = 'middle', weight = '700') =>
  `<text x="${r7C(x)}" y="${r7C(y)}" font-family="${f7C}" font-size="${size}" fill="#ffffff" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm7CLine = (x1: number, y1: number, x2: number, y2: number, color: string = c7C.ink, w = 2.4, dash?: string) =>
  `<line x1="${r7C(x1)}" y1="${r7C(y1)}" x2="${r7C(x2)}" y2="${r7C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7CRect = (x: number, y: number, w: number, h: number, fill: string = c7C.white, stroke: string = c7C.ink, sw = 1.6, rad = 0, dash?: string) =>
  `<rect x="${r7C(x)}" y="${r7C(y)}" width="${r7C(w)}" height="${r7C(h)}" rx="${r7C(rad)}" ry="${r7C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c7C.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.2
  const py = ux * 4.2
  return therm7CLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r7C(x2)},${r7C(y2)} ${r7C(bx + px)},${r7C(by + py)} ${r7C(bx - px)},${r7C(by - py)}" fill="${color}"/>`
}

const therm7CBadge = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, labelColor: string) =>
  therm7CRect(x, y, w, h, fill, stroke, 1.4, 6) +
  therm7CTxt(x + w / 2, y + h / 2 + 4, label, 10.5, labelColor, 'middle', '700')

// F1 — the two-engines comparison: same first-law scores, different ceilings
const therm7CFig1 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two engines with the same first-law scores but different ceilings: the 600 K engine reads a second-law efficiency of 0.8 while the hotter 840 K engine reads only 0.70." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 304, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 30, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 42, 'SAME FIRST-LAW SCORES, DIFFERENT CEILINGS', 12, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(125, 72, 'ENGINE A — source 600 K', 11.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(335, 72, 'ENGINE B — source 840 K', 11.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(40, 120, 'work share', 10.5, c7C.ink, 'middle'))
  p.push(therm7CTxt(40, 134, 'of the heat', 10.5, c7C.ink, 'middle'))
  // engine A: ceiling 0.5, bar 0.4
  p.push(therm7CRect(75, 185, 50, 15, c7C.dots, c7C.dots, 1.2, 0))
  p.push(therm7CRect(75, 200, 50, 60, c7C.amber, c7C.ink, 1.4, 4))
  p.push(therm7CWht(100, 234, '0.4', 12.5))
  p.push(therm7CLine(65, 185, 140, 185, c7C.teal, 2.2, '5 4'))
  p.push(therm7CTxt(100, 177, 'ceiling 0.5', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CLine(40, 260, 216, 260, c7C.ink, 1.6))
  p.push(therm7CTxt(100, 280, 'second-law read 0.8', 11.5, c7C.green, 'middle', '700'))
  // engine B: ceiling 0.643, bar 0.45
  p.push(therm7CRect(285, 164, 50, 29, c7C.dots, c7C.dots, 1.2, 0))
  p.push(therm7CRect(285, 193, 50, 67, c7C.orange, c7C.ink, 1.4, 4))
  p.push(therm7CWht(310, 230, '0.45', 12.5))
  p.push(therm7CLine(275, 164, 350, 164, c7C.teal, 2.2, '5 4'))
  p.push(therm7CTxt(310, 156, 'ceiling 0.643', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CLine(250, 260, 426, 260, c7C.ink, 1.6))
  p.push(therm7CTxt(310, 280, 'second-law read 0.70', 11.5, c7C.green, 'middle', '700'))
  p.push(therm7CRect(24, 292, 412, 18, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(230, 305, 'B eats hotter heat: ceiling 0.643 — it wastes 0.30 of its potential', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F2 — the ratio identity: two routes into one 0.8 bar
const therm7CFig2 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The ratio identity drawn as two roads into one bar: route 1 divides 0.4 by 0.5 and route 2 divides 360 by 450 kilojoules; both land on 0.8." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 234, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 28, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 41, 'TWO ROADS TO ONE HONEST NUMBER', 11.5, c7C.ink, 'middle', '700'))
  // route 1 card
  p.push(therm7CRect(24, 86, 150, 88, c7C.panelB, c7C.orange, 1.8, 10))
  p.push(therm7CTxt(99, 108, 'ROUTE 1', 11.5, c7C.orange, 'middle', '700'))
  p.push(therm7CTxt(99, 126, 'ratio of scores', 10.5, c7C.ink, 'middle'))
  p.push(therm7CTxt(99, 146, '0.4 over 0.5', 12.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(99, 164, 'reads 0.8', 12, c7C.green, 'middle', '700'))
  // route 2 card
  p.push(therm7CRect(286, 86, 150, 88, c7C.panelA, c7C.amber, 1.8, 10))
  p.push(therm7CTxt(361, 108, 'ROUTE 2', 11.5, c7C.amber, 'middle', '700'))
  p.push(therm7CTxt(361, 126, 'work over exergy', 10.5, c7C.ink, 'middle'))
  p.push(therm7CTxt(361, 146, '360 over 450 kJ', 12.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(361, 164, 'reads 0.8', 12, c7C.green, 'middle', '700'))
  // center bar
  p.push(therm7CRect(199, 80, 62, 100, c7C.green, c7C.ink, 1.6, 8))
  p.push(therm7CWht(230, 134, '0.8', 16))
  p.push(therm7CTxt(230, 196, 'the honest read', 11, c7C.green, 'middle', '700'))
  p.push(therm7CArrow(178, 130, 196, 130, c7C.orange, 2.4))
  p.push(therm7CArrow(282, 130, 264, 130, c7C.amber, 2.4))
  p.push(therm7CRect(24, 214, 412, 22, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(230, 229, 'road 1 checks the score; road 2 checks the exergy — both land on 0.8', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F3 — the refrigerator census ledger
const therm7CFig3 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The refrigerator census: a 100 kW cooling load costs 36.4 kW of actual work against 9.1 kW reversibly, so 27.3 kW of work is destroyed." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 264, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 30, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 42, 'A 100 kW COOLING LOAD: COLD 275 K, ROOM 300 K', 11.5, c7C.ink, 'middle', '700'))
  // actual fridge card
  p.push(therm7CRect(24, 70, 200, 124, c7C.white, c7C.orange, 2, 10))
  p.push(therm7CTxt(124, 92, 'ACTUAL FRIDGE', 11.5, c7C.orange, 'middle', '700'))
  p.push(therm7CTxt(124, 112, 'COP 2.75', 11.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(124, 132, 'work in 36.4 kW', 12, c7C.ink, 'middle', '700'))
  p.push(therm7CRect(44, 146, 160, 30, c7C.panelB, c7C.red, 1.6, 6))
  p.push(therm7CTxt(124, 165, 'destroyed 27.3 kW', 11, c7C.red, 'middle', '700'))
  // reversible fridge card
  p.push(therm7CRect(236, 70, 200, 124, c7C.white, c7C.green, 2, 10))
  p.push(therm7CTxt(336, 92, 'REVERSIBLE FRIDGE', 11.5, c7C.green, 'middle', '700'))
  p.push(therm7CTxt(336, 112, 'COP_rev 11.0', 11.5, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(336, 132, 'work in 9.1 kW', 12, c7C.ink, 'middle', '700'))
  p.push(therm7CRect(256, 146, 160, 30, c7C.dots, c7C.tealInk, 1.6, 6))
  p.push(therm7CTxt(336, 165, 'cold exergy 9.09 kW', 10.5, c7C.tealInk, 'middle', '700'))
  // ledger band
  p.push(therm7CRect(24, 212, 412, 52, c7C.white, c7C.sep, 1.4, 8))
  p.push(therm7CTxt(230, 232, 'gap = 36.4 − 9.1 = 27.3 kW of work destroyed', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(230, 250, 'S_gen rate = 27.3 / 300 = 0.0909 kW/K', 11, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F4 — the turbine waterfall: 684.8 in, 402 work, 76.0 destroyed, 206.8 out
const therm7CFig4 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The turbine waterfall: the stream enters with 684.8 kJ per kg of exergy and exits as 402 of work, 76.0 destroyed and 206.8 still in the exhaust." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 284, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 28, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 41, 'THE TURBINE STREAM: EXERGY FALL 478.0 kJ/kg', 11.5, c7C.ink, 'middle', '700'))
  // incoming stream bar
  p.push(therm7CTxt(75, 72, 'exergy in', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CRect(40, 80, 70, 170, c7C.teal, c7C.ink, 1.4, 6))
  p.push(therm7CWht(75, 105, '684.8', 13))
  // stacked exit bar: work, destroyed, exit
  p.push(therm7CRect(180, 80, 70, 100, c7C.green, c7C.ink, 1.4, 0))
  p.push(therm7CRect(180, 180, 70, 19, c7C.red, c7C.ink, 1.4, 0))
  p.push(therm7CRect(180, 199, 70, 51, c7C.amber, c7C.ink, 1.4, 0))
  p.push(therm7CWht(215, 135, '402', 12.5))
  p.push(therm7CLine(110, 80, 180, 80, c7C.sep, 1.6, '4 4'))
  // right-hand readouts with leaders
  p.push(therm7CLine(250, 135, 262, 135, c7C.sep, 1.4))
  p.push(therm7CTxt(268, 139, 'work out 402 kJ/kg', 11, c7C.green, 'start', '700'))
  p.push(therm7CLine(250, 194, 262, 194, c7C.sep, 1.4))
  p.push(therm7CTxt(268, 198, 'destroyed 76.0 kJ/kg', 11, c7C.red, 'start', '700'))
  p.push(therm7CLine(250, 228, 262, 228, c7C.sep, 1.4))
  p.push(therm7CTxt(268, 232, 'exit stream 206.8 kJ/kg', 11, c7C.amber, 'start', '700'))
  p.push(therm7CRect(24, 266, 412, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(230, 280, 'shares of the 478.0 fall: 0.841 caught as work, 0.159 destroyed', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F5 — the honesty census bars
const therm7CFig5 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The honesty census: five devices on one scale from zero to one — engine 0.8, fridge 0.25, heat pump 0.25, turbine 0.691, and the resistance heater lowest at 0.0625, drawn in red." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 444, 284, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(24, 22, 412, 28, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(230, 41, 'THE HONESTY CENSUS: FIVE DEVICES, ONE SCALE', 11.5, c7C.ink, 'middle', '700'))
  // axes and the perfect line
  p.push(therm7CLine(40, 70, 40, 240, c7C.ink, 1.6))
  p.push(therm7CLine(40, 240, 424, 240, c7C.ink, 1.6))
  p.push(therm7CLine(40, 90, 424, 90, c7C.sep, 1.4, '4 4'))
  p.push(therm7CTxt(420, 84, 'the perfect 1.0', 10, c7C.tealInk, 'end', '700'))
  // bars
  p.push(therm7CRect(54, 120, 52, 120, c7C.green, c7C.ink, 1.4, 4))
  p.push(therm7CWht(80, 184, '0.8', 12))
  p.push(therm7CRect(134, 202, 52, 38, c7C.teal, c7C.ink, 1.4, 4))
  p.push(therm7CTxt(160, 196, '0.25', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CRect(214, 202, 52, 38, c7C.teal, c7C.ink, 1.4, 4))
  p.push(therm7CTxt(240, 196, '0.25', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CRect(294, 136, 52, 104, c7C.amber, c7C.ink, 1.4, 4))
  p.push(therm7CWht(320, 192, '0.691', 11.5))
  p.push(therm7CRect(374, 231, 52, 9, c7C.red, c7C.ink, 1.4, 4))
  p.push(therm7CTxt(400, 222, '0.0625', 10.5, c7C.red, 'middle', '700'))
  // device labels
  p.push(therm7CTxt(80, 256, 'engine', 11, c7C.ink, 'middle'))
  p.push(therm7CTxt(160, 256, 'fridge', 11, c7C.ink, 'middle'))
  p.push(therm7CTxt(240, 256, 'heat pump', 11, c7C.ink, 'middle'))
  p.push(therm7CTxt(320, 256, 'turbine', 11, c7C.ink, 'middle'))
  p.push(therm7CTxt(400, 256, 'heater', 11, c7C.ink, 'middle'))
  p.push(therm7CRect(24, 266, 412, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(230, 280, 'the heater reads 1.0 on the first law and 0.0625 here — red on purpose', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S1 — solution figure for E1.1: the 0.4 bar under its 0.5 ceiling
const therm7CS1 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solution E1.1: the engine bar at 0.4 sits below the dashed ceiling at 0.5; the dotted gap is the wasted potential and the honest read is 0.8." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 404, 204, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(20, 20, 380, 26, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(210, 38, 'E1.1: THE 0.4 BAR UNDER ITS 0.5 CEILING', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CLine(40, 170, 380, 170, c7C.ink, 1.6))
  p.push(therm7CRect(70, 110, 70, 12, c7C.dots, c7C.dots, 1.2, 0))
  p.push(therm7CRect(70, 122, 70, 48, c7C.amber, c7C.ink, 1.4, 4))
  p.push(therm7CWht(105, 150, '0.4', 12))
  p.push(therm7CLine(60, 110, 150, 110, c7C.teal, 2, '5 4'))
  p.push(therm7CTxt(105, 102, 'ceiling 0.5', 10.5, c7C.tealInk, 'middle', '700'))
  p.push(therm7CTxt(200, 124, 'actual 0.4', 11, c7C.ink, 'start', '700'))
  p.push(therm7CTxt(200, 142, 'ceiling 0.5', 11, c7C.tealInk, 'start', '700'))
  p.push(therm7CTxt(200, 162, 'read 0.4/0.5 = 0.8', 11.5, c7C.green, 'start', '700'))
  p.push(therm7CRect(20, 186, 380, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(210, 200, 'the engine keeps 0.8 of its potential; the 0.2 gap is waste', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S2 — solution figure for E3.1: the two work bills on one load
const therm7CS2 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solution E3.1: the actual work bill of 36.4 kW stands against the reversible bill of 9.1 kW; the red block of 27.3 kW between them is destroyed work." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 404, 204, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(20, 20, 380, 26, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(210, 38, 'E3.1: THE 100 kW LOAD, TWO WORK BILLS', 11, c7C.ink, 'middle', '700'))
  // actual bill
  p.push(therm7CRect(60, 60, 80, 110, c7C.orange, c7C.ink, 1.4, 4))
  p.push(therm7CWht(100, 120, '36.4 kW', 11.5))
  // reversible bill: red destroyed block over green reversible block
  p.push(therm7CRect(180, 60, 80, 82, c7C.red, c7C.ink, 1.4, 0))
  p.push(therm7CRect(180, 142, 80, 28, c7C.green, c7C.ink, 1.4, 0))
  p.push(therm7CRect(180, 60, 80, 110, 'none', c7C.ink, 1.8, 4))
  p.push(therm7CWht(220, 105, '27.3', 11.5))
  p.push(therm7CWht(220, 160, '9.1', 11.5))
  p.push(therm7CTxt(100, 184, 'actual bill', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CTxt(220, 184, 'reversible bill', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CRect(20, 192, 380, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(210, 206, 'same load, same cold: the red 27.3 kW is pure destruction', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S3 — solution figure for E3.2: actual work against the isentropic benchmark
const therm7CS3 = (): string => {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solution E3.2: the actual work bar of 402 kJ per kg against the benchmark bar of 581.4; the ratio reads 0.691 both as second-law and as isentropic efficiency." font-family="${f7C}">`)
  p.push(therm7CRect(8, 8, 404, 204, '#fffdf5', c7C.sep, 1.4, 10))
  p.push(therm7CRect(20, 20, 380, 26, c7C.panelA, c7C.amber, 1.6, 8))
  p.push(therm7CTxt(210, 38, 'E3.2: ACTUAL WORK AGAINST THE BENCHMARK', 11, c7C.ink, 'middle', '700'))
  p.push(therm7CLine(60, 170, 290, 170, c7C.ink, 1.6))
  // benchmark bar
  p.push(therm7CRect(70, 60, 80, 110, c7C.panelB, c7C.amber, 1.8, 4))
  p.push(therm7CTxt(110, 120, 'w_s 581.4', 11.5, c7C.amber, 'middle', '700'))
  // actual bar with killed band
  p.push(therm7CRect(190, 60, 80, 34, c7C.dots, c7C.dots, 1.2, 0))
  p.push(therm7CRect(190, 94, 80, 76, c7C.green, c7C.ink, 1.4, 4))
  p.push(therm7CWht(230, 136, 'w_a 402', 11.5))
  p.push(therm7CLine(150, 60, 190, 60, c7C.sep, 1.6, '4 4'))
  // right-hand reads
  p.push(therm7CTxt(290, 78, 'benchmark w_s 581.4', 10.5, c7C.amber, 'start', '700'))
  p.push(therm7CTxt(290, 102, 'actual w_a 402', 10.5, c7C.green, 'start', '700'))
  p.push(therm7CTxt(290, 126, 'ratio 0.691', 11, c7C.ink, 'start', '700'))
  p.push(therm7CTxt(290, 150, 'η_II = η_isen', 11.5, c7C.tealInk, 'start', '700'))
  p.push(therm7CRect(20, 186, 380, 20, c7C.white, c7C.sep, 1.4, 6))
  p.push(therm7CTxt(210, 200, '402/581.4 = 0.691 — adiabatic: the two efficiencies coincide', 10.5, c7C.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

export const therm7CBlocks: Lesson['blocks'] = [
  { kind: 'heading', text: 'Two Engines, One Score, Two Verdicts' },
  { kind: 'para', text: 'Two students walk out of school with the same score: 80 percent. The first took an easy test. The second took a hard one. Is the score a verdict? Not yet. A score means something only against the best that test allowed. Machines get judged the same way, and this lesson gives every device its fair test: the reversible benchmark, the best any device between the same two temperatures can ever do.' },
  { kind: 'para', text: 'Chapter 7 has already built the tools. You can price exergy destroyed and entropy generated for any device, and you can benchmark one adiabatic machine against its isentropic twin. What is missing is a single number that compares ANY device — engine, fridge, heater — against its own best possible self. That number is the second-law efficiency, the honest efficiency this chapter has been walking toward.' },
  { kind: 'para', text: 'The complaint against the old score is blunt, and it is worth hearing in full: first-law efficiencies (thermal η, COP) \u201Cmake no reference to the best possible performance and thus it may be misleading\u201D. They count what went in and what came out. They never peek at the perfect kid in the room — the reversible device that turns the same feed into the most work, or moves the same heat for the least work. Counting without a ceiling is grading without an answer key.' },
  { kind: 'callout', tone: 'definition', title: 'The second-law efficiency', text: 'The second-law efficiency $\\eta_{II}$ compares a device against its REVERSIBLE benchmark — $\\eta_{II} = \\frac{\\text{exergy recovered}}{\\text{exergy supplied}}$; first-law efficiencies (thermal η, COP) \u201Cmake no reference to the best possible performance and thus it may be misleading\u201D — they never ask what the best possible device would have done with the same feed. In five-year-old words: a score is fair only against the best score that test allowed. Second-law efficiency tells you how much of the possible you actually caught; the rest is what your device wasted.' },
  { kind: 'para', text: 'Now the two engines of F1. Both burn fuel and turn forty-ish percent of the heat into work. Engine A eats heat at 600 K and rejects at 300 K. Engine B eats heat at 840 K and rejects at the same 300 K. The scoreboard cannot tell them apart. The fair test can: B\u2019s fuel arrives hotter, and hotter heat carries more exergy per kilojoule, so B is sitting a harder test with a higher ceiling. A grade that ignores the ceiling grades nothing.' },
  { kind: 'para', text: 'Price the ceilings, then price the scores. Engine A: the reversible ceiling is $\\eta_{rev} = 1 - 300/600 = 0.5$, so $\\eta_{II} = 0.4/0.5 = 0.8$ — it caught 80 percent of its possible. Engine B: $1 - 300/840 = 0.643$, so $\\eta_{II} = 0.45/0.643 = 0.70$. Read the punchline slowly: the hotter engine should do BETTER, and instead it wastes MORE — 0.30 of a richer potential dies in its friction and its finite-rate heat transfer. First-law eyes see two healthy machines. Second-law eyes see one good one and one sloppy one.' },
  { kind: 'figure', caption: 'F1 — two engines, two ceilings: the 600 K engine keeps 0.8 of its potential, the hotter 840 K engine only 0.70', svg: therm7CFig1() },
  { kind: 'para', text: 'F1 is worth a slow look, because it is the whole lesson in one drawing. The amber and orange bars are the first-law scores — nearly equal, nearly flattering. The dashed teal lines are the reversible benchmarks, and they sit at different heights because the tests are different. The dotted gap between bar and ceiling is the wasted share. Same score, different ceilings, different verdicts — that is why the benchmark comes first and the score comes second.' },
  { kind: 'heading', text: 'The Engine\u2019s Two Routes' },
  { kind: 'para', text: 'Here is a home-first picture. Every engine is handed a lunchbox of exergy — the most work its heat could ever buy. Route 1 grades the report card: actual score over the perfect score, $\\eta_{th}$ over $\\eta_{rev}$. Route 2 weighs the lunchbox: actual work out over the exergy that was paid in. The lovely surprise is that both routes land on the same number, and the derivation below shows why — because the perfect score and the lunchbox are the same thing wearing two names.' },
  { kind: 'derivation', title: 'The ratio identity, earned twice', statement: 'A heat engine draws heat QH from a source at TH and rejects to the environment at T0. Price the exergy the engine is fed, price the reversible benchmark, and watch the two names collapse into one honest read.', steps: [
    { label: 'Price the exergy supplied', formula: 'X_{in} = Q_H\\left(1 - \\frac{T_0}{T_H}\\right)', explanation: 'Heat delivered at TH could drive a Carnot engine that would give exactly this much work before settling to T0. That potential is what the device is paid with — the full lunchbox. In five-year-old words: this is the size of the best lunch that heat could ever pack.' },
    { label: 'Price the reversible benchmark', formula: 'W_{max} = Q_H\\eta_{rev}, \\qquad \\eta_{rev} = 1 - \\frac{T_0}{T_H}', explanation: 'The best engine between the same two temperatures delivers the Carnot work. It is the same quantity as the supplied exergy, wearing a different name — the lunchbox is the lunchbox, whatever you call it.' },
    { label: 'Divide the actual by the ideal', formula: '\\eta_{II} = \\frac{W_{actual}}{W_{max}} = \\frac{W}{X_{in}}', explanation: 'Actual work over benchmark work. Every kilojoule the device failed to catch is exergy destroyed, so this ratio prices the honesty directly: caught lunch over packed lunch.' },
    { label: 'Read it as the score ratio', formula: '\\eta_{II} = \\frac{\\eta_{th}}{\\eta_{rev}}', explanation: 'Both works divide by the same QH, so the ratio of works is the ratio of efficiencies. This is the fastest form on paper, and the one exam papers love to ask for.' },
  ], result: '$\\eta_{II} = \\frac{\\eta_{th}}{\\eta_{rev}} = \\frac{W}{X_{in}}$ — one honest number, three roads to it.' },
  { kind: 'equation', latex: '\\eta_{II} \\;=\\; \\frac{\\text{exergy recovered}}{\\text{exergy supplied}} \\;=\\; \\frac{\\eta_{th}}{\\eta_{rev}} \\;=\\; \\frac{W}{X_{in}} \\tag{1}', note: 'the second-law efficiency of any heat engine: the definition, the ceiling ratio, and the exergy ledger all read the same number.' },
  { kind: 'example', title: 'The chapter-7 engine, priced both ways: η_th = 0.4 on a 600 K source with T0 = 300 K', steps: [
    'Split the two roads: route 1 divides the thermal score by the reversible ceiling; route 2 divides the actual work by the supplied exergy.',
    'Take route 1: the ceiling on a 600 K source with T0 = 300 K is 1 − 300/600 = 0.5, so route 1 reads 0.4/0.5 = 0.8.',
    'Now, route 2: the engine takes QH = 900 kJ, so W = 0.4 × 900 = 360 kJ and X_in = 900 × 0.5 = 450 kJ; route 2 reads 360/450 = 0.8.',
    'Check the match: 0.8 twice — the same number from two directions, exactly what the ratio identity promised, and F2 draws both roads into one bar.',
    'Hence, the engine keeps 0.8 of its potential; the missing 0.2 is the 90 kJ of exergy destroyed inside it, which chapter 7.2 already booked.',
  ], answer: 'η_II = 0.8 by both routes — one honest number.' },
  { kind: 'figure', caption: 'F2 — the ratio identity drawn: route 1 (0.4 over 0.5) and route 2 (360 over 450 kJ) land on the same 0.8 bar', svg: therm7CFig2() },
  { kind: 'para', text: 'Why do the roads agree? Because \u201Cexergy supplied\u201D and \u201Creversible benchmark\u201D are two names for one lunchbox: the most work the same feed could ever give. And \u201Cexergy recovered\u201D is just the work you actually got. So the definition form (recovered over supplied) and the ceiling form (η_th over η_rev) and the ledger form (W over X_in) are one sentence with three accents. Choose whichever the question hands you — numbers on a scoreboard, or a work-and-exergy bill.' },
  { kind: 'para', text: 'The two-road structure is a gift at the exam desk. If the question gives efficiencies, divide them. If it gives work and heat, build the exergy and divide that. If it gives neither, compute both from the temperatures. Every road ends at the same 0.8-style number, so a mismatch between your two routes is an alarm bell, not a coincidence — use route 2 to check route 1 and you carry your own examiner with you. F2\u2019s bar is that self-check drawn.' },
  { kind: 'terms', items: [
    { term: 'second-law efficiency', def: 'The honest efficiency: exergy recovered over exergy supplied, graded against the reversible benchmark between the same temperatures. In five-year-old words: your share of the possible.' },
    { term: 'first-law efficiency', def: 'An energy-only score — thermal η for engines, COP for reversed cycles. It counts flows, never ceilings, so \u201Cit may be misleading\u201D on its own.' },
    { term: 'reversible benchmark', def: 'The best any device between the same two temperatures can do: the Carnot ceiling for engines, COP_rev for fridges and pumps. The fair test every score is graded on.' },
    { term: 'exergy recovered', def: 'The useful effect actually delivered, priced in exergy: shaft work from an engine, the cold room\u2019s lifting demand for a fridge, warm-room demand for a pump.' },
    { term: 'exergy supplied', def: 'What the device was paid: for an engine on QH, the feed QH(1 − T0/TH); for a fridge or heat pump, the work itself.' },
    { term: 'exergy destroyed', def: 'The paid potential that died inside the device: X_dest = T0 × S_gen. Exactly the gap between the benchmark bill and the real one.' },
  ] },
  { kind: 'heading', text: 'Reversed Cycles: Refrigerators and Heat Pumps' },
  { kind: 'para', text: 'A refrigerator is a heat lifter. Heat wants to slide downhill from the warm room into the cold box, and the fridge is paid in work to push it back up — like carrying spilled marbles upstairs, one kilojoule at a time. A heat pump is the same machine pointed the other way: it hauls heat UP into the room you are warming. Both are reversed cycles, and both get graded by a COP — heat moved per unit of work paid — before the honest read prices them.' },
  { kind: 'para', text: 'The benchmark question comes first, as always. What is the best any lifter between the same two temperatures can manage? The answer is the reversible COP, and it depends only on the temperatures: $\\text{COP}_{rev} = T_L/(T_0 - T_L)$ for a fridge holding a cold space at $T_L$ in a room at $T_0$, and $\\text{COP}_{rev} = T_H/(T_H - T_0)$ for a pump warming a room at $T_H$ against the same outdoors. Then the honest read is one division: $\\eta_{II} = \\text{COP}/\\text{COP}_{rev}$. That is the whole COP reversal rule — no new machinery, just the benchmark habit pointed uphill.' },
  { kind: 'example', title: 'The refrigerator on a 100 kW load: cold space 275 K, room T0 = 300 K, actual COP 2.75', steps: [
    'Split the pricing: a reversed cycle is graded by COP over COP_rev, so first name the reversible fridge between the same temperatures.',
    'Take the benchmark: COP_rev = TL/(T0 − TL) = 275/(300 − 275) = 275/25 = 11.0 — the best lifter between 275 K and 300 K.',
    'Now, the honest read: η_II = COP/COP_rev = 2.75/11.0 = 0.25 — the real fridge catches a quarter of the possible.',
    'Check the work bills: the 100 kW load costs W = 100/2.75 = 36.4 kW as built; reversibly it would cost W_rev = 100/11.0 = 9.1 kW; the gap 36.4 − 9.1 = 27.3 kW is exergy destroyed, and F3 draws the ledger.',
    'Book the exergy both ways: the cold recovers 100 × (300/275 − 1) = 9.09 kW of exergy, the supplied exergy is the work itself, and the generation rate is S_gen = 27.3/300 = 0.0909 kW/K.',
    'Hence, one load, four agreeing views: 0.25 of the possible, 27.3 kW destroyed, 0.0909 kW/K generated — the census holds together at every angle.',
  ], answer: 'η_II = 0.25; W = 36.4 kW, W_rev = 9.1 kW, X_dest = 27.3 kW, S_gen = 0.0909 kW/K.' },
  { kind: 'para', text: 'Sit with that 0.25 for a moment, because it is a real-world verdict, not a homework one. The first law says the fridge runs fine: 36.4 kW of work for 100 kW of cooling is honest arithmetic. The second law says a quarter of the paid lunch is thrown away — 27.3 kW of work bought nothing but entropy, at a rate of 0.0909 kW/K. F3 puts the two bills side by side: the orange actual bill, the green reversible bill, and the red block between them that no accountant can recover.' },
  { kind: 'example', title: 'The heat pump warming a 320 K room against T0 = 300 K: actual COP 4.0, load 40 kW', steps: [
    'Split the direction: a heat pump pushes heat UP into the warm room, so its reversible benchmark reads COP_rev = TH/(TH − T0).',
    'Take the benchmark: COP_rev = 320/(320 − 300) = 320/20 = 16.0 — the best pump between 300 K and 320 K.',
    'Now, the honest read: η_II = 4.0/16.0 = 0.25 — the same verdict as the fridge, one division down the COP reversal rule.',
    'Check the bills: the 40 kW load costs W = 40/4.0 = 10 kW as built and W_rev = 40/16.0 = 2.5 kW reversibly, so the gap is X_dest = 10 − 2.5 = 7.5 kW.',
    'Hence, three quarters of the room\u2019s exergy demand is being destroyed by the real compressor — 7.5 kW of it every hour the pump runs.',
  ], answer: 'η_II = 0.25; W = 10 kW, W_rev = 2.5 kW, X_dest = 7.5 kW.' },
  { kind: 'callout', tone: 'warn', title: 'A COP above 1 is not a violation', text: 'A COP of 4.0, or 11.0, looks like it breaks the law — more heat moved than work paid. It does not. COP is a FIRST-law read: it counts energy moved against energy paid, and most of the moved heat was going to slide the right way anyway, downhill into the cold box or up from a warm outside. The second law prices only the UPHILL part — the exergy — and THAT is capped: every real device scores 1 or less on the second-law scale. In five-year-old words: the sled rides free downhill; you pay only for the push uphill. Counting the free ride as profit is the trap.' },
  { kind: 'para', text: 'Notice the symmetry the two examples built. A fridge holding 275 K against 300 K and a pump warming 320 K against 300 K — different machines, different directions, the same 0.25. The COP reversal rule makes them comparable, which is exactly what a first-law COP can never do: is a COP of 2.75 good? Against what? Only the reversible benchmark answers, and once it has answered, fridges, pumps and engines all speak the same honest language. That shared scale is the census of the next section.' },
  { kind: 'figure', caption: 'F3 — the refrigerator census: 36.4 kW of work buys the 100 kW load, 9.1 kW would suffice, 27.3 kW is destroyed', svg: therm7CFig3() },
  { kind: 'heading', text: 'The Adiabatic Turbine and the Happy Coincidence' },
  { kind: 'para', text: 'Now a work machine with no benchmark formula preprinted — a turbine, expanding hot gas from 1200 K and 1000 kPa down to 800 K and 100 kPa, with the environment at T0 = 300 K and P0 = 100 kPa. The tool here is flow exergy ψ: the exergy a flowing stream carries, $\\psi = (h - h_0) - T_0(s - s_0)$, read at the dead state. The stream arrives rich and leaves poorer; the fall in ψ pays for the shaft work and for whatever got destroyed inside. Name the states, price the fall, and the turbine grades itself.' },
  { kind: 'example', title: 'The adiabatic turbine: air from 1200 K, 1000 kPa to 800 K, 100 kPa, with T0 = 300 K and P0 = 100 kPa', steps: [
    'Split the pricing: the stream arrives with flow exergy ψ1 and leaves with ψ2; the fall Δψ pays the work and the destruction.',
    'Take state 1: s1 − s0 = 1.005 ln 4 − 0.287 ln 10 = 1.3932 − 0.6608 = 0.7324 kJ/(kg·K), so ψ1 = (h1 − h0) − T0(s1 − s0) = 904.5 − 219.7 = 684.8 kJ/kg.',
    'Now, state 2: s2 − s0 = 1.005 ln(8/3) = 0.9857, so ψ2 = 502.5 − 295.7 = 206.8 kJ/kg.',
    'Take the fall: Δψ = 684.8 − 206.8 = 478.0 kJ/kg; the actual work is w_a = 1.005 × (1200 − 800) = 402.0 kJ/kg; so X_dest = 478.0 − 402.0 = 76.0 kJ/kg.',
    'Check with the Gouy-Stodola ledger: the adiabatic line generates s2 − s1 = 0.9857 − 0.7324 = 0.2533 kJ/(kg·K), and 300 × 0.2533 = 76.0 kJ/kg — the two ledgers agree.',
    'Now, the benchmark: the isentropic exit is T2s = 1200/1.9307 = 621.5 K (the chapter-6 pin), so w_s = 1.005 × (1200 − 621.5) = 581.4 kJ/kg.',
    'So, η_II = 402/581.4 = 0.691 — and the isentropic efficiency is the SAME 0.691, because w_a/w_s is exactly the ratio of actual to benchmark work.',
    'Hence, for an adiabatic turbine the two efficiencies coincide; the chapter-6 compressor\u2019s η_C = 0.8 doubles as its η_II the same way, and F4 draws the waterfall.',
  ], answer: 'η_II = η_isen = 0.691; X_dest = 76.0 kJ/kg, w_s = 581.4 kJ/kg.' },
  { kind: 'para', text: 'The stream\u2019s own ledger gives a second honest ratio. Of the 478.0 kJ/kg exergy fall, 402/478 = 0.841 is recovered as work and 76/478 = 0.159 is destroyed — and the shares sum to exactly 1, as shares must. Two ratios, one device: 0.691 against the isentropic benchmark, 0.841 against the stream\u2019s own fall. Neither is wrong; each answers a different question, and F4\u2019s waterfall shows the same numbers as heights.' },
  { kind: 'callout', tone: 'insight', title: 'Two honest ratios, one device', text: 'η_II = 0.691 asks: how good was the turbine against the best adiabatic expansion to the same exhaust pressure? 0.841 asks: how much of the exergy that actually LEFT the stream was caught? The first grades the machine against its reversible twin; the second grades the whole transaction against the stream. In five-year-old words: one score against the perfect student, one score against the size of the test paper. Keep them straight and every turbine table in any paper reads cleanly.' },
  { kind: 'figure', caption: 'F4 — the turbine waterfall: the 684.8 kJ/kg stream exits as 402 of work, 76.0 destroyed and 206.8 still in the exhaust', svg: therm7CFig4() },
  { kind: 'para', text: 'The coincidence deserves its name explained. For an ADIABATIC machine — no heat transfer — the isentropic benchmark between the same inlet state and exhaust pressure IS the reversible benchmark, so w_s doubles as W_max and dividing actual work by either gives the same 0.691. The chapter-6 compressor ran adiabatically too, so its η_C = 0.8 doubles as its η_II with no new computation. The shortcut holds only while the machine stays adiabatic: cool it with a jacket, and the benchmark must be rebuilt from exergy books. F4\u2019s bottom band carries the share read; the coincidence rides in the bars themselves.' },
  { kind: 'heading', text: 'The Honesty Census' },
  { kind: 'para', text: 'Time to line up the whole class for one photo — report cards for appliances, every device graded on the same 0-to-1 scale. The last row is the famous one. A resistance heater pushes 1 kW of work into a 320 K room with T0 = 300 K. Every kilojoule of work becomes heat, so the first-law score is a flawless 1.0. A perfect score! And now let the benchmark ask its one rude question: what could that same kilowatt have bought?' },
  { kind: 'example', title: 'The resistance heater: 1 kW of work into a 320 K room with T0 = 300 K', steps: [
    'Split the scandal: compute the first-law score, then the second-law score, for the same metal box.',
    'Take the first law: every kJ of work becomes heat in the room, so the first-law efficiency is 1.0 — a perfect score!',
    'Now, the benchmark: a reversible heat pump between 300 K and 320 K runs at COP_rev = 320/20 = 16.0, delivering 16 kW of heat per kW of work.',
    'So, the honest read: η_II = 1/16 = 0.0625 — the heater catches barely six percent of what the same kW could have bought.',
    'Check the destroyed line: the missing 15 of every 16 units of potential are destroyed the instant high-grade work is burned for low-grade warmth.',
    'Hence, a perfect first-law score and a near-failing second-law score live in the same box; F5 paints the heater red on the census.',
  ], answer: 'η_II = 1/16 = 0.0625 — first-law 1.0, second-law 0.0625.' },
  { kind: 'figure', caption: 'F5 — the honesty census: five devices on the 0-to-1 second-law scale, the resistance heater lowest at 0.0625', svg: therm7CFig5() },
  { kind: 'table', caption: 'The honesty census: one device, one second-law form, one number', head: ['Device', 'Second-law form', 'This census'], rows: [
    ['Heat engine', '$\\eta_{II} = \\eta_{th}/\\eta_{rev} = W/X_{in}$', '0.8'],
    ['Refrigerator', '$\\eta_{II} = \\text{COP}/\\text{COP}_{rev}$', '0.25'],
    ['Heat pump', '$\\eta_{II} = \\text{COP}/\\text{COP}_{rev}$', '0.25'],
    ['Adiabatic turbine', '$\\eta_{II} = w_a/w_s = \\eta_{isen}$', '0.691'],
    ['Resistance heater', '$\\eta_{II} = 1/\\text{COP}_{rev}$', '0.0625'],
  ] },
  { kind: 'para', text: 'Read the census column like a doctor reads vitals. The engine at 0.8 is the class best — built over centuries, and still a fifth of its potential burns away. The turbine at 0.691 is respectable for a machine with violent gradients inside. The fridge and pump at 0.25 are the quiet scandal of every kitchen: three quarters of the paid exergy destroyed to move heat a few tens of kelvins. And the heater at 0.0625 is the floor — the machine that spends its premium fuel doing the one job a child could do better with a ladder and a reversible pump.' },
  { kind: 'callout', tone: 'exam', title: 'GATE and university papers', text: 'GATE prices \u201Cavailability and irreversibility\u201D as a named section, and the second-law efficiency is its fastest instrument. The η_II = η_th/η_rev one-liner and the adiabatic coincidence η_II = η_isen are the two quickest instrument questions on the paper — each is a single division. Expect exam-style items asking for a COP ratio, a heater\u2019s 1/16, or the turbine\u2019s 0.691, all answerable inside a minute once the benchmark is named first.' },
  { kind: 'list', marker: 'roman', items: [
    'Name the benchmark first: no score means anything until the reversible best between the SAME temperatures is on the table.',
    'Price exergy recovered over exergy supplied: the definition form works on every device that has a feed to price.',
    'Grade reversed cycles by COP ratios: η_II = COP/COP_rev, with COP_rev = TL/(T0 − TL) for fridges and TH/(TH − T0) for heat pumps.',
    'Trust the adiabatic coincidence: for turbines and compressors with no heat transfer, η_II = η_isen — one benchmark, one number.',
  ] },
  { kind: 'para', text: 'Carry those four rules in the pocket and no second-law question can ambush you. The rules are ordered on purpose: benchmark before ratio, ratio before shortcut. Skipping straight to a number — the way the first-law census does — is exactly the trap this lesson exists to disarm. In five-year-old words: ask what perfect would have done, THEN grade the real one.' },
  { kind: 'heading', text: 'What the Number Is For' },
  { kind: 'callout', tone: 'theorem', title: 'The 0-to-1 scale and the design budget', text: 'Every real device sits between 0 and 1 on the second-law scale: 0 means nothing of the supplied exergy was recovered, 1 means the device matched its reversible benchmark. The distance from 1 is exactly the destroyed-exergy share — 1 − η_II of what was paid. So the design question \u201Cwhere shall I spend my improvement budget?\u201D is answered by the biggest X_dest, not the biggest first-law gap. In five-year-old words: the ruler shows how far the toy is from perfect, and the far side is where the fixing money goes.' },
  { kind: 'para', text: 'That inversion is the lesson\u2019s parting gift. A first-law audit ranks devices by energy arithmetic, and the resistance heater tops that league with its flawless 1.0 — while quietly destroying fifteen sixteenths of everything it is paid. The second-law census inverts the ranking: the heater sinks to 0.0625, the fridge and pump\u2019s 0.25 leap out as the real repair targets, and the engine\u2019s 0.8 earns its bragging rights. Same machines, same numbers, honest seats.' },
  { kind: 'para', text: 'The bookkeeping closes without residue, as it should. What the device recovered, plus what it destroyed, equals what it was paid: recovered + X_dest = X_supplied. Divide both sides by the supply and you get η_II + (destroyed share) = 1 — the census\u2019s arithmetic skeleton, the same sentence the turbine waterfall told in bars. Nothing escapes the ledger; the second law only decides where the missing share went.' },
  { kind: 'terms', items: [
    { term: 'COP reversal', def: 'Grading reversed cycles by ratio: η_II = COP/COP_rev, with COP_rev = TL/(T0 − TL) for refrigerators and TH/(TH − T0) for heat pumps.' },
    { term: 'isentropic benchmark', def: 'For an adiabatic machine, the isentropic exit defines the reversible best; its work w_s doubles as W_max, so η_II and η_isen coincide.' },
    { term: 'flow exergy ψ', def: 'The exergy a flowing stream carries: ψ = (h − h0) − T0(s − s0). Its fall across a device pays the work and the destruction.' },
    { term: 'Gouy-Stodola ledger', def: 'The pricing rule for destruction: X_dest = T0 × S_gen. The turbine\u2019s 0.2533 kJ/(kg·K) at 300 K reads 76.0 kJ/kg.' },
    { term: 'honesty census', def: 'The chapter\u2019s one-scale table: engine 0.8, fridge 0.25, heat pump 0.25, turbine 0.691, heater 0.0625 — each read against its own reversible best.' },
    { term: 'the honest efficiency', def: 'Nickname for η_II: the score that asks the ceiling before it grades, so a perfect first-law number can still fail the fair test.' },
  ] },
  { kind: 'para', text: 'One last pocket habit, then the drills. Before trusting any efficiency number, ask two questions: what was the benchmark, and what fraction of the supply came home? If the first question has no answer, the number is decoration — a first-law read wearing a crown it never earned. If the second has one, you hold η_II, you hold the destroyed share, and you know exactly where the improvement money should go. That is the whole honest efficiency, in two questions.' },
  { kind: 'formula', name: 'Second-law efficiency (the definition)', latex: '\\eta_{II} = \\frac{\\text{exergy recovered}}{\\text{exergy supplied}}', note: 'the definition against the reversible benchmark: what the device caught of what it was paid.' },
  { kind: 'formula', name: 'The heat-engine identity', latex: '\\eta_{II} = \\frac{\\eta_{th}}{\\eta_{rev}} = \\frac{W}{X_{in}}', note: 'one number, three roads: the ceiling ratio, the work ratio, the exergy ratio.' },
  { kind: 'formula', name: 'Reversed cycles (COP reversal)', latex: '\\eta_{II} = \\frac{\\text{COP}}{\\text{COP}_{rev}}', note: 'refrigerator COP_rev = TL/(T0 − TL); heat pump COP_rev = TH/(TH − T0).' },
  { kind: 'formula', name: 'The adiabatic coincidence', latex: '\\eta_{II,adiabatic} = \\eta_{isen}', note: 'for turbines and compressors with no heat transfer, the isentropic benchmark IS the reversible benchmark.' },
  { kind: 'quiz', title: 'Six-minute self-check', items: [
    { q: 'The second-law efficiency of a device compares:', options: ['the heat it takes in against the heat it rejects', 'its work output against its fuel cost', 'its first-law efficiency against a rival device of the same size', 'its COP against its thermal efficiency', 'its performance against the reversible benchmark between the same reservoirs'], answer: 4, explain: 'η_II is exergy recovered over exergy supplied — performance graded against the best possible device between the SAME two temperatures. Options 0 and 1 are first-law energy counts that never consult a ceiling; option 2 ranks rivals instead of ideals; option 3 divides two unrelated first-law ratios. Only the benchmark question is the second-law one.' },
    { q: 'An engine runs at η_th = 0.4 on a 600 K source with T0 = 300 K. Its second-law efficiency reads:', options: ['0.4', '0.5', '0.8', '0.643', '1.2'], answer: 2, explain: 'The reversible ceiling is 1 − 300/600 = 0.5, so η_II = 0.4/0.5 = 0.8: the engine caught 80 percent of its potential. Option 0 just restates the first-law score; option 1 is the ceiling itself, not the score against it; 0.643 belongs to an 840 K source; 1.2 would claim performance beyond the benchmark, which no real device reaches.' },
    { q: 'A refrigerator runs at COP 2.75 while the reversible COP between its temperatures is 11.0. Its η_II reads:', options: ['11.0/2.75', '2.75 − 11.0', '2.75/11.0 = 0.25', '2.75 × 11.0', '1.0 — the cold is kept cold'], answer: 2, explain: 'Reversed cycles grade by COP over COP_rev: 2.75/11.0 = 0.25, a quarter of the possible. Option 0 inverts the ratio (the score would exceed 1); option 1 subtracts ratios that must be divided; option 3 multiplies unrelated scales; option 4 confuses an energy balance with honesty — the cold IS kept cold while three quarters of the paid exergy is destroyed.' },
    { q: 'A resistance heater turns 1 kW of work into 1 kW of heat in a 320 K room with T0 = 300 K. Why does its first-law score of 1.0 mislead?', options: ['because the heat leaks out again overnight', 'because a reversible heat pump would have delivered 16 kW of heat from that same 1 kW, so the honest read is 1/16 = 0.0625', 'because first-law scores are always lower than second-law scores', 'because the heater\u2019s COP exceeds the second-law cap of 1', 'because resistance heat cannot warm a room above 320 K'], answer: 1, explain: 'The heater burns high-grade work for low-grade warmth: the same kilowatt driving a reversible heat pump would buy COP_rev = 320/20 = 16 kW of heat, so η_II = 1/16 = 0.0625. Option 0 misreads storage as efficiency; option 2 is backwards — first-law scores can sit ABOVE second-law ones (that is the trap); option 3 confuses the legal COP cap with the second-law cap; option 4 invents a temperature limit that no law states.' },
    { q: 'For an adiabatic turbine, which pair of efficiencies coincide?', options: ['the isentropic efficiency and the second-law efficiency', 'the thermal efficiency and the COP', 'the first-law and the second-law efficiency', 'the mechanical and the volumetric efficiency', 'none — every pair of efficiencies differs'], answer: 0, explain: 'With no heat transfer the isentropic benchmark work w_s IS the reversible maximum, so η_II = w_a/w_s = η_isen — the lesson\u2019s turbine reads 0.691 both ways. Options 1 and 2 pair efficiencies from opposite families; option 4 denies the coincidence that the 402/581.4 witness proves; option 5 names ratios from other machines entirely.' },
  ] },
  { kind: 'exercises', title: 'Graded exercises', sets: [
    { level: 'L1', questions: [
      { q: 'An engine takes heat at 600 K and rejects at 300 K, running at η_th = 0.4. Compute its η_II, and picture the bar against its ceiling.', solution: [
        'Split the read: the second-law efficiency divides the actual score by the reversible ceiling between the same temperatures.',
        'Take the ceiling: η_rev = 1 − 300/600 = 0.5.',
        'Now, the ratio: η_II = η_th/η_rev = 0.4/0.5 = 0.8.',
        'Check the second road: work over exergy gives the same 0.8 (360 over 450 on a 900 kJ intake) — S1 draws the 0.4 bar under its 0.5 ceiling.',
        'Hence, η_II = 0.8: the engine keeps 0.8 of its potential and destroys 0.2 of it.',
      ], answer: 'η_II = 0.8', figures: [{ caption: 'S1 — E1.1 drawn: the 0.4 bar sits below its 0.5 ceiling; the honest read is 0.8', svg: therm7CS1() }] },
      { q: 'A fridge keeps a 275 K cold space in a 300 K room at COP 2.75. Exam-style one-liner: price its second-law efficiency.', solution: [
        'Split the rule: reversed cycles grade by COP over COP_rev.',
        'Take the benchmark: COP_rev = TL/(T0 − TL) = 275/(300 − 275) = 11.0.',
        'Now, the ratio: η_II = 2.75/11.0 = 0.25.',
        'Check the scale: 0.25 means the real fridge pays four times the reversible work bill — 36.4 kW against 9.1 kW on a 100 kW load.',
        'Hence, η_II = 0.25.',
      ], answer: 'η_II = 0.25' },
    ] },
    { level: 'L2', questions: [
      { q: 'A heat pump holds a 320 K room against a 300 K outdoors at COP 4.0. Exam-style: read its η_II and give the verdict on its compressor.', solution: [
        'Split the rule: heat pumps use the same COP reversal, with COP_rev = TH/(TH − T0).',
        'Take the benchmark: COP_rev = 320/(320 − 300) = 320/20 = 16.0.',
        'Now, the ratio: η_II = 4.0/16.0 = 0.25.',
        'Check the verdict: a quarter of the possible — three quarters of the paid exergy dies in the real compressor.',
        'Hence, η_II = 0.25.',
      ], answer: 'η_II = 0.25' },
      { q: 'The resistance heater of the census: 1 kW of work heats a 320 K room with T0 = 300 K. Compute its η_II and say what the first-law 1.0 hides.', solution: [
        'Split the scandal: the first-law 1.0 counts energy; the second law counts exergy against the reversible best.',
        'Take the benchmark: a reversible heat pump between 300 K and 320 K delivers COP_rev = 320/20 = 16 kW of heat per kW of work.',
        'Now, the ratio: η_II = 1/16 = 0.0625.',
        'Check what 1.0 hides: the heater never asks its work to lift heat uphill first — 15 of every 16 units of potential are destroyed on contact.',
        'Hence, η_II = 0.0625: a perfect first-law score over the worst census number.',
      ], answer: 'η_II = 1/16 = 0.0625' },
      { q: 'A fridge carries a 100 kW cooling load at COP 2.75. What work does it draw?', solution: [
        'Split the read: COP equals load over work, so W equals load divided by COP.',
        'Take the numbers: W = 100/2.75 = 36.4 kW.',
        'Check the benchmark bill: reversibly the same load would cost 100/11.0 = 9.1 kW.',
        'Hence, W = 36.4 kW — about four times the reversible bill.',
      ], answer: 'W = 36.4 kW' },
    ] },
    { level: 'L3', questions: [
      { q: 'Run the same 100 kW load reversibly and price the destruction: find W_rev, X_dest, and the ledger that ties them.', solution: [
        'Split the ledger: destruction is the gap between the actual work bill and the reversible one.',
        'Take the reversible bill: W_rev = 100/11.0 = 9.1 kW.',
        'Now, the actual bill: 36.4 kW from the previous exercise.',
        'So, X_dest = 36.4 − 9.1 = 27.3 kW of exergy destroyed for as long as the real fridge runs.',
        'Check the shares: the cold recovers 9.09 kW of exergy, so the destroyed 27.3 sits against the reversible 9.1 — S2 shades the red gap.',
        'Hence, W_rev = 9.1 kW and X_dest = 27.3 kW.',
      ], answer: 'W_rev = 9.1 kW, X_dest = 27.3 kW', figures: [{ caption: 'S2 — E3.1 drawn: 36.4 kW actual against 9.1 kW reversible; the red 27.3 kW block is destruction', svg: therm7CS2() }] },
      { q: 'The adiabatic turbine of the lesson: w_a = 402 kJ/kg against the isentropic benchmark w_s = 581.4 kJ/kg. Price η_II and confirm the coincidence.', solution: [
        'Split the two names: the second-law ratio divides actual work by the reversible benchmark; the isentropic efficiency divides it by w_s.',
        'Take the adiabatic claim: with no heat transfer the isentropic expansion IS the reversible benchmark, so w_s doubles as W_max.',
        'Now, the ratio: η_II = 402/581.4 = 0.691.',
        'So, the isentropic efficiency reads 402/581.4 = 0.691 too — the two names coincide, and S3 draws the bar pair.',
        'Hence, η_II = η_isen = 0.691.',
      ], answer: 'η_II = η_isen = 0.691', figures: [{ caption: 'S3 — E3.2 drawn: 402 of actual work against the 581.4 benchmark; the ratio reads 0.691', svg: therm7CS3() }] },
      { q: 'The chapter-6 compressor ran adiabatically at η_C = 0.8. Exam-style: state its η_II and justify the shortcut.', solution: [
        'Split the claim: for an adiabatic compressor the isentropic work IS the reversible benchmark between the same states.',
        'Take the identity: η_II compares actual work to the reversible minimum, and on the adiabatic line that minimum is exactly the isentropic work.',
        'So, η_II = η_C = 0.8 — the coincidence holds for the compression direction too.',
        'Check the boundary: the shortcut needs the adiabatic condition; with jacket cooling the benchmark must be rebuilt from exergy books.',
        'Hence, η_II = 0.8, no new computation needed.',
      ], answer: 'η_II = η_C = 0.8 (adiabatic)' },
    ] },
    { level: 'L4', questions: [
      { q: 'Read the turbine stream\u2019s own ledger: of the 478.0 kJ/kg exergy fall, how much is recovered as work and how much is destroyed? Do the shares sum to 1?', solution: [
        'Split the fall: Δψ = 684.8 − 206.8 = 478.0 kJ/kg leaves the stream.',
        'Take the recovered share: w_a/Δψ = 402/478 = 0.841.',
        'Now, the destroyed share: X_dest/Δψ = 76/478 = 0.159.',
        'Check the sum: 0.841 + 0.159 = 1 exactly — every kJ of the fall is either caught or killed.',
        'Hence, 0.841 recovered, 0.159 destroyed, and the shares sum to 1.',
      ], answer: '0.841 recovered, 0.159 destroyed — sum 1' },
      { q: 'Exam-style: the heat pump carries a 40 kW load at COP 4.0 with COP_rev 16.0. Price W, W_rev and X_dest.', solution: [
        'Split the bills: the actual work, the reversible work, and the gap between them.',
        'Take the actual bill: W = 40/4.0 = 10 kW.',
        'Now, the reversible bill: W_rev = 40/16.0 = 2.5 kW.',
        'So, X_dest = 10 − 2.5 = 7.5 kW of exergy destroyed.',
        'Hence, W = 10 kW, W_rev = 2.5 kW, X_dest = 7.5 kW.',
      ], answer: 'W = 10 kW, W_rev = 2.5 kW, X_dest = 7.5 kW' },
      { q: 'For the census fridge, compute the entropy generation rate and confirm it prices the 27.3 kW of destruction.', solution: [
        'Split the route: the Gouy-Stodola ledger prices destruction as X_dest = T0 × S_gen at the 300 K environment.',
        'Take the rate: S_gen = X_dest/T0 = 27.3/300 = 0.0909 kW/K.',
        'Now, the cross-check: the fridge\u2019s own entropy audit on the cold side gives the same generation, since the room absorbs the match.',
        'Check the pricing: 300 × 0.0909 = 27.27 ≈ 27.3 kW — the ledger closes.',
        'Hence, S_gen = 0.0909 kW/K, pricing X_dest = 27.3 kW.',
      ], answer: 'S_gen = 0.0909 kW/K (X_dest = 27.3 kW)' },
    ] },
    { level: 'L5', questions: [
      { q: 'Engine A: source 600 K, η_th 0.40, η_II 0.80. Engine B: source 840 K, η_th 0.45, η_II 0.70. Which engine wastes more of its potential, and why does the first law hide it?', solution: [
        'Split the scores: the first law says B is better (0.45 over 0.40); the second law suspects the opposite.',
        'Take the ceilings: A\u2019s is 1 − 300/600 = 0.5; B\u2019s is 1 − 300/840 = 0.643.',
        'Now, the honest reads: 0.40/0.5 = 0.80 for A and 0.45/0.643 = 0.70 for B — the lesson\u2019s pinned pair.',
        'So, B wastes 0.30 of its richer potential against A\u2019s 0.20: the hotter feed made B\u2019s test harder, and B flunked more of it.',
        'Hence, the hotter source\u2019s engine wastes more of its potential; the first-law gap alone never shows it.',
      ], answer: 'engine B wastes more (0.30 against 0.20)' },
      { q: 'Exam-style: to what COP must the census fridge be improved, at the same temperatures, for η_II = 0.5?', solution: [
        'Split the rule: η_II = COP/COP_rev with COP_rev fixed by the temperatures alone.',
        'Take the benchmark: COP_rev = 11.0 at 275 K against 300 K.',
        'Now, solve: COP = η_II × COP_rev = 0.5 × 11.0 = 5.5.',
        'Check the doubling: from 2.75 to 5.5 exactly doubles the score, and the destroyed share falls from 0.75 to 0.5.',
        'Hence, the fridge needs COP = 5.5.',
      ], answer: 'COP = 5.5' },
    ] },
    { level: 'L6', questions: [
      { q: 'Prove for the adiabatic turbine that η_II = η_isen, then verify the proof on the 402/581.4 witness.', solution: [
        'Split the definitions: η_II = W/X_in against the reversible benchmark; η_isen = w_a/w_s against the isentropic benchmark.',
        'Take the adiabatic claim: with q = 0 the reversible path between the inlet state and the exhaust pressure is exactly the isentropic expansion, so X_in = w_s per kilogram.',
        'Now, the collapse: η_II = w_a/w_s = η_isen — the two definitions are one sentence apart.',
        'Check the witness: 402/581.4 = 0.691 computed both ways, the lesson\u2019s pinned number.',
        'Hence, proven: η_II = η_isen for the adiabatic turbine, witnessed at 0.691.',
      ], answer: 'η_II = η_isen = 0.691 (proven and witnessed)' },
      { q: 'The honesty essay: set the heater\u2019s first-law 1.0 against its η_II = 0.0625, and write what the second-law census adds to a design review.', solution: [
        'Split the essay: a design review must rank where improvement money goes; first-law scores rank nothing.',
        'Take the census: engine 0.8, fridge 0.25, heat pump 0.25, turbine 0.691, heater 0.0625 — the heater sits last despite its perfect first-law score.',
        'Now, the mechanism: η_II = exergy recovered over exergy supplied, so 1 − η_II is the destroyed share — the exact bill improvement could reclaim.',
        'So, the budget goes to the biggest X_dest, not the biggest first-law gap: the heater\u2019s 15/16 destroyed share outranks every other defect on the sheet.',
        'Hence, the census converts efficiency talk into a ranked repair list — that is what the second law adds.',
      ], answer: 'the census ranks devices by destroyed-exergy share: 1 − η_II is the repairable bill' },
    ] },
  ] },
  // seat-C continuation marker
]

export const lessonTherm7C: Lesson = { id: 'therm-second-law-efficiency', number: '7.3', title: 'Second-Law Efficiency', concepts: ['second-law efficiency', 'first-law efficiency', 'reversible benchmark', 'exergy recovered', 'exergy supplied', 'COP reversal', 'the honest efficiency'], objectives: ['say why first-law efficiency alone can mislead', 'define second-law efficiency as exergy recovered over exergy supplied', 'compute η_II of a heat engine both ways: η_th/η_rev and W/X_in', 'compute the second-law efficiency of refrigerators and heat pumps from COP ratios', 'price the adiabatic turbine\u2019s η_II and prove it equals the isentropic efficiency', 'read the resistance heater\u2019s honesty census'], prerequisites: ['therm-exergy-destroyed-entropy-generated', 'therm-isentropic-processes-efficiency'], sources: ['thermo-ch07-ground'], blocks: therm7CBlocks }
