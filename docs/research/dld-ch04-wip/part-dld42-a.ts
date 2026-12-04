import type { Block } from '../../../src/data/library/types'

/* =====================================================================
 * SEAT 4.2 — ADDERS AND SUBTRACTORS (CS RUN 24)
 * Part A: the SVG builder family (house palette: ink #1e293b, muted
 * #64748b, accent #2563eb, accent2 #7c3aed, success #059669, warn
 * #d97706, danger #dc2626; translucent fills at 10–20% opacity;
 * stroke-width 1.0–2.0; every label placed clear of its neighbours;
 * ≥ 8 px viewBox margins; white halos wherever text meets a shape)
 * plus the FIRST THIRD of the lesson: the opening, the half adder,
 * and the full adder.
 * ===================================================================== */

const d42Ink = '#1e293b'
const d42Muted = '#64748b'
const d42Accent = '#2563eb'
const d42Accent2 = '#7c3aed'
const d42Success = '#059669'
const d42Warn = '#d97706'
const d42Danger = '#dc2626'
const d42Halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
const d42Font = 'font-family="ui-sans-serif, system-ui, sans-serif"'

/** One SVG text label, optionally haloed against the shapes beneath it. */
function d42T(
  x: number,
  y: number,
  body: string,
  fill: string,
  size = 12,
  weight = 400,
  anchor: 'middle' | 'start' | 'end' = 'middle',
  halo = false,
): string {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo ? d42Halo : ''} ${d42Font}>${body}</text>`
}

/** One straight wire. */
function d42W(x1: number, y1: number, x2: number, y2: number, stroke: string, width = 1.6): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}"/>`
}

/** A small upward semicircle hop where a wire crosses another wire. */
function d42Hop(cx: number, y: number, stroke: string): string {
  return `<path d="M ${cx - 6} ${y} A 6 6 0 0 1 ${cx + 6} ${y}" fill="none" stroke="${stroke}" stroke-width="1.6"/>`
}

/** Body Figure 1 — the full adder as two half adders + one OR gate,
 *  every interior signal valued on the pinned input row x = 1, y = 1, z = 1. */
export function dld42FaTwoHaSvg(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 720 340" role="img" aria-label="Full adder built from two half adders and one OR gate, with signal values shown for the input row x equals 1, y equals 1, z equals 1">`)
  p.push(d42T(360, 26, 'the full adder as two half adders and one OR gate', d42Ink, 13, 700))
  // input wires and their labels
  p.push(d42W(68, 90, 150, 90, d42Ink))
  p.push(d42T(26, 94, 'x = 1', d42Ink, 12.5, 400, 'start'))
  p.push(d42W(68, 150, 150, 150, d42Ink))
  p.push(d42T(26, 154, 'y = 1', d42Ink, 12.5, 400, 'start'))
  p.push(d42W(68, 275, 365, 275, d42Ink))
  p.push(d42T(26, 279, 'z = 1', d42Ink, 12.5, 400, 'start'))
  // HA1 cell
  p.push(`<rect x="150" y="55" width="115" height="115" rx="8" fill="${d42Accent}" fill-opacity="0.07" stroke="${d42Ink}" stroke-width="1.6"/>`)
  p.push(d42T(207, 78, 'HA₁', d42Ink, 13.5, 700))
  p.push(d42T(207, 110, 'S₁ = x ⊕ y', d42Muted, 11.5))
  p.push(d42T(207, 132, 'C₁ = x · y', d42Muted, 11.5))
  // HA2 cell
  p.push(`<rect x="365" y="190" width="115" height="115" rx="8" fill="${d42Accent}" fill-opacity="0.07" stroke="${d42Ink}" stroke-width="1.6"/>`)
  p.push(d42T(422, 213, 'HA₂', d42Ink, 13.5, 700))
  p.push(d42T(422, 246, 'S = S₁ ⊕ z', d42Muted, 11.5))
  p.push(d42T(422, 268, 'C₂ = S₁ · z', d42Muted, 11.5))
  // sum path: S1 travels from HA1 down into HA2
  p.push(d42W(265, 90, 325, 90, d42Accent2))
  p.push(d42W(325, 90, 325, 225, d42Accent2))
  p.push(d42W(325, 225, 365, 225, d42Accent2))
  p.push(d42T(334, 172, 'S₁ = 0', d42Accent2, 12, 700, 'start', true))
  // carry path: C1 runs right to the OR gate, hopping over the S1 vertical
  p.push(d42W(265, 150, 319, 150, d42Accent))
  p.push(d42Hop(325, 150, d42Accent))
  p.push(d42W(331, 150, 570, 150, d42Accent))
  p.push(d42T(430, 141, 'C₁ = 1', d42Accent, 12, 700, 'middle', true))
  // carry path: C2 climbs from HA2 up to the OR gate
  p.push(d42W(480, 275, 525, 275, d42Accent))
  p.push(d42W(525, 275, 525, 185, d42Accent))
  p.push(d42W(525, 185, 570, 185, d42Accent))
  p.push(d42T(512, 294, 'C₂ = 0', d42Accent, 12, 700, 'middle', true))
  // the OR gate
  p.push(`<path d="M 562 130 Q 600 130 632 165 Q 600 200 562 200 Q 581 165 562 130 Z" fill="${d42Success}" fill-opacity="0.12" stroke="${d42Ink}" stroke-width="1.6"/>`)
  p.push(d42T(597, 120, 'C = C₁ + C₂', d42Muted, 11.5))
  // sum output (hops over the C2 vertical)
  p.push(d42W(480, 225, 519, 225, d42Accent2))
  p.push(d42Hop(525, 225, d42Accent2))
  p.push(d42W(531, 225, 700, 225, d42Accent2))
  p.push(`<polygon points="696,220 704,225 696,230" fill="${d42Accent2}"/>`)
  p.push(d42T(590, 243, 'S = 1', d42Accent2, 12.5, 700, 'middle', true))
  // carry output
  p.push(d42W(632, 165, 690, 165, d42Accent))
  p.push(`<polygon points="686,160 694,165 686,170" fill="${d42Accent}"/>`)
  p.push(d42T(663, 153, 'C = 1', d42Accent, 12.5, 700, 'middle', true))
  p.push(d42T(360, 328, "values for the input row x = 1, y = 1, z = 1 — the full-adder table's row 111, where S = 1 and C = 1", d42Muted, 11.5))
  p.push('</svg>')
  return p.join('')
}

