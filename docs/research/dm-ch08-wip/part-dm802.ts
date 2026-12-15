import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* part-dm802.ts — DM RUN 8 seat 8.2 'Gates and Combinational          */
/* Circuits'.  Engine pins (scripts/pins_dm8.py, dm802 section)         */
/* honoured throughout: the six-gate census — AND 0,0,0,1 / OR          */
/* 0,1,1,1 / NOT 1,0 / XOR 0,1,1,0 (the inequality detector) /          */
/* NAND 1,1,1,0 (the universal gate) / NOR 1,0,0,0; the half adder      */
/* sum = x XOR y, carry = x AND y — exactly 2 gates, one XOR, one       */
/* AND, the register 0+0 = 00, 0+1 and 1+0 = sum 1 carry 0, 1+1 = sum   */
/* 0 carry 1; the full adder sum = x XOR y XOR cin, cout = (x AND y)    */
/* OR (cin AND (x XOR y)) — the five-gate census 2 XOR + 2 AND + 1      */
/* OR, the eight-row arithmetic audit full(x, y, cin) = ((x+y+cin)      */
/* % 2, (x+y+cin) // 2), 1+1+1 = 11; the ripple 11 + 1 = 100 (three      */
/* plus one is four); the NAND trio NOT x = x NAND x, x AND y =         */
/* (x NAND y) NAND (x NAND y), x OR y = (x NAND x) NAND (y NAND y)      */
/* — De Morgan in silicon; the multiplexer out = (s AND x) OR           */
/* (NOT s AND y); the circuit duality.                                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the ch-8 silicon-world hues per the master plan;     */
/* consts named dm802c / f802 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm802c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, verdicts, traced walks
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f802 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm802 SVG helpers (plain text only — no carets, no raw < or >,       */
/* minus is U+2212; the halo variant strokes white BEHIND the glyph)   */
/* ------------------------------------------------------------------ */
const dm802Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm802c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f802}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm802Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm802c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f802}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm802c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm802Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm802c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm802Dot = (x: number, y: number, color = dm802c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm802Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm802Badge = (
  x: number, y: number, s: string,
  fill = dm802c.panel, stroke = dm802c.teal, color = dm802c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm802Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm802Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm802Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm802c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm802Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm802Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** a poly-line wire: one line segment per consecutive pair of points */
const dm802Wire = (pts: Array<[number, number]>, color = dm802c.ink, w = 2): string => {
  let s = ''
  for (let i = 0; i < pts.length - 1; i++) {
    s += dm802Line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], color, w)
  }
  return s
}

/* ------------------------------------------------------------------ */
/* gate symbols — the standard IEEE shapes, drawn at (x, y) = the      */
/* left-middle of the cell, scale s; dm802Pins returns the wire        */
/* points (for the single-input NOT, b duplicates a — use a)            */
/* ------------------------------------------------------------------ */
type Dm802GateKind = 'AND' | 'OR' | 'NOT' | 'XOR' | 'NAND' | 'NOR'

const dm802Pins = (
  kind: Dm802GateKind, x: number, y: number, s = 1,
): { a: [number, number]; b: [number, number]; out: [number, number] } => {
  if (kind === 'NOT') return { a: [x + 2 * s, y], b: [x + 2 * s, y], out: [x + 33 * s, y] }
  const ix = kind === 'AND' || kind === 'NAND' ? 2 * s : kind === 'XOR' ? 1 * s : 7 * s
  const ox =
    kind === 'AND' ? 46 * s :
    kind === 'NAND' ? 53 * s :
    kind === 'OR' ? 48 * s :
    kind === 'NOR' ? 55 * s : 48 * s
  return { a: [x + ix, y - 8 * s], b: [x + ix, y + 8 * s], out: [x + ox, y] }
}

