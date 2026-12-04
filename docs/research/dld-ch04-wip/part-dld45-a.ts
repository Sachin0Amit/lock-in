import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builders — seat 4.5 house design system (COMMON_SPEC):          */
/* transparent background, ink #1e293b, muted #64748b, accent          */
/* #2563eb, accent2 #7c3aed, success #059669, danger #dc2626, thin     */
/* strokes, halo'd labels over shapes, >= 8 px viewBox margins,        */
/* dark-mode-safe palette. XML escapes only ever inside these SVG      */
/* strings; RichText fields use real Unicode characters.               */
/* ------------------------------------------------------------------ */

const INK = '#1e293b'
const MUTED = '#64748b'
const ACCENT = '#2563eb'
const ACCENT2 = '#7c3aed'
const SUCCESS = '#059669'
const DANGER = '#dc2626'

interface TxtOpts {
  size?: number
  fill?: string
  anchor?: 'start' | 'middle' | 'end'
  bold?: boolean
  halo?: boolean
}

function txt(x: number, y: number, s: string, o: TxtOpts = {}): string {
  const size = o.size ?? 12
  const fill = o.fill ?? INK
  const anchor = o.anchor ?? 'start'
  const weight = o.bold ? ' font-weight="700"' : ''
  const halo = o.halo
    ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
    : ''
  return `<text x="${x}" y="${y}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}${halo}>${s}</text>`
}

function wire(pts: Array<[number, number]>, color = INK, sw = 1.5): string {
  const p = pts.map((q) => `${q[0]},${q[1]}`).join(' ')
  return `<polyline points="${p}" fill="none" stroke="${color}" stroke-width="${sw}"/>`
}

function nodeDot(x: number, y: number, color = ACCENT): string {
  return `<circle cx="${x}" cy="${y}" r="3" fill="${color}"/>`
}

/** Distinctive XOR gate: curved back, pointed output, extra input arc.
 *  (x, y) = top-left of the body box, w x h = body size. */
function xorGatePaths(x: number, y: number, w: number, h: number): string {
  const cy = y + h / 2
  const body =
    `M ${x} ${y} Q ${x + w * 0.32} ${y} ${x + w} ${cy}` +
    ` Q ${x + w * 0.32} ${y + h} ${x} ${y + h} Q ${x - w * 0.2} ${cy} ${x} ${y} Z`
  const arc = `M ${x - 7} ${y - 2} Q ${x - 7 - w * 0.25} ${cy} ${x - 7} ${y + h + 2}`
  return (
    `<path d="${body}" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
    `<path d="${arc}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
  )
}