/** Body Figure 2 — the 4-bit ripple adder on 0111 + 0011, carry by carry. */
export function dld42RippleSvg(): string {
  const cells = [
    { x: 100, label: 'FA₀', add: '1 + 1 + 0', out: 'S = 0 · c = 1', s: 'S₀ = 0', a: 'a₀ = 1', b: 'b₀ = 1', w: 'weight 1' },
    { x: 236, label: 'FA₁', add: '1 + 1 + 1', out: 'S = 1 · c = 1', s: 'S₁ = 1', a: 'a₁ = 1', b: 'b₁ = 1', w: 'weight 2' },
    { x: 372, label: 'FA₂', add: '1 + 0 + 1', out: 'S = 0 · c = 1', s: 'S₂ = 0', a: 'a₂ = 1', b: 'b₂ = 0', w: 'weight 4' },
    { x: 504, label: 'FA₃', add: '0 + 0 + 1', out: 'S = 1 · c = 0', s: 'S₃ = 1', a: 'a₃ = 0', b: 'b₃ = 0', w: 'weight 8' },
  ]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 720 300" role="img" aria-label="Four full-adder cells forming the 4-bit ripple adder on 0111 plus 0011, with the carry values 1, 1, 1 annotated between the cells and 0 leaving the top">`)
  p.push(d42T(360, 26, 'four full-adder cells in a row — the carry is the only cell-to-cell wire', d42Ink, 13, 700))
  // carry-in c0
  p.push(d42W(44, 150, 100, 150, d42Ink))
  p.push(d42T(72, 139, 'c₀ = 0', d42Ink, 12, 700, 'middle', true))
  // the three inter-cell carry wires (all value 1 on this trace)
  const gaps: Array<[number, number]> = [[196, 236], [332, 372], [468, 504]]
  gaps.forEach(([a, b]) => {
    p.push(d42W(a, 150, b - 8, 150, d42Accent, 2))
    p.push(`<polygon points="${b - 13},145.5 ${b - 5},150 ${b - 13},154.5" fill="${d42Accent}"/>`)
    p.push(d42T((a + b) / 2, 139, '1', d42Accent, 12.5, 700, 'middle', true))
  })
  // carry-out c4
  p.push(d42W(600, 150, 652, 150, d42Accent, 2))
  p.push(`<polygon points="648,145.5 656,150 648,154.5" fill="${d42Accent}"/>`)
  p.push(d42T(628, 139, 'c₄ = 0', d42Accent, 12, 700, 'middle', true))
  // the cells
  cells.forEach((c) => {
    const cx = c.x + 48
    p.push(`<rect x="${c.x}" y="105" width="96" height="95" rx="6" fill="${d42Accent}" fill-opacity="0.07" stroke="${d42Ink}" stroke-width="1.6"/>`)
    p.push(d42T(cx, 126, c.label, d42Ink, 13, 700))
    p.push(d42T(cx, 150, c.add, d42Ink, 12))
    p.push(d42T(cx, 172, c.out, d42Ink, 11))
    p.push(d42W(cx, 105, cx, 78, d42Accent2))
    p.push(d42T(cx, 66, c.s, d42Accent2, 12.5, 700))
    p.push(d42W(cx - 26, 200, cx - 26, 214, d42Ink, 1.4))
    p.push(d42W(cx + 26, 200, cx + 26, 214, d42Ink, 1.4))
    p.push(d42T(cx - 26, 231, c.a, d42Ink, 11))
    p.push(d42T(cx + 26, 231, c.b, d42Ink, 11))
    p.push(d42T(cx, 256, c.w, d42Muted, 11))
  })
  p.push(d42T(360, 284, 'S₃S₂S₁S₀ = 1010 — the chain computes 0111 + 0011 = 1010', d42Ink, 12.5, 700))
  p.push('</svg>')
  return p.join('')
}