const dm802Gate = (
  kind: Dm802GateKind, x: number, y: number, s = 1,
  stroke = dm802c.ink, sw = 2.4, fill = dm802c.white,
): string => {
  const h = 18 * s
  const q = (n: number): string => n.toFixed(1)
  let body = ''
  if (kind === 'AND' || kind === 'NAND') {
    const flat = 28 * s
    body =
      `<path d="M ${q(x)} ${q(y - h)} L ${q(x + flat)} ${q(y - h)} A ${q(h)} ${q(h)} 0 0 1 ${q(x + flat)} ${q(y + h)} L ${q(x)} ${q(y + h)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    if (kind === 'NAND') {
      body += `<circle cx="${q(x + flat + 3.5 * s)}" cy="${q(y)}" r="${q(3.5 * s)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    }
  } else if (kind === 'OR' || kind === 'NOR' || kind === 'XOR') {
    const w = 48 * s
    body =
      `<path d="M ${q(x)} ${q(y - h)} C ${q(x + 20 * s)} ${q(y - 17 * s)} ${q(x + 36 * s)} ${q(y - 9 * s)} ${q(x + w)} ${q(y)} C ${q(x + 36 * s)} ${q(y + 9 * s)} ${q(x + 20 * s)} ${q(y + 17 * s)} ${q(x)} ${q(y + h)} C ${q(x + 11 * s)} ${q(y + 10 * s)} ${q(x + 11 * s)} ${q(y - 10 * s)} ${q(x)} ${q(y - h)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    if (kind === 'XOR') {
      body += `<path d="M ${q(x - 8 * s)} ${q(y - h)} C ${q(x + 3 * s)} ${q(y - 10 * s)} ${q(x + 3 * s)} ${q(y + 10 * s)} ${q(x - 8 * s)} ${q(y + h)}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`
    }
    if (kind === 'NOR') {
      body += `<circle cx="${q(x + w + 3.5 * s)}" cy="${q(y)}" r="${q(3.5 * s)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    }
  } else {
    body =
      `<path d="M ${q(x)} ${q(y - 13 * s)} L ${q(x + 26 * s)} ${q(y)} L ${q(x)} ${q(y + 13 * s)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
      `<circle cx="${q(x + 29.5 * s)}" cy="${q(y)}" r="${q(3.5 * s)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  }
  return body
}

/** a compact truth table: head row (panel fill) + body rows */
const dm802Table = (
  x: number, y: number, head: string[], rows: string[][], cw: number, rh: number,
  size = 9.5, hotRow = -1,
): string => {
  const parts: string[] = []
  const w = cw * head.length
  parts.push(dm802Rect(x, y, w, rh, 4, dm802c.panel, 1, dm802c.sep, 1.5))
  head.forEach((h, i) =>
    parts.push(dm802Txt(x + cw * i + cw / 2, y + rh * 0.66, h, size, dm802c.tealInk, 'middle', '700')))
  rows.forEach((r, j) => {
    const ry = y + rh * (j + 1)
    parts.push(dm802Rect(x, ry, w, rh, 0,
      j === hotRow ? dm802c.panel2 : j % 2 === 0 ? dm802c.white : dm802c.panel,
      j === hotRow ? 1 : 0.7, dm802c.sep, 1))
    r.forEach((c, i) =>
      parts.push(dm802Txt(x + cw * i + cw / 2, ry + rh * 0.66, c, size, dm802c.ink, 'middle', '600')))
  })
  return parts.join('')
}

/** a labelled input pin chip */
const dm802Pin = (x: number, y: number, label: string, w = 52): string =>
  dm802Rect(x, y - 13, w, 26, 6, dm802c.white, 1, dm802c.amber, 1.8) +
  dm802Txt(x + w / 2, y + 4, label, 9.5, dm802c.ink, 'middle', '700')

/** a full-adder box (the ripple figures): three inputs left, two outputs right */
const dm802FABox = (x: number, y: number, w = 190, h = 84): string =>
  dm802Rect(x, y, w, h, 8, dm802c.white, 1, dm802c.green, 2.2) +
  dm802Txt(x + w / 2, y + 30, 'FULL ADDER', 10.5, dm802c.ink, 'middle', '700') +
  dm802Txt(x + w / 2, y + 48, '2 XOR + 2 AND + 1 OR', 8.5, dm802c.tealInk, 'middle', '600') +
  dm802Txt(x + w / 2, y + 64, '5 gates — sum and carry-out', 8.5, dm802c.tealInk, 'middle', '600')

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the six-gate census panel: symbols, the full       */
/* input tables, the role badges — every row engine-verified           */
/* ------------------------------------------------------------------ */
const dm802F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE SIX-GATE CENSUS — SYMBOLS AND FULL INPUT TABLES, ENGINE-VERIFIED', 12, dm802c.ink, 'middle', '700'))
  const gates: Array<{ name: string; kind: Dm802GateKind; role: string; head: string[]; rows: string[][] }> = [
    { name: 'AND', kind: 'AND', role: 'THE BOOLEAN PRODUCT', head: ['x', 'y', 'AND'], rows: [['0', '0', '0'], ['0', '1', '0'], ['1', '0', '0'], ['1', '1', '1']] },
    { name: 'OR', kind: 'OR', role: 'THE BOOLEAN SUM', head: ['x', 'y', 'OR'], rows: [['0', '0', '0'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '1']] },
    { name: 'NOT', kind: 'NOT', role: 'THE COMPLEMENT — THE INVERTER', head: ['x', 'NOT x'], rows: [['0', '1'], ['1', '0']] },
    { name: 'XOR', kind: 'XOR', role: 'THE INEQUALITY DETECTOR', head: ['x', 'y', 'XOR'], rows: [['0', '0', '0'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '0']] },
    { name: 'NAND', kind: 'NAND', role: 'THE UNIVERSAL GATE', head: ['x', 'y', 'NAND'], rows: [['0', '0', '1'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '0']] },
    { name: 'NOR', kind: 'NOR', role: 'THE OTHER UNIVERSAL GATE', head: ['x', 'y', 'NOR'], rows: [['0', '0', '1'], ['0', '1', '0'], ['1', '0', '0'], ['1', '1', '0']] },
  ]
  gates.forEach((g, i) => {
    const col = i % 3, row = Math.floor(i / 3)
    const px = 16 + col * 244, py = 34 + row * 206
    const cx = px + 116
    parts.push(dm802Rect(px, py, 232, 198, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
    parts.push(dm802Txt(cx, py + 18, g.name + ' GATE', 11.5, dm802c.ink, 'middle', '700'))
    const gy = py + 56, gx = px + 74
    const pins = dm802Pins(g.kind, gx, gy, 0.85)
    if (g.kind === 'NOT') {
      parts.push(dm802Wire([[px + 38, gy], pins.a]))
      parts.push(dm802Txt(px + 32, gy + 4, 'x', 10, dm802c.ink, 'end', '700'))
    } else {
      parts.push(dm802Wire([[px + 38, pins.a[1]], pins.a]))
      parts.push(dm802Wire([[px + 38, pins.b[1]], pins.b]))
      parts.push(dm802Txt(px + 32, pins.a[1] + 4, 'x', 10, dm802c.ink, 'end', '700'))
      parts.push(dm802Txt(px + 32, pins.b[1] + 4, 'y', 10, dm802c.ink, 'end', '700'))
    }
    parts.push(dm802Wire([pins.out, [px + 184, pins.out[1]]]))
    parts.push(dm802Txt(px + 188, pins.out[1] + 4, 'out', 10, dm802c.tealInk, 'start', '700'))
    parts.push(dm802Gate(g.kind, gx, gy, 0.85, dm802c.green, 2.2))
    const rh = g.kind === 'NOT' ? 16 : 13.5
    const tw = 36 * g.head.length
    parts.push(dm802Table(px + (232 - tw) / 2, py + 84, g.head, g.rows, 36, rh, 9.5))
    parts.push(dm802Badge(cx, py + 182, g.role, dm802c.white, dm802c.teal, dm802c.tealInk, 8.5))
  })
  parts.push(dm802Rect(16, 448, 728, 48, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 468, 'the census the engine ran before the prose: AND 0,0,0,1 · OR 0,1,1,1 · NOT 1,0 · XOR 0,1,1,0 — the inequality detector · NAND 1,1,1,0 — the universal gate · NOR 1,0,0,0', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 486, 'read a gate by its table, not its name — the table IS the gate: the physical law mapping input voltage bands to an output voltage band, one row at a time', 9.5, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the half adder circuit: the XOR/AND pair, the      */
/* two-gate census, the four-row register                              */
/* ------------------------------------------------------------------ */
const dm802F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE HALF ADDER — THE XOR/AND PAIR, THE TWO-GATE CENSUS, THE FOUR-ROW REGISTER', 11.5, dm802c.ink, 'middle', '700'))
  // left panel — the circuit
  parts.push(dm802Rect(26, 36, 430, 306, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(241, 56, 'THE CIRCUIT — ONE GATE PER OUTPUT COLUMN', 10, dm802c.tealInk, 'middle', '700'))
  const gX = dm802Pins('XOR', 170, 150), gA = dm802Pins('AND', 170, 250)
  parts.push(dm802Dot(120, 142, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 142], [120, 142], gX.a]))
  parts.push(dm802Wire([[120, 142], [120, 242], gA.a]))
  parts.push(dm802Dot(140, 258, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 258], [140, 258], gA.b]))
  parts.push(dm802Wire([[140, 258], [140, 158], gX.b]))
  parts.push(dm802Txt(50, 146, 'x', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(50, 262, 'y', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Gate('XOR', 170, 150, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 170, 250, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(193, 126, 'XOR', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(192, 226, 'AND', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Wire([gX.out, [318, 150]]))
  parts.push(dm802Halo(268, 140, 'sum = x XOR y', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([gA.out, [318, 250]]))
  parts.push(dm802Halo(266, 240, 'carry = x AND y', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Txt(241, 316, 'a dot marks a junction — crossing wires without a dot are NOT connected', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Badge(241, 334, 'EXACTLY 2 GATES — ONE XOR, ONE AND', dm802c.panel, dm802c.green, dm802c.green, 9))
  // right panel — the four-row register
  parts.push(dm802Rect(472, 36, 262, 306, 10, dm802c.white, 0.9, dm802c.sep, 1.6))
  parts.push(dm802Txt(603, 56, 'THE FOUR-ROW REGISTER', 10.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Table(531, 72, ['x', 'y', 'sum', 'carry'],
    [['0', '0', '0', '0'], ['0', '1', '1', '0'], ['1', '0', '1', '0'], ['1', '1', '0', '1']], 36, 22, 10, 3))
  parts.push(dm802Txt(603, 204, '0 + 0 = 00 — nothing to carry', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(603, 224, '0 + 1 = 01 and 1 + 0 = 01 — no carry', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(603, 244, '1 + 1 = 10 — sum 0, carry 1', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Badge(603, 278, 'sum = x XOR y · carry = x AND y', dm802c.panel, dm802c.green, dm802c.green, 8.5))
  parts.push(dm802Txt(603, 312, 'the engine census: (0,0) (1,0) (1,0) (0,1)', 9, dm802c.mid, 'middle', '600'))
  // census strip
  parts.push(dm802Rect(26, 352, 708, 52, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 372, 'the half adder is binary arithmetic\u2019s first column wearing gates: the sum column IS the XOR table, the carry column IS the AND table — two gates, four rows', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 390, 'read (sum, carry) for each pair: 0+0 = 00; 0+1 and 1+0 = sum 1 carry 0; 1+1 = sum 0 carry 1 — positional notation\u2019s split, wired', 9.5, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 412, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the full adder: two half adders plus the OR        */
/* (2 XOR + 2 AND + 1 OR) with the eight-row arithmetic audit          */
/* ------------------------------------------------------------------ */
const dm802F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE FULL ADDER — TWO HALF ADDERS PLUS THE OR: 2 XOR + 2 AND + 1 OR', 12, dm802c.ink, 'middle', '700'))
  // circuit panel
  parts.push(dm802Rect(26, 34, 708, 362, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  const g1 = dm802Pins('XOR', 170, 150), g2 = dm802Pins('AND', 170, 260)
  const g3 = dm802Pins('XOR', 400, 150), g4 = dm802Pins('AND', 400, 260)
  const g5 = dm802Pins('OR', 560, 205)
  // x and y feed the first half adder
  parts.push(dm802Dot(120, 142, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 142], [120, 142], g1.a]))
  parts.push(dm802Wire([[120, 142], [120, 252], g2.a]))
  parts.push(dm802Dot(140, 268, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 268], [140, 268], g2.b]))
  parts.push(dm802Wire([[140, 268], [140, 158], g1.b]))
  // s1 splits to the second half adder
  parts.push(dm802Dot(310, 150, dm802c.ink, 3.2))
  parts.push(dm802Wire([g1.out, [310, 150]]))
  parts.push(dm802Wire([[310, 150], [310, 142], g3.a]))
  parts.push(dm802Wire([[310, 150], [310, 252], g4.a]))
  // cin enters from below
  parts.push(dm802Dot(370, 268, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 380], [370, 380], [370, 158], g3.b]))
  parts.push(dm802Wire([[370, 268], g4.b]))
  // the two carries meet the OR
  parts.push(dm802Wire([g2.out, [230, 260], [230, 320], [545, 320], [545, 213], g5.b]))
  parts.push(dm802Wire([g4.out, [500, 260], [500, 197], g5.a]))
  // inputs and gates
  parts.push(dm802Txt(50, 146, 'x', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(50, 272, 'y', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(44, 384, 'cin', 12, dm802c.ink, 'end', '700'))
  parts.push(dm802Gate('XOR', 170, 150, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 170, 260, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('XOR', 400, 150, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 400, 260, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('OR', 560, 205, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(193, 126, 'XOR', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(191, 236, 'AND', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(423, 126, 'XOR', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(421, 236, 'AND', 9.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(583, 181, 'OR', 9.5, dm802c.tealInk, 'middle', '700'))
  // wire labels
  parts.push(dm802Halo(262, 140, 's1', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(222, 250, 'c1', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(458, 250, 'c2', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([g3.out, [492, 150]]))
  parts.push(dm802Halo(468, 140, 'sum', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([g5.out, [652, 205]]))
  parts.push(dm802Halo(630, 195, 'cout', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Txt(241, 350, 'three crossings, no dots — the crossing wires are NOT connected', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Badge(380, 380, 'THE FIVE-GATE CENSUS — 2 XOR + 2 AND + 1 OR', dm802c.panel, dm802c.green, dm802c.green, 9))
  // audit panel
  parts.push(dm802Rect(26, 404, 708, 180, 10, dm802c.white, 0.9, dm802c.sep, 1.6))
  parts.push(dm802Txt(380, 424, 'THE EIGHT-ROW ARITHMETIC AUDIT — ENGINE-RUN BEFORE THE PROSE', 10.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Table(46, 440,
    ['x', 'y', 'cin', 'x+y+c', 'sum', 'cout'],
    [['0', '0', '0', '0', '0', '0'], ['0', '0', '1', '1', '1', '0'], ['0', '1', '0', '1', '1', '0'], ['0', '1', '1', '2', '0', '1'],
     ['1', '0', '0', '1', '1', '0'], ['1', '0', '1', '2', '0', '1'], ['1', '1', '0', '2', '0', '1'], ['1', '1', '1', '3', '1', '1']],
    30, 15, 9.5, 7))
  parts.push(dm802Txt(492, 450, 'full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2)', 10.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(492, 474, 'sum = (x+y+cin) mod 2 — the parity of three bits', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(492, 492, 'cout = (x+y+cin) div 2 — the majority of three bits', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(492, 514, 'the pinned engine form: ((x+y+cin) % 2, (x+y+cin) // 2)', 9, dm802c.mid, 'middle', '600'))
  parts.push(dm802Badge(492, 548, '1+1+1 = 11 IN BINARY — CARRY 1, SUM 1', dm802c.panel, dm802c.amber, dm802c.amber, 9))
  return dm802Svg(760, 590, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the ripple carry: 11 + 1 = 100 walked bit by       */
/* bit, the carry rippling through both positions                      */
/* ------------------------------------------------------------------ */
const dm802F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE RIPPLE REGISTER — 11 + 1 = 100, THE CARRY RIPPLING BIT BY BIT', 12, dm802c.ink, 'middle', '700'))
  parts.push(dm802Rect(26, 30, 708, 42, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 47, 'THE REGISTER: 11 + 1 = 100 — THREE PLUS ONE IS FOUR', 10.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 64, 'a1a0 = 11 (three) plus b0 = 1 (one): the answer needs a THIRD column', 9.5, dm802c.tealInk, 'middle'))
  // circuit panel
  parts.push(dm802Rect(26, 84, 708, 240, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802FABox(110, 104))
  parts.push(dm802FABox(110, 212))
  parts.push(dm802Txt(205, 96, 'POSITION 0 — THE LOW BIT', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(205, 204, 'POSITION 1 — THE HIGH BIT', 9, dm802c.tealInk, 'middle', '700'))
  // inputs
  parts.push(dm802Wire([[58, 126], [110, 126]])); parts.push(dm802Txt(104, 130, 'a0 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 148], [110, 148]])); parts.push(dm802Txt(104, 152, 'b0 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 170], [110, 170]])); parts.push(dm802Txt(104, 174, 'c0 = 0', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 234], [110, 234]])); parts.push(dm802Txt(104, 238, 'a1 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 256], [110, 256]])); parts.push(dm802Txt(104, 260, 'b1 = 0', 9.5, dm802c.ink, 'end', '700'))
  // outputs
  parts.push(dm802Wire([[300, 126], [344, 126]])); parts.push(dm802Txt(350, 130, 's0 = 0', 9.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Wire([[300, 234], [344, 234]])); parts.push(dm802Txt(350, 238, 's1 = 0', 9.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Wire([[300, 278], [344, 278]])); parts.push(dm802Txt(350, 282, 'c2 = 1', 9.5, dm802c.orange, 'start', '700'))
  parts.push(dm802Txt(408, 282, 'the new column', 9, dm802c.tealInk, 'start', '600'))
  // the rippling carry c1
  parts.push(dm802Wire([[300, 170], [348, 170], [348, 312], [96, 312], [96, 278], [110, 278]], dm802c.orange, 2.6))
  parts.push(dm802Halo(222, 303, 'c1 = 1 — THE CARRY RIPPLES INTO POSITION 1', 9.5, dm802c.orange, 'middle', '700'))
  // the answer register
  parts.push(dm802Txt(522, 112, 'THE ANSWER REGISTER', 10, dm802c.tealInk, 'middle', '700'))
  const cells: Array<[string, string]> = [['c2', '1'], ['s1', '0'], ['s0', '0']]
  cells.forEach(([lab, val], i) => {
    const x = 470 + i * 36
    parts.push(dm802Rect(x, 130, 32, 32, 6, dm802c.white, 1, i === 0 ? dm802c.orange : dm802c.green, 2.2))
    parts.push(dm802Txt(x + 16, 152, val, 13, dm802c.ink, 'middle', '700'))
    parts.push(dm802Txt(x + 16, 176, lab, 9, dm802c.tealInk, 'middle', '600'))
  })
  parts.push(dm802Badge(522, 200, '100 — FOUR IN BINARY', dm802c.panel, dm802c.green, dm802c.green, 9))
  parts.push(dm802Txt(522, 222, 'three plus one is four', 9.5, dm802c.tealInk, 'middle'))
  parts.push(dm802Txt(522, 244, 'two full adders — 10 gates', 9.5, dm802c.mid, 'middle', '600'))
  parts.push(dm802Txt(522, 266, 'the carry crossed both positions', 9.5, dm802c.mid, 'middle', '600'))
  // the walk panels
  const walk: Array<[string, string, string, string, string]> = [
    ['COLUMN 0', 'a0 + b0 + c0 = 1+1+0 = 2', 'sum = 2 mod 2 = 0', 'carry = 2 div 2 = 1', 'THE CARRY RIPPLES ON'],
    ['COLUMN 1', 'a1 + b1 + c1 = 1+0+1 = 2', 'sum = 2 mod 2 = 0', 'carry = 2 div 2 = 1', 'THE CARRY RIPPLES OUT'],
    ['THE NEW COLUMN', 'c2 alone = 1', 'the third bit = 1', 'nothing left to carry', 'THE ANSWER SETTLES AT 100'],
  ]
  walk.forEach(([t, l1, l2, l3, verdict], i) => {
    const x = 26 + i * 242
    parts.push(dm802Rect(x, 340, 226, 122, 10, dm802c.white, 0.9, dm802c.sep, 1.6))
    parts.push(dm802Txt(x + 113, 360, t, 10, dm802c.tealInk, 'middle', '700'))
    parts.push(dm802Txt(x + 113, 384, l1, 9.5, dm802c.ink, 'middle', '700'))
    parts.push(dm802Txt(x + 113, 404, l2, 9.5, dm802c.ink, 'middle', '600'))
    parts.push(dm802Txt(x + 113, 424, l3, 9.5, dm802c.ink, 'middle', '600'))
    parts.push(dm802Badge(x + 113, 448, verdict, dm802c.panel, dm802c.amber, dm802c.amber, 8))
  })
  // the honest-cost strip
  parts.push(dm802Rect(26, 474, 708, 44, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 492, 'the honest cost: the answer\u2019s last bit could not settle until the carry crossed BOTH positions — the ripple delay is the longest carry chain: 2 hops on two bits, n on n bits', 9, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 510, 'the complexity is named without the timing theory — the clocks, the gates\u2019 physical delays and the fix (carry-lookahead) are Digital Logic Design\u2019s ground', 9, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 524, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the NAND-completeness trio: NOT from one NAND,    */
/* AND from two, OR from three — De Morgan in silicon                  */
/* ------------------------------------------------------------------ */
const dm802F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE NAND TRIO — NOT FROM ONE GATE, AND FROM TWO, OR FROM THREE', 12, dm802c.ink, 'middle', '700'))
  // row (a): NOT from x NAND x
  parts.push(dm802Rect(26, 34, 708, 138, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(200, 54, '(a) NOT x FROM ONE NAND — x TIED TO BOTH INPUTS', 10, dm802c.tealInk, 'middle', '700'))
  const na = dm802Pins('NAND', 120, 102)
  parts.push(dm802Dot(92, 102, dm802c.ink, 3.2))
  parts.push(dm802Wire([[54, 102], [92, 102]]))
  parts.push(dm802Wire([[92, 102], [92, na.a[1]], na.a]))
  parts.push(dm802Wire([[92, 102], [92, na.b[1]], na.b]))
  parts.push(dm802Gate('NAND', 120, 102, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(146, 78, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(48, 106, 'x', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([na.out, [240, 102]]))
  parts.push(dm802Halo(206, 92, 'NOT x', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Table(500, 54, ['x', 'x NAND x', 'NOT x'], [['0', '1', '1'], ['1', '0', '0']], 44, 16, 9.5))
  parts.push(dm802Badge(610, 148, 'ONE GATE — THE IDEMPOTENT LAW', dm802c.panel, dm802c.green, dm802c.green, 8.5))
  parts.push(dm802Txt(610, 128, 'x NAND x = NOT x', 10, dm802c.ink, 'middle', '700'))
  // row (b): AND from the double NAND
  parts.push(dm802Rect(26, 182, 708, 138, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(200, 202, '(b) x AND y FROM TWO NANDS — THE DOUBLE NAND', 10, dm802c.tealInk, 'middle', '700'))
  const nb1 = dm802Pins('NAND', 120, 246), nb2 = dm802Pins('NAND', 235, 246)
  parts.push(dm802Wire([[54, nb1.a[1]], nb1.a]))
  parts.push(dm802Wire([[54, nb1.b[1]], nb1.b]))
  parts.push(dm802Txt(48, nb1.a[1] + 4, 'x', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(48, nb1.b[1] + 4, 'y', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([nb1.out, [206, 246]]))
  parts.push(dm802Dot(206, 246, dm802c.ink, 3.2))
  parts.push(dm802Wire([[206, 246], [206, nb2.a[1]], nb2.a]))
  parts.push(dm802Wire([[206, 246], [206, nb2.b[1]], nb2.b]))
  parts.push(dm802Gate('NAND', 120, 246, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 235, 246, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(146, 222, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(261, 222, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Halo(188, 236, 't', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([nb2.out, [340, 246]]))
  parts.push(dm802Halo(300, 236, 'x AND y', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Table(500, 202, ['x', 'y', 't', 'x AND y'],
    [['0', '0', '1', '0'], ['0', '1', '1', '0'], ['1', '0', '1', '0'], ['1', '1', '0', '1']], 40, 15, 9.5))
  parts.push(dm802Txt(610, 296, '(x NAND y) NAND (x NAND y) = x AND y', 9, dm802c.ink, 'middle', '700'))
  parts.push(dm802Badge(610, 312, 'TWO GATES — DOUBLE NEGATION', dm802c.panel, dm802c.green, dm802c.green, 8.5))
  // row (c): OR from the two self-NANDs
  parts.push(dm802Rect(26, 330, 708, 138, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(200, 350, '(c) x OR y FROM THREE NANDS — DE MORGAN IN SILICON', 10, dm802c.tealInk, 'middle', '700'))
  const nca = dm802Pins('NAND', 120, 390), ncb = dm802Pins('NAND', 120, 432), ncc = dm802Pins('NAND', 240, 411)
  parts.push(dm802Dot(92, 390, dm802c.ink, 3.2))
  parts.push(dm802Wire([[54, 390], [92, 390]]))
  parts.push(dm802Wire([[92, 390], [92, nca.a[1]], nca.a]))
  parts.push(dm802Wire([[92, 390], [92, nca.b[1]], nca.b]))
  parts.push(dm802Dot(92, 432, dm802c.ink, 3.2))
  parts.push(dm802Wire([[54, 432], [92, 432]]))
  parts.push(dm802Wire([[92, 432], [92, ncb.a[1]], ncb.a]))
  parts.push(dm802Wire([[92, 432], [92, ncb.b[1]], ncb.b]))
  parts.push(dm802Gate('NAND', 120, 390, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 120, 432, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 240, 411, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(146, 366, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(146, 446, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(266, 387, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(48, 394, 'x', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(48, 436, 'y', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([nca.out, [200, 390], [200, ncc.a[1]], ncc.a]))
  parts.push(dm802Wire([ncb.out, [216, 432], [216, ncc.b[1]], ncc.b]))
  parts.push(dm802Halo(188, 380, 'NOT x', 8.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(204, 444, 'NOT y', 8.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([ncc.out, [340, 411]]))
  parts.push(dm802Halo(302, 401, 'x OR y', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Table(500, 348, ['x', 'y', 'NOT x', 'NOT y', 'x OR y'],
    [['0', '0', '1', '1', '0'], ['0', '1', '1', '0', '1'], ['1', '0', '0', '1', '1'], ['1', '1', '0', '0', '1']], 38, 15, 9.5))
  parts.push(dm802Txt(610, 444, '(x NAND x) NAND (y NAND y) = x OR y', 9, dm802c.ink, 'middle', '700'))
  parts.push(dm802Badge(610, 460, 'THREE GATES — DE MORGAN', dm802c.panel, dm802c.green, dm802c.green, 8.5))
  // strip
  parts.push(dm802Rect(26, 476, 708, 46, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 494, 'De Morgan in silicon: the OR construction IS NOT(NOT x AND NOT y) = x OR y — the 8.1 law wearing gates; all three constructions engine-verified on the full input table', 9, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 512, 'the NOR mirror: x NOR x = NOT x, with the dual constructions building OR and AND — NOR is the other universal gate', 9, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 528, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the 2-to-1 multiplexer: the selector equation      */
/* out = (s AND x) OR (NOT s AND y) drawn as a four-gate circuit       */
/* ------------------------------------------------------------------ */
const dm802F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE 2-TO-1 MULTIPLEXER — THE DATA SWITCH, 1 NOT + 2 AND + 1 OR', 12, dm802c.ink, 'middle', '700'))
  // left panel — the circuit
  parts.push(dm802Rect(26, 36, 444, 330, 10, dm802c.panel, 0.4, dm802c.sep, 1.6))
  parts.push(dm802Txt(248, 56, 'THE CIRCUIT — THE SELECTOR ROUTES THE DATA', 10, dm802c.tealInk, 'middle', '700'))
  const n1 = dm802Pins('NOT', 110, 205), a1 = dm802Pins('AND', 255, 140), a2 = dm802Pins('AND', 255, 270), o1 = dm802Pins('OR', 385, 205)
  parts.push(dm802Dot(95, 205, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 205], [95, 205], n1.a]))
  parts.push(dm802Wire([[95, 205], [95, 132], a1.a]))
  parts.push(dm802Wire([n1.out, [170, 205], [170, 262], a2.a]))
  parts.push(dm802Wire([[58, 120], [230, 120], [230, 148], a1.b]))
  parts.push(dm802Wire([[58, 300], [230, 300], [230, 278], a2.b]))
  parts.push(dm802Gate('NOT', 110, 205, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 255, 140, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('AND', 255, 270, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('OR', 385, 205, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(127, 189, 'NOT', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(278, 116, 'AND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(278, 246, 'AND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(409, 181, 'OR', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(50, 124, 'x', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(50, 304, 'y', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(50, 209, 's', 11, dm802c.ink, 'end', '700'))
  parts.push(dm802Halo(158, 195, 'NOT s', 9, dm802c.orange, 'middle', '700'))
  parts.push(dm802Wire([a1.out, [330, 140], [330, 197], o1.a]))
  parts.push(dm802Wire([a2.out, [360, 270], [360, 213], o1.b]))
  parts.push(dm802Wire([o1.out, [452, 205]]))
  parts.push(dm802Halo(436, 195, 'out', 9.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Txt(248, 346, 'one crossing, no dot — not connected', 8.5, dm802c.tealInk, 'middle', '600'))
  // right panel — the equation and table
  parts.push(dm802Rect(486, 36, 248, 330, 10, dm802c.white, 0.9, dm802c.sep, 1.6))
  parts.push(dm802Txt(610, 56, 'THE SELECTOR EQUATION', 10.5, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(610, 80, 'out = (s AND x)', 10.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(610, 96, 'OR (NOT s AND y)', 10.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(610, 122, 's = 1 → out = x — x is passed', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(610, 138, 's = 0 → out = y — y is passed', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Table(542, 158, ['s', 'x', 'y', 'out'],
    [['0', '0', '0', '0'], ['0', '0', '1', '1'], ['0', '1', '0', '0'], ['0', '1', '1', '1'],
     ['1', '0', '0', '0'], ['1', '0', '1', '0'], ['1', '1', '0', '1'], ['1', '1', '1', '1']], 34, 12.5, 9))
  parts.push(dm802Badge(610, 306, 'THE DATA SWITCH — 4 GATES', dm802c.panel, dm802c.green, dm802c.green, 9))
  parts.push(dm802Txt(610, 332, '1 NOT + 2 AND + 1 OR, engine-verified on all 8 triples', 8.5, dm802c.mid, 'middle', '600'))
  // strip
  parts.push(dm802Rect(26, 376, 708, 46, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 394, 'the decoder does the inverse job — n inputs, 2 to the n one-hot outputs, exactly one of them 1; and a 4-to-1 mux trees THREE of these switches: 3 × 4 = 12 gates on two selector bits', 9, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 412, 'the data path\u2019s grammar: the mux routes one of many sources to one destination; the decoder turns an address into a one-hot select — together they are the steering layer of every datapath', 9, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 434, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the gate-count census: every circuit of the        */
/* lesson counted, from the inverter to the n-bit ripple               */
/* ------------------------------------------------------------------ */
const dm802F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE GATE-COUNT CENSUS — EVERY CIRCUIT IN THE LESSON, COUNTED', 12, dm802c.ink, 'middle', '700'))
  const rows: Array<[string, string, number]> = [
    ['NOT — the inverter', '1 gate: the complement alone', 1],
    ['the half adder', '1 XOR + 1 AND', 2],
    ['XOR from NAND', 'four NAND gates', 4],
    ['the 2-to-1 multiplexer', '1 NOT + 2 AND + 1 OR', 4],
    ['the full adder', '2 XOR + 2 AND + 1 OR', 5],
    ['the half adder from NAND', '4 (XOR) + 2 (AND) NAND gates', 6],
    ['the 2-bit ripple', 'two full adders: 2 × 5', 10],
  ]
  rows.forEach(([name, census, count], i) => {
    const y = 52 + i * 42
    parts.push(dm802Txt(30, y + 14, name, 10.5, dm802c.ink, 'start', '700'))
    parts.push(dm802Txt(30, y + 30, census, 9, dm802c.mid, 'start', '600'))
    const bw = count * 38
    parts.push(dm802Rect(300, y + 4, bw, 22, 4, count <= 5 ? dm802c.green : dm802c.teal, 0.85, count <= 5 ? dm802c.green : dm802c.teal, 1.6))
    parts.push(dm802Txt(300 + bw + 10, y + 20, String(count), 11, dm802c.ink, 'start', '700'))
  })
  const y8 = 52 + 7 * 42
  parts.push(dm802Txt(30, y8 + 14, 'the n-bit ripple', 10.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Txt(30, y8 + 30, 'n full adders: 5 per position', 9, dm802c.mid, 'start', '600'))
  parts.push(dm802Line(300, y8 + 15, 300 + 300, y8 + 15, dm802c.amber, 20, '10 6'))
  parts.push(dm802Txt(300 + 310, y8 + 20, '5n', 11, dm802c.amber, 'start', '700'))
  parts.push(dm802Txt(300, y8 + 34, 'the extrapolation — one full adder per bit position', 8.5, dm802c.tealInk, 'start', '600'))
  // strip
  parts.push(dm802Rect(26, 408, 708, 46, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 426, 'count gates the way the engine counts: every circuit in this lesson decomposes into the six-gate census — and the gate count is the circuit\u2019s price tag', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 444, 'lesson 8.3 asks the reverse question — the Karnaugh map\u2019s whole business: same function, fewer gates — the minimization this census prices', 9.5, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the abstraction ladder: transistors to gates to    */
/* cells to datapaths to processors — each rung hides the one below    */
/* ------------------------------------------------------------------ */
const dm802F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE ABSTRACTION LADDER — TRANSISTORS TO PROCESSORS, RUNG BY RUNG', 12, dm802c.ink, 'middle', '700'))
  parts.push(dm802Badge(380, 48, 'GATES → ADDERS → DATAPATHS → PROCESSORS — EACH RUNG HIDES THE ONE BELOW', dm802c.panel2, dm802c.amber, dm802c.amber, 9))
  const rungs: Array<[string, string, string, string]> = [
    ['TRANSISTORS', 'the physical law', 'voltage bands as 0 and 1', 'Bell Labs, 1947'],
    ['GATES', 'the six-gate census', 'AND OR NOT XOR NAND NOR', 'this lesson'],
    ['CELLS', 'full adder 5 · mux 4', 'adders, muxes, decoders', 'this lesson'],
    ['DATAPATHS', 'the ALU', 'the adder is its atom', 'Computer Organization'],
    ['PROCESSORS', 'the whole machine', 'the ISA and above', 'Computer Organization'],
  ]
  rungs.forEach(([t, s1, s2, owner], i) => {
    const x = 30 + i * 146, y = 372 - i * 72
    parts.push(dm802Rect(x, y, 126, 70, 8, dm802c.white, 1, i >= 3 ? dm802c.teal : dm802c.green, 2.2))
    parts.push(dm802Txt(x + 63, y + 18, t, 10, dm802c.ink, 'middle', '700'))
    parts.push(dm802Txt(x + 63, y + 34, s1, 8.5, dm802c.tealInk, 'middle', '600'))
    parts.push(dm802Txt(x + 63, y + 48, s2, 8, dm802c.tealInk, 'middle', '600'))
    parts.push(dm802Txt(x + 63, y + 62, owner, 8, dm802c.mid, 'middle', '700'))
    if (i < 4) {
      parts.push(dm802Arrow(x + 126, y + 35, x + 146, y - 37, dm802c.orange, 2.4))
    }
  })
  parts.push(dm802Rect(26, 452, 708, 44, 8, dm802c.panel2, 0.9, dm802c.amber, 1.8))
  parts.push(dm802Txt(380, 470, 'this lesson owns rung two outright and the census of rung three; Computer Organization owns the upper ladder — the datapath, the ALU\u2019s full arithmetic and the ISA — named, never re-taught', 9, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(380, 488, 'the ladder\u2019s whole point: once a rung is certified, the one below stops mattering — the adder user never counts its five gates, the programmer never counts transistors', 9, dm802c.tealInk, 'middle'))
  return dm802Svg(760, 502, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the full adder on x = 1, y = 1, cin = 1,      */
/* every gate traced, the register 11                                  */
/* ------------------------------------------------------------------ */
const dm802S1 = (): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE FULL ADDER ON x = 1, y = 1, cin = 1 — EVERY GATE TRACED', 11.5, dm802c.ink, 'middle', '700'))
  // input pins
  parts.push(dm802Pin(36, 140, 'x = 1'))
  parts.push(dm802Pin(36, 190, 'y = 1'))
  parts.push(dm802Pin(36, 240, 'cin = 1', 56))
  parts.push(dm802Wire([[88, 140], [150, 140]]))
  parts.push(dm802Wire([[88, 190], [150, 190]]))
  // first half adder
  parts.push(dm802Rect(150, 110, 130, 90, 8, dm802c.white, 1, dm802c.green, 2.2))
  parts.push(dm802Txt(215, 138, 'HALF ADDER 1', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(215, 156, 's1 = x XOR y', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Txt(215, 172, 'c1 = x AND y', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Wire([[280, 140], [330, 140]]))
  parts.push(dm802Halo(305, 132, 's1 = 0', 9.5, dm802c.orange, 'middle', '700'))
  // c1 routes around to the OR
  parts.push(dm802Wire([[280, 190], [480, 190], [480, 173], [517, 173]], dm802c.orange, 2.4))
  parts.push(dm802Halo(370, 182, 'c1 = 1', 9.5, dm802c.orange, 'middle', '700'))
  // cin routes under the first half adder into the second
  parts.push(dm802Wire([[92, 240], [300, 240], [300, 190], [330, 190]], dm802c.teal, 2.4))
  // second half adder
  parts.push(dm802Rect(330, 110, 130, 90, 8, dm802c.white, 1, dm802c.green, 2.2))
  parts.push(dm802Txt(395, 138, 'HALF ADDER 2', 9.5, dm802c.ink, 'middle', '700'))
  parts.push(dm802Txt(395, 156, 'sum = s1 XOR cin', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Txt(395, 172, 'c2 = s1 AND cin', 9, dm802c.tealInk, 'middle', '600'))
  parts.push(dm802Wire([[460, 140], [610, 140]]))
  parts.push(dm802Halo(520, 132, 'sum = 1', 9.5, dm802c.orange, 'middle', '700'))
  // c2 into the OR
  parts.push(dm802Wire([[460, 190], [490, 190], [490, 157], [517, 157]], dm802c.orange, 2.4))
  parts.push(dm802Halo(478, 150, 'c2 = 0', 9, dm802c.orange, 'middle', '700'))
  // the OR gate
  const o = dm802Pins('OR', 510, 165)
  parts.push(dm802Gate('OR', 510, 165, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(534, 141, 'OR', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Wire([o.out, [600, 165]]))
  parts.push(dm802Halo(578, 157, 'cout = 1', 9.5, dm802c.orange, 'middle', '700'))
  // verdict
  parts.push(dm802Badge(620, 90, 'sum 1, cout 1 — THE REGISTER 11', dm802c.panel, dm802c.amber, dm802c.amber, 8.5))
  parts.push(dm802Rect(26, 262, 708, 34, 8, dm802c.panel2, 0.9, dm802c.amber, 1.6))
  parts.push(dm802Txt(380, 284, 'the audit: (1+1+1) mod 2 = 1 and (1+1+1) div 2 = 1 — 1+1+1 = 11 in binary, three carried as one', 9.5, dm802c.ink, 'middle', '700'))
  return dm802Svg(760, 304,
    'Solution figure: the full adder on x = 1, y = 1, cin = 1 — every gate traced, the register 11',
    'A signal-flow drawing: the first half adder takes x = 1 and y = 1, emitting s1 = 0 and c1 = 1; the second takes s1 = 0 and cin = 1, emitting sum = 1 and c2 = 0; the OR gate combines c1 = 1 and c2 = 0 into carry-out = 1. The audit line reads: one plus one plus one, mod two, is one; divided by two, is one — the register 11.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — XOR built from four NAND gates, traced on     */
/* x = 0, y = 1                                                         */
/* ------------------------------------------------------------------ */
const dm802S2 = (): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'XOR FROM FOUR NAND GATES — TRACED ON x = 0, y = 1', 11.5, dm802c.ink, 'middle', '700'))
  const n1 = dm802Pins('NAND', 110, 140), n2 = dm802Pins('NAND', 250, 105), n3 = dm802Pins('NAND', 250, 175), n4 = dm802Pins('NAND', 400, 140)
  // x feeds NAND1 and NAND2; y feeds NAND1 and NAND3
  parts.push(dm802Dot(80, 132, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 132], [80, 132], n1.a]))
  parts.push(dm802Wire([[80, 132], [80, 97], n2.a]))
  parts.push(dm802Dot(80, 148, dm802c.ink, 3.2))
  parts.push(dm802Wire([[58, 148], [80, 148], n1.b]))
  parts.push(dm802Wire([[80, 148], [80, 183], n3.b]))
  parts.push(dm802Txt(52, 136, 'x = 0', 10, dm802c.ink, 'end', '700'))
  parts.push(dm802Txt(52, 152, 'y = 1', 10, dm802c.ink, 'end', '700'))
  // t splits to NAND2.b and NAND3.a
  parts.push(dm802Dot(210, 140, dm802c.ink, 3.2))
  parts.push(dm802Wire([n1.out, [210, 140]]))
  parts.push(dm802Wire([[210, 140], [210, 113], n2.b]))
  parts.push(dm802Wire([[210, 140], [210, 167], n3.a]))
  // u and v into NAND4
  parts.push(dm802Wire([n2.out, [360, 105], [360, 132], n4.a]))
  parts.push(dm802Wire([n3.out, [360, 175], [360, 148], n4.b]))
  // gates and labels
  parts.push(dm802Gate('NAND', 110, 140, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 250, 105, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 250, 175, 1, dm802c.green, 2.4))
  parts.push(dm802Gate('NAND', 400, 140, 1, dm802c.green, 2.4))
  parts.push(dm802Txt(136, 116, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(276, 81, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(276, 199, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(426, 116, 'NAND', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Halo(186, 132, 't = 1', 9, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(325, 97, 'u = x NAND t = 1', 8.5, dm802c.orange, 'middle', '700'))
  parts.push(dm802Halo(325, 187, 'v = y NAND t = 0', 8.5, dm802c.orange, 'middle', '700'))
  // output
  parts.push(dm802Wire([n4.out, [500, 140]]))
  parts.push(dm802Halo(474, 130, 'out = u NAND v = 1', 9, dm802c.orange, 'middle', '700'))
  // verification table
  parts.push(dm802Table(40, 206, ['x', 'y', 't', 'u', 'v', 'out'],
    [['0', '0', '1', '1', '1', '0'], ['0', '1', '1', '1', '0', '1'], ['1', '0', '1', '0', '1', '1'], ['1', '1', '0', '1', '1', '0']], 34, 16, 9.5))
  parts.push(dm802Badge(520, 240, 'FOUR NAND GATES — NO XOR GATE IN SIGHT', dm802c.panel, dm802c.green, dm802c.green, 9))
  parts.push(dm802Txt(520, 264, 'the census 0, 1, 1, 0 reproduced — the inequality detector from the universal gate alone', 9, dm802c.tealInk, 'middle', '600'))
  return dm802Svg(760, 284,
    'Solution figure: XOR built from four NAND gates, traced on x = 0, y = 1',
    'NAND one computes t = x NAND y; NAND two computes u = x NAND t; NAND three computes v = y NAND t; NAND four computes out = u NAND v. The trace on x = 0, y = 1 reads t = 1, u = 1, v = 0, out = 1. The four-row table verifies all inputs: 00 gives 0, 01 gives 1, 10 gives 1, 11 gives 0 — the inequality detector without a single XOR gate.',
    parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the two-bit ripple on 01 + 1 = 10, the        */
/* carry rippling once                                                 */
/* ------------------------------------------------------------------ */
const dm802S3 = (): string => {
  const parts: string[] = []
  parts.push(dm802Txt(380, 18, 'THE TWO-BIT RIPPLE ON 01 + 1 — THE CARRY RIPPLES ONCE', 11.5, dm802c.ink, 'middle', '700'))
  // the two full-adder boxes
  parts.push(dm802FABox(110, 34))
  parts.push(dm802FABox(110, 142))
  parts.push(dm802Txt(205, 26, 'POSITION 0', 9, dm802c.tealInk, 'middle', '700'))
  parts.push(dm802Txt(205, 134, 'POSITION 1', 9, dm802c.tealInk, 'middle', '700'))
  // inputs
  parts.push(dm802Wire([[58, 56], [110, 56]])); parts.push(dm802Txt(104, 60, 'a0 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 78], [110, 78]])); parts.push(dm802Txt(104, 82, 'b0 = 1', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 100], [110, 100]])); parts.push(dm802Txt(104, 104, 'c0 = 0', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 164], [110, 164]])); parts.push(dm802Txt(104, 168, 'a1 = 0', 9.5, dm802c.ink, 'end', '700'))
  parts.push(dm802Wire([[58, 186], [110, 186]])); parts.push(dm802Txt(104, 190, 'b1 = 0', 9.5, dm802c.ink, 'end', '700'))
  // outputs
  parts.push(dm802Wire([[300, 56], [344, 56]])); parts.push(dm802Txt(350, 60, 's0 = 0', 9.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Wire([[300, 164], [344, 164]])); parts.push(dm802Txt(350, 168, 's1 = 1', 9.5, dm802c.ink, 'start', '700'))
  parts.push(dm802Wire([[300, 208], [344, 208]])); parts.push(dm802Txt(350, 212, 'c2 = 0', 9.5, dm802c.ink, 'start', '700'))
  // the rippling carry
  parts.push(dm802Wire([[300, 100], [348, 100], [348, 244], [96, 244], [96, 208], [110, 208]], dm802c.orange, 2.6))
  parts.push(dm802Halo(222, 236, 'c1 = 1 — THE CARRY RIPPLES INTO POSITION 1', 9.5, dm802c.orange, 'middle', '700'))
  // the answer register
  parts.push(dm802Txt(522, 42, 'THE ANSWER REGISTER', 10, dm802c.tealInk, 'middle', '700'))
  const cells: Array<[string, string]> = [['c2', '0'], ['s1', '1'], ['s0', '0']]
  cells.forEach(([lab, val], i) => {
    const x = 470 + i * 36
    parts.push(dm802Rect(x, 60, 32, 32, 6, dm802c.white, 1, i === 1 ? dm802c.orange : dm802c.green, 2.2))
    parts.push(dm802Txt(x + 16, 82, val, 13, dm802c.ink, 'middle', '700'))
    parts.push(dm802Txt(x + 16, 106, lab, 9, dm802c.tealInk, 'middle', '600'))
  })
  parts.push(dm802Badge(522, 134, '010 — READ AS 10 — TWO', dm802c.panel, dm802c.green, dm802c.green, 9))
  // the walk lines
  parts.push(dm802Txt(522, 170, 'column 0: 1+1+0 = 2 → s0 = 0, c1 = 1', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Txt(522, 190, 'column 1: 0+0+1 = 1 → s1 = 1, c2 = 0', 9.5, dm802c.ink, 'middle', '600'))
  parts.push(dm802Badge(522, 220, '01 + 1 = 10 — ONE PLUS ONE IS TWO', dm802c.panel2, dm802c.amber, dm802c.amber, 9))
  return dm802Svg(760, 262,
    'Solution figure: the two-bit ripple on 01 + 1 = 10, the carry rippling once',
    'Two full-adder boxes: the low position takes a0 = 1, b0 = 1 and carry-in 0, producing sum 0 and carry 1; the orange carry wire ripples into the high position, which takes a1 = 0, b1 = 0 and the incoming carry 1, producing sum 1 and carry 0. The answer register reads c2 = 0, s1 = 1, s0 = 0 — binary 10, two: one plus one is two.',
    parts)
}

/**
 * part-dm802.ts — DM RUN 8 seat B, lesson 8.2 'Gates and Combinational
 * Circuits'. Engine pins (scripts/pins_dm8.py, dm802 section) honoured
 * throughout; staged saves per spec-dm802.md.
 */
export const lessonDm802: Lesson = {
  id: 'dm-gates-and-combinational-circuits',
  number: '8.2',
  title: 'Gates and Combinational Circuits',
  concepts: [
    'the gate census — AND, OR, NOT, XOR, NAND, NOR',
    'the half and full adders',
    'the ripple carry',
    'NAND completeness (the universal gate)',
    'the multiplexer',
    'combinational versus sequential (the honest door)',
  ],
  objectives: [
    'Draw the six-gate census — AND, OR, NOT, XOR, NAND, NOR — reading each gate\u2019s full input table as the engine verified it, and define the combinational circuit as outputs from inputs alone, naming the sequential boundary honestly.',
    'Build the half adder from the algebra — sum = x XOR y, carry = x AND y — auditing its two-gate census and four-row register, then lift to the full adder: five gates, the eight-row audit, 1+1+1 = 11.',
    'Chain full adders into the ripple-carry register, walking 11 + 1 = 100 bit by bit as the carry ripples through, and price the honest cost — the longest carry chain on n bits — naming Digital Logic Design as the timing owner.',
    'Prove NAND completeness — NOT from x NAND x, AND from the double NAND, OR from the two self-NANDs — as De Morgan in silicon, verified on every input pair, and explain the transistor economics of the universal gate.',
    'Wire the 2-to-1 multiplexer from its selector equation out = (s AND x) OR (NOT s AND y), count the gate census of every circuit in the lesson, and climb the abstraction ladder from gates to processors, naming Computer Organization.',
    'Read the GATE CS register\u2019s three costumes — gate-table identification, adder outputs on given inputs, and the NAND-construction item — pricing every distractor with the pinned censuses, and place lesson 8.3\u2019s minimization as the next door.',
  ],
  prerequisites: ['dm-boolean-expressions-and-their-algebra', 'dm-algorithms-as-objects'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter gate                                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The eighth chapter walks the algebra of 0 and 1 out of the textbook and into the machine. Lesson 8.1 built the pure structure: the Boolean expressions, the identity and domination and De Morgan laws, the duality principle, the disjunctive normal form that turns any truth table into a formula. This lesson draws the same algebra as hardware, and the move is one sentence long: a gate is a physical device that computes a Boolean function — voltage bands stand in for truth values, and the six standard symbols compute the operations the algebra already owns. What the last lesson proved on paper, this lesson wires in silicon: AND and OR are the Boolean product and sum, NOT is the complement, and the whole census of 8.1\u2019s laws arrives as a circuit diagram you can price gate by gate. The chapter also carries the book\u2019s positioning contract, and it binds hardest here. Mathematical Logic owns the propositional proof theory this algebra serves — named, never re-taught. Digital Logic Design owns the hardware depth — the timing diagrams, the flip-flops, the clocked world — and this lesson stops honestly at its door, naming it. Computer Organization owns the machine built on top of these gates; the ladder up to it is climbed once here, rung by rung, and then handed over by name.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the gate census: the six gates — AND, OR, NOT, XOR, NAND, NOR — each read on the full input table, engine-verified row by row, with the combinational boundary named honestly: this chapter owns circuits whose outputs are functions of their inputs alone. Second, the adders: the half adder as the XOR/AND pair — exactly 2 gates, one XOR, one AND, with its four-row register 0+0 = 00, 0+1 and 1+0 = sum 1 carry 0, 1+1 = sum 0 carry 1 — then the full adder as two half adders plus an OR: 2 XOR, 2 AND, 1 OR, five gates, audited on eight rows by the arithmetic formula full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2), with 1+1+1 = 11 in binary as the crown row. Third, the ripple: the two-bit register 11 + 1 = 100 — three plus one is four — the carry rippling bit by bit, and the honest cost of the chain. Fourth, NAND completeness: NOT from x NAND x, AND from the double NAND, OR from the two self-NANDs — De Morgan in silicon, every construction engine-verified. Fifth, the multiplexer out = (s AND x) OR (NOT s AND y), the gate-count census, and the abstraction ladder from gates to processors. Sixth, the exam shape: how the GATE CS register prices all of it, and where lesson 8.3 carries the story.',
    },
    /* -------------------------------------------------------------- */
    /* 1. FROM ALGEBRA TO SILICON                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Algebra to Silicon' },
    {
      kind: 'para',
      text: 'Begin where 8.1 left off, because the position is the whole lesson. The Boolean algebra of the last lesson is a two-valued world: every variable is 0 or 1, every expression evaluates to 0 or 1, and the bits are read as false and true — never as numbers, the pin 8.1 set and this lesson will need exactly once, when arithmetic re-enters in the adders. A physical wire can hold exactly the same two values: a LOW voltage band stands for 0 and a HIGH band stands for 1, and the bands are wide and well separated so that a sloppy nine-tenths of a volt is still an honest 0 while a clean 3.3 is an honest 1. A gate is then nothing more — and nothing less — than a small physical device that computes a Boolean function of its input voltages: two or three wires in, one wire out, a fixed law between them. The algebra 8.1 did in symbols, the gate does in voltage; the truth table IS the specification the silicon is built to satisfy. That is the whole bridge between this lesson and the last one, and it is why every law 8.1 proved — De Morgan, the distributive pair, the duality principle — is about to become a statement about circuits.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Logic gate (the physical law)',
      text: 'A LOGIC GATE is a physical device that computes a Boolean function of one or two input bits and emits one output bit: wires in, one wire out, the mapping fixed and total. Thus every gate IS its truth table — the full input table is the device\u2019s complete specification, and two gates with the same table compute the same function whatever their internal construction. The census runs six gates deep — AND, OR, NOT, XOR, NAND, NOR — each drawn with one standard symbol and each verified by the chapter\u2019s engine on the full input table before a word of this prose existed. A CIRCUIT is a wiring of gates: outputs of some gates feeding inputs of others, values flowing one way, left to right, with no output ever feeding back into itself — the boundary this section draws honestly in its last block.',
    },
    {
      kind: 'para',
      text: 'Figure F1 draws the census whole — six symbols, six tables, six roles — and the reading habit matters more than the reading order: a gate is its table. The AND gate multiplies: 0,0 → 0; 0,1 → 0; 1,0 → 0; 1,1 → 1 — the multiplication table of the bits, the Boolean product of 8.1. The OR gate sums without carrying: 0,0 → 0; 0,1 → 1; 1,0 → 1; 1,1 → 1 — the Boolean sum. The NOT gate inverts: 0 → 1 and 1 → 0 — one input, one output, the complement. The XOR gate is the family\u2019s detector: 0,0 → 0; 0,1 → 1; 1,0 → 1; 1,1 → 0 — it answers exactly one question, are the inputs different?, which is why this book calls it the INEQUALITY DETECTOR and why the adders below hire it for precisely that skill. The XOR column is also, row by row, the parity of the input pair — a fact the full adder will cash in.',
    },
    {
      kind: 'figure',
      caption: 'The six-gate census, engine-verified: AND, OR, NOT, XOR, NAND and NOR drawn as the standard symbols with the full input table under each — AND 0, 0, 0, 1; OR 0, 1, 1, 1; NOT 1, 0; XOR 0, 1, 1, 0 (the inequality detector); NAND 1, 1, 1, 0 (the universal gate); NOR 1, 0, 0, 0 (the other universal gate). A gate is its table — the physical law mapping input voltage bands to an output voltage band, one row at a time.',
      svg: dm802F1(
        'The six-gate census: AND, OR, NOT, XOR, NAND and NOR drawn as circuit symbols with their full input tables',
        'Six panels, one per gate. Each panel shows the standard symbol — inputs x and y on the left, output on the right — above the gate\u2019s full input table: AND reads 0, 0, 0, 1; OR reads 0, 1, 1, 1; NOT reads 1, 0; XOR reads 0, 1, 1, 0; NAND reads 1, 1, 1, 0; NOR reads 1, 0, 0, 0. Role badges name the Boolean product, the Boolean sum, the inverter, the inequality detector, the universal gate and the other universal gate. A strip beneath states the census the engine verified before the prose.',
      ),
    },
    {
      kind: 'table',
      caption: 'The six-gate census on one page — the exam register\u2019s favourite first question. Each gate\u2019s full input table is its complete specification; the roles are the algebra\u2019s names from 8.1 (the product, the sum, the complement) plus the two fused complements the transistor world builds from.',
      head: ['gate', 'the expression', 'the full table (rows 00, 01, 10, 11)', 'the role'],
      rows: [
        ['AND', 'x AND y', '0, 0, 0, 1', 'the Boolean product — multiplies the bits'],
        ['OR', 'x OR y', '0, 1, 1, 1', 'the Boolean sum — sums without carrying'],
        ['NOT', 'NOT x', 'on 0, 1 the table reads 1, 0', 'the complement — the inverter'],
        ['XOR', 'x XOR y', '0, 1, 1, 0', 'the inequality detector — the parity of the pair'],
        ['NAND', 'NOT (x AND y)', '1, 1, 1, 0', 'the universal gate — section four\u2019s theorem'],
        ['NOR', 'NOT (x OR y)', '1, 0, 0, 0', 'the other universal gate — the mirror'],
      ],
    },
    {
      kind: 'para',
      text: 'The last two gates of the census are not new functions but FUSED ones, and the fusion is the electronics industry\u2019s favourite trick. The NAND gate is an AND with the inverter built in — NOT(x AND y) — reading 0,0 → 1; 0,1 → 1; 1,0 → 1; 1,1 → 0: one on every row except 1 AND 1. The NOR gate is the OR fused with the inverter — NOT(x OR y) — reading 0,0 → 1 and 0 on every other row. Neither looks special in a table. What makes them the most manufactured objects in human history is a theorem this lesson proves in section four: NAND alone can build every other gate — the completeness theorem — so a factory that fabricates exactly one gate type can build every computer there is. The transistor economics are named here and priced there; the census itself is already pinned.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'From Boole\u2019s algebra to switched silicon',
      text: 'George Boole published The Laws of Thought in 1854: the algebra of 0 and 1 as the laws of reasoning, pure mathematics with no machine in sight. In 1937 a twenty-one-year-old master\u2019s student at MIT, Claude Shannon, connected the algebra to hardware: his thesis showed that networks of switches — relays, in his day — obey exactly Boole\u2019s laws, with a closed switch as 1 and an open switch as 0, series wiring computing AND and parallel wiring computing OR. Every circuit diagram in this lesson descends from that thesis: Boolean algebra became the language of machine design, and it has never been displaced. The switch became the transistor at Bell Labs in December 1947 — John Bardeen and Walter Brattain\u2019s point-contact device, with William Shockley\u2019s junction transistor following within months, the three sharing the 1956 Nobel Prize. A modern NAND gate asks four transistors; the AND gate costs more — a NAND plus an inverter, six — one more reason the fused gate is the industry\u2019s primitive of choice. Thus the arc is a century and a half long: Boole\u2019s algebra, Shannon\u2019s bridge, the transistor\u2019s law — and this chapter owns exactly the middle span of it.',
    },
    {
      kind: 'para',
      text: 'Three drawing conventions carry every figure from here on, and they deserve one honest paragraph because the exam register assumes them silently. Wires carry values left to right. A filled DOT where wires meet is a junction — one signal splitting or merging, electrically one wire. Wires that CROSS without a dot are simply not connected: two separate signals passing in the drawing plane. The half adder below is the first circuit with a crossing, and every figure from that one on marks its junctions explicitly, so each crossing can be read as the non-connection it is. Inside the symbols the geometry is standard: the flat-backed D is the AND family, the curved shield is the OR family, the triangle is NOT, and a small bubble on any output means "then invert" — the bubble on the NAND\u2019s D is the NOT, fused into the same device.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Combinational circuit',
      text: 'A COMBINATIONAL CIRCUIT is a wiring of gates in which every output is a function of the inputs ALONE: feed the circuit an input pattern and it emits the matching output pattern — the same answer every time, with no memory of earlier inputs and no dependence on time. Thus a combinational circuit is nothing but a Boolean function drawn as a diagram: every input pattern maps to one output pattern, its table is its specification, and the circuit can be read, audited and optimized entirely inside the algebra of 8.1. The structural signature: NO LOOPS — no gate output ever feeds back, directly or indirectly, into its own input.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest door: combinational versus sequential',
      text: 'THIS CHAPTER OWNS THE COMBINATIONAL WORLD ONLY. Outputs are functions of inputs alone — no memory, no clock, no time. The SEQUENTIAL world — circuits whose outputs depend on what came before: the flip-flops that store one bit, the registers that hold a word, the clocks that order the machine — is Digital Logic Design\u2019s ground, and this book names it and stops at the door. The test is structural: FEEDBACK — an output path returning to an input — is the signature of memory, and every circuit in this lesson and in 8.3 is feedback-free. The adder below is the honest witness: it adds, it does not remember; hand it the same inputs a thousand times and it returns the same sum a thousand times. What the sequential world builds ON TOP of it — the accumulator, the program counter, the machine state — belongs to the named neighbour, never re-taught here.',
    },
    {
      kind: 'para',
      text: 'One more 8.1 inheritance before the adders, because it is the last law this lesson needs: the DUALITY IN CIRCUITS. Swap AND gates with OR gates and 0 with 1 in any circuit, and the dual circuit computes the dual function — the principle 8.1 pinned on the laws of the algebra, read now as a statement about drawings. The AND gate\u2019s dual is the OR gate; the NAND\u2019s dual is the NOR; and every theorem about circuits in this lesson owns a dual theorem obtained by the swap, free of charge. The engine\u2019s witness in 8.1 was the census of BOTH distributive laws; the drawing\u2019s witness is that the multiplexer of section five keeps its shape under the swap, the ANDs and the OR trading places. Keep the law in the pocket: section four is about to show De Morgan\u2019s laws not as rules about formulas but as wiring diagrams — the OR construction built from NAND gates IS De Morgan, drawn in silicon.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE ADDERS                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Adders' },
    {
      kind: 'para',
      text: 'Now arithmetic re-enters, and the bit wears its other face. All through 8.1 the bit was a truth value — 0 as false, 1 as true, never a number; that pin is standing law. But the machine\u2019s first job was adding, and to add, the bit must be read as the number it also is. The two readings live on the same two symbols, and the chapter\u2019s discipline is to say which reading is in force: the gate census was read entirely as truth values; the adders read bits as numbers. The trick that makes it work is that the ADDITION of two one-bit numbers is itself a Boolean function — a truth table in disguise. Add two bits x and y in binary: 0 + 0 = 0; 0 + 1 = 1 + 0 = 1; 1 + 1 = 10 — two, one carried into the next column. Four cases, two output bits: the SUM — the low bit of the answer — and the CARRY, the bit handed to the next column. The half adder is those four cases, wired.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Half adder',
      text: 'The HALF ADDER is the circuit that adds two bits: inputs x and y; outputs sum = x XOR y and carry = x AND y. Thus the sum column is exactly the XOR table — 1 exactly when the inputs differ — and the carry column is exactly the AND table — 1 exactly when both inputs are 1; and the circuit is exactly TWO GATES: one XOR and one AND, the census the engine pinned. The four-row register: 0+0 = sum 0 carry 0; 0+1 and 1+0 = sum 1 carry 0; 1+1 = sum 0 carry 1. Read as two-bit binary numerals: 00, 01, 01, 10 — the first four cases of positional addition, wired.',
    },
    {
      kind: 'figure',
      caption: 'The half adder drawn: x and y split into the XOR (sum = x XOR y) and the AND (carry = x AND y) — exactly 2 gates, one XOR, one AND; the one wire crossing carries no dot, so it is not a connection. Right — the four-row register: 0+0 = 00; 0+1 and 1+0 = sum 1 carry 0; 1+1 = sum 0 carry 1, the register 10. The sum column IS the XOR table; the carry column IS the AND table — binary arithmetic\u2019s first column wearing gates.',
      svg: dm802F2(
        'The half adder: the XOR and AND pair wired from inputs x and y, with the four-row register',
        'Left panel: the circuit — input x splits to the XOR gate\u2019s top pin and the AND gate\u2019s top pin; input y splits to their bottom pins; the XOR\u2019s output is labelled sum = x XOR y and the AND\u2019s output is labelled carry = x AND y; one wire crossing carries no dot, so it is not a connection. A badge states exactly 2 gates — one XOR, one AND. Right panel: the four-row register — 0+0 gives sum 0 carry 0; 0+1 and 1+0 give sum 1 carry 0; 1+1 gives sum 0 carry 1 — with the binary readings 00, 01, 10.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the register slowly, because it is the first arithmetic a circuit does in this book. Row one: 0+0 — nothing anywhere, sum 0, carry 0. Rows two and three: 0+1 and 1+0 — the XOR sees inequality and answers sum 1; the AND sees a missing 1 and answers carry 0; the answer is 01, one, nothing carried. Row four: 1+1 — the XOR sees equality and answers sum 0; the AND sees two ones and answers carry 1; the answer is 10, two, one carried. The four rows ARE the four input patterns, and each row is one gate-read away: the sum column is the XOR\u2019s column, the carry column is the AND\u2019s column. That is the whole circuit — no extra logic, no cases, no exceptions; the algebra of 8.1 did the design, and the two-gate census is the price.',
    },
    {
      kind: 'example',
      title: 'Illustration — the half adder on 1, 1',
      steps: [
        'Take the inputs: x = 1 and y = 1 — the register\u2019s fourth row, the only row that carries.',
        'Check the sum gate: XOR sees two equal inputs and answers 0 — 1 XOR 1 = 0, the equality reading.',
        'Now, the carry gate: AND sees two ones and answers 1 — 1 AND 1 = 1, the only way a carry is born.',
        'Hence the pair (sum, carry) = (0, 1), and the two-bit reading is 10 — two in binary, one carried into the next column.',
      ],
      answer: 'sum 0, carry 1 — the register 10: the half adder on 1+1 is the XOR\u2019s 0 and the AND\u2019s 1, two in binary.',
    },
    {
      kind: 'para',
      text: 'Why the split into sum and carry at all? Because that is what POSITIONAL NOTATION demands. Written addition, in any base, works column by column: in each column you add the bits that meet there, write the low bit of the total as the column\u2019s digit, and hand the high bit to the next column. For two one-bit inputs the total is 0, 1 or 2: the low bit is the total mod 2, the handed bit is the total div 2 — and the XOR computes the low bit while the AND computes the handed bit, each in one gate. The half adder is the mod-2, div-2 split of a two-bit total, wired. But it has an honest gap: no carry-in. A column in the middle of an addition receives not two bits but THREE — the two digits of the column plus the carry handed in from the right — and the half adder has no pin for the third bit. Wire two half adders together with one OR gate and the gap closes.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Full adder',
      text: 'The FULL ADDER adds three bits: the two column digits x and y plus the carry-in cin. Its outputs are sum = x XOR y XOR cin and carry-out = (x AND y) OR (cin AND (x XOR y)). Thus the circuit is TWO HALF ADDERS PLUS AN OR GATE — the first half adder takes x and y, emitting the partial sum s1 = x XOR y and the partial carry c1 = x AND y; the second takes s1 and cin, emitting the final sum and the second partial carry c2; the OR merges c1 and c2 into the carry-out — and the gate census is exactly FIVE GATES: 2 XOR, 2 AND, 1 OR, the count the engine pinned. On every one of the eight input rows the pair (sum, carry-out) equals ((x+y+cin) mod 2, (x+y+cin) div 2).',
    },
    {
      kind: 'figure',
      caption: 'The full adder drawn: two half adders plus the OR — x and y into the first XOR/AND pair (s1, c1), s1 and cin into the second (sum, c2), and the OR merging c1 and c2 into carry-out — the five-gate census 2 XOR + 2 AND + 1 OR. Below — the eight-row arithmetic audit: every row (x, y, cin) with x+y+cin, the sum bit and the carry-out bit, against the formula full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2); the crown row 1+1+1 = 11 in binary. Three crossings, no dots — not connected.',
      svg: dm802F3(
        'The full adder: two half adders plus an OR — 2 XOR, 2 AND, 1 OR — with the eight-row arithmetic audit',
        'Top panel: the five-gate circuit — x and y feed the first XOR and AND, the first half adder; its sum s1 and the carry-in cin feed the second XOR and AND, the second half adder; the two carry outputs c1 and c2 meet an OR gate producing the carry-out; three wire crossings carry no dots, so they are not connections. Bottom panel: the eight-row audit table — every input row (x, y, cin) with the total x+y+cin, the sum bit and the carry-out bit — beside the arithmetic formula: sum is x+y+cin mod 2, carry-out is x+y+cin div 2, with 1+1+1 = 11 in binary as the crown row.',
      ),
    },
    {
      kind: 'para',
      text: 'The audit is the theorem, so read its eight rows like a ledger. For each of the eight input triples, add the three bits as numbers and split the total: total 0 gives sum 0, carry 0 — row 000; total 1 gives sum 1, carry 0 — the rows 001, 010, 100, one single 1 anywhere; total 2 gives sum 0, carry 1 — the rows 011, 101, 110, two ones anywhere; total 3 gives sum 1, carry 1 — the crown row 111. That crown row is 1+1+1 = 11 in binary: three, written as one carried and one left — the parity reading of the sum and the majority reading of the carry in a single row. The engine ran all eight rows before the prose: full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2), every row exact — and the engine\u2019s own operator notation writes the same audit as full(x, y, cin) = ((x+y+cin) % 2, (x+y+cin) // 2), the pinned form.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The full adder computes two-bit binary addition',
      text: 'THEOREM. On all eight input rows, the full adder\u2019s outputs satisfy sum = (x+y+cin) mod 2 and carry-out = (x+y+cin) div 2; equivalently, the pair (carry-out, sum) is the two-bit binary numeral for x+y+cin. Thus sum is the PARITY of the three input bits — 1 exactly when an odd number of them are 1 — and carry-out is the MAJORITY — 1 exactly when at least two of them are 1; the XOR chain computes the parity, and (x AND y) OR (cin AND (x XOR y)) computes the majority, the algebra the L6 exercise proves. The crown row: 1+1+1 = 11 in binary. The proof is the eight-row audit — the engine\u2019s verification, exhaustive over every input the circuit can receive, which for three bits is all of them.',
    },
    {
      kind: 'table',
      caption: 'The eight-row arithmetic audit — the full adder\u2019s complete specification, the table the engine ran before the prose. The sum column is mod 2, the parity; the carry-out column is div 2, the majority; the binary reading column writes x+y+cin as a two-bit numeral, with 1+1+1 = 11 as the crown row.',
      head: ['x', 'y', 'cin', 'x+y+cin', 'sum (mod 2)', 'carry-out (div 2)', 'the binary reading'],
      rows: [
        ['0', '0', '0', '0', '0', '0', '0 — nothing meets nothing'],
        ['0', '0', '1', '1', '1', '0', '01 — one, no carry'],
        ['0', '1', '0', '1', '1', '0', '01 — one, no carry'],
        ['0', '1', '1', '2', '0', '1', '10 — two, one carried'],
        ['1', '0', '0', '1', '1', '0', '01 — one, no carry'],
        ['1', '0', '1', '2', '0', '1', '10 — two, one carried'],
        ['1', '1', '0', '2', '0', '1', '10 — two, one carried'],
        ['1', '1', '1', '3', '1', '1', '11 — the crown row'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The full adder\u2019s algebra, built from the two halfs',
      statement: 'Claim: wiring two half adders and one OR gate yields the boxed formulas sum = x XOR y XOR cin and carry-out = (x AND y) OR (cin AND (x XOR y)). The derivation is pure substitution — the algebra of 8.1 assembling the five-gate census.',
      steps: [
        {
          label: 'The first half adder',
          formula: 's_1 = x \\oplus y, \\qquad c_1 = x \\land y',
          explanation: 'The XOR and the AND of x and y: the partial sum and the partial carry — the four-row register of Figure F2 applied to the first two inputs.',
        },
        {
          label: 'The second half adder',
          formula: 'sum = s_1 \\oplus c_{in}, \\qquad c_2 = s_1 \\land c_{in}',
          explanation: 'The same two gates one storey up: the second half adder adds the partial sum to the carry-in, producing the final sum bit and a second partial carry.',
        },
        {
          label: 'The carry merge',
          formula: 'c_{out} = c_1 \\lor c_2',
          explanation: 'A carry is generated either when x and y are both 1 (c1) or when the incoming carry meets a partial sum of 1 (c2); the OR covers both cases — the majority of three bits.',
        },
        {
          label: 'Expand the sum',
          formula: 'sum = x \\oplus y \\oplus c_{in}',
          explanation: 'Substituting s1: the three-input XOR. XOR is associative, so the bracketing is free — the parity of the three bits, whichever way the tree is drawn.',
        },
        {
          label: 'Expand the carry',
          formula: 'c_{out} = (x \\land y) \\lor (c_{in} \\land (x \\oplus y))',
          explanation: 'Substituting both partials: the pinned carry formula. The census: 2 XOR, 2 AND, 1 OR — five gates, two half adders plus the OR.',
        },
      ],
      result: 'Hence the two boxed formulas and the five-gate census — exactly as the engine pinned and Figure F3 draws, with the eight-row audit certifying arithmetic on every row.',
    },
    {
      kind: 'para',
      text: 'Place the object, because the positioning contract asks for it. The adder is the ATOM OF THE ARITHMETIC LOGIC UNIT — the ALU, the machine\u2019s calculating heart: every addition the machine ever performs, from a loop counter to a memory address, descends from the full adder chained across a word, and Computer Organization owns that whole story — the ALU\u2019s full census of operations, the datapath built around it, the instruction set that commands it. What this lesson owns is the atom itself: three bits in, two bits out, five gates, arithmetic audited on eight rows. The sum/carry split is the positional-notation engine — mod 2 writes the low bit, div 2 hands on the high bit — and every column of every addition ever done by any binary machine is that split, one column at a time. The next section chains the columns.',
    },
    {
      kind: 'equation',
      latex: 'sum = x \\oplus y \\oplus c_{in}, \\qquad c_{out} = (x \\land y) \\lor \\bigl(c_{in} \\land (x \\oplus y)\\bigr)',
      note: 'The full adder pair — the parity and the majority of three bits. On all eight rows the pair (carry-out, sum) is the two-bit binary numeral for x + y + cin; the crown row is 1+1+1 = 11 in binary. Five gates: 2 XOR, 2 AND, 1 OR.',
    },
    /* -------------------------------------------------------------- */
    /* 3. THE RIPPLE CARRY                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Ripple Carry' },
    {
      kind: 'para',
      text: 'One full adder adds one column. A number is many columns, so a machine adder is many full adders — and the wiring is forced by the arithmetic itself: the carry-out of each column is the carry-in of the next. Take the pinned two-bit register and add 1 to 11 — three plus one. Write it the way the machine sees it, column by column: the low column holds a0 = 1 and b0 = 1, with no carry coming in; the high column holds a1 = 1 and b1 = 0 — the added 1 owns no high bit, so b1 = 0, the padding the machine supplies. Four is 100 in binary, a three-bit answer: the two-bit register must grow a new column, and the growth is the whole story of the figure.',
    },
    {
      kind: 'figure',
      caption: 'The ripple carry walked bit by bit: column 0 receives 1+1+0 = 2 and emits sum 0, carry 1; the orange carry wire ripples into column 1, which receives 1+0+1 = 2 and emits sum 0, carry 1; the final carry c2 = 1 has no column left, so it becomes the answer\u2019s third bit — the register 100, four in binary, three plus one is four. Two full adders, 10 gates; the delay is the longest carry chain — 2 hops here, n on n bits, the timing theory Digital Logic Design\u2019s.',
      svg: dm802F4(
        'The ripple-carry register: 11 + 1 = 100 walked bit by bit, the carry rippling through both positions',
        'Two full-adder boxes stacked — the low position and the high position. Inputs a0 = 1, b0 = 1 with carry-in 0 produce sum 0 and carry 1; the orange carry wire ripples into the high position, where a1 = 1, b1 = 0 and the incoming carry 1 produce sum 0 and carry 1; that final carry becomes the answer\u2019s third bit. The answer register reads 100. Three walk panels restate the columns: 1+1+0 = 2 with sum 0 carry 1; 1+0+1 = 2 with sum 0 carry 1; 0+0+1 = 1. A strip prices the honest cost: the ripple delay is the longest carry chain.',
      ),
    },
    {
      kind: 'para',
      text: 'Walk it the way the carry walks it — right to left, one column at a time. Column 0: the full adder receives 1, 1 and 0. The total is 2, so sum = 2 mod 2 = 0 and carry-out = 2 div 2 = 1 — the half-adder row 1+1 sitting inside the full adder with the carry-in quiet at 0. Column 1: the full adder receives a1 = 1, b1 = 0 and — the ripple — the carry c1 = 1 handed in from column 0. The total is 2 again: sum 0, carry-out 1. And now the final carry c2 = 1 has no column left to enter: it joins the answer as the new third bit, and the register reads c2 s1 s0 = 100 — four in binary. Three plus one is four, exactly as the engine pinned the walk: two_bit(1, 1, 1) = (1, 0, 0). The carry RIPPLED — born in column 0, passed through column 1, settled as column 2 — one wire crossing the whole machine, and every downstream bit waiting on it.',
    },
    {
      kind: 'algorithm',
      title: 'Ripple-carry addition of two n-bit registers',
      lines: [
        { code: 'carry[0] ← 0', note: 'no carry enters the lowest column' },
        { code: 'for i = 0 to n − 1:', note: 'walk the columns, lowest first — the loop IS the wiring diagram' },
        { code: '  (sum[i], carry[i+1]) ← fulladd(a[i], b[i], carry[i])', note: 'one full adder per column: sum = parity, carry-out = majority' },
        { code: 'return the register carry[n] sum[n−1] … sum[0]', note: 'the final carry becomes the answer\u2019s new highest bit' },
      ],
      note: 'Terminates in n steps — one full adder per column, wired in a chain. The gate census is 5n (the two-bit register: 2 × 5 = 10); the ripple delay is the longest carry chain — n hops — a complexity this lesson names without the timing theory, which is Digital Logic Design\u2019s.',
    },
    {
      kind: 'para',
      text: 'The extrapolation is honest arithmetic. n bits, n full adders, 5n gates: the two-bit register owns 10, a four-bit register 20, a sixty-four-bit register 320. The answer register carries at most n + 1 bits — the extra bit appearing exactly when the addition overflows the input register, as 11 + 1 = 100 overflows two bits. And the honest cost is structural, not arithmetic: the answer\u2019s last bit could not settle until the carry crossed every column — on the register above, the bit c2 was decided by events born in column 0, two positions away. The RIPPLE DELAY is the longest carry chain: 2 hops on two bits, n hops on n bits. Naming the cost is this lesson\u2019s job; measuring it in seconds, pricing it against the clock, and repairing it — the carry-lookahead constructions that compute the carries directly instead of waiting for the ripple — is Digital Logic Design\u2019s ground, named and left at the door.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The ripple\u2019s honest cost',
      text: 'THE LAST BIT WAITS. In the register 11 + 1 = 100 the third bit c2 is born in column 0 and only arrives after passing through column 1 — the carry chain is the critical path. On n bits the longest carry chain runs through all n positions, so an n-bit ripple adder\u2019s settling time grows with n — a delay the gate census 5n does NOT show: the count prices the silicon, the chain prices the speed. The timing analysis — the delay model, the clock period, the carry-lookahead fix — is Digital Logic Design\u2019s register, cross-referenced by name, never re-taught. And the chapter boundary holds: even chained, the ripple adder remembers nothing — it is combinational to the last wire. The RUNNING sum, the accumulator that keeps the total while the machine works, needs memory — and memory is the sequential world\u2019s.',
    },
    {
      kind: 'para',
      text: 'Close the section with the census and the lesson inside it. The two-bit ripple: 2 full adders, 10 gates, a three-bit answer when the carry escapes. The n-bit ripple: n full adders, 5n gates, an n-plus-one-bit answer at most. The walk\u2019s lesson is the machine\u2019s oldest one: addition is a local rule — three bits in, two bits out — repeated along a chain, with one wire, the carry, moving the state of the whole computation from column to column. That wire is why the answer takes time, and the time is the door to Digital Logic Design. Next, the gate that builds all of it.',
    },
    /* -------------------------------------------------------------- */
    /* 4. NAND COMPLETENESS                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'NAND Completeness' },
    {
      kind: 'para',
      text: 'Ask the economist\u2019s question about the six-gate census: how few gate types does a factory actually need? Six symbols make a clean textbook; a fabrication line is cleaner still if it makes ONE of them. The answer is the census\u2019s best theorem: one gate suffices — the NAND — and the proof is three constructions, each small enough to draw in a corner of a figure and each verified by the engine on the full input table. NOT from x NAND x; AND from the double NAND; OR from the two self-NANDs. Together they carry the name NAND COMPLETENESS, and they earn the NAND its census title: the universal gate.',
    },
    {
      kind: 'para',
      text: 'Construction one, the inverter. Tie both inputs of a NAND to the same wire x, and the gate computes NOT(x AND x); the idempotent law of 8.1 — x AND x = x — collapses the inner AND, leaving NOT x. The engine checked both values: 0 NAND 0 = 1 and 1 NAND 1 = 0 — the NOT census exactly, one gate, no spare parts. Construction two, the AND. Let t = x NAND y, then feed t into both inputs of a second NAND: t NAND t = NOT t = NOT NOT(x AND y), and the involution law — double negation — peels both complements away, leaving x AND y: two gates, verified on all four input pairs. Construction three, the OR — the construction that IS a theorem wearing silicon. NAND x with itself and y with itself — two inverters, by construction one — then NAND the two results together: (x NAND x) NAND (y NAND y) = NOT(NOT x AND NOT y), and De Morgan\u2019s law from 8.1 finishes the sentence: = x OR y. Three gates, all four pairs engine-verified — and the middle expression is De Morgan\u2019s complement law read as a wiring diagram.',
    },
    {
      kind: 'figure',
      caption: 'The NAND-completeness trio drawn as circuits: (a) NOT x from one NAND with both inputs tied to x — the idempotent law; (b) x AND y from the double NAND — t = x NAND y, then t NAND t — double negation; (c) x OR y from three NANDs — the two self-NANDs produce NOT x and NOT y, the third NANDs them — NOT(NOT x AND NOT y) = x OR y, De Morgan in silicon. Each construction verified on the full input table; the NOR mirror builds the same three functions with the roles of AND and OR swapped.',
      svg: dm802F5(
        'NAND completeness: the trio drawn as circuits — NOT from one NAND, AND from two, OR from three',
        'Three rows. Row one: x tied to both inputs of a single NAND computes NOT x, verified on rows 0 and 1. Row two: a first NAND produces t = x NAND y, and a second NAND with both inputs tied to t computes x AND y — two gates, double negation. Row three: two self-NANDs produce NOT x and NOT y, and a third NAND combines them into x OR y — three gates, De Morgan in silicon. Each row carries its verification table on the full input table.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The trio as algebra — three laws of 8.1, each read as a circuit',
      statement: 'Claim: the three NAND constructions are algebraic identities — the idempotent law, the involution law and De Morgan\u2019s law, each wearing gates. The derivation runs the laws in order, exactly as the engine verified them.',
      steps: [
        {
          label: 'Idempotent gives the inverter',
          formula: 'x \\;\\mathrm{NAND}\\; x = \\lnot(x \\land x) = \\lnot x',
          explanation: 'The NAND\u2019s definition NOT(x AND y) at y = x, then the idempotent law x AND x = x from 8.1\u2019s census. Verified: 0 NAND 0 = 1, 1 NAND 1 = 0 — the NOT census.',
        },
        {
          label: 'Involution gives the AND',
          formula: '(x \\;\\mathrm{NAND}\\; y) \\;\\mathrm{NAND}\\; (x \\;\\mathrm{NAND}\\; y) = \\lnot\\lnot(x \\land y) = x \\land y',
          explanation: 'The self-NAND of any signal is its complement — construction one applied to t = x NAND y — and then double negation peels both complements away: 8.1\u2019s involution, engine-verified on all four pairs.',
        },
        {
          label: 'De Morgan gives the OR',
          formula: '(x \\;\\mathrm{NAND}\\; x) \\;\\mathrm{NAND}\\; (y \\;\\mathrm{NAND}\\; y) = \\lnot(\\lnot x \\land \\lnot y) = x \\lor y',
          explanation: 'Two self-NANDs produce the two complements; the outer NAND complements their AND; De Morgan — NOT(NOT x AND NOT y) = x OR y — closes it. This IS De Morgan in silicon: the law and the diagram are one object.',
        },
      ],
      result: 'Hence the trio: three identities of 8.1, each read as a circuit — NOT, AND and OR all live inside the NAND, gate counts 1, 2 and 3.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'NAND completeness (the universal gate)',
      text: 'THEOREM. NAND is universal: every Boolean function can be computed by a circuit of NAND gates alone. Proof. Every Boolean function $f$ owns a disjunctive normal form — an OR of minterms, each minterm an AND of literals; that is 8.1\u2019s ground. Each literal is $x$ or NOT $x$ — construction one builds NOT from one NAND. Each minterm is an AND — construction two builds AND from two NANDs. The top-level OR — construction three builds OR from three NANDs, treeing for many inputs. Substituting the three constructions through $f$\u2019s DNF yields a NAND-only circuit computing $f$; since $f$ was arbitrary, NAND alone builds every circuit there is. The NOR MIRROR: $x \\;\\mathrm{NOR}\\; x = \\lnot x$ by the same idempotent argument, the double NOR gives the OR, and the two self-NORs give the AND — De Morgan\u2019s other half. Both fused gates are universal; the industry chose NAND, and the choice is economics, not logic.',
    },
    {
      kind: 'para',
      text: 'Why does the world build from NAND? The theorem says it MAY; the balance sheet says it SHOULD. A fabrication line that produces ONE gate type masters one layout, one test, one failure mode — the universal gate becomes the universal spare part, and every circuit in the machine, the adders above included, can be re-expressed in the house gate without changing its table. The transistor arithmetic of section one returns: a CMOS NAND asks four transistors, while an AND gate IS a NAND plus an inverter — six transistors and two stages of delay — so the fused gate is not a convenience but the cheaper object. The standard-cell library a silicon foundry ships is, at heart, a long list of NAND-built blocks; and the exercise ladder\u2019s L3 prices the swap honestly — XOR costs four NANDs, the half adder six — universality is not free, it is merely total. Minimization — paying the smallest price for a given function — is lesson 8.3\u2019s business, and the door it opens next.',
    },
    {
      kind: 'algorithm',
      title: 'NAND substitution — turning any function into the house gate',
      lines: [
        { code: 'write f as a DNF: an OR of minterms, each an AND of literals', note: '8.1\u2019s disjunctive normal form — every Boolean function owns one' },
        { code: 'replace every literal NOT x by x NAND x', note: 'construction one — the idempotent law, one gate per complement' },
        { code: 'replace every AND by the double NAND', note: 'construction two — involution, two gates per AND' },
        { code: 'replace every OR by the two self-NANDs (tree it for many inputs)', note: 'construction three — De Morgan, three gates per OR' },
        { code: 'the result: a NAND-only circuit computing f', note: 'completeness — one gate type builds every Boolean function' },
      ],
      note: 'The construction IS the completeness proof: since every function owns a DNF (8.1) and every DNF piece has a NAND-only replacement (the trio), NAND alone computes everything. The census of a substituted circuit grows — the price of universality — and 8.3\u2019s minimization is the tool that pays it back.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One gate to build them all',
      text: 'The completeness theorem is the deepest fact in this chapter and the least visible: no single experiment on the NAND\u2019s table betrays it — the table looks ordinary, 1, 1, 1, 0. What the table hides, the ALGEBRA reveals: the NAND is NOT(x AND y), and inside that formula live AND and NOT — by idempotence — and therefore OR — by De Morgan — and therefore everything, by the DNF. Universality is a structural property, not a behavioural one: it cannot be read off any one row; it is proved by building. The same holds for the NOR mirror. Shannon\u2019s bridge runs both ways — the algebra priced the silicon, and the algebra\u2019s laws decide which silicon to make.',
    },
    {
      kind: 'para',
      text: 'The adder returns wearing the new clothes, as a worked census. The half adder rebuilt in NAND: the carry x AND y costs the double NAND — 2 gates; the sum x XOR y costs the four-gate construction the L3 exercise derives and its solution figure draws. Six NAND gates where two native ones served — the price of a one-gate factory, paid at every circuit, refunded by 8.3\u2019s minimization where the function allows. That is the honest shape of universality: the NAND is the floor of the algebra, and everything above it is construction. The next section climbs back up — from gates that build everything to the blocks that steer data: the multiplexer, the census of gates, and the ladder of abstraction that ends at the processor.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE MULTIPLEXER AND THE DATA PATH                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Multiplexer and the Data Path' },
    {
      kind: 'para',
      text: 'The adder computes; but a machine must also CHOOSE — between two registers feeding one bus, between two sources answering one request, between the instruction\u2019s two possible operands. The combinational block that chooses is the multiplexer, and it is the second atom of the datapath after the adder. The question it answers is disarmingly small: given two input wires x and y and one selector wire s, emit x or emit y, as s commands. The answer is one line of algebra — and the line is worth a box.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The 2-to-1 multiplexer (the data switch)',
      text: 'The 2-TO-1 MULTIPLEXER has two data inputs x and y, one SELECTOR s, and one output: out = (s AND x) OR (NOT s AND y). Thus when s = 1 the output is x — the first AND passes it while the second is cut by NOT s = 0 — and when s = 0 the output is y; the selector steers, the data flows, and the engine verified the equation on all eight input triples. The gate census: 1 NOT + 2 AND + 1 OR = 4 gates. The name is honest — many inputs, one output, the selector choosing — and the inverse job, one address turned into one-of-many outputs, is the DECODER\u2019s.',
    },
    {
      kind: 'figure',
      caption: 'The 2-to-1 multiplexer drawn: the selector s feeds a NOT and the top AND; x feeds the top AND; NOT s and y feed the bottom AND; an OR merges the two — out = (s AND x) OR (NOT s AND y), 1 NOT + 2 AND + 1 OR = 4 gates. Right — the equation and the eight-row table: s = 1 passes x, s = 0 passes y, every row engine-verified. The strip names the decoder (n inputs, 2 to the n one-hot outputs) and the 4-to-1 mux\u2019s tree: three switches, 12 gates, two selector bits.',
      svg: dm802F6(
        'The 2-to-1 multiplexer: the selector equation out = (s AND x) OR (NOT s AND y) drawn as a four-gate circuit',
        'Left panel: the circuit — the selector s feeds a NOT gate and the top AND gate; x feeds the top AND; NOT s and y feed the bottom AND; an OR gate combines the two AND outputs into out. One wire crossing carries no dot, so it is not a connection. Right panel: the selector equation and the eight-row table showing out = x when s = 1 and out = y when s = 0. The census: 1 NOT + 2 AND + 1 OR = 4 gates. A strip names the decoder and the 4-to-1 tree of three switches, 12 gates.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the equation the way the table does, one selector value at a time. Set s = 1: NOT s = 0, so the second AND computes 0 AND y = 0 — domination, the gate switched off — while the first computes 1 AND x = x — identity, the gate switched on; the OR then passes x: out = x. Set s = 0 and the roles trade places exactly: the first AND dies by domination, the second passes y, and out = y. Those two readings are the whole eight-row table — the engine verified all eight triples — and the census of gates is four: one NOT, two AND, one OR. Notice what the mux does NOT have: no memory, no time, no dependence on history — the choice is a function of the selector alone, computed in one pass. It is combinational to the bone, and every larger switch in the machine is built from it.',
    },
    {
      kind: 'example',
      title: 'Illustration — the mux steers on (s, x, y) = (1, 0, 1)',
      steps: [
        'Take the inputs: s = 1, x = 0, y = 1 — the selector demands x, and the two data wires disagree.',
        'Check the dead path: NOT s = 0, so the second AND computes 0 AND 1 = 0 — y is cut off by domination, however tempting its 1.',
        'Now, the live path: the first AND computes 1 AND 0 = 0 — x is passed, and x happens to carry 0.',
        'Hence out = 0 OR 0 = 0: the switch passed x faithfully — a mux passes the SELECTED source whatever it carries, 0 included. The output follows the selector, not the majority of the inputs.',
      ],
      answer: 'out = 0 — s = 1 selects x = 0 and the equation passes it: (1 AND 0) OR (0 AND 1) = 0 OR 0 = 0.',
    },
    {
      kind: 'para',
      text: 'Two neighbours complete the steering layer. The DECODER does the multiplexer\u2019s inverse job: n selector inputs, 2 to the n outputs, exactly one of them 1 — a 2-to-4 decoder turns two selector bits into the four one-hot lines that command four sources, and it is the mux\u2019s control-room twin. The wider muxes grow by the tree construction: a 4-to-1 multiplexer needs two selector bits — 2² = 4 addresses — and builds from three 2-to-1 switches, two on the low selector bit and one on the high, for a census of 3 × 4 = 12 gates. And the duality of section one passes through the whole layer untouched: swap the ANDs with the ORs and 0 with 1, and the mux\u2019s dual circuit computes the dual steering function — the principle 8.1 pinned on the laws, now a fact about the data path\u2019s floor plan.',
    },
    {
      kind: 'table',
      caption: 'The gate-count census — every circuit of the lesson, priced. The count is the circuit\u2019s price tag in gates; lesson 8.3\u2019s minimization will ask the reverse question — same function, fewer gates — and this table is the baseline it improves.',
      head: ['the circuit', 'the census', 'the count'],
      rows: [
        ['NOT — the inverter', 'the complement alone', '1'],
        ['the half adder', '1 XOR + 1 AND', '2'],
        ['XOR from NAND', 'the four-gate construction', '4'],
        ['the 2-to-1 multiplexer', '1 NOT + 2 AND + 1 OR', '4'],
        ['the full adder', '2 XOR + 2 AND + 1 OR', '5'],
        ['the half adder from NAND', '4 (the sum) + 2 (the carry)', '6'],
        ['the 2-bit ripple', 'two full adders: 2 × 5', '10'],
        ['the n-bit ripple', 'n full adders: 5 per position', '5n'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The gate-count census drawn as bars: NOT 1; the half adder 2 (1 XOR + 1 AND); XOR from NAND 4; the 2-to-1 mux 4 (1 NOT + 2 AND + 1 OR); the full adder 5 (2 XOR + 2 AND + 1 OR); the half adder from NAND 6; the 2-bit ripple 10 (2 × 5); the n-bit ripple 5n — the dashed bar, the extrapolation. Count gates the way the engine counts; 8.3 asks the reverse question — same function, fewer gates.',
      svg: dm802F7(
        'The gate-count census: every circuit of the lesson counted, from the inverter\u2019s 1 gate to the n-bit ripple\u2019s 5n',
        'Eight rows, each a circuit with its census drawn as a horizontal bar: NOT 1 gate; the half adder 2 (1 XOR + 1 AND); XOR from NAND 4; the 2-to-1 multiplexer 4 (1 NOT + 2 AND + 1 OR); the full adder 5 (2 XOR + 2 AND + 1 OR); the half adder from NAND 6; the 2-bit ripple 10 (2 × 5); the n-bit ripple 5n — a dashed bar. A strip notes that 8.3 asks the reverse question: same function, fewer gates.',
      ),
    },
    {
      kind: 'para',
      text: 'The census table prices the chapter so far, and the reading is the point: every circuit in this lesson — the atoms AND, OR, NOT, the fused pair, the adders, the switch — decomposes into the six-gate census, counted, with the n-bit ripple\u2019s 5n the first formula that grows. The next question writes itself, and lesson 8.3 owns it: same function, fewer gates? — the Karnaugh map\u2019s whole business, minimization priced in literals and terms. But before that door, one more climb: the ladder. The blocks of this lesson are not the machine\u2019s top floor — they are its SECOND floor, and the floors above them belong to the subject the positioning contract names: Computer Organization.',
    },
    {
      kind: 'figure',
      caption: 'The abstraction ladder: transistors (the physical law, Bell Labs 1947) → gates (the six-gate census, this lesson) → cells (the full adder\u2019s 5 gates, the mux\u2019s 4) → datapaths (the ALU — the adder is its atom) → processors (the whole machine). Each rung hides the one below: the adder user never counts five gates, the programmer never counts transistors. Computer Organization owns the upper rungs — named, never re-taught.',
      svg: dm802F8(
        'The abstraction ladder: transistors, gates, cells, datapaths, processors — each rung hides the one below',
        'Five rising steps. Transistors — the physical law, voltage bands as 0 and 1, Bell Labs 1947. Gates — the six-gate census, this lesson. Cells — the full adder\u2019s 5 gates and the multiplexer\u2019s 4, this lesson. Datapaths — the ALU, the adder as its atom, Computer Organization. Processors — the whole machine, Computer Organization\u2019s ladder. Arrows climb from left to right; a strip names the ownership.',
      ),
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'TRANSISTORS — the physical law: voltage bands as 0 and 1 (Bell Labs, 1947).',
        'GATES — the six-gate census: this lesson\u2019s ground, engine-verified on every full input table.',
        'CELLS — the full adder (5 gates) and the multiplexer (4): the combinational blocks this lesson builds and counts.',
        'DATAPATHS — the ALU and its steering: the adder is its atom; Computer Organization owns the architecture.',
        'PROCESSORS — the whole machine at the ladder\u2019s top: Computer Organization\u2019s ground, named and never re-taught.',
      ],
    },
    {
      kind: 'para',
      text: 'Stand on the ladder\u2019s second rung and look down, then up. Down: transistors as the physical law, Shannon\u2019s bridge from Boole\u2019s algebra, the six-gate census — this lesson\u2019s own ground, engine-verified row by row. Up: cells into datapaths — the full adder chained into the ALU\u2019s adder, the multiplexer steering its operands, the decoder commanding its registers — and datapaths into processors: the instruction set, the pipeline, the whole machine. That upper ladder is Computer Organization\u2019s ground, named three times in this lesson and never once re-taught. The contract this chapter signed reads: the algebra is 8.1\u2019s, the gates and blocks are this lesson\u2019s, the minimization is 8.3\u2019s, the hardware depth is Digital Logic Design\u2019s, the machine is Computer Organization\u2019s — and every floor is honest about the one below it.',
    },
    /* -------------------------------------------------------------- */
    /* 6. THE EXAM SHAPE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape' },
    {
      kind: 'para',
      text: 'Digital logic is a heavyweight on the GATE CS register — few families sell more marks per minute of preparation, because the questions reduce to censuses this lesson has already pinned, stated in boxes, and verified on the full input table. The three favourite costumes, in order of frequency: gate-table reading (a gate named from its table, or a table predicted from its name); the adder outputs on given inputs (the half adder\u2019s register, the full adder\u2019s crown row, the ripple\u2019s escape carry); and the NAND-construction item (NOT, AND, OR from the universal gate, with the gate counts 1, 2, 3). Every one of the three is answered by a box above; every distractor is imported from the wrong register — the AND table offered where the NAND\u2019s was asked, the OR gate priced where the half adder has none, an overflow claimed where the escape carry was the answer. The callout prices all three costumes with numbers already pinned; the exercise ladder drills them at levels four and five.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) GATE-TABLE READING. Read a two-input gate on the rows 00, 01, 10, 11: 0, 0, 0, 1 is AND; 0, 1, 1, 1 is OR; 1, 1, 1, 0 is NAND — the universal gate; 1, 0, 0, 0 is NOR — the other universal; 0, 1, 1, 0 is XOR — the inequality detector. The distractors swap the complement pair — 0, 0, 0, 1 (AND) offered against 1, 1, 1, 0 (NAND) — or dress an implication table (1, 0, 1, 1) as a gate: no gate of the six reads it. (2) ADDER OUTPUTS ON GIVEN INPUTS. The half adder on 1, 1: sum 0, carry 1 — 1+1 = 10. The full adder on 1, 1, 1: sum 1, carry-out 1 — 1+1+1 = 11, the crown row of the eight-row audit, settled in one line by full(x, y, cin) = ((x+y+cin) mod 2, (x+y+cin) div 2). The ripple: 11 + 1 = 100 — three plus one is four — with distractors offering 11 (no ripple taken), 110 (the carry copied into the sum) and 1000 (the chain one hop too long). (3) THE NAND-CONSTRUCTION ITEM. NOT from x NAND x — 1 gate, idempotence; AND from (x NAND y) NAND (x NAND y) — 2 gates, involution; OR from (x NAND x) NAND (y NAND y) — 3 gates, De Morgan in silicon. The distractors miscount (OR at 2 — the AND\u2019s price) or misapply ((x NAND y) NAND (x NAND y) offered as OR — it is AND). Check the law, plug the register, and every distractor dies on contact.',
    },
    {
      kind: 'para',
      text: 'Name the chapter arc, because the exam\u2019s last question is always the placement question — which lesson owns which machine. Lesson 8.1 owns the algebra: the laws, the duality, the disjunctive normal form. This lesson, 8.2, owns the gates and the combinational blocks: the six-gate census, the half and full adders, the ripple carry, NAND completeness, the multiplexer — with the timing and the sequential world named as Digital Logic Design\u2019s and the ladder above named as Computer Organization\u2019s. Lesson 8.3 owns the minimization: fewer gates, same function — the Karnaugh map\u2019s whole business, the consensus theorem and the majority function\u2019s minimal DNF — the reverse question of this lesson\u2019s gate-count census, and the last door of the chapter. The chapter\u2019s contract with the library stands: Mathematical Logic owns the propositional proof theory, Set Theory the powerset algebra, Digital Logic Design the hardware depth, Computer Organization the machine above — all named, none re-taught. This lesson is the bridge: the algebra drawn as silicon.',
    },
    /* -------------------------------------------------------------- */
    /* quiz — 5 × 5 on the pinned key [0, 1, 3, 3, 2]                   */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Quiz — the silicon census',
      items: [
        {
          q: 'The NAND gate\u2019s full input table, read on the rows 00, 01, 10, 11 — what does it say, and what is the gate called?',
          options: [
            '1, 1, 1, 0 — one on every row except 1 AND 1: the AND table with the answer flipped, the universal gate',
            '0, 0, 0, 1 — one only when both inputs are 1: the Boolean product',
            '1, 0, 1, 1 — zero only on the 01 row: an implication reading',
            '0, 1, 0, 1 — half the rows: the second input\u2019s own table',
            '1, 1, 0, 1 — zero only on the 10 row: the reversed implication',
          ],
          answer: 0,
          explain: 'The engine pinned the NAND census: 0,0 → 1; 0,1 → 1; 1,0 → 1; 1,1 → 0 — one everywhere except the 1 AND 1 row, so option (a). Option (b) is the AND table itself — the complement pair the exam register loves to swap. Option (c) reads 1, 0, 1, 1 — that is the implication table (y implies x), and no gate of the six carries it. Option (d) is the table of y alone — a wire, not a gate. Option (e) is the reversed implication, equally gateless. The universal gate\u2019s census is 1, 1, 1, 0, and its universality is the theorem of section four.',
        },
        {
          q: 'The half adder receives x = 1 and y = 1. What does it emit, and why?',
          options: [
            'sum 1, carry 0 — the OR reading: at least one input is 1',
            'sum 0, carry 1 — the XOR sees equality and answers 0, the AND sees two ones and answers 1: 1+1 = 10',
            'sum 1, carry 1 — both gates fire on two ones',
            'sum 0, carry 0 — both gates read the equality',
            'It cannot add 1+1 — the two-bit answer overflows the half adder, which is why the full adder exists',
          ],
          answer: 1,
          explain: 'The four-row register pins the row: 1+1 = sum 0 carry 1 — the register 10, two in binary — so option (b). Option (a) prices the OR gate, and the half adder owns no OR gate: its census is exactly one XOR and one AND. Option (c) has the AND right but the XOR wrong — the XOR\u2019s census says 1, 1 gives 0, the equality reading. Option (d) reads the NOR table where the AND belongs. Option (e) is the conceptual trap: there is no overflow — the carry bit IS the answer\u2019s second bit, 10 in positional notation; what the half adder cannot accept is a carry-IN, a different gap the full adder fills.',
        },
        {
          q: 'A full adder receives x = 1, y = 1, cin = 1. Its outputs, and the register they write?',
          options: [
            'sum 0, carry-out 1 — the register 01, two',
            'sum 1, carry-out 0 — the register 10, one carried nowhere',
            'sum 0, carry-out 0 — the register 00, three ones cancelling',
            'sum 1, carry-out 1 — the register 11: 1+1+1 = 11 in binary, three, the crown row of the eight-row audit',
            'Cannot be computed — the full adder takes two data inputs and a carry, not three ones',
          ],
          answer: 3,
          explain: 'The audit formula settles it: (1+1+1) mod 2 = 1 and (1+1+1) div 2 = 1 — sum 1, carry-out 1, the register 11, three in binary, option (d). Option (a) writes 01 — the 110 row\u2019s answer, total 2. Option (b) writes 10 — the 100 row\u2019s answer, total 1. Option (c) writes 00 — the 000 row; three ones do not cancel, they carry: the sum is the parity, and three ones have odd parity. Option (e) misunderstands the census — cin is a full input like the others, and the eight-row audit covers all eight triples, 111 included.',
        },
        {
          q: 'The two-bit ripple-carry register computes 11 + 1. What is the answer, and what did the carry do?',
          options: [
            '11 — adding one to the low bit changes nothing',
            '1000 — the carry runs one position too far, into a fourth column',
            '110 — the carried 1 is copied into the sum as well',
            '100 — three plus one is four: column 0 gives 1+1+0 = 2, column 1 gives 1+0+1 = 2, and the escape carry becomes the third bit',
            'The answer is lost — the two-bit register overflows and the ripple emits nothing',
          ],
          answer: 3,
          explain: 'Walk it as the figure walks it: column 0 receives 1+1+0 = 2, emitting sum 0 and carry 1; column 1 receives 1+0+1 = 2, emitting sum 0 and carry 1; the final carry has no column left, so it becomes the answer\u2019s third bit — the register 100, four in binary, option (d). Option (a) forgets the ripple: 11 is three, and three plus one is four. Option (b) invents a fourth column — the chain owns two full adders, so the carry escapes exactly one position past the register, not two. Option (c) confuses the carry with the sum — the escape bit lands in c2, not in s1. Option (d) is the overflow trap: nothing is lost — the escape carry IS the new bit, and the answer register simply grows to three bits, as 100 records.',
        },
        {
          q: 'Build NOT x from NAND gates alone. Which construction works, and why?',
          options: [
            'Feed x and 0 to the two inputs — x NAND 0, the constant answer',
            'Leave one input unconnected — a floating input reads as its complement',
            'Tie both inputs to the same x — x NAND x = NOT(x AND x) = NOT x by the idempotent law, one gate, engine-verified on 0 and 1',
            'Take (x NAND y) NAND (x NAND y) — the double-NAND pattern',
            'It cannot be done with one gate — the minimum NAND inverter needs two gates in series',
          ],
          answer: 2,
          explain: 'The pinned construction: x NAND x = NOT(x AND x), and the idempotent law x AND x = x collapses the inner AND, leaving NOT x — 0 NAND 0 = 1 and 1 NAND 1 = 0, the NOT census exactly, option (c). Option (a) computes the constant 1: x AND 0 = 0 by domination, so x NAND 0 = 1 on every input — the one-gate always-true, not the inverter. Option (b) is hardware dishonesty — the algebra has no floating values; every input is 0 or 1. Option (d) names the AND construction — (x NAND y) NAND (x NAND y) = x AND y, which needs a second variable and computes the product, not the complement. Option (e) misprices the census — one gate suffices, as Figure F5\u2019s row (a) and its verification table show.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The gate census',
      latex: '\begin{array}{c|cccc|cc} & 00 & 01 & 10 & 11 & 0 & 1 \\\hline x \cdot y & 0 & 0 & 0 & 1 & & \\ x + y & 0 & 1 & 1 & 1 & & \\ x \oplus y & 0 & 1 & 1 & 0 & & \\ \overline{x \cdot y} & 1 & 1 & 1 & 0 & & \\ \overline{x + y} & 1 & 0 & 0 & 0 & & \\ & & & & & \bar{x} : 1, 0 & \end{array}',
      note: 'The six gates on their full input tables: AND (1 only on 1, 1), OR (0 only on 0, 0), XOR (the inequality detector — 1 exactly when the inputs differ), NAND (0 only on 1, 1 — the universal gate), NOR (1 only on 0, 0 — the other universal), NOT (the complement). Every truth table the chapter ever needs is one of these six or a wiring of them.',
    },
    {
      kind: 'formula',
      name: 'The half adder',
      latex: '\text{sum} = x \oplus y, \qquad \text{carry} = x \cdot y',
      note: 'Two gates, four rows: 0 + 0 = 00, 0 + 1 and 1 + 0 = sum 1 carry 0, 1 + 1 = sum 0 carry 1 — binary addition of one bit in hardware. The XOR carries the low bit (1 exactly when the inputs differ), the AND the high bit (1 exactly when both are 1) — the positional split of 2x + y into (x AND y) with weight 2 and (x XOR y) with weight 1.',
    },
    {
      kind: 'formula',
      name: 'The full adder',
      latex: 's = x \oplus y \oplus c_{\text{in}}, \qquad c_{\text{out}} = x \cdot y + c_{\text{in}} \cdot (x \oplus y)',
      note: 'Five gates (two XOR, two AND, one OR — two half adders plus an OR): the eight-row arithmetic audit runs full(x, y, cin) = ((x + y + cin) % 2, (x + y + cin) // 2) — the sum is the parity of the three bits, the carry is the majority of them; 1 + 1 + 1 = 11 (three in binary) is the flagship row.',
    },
    {
      kind: 'formula',
      name: 'The NAND-completeness trio',
      latex: "\bar{x} = x \;\text{NAND}\; x, \qquad x \cdot y = (x \;\text{NAND}\; y) \;\text{NAND}\; (x \;\text{NAND}\; y), \qquad x + y = (x \;\text{NAND}\; x) \;\text{NAND}\; (y \;\text{NAND}\; y)",
      note: 'Every gate is NAND-buildable: NOT from the self-NAND, AND from the double NAND, OR from the two self-NANDs — the third construction IS De Morgan in silicon (x + y = (x\u2019y\u2019)\u2019). Engine-verified on every input pair; this is why fabs build one gate type and wire it into everything.',
    },
    {
      kind: 'formula',
      name: 'The multiplexer',
      latex: '\text{out} = s \cdot x + \bar{s} \cdot y',
      note: 'The 2-to-1 data switch: the selector bit s routes x when 1 and y when 0 — engine-verified: out equals x exactly when s = 1 and y exactly when s = 0. The building block of data paths; its dual, the decoder, routes one input to one of many outputs. Stacked muxes build any routing network.',
    },
    {
      kind: 'formula',
      name: 'The ripple-carry census',
      latex: 'n\text{-bit adder}: \; n \text{ full adders}, \; \text{carry walks the chain}, \qquad 11 + 1 = 100',
      note: 'Chain full adders position by position and the carry ripples: the pinned two-bit register 11 + 1 runs 1 + 1 = 10 at position 0 (sum 0, carry 1), then 1 + 0 + 1 = 10 at position 1 (sum 0, carry 1) — output 100, three plus one is four. The cost: the longest carry chain sets the delay; the lookahead fix is Computer Organization\u2019s ground (named, not re-taught).',
    },
    {
      kind: 'terms',
      items: [
        { term: 'logic gate', def: 'A physical device computing a Boolean function of its inputs: AND, OR, NOT, XOR, NAND, NOR — the six-gate census of this lesson, each with its two-to-four-row input table. The gate is where the algebra meets silicon: the Boolean operations of 8.1 drawn as circuit symbols.' },
        { term: 'XOR (exclusive OR)', def: 'The inequality detector: 1 exactly when the inputs differ — 0,1 and 1,0 give 1; 1,1 gives 0. The sum bit of both adders lives in XOR; the parity census (x XOR y XOR cin has odd weight exactly when the three-bit sum is odd) is the full adder\u2019s low bit.' },
        { term: 'NAND', def: 'NOT-AND: 0 only on the input pair 1, 1. The universal gate — NOT, AND and OR are all NAND-buildable (the trio of this lesson), so any Boolean function, however deep, is a NAND network. The transistor economics of fabrication make NAND the workhorse of real chips; NOR is the mirror-universal gate.' },
        { term: 'half adder', def: 'Two gates computing the two-bit sum of two bits: sum = x XOR y (the low position), carry = x AND y (the high position). Four rows: 0 + 0 = 00, 0 + 1 and 1 + 0 = 01, 1 + 1 = 10 — one-bit binary addition in hardware.' },
        { term: 'full adder', def: 'Five gates (two half adders plus an OR) adding three bits: x, y and the incoming carry. The eight-row audit reads it as binary arithmetic: sum = (x + y + cin) mod 2, carry-out = the majority of the three bits — 1 + 1 + 1 = 11 is the flagship row. The atom of every multi-bit adder.' },
        { term: 'ripple carry', def: 'The n-bit adder built by chaining full adders, each position feeding its carry to the next: the pinned register 11 + 1 = 100 (a two-bit ripple). The honest cost: the answer is not final until the carry has walked the whole chain — the delay that carry-lookahead design (Computer Organization\u2019s ground) attacks.' },
        { term: 'combinational circuit', def: 'A circuit whose outputs are functions of the inputs ALONE — no memory, no time: the gates of this lesson and every wiring of them. The sequential world (flip-flops, clocks, state) is the boundary this chapter refuses to cross — Digital Logic Design owns it, cross-referenced by name.' },
        { term: 'multiplexer', def: 'The 2-to-1 data switch: out = (s AND x) OR (NOT s AND y) — the selector s routes one of two inputs to the output, engine-verified on all eight input triples. Stacked selectors build arbitrary routing; the decoder is the dual (one input to one of many outputs).' },
        { term: 'the universal gate', def: 'A gate from which every other gate is constructible: NAND (and its mirror NOR) — the three constructions NOT from the self-NAND, AND from the double NAND, OR from the paired self-NANDs are each engine-verified. Universality is why fabrication standardizes on one gate and wires depth into breadth.' },
        { term: 'gate count', def: 'The census of gates a wiring uses: the half adder 2 (one XOR, one AND), the full adder 5 (two XOR, two AND, one OR), the XOR-from-NAND 4 — the cost metric combinational design minimizes, and the quantity 8.3\u2019s Karnaugh machinery reduces by collapsing literals into fewer gates.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — the 15-question pinned ladder                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Circuit Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Write the full input table for each of the six gates of the census (AND, OR, NOT, XOR, NAND, NOR) on the two inputs x and y — the four rows 00, 01, 10, 11 each — and read which single input pair distinguishes AND from NAND and OR from NOR.',
            solution: [
              'Lay the four input rows: (x, y) = (0, 0), (0, 1), (1, 0), (1, 1).',
              'Fill the gates: AND reads 0, 0, 0, 1; NAND 1, 1, 1, 0 — the mirror pair; OR reads 0, 1, 1, 1; NOR 1, 0, 0, 0 — the mirror pair; XOR 0, 1, 1, 0; NOT applies to a single input: 0 to 1, 1 to 0.',
              'Spot the distinguisher: AND and NAND differ exactly on (1, 1) — 1 versus 0; OR and NOR differ exactly on (0, 0) — 0 versus 1.',
              'Read the census: the mirror pairs are complements of each other (NAND = NOT AND, NOR = NOT OR), and XOR is the inequality detector between the two mirror worlds.',
            ],
            answer: 'AND: 0, 0, 0, 1; NAND: 1, 1, 1, 0; OR: 0, 1, 1, 1; NOR: 1, 0, 0, 0; XOR: 0, 1, 1, 0; NOT: 0 to 1, 1 to 0 — AND vs NAND differ only on (1, 1), OR vs NOR only on (0, 0).',
          },
          {
            q: 'The half adder on the four input pairs: give sum and carry for (0, 0), (0, 1), (1, 0), (1, 1), and read the result as a two-bit binary number each time.',
            solution: [
              'Recall the wiring: sum = x XOR y, carry = x AND y — two gates.',
              'Run (0, 0): sum 0, carry 0 — the two-bit reading 00, which is 0 + 0 = 0.',
              'Run (0, 1) and (1, 0): sum 1, carry 0 — the reading 01; one plus zero is one, both orders.',
              'Run (1, 1): sum 0, carry 1 — the reading 10, two in binary: the AND gate fires the carry that the XOR\u2019s 0 refuses to hide.',
            ],
            answer: '00 -> 00, 01 -> 01, 10 -> 01, 11 -> 10: the half adder computes two-bit binary addition of single bits — sum = XOR, carry = AND, the four-row register audited.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Verify the full adder on the flagship row x = 1, y = 1, cin = 1 by tracing every intermediate value (s1, c1, then s, c2, then the final OR), and read the answer in binary.',
            solution: [
              'First half adder on x = 1, y = 1: s1 = 1 XOR 1 = 0; c1 = 1 AND 1 = 1.',
              'Second half adder on s1 = 0, cin = 1: s = 0 XOR 1 = 1; c2 = 0 AND 1 = 0.',
              'The carry OR: cout = c1 OR c2 = 1 OR 0 = 1.',
              'Read the answer: sum 1, carry-out 1 — the pair 11, which is three in binary: 1 + 1 + 1 = 3 = 11, the flagship row.',
              'Audit with the engine\u2019s arithmetic law: (1 + 1 + 1) % 2 = 1 and (1 + 1 + 1) // 2 = 1 — the mod and the floor split the three bits into position and carry.',
            ],
            answer: 's1 = 0, c1 = 1; s = 1, c2 = 0; cout = 1 — sum 1, carry 1: the pair 11 = three, 1 + 1 + 1 in binary, the eight-row audit\u2019s flagship.',
          },
          {
            q: 'Build NOT from NAND, AND from NAND, and OR from NAND (the completeness trio), then verify each construction on all inputs.',
            solution: [
              'NOT: x NAND x — for x = 1 the pair is (1, 1), NAND gives 0; for x = 0 the pair is (0, 0), NAND gives 1: the complement, verified.',
              'AND: (x NAND y) NAND (x NAND y) — the inner NAND gives the complement of AND, the outer self-NAND complements again: verified on all four pairs, e.g. (1, 1): inner 0, outer 1.',
              'OR: (x NAND x) NAND (y NAND y) — the two self-NANDs complement x and y, the outer NAND complements the AND of the complements: by De Morgan, (x\u2019y\u2019)\u2019 = x + y, verified on all four pairs, e.g. (0, 0): inner 1 and 1, outer NAND(1, 1) = 0.',
              'Conclude: every Boolean function — a wiring of AND, OR, NOT by 8.1 — is therefore a wiring of NANDs alone: the universal gate, engine-verified trio by trio.',
            ],
            answer: 'NOT = x NAND x; AND = double NAND; OR = (x NAND x) NAND (y NAND y) — all three engine-verified on every input pair; NAND alone suffices for every Boolean function.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'THE FULL ADDER, EVERY GATE TRACED. Trace the full adder on x = 1, y = 1, cin = 1 gate by gate — both half adders and the closing OR — and audit the answer against the binary sum of three.',
            solution: [
              'Pin the inputs: x = 1, y = 1, cin = 1 — the flagship row.',
              'HALF ADDER 1 on (x, y) = (1, 1): s1 = 1 XOR 1 = 0, c1 = 1 AND 1 = 1 — the first two gates fire.',
              'HALF ADDER 2 on (s1, cin) = (0, 1): s = 0 XOR 1 = 1, c2 = 0 AND 1 = 0 — the next two gates.',
              'The closing OR gate: cout = c1 OR c2 = 1 OR 0 = 1 — the fifth gate.',
              'Audit: the outputs (sum, cout) = (1, 1) — the reading 11 = three = 1 + 1 + 1; every gate\u2019s value on the figure matches this walk, and the arithmetic law (3 % 2, 3 // 2) = (1, 1) confirms.',
            ],
            answer: 's1 = 0, c1 = 1; s = 1, c2 = 0; cout = 1 — the five-gate trace ends at (sum, carry) = (1, 1) = 11 in binary, three audited as 1 + 1 + 1.',
            figures: [
              {
                caption: 'The full adder on x = 1, y = 1, cin = 1 with every gate traced: half adder 1 emits s1 = 0, c1 = 1; half adder 2 emits s = 1, c2 = 0; the closing OR emits cout = 1 — the reading 11, three in binary.',
                svg: dm802S1(),
              },
            ],
          },
          {
            q: 'XOR FROM FOUR NANDS. Trace the four-NAND construction of XOR on x = 0, y = 1 (each intermediate labelled t, u, v) and verify the output equals 1 — the inequality detector, built entirely from the universal gate.',
            solution: [
              'Fix the construction: t = x NAND y; u = x NAND t; v = y NAND t; out = u NAND v.',
              'Run x = 0, y = 1: t = NAND(0, 1) = 1.',
              'Then u = NAND(x, t) = NAND(0, 1) = 1; v = NAND(y, t) = NAND(1, 1) = 0.',
              'Close: out = NAND(u, v) = NAND(1, 0) = 1 — and XOR(0, 1) = 1: the construction verified on this row.',
              'Audit the other three rows by the same walk: (0, 0) gives t = 1, u = 1, v = 1, out = 0; (1, 0) mirrors the traced row to 1; (1, 1) gives t = 0, u = 1, v = 1, out = 0 — the XOR table entire, four NAND gates each.',
            ],
            answer: 'On (0, 1): t = 1, u = 1, v = 0, out = NAND(1, 0) = 1 = XOR(0, 1) — verified; the other three rows audit the same way, the whole XOR table built from four NANDs.',
            figures: [
              {
                caption: 'XOR from four NAND gates traced on x = 0, y = 1: t = x NAND y = 1, u = x NAND t = 1, v = y NAND t = 0, out = u NAND v = 1 — the inequality detector built entirely from the universal gate.',
                svg: dm802S2(),
              },
            ],
          },
          {
            q: 'THE TWO-BIT RIPPLE ON 01 + 1. Walk the two-position ripple carry adder computing 01 + 1 (a one plus a one at position 0, a zero at position 1): trace the position-0 full adder, the carry into position 1, and the final three-bit answer.',
            solution: [
              'Position 0: a0 = 1, b0 = 1, c0 = 0 — the full adder gives s0 = 1 XOR 1 XOR 0 = 0, c1 = 1 (since 1 AND 1 = 1); the row reads 1 + 1 + 0 = 2 = 10.',
              'The carry ripples: c1 = 1 feeds position 1.',
              'Position 1: a1 = 0, b1 = 0, cin = 1 — s1 = 0 XOR 0 XOR 1 = 1, c2 = 0 AND 0 OR 1 AND (0 XOR 0)... audit: (0 + 0 + 1) = 1, so s1 = 1, c2 = 0.',
              'Read the answer: c2 s1 s0 = 010 — and 01 + 1 = 1 + 1 = 2 = 010 in binary, the two-bit ripple audited.',
              'Contrast the pinned register: 11 + 1 = 100 needs the carry to ripple TWICE — one more position, one more gate-delay: the ripple\u2019s honest cost.',
            ],
            answer: 'Position 0: 1 + 1 + 0 = 10 (s0 = 0, carry 1); position 1: 0 + 0 + 1 = 01 (s1 = 1, carry 0) — the answer 010 = two, and the ripple carried once; the 11 + 1 = 100 register ripples twice.',
            figures: [
              {
                caption: 'The two-bit ripple on 01 + 1: position 0 computes 1 + 1 + 0 = 10 (sum 0, carry 1), the carry ripples into position 1, which computes 0 + 0 + 1 = 01 — the final answer 010, two in binary, the carry walked once.',
                svg: dm802S3(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'GATE-style. A full adder receives x = 1, y = 0, cin = 1. Without drawing, give sum and carry-out, and justify each from the formulas.',
            solution: [
              'Compute the sum: s = x XOR y XOR cin = 1 XOR 0 XOR 1 — the parity of three bits with two 1s: 0.',
              'Compute the carry: cout = (x AND y) OR (cin AND (x XOR y)) = (1 AND 0) OR (1 AND (1 XOR 0)) = 0 OR (1 AND 1) = 1.',
              'Audit arithmetically: 1 + 0 + 1 = 2 — (2 % 2, 2 // 2) = (0, 1): sum 0, carry 1.',
              'Read: the outputs (0, 1) — the reading 10, two in binary, and every route (formulas, audit) agrees.',
            ],
            answer: 'sum = 0 (the parity of 1, 0, 1), carry-out = 1 ((x AND y) = 0 but cin AND (x XOR y) = 1): the pair 10 = two, audited as (1 + 0 + 1) % 2 and // 2.',
          },
          {
            q: 'GATE-style. A circuit builder has ONLY NAND gates. Give the NAND-only wiring of OR and of NOT (with intermediate signals named), and count the NANDs each requires.',
            solution: [
              'NOT from NAND: join the inputs — x NAND x; ONE gate per complement.',
              'OR from NAND: complement each input separately (x NAND x, y NAND y — two gates), then NAND the results: (x NAND x) NAND (y NAND y) — one more gate; THREE gates total.',
              'Justify from De Morgan: (x\u2019 \u22c5 y\u2019)\u2019 = x + y — the wiring IS the law in silicon.',
              'Verify on (0, 0): inner 1, 1; outer NAND(1, 1) = 0 = OR(0, 0); on (1, 0): inner 0, 1; outer NAND(0, 1) = 1 — the table holds.',
            ],
            answer: 'NOT = x NAND x (one gate); OR = (x NAND x) NAND (y NAND y) (three gates) — De Morgan wired, verified on all four input pairs.',
          },
          {
            q: 'GATE-style. The 2-to-1 multiplexer: out = (s AND x) OR (NOT s AND y). Give the output on all eight input triples (s, x, y), and confirm the switch reads: out = x when s = 1, out = y when s = 0.',
            solution: [
              'Fix the wiring: the selector s gates x, its complement gates y, an OR merges the rails.',
              'Run s = 1: the rail (s AND x) carries x, the rail (NOT s AND y) = (0 AND y) = 0 — out = x, for both x = 0 and x = 1 (four of the eight rows: 100 -> 0, 101 -> 1).',
              'Run s = 0: the x-rail dies, the y-rail carries y — out = y, for both values of y (the rows 000 -> 0, 001 -> 1, 010 -> 0, 011 -> 1).',
              'Read the census: out = x on rows with s = 1, out = y on rows with s = 0 — the data switch verified on all eight triples, exactly the engine\u2019s audit.',
            ],
            answer: 'out = x when s = 1 (rows 100, 101 give 0, 1) and out = y when s = 0 (rows 000, 001, 010, 011 give 0, 1, 0, 1) — the switch verified on all eight input triples.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Prove the full adder\u2019s two formulas correct by the eight-row audit AND by the algebra: sum = x XOR y XOR cin is the parity of the three bits, carry-out is the majority — show the majority reading of xy + cin(x XOR y).',
            solution: [
              'Lay the audit: for each of the eight (x, y, cin) rows, (sum, cout) = ((x + y + cin) % 2, (x + y + cin) // 2) — the engine\u2019s arithmetic law, verified row by row.',
              'Read the sum as parity: x XOR y XOR cin = 1 exactly when an odd number of the three bits is 1 — which is exactly when x + y + cin is odd, the % 2.',
              'Read the carry as majority: cout = xy + cin(x XOR y) — the term xy fires when x and y both carry 1; the term cin(x XOR y) fires when cin is 1 and exactly one of x, y joins it: two 1s among the three in either case — the majority.',
              'Close the algebra: two 1s among three bits is exactly x + y + cin \u2265 2, which is exactly the // 2 floor being 1 — the parity-plus-majority pair IS the mod-and-floor audit.',
            ],
            answer: 'Sum = parity of the three bits (the % 2), carry-out = majority of the three bits (the // 2): the term xy fires on two 1s from x, y; the term cin(x XOR y) on two 1s including cin — together exactly the rows with x + y + cin \u2265 2, the eight-row audit algebraized.',
          },
          {
            q: 'Design a two-bit ripple adder for a1 a0 + b1 b0 + nothing (no carry in), give the gate census (full adders and their five gates), and run it on 11 + 11 = 110 — the flagship two-bit addition.',
            solution: [
              'Fix the shape: position 0 a full adder on (a0, b0, 0) — cin = 0; position 1 a full adder on (a1, b1, c1); the outputs s0, s1, c2 read c2 s1 s0.',
              'Count: two full adders, each 2 XOR + 2 AND + 1 OR — 10 gates total for the two-bit sum (a half adder could replace the position-0 adder since cin = 0, saving 3 gates: the honest optimization).',
              'Run 11 + 11: position 0 computes 1 + 1 + 0 = 10: s0 = 0, c1 = 1.',
              'Position 1 computes 1 + 1 + 1 = 11: s1 = 1, c2 = 1 — the carry rippled once.',
              'Read the answer: c2 s1 s0 = 110 — and three plus three is six = 110 in binary: the ripple audited on its widest register.',
            ],
            answer: 'Two full adders (10 gates; a half adder at position 0 saves 3); 11 + 11 runs position 0 to 10 (s0 = 0, c1 = 1) and position 1 to 11 (s1 = 1, c2 = 1) — the answer 110 = six, the ripple audited.',
          },
          {
            q: 'The abstraction ladder, priced: a two-input gate is 2 to 6 transistors; a full adder is 5 gates; an ALU is thousands of adders and muxes; a CPU is billions of transistors — write the honest ladder paragraph the chapter\u2019s census claims, naming which layer this lesson owns and which layers the CS shelf owns.',
            solution: [
              'Fix the base: the NAND gate, a handful of transistors — physics, owned by nobody in this library (the device-level ground is electrical engineering\u2019s).',
              'This lesson owns the wiring laws of the first two rungs: gates into adders and muxes — the combinational layer, 8.1\u2019s algebra running in silicon.',
              'Computer Organization owns the datapath rung: adders into ALUs, muxes into register files, the ripple\u2019s lookahead repair.',
              'Digital Logic Design owns the boundary rung: where combinational meets sequential — flip-flops, clocks, the state that this chapter refuses to cross into.',
              'The honest census: this lesson\u2019s five-gate full adder is the atom the whole ladder stands on — every CPU addition, however wide, is this lesson\u2019s machine chained.',
            ],
            answer: 'The ladder: transistors (device physics) to gates (this lesson\u2019s census) to adders and muxes (this lesson\u2019s wirings) to ALUs and datapaths (Computer Organization) to CPUs — with the sequential boundary (flip-flops, clocks) owned by Digital Logic Design; the full adder is the atom the ladder stands on.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'RESEARCH. Prove the full adder\u2019s correctness formally: sum = x XOR y XOR cin and carry-out = (x AND y) OR (cin AND (x XOR y)) satisfy, on every input triple, (2 cout + s) = x + y + cin — by the eight-row audit AND by an algebraic argument on the bit cases.',
            solution: [
              'Set up the claim: the outputs reconstitute the integer sum — 2cout + s = x + y + cin over all eight rows.',
              'Run the audit: for each triple, s = (x + y + cin) % 2 by the parity reading of the double XOR; cout = (x + y + cin) // 2 by the majority reading; so 2cout + s = 2((x + y + cin) // 2) + ((x + y + cin) % 2) = x + y + cin — the divmod identity, row by row.',
              'Algebraize, case by case on the count of 1s: with zero 1s, s = 0, cout = 0 (all ANDs dead); with one 1, exactly one XOR-live path, s = 1, cout = 0; with two 1s, the parity dies (s = 0) and either xy or cin(x XOR y) fires (cout = 1); with three 1s, the parity lives (s = 1) and both carry terms fire (cout = 1) — the four counts give 0, 1, 2, 3 exactly.',
              'Conclude: the eight-row audit and the four-case algebra prove the same identity — the adder is binary addition, both by exhaustion and by structure.',
            ],
            answer: '2cout + s = x + y + cin on every triple: the parity/majority split of the outputs IS the divmod of the count of 1s — audited row by row and algebraized by the four cases (zero, one, two, three 1s), both proofs landing on the same identity.',
          },
          {
            q: 'RESEARCH. Prove NAND completeness formally: every Boolean function f(x1, ..., xn) is a NAND-wiring — the three constructions plus the DNF argument.',
            solution: [
              'Bank the three constructions: NOT x = x NAND x (the pair (x, x) is 11 exactly when x = 1, so the NAND reads 0 exactly then); AND: double NAND — the inner complements, the outer re-complements; OR: (x NAND x) NAND (y NAND y) — De Morgan\u2019s (x\u2019y\u2019)\u2019 = x + y in silicon, each verified on all four input pairs.',
              'Recall the DNF theorem: every Boolean function is a disjunction of minterms (8.1\u2019s canonical form) — each minterm is an AND of literals, the disjunction is a chain of ORs.',
              'Compile the DNF: each literal is a NOT (one NAND), each minterm is an AND of literals (the double-NAND construction per pair), the disjunction is a tree of ORs (the three-gate construction per pair) — every connective of the DNF has a NAND wiring.',
              'Conclude by composition: wirings compose (a NAND-wiring of NAND-wirings is a NAND-wiring), so the compiled circuit computes f using NAND gates only — completeness proved; the cost honestly noted: the DNF compilation is exponential in the worst case, which is why minimization (8.3) matters.',
            ],
            answer: 'NOT, AND, OR are each NAND-buildable (the engine-verified trio); every Boolean function owns a DNF over those three connectives; compiling the DNF term by term yields a NAND-wiring, and wirings compose — hence NAND alone computes every Boolean function, completeness proved (with the exponential DNF cost the honest footnote that motivates 8.3).',
          },
        ] },
      ],
    },
  ],
}