/** Distinctive AND gate: flat left edge, semicircular right side. */
function andGatePaths(x: number, y: number, w: number, h: number): string {
  const r = h / 2
  const body = `M ${x} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x} Z`
  return `<path d="${body}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
}

/** Body figure 1 — the 4-input parity tree with the word 1011 flowing
 *  through it: G1 computes A⊕B = 1, G2 computes C⊕D = 0, G3 gives 1. */
export function dld45ParityTreeSvg(): string {
  const p: string[] = []
  // gates
  p.push(xorGatePaths(150, 66, 64, 48)) // G1, cy = 90
  p.push(xorGatePaths(150, 166, 64, 48)) // G2, cy = 190
  p.push(xorGatePaths(340, 116, 64, 48)) // G3, cy = 140
  // input wires (end at the gate input arc)
  p.push(wire([[70, 78], [140, 78]]))
  p.push(wire([[70, 102], [140, 102]]))
  p.push(wire([[70, 178], [140, 178]]))
  p.push(wire([[70, 202], [140, 202]]))
  // internal routing G1 -> G3 top pin, G2 -> G3 bottom pin
  p.push(wire([[214, 90], [260, 90], [260, 128], [330, 128]]))
  p.push(wire([[214, 190], [300, 190], [300, 152], [330, 152]]))
  // output wire + node
  p.push(wire([[404, 140], [460, 140]]))
  p.push(nodeDot(460, 140))
  // input labels
  p.push(txt(64, 82, 'A = 1', { anchor: 'end' }))
  p.push(txt(64, 106, 'B = 0', { anchor: 'end' }))
  p.push(txt(64, 182, 'C = 1', { anchor: 'end' }))
  p.push(txt(64, 206, 'D = 1', { anchor: 'end' }))
  // intermediate values on the wires
  p.push(txt(237, 84, '1', { size: 13, bold: true, fill: ACCENT }))
  p.push(txt(257, 184, '0', { size: 13, bold: true, fill: ACCENT }))
  // gate labels (over shapes: halo)
  p.push(txt(182, 94, 'XOR', { size: 10, anchor: 'middle', halo: true }))
  p.push(txt(182, 194, 'XOR', { size: 10, anchor: 'middle', halo: true }))
  p.push(txt(372, 144, 'XOR', { size: 10, anchor: 'middle', halo: true }))
  // output labels
  p.push(txt(476, 128, 'A⊕B⊕C⊕D'))
  p.push(txt(476, 150, '= 1 (odd)', { size: 12, bold: true, fill: SUCCESS }))
  // title and footnotes
  p.push(txt(320, 30, 'The 4-input parity tree — the word 1011 flows through', { size: 13, anchor: 'middle' }))
  p.push(txt(320, 264, 'Three 1s — odd weight — so the tree outputs 1.', { size: 12, fill: MUTED, anchor: 'middle' }))
  p.push(txt(320, 284, 'Exactly eight of the sixteen words end this way.', { size: 12, fill: MUTED, anchor: 'middle' }))
  return `<svg viewBox="0 0 640 300" role="img" aria-label="Four-input parity tree of three XOR gates evaluating the word 1011 to 1">${p.join('')}</svg>`
}

/** Body figure 2 — the 4-bit equality detector: an equal pair (A = B =
 *  1011, AND fires) and an unequal near miss (B = 1010, fails at bit 0). */
export function dld45EqualitySvg(): string {
  const drawPanel = (
    dx: number,
    bBits: string[],
    title: string,
    titleX: number,
    verdict: string,
    verdictColor: string,
  ): string => {
    const p: string[] = []
    const cys = [72, 122, 172, 222]
    const aBits = ['1', '0', '1', '1'] // A = 1011, MSB first
    const aNames = ['A₃', 'A₂', 'A₁', 'A₀']
    const bNames = ['B₃', 'B₂', 'B₁', 'B₀']
    const routes: Array<Array<[number, number]>> = [
      [[184, 72], [246, 72], [246, 126], [250, 126]],
      [[184, 122], [238, 122], [238, 140], [250, 140]],
      [[184, 172], [222, 172], [222, 154], [250, 154]],
      [[184, 222], [230, 222], [230, 168], [250, 168]],
    ]
    const failRow = bBits[3] === '0' ? 3 : -1 // bit 0 mismatches in the near-miss panel
    for (let r = 0; r < 4; r++) {
      const cy = cys[r]
      const agrees = aBits[r] === bBits[r]
      p.push(xorGatePaths(120 + dx, cy - 18, 56, 36))
      p.push(`<circle cx="${179.5 + dx}" cy="${cy}" r="3.5" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
      // input wires
      p.push(wire([[64 + dx, cy - 9], [110 + dx, cy - 9]]))
      p.push(wire([[64 + dx, cy + 9], [110 + dx, cy + 9]]))
      // XNOR output -> AND pin
      const routeColor = r === failRow ? DANGER : INK
      p.push(wire(routes[r].map((q) => [q[0] + dx, q[1]] as [number, number]), routeColor))
      // input labels
      p.push(txt(58 + dx, cy - 5, `${aNames[r]} = ${aBits[r]}`, { size: 11, anchor: 'end' }))
      p.push(txt(58 + dx, cy + 13, `${bNames[r]} = ${bBits[r]}`, {
        size: 11,
        anchor: 'end',
        bold: r === failRow,
        fill: r === failRow ? DANGER : INK,
      }))
      // XNOR output value
      p.push(txt(196 + dx, cy - 6, agrees ? '1' : '0', {
        size: 12,
        bold: true,
        fill: agrees ? ACCENT : DANGER,
      }))
      // gate label
      p.push(txt(148 + dx, cy + 4, 'XNOR', { size: 9, anchor: 'middle', halo: true }))
    }
    // AND gate + label + output
    p.push(andGatePaths(250 + dx, 115, 56, 64))
    p.push(txt(278 + dx, 151, 'AND', { size: 10, anchor: 'middle', halo: true }))
    p.push(wire([[306 + dx, 147], [322 + dx, 147]], INK))
    p.push(nodeDot(322 + dx, 147, verdictColor))
    p.push(txt(328 + dx, 136, verdict, { size: 10, bold: true, fill: verdictColor }))
    p.push(txt(328 + dx, 158, verdict === 'EQUAL' ? '1' : '0', { size: 15, bold: true, fill: verdictColor }))
    // panel title
    p.push(txt(titleX, 36, title, { size: 12, bold: true, anchor: 'middle' }))
    return p.join('')
  }
  const p: string[] = []
  p.push(drawPanel(0, ['1', '0', '1', '1'], 'The equal pair: A = B = 1011', 186, 'EQUAL', SUCCESS))
  p.push(drawPanel(368, ['1', '0', '1', '0'], 'The unequal pair: A = 1011, B = 1010', 561, 'UNEQUAL', DANGER))
  p.push(
    txt(384, 316, 'Sixteen of the 256 ordered pairs — exactly one A per B word — drive the AND high.', {
      size: 12,
      fill: MUTED,
      anchor: 'middle',
    }),
  )
  p.push(
    txt(384, 336, 'Every unequal pair fails at least one XNOR, and the AND stays dark.', {
      size: 12,
      fill: MUTED,
      anchor: 'middle',
    }),
  )
  return `<svg viewBox="0 0 768 356" role="img" aria-label="Four-bit equality detector on an equal pair that fires and a near-miss pair that fails at bit 0">${p.join('')}</svg>`
}