/** Body Figure 3 — the borrow cascade of 0110 − 0011 as a vertical chain. */
export function dld42BorrowSvg(): string {
  const cells = [
    { y: 60, label: 'FS₃', head: '(x₃, y₃, z)', vals: '(0, 0, 0)', x: 'x₃ = 0', yv: 'y₃ = 0', d: 'D₃ = 0' },
    { y: 160, label: 'FS₂', head: '(x₂, y₂, z)', vals: '(1, 0, 1)', x: 'x₂ = 1', yv: 'y₂ = 0', d: 'D₂ = 0' },
    { y: 260, label: 'FS₁', head: '(x₁, y₁, z)', vals: '(1, 1, 1)', x: 'x₁ = 1', yv: 'y₁ = 1', d: 'D₁ = 1' },
    { y: 360, label: 'FS₀', head: '(x₀, y₀, z)', vals: '(0, 1, 0)', x: 'x₀ = 0', yv: 'y₀ = 1', d: 'D₀ = 1' },
  ]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 640 520" role="img" aria-label="Four full-subtractor cells stacked as the borrow cascade of 0110 minus 0011, the borrow rippling upward with values 1, 1, 0">`)
  p.push(d42T(320, 26, '0110 − 0011 — the borrow cascades upward, column by column', d42Ink, 13, 700))
  cells.forEach((c) => {
    p.push(`<rect x="200" y="${c.y}" width="150" height="80" rx="6" fill="${d42Warn}" fill-opacity="0.08" stroke="${d42Ink}" stroke-width="1.6"/>`)
    p.push(d42T(275, c.y + 24, c.label, d42Ink, 13, 700))
    p.push(d42T(275, c.y + 44, c.head + '  →', d42Muted, 10.5))
    p.push(d42T(275, c.y + 62, c.vals, d42Ink, 12.5, 700))
    p.push(d42W(150, c.y + 30, 200, c.y + 30, d42Ink))
    p.push(d42T(142, c.y + 34, c.x, d42Ink, 11.5, 400, 'end'))
    p.push(d42W(150, c.y + 60, 200, c.y + 60, d42Ink))
    p.push(d42T(142, c.y + 64, c.yv, d42Ink, 11.5, 400, 'end'))
    p.push(d42W(350, c.y + 45, 410, c.y + 45, d42Warn, 1.8))
    p.push(`<polygon points="410,${c.y + 41} 418,${c.y + 45} 410,${c.y + 49}" fill="${d42Warn}"/>`)
    p.push(d42T(424, c.y + 49, c.d, d42Ink, 12, 700, 'start'))
  })
  // the borrow chain, bottom to top
  const chain: Array<[number, number, string]> = [[358, 344, '1'], [258, 244, '1'], [158, 144, '0']]
  chain.forEach(([from, to, v]) => {
    p.push(d42W(275, from, 275, to + 4, d42Warn, 2))
    p.push(`<polygon points="271,${to + 7} 279,${to + 7} 275,${to + 1}" fill="${d42Warn}"/>`)
    p.push(d42T(286, (from + to) / 2 + 3, v, d42Warn, 12.5, 700, 'start', true))
  })
  // borrow-out at the top, borrow-in at the bottom
  p.push(d42W(275, 58, 275, 36, d42Warn, 2))
  p.push(`<polygon points="271,39 279,39 275,33" fill="${d42Warn}"/>`)
  p.push(d42T(287, 48, 'borrow-out = 0', d42Warn, 12, 700, 'start', true))
  p.push(d42W(275, 476, 275, 444, d42Warn, 2))
  p.push(`<polygon points="271,447 279,447 275,441" fill="${d42Warn}"/>`)
  p.push(d42T(287, 468, 'borrow-in = 0', d42Warn, 12, 700, 'start', true))
  p.push(d42T(320, 506, 'D₃D₂D₁D₀ = 0011 — 6 − 3 = 3 with borrow-out 0', d42Ink, 12.5, 700))
  p.push('</svg>')
  return p.join('')
}

/** Solution figure — the half adder's four rows beside their arithmetic. */
export function dld42HaGridSvg(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 560 250" role="img" aria-label="Half adder truth table grid showing the sum and carry outputs as the two bits of x plus y">`)
  p.push(d42T(280, 28, "the half adder's four rows — S and C are the two bits of x + y", d42Ink, 13, 700))
  p.push(`<rect x="40" y="48" width="480" height="32" fill="${d42Accent}" fill-opacity="0.1"/>`)
  p.push(`<rect x="40" y="176" width="480" height="32" fill="${d42Success}" fill-opacity="0.1"/>`)
  for (const x of [90, 130, 270, 390]) p.push(d42W(x, 48, x, 208, d42Muted, 1))
  for (const y of [80, 112, 144, 176]) p.push(d42W(40, y, 520, y, d42Muted, 1))
  p.push(`<rect x="40" y="48" width="480" height="160" fill="none" stroke="${d42Ink}" stroke-width="1.6"/>`)
  p.push(d42T(70, 69, 'x', d42Ink, 12, 700))
  p.push(d42T(110, 69, 'y', d42Ink, 12, 700))
  p.push(d42T(200, 69, 'x + y (two bits)', d42Ink, 12, 700))
  p.push(d42T(330, 69, 'S = x ⊕ y', d42Ink, 12, 700))
  p.push(d42T(470, 69, 'C = x · y', d42Ink, 12, 700))
  const rows = [
    ['0', '0', '00', '0', '0'],
    ['0', '1', '01', '1', '0'],
    ['1', '0', '01', '1', '0'],
    ['1', '1', '10', '0', '1'],
  ]
  rows.forEach((r, i) => {
    const by = 101 + i * 32
    const bold = i === 3
    p.push(d42T(70, by, r[0], d42Ink, 12.5, bold ? 700 : 400))
    p.push(d42T(110, by, r[1], d42Ink, 12.5, bold ? 700 : 400))
    p.push(d42T(200, by, r[2], d42Ink, 12.5, bold ? 700 : 400))
    p.push(d42T(330, by, r[3], d42Accent2, 12.5, 700))
    p.push(d42T(470, by, r[4], i === 3 ? d42Success : d42Ink, 12.5, 700))
  })
  p.push(d42T(280, 234, 'only x = y = 1 writes the two-bit result 10 — the one row where the carry fires', d42Muted, 11.5))
  p.push('</svg>')
  return p.join('')
}

