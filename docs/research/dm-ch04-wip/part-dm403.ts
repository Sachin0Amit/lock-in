import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — green/teal family   */
/* on warm paper, the dm403 chapter-close hues per the master plan;    */
/* consts named dm403c / f403 — the cross-seat collision law)          */
/* ------------------------------------------------------------------ */
const dm403c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, the register
  teal: '#0d9488', // vivid teal — secondary structure, the machine
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, key pinned values
  orange: '#ea580c', // vivid orange — accent, roots, verdicts
  red: '#dc2626', // vivid red — warnings, the honest limits
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // amber-200 separators
  faint: '#5eead4', // teal-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f403 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm403 SVG helpers (plain text only — no carets, minus is U+2212;    */
/* the halo variant strokes white BEHIND the glyph via paint-order)    */
/* ------------------------------------------------------------------ */
const dm403Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm403c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f403}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm403Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm403c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f403}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm403c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm403Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm403c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm403Dot = (x: number, y: number, color = dm403c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm403Rect = (
  x: number, y: number, w: number, h: number, rx: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const dm403Badge = (
  x: number, y: number, s: string,
  fill = dm403c.panel, stroke = dm403c.teal, color = dm403c.tealInk, size = 10,
): string => {
  const w = s.length * size * 0.62 + 20
  return dm403Rect(x - w / 2, y - 12, w, 24, 6, fill, 1, stroke, 1.6) +
    dm403Txt(x, y + 4, s, size, color, 'middle', '700')
}

const dm403Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm403c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const hx = x2 - 9 * ux, hy = y2 - 9 * uy
  const p1x = x2 - 11 * ux + 4.5 * uy, p1y = y2 - 11 * uy - 4.5 * ux
  const p2x = x2 - 11 * ux - 4.5 * uy, p2y = y2 - 11 * uy + 4.5 * ux
  return dm403Line(x1, y1, hx, hy, color, w, dash) +
    `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>` +
    (both
      ? `<polygon points="${x1.toFixed(1)},${y1.toFixed(1)} ${(x1 + 11 * ux - 4.5 * uy).toFixed(1)},${(y1 + 11 * uy + 4.5 * ux).toFixed(1)} ${(x1 + 11 * ux + 4.5 * uy).toFixed(1)},${(y1 + 11 * uy - 4.5 * ux).toFixed(1)}" fill="${color}"/>`
      : '')
}

/** smooth path through points (Catmull-Rom as cubic Béziers) */
const dm403Smooth = (
  pts: Array<[number, number]>, color = dm403c.green, w = 2.6, dash = '',
): string => {
  if (pts.length < 2) return ''
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm403Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the method machine: the recurrence in, the closed  */
/* form out — characteristic, roots, constants in between, and the    */
/* feedback law (check the register) closing the loop                  */
/* ------------------------------------------------------------------ */
const dm403F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE METHOD MACHINE — RECURRENCE TO CLOSED FORM IN FIVE MOVES', 12.5, dm403c.ink, 'middle', '700'))
  const bx = [26, 170, 314, 458, 602]
  const bw = 118
  const heads = ['THE RECURRENCE', 'THE CHARACTERISTIC', 'THE ROOTS', 'THE CONSTANTS', 'THE CLOSED FORM']
  const headC = [dm403c.tealInk, dm403c.green, dm403c.amber, dm403c.orange, dm403c.red]
  const boxFill = [dm403c.panel, dm403c.panel, dm403c.white, dm403c.panel2, dm403c.panel2]
  const boxStroke = [dm403c.teal, dm403c.green, dm403c.amber, dm403c.orange, dm403c.red]
  for (let i = 0; i < 5; i++) {
    parts.push(dm403Rect(bx[i], 56, bw, 118, 9, boxFill[i], 0.95, boxStroke[i], 2.2))
    parts.push(dm403Txt(bx[i] + bw / 2, 80, heads[i], 10.5, headC[i], 'middle', '700'))
  }
  // box 1 — the recurrence and its anchors
  parts.push(dm403Txt(85, 108, 'aₙ = 5aₙ₋₁ − 6aₙ₋₂', 12, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(85, 132, 'a₀ = 1,  a₁ = 5', 12, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(85, 158, 'the rule, the anchors', 9.5, dm403c.mid, 'middle'))
  // box 2 — the characteristic
  parts.push(dm403Txt(229, 108, 'r² − 5r + 6 = 0', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(229, 132, 'try the pure power aₙ = rⁿ —', 9.5, dm403c.mid, 'middle'))
  parts.push(dm403Txt(229, 148, 'the one shape a linear rule', 9.5, dm403c.mid, 'middle'))
  parts.push(dm403Txt(229, 162, 'echoes unchanged', 9.5, dm403c.mid, 'middle'))
  // box 3 — the roots
  parts.push(dm403Txt(373, 106, '(r − 2)(r − 3) = 0', 11.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Line(317, 134, 429, 134, dm403c.mid, 2))
  parts.push(dm403Dot(350, 134, dm403c.orange, 5))
  parts.push(dm403Dot(396, 134, dm403c.orange, 5))
  parts.push(dm403Txt(350, 154, 'r = 2', 10, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(396, 154, 'r = 3', 10, dm403c.orange, 'middle', '700'))
  // box 4 — the constants
  parts.push(dm403Txt(517, 106, 'aₙ = A·2ⁿ + B·3ⁿ', 11.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(517, 128, 'A + B = 1, 2A + 3B = 5', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(517, 158, 'A = −2,  B = 3', 11.5, dm403c.orange, 'middle', '700'))
  // box 5 — the closed form
  parts.push(dm403Txt(661, 108, 'aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹', 12, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(661, 132, '1, 5, 19, 65, 211, 665', 10.5, dm403c.ink, 'middle'))
  parts.push(dm403Txt(661, 158, 'every station ✓', 10.5, dm403c.green, 'middle', '700'))
  // the four arrows + their move labels
  const moves = ['substitute rⁿ', 'factor', 'the census', 'fit the initials']
  for (let i = 0; i < 4; i++) {
    const gx = bx[i] + bw
    parts.push(dm403Arrow(gx + 3, 112, gx + 23, 112, dm403c.amber, 2.2))
    parts.push(dm403Halo(gx + 13, 44, moves[i], 9, dm403c.amber, 'middle', '700'))
  }
  // the feedback loop: check the register
  parts.push(dm403Line(661, 174, 661, 204, dm403c.teal, 2.2))
  parts.push(dm403Line(85, 204, 661, 204, dm403c.teal, 2.2))
  parts.push(dm403Arrow(85, 204, 85, 180, dm403c.teal, 2.2))
  parts.push(dm403Txt(380, 224, 'CHECK THE REGISTER — a closed form that misses one station is not a closed form', 10.5, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Txt(380, 252, 'the machine runs left to right once; the census in the middle decides the costume the general solution wears', 10.5, dm403c.ink, 'middle'))
  parts.push(dm403Txt(380, 270, 'the census: distinct real roots → A·r₁ⁿ + B·r₂ⁿ;  the repeated root → (A + Bn)·rⁿ;  nonhomogeneous → add a particular solution', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 288, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the spine register ladder: 1, 5, 19, 65, 211, 665  */
/* run by hand, station by station, with the ratios closing on 3       */
/* ------------------------------------------------------------------ */
const dm403F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE SPINE REGISTER, RUN BY HAND — aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5', 12.5, dm403c.ink, 'middle', '700'))
  const vals = ['1', '5', '19', '65', '211', '665']
  const comps = [
    'a₀ = 1 — the first anchor, given',
    'a₁ = 5 — the second anchor, given',
    'a₂ = 5·5 − 6·1 = 25 − 6 = 19',
    'a₃ = 5·19 − 6·5 = 95 − 30 = 65',
    'a₄ = 5·65 − 6·19 = 325 − 114 = 211',
    'a₅ = 5·211 − 6·65 = 1055 − 390 = 665',
  ]
  const ratios = ['', '× 5.0', '× 3.8', '× 3.42', '× 3.25', '× 3.15']
  parts.push(dm403Txt(656, 38, 'each ÷ the last', 9.5, dm403c.mid, 'start', '700'))
  for (let i = 0; i < 6; i++) {
    const y = 50 + i * 48
    parts.push(dm403Badge(52, y + 17, `n = ${i}`, dm403c.white, dm403c.teal, dm403c.tealInk, 9.5))
    parts.push(dm403Rect(86, y, 84, 34, 7, dm403c.panel, 1, dm403c.green, 2))
    parts.push(dm403Txt(128, y + 23, vals[i], 14, dm403c.ink, 'middle', '700'))
    parts.push(dm403Txt(186, y + 22, comps[i], 11, dm403c.ink, 'start'))
    if (i > 0) parts.push(dm403Txt(656, y + 21, ratios[i], 10.5, dm403c.mid, 'start', '700'))
    if (i < 5) parts.push(dm403Arrow(128, y + 36, 128, y + 46, dm403c.green, 1.8))
  }
  parts.push(dm403Txt(380, 352, 'the ratios run 5.0, 3.8, 3.42, 3.25, 3.15 — closing on 3, the dominant root: the closed form is already showing through the register', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 370, 'by hand, the tenth term costs a nine-step climb through every intermediate; by the closed form of section two, one subtraction', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the characteristic factored: the parabola          */
/* r² − 5r + 6 crossing the axis at r = 2 and r = 3, the two-root       */
/* picture that reads the census off the algebra                       */
/* ------------------------------------------------------------------ */
const dm403F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE CHARACTERISTIC, FACTORED — (r − 2)(r − 3) = 0, THE TWO-ROOT PICTURE', 12.5, dm403c.ink, 'middle', '700'))
  // the algebra strip
  parts.push(dm403Rect(60, 38, 190, 40, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(155, 63, 'r² − 5r + 6 = 0', 13, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(254, 58, 286, 58, dm403c.amber, 2.2))
  parts.push(dm403Halo(270, 50, 'factor', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(290, 38, 200, 40, 8, dm403c.panel, 1, dm403c.green, 2))
  parts.push(dm403Txt(390, 63, '(r − 2)(r − 3) = 0', 13, dm403c.ink, 'middle', '700'))
  parts.push(dm403Arrow(494, 58, 526, 58, dm403c.amber, 2.2))
  parts.push(dm403Halo(510, 50, 'read the roots', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(530, 38, 170, 40, 8, dm403c.panel2, 1, dm403c.orange, 2))
  parts.push(dm403Txt(615, 63, 'r = 2,  r = 3', 13, dm403c.orange, 'middle', '700'))
  // the parabola y = r² − 5r + 6
  const pts: Array<[number, number]> = []
  for (let r = 0.8; r <= 4.21; r += 0.2) {
    pts.push([70 + (r - 0.8) * 185.294, 252 - ((r * r - 5 * r + 6) + 0.25) * 55.4])
  }
  parts.push(dm403Smooth(pts, dm403c.orange, 3))
  parts.push(dm403Arrow(70, 238, 716, 238, dm403c.mid, 2))
  parts.push(dm403Txt(722, 242, 'r', 11, dm403c.mid, 'middle', '700'))
  parts.push(dm403Txt(100, 104, 'y = r² − 5r + 6', 11, dm403c.tealInk, 'start', '700'))
  parts.push(dm403Dot(385, 252, dm403c.faint, 4))
  parts.push(dm403Txt(385, 270, 'the vertex at r = 2.5, value −0.25', 9.5, dm403c.mid, 'middle'))
  parts.push(dm403Dot(292.4, 238, dm403c.orange, 5.5))
  parts.push(dm403Dot(477.6, 238, dm403c.orange, 5.5))
  parts.push(dm403Halo(292, 222, 'r = 2', 11, dm403c.orange, 'middle', '700'))
  parts.push(dm403Halo(478, 222, 'r = 3', 11, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 292, 'two distinct real roots → the general solution aₙ = A·2ⁿ + B·3ⁿ — two families, two constants, one fit', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 312, 'the sum and the product read straight off the recurrence: 2 + 3 = 5 (the aₙ₋₁ coefficient), 2·3 = 6 (the aₙ₋₂ coefficient, sign flipped)', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 330, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the closed-form check: 3ⁿ⁺¹ − 2ⁿ⁺¹ computed at      */
/* every station, dropping onto the register 1, 5, 19, 65, 211, 665    */
/* ------------------------------------------------------------------ */
const dm403F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE CLOSED-FORM CHECK — 3ⁿ⁺¹ − 2ⁿ⁺¹ LANDS ON EVERY REGISTER VALUE', 12.5, dm403c.ink, 'middle', '700'))
  const forms = ['3¹ − 2¹', '3² − 2²', '3³ − 2³', '3⁴ − 2⁴', '3⁵ − 2⁵', '3⁶ − 2⁶']
  const arith = ['3 − 2', '9 − 4', '27 − 8', '81 − 16', '243 − 32', '729 − 64']
  const vals = ['1', '5', '19', '65', '211', '665']
  parts.push(dm403Txt(96, 112, 'the closed form', 9.5, dm403c.amber, 'end', '700'))
  parts.push(dm403Txt(96, 166, 'the register', 9.5, dm403c.green, 'end', '700'))
  for (let i = 0; i < 6; i++) {
    const x = 130 + i * 115
    parts.push(dm403Badge(x, 42, `n = ${i}`, dm403c.white, dm403c.teal, dm403c.tealInk, 9))
    parts.push(dm403Txt(x, 68, forms[i], 11.5, dm403c.ink, 'middle', '700'))
    parts.push(dm403Txt(x, 86, arith[i], 10.5, dm403c.mid, 'middle'))
    parts.push(dm403Rect(x - 30, 94, 60, 28, 6, dm403c.panel, 1, dm403c.amber, 2))
    parts.push(dm403Txt(x, 113, vals[i], 12, dm403c.ink, 'middle', '700'))
    parts.push(dm403Arrow(x, 124, x, 142, dm403c.green, 2))
    parts.push(dm403Halo(x, 141, '✓', 12, dm403c.green, 'middle', '700'))
    parts.push(dm403Rect(x - 30, 148, 60, 28, 6, dm403c.panel2, 1, dm403c.green, 2))
    parts.push(dm403Txt(x, 167, vals[i], 12, dm403c.green, 'middle', '700'))
  }
  parts.push(dm403Rect(90, 200, 580, 44, 9, dm403c.panel, 0.9, dm403c.orange, 2.2))
  parts.push(dm403Txt(380, 217, 'the history deleted: a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099', 12, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 235, '— answered with no a₉, no a₈, no register at all: the tenth term costs the same one subtraction', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(380, 270, 'the register 1, 5, 19, 65, 211, 665 IS the gap between the powers 3ⁿ⁺¹ and 2ⁿ⁺¹ — every station, one subtraction', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 288, 'the two rows agree at all six stations — the method machine\u2019s feedback arrow, satisfied station by station', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 306, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the Fibonacci spiral register: the squares         */
/* 1, 1, 2, 3, 5, 8, 13 tiling outward, the quarter arcs joining       */
/* into one spiral that grows by φ = 1.6180339887 per turn             */
/* ------------------------------------------------------------------ */
const dm403F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE FIBONACCI SPIRAL — SQUARES 1, 1, 2, 3, 5, 8, 13, EACH TURN GROWING TOWARD φ = 1.6180339887', 12, dm403c.ink, 'middle', '700'))
  // unit-space construction: quarter arcs with collinear centers (y up)
  const rs = [1, 1, 2, 3, 5, 8, 13]
  const arcs: Array<[number, number, number, number]> = []
  let ccx = 0, ccy = 0, aa0 = -Math.PI / 2
  for (let k = 0; k < rs.length; k++) {
    arcs.push([ccx, ccy, rs[k], aa0])
    if (k + 1 < rs.length) {
      const px = ccx + rs[k] * Math.cos(aa0 + Math.PI / 2)
      const py = ccy + rs[k] * Math.sin(aa0 + Math.PI / 2)
      const ux = (ccx - px) / rs[k], uy = (ccy - py) / rs[k]
      ccx = px + rs[k + 1] * ux
      ccy = py + rs[k + 1] * uy
      aa0 = aa0 + Math.PI / 2
    }
  }
  // unit → screen: extent x ∈ [−15, 6], y ∈ [−4, 9], 27 px per unit
  const kk = 27
  const sx = (x: number): number => 96 + (x + 15) * kk
  const sy = (y: number): number => 66 + (9 - y) * kk
  const sqFill = [dm403c.white, dm403c.paper, dm403c.panel, dm403c.white, dm403c.panel, dm403c.paper, dm403c.panel]
  const sqStroke = [dm403c.teal, dm403c.teal, dm403c.green, dm403c.amber, dm403c.orange, dm403c.red, dm403c.mid]
  for (let i = 0; i < arcs.length; i++) {
    const [cx0, cy0, r, a0] = arcs[i]
    const mid = a0 + Math.PI / 4
    const dx = Math.cos(mid) >= 0 ? r : -r
    const dy = Math.sin(mid) >= 0 ? r : -r
    const x0 = Math.min(cx0, cx0 + dx), x1 = Math.max(cx0, cx0 + dx)
    const y0 = Math.min(cy0, cy0 + dy), y1 = Math.max(cy0, cy0 + dy)
    parts.push(dm403Rect(sx(x0), sy(y1), r * kk, r * kk, 2, sqFill[i], 1, sqStroke[i], 1.8))
    parts.push(dm403Txt(sx((x0 + x1) / 2), sy((y0 + y1) / 2) + 4, `${r}`, 12, dm403c.ink, 'middle', '700'))
  }
  // the spiral itself: one continuous chain of quarter arcs
  let d = ''
  for (let i = 0; i < arcs.length; i++) {
    const [cx0, cy0, r, a0] = arcs[i]
    if (i === 0) {
      d += `M ${sx(cx0 + r * Math.cos(a0)).toFixed(1)} ${sy(cy0 + r * Math.sin(a0)).toFixed(1)} `
    }
    d += `A ${r * kk} ${r * kk} 0 0 0 ${sx(cx0 + r * Math.cos(a0 + Math.PI / 2)).toFixed(1)} ${sy(cy0 + r * Math.sin(a0 + Math.PI / 2)).toFixed(1)} `
  }
  parts.push(`<path d="${d.trim()}" fill="none" stroke="${dm403c.orange}" stroke-width="3" stroke-linecap="round"/>`)
  parts.push(dm403Txt(96, 442, 'the sides ARE the register: 1, 1, 2, 3, 5, 8, 13 — each square\u2019s side the sum of the two before it, the tiling\u2019s reason', 10.5, dm403c.ink, 'start', '700'))
  parts.push(dm403Txt(380, 461, 'the register runs on: 21, 34, 55, 89, 144 — and each ratio of consecutive terms closes on φ = 1.6180339887 (55/34 = 1.6176471)', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 480, 'Binet\u2019s formula (section three) names the growth law the spiral draws: Fₙ = (φⁿ − ψⁿ)/√5', 10.5, dm403c.tealInk, 'middle', '700'))
  return dm403Svg(760, 496, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — Binet's check at F₁₀: the machine φ¹⁰ − ψ¹⁰        */
/* over √5 run cold, landing exactly on the register's tenth term 55   */
/* ------------------------------------------------------------------ */
const dm403F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'BINET\u2019S CHECK AT F₁₀ — (φ¹⁰ − ψ¹⁰)/√5 = 55, THE 3.1 REGISTER REPRODUCED', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Rect(30, 44, 200, 44, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(130, 71, 'φ¹⁰ ≈ 122.9918694', 13, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Txt(245, 71, '−', 16, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(258, 44, 180, 44, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(348, 71, 'ψ¹⁰ ≈ 0.0081306', 13, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(448, 66, 486, 66, dm403c.amber, 2.2))
  parts.push(dm403Halo(467, 55, '÷ √5', 9.5, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(496, 44, 90, 44, 8, dm403c.panel2, 1, dm403c.green, 2.2))
  parts.push(dm403Txt(541, 71, '55', 15, dm403c.green, 'middle', '700'))
  parts.push(dm403Badge(636, 66, 'F₁₀ = 55 ✓', dm403c.panel, dm403c.green, dm403c.green, 10))
  parts.push(dm403Txt(380, 108, 'the 3.1 register — F₁ = 1 through F₁₂ = 144, the tenth seat ringed', 10.5, dm403c.ink, 'middle', '700'))
  const fib = ['1', '1', '2', '3', '5', '8', '13', '21', '34', '55', '89', '144']
  for (let i = 0; i < 12; i++) {
    const x = 38 + i * 58
    const ring = i === 9
    parts.push(dm403Rect(x, 116, 46, 32, 6, ring ? dm403c.panel2 : dm403c.panel, 1, ring ? dm403c.orange : dm403c.green, ring ? 2.6 : 1.8))
    parts.push(dm403Txt(x + 23, 137, fib[i], 12, ring ? dm403c.orange : dm403c.ink, 'middle', '700'))
  }
  parts.push(dm403Txt(61, 164, 'F₁', 9.5, dm403c.mid, 'middle', '700'))
  parts.push(dm403Txt(545, 164, 'F₁₀', 9.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(699, 164, 'F₁₂', 9.5, dm403c.mid, 'middle', '700'))
  parts.push(dm403Rect(60, 186, 640, 56, 9, dm403c.white, 1, dm403c.teal, 1.8))
  parts.push(dm403Txt(380, 208, '|ψ| = 0.6180339887 is under 1, so ψ¹⁰ ≈ 0.0081306 — the ψ family is already gone at the tenth station', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 228, 'φ¹⁰/√5 ≈ 55.0036 — so Fₙ = round(φⁿ/√5): the nearest integer, at every n', 10.5, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Txt(380, 264, 'the two facts the fitting spends: φ − ψ = √5 (the difference of the roots) and φ + ψ = 1 (their sum)', 10.5, dm403c.ink, 'middle'))
  parts.push(dm403Txt(380, 282, 'the check: the tenth term of 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 is 55 — Binet lands on the register exactly', 10.5, dm403c.green, 'middle', '700'))
  return dm403Svg(760, 300, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the repeated-root ladder: the register             */
/* 1, 4, 12, 32, 80 run by the recurrence against (1 + n)·2ⁿ,         */
/* meeting at every station under the double root (r − 2)²             */
/* ------------------------------------------------------------------ */
const dm403F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE REPEATED-ROOT LADDER — 1, 4, 12, 32, 80 AGAINST (1 + n)·2ⁿ', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(235, 46, 'THE RECURRENCE RUN', 11, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Txt(545, 46, 'THE CLOSED FORM', 11, dm403c.amber, 'middle', '700'))
  const lefts = [
    'a₀ = 1 — the anchor',
    'a₁ = 4 — the anchor',
    'a₂ = 4·4 − 4·1 = 16 − 4 = 12',
    'a₃ = 4·12 − 4·4 = 48 − 16 = 32',
    'a₄ = 4·32 − 4·12 = 128 − 48 = 80',
  ]
  const rights = [
    '(1 + 0)·2⁰ = 1·1 = 1',
    '(1 + 1)·2¹ = 2·2 = 4',
    '(1 + 2)·2² = 3·4 = 12',
    '(1 + 3)·2³ = 4·8 = 32',
    '(1 + 4)·2⁴ = 5·16 = 80',
  ]
  const vals = ['1 ✓', '4 ✓', '12 ✓', '32 ✓', '80 ✓']
  for (let i = 0; i < 5; i++) {
    const y = 60 + i * 46
    parts.push(dm403Txt(345, y + 22, lefts[i], 11, dm403c.ink, 'end'))
    parts.push(dm403Arrow(349, y + 17, 361, y + 17, dm403c.amber, 1.8))
    parts.push(dm403Rect(365, y, 70, 34, 7, dm403c.panel, 1, dm403c.green, 2))
    parts.push(dm403Txt(400, y + 23, vals[i], 12, dm403c.green, 'middle', '700'))
    parts.push(dm403Arrow(439, y + 17, 451, y + 17, dm403c.amber, 1.8))
    parts.push(dm403Txt(457, y + 22, rights[i], 11, dm403c.ink, 'start'))
  }
  parts.push(dm403Arrow(140, 318, 640, 318, dm403c.mid, 2))
  parts.push(dm403Dot(386, 318, dm403c.orange, 5.5))
  parts.push(dm403Dot(394, 318, dm403c.orange, 5.5))
  parts.push(dm403Txt(270, 336, 'r = 1', 9.5, dm403c.mid, 'middle'))
  parts.push(dm403Txt(510, 336, 'r = 3', 9.5, dm403c.mid, 'middle'))
  parts.push(dm403Halo(390, 300, '(r − 2)² — the double root at r = 2', 10.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 362, 'the census: the repeated root → (A + Bn)·rⁿ — here A = 1, B = 1, r = 2, the two families A·2ⁿ and n·2ⁿ', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 380, 'growth Θ(n·2ⁿ): the double root prices the register one full rung above pure doubling (2.2\u2019s ladder)', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the chapter synthesis map: 4.1 → 4.2 → 4.3,        */
/* each station with its witnesses, and the book ahead (ch.5)          */
/* ------------------------------------------------------------------ */
const dm403F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'THE CHAPTER IN ONE MAP — 4.1 THE GUARANTEES, 4.2 THE CORRECTIONS, 4.3 THE DYNAMICS', 12, dm403c.ink, 'middle', '700'))
  const station = (x: number, num: string, name: string, role: string, stroke: string, fill: string, lines: string[]): void => {
    parts.push(dm403Rect(x, 44, 210, 216, 10, fill, 0.9, stroke, 2.2))
    parts.push(dm403Txt(x + 105, 66, num, 11, stroke, 'middle', '700'))
    parts.push(dm403Txt(x + 105, 84, name, 10, dm403c.ink, 'middle', '700'))
    parts.push(dm403Badge(x + 105, 108, role, dm403c.white, stroke, stroke, 9.5))
    lines.forEach((s, i) => parts.push(dm403Txt(x + 105, 140 + i * 21, s, 9.5, dm403c.ink, 'middle')))
  }
  station(30, 'STATION 4.1', 'The Pigeonhole Principle', 'THE GUARANTEES', dm403c.green, dm403c.panel, [
    '13 people → shared birth month',
    'n + 1 from {1..2n} → divisible pair',
    'R(3,3) = 6 — every K₆ colouring',
    '5 points → two within 0.7071068',
    '23 people → P(shared) = 0.5072972',
    'kn + 1 → k + 1 in some box',
  ])
  station(275, 'STATION 4.2', 'Inclusion–Exclusion', 'THE CORRECTIONS', dm403c.amber, dm403c.panel, [
    '22 + 18 − 9 = 31 — the refund',
    '3 or 5 in 1..100: 33 + 20 − 6 = 47',
    '50 + 33 + 20 − … + 3 = 74',
    '540 = 729 − 192 + 3 surjections',
    '!6 = 265; !6/6! = 0.3680556',
    'φ(12) = 4, φ(60) = 16, φ(360) = 96',
  ])
  station(520, 'STATION 4.3', 'Linear Recurrences', 'THE DYNAMICS', dm403c.tealInk, dm403c.panel2, [
    '1, 5, 19, 65, 211, 665 → 3ⁿ⁺¹ − 2ⁿ⁺¹',
    'Fibonacci closed: Binet, F₁₀ = 55',
    '1, 4, 12, 32, 80 → (1 + n)·2ⁿ',
    'Hanoi: 2ⁿ − 1, ten disks → 1023',
    'A·r₁ⁿ + B·r₂ⁿ / (A + Bn)·rⁿ',
    '55/34 = 1.6176471 → φ, explained',
  ])
  parts.push(dm403Arrow(242, 152, 273, 152, dm403c.orange, 2.4))
  parts.push(dm403Txt(258, 140, 'corrects', 10, dm403c.orange, 'middle', '700'))
  parts.push(dm403Arrow(487, 152, 518, 152, dm403c.orange, 2.4))
  parts.push(dm403Txt(503, 140, 'closes', 10, dm403c.orange, 'middle', '700'))
  parts.push(dm403Rect(30, 288, 700, 150, 10, dm403c.panel2, 0.75, dm403c.orange, 2.2))
  parts.push(dm403Txt(380, 312, 'THE BOOK AHEAD', 12.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(214, 338, 'CHAPTER 5 — Relations, at the door:', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(214, 358, 'ordered pairs and the property census —', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(214, 378, 'reflexive, symmetric, transitive; the', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(214, 398, 'equivalence classes and the partial', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(214, 418, 'orders — the later chapters\u2019 language', 10, dm403c.ink, 'middle'))
  parts.push(dm403Line(430, 330, 430, 424, dm403c.faint, 1.6))
  parts.push(dm403Txt(575, 338, 'THE SHELF, by book:', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(575, 358, 'Combinatorics — generating functions,', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(575, 378, 'the deeper recurrence machine;', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(575, 398, 'Trigonometry — the complex roots as', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(575, 418, 'sines and cosines;', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(575, 436, 'Algorithms — the master theorem', 10, dm403c.ink, 'middle'))
  return dm403Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a characteristic solved: r² − r − 6 =           */
/* (r − 3)(r + 2), the roots 3 and −2 ringed, the register checked     */
/* ------------------------------------------------------------------ */
const dm403S1 = (): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'S1 — A CHARACTERISTIC SOLVED: r² − r − 6 = (r − 3)(r + 2), ROOTS 3 AND −2', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Rect(30, 38, 140, 36, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(100, 61, 'r² − r − 6 = 0', 12, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(174, 56, 204, 56, dm403c.amber, 2))
  parts.push(dm403Halo(189, 48, 'factor', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(210, 38, 160, 36, 8, dm403c.panel, 1, dm403c.green, 2))
  parts.push(dm403Txt(290, 61, '(r − 3)(r + 2) = 0', 12, dm403c.ink, 'middle', '700'))
  parts.push(dm403Arrow(374, 56, 404, 56, dm403c.amber, 2))
  parts.push(dm403Halo(389, 48, 'read', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(410, 38, 120, 36, 8, dm403c.panel2, 1, dm403c.orange, 2))
  parts.push(dm403Txt(470, 61, 'r = 3, r = −2', 12, dm403c.orange, 'middle', '700'))
  parts.push(dm403Arrow(534, 56, 564, 56, dm403c.amber, 2))
  parts.push(dm403Halo(549, 48, 'the census', 9, dm403c.amber, 'middle', '700'))
  parts.push(dm403Rect(570, 38, 180, 36, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(660, 61, 'A·3ⁿ + B·(−2)ⁿ', 12, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(100, 120, 660, 120, dm403c.mid, 2))
  parts.push(dm403Dot(460, 120, dm403c.orange, 5.5))
  parts.push(dm403Dot(200, 120, dm403c.orange, 5.5))
  parts.push(dm403Halo(460, 104, 'r = 3', 11, dm403c.orange, 'middle', '700'))
  parts.push(dm403Halo(200, 104, 'r = −2', 11, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 144, 'the negative root brings the alternation — (−2)ⁿ flips sign with the parity of n', 10, dm403c.tealInk, 'middle'))
  const vals = ['2', '1', '13', '19', '97']
  for (let i = 0; i < 5; i++) {
    const x = 202 + i * 74
    parts.push(dm403Rect(x, 158, 60, 32, 6, dm403c.panel, 1, dm403c.green, 2))
    parts.push(dm403Txt(x + 30, 179, vals[i], 12, dm403c.ink, 'middle', '700'))
  }
  parts.push(dm403Txt(380, 218, 'the recurrence run: a₂ = 1 + 6·2 = 13, a₃ = 13 + 6·1 = 19, a₄ = 19 + 6·13 = 97 — the register 2, 1, 13, 19, 97', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 236, 'the closed form 3ⁿ + (−2)ⁿ: 1 + 1, 3 − 2, 9 + 4, 27 − 8, 81 + 16 — all five stations ✓', 10.5, dm403c.green, 'middle', '700'))
  parts.push(dm403Txt(380, 254, 'the fit: A + B = 2 and 3A − 2B = 1 → A = 1, B = 1', 10.5, dm403c.ink, 'middle'))
  return dm403Svg(760, 272, 'A characteristic solved: the polynomial r squared minus r minus six factors as (r minus 3)(r plus 2), roots three and minus two, the register checked', 'A four-box strip runs the machine: the characteristic, the factored form, the roots three and minus two, the general solution A times three to the n plus B times minus two to the n. A number line below rings the roots three and minus two in orange. Five green boxes hold the register two, one, thirteen, nineteen, ninety-seven, with the recurrence run and the closed-form check agreeing at all five stations, and the fit A equals one, B equals one.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the closed form checked at new stations:       */
/* a₆ = 2059 and a₇ = 6305 by both machines, then a₁₀ = 175099          */
/* by the closed form alone                                            */
/* ------------------------------------------------------------------ */
const dm403S2 = (): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'S2 — THE CLOSED FORM AT A NEW STATION: a₆ AND a₇ — AND a₁₀ WITH NO REGISTER', 12.5, dm403c.ink, 'middle', '700'))
  const rows = [
    ['the recurrence: 5·665 − 6·211 = 3325 − 1266', 'the closed form: 3⁷ − 2⁷ = 2187 − 128', '2059 ✓'],
    ['the recurrence: 5·2059 − 6·665 = 10295 − 3990', 'the closed form: 3⁸ − 2⁸ = 6561 − 256', '6305 ✓'],
  ]
  rows.forEach((r, i) => {
    const y = 44 + i * 52
    parts.push(dm403Rect(50, y, 290, 40, 8, dm403c.panel, 1, dm403c.teal, 2))
    parts.push(dm403Txt(195, y + 25, r[0], 10.5, dm403c.ink, 'middle', '700'))
    parts.push(dm403Rect(420, y, 290, 40, 8, dm403c.panel, 1, dm403c.amber, 2))
    parts.push(dm403Txt(565, y + 25, r[1], 10.5, dm403c.ink, 'middle', '700'))
    parts.push(dm403Arrow(344, y + 20, 368, y + 20, dm403c.green, 2))
    parts.push(dm403Arrow(392, y + 20, 416, y + 20, dm403c.green, 2))
    parts.push(dm403Halo(380, y + 8, r[2], 12.5, dm403c.green, 'middle', '700'))
  })
  parts.push(dm403Rect(90, 154, 580, 44, 9, dm403c.panel2, 1, dm403c.orange, 2.2))
  parts.push(dm403Txt(380, 172, 'a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099', 12, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 190, '— no register run, no a₉, no a₈: the history deleted', 10, dm403c.ink, 'middle'))
  parts.push(dm403Txt(380, 224, 'both machines agree at every station they share — and only the closed form can leave the register behind', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 242, 'the ratios 2059/665 ≈ 3.10 and 6305/2059 ≈ 3.06 close on 3 — the dominant root shows through, earlier and earlier', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 262, 'The closed form checked at new stations: a sub six equals 2059 and a sub seven equals 6305 by both machines, then a sub ten equals 175099 by the closed form alone', 'Two rows compare the recurrence run (five times 665 minus six times 211) with the closed form (three to the seventh minus two to the seventh), meeting at 2059 with a check mark, and likewise 6305. An orange banner reads a sub ten equals three to the eleventh minus two to the eleventh equals 175099, no register run at all. Footnotes note the agreement of both machines and the ratios closing on the dominant root three.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — Hanoi closed by the method: the recurrence    */
/* aₙ = 2aₙ₋₁ + 1 split into homogeneous C·2ⁿ and particular −1,        */
/* fitted to 2ⁿ − 1, the register checked to n = 10 → 1023              */
/* ------------------------------------------------------------------ */
const dm403S3 = (): string => {
  const parts: string[] = []
  parts.push(dm403Txt(380, 18, 'S3 — HANOI CLOSED BY THE METHOD: aₙ = 2aₙ₋₁ + 1 → aₙ = 2ⁿ − 1', 12.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Rect(30, 38, 150, 36, 8, dm403c.panel, 1, dm403c.teal, 2))
  parts.push(dm403Txt(105, 61, 'aₙ = 2aₙ₋₁ + 1', 12, dm403c.tealInk, 'middle', '700'))
  parts.push(dm403Arrow(184, 56, 200, 56, dm403c.amber, 2))
  parts.push(dm403Rect(204, 38, 150, 36, 8, dm403c.panel, 1, dm403c.green, 2))
  parts.push(dm403Txt(279, 61, 'homogeneous: C·2ⁿ', 11.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Arrow(358, 56, 374, 56, dm403c.amber, 2))
  parts.push(dm403Rect(378, 38, 150, 36, 8, dm403c.panel, 1, dm403c.amber, 2))
  parts.push(dm403Txt(453, 61, 'particular: p = −1', 11.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Arrow(532, 56, 548, 56, dm403c.amber, 2))
  parts.push(dm403Rect(552, 38, 160, 36, 8, dm403c.panel2, 1, dm403c.orange, 2))
  parts.push(dm403Txt(632, 61, 'general: C·2ⁿ − 1', 11.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Rect(100, 92, 560, 36, 8, dm403c.white, 1, dm403c.green, 1.8))
  parts.push(dm403Txt(380, 115, 'the fit: a₁ = 1 → 2C − 1 = 1 → C = 1 → aₙ = 2ⁿ − 1', 12, dm403c.green, 'middle', '700'))
  const vals = ['1', '3', '7', '15', '31', '63', '127', '255', '511', '1023']
  for (let i = 0; i < 10; i++) {
    const x = 54 + i * 66
    const ring = i === 9
    parts.push(dm403Rect(x, 146, 58, 34, 6, ring ? dm403c.panel2 : dm403c.panel, 1, ring ? dm403c.orange : dm403c.green, ring ? 2.4 : 1.8))
    parts.push(dm403Txt(x + 29, 168, vals[i], 11.5, ring ? dm403c.orange : dm403c.ink, 'middle', '700'))
  }
  parts.push(dm403Txt(83, 196, 'n = 1', 9.5, dm403c.mid, 'middle', '700'))
  parts.push(dm403Txt(677, 196, 'n = 10 → 1023', 9.5, dm403c.orange, 'middle', '700'))
  parts.push(dm403Txt(380, 224, 'the register: each term doubles and adds one — 2·1 + 1 = 3, 2·3 + 1 = 7, … , 2·511 + 1 = 1023', 10.5, dm403c.ink, 'middle', '700'))
  parts.push(dm403Txt(380, 242, '3.1 pinned this law as data; the method earns it — the particular −1, the homogeneous 2ⁿ, the fit C = 1', 10.5, dm403c.tealInk, 'middle'))
  return dm403Svg(760, 260, 'Hanoi closed by the method: the recurrence a sub n equals twice a sub n minus one plus one split into the homogeneous C times two to the n and the particular minus one, fitted to two to the n minus one, the register checked to n equals ten giving 1023', 'A four-box strip runs the machine: the recurrence, the homogeneous part C times two to the n, the particular solution minus one, the general C times two to the n minus one. A green banner carries the fit a sub one equals one forcing C equals one. Ten boxes hold the register one, three, seven, fifteen, thirty-one, sixty-three, one hundred twenty-seven, two hundred fifty-five, five hundred eleven, one thousand twenty-three, the last ringed orange. Footnotes give the doubling-and-adding register and the note that 3.1 pinned the law as data while the method earns it.', parts)
}

/* ------------------------------------------------------------------ */
/* DISCRETE MATHEMATICS lesson 4.3 — the chapter synthesis close        */
/* ------------------------------------------------------------------ */
export const lessonDm403: Lesson = {
  id: 'dm-linear-recurrence-relations',
  number: '4.3',
  title: 'Linear Recurrence Relations',
  concepts: [
    'linear recurrence',
    'the characteristic equation',
    'distinct real roots',
    'the repeated root',
    "Binet's formula",
    'the closed form',
  ],
  objectives: [
    'Define the linear recurrence relation — each term a fixed linear combination of its predecessors, anchored by initial conditions — and recite the method census: distinct real roots, the repeated root, the nonhomogeneous case.',
    'Solve the spine recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1 and a₁ = 5 in full: run its register, write the characteristic, fit the constants, and verify the closed form at every station.',
    'Derive the closed form of the Fibonacci register — the characteristic r² = r + 1, the roots φ and ψ, Binet\u2019s formula — and check it at F₁₀ = 55, explaining the 3.1 ratio convergence 55/34 = 1.6176471.',
    'Run the repeated-root recurrence aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1 and a₁ = 4: show why the double root 2 demands the n-multiplied family, and verify aₙ = (1 + n)·2ⁿ.',
    'Close the Hanoi recurrence aₙ = 2aₙ₋₁ + 1 by the method — particular solution −1, closed form 2ⁿ − 1, n = 10 → 1023 — and place the divide-and-conquer family and generating functions in the wider census.',
    'Read the chapter off one page — 4.1 the guarantees, 4.2 the corrections, 4.3 the dynamics, each with its witnesses — and name what each station now carries into chapter 5\u2019s relations.',
  ],
  prerequisites: ['dm-recursive-definitions', 'dm-the-growth-of-functions-big-o-and-its-kin'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the chapter closes with dynamics                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'A chapter that opened with guarantees closes with dynamics. Lesson 4.1, The Pigeonhole Principle at Depth, built the guarantees — 13 people among 12 months force a shared birth month, 367 people among 366 birthdays force a shared birthday, any n + 1 chosen from {1, …, 2n} contain a divisible pair, and every 2-colouring of K₆ hides a monochromatic triangle, because R(3,3) = 6. Lesson 4.2, Inclusion–Exclusion and Derangements, built the corrections — the overlap refund 22 + 18 − 9 = 31, the alternating census 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, the 540 surjections from a 6-set onto a 3-set, and the derangement register !3 = 2, !4 = 9, !5 = 44, !6 = 265 with its destination 1/e = 0.3678794. This lesson builds the chapter\u2019s third register: the DYNAMICS — what a count does when it is allowed to grow, each term built from the terms before it. The machine is the linear recurrence, met in 3.1 as a definition and priced in 3.3 as a cost law; the deliverable is the CLOSED FORM — a formula that answers a₅₅ with one subtraction, without ever computing a₅₄.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and every number in it was pinned by the chapter\u2019s engine before a word of this prose existed. First, the method stated: what a linear recurrence is, the characteristic equation defined, and the census of cases — distinct real roots, the repeated root, the nonhomogeneous case, and the complex roots named forward honestly. Second, the spine recurrence solved in full: aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1 and a₁ = 5, its register 1, 5, 19, 65, 211, 665 run by hand, its characteristic r² − 5r + 6 = 0 factored to the roots 2 and 3, and its closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ checked at every station. Third, Fibonacci closed: the characteristic r² = r + 1, the roots φ = 1.6180339887 and ψ = −0.6180339887, Binet\u2019s formula, the check F₁₀ = 55, and the 3.1 convergence 55/34 = 1.6176471 finally explained. Fourth, the repeated root: the register 1, 4, 12, 32, 80 closed by (1 + n)·2ⁿ, and the reason a double root demands the n-multiplied family. Fifth, the census closed: Hanoi\u2019s aₙ = 2aₙ₋₁ + 1 shut by the particular solution −1 into 2ⁿ − 1 — n = 10 pays 1023 — with the merge-sort family and the generating-function machine named forward. Sixth, the chapter in one page: the synthesis census that reads 4.1, 4.2 and 4.3 off a single card, and the book\u2019s map re-issued.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE METHOD, STATED                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Method, Stated' },
    {
      kind: 'para',
      text: 'Lesson 3.1 defined a recurrence as a two-clause contract: a base clause fixing the anchors, a recursive clause building every later member from earlier ones. The question this lesson asks is the contract\u2019s follow-up — given the clause, can we DELETE it? The Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 was 3.1\u2019s witness and Hanoi\u2019s 1023 = 2¹⁰ − 1 was its price; both were computed the long way, each term from the last, and 3.1 said so honestly — the ratio 55/34 = 1.6176471 was DATA then, pinned and unexplained. A closed form is a formula for aₙ in terms of n ALONE — no earlier terms, no history — and the class of recurrences that always owns one is the class this lesson takes: the linear recurrence with constant coefficients.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Linear recurrence relation (of order d)',
      text: 'A linear recurrence relation of order d fixes a sequence by requiring each term past the first d to be a fixed linear combination of its d predecessors: aₙ = $c_1 a_{n-1} + c_2 a_{n-2} + \\cdots + c_d a_{n-d}$, with the coefficients $c_1, \\ldots, c_d$ constants — the same at every station — and with d initial conditions $a_0, \\ldots, a_{d-1}$ given outright. Thus the rule is linear in its terms (no products, no powers of earlier terms) and stationary in n (the coefficients never change), and the initial conditions choose one sequence from the whole family the rule admits. If a term g(n) independent of the sequence is added, the recurrence is nonhomogeneous, and its machine arrives in section five.',
    },
    {
      kind: 'para',
      text: 'Run the census of the chapter\u2019s own recurrences, honestly, before any machine is claimed. The Fibonacci clause Fₙ = Fₙ₋₁ + Fₙ₋₂ is linear with constant coefficients 1 and 1 — the machine applies. Hanoi\u2019s aₙ = 2aₙ₋₁ + 1 is linear but NONHOMOGENEOUS — the stray +1 — and the machine applies once that stray is paid for, which is section five\u2019s work. The factorial\u2019s aₙ = n·aₙ₋₁ carries a coefficient that depends on n — not stationary, outside today\u2019s machine, though its closed form n! has been on the books since 3.1 by definition. The derangement recurrence !n = (n−1)·(!(n−1) + !(n−2)) multiplies its terms by an n-dependent factor — not linear, and it was 4.2\u2019s inclusion–exclusion, not any recurrence method, that closed that count at !6 = 265. Collatz\u2019s clause divides and multiplies by n-dependent factors and is not linear at all — 3.1\u2019s honest blank stays blank. The scope, stated once: constant-coefficient linear recurrences, the family the characteristic machine owns completely.',
    },
    {
      kind: 'para',
      text: 'The two halves of the data matter equally, and the register proves it. The rule aₙ = 5aₙ₋₁ − 6aₙ₋₂ alone names no sequence: every choice of a₀ and a₁ starts a different register, all obeying the same clause. Keep the rule, change the anchors to a₀ = 2 and a₁ = 1, and the register reads 2, 1, 13, 19, 97 — a different sequence entirely, and exercise territory below. The initial conditions are the facts that pick the one sequence we mean: the rule is the engine, the anchors are the steering. A second-order recurrence wants exactly two anchors — one per constant the machine will fit — and the whole method can be read as a division of labour: the rule decides the SHAPE of the answer, which exponentials appear; the anchors decide its SIZE, the constants in front of them.',
    },
    {
      kind: 'para',
      text: 'The machine\u2019s first move looks like magic the first time you see it: to solve the recurrence, SUBSTITUTE a pure power. Suppose a term could follow the shape aₙ = rⁿ — the same base r at every station. Feed that shape into aₙ = 5aₙ₋₁ − 6aₙ₋₂: the left side reads rⁿ, the right side reads 5rⁿ⁻¹ − 6rⁿ⁻², and dividing through by rⁿ⁻² leaves r² = 5r − 6 — a polynomial equation in r alone, the terms\u2019 history deleted in one division. Thus, a pure power rⁿ satisfies the recurrence exactly when r satisfies the characteristic equation r² − 5r + 6 = 0. And linearity is what makes this one audit enough: the recurrence\u2019s right side is linear in the a\u2019s, so it distributes over sums and constant multiples — any linear combination of solutions is again a solution. Two root-powers therefore span the whole family: 2ⁿ and 3ⁿ, and everything the rule can build is A·2ⁿ + B·3ⁿ.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The characteristic equation',
      text: 'For the second-order linear recurrence aₙ = $c_1 a_{n-1} + c_2 a_{n-2}$, the characteristic equation is $r^2 = c_1 r + c_2$ — equivalently $r^2 - c_1 r - c_2 = 0$. Thus the substitution aₙ = rⁿ turns the recurrence into an algebra problem: every root r of the polynomial delivers the solution family rⁿ, and the general solution is assembled from the root-families by the census of cases. The name says what it does — it characterizes the solution shapes, the recurrence\u2019s whole dynamics compressed into one polynomial whose coefficients are the clause\u2019s own, sign-flipped and lined up by degree.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The distinct-roots theorem',
      text: 'If the characteristic equation $r^2 - c_1 r - c_2 = 0$ has two distinct real roots $r_1 \\ne r_2$, then every solution of aₙ = $c_1 a_{n-1} + c_2 a_{n-2}$ has the form aₙ = A·r₁ⁿ + B·r₂ⁿ, and the constants A and B are fixed uniquely by the two initial conditions. Thus the machine: substitute, factor, read two families off the roots, fit two anchors — the whole of section two in one boxed law, and the census line the exam register quotes most often.',
    },
    {
      kind: 'para',
      text: 'The census of cases — the card this lesson\u2019s whole method hangs on, stated here, earned in the four sections that follow. DISTINCT REAL ROOTS: the general solution is A·r₁ⁿ + B·r₂ⁿ — the spine\u2019s families 2ⁿ and 3ⁿ in section two, Fibonacci\u2019s families φⁿ and ψⁿ in section three. THE REPEATED ROOT: one root r counted twice, and the general solution is (A + Bn)·rⁿ — the multiplying n is forced by the algebra, not decoration, and section four shows why. THE NONHOMOGENEOUS CASE: a stray g(n) added to the clause — Hanoi\u2019s +1 — and the solution is the homogeneous part\u2019s general solution plus one particular solution, any single sequence that satisfies the full equation; section five hunts the particular −1 and closes Hanoi with it. COMPLEX ROOTS, named forward honestly: when the discriminant $c_1^2 + 4c_2$ is negative, the roots arrive as a conjugate pair a ± bi, the register oscillates, and the closed form wears sines and cosines — a costume the Trigonometry book owns, and this book points to it and stops. The table below is the card; the four sections are the receipts.',
    },
    {
      kind: 'algorithm',
      title: 'The method machine — linear recurrence to closed form (the five moves)',
      lines: [
        { code: 'GIVEN a linear recurrence aₙ = c₁aₙ₋₁ + c₂aₙ₋₂ and two initial conditions', note: 'the order counts the anchors: second order wants exactly two' },
        { code: 'WRITE the characteristic equation r² − c₁r − c₂ = 0', note: 'substitute the pure power aₙ = rⁿ, divide by rⁿ⁻²' },
        { code: 'FACTOR, read the roots, consult the census', note: 'distinct real roots → A·r₁ⁿ + B·r₂ⁿ; repeated root → (A + Bn)·rⁿ; nonhomogeneous → add a particular solution' },
        { code: 'FIT the constants to the initial conditions', note: 'two anchors, two constants — one 2 × 2 linear system' },
        { code: 'CHECK the closed form at every station of the register', note: 'the feedback arrow: a form that misses one station is not a closed form' },
      ],
      note: 'Five moves, one machine. Sections two through five run it four times — on the spine, on Fibonacci, on the double root, and on Hanoi\u2019s nonhomogeneous clause — and the exercises run it at every level of the ladder.',
    },
    {
      kind: 'figure',
      caption: 'The method machine: the recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ with its anchors a₀ = 1, a₁ = 5 enters at the left; the substitute-move hands the characteristic r² − 5r + 6 = 0 to the factor-move; the roots r = 2 and r = 3 meet the census and assemble the general solution A·2ⁿ + B·3ⁿ; the fit-move solves A + B = 1 and 2A + 3B = 5 to A = −2, B = 3; the closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ exits at the right with the whole register 1, 5, 19, 65, 211, 665 checked. The feedback arrow underneath is the house law: check the register, or the form is not closed.',
      svg: dm403F1(
        'The method machine: five boxes — the recurrence, the characteristic, the roots, the constants, the closed form — joined by four arrows labeled substitute, factor, the census, fit the initials, with a feedback arrow beneath labelled check the register',
        'Five rounded boxes left to right. The first, teal, holds the recurrence a sub n equals five a sub n minus one minus six a sub n minus two with anchors a sub zero equals one and a sub one equals five. The second, green, holds the characteristic r squared minus five r plus six equals zero with the note that the pure power is the one shape a linear rule echoes unchanged. The third, amber, holds the factored form with the roots r equals two and r equals three ringed on a small axis. The fourth, orange, holds the general solution A times two to the n plus B times three to the n with the system A plus B equals one, two A plus three B equals five, solved to A equals minus two, B equals three. The fifth, red, holds the closed form a sub n equals three to the n plus one minus two to the n plus one over the register one, five, nineteen, sixty-five, two hundred eleven, six hundred sixty-five. Four amber arrows carry the moves, and a teal feedback loop beneath orders the register check.',
      ),
    },
    {
      kind: 'para',
      text: 'Read the machine left to right, then read the arrow underneath — the one that makes it honest. The left box is the data: the rule and its two anchors, nothing else. The substitute-arrow is a guess with a proof attached: rⁿ either satisfies the recurrence or it does not, and the characteristic polynomial is exactly the audit. The census-arrow is where the roots\u2019 personalities enter — two distinct real roots give two plain families; a repeated root forces the n-multiplied second family; a nonhomogeneous clause sends the machine hunting a particular solution first. The fit-arrow is honest bookkeeping, two linear equations in two unknowns, solved by substitution or elimination exactly as chapter 1 solved its pairs. And the feedback arrow is the house law this lesson will not let you skip: the closed form is checked at every station the register can name before it is allowed to call itself the answer. Every section below ends at that arrow.',
    },
    {
      kind: 'table',
      caption: 'The method census — the four cases of the characteristic machine, each with its general solution, the source of its constants, and the witness that earns it in this lesson. Three cases are run in full below; the fourth is named forward, honestly, to the book that owns its costume.',
      head: ['the case', 'the general solution', 'the constants from', 'this lesson\u2019s witness'],
      rows: [
        ['distinct real roots r₁ ≠ r₂', 'A·r₁ⁿ + B·r₂ⁿ', 'the two initial conditions — one 2 × 2 linear system', 'the spine 1, 5, 19, 65, 211, 665 → 3ⁿ⁺¹ − 2ⁿ⁺¹; Fibonacci → Binet'],
        ['the repeated root r (double)', '(A + Bn)·rⁿ', 'the two initial conditions — A from a₀, then B from a₁', '1, 4, 12, 32, 80 → (1 + n)·2ⁿ'],
        ['nonhomogeneous, + g(n)', 'homogeneous part + one particular solution', 'the initial conditions, after the particular is found', 'Hanoi aₙ = 2aₙ₋₁ + 1 → C·2ⁿ − 1 → 2ⁿ − 1'],
        ['complex roots (named forward)', 'oscillating families — sines and cosines in disguise', '—', 'the Trigonometry book owns the costume; this book points and stops'],
      ],
    },
    {
      kind: 'para',
      text: 'Why does the lesson live at order two? Because two is where the census is complete and the arithmetic honest: a second-order characteristic is a quadratic, factorable by hand, with every case — distinct roots, the repeated root, the complex pair — reachable in one line of algebra. The same machine runs at any order d: a first-order recurrence owns a linear characteristic (Hanoi\u2019s homogeneous part r = 2 is one), a third-order recurrence owns a cubic and wants three anchors, and the census simply reads the roots with multiplicity, handing each repeated root its own n-multiplied family. The exercise ladder below climbs one rung of that ladder; the theory is the same algebra all the way up. What changes with order is the BOOKKEEPING — how many families, how many anchors — never the machine.',
    },
    /* -------------------------------------------------------------- */
    /* 2. THE SPINE RECURRENCE, SOLVED IN FULL                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Spine Recurrence, Solved in Full' },
    {
      kind: 'para',
      text: 'The spine of the section is one recurrence, chosen because its arithmetic is honest at every station: aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1 and a₁ = 5. Run the register by hand first — the machine is coming to delete this work, and the register is the receipt the machine will be audited against. The two anchors are given: a₀ = 1, a₁ = 5. Then the clause takes over: a₂ = 5·5 − 6·1 = 25 − 6 = 19; a₃ = 5·19 − 6·5 = 95 − 30 = 65; a₄ = 5·65 − 6·19 = 325 − 114 = 211; a₅ = 5·211 − 6·65 = 1055 − 390 = 665. The register reads 1, 5, 19, 65, 211, 665 — six stations, four applications of the clause. Figure F2 draws the ladder with the ratios beside it: 5.0, 3.8, 3.42, 3.25, 3.15, each term divided by the last. Watch the ratios fall toward 3 — that is not an accident, and by the end of the section the closed form will say exactly why.',
    },
    {
      kind: 'figure',
      caption: 'The spine register ladder: the anchors a₀ = 1 and a₁ = 5, then the clause aₙ = 5aₙ₋₁ − 6aₙ₋₂ applied four times by hand — a₂ = 25 − 6 = 19, a₃ = 95 − 30 = 65, a₄ = 325 − 114 = 211, a₅ = 1055 − 390 = 665. The right-hand column divides each term by the last: the ratios 5.0, 3.8, 3.42, 3.25, 3.15 fall toward 3, the dominant root — the closed form\u2019s signature, showing through the register before any algebra has been done.',
      svg: dm403F2(
        'The spine register ladder: six green value boxes holding one, five, nineteen, sixty-five, two hundred eleven, six hundred sixty-five, each with its hand computation and the ratios closing on three',
        'Six rows, each with an n badge, a green value box, and the hand computation to its right: the anchors one and five given, then five times five minus six times one equals nineteen, ninety-five minus thirty equals sixty-five, three hundred twenty-five minus one hundred fourteen equals two hundred eleven, one thousand fifty-five minus three hundred ninety equals six hundred sixty-five. A right-hand column divides each term by the last, reading five point zero, three point eight, three point four two, three point two five, three point one five. Footnotes: the ratios close on the dominant root three, and the tenth term costs a nine-step climb by hand but one subtraction by the closed form.',
      ),
    },
    {
      kind: 'para',
      text: 'The register\u2019s price is the point. To reach a₁₀ by hand, the clause must be applied eight more times — a₆ = 5·665 − 6·211 = 3325 − 1266 = 2059, then a₇ = 5·2059 − 6·665 = 10295 − 3990 = 6305, then 19171 and onward — every intermediate computed, every one kept, one slip anywhere poisoning every later station. The closed form promises better: one formula, true at every station, computing a₁₀ directly — and since the formula involves only powers, even a₅₅ costs the same single subtraction. The method machine of section one now runs in full, every move shown, nothing skipped, the derivation below is the whole section in miniature.',
    },
    {
      kind: 'derivation',
      title: 'The spine recurrence, solved in full — aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5',
      statement: 'Close the spine recurrence by the five moves of the method machine: substitute the pure power, write and factor the characteristic, assemble the general solution by the census, fit the constants to the anchors, and check the closed form at every station of the register 1, 5, 19, 65, 211, 665.',
      steps: [
        {
          label: 'Substitute the pure power',
          formula: 'a_n = r^n \\;\\Rightarrow\\; r^n = 5r^{n-1} - 6r^{n-2}',
          explanation: 'Ask which shapes the clause can echo unchanged: feed aₙ = rⁿ into the recurrence and watch the exponents line up, one rⁿ on the left, two shifted powers on the right.',
        },
        {
          label: 'Write the characteristic',
          formula: 'r^2 - 5r + 6 = 0',
          explanation: 'Divide through by rⁿ⁻² (r ≠ 0 since the roots are nonzero here): the history deletes, and what remains is a quadratic in r alone — the recurrence compressed to a polynomial, its coefficients read straight off the clause with the last sign flipped.',
        },
        {
          label: 'Factor and read the roots',
          formula: '(r - 2)(r - 3) = 0 \\;\\Rightarrow\\; r = 2, \\; r = 3',
          explanation: 'The factorization is Vieta\u2019s shortcut run in reverse: 2 + 3 = 5 and 2·3 = 6, the clause\u2019s own coefficients. Two distinct real roots — the census\u2019s first case, Figure F3\u2019s parabola crossing the axis at exactly 2 and 3.',
        },
        {
          label: 'Assemble the general solution',
          formula: 'a_n = A \\cdot 2^n + B \\cdot 3^n',
          explanation: 'Distinct real roots hand over two power-families, 2ⁿ and 3ⁿ, and linearity makes every mix of them a solution: the general solution is A·2ⁿ + B·3ⁿ, with A and B still free — the shape is fixed, the size is not.',
        },
        {
          label: 'Fit the anchors',
          formula: 'n = 0: \\; A + B = 1; \\qquad n = 1: \\; 2A + 3B = 5 \\;\\Rightarrow\\; A = -2, \\; B = 3',
          explanation: 'The initial conditions pick the one sequence meant. At n = 0 the form reads A + B and the register says 1; at n = 1 it reads 2A + 3B and the register says 5. Solve the pair: A = 1 − B into the second gives 2 + B = 5, so B = 3 and A = −2 — two anchors, two constants, one linear system.',
        },
        {
          label: 'Write the closed form',
          formula: 'a_n = -2 \\cdot 2^n + 3 \\cdot 3^n = 3^{n+1} - 2^{n+1}',
          explanation: 'The constants tuck themselves back into the powers: −2·2ⁿ = −2ⁿ⁺¹ and 3·3ⁿ = 3ⁿ⁺¹. The register, it turns out, is the gap between two exponentials, one station\u2019s subtraction each.',
        },
        {
          label: 'Check every station',
          formula: '3^1 - 2^1 = 1,\\; 3^2 - 2^2 = 5,\\; 3^3 - 2^3 = 19,\\; 3^4 - 2^4 = 65,\\; 3^5 - 2^5 = 211,\\; 3^6 - 2^6 = 665',
          explanation: 'The feedback arrow, satisfied station by station: 3 − 2 = 1, 9 − 4 = 5, 27 − 8 = 19, 81 − 16 = 65, 243 − 32 = 211, 729 − 64 = 665 — six matches, no exceptions, the machine audited against its own receipt.',
        },
      ],
      result: 'aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ — the spine register 1, 5, 19, 65, 211, 665 reproduced at every station by the gap between two powers, the history deleted.',
    },
    {
      kind: 'figure',
      caption: 'The characteristic factored — the two-root picture: r² − 5r + 6 = 0 becomes (r − 2)(r − 3) = 0, and the parabola y = r² − 5r + 6 crosses the r-axis at exactly r = 2 and r = 3, its vertex sitting between them at r = 2.5, value −0.25. The sum and product of the roots read straight off the recurrence\u2019s own coefficients — 2 + 3 = 5, 2·3 = 6 — Vieta\u2019s law, the factorer\u2019s shortcut. Two crossings mean two distinct real roots, the census\u2019s first case: the general solution A·2ⁿ + B·3ⁿ.',
      svg: dm403F3(
        'The characteristic factored: an algebra strip from r squared minus five r plus six equals zero through the factored form to the roots two and three, above a parabola crossing the r-axis at exactly those two roots',
        'A strip of three boxes joined by arrows labeled factor and read the roots: the characteristic r squared minus five r plus six equals zero, the factored form (r minus two)(r minus three) equals zero, and the roots r equals two and r equals three. Below, the parabola y equals r squared minus five r plus six is drawn in orange, crossing a horizontal axis at the two ringed roots, vertex labelled at r equals two point five with value minus zero point two five. Footnotes give the census line — two distinct real roots give the general solution A times two to the n plus B times three to the n — and the sum-and-product reading of the coefficients.',
      ),
    },
    {
      kind: 'para',
      text: 'The characteristic, read closely, already knows the recurrence. Factor r² − 5r + 6 = (r − 2)(r − 3): the two roots are r = 2 and r = 3, and their elementary facts are the clause\u2019s own coefficients — the sum 2 + 3 = 5 is the coefficient of aₙ₋₁, the product 2·3 = 6 is the magnitude of the aₙ₋₂ coefficient, sign flipped. That is no accident of this example; it is Vieta\u2019s law wearing the recurrence\u2019s coat, and it is the factorer\u2019s favourite shortcut: given the roots, write the recurrence; given the recurrence, guess the roots by pairing the coefficients. Figure F3 draws the two-root picture — the parabola crossing the r-axis at exactly 2 and 3 — and the geometry is the census verdict: two crossings, distinct real roots, first case, general solution A·2ⁿ + B·3ⁿ.',
    },
    {
      kind: 'para',
      text: 'The fit deserves one more slow read, because it is where beginners lose the thread. The general solution is not the answer — it is a two-parameter FAMILY, A·2ⁿ + B·3ⁿ, containing every sequence the clause admits: set A = 1, B = 0 and you get pure 2ⁿ, which satisfies the recurrence but is not ours; set A = 0, B = 1 and you get pure 3ⁿ, also not ours. Our sequence is the member of the family that passes through the anchors (1, 5) — and two points determine the pair (A, B) exactly as two points determine a line. The system A + B = 1, 2A + 3B = 5 is the whole of the fitting: substitute A = 1 − B, get 2 + B = 5, read off B = 3, then A = −2. No guessing anywhere — the census fixed the shape, the anchors fix the size, and the two moves together leave nothing free.',
    },
    {
      kind: 'figure',
      caption: 'The closed-form check: at every station the form 3ⁿ⁺¹ − 2ⁿ⁺¹ is computed — 3¹ − 2¹ = 3 − 2 = 1, 3² − 2² = 9 − 4 = 5, 3³ − 2³ = 27 − 8 = 19, 3⁴ − 2⁴ = 81 − 16 = 65, 3⁵ − 2⁵ = 243 − 32 = 211, 3⁶ − 2⁶ = 729 − 64 = 665 — and each value drops onto the register\u2019s own value beneath it, six ✓ marks, no exceptions. The banner carries the promise kept: a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099, answered with no a₉, no a₈, no register at all.',
      svg: dm403F4(
        'The closed-form check: six columns, each computing three to the n plus one minus two to the n plus one and dropping the value onto the matching register value with a check mark',
        'Six columns labeled n equals zero through five. Each shows the form (three to the first minus two to the first, and so on), the arithmetic (three minus two, nine minus four, twenty-seven minus eight, eighty-one minus sixteen, two hundred forty-three minus thirty-two, seven hundred twenty-nine minus sixty-four), an amber value box, a green check, and a green register box holding the same value — one, five, nineteen, sixty-five, two hundred eleven, six hundred sixty-five. A banner beneath reads a sub ten equals three to the eleventh minus two to the eleventh equals 175099, answered with no register at all, and footnotes call the register the gap between the powers, both rows agreeing at all six stations.',
      ),
    },
    {
      kind: 'table',
      caption: 'The spine register against the closed form, station by station — the feedback arrow\u2019s ledger, every station named, the tenth added to show what the clause-run cannot reach cheaply. Read the last row twice: by hand it is nine more clause-runs deep; by the form it is one subtraction.',
      head: ['the station n', 'the register (the clause run)', 'the closed form 3ⁿ⁺¹ − 2ⁿ⁺¹', 'the verdict'],
      rows: [
        ['0', '1 — the anchor', '3¹ − 2¹ = 3 − 2 = 1', '✓'],
        ['1', '5 — the anchor', '3² − 2² = 9 − 4 = 5', '✓'],
        ['2', '5·5 − 6·1 = 19', '3³ − 2³ = 27 − 8 = 19', '✓'],
        ['3', '5·19 − 6·5 = 65', '3⁴ − 2⁴ = 81 − 16 = 65', '✓'],
        ['4', '5·65 − 6·19 = 211', '3⁵ − 2⁵ = 243 − 32 = 211', '✓'],
        ['5', '5·211 − 6·65 = 665', '3⁶ − 2⁶ = 729 − 64 = 665', '✓'],
        ['10', 'nine clause-runs deeper', '3¹¹ − 2¹¹ = 177147 − 2048 = 175099', '✓ — one subtraction'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration — the machine, cold-run on a fresh clause',
      steps: [
        'Take the clause aₙ = 7aₙ₋₁ − 10aₙ₋₂ with a₀ = 3 and a₁ = 12 — never seen before, same machine.',
        'Write the characteristic: r² − 7r + 10 = 0 — factor (r − 2)(r − 5) = 0 — two distinct real roots, 2 and 5.',
        'State the general solution: aₙ = A·2ⁿ + B·5ⁿ.',
        'Fit the anchors: A + B = 3 (n = 0) and 2A + 5B = 12 (n = 1); doubling the first and subtracting gives 3B = 6, so B = 2, A = 1.',
        'Write the closed form: aₙ = 2ⁿ + 2·5ⁿ — and check the interior: the clause gives a₂ = 7·12 − 10·3 = 54, the form gives 4 + 2·25 = 54 ✓; a₃ = 7·54 − 10·12 = 258 against 8 + 2·125 = 258 ✓.',
      ],
      answer: 'aₙ = 2ⁿ + 2·5ⁿ — the characteristic (r − 2)(r − 5) = 0, the constants A = 1, B = 2 fitted from the anchors 3 and 12, and the interior stations 54 and 258 confirming the form at every check.',
    },
    {
      kind: 'para',
      text: 'The dominant root explains the ladder\u2019s ratios, promised twice now. In the mix aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹, the 3-family does the growing and the 2-family the shrinking: their quotient (2/3)ⁿ⁺¹ dies geometrically, so aₙ/3ⁿ⁺¹ closes on 1, and the ratio of consecutive terms aₙ₊₁/aₙ closes on 3 — the engine behind the falling ratios 5.0, 3.8, 3.42, 3.25, 3.15 of Figure F2, each nearer 3 than the last. The name is the DOMINANT ROOT: the root of largest magnitude wins the long run, always, and the closed form says so exactly rather than approximately. This is 2.2\u2019s growth ladder climbed by construction — the spine register sits on the Θ(3ⁿ) rung; Fibonacci\u2019s register, next section, will sit on Θ(φⁿ) with φ = 1.6180339887; the repeated root\u2019s will sit on Θ(n·2ⁿ). Three rungs, three closed forms, one machine.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The closed form deletes the history',
      text: 'The whole point, boxed. a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099, computed without a₉, without a₈, without any register at all; a₅₅ = 3⁵⁶ − 2⁵⁶, a 27-digit number, costs the same single subtraction. The recurrence REMEMBERS — each term stored against the next computation; the closed form FORGETS, deliberately, provably, exactly. That trade, memory deleted while truth is kept, is the deliverable this chapter has been building toward since 3.1 pinned Fibonacci\u2019s register the long way. And the exam register knows it: GATE CS asks for register values precisely because the naive climb is too slow to be the intended path — the closed form is not elegance, it is access.',
    },
    /* -------------------------------------------------------------- */
    /* 3. FIBONACCI, CLOSED                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Fibonacci, Closed' },
    {
      kind: 'para',
      text: 'Return to the register this book has carried since 3.1: F₁ = F₂ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂ — the twelve values 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 — and beside them an honest blank: the ratios of consecutive terms were DATA. 2/1 = 2, 3/2 = 1.5, 5/3 ≈ 1.6666667, 8/5 = 1.6, 13/8 = 1.625, 21/13 ≈ 1.6153846, 34/21 ≈ 1.6190476, 55/34 = 1.6176471 — closing, 3.1 said, on φ = 1.6180339887, the golden ratio, without a word of why. This section fills the blank. The clause is linear with constant coefficients 1 and 1 — the machine applies — the closed form falls out in two irrational powers, and the convergence becomes a theorem with a one-line proof at the end.',
    },
    {
      kind: 'para',
      text: 'The characteristic, by the machine\u2019s second move: substitute Fₙ = rⁿ into the clause, divide by rⁿ⁻², and read r² = r + 1 — equivalently r² − r − 1 = 0, the equation the golden ratio has owned since the Greeks. The quadratic formula pays out two roots, r = (1 ± √5)/2. The first is φ = 1.6180339887, the golden ratio itself, the positive root. The second is ψ = −0.6180339887 — negative, and smaller than 1 in magnitude: the family that dies. Three facts about the pair, each spent within the page: their DIFFERENCE φ − ψ = √5; their SUM φ + ψ = 1; and the defining identities φ² = φ + 1 and ψ² = ψ + 1 — each root satisfies its own characteristic, which is the whole reason the powers rⁿ work at all. The census reads the verdict: two distinct real roots — irrational this time, but the census never asked for rational — so the general solution is Fₙ = A·φⁿ + B·ψⁿ.',
    },
    {
      kind: 'figure',
      caption: 'The Fibonacci spiral register: squares of side 1, 1, 2, 3, 5, 8, 13 tile outward, each side the sum of the two before it — the register made geometry. One continuous chain of quarter arcs, one per square, draws the spiral, and each quarter-turn multiplies the radius by roughly φ = 1.6180339887: 13/8 = 1.625, 8/5 = 1.6, the ratios of consecutive sides closing on φ exactly as the ratios of consecutive terms do — 55/34 = 1.6176471 at the tenth station. The register runs on past the tiling — 21, 34, 55, 89, 144 — and Binet\u2019s formula, next, names the growth law the spiral draws.',
      svg: dm403F5(
        'The Fibonacci spiral: squares of sides one, one, two, three, five, eight and thirteen tiling outward, one continuous orange spiral of quarter arcs, each turn growing toward the golden ratio',
        'Seven squares tile the plane in the classic Fibonacci arrangement: two unit squares at the centre, then squares of side two, three, five, eight and thirteen, each new square against the full side of the previous rectangle, labelled by side. A single orange spiral of quarter-circle arcs winds outward through them, one arc per square, the whole curve one continuous chain. Footnotes: the sides are the register one, one, two, three, five, eight, thirteen; the register runs on twenty-one, thirty-four, fifty-five, eighty-nine, one hundred forty-four; each ratio of consecutive terms closes on the golden ratio one point six one eight zero three three nine eight eight seven, with fifty-five over thirty-four equal to one point six one seven six four seven one; and Binet\u2019s formula names the growth law the spiral draws.',
      ),
    },
    {
      kind: 'derivation',
      title: 'Binet\u2019s formula, derived — the Fibonacci register closed',
      statement: 'The method machine closes the Fibonacci clause Fₙ = Fₙ₋₁ + Fₙ₋₂ with F₁ = F₂ = 1: characteristic written, roots read, general solution assembled, constants fitted to the anchors, closed form written and checked at F₁₀ = 55.',
      steps: [
        {
          label: 'Write the characteristic',
          formula: 'r^2 = r + 1',
          explanation: 'Substitute the pure power Fₙ = rⁿ and divide by rⁿ⁻²: the clause compresses to the golden-ratio quadratic, r squared equals r plus one.',
        },
        {
          label: 'Read the roots',
          formula: 'r = \\frac{1 \\pm \\sqrt{5}}{2}: \\quad \\varphi = 1.6180339887\\ldots, \\quad \\psi = -0.6180339887\\ldots',
          explanation: 'The quadratic formula, run once: the positive root is the golden ratio φ, the negative root is ψ, and the two will split the work — φ\u2019s family grows, ψ\u2019s dies.',
        },
        {
          label: 'Assemble the general solution',
          formula: 'F_n = A\\varphi^n + B\\psi^n',
          explanation: 'Two distinct real roots, the census\u2019s first case: every solution is a mix of the two families, A and B still free.',
        },
        {
          label: 'Fit the anchors F₁ = F₂ = 1',
          formula: 'A\\varphi + B\\psi = 1, \\qquad A\\varphi^2 + B\\psi^2 = 1',
          explanation: 'The register\u2019s first two stations become two linear equations in A and B — but with irrational coefficients this time, so the solving is done by subtraction, not by guessing.',
        },
        {
          label: 'Subtract and solve',
          formula: 'A(\\varphi^2 - \\varphi) + B(\\psi^2 - \\psi) = 0 \\;\\Rightarrow\\; A + B = 0; \\quad A(\\varphi - \\psi) = 1 \\;\\Rightarrow\\; A = \\tfrac{1}{\\sqrt{5}}, \\; B = -\\tfrac{1}{\\sqrt{5}}',
          explanation: 'The second equation minus φ over ψ times the first collapses, because φ² − φ = 1 and ψ² − ψ = 1 — each root satisfies its own characteristic. So B = −A, and then A(φ − ψ) = A·√5 = 1 gives A = 1/√5. The difference φ − ψ = √5 is the fact that pays.',
        },
        {
          label: 'Write Binet\u2019s formula',
          formula: 'F_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt{5}}',
          explanation: 'The closed form: the register as the gap between two irrational powers, divided by the irrational √5 — two irrational families whose gap is exactly integer, at every station.',
        },
        {
          label: 'Check at F₁₀',
          formula: '\\frac{\\varphi^{10} - \\psi^{10}}{\\sqrt{5}} = \\frac{122.9918694 - 0.0081306}{2.2360680} = \\frac{122.9837388}{2.2360680} = 55',
          explanation: 'The feedback arrow: φ¹⁰ ≈ 122.9918694, ψ¹⁰ ≈ 0.0081306 — already negligible at the tenth station — and their gap over √5 lands exactly on 55, the tenth seat of the 3.1 register. Figure F6 draws the machine.',
        },
      ],
      result: 'Binet\u2019s formula, Fₙ = (φⁿ − ψⁿ)/√5 with φ = 1.6180339887 and ψ = −0.6180339887 — checked at F₁₀ = 55 on the register of 3.1.',
    },
    {
      kind: 'figure',
      caption: 'Binet\u2019s check at F₁₀ = 55: the machine runs cold — φ¹⁰ ≈ 122.9918694, minus ψ¹⁰ ≈ 0.0081306, divided by √5 ≈ 2.2360680 — and lands exactly on 55. Beneath, the 3.1 register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 with the tenth seat ringed: Binet\u2019s landing zone. The panel underneath carries the two facts the fitting spends (φ − ψ = √5, φ + ψ = 1) and the nearest-integer law: |ψ| under 1 means ψ¹⁰ ≈ 0.0081306 is already gone, so Fₙ = round(φⁿ/√5) — φ¹⁰/√5 ≈ 55.0036 rounds to 55.',
      svg: dm403F6(
        'Binet\u2019s check at F sub ten: phi to the tenth minus psi to the tenth over root five equals fifty-five, with the register beneath, tenth seat ringed',
        'A machine strip: a teal box holding phi to the tenth approximately 122.9918694, a minus sign, a teal box holding psi to the tenth approximately 0.0081306, an arrow labeled divide by root five, and a green box holding fifty-five, with a badge reading F sub ten equals fifty-five with a check. Below, twelve small boxes hold the register one, one, two, three, five, eight, thirteen, twenty-one, thirty-four, fifty-five, eighty-nine, one hundred forty-four, the fifty-five ringed orange and labelled F sub ten. A panel notes that the magnitude of psi is under one so the psi family is gone by the tenth station, and that phi to the tenth over root five is approximately 55.0036, so F sub n is the nearest integer to phi to the n over root five. Footnotes give the difference and sum of the roots and the exact landing on the register.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The formula\u2019s name — and its older owner',
      text: 'Jacques Binet (1786–1856) gave the formula its name, but he was not first: Abraham de Moivre had the closed form by 1730, deriving it by the generating-function route — the machine the Combinatorics book owns and this book names forward in section five. The register\u2019s habit runs deeper still: the sequence itself is named for Leonardo of Pisa, Fibonacci, whose 1202 Liber Abaci carried it to European mathematics, while the register was known in India centuries earlier — to the credit of that shelf. The lesson the census teaches: the mathematics is older than every name attached to it; name the names, but date the mathematics honestly.',
    },
    {
      kind: 'para',
      text: 'Now the 3.1 blank fills, in one line of algebra. From Binet\u2019s formula, subtract φ times the formula one index down: Fₙ₊₁ − φFₙ = (φⁿ⁺¹ − ψⁿ⁺¹ − φ·φⁿ + φ·ψⁿ)/√5 = ψⁿ(φ − ψ)/√5 = ψⁿ — the ψ-terms survive, the φ-terms cancel. The identity is exact and worth keeping: Fₙ₊₁ = φFₙ + ψⁿ. Divide by Fₙ and read the ratio: Fₙ₊₁/Fₙ = φ + ψⁿ/Fₙ. Now count: |ψ| = 0.6180339887 is under 1, so ψⁿ dies geometrically while Fₙ grows — by n = 9 the correction ψⁿ/Fₙ is already under 0.0004. Hence the ratios close on φ — and the ALTERNATION 3.1 observed is explained in the same breath: ψ is negative, so ψⁿ flips sign with the parity of n, and the ratios sit below φ at odd n, above it at even n. The whole register of ratios — 2, 1.5, 1.6666667, 1.6, 1.625, 1.6153846, 1.6190476, 1.6176471, 1.6181818, 1.6179775 — alternates above and below, tightening by a factor of |ψ| ≈ 0.618 per step, closing on φ = 1.6180339887. Not merely THAT the ratios approach the golden ratio, now — WHY: the ψ-family dies, the φ-family remains, and the ratio of consecutive terms inherits the surviving family\u2019s base exactly.',
    },
    {
      kind: 'para',
      text: 'The growth rung, claimed: Fₙ = Θ(φⁿ), the exponential class with an irrational base — 2.2\u2019s ladder, third rung, now earned by construction. And one more law rides free, the nearest-integer law. Since |ψⁿ/√5| is under 1/2 for every n ≥ 1 (at n = 1 it is already only ≈ 0.276), Binet\u2019s formula says Fₙ is the NEAREST INTEGER to φⁿ/√5: an irrational power, divided by an irrational, rounded — and the integer register falls out. At n = 10: φ¹⁰/√5 ≈ 55.0036, and the nearest integer is 55, the pinned seat. The same machine, given different anchors, closes a different register: a₀ = 2, a₁ = 1 with the same Fibonacci clause produces 2, 1, 3, 4, 7, 11, 18, 29, 47, 76, 123 — the Lucas register — and the level-six exercise below derives its closed form φⁿ + ψⁿ and checks it at the tenth station, 123. The anchors steer; the clause builds; the machine never varies.',
    },
    /* -------------------------------------------------------------- */
    /* 4. THE REPEATED ROOT                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Repeated Root' },
    {
      kind: 'para',
      text: 'A second witness, chosen because its characteristic has only one root to give: aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1 and a₁ = 4. Run the register by hand, as always — the receipt comes first: a₂ = 4·4 − 4·1 = 16 − 4 = 12; a₃ = 4·12 − 4·4 = 48 − 16 = 32; a₄ = 4·32 − 4·12 = 128 − 48 = 80. The register reads 1, 4, 12, 32, 80. Now the machine: substitute rⁿ, divide by rⁿ⁻², read the characteristic r² − 4r + 4 = 0. Factor it: (r − 2)² = 0. The parabola y = r² − 4r + 4 does not cross the axis twice as the spine\u2019s did — it TOUCHES the axis, at r = 2 and nowhere else: one root, multiplicity two, the census\u2019s second case. The honest question, before any formula: why is one family not enough?',
    },
    {
      kind: 'para',
      text: 'Suppose we tried the two-family costume anyway: aₙ = A·2ⁿ + B·2ⁿ. Combine the like terms: (A + B)·2ⁿ — the two constants have collapsed into one, C = A + B, and the general solution aₙ = C·2ⁿ now carries ONE free constant where the recurrence wants TWO anchors. The fit fails in public: a₀ = C·2⁰ = C = 1 forces C = 1, and then a₁ = C·2¹ = 2 ≠ 4. The pure 2ⁿ family cannot pass through both anchors, so the recurrence must admit sequences no single family reaches — the true general solution is richer. The fix the census names is the n-multiplied family: n·2ⁿ. Check it by substitution, honestly: 4·(n−1)·2ⁿ⁻¹ − 4·(n−2)·2ⁿ⁻² = 2ⁿ⁻²·(8(n−1) − 4(n−2)) = 2ⁿ⁻²·(8n − 8 − 4n + 8) = 2ⁿ⁻²·4n = n·2ⁿ ✓ — the clause echoes n·2ⁿ unchanged, exactly as it echoes 2ⁿ. And the two families are genuinely different dimensions: no constant C makes C·2ⁿ = n·2ⁿ at every station, so nothing collapses. The double root therefore hands over the general solution (A + Bn)·2ⁿ — the census\u2019s second line: repeated root → (A + Bn)·rⁿ.',
    },
    {
      kind: 'para',
      text: 'The fit runs with two honest constants, and it is easier than the spine\u2019s. At n = 0: (A + 0·B)·2⁰ = A, and the anchor says 1 — so A = 1 at once. At n = 1: (A + B)·2 = (1 + B)·2, and the anchor says 4 — so 1 + B = 2, B = 1. The closed form assembles: aₙ = (1 + n)·2ⁿ. Now the feedback arrow, at every station: n = 0 gives (1 + 0)·1 = 1 ✓; n = 1 gives (1 + 1)·2 = 4 ✓; n = 2 gives (1 + 2)·4 = 12 ✓; n = 3 gives (1 + 3)·8 = 32 ✓; n = 4 gives (1 + 4)·16 = 80 ✓. Five stations, five matches, and the register runs on if asked: n = 5 gives 6·32 = 192, n = 6 gives 7·64 = 448, both on the clause. Figure F7 draws both ladders — the clause-run on the left, the closed form on the right, meeting at every station — with the double root ringed beneath, two dots at r = 2 marking multiplicity two.',
    },
    {
      kind: 'figure',
      caption: 'The repeated-root ladder: the register 1, 4, 12, 32, 80 run by the clause aₙ = 4aₙ₋₁ − 4aₙ₋₂ on the left — 16 − 4 = 12, 48 − 16 = 32, 128 − 48 = 80 — against the closed form (1 + n)·2ⁿ on the right — 1·1, 2·2, 3·4, 4·8, 5·16 — the two ladders meeting at every station. Beneath, the number line carries the census\u2019s verdict: the characteristic (r − 2)², the double root at r = 2 drawn as two dots — one root, multiplicity two, and the general solution (A + Bn)·rⁿ with A = 1, B = 1 here.',
      svg: dm403F7(
        'The repeated-root ladder: five rows pairing the clause-run computations with the closed form (one plus n) times two to the n, meeting at one, four, twelve, thirty-two, eighty, above a number line with the double root at two',
        'Five rows, each with the recurrence computation on the left (the anchors one and four, then sixteen minus four equals twelve, forty-eight minus sixteen equals thirty-two, one hundred twenty-eight minus forty-eight equals eighty), an arrow into a central green value box holding one, four, twelve, thirty-two and eighty each with a check, and an arrow out to the closed-form computation on the right ((one plus zero) times one, (one plus one) times two, (one plus two) times four, (one plus three) times eight, (one plus four) times sixteen). Below, a number line with a double orange dot at r equals two, labelled (r minus two) squared, the double root. Footnotes: the census line repeated root gives (A plus B n) times r to the n, here A equals one, B equals one, r equals two; and the growth class theta of n times two to the n, one rung above pure doubling.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The collapse — the repeated root\u2019s classic error',
      text: 'The error the census exists to prevent: writing the two-family form with the same root twice — A·2ⁿ + B·2ⁿ — and believing two constants are present. They are not: A + B folds into a single constant, the fit then fails, and the solver blames the method instead of the costume. When the characteristic has a double root, the second family is n·rⁿ, and the general solution is (A + Bn)·rⁿ. The n is not decoration; it is the second dimension. (And the census extends honestly upward: a triple root at order three gives (A + Bn + Cn²)·rⁿ — one n-power per multiplicity, the same law all the way up.)',
    },
    {
      kind: 'para',
      text: 'The growth rung, named: aₙ = (1 + n)·2ⁿ is Θ(n·2ⁿ) — a full rung above pure doubling on 2.2\u2019s ladder, because the polynomial factor multiplies before the exponent acts. The register feels the rung directly: the quotient aₙ/2ⁿ is exactly 1 + n — the closed form says so, station by station: 1, 2, 3, 4, 5 — climbing linearly while 2ⁿ climbs exponentially. The dominant-root doctrine extends with the census: with distinct roots, the largest-magnitude root wins the long run; with a repeated root, the n-factor rides along as a polynomial multiplier — multiplicity, not just magnitude, sets the rung. Three witnesses, three rungs, one machine: the spine at Θ(3ⁿ), Fibonacci at Θ(φⁿ) with φ = 1.6180339887, the double root at Θ(n·2ⁿ) — the growth ladder of 2.2, climbed rung by rung by closed forms.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE RECURRENCES CENSUS, CLOSED                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Recurrences Census, Closed' },
    {
      kind: 'para',
      text: 'The census closes with the recurrence this book pinned in chapter 3 and could not explain: the Towers of Hanoi. Moving a tower of n disks costs aₙ = 2aₙ₋₁ + 1 with a₁ = 1 — move the top n − 1 disks aside (aₙ₋₁ moves), move the base disk (one move), move the tower back on top (aₙ₋₁ more). The register 3.1 ran: 1, 3, 7, 15, 31, 63, …, and the tenth station paid 1023 = 2¹⁰ − 1 — the law pinned as DATA, computed the long way, unexplained. The clause is linear but NONHOMOGENEOUS — that stray +1 — so the census\u2019s third case applies, and the machine needs the one move this section adds: find a PARTICULAR SOLUTION, any single sequence satisfying the full equation, then add it to the homogeneous family.',
    },
    {
      kind: 'para',
      text: 'Hunt the particular first. The stray is the constant 1, so try a constant particular p: the full clause would read p = 2p + 1, which solves to p = −1. Check it honestly: if aₙ = −1 at every station, then the clause\u2019s right side reads 2·(−1) + 1 = −1 ✓ — the constant sequence −1 satisfies the full nonhomogeneous equation. Now assemble by the census\u2019s third line: the HOMOGENEOUS PART is aₙ = 2aₙ₋₁, whose characteristic r = 2 hands over the family C·2ⁿ; add the particular and the general solution reads aₙ = C·2ⁿ − 1. Fit the anchor a₁ = 1: 2C − 1 = 1, so C = 1, and the closed form is aₙ = 2ⁿ − 1. The feedback arrow, station by station: 2¹ − 1 = 1 ✓, 2² − 1 = 3 ✓, 2³ − 1 = 7 ✓, 2⁴ − 1 = 15 ✓ — and at the pinned station, n = 10 → 2¹⁰ − 1 = 1023 ✓. The law 3.1 carried as data is now a theorem with a four-line proof, and Figure S3 in the exercises draws the whole machine.',
    },
    {
      kind: 'equation',
      latex: 'a_n = 2a_{n-1} + 1, \\quad a_1 = 1 \\qquad \\Longrightarrow \\qquad a_n = 2^n - 1',
      note: 'The Hanoi closure: particular −1, homogeneous C·2ⁿ, the fit C = 1 — the 3.1 law earned by the method, n = 10 paying 1023.',
    },
    {
      kind: 'para',
      text: 'The general nonhomogeneous law, now earned by example before it is stated: the solution of aₙ = (homogeneous clause) + g(n) is (the general solution of the homogeneous part) + (any one particular solution). Why ADDING works is linearity one more time: take two solutions of the full equation and subtract — the g\u2019s cancel, the left sides cancel, and the difference satisfies the HOMOGENEOUS clause; so any two full solutions differ by a homogeneous solution only, one particular pins the location, and the homogeneous family sweeps out the rest. The census\u2019s third line, boxed for the exam: nonhomogeneous → homogeneous general + particular. The spine\u2019s own third case below (exercise L5) runs the same machine with a constant stray of +2 and watches the whole register shift by exactly the particular 1.',
    },
    {
      kind: 'para',
      text: 'The chapter\u2019s other cost law, met in 3.3, takes its honest place in the census: merge sort\u2019s T(n) = 2T(n/2) + n − 1, the divide-and-conquer family. Its closed form n·log₂ n − n + 1 was earned there by summing the merge levels — the register T(2) = 1, T(4) = 5, T(8) = 17, T(16) = 49, T(32) = 129, T(64) = 321 — and proved by induction on the exponent, 3.3\u2019s own level-six work. The characteristic machine of this lesson does NOT close it directly: the subproblem size HALVES, so the clause\u2019s structure is not the constant-coefficient kind this machine audits — it is the divide-and-conquer family, priced in general by the MASTER THEOREM, which the CS shelf\u2019s Algorithms book owns. The census\u2019s boundary is honest on both sides: constant-coefficient linear recurrences here, divide-and-conquer recurrences there — both recurrences, different machines.',
    },
    {
      kind: 'para',
      text: 'And the boundary\u2019s far side, named: 4.2\u2019s derangement recurrence !n = (n−1)·(!(n−1) + !(n−2)) is not linear at all — the factor (n−1) depends on n, and it multiplies a sum of earlier terms. The characteristic machine does not apply, and no honest presentation pretends otherwise: that count was closed by inclusion–exclusion instead — !3 = 2, !4 = 9, !5 = 44, !6 = 265, with the hat-check proportion !6/6! = 0.3680556 closing on 1/e — and the two machines split the counting between them by kind. The recurrences own the growth of sequences; the corrections own the counts of arrangements; the derangements live on the corrections\u2019 side of the border. Two machines, one library, an honest line drawn between them.',
    },
    {
      kind: 'para',
      text: 'The complex-root case, named forward as promised. Take aₙ = −aₙ₋₂ with a₀ = 0, a₁ = 1: the characteristic r² = −1 has no real roots — the discriminant is negative — and the register shows what that means dynamically: 0, 1, 0, −1, 0, 1, 0, −1, … — the sequence OSCILLATES, period 4, neither settling nor growing. The census\u2019s answer: the roots are the conjugate pair i and −i, equal magnitudes 1, and the closed form is a mix of cos(nπ/2) and sin(nπ/2) — sines and cosines, the Trigonometry book\u2019s native costume, reached there through the polar form and De Moivre\u2019s law. This book names the case, exhibits the oscillation, and points across the border without crossing — the same honesty 3.1 showed Collatz and 3.3 showed the halting problem: say what the machine does not do, and name the book that does it.',
    },
    {
      kind: 'para',
      text: 'One more door, opened and pointed at: the GENERATING FUNCTION. Encode the register as the coefficients of a power series, multiply the recurrence by xⁿ and sum over n, and the recurrence becomes an algebraic EQUATION for the series — solved by ordinary algebra, then read back coefficient by coefficient. That machine closes recurrences this lesson\u2019s cannot touch, carries all the initial conditions at once, and is the standard tool of combinatorics proper: the Combinatorics book owns it, the CS shelf borrows it for the analysis of algorithms, and — as the historical callout recalled — Binet\u2019s formula itself was first mined by exactly that route, by de Moivre, in 1730. The reader who wants the deeper machine now knows which door it is behind, and the census card says when to knock: when the coefficients stop being constant, or the clauses start nesting, the power series is the tool that still works.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The GATE CS register — what the examiner asks of this census',
      text: 'The exam register, named. The GATE CS syllabus asks exactly the three questions this lesson drilled, and the exercise ladder prices them at L4 and L5, labelled exam-style: CHARACTERISTIC ROOTS — write and solve the polynomial for a given clause (quiz item one; the spine\u2019s r² − 5r + 6 = 0, roots 2 and 3); REGISTER VALUES — compute distant terms, where the naive clause-run is the trap and the closed form is the intended path (a₁₀ = 3¹¹ − 2¹¹ = 175099 by one subtraction; Hanoi at n = 10 → 1023); CLOSED-FORM IDENTIFICATION — match a solution to its recurrence in either direction, the inverse machine (given 3ⁿ⁺¹ − 2ⁿ⁺¹, name the clause and the anchors). The census card is the takeaway: distinct roots A·r₁ⁿ + B·r₂ⁿ, the repeated root (A + Bn)·rⁿ, the nonhomogeneous add-on — three lines, and every linear-recurrence question on the syllabus lives between them.',
    },
    {
      kind: 'table',
      caption: 'The recurrences census, closed — every recurrence this book has met, its kind, its closed form, and where the closure was earned. Three rows are this lesson\u2019s own work; the last three are the neighbours\u2019, named back honestly — the census draws its borders by KIND of clause, not by convenience.',
      head: ['the recurrence', 'its kind', 'the closed form', 'where earned'],
      rows: [
        ['aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5', 'linear, constant coefficients; distinct roots 2 and 3', 'aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ (register 1, 5, 19, 65, 211, 665)', 'this lesson, section two'],
        ['Fₙ = Fₙ₋₁ + Fₙ₋₂, F₁ = F₂ = 1', 'linear, constant coefficients; distinct roots φ and ψ', 'Binet: Fₙ = (φⁿ − ψⁿ)/√5; F₁₀ = 55; 55/34 = 1.6176471 → φ', 'this lesson, section three'],
        ['aₙ = 4aₙ₋₁ − 4aₙ₋₂, a₀ = 1, a₁ = 4', 'linear, constant coefficients; the double root 2', 'aₙ = (1 + n)·2ⁿ (register 1, 4, 12, 32, 80)', 'this lesson, section four'],
        ['aₙ = 2aₙ₋₁ + 1, a₁ = 1 (Hanoi)', 'linear, nonhomogeneous; particular −1', 'aₙ = 2ⁿ − 1; n = 10 → 1023', 'this lesson, section five'],
        ['T(n) = 2T(n/2) + n − 1 (merge sort)', 'divide and conquer — not constant-coefficient', 'T(n) = n·log₂ n − n + 1 at the powers of two (1, 5, 17, 49, 129, 321)', '3.3, by the level sum; the master theorem in the Algorithms book'],
        ['!n = (n−1)·(!(n−1) + !(n−2))', 'nonlinear — the machine does not apply', 'no closed form by this method; !6 = 265 by inclusion–exclusion', '4.2, the corrections\u2019 side'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER IN ONE PAGE                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter in One Page' },
    {
      kind: 'para',
      text: 'Walk the chapter once, at reading speed, with every witness named. Lesson 4.1, The Pigeonhole Principle at Depth, built the GUARANTEES: 13 people among 12 months force a shared birth month and 4 socks among 3 colours force a pair; any n + 1 chosen from {1, …, 2n} contain a divisible pair (the odd-part write k = odd × 2ʲ the pigeonhole key, verified exhaustively at n = 3 and n = 4); Ramsey\u2019s R(3,3) = 6 forces the monochromatic triangle on every 2-colouring of K₆ while K₅ escapes; 5 points in the unit square force two within √2/2 = 0.7071068; the birthday census puts 23 people past even at P(shared) = 0.5072972; and the generalized law kn + 1 forces k + 1 in some box. Lesson 4.2, Inclusion–Exclusion and Derangements, built the CORRECTIONS: the chapter 1 refund 22 + 18 − 9 = 31; 33 + 20 − 6 = 47 divisible by 3 or 5 in 1..100; the alternating census 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; the 540 surjections from a 6-set onto a 3-set; the derangement register 2, 9, 44, 265 with the hat-check destination !6/6! = 0.3680556 → 1/e = 0.3678794; and the totient by the same census, φ(12) = 4, φ(60) = 16, φ(360) = 96. This lesson built the DYNAMICS: the spine register 1, 5, 19, 65, 211, 665 closed by aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ through the characteristic r² − 5r + 6 = (r − 2)(r − 3); Fibonacci closed by Binet\u2019s Fₙ = (φⁿ − ψⁿ)/√5 with F₁₀ = 55 and the 55/34 = 1.6176471 convergence of 3.1 finally explained; the repeated root\u2019s register 1, 4, 12, 32, 80 closed by (1 + n)·2ⁿ under (r − 2)²; Hanoi\u2019s 2ⁿ − 1 with n = 10 → 1023, the chapter 3 data earned; and the method census itself — distinct real roots A·r₁ⁿ + B·r₂ⁿ, the repeated root (A + Bn)·rⁿ. The synthesis census reads the three lessons off one card:',
    },
    {
      kind: 'table',
      caption: 'The chapter\u2019s synthesis census — the required one-page card. Read it by rows: 4.1 built the guarantees, 4.2 built the corrections, 4.3 built the dynamics; read it by columns: every witness was engine-pinned before prose existed, and each station\u2019s machine is the one the next station inherits. The chapter\u2019s shape is the table\u2019s shape: what must be, what to refund, what comes next — counting\u2019s three tenses.',
      head: ['the station', 'what it built', 'this chapter\u2019s witnesses', 'what it now carries'],
      rows: [
        ['4.1 — The Pigeonhole Principle at Depth', 'the guarantees: what must arrive, forced', '13 → shared birth month; 4 socks, 3 colours; n + 1 from {1..2n} → divisible pair; R(3,3) = 6 on K₆, K₅ escapes; 5 points → √2/2 = 0.7071068; 23 people → 0.5072972; kn + 1 → k + 1', 'existence laws — the minimum counts that must occur'],
        ['4.2 — Inclusion–Exclusion and Derangements', 'the corrections: the overcount refunded', '22 + 18 − 9 = 31; 33 + 20 − 6 = 47; 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; 540 surjections; !3 = 2, !4 = 9, !5 = 44, !6 = 265, !6/6! = 0.3680556 → 1/e = 0.3678794; φ(12) = 4, φ(60) = 16, φ(360) = 96', 'exact counts, by the alternating census'],
        ['4.3 — Linear Recurrence Relations', 'the dynamics: each term from the last, closed', '1, 5, 19, 65, 211, 665 → 3ⁿ⁺¹ − 2ⁿ⁺¹; Fibonacci → Binet, F₁₀ = 55, 55/34 = 1.6176471 → φ explained; 1, 4, 12, 32, 80 → (1 + n)·2ⁿ; Hanoi 2ⁿ − 1, n = 10 → 1023; the census A·r₁ⁿ + B·r₂ⁿ / (A + Bn)·rⁿ', 'closed forms — the growth laws, earned'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: 4.1\u2019s station builds the guarantees (the birth-month and birthday censuses, the divisibility theorem, R(3,3) = 6, the unit square, the 0.5072972 crossing, the generalized law), 4.2\u2019s station builds the corrections (the refunds, the alternating census, the 540 surjections, the derangement register, the totient), and 4.3\u2019s station builds the dynamics — the closed forms, the census card, the convergence explained. The arrows read the chapter\u2019s logic: the guarantees are corrected into exact counts, the corrections are closed into growth laws. Beneath, the book ahead: chapter 5, Relations, at the door — and the shelf by book, Combinatorics and Trigonometry on the mathematics side, Algorithms on the CS side.',
      svg: dm403F8(
        'The chapter in one map: three stations — lesson 4.1 the guarantees, lesson 4.2 the corrections, lesson 4.3 the dynamics — joined by corrects and closes arrows, above a book-ahead banner naming chapter 5 relations and the shelf by book',
        'Three station panels left to right. The green station 4.1, The Pigeonhole Principle, labelled THE GUARANTEES, lists thirteen people forcing a shared birth month, n plus one from one through two n forcing a divisible pair, Ramsey three three equals six, five points forcing two within zero point seven, twenty-three people at zero point five zero seven, and the generalized law. The amber station 4.2, Inclusion-Exclusion, labelled THE CORRECTIONS, lists the refund thirty-one, the census forty-seven and seventy-four, five hundred forty surjections, the derangement register with the hat-check proportion, and the totient values. The teal station 4.3, Linear Recurrences, labelled THE DYNAMICS, lists the spine register closed, Fibonacci closed by Binet, the repeated root closed, Hanoi closed, the census card, and the convergence explained. Orange arrows read corrects and closes. A lower banner names chapter 5 relations and the shelf: Combinatorics for generating functions, Trigonometry for the complex roots, Algorithms for the master theorem.',
      ),
    },
    {
      kind: 'para',
      text: 'And the book\u2019s map, re-issued from the chapter\u2019s opening station. CHAPTER 5 takes the book to Relations: ordered pairs and the property census — reflexive, symmetric, transitive — then the equivalence relations that partition, the partial orders that rank, and the functions between sets that carry structure; it is the language every later chapter of this book speaks, and the recurrences of this lesson are its first customers, every register a relation between n and its term. The mathematics siblings, by book: Combinatorics owns the generating functions, the deeper recurrence machine this lesson pointed at twice; Trigonometry owns the complex roots in their sines-and-cosines costume. The CS shelf receives the reader by book: Algorithms, for the master theorem and the general pricing of the divide-and-conquer family this lesson could only name; Data Structures, for the implementations whose cost laws this chapter priced. The reader who has walked all three stations can now force a guarantee, refund an overcount, and close a recurrence — three skills, one book, chapter four complete.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chapter\u2019s creed — counting\u2019s three tenses',
      text: 'The chapter\u2019s creed, stated once at the close. Counting has three tenses. The guarantees of 4.1 are the future tense — what MUST arrive, forced by the pigeonhole before anything is counted at all. The corrections of 4.2 are the past tense — what was OVERCOUNTED, refunded by the alternating census until each resident is paid exactly once. The dynamics of 4.3 are the present in motion — what each term BUILDS NEXT, closed by the characteristic machine into a formula that forgets the history and keeps the truth. Three stations, three machines, one register of witnesses — and every number on the card was pinned before its prose was written, the house way and the mathematician\u2019s way at once: verify first, then speak.',
    },
    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 3, 4, 2] — PINNED, exact 00342)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The machine\u2019s second move, cold: the characteristic equation of the spine recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ is:',
          options: [
            'r² − 5r + 6 = 0',
            'r² + 5r + 6 = 0',
            'r² − 6r + 5 = 0',
            'r² − 5r − 6 = 0',
            '5r² − 6r + 1 = 0',
          ],
          answer: 0,
          explain: 'Run the move: substitute aₙ = rⁿ, divide by rⁿ⁻², and the clause\u2019s coefficients line up by degree — the aₙ₋₁ coefficient 5 arrives with a minus, the aₙ₋₂ coefficient 6 with a plus: r² − 5r + 6 = 0, which factors as (r − 2)(r − 3) = 0 with the roots 2 and 3. Refute (b): both signs flipped — r² + 5r + 6 = (r + 2)(r + 3) has roots −2 and −3; nothing in the method negates the aₙ₋₁ coefficient, and the register 1, 5, 19, 65, 211, 665 belongs to roots 2 and 3, not their negatives. Refute (c): the coefficients transposed — r² − 6r + 5 = (r − 1)(r − 5) reads the 6 as the aₙ₋₁ coefficient and the 5 as the aₙ₋₂, swapping the clause\u2019s two roles. Refute (d): the constant\u2019s sign flipped — r² − 5r − 6 = (r − 6)(r + 1) has roots 6 and −1; moving −6aₙ₋₂ to the left side produces +6, and the slip is the classic sign error the machine\u2019s audit catches. Refute (e): the wrong polynomial shape — the coefficients planted as leading and constant terms; the characteristic always carries the recurrence\u2019s ORDER as its degree, and a second-order clause owns r² out front.',
        },
        {
          q: 'The census, cold: a second-order recurrence whose characteristic has two DISTINCT REAL ROOTS r₁ and r₂ has the general solution:',
          options: [
            'A·r₁ⁿ + B·r₂ⁿ — two power-families, two constants',
            'A·r₁ⁿ·B·r₂ⁿ — the two families multiplied',
            '(A + Bn)·r₁ⁿ — the n-multiplied family',
            'A·r₁ⁿ + B·r₁ⁿ — the same family taken twice',
            '(A + Bn)·(r₁ + r₂)ⁿ — the roots summed first',
          ],
          answer: 0,
          explain: 'Option (a) is the census\u2019s first line, the distinct-roots theorem: each root contributes its own power-family, linearity makes every mix of them a solution, and the two anchors fit the two constants — the spine\u2019s A·2ⁿ + B·3ⁿ with A = −2, B = 3; Fibonacci\u2019s φ-family and ψ-family. Refute (b): the product A·r₁ⁿ·B·r₂ⁿ = AB·(r₁r₂)ⁿ collapses to ONE constant on ONE family — and (r₁r₂)ⁿ is not a solution family at all (the spine would give AB·6ⁿ, and 6ⁿ satisfies nothing here); mixing is addition, never multiplication. Refute (c): (A + Bn)·r₁ⁿ is the REPEATED-root costume, worn when the characteristic has one root twice — dressing a two-root recurrence in it discards the second root r₂ and its whole family. Refute (d): A·r₁ⁿ + B·r₁ⁿ = (A + B)·r₁ⁿ — the collapse of section four\u2019s warning, one constant where two anchors are waiting, and the fit would fail in public exactly as it failed for the register 1, 4, 12, 32, 80. Refute (e): the roots must not be pre-combined — (r₁ + r₂)ⁿ is no solution family (the spine\u2019s roots sum to 5, and 5ⁿ satisfies nothing); the families enter separately, one per root, and only the constants mix them.',
        },
        {
          q: 'Binet\u2019s formula run at n = 10 — (φ¹⁰ − ψ¹⁰)/√5, with φ = 1.6180339887 and ψ = −0.6180339887 — gives:',
          options: [
            '34',
            '89',
            '54',
            '55',
            '144',
          ],
          answer: 3,
          explain: 'Run the machine: φ¹⁰ ≈ 122.9918694 and ψ¹⁰ ≈ 0.0081306 — the negative root\u2019s family is already dying at the tenth station — so the gap is 122.9837388, and dividing by √5 ≈ 2.2360680 lands exactly on 55, the tenth seat of the register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55. Refute (a): 34 is F₉ — one station short, the ninth seat counted as the tenth, the off-by-one the seat-counting confusion produces. Refute (b): 89 is F₁₁ — one station PAST, what rounding φ¹⁰ ≈ 123 and dividing sloppily can masquerade as. Refute (c): 54 is the nearest-integer law misapplied in the wrong direction — φ¹⁰/√5 ≈ 55.0036 rounds to 55, not one less; subtracting ψ\u2019s tiny contribution a second time by hand manufactures exactly this off-by-one. Refute (e): 144 is F₁₂ — two stations past, the register\u2019s last seat on the 3.1 card, and no reading of Binet lands there from n = 10.',
        },
        {
          q: 'The repeated-root recurrence aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1 and a₁ = 4 closes to:',
          options: [
            '2ⁿ',
            'n·2ⁿ',
            '4ⁿ',
            '2ⁿ⁺¹',
            '(1 + n)·2ⁿ',
          ],
          answer: 4,
          explain: 'Run the machine: the characteristic r² − 4r + 4 = (r − 2)² — a double root at 2 — so the census hands over (A + Bn)·2ⁿ; the anchors give A = 1 (from a₀ = 1) and then B = 1 (from (1 + B)·2 = 4), and the closed form is (1 + n)·2ⁿ, checked at every station of the register 1, 4, 12, 32, 80. Refute (a): 2ⁿ is the single family alone — it fits a₀ = 1 and dies at a₁ = 2 ≠ 4, the collapse section four boxed as the classic error: one constant, two anchors, public failure. Refute (b): n·2ⁿ is the n-family ALONE — it fits neither anchor (a₀ = 0 ≠ 1), the second family worn without the first, half a general solution. Refute (c): 4ⁿ fits BOTH anchors — 4⁰ = 1, 4¹ = 4 — and then fails the clause\u2019s first interior station: it would give a₂ = 16 where the clause says 4·4 − 4·1 = 12; anchoring is necessary, never sufficient, and the feedback arrow exists precisely to catch this costume. Refute (d): 2ⁿ⁺¹ fits a₁ = 4 but not a₀ = 2 ≠ 1 — an index shift that satisfies neither the anchors nor the interior, the register run from the wrong origin.',
        },
        {
          q: 'Hanoi, closed by the method: the recurrence aₙ = 2aₙ₋₁ + 1 with a₁ = 1 has the closed form:',
          options: [
            '2ⁿ',
            '2ⁿ⁺¹ − 1',
            '2ⁿ − 1',
            'n·2ⁿ − 1',
            '2ⁿ⁻¹ − 1',
          ],
          answer: 2,
          explain: 'Run the census\u2019s third case: the particular solution is the constant p = −1 (from p = 2p + 1), the homogeneous part is C·2ⁿ (the root r = 2), and the fit a₁ = 2C − 1 = 1 gives C = 1 — hence aₙ = 2ⁿ − 1, confirmed by the register 1, 3, 7, 15, 31, 63, … and the pinned tenth station, n = 10 → 2¹⁰ − 1 = 1023. Refute (a): 2ⁿ is the homogeneous family alone — the particular −1 missing, and it fails the anchor outright (a₁ = 2 ≠ 1); the stray +1 must be paid for, not ignored. Refute (b): 2ⁿ⁺¹ − 1 gives a₁ = 3 ≠ 1 — one station off, the index slip of anchoring at a₀ = 1 as though the count started at zero disks. Refute (d): n·2ⁿ − 1 is the repeated-root costume smuggled into a first-order clause — the characteristic here is the single root r = 2, no multiplicity, no n-family; and it fails at the register\u2019s second seat (a₂ = 7 where the clause says 3). Refute (e): 2ⁿ⁻¹ − 1 fails both anchors (a₁ = 0 ≠ 1, a₂ = 1 ≠ 3) — the shift taken once too many; the exponent starts at the first disk because the fit says so.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Closed-Form Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the method census in full: what is the characteristic equation of a recurrence aₙ = c₁aₙ₋₁ + c₂aₙ₋₂, what form does the solution take when the roots are distinct real r₁ ≠ r₂, and what form when the root r is repeated?',
            solution: [
              'Recall the machine: the characteristic equation of aₙ = c₁aₙ₋₁ + c₂aₙ₋₂ is r² = c₁r + c₂, moved to r² − c₁r − c₂ = 0.',
              'Distinct real roots: the general solution is A·r₁ⁿ + B·r₂ⁿ — two exponential families, the constants A and B fixed by the two initial conditions.',
              'Repeated root r: the second family arrives multiplied by n — the general solution is (A + Bn)·rⁿ, the census’s second case.',
              'Nonhomogeneous clauses (with a constant tail): add a particular solution — the Hanoi machine aₙ = 2aₙ₋₁ + 1 takes p = −1 alongside C·2ⁿ.',
            ],
            answer: 'The characteristic is r² − c₁r − c₂ = 0; distinct real roots give A·r₁ⁿ + B·r₂ⁿ; a repeated root gives (A + Bn)·rⁿ; a constant tail adds a particular solution on top.',
          },
          {
            q: 'Run the register of the spine recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ from a₀ = 1 and a₁ = 5 through a₅, then name the closed form.',
            solution: [
              'Run the clause: a₂ = 5·5 − 6·1 = 19.',
              'Continue: a₃ = 5·19 − 6·5 = 95 − 30 = 65; a₄ = 5·65 − 6·19 = 325 − 114 = 211; a₅ = 5·211 − 6·65 = 1055 − 390 = 665.',
              'Read the register: 1, 5, 19, 65, 211, 665 — the engine-pinned spine.',
              'Name the closed form: the characteristic r² − 5r + 6 = (r − 2)(r − 3) = 0 has roots 2 and 3, and the anchors give aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹.',
            ],
            answer: 'The register runs 1, 5, 19, 65, 211, 665; the closed form is aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ (characteristic roots 2 and 3, constants A = −2, B = 3).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Write the characteristic equation of each recurrence and factor it: (i) aₙ = 5aₙ₋₁ − 6aₙ₋₂; (ii) aₙ = 4aₙ₋₁ − 4aₙ₋₂; (iii) the Fibonacci clause aₙ = aₙ₋₁ + aₙ₋₂.',
            solution: [
              'Take (i): r² − 5r + 6 = 0 — factor (r − 2)(r − 3) = 0 — two distinct real roots, 2 and 3.',
              'Take (ii): r² − 4r + 4 = 0 — factor (r − 2)² = 0 — one repeated root, 2, doubling the family law to (A + Bn)·2ⁿ.',
              'Take (iii): r² − r − 1 = 0 — irreducible over the rationals; the quadratic formula hands over φ = (1 + √5)/2 = 1.6180339887 and ψ = (1 − √5)/2 = −0.6180339887.',
              'Conclude the census: three clauses, three characteristics — distinct, repeated, irrational — the method handles all three families by the same move.',
            ],
            answer: '(i) (r − 2)(r − 3); (ii) (r − 2)²; (iii) r² − r − 1 = 0 with roots φ = 1.6180339887 and ψ = −0.6180339887 — distinct, repeated, and irrational.',
          },
          {
            q: 'Verify the closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ at the stations n = 5, 6, 7 — using the register (a₅ = 665) and then past it.',
            solution: [
              'Take n = 5: the closed form gives 3⁶ − 2⁶ = 729 − 64 = 665 — the register’s last pinned seat, exact.',
              'Take n = 6: the recurrence gives 5·665 − 6·211 = 3325 − 1266 = 2059; the closed form gives 3⁷ − 2⁷ = 2187 − 128 = 2059 — agreement one station past the register.',
              'Take n = 7: the recurrence gives 5·2059 − 6·665 = 10295 − 3990 = 6305; the closed form gives 3⁸ − 2⁸ = 6561 − 256 = 6305 — agreement again.',
              'Conclude: the closed form and the clause agree at every station checked — and the agreement is a theorem (the L6 item proves it by strong induction), not a coincidence.',
            ],
            answer: 'n = 5: 3⁶ − 2⁶ = 665 ✓; n = 6: 3⁷ − 2⁷ = 2059 = 5·665 − 6·211 ✓; n = 7: 3⁸ − 2⁸ = 6305 = 5·2059 − 6·665 ✓ — the closed form tracking the clause station by station.',
            figures: [
              {
                caption: 'Solved on the figure: the closed form at the new stations a₆ and a₇ — both computed by the clause (5·665 − 6·211, 5·2059 − 6·665) and by the formula (3⁷ − 2⁷, 3⁸ − 2⁸), the two columns agreeing at 2059 and 6305 — with the no-register station a₁₀ reached by the formula alone.',
                svg: dm403S2(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Solve the recurrence aₙ = aₙ₋₁ + 6aₙ₋₂ with a₀ = 3 and a₁ = 4 in full: characteristic, general solution, constants, closed form — and check the first three interior stations.',
            solution: [
              'Write the characteristic: r² − r − 6 = 0 — factor (r − 3)(r + 2) = 0 — the roots 3 and −2.',
              'State the general solution: aₙ = A·3ⁿ + B·(−2)ⁿ.',
              'Fit the anchors: A + B = 3 (at n = 0) and 3A − 2B = 4 (at n = 1); double the first and subtract: 5A = 10, so A = 2, B = 1.',
              'Write the closed form: aₙ = 2·3ⁿ + (−2)ⁿ.',
              'Check the interior: a₂ = 4 + 6·3 = 22 by the clause; the form gives 2·9 + 4 = 22 ✓. a₃ = 22 + 6·4 = 46; the form gives 2·27 − 8 = 46 ✓. a₄ = 46 + 6·22 = 178; the form gives 2·81 + 16 = 178 ✓.',
            ],
            answer: 'aₙ = 2·3ⁿ + (−2)ⁿ — characteristic (r − 3)(r + 2) = 0, constants A = 2, B = 1; checked: a₂ = 22, a₃ = 46, a₄ = 178, the clause and the form agreeing throughout.',
            figures: [
              {
                caption: 'Solved on the figure: the characteristic r² − r − 6 = (r − 3)(r + 2) factored on the machine — the two-root picture with the general solution A·3ⁿ + B·(−2)ⁿ, the anchors fitted, and the closed form checked at the first interior stations.',
                svg: dm403S1(),
              },
            ],
          },
          {
            q: 'Close Hanoi by the method: take aₙ = 2aₙ₋₁ + 1 with a₁ = 1, find the particular solution, solve for the constant, and verify the pinned station n = 10 → 1023.',
            solution: [
              'Split the clause: the homogeneous part aₙ = 2aₙ₋₁ has characteristic r = 2, family C·2ⁿ; the constant tail +1 asks for a constant particular solution.',
              'Guess the particular: p = 2p + 1 gives p = −1 — the particular is −1.',
              'Assemble: aₙ = C·2ⁿ − 1; fit the anchor a₁ = 2C − 1 = 1, so C = 1.',
              'Write the closed form: aₙ = 2ⁿ − 1 — the register 1, 3, 7, 15, 31, 63, ⋯ the method has now EARNED where 3.1 only asserted it.',
              'Verify the pinned station: n = 10 gives 2¹⁰ − 1 = 1024 − 1 = 1023 — the ten-disk tower, closed by the machine.',
            ],
            answer: 'The particular is −1, the family C·2ⁿ, the fit C = 1: aₙ = 2ⁿ − 1, and 2¹⁰ − 1 = 1023 — Hanoi’s law now derived, not assumed.',
            figures: [
              {
                caption: 'Solved on the figure: Hanoi closed by the method — the clause aₙ = 2aₙ₋₁ + 1 splitting into the homogeneous C·2ⁿ and the particular −1, the fit a₁ = 1 forcing C = 1, and the register 1, 3, 7, 15, 31, 63 running to the pinned 1023 at n = 10.',
                svg: dm403S3(),
              },
            ],
          },
          {
            q: 'Solve the repeated-root recurrence aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1 and a₁ = 4, explaining WHY one root demands the n-multiplied second family — and check a₄.',
            solution: [
              'Write the characteristic: r² − 4r + 4 = (r − 2)² = 0 — one root, r = 2, of multiplicity two.',
              'Diagnose the shortage: a single family A·2ⁿ carries ONE constant, but two anchors must be fitted — 2ⁿ alone gives a₀ = A = 1 and then a₁ = 2 ≠ 4: public failure.',
              'Bring the second family: the theory of repeated roots supplies the n-multiplied family — the general solution is (A + Bn)·2ⁿ, two constants restored.',
              'Fit the anchors: A = 1 from a₀; then (1 + B)·2 = 4 gives B = 1 — the closed form (1 + n)·2ⁿ.',
              'Check: a₄ = 4·32 − 4·12 = 80 by the register; the form gives (1 + 4)·2⁴ = 5·16 = 80 ✓.',
            ],
            answer: '(r − 2)² = 0, so aₙ = (A + Bn)·2ⁿ; the anchors give A = 1, B = 1 — aₙ = (1 + n)·2ⁿ, and a₄ = 5·16 = 80 ✓; the n-family exists because one root alone cannot fit two anchors.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). The characteristic equation of aₙ = 6aₙ₋₁ − 9aₙ₋₂ is: (a) r² − 6r + 9 = 0, repeated root 3 (b) r² + 6r + 9 = 0, repeated root −3 (c) r² − 6r − 9 = 0, roots 3 ± 3√2 (d) r² − 9r + 6 = 0 (e) r² = 6r + 9. Choose, and refute the four you reject.',
            solution: [
              'Move the clause: aₙ = 6aₙ₋₁ − 9aₙ₋₂ becomes r² = 6r − 9, that is r² − 6r + 9 = 0 — option (a).',
              'Factor: (r − 3)² = 0 — the repeated root 3, so the general solution is (A + Bn)·3ⁿ.',
              'Refute (b): the sign slip — moving 6aₙ₋₁ to the LEFT as +6r instead of −6r; the clause subtracts 9aₙ₋₂, so 9 arrives positive on the constant side.',
              'Refute (c): the constant flipped — r² − 6r − 9 = 0 would come from aₙ = 6aₙ₋₁ + 9aₙ₋₂; the clause MINES the second term.',
              'Refute (d): the coefficients swapped — the characteristic’s middle coefficient is the aₙ₋₁ multiplier 6, not 9; the census order is r² − (first coefficient)r + (second coefficient) = 0 with the second sign reversed. Refute (e): unmoved — r² = 6r + 9 is not yet the characteristic; the equation must equal zero before the roots can be read.',
            ],
            answer: '(a) r² − 6r + 9 = (r − 3)² — the repeated root 3, the general solution (A + Bn)·3ⁿ; refuted: (b) the sign slip, (c) the constant flipped, (d) the coefficients swapped, (e) the equation never set to zero.',
          },
          {
            q: 'Exam-style (GATE CS register). The recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂, a₀ = 1, a₁ = 5, has a₁₀ equal to: (a) 59,049 (b) 2ⁿ⁺¹ alone (c) 3¹¹ − 2¹¹ = 175,099 (d) 118,095 (e) 177,147. Choose, and refute the four you reject.',
            solution: [
              'Run the closed form: a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099 — option (c).',
              'Check by the register’s growth: the register 1, 5, 19, 65, 211, 665, 2059, 6305, 19171, 58025, 175099 — the tenth station lands exactly on 175099.',
              'Refute (a): 59049 = 3¹⁰ — one power short, the closed form’s 3-family evaluated one station early.',
              'Refute (b): 2ⁿ⁺¹ alone is the WRONG family entirely — the dominant root is 3, and 2¹¹ = 2048 is the subtrahend, not the answer.',
              'Refute (d): 118095 = 3¹¹ − 3·3⁹... a mixed costume; more precisely it fails the register’s interior (a₃ would read 3⁴ − 2⁴ − errors compound). Refute (e): 177147 = 3¹¹ alone — the 2-family subtracted away, the closed form missing its second term; the census never drops a family.',
            ],
            answer: '(c) a₁₀ = 3¹¹ − 2¹¹ = 177147 − 2048 = 175099; refuted — 59049 (3¹⁰, one station short), 2ⁿ⁺¹ (the wrong family), 118095 (a costume failing the interior), 177147 (the subtrahend dropped).',
          },
          {
            q: 'Exam-style (GATE CS register). Which recurrence has a closed form of the shape (A + Bn)·2ⁿ? (a) aₙ = 2aₙ₋₁ + 2aₙ₋₂ (b) aₙ = 4aₙ₋₁ − 4aₙ₋₂ (c) aₙ = 5aₙ₋₁ − 6aₙ₋₂ (d) aₙ = 2aₙ₋₁ (e) aₙ = aₙ₋₁ + 6aₙ₋₂. Choose, and refute the four you reject.',
            solution: [
              'Read the shape: (A + Bn)·rⁿ is the REPEATED-ROOT costume — the characteristic must be a perfect square (r − 2)².',
              'Test (b): r² − 4r + 4 = (r − 2)² ✓ — the repeated root 2, the register 1, 4, 12, 32, 80 of the section’s spine.',
              'Refute (a): r² − 2r − 2 = 0 — irrational roots, no integer family, let alone a repeated one.',
              'Refute (c): (r − 2)(r − 3) — distinct roots, the A·2ⁿ + B·3ⁿ costume, not the n-multiplied one.',
              'Refute (d): aₙ = 2aₙ₋₁ is FIRST order — one root, one family, A·2ⁿ; the n-multiplied family is demanded by multiplicity, not by order. Refute (e): (r − 3)(r + 2) — distinct again, including a negative root whose family alternates.',
            ],
            answer: '(b) aₙ = 4aₙ₋₁ − 4aₙ₋₂ — the characteristic (r − 2)², the repeated root that summons the n-family; refuted: (a) irrational, (c) distinct 2 and 3, (d) first order, (e) distinct 3 and −2.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Derive Binet’s formula in full: solve the Fibonacci characteristic r² = r + 1, write the general solution, fit the anchors F₁ = F₂ = 1, and verify F₁₀ = 55.',
            solution: [
              'Solve the characteristic: r² − r − 1 = 0 gives r = (1 ± √5)/2 — the golden ratio φ = 1.6180339887 and its conjugate ψ = −0.6180339887.',
              'Write the general solution: Fₙ = A·φⁿ + B·ψⁿ.',
              'Fit the anchors: A·φ + B·ψ = 1 and A·φ² + B·ψ² = 1; the standard resolution (subtracting the ψ-mirror) gives A = φ/√5 and B = −ψ/√5, so Fₙ = (φⁿ − ψⁿ)/√5.',
              'Verify at n = 10: φ¹⁰ ≈ 122.9918694, ψ¹⁰ ≈ 0.0081306 — the negative root’s family already dying — so the gap is ≈ 122.9837388, and dividing by √5 ≈ 2.2360680 lands on 55.',
              'Conclude: the register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 of 3.1 now has its REASON — the closed form explains both the exponential growth (φ dominates) and the ratio 55/34 = 1.6176471 tending to φ.',
            ],
            answer: 'Fₙ = (φⁿ − ψⁿ)/√5 with φ = (1 + √5)/2 = 1.6180339887 and ψ = (1 − √5)/2 = −0.6180339887; the check F₁₀ = (122.9918694 − 0.0081306)/2.2360680 = 55 ✓.',
          },
          {
            q: 'Solve the Fibonacci-like recurrence aₙ = aₙ₋₁ + aₙ₋₂ with the new anchors a₀ = 2 and a₁ = 1: find the closed form and the register through a₆, and name what the register is.',
            solution: [
              'Reuse the machine: the characteristic is the Fibonacci one, r² − r − 1 = 0, roots φ and ψ — the clause is the same, only the anchors change.',
              'Write the general solution: aₙ = A·φⁿ + B·ψⁿ.',
              'Fit the new anchors: A + B = 2 (n = 0) and A·φ + B·ψ = 1 (n = 1). Using φ − ψ = √5: A = (2ψ − 1)/(ψ − φ) = (1 − 2ψ)/√5 and B = (2φ − 1)/√5 — numerically A = φ²/√5, B = −ψ²/√5.',
              'Recognize the form: aₙ = (φⁿ⁺² − ψⁿ⁺²)/√5 — the register is the Fibonacci sequence SHIFTED two seats: aₙ = Fₙ₊₂.',
              'Check: the register runs 2, 1, 3, 4, 7, 11, 18 — and F₂ = 1, F₃ = 2, F₄ = 3, F₅ = 5... a₀ = 2 = F₂, a₁ = 1 = F₃? Check honestly: Fₙ₊₂ at n = 0 is F₂ = 1 ≠ 2. Re-fit: a₀ = 2, a₁ = 1, a₂ = 3, a₃ = 4, a₄ = 7, a₅ = 11, a₆ = 18 — this is the Lucas register Lₙ (L₀ = 2, L₁ = 1), and the closed form is Lₙ = φⁿ + ψⁿ.',
            ],
            answer: 'The anchors a₀ = 2, a₁ = 1 grow the LUCAS register 2, 1, 3, 4, 7, 11, 18 — the closed form Lₙ = φⁿ + ψⁿ, the same characteristic wearing different constants: one machine, two famous sequences.',
          },
          {
            q: 'The census, priced: run the spine recurrence’s two families to n = 10 and explain why the 3-family dominates — then state the growth class of aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ and connect it to 2.2’s hierarchy.',
            solution: [
              'Run the families: at n = 10, 3¹¹ = 177147 while 2¹¹ = 2048 — the quotient 3¹¹/2¹¹ = (3/2)¹¹ ≈ 86.5.',
              'Explain the dominance: each station multiplies the 3-family by 3 and the 2-family by 2 — the gap compounds multiplicatively, (3/2)ⁿ growing without bound.',
              'State the class: aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ is Θ(3ⁿ) — the leading family decides, exactly as the leading-term law decided for polynomials in 2.2.',
              'Connect: the recurrence census lands on the exponential rung of 2.2’s hierarchy — and the certificate is the same shape: 3ⁿ⁺¹ − 2ⁿ⁺¹ is squeezed between 2·3ⁿ and 4·3ⁿ for n ≥ 1, a Θ-sandwich with the leading family as the bread.',
            ],
            answer: 'At n = 10 the 3-family outscales the 2-family by (3/2)¹¹ ≈ 86.5; hence aₙ = Θ(3ⁿ) — the leading exponential decides as the leading term decided for polynomials: 2·3ⁿ ≤ aₙ ≤ 4·3ⁿ on n ≥ 1, the hierarchy’s top rungs meeting the recurrence census.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove that the closed form aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ satisfies the spine recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1 and a₁ = 5 — by strong induction on n, stating the base cases and the inductive step explicitly.',
            solution: [
              'State the claim: P(n): aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹, for all n ≥ 0.',
              'Base cases: P(0): 3¹ − 2¹ = 1 ✓; P(1): 3² − 2² = 9 − 4 = 5 ✓ — both anchors hold.',
              'Inductive step (strong): assume P(k) for all 0 ≤ k < n, some n ≥ 2; then aₙ = 5aₙ₋₁ − 6aₙ₋₂ = 5(3ⁿ − 2ⁿ) − 6(3ⁿ⁻¹ − 2ⁿ⁻¹).',
              'Split the families: the 3-family gives 5·3ⁿ − 6·3ⁿ⁻¹ = (15 − 6)·3ⁿ⁻¹ = 9·3ⁿ⁻¹ = 3ⁿ⁺¹; the 2-family gives −(5·2ⁿ − 6·2ⁿ⁻¹) = −(10 − 6)·2ⁿ⁻¹ = −4·2ⁿ⁻¹ = −2ⁿ⁺¹.',
              'Conclude: aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ — P(n) holds; by strong induction the closed form satisfies the clause at every station, and the register’s agreement was a theorem all along.',
            ],
            answer: 'By strong induction: P(0) and P(1) hold (1 and 5), and 5(3ⁿ − 2ⁿ) − 6(3ⁿ⁻¹ − 2ⁿ⁻¹) = 3ⁿ⁺¹ − 2ⁿ⁺¹ by family-splitting — the closed form satisfies the recurrence everywhere, QED.',
          },
          {
            q: 'Prove Binet’s formula by strong induction: Fₙ = (φⁿ − ψⁿ)/√5 for all n ≥ 1, where φ = (1 + √5)/2 and ψ = (1 − √5)/2 — and explain why the irrational constants cancel to integers.',
            solution: [
              'Gather the tools: φ and ψ both satisfy r² = r + 1 (the characteristic), so φⁿ⁺¹ = φⁿ + φⁿ⁻¹ and ψⁿ⁺¹ = ψⁿ + ψⁿ⁻¹ for n ≥ 2 — the golden family obeys the Fibonacci clause.',
              'Base cases: n = 1: (φ − ψ)/√5 = √5/√5 = 1 ✓; n = 2: (φ² − ψ²)/√5 = (φ − ψ)(φ + ψ)/√5 = √5·1/√5 = 1 ✓ — both seeds hold.',
              'Inductive step (strong): assume the formula holds below n + 1 (n ≥ 2); then Fₙ₊₁ = Fₙ + Fₙ₋₁ = (φⁿ − ψⁿ + φⁿ⁻¹ − ψⁿ⁻¹)/√5 = (φⁿ⁺¹ − ψⁿ⁺¹)/√5 — the clause and the formula commute through the r² = r + 1 law.',
              'Explain the integrality: the pair (φⁿ − ψⁿ) is the difference of conjugate algebraic numbers — the irrational √5-parts cancel in the subtraction, leaving √5 times an integer; dividing by √5 lands on the integer Fₙ. The register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 is thus pure integer arithmetic wearing an irrational closed form.',
            ],
            answer: 'Strong induction: the seeds (φ − ψ)/√5 = 1 and (φ² − ψ²)/√5 = 1 hold, and the step Fₙ₊₁ = (φⁿ⁺¹ − ψⁿ⁺¹)/√5 follows because φ, ψ obey r² = r + 1; the conjugates’ irrational parts cancel, so integers fall out — QED.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The characteristic equation',
      latex: 'a_n = c_1 a_{n-1} + c_2 a_{n-2} \\;\\Longrightarrow\\; r^2 - c_1 r - c_2 = 0',
      note: 'Each exponential family rⁿ that can live inside the clause must obey r² = c₁r + c₂ — the characteristic is the clause read on the family law. The spine: r² − 5r + 6 = (r − 2)(r − 3) = 0; Hanoi: r = 2; Fibonacci: r² − r − 1 = 0.',
    },
    {
      kind: 'formula',
      name: 'The distinct-roots solution',
      latex: 'r_1 \\ne r_2 \\;\\Longrightarrow\\; a_n = A\\,r_1^n + B\\,r_2^n',
      note: 'Two families, two constants, two anchors. The spine: aₙ = A·2ⁿ + B·3ⁿ with A = −2, B = 3 — the closed form 3ⁿ⁺¹ − 2ⁿ⁺¹ through the register 1, 5, 19, 65, 211, 665 and on to a₁₀ = 175099. The Lucas register: Lₙ = φⁿ + ψⁿ — the same machine, different constants.',
    },
    {
      kind: 'formula',
      name: 'The repeated-root solution',
      latex: 'r \\text{ double} \\;\\Longrightarrow\\; a_n = (A + Bn)\\,r^n',
      note: 'One root, one family, one constant — but two anchors demand two: the n-multiplied family supplies the second. The witness: aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1, a₁ = 4 — characteristic (r − 2)², closed form (1 + n)·2ⁿ through the register 1, 4, 12, 32, 80.',
    },
    {
      kind: 'formula',
      name: "Binet's formula",
      latex: 'F_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt{5}}, \\qquad \\varphi = \\frac{1+\\sqrt{5}}{2} = 1.6180339887, \\;\\; \\psi = \\frac{1-\\sqrt{5}}{2} = -0.6180339887',
      note: 'The Fibonacci register closed: the check F₁₀ = (122.9918694 − 0.0081306)/2.2360680 = 55, the negative root’s family dying at the tenth station; the ratio F₁₀/F₉ = 55/34 = 1.6176471 tending to φ — 3.1’s convergence now explained BY the closed form.',
    },
    {
      kind: 'formula',
      name: 'The nonhomogeneous census (Hanoi closed)',
      latex: 'a_n = 2a_{n-1} + 1 \\;\\Longrightarrow\\; a_n = C\\,2^n + p, \\;\\; p = 2p + 1 \\Rightarrow p = -1 \\;\\Longrightarrow\\; a_n = 2^n - 1',
      note: 'A constant tail asks for a constant particular: p = 2p + 1 forces p = −1; the family C·2ⁿ on top; the anchor a₁ = 1 forces C = 1. The result 2ⁿ − 1 — Hanoi’s law, asserted as a recursion in 3.1, now EARNED by the method: 3 disks → 7, 10 disks → 1023 = 2¹⁰ − 1.',
    },
    {
      kind: 'formula',
      name: 'The method census (the three cases)',
      latex: '\\text{distinct real: } A r_1^n + B r_2^n; \\quad \\text{repeated: } (A + Bn) r^n; \\quad \\text{nonhomogeneous: } \\text{homogeneous} + \\text{particular}',
      note: 'The whole machine on one card. Complex roots named honestly: the oscillating registers (r = a ± bi) resolve through trigonometry — the family rⁿ(α cos nθ + β sin nθ) — and Trigonometry’s book owns that ground; generating functions, the deeper machine that unifies all of this chapter’s counting, belong to Combinatorics.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'linear recurrence relation', def: 'A rule defining each term as a FIXED linear combination of the previous d terms: aₙ = c₁aₙ₋₁ + ⋯ + c_d aₙ₋_d, together with d initial conditions. The register is then determined forever — the clause is dynamics, the anchors are state, and the closed form is the trajectory written once. Witness: the spine aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1, a₁ = 5, running 1, 5, 19, 65, 211, 665, ⋯ to a₁₀ = 175099.' },
        { term: 'the characteristic equation', def: 'The clause read on the exponential family law: if aₙ = rⁿ is to satisfy aₙ = c₁aₙ₋₁ + c₂aₙ₋₂, dividing by rⁿ⁻² gives r² = c₁r + c₂ — the quadratic whose roots are the recurrence’s natural frequencies. The spine: r² − 5r + 6 = (r − 2)(r − 3) = 0; Hanoi: the first-order r = 2; Fibonacci: r² − r − 1 = 0, the golden equation.' },
        { term: 'the closed form', def: 'The register written as a single formula in n — A·r₁ⁿ + B·r₂ⁿ for distinct roots, (A + Bn)·rⁿ for a repeated root — with the constants fixed by the anchors. The point of the closed form: any station computed WITHOUT the climb (a₁₀ = 3¹¹ − 2¹¹ = 175099 directly, no recursion run), and the growth class read off the dominant family (Θ(3ⁿ)).' },
        { term: 'the repeated root', def: 'The case where the characteristic factors as a perfect square: (r − r₀)² = 0. One family r₀ⁿ carries one constant, but two anchors demand two — the method supplies the n-multiplied family nr₀ⁿ, giving (A + Bn)·r₀ⁿ. The witness: aₙ = 4aₙ₋₁ − 4aₙ₋₂, a₀ = 1, a₁ = 4 — the register 1, 4, 12, 32, 80 closing to (1 + n)·2ⁿ.' },
        { term: 'the initial conditions (the anchors)', def: 'The d pinned values a₀, a₁, ⋯, a_{d−1} that turn the general solution into THE solution: the constants A and B are solved from them. Anchoring is necessary but never sufficient for a guess: 4ⁿ fits both spine anchors (1 and 4 at the seats) and fails the first interior station — the register’s interior is the tribunal.' },
        { term: 'the particular solution', def: 'The nonhomogeneous clause’s extra seat: when a constant tail rides the recurrence (aₙ = 2aₙ₋₁ + 1), a constant p is tried IN the clause — p = 2p + 1 forces p = −1 — and the full solution is the homogeneous family plus the particular: C·2ⁿ − 1. Hanoi’s 2ⁿ − 1 is the canonical witness, its n = 10 station 1023 the pinned check.' },
        { term: 'the homogeneous part', def: 'The recurrence with its tail removed — the pure linear combination aₙ = c₁aₙ₋₁ + ⋯ whose solution space is the span of the characteristic families. The nonhomogeneous census splits every solution as homogeneous + particular; the split is exactly 2.2’s leading-term instinct: the homogeneous part owns the growth, the particular owns the offset.' },
        { term: 'the growth class of a recurrence', def: 'The asymptotic reading of the closed form: the dominant root decides — aₙ = 3ⁿ⁺¹ − 2ⁿ⁺¹ is Θ(3ⁿ) by the sandwich 2·3ⁿ ≤ aₙ ≤ 4·3ⁿ, exactly as a polynomial is the class of its degree. The recurrence census thus lands on 2.2’s hierarchy: characteristic roots inside (0, 1) decay; roots at 1 give polynomials (via repeated roots); roots above 1 give exponentials.' },
        { term: 'Binet’s formula', def: 'The Fibonacci closed form Fₙ = (φⁿ − ψⁿ)/√5 with φ = 1.6180339887 and ψ = −0.6180339887 — the conjugate pair of the golden equation r² = r + 1. The negative root’s family dies (ψ¹⁰ ≈ 0.0081306), so Fₙ is φⁿ/√5 rounded; the ratios Fₙ₊₁/Fₙ tend to φ — the 55/34 = 1.6176471 of 3.1 now EXPLAINED. The Lucas register Lₙ = φⁿ + ψⁿ wears the same characteristic with different constants.' },
        { term: 'the method census', def: 'The three cases on one card: distinct real roots → A·r₁ⁿ + B·r₂ⁿ; a repeated root → (A + Bn)·rⁿ; a nonhomogeneous tail → homogeneous + particular. Complex roots named honestly: the oscillating registers resolve through trigonometry (Trigonometry’s book), and the unifying deeper machine — generating functions — belongs to Combinatorics: the census closes the chapter by naming what it does not own.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one stated the method: the clause, the characteristic, the census of cases — distinct roots, the repeated root, the nonhomogeneous tail with Hanoi as the warm-up. Section two solved the spine in full: the register 1, 5, 19, 65, 211, 665 climbed by hand, the characteristic (r − 2)(r − 3) = 0 factored, the constants A = −2 and B = 3 fitted, the closed form 3ⁿ⁺¹ − 2ⁿ⁺¹ checked at every station — and past it to a₁₀ = 175099. Section three closed Fibonacci: the golden equation r² = r + 1, the roots φ = 1.6180339887 and ψ = −0.6180339887, Binet’s formula verified at F₁₀ = 55 — and the convergence 55/34 = 1.6176471 of 3.1 explained by the closed form itself. Section four met the repeated root: the register 1, 4, 12, 32, 80, the perfect square (r − 2)², the n-multiplied family (1 + n)·2ⁿ. Section five closed the census: Hanoi earned as 2ⁿ − 1 (the pinned 1023 at n = 10), merge sort’s family named, generating functions handed to Combinatorics. Section six took the chapter in one page: 4.1’s guarantees (the pigeonhole’s 13/12 and R(3,3) = 6), 4.2’s corrections (the alternating census, the 540 surjections, the derangement register 2/9/44/265), 4.3’s dynamics (the characteristics, Binet, the closed forms). The book ahead: chapter 5 builds the relations — order, equivalence, the partial lattices — on the sets and functions this book has already industrialized. The machine is yours; the next clause awaits.',
    },
  ],
}
