
// ==================== seat 45 — part-dld45-a.ts ====================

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
    text: 'The Family Album: One Gate, Five Photographs',
  },
  {
    kind: 'para',
    text: "Think of a big family album. One relative hides in every photograph. Nobody ever says this relative's name. In this book, that relative is the **exclusive-OR** — its nickname is XOR, a tiny logic gate. Chapter 2 built it from four NAND gates and moved on. Chapter 3 kept finding its footprints between map cells that differ in exactly one variable. Unit 4 has leaned on it in seat after seat. Always a helper. Never the star. This lesson finally turns the album face out. We will name the family. We will pin its algebra with the engine. Then we will cash the four jobs the gate has quietly done since chapter 1. By the end, the operator you have been trusting on faith will carry a complete identity card.",
  },
  {
    kind: 'para',
    text: "Start with the older photographs. Seat 2.4 proved NAND universal. As a working demonstration, it wired four NAND gates into a network that outputs 1 exactly when its two inputs disagree — the exclusive-OR. The engine re-verified that bridge for this seat. The four-NAND network still equals XOR on all four input points. Then seat 4.1 analyzed the flagship $F = (a'b + ab')(a + b)$ and watched it collapse into a single exclusive-OR whose output column is 0, 1, 1, 0. The pinned identity $(a + b)(a' + b') = a'b + ab'$ was the bridge it crossed. Two different doorways, one room. Whenever a circuit cares whether bits differ, XOR is where it arrives.",
  },
  {
    kind: 'para',
    text: "Unit 4 added the newer photographs. The half adder of 4.2 produces its sum bit as $S = x \\oplus y$. The full adder stacks a third input on top: $S = x \\oplus y \\oplus z$, with the engine-pinned column 0, 1, 1, 0, 1, 0, 0, 1. Seat 4.2 also showed that the full subtractor's difference bit is the very same function of its three inputs. Booth's algorithm in 4.3 decides between add, subtract and pure shift by reading the pair $(Q_0, Q_{-1})$ — at heart a tiny two-bit comparison. And the code converters of 4.4 are XOR chains in a different uniform. The binary-to-Gray rule $G_2 = B_3 \\oplus B_2$ — with $G_1 = B_2 \\oplus B_1$ and $G_0 = B_1 \\oplus B_0$ — is exactly why adjacent Gray words from 1.6 differ in a single bit. All sixteen cyclic neighbour pairs of them.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why one gate keeps winning',
    text: "A circuit asks XOR's question whenever 'how do these bits differ?' matters more than 'what are these bits?'. Addition asks it — a sum bit is the difference of two bits. Subtraction asks it — a complement is the difference from a word of 1s. Coding asks it — Gray adjacency is disagreement planted on purpose, in exactly one position. Transmission asks it — parity is the difference count mod 2. Comparison asks it — equality is simply the absence of difference. Five questions, one operator. That is the whole family album in a sentence.",
  },
  {
    kind: 'list',
    items: [
      "Seat 2.4 — the four-NAND build: XOR assembled from cheaper parts, re-verified on all four points for this seat.",
      "Seat 4.1 — the analysis flagship $(a'b + ab')(a + b)$, which collapsed to a lone XOR with the column 0, 1, 1, 0.",
      "Seat 4.2 — the sum bits: $S = x \\oplus y$ at the half adder, $S = x \\oplus y \\oplus z$ at the full adder.",
      "Seat 4.3 — Booth's pair test on $(Q_0, Q_{-1})$: the 10 pair subtracts, the 01 pair adds, the others only shift.",
      "Seat 4.4 — the Gray chains: $G_2 = B_3 \\oplus B_2$ and its siblings, the engine of one-bit adjacency.",
    ],
  },
  {
    kind: 'para',
    text: "One small word about names, because books spell them untidily. **Exclusive-OR** is also written EX-OR or XOR, and its operator symbol ⊕ is read simply 'ex-or'. Its complement wears four hats: equivalence, XNOR, coincidence, and the equality function. We will write it $x \\odot y$ and mostly say 'equivalence'. Why is that the honest name? Because $x \\odot y$ outputs 1 exactly when the two statements x and y carry the same truth value. Agreeing is what equivalence means. The five sightings above are the album. The algebra below is the identity card. The four jobs in the rest of the lesson are the cash the album pays.",
  },
  {
    kind: 'para',
    text: "Why 'exclusive'? Play a tiny game first. A bell rings when exactly one friend raises a hand. One hand: ring. Two hands: quiet. No hands: quiet. That is the 'exclusive' part. Now put the operator beside its close relative. The inclusive OR of chapter 2 outputs 1 when at least one input is 1. There, the both-1 case is welcome. Exclusive-OR keeps the same two disagreement cases but excludes the both-1 case. Two 1s cancel instead of merging. That is the self-cancel law making its first appearance as behavior. That single exclusion is why $x \\oplus y$ is the sum bit of a half adder rather than its carry. When both inputs are 1, the sum goes to 0 and the carry absorbs the collision. So read 4.2's half adder this way. It is the smallest photograph of the whole family. Sum and carry are the two different ways a circuit can react to a pair of colliding 1s.",
  },
  {
    kind: 'para',
    text: "The plan follows the album's logic. First comes the algebra: eight engine-pinned identities that make ⊕ a full citizen of Boolean algebra, standing beside its twin ⊙. Then come the jobs, one section each. The odd function carries the parity application — the transmission job. The **equality detector** carries the comparison job. The **controlled inverter** carries the arithmetic job. The fourth job, the sum and difference bits of seat 4.2, is already banked. We close with the unit's census and the bridges forward. Chapter 5 holds the magnitude comparator and parity inside stored ROM and PLA data. The ALU's difference machinery lives over in Computer Organization and Architecture.",
  },
  {
    kind: 'heading',
    text: 'The Identity Set: Eight Laws, All Pinned',
  },
  {
    kind: 'para',
    text: "Fix the definition first. Two bits stand in front of the gate. If they disagree, the gate says 1. If they agree, it says 0. That gate is the exclusive-OR of two bits, written $x \\oplus y$. Its column reads 0 on 00, 1 on 01, 1 on 10, 0 on 11 — the column 0, 1, 1, 0 that has followed us since the half adder. Its complement is the equivalence function, written $x \\odot y$. It says 1 exactly when the inputs agree: the column 1, 0, 0, 1. Chapter 2 treated ⊕ as a convenient shorthand. From this seat on, it is an operator with rights. The eight laws below are its identity card. The engine verified every one of them on every point of its domain. The witness column records a live point each law was checked on.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Exclusive-OR (XOR)',
        def: "The function that outputs 1 exactly when its two inputs disagree; algebraic form $x'y + xy'$, operator symbol ⊕. On two inputs its column is 0, 1, 1, 0.",
      },
      {
        term: 'Equivalence (XNOR)',
        def: "The complement of XOR — it outputs 1 exactly when its inputs agree; form $xy + x'y'$, symbol ⊙. Some books call it the equality or coincidence function; its column is 1, 0, 0, 1.",
      },
      {
        term: 'Odd function',
        def: "An n-input exclusive-OR: it outputs 1 exactly when an odd number of its inputs are 1. With four inputs, exactly 8 of the 16 words qualify — the odd-weight words.",
      },
      {
        term: 'Even function',
        def: "The odd function's complement: it outputs 1 on even-weight words. It is built most naturally with the equivalence operator ⊙ instead of ⊕.",
      },
      {
        term: 'Parity generator',
        def: "The transmitter's circuit. It computes the extra parity bit, here $P = d_0 \\oplus d_1 \\oplus d_2$, so that the whole traveling word carries even weight.",
      },
      {
        term: 'Parity checker',
        def: "The receiver's circuit $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$. It reads 0 exactly when the received word is even-parity clean, and 1 when the parity is broken.",
      },
      {
        term: 'Controlled inverter',
        def: "A row of XOR gates that share one control word. Control 0000 passes every data bit ($b \\oplus 0 = b$); control 1111 complements every bit ($b \\oplus 1 = b'$).",
      },
      {
        term: 'Equality detector',
        def: "Four XNOR gates feeding one AND gate. It fires exactly when two 4-bit words agree in every position — on exactly 16 of the 256 ordered pairs of words.",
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
      ['Self-cancel law', "$x \\oplus x = 0$", '$x = 1$', 'a repeated bit cancels itself'],
      ['Excluded middle', "$x \\oplus x' = 1$", '$x = 0$', 'a bit and its complement always disagree'],
      ['Commutativity', "$x \\oplus y = y \\oplus x$", '$(1, 0)$', 'disagreement works both ways round'],
      ['Associativity', "$(x \\oplus y) \\oplus z = x \\oplus (y \\oplus z)$", '$(1, 1, 0)$', 'grouping is free, parentheses drop'],
      ['Sum-of-products form', "$x \\oplus y = x'y + xy'$", '$(1, 0)$', 'the two disagreement minterms, ORed'],
      ['Equivalence form', "$x \\odot y = xy + x'y'$", '$(0, 0)$', 'the two agreement minterms, ORed'],
    ],
  },
  {
    kind: 'para',
    text: "Two of these laws have no twin among the AND-OR identities of chapter 2. They change the operator's whole character. The self-cancel law $x \\oplus x = 0$ says a repeated input annihilates itself. OR merely absorbs a repeat, since $x + x = x$. XOR eats it. The excluded middle $x \\oplus x' = 1$ says a bit and its complement are guaranteed to disagree. Under AND the same pair annihilates ($x x' = 0$). Under OR it saturates ($x + x' = 1$). Only under XOR is the answer 1 for the reason we keep needing: the two sides differ. That is why XOR, and not OR, is the book's natural difference detector.",
  },
  {
    kind: 'para',
    text: "The discipline behind the table deserves one sentence before the algebra starts. The engine checked each law on its whole domain, not on a symbolic sketch. The one-variable laws: both points. The two-variable laws: all four points. The three-variable associativity law: all eight points. A law that survives its entire domain is pinned. Nothing in this seat quotes an unverified identity. That is the same standard every seat of the unit has been held to since 4.1's voter.",
  },
  {
    kind: 'derivation',
    title: 'The sum-of-products form of exclusive-OR',
    statement: "Write $x \\oplus y$ as a sum of minterms, then check it against the disagreement column.",
    steps: [
      {
        label: 'Read the 1-rows',
        formula: "x \\oplus y = \\Sigma(1, 2)",
        explanation: "In 2.3's minterm numbering, x carries weight 2 and y weight 1. So the 1-rows are 01 (minterm 1) and 10 (minterm 2) — exactly the two disagreement rows.",
      },
      {
        label: 'Expand each minterm',
        formula: "m_1 = x'y, \\quad m_2 = xy'",
        explanation: "Minterm 1 has x low and y high, so it is x′y. Minterm 2 has x high and y low, so it is xy′. One product per way of disagreeing.",
      },
      {
        label: 'OR the minterms',
        formula: "x \\oplus y = x'y + xy'",
        explanation: "The sum-of-products form ORs the two minterms, exactly as 2.3's Σ-notation promised. The list was the algebra waiting to be written out.",
      },
      {
        label: 'Cross-check the column',
        formula: "00 \\to 0,\\; 01 \\to 1,\\; 10 \\to 1,\\; 11 \\to 0",
        explanation: "Evaluate the form on the four points. It reproduces the engine column 0, 1, 1, 0 — the same column the half adder's sum bit and 4.1's collapsed flagship produced.",
      },
    ],
    result: "$x \\oplus y = x'y + xy'$ — the disagreement form: exactly one input high. The two products can never be 1 together. So the minterms never overlap, and no term is redundant.",
  },
  {
    kind: 'derivation',
    title: 'The equivalence form',
    statement: "Complement the disagreement form, then simplify to the agreement form of the equivalence function.",
    steps: [
      {
        label: 'Complement and apply De Morgan',
        formula: "(x'y + xy')' = (x + y')(x' + y)",
        explanation: "De Morgan turns the complement of an OR into an AND of complements. Each product flips term by term.",
      },
      {
        label: 'Multiply out',
        formula: "xx' + xy + x'y' + y'y",
        explanation: "Four products appear when the AND is expanded. Two of them are headed for the door.",
      },
      {
        label: 'Drop the impossible terms',
        formula: "xx' = 0, \\quad y'y = 0",
        explanation: "A variable ANDed with its own complement is 0. That is chapter 2's complement law, so those two products vanish.",
      },
      {
        label: 'Collect what survives',
        formula: "x \\odot y = xy + x'y'",
        explanation: "What remains is the agreement form. One product for 'both bits 1'. One for 'both bits 0'.",
      },
    ],
    result: "$x \\odot y = xy + x'y' = (x \\oplus y)'$ — agreement is the exact complement of disagreement. One law, two readings. The XNOR gate is born with its own SOP form.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Exclusive-OR is its own inverse',
    text: "Flip a light switch twice and the lamp is back where it started. In five-year-old words: XOR is that switch. Tap it twice and you are home. Stack associativity on the self-cancel law and XOR does the same trick: $x \\oplus y \\oplus y = x \\oplus (y \\oplus y) = x \\oplus 0 = x$. XOR-ing twice with the same word restores the original. The operator undoes itself. One honest sentence of intuition, no more. This self-inverse character is why re-encrypting with the same one-time pad restores the plaintext, and why a second identical parity pass cancels the first. The cipher analogy stops there. The algebra does not.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Try the eight laws on live points.',
    steps: [
      "Take $x = 1$ and $y = 0$ as the live witnesses. So $x' = 0$ and $y' = 1$.",
      "So, the null law gives $x \\oplus 0 = 1 \\oplus 0 = 1$ — the operand came back unchanged.",
      "Now, the complement law at $x = 0$: $0 \\oplus 1 = 1$, which is $x'$ at that point — the constant 1 flips the bit.",
      "Now, the self-cancel law at $x = 1$: $1 \\oplus 1 = 0$ — the bit cancels its own copy.",
      "Now, the excluded middle at $x = 1$: $x \\oplus x' = 1 \\oplus 0 = 1$ — a bit and its complement never agree.",
      "Check the pair laws on the same witnesses: $1 \\oplus 0 = 0 \\oplus 1 = 1$ for commutativity, and $(1 \\oplus 1) \\oplus 0 = 1 \\oplus (1 \\oplus 0) = 0$ for associativity.",
      "Hence the SOP form closes the sweep at $(x, y) = (1, 0)$: $x'y + xy' = 0 \\cdot 0 + 1 \\cdot 1 = 1$. The direct operator reads $1 \\oplus 0 = 1$ — agreement.",
    ],
    answer: "All eight laws hold on their witnesses. The four one-variable laws return 1, 1, 0, 1. Commutativity and associativity agree at every grouping. The SOP form matches the direct XOR at $(1, 0)$.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: '⊕ is not OR — the two classic slips',
    text: "Two slips catch almost everyone. Slip one: $1 \\oplus 1 = 0$, not 1. Exclusive-OR forbids double occupancy — which is precisely why it can model a sum bit that carries. Slip two: $x \\oplus 1 = x'$, not $x$. A constant 1 on one input does not vanish, the way $x + 1 = 1$ or $x \\cdot 1 = x$ might train you to expect. It complements. Whenever a simplification involving ⊕ feels slippery, fall back on the eight-law table. Or fall back on the SOP form, which converts ⊕ back into the familiar AND-OR territory of chapter 3.",
  },
  {
    kind: 'para',
    text: "Associativity earns its row in the table by deleting parentheses. $A \\oplus B \\oplus C \\oplus D$ needs no grouping convention, because both parenthesizations agree. The engine pins that agreement point by point. Associativity also tempts us to order three- and four-input XOR gates from a catalogue. Hardware is honest about the temptation. Wide XOR gates are uneconomical to fabricate. Even the two-input gate is usually assembled from cheaper parts — seat 2.4's four-NAND construction is our standing example. In practice a 4-input XOR becomes a tree of three two-input gates. Two gates work in parallel; one gate combines their answers. That is the drawing the parity tree uses below. A straight chain of the same three gates computes the identical function one level deeper. The algebra does not care which you pick. The clock does.",
  },
  {
    kind: 'para',
    text: "The two sum-of-products forms fix the vocabulary for everything that follows. Because $x \\oplus y$ fires on exactly-one-high inputs, an n-input XOR fires on words carrying an odd count of 1s. That is the odd function — proved properly in the next section. Its complement, naturally written with ⊙, fires on even counts. Disagreement, agreement, odd, even. Four small words for two columns of a truth table. Every application in the remainder of this seat grows out of them.",
  },
  {
    kind: 'para',
    text: "One more reading of the table earns its keep later. The null and complement laws together say this: XOR-ing with a constant k leaves a bit alone when k = 0 and flips it when k = 1. One gate, two personalities, selected by a wire. The self-cancel and excluded-middle laws say this: a bit XOR-ed with a known partner reads 0 when the partners match and 1 when they differ. One gate, a built-in comparator. The controlled-inverter section cashes the first reading. The equality-detector section cashes the second. Nothing in the applications that follow is more than these laws plus AND and OR.",
  },
  {
    kind: 'formula',
    name: 'Exclusive-OR, sum-of-products form',
    latex: "x \\oplus y = x'y + xy'",
    note: "The disagreement form: one product for x low, one for y low. They can never both be 1 at once.",
  },
  {
    kind: 'formula',
    name: 'Equivalence (XNOR), sum-of-products form',
    latex: "x \\odot y = xy + x'y' = (x \\oplus y)'",
    note: "The agreement form — and the exact complement of the disagreement form.",
  },
]