/** Solution figure — the three panels of 2's-complement subtraction. */
export function dld42TwosCompSvg(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 720 260" role="img" aria-label="Three panels of 2's complement subtraction: complement 0011 to 1101, add to 0111 giving 1 0100, then discard the carry worth 16 to leave 0100 equals 4">`)
  p.push(d42T(360, 26, 'subtracting by adding: 7 − 3 on the 4-bit chain', d42Ink, 13, 700))
  p.push(`<rect x="16" y="44" width="230" height="198" rx="8" fill="${d42Accent}" fill-opacity="0.05" stroke="${d42Muted}" stroke-width="1.2"/>`)
  p.push(`<rect x="258" y="44" width="200" height="198" rx="8" fill="${d42Accent}" fill-opacity="0.05" stroke="${d42Muted}" stroke-width="1.2"/>`)
  p.push(`<rect x="470" y="44" width="234" height="198" rx="8" fill="${d42Accent}" fill-opacity="0.05" stroke="${d42Muted}" stroke-width="1.2"/>`)
  // panel 1: complement
  p.push(d42T(131, 68, 'step 1 · complement', d42Ink, 12, 700))
  p.push(d42T(120, 102, '0011', d42Ink, 15, 700))
  p.push(d42T(120, 120, '(the subtrahend 3)', d42Muted, 10.5))
  p.push(d42W(120, 132, 120, 146, d42Muted, 1.4))
  p.push(`<polygon points="116,143 124,143 120,150" fill="${d42Muted}"/>`)
  p.push(d42T(146, 142, 'invert each bit', d42Muted, 10.5, 400, 'start'))
  p.push(d42T(120, 172, '1100', d42Ink, 15, 700))
  p.push(d42T(120, 190, "(1's complement)", d42Muted, 10.5))
  p.push(d42W(120, 200, 120, 214, d42Muted, 1.4))
  p.push(`<polygon points="116,211 124,211 120,218" fill="${d42Muted}"/>`)
  p.push(d42T(146, 210, '+ 1', d42Accent, 11.5, 700, 'start'))
  p.push(d42T(120, 230, '1101', d42Accent, 15, 700))
  p.push(d42T(168, 230, "2's complement", d42Muted, 10.5))
  // panel 2: add
  p.push(d42T(358, 68, 'step 2 · add', d42Ink, 12, 700))
  p.push(d42T(400, 104, '0111', d42Ink, 15, 700, 'end'))
  p.push(d42T(358, 126, '(the minuend 7)', d42Muted, 10.5))
  p.push(d42T(322, 146, '+', d42Ink, 13, 700))
  p.push(d42T(400, 146, '1101', d42Accent, 15, 700, 'end'))
  p.push(d42W(330, 156, 400, 156, d42Ink, 1.6))
  p.push(d42T(338, 184, '1', d42Danger, 15, 700))
  p.push(d42T(400, 184, '0100', d42Ink, 15, 700, 'end'))
  p.push(d42T(358, 206, 'the raw five-bit sum', d42Muted, 10.5))
  p.push(d42T(358, 228, '7 + 13 = 16 + 4', d42Ink, 11.5, 700))
  // panel 3: discard
  p.push(d42T(587, 68, 'step 3 · discard the carry', d42Ink, 12, 700))
  p.push(`<rect x="529" y="102" width="24" height="26" rx="4" fill="none" stroke="${d42Danger}" stroke-width="1.4" stroke-dasharray="4 3"/>`)
  p.push(d42T(541, 121, '1', d42Danger, 16, 700))
  p.push(d42T(600, 121, '0100', d42Ink, 16, 700))
  p.push(d42W(553, 138, 553, 150, d42Muted, 1.4))
  p.push(`<polygon points="549,147 557,147 553,154" fill="${d42Muted}"/>`)
  p.push(d42T(571, 148, 'drop the 16', d42Muted, 10.5, 400, 'start'))
  p.push(d42T(587, 182, '0100 = 4', d42Success, 15, 700))
  p.push(d42T(587, 210, '= 7 − 3', d42Ink, 13, 700))
  p.push(d42T(587, 232, "the engine's pinned identity", d42Muted, 10.5))
  p.push('</svg>')
  return p.join('')
}