/** Body figure 3 — the controlled-inverter panel: the word 0111 through
 *  control 0000 (passes) and control 1111 (complements to 1000). */
export function dld45ControlledInverterSvg(): string {
  const drawPanel = (
    dx: number,
    inv: string,
    outBits: string[],
    outWord: string,
    title: string,
    titleX: number,
    railX: number,
  ): string => {
    const p: string[] = []
    const cys = [70, 110, 150, 190]
    const inBits = ['0', '1', '1', '1'] // the word 0111, MSB first
    const names = ['b₃', 'b₂', 'b₁', 'b₀']
    for (let r = 0; r < 4; r++) {
      const cy = cys[r]
      p.push(xorGatePaths(150 + dx, cy - 15, 56, 30))
      p.push(wire([[64 + dx, cy - 8], [140 + dx, cy - 8]]))
      p.push(wire([[railX, cy + 8], [140 + dx, cy + 8]], ACCENT2))
      p.push(txt(58 + dx, cy - 4, `${names[r]} = ${inBits[r]}`, { size: 11, anchor: 'end' }))
      p.push(txt(246 + dx, cy - 6, outBits[r], { size: 12, bold: true, fill: ACCENT }))
      p.push(txt(178 + dx, cy + 4, 'XOR', { size: 9, anchor: 'middle', halo: true }))
      p.push(wire([[206 + dx, cy], [240 + dx, cy]]))
    }
    // control rail
    p.push(wire([[68 + dx, 224], [railX, 224]], ACCENT2))
    p.push(wire([[railX, 78], [railX, 224]], ACCENT2))
    p.push(txt(63 + dx, 228, `INV = ${inv}`, { size: 12, bold: true, fill: ACCENT2, anchor: 'end' }))
    // result block
    p.push(txt(272 + dx, 132, 'word out', { size: 11, fill: MUTED }))
    p.push(txt(272 + dx, 152, outWord, { size: 14, bold: true }))
    p.push(txt(titleX, 36, title, { size: 12, bold: true, anchor: 'middle' }))
    return p.join('')
  }
  const p: string[] = []
  p.push(drawPanel(0, '0', ['0', '1', '1', '1'], '0111', 'Control 0 — every gate passes its bit', 170, 120))
  p.push(drawPanel(300, '1', ['1', '0', '0', '0'], '1000', 'Control 1 — every gate complements its bit', 466, 420))
  p.push(
    txt(380, 272, 'Word ⊕ 1111 = the bitwise complement, on all sixteen words — here 0111 becomes 1000.', {
      size: 12,
      fill: MUTED,
      anchor: 'middle',
    }),
  )
  return `<svg viewBox="0 0 760 300" role="img" aria-label="Controlled inverter: the word 0111 passing unchanged under control 0 and complementing to 1000 under control 1">${p.join('')}</svg>`
}

/** Solution figure — the identity ladder: all eight pinned laws, each
 *  evaluated on a live witness point. */
export function dld45IdentityLadderSvg(): string {
  const rows: Array<[string, string, string]> = [
    ['x ⊕ 0 = x', 'x = 1', '1 ⊕ 0 = 1'],
    ['x ⊕ 1 = x′', 'x = 0', '0 ⊕ 1 = 1'],
    ['x ⊕ x = 0', 'x = 1', '1 ⊕ 1 = 0'],
    ['x ⊕ x′ = 1', 'x = 0', '0 ⊕ 1 = 1'],
    ['x ⊕ y = y ⊕ x', '(x, y) = (1, 0)', '1 ⊕ 0 = 1 = 0 ⊕ 1'],
    ['(x ⊕ y) ⊕ z = x ⊕ (y ⊕ z)', '(1, 1, 0)', '(1⊕1)⊕0 = 1⊕(1⊕0) = 0'],
    ['x ⊕ y = x′y + xy′', '(x, y) = (1, 0)', '1 = 0·0 + 1·1 = 1'],
    ['x ⊙ y = xy + x′y′', '(x, y) = (0, 0)', '0 ⊙ 0 = 0 + 1 = 1'],
  ]
  const p: string[] = []
  p.push(txt(380, 22, 'The identity ladder — eight laws, each on a live witness', { size: 13, anchor: 'middle' }))
  p.push(txt(90, 44, 'Identity', { size: 11, bold: true, fill: MUTED }))
  p.push(txt(320, 44, 'Point tried', { size: 11, bold: true, fill: MUTED }))
  p.push(txt(480, 44, 'Evaluation', { size: 11, bold: true, fill: MUTED }))
  p.push(txt(700, 44, 'Check', { size: 11, bold: true, fill: MUTED, anchor: 'middle' }))
  rows.forEach((row, i) => {
    const y = 70 + i * 38
    if (i % 2 === 0) {
      p.push(`<rect x="56" y="${y - 24}" width="676" height="32" fill="${ACCENT}" fill-opacity="0.06"/>`)
    }
    p.push(txt(90, y, row[0], { size: 12, halo: true }))
    p.push(txt(320, y, row[1], { size: 12, halo: true }))
    p.push(txt(480, y, row[2], { size: 12, halo: true }))
    p.push(txt(700, y, '✓', { size: 13, bold: true, fill: SUCCESS, anchor: 'middle' }))
  })
  p.push(txt(380, 366, 'Every row is one engine-pinned check — the same witnesses the identity table prints.', { size: 11, fill: MUTED, anchor: 'middle' }))
  return `<svg viewBox="0 0 760 380" role="img" aria-label="Identity ladder: eight exclusive-OR laws each verified on a concrete witness point">${p.join('')}</svg>`
}

