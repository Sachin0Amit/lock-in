import type { Lesson } from '../../../src/data/library/types'

/**
 * Thermodynamics — chapter 7 "Exergy and Irreversibility" (EXAM-GAP LANE RUN
 * 63). Seat B owns lesson 7.2 'Exergy Destroyed and Entropy Generated' only
 * (orchestrator-direct-written per the empty-death ladder after the swarm's
 * two waves returned the seat empty with nothing staged — the run-56/57/58/
 * 61/62 precedent).
 *
 * VERIFY-FIRST LAW: docs/research/thermodynamics-ch07-wip/pin_check_thermo7.py
 * (111/111 GREEN pre-prose) governs every pinned number below; the seat engine
 * v-therm7B.ts re-asserts them over the rendered blocks.
 *
 * PALETTE LAW (seat B): warm census only — greens #16a34a/#166534/#65a30d,
 * teals #0d9488/#0f766e, amber #d97706, orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separator #fcd34d, faint dots #5eead4, white,
 * paper tint #fffdf5. NO blue, NO indigo, NO retired set. Strokes >= 1.2px.
 * Every <text> carries the white paint-order halo, except plain-white
 * in-bar value labels on solid saturated fills. SVG text is PLAIN (no math
 * delimiters, no carets, no markdown); minus is U+2212. Helpers carry the
 * seat-B prefix (c7B, f7B, r7B, therm7B*) so the assembler keeps them beside
 * the other seats without collision.
 *
 * SUPERSCRIPT LAW: powers live in KaTeX inside the math delimiters in prose
 * and in latex fields; plain text (SVG, table cells, headings) uses words or
 * Unicode — never a caret character.
 */

const c7B = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f7B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r7B = (n: number) => Math.round(n * 100) / 100

const therm7BTxt = (x: number, y: number, s: string, size = 12.5, color: string = c7B.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r7B(x)}" y="${r7B(y)}" font-family="${f7B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

// plain-white in-bar value label: sits on a solid saturated fill, no halo by the audit rule
const therm7BWht = (x: number, y: number, s: string, size = 12.5, anchor = 'middle', weight = '700') =>
  `<text x="${r7B(x)}" y="${r7B(y)}" font-family="${f7B}" font-size="${size}" fill="#ffffff" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm7BLine = (x1: number, y1: number, x2: number, y2: number, color: string = c7B.ink, w = 2.4, dash?: string) =>
  `<line x1="${r7B(x1)}" y1="${r7B(y1)}" x2="${r7B(x2)}" y2="${r7B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7BRect = (x: number, y: number, w: number, h: number, fill: string = c7B.white, stroke: string = c7B.ink, sw = 1.6, rad = 0, dash?: string) =>
  `<rect x="${r7B(x)}" y="${r7B(y)}" width="${r7B(w)}" height="${r7B(h)}" rx="${r7B(rad)}" ry="${r7B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm7BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c7B.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.4
  const py = ux * 4.4
  return therm7BLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r7B(x2)},${r7B(y2)} ${r7B(bx + px)},${r7B(by + py)} ${r7B(bx - px)},${r7B(by - py)}" fill="${color}"/>`
}

const therm7BBadge = (x: number, y: number, w: number, h: number, fill: string, stroke: string, label: string, labelColor: string) =>
  therm7BRect(x, y, w, h, fill, stroke, 1.4, 6) +
  therm7BTxt(x + w / 2, y + h / 2 + 4, label, 11.5, labelColor, 'middle', '700')