/** Solution figure — the gate census of the two full-adder forms. */
export function dld42CensusSvg(): string {
  const p: string[] = []
  p.push(`<svg viewBox="0 0 640 300" role="img" aria-label="Bar chart of the gate census: the XOR form spends 2 XOR, 2 AND and 1 OR gates against the SOP form's 7 AND and 2 OR gates">`)
  p.push(d42T(320, 24, 'the same eight rows, two price tags — 5 gates vs 9', d42Ink, 13, 700))
  p.push(`<rect x="150" y="40" width="12" height="12" fill="${d42Accent}" fill-opacity="0.18" stroke="${d42Accent}" stroke-width="1.4"/>`)
  p.push(d42T(168, 50, 'XOR form: 2 XOR + 2 AND + 1 OR = 5 gates', d42Ink, 11.5))
  p.push(`<rect x="150" y="58" width="12" height="12" fill="${d42Warn}" fill-opacity="0.18" stroke="${d42Warn}" stroke-width="1.4"/>`)
  p.push(d42T(168, 68, 'SOP form: 7 AND + 2 OR = 9 gates', d42Ink, 11.5))
  const rows: Array<{ label: string; cy: number; xorCount: number; sopCount: number }> = [
    { label: 'XOR gates', cy: 115, xorCount: 2, sopCount: 0 },
    { label: 'AND gates', cy: 170, xorCount: 2, sopCount: 7 },
    { label: 'OR gates', cy: 225, xorCount: 1, sopCount: 2 },
  ]
  rows.forEach((r) => {
    p.push(d42T(170, r.cy + 4, r.label, d42Ink, 12, 400, 'end'))
    p.push(`<rect x="180" y="${r.cy - 23}" width="${r.xorCount * 38}" height="20" fill="${d42Accent}" fill-opacity="0.18" stroke="${d42Accent}" stroke-width="1.4"/>`)
    p.push(d42T(180 + r.xorCount * 38 + 10, r.cy - 8, String(r.xorCount), d42Accent, 12, 700, 'start', true))
    if (r.sopCount > 0) {
      p.push(`<rect x="180" y="${r.cy + 3}" width="${r.sopCount * 38}" height="20" fill="${d42Warn}" fill-opacity="0.18" stroke="${d42Warn}" stroke-width="1.4"/>`)
      p.push(d42T(180 + r.sopCount * 38 + 10, r.cy + 18, String(r.sopCount), d42Warn, 12, 700, 'start', true))
    } else {
      p.push(d42T(192, r.cy + 18, '0', d42Warn, 12, 700, 'start', true))
    }
  })
  p.push(d42T(320, 268, 'the SOP form pays 4×3-input AND for S = Σ(1,2,4,7)', d42Muted, 11.5))
  p.push(d42T(320, 286, 'and 3×3-input AND for C = Σ(3,5,6,7) — plus the two ORs', d42Muted, 11.5))
  p.push('</svg>')
  return p.join('')
}

/* =====================================================================
 * LESSON BLOCKS — FIRST THIRD
 * ===================================================================== */