/** Solution figure — the odd-function census grid: all sixteen 4-bit
 *  words shaded by the output F = A⊕B⊕C⊕D they produce. */
export function dld45OddCensusSvg(): string {
  const p: string[] = []
  p.push(txt(294, 36, 'The odd function on all sixteen words — exactly eight light up', { size: 13, anchor: 'middle' }))
  for (let i = 0; i < 16; i++) {
    const col = i % 4
    const row = Math.floor(i / 4)
    const x = 110 + col * 92
    const y = 64 + row * 92
    const cx = x + 46
    const cy = y + 46
    const word = i.toString(2).padStart(4, '0')
    const weight = (word.match(/1/g) ?? []).length
    const odd = weight % 2 === 1
    if (odd) {
      p.push(`<rect x="${x}" y="${y}" width="92" height="92" fill="${ACCENT}" fill-opacity="0.12" stroke="${MUTED}" stroke-width="1"/>`)
    } else {
      p.push(`<rect x="${x}" y="${y}" width="92" height="92" fill="none" stroke="${MUTED}" stroke-width="1"/>`)
    }
    p.push(txt(cx - 38, cy - 28, String(i), { size: 9, fill: MUTED }))
    p.push(txt(cx, cy - 2, word, { size: 15, bold: true, fill: odd ? ACCENT : INK, anchor: 'middle' }))
    p.push(txt(cx, cy + 18, `w = ${weight} · F = ${odd ? 1 : 0}`, { size: 10, fill: MUTED, anchor: 'middle' }))
  }
  p.push(`<rect x="120" y="442" width="14" height="14" fill="${ACCENT}" fill-opacity="0.18" stroke="${ACCENT}" stroke-width="1"/>`)
  p.push(txt(142, 454, 'odd weight — F = 1 (8)', { size: 11, fill: MUTED }))
  p.push(`<rect x="330" y="442" width="14" height="14" fill="none" stroke="${MUTED}" stroke-width="1"/>`)
  p.push(txt(352, 454, 'even weight — F = 0 (8)', { size: 11, fill: MUTED }))
  return `<svg viewBox="0 0 560 470" role="img" aria-label="Sixteen-cell census grid with the eight odd-weight words shaded as the ones where the four-input XOR outputs 1">${p.join('')}</svg>`
}

/** Solution figure — the Hamming bridge: this seat's single check bit
 *  versus seat 1.5's positioned check bits (structural, no codewords). */