// ==================== seat 45 — part-dld45-b.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 4.5 — Exclusive-OR and Equivalence Functions                  */
/* Part B: the odd function, parity, the equality detector (middle)   */
/* ------------------------------------------------------------------ */

export const blocks45b: Block[] = [
  {
    kind: 'heading',
    text: 'The Odd Function: Eight Words of Sixteen',
  },
  {
    kind: 'para',
    text: "Feed an exclusive-OR tree more than two inputs, and a pattern appears that deserves its own name. Watch the output as the inputs arrive one at a time. Each new 1 toggles the running value, like flicking a light switch. Each new 0 leaves it alone. That is the complement law and the null law doing shift work. When the last input has been absorbed, the output is 1 exactly when the input word contains an odd number of 1s. Count the 1s like cookies and pair them up. A leftover cookie means the count is odd. A function with that property is called an **odd function**. Its complement, which fires on even-weight words, is the **even function**. For four inputs the engine census is exact. Of the sixteen 4-bit words, exactly eight — the odd-weight ones — drive $A \\oplus B \\oplus C \\oplus D$ to 1.",
  },
  {
    kind: 'equation',
    latex: 'F = A \\oplus B \\oplus C \\oplus D',
    note: "The odd function on four inputs: it reads 1 exactly on the eight odd-weight words — indices 1, 2, 4, 7, 8, 11, 13, 14 — and 0 on the other eight.",
  },
  {
    kind: 'derivation',
    title: 'Why an n-input exclusive-OR is the odd function',
    statement: "Show that a tree of exclusive-OR gates over n inputs fires exactly on odd-weight words.",
    steps: [
      {
        label: 'Two inputs first',
        formula: "x \\oplus y = x'y + xy'",
        explanation: "The disagreement form fires on 01 and 10 — the two weight-1 words. The weight-0 word 00 and the weight-2 word 11 stay dark.",
      },
      {
        label: 'Extend by one input',
        formula: "(x \\oplus y) \\oplus z",
        explanation: "By associativity, growing the tree by one input just XORs the previous output with the new bit. No regrouping is ever needed.",
      },
      {
        label: 'Watch the toggle',
        formula: "F \\oplus 0 = F, \\qquad F \\oplus 1 = F'",
        explanation: "The null and complement laws do all the work. A 0 input preserves the running value. A 1 input flips it.",
      },
      {
        label: 'Count the flips',
        formula: "\\text{output} = \\text{weight} \\bmod 2",
        explanation: "Start from 0. Each 1 in the word flips the running value exactly once. So the output ends on 1 precisely when the number of flips — the weight — is odd.",
      },
    ],
    result: "An $n$-input exclusive-OR is the odd function: output 1 exactly on odd-weight words. For four inputs the census is pinned — eight of the sixteen words, indices 1, 2, 4, 7, 8, 11, 13, 14.",
  },
  {
    kind: 'figure',
    caption:
      "The 4-input parity tree: three two-input XOR gates in the tree shape. The word 1011 flows left to right. The top gate computes $1 \\oplus 0 = 1$. The bottom gate computes $1 \\oplus 1 = 0$. The output gate computes $1 \\oplus 0 = 1$. Three 1s in — odd weight — output 1. Exactly eight of the sixteen words end this way.",
    svg: dld45ParityTreeSvg(),
  },
  {
    kind: 'para',
    text: "Read the drawing from the inputs. The word 1011 arrives. The top gate takes $A$ and $B$ and produces $1 \\oplus 0 = 1$. The bottom gate takes $C$ and $D$ and produces $1 \\oplus 1 = 0$. The output gate combines $1 \\oplus 0 = 1$. The tree shape matters only for speed. Two gates work in parallel, and the third waits on both. So a four-input word is judged in two gate levels. A straight chain of the same three gates — 4.2's full-adder sum $S = x \\oplus y \\oplus z$ is exactly a three-input chain — needs one level per extra input. Associativity guarantees that the two drawings compute the same function. Only the stopwatch can tell them apart.",
  },
  {
    kind: 'para',
    text: "The tree also explains a coincidence you met in 4.2. The full adder's sum column is 0, 1, 1, 0, 1, 0, 0, 1. That is the odd function on three variables in disguise. Read the eight rows as 3-bit words, and the 1s sit exactly on 001, 010, 100 and 111 — the four odd-weight words, $\\Sigma(1, 2, 4, 7)$ in 2.3's notation. That is no accident. A sum bit answers one question: did an odd number of 1s arrive at this position? And that question is the odd function's whole personality. The half adder's 0, 1, 1, 0 is the two-variable case. There, odd weight and plain disagreement coincide.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The checkerboard no map can group',
    text: "Draw the odd function on a four-variable Karnaugh map from 3.1, and the 1s form a checkerboard. No two of them share an edge. Why? Two odd-weight words always differ in an even, nonzero number of positions — at least two. Grouping is impossible, and two-level simplification is powerless. Seat 4.2's engine census priced the three-input odd function — the full-adder sum $\\Sigma(1, 2, 4, 7)$ — at four 3-input ANDs plus one 4-input OR for that single output. The XOR realization needs just two XOR gates. 3.3's two-level NAND/NOR law and 3.4's tabulation method both hunt for smaller AND-OR covers. The odd function is the standing proof that sometimes the winning move is a different operator, not a smaller cover.",
  },
  {
    kind: 'para',
    text: "The even function is the odd function's complement, and it is where the equivalence gate comes home. On four inputs the even function fires on the eight even-weight words. That includes 0000, which the odd function never touches. It is written most naturally with ⊙. For an even number of inputs the two functions are complements, exactly as $x \\odot y = (x \\oplus y)'$ states. For an odd number of inputs the roles merge. A three-bit word with an even number of 0s necessarily holds an odd number of 1s. So the equivalence and the exclusive-OR of three inputs land on the same truth table. Give that merger one slow read. It is the reason a three-input XNOR is not simply 'the complement of a three-input XOR'. A two-input XNOR always is.",
  },
  {
    kind: 'heading',
    text: 'Parity: The Generator and the Checker',
  },
  {
    kind: 'para',
    text: "Think of getting dressed in the morning. One tiny check: both shoes on. That little check is what **parity** gives a binary message. Chapter 1.5 introduced parity as the cheapest insurance a binary message can carry. Append one extra bit, chosen so that the whole word always holds an even number of 1s. Or always an odd number — so long as both ends agree on the convention. Then a single flip in transit breaks the invariant where the receiver can see it. What 1.5 stated as a coding idea, this section builds as a circuit. The builder is the odd function wearing its work clothes. The transmitter's circuit is the **parity generator**. The receiver's is the **parity checker**. Both are XOR trees with modest makeovers.",
  },
  {
    kind: 'equation',
    latex: 'P = d_0 \\oplus d_1 \\oplus d_2',
    note: "The even-parity generator on three data bits: P lands so that the traveling word $d_0 d_1 d_2 p$ always carries even weight.",
  },
  {
    kind: 'table',
    caption: 'The even-parity generator over all eight data triples — the traveling word never weighs odd.',
    head: ['$d_0$', '$d_1$', '$d_2$', '$P$', 'Word $d_0 d_1 d_2 p$', 'Weight'],
    rows: [
      ['0', '0', '0', '0', '0000', '0 — even'],
      ['0', '0', '1', '1', '0011', '2 — even'],
      ['0', '1', '0', '1', '0101', '2 — even'],
      ['0', '1', '1', '0', '0110', '2 — even'],
      ['1', '0', '0', '1', '1001', '2 — even'],
      ['1', '0', '1', '0', '1010', '2 — even'],
      ['1', '1', '0', '0', '1100', '2 — even'],
      ['1', '1', '1', '1', '1111', '4 — even'],
    ],
  },
  {
    kind: 'para',
    text: "Read the two rightmost columns, and the design intent is visible. Whatever the data, the traveling word always weighs 0, 2 or 4 — never odd. The generator computes nothing about the data as a number. It tracks only the parity of the weight. That is why two two-input XOR gates in a chain suffice for three data bits. The checker at the far end is the same tree with one more input. It XORs the three received data bits together with the received parity bit. Then it lets the single output speak.",
  },
  {
    kind: 'equation',
    latex: 'C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p',
    note: "The even-parity checker: C = 0 exactly when the received word is clean — the engine verified this law on all sixteen received words.",
  },
  {
    kind: 'para',
    text: "A note on conventions, because both live in the wild. This seat uses even parity. So the generator is the bare XOR tree, and a clean word reads $C = 0$. Odd parity flips both readings. The generator complements the tree — it fires when the data weighs even, so that data plus parity weighs odd — and a clean word then reads $C = 1$. The hardware is the same XOR tree either way. Only the interpretation of one output changes. Examination papers always state the convention. Read it before the first line of the solution, not after.",
  },
  {
    kind: 'para',
    text: "One small economy closes the section. The checker is the generator plus one input. Hold the checker's parity input at 0, and the null law erases that input. The checker then computes exactly the generator's P. So one XOR tree, wired once, serves both ends of the link. The transmitter drives it with the three data bits and reads P. The receiver drives it with the three data bits plus the received p and reads C. Designers love this kind of doubling. It is the same instinct that made 4.2's adder-subtractor one machine instead of two. And it reappears in chapter 5's MSI parity parts, where a single catalogue block is strung to generate on transmit and to check on receive.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Generate, send, flip, and catch.',
    steps: [
      "Take the data $d_0 = 1$, $d_1 = 1$, $d_2 = 0$ — weight 2, already even.",
      "So, the generator computes $P = 1 \\oplus 1 \\oplus 0 = 0$. The word that travels is 1100, weighing 2 — even, exactly as the contract demands.",
      "Now, the clean delivery: the checker reads $C = 1 \\oplus 1 \\oplus 0 \\oplus 0 = 0$ — no complaint.",
      "Now, let the parity bit itself flip in transit: the receiver sees 1101, which weighs 3 — odd.",
      "Check: $C = 1 \\oplus 1 \\oplus 0 \\oplus 1 = 1$ — the flag rises. The engine verified this exact law on all sixteen possible received words.",
    ],
    answer: "$P = 0$ for data 110; the clean word 1100 gives $C = 0$; the flipped word 1101 gives $C = 1$ — one flip, caught.",
  },
  {
    kind: 'para',
    text: "Two honest limits keep the picture true. First, parity detects any odd number of flips — one flip, or three. But an even number of flips restores the invariant and slips through unnoticed. Single-flip detection is the contract. It is the contract that healthy buses and memories overwhelmingly sign. Second, detection is not correction. The checker announces that something is wrong. It never says which bit fell. Both limits are exactly where 1.5's Hamming code picks up the story. Several check bits, each watching its own subset of positions. The pattern of broken checks then names the flipped position. The single parity bit of this section is the one-check-bit case of that bigger machine. One watch over everything buys detection. Split watches buy location. We cross-reference and leave the positioning to 1.5, where it belongs.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Detection buys one bit of insurance',
    text: "A parity system is a small bet. You spend one extra bit of bandwidth. You bet that flips are rare and solitary. When that assumption holds, every single-bit error in a word of any length is caught. The cost is one XOR tree at each end of the link. When the bet fails, it fails silently — two flips cancel exactly. Hamming's move in 1.5 was to stop trusting the channel and start interrogating positions.",
  },
  {
    kind: 'formula',
    name: 'Even-parity generator and checker',
    latex: 'P = d_0 \\oplus d_1 \\oplus d_2 \\qquad C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p',
    note: 'The generator lands P so the word weighs even. The checker reads 0 exactly on clean words — all sixteen rows engine-verified.',
  },
  {
    kind: 'heading',
    text: 'The Equality Detector: Agreement as a Signal',
  },
  {
    kind: 'para',
    text: "Here is a game you already play. Two socks come out of the laundry. You hold them up and ask: do these match? Turn the equivalence form around, and it stops being algebra and becomes the same question: do these two bits match? The XNOR gate answers it — 1 for a match, 0 for a mismatch. Its form $xy + x'y'$ lists the two ways of matching: both 1, or both 0. Two words match bit for bit exactly when every one of their bit pairs matches. So a word comparator is a row of XNOR gates whose outputs must all read 1 at once. And 'all 1 at once' is precisely the question an AND gate exists to ask.",
  },
  {
    kind: 'table',
    caption: 'Disagreement and agreement as complementary columns.',
    head: ['$x$', '$y$', '$x \\oplus y$', '$x \\odot y$'],
    rows: [
      ['0', '0', '0', '1'],
      ['0', '1', '1', '0'],
      ['1', '0', '1', '0'],
      ['1', '1', '0', '1'],
    ],
  },
  {
    kind: 'para',
    text: "The naming is untidy again. XNOR reads as 'not exclusive-OR'. The gate is drawn as an XOR body with a small inversion bubble on its output — the same bubble convention that NAND and NOR borrow from NOT in 2.4's gate zoo. For design purposes, the form is what matters. Two products, one per way of agreeing, with the 1s of the truth table sitting exactly where the XOR's 0s sit. Every XNOR below can be read as 'XOR then invert'. The drawings mark the bubble explicitly, so that the reading stays mechanical.",
  },
  {
    kind: 'para',
    text: "Before wiring the detector, notice what the row of XNOR outputs is besides a checklist: it is a mask of agreement. Wherever the two words match, the mask reads 1. Wherever they differ, it reads 0. Its complement — the row of XOR outputs — marks the differing positions with 1s. A comparator that must report not just whether two words differ but where can read that mask directly. One that only needs the whether collapses it with the AND. The same mask idea returns in Computer Organization and Architecture as the ALU's first move in subtraction — find where the words differ. And it returns in chapter 5's comparator, which ranks the differing positions by weight.",
  },
  {
    kind: 'para',
    text: "The 4-bit **equality detector** wires four XNOR gates — one per bit position — into a single AND gate. The engine has exercised the whole circuit across all 256 ordered pairs of 4-bit words, and the AND fires on exactly 16 of them. The count deserves a moment's thought, because it explains the detector's character. For each of the sixteen words the right input might hold, there is exactly one left input that agrees with it in every position — the same word. Sixteen possible matches, sixteen hits. Every other pair fails at least one XNOR. And the AND, being unforgiving by nature, stays dark.",
  },
  {
    kind: 'figure',
    caption:
      "The 4-bit equality detector on two live pairs. Left: $A = B = 1011$ — all four XNORs read 1 and the AND fires. It is one of the 16 firing pairs among 256. Right: the near miss $A = 1011$, $B = 1010$ fails only at bit 0 (the red path). So the AND reads 0, and the words are declared unequal.",
    svg: dld45EqualitySvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Run the equality detector on a near miss.',
    steps: [
      "Take $A = 1011$ and $B = 1010$ — a near miss that differs only in bit 0.",
      "So, the top three positions agree: $1 \\odot 1 = 1$, $0 \\odot 0 = 1$, $1 \\odot 1 = 1$.",
      "Now, bit 0 disagrees: $1 \\odot 0 = 0$. The agreement form confirms it — $xy + x'y' = 1 \\cdot 0 + 0 \\cdot 1 = 0$.",
      "So, the AND collects the four values $1 \\cdot 1 \\cdot 1 \\cdot 0 = 0$. The detector declares the words unequal. The single failing position is visible in the gate outputs themselves.",
      "Check the twin case $B = 1011$: all four XNORs read 1, the AND fires, and the pair counts among the engine's 16 firing pairs out of 256.",
    ],
    answer: "The near miss fails at bit 0 — XNOR outputs 1, 1, 1, 0 and the AND reads 0; the true equal pair lights all four XNORs and fires, one of 16 hits in 256.",
  },
  {
    kind: 'para',
    text: "Equality is the middle slice of a bigger machine. A magnitude comparator — one of chapter 5's MSI showcase blocks — must report $A > B$, $A = B$ or $A < B$. Its equal output is precisely this detector: the XNOR row and the collecting AND. The greater-than and less-than slices demand more. They need weighted comparisons from the most significant position downward. Chapter 5 builds them with decoders and multiplexers already in the toolkit. What this seat contributes is the finished middle slice, engine-counted and ready to be lifted. When you meet the comparator there, recognize the family photograph.",
  },
  {
    kind: 'formula',
    name: 'The 4-bit equality detector',
    latex: 'E = (a_3 \\odot b_3)(a_2 \\odot b_2)(a_1 \\odot b_1)(a_0 \\odot b_0)',
    note: 'Four agreements ANDed into one signal — fires on exactly 16 of the 256 ordered pairs of 4-bit words.',
  },
]