export const blocks42a: Block[] = [
  {
    kind: 'heading',
    text: 'The First Circuits That Compute',
  },
  {
    kind: 'para',
    text: "Lesson 4.1 turned design into a discipline: state the problem in words, count the inputs and the outputs, assign symbols, derive the truth table, simplify every output, and only then draw the diagram. Its practice circuits were a voter and a guard — useful, but nobody would call them arithmetic. This lesson points the same six-step machinery at the oldest computational task there is: addition. The result is a family of small circuits — the half adder, the full adder, the ripple carry adder, and their subtractor mirrors — that genuinely compute, in the strict sense that the bit patterns on their outputs are the binary digits of an arithmetic answer. Everything here remains combinational: no clocks, no feedback, no memory, just truth tables and gates, exactly the equipment that chapter 2 and chapter 3 issued to us.",
  },
  {
    kind: 'para',
    text: "One structural novelty deserves the stage before any circuit does: a design may have several outputs. The voter of 4.1 had a single output line, so its truth table carried a single result column. An adder cannot live with one column, because binary addition overflows a single bit: adding two bits can produce the two-bit answer $10$. The discipline that survives the generalization is simple and worth stating precisely — every output gets its own column in the same truth table, every column is simplified as its own Boolean function, and all the resulting expressions are drawn together in one shared diagram. The half adder will carry two output columns, the full adder two, and the 4-bit parallel adder we build toward carries nine inputs — eight operand bits plus the incoming carry — and five outputs: four sum bits and the final carry. The truth table grows wide; it never grows dishonest.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The same bits, read two ways',
    text: "A wire inside an adder lives a double life. Physically it carries a Boolean value — a 0 or a 1 that logic gates consume. Arithmetically it is a digit with a weight: the S output of the cell in column i is worth $2^i$, and the carry out of that column is worth $2^{i+1}$. The engine that pinned this lesson's tables checked both readings at once — every row of the full adder's table was verified as Boolean algebra and, separately, as the exact arithmetic of $x + y + z$, a count check on all eight rows. Nothing in the gates knows any arithmetic; the arithmetic is a property of how we wire and read them. Hold both readings in view at once — it is the deepest habit of this chapter, and computer architecture later builds on it wholesale.",
  },
  {
    kind: 'para',
    text: "There is also a promissory note to cash. Lesson 4.1's analysis flagship was the function $F = (a'b + ab')(a + b)$, and the engine collapsed it to a single exclusive-OR, remarking that the circuit was 'a half adder's sum' and moving on. This lesson is where that remark becomes a design. We approach from the specification side this time: not 'here is a diagram, what does it do' but 'here is an arithmetic task, what is the diagram'. Analysis and design are the two directions of the same street, and the adder is the canonical address on that street.",
  },
  {
    kind: 'heading',
    text: 'The Half Adder: Two Outputs From Four Rows',
  },
  {
    kind: 'para',
    text: "Take the verbal specification first, exactly as the design procedure demands: add two binary digits. There are four cases — $0 + 0 = 0$, $0 + 1 = 1$, $1 + 0 = 1$, and $1 + 1 = 10$. The first three results fit in a single bit; the fourth does not. So the specification itself forces the output count: two inputs, call them x and y, and two outputs — S for the sum bit, the low-order digit of the answer, and C for the carry bit, the high-order digit. No simplification trick can dodge this; the information content of 'the answer is 2' is one bit more than a single wire can hold. Assign the symbols, and the truth table writes itself down in four rows.",
  },
  {
    kind: 'table',
    caption: "The half adder's truth table: the S column [0, 1, 1, 0] and the C column [0, 0, 0, 1], engine-pinned — every row is the arithmetic x + y written as the two bits C S.",
    head: ['x', 'y', 'S (sum bit)', 'C (carry bit)'],
    rows: [
      ['0', '0', '0', '0'],
      ['0', '1', '1', '0'],
      ['1', '0', '1', '0'],
      ['1', '1', '0', '1'],
    ],
  },
  {
    kind: 'para',
    text: "Now read the two output columns as Boolean functions, one at a time. The S column is 1 exactly on the rows where precisely one input is 1 — the signature of the exclusive-OR that chapter 2 first built as $x'y + xy'$ and then compressed to a single gate. The C column is 1 exactly when both inputs are 1 — the plain AND. In the Σ-language of lesson 2.3, $S = \\Sigma(1, 2)$ and $C = \\Sigma(3)$ on the two-variable minterm numbering, and the maps of lesson 3.1 confirm the prices: S's two 1s sit on a diagonal, adjacent to nothing, so nothing simplifies; C's single 1 sits alone in its cell. The half adder is the rare circuit whose minimal form you can read off without lifting a pencil.",
  },
  {
    kind: 'equation',
    latex: "S = x \\oplus y = x'y + xy', \\qquad C = x \\cdot y",
    note: "The half adder: one XOR gate, one AND gate — two gates for two outputs, with the XOR available as the 4-NAND construction of lesson 2.4 whenever the parts bin stocks only NANDs.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Design the half adder from its verbal specification.',
    steps: [
      "Take the specification — add the bits x and y — and count: two inputs, and an answer that can reach the value 2, so two outputs, S and C.",
      "So list the four rows: (0, 0) gives S = 0, C = 0; (0, 1) gives S = 1, C = 0; (1, 0) gives S = 1, C = 0; (1, 1) gives S = 0, C = 1 — the pinned columns [0, 1, 1, 0] and [0, 0, 0, 1].",
      "Now read each column separately: S fires on exactly one 1 among the inputs — $S = x \\oplus y$; C fires only when both inputs are 1 — $C = xy$.",
      "Check the arithmetic row by row: the two output bits read as the binary numbers 00, 01, 01 and 10 — that is 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and 1 + 1 = 2, high bit first, every single time.",
      "Hence the diagram is one XOR and one AND fed in parallel from the same two wires — the smallest circuit in this book that computes a number.",
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'half adder', def: "The combinational circuit that adds two bits x and y and reports the two-bit result through the outputs S = x ⊕ y and C = xy." },
      { term: 'sum bit', def: 'The low-order output of an adding circuit — for the half adder, the XOR of the two inputs.' },
      { term: 'carry bit', def: 'The high-order output of an adding circuit, handed to the next-higher column; for the half adder, the AND of the two inputs.' },
      { term: 'two-output discipline', def: 'The rule that a circuit with several outputs carries one truth-table column per output; each column is simplified as its own function, and all are drawn in one shared diagram.' },
      { term: 'full adder', def: 'The combinational circuit that adds three bits — the operands x and y plus the incoming carry z — producing S = x ⊕ y ⊕ z and C = xy + xz + yz.' },
      { term: 'gate census', def: 'The counted bill of gates an implementation spends, compared across implementations of the same table — the designer\u2019s honest price tag.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why "half"?',
    text: "The name is bookkeeping, not an insult. A half adder is a complete, correct circuit for its two-input job; what it lacks is the third input — the carry arriving from the next-lower column — and that lack is exactly what disqualifies it from serving inside a multi-column addition. The 'half' is settled in the very next section: two half adders, wired with a single OR gate, make one full adder. The naming pattern repeats across digital design — half subtractor and full subtractor follow the same arithmetic — and it pays to read each 'half' as 'missing the incoming link of the chain'.",
  },
  {
    kind: 'para',
    text: "Notice, too, what the two forms of the half adder say about the theory we already own. The sum-of-products form $S = x'y + xy'$ is a two-level circuit — an AND plane feeding an OR plane — and lesson 3.3's law manufactures its NAND–NAND twin gate for gate. The XOR form is multilevel: the exclusive-OR gate is itself a small network, the four NANDs of lesson 2.4, and it beats the flat form on both gate count and wiring. Chapter 3 promised minimality within two levels; the adder is the first place where leaving two levels pays, and lesson 4.4 will raise multilevel design to a discipline of its own. Arithmetic, it turns out, is where the flat theory meets its honest limits.",
  },
  {
    kind: 'formula',
    name: 'Half adder',
    latex: "S = x \\oplus y, \\quad C = x\\,y",
    note: "Two inputs, two outputs: the XOR is the sum, the AND is the carry. With NAND stock only, lesson 2.4's four-NAND XOR builds S, and one more NAND makes C from the same two wires.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two columns, two functions — do not merge them',
    text: "The classic beginner error treats S and C as one answer written sideways and then 'simplifies' them together. They are independent functions that share inputs and nothing else: S = [0, 1, 1, 0] against C = [0, 0, 0, 1], in agreement on exactly one row of four. Each column gets its own map, its own equation and its own gate group. The second classic error writes S = x + y with an OR gate: on x = y = 1 the OR answers 1, but the arithmetic answers 10 — the OR loses the very carry the AND is busy producing. The two gates together are not redundant; they are the two halves of the number.",
  },
  {
    kind: 'heading',
    text: 'The Full Adder: Two Forms of One Carry',
  },
  {
    kind: 'para',
    text: "A single column of a real addition never stands alone. Column i of an n-bit sum must add three bits: its own operand bits $a_i$ and $b_i$, plus the carry produced by column $i - 1$. The half adder has no socket for that third bit, and wiring two half adders side by side will not create one — a genuine three-input circuit is needed. So the specification grows: inputs x, y and z (z for the incoming carry), outputs S and C as before. The arithmetic now ranges from $0 + 0 + 0 = 0$ up to $1 + 1 + 1 = 11$ — every value from 0 to 3 — and the two output digits C and S spell that value in binary. Eight input rows, one per combination, and the table fills itself by arithmetic.",
  },
  {
    kind: 'table',
    caption: "The full adder's eight rows, engine-verified twice over — once as Boolean columns, once as the exact arithmetic of x + y + z (a count check on every row): S = [0, 1, 1, 0, 1, 0, 0, 1], C = [0, 0, 0, 1, 0, 1, 1, 1].",
    head: ['x', 'y', 'z (carry-in)', 'S (sum)', 'C (carry-out)'],
    rows: [
      ['0', '0', '0', '0', '0'],
      ['0', '0', '1', '1', '0'],
      ['0', '1', '0', '1', '0'],
      ['0', '1', '1', '0', '1'],
      ['1', '0', '0', '1', '0'],
      ['1', '0', '1', '0', '1'],
      ['1', '1', '0', '0', '1'],
      ['1', '1', '1', '1', '1'],
    ],
  },
  {
    kind: 'para',
    text: "Read the columns with 2.3's minterm lists in hand. The S column is 1 exactly where an odd number of inputs is 1 — the rows 001, 010, 100 and 111, which is $S = \\Sigma(1, 2, 4, 7)$ on the three-variable numbering — and that is the parity pattern, the exclusive-OR of all three inputs. The C column is 1 exactly where two or more inputs are 1 — $C = \\Sigma(3, 5, 6, 7)$ — the majority pattern. And majority should ring a bell from two sections away in this chapter: 4.1's design flagship was the voter $M = ab + ac + bc = \\Sigma(3, 5, 6, 7)$, engine-verified there on all eight rows. The full adder's carry is that same voter wearing arithmetic clothes: any two of the three inputs carry the vote.",
  },
  {
    kind: 'equation',
    latex: "S = x \\oplus y \\oplus z = \\Sigma(1,2,4,7), \\qquad C = xy + xz + yz = \\Sigma(3,5,6,7)",
    note: "The full adder's pinned pair. S is the odd-count pattern that lesson 4.5 will claim for the parity family; C is the majority vote — lesson 4.1's voter on the wires (x, y, z).",
  },
  {
    kind: 'para',
    text: "The maps of 3.1 and 3.2 price both readings. On S's map the four 1s stand at a checkerboard's spacing: $m_1$ touches none of $m_2$, $m_4$ or $m_7$, and likewise all around — no two are adjacent, no group forms, and S keeps all four of its three-literal minterms in any two-level form. Lesson 4.5 will return to this very pattern as the odd function; it is the same odd-versus-even head-count that lesson 1.5's parity bit kept over data words, now doing addition. On C's map the four 1s close three overlapping pairs — $m_3$ with $m_7$ across the constant x, $m_5$ with $m_7$ across y, $m_6$ with $m_7$ across z — reading $C = xy + xz + yz$ at six literals: exactly the voter's factored price, which 4.1's engine measured as a halving from the Σ-list's twelve literals. One table, two map personalities: a column that refuses to simplify and a column that simplifies halfway. The circuit's best implementation comes from respecting both.",
  },
  {
    kind: 'para',
    text: "There is a second, factored way to write the carry, and it is the one hardware prefers. Instead of the voter's three symmetric products, collect the terms that mention z and write $C = xy + z(x \\oplus y)$. Read it as a sentence: the column carries if both operand bits are 1 — that product needs no help from anyone — or if the incoming carry z meets operands that disagree, because disagreeing operands sum to 1 and $1 + 1 = 10$ makes a carry. The identity between the two dresses is pure chapter-2 algebra, worth one derivation block of its own, and the engine has certified it row by row on all eight rows.",
  },
  {
    kind: 'derivation',
    title: 'One carry, two dresses',
    statement: "Show that the voter form and the factored form of the full adder's carry are the same function: $xy + z(x \\oplus y) = xy + xz + yz$.",
    steps: [
      {
        label: 'Expand the XOR',
        formula: "z(x \\oplus y) = z(x'y + xy') = x'yz + xy'z",
        explanation: "Substitute the sum-of-products shape of the exclusive-OR from chapter 2 and distribute z across both minterm-shaped products.",
      },
      {
        label: 'Absorb the x-pair',
        formula: "xy + x'yz = xy + yz",
        explanation: "The absorption law $A + A'B = A + B$ of chapter 2, with A = xy and B = yz: a product already covered needs no help from its complemented cousin.",
      },
      {
        label: 'Absorb the y-pair',
        formula: "xy + xy'z = xy + xz",
        explanation: "The same law with the roles of x and y exchanged — the second complemented product also collapses into a two-literal term.",
      },
      {
        label: 'Collect',
        formula: "xy + yz + xz",
        explanation: "Both surviving newcomers are two-literal terms; together with the untouched xy they are exactly the voter form, term for term.",
      },
    ],
    result: "$C = xy + z(x \\oplus y) = xy + xz + yz$ — one function in two dresses, agreeing on all eight rows (engine-checked); the factored dress is the wiring the next construction wears.",
  },
  {
    kind: 'para',
    text: "The factored form is more than algebra — it is a wiring instruction. Split it at the parentheses: a first circuit computes $S_1 = x \\oplus y$ and $C_1 = xy$, which is a half adder verbatim; a second circuit computes $S = S_1 \\oplus z$ and $C_2 = S_1 \\cdot z$, a second half adder taking the first one's sum and the incoming carry; and one OR gate finishes the job with $C = C_1 + C_2$. Two half adders and an OR gate: the 'half' of the half adder is paid off, the name 'full adder' is earned, and the engine has verified the whole five-signal chain — $S_1$, $C_1$, $S$, $C_2$, $C$ — on all eight input rows. Figure 1 draws the construction with every interior signal labelled on a real input row.",
  },
  {
    kind: 'figure',
    caption: "Figure 1. The full adder as two half adders and one OR gate, evaluated on the input row x = 1, y = 1, z = 1: HA₁ produces S₁ = 0 and C₁ = 1, HA₂ produces S = 1 and C₂ = 0, and the OR gate melds C₁ + C₂ = 1 — the table's row 111, where the whole carry is the generated C₁.",
    svg: dld42FaTwoHaSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Evaluate the two-half-adder construction on the row x = 1, y = 1, z = 1.',
    steps: [
      "Take HA₁ on the operands: $S_1 = x \\oplus y = 1 \\oplus 1 = 0$ and $C_1 = x \\cdot y = 1$ — the operands agree, so their sum bit is 0 and they generate a carry on their own.",
      "Now HA₂ on the half-sum and the carry: $S = S_1 \\oplus z = 0 \\oplus 1 = 1$ and $C_2 = S_1 \\cdot z = 0 \\cdot 1 = 0$ — the incoming carry meets a settled 0, so it lands in the sum and generates nothing.",
      "Check the OR: $C = C_1 + C_2 = 1 + 0 = 1$ — on this row the entire carry is the generated $C_1$.",
      "Hence the chain answers S = 1, C = 1 on the inputs (1, 1, 1), and the arithmetic agrees: $1 + 1 + 1 = 11$ in binary — sum digit 1, carry digit 1, the table's bottom row.",
    ],
  },
  {
    kind: 'para',
    text: "Count the hardware, because the two implementations of the same eight-row table price very differently. The two-half-adder form spends two exclusive-OR gates, two AND gates and one OR gate — five gates in all, with the signal $S_1$ shared: HA₁'s sum output feeds both HA₂'s input and the $C_2$ product, and that sharing is where the savings live. The two-level SOP form that 3.3's law would ship spends nine: S's four minterms $\\Sigma(1, 2, 4, 7)$ need four 3-input AND gates into one 4-input OR, and C's $\\Sigma(3, 5, 6, 7)$ needs three 3-input AND gates into one 3-input OR. Nothing is wrong with either circuit — both match the table on all eight rows — but the census is the census: five beats nine, and the beating is done by a multilevel trick, the shared XOR, that no two-level law can express.",
  },
  {
    kind: 'table',
    caption: "Two implementations of the full adder's table, censused: the multilevel XOR form shares S₁ and spends 5 gates; the two-level SOP form honors 3.3's law and spends 9.",
    head: ['Implementation', 'Sum circuit S', 'Carry circuit C', 'Census'],
    rows: [
      ['XOR form — two half adders + one OR', '$S_1 = x \\oplus y$ shared; $S = S_1 \\oplus z$', '$C_1 = xy$; $C_2 = S_1 z$; $C = C_1 + C_2$', '2 XOR + 2 AND + 1 OR = 5 gates'],
      ['SOP form — two-level, per 3.3', '$\\Sigma(1,2,4,7)$: 4×3-input AND + 1×4-input OR', '$\\Sigma(3,5,6,7)$: 3×3-input AND + 1×3-input OR', '7 AND + 2 OR = 9 gates'],
    ],
  },
  {
    kind: 'para',
    text: "One cell adds one column. Numbers have many columns, so the next question is mechanical: how do the cells cooperate? The answer is the simplest possible contract — the carry-out of each cell becomes the carry-in of the cell one weight higher, and nothing else crosses between cells. That single wire per boundary is the whole interconnect, and it gives the architecture its name: the carry ripples from column to column. How fast it ripples, and why that speed is the honest price of the simplicity, is the subject of the next section.",
  },
]