export function dld45HammingBridgeSvg(): string {
  const p: string[] = []
  // ---- left panel: one check bit over three data bits ----
  const lx = [90, 134, 178, 222]
  const lnames = ['d₂', 'd₁', 'd₀', 'P']
  const lvals = ['1', '0', '1', '0']
  for (let j = 0; j < 4; j++) {
    if (j === 3) {
      p.push(`<rect x="${lx[j]}" y="90" width="44" height="44" fill="${ACCENT}" fill-opacity="0.15" stroke="${INK}" stroke-width="1.5"/>`)
    } else {
      p.push(`<rect x="${lx[j]}" y="90" width="44" height="44" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
    }
    p.push(txt(lx[j] + 22, 82, lnames[j], { size: 11, fill: MUTED, anchor: 'middle' }))
    p.push(txt(lx[j] + 22, 120, lvals[j], { size: 16, bold: true, fill: j === 3 ? ACCENT : INK, anchor: 'middle' }))
  }
  const larc = (x2: number, depth: number) =>
    `<path d="M 244 136 Q ${(244 + x2) / 2} ${depth} ${x2} 136" fill="none" stroke="${ACCENT}" stroke-width="1.5"/>`
  p.push(larc(200, 160))
  p.push(larc(156, 178))
  p.push(larc(112, 198))
  p.push(txt(178, 40, 'This seat — one check bit, one watch', { size: 12, bold: true, anchor: 'middle' }))
  p.push(txt(178, 216, 'P = d₂ ⊕ d₁ ⊕ d₀ = 0 — word 1010 is even', { size: 11, fill: MUTED, anchor: 'middle' }))
  p.push(txt(178, 238, 'the checker C reads 0 — clean — on all 16 rows', { size: 11, fill: MUTED, anchor: 'middle' }))
  // ---- divider ----
  p.push(`<line x1="352" y1="60" x2="352" y2="250" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 3"/>`)
  // ---- right panel: 1.5's positioned checks (structural) ----
  const rnames = ['p₁', 'p₂', 'd₁', 'p₄', 'd₂', 'd₃', 'd₄']
  const rfill = [ACCENT, ACCENT2, 'none', SUCCESS, 'none', 'none', 'none']
  for (let j = 0; j < 7; j++) {
    const x = 390 + j * 44
    if (rfill[j] === 'none') {
      p.push(`<rect x="${x}" y="90" width="44" height="44" fill="none" stroke="${INK}" stroke-width="1.5"/>`)
    } else {
      p.push(`<rect x="${x}" y="90" width="44" height="44" fill="${rfill[j]}" fill-opacity="0.12" stroke="${INK}" stroke-width="1.5"/>`)
    }
    p.push(txt(x + 22, 82, rnames[j], { size: 11, fill: MUTED, anchor: 'middle' }))
  }
  const rarc = (x1: number, x2: number, depth: number, color: string) =>
    `<path d="M ${x1} 136 Q ${(x1 + x2) / 2} ${depth} ${x2} 136" fill="none" stroke="${color}" stroke-width="1.5"/>`
  p.push(rarc(412, 500, 170, ACCENT))
  p.push(rarc(412, 588, 194, ACCENT))
  p.push(rarc(412, 676, 218, ACCENT))
  p.push(rarc(456, 500, 158, ACCENT2))
  p.push(rarc(456, 632, 182, ACCENT2))
  p.push(rarc(544, 588, 158, SUCCESS))
  p.push(rarc(544, 632, 182, SUCCESS))
  p.push(rarc(544, 676, 206, SUCCESS))
  p.push(txt(544, 40, 'Seat 1.5 — three check bits, split watches', { size: 12, bold: true, anchor: 'middle' }))
  p.push(txt(544, 216, 'each tinted cell checks what its arcs touch', { size: 11, fill: MUTED, anchor: 'middle' }))
  p.push(txt(544, 238, "the locate-the-flip procedure is 1.5's story", { size: 11, fill: MUTED, anchor: 'middle' }))
  // ---- shared bottom lines ----
  p.push(
    txt(360, 272, "One check bit buys detection; 1.5's split watches buy location.", {
      size: 12,
      anchor: 'middle',
    }),
  )
  p.push(txt(360, 292, "Parity is Hamming's one-check-bit case.", { size: 12, anchor: 'middle' }))
  return `<svg viewBox="0 0 720 310" role="img" aria-label="Hamming bridge: a single parity bit watching all data bits versus seat 1.5's three positioned check bits each watching a subset">${p.join('')}</svg>`
}

/* ------------------------------------------------------------------ */
/* Seat 4.5 — Exclusive-OR and Equivalence Functions                  */
/* Part A: the family album + the identity set (first third)          */
/* ------------------------------------------------------------------ */

export const blocks45a: Block[] = [
  {
    kind: 'heading',
    text: 'The Family Album: One Gate, Five Appearances',
  },
  {
    kind: 'para',
    text: "Every family has a relative who appears in every photograph without ever being formally introduced. In this book that relative is the exclusive-OR. Chapter 2 assembled it from four NAND gates and moved on; chapter 3 kept finding its footprints between map cells that differ in exactly one variable; and unit 4 has leaned on it in seat after seat — always as a tool, never as the topic. This lesson finally turns the album face out. We name the family, pin its algebra with the engine, and then cash the four jobs the gate has been quietly doing since chapter 1. By the end, the operator you have been trusting on faith will carry a complete identity card.",
  },
  {
    kind: 'para',
    text: "Start with the older photographs. Seat 2.4 proved NAND universal and, as a working demonstration, wired four NAND gates into a network that outputs 1 exactly when its two inputs disagree — the exclusive-OR. The engine re-verified that bridge for this seat: the four-NAND network still equals XOR on all four input points. Then seat 4.1 analyzed the flagship $F = (a'b + ab')(a + b)$ and watched it collapse — through the pinned identity $(a + b)(a' + b') = a'b + ab'$ — into a single exclusive-OR whose output column is 0, 1, 1, 0. Two different doorways, one room: whenever a circuit cares whether bits differ, XOR is where it arrives.",
  },
  {
    kind: 'para',
    text: "Unit 4 added the newer photographs. The half adder of 4.2 produces its sum bit as $S = x \\oplus y$, and the full adder stacks a third input on top, $S = x \\oplus y \\oplus z$, with the engine-pinned column 0, 1, 1, 0, 1, 0, 0, 1; the full subtractor's difference bit, seat 4.2 also showed, is the very same function of its three inputs. Booth's algorithm in 4.3 decides between add, subtract and pure shift by reading the pair $(Q_0, Q_{-1})$ — at heart a two-bit comparison. And the code converters of 4.4 are XOR chains in a different uniform: the binary-to-Gray rule $G_2 = B_3 \\oplus B_2$ — with $G_1 = B_2 \\oplus B_1$ and $G_0 = B_1 \\oplus B_0$ — is exactly why adjacent Gray words from 1.6 differ in a single bit, all sixteen cyclic neighbour pairs of them.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why one gate keeps winning',
    text: "A circuit asks XOR's question whenever 'how do these bits differ?' matters more than 'what are these bits?'. Addition asks it — a sum bit is the difference of two bits. Subtraction asks it — a complement is the difference from a word of 1s. Coding asks it — Gray adjacency is engineered disagreement in exactly one position. Transmission asks it — parity is the difference count mod 2. Comparison asks it — equality is the absence of difference. Five questions, one operator: that is the whole family album in a sentence.",
  },
  {
    kind: 'list',
    items: [
      "Seat 2.4 — the four-NAND construction: XOR assembled from cheaper parts, re-verified on all four points for this seat.",
      "Seat 4.1 — the analysis flagship $(a'b + ab')(a + b)$ collapsing to a lone XOR with the column 0, 1, 1, 0.",
      "Seat 4.2 — the sum bits: $S = x \\oplus y$ at the half adder, $S = x \\oplus y \\oplus z$ at the full adder.",
      "Seat 4.3 — Booth's pair test on $(Q_0, Q_{-1})$: the 10 pair subtracts, the 01 pair adds, the others only shift.",
      "Seat 4.4 — the Gray chains: $G_2 = B_3 \\oplus B_2$ and its siblings, the engine of one-bit adjacency.",
    ],
  },
  {
    kind: 'para',
    text: "A word on names, because the literature is untidy. Exclusive-OR is also written EX-OR or XOR, and its operator symbol ⊕ is read simply 'ex-or'. Its complement goes by equivalence, XNOR, coincidence, or the equality function; we will write it $x \\odot y$ and say 'equivalence' mostly. That is the honest name: $x \\odot y$ outputs 1 exactly when the two statements x and y carry the same truth value, which is what logical equivalence means. The five sightings above are the album; the algebra below is the identity card; the four jobs in the rest of the lesson are the cash the album pays.",
  },
  {
    kind: 'para',
    text: "Why 'exclusive'? Line the operator up against its close relative. The inclusive OR of chapter 2 outputs 1 when at least one input is 1 — the both-1 case is welcome there. Exclusive-OR keeps the same two disagreement cases but excludes the both-1 case: two 1s cancel rather than merge, which is the self-cancel law making its first appearance as behavior. That single exclusion is why $x \\oplus y$ is the sum bit of a half adder rather than its carry: when both inputs are 1 the sum goes to 0 and the carry absorbs the collision. The half adder of 4.2 is, in this reading, the smallest photograph of the whole family — sum and carry are the two different ways a circuit can react to a pair of colliding 1s.",
  },
  {
    kind: 'para',
    text: "The plan follows the album's logic. First the algebra: eight engine-pinned identities that make ⊕ a full citizen of Boolean algebra, standing beside its twin ⊙. Then the jobs, one section each — the odd function with its parity application (the transmission job), the equality detector (the comparison job), and the controlled inverter (the arithmetic job); the fourth job, the sum and difference bits of seat 4.2, is already banked. We close with the unit's census and the bridges forward: chapter 5's magnitude comparator and parity inside stored ROM and PLA data, and the ALU's difference machinery over in Computer Organization and Architecture.",
  },
  {
    kind: 'heading',
    text: 'The Identity Set: Eight Laws, All Pinned',
  },
  {
    kind: 'para',
    text: "Fix the definition first. The exclusive-OR of two bits, written $x \\oplus y$, outputs 1 exactly when the inputs disagree: 0 on 00, 1 on 01, 1 on 10, 0 on 11 — the column 0, 1, 1, 0 that has followed us since the half adder. Its complement, the equivalence function, written $x \\odot y$, outputs 1 exactly when the inputs agree: the column 1, 0, 0, 1. Chapter 2 treated ⊕ as a convenient shorthand; from this seat on it is an operator with rights. The eight laws below are its identity card, and every one of them has been verified by the engine on every point of its domain — the witness column records a live point each law was checked on.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Exclusive-OR (XOR)',
        def: "The binary function that outputs 1 exactly when its inputs disagree; algebraic form $x'y + xy'$, operator symbol ⊕. On two inputs its column is 0, 1, 1, 0.",
      },
      {
        term: 'Equivalence (XNOR)',
        def: "The complement of XOR — outputs 1 exactly when its inputs agree; form $xy + x'y'$, symbol ⊙. Also called the equality or coincidence function; its column is 1, 0, 0, 1.",
      },
      {
        term: 'Odd function',
        def: "An n-input exclusive-OR: outputs 1 exactly when an odd number of inputs are 1. For four inputs, exactly 8 of the 16 words qualify — the odd-weight words.",
      },
      {
        term: 'Even function',
        def: "The complement of the odd function: outputs 1 on even-weight words. Naturally realized with the equivalence operator ⊙ instead of ⊕.",
      },
      {
        term: 'Parity generator',
        def: "The transmitter circuit that computes the extra parity bit, here $P = d_0 \\oplus d_1 \\oplus d_2$, so that the whole transmitted word carries even weight.",
      },
      {
        term: 'Parity checker',
        def: "The receiver circuit $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$; it reads 0 exactly when the received word is even-parity clean, and 1 when the parity is broken.",
      },
      {
        term: 'Controlled inverter',
        def: "A bank of XOR gates sharing one control word: control 0000 passes every data bit ($b \\oplus 0 = b$), control 1111 complements every bit ($b \\oplus 1 = b'$).",
      },
      {
        term: 'Equality detector',
        def: "Four XNOR gates feeding one AND gate; it fires exactly when two 4-bit words agree in every position — on exactly 16 of the 256 ordered pairs of words.",
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The engine-pinned identity set of the exclusive-OR',
    head: ['Law', 'Statement', 'Witness', 'Reading'],
    rows: [
      ['Null law', "$x \\oplus 0 = x$", '$x = 1$', '0 is the pass-constant'],
      ['Complement law', "$x \\oplus 1 = x'$", '$x = 0$', '1 is the complement-constant'],
      ['Self-cancel law', "$x \\oplus x = 0$", '$x = 1$', 'a repeated bit annihilates itself'],
      ['Excluded middle', "$x \\oplus x' = 1$", '$x = 0$', 'a bit and its complement always disagree'],
      ['Commutativity', "$x \\oplus y = y \\oplus x$", '$(1, 0)$', 'disagreement is symmetric'],
      ['Associativity', "$(x \\oplus y) \\oplus z = x \\oplus (y \\oplus z)$", '$(1, 1, 0)$', 'grouping is free, parentheses drop'],
      ['Sum-of-products form', "$x \\oplus y = x'y + xy'$", '$(1, 0)$', 'the two disagreement minterms, ORed'],
      ['Equivalence form', "$x \\odot y = xy + x'y'$", '$(0, 0)$', 'the two agreement minterms, ORed'],
    ],
  },
  {
    kind: 'para',
    text: "Two of these laws have no analogue among the AND-OR identities of chapter 2, and they change the operator's character. The self-cancel law $x \\oplus x = 0$ says a repeated input annihilates itself — OR merely absorbs a repeat, since $x + x = x$. The excluded middle $x \\oplus x' = 1$ says a bit and its complement are guaranteed to disagree — under AND the same pair annihilates ($x x' = 0$), under OR it saturates ($x + x' = 1$), but only under XOR is the answer 1 for the reason we keep needing: the two sides differ. This is why XOR, and not OR, is the natural difference detector of the book.",
  },
  {
    kind: 'para',
    text: "The discipline behind the table deserves one sentence before the algebra starts. Each law was checked by the engine on its whole domain, not on a symbolic sketch: the one-variable laws on both points, the two-variable laws on all four, the three-variable associativity law on all eight. A law that survives its entire domain is pinned, and nothing in this seat quotes an unverified identity — the same standard every seat of the unit has been held to since 4.1's voter.",
  },
  {
    kind: 'derivation',
    title: 'The sum-of-products form of exclusive-OR',
    statement: "Express $x \\oplus y$ as a sum of minterms and check it against the disagreement column.",
    steps: [
      {
        label: 'Read the 1-rows',
        formula: "x \\oplus y = \\Sigma(1, 2)",
        explanation: "With x carrying weight 2 and y weight 1 in 2.3's minterm numbering, the 1-rows are 01 (minterm 1) and 10 (minterm 2) — exactly the two disagreement rows.",
      },
      {
        label: 'Expand each minterm',
        formula: "m_1 = x'y, \\quad m_2 = xy'",
        explanation: "Minterm 1 has x low and y high, so it is x′y; minterm 2 has x high and y low, so it is xy′ — one product per way of disagreeing.",
      },
      {
        label: 'OR the minterms',
        formula: "x \\oplus y = x'y + xy'",
        explanation: "The sum-of-products form ORs the two minterms, exactly as 2.3's Σ-notation promised: the list is the algebra waiting to be written out.",
      },
      {
        label: 'Cross-check the column',
        formula: "00 \\to 0,\\; 01 \\to 1,\\; 10 \\to 1,\\; 11 \\to 0",
        explanation: "Evaluating the form on the four points reproduces the engine column 0, 1, 1, 0 — the same column the half adder's sum bit and 4.1's collapsed flagship produced.",
      },
    ],
    result: "$x \\oplus y = x'y + xy'$ — the disagreement form: exactly one input high. The two products can never be 1 together, so the minterms never overlap and no term is redundant.",
  },
  {
    kind: 'derivation',
    title: 'The equivalence form',
    statement: "Complement the disagreement form and simplify to the agreement form of the equivalence function.",
    steps: [
      {
        label: 'Complement and apply De Morgan',
        formula: "(x'y + xy')' = (x + y')(x' + y)",
        explanation: "De Morgan turns the complement of an OR into an AND of complements, with each product flipped term by term.",
      },
      {
        label: 'Multiply out',
        formula: "xx' + xy + x'y' + y'y",
        explanation: "Four products appear when the AND is expanded; two of them are headed for the door.",
      },
      {
        label: 'Drop the impossible terms',
        formula: "xx' = 0, \\quad y'y = 0",
        explanation: "A variable ANDed with its own complement is 0 — chapter 2's complement law — so those two products vanish.",
      },
      {
        label: 'Collect what survives',
        formula: "x \\odot y = xy + x'y'",
        explanation: "What remains is the agreement form: one product for 'both bits 1', one for 'both bits 0'.",
      },
    ],
    result: "$x \\odot y = xy + x'y' = (x \\oplus y)'$ — agreement is the exact complement of disagreement. One law, two readings, and the XNOR gate is born with its own SOP form.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Exclusive-OR is its own inverse',
    text: "Stack associativity on the self-cancel law and something remarkable falls out: $x \\oplus y \\oplus y = x \\oplus (y \\oplus y) = x \\oplus 0 = x$. XOR-ing twice with the same word restores the original — the operator undoes itself. One honest sentence of intuition, no more: this self-inverse character is why re-encrypting with the same one-time pad restores the plaintext, and why a second identical parity pass cancels the first. The cipher analogy stops there; the algebra does not.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Drive the identity set on live points.',
    steps: [
      "Take $x = 1$ and $y = 0$ as the live witnesses, so $x' = 0$ and $y' = 1$.",
      "So, the null law gives $x \\oplus 0 = 1 \\oplus 0 = 1$ — the operand returned unchanged.",
      "Now, the complement law at $x = 0$: $0 \\oplus 1 = 1$, which is $x'$ at that point — the constant 1 flips the bit.",
      "Now, the self-cancel law at $x = 1$: $1 \\oplus 1 = 0$ — the bit annihilates its own copy.",
      "Now, the excluded middle at $x = 1$: $x \\oplus x' = 1 \\oplus 0 = 1$ — a bit and its complement never agree.",
      "Check the pair laws on the same witnesses: $1 \\oplus 0 = 0 \\oplus 1 = 1$ for commutativity, and $(1 \\oplus 1) \\oplus 0 = 1 \\oplus (1 \\oplus 0) = 0$ for associativity.",
      "Hence the SOP form closes the sweep at $(x, y) = (1, 0)$: $x'y + xy' = 0 \\cdot 0 + 1 \\cdot 1 = 1$, and the direct operator reads $1 \\oplus 0 = 1$ — agreement.",
    ],
    answer: "All eight laws hold on their witnesses: the four one-variable laws return 1, 1, 0, 1; commutativity and associativity agree at every grouping; and the SOP form matches the direct XOR at $(1, 0)$.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: '⊕ is not OR — the two classic slips',
    text: "Slip one: $1 \\oplus 1 = 0$, not 1 — exclusive-OR forbids double occupancy, which is precisely why it can model a sum bit that carries. Slip two: $x \\oplus 1 = x'$, not $x$ — a constant 1 on one input does not vanish the way $x + 1 = 1$ or $x \\cdot 1 = x$ might train you to expect; it complements. Whenever a simplification involving ⊕ feels slippery, fall back on the eight-law table, or on the SOP form, which converts ⊕ back into the familiar AND-OR territory of chapter 3.",
  },
  {
    kind: 'para',
    text: "Associativity earns its row in the table by deleting parentheses: $A \\oplus B \\oplus C \\oplus D$ needs no grouping convention because both parenthesizations agree, and the engine pins that agreement point by point. It also tempts us to order three- and four-input XOR gates from a catalogue. Hardware is honest about the temptation: wide XOR gates are uneconomical to fabricate, and even the two-input gate is usually assembled from cheaper parts — seat 2.4's four-NAND construction is our standing example. In practice a 4-input XOR becomes a tree of three two-input gates, two working in parallel and one combining their answers — the drawing the parity tree uses below. A straight chain of the same three gates computes the identical function one level deeper; the algebra does not care which you pick, but the clock does.",
  },
  {
    kind: 'para',
    text: "The two sum-of-products forms fix the vocabulary for everything that follows. Because $x \\oplus y$ fires on exactly-one-high inputs, an n-input XOR fires on words carrying an odd count of 1s — the odd function, proved properly in the next section — and its complement, naturally written with ⊙, fires on even counts. Disagreement, agreement, odd, even: four small words for two columns of a truth table, and every application in the remainder of this seat grows out of them.",
  },
  {
    kind: 'para',
    text: "One more reading of the table earns its keep later. The null and complement laws together say that XOR-ing with a constant k leaves a bit alone when k = 0 and flips it when k = 1 — one gate, two personalities, selected by a wire. The self-cancel and excluded-middle laws say that a bit XOR-ed with a known partner reads 0 when the partners match and 1 when they differ — one gate, a built-in comparator. The section on the controlled inverter cashes the first reading; the section on the equality detector cashes the second. Nothing in the applications that follow is more than these laws plus AND and OR.",
  },
  {
    kind: 'formula',
    name: 'Exclusive-OR, sum-of-products form',
    latex: "x \\oplus y = x'y + xy'",
    note: "The disagreement form: one product for x low, one for y low; they can never both be 1 at once.",
  },
  {
    kind: 'formula',
    name: 'Equivalence (XNOR), sum-of-products form',
    latex: "x \\odot y = xy + x'y' = (x \\oplus y)'",
    note: "The agreement form, and the exact complement of the disagreement form.",
  },
]