// ==================== seat 45 — part-dld45-c.ts ====================

/* ------------------------------------------------------------------ */
/* Seat 4.5 — Exclusive-OR and Equivalence Functions                  */
/* Part C: the controlled inverter, the unit census, quiz, exercises  */
/* ------------------------------------------------------------------ */

export const blocks45c: Block[] = [
  {
    kind: 'heading',
    text: 'The Controlled Inverter: Pass or Complement',
  },
  {
    kind: 'para',
    text: "The last job is the strangest and the most useful. Imagine a mirror with a switch. Switch off: it shows you exactly as you are. Switch on: it shows you back-to-front. Take the identity pair $b \\oplus 0 = b$ and $b \\oplus 1 = b'$ and read it backwards, as a promise. Wire a data bit into one input of an XOR gate and a control line into the other. The gate becomes a programmable inverter — a **controlled inverter**. Control 0 delivers the bit unchanged. Control 1 delivers its complement. Replicate that gate once per bit of a word, and drive every control input from one shared line. Now the whole word passes or complements on a single signal. The engine has checked the extreme case across the whole space. Word ⊕ 1111 lands on the bitwise complement for all sixteen 4-bit words. The running example: 0111 lands on 1000.",
  },
  {
    kind: 'equation',
    latex: "b \\oplus 0 = b \\qquad b \\oplus 1 = b'",
    note: 'One bit of the controlled inverter: the control line chooses between the null law and the complement law.',
  },
  {
    kind: 'figure',
    caption:
      "The controlled inverter as a panel. Left: control 0 — every XOR gate passes its bit, and the word 0111 arrives unchanged. Right: control 1 — the same word through the same gates comes out complemented as 1000. One instance of the engine census that holds for all sixteen words.",
    svg: dld45ControlledInverterSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 4. Drive the controlled inverter.',
    steps: [
      "Take the word 0111 on the data lines and the control word 0000 — INV de-asserted.",
      "So, every gate applies the null law $b \\oplus 0 = b$: the word 0111 passes through unchanged.",
      "Now, assert INV: the control word becomes 1111 and every gate applies the complement law $b \\oplus 1 = b'$.",
      "So, bit by bit: $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $1 \\oplus 1 = 0$, $1 \\oplus 1 = 0$ — the output word is 1000.",
      "Check the census: the engine drove word ⊕ 1111 through all sixteen 4-bit words. Every one landed on its bitwise complement; 0111 lands on 1000.",
    ],
    answer: "Control 0000 passes 0111; control 1111 complements it to 1000 — and the census covers all sixteen words.",
  },
  {
    kind: 'para',
    text: "Now the honest paragraph that ties three seats together, because this small panel has been working inside the unit all along. Chapter 1.3 taught complement subtraction as a paper method. Complement the subtrahend. Add. Settle the end carry. Seat 4.2 mechanized it. In the 4-bit adder-subtractor, one mode line feeds the XOR bank in front of the adder. Mode 0 passes the word B for plain addition. Mode 1 complements every B bit while the carry-in supplies the +1. So a single adder performs both operations. The engine witnessed $0111 + 1101 = 0100 = 4 = 7 - 3$ flowing through exactly this path. Seat 4.3 then leaned on the same machinery in software rhythm. Booth's subtract step — the A -= B move on a 10 pair — is executed by that very negate-and-add path inside the datapath. One identity pair, one gate bank, three appearances. Paper method, wired datapath, sequenced algorithm.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Subtraction is addition under controlled inversion',
    text: "In two's-complement arithmetic, $x - y$ is computed as $x + (y \\oplus 1111) + 1$. Complement the subtrahend word with the XOR bank. Let the carry-in add the one. The adder never learns that subtraction happened. The identity $b \\oplus 1 = b'$ is the entire mechanism. Every subtraction in unit 4's machines — whether paper (1.3), wired (4.2) or sequenced (4.3) — is this one law wearing different clothes.",
  },
  {
    kind: 'para',
    text: "One more pass over the panel sharpens the picture. Complementing twice must return the original — that is the self-inverse character from the identity set. Indeed, control 1111 applied twice delivers the word back: w ⊕ 1111 ⊕ 1111 = w. So the bank is safe to pulse. An inverter asserted for one cycle and released leaves no residue. And because the bank complements all bits at once, it is the word-level version of the one-bit complement law. The parity tree was the word-level version of the toggle argument in just the same way. Unit 4 keeps handing us the same trade. A law about bits, lifted by repetition into a law about words.",
  },
  {
    kind: 'para',
    text: "Close the album with the census this seat promised at the opening. Exclusive-OR ran unit 4 as four different workers. Each worker's engine receipt is printed somewhere above. One line each, in the order the jobs appeared:",
  },
  {
    kind: 'list',
    items: [
      "The odd function and parity: the n-input XOR flags odd weight — 8 of the 16 four-bit words — and the generator P with its checker C ride it, with C = 0 exactly on clean even-parity words.",
      "The equality detector: four XNORs into one AND, firing on exactly 16 of the 256 ordered pairs — the finished middle slice of chapter 5's magnitude comparator.",
      "The controlled inverter: control word 0000 passes and 1111 complements — word ⊕ 1111 = the bitwise complement on all sixteen words — and negate-and-add subtraction lives inside it.",
      "The sum and difference bits: $S = x \\oplus y$ at the half adder and $S = x \\oplus y \\oplus z$ at the full adder (4.2), with the Gray chains $G_i = B_{i+1} \\oplus B_i$ (4.4) as disagreement turned into adjacency.",
    ],
  },
  {
    kind: 'para',
    text: "Forward, the family keeps growing. Chapter 5's MSI blocks put these circuits into catalogue form. The magnitude comparator carries this seat's detector at its core. Parity bits are stored and re-checked inside ROM and PLA data words. Decoders and multiplexers are assembled from the same gate stock. Computer Organization and Architecture meets the XOR bank again as the ALU's difference machinery. There, the mode line of the adder-subtractor is, at the architecture level, one bit of an instruction. And for the GATE candidate the message is blunt. XOR identities, odd-function minterm counts and parity questions are quick marks. The laws are eight. The censuses are small. Both fit in memory the night before the paper.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'GATE lens: the exclusive-OR quick marks',
    text: "In the GATE Digital Logic paper, exclusive-OR returns in three repeatable shapes. Simplification items: the eight laws do all the work. Watch especially for the $x \\oplus x = 0$ cancel hiding inside longer chains. Count-the-minterms items: an n-input XOR carries exactly half the truth table as 1s — the odd-weight words, 8 of 16 at four variables. Parity items: generator plus checker, one flip flagged, two flips invisible. All three shapes are one-step questions once the identity card is memorized. That is why this seat's table is worth committing outright.",
  },
  {
    kind: 'para',
    text: "Before the quiz, check the exit criteria. You should now be able to state all eight identities and verify each on a live point. You should be able to convert between the ⊕ form and the SOP form in either direction. You should be able to explain why an n-input XOR is the odd function and count its minterms — 8 of 16 at four variables. You should be able to wire the generator-checker pair and say exactly what C = 0 and C = 1 mean. You should be able to drive a controlled inverter and trace negate-and-add subtraction through it. And you should be able to build the 4-bit equality detector with its 16-of-256 census. Every one of those sentences is a job XOR was already doing for you elsewhere in this book. The only change is that now you can do it back.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Simplify $x \\oplus x \\oplus x'$ completely.",
        options: ['$x$', '$0$', '$1$', "$x'$", "$x \\oplus x'$"],
        answer: 3,
        explain:
          "Group the left pair first — associativity lets us choose. The self-cancel law gives $x \\oplus x = 0$, so the expression becomes $0 \\oplus x'$. Now read the null law $x \\oplus 0 = x$ right-to-left, with $x'$ as the operand. It turns $0 \\oplus x'$ into $x'$, so the whole expression equals $x'$. Why do the other options fail? The option $x$ would follow from $x \\oplus 0$, not from $x \\oplus x$. The option $0$ is only the value of $x \\oplus x$ alone, before the third term arrives. The option $1$ is only the value of $x \\oplus x'$ alone. And the last option merely restates an unsimplified subexpression — it equals 1, not $x'$.",
      },
      {
        q: 'The 4-input exclusive-OR $A \\oplus B \\oplus C \\oplus D$ is fed all sixteen 4-bit words in turn. For how many of them does it output 1?',
        options: [
          '8 — the odd-weight words',
          '4 — only the weight-1 words',
          '6 — the words with index 1 through 6',
          '10 — the words of weight 2 or 3',
          '16 — every word',
        ],
        answer: 0,
        explain:
          'The engine census for this exact function pins the answer. The 4-input exclusive-OR is the odd function, and exactly 8 of the 16 words carry odd weight — as indices, 1, 2, 4, 7, 8, 11, 13, 14. The weight-1 words are only four of those eight; their partners are the four weight-3 words. Six matches no structural cut here. Indices 1 through 6 include even-weight words such as 0011 and exclude odd-weight words such as 1000. Ten counts the words of weight 2 or 3. But the weight-2 words drive the output to 0, so ten is not a count of 1-outputs. And sixteen would require every word to fire. The word 0000 already disproves that.',
      },
      {
        q: 'An even-parity link sends $P = d_0 \\oplus d_1 \\oplus d_2$ alongside the data, and the receiver computes $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$. The link is healthy when the checker reads:',
        options: [
          '$C = 1$ — an odd number of received bits are 1',
          '$C = 0$ — the received word $d_0 d_1 d_2 p$ carries even weight',
          '$C = 0$ — only when all four received bits are 0',
          '$C = 1$ — the checker complements the parity bit',
          '$C = 0$ — the checker ignores the parity bit',
        ],
        answer: 1,
        explain:
          'The engine-verified law reads: $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$ equals 0 exactly when the received word is even-parity clean. The generator chose $P$ precisely so that the four-bit word would weigh even. A clean delivery therefore weighs even, and the checker stays silent at $C = 0$. The two options claiming $C = 1$ describe the error case — an odd number of received 1s. No complementing happens anywhere in the checker. The all-zeros option names just one of the eight clean words. It mistakes a special case for the rule. And the checker ignores nothing. Remove $p$ from the formula and no check remains to read.',
      },
      {
        q: 'A 4-bit controlled inverter drives every data bit $b_i$ through $b_i \\oplus k_i$. With the word 0111 on the data lines and the control word $k = 1111$, the output word is:',
        options: [
          '0111 — a control of all 1s passes the word',
          '1111 — the output copies the control word',
          '1000 — every bit is complemented',
          '0000 — an XOR with all 1s clears the word',
          '0110 — only the lowest bit is complemented',
        ],
        answer: 2,
        explain:
          'Run it bit by bit: $0 \\oplus 1 = 1$, then $1 \\oplus 1 = 0$ three times. The output is 1000 — the pinned census says word ⊕ 1111 is the bitwise complement on all sixteen words, and 0111 is one of them. Passing requires the control word 0000, not 1111. The pass case is the null law, and all-1s is the complement law. The output never copies the control word — XOR is not a multiplexer. The clears-the-word option confuses XOR with AND against 0000. Complementing only the lowest bit would take the control 0001. That different question would answer 0110.',
      },
      {
        q: 'A 4-bit equality detector — four XNOR gates into one AND — is exercised with all 256 ordered pairs of 4-bit words $(A, B)$. Its output fires for exactly:',
        options: [
          '1 pair — only $A = B = 0000$',
          '4 pairs — one per bit position',
          '15 pairs — one per nonzero word',
          '32 pairs — two per word',
          '16 pairs — exactly one $A$ for every $B$',
        ],
        answer: 4,
        explain:
          'The engine ran the full detector over all 256 ordered pairs, and the AND fired on exactly 16. Here is the counting argument. For each of the sixteen possible words on the B side there is exactly one word on the A side that agrees with it in all four positions — the same word. And agreement in all four positions is precisely what lights all four XNORs and the AND behind them. Only 0000 against 0000 is one special case of the sixteen, not the answer. The one-per-bit-position option mistakes a single XNOR job for the whole detector job. Fifteen excludes the all-zero agreement, which certainly fires. Thirty-two has no mechanism behind it. Agreement is all-or-nothing per word, never two hits per word.',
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
            q: "Put the pinned identity set on live witnesses. (a) At $x = 1$, compute $x \\oplus 0$, $x \\oplus 1$, $x \\oplus x$ and $x \\oplus x'$. (b) At $(x, y) = (0, 1)$, check the commutative law. (c) At $(x, y) = (1, 0)$, evaluate the SOP form $x'y + xy'$ and compare it with $x \\oplus y$.",
            solution: [
              "Take $x = 1$. The null law gives $1 \\oplus 0 = 1$. The complement law gives $1 \\oplus 1 = 0$, which is $x'$ at this point. The self-cancel law gives $1 \\oplus 1 = 0$. The excluded middle gives $1 \\oplus 0 = 1$, since $x' = 0$ here.",
              'So, the four one-variable laws return 1, 0, 0, 1 on this witness: pass, complement, cancel, saturate.',
              'Now, commutativity at $(0, 1)$: $0 \\oplus 1 = 1$ and $1 \\oplus 0 = 1$ — the same value from both orderings.',
              "Now, the SOP form at $(1, 0)$: $x'y + xy' = 0 \\cdot 0 + 1 \\cdot 1 = 1$.",
              'Check against the direct evaluation: $1 \\oplus 0 = 1$ — the form and the operator agree on the witness.',
            ],
            answer: "At $x = 1$: 1, 0, 0, 1. Commutativity holds at $(0, 1)$. The SOP form gives $0 \\cdot 0 + 1 \\cdot 1 = 1 = 1 \\oplus 0$.",
            figures: [
              {
                caption: 'The identity ladder: all eight pinned laws, each evaluated on a live witness point.',
                svg: dld45IdentityLadderSvg(),
              },
            ],
          },
          {
            q: 'List all eight 4-bit words of odd weight, give the weight of each, and evaluate $F = A \\oplus B \\oplus C \\oplus D$ for the words 1011 and 0110.',
            solution: [
              'Take the weights in order. A 4-bit word weighs odd exactly when it holds one or three 1s.',
              'So, the weight-1 words are 0001, 0010, 0100 and 1000, and the weight-3 words are 0111, 1011, 1101 and 1110. Eight words in all, matching the engine census of 8 out of 16.',
              'Now, 1011 holds three 1s — odd — so $F(1011) = 1$. Through the tree: $1 \\oplus 0 = 1$, then $1 \\oplus 1 = 0$, then $1 \\oplus 0 = 1$.',
              'Now, 0110 holds two 1s — even — so $F(0110) = 0$.',
              'Check the pairing: every word not on the list weighs 0, 2 or 4 — even — and lands on $F = 0$. Eight dark words against eight lit.',
            ],
            answer: 'Odd-weight words: 0001, 0010, 0100, 1000, 0111, 1011, 1101, 1110 (weights 1, 1, 1, 1, 3, 3, 3, 3); $F(1011) = 1$ and $F(0110) = 0$.',
            figures: [
              {
                caption: 'The odd-function census grid: all sixteen words shaded by the output they produce — eight lit, eight dark.',
                svg: dld45OddCensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'An even-parity link carries three data bits. For the data $d_0 = 1$, $d_1 = 0$, $d_2 = 1$: (a) compute the generator bit $P = d_0 \\oplus d_1 \\oplus d_2$ and the traveling word; (b) evaluate the checker $C = d_0 \\oplus d_1 \\oplus d_2 \\oplus p$ on a clean delivery; (c) evaluate $C$ after the bit $d_1$ flips in transit.',
            solution: [
              'Take the generator: $P = 1 \\oplus 0 \\oplus 1$. Pair left to right: $1 \\oplus 0 = 1$, then $1 \\oplus 1 = 0$. So $P = 0$.',
              'So, the traveling word $d_0 d_1 d_2 p$ is 1010, which weighs 2 — even, exactly as the parity contract demands.',
              'Now, the clean delivery: $C = 1 \\oplus 0 \\oplus 1 \\oplus 0 = 0$. The checker stays silent. The engine verified this silence rule on all sixteen received words.',
              'Now, the flip: $d_1$ arrives as 1, so the receiver sees 1110, which weighs 3 — odd.',
              'Check: $C = 1 \\oplus 1 \\oplus 1 \\oplus 0 = 1$. The error flag rises, and the single flip is caught.',
            ],
            answer: '$P = 0$ and the traveling word is 1010; a clean delivery gives $C = 0$; after $d_1$ flips, $C = 1$ — detected.',
            figures: [
              {
                caption: "The Hamming bridge: this seat's single check bit over everything, versus 1.5's split watches that buy location.",
                svg: dld45HammingBridgeSvg(),
              },
            ],
          },
          {
            q: 'Feed the 4-bit equality detector $A = 1011$ and $B = 1010$. Compute all four XNOR outputs, the AND output, and state how many of the 256 ordered pairs of 4-bit words make the detector fire.',
            solution: [
              'Take the bit pairs in position order: bit 3 sees $(1, 1)$, bit 2 sees $(0, 0)$, bit 1 sees $(1, 1)$, bit 0 sees $(1, 0)$.',
              'So, the XNORs read $1 \\odot 1 = 1$, $0 \\odot 0 = 1$, $1 \\odot 1 = 1$ and $1 \\odot 0 = 0$. The agreement form gives $1 \\cdot 0 + 0 \\cdot 1 = 0$ at bit 0.',
              'Now, the AND collects the four values: $1 \\cdot 1 \\cdot 1 \\cdot 0 = 0$. The detector declares the words unequal, failing at exactly one position.',
              'Check the census: for each of the sixteen possible words on the B side, exactly one A-side word — the same word — lights all four XNORs. So exactly 16 of the 256 ordered pairs fire.',
            ],
            answer: 'XNOR outputs 1, 1, 1, 0; AND output 0 — unequal; exactly 16 of the 256 pairs fire the detector.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Inside the 4-bit adder-subtractor of seat 4.2, subtraction runs as negate-and-add: an XOR bank complements the subtrahend word and the carry-in supplies the +1. Trace the computation $0111 - 0011$: give the bank's output on 0011, the two's complement it becomes, and the final sum.",
            solution: [
              'Take the subtrahend 0011 and drive the bank with the control word 1111: bit by bit, $0 \\oplus 1 = 1$, $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $1 \\oplus 1 = 0$.',
              'So, the bank outputs 1100 — the bitwise complement of 0011. One instance of the census that holds for all sixteen words.',
              "Now, the carry-in adds the 1: $1100 + 1 = 1101$, the engine-pinned two's complement of 0011.",
              'Now, the adder finishes: $0111 + 1101 = 0100$ in 4-bit arithmetic — the pinned witness — which is 4, and indeed $7 - 3 = 4$.',
              'Check the pass case: with control 0000 the bank delivers 0011 unchanged and the carry-in stays 0. The same hardware then performs the plain addition $0111 + 0011 = 1010$, the pinned ripple witness of seat 4.2.',
            ],
            answer: '$0011 \\oplus 1111 = 1100$; with the carry-in it becomes 1101; and $0111 + 1101 = 0100 = 4 = 7 - 3$.',
          },
          {
            q: "Seat 2.4 wired exclusive-OR from four NAND gates: $n_1 = \\overline{xy}$, $n_2 = \\overline{x n_1}$, $n_3 = \\overline{y n_1}$, output $= \\overline{n_2 n_3}$. Verify the construction on all four input points and confirm the pinned bridge that it equals XOR.",
            solution: [
              'Take $(x, y) = (0, 0)$: $n_1 = \\overline{0 \\cdot 0} = 1$, $n_2 = \\overline{0 \\cdot 1} = 1$, $n_3 = \\overline{0 \\cdot 1} = 1$, output $= \\overline{1 \\cdot 1} = 0$ — and $0 \\oplus 0 = 0$, a match.',
              'Now, $(0, 1)$: $n_1 = \\overline{0 \\cdot 1} = 1$, $n_2 = \\overline{0 \\cdot 1} = 1$, $n_3 = \\overline{1 \\cdot 1} = 0$, output $= \\overline{1 \\cdot 0} = 1$ — and $0 \\oplus 1 = 1$, a match.',
              'Now, $(1, 0)$: swapping x and y merely swaps $n_2$ and $n_3$, and the output gate cannot tell, so the output is 1 — and $1 \\oplus 0 = 1$, a match.',
              'Now, $(1, 1)$: $n_1 = \\overline{1 \\cdot 1} = 0$, $n_2 = \\overline{1 \\cdot 0} = 1$, $n_3 = \\overline{1 \\cdot 0} = 1$, output $= \\overline{1 \\cdot 1} = 0$ — and $1 \\oplus 1 = 0$, a match.',
              'Hence the network reproduces the column 0, 1, 1, 0 on all four points — exactly the XOR column, the pinned bridge to seat 2.4.',
            ],
            answer: 'The four-NAND network outputs 0, 1, 1, 0 on the four points in order — the exclusive-OR column, re-verified point by point.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson45: Lesson = {
  id: 'dld-xor-equivalence-functions',
  number: '4.5',
  title: 'Exclusive-OR and Equivalence Functions',
  concepts: ['the XOR identity set', 'odd and even functions', 'parity generator and checker', 'the controlled inverter', 'equivalence as agreement', 'the multi-bit equality detector', 'the XOR family census across the book'],
  objectives: ['state and use the eight XOR identities on live points', 'build parity generation and checking for any word length', 'use XOR as a controlled inverter and tie it to complement arithmetic', 'build an equality detector from equivalence functions and count its hits'],
  prerequisites: ['dld-canonical-standard-forms', 'dld-error-detection-and-correction'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-nptel-comb'],
  blocks: [...blocks45a, ...blocks45b, ...blocks45c],
}