// F1 — the engine exergy ledger: 450 in, 360 work, 90 destroyed; the 540 rejection worth 0
function therm7BFig1(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The engine exergy ledger: 450 kilojoules of exergy arrive from the hot reservoir, 360 leave as work, the 540 kilojoule rejection at the dead-state floor carries zero exergy, and the 90 kilojoule gap is destroyed." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 244, '#fffdf5', c7B.sep, 1.4, 10))
  // hot reservoir band
  p.push(therm7BRect(60, 40, 160, 34, c7B.panelB, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(140, 62, 'hot reservoir: 600 K', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BArrow(140, 78, 140, 108, c7B.orange, 2.6))
  p.push(therm7BTxt(168, 98, 'exergy in 450', 11, c7B.orange, 'middle', '700'))
  // engine box
  p.push(therm7BRect(80, 112, 120, 46, c7B.white, c7B.ink, 2, 8))
  p.push(therm7BTxt(140, 140, 'the real engine', 11, c7B.ink, 'middle', '700'))
  // work out
  p.push(therm7BArrow(200, 122, 300, 122, c7B.green, 2.8))
  p.push(therm7BTxt(340, 126, 'work 360', 11.5, c7B.green, 'middle', '700'))
  // rejection at dead floor
  p.push(therm7BArrow(140, 162, 140, 192, c7B.teal, 2.6))
  p.push(therm7BRect(60, 196, 160, 30, c7B.panelA, c7B.teal, 1.8, 6))
  p.push(therm7BTxt(140, 216, '540 kJ at 300 K = the floor', 10.5, c7B.tealInk, 'middle', '700'))
  p.push(therm7BTxt(140, 231, 'carries ZERO exergy', 10.5, c7B.red, 'middle', '700'))
  // destroyed block
  p.push(therm7BRect(280, 160, 130, 44, c7B.panelA, c7B.red, 2, 8))
  p.push(therm7BTxt(345, 188, 'destroyed 90', 12, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 246, 'F1: 450 in − 360 out = 90 burned inside the engine', 11, c7B.ink, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F2 — the two routes bar: ledger 90 vs Gouy-Stodola 300 x 0.3 = 90
function therm7BFig2(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two routes to one number: the exergy ledger reads 90 kilojoules and the Gouy-Stodola route reads 300 kelvin times 0.3 kilojoules per kelvin, also 90." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 184, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BTxt(230, 34, 'two routes, one number', 12.5, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(70, 56, 140, 46, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(140, 84, '90 kJ', 14))
  p.push(therm7BTxt(140, 118, 'route 1: the ledger', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(140, 132, '450 − 360 − 0', 10.5, c7B.tealInk, 'middle'))
  p.push(therm7BRect(250, 56, 140, 46, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(320, 84, '90 kJ', 14))
  p.push(therm7BTxt(320, 118, 'route 2: Gouy-Stodola', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(320, 132, '300 K × 0.3 kJ/K', 10.5, c7B.tealInk, 'middle'))
  p.push(therm7BTxt(230, 162, 'F2: two independent books close on the same 90 kJ — the theorem proven twice', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F3 — the direct-contact exergy fall: 600 in, 300 out, 300 destroyed
function therm7BFig3(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The direct-contact transfer: 1200 kilojoules fall from a 600 kelvin body to a 400 kelvin body; the exergy falls from 600 to 300 kilojoules and the lost 300 is destroyed." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 204, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BRect(60, 40, 150, 40, c7B.panelB, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(135, 64, 'hot body: 600 K', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BArrow(135, 84, 135, 116, c7B.orange, 2.6))
  p.push(therm7BTxt(180, 104, '1200 kJ falls', 11, c7B.orange, 'middle', '700'))
  p.push(therm7BRect(60, 120, 150, 40, c7B.panelA, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(135, 144, 'warm body: 400 K', 11, c7B.ink, 'middle', '700'))
  // exergy ledger right
  p.push(therm7BRect(280, 44, 60, 56, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(310, 78, '600', 12.5))
  p.push(therm7BArrow(310, 104, 310, 130, c7B.ink, 2.2))
  p.push(therm7BRect(280, 134, 60, 40, c7B.panelB, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(310, 158, '300', 12, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(280, 182, 60, 22, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(310, 197, '300 lost', 10.5, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 236, 'F3: the exergy ledger of the fall — in 600, out 300, destroyed 300', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F4 — the throttle and free-expansion destruction bars: 138.6 and 59.7 kJ/kg
function therm7BFig4(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two device bars on the same axis: the adiabatic throttle destroys 138.6 kilojoules per kilogram and the free expansion destroys 59.7, both pure losses with zero work gained." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 194, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BLine(70, 160, 420, 160, c7B.ink, 2))
  p.push(therm7BTxt(60, 164, '0', 11, c7B.ink, 'middle'))
  p.push(therm7BRect(110, 46, 90, 114, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(155, 40, '138.6', 12.5, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(155, 178, 'the throttle', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(260, 110, 90, 50, c7B.panelB, c7B.orange, 2, 6))
  p.push(therm7BTxt(305, 104, '59.7', 12.5, c7B.orange, 'middle', '700'))
  p.push(therm7BTxt(305, 178, 'free expansion', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(230, 30, 'pure losses per kilogram of air (kJ/kg)', 11.5, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(230, 246, 'F4: destruction with nothing to show for it — no work, no benefit', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// F5 — the universe ledger: energy conserved, exergy falls by the destruction
function therm7BFig5(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The universe ledger as two columns: the energy column stays balanced at every line, while the exergy column falls by exactly the 90 kilojoules the engine destroyed." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 204, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BTxt(140, 34, 'the energy book', 12, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(340, 34, 'the exergy book', 12, c7B.ink, 'middle', '700'))
  p.push(therm7BLine(70, 44, 210, 44, c7B.sep, 1.6))
  p.push(therm7BLine(270, 44, 410, 44, c7B.sep, 1.6))
  const rows = [
    { y: 66, e: '900 in, 900 out ✓', x: '450 in, 360 out' },
    { y: 96, e: 'balanced, always', x: '90 destroyed inside' },
    { y: 126, e: 'no line moves', x: 'universe −90' },
  ]
  for (const row of rows) {
    p.push(therm7BTxt(140, row.y, row.e, 11, c7B.green, 'middle', '600'))
    p.push(therm7BTxt(340, row.y, row.x, 11, row.y === 96 ? c7B.red : c7B.ink, 'middle', '600'))
  }
  p.push(therm7BRect(270, 144, 140, 30, c7B.panelA, c7B.red, 1.8, 6))
  p.push(therm7BTxt(340, 164, 'ΔX_universe = −90 kJ', 11, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 196, 'F5: energy is conserved; exergy is consumed — the two books never lie', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S1 — E1.2 solution figure: the engine ledger 450/360/90
function therm7BS1(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E1.2 drawn: the engine takes 450 kilojoules of exergy in, pays out 360 as work, and burns 90 inside." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 194, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BRect(60, 44, 130, 44, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(125, 72, 'in 450', 13))
  p.push(therm7BArrow(200, 66, 260, 66, c7B.ink, 2.2))
  p.push(therm7BRect(270, 44, 120, 44, c7B.panelB, c7B.green, 1.8, 6))
  p.push(therm7BTxt(330, 72, 'work 360', 12, c7B.green, 'middle', '700'))
  p.push(therm7BArrow(330, 92, 330, 118, c7B.ink, 2.2))
  p.push(therm7BRect(270, 122, 120, 40, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(330, 148, 'burned 90', 12, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 186, 'S1: the ledger closes — 450 = 360 + 90, nothing else escapes', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S2 — E2.1 solution figure: the contact fall 600/300/300
function therm7BS2(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E2.1 drawn: exergy of 600 kilojoules enters the fall, 300 survives in the warm body, 300 is destroyed at the contact." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 194, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BRect(70, 44, 140, 40, c7B.green, c7B.ink, 1.8, 6))
  p.push(therm7BWht(140, 70, 'in 600', 13))
  p.push(therm7BArrow(220, 64, 260, 64, c7B.ink, 2.2))
  p.push(therm7BRect(270, 44, 130, 40, c7B.panelB, c7B.amber, 1.8, 6))
  p.push(therm7BTxt(335, 70, 'out 300 (at 400 K)', 11.5, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(270, 100, 130, 40, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(335, 126, 'destroyed 300', 12, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(230, 186, 'S2: 600 − 300 = 300 — the contact burns its own exergy, both routes agree', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

// S3 — E3.1 solution figure: the throttle/free-expansion bars with the GS read
function therm7BS3(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exercise E3.1 drawn: the throttle destroys 138.6 kilojoules per kilogram, the free expansion 59.7, each read two ways and agreeing." font-family="${f7B}">`)
  p.push(therm7BRect(8, 8, 444, 204, '#fffdf5', c7B.sep, 1.4, 10))
  p.push(therm7BLine(70, 170, 420, 170, c7B.ink, 2))
  p.push(therm7BRect(110, 52, 90, 118, c7B.panelA, c7B.red, 2, 6))
  p.push(therm7BTxt(155, 46, '138.6', 12.5, c7B.red, 'middle', '700'))
  p.push(therm7BTxt(155, 188, 'throttle', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BRect(260, 116, 90, 54, c7B.panelB, c7B.orange, 2, 6))
  p.push(therm7BTxt(305, 110, '59.7', 12.5, c7B.orange, 'middle', '700'))
  p.push(therm7BTxt(305, 188, 'free expansion', 11, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(230, 30, 'the GS read: 300 K × S_gen', 11.5, c7B.ink, 'middle', '700'))
  p.push(therm7BTxt(230, 210, 'S3: 300 × 0.4619 = 138.6 and 300 × 0.1989 = 59.7 — pure losses, both', 11, c7B.tealInk, 'middle', '700'))
  p.push('</svg>')
  return p.join('')
}

export const therm7BBlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'A wave rolls over a sandcastle. The sand is all still there — every grain accounted for. The castle is not. Energy plays the same cruel game. Chapter 7.1 priced the castle: the work potential waiting in a system or a heat bundle. This lesson is about the wave. The wave is quick and the castle took years — that ratio is the whole tragedy of irreversibility, and the lesson prices it in kilojoules.' },
  { kind: 'para', text: 'Every real process knocks down part of the castle. The energy books stay perfectly balanced — they always do. But the exergy books shrink, and the shrinkage has an exact price. That price is the subject here: exergy destroyed, the lost work, the fee that irreversibility charges on everything that actually happens. The fee is not a percentage guess — it is an exact bill, computed from the receipt chapter 6 taught you to write, at an exchange rate this lesson fixes once and forever.' },
  { kind: 'para', text: 'Here is the shape of the whole lesson before any formula. First the theorem: the receipt times the floor. Then the witness: the engine you already know, priced twice. Then the census: four devices and their fines. Then the couriers and the balance. Then the universe\u2019s book. Five stops, one straight line — and every stop hands you a number you can check two ways.' },
  { kind: 'para', text: 'The word engineers used before the modern vocabulary is irreversibility. Same idea, same number, older label. A fully reversible process destroys nothing and pays the ceiling. Every real process pays a fine between zero and everything. This lesson teaches you to read the fine precisely, not to guess it.' },
  { kind: 'heading', text: 'The Theorem That Prices the Wave' },
  { kind: 'para', text: 'Chapter 6 left a number on the table: the entropy generated, S_gen — the receipt that every irreversible process writes. Chapter 7.1 built the ladder: work potential measured against the dead state at $T_0$. One multiplication joins them, and the result is the most useful short formula in the second-law toolbox.' },
  { kind: 'callout', tone: 'definition', title: 'The Gouy-Stodola theorem', text: 'The exergy destroyed (also called the lost work or the irreversibility) is proportional to the entropy generated: $X_{dest} = T_0 S_{gen}$. The destroyed exergy is a POSITIVE quantity for any actual process, and it drops to zero only for reversible ones. In five-year-old words: every messy process writes a receipt in entropy, and the receipt is payable in work — at the rate of 300 joules of work potential per joule-per-kelvin of receipt, on this book\u2019s 300 K floor.' },
  { kind: 'para', text: 'Read the formula as a currency exchange. The receipt is written in kJ/K (entropy). The payment is demanded in kJ (work potential). The exchange rate is the environment temperature $T_0$. A hot summer day (higher T0) makes every receipt MORE expensive; a cold morning makes the same mess cheaper. The floor sets the fine.' },
  { kind: 'para', text: 'Notice what the exchange rate does NOT depend on. Not the process pressure. Not the working fluid. Not the engine\u2019s cleverness. One number only: the environment temperature. That is why two engineers on different continents can price the same receipt identically \u2014 the floor is public, printed at the top of every availability table.' },
  { kind: 'para', text: 'This is why the theorem matters for design. Two engines can burn the same fuel and deliver the same work, yet one may be quietly destroying far more work potential per second. The energy books cannot see the difference. The Gouy-Stodola read can. F1 walks the difference through the chapter\u2019s witness engine. The audit that finds the biggest fine per second is the audit that pays for itself first.' },
  { kind: 'para', text: 'One caution before the witness runs. The word destroyed does not mean the exergy vanished from the universe. It means it LOST ITS RANK — converted from the kind that pushes turbines to the kind that only warms. The energy books never register a difference. Only the exergy books do. That is why a plant can pass every energy audit and still bleed worth all day long.' },
  { kind: 'figure', caption: 'F1 — the engine exergy ledger: 450 kJ of exergy in, 360 out as work, 90 burned inside, the 540 kJ rejection riding the dead floor for free', svg: therm7BFig1() },
  { kind: 'heading', text: 'Two Routes to the Same 90' },
  { kind: 'para', text: 'The witness engine is an old friend. Chapter 6 built it reversible: 900 kJ in from a 600 K reservoir, 450 kJ out as work, 450 kJ rejected to a 300 K floor, every ledger closing at zero. Now let the same engine run for real at $\u03b7 = 0.4$: it still takes 900 kJ but delivers only 360 kJ, rejecting 540 kJ to the same floor. Follow the exergy, not the energy. The receipt it writes this time is the chapter 6 figure — 0.3 kJ/K — and this lesson converts it at the floor rate: a new currency, a new kind of pain. Chapter 7.1 priced its ceiling at 450 kJ; this lesson watches the real machine walk away from that ceiling and counts the walk.' },
  { kind: 'example', title: 'The real engine: 900 kJ from a 600 K reservoir, 360 kJ of work delivered, 540 kJ rejected at 300 K (T0 = 300 K). Price the destruction two independent ways.', steps: ['Take the exergy ledger first. Exergy in: $900 \\times (1 - 300/600) = 450$ kJ.', 'Now, price the exit streams: the work leaves as pure exergy (360 kJ); the 540 kJ rejection at the dead-state temperature carries $540 \\times (1 - 300/300) = 0$ — rejection AT the floor is exergy-free.', 'Check, the ledger: $X_{dest} = 450 - 360 - 0 = 90$ kJ.', 'Hence, the Gouy-Stodola route: $S_{gen} = 0.3$ kJ/K (the chapter 6 pin) gives $X_{dest} = 300 \\times 0.3 = 90$ kJ — the two books agree to the kilojoule.'], answer: 'X_dest = 90 kJ by both routes; the reversible benchmark was 450 kJ' },
  { kind: 'figure', caption: 'F2 — two routes, one number: the ledger read and the Gouy-Stodola read both close on 90 kJ', svg: therm7BFig2() },
  { kind: 'para', text: 'F2 draws the agreement as two bars of equal height. S1 keeps the engine ledger drawing for the exercise path, so the closing stays visible. Why insist on two routes? Because each catches different mistakes. The ledger route catches wrong reservoir temperatures; the theorem route catches wrong entropy receipts. When two independent books close on the same 90, the number is trustworthy. That habit — verify by two routes — is worth more than any single formula in this chapter. Two independent books, one closed sum — the drawing is the theorem made visible.' },
  { kind: 'para', text: 'The two-route habit also explains why the theorem is safe to trust. It was never a definition someone chose; it is a THEOREM two people proved from the balances — Gouy in 1889 and Stodola in 1910, working independently across a twenty-year gap. When two derivations from different corners land on one formula, the formula stops being an opinion.' },
  { kind: 'para', text: 'One more honest read from the same engine. The reversible version of the SAME task would have delivered 450 kJ. The real one delivers 360. The gap is exactly the 90 kJ of destruction: $W_{rev} - W_{actual} = X_{dest}$. The destroyed exergy is not somewhere else — it is the very work the reversible twin would have paid and the real engine never did. The twin is not a fantasy machine; it is the same engine with every receipt set to zero — a bookkeeping twin, not a physical one, and exactly as useful.' },
  { kind: 'para', text: 'The gap also answers a question students ask quietly: where exactly does the 90 go? Nowhere visible. It stays inside the engine\u2019s streams as a hair of extra temperature spread through the rejection — real energy with no gradient left. The twin\u2019s extra 90 kJ would have been a clean, spinning shaft output. The difference between spin and warmth is the whole subject of this lesson.' },
  { kind: 'derivation', title: 'Why the gap equals T0 times the entropy generated', statement: 'Run the same end states through two machines: a totally reversible one and the real one, both exchanging heat with the same reservoirs. Show that the real machine\u2019s shortfall in useful work is exactly $T_0 S_{gen}$.', steps: [{ label: 'Write both energy balances', formula: 'W_{rev} - W_{actual} = (\\sum Q_k^{rev} - \\sum Q_k) ', explanation: 'with the same end states, the stored-energy terms cancel between the two machines, leaving only the difference in the heat drawn from the reservoirs and the work delivered.' }, { label: 'Convert the heat difference with the reservoir entropies', formula: '\\sum Q_k^{rev} - \\sum Q_k = T_0 \\left( \\sum \\frac{Q_k^{rev}}{T_k} - \\sum \\frac{Q_k}{T_k} \\right)', explanation: 'multiplying each reservoir term by T0/T_k converts the entropy-book difference into work units — and the entropy books differ by exactly S_gen, since the reversible machine writes no receipt.' }, { label: 'Close the gap', formula: 'W_{rev} - W_{actual} = T_0 S_{gen}', explanation: 'the real machine\u2019s shortfall in useful work equals the floor temperature times the entropy receipt — which is precisely the destroyed exergy.' }], result: '$W_{rev} - W_{actual} = X_{dest} = T_0 S_{gen}$ — the gap between the best and the actual is the receipt times the floor.' },
  { kind: 'heading', text: 'The Census of Destruction' },
  { kind: 'para', text: 'The theorem turns every entropy receipt from chapter 6 into a work bill. The table below is the chapter\u2019s census: four processes, their receipts, and the fines they owe. Each row was computed at the 300 K floor. Read down the right column and feel the scale of the waste.' },
  { kind: 'para', text: 'The census rows are not exotic. They are the ordinary furniture of any plant: one engine, one pipe transfer, one valve, one burst partition. The fines are not exotic either. That is the point. Destruction is not an accident of bad design; it is the default tax on being real. Good design only lowers the rate.' },
  { kind: 'table', caption: 'The destruction census at T0 = 300 K (receipts from chapter 6)', head: ['Process', 'S_gen (kJ/K)', 'X_dest = T0 S_gen', 'Comment'], rows: [['the real engine (900/540)', '0.3', '90 kJ', 'the reversible twin would have paid 450'], ['direct contact 600 → 400 K', '1.0', '300 kJ', 'the biggest fine in this census'], ['adiabatic throttle of air', '0.4619 per kg', '138.6 kJ/kg', 'pure loss, zero work gained'], ['free expansion doubling', '0.1989 per kg', '59.7 kJ/kg', 'the gas does nothing useful']] },
  { kind: 'example', title: '1200 kJ of heat passes by direct contact from a 600 K body to a 400 K body. Price the destruction both ways.', steps: ['Take the exergy ledger. In: $1200 \\times (1 - 300/600) = 600$ kJ.', 'Now, the warm body receives at 400 K: $1200 \\times (1 - 300/400) = 300$ kJ — it keeps half.', 'Check, the ledger: $600 - 300 = 300$ kJ destroyed at the contact.', 'Hence, the theorem route: $S_{gen} = 1.0$ kJ/K (the chapter 6 pin) gives $300 \\times 1.0 = 300$ kJ ✓ — the biggest fine in the census, charged for nothing but temperature mismatch.'], answer: 'X_dest = 300 kJ both routes; the 400 K body still holds 300 kJ of exergy' },
  { kind: 'figure', caption: 'F3 — the direct-contact exergy fall: 600 in, 300 kept by the warm body, 300 destroyed at the contact', svg: therm7BFig3() },
  { kind: 'para', text: 'F3 shows the fall as a small bar chart of worth, not energy. Nothing illegal happened. No joule went missing. But 300 kJ of work potential burned at the interface, silently, in a transfer that the first law calls perfectly efficient. If this example feels unfair, good — that discomfort is the second law doing its job. S2 re-draws the same fall for the exercise path.' },
  { kind: 'para', text: 'And the discomfort has a design moral. Any time heat moves across a large temperature gap, the contact burns worth. The cure is staging: move the heat in small steps through many small gaps, and the total fine shrinks. Nature never stages; engineers can. That choice is worth real money, and the census is how you count it.' },
  { kind: 'para', text: 'The same staging logic prices the exchanger. A hot stream at a big gap above the cold one burns worth across every wall it touches. Bring the streams closer in temperature and the fine falls — but the exchanger grows bigger and dearer. Every heat-exchanger design is that trade, priced in exergy.' },
  { kind: 'callout', tone: 'warn', title: 'Not lost — repurposed into disorder', text: 'The 300 kJ is not \u201clost energy\u201d; it still exists as extra disorder shared by the two bodies. But no engine on Earth can reassemble it into work. The first law says nothing was lost. The second law says something was destroyed. Both are right — they are different books, and 7.3 will teach you to always ask WHICH book a number comes from.' },
  { kind: 'heading', text: 'Exergy Transfer: Heat, Work and Mass' },
  { kind: 'para', text: 'Before balancing devices, name the three couriers. Heat carries exergy in the amount $(1 - T_0/T)Q$ — the grade read from 7.1. Work carries its entire useful self as exergy — every kJ of useful shaft work is a kJ of work potential. Mass carries the flow exergy $\u03c8 = (h - h_0) - T_0(s - s_0)$ from 7.1\u2019s bridge.' },
  { kind: 'para', text: 'With the couriers named, every device becomes a small accounting office: exergy arrives by heat, work and mass; exergy leaves the same three ways; and whatever fails to leave was destroyed inside. That is the exergy balance — the energy balance\u2019s stricter twin. The chapter\u2019s operating form pins the destruction term. The office metaphor is exact: exergy in by the three couriers, exergy out by the same three, and the till shortage is the destruction — counted, priced, and non-negotiable.' },
  { kind: 'equation', latex: '\\Delta X_{system} = \\sum_k \\left(1 - \\frac{T_0}{T_k}\\right) Q_k - W_{useful} - X_{dest}', note: 'the exergy balance of a closed system: exergy transferred by heat and useful work, minus the destruction; control volumes add the mass-courier terms ψ in and ψ out on both sides' },
  { kind: 'para', text: 'The balance has one absolute corollary, and it deserves its own name. The decrease-of-exergy principle: for the universe — the system plus its environment combined — the exergy CHANGE is exactly minus the destruction. $\\Delta X_{universe} = -X_{dest}$, always negative or zero. Energy in the universe is constant; exergy in the universe only ever falls. F5 draws the two books side by side.' },
  { kind: 'para', text: 'For example, the couriers in one run: (i) heat arrives at the hot face carrying its grade; (ii) work leaves through the shaft carrying all of its useful self; (iii) mass crosses the boundary carrying the stream\u2019s worth from 7.1\u2019s bridge. Three couriers, one currency, one balance.' },
  { kind: 'list', marker: 'roman', items: ['heat carries $(1 - T_0/T)Q$ \u2014 the grade read from 7.1', 'work carries its full useful self \u2014 a kJ of useful work is a kJ of work potential', 'mass carries $\\psi = (h - h_0) - T_0(s - s_0)$ \u2014 the stream\u2019s worth'] },
  { kind: 'figure', caption: 'F5 — the universe ledger: the energy book never moves, the exergy book falls by exactly the destruction', svg: therm7BFig5() },
  { kind: 'para', text: 'The asymmetry is the teeth of the second law. Energy is eternal but not democratic: once a kJ of exergy is destroyed, the universe has one fewer kJ of work potential FOREVER. No engine can un-burn it. That is why engineers count exergy the way accountants count cash — cautiously, because it only goes down.' },
  { kind: 'callout', tone: 'insight', title: 'Why the environment\u2019s rejection is free', text: 'The witness engine rejects 540 kJ AT 300 K — exactly the dead-state temperature — and that rejection carries ZERO exergy. Rejecting heat AT T0 costs no work potential, because a reservoir at T0 can never run an engine against itself. The lesson for design: if you must reject, reject at the floor. Every degree of rejection temperature above T0 carries exergy away that your plant paid for. The rejection pipe is the plant’s cheapest exergy drain — and its most respectable one.' },
  { kind: 'heading', text: 'Devices Priced' },
  { kind: 'para', text: 'Now the census comes alive, device by device. First the throttle: air at 500 kPa squeezes through a valve to 100 kPa, no heat, no work, ideal gas so the temperature does not move. Chapter 6 wrote its receipt: $S_{gen} = R \u005cln 5 = 0.4619$ kJ/(kg·K). The theorem prices it: $300 \u00d7 0.4619 = 138.6$ kJ/kg of work potential burned inside a valve. Each device below gets the same treatment: the receipt from chapter 6, the theorem read, and one honest sentence about what the plant got for the money.' },
  { kind: 'example', title: 'The adiabatic throttle drops air from 500 to 100 kPa. Show the destruction two ways and say what the plant got for it.', steps: ['Take the theorem route first: $S_{gen} = 0.4619$ kJ/(kg·K), so $x_{dest} = 300 \u00d7 0.4619 = 138.6$ kJ/kg.', 'Now, the exergy route: the flow exergy falls by $T_0(s_2 - s_1) = 300 \u00d7 0.4619 = 138.6$ kJ/kg — with zero heat, zero work and unchanged enthalpy, the whole drop is destruction.', 'Check, the two routes agree to the decimal.', 'Hence, the plant got NOTHING: no work, no benefit — the valve burned 138.6 kJ/kg of work potential for the privilege of a pressure drop it could have taken through a turbine.'], answer: 'x_dest = 138.6 kJ/kg; a pure loss with zero benefit' },
  { kind: 'para', text: 'Second, the free expansion. A partition bursts, the gas doubles its volume into vacuum, nothing pushes anything. The receipt was $R \u005cln 2 = 0.1989$ kJ/(kg·K), so the fine is $59.7$ kJ/kg. F4 puts the two pure losses on one axis — the throttle\u2019s bar towers over the free expansion\u2019s, but neither earned a millijoule of work. S3 re-bars the two pure losses with their theorem reads for the exercise path.' },
  { kind: 'para', text: 'A word on the receipt rate\u2019s units. Power destroyed over the floor temperature gives kW/K — the receipt written per second. Multiply by hours and the rate becomes the year\u2019s bill. The units walk from the second of the process to the fiscal year without changing their meaning: entropy written, worth paid.' },
  { kind: 'figure', caption: 'F4 — the pure-loss bars: the throttle burns 138.6 kJ/kg and the free expansion 59.7, both with nothing to show', svg: therm7BFig4() },
  { kind: 'para', text: 'Third, the rotating losses. A gearbox takes 10 kW in and gives 9.5 kW out, steady, everything at the 300 K floor. The missing half-kilowatt is exergy destruction: $0.5$ kW of work potential converted to warm metal. The receipt rate is $0.5/300 = 1.667$ W/K. Small numbers, honest book: the gearbox warms the room at the cost of 0.5 kW of forever-lost work. Touch the warm casing and you are touching the fine — the second law made warm to the hand.' },
  { kind: 'example', title: 'A heat exchanger passes 120 kW of exergy out of a hot stream and delivers 85 kW into a cold stream. Price the destruction and the receipt rate.', steps: ['Take the exergy ledger: $X_{dest} = 120 - 85 = 35$ kW destroyed inside the exchanger walls.', 'Now, the receipt rate: $S_{gen} = 35/300 = 0.1167$ kW/K at the 300 K floor.', 'Check, the units: kW over kelvin is kW/K — the receipt book in the right currency.', 'Hence, a fifth of the hot stream\u2019s worth burns across the wall — the classic price of temperature mismatch in industry.'], answer: 'X_dest = 35 kW; S_gen rate = 0.1167 kW/K' },
  { kind: 'para', text: 'Fourth, the long game. A mixing plant destroys 45 kW of exergy, every hour of every shift. Over a 2000-hour year that is $45 \u00d7 2000 = 90{,}000$ kWh — ninety megawatt-hours of work potential burned in one machine in one year. Destruction looks small on any single page and enormous on the year\u2019s ledger. That is why plants audit exergy, not just energy.' },
  { kind: 'para', text: 'The year ledger also explains a puzzling habit of old plants: why engineers fussed so much over small drips and hot flanges. A persistent 2 kW loss is only 2 kW on the daily sheet — but 2 kW × 8000 hours is 16 MWh a year of forever-lost work. The exergy audit makes the quiet fines loud.' },
  { kind: 'para', text: 'And the audit has a direction. Rank the devices by destruction and the top row is where the money goes. Fixing the top row buys back the most work potential per engineering hour. Fixing the bottom row is decoration. The census is not just honest — it is a priority queue.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE register', text: 'The GATE 2026 ME syllabus prices \u201cavailability and irreversibility\u201d verbatim. The two fastest instruments are exactly this lesson\u2019s: the engine ledger (450 in, 360 out, 90 destroyed — two routes agreeing) and the throttle\u2019s 138.6 kJ/kg (the receipt 0.4619 times the floor 300). Both are one-line answers once the two books are in your hands.' },
  { kind: 'heading', text: 'The Universe\u2019s Book' },
  { kind: 'para', text: 'Bring the census back to the biggest picture. Every row of the table is a permanent sale: work potential converted to disorder, never to be reassembled. The universe\u2019s exergy falls by the destruction of every process, everywhere, always. Energy is the conserved book; exergy is the falling one. Both are honest; they simply answer different questions. The rows repeat at every scale — a valve, a plant, a planet — and the fine always lands the same way: warmth where spin used to be possible. The fall is the price of everything happening at all — a tax the universe cannot repeal, only rate.' },
  { kind: 'para', text: 'This is also why the chapter refuses to call the destroyed exergy \u201clost energy\u201d. Nothing is lost. The 90 kJ of the witness engine warms the rejection stream\u2019s disorder. The 138.6 kJ/kg of the throttle warms the valve. The books balance. What is destroyed is a KIND of energy — the kind that pushes turbines — and that kind is finite in every closed corner of the universe. The refusal is not pedantry: calling it lost energy invites the fantasy that a clever machine might find it again, and that fantasy has a name — the second-law perpetual motion the registry bans.' },
  { kind: 'para', text: 'The design habit falls straight out of the books. When an engineer must spend a budget, the biggest X_dest is the best target: destruction marks exactly where the work potential leaks. A first-law audit points at energy flows. An exergy audit points at mistakes. 7.3 turns that habit into a single honest number per device. That is also why the lesson keeps two books side by side on every figure: the falling book is the interesting one, and the flat one is the decoy.' },
  { kind: 'para', text: 'And one bridge to the next lesson: every destruction number here becomes a second-law efficiency there. The engine that burns 90 of its 450 sits at $360/450 = 0.8$ on the honesty scale. The census rows become the honesty rows. The wave that knocked the castle down gets priced as a fraction. The census rows turn into honesty rows, the fines turn into shares, and the device you could not help becomes the device you can finally grade.' },
  { kind: 'para', text: 'Keep the two-route reflex close through the exercises. Every exercise here can be priced twice — once from the ledgers and once from the receipts. The double read is not extra work; it is the cheapest error-catcher you will ever run. The exercises below were built for it.' },
  { kind: 'terms', items: [{ term: 'exergy destruction', def: 'The work potential burned inside a real process: X_dest = T0 S_gen. Zero only for reversible processes. The exam calls it irreversibility; the books call it a fine.' }, { term: 'lost work', def: 'The same quantity seen from the work side: W_rev − W_actual for the same end states — the reversible twin\u2019s extra payout.' }, { term: 'the Gouy-Stodola theorem', def: 'The destroyed exergy is proportional to the entropy generated, at the rate T0 — the exchange rate between the receipt book and the work book. Gouy proved it in 1889; Stodola re-proved it in 1910.' }, { term: 'decrease-of-exergy principle', def: 'The universe\u2019s exergy falls by exactly the destruction of every process: ΔX_universe = −X_dest ≤ 0. Energy stays; exergy only falls.' }, { term: 'exergy balance', def: 'The stricter twin of the energy balance: exergy in by heat, work and mass, minus exergy out, minus destruction, equals the system\u2019s exergy change.' }, { term: 'exergy transfer', def: 'Heat carries (1 − T0/T)Q; work carries its full useful self; mass carries the flow exergy ψ. Three couriers, one currency.' }, { term: 'irreversibility', def: 'The exam name for exergy destruction — the fine that every real process pays for being real.' }] },
  { kind: 'para', text: 'The reading habit this lesson leaves you: when any number arrives, ask which book it came from. Energy answers \u201cwhere did the joules go?\u201d. Exergy answers \u201chow much castle fell?\u201d. An engineer who can hold both books at once is the engineer the syllabus is quietly training. Ask it in the exam room too: every availability question hides one of the two books behind its wording, and naming the book names the method.' },
  { kind: 'para', text: 'And one last courtesy to your future self: always write the floor at the top of the page before pricing. Every fine in this chapter assumes T0 = 300 K. A hot-summer variant changes every payment. The exercises include exactly one such variant so you feel the move once, safely.' },
  { kind: 'para', text: 'And a habit for the exercises: price every destruction TWO ways — the ledger and the theorem. If the two disagree, a receipt is wrong or a temperature was misread. The agreement is not decoration; it is the fastest error-catcher this chapter owns. Sit with the census until the two-route reflex is automatic. The two-route reflex costs one extra line per answer and catches nearly every arithmetic slip this chapter can produce.' },
  { kind: 'quiz', title: 'Check yourself before the exercises', items: [{ q: 'What is the exact exchange rate between an entropy receipt and the work potential it burns?', options: [ 'The dead-state temperature T0 — 300 J of work per J/K of receipt on this book\u2019s floor', 'It depends on the process pressure',  'Exactly one joule of work per joule-per-kelvin',  'The hot reservoir temperature',  'The universal gas constant'], answer: 0, explain: 'The Gouy-Stodola theorem fixes the rate at T0: X_dest = T0 S_gen. On the 300 K floor, every 1 kJ/K receipt costs 300 kJ of work potential. The reservoir temperature and the gas constant never enter the exchange; the floor alone sets the fine. That independence is what makes the theorem portable across every device and every exam paper.' }, { q: 'The witness engine rejects 540 kJ at exactly 300 K. How much exergy rides out with that rejection?', options: ['540 kJ — all heat carries exergy', '270 kJ — half, as always', '90 kJ — the destroyed share escapes', 'Zero — heat at the dead-state temperature carries no work potential', 'It depends on the engine\u2019s efficiency'], answer: 3, explain: 'The exergy of heat is Q(1 − T0/T); with T equal to T0 = 300 K the grade is exactly zero. Rejecting AT the floor is exergy-free — that is why the whole 90 kJ of destruction stays INSIDE the engine rather than escaping with the rejection stream. Reject one degree higher and the ledger must start paying rent on the escaping stream.' }, { q: 'Which device destroys 138.6 kJ of work potential per kilogram of air?', options: ['The witness engine', 'The direct-contact transfer', 'The gearbox losing 0.5 kW', 'The free expansion doubling', 'The adiabatic throttle from 500 to 100 kPa'], answer: 4, explain: 'The throttle\u2019s receipt is R ln 5 = 0.4619 kJ/(kg·K) and 300 × 0.4619 = 138.6 kJ/kg — with zero work gained, a pure loss. The free expansion destroys 59.7, the engine 90 kJ total, and the gearbox 0.5 kW — each figure belongs to a different device and a different book line. Matching the number to its device is the reading skill this lesson drills.' }, { q: 'What does the decrease-of-exergy principle say about the universe as a whole?', options: [ 'Its exergy falls by exactly the destruction of every process and can never rise', 'Its energy is slowly disappearing',  'Its entropy decreases as machines improve',  'Its exergy is constant because energy is',  'Its exergy rises whenever work is done'], answer: 0, explain: 'For the universe (system plus environment), every process adds ΔX_universe = −X_dest, a strictly negative or zero change. Energy remains perfectly conserved — the falling book is exergy, the kind that does work, and no machine can raise the universe\u2019s share of it.' }, { q: 'Why do careful engineers price every destruction number two ways — ledger and theorem?', options: ['To double the answer for safety',  'Because the theorem only works backwards',  'Because the two routes must agree, and disagreement catches a wrong receipt or a misread temperature',  'To convert kJ into kW',  'Because exam questions demand both columns'], answer: 2, explain: 'The ledger route (exergy in minus exergy out) and the Gouy-Stodola route (T0 times the receipt) are independent books. On the witness engine both close at 90 kJ; when they disagree in practice, one of the inputs — a reservoir temperature or an entropy receipt — is wrong. The agreement is the error-catcher, not decoration. That is why the exercises ask for the double read: the agreement is the grade.' }] },
  { kind: 'exercises', title: 'Exercises — price the wave', sets: [{ level: 'L1', questions: [{ q: 'A process writes S_gen = 0.5 kJ/K at the 300 K floor. How much work potential did it burn?', solution: ['Take the theorem first: $X_{dest} = T_0 S_{gen}$.', 'Now, price it: $300 \u00d7 0.5 = 150$ kJ.', 'Hence, the fine for that receipt is 150 kJ of forever-lost work.', 'So, the fine is the receipt times the floor — one line, no more.'], answer: 'X_dest = 150 kJ' }, { q: 'The witness engine runs at 0.4 (900 kJ in from 600 K, 360 kJ out, 540 kJ rejected at 300 K). Price its destruction two ways. (exam-style)', solution: ['Take the ledger route: exergy in $900 \u00d7 (1 - 300/600) = 450$ kJ; work out 360; the rejection at the floor carries 0.', 'Now, the ledger closes: $450 - 360 - 0 = 90$ kJ.', 'Check, the theorem route: $S_{gen} = 0.3$ kJ/K (the chapter 6 receipt) gives $300 \u00d7 0.3 = 90$ kJ.', 'Hence, both books agree — the engine burned 90 kJ of its own ceiling.', 'So, the twin kept 450 and the real engine kept 360 of it — an 0.8 honesty read that 7.3 will name.'], answer: 'X_dest = 90 kJ by both routes', figures: [{ caption: 'S1 — the engine ledger drawn: 450 in, 360 out as work, 90 burned inside', svg: therm7BS1() }] }] }, { level: 'L2', questions: [{ q: '1200 kJ passes by direct contact from a 600 K body to a 400 K body. Price the destruction. (exam-style)', solution: ['Take the ledger route: exergy in $1200 \u00d7 (1 - 300/600) = 600$ kJ; the warm body keeps $1200 \u00d7 (1 - 300/400) = 300$ kJ.', 'Now, the ledger closes: $600 - 300 = 300$ kJ destroyed.', 'Check, the theorem route: $S_{gen} = 1.0$ kJ/K gives $300 \u00d7 1.0 = 300$ kJ ✓.', 'Hence, the temperature mismatch burned a third of the bundle\u2019s worth at the interface.', 'So, staging the same transfer in small gaps would have saved most of that 300 kJ.'], answer: 'X_dest = 300 kJ', figures: [{ caption: 'S2 — the contact fall drawn: 600 in, 300 kept by the warm body, 300 destroyed', svg: therm7BS2() }] }, { q: '2000 J of heat passes directly from a 500 K body to a 300 K body. Price the destruction and read the receipt.', solution: ['Take the ledger route: exergy in $2000 \u00d7 (1 - 300/500) = 800$ J; the 300 K body keeps zero (the floor).', 'Now, the ledger closes: $800 - 0 = 800$ J destroyed.', 'Check, the receipt: $S_{gen} = 2000/300 - 2000/500 = 6.6667 - 4 = 2.6667$ J/K, and $300 \u00d7 2.6667 = 800$ J ✓.', 'Hence, every joule of exergy the bundle carried burned at the contact.', 'So, the floor-temperature body keeps nothing — the whole worth burns at the contact.'], answer: '800 J destroyed; receipt 2.6667 J/K' }, { q: 'The witness engine rejects 540 kJ at the 300 K floor. How much exergy leaves with the rejection, and why does that matter for the ledger?', solution: ['Take the grade of the rejection: $1 - 300/300 = 0$.', 'Now, price it: $540 \u00d7 0 = 0$ kJ of exergy escapes.', 'Hence, the whole 90 kJ of destruction stays INSIDE the engine — the ledger route closes cleanly as 450 − 360 − 0.', 'So, reject at the floor and the ledger stays clean; reject higher and the ledger must pay.'], answer: 'zero exergy escapes; the destruction stays inside' }] }, { level: 'L3', questions: [{ q: 'An adiabatic throttle drops air from 500 to 100 kPa (ideal gas). Price the destruction per kilogram. (exam-style)', solution: ['Take the receipt from chapter 6: $S_{gen} = R \u005c\u005cln 5 = 0.4619$ kJ/(kg·K).', 'Now, the theorem: $x_{dest} = 300 \u00d7 0.4619 = 138.6$ kJ/kg.', 'Check, the exergy route: no heat, no work, unchanged enthalpy — the flow exergy falls by exactly $T_0 \u00d7 0.4619 = 138.6$ kJ/kg.', 'Hence, the valve burned 138.6 kJ/kg of work potential for a pressure drop a turbine could have paid for.', 'So, every valve in a plant is a tiny destruction engine — price them before you praise them.'], answer: '138.6 kJ/kg destroyed, zero benefit', figures: [{ caption: 'S3 — the pure-loss bars drawn: 138.6 for the throttle and 59.7 for the free expansion, both read two ways', svg: therm7BS3() }] }, { q: 'A gas doubles its volume by free expansion against vacuum. Price the destruction per kilogram.', solution: ['Take the receipt: $S_{gen} = R \u005c\u005cln 2 = 0.1989$ kJ/(kg·K).', 'Now, the theorem: $x_{dest} = 300 \u00d7 0.1989 = 59.7$ kJ/kg.', 'Hence, the burst burned 59.7 kJ/kg with nothing pushed, nothing gained — the gentlest fine in the census and the saddest.', 'So, the saddest line in the census: nothing pushed, nothing gained, 59.7 gone.', 'So, the burst was free in energy and expensive in worth — the census’s quiet lesson.'], answer: '59.7 kJ/kg destroyed' }, { q: 'State the universe ledger for the witness engine: what happens to the universe\u2019s energy and its exergy?', solution: ['Take the energy book first: 900 in from the reservoirs, 900 out (360 work + 540 rejection) — balanced, always.', 'Now, the exergy book: 450 in, 360 out as work, 0 out with the rejection, 90 destroyed.', 'Hence, the universe\u2019s exergy fell by exactly 90 kJ: $\u0394X_{universe} = -90$ kJ, permanent.', 'So, the energy book never moves and the exergy book never recovers — that is the asymmetry.'], answer: 'energy balanced; ΔX_universe = −90 kJ' }] }, { level: 'L4', questions: [{ q: 'The witness engine AND the direct-contact transfer run side by side. What is the total work potential burned by the pair?', solution: ['Take the engine\u2019s fine first: 90 kJ (both routes agree).', 'Now, the contact\u2019s fine: 300 kJ (both routes agree).', 'Hence, the pair burns $90 + 300 = 390$ kJ of work potential — the census summed at the floor.', 'So, fines add like fines — the census is additive across devices.', 'So, the audit habit: sum the fines, rank them, then fix the top of the list first.'], answer: '390 kJ total' }, { q: 'A gearbox runs steady at 10 kW in, 9.5 kW out, everything at the 300 K floor. Price the destruction and the receipt rate.', solution: ['Take the exergy ledger: steady state, so $X_{dest} = 10 - 9.5 = 0.5$ kW.', 'Now, the receipt rate: $S_{gen} = 0.5/300 = 1.667$ W/K.', 'Hence, the gearbox writes a 1.667 W/K receipt and pays 0.5 kW of forever-lost work — the warm metal is the fine, made visible.', 'So, the warm gearbox is the receipt made metal — touch it and you touch the fine.', 'So, steady-state devices price their fines straight from the power gap — no stored terms needed.'], answer: '0.5 kW destroyed; 1.667 W/K receipt' }, { q: 'A heat exchanger hands 120 kW of exergy from a hot stream and delivers 85 kW into a cold stream. Price the destruction.', solution: ['Take the ledger: $X_{dest} = 120 - 85 = 35$ kW.', 'Now, the receipt rate: $35/300 = 0.1167$ kW/K at the floor.', 'Hence, about a fifth of the hot stream\u2019s worth burns across the walls — the price of the temperature mismatch.', 'So, the wall between the streams is where the worth dies — stage the gaps to save it.', 'So, the 35 kW between the streams is the wall’s bill — the trade every exchanger design accepts.'], answer: '35 kW destroyed' }] }, { level: 'L5', questions: [{ q: 'A mixing plant destroys 45 kW of exergy on every shift. Over a 2000-hour working year, what is the bill? (exam-style)', solution: ['Take the rate times the hours: $45 \u00d7 2000 = 90{,}000$ kWh.', 'Now, name it: 90 MWh of work potential burned in one machine in one year.', 'Hence, the plant could have run a 45 kW turbine for the whole year on what its mixing destroyed — the audit number that convinces managers.', 'So, one year of small fines is one enormous MWh bill.', 'So, multiply the rate by the hours before you judge it — small rates hide big years.'], answer: '90,000 kWh = 90 MWh of lost work' }, { q: 'Prove the lost-work identity: for the same end states and reservoirs, W_rev − W_actual = T0 S_gen.', solution: ['Take the two energy balances first: with the same end states, the stored-energy terms cancel, leaving $W_{rev} - W_{actual} = \u03a3Q^{rev} - \u03a3Q$.', 'Now, convert the heat difference by the reservoir temperatures: the entropy books differ by exactly S_gen, and multiplying by T0 converts each receipt into work units.', 'Hence, $W_{rev} - W_{actual} = T_0 S_{gen} = X_{dest}$ — the shortfall IS the receipt priced at the floor.', 'So, the identity is the theorem in work clothes — same receipt, same floor.', 'So, the proof only needed the two balances and the floor — keep those three on one page.'], answer: 'W_rev − W_actual = T0 S_gen = X_dest' }] }, { level: 'L6', questions: [{ q: 'Derive the exergy balance of a closed system from the energy and entropy balances, and verify it on the witness engine.', solution: ['Take the two balances: energy books heat against work and stored energy; the entropy balance books every heat at its boundary temperature plus the receipt S_gen.', 'Now, multiply the entropy balance by T0 and eliminate the heat terms between the two books — what survives is the exergy balance: $\u0394X = \u03a3(1 - T_0/T_k)Q_k - W_{useful} - X_{dest}$ with $X_{dest} = T_0 S_{gen}$.', 'Check, the witness engine: $\u0394X = 0$ (cyclic), exergy in 450, work out 360, so $X_{dest} = 90$ kJ — the balance closes on the engine\u2019s known fine.', 'Hence, the balance is the energy balance\u2019s stricter twin: same skeleton, one extra, always-positive fine.', 'So, the balance closes where the books close — at the 90 kJ fine.', 'So, the balance is the audit instrument: run it per device and the fines fall out by name.'], answer: 'ΔX = Σ(1 − T0/Tk)Qk − W_useful − X_dest; verified at 90 kJ' }, { q: 'Essay: energy is conserved, exergy is consumed. Argue the asymmetry from the witness engine\u2019s two books, and say why no future engine can un-burn the 90 kJ.', solution: ['Take the two books first: the energy book shows 900 in and 900 out — nothing missing, nothing to refund.', 'Now, the exergy book shows 450 in, 360 out as work, 0 out with the floor-temperature rejection, and 90 burned into extra disorder shared by the streams.', 'Check, what the 90 kJ became: a tiny temperature rise spread over the rejection stream — real energy, no gradient, no engine can run on it against the 300 K floor.', 'Hence, reassembling it would need work, and the work would cost at least what it recovered — the second law closing the loop; the universe\u2019s exergy stays down by 90 kJ forever.', 'So, the asymmetry is the second law with its teeth showing.'], answer: 'the 90 kJ became gradient-less disorder; no engine can un-burn it' }] }] },
  { kind: 'terms', items: [{ term: 'the ledger route', def: 'Pricing destruction as exergy in minus exergy out minus useful work — the first of the two independent books.' }, { term: 'the theorem route', def: 'Pricing destruction as T0 times the entropy receipt — the second book; when both agree, the number is trustworthy.' }, { term: 'pure loss', def: 'A destruction with no compensating output: the throttle\u2019s 138.6 kJ/kg and the free expansion\u2019s 59.7 kJ/kg are the census\u2019s pure losses.' }, { term: 'receipt rate', def: 'The entropy generation rate (kW/K or W/K) — the speed at which a device writes its fine.' }, { term: 'dead-floor rejection', def: 'Heat rejected at exactly T0: exergy-free by definition, the cheapest possible place to dump what a cycle cannot use.' }, { term: 'the year ledger', def: 'Destruction rate times operating hours — the number that turns a small kW fine into a manager-sized MWh bill.' }] },
  { kind: 'formula', name: 'The Gouy-Stodola theorem', latex: 'X_{dest} = T_0 S_{gen}', note: 'the receipt priced at the floor — 90 kJ for the witness engine\u2019s 0.3 kJ/K' },
  { kind: 'formula', name: 'The lost-work gap', latex: 'W_{rev} - W_{actual} = X_{dest}', note: 'the reversible twin\u2019s extra payout — 450 minus 360 on the witness engine' },
  { kind: 'formula', name: 'The decrease-of-exergy principle', latex: '\\Delta X_{universe} = -X_{dest}', note: 'the universe\u2019s exergy falls by every destruction, never rises' },
  { kind: 'formula', name: 'Exergy of heat (the courier law)', latex: 'X_{heat} = \\left(1 - \\frac{T_0}{T}\\right) Q', note: 'heat carries its grade; work carries all of its useful self; mass carries ψ' },
]

export const lessonTherm7B: Lesson = { id: 'therm-exergy-destroyed-entropy-generated', number: '7.2', title: 'Exergy Destroyed and Entropy Generated', concepts: ['exergy destruction', 'entropy generation', 'the Gouy-Stodola theorem', 'reversible work', 'the decrease-of-exergy principle', 'the exergy balance', 'lost work'], objectives: ['state the Gouy-Stodola theorem and its two routes', 'price the destroyed exergy of the witness engine two independent ways', 'read exergy transfers by heat, work and mass', 'apply the exergy balance to closed systems and devices', 'explain the decrease-of-exergy principle as the universe\u2019s ledger', 'price lost work on real devices: throttles, free expansion, gearboxes and heat exchangers'], prerequisites: ['therm-entropy-generation-priced', 'therm-exergy-work-potential'], sources: ['thermo-ch07-ground'], blocks: therm7BBlocks }
