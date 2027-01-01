
// The unanimity map builder (used by exercise L1-2)
function dld41UnanimityMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const ink = '#1e293b'
  const muted = '#64748b'
  const success = '#059669'
  let g = ''
  const cells: [string, number, number, boolean][] = [
    ['0', 0, 0, true], ['1', 0, 1, false], ['3', 0, 2, false], ['2', 0, 3, false],
    ['4', 1, 0, false], ['5', 1, 1, false], ['7', 1, 2, true], ['6', 1, 3, false],
  ]
  cells.forEach((c) => {
    const x = 40 + c[2] * 30
    const y = 52 + c[1] * 30
    if (c[3]) g += `<rect x="${x}" y="${y}" width="30" height="30" fill="${success}" fill-opacity="0.16"></rect>`
    g += `<rect x="${x}" y="${y}" width="30" height="30" fill="none" stroke="${muted}" stroke-width="1"></rect>`
    g += `<text x="${x + 15}" y="${y + 20}" font-size="11" fill="${c[3] ? ink : muted}" text-anchor="middle" ${halo}>${c[0]}</text>`
  })
  g += `<text x="100" y="42" font-size="10" fill="${muted}" text-anchor="middle" ${halo}>00&#160;&#160;01&#160;&#160;11&#160;&#160;10</text>`
  g += `<text x="32" y="71" font-size="10" fill="${muted}" text-anchor="end" ${halo}>a=0</text>`
  g += `<text x="32" y="101" font-size="10" fill="${muted}" text-anchor="end" ${halo}>a=1</text>`
  g += `<text x="100" y="128" font-size="10.5" fill="${muted}" text-anchor="middle" ${halo}>U = Σ(0, 7) — two isolated ones, no adjacency</text>`
  return `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-variable map of the unanimity function with isolated ones at minterms 0 and 7">
<g font-family="ui-sans-serif, system-ui, sans-serif">
${g}
</g>
</svg>`
}

// ==================== seat 42 — part-dld42-a.ts ====================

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
  p.push(d42T(320, 20, 'the same eight rows, two price tags — 5 gates vs 9', d42Ink, 13, 700))
  p.push(`<rect x="150" y="30" width="12" height="12" fill="${d42Accent}" fill-opacity="0.18" stroke="${d42Accent}" stroke-width="1.4"/>`)
  p.push(d42T(168, 40, 'XOR form: 2 XOR + 2 AND + 1 OR = 5 gates', d42Ink, 11.5, 400, 'start'))
  p.push(`<rect x="150" y="48" width="12" height="12" fill="${d42Warn}" fill-opacity="0.18" stroke="${d42Warn}" stroke-width="1.4"/>`)
  p.push(d42T(168, 58, 'SOP form: 7 AND + 2 OR = 9 gates', d42Ink, 11.5, 400, 'start'))
  const rows: Array<{ label: string; cy: number; xorCount: number; sopCount: number }> = [
    { label: 'XOR gates', cy: 116, xorCount: 2, sopCount: 0 },
    { label: 'AND gates', cy: 172, xorCount: 2, sopCount: 7 },
    { label: 'OR gates', cy: 228, xorCount: 1, sopCount: 2 },
  ]
  rows.forEach((r) => {
    p.push(d42T(170, r.cy + 4, r.label, d42Ink, 12, 400, 'end'))
    p.push(`<rect x="180" y="${r.cy - 23}" width="${r.xorCount * 38}" height="20" fill="${d42Accent}" fill-opacity="0.18" stroke="${d42Accent}" stroke-width="1.4"/>`)
    p.push(d42T(180 + r.xorCount * 38 + 14, r.cy - 8, String(r.xorCount), d42Accent, 12, 700, 'start', true))
    if (r.sopCount > 0) {
      p.push(`<rect x="180" y="${r.cy + 3}" width="${r.sopCount * 38}" height="20" fill="${d42Warn}" fill-opacity="0.18" stroke="${d42Warn}" stroke-width="1.4"/>`)
      p.push(d42T(180 + r.sopCount * 38 + 14, r.cy + 18, String(r.sopCount), d42Warn, 12, 700, 'start', true))
    } else {
      p.push(d42T(196, r.cy + 18, 'SOP: none', d42Muted, 11, 400, 'start', true))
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
    text: "Lesson 4.1 made design into a step-by-step recipe: say the problem in words, count the inputs and the outputs, assign symbols, derive the truth table, simplify every output, and only then draw the diagram. Its practice circuits were a voter and a guard. Useful — but nobody would call them arithmetic. This lesson points the same six-step machinery at the oldest computing job of all: addition. Think of two toy boxes of counting blocks. Pour one box into the other. The total is the answer. The result is a family of small circuits — the **half adder**, the **full adder**, the **ripple carry adder**, and their subtractor mirrors — that genuinely compute. In the strict sense, the bit patterns on their outputs are the binary digits of an arithmetic answer. Everything here remains **combinational**: no clocks, no feedback, no memory. Just truth tables and gates. Exactly the equipment that chapter 2 and chapter 3 issued to us.",
  },
  {
    kind: 'para',
    text: "One structural novelty deserves the stage before any circuit does: a design may have several outputs. The voter of 4.1 had a single output line. So its truth table carried a single result column. An adder cannot live with one column. Why? Because binary addition overflows a single bit: adding two bits can produce the two-bit answer $10$. One little box cannot hold it; you need two. The discipline that survives the generalization is simple, and worth stating precisely. Every output gets its own column in the same truth table. Every column is simplified as its own Boolean function. All the resulting expressions are drawn together in one shared diagram. The half adder will carry two output columns, the full adder two. And the 4-bit parallel adder we build toward carries nine inputs — eight operand bits plus the incoming carry — and five outputs: four sum bits and the final carry. The truth table grows wide; it never grows dishonest.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The same bits, read two ways',
    text: "A wire inside an adder lives a double life. Physically it carries a Boolean value — a 0 or a 1 that logic gates consume. Arithmetically it is a digit with a weight. The S output of the cell in column i is worth $2^i$. The carry out of that column is worth $2^{i+1}$. The engine that pinned this lesson's tables checked both readings at once. Every row of the full adder's table was verified as Boolean algebra and, separately, as the exact arithmetic of $x + y + z$ — a count check on all eight rows. Nothing in the gates knows any arithmetic. The arithmetic is a property of how we wire and read them. Hold both readings in view at once. It is the deepest habit of this chapter, and computer architecture later builds on it wholesale.",
  },
  {
    kind: 'para',
    text: "There is also a promissory note to cash. Lesson 4.1's analysis flagship was the function $F = (a'b + ab')(a + b)$, and the engine collapsed it to a single **exclusive-OR** — the gate that answers 1 when its two inputs disagree. It remarked that the circuit was 'a half adder's sum' and moved on. This lesson is where that remark becomes a design. This time we approach from the specification side: not 'here is a diagram, what does it do' but 'here is an arithmetic task, what is the diagram'. Analysis and design are the two directions of the same street. The adder is the canonical address on that street.",
  },
  {
    kind: 'heading',
    text: 'The Half Adder: Two Outputs From Four Rows',
  },
  {
    kind: 'para',
    text: "Take the verbal specification first, exactly as the design procedure demands: add two binary digits. Picture two light switches. Each one is off (0) or on (1). Now add them. There are four cases — $0 + 0 = 0$, $0 + 1 = 1$, $1 + 0 = 1$, and $1 + 1 = 10$. The first three results fit in a single bit; the fourth does not. So the specification itself forces the output count: two inputs, call them x and y, and two outputs — S for the **sum bit**, the low-order digit of the answer, and C for the **carry bit**, the high-order digit. No simplification trick can dodge this. The information content of 'the answer is 2' is one bit more than a single wire can hold. Assign the symbols, and the truth table writes itself down in four rows.",
  },
  {
    kind: 'table',
    caption: "The half adder's truth table: the S column [0, 1, 1, 0] and the C column [0, 0, 0, 1], engine-pinned. Every row is the arithmetic x + y written as the two bits C S.",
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
    text: "Now read the two output columns as Boolean functions, one at a time. The S column is 1 exactly on the rows where precisely one input is 1 — the signature of the exclusive-OR. Chapter 2 first built that pattern as $x'y + xy'$ and then compressed it to a single gate. The C column is 1 exactly when both inputs are 1 — the plain AND. In the Σ-language of lesson 2.3, $S = \\Sigma(1, 2)$ and $C = \\Sigma(3)$ on the two-variable minterm numbering. The maps of lesson 3.1 confirm the prices. S's two 1s sit on a diagonal, adjacent to nothing, so nothing simplifies. C's single 1 sits alone in its cell. The half adder is the rare circuit whose minimal form you can read off without lifting a pencil.",
  },
  {
    kind: 'equation',
    latex: "S = x \\oplus y = x'y + xy', \\qquad C = x \\cdot y",
    note: "The half adder: one XOR gate, one AND gate — two gates for two outputs. Whenever the parts bin stocks only NANDs, the XOR is available as the 4-NAND construction of lesson 2.4.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Design the half adder from its verbal specification.',
    steps: [
      "Take the specification — add the bits x and y — and count. Two inputs. And an answer that can reach the value 2, so two outputs: S and C.",
      "So list the four rows: (0, 0) gives S = 0, C = 0; (0, 1) gives S = 1, C = 0; (1, 0) gives S = 1, C = 0; (1, 1) gives S = 0, C = 1 — the pinned columns [0, 1, 1, 0] and [0, 0, 0, 1].",
      "Now read each column separately: S fires on exactly one 1 among the inputs — $S = x \\oplus y$; C fires only when both inputs are 1 — $C = xy$.",
      "Check the arithmetic row by row: the two output bits read as the binary numbers 00, 01, 01 and 10. That is 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and 1 + 1 = 2 — high bit first, every single time.",
      "Hence the diagram is one XOR and one AND fed in parallel from the same two wires — the smallest circuit in this book that computes a number.",
    ],
  },
  {
    kind: 'terms',
    items: [
      { term: 'half adder', def: "A combinational circuit — just gates, no memory — that adds two bits x and y. It reports the two-bit result through the outputs S = x ⊕ y and C = xy." },
      { term: 'sum bit', def: 'The low-order digit of an adding circuit\u2019s answer — for the half adder, the XOR of the two inputs.' },
      { term: 'carry bit', def: 'The high-order digit of an adding circuit\u2019s answer, handed to the next-higher column — for the half adder, the AND of the two inputs.' },
      { term: 'two-output discipline', def: 'The rule for a circuit with several outputs: one truth-table column per output. Each column is simplified as its own function, and all are drawn in one shared diagram.' },
      { term: 'full adder', def: 'The combinational circuit that adds three bits — the operands x and y plus the incoming carry z. It produces S = x ⊕ y ⊕ z and C = xy + xz + yz.' },
      { term: 'gate census', def: 'The counted bill of gates an implementation spends, compared across implementations of the same table — the designer\u2019s honest price tag. Count it, and you know which circuit is cheaper.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Why "half"?',
    text: "The name is bookkeeping, not an insult. A half adder is a complete, correct circuit for its two-input job. What it lacks is the third input — the carry arriving from the next-lower column. And that lack is exactly what disqualifies it from serving inside a multi-column addition. The 'half' is settled in the very next section: two half adders, wired with a single OR gate, make one full adder. The naming pattern repeats across digital design — half subtractor and full subtractor follow the same arithmetic. Read each 'half' as 'missing the incoming link of the chain'.",
  },
  {
    kind: 'para',
    text: "Notice, too, what the two forms of the half adder say about the theory we already own. The sum-of-products form $S = x'y + xy'$ is a two-level circuit — an AND plane feeding an OR plane. Lesson 3.3's law manufactures its NAND–NAND twin, gate for gate. The XOR form is multilevel: the exclusive-OR gate is itself a small network — the four NANDs of lesson 2.4 — and it beats the flat form on both gate count and wiring. Chapter 3 promised minimality within two levels. The adder is the first place where leaving two levels pays. Lesson 4.4 will raise multilevel design to a discipline of its own. Arithmetic, it turns out, is where the flat theory meets its honest limits.",
  },
  {
    kind: 'formula',
    name: 'Half adder',
    latex: "S = x \\oplus y, \\quad C = x\\,y",
    note: "Two inputs, two outputs: the XOR is the sum, the AND is the carry. With NAND stock only, lesson 2.4's four-NAND XOR builds S. One more NAND makes C from the same two wires.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Two columns, two functions — do not merge them',
    text: "The classic beginner error treats S and C as one answer written sideways, and then 'simplifies' them together. They are independent functions. They share inputs and nothing else: S = [0, 1, 1, 0] against C = [0, 0, 0, 1] — in agreement on exactly one row of four. Each column gets its own map, its own equation and its own gate group. The second classic error writes S = x + y with an OR gate. On x = y = 1 the OR answers 1, but the arithmetic answers 10 — the OR loses the very carry the AND is busy producing. The two gates together are not redundant. They are the two halves of the number.",
  },
  {
    kind: 'heading',
    text: 'The Full Adder: Two Forms of One Carry',
  },
  {
    kind: 'para',
    text: "A single column of a real addition never stands alone. Column i of an n-bit sum must add three bits: its own operand bits $a_i$ and $b_i$, plus the carry produced by column $i - 1$. It is like sharing candy between columns: one column may owe the next, and the debt must be paid before that next column can finish. The half adder has no socket for that third bit. And wiring two half adders side by side will not create one — a genuine three-input circuit is needed. So the specification grows: inputs x, y and z (z for the incoming carry), outputs S and C as before. The arithmetic now ranges from $0 + 0 + 0 = 0$ up to $1 + 1 + 1 = 11$ — every value from 0 to 3. The two output digits C and S spell that value in binary. Eight input rows, one per combination, and the table fills itself by arithmetic.",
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
    text: "Read the columns with 2.3's minterm lists in hand. The S column is 1 exactly where an odd number of inputs is 1 — the rows 001, 010, 100 and 111, which is $S = \\Sigma(1, 2, 4, 7)$ on the three-variable numbering. That is the parity pattern — the exclusive-OR of all three inputs. The C column is 1 exactly where two or more inputs are 1 — $C = \\Sigma(3, 5, 6, 7)$. That is the majority pattern: most of the inputs win. And majority should ring a bell from two sections away in this chapter. 4.1's design flagship was the voter $M = ab + ac + bc = \\Sigma(3, 5, 6, 7)$, engine-verified there on all eight rows. The full adder's carry is that same voter wearing arithmetic clothes: any two of the three inputs carry the vote.",
  },
  {
    kind: 'equation',
    latex: "S = x \\oplus y \\oplus z = \\Sigma(1,2,4,7), \\qquad C = xy + xz + yz = \\Sigma(3,5,6,7)",
    note: "The full adder's pinned pair. S is the odd-count pattern that lesson 4.5 will claim for the parity family. C is the majority vote — lesson 4.1's voter on the wires (x, y, z).",
  },
  {
    kind: 'para',
    text: "The maps of 3.1 and 3.2 price both readings. On S's map the four 1s stand at a checkerboard's spacing: $m_1$ touches none of $m_2$, $m_4$ or $m_7$, and likewise all around. No two are adjacent, no group forms, and S keeps all four of its three-literal minterms in any two-level form. Lesson 4.5 will return to this very pattern as the odd function. It is the same odd-versus-even head-count that lesson 1.5's parity bit kept over data words, now doing addition. On C's map the four 1s close three overlapping pairs — $m_3$ with $m_7$ across the constant x, $m_5$ with $m_7$ across y, $m_6$ with $m_7$ across z — reading $C = xy + xz + yz$ at six literals. That is exactly the voter's factored price, which 4.1's engine measured as a halving from the Σ-list's twelve literals. One table, two map personalities: a column that refuses to simplify, and a column that simplifies halfway. The circuit's best implementation comes from respecting both.",
  },
  {
    kind: 'para',
    text: "There is a second, factored way to write the carry, and it is the one hardware prefers. Instead of the voter's three symmetric products, collect the terms that mention z and write $C = xy + z(x \\oplus y)$. Read it as a sentence. The column carries if both operand bits are 1 — that product needs no help from anyone. Or it carries if the incoming carry z meets operands that disagree. Disagreeing operands sum to 1, and $1 + 1 = 10$ makes a carry. The identity between the two dresses is pure chapter-2 algebra. It is worth one derivation block of its own, and the engine has certified it row by row on all eight rows.",
  },
  {
    kind: 'derivation',
    title: 'One carry, two dresses',
    statement: "Show that the voter form and the factored form of the full adder's carry are the same function: $xy + z(x \\oplus y) = xy + xz + yz$.",
    steps: [
      {
        label: 'Expand the XOR',
        formula: "z(x \\oplus y) = z(x'y + xy') = x'yz + xy'z",
        explanation: "Swap in the sum-of-products shape of the exclusive-OR from chapter 2, then spread z across both minterm-shaped products.",
      },
      {
        label: 'Absorb the x-pair',
        formula: "xy + x'yz = xy + yz",
        explanation: "The absorption law $A + A'B = A + B$ of chapter 2, with A = xy and B = yz. A product already covered needs no help from its complemented cousin.",
      },
      {
        label: 'Absorb the y-pair',
        formula: "xy + xy'z = xy + xz",
        explanation: "The same law, with the roles of x and y exchanged. The second complemented product also collapses into a two-literal term.",
      },
      {
        label: 'Collect',
        formula: "xy + yz + xz",
        explanation: "Both survivors are two-literal terms. Together with the untouched xy they are exactly the voter form, term for term.",
      },
    ],
    result: "$C = xy + z(x \\oplus y) = xy + xz + yz$ — one function in two dresses, agreeing on all eight rows (engine-checked); the factored dress is the wiring the next construction wears.",
  },
  {
    kind: 'para',
    text: "The factored form is more than algebra — it is a wiring instruction. Split it at the parentheses. A first circuit computes $S_1 = x \\oplus y$ and $C_1 = xy$, which is a half adder verbatim. A second circuit computes $S = S_1 \\oplus z$ and $C_2 = S_1 \\cdot z$ — a second half adder, taking the first one's sum and the incoming carry. And one OR gate finishes the job with $C = C_1 + C_2$. Two half adders and an OR gate: the 'half' of the half adder is paid off, and the name 'full adder' is earned. The engine has verified the whole five-signal chain — $S_1$, $C_1$, $S$, $C_2$, $C$ — on all eight input rows. Figure 1 draws the construction with every interior signal labelled on a real input row.",
  },
  {
    kind: 'figure',
    caption: "Figure 1. The full adder as two half adders and one OR gate, evaluated on the input row x = 1, y = 1, z = 1. HA₁ produces S₁ = 0 and C₁ = 1. HA₂ produces S = 1 and C₂ = 0. The OR gate melds C₁ + C₂ = 1 — the table's row 111, where the whole carry is the generated C₁.",
    svg: dld42FaTwoHaSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Evaluate the two-half-adder construction on the row x = 1, y = 1, z = 1.',
    steps: [
      "Take HA₁ on the operands: $S_1 = x \\oplus y = 1 \\oplus 1 = 0$ and $C_1 = x \\cdot y = 1$. The operands agree, so their sum bit is 0 — and they generate a carry on their own.",
      "Now HA₂ on the half-sum and the carry: $S = S_1 \\oplus z = 0 \\oplus 1 = 1$ and $C_2 = S_1 \\cdot z = 0 \\cdot 1 = 0$. The incoming carry meets a settled 0, so it lands in the sum and generates nothing.",
      "Check the OR: $C = C_1 + C_2 = 1 + 0 = 1$. On this row the entire carry is the generated $C_1$.",
      "Hence the chain answers S = 1, C = 1 on the inputs (1, 1, 1), and the arithmetic agrees: $1 + 1 + 1 = 11$ in binary — sum digit 1, carry digit 1, the table's bottom row.",
    ],
  },
  {
    kind: 'para',
    text: "Count the hardware, because the two implementations of the same eight-row table price very differently. The two-half-adder form spends two exclusive-OR gates, two AND gates and one OR gate — five gates in all, with the signal $S_1$ shared. HA₁'s sum output feeds both HA₂'s input and the $C_2$ product. That sharing is where the savings live. The two-level SOP form that 3.3's law would ship spends nine: S's four minterms $\\Sigma(1, 2, 4, 7)$ need four 3-input AND gates into one 4-input OR, and C's $\\Sigma(3, 5, 6, 7)$ needs three 3-input AND gates into one 3-input OR. Nothing is wrong with either circuit — both match the table on all eight rows. But the **gate census** is the census: five beats nine. And the beating is done by a multilevel trick, the shared XOR, that no two-level law can express.",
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
    text: "One cell adds one column. Numbers have many columns. So the next question is mechanical: how do the cells cooperate? The answer is the simplest possible contract. Like teammates standing in a line: each one passes exactly one note to the next, and that is the whole conversation. The carry-out of each cell becomes the carry-in of the cell one weight higher. Nothing else crosses between cells. That single wire per boundary is the whole interconnect, and it gives the architecture its name: the carry ripples from column to column. How fast it ripples, and why that speed is the honest price of the simplicity — that is the subject of the next section.",
  },
]

// ==================== seat 42 — part-dld42-b.ts ====================

/* =====================================================================
 * SEAT 4.2 — ADDERS AND SUBTRACTORS (CS RUN 24)
 * Part B: the MIDDLE THIRD — the 4-bit ripple flagship with its delay
 * derivation, the subtractor family with the borrow cascade, and the
 * opening of the 2's-complement reading.
 * ===================================================================== */

export const blocks42b: Block[] = [
  {
    kind: 'heading',
    text: 'The Ripple Flagship: Four Cells, One Number',
  },
  {
    kind: 'para',
    text: "Wire four full adders in a row and you can add two 4-bit numbers. Picture four friends in a line, passing one small box from hand to hand. A friend cannot pass the box before receiving it. That is exactly how the carry will travel. Cell i receives the operand bits $a_i$ and $b_i$ plus the carry $c_i$ from the cell of the next lower weight. It produces the sum bit $S_i$ and the carry $c_{i+1}$ for the cell of the next higher weight. The only wires that cross cell boundaries are these carries — three of them inside a 4-bit chain, plus the carry-in $c_0$ entering at the bottom and the carry-out $c_4$ leaving at the top. The operand bits all arrive at once. That is why the architecture is called a **parallel adder**; the answer's digits all leave at once too. But honest advertising would print the second name at the same font size: ripple carry adder. Why? Because the one quantity no cell can compute alone — the chain's carry — must travel through every cell between its birth and the top.",
  },
  {
    kind: 'para',
    text: "Fix the witness numbers now; the engine has pinned every row. Add $a = 0111$ (that is 7) to $b = 0011$ (that is 3) on a 4-bit chain with $c_0 = 0$. Column by column: bit 0 adds (1, 1, 0); bit 1 adds (1, 1, 1); bit 2 adds (1, 0, 1); bit 3 adds (0, 0, 1). Expected answer: $1010$, which is 10, with no carry escaping past the top. Figure 2 shows the four cells with their input rows and outputs. The carry wires — 1, then 1, then 1 again, then 0 out — are the entire story of the machine's patience.",
  },
  {
    kind: 'figure',
    caption: "Figure 2. The 4-bit ripple adder computing 0111 + 0011. Each cell shows its column's inputs (aᵢ, bᵢ, carry-in) and its outputs. The carry values 1, 1, 1 ripple rightward cell by cell; the final carry-out is 0; and the sum reads S₃S₂S₁S₀ = 1010.",
    svg: dld42RippleSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Run 0111 + 0011 through the four-cell ripple, column by column.',
    steps: [
      "Take bit 0, weight 1: the row is $(a_0, b_0, c_0) = (1, 1, 0)$, and $1 + 1 + 0 = 2 = 10_2$ — so $S_0 = 0$ and the carry $c_1 = 1$ leaves the cell.",
      "So bit 1, weight 2, receives it: $(1, 1, 1)$ adds to $3 = 11_2$ — $S_1 = 1$, and $c_2 = 1$ again.",
      "Now bit 2, weight 4: $(1, 0, 1)$ adds to $2 = 10_2$ — $S_2 = 0$, and $c_3 = 1$ keeps rippling.",
      "Check bit 3, weight 8: $(0, 0, 1)$ adds to 1 — $S_3 = 1$, and $c_4 = 0$: the ripple dies at the top with nothing left to carry.",
      "Hence the chain answers $S_3S_2S_1S_0 = 1010$ with final carry-out 0 — $7 + 3 = 10$, engine-verified row by row. Notice: every cell after the first needed its predecessor's answer before it could even begin.",
    ],
  },
  {
    kind: 'table',
    caption: "The ripple trace of 0111 + 0011 as a table: each row is one cell's moment, and each carry-out is the next row's carry-in.",
    head: ['Column', 'Inputs (a, b, carry-in)', 'Sum bit', 'Carry-out', "The column's arithmetic"],
    rows: [
      ['bit 0 · weight 1', '(1, 1, 0)', 'S₀ = 0', 'c₁ = 1', '1 + 1 + 0 = 2 = 10₂'],
      ['bit 1 · weight 2', '(1, 1, 1)', 'S₁ = 1', 'c₂ = 1', '1 + 1 + 1 = 3 = 11₂'],
      ['bit 2 · weight 4', '(1, 0, 1)', 'S₂ = 0', 'c₃ = 1', '1 + 0 + 1 = 2 = 10₂'],
      ['bit 3 · weight 8', '(0, 0, 1)', 'S₃ = 1', 'c₄ = 0', '0 + 0 + 1 = 1'],
    ],
  },
  {
    kind: 'para',
    text: "Now the question every examiner asks about this circuit: what does the ripple cost in time? The unit is the **gate level** — one gate crossed, one level spent. Think of doorways in a hallway: every doorway you walk through costs one level. A path's level count is the honest structural delay, independent of any particular chip's speed. In the two-half-adder cell, look at what the incoming carry must cross. The operand-only signals settle first: $S_1 = a \\oplus b$ and $C_1 = ab$ depend on no carry, so they are ready before any ripple begins. When $c_i$ then arrives, it enters the product $C_2 = S_1 c_i$ — one AND. The result joins $C_1$ at the OR gate — one more level. Two gates per cell. Only the carry path matters for the chain's worst case, because it is the only path that repeats across cells.",
  },
  {
    kind: 'derivation',
    title: 'The honest price of rippling',
    statement: "Derive, structurally, the worst-case gate-level price of the carry-out of a 4-stage ripple adder built from two-half-adder cells — a derivation about the wiring, not a datasheet about any chip.",
    steps: [
      {
        label: 'Operand front end',
        formula: "S_1 = a \\oplus b, \\;\\; C_1 = ab",
        explanation: "Each cell's first half adder sees only its own operand bits. So these signals settle once, ahead of the ripple — they are not on the carry-in to carry-out path.",
      },
      {
        label: 'The carry crosses two gates',
        formula: "C_{\\text{out}} = C_1 + S_1 \\cdot c_{\\text{in}}",
        explanation: "The incoming carry passes one AND — forming the product with the already-settled S₁ — and then one OR, joining C₁. That is 2 gate levels per cell, on the worst path.",
      },
      {
        label: 'Chain four cells',
        formula: "c_4 \\;\\text{waits}\\; 4 \\times 2 = 8 \\;\\text{levels}",
        explanation: "The worst case is a carry born at bit 0 — the (1, 1, 0) row of our trace. It must exit at the top, paying 2 levels in each of the four cells it crosses.",
      },
      {
        label: 'The topmost sum waits longer still',
        formula: "S_3 = S_{1,3} \\oplus c_3",
        explanation: "The last sum bit XORs the settled half-sum with $c_3$. That carry has already paid $3 \\times 2$ levels inside the first three cells. So the top sum is the chain's last honest output.",
      },
    ],
    result: "A 4-stage ripple prices its worst-case carry-out at $4 \\times 2 = 8$ gate levels, and its topmost sum bit can wait on $3 \\times 2$ levels plus a final XOR — the structural price of carrying one bit at a time.",
  },
  {
    kind: 'para',
    text: "The number 8 deserves its box, but the shape of the argument deserves more: the price is linear in the width. The same derivation prices an n-cell chain at 2n levels — double the digits, double the wait — and linear waits do not scale to wide machines. The escape is the **carry look-ahead adder**, previewed in the NPTEL combinational lectures (L19) and priced fully in chapter 5 and in Computer Organization and Architecture. Observe that the factored form $C = C_1 + S_1 c_{\\text{in}}$ already names each cell's two contributions. $C_1$ generates a carry regardless of the neighbor. $S_1$ propagates an incoming carry. So compute all the carries at once from the operand pairs, instead of waiting for them to walk. The ripple adder remains the canonical trade: the fewest wires and the simplest control, bought with the slowest carry in the business.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE reflex: count levels, not nanoseconds',
    text: "Examinations ask this circuit's delay question in exactly one honest form — gate levels — and the ripple adder is the standard prop. Train three reflexes. First, only the carry path repeats across cells; the operand front end settles once. Second, per cell the carry crosses an AND and then an OR — 2 levels — so n cells price at 2n, and the pinned 4-bit case answers 8. Third, the slowest output is not the final carry but the top sum bit, which waits for the carry into the last cell and then pays its own XOR. A fourth reflex guards the wording: 'the propagation delay of which output' — read carefully, because $c_4$ and $S_3$ price differently. Combinational arithmetic is among the most-asked circuit skills in the GATE examination's Digital Logic section. This one derivation covers half of it.",
  },
  {
    kind: 'heading',
    text: 'Subtractors and the Borrow Cascade',
  },
  {
    kind: 'para',
    text: "Subtraction on paper is addition's mirror with one new move: the **borrow** — a column asking its higher neighbor for help. A column holding 0 cookies that must give away 1 turns to the richer neighbor above; 1 up there is worth 2 down here. Work column by column, lowest weight first. The **minuend** is the number you start from; the **subtrahend** is the number you take away. When the minuend bit cannot pay the subtrahend bit — 0 minus 1 — take 1 from the next-higher column, where it is worth 2. The debt travels upward as a signal, exactly as the carry did. So the design procedure produces a mirror family. The **half subtractor** has two inputs and two outputs — difference D and borrow B. The **full subtractor** adds the third input z, for the borrow arriving from the column below. Nothing about the procedure changes. Only the arithmetic inside the rows does, and the engine has pinned those rows too.",
  },
  {
    kind: 'table',
    caption: "The half subtractor's four rows, engine-pinned: D = [0, 1, 1, 0] — the same column as the half adder's S — and B = [0, 1, 0, 0], the borrow firing only on 0 − 1.",
    head: ['x (minuend)', 'y (subtrahend)', 'D (difference)', 'B (borrow)'],
    rows: [
      ['0', '0', '0', '0'],
      ['0', '1', '1', '1'],
      ['1', '0', '1', '0'],
      ['1', '1', '0', '0'],
    ],
  },
  {
    kind: 'para',
    text: "Read the columns. D is 1 exactly when the inputs disagree — $D = x \\oplus y$, the very same function as the half adder's sum. One logic, two meanings — and the gate neither knows nor cares. B is 1 exactly on the row x = 0, y = 1 — $B = x'y$. The borrow is the AND of 'the minuend is short' with 'the subtrahend demands'. The arithmetic checks out row by row through the identity $D = 2B + x - y$. On the borrowing row, $2 \\cdot 1 + 0 - 1 = 1 = D$. On every other row B = 0 and D is simply $x - y$. Notice how the two-output discipline carries the whole story: the pair (D, B) is a two-bit sentence — 'here is this column's answer, and here is what it owes its neighbor'.",
  },
  {
    kind: 'para',
    text: "The full subtractor adds the third input — z, the borrow already owed by the column below — and subtracts all three at once: $x - y - z$. The engine's eight rows are pinned, and they hide one identity and one difference. Each is worth its own headline. The identity: the D column is [0, 1, 1, 0, 1, 0, 0, 1] — bit for bit the full adder's S column. Why? Because $x - y - z$ leaves the same odd-count footprint on the low bit that $x + y + z$ does. The difference: the B column is [0, 1, 1, 1, 0, 0, 0, 1]. That is NOT the full adder's C column [0, 0, 0, 1, 0, 1, 1, 1] — the two output columns disagree on four of the eight rows: 001, 010, 101 and 110.",
  },
  {
    kind: 'table',
    caption: "The full subtractor's eight rows, engine-pinned. The D column repeats the full adder's S exactly; the B column [0, 1, 1, 1, 0, 0, 0, 1] is a different function from the carry column [0, 0, 0, 1, 0, 1, 1, 1] — compare rows 001, 010, 101 and 110.",
    head: ['x', 'y', 'z (borrow-in)', 'D (difference)', 'B (borrow-out)'],
    rows: [
      ['0', '0', '0', '0', '0'],
      ['0', '0', '1', '1', '1'],
      ['0', '1', '0', '1', '1'],
      ['0', '1', '1', '0', '1'],
      ['1', '0', '0', '1', '0'],
      ['1', '0', '1', '0', '0'],
      ['1', '1', '0', '0', '0'],
      ['1', '1', '1', '1', '1'],
    ],
  },
  {
    kind: 'para',
    text: "Algebra explains the difference precisely. The borrow simplifies to $B = x'y + x'z + yz$ — the voter's three pairs, with the minuend's complement standing in for the minuend in the two products that mention it. So B is exactly the carry formula evaluated with x complemented where x appears. The mismatch rows follow from that polarity. When x = 1, the carry counts x as a vote in favor of carrying. The borrow counts x = 1 as money in the bank — a vote against borrowing. The four rows where this shows are exactly 001 and 010, where the subtractor must borrow although the adder does not carry, and 101 and 110, where the adder carries but the subtractor, being rich in minuend, needs nothing. One complemented input, four flipped rows — that is the entire distance between the two circuits.",
  },
  {
    kind: 'equation',
    latex: "D = x \\oplus y \\oplus z = \\Sigma(1,2,4,7), \\qquad B = x'y + x'z + yz",
    note: "The full subtractor's pinned pair. The difference is the full adder's sum to the last bit. The borrow is the carry's algebra with the minuend complemented — a different function on four of eight rows.",
  },
  {
    kind: 'figure',
    caption: "Figure 3. The borrow cascade of 0110 − 0011 as a vertical chain of four full subtractors. The borrow-in is 0 at the bottom. The values 1 and 1 ripple upward through the first two cells, 0 through the third, and the borrow-out is 0 at the top. The difference reads D₃D₂D₁D₀ = 0011.",
    svg: dld42BorrowSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Run 0110 − 0011 through the full-subtractor cascade.',
    steps: [
      "Take bit 0, weight 1: $(x_0, y_0, z) = (0, 1, 0)$ — 0 cannot pay 1, so the column borrows: $D_0 = 1$ and a borrow of 1 goes up.",
      "So bit 1 receives the debt: $(1, 1, 1)$ — $1 - 1 - 1 = -1$, borrow again: $D_1 = 1$, and the borrow of 1 continues upward.",
      "Now bit 2: $(1, 0, 1)$ — $1 - 0 - 1 = 0$ exactly: $D_2 = 0$, the outgoing borrow is 0, and the cascade heals.",
      "Check bit 3: $(0, 0, 0)$ — nothing to subtract, nothing owed: $D_3 = 0$, final borrow-out 0.",
      "Hence $D_3D_2D_1D_0 = 0011$ with no outstanding debt — $6 - 3 = 3$, engine-pinned row by row. The borrow's upward walk mirrors the carry's exactly.",
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The borrow is not the carry',
    text: "Two slips account for most lost marks here. The first: 'the full subtractor is a full adder with relabelled ports' — false on four of eight rows. The D column matches S, but B does not match C. So a circuit built to carry will mis-borrow exactly on rows 001, 010, 101 and 110. The second slip is directional. In the cascade the borrow travels from lower weight to higher weight — upward in Figure 3, rightward in a horizontal drawing. That is the same direction as the carry, because both signals address the next-higher column. But they mean opposite things. A carry is value a column sends up because it cannot hold it. A borrow is value a column takes from above because it cannot pay. Same wire direction, opposite arithmetic sign — the double reading of one cascade.",
  },
  {
    kind: 'para',
    text: "There is a second, deeper way to subtract, and chapter 1 promised it. Lesson 1.3 established that subtraction can be replaced by addition of the complement — no borrows anywhere, at the price of one complementation. Now that a real adding machine exists, that promise becomes wiring. And it is the wiring real machines chose. The next section spends it.",
  },
  {
    kind: 'heading',
    text: 'Subtraction as Addition: The Adder-Subtractor',
  },
  {
    kind: 'para',
    text: "Fix the witness again: $7 - 3$ on 4-bit words. The subtrahend is 0011; its 4-bit **2's complement** is 1101 — engine-pinned, and derivable two ways that must agree. The procedural way: invert every bit, 0011 → 1100, then add 1, so $1100 + 1 = 1101$. The value way: a 4-bit word measures value mod $2^4 = 16$, and the complement of 3 is $16 - 3 = 13 = 1101$. Now add instead of subtracting: $0111 + 1101 = 7 + 13 = 16 + 4$. That is a five-bit raw sum whose leading bit is worth exactly 16. Think of a ride that holds exactly 16: one full lap brings you back to where you started, so a full 16 can be dropped. In mod-16 arithmetic that bit is discarded, leaving $0100 = 4 = 7 - 3$. The engine pins the identity complete: 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3. No borrow was ever computed. The cascade of Figure 3 and this addition are two machines for the same difference.",
  },
  {
    kind: 'example',
    title: 'Illustration 5. Compute 7 − 3 by complement addition on the 4-bit chain.',
    steps: [
      "Take the subtrahend 0011 and complement it: invert each bit to reach 1100, then add 1 to reach 1101 — the engine-pinned 2's complement, equivalently $16 - 3 = 13$.",
      "So feed the adder 0111 and 1101 instead of 0111 and 0011. The chain runs its ordinary ripple, exactly as in Figure 2.",
      "Now read the raw result: $7 + 13 = 16 + 4$, so the five wires carry 1 0100 — the sum string 0100 plus a carry-out 1 worth 16.",
      "Check the discard: mod-16 arithmetic drops the 16, and $0100 = 4$ remains.",
      "Hence the same four cells that answered 1010 for $7 + 3$ now answer 0100 for $7 - 3$ — one machine, two operations, zero extra cells.",
    ],
  },
  {
    kind: 'para',
    text: "How does a machine switch between the two readings without rewiring? The **adder-subtractor** adds one XOR gate per bit and one wire. Each subtrahend bit $b_i$ passes through $b_i \\oplus M$ before reaching its cell, where M is the **mode line** — the switch that picks the job. One lever, two jobs — like a toy train's forward/reverse switch on the same loop of track. And M also feeds the chain's carry-in $c_0$. With M = 0, every XOR passes its bit through unchanged and $c_0 = 0$: the box adds. On our operands it produces the flagship trace 1010. With M = 1, every XOR inverts its bit — 0011 becomes 1100, the **1's complement** — and the $c_0 = 1$ supplies the increment. The chain effectively adds $0111 + 1100 + 1 = 0111 + 1101$, the pinned complement sum, and answers 0100. The XOR as a controlled inverter is lesson 4.5's territory — the engine pins the word-level law that any 4-bit word XOR 1111 is its own bitwise complement — and here it is doing arithmetic duty on the subtrahend bus.",
  },
  {
    kind: 'algorithm',
    title: "The adder-subtractor's mode switch",
    lines: [
      { code: 'M ← 0 for addition, 1 for subtraction', note: 'One line chooses the operation for the whole chain.' },
      { code: 'b*ᵢ ← bᵢ ⊕ M, for every column i', note: 'The controlled inverter: M = 0 passes bits through untouched; M = 1 complements them — 0011 becomes 1100.' },
      { code: 'c₀ ← M', note: 'The mode bit enters as the bottom carry, supplying the +1 that turns the 1\u2019s complement into the 2\u2019s complement: 1100 + 1 = 1101.' },
      { code: '(Sᵢ, cᵢ₊₁) ← FA(aᵢ, b*ᵢ, cᵢ)', note: 'The same four full-adder cells ripple exactly as in pure addition — nothing else changes.' },
      { code: 'answer ← S₃S₂S₁S₀; discard c₄', note: 'In subtract mode a c₄ of 1 is the discarded 16 of mod-16 arithmetic; in add mode it is overflow information for a wider story.' },
    ],
    note: 'On the pinned operands: M = 0 gives the ripple trace 0111 + 0011 = 1010; M = 1 gives 0111 + 1101 = 0100 (mod 16) — that is, 7 + 3 = 10 or 7 − 3 = 4 from one box.',
  },
]

// ==================== seat 42 — part-dld42-c.ts ====================

/* =====================================================================
 * SEAT 4.2 — ADDERS AND SUBTRACTORS (CS RUN 24)
 * Part C: the LAST THIRD — the COA bridge and the close, the recap
 * terms and formula cards, the quiz (key V-DLD42: [2, 4, 0, 3, 1])
 * and the exercises with their three solution figures.
 * ===================================================================== */

export const blocks42c: Block[] = [
  {
    kind: 'para',
    text: "Stallings frames exactly this reading one level up, in Computer Organization and Architecture. The ALU keeps one adder and manufactures subtraction as complement addition. One adder plus a bank of inverters is cheaper than an adder and a subtractor. The mode line M of our algorithm is the ancestor of the ALU's function-select lines. What the 4-bit box does not yet decide is signed arithmetic. When the minuend is smaller than the subtrahend, the same wiring still runs — the complement addition simply ends without the discardable carry. The answer stands there in 2's-complement dress, a negative number waiting for its sign story. That story — overflow, signed results, the flags a processor really tests — belongs to chapter 5's MSI view and to computer organization proper. The wiring itself is already finished here.",
  },
  {
    kind: 'para',
    text: "Step back and read the adder as the design procedure's canonical walkthrough, because it touches every motif of this book in one circuit. A verbal specification became a counted input and output list. The list became a two-output truth table. The columns became Σ-lists by 2.3's recipe. Maps from 3.1 priced the simplification. The voter of 4.1 reappeared as the carry. A multilevel construction beat the two-level law of 3.3 on gate census — 5 gates against 9 — and the saving compounded when four cells chained into a 4-bit machine of twenty XOR-form gates. Then the machine was measured: 8 gate levels of worst-case carry ripple, derived rather than asserted. And finally the machine was re-read as a subtractor without touching a single cell. Specification, table, algebra, minimization, census, delay, semantics — seven moves, one circuit.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One box, two operations — the seed of the ALU',
    text: "The adder-subtractor is the first circuit in this book whose behavior is selected by an input rather than fixed by the wiring. M = 0 adds. M = 1 subtracts. The same gates obey either command. That is the whole idea of an arithmetic logic unit, compressed to one bit of control: hardware that computes a family of functions, chosen by control lines. One remote button, same machine inside — M is that button. When chapter 5 and Computer Organization and Architecture widen the family — increment, negate, AND, OR, shift — the pattern stays: data paths fixed, meaning chosen. If you keep one conceptual image from this lesson, let it be Figure 2's four cells computing 1010 and then, with M flipped, computing 0100. Identical gates, opposite arithmetic.",
  },
  {
    kind: 'para',
    text: "The road ahead bends in four directions at once. Lesson 4.3 builds the multiplication machine on this very adder: shift-and-add multiplies by repeated addition — its pinned witness 0111 × 0011 = 00010101 runs on adder passes — and restoring division mirrors it with subtractions. Chapter 5 packages what we hand-built: the MSI 4-bit parallel adder as a single catalog part, the BCD adder that corrects the sum when decimal digits overflow (the BCD code of 1.6 meeting the carry of 4.2; NPTEL L21), the carry look-ahead adder that breaks the 2n-level barrier (L19), and the decoder–multiplexer–ROM family that will re-express combinational design itself. Computer Organization and Architecture receives the adder as the ALU's heart and asks the signed questions we deferred. And for the GATE examination this lesson is bankable. Adders, subtractors and their delays are the most-asked combinational skills on the digital logic syllabus. Every one of them traces back to a table in these sections.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'ripple carry adder', def: 'A parallel adder built from full-adder cells whose only inter-cell wires are the carries. Each carry must pass through every cell between its origin and the top.' },
      { term: 'gate level', def: 'One gate crossing on a signal\u2019s path; level counts give the structural delay. A 4-cell ripple prices its worst-case carry-out at 2 levels per cell — 8 in all.' },
      { term: 'half subtractor', def: 'The combinational circuit computing D = x ⊕ y and B = x′y — the difference and the borrow for x − y.' },
      { term: 'full subtractor', def: 'The combinational circuit computing D = x ⊕ y ⊕ z and B = x′y + x′z + yz for x − y − z. Here z is the borrow arriving from the next-lower column.' },
      { term: 'borrow', def: 'The upward-traveling signal meaning \u2018this column took 1 from its higher neighbor\u2019. It is worth 2 at the next weight, mirroring the carry\u2019s worth.' },
      { term: "2's-complement subtraction", def: 'Computing a − b as a + (2⁴ − b) on 4-bit words. Complement the subtrahend\u2019s bits, add 1 through the carry input, add, and discard the final carry.' },
      { term: 'adder-subtractor', def: 'A ripple adder with a mode line M. XOR gates conditionally complement the b inputs, and M feeds c₀ — so one chain serves both operations.' },
    ],
  },
  {
    kind: 'formula',
    name: 'Full adder sum',
    latex: "S = x \\oplus y \\oplus z = \\Sigma(1,2,4,7)",
    note: "Fires on an odd count of 1s — the parity pattern that lesson 4.5 develops. No two of its map 1s are adjacent, so no two-level form simplifies it.",
  },
  {
    kind: 'formula',
    name: 'Full adder carry — both forms',
    latex: "C = xy + xz + yz = xy + z(x \\oplus y)",
    note: "The majority vote — lesson 4.1's voter on (x, y, z). The factored form is the two-half-adder wiring. An incoming carry crosses only the AND and the OR: 2 gate levels per cell.",
  },
  {
    kind: 'formula',
    name: 'Full subtractor borrow',
    latex: "B = x'y + x'z + yz",
    note: "The carry's algebra with the minuend complemented. Column [0, 1, 1, 1, 0, 0, 0, 1] against the carry's [0, 0, 0, 1, 0, 1, 1, 1] — four rows differ.",
  },
  {
    kind: 'formula',
    name: 'Ripple carry delay',
    latex: "T_{\\text{carry-out}} = 2n \\text{ gate levels} \\;\\Rightarrow\\; n = 4: 8",
    note: "Structural derivation: each cell's carry path is an AND then an OR. The topmost sum bit additionally waits on the carry into the last cell plus a final XOR.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A half adder receives x = 1 and y = 1. What do its two outputs report?',
        options: [
          '$S = 1$ and $C = 0$ — the OR reading',
          '$S = 1$ and $C = 1$ — one output echoes each input',
          '$S = 0$ and $C = 1$ — the arithmetic is 1 + 1 = 10: low bit 0, high bit 1',
          '$S = 0$ and $C = 0$ — equal inputs cancel',
          'The question is ill-posed — a half adder has only one output wire',
        ],
        answer: 2,
        explain: "Row (1, 1) of the pinned table gives S = 0 and C = 1. Why? $1 + 1 = 10$ in binary, and the two outputs are that two-bit answer: the sum bit holds the 0, the carry bit holds the 1. Option 0 is the classic OR slip. The Boolean OR answers 1 on this row, but the arithmetic answers 10 — and the lost carry is exactly the information C exists to carry. Option 1 double-counts: it would make the pair report 11, which is 3, not any sum of two bits. Option 3 reports 00, which is the correct pair only for the row (0, 0). On (1, 1) the answer is 2, not 0. Option 4 denies the two-output discipline itself. The half adder is its standard counterexample — one column per output, both defined on all four rows.",
      },
      {
        q: 'In the two-half-adder construction, HA₁ produces S₁ = x ⊕ y and C₁ = xy. HA₂ combines S₁ with the carry-in z. The signal C₂ that feeds the final OR gate is:',
        options: [
          '$C_2 = xy$ — the same product HA₁ already computed',
          '$C_2 = xz$ — one term of the SOP carry',
          '$C_2 = z$ — the incoming carry passes straight to the OR',
          '$C_2 = x \\oplus z$ — HA₂\u2019s sum output, borrowed for carry duty',
          '$C_2 = S_1 \\cdot z = (x \\oplus y)z$ — HA₂\u2019s own carry output',
        ],
        answer: 4,
        explain: "HA₂ is a half adder on the inputs S₁ and z. So its carry output is the product of its inputs, $C_2 = S_1 z = (x \\oplus y)z$ — and the engine verified the whole five-signal chain on all eight rows. Option 0 duplicates C₁; the construction shares S₁ between the stages, never C₁. Option 1 names a piece of the SOP expansion, but one wire carries both of its products at once: $(x \\oplus y)z$ covers $x'yz$ and $xy'z$ together. Option 2 removes HA₂'s AND gate entirely. On the pinned row (0, 0, 1) it would force C = 0 + 1 = 1 while the table says C = 0 for that row — a genuine malfunction, not a style choice. Option 3 confuses the stages. $x \\oplus z$ is computed nowhere in the chain, and HA₂'s sum output is S itself — the machine's answer, not a carry.",
      },
      {
        q: 'The 4-bit ripple adder is computing 0111 + 0011. The carry c₂ — the one entering the bit-2 cell — is:',
        options: [
          '1 — the bit-1 column (1, 1, 1) produces sum 1 and carry-out 1',
          '0 — no column below bit 2 holds two 1s',
          '1 only in the worst case; the settled value depends on gate delays',
          'the borrow b₂, supplied by the subtractor side of the chain',
          '$a_2 \\oplus b_2$ — the bit-2 cell\u2019s propagate term',
        ],
        answer: 0,
        explain: "Walk the pinned trace: bit 0 adds (1, 1, 0) and emits carry 1. Bit 1 adds (1, 1, 1) — three 1s — and emits carry 1 again. That second carry is c₂, so c₂ = 1. Option 1 miscounts the columns below: bit 0 held a pair of 1s, and bit 1 held three of them. Option 2 mistakes timing for value. Gate delays decide when a combinational circuit settles, never what it settles to. The trace is a fact about arithmetic, not about speed. Option 3 imports the wrong machine: borrows belong to the subtractor cascade, and no subtractor is wired into this question. Option 4 names a real signal of the bit-2 cell — its operand pair is (1, 0), so the propagate term is 1. But propagate describes what the cell would do with an arriving carry, not the value arriving on the carry wire. The arriving value is c₂ = 1.",
      },
      {
        q: 'Compare the pinned 8-row tables of the full adder and the full subtractor. Which statement is exactly right?',
        options: [
          'The two circuits are identical: S matches D and C matches B on every row',
          'Everything differs: S disagrees with D on most rows, and C with B',
          'S and D agree everywhere, and C and B agree everywhere — only the names changed',
          'S and D agree on all eight rows (both are [0, 1, 1, 0, 1, 0, 0, 1]), but C = [0, 0, 0, 1, 0, 1, 1, 1] and B = [0, 1, 1, 1, 0, 0, 0, 1] differ on rows 001, 010, 101 and 110',
          'D differs from S exactly on the rows where the borrow fires',
        ],
        answer: 3,
        explain: "Both D and S equal $x \\oplus y \\oplus z$ — subtraction and addition leave the same odd-count footprint on the low bit — so their columns are identical, [0, 1, 1, 0, 1, 0, 0, 1]. The high columns differ. C is the majority vote of (x, y, z). But B = x′y + x′z + yz votes with the minuend complemented. Exactly the four rows 001, 010, 101 and 110 — the rows where the polarity of x decides — flip between them. That kills options 0 and 2, which both claim C matches B; on row 001 the carry is 0 but the borrow is 1. Option 1 overshoots in the other direction: the sum half of the table is a perfect match. Option 4 invents sum-side differences — D never differs from S, on borrowing rows or anywhere else. The borrow's whole effect lives in the B column.",
      },
      {
        q: 'A 4-bit adder-subtractor computes 7 − 3 with the minuend 0111 on the a inputs. With mode M = 1, what do the b inputs and the carry-in c₀ together present to the chain?',
        options: [
          '0011 with c₀ = 0 — subtraction mode leaves the subtrahend untouched',
          'The inverted word 1100 with c₀ = 1 — together the addend 1100 + 1 = 1101, and the chain answers 0111 + 1101 = 0100 with the carry worth 16 discarded',
          'The inverted word 1100 with c₀ = 0 — the chain adds the 1\u2019s complement alone',
          '1101 with c₀ = 1 — the 2\u2019s complement on the b inputs and the +1 again through the carry',
          '0000 with c₀ = 1 — subtracting means clearing the subtrahend',
        ],
        answer: 1,
        explain: "Mode M = 1 does exactly two things. Every $b_i$ passes through $b_i \\oplus 1$ and flips — 0011 becomes 1100, the 1's complement, by the word-level law that any 4-bit word XOR 1111 is its bitwise complement. And M itself enters as $c_0$, supplying the +1 that finishes the 2's complement: the effective addend is 1101. The chain then computes the pinned identity 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3, discarding the carry worth 16. Option 0 is add mode — it would replay the ripple trace and answer 1010. Option 2 forgets the increment: the 1's complement 1100 stands one short of 1101, so its answer lands one below the true difference. Option 3 double-counts the +1 — with 1101 already on the b inputs, the extra $c_0 = 1$ makes the effective addend $1101 + 1$, one past the complement, and the answer overshoots by one. Option 4 clears the subtrahend and injects the 1: the chain computes $7 + 1 = 8$, an increment, not $7 - 3$.",
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Build the half adder from scratch. Write the verbal specification as a four-row truth table. Derive both output equations from their columns. Then confirm that every row is the arithmetic x + y.',
            solution: [
              "Take the specification — add the bits x and y — and count. Two inputs. And an answer that can reach the value 2, so two outputs: the sum bit S and the carry bit C.",
              "So write the four rows: (0, 0) gives S = 0, C = 0; (0, 1) gives S = 1, C = 0; (1, 0) gives S = 1, C = 0; (1, 1) gives S = 0, C = 1 — the engine-pinned columns [0, 1, 1, 0] and [0, 0, 0, 1].",
              "Now read the columns separately: S fires on exactly one 1 among the inputs — $S = x \\oplus y = x'y + xy'$; C fires only when both are 1 — $C = xy$.",
              "Check the arithmetic row by row: the two output bits read as 00, 01, 01 and 10. That is 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1 and 1 + 1 = 2 — high bit first, in every row.",
              "Hence the half adder is one XOR gate and one AND gate on the same two wires — two outputs from four rows, the smallest circuit in this book that computes a number.",
            ],
            answer: '$S = x \\oplus y$ and $C = xy$ — columns [0, 1, 1, 0] and [0, 0, 0, 1], each row the two-bit arithmetic of x + y.',
            figures: [
              {
                caption: "The half adder's four rows beside their arithmetic column. Only x = y = 1 writes the two-bit result 10 — which is why the carry column fires exactly once.",
                svg: dld42HaGridSvg(),
              },
            ],
          },
          {
            q: 'Evaluate the full adder on the input row x = 1, y = 1, z = 1 twice. Go once through the SOP equations S = Σ(1, 2, 4, 7) and C = Σ(3, 5, 6, 7). Go once through the two-half-adder chain. Then confirm both routes land on the pinned row.',
            solution: [
              "Take the SOP route first: the row xyz = 111 is minterm $m_7$, and 7 appears in both Σ-lists. $S = \\Sigma(1, 2, 4, 7)$ contains it, so S = 1. And $C = \\Sigma(3, 5, 6, 7)$ contains it, so C = 1.",
              "So the two-level form fires the term xyz for both outputs: $1 \\cdot 1 \\cdot 1 = 1$ sends S to 1, and the same product sends C to 1.",
              "Now the two-half-adder route: HA₁ gives $S_1 = x \\oplus y = 1 \\oplus 1 = 0$ and $C_1 = xy = 1$; HA₂ gives $S = S_1 \\oplus z = 0 \\oplus 1 = 1$ and $C_2 = S_1 z = 0 \\cdot 1 = 0$.",
              "Check the OR: $C = C_1 + C_2 = 1 + 0 = 1$.",
              "Hence both implementations answer S = 1, C = 1 on row 111 — the arithmetic $1 + 1 + 1 = 11$. And the engine certifies the agreement on all eight rows, not just this one.",
            ],
            answer: 'Row 111: S = 1 and C = 1 by both routes — m₇ belongs to both Σ-lists, and the chain gives S₁ = 0, C₁ = 1, S = 1, C₂ = 0, C = 1.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Run 0111 + 0011 through the 4-bit ripple adder, cell by cell. For each column, give the input row (aᵢ, bᵢ, cᵢ) and the outputs (Sᵢ, cᵢ₊₁). State the final sum and carry-out. Then identify which cell waits longest for its inputs.',
            solution: [
              "Take the operands bit by bit: a = 0111 gives $a_0 = 1$, $a_1 = 1$, $a_2 = 1$, $a_3 = 0$; b = 0011 gives $b_0 = 1$, $b_1 = 1$, $b_2 = 0$, $b_3 = 0$; the chain starts with $c_0 = 0$.",
              "So bit 0 adds (1, 1, 0): $1 + 1 + 0 = 2 = 10_2$ — $S_0 = 0$ and $c_1 = 1$.",
              "Now bit 1 adds (1, 1, 1): $1 + 1 + 1 = 3 = 11_2$ — $S_1 = 1$ and $c_2 = 1$.",
              "Now bit 2 adds (1, 0, 1): $1 + 0 + 1 = 2 = 10_2$ — $S_2 = 0$ and $c_3 = 1$.",
              "Check bit 3, the last column: (0, 0, 1) adds to 1 — $S_3 = 1$ and the final carry-out $c_4 = 0$.",
              "Hence the chain answers $S_3S_2S_1S_0 = 1010$ with carry-out 0 — $7 + 3 = 10$, engine-verified row by row. The bit-3 cell waits longest: its incoming carry $c_3$ had to be produced by all three cells below it.",
            ],
            answer: 'Rows: bit0 (1, 1, 0) → S₀ = 0, c₁ = 1; bit1 (1, 1, 1) → S₁ = 1, c₂ = 1; bit2 (1, 0, 1) → S₂ = 0, c₃ = 1; bit3 (0, 0, 1) → S₃ = 1, c₄ = 0; sum 1010, carry-out 0; the top cell is the last to settle.',
          },
          {
            q: "Run 0110 − 0011 through the full-subtractor cascade. Give each column's row (xᵢ, yᵢ, z) and outputs (Dᵢ, borrow-out). Verify the difference and the final borrow-out. Then cross-check the answer against the complement addition 0110 + 1101.",
            solution: [
              "Take the operands by column: x = 0110 gives $x_0 = 0$, $x_1 = 1$, $x_2 = 1$, $x_3 = 0$; y = 0011 gives $y_0 = 1$, $y_1 = 1$, $y_2 = 0$, $y_3 = 0$; the chain starts with borrow-in 0.",
              "So bit 0 subtracts (0, 1, 0): 0 cannot pay 1 — $D_0 = 1$ and a borrow of 1 goes up. This is the half subtractor's pinned borrowing row.",
              "Now bit 1 receives the debt: (1, 1, 1) — $1 - 1 - 1 = -1$ borrows again: $D_1 = 1$, borrow 1 continues.",
              "Now bit 2: (1, 0, 1) — $1 - 0 - 1 = 0$ exactly: $D_2 = 0$, borrow 0, and the cascade heals.",
              "Check bit 3: (0, 0, 0) — $D_3 = 0$, final borrow-out 0.",
              "Hence $D_3D_2D_1D_0 = 0011$ with borrow-out 0 — $6 - 3 = 3$, engine-pinned row by row. The complement cross-check agrees: adding the pinned 2's complement 1101 to 0110 wraps past 16 — $6 + 13 = 16 + 3$ — and discarding the 16 leaves 0011, the same difference the cascade produced.",
            ],
            answer: 'Rows: bit0 (0, 1, 0) → D₀ = 1, borrow 1; bit1 (1, 1, 1) → D₁ = 1, borrow 1; bit2 (1, 0, 1) → D₂ = 0, borrow 0; bit3 (0, 0, 0) → D₃ = 0, borrow 0; difference 0011, borrow-out 0 — and 6 + 13 = 16 + 3 confirms it.',
          },
          {
            q: "Compute 7 − 3 on the adder-subtractor. Derive the 4-bit 2's complement of the subtrahend twice: by the invert-then-add-1 procedure, and by the subtraction 2⁴ − 3. Run the addition, discard the carry, and confirm the engine's pinned identity.",
            solution: [
              "Take the subtrahend 0011. The procedural route inverts every bit — 0011 → 1100 — then adds 1: $1100 + 1 = 1101$.",
              "So the value route agrees: a 4-bit word holds values mod $2^4 = 16$, and $16 - 3 = 13 = 1101$ — the same word the engine pinned as the 2's complement of 0011.",
              "Now run the adder: $0111 + 1101 = 7 + 13 = 16 + 4$ — a five-bit raw sum 1 0100 whose leading bit is worth 16.",
              "Check the discard: mod-16 arithmetic drops the 16, leaving $0100 = 4$.",
              "Hence $7 - 3 = 4$ through the very same four cells that computed $7 + 3 = 1010$ — the engine's pinned identity 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3.",
            ],
            answer: '1101 by both routes (invert-and-increment; 16 − 3 = 13); 0111 + 1101 = 1 0100 → discard the 16 → 0100 = 4 = 7 − 3.',
            figures: [
              {
                caption: "The three panels of complement subtraction. Invert-and-increment builds 1101 from 0011. The adder forms the raw 1 0100. Discarding the carry worth 16 leaves 0100 = 4.",
                svg: dld42TwosCompSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the full adder twice. Count the gates of the SOP implementation that lesson 3.3\u2019s two-level law blesses, reading from the two Σ-lists. Then count the XOR-form implementation. Then explain why the S map refuses to simplify while the C map groups.',
            solution: [
              "Take the sum first: $S = \\Sigma(1, 2, 4, 7)$ — four minterms, and on the three-variable map they sit at a checkerboard's spacing ($m_1$ touches none of $m_2$, $m_4$, $m_7$). No two are adjacent, no group forms, and S keeps all four of its 3-input AND terms into one 4-input OR.",
              "So the carry: $C = \\Sigma(3, 5, 6, 7)$ — the majority pattern — closes three overlapping pairs on its map: $xy$ over $m_3$ and $m_7$, $xz$ over $m_5$ and $m_7$, $yz$ over $m_6$ and $m_7$: three 3-input ANDs into one 3-input OR.",
              "Now total the SOP form: $4 + 3 = 7$ AND gates and 2 OR gates — 9 gates, all two levels deep, exactly what 3.3's law prescribes.",
              "Check the XOR form: $S_1 = x \\oplus y$ is computed once and shared. The second XOR makes S. The carry costs two ANDs ($C_1 = xy$ inside HA₁, $C_2 = S_1 z$ inside HA₂) and one OR — 2 XOR + 2 AND + 1 OR = 5 gates.",
              "Hence the multilevel form wins 5 to 9. The sharing of $S_1$ and the XOR's compression of the checkerboard are precisely what no two-level form can express — the theme lesson 4.4 generalizes into a discipline.",
            ],
            answer: 'SOP form: 7 AND + 2 OR = 9 gates (S: 4×3-input AND + 1×4-input OR; C: 3×3-input AND + 1×3-input OR); XOR form: 2 XOR + 2 AND + 1 OR = 5 gates with S₁ shared.',
            figures: [
              {
                caption: 'The gate census side by side: the XOR form\u2019s 2 + 2 + 1 = 5 gates against the SOP form\u2019s 7 AND + 2 OR = 9 — the same eight rows, two very different bills.',
                svg: dld42CensusSvg(),
              },
            ],
          },
          {
            q: 'Program the 4-bit adder-subtractor for both operations on the same operands 0111 and 0011. Say what the mode line M does to the b inputs and to c₀ in each mode. Then give the chain\u2019s answer in each case.',
            solution: [
              "Take addition mode, M = 0: each $b_i \\oplus 0 = b_i$ passes its bit through untouched — the pinned identity $x \\oplus 0 = x$ — and $c_0 = 0$. So the chain adds 0111 + 0011: the flagship ripple trace, answer 1010 with carry-out 0.",
              "So subtraction mode, M = 1: each $b_i \\oplus 1$ flips its bit — the word 0011 becomes 1100, since any 4-bit word XOR 1111 is its bitwise complement — and $c_0 = M = 1$ injects the increment.",
              "Now the effective addend: $1100 + 1 = 1101$ — the engine-pinned 2's complement of the subtrahend.",
              "Check the chain: it computes 0111 + 1101 (mod 16) = 0100 = 4 = 7 − 3, the pinned identity, with the discarded carry worth 16.",
              "Hence one chain answers 1010 in add mode and 0100 in subtract mode. The mode line's XOR bank plus the $c_0$ wire is the entire difference between the two operations.",
            ],
            answer: 'M = 0: 0111 + 0011 = 1010 with carry-out 0; M = 1: complement to 1100 with c₀ = 1 — effectively 0111 + 1101 — and the answer is 0100 (mod 16), that is, 7 − 3 = 4.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson42: Lesson = {
  id: 'dld-adders-subtractors',
  number: '4.2',
  title: 'Adders and Subtractors',
  concepts: ['the half adder', 'the full adder and its two carry forms', 'the two-half-adder construction', 'gate censuses XOR-form versus SOP-form', 'the ripple carry chain and its structural delay', 'half and full subtractors', 'the borrow cascade', 'subtraction as two-complement addition', 'the adder-subtractor'],
  objectives: ['build the half adder and the full adder, step by step from words to circuit', 'trace carries and borrows through a multi-bit chain, bit by bit', 'explain the two carry forms and the shared-XOR construction', 'subtract by adding complements, and name the parts of the adder-subtractor'],
  prerequisites: ['dld-complements-and-signed-representation', 'dld-design-procedure-discipline'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-nptel-comb', 'cs-dld-stallings-ch11'],
  blocks: [...blocks42a, ...blocks42b, ...blocks42c],
}
