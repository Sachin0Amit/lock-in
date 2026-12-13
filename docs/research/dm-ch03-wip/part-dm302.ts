import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm302 seat:     */
/* green-ink / teal / amber family, the induction-census hues; every   */
/* hex pinned by the spec, the cross-seat collision law honored —      */
/* dm302c, never a bare dm)                                            */
/* ------------------------------------------------------------------ */
const dm302c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, computed values
  green: '#16a34a', // vivid green — structure strokes, payable dots, the axes
  teal: '#0d9488', // vivid teal — primes, dominoes, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — connectors, 5-stamps, key pinned values
  orange: '#ea580c', // vivid orange — accent, the next domino, witnesses
  red: '#dc2626', // vivid red — the wall, warnings, unpayable dots
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, 4-stamp fills
  white: '#ffffff',
  paper: '#fffdf5',
}
const f302 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm302 SVG helpers (plain text only — no $, no carets, minus is      */
/* U+2212; the XML law holds: inside these strings, < is &lt; and      */
/* & is &amp;, never raw; the halo variant strokes white BEHIND the    */
/* glyph via paint-order)                                              */
/* ------------------------------------------------------------------ */
const dm302Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm302c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f302}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm302Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm302c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f302}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm302c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm302Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm302c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm302Dot = (x: number, y: number, color = dm302c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm302Circ = (cx: number, cy: number, r: number, color = dm302c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm302Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm302Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm302Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm302c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm302Line(sx, sy, ex, ey, color, w, dash) + dm302Head(x2, y2, ux, uy, color) +
    (both ? dm302Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — disc r = 17, digit ≥ 10.5, dark digit, colour in the ring */
const dm302Badge = (x: number, y: number, s: string, ring = dm302c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm302c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f302}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** filled polygon through points — the triangulation fills */
const dm302Poly = (pts: Array<[number, number]>, fill: string, fillOp: number): string => {
  const s = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return `<polygon points="${s}" fill="${fill}" fill-opacity="${fillOp}" stroke="none"/>`
}

/** code-computed smooth curve through sample points (Catmull-Rom       */
/** converted to cubic Bézier segments)                                 */
const dm302Smooth = (pts: Array<[number, number]>, color: string, w: number, dash = ''): string => {
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const dm302Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two domino machines: weak induction above      */
/* (one domino — the last fallen — tips the next), strong induction    */
/* below (every fallen domino behind, pooled, tips the next)           */
/* ------------------------------------------------------------------ */
const dm302F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE TWO DOMINO MACHINES — WEAK ABOVE, STRONG BELOW', 13, dm302c.ink, 'middle', '700'))
  const domino = (cx: number, g: number, fallen: boolean, color: string): string =>
    fallen
      ? `<rect x="${(cx - 26).toFixed(1)}" y="${(g - 11).toFixed(1)}" width="52" height="11" rx="3" fill="${dm302c.panel2}" stroke="${color}" stroke-width="2.2"/>`
      : `<rect x="${(cx - 8).toFixed(1)}" y="${(g - 54).toFixed(1)}" width="16" height="54" rx="3" fill="${dm302c.white}" stroke="${color}" stroke-width="2.6"/>`
  const xs = [126, 236, 346, 456, 566]
  const names = ['P(1)', 'P(2)', 'P(3)', 'P(k)', 'P(k+1)']
  /* machine A — the weak principle */
  parts.push(dm302Txt(380, 46, 'MACHINE A — THE WEAK PRINCIPLE: THE LAST DOMINO ALONE TIPS THE NEXT', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Line(56, 204, 704, 204, dm302c.green, 3))
  for (let i = 0; i < 5; i++) {
    parts.push(domino(xs[i], 204, i < 4, i === 4 ? dm302c.orange : dm302c.teal))
    parts.push(dm302Txt(xs[i], 226, names[i], 11, i === 4 ? dm302c.orange : dm302c.ink, 'middle', '700'))
  }
  parts.push(dm302Badge(126, 108, '1', dm302c.amber))
  parts.push(dm302Arrow(126, 128, 126, 144, dm302c.amber, 2))
  parts.push(dm302Txt(198, 104, 'the base case: the hand pushes P(1)', 10.5, dm302c.amber, 'start', '700'))
  parts.push(dm302Arrow(468, 178, 548, 178, dm302c.red, 2.4))
  parts.push(dm302Halo(506, 166, 'the step: P(k) alone tips P(k+1)', 10.5, dm302c.red, 'middle', '700'))
  parts.push(dm302Txt(380, 250, 'the hypothesis clause carries ONE case: P(k) → P(k+1)', 10.5, dm302c.tealInk, 'middle'))
  /* machine B — the strong principle */
  parts.push(dm302Txt(380, 288, 'MACHINE B — THE STRONG PRINCIPLE: EVERY FALLEN DOMINO TIPS THE NEXT', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Line(56, 444, 704, 444, dm302c.green, 3))
  for (let i = 0; i < 5; i++) {
    parts.push(domino(xs[i], 444, i < 4, i === 4 ? dm302c.orange : dm302c.teal))
    parts.push(dm302Txt(xs[i], 466, names[i], 11, i === 4 ? dm302c.orange : dm302c.ink, 'middle', '700'))
  }
  parts.push(dm302Rect(96, 372, 390, 24, dm302c.faint, 0.4, dm302c.teal, 1.6))
  parts.push(dm302Txt(291, 389, 'the strong hypothesis: P(1) ∧ P(2) ∧ ⋯ ∧ P(k) — the whole fallen run, pooled', 10, dm302c.tealInk, 'middle', '700'))
  for (let i = 0; i < 4; i++) parts.push(dm302Line(xs[i], 396, xs[i], 412, dm302c.teal, 1.4, '4 3'))
  parts.push(dm302Arrow(490, 384, 548, 404, dm302c.red, 2.6))
  parts.push(dm302Halo(512, 370, 'ALL of them tip P(k+1)', 10.5, dm302c.red, 'start', '700'))
  parts.push(dm302Txt(380, 490, 'the hypothesis clause carries EVERY case: (P(1) ∧ ⋯ ∧ P(k)) → P(k+1)', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(380, 512, 'both machines deliver the same verdict — P(n) for every n — machine B simply carries more fuel in its hypothesis', 10.5, dm302c.ink, 'middle'))
  return dm302Svg(760, 530, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the postage base block (12, 13, 14, 15 paid in 4s  */
/* and 5s) plus the step n = (n − 4) + one more 4, drawn as stamps    */
/* ------------------------------------------------------------------ */
const dm302F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE BASE BLOCK AND THE STEP — THE 4/5 POSTAGE PROOF', 13, dm302c.ink, 'middle', '700'))
  const stamp = (x: number, y: number, v: number): string => {
    const ring = v === 4 ? dm302c.teal : dm302c.amber
    const fill = v === 4 ? dm302c.faint : dm302c.panel
    return (
      `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="34" height="42" rx="4" fill="${fill}" fill-opacity="0.85" stroke="${ring}" stroke-width="2.2"/>` +
      `<text x="${(x + 17).toFixed(1)}" y="${(y + 28).toFixed(1)}" font-family="${f302}" font-size="17" fill="${dm302c.ink}" text-anchor="middle" font-weight="700">${v}</text>`
    )
  }
  const blocks = [
    { n: 12, s: [4, 4, 4] },
    { n: 13, s: [4, 4, 5] },
    { n: 14, s: [4, 5, 5] },
    { n: 15, s: [5, 5, 5] },
  ]
  for (let i = 0; i < 4; i++) {
    const px = 18 + i * 186
    parts.push(dm302Rect(px, 32, 174, 138, dm302c.white, 0.9, dm302c.sep, 1.8))
    parts.push(dm302Txt(px + 87, 54, `n = ${blocks[i].n}`, 12.5, dm302c.tealInk, 'middle', '700'))
    const sx = px + 24
    for (let j = 0; j < 3; j++) parts.push(stamp(sx + j * 46, 66, blocks[i].s[j]))
    parts.push(dm302Txt(px + 87, 136, `${blocks[i].s.join('+')} = ${blocks[i].n}`, 12.5, dm302c.ink, 'middle', '700'))
    parts.push(dm302Txt(px + 87, 156, 'paid — a base case', 10, dm302c.green, 'middle', '700'))
  }
  parts.push(dm302Line(18, 184, 742, 184, dm302c.red, 2))
  parts.push(dm302Line(18, 184, 18, 192, dm302c.red, 2))
  parts.push(dm302Line(742, 184, 742, 192, dm302c.red, 2))
  parts.push(dm302Txt(380, 206, 'THE BASE BLOCK — FOUR WIDE, AS WIDE AS THE STEP’S REACH-BACK', 11, dm302c.red, 'middle', '700'))
  parts.push(dm302Txt(380, 234, 'THE STEP, FOR EVERY n ≥ 16: PAY n − 4 FIRST, THEN ADD ONE MORE 4', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Rect(30, 250, 262, 84, dm302c.panel, 0.6, dm302c.sep, 1.6))
  parts.push(dm302Txt(161, 278, 'pay n − 4 first', 12.5, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(161, 298, 'n − 4 ≥ 12, so the strong', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(161, 314, 'hypothesis has already paid it', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(309, 296, '+', 20, dm302c.orange, 'middle', '700'))
  parts.push(stamp(330, 262, 4))
  parts.push(dm302Txt(392, 296, '=', 20, dm302c.orange, 'middle', '700'))
  parts.push(dm302Rect(414, 250, 200, 84, dm302c.faint, 0.45, dm302c.green, 1.8))
  parts.push(dm302Txt(514, 278, 'n — payable', 13, dm302c.green, 'middle', '700'))
  parts.push(dm302Txt(514, 298, 'the old payment plus one', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(514, 314, 'more 4-cent stamp', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Arrow(624, 292, 702, 292, dm302c.green, 2.4))
  parts.push(dm302Txt(663, 278, 'and on', 10, dm302c.green, 'middle', '700'))
  parts.push(dm302Txt(663, 312, 'forever', 10, dm302c.green, 'middle', '700'))
  parts.push(dm302Txt(380, 358, 'check the first four landings: 16 = 12+4, 17 = 13+4, 18 = 14+4, 19 = 15+4 — each lands exactly on a base', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 378, 'the reach-back law: the step spends n − 4, four seats back — so the block must cover four consecutive values before it starts', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 398, 'the promise: every n ≥ 12 payable — and the wall stands at 11, the largest value the pair 4 and 5 cannot pay', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the not-payable number line: 1, 2, 3, 6, 7, 11 in  */
/* red, the payable green with payments shown, the Frobenius wall      */
/* standing between 11 and 12, and the green band from 12 onward      */
/* ------------------------------------------------------------------ */
const dm302F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE NOT-PAYABLE LINE — THE FROBENIUS WALL AT 11', 13, dm302c.ink, 'middle', '700'))
  const gx = (n: number): number => 60 + n * 40
  const lineY = 176
  const pay: Record<number, string> = { 4: '4', 5: '5', 8: '4+4', 9: '4+5', 10: '5+5', 12: '4+4+4', 13: '4+4+5', 14: '4+5+5', 15: '5+5+5', 16: '12+4' }
  const reds = [1, 2, 3, 6, 7, 11]
  parts.push(dm302Line(40, lineY, 716, lineY, dm302c.green, 3))
  for (let n = 0; n <= 16; n++) {
    parts.push(dm302Line(gx(n), lineY, gx(n), lineY + 7, dm302c.ink, 1.6))
    parts.push(dm302Txt(gx(n), lineY + 26, `${n}`, 10, dm302c.mid, 'middle', '700'))
    if (n === 0) parts.push(dm302Circ(gx(n), lineY - 12, 5.5, dm302c.mid, 2))
    else if (reds.includes(n)) parts.push(dm302Dot(gx(n), lineY - 12, dm302c.red, 6))
    else {
      parts.push(dm302Dot(gx(n), lineY - 12, dm302c.green, 6))
      parts.push(dm302Halo(gx(n), lineY - 30, pay[n], 9.5, dm302c.tealInk, 'middle', '700'))
    }
  }
  parts.push(dm302Txt(60, 96, 'not payable: {1, 2, 3, 6, 7, 11}', 11.5, dm302c.red, 'start', '700'))
  parts.push(dm302Txt(60, 116, 'green = payable, payment shown; 0 = the empty payment', 10.5, dm302c.tealInk, 'start'))
  parts.push(dm302Rect(534, 84, 182, 20, dm302c.green, 0.18, dm302c.green, 1.4))
  parts.push(dm302Txt(625, 98, 'every n ≥ 12 — payable', 10, dm302c.tealInk, 'middle', '700'))
  const wx = gx(11) + 20
  parts.push(`<rect x="${(wx - 3).toFixed(1)}" y="108" width="6" height="130" rx="2" fill="${dm302c.red}" fill-opacity="0.9"/>`)
  parts.push(dm302Txt(wx, 226, 'the Frobenius wall: 11 = 4·5 − 4 − 5', 10.5, dm302c.red, 'middle', '700'))
  parts.push(dm302Txt(wx, 242, 'the largest unpayable value', 10, dm302c.red, 'middle'))
  parts.push(dm302Txt(380, 274, 'below the wall the register is honest: 6 of the 16 values shown are unpayable — three below both stamps (1, 2, 3), two middle failures (6, 7), and the wall itself (11)', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 294, 'Sylvester’s count: (4−1)(5−1)/2 = 6 unpayable values in all — and the Frobenius formula ab − a − b prices the top of them at 11', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 314, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the first-n-odds staircase: 1+3+5+7+9 = 25 = 5²  */
/* as nested L-shapes, with the running ledger and the telescoping    */
/* identity (n+1)² − n² = 2n+1 spelt out                              */
/* ------------------------------------------------------------------ */
const dm302F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE FIRST-n-ODDS STAIRCASE — 1+3+5+7+9 = 25 = 5²', 13, dm302c.ink, 'middle', '700'))
  const ox = 88, oy = 48, c = 30
  const bandFill = [dm302c.faint, dm302c.teal, dm302c.green, dm302c.amber, dm302c.orange]
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 5; i++) {
      const b = Math.max(i, j)
      parts.push(dm302Rect(ox + i * c, oy + j * c, c, c, bandFill[b], 0.55, dm302c.ink, 1.2))
    }
  }
  const legend = [
    { t: '+1 — the first cell', c: dm302c.faint },
    { t: '+3 — the L to 2×2 = 4', c: dm302c.teal },
    { t: '+5 — the L to 3×3 = 9', c: dm302c.green },
    { t: '+7 — the L to 4×4 = 16', c: dm302c.amber },
    { t: '+9 — the L to 5×5 = 25', c: dm302c.orange },
  ]
  for (let k = 0; k < 5; k++) {
    parts.push(dm302Rect(252, 62 + k * 28, 16, 16, legend[k].c, 0.8, dm302c.ink, 1.2))
    parts.push(dm302Txt(276, 75 + k * 28, legend[k].t, 10.5, dm302c.ink, 'start', '600'))
  }
  const ledger = [
    '1 = 1²',
    '1+3 = 4 = 2²',
    '1+3+5 = 9 = 3²',
    '1+3+5+7 = 16 = 4²',
    '1+3+5+7+9 = 25 = 5² — the witness',
    'the next L adds 11 → 36 = 6²',
  ]
  for (let k = 0; k < 6; k++) parts.push(dm302Txt(500, 68 + k * 26, ledger[k], 11, k === 4 ? dm302c.tealInk : dm302c.ink, 'start', k === 4 ? '700' : '600'))
  parts.push(dm302Rect(88, 218, 672, 60, dm302c.panel, 0.5, dm302c.sep, 1.6))
  parts.push(dm302Txt(424, 242, 'THE TELESCOPING IDENTITY: (n+1)² − n² = 2n+1 — EACH L-SHAPE IS THE NEXT ODD', 11, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(424, 262, '25 − 16 = 9,  16 − 9 = 7,  9 − 4 = 5,  4 − 1 = 3,  1 − 0 = 1 — the differences ARE the odds, read downward', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(380, 300, 'the stations: at n = 5 the square is 25 = 5²; at n = 10 the tenth L adds 19 and the square is 100 = 10²', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 318, 'the weak costume wins this law: each ledger row is the row above it plus one L — the predecessor alone, telescoping', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 334, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the FTA decomposition tree: 30 = 2·15 → 15 = 3·5, */
/* with the sibling witnesses 60 = 2²·3·5, 360 = 2³·3²·5 and 97 prime */
/* ------------------------------------------------------------------ */
const dm302F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE FTA DECOMPOSITION TREE — 30 = 2·15 → 15 = 3·5', 13, dm302c.ink, 'middle', '700'))
  const node = (cx: number, cy: number, s: string, prime: boolean): string => {
    const ring = prime ? dm302c.teal : dm302c.orange
    const fill = prime ? dm302c.faint : dm302c.panel2
    return (
      dm302Rect(cx - 27, cy - 17, 54, 34, fill, 0.55, ring, 2.4) +
      dm302Txt(cx, cy + 5, s, 14, dm302c.ink, 'middle', '700')
    )
  }
  parts.push(dm302Line(180, 89, 100, 140, dm302c.ink, 2))
  parts.push(dm302Line(180, 89, 264, 140, dm302c.ink, 2))
  parts.push(dm302Line(264, 177, 206, 224, dm302c.ink, 2))
  parts.push(dm302Line(264, 177, 326, 224, dm302c.ink, 2))
  parts.push(node(180, 72, '30', false))
  parts.push(node(100, 158, '2', true))
  parts.push(node(264, 158, '15', false))
  parts.push(node(206, 242, '3', true))
  parts.push(node(326, 242, '5', true))
  parts.push(dm302Txt(88, 118, 'step 1: 30 = 2 · 15', 10.5, dm302c.mid, 'start', '700'))
  parts.push(dm302Txt(284, 206, 'step 2: 15 = 3 · 5', 10.5, dm302c.mid, 'start', '700'))
  parts.push(dm302Txt(180, 292, 'the leaves multiply: 30 = 2·3·5', 12, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(180, 312, 'two steps, three prime leaves — the strong step made visible', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Rect(430, 40, 310, 96, dm302c.white, 0.9, dm302c.sep, 1.6))
  parts.push(dm302Txt(585, 62, '60 = 2²·3·5', 13, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(585, 84, 'the tree: 60 → 2·30 → 2·2·15 → 2·2·3·5', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(585, 104, 'four leaves, collected into 2²·3·5', 10, dm302c.mid, 'middle'))
  parts.push(dm302Rect(430, 144, 310, 108, dm302c.white, 0.9, dm302c.sep, 1.6))
  parts.push(dm302Txt(585, 166, '360 = 2³·3²·5', 13, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(585, 188, 'the tree: 360 → 2·180 → 2·2·90 → 2·2·2·45', 10, dm302c.ink, 'middle'))
  parts.push(dm302Txt(585, 206, '→ 2·2·2·3·15 → 2·2·2·3·3·5', 10, dm302c.ink, 'middle'))
  parts.push(dm302Txt(585, 240, 'six leaves, collected into 2³·3²·5', 10, dm302c.mid, 'middle'))
  parts.push(dm302Rect(430, 260, 310, 88, dm302c.white, 0.9, dm302c.sep, 1.6))
  parts.push(dm302Txt(585, 284, '97 — prime', 13, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(585, 306, 'no divisor from 2 to 96', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(585, 326, 'its own one-leaf factorization', 10, dm302c.mid, 'middle'))
  parts.push(dm302Txt(380, 372, 'every split lands on strictly smaller nodes — from 30 the proof reaches back to 2 and to 15, not to 29 — and that is why the costume is strong', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 392, 'well-foundedness guarantees every branch terminates at prime leaves: there is no infinite descending chain of factors — the anchor again', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 408, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the fan triangulation: the pentagon in 3          */
/* triangles (2 diagonals), the decagon in 8 (7 diagonals), the       */
/* interior-angle law (n−2)·180° spelt out                            */
/* ------------------------------------------------------------------ */
const dm302F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE FAN TRIANGULATION — n − 2 TRIANGLES FROM ONE VERTEX', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(380, 44, 'n − 3 diagonals from a single vertex; each new diagonal opens one triangle; the count is n − 2', 10.5, dm302c.mid, 'middle'))
  const poly = (cx: number, cy: number, n: number, r: number): Array<[number, number]> => {
    const pts: Array<[number, number]> = []
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)])
    }
    return pts
  }
  const fills = [dm302c.faint, dm302c.teal, dm302c.green, dm302c.amber, dm302c.orange]
  /* the pentagon: 2 diagonals, 3 triangles */
  const P = poly(170, 210, 5, 104)
  for (let i = 1; i <= 3; i++) parts.push(dm302Poly([P[0], P[i], P[i + 1]], fills[i - 1], 0.35))
  for (let i = 0; i < 5; i++) parts.push(dm302Line(P[i][0], P[i][1], P[(i + 1) % 5][0], P[(i + 1) % 5][1], dm302c.ink, 2.6))
  parts.push(dm302Line(P[0][0], P[0][1], P[2][0], P[2][1], dm302c.red, 2))
  parts.push(dm302Line(P[0][0], P[0][1], P[3][0], P[3][1], dm302c.red, 2))
  for (let i = 0; i < 5; i++) parts.push(dm302Dot(P[i][0], P[i][1], dm302c.ink, 4.5))
  parts.push(dm302Txt(170, 352, 'the pentagon: 5 − 2 = 3 triangles', 12, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(170, 372, 'interior: 3·180° = 540°', 11, dm302c.ink, 'middle', '700'))
  /* the decagon: 7 diagonals, 8 triangles */
  const D = poly(560, 210, 10, 104)
  for (let i = 1; i <= 8; i++) parts.push(dm302Poly([D[0], D[i], D[i + 1]], fills[(i - 1) % 5], 0.3))
  for (let i = 0; i < 10; i++) parts.push(dm302Line(D[i][0], D[i][1], D[(i + 1) % 10][0], D[(i + 1) % 10][1], dm302c.ink, 2.2))
  for (let i = 2; i <= 8; i++) parts.push(dm302Line(D[0][0], D[0][1], D[i][0], D[i][1], dm302c.red, 1.6))
  for (let i = 0; i < 10; i++) parts.push(dm302Dot(D[i][0], D[i][1], dm302c.ink, 3.6))
  parts.push(dm302Txt(560, 352, 'the decagon: 10 − 2 = 8 triangles', 12, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(560, 372, 'interior: 8·180° = 1440°', 11, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(380, 398, 'the regular pentagon’s angles run 108° each (5 × 108° = 540°); the regular decagon’s run 144° each (10 × 144° = 1440°) — the fan dissects the same totals', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 418, 'the direct costume: the fan builds all n − 2 triangles in one chain from one vertex — no induction needed for existence; counting the ways is Combinatorics’s street', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 436, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the descent ladder: √2’s least-denominator        */
/* machine, rung after shrinking rung, landing on the well-ordering  */
/* floor                                                              */
/* ------------------------------------------------------------------ */
const dm302F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE DESCENT LADDER — √2’s LEAST-DENOMINATOR MACHINE', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Rect(24, 40, 330, 330, dm302c.panel, 0.5, dm302c.sep, 1.6))
  parts.push(dm302Txt(189, 64, 'the assumption', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(189, 86, '√2 = a/b — with b ≥ 1', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(189, 116, 'the bounds', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(189, 138, 'b &lt; a &lt; 2b, since 1 &lt; √2 &lt; 2', 12, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(189, 168, 'the machine', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(189, 190, '√2 = (2b − a)/(a − b)', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(189, 212, 'checked: b(2b − a) = a(a − b)', 10.5, dm302c.mid, 'middle'))
  parts.push(dm302Txt(189, 228, 'rearranges to 2b² = a²', 10.5, dm302c.mid, 'middle'))
  parts.push(dm302Txt(189, 258, 'the shrink', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(189, 280, '0 &lt; a − b &lt; b — the new denominator', 11.5, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(189, 298, 'is a smaller positive integer, every rung', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(189, 328, '√2 = 1.4142136 (7dp)', 12, dm302c.red, 'middle', '700'))
  parts.push(dm302Txt(189, 348, 'between 7/5 = 1.4 and 3/2 = 1.5 — 1.4’s register', 10, dm302c.mid, 'middle'))
  /* the ladder */
  const rungs = [
    '(a, b) — denominator b',
    '(2b − a, a − b) — denominator a − b, smaller',
    'the machine runs again — smaller still',
    'and again: b > b₁ > b₂ > ⋯, forever',
  ]
  for (let i = 0; i < 4; i++) {
    const y = 74 + i * 62
    parts.push(dm302Rect(392, y, 320, 40, dm302c.faint, 0.45, dm302c.teal, 1.8))
    parts.push(dm302Txt(552, y + 25, rungs[i], 11, dm302c.ink, 'middle', i === 3 ? '700' : '600'))
    if (i < 3) parts.push(dm302Arrow(552, y + 40, 552, y + 60, dm302c.red, 2.4))
  }
  parts.push(dm302Line(388, 330, 732, 330, dm302c.green, 4))
  parts.push(dm302Txt(560, 352, 'WELL-ORDERING — no infinite descending chain', 11, dm302c.green, 'middle', '700'))
  parts.push(dm302Txt(560, 370, 'of positive integers: the ladder cannot continue', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(560, 388, '— so no representation ever started', 10.5, dm302c.tealInk, 'middle'))
  parts.push(dm302Txt(380, 420, 'the echo, run on the honest 7/5 = 1.4: the machine returns 3/2, then 1/1 — denominators 5, 2, 1 — and then demands a rung below 1, which the floor forbids', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 440, 'had 7/5 equalled √2, every rung would have to equal √2 as well — and the ladder would never stop descending: contradiction', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the proof-census table-figure: six methods ×      */
/* when each wins, with this chapter’s own witnesses in the third     */
/* column                                                             */
/* ------------------------------------------------------------------ */
const dm302F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'THE PROOF CENSUS — SIX METHODS, SIX WINNING CONDITIONS', 13, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(96, 48, 'the method', 11, dm302c.mid, 'middle', '700'))
  parts.push(dm302Txt(330, 48, 'when it wins', 11, dm302c.mid, 'middle', '700'))
  parts.push(dm302Txt(614, 48, 'this chapter’s witness', 11, dm302c.mid, 'middle', '700'))
  parts.push(dm302Line(22, 56, 738, 56, dm302c.ink, 2))
  const rows = [
    { m: 'direct', c: dm302c.teal, w: ['the object builds in', 'one forward chain'], x: ['the fan triangulation:', 'n − 2 triangles in a pass'] },
    { m: 'contrapositive', c: dm302c.green, w: ['P → Q resists;', 'not-Q → not-P flows'], x: ['1.4: if n² is even,', 'then n is even'] },
    { m: 'contradiction', c: dm302c.mid, w: ['the negation is concrete', 'and short-lived'], x: ['√2 irrational — the both-even', 'pair dies at lowest terms (1.4)'] },
    { m: 'weak induction', c: dm302c.amber, w: ['the step needs only', 'the previous case'], x: ['the odds law:', 'k² + 2k + 1 = (k+1)²'] },
    { m: 'strong induction', c: dm302c.orange, w: ['the step decomposes n', 'into smaller pieces'], x: ['the postage register: n = (n−4) + 4;', 'the FTA existence'] },
    { m: 'minimal counterexample', c: dm302c.red, w: ['the least offender breaks', 'its own minimality'], x: ['the √2 descent ladder;', 'the FTA by least offender (L6)'] },
  ]
  for (let i = 0; i < 6; i++) {
    const y = 64 + i * 62
    parts.push(dm302Rect(22, y, 148, 50, rows[i].c, 0.16, rows[i].c, 1.6))
    parts.push(dm302Txt(96, y + 30, rows[i].m, 11, dm302c.ink, 'middle', '700'))
    parts.push(dm302Txt(186, y + 21, rows[i].w[0], 10.5, dm302c.ink, 'start'))
    parts.push(dm302Txt(186, y + 39, rows[i].w[1], 10.5, dm302c.ink, 'start'))
    parts.push(dm302Txt(458, y + 21, rows[i].x[0], 10.5, dm302c.tealInk, 'start'))
    parts.push(dm302Txt(458, y + 39, rows[i].x[1], 10.5, dm302c.tealInk, 'start'))
  }
  parts.push(dm302Txt(380, 456, 'the census law: THE STEP CHOOSES THE COSTUME — ask what the step spends before writing line one', 11, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(380, 476, 'predecessor only (weak) · smaller pieces at any distance (strong) · the leastness of the least offender (descent) · one forward chain (direct)', 10.5, dm302c.tealInk, 'middle'))
  return dm302Svg(760, 494, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — a postage value paid two ways: 20 as five 4s  */
/* and again as four 5s                                               */
/* ------------------------------------------------------------------ */
const dm302S1 = (): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'S1 — TWENTY CENTS, PAID TWO WAYS', 13, dm302c.ink, 'middle', '700'))
  const stamp = (x: number, y: number, v: number): string => {
    const ring = v === 4 ? dm302c.teal : dm302c.amber
    const fill = v === 4 ? dm302c.faint : dm302c.panel
    return (
      `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="30" height="36" rx="4" fill="${fill}" fill-opacity="0.85" stroke="${ring}" stroke-width="2"/>` +
      `<text x="${(x + 15).toFixed(1)}" y="${(y + 24).toFixed(1)}" font-family="${f302}" font-size="15" fill="${dm302c.ink}" text-anchor="middle" font-weight="700">${v}</text>`
    )
  }
  for (let i = 0; i < 5; i++) parts.push(stamp(150 + i * 40, 46, 4))
  parts.push(dm302Txt(150, 104, '4+4+4+4+4 = 20', 12.5, dm302c.ink, 'start', '700'))
  parts.push(dm302Txt(150, 122, 'five 4s — 20 cents, paid one way', 10.5, dm302c.mid, 'start'))
  for (let i = 0; i < 4; i++) parts.push(stamp(150 + i * 40, 140, 5))
  parts.push(dm302Txt(150, 198, '5+5+5+5 = 20', 12.5, dm302c.ink, 'start', '700'))
  parts.push(dm302Txt(150, 216, 'four 5s — the same value, paid again', 10.5, dm302c.mid, 'start'))
  parts.push(dm302Rect(410, 40, 330, 196, dm302c.panel, 0.5, dm302c.sep, 1.6))
  parts.push(dm302Txt(575, 66, 'the lesson of the two payments:', 11.5, dm302c.tealInk, 'middle', '700'))
  parts.push(dm302Txt(575, 92, 'payments are NOT unique — the register', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 110, 'records payable-or-not, never WHICH', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 138, 'the theorem builds ONE payment (the', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 156, 'step adds a 4 to an earlier one); any', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 174, 'other payment is equally legal', 11, dm302c.ink, 'middle'))
  parts.push(dm302Txt(575, 204, 'another: 24 = 4+4+4+4+4+4 = 4+5+5+5+5', 10.5, dm302c.mid, 'middle', '700'))
  return dm302Svg(760, 260, 'Twenty cents paid two ways: five 4-cent stamps and four 5-cent stamps, both summing to 20', 'Two rows of stamps. The first row shows five teal 4-stamps with the sum 4+4+4+4+4 = 20; the second shows four amber 5-stamps with the sum 5+5+5+5 = 20. A side panel states that payments are not unique, that the register records payable or not rather than which payment, that the theorem’s step builds one payment by adding a 4 to an earlier one, and that 24 is likewise paid both as six 4s and as one 4 plus four 5s.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the base block verified in stamps:            */
/* 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5, each checked       */
/* ------------------------------------------------------------------ */
const dm302S2 = (): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'S2 — THE BASE BLOCK, VERIFIED IN STAMPS', 13, dm302c.ink, 'middle', '700'))
  const stamp = (x: number, y: number, v: number): string => {
    const ring = v === 4 ? dm302c.teal : dm302c.amber
    const fill = v === 4 ? dm302c.faint : dm302c.panel
    return (
      `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="26" height="32" rx="4" fill="${fill}" fill-opacity="0.85" stroke="${ring}" stroke-width="2"/>` +
      `<text x="${(x + 13).toFixed(1)}" y="${(y + 21).toFixed(1)}" font-family="${f302}" font-size="13" fill="${dm302c.ink}" text-anchor="middle" font-weight="700">${v}</text>`
    )
  }
  const blocks = [
    { n: 12, s: [4, 4, 4] },
    { n: 13, s: [4, 4, 5] },
    { n: 14, s: [4, 5, 5] },
    { n: 15, s: [5, 5, 5] },
  ]
  for (let i = 0; i < 4; i++) {
    const px = 20 + i * 186
    parts.push(dm302Rect(px, 34, 174, 124, dm302c.white, 0.9, dm302c.sep, 1.6))
    parts.push(dm302Txt(px + 87, 54, `n = ${blocks[i].n}`, 12, dm302c.tealInk, 'middle', '700'))
    for (let j = 0; j < 3; j++) parts.push(stamp(px + 27 + j * 40, 64, blocks[i].s[j]))
    parts.push(dm302Txt(px + 87, 124, `${blocks[i].s.join('+')} = ${blocks[i].n}`, 12, dm302c.ink, 'middle', '700'))
    parts.push(dm302Txt(px + 87, 146, 'verified — a base', 10, dm302c.green, 'middle', '700'))
  }
  parts.push(dm302Txt(380, 186, 'four wide — the width of the step’s reach-back: the first four landings are 16 → 12, 17 → 13, 18 → 14, 19 → 15', 10.5, dm302c.ink, 'middle'))
  parts.push(dm302Txt(380, 206, 'narrower blocks stall: one base leaves 13 unproved (n = 17 needs it); three leave 15 unproved (n = 19 needs it)', 10.5, dm302c.red, 'middle'))
  return dm302Svg(760, 226, 'The base block verified in stamps: 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5 and 15 = 5+5+5, four panels wide', 'Four stamp panels: 12 as three 4-stamps, 13 as 4-4-5, 14 as 4-5-5, 15 as three 5-stamps, each with its sum verified. Footnotes state that the block is four wide because the step reaches back four, and that narrower blocks stall — one base leaves 13 unproved, three leave 15 unproved.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the odds square, drawn: the 5×5 with its L    */
/* sizes, and the 10×10 with the tenth L of 19 cells highlighted       */
/* ------------------------------------------------------------------ */
const dm302S3 = (): string => {
  const parts: string[] = []
  parts.push(dm302Txt(380, 18, 'S3 — THE ODDS SQUARE, DRAWN: 25 = 5² AND 100 = 10²', 13, dm302c.ink, 'middle', '700'))
  const bandFill = [dm302c.faint, dm302c.teal, dm302c.green, dm302c.amber, dm302c.orange]
  const ox = 70, oy = 52, c = 30
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 5; i++) {
      parts.push(dm302Rect(ox + i * c, oy + j * c, c, c, bandFill[Math.max(i, j)], 0.5, dm302c.ink, 1.1))
    }
  }
  parts.push(dm302Txt(232, 46, 'the Ls:', 10, dm302c.tealInk, 'start', '700'))
  for (let b = 0; b < 5; b++) parts.push(dm302Txt(232, oy + b * c + 20, `${2 * b + 1}`, 11, dm302c.tealInk, 'start', '700'))
  parts.push(dm302Txt(145, 228, '1+3+5+7+9 = 25 = 5² — n = 5', 11.5, dm302c.ink, 'middle', '700'))
  const qx = 320, qy = 44, q = 13
  for (let j = 0; j < 10; j++) {
    for (let i = 0; i < 10; i++) {
      parts.push(dm302Rect(qx + i * q, qy + j * q, q, q, bandFill[Math.max(i, j) % 5], 0.5, dm302c.ink, 0.7))
    }
  }
  parts.push(dm302Txt(385, 198, 'at n = 10: 100 = 10² — ten Ls, 100 cells', 11.5, dm302c.ink, 'middle', '700'))
  parts.push(dm302Txt(500, 74, 'the tenth L adds 19 cells —', 10.5, dm302c.red, 'start', '700'))
  parts.push(dm302Txt(500, 92, 'the outer band of the 10×10 square', 10.5, dm302c.red, 'start'))
  parts.push(dm302Arrow(494, 84, 452, 96, dm302c.red, 1.8))
  parts.push(dm302Txt(500, 132, 'the stations, both engine-pinned:', 10.5, dm302c.ink, 'start', '700'))
  parts.push(dm302Txt(500, 152, '25 = 5² at n = 5; 100 = 10² at n = 10', 10.5, dm302c.ink, 'start'))
  parts.push(dm302Txt(500, 184, 'the weak step at n = 10:', 10.5, dm302c.tealInk, 'start', '700'))
  parts.push(dm302Txt(500, 204, '81 + 19 = 100 — the ninth square', 10.5, dm302c.tealInk, 'start'))
  parts.push(dm302Txt(500, 224, 'plus the tenth L', 10.5, dm302c.tealInk, 'start'))
  parts.push(dm302Txt(380, 252, 'one law, two squares: the count of odds IS the root — and every L is the telescoping identity (n+1)² − n² = 2n+1 made of cells', 10.5, dm302c.ink, 'middle'))
  return dm302Svg(760, 268, 'The odds square drawn twice: the 5×5 grid with its L-bands of 1, 3, 5, 7 and 9 cells, and the 10×10 grid with the tenth L of 19 cells', 'Left, a five by five grid with nested L-bands and the band sizes 1, 3, 5, 7, 9 listed at the side, captioned 1+3+5+7+9 = 25 = 5² at n = 5. Middle, a ten by ten grid of smaller cells captioned 100 = 10² at n = 10. Right, notes: the tenth L adds 19 cells — the outer band of the ten by ten square; the stations 25 = 5² and 100 = 10²; and the weak step at n = 10 reading 81 + 19 = 100, the ninth square plus the tenth L. A footnote states that the count of odds is the root and every L is the telescoping identity made of cells.', parts)
}

/* -- MORE dm302 FIGURES ABOVE THIS ANCHOR -- */

/* ------------------------------------------------------------------ */
/* THE LESSON                                                           */
/* ------------------------------------------------------------------ */
export const lessonDm302: Lesson = {
  id: 'dm-strong-induction-well-ordering-and-the-proof-census',
  number: '3.2',
  title: 'Strong Induction, Well-Ordering and the Proof Census',
  concepts: [
    'strong induction',
    'well-ordering',
    'the minimal counterexample',
    'the postage register',
    'the first-n-odds law',
    'infinite descent',
  ],
  objectives: [
    'Distinguish the two domino machines — weak induction tips each domino with its predecessor alone, strong induction tips it with every fallen domino behind it — and choose between them by asking what the step actually spends.',
    'Run the postage register in full: prove that 4- and 5-cent stamps pay every value n ≥ 12, through the base block 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5 and the step that pays n by paying n − 4 first.',
    'State the well-ordering principle — every nonempty set of nonnegative integers has a least element — and use it as the anchor for strong induction, naming the minimal-counterexample method and its infinite descent.',
    'Prove the first-n-odds law 1+3+5+⋯+(2n−1) = n² twice — by weak induction on the telescoping step, and directly by the Gauss-style pairing — with the stations 25 = 5² at n = 5 and 100 = 10² at n = 10.',
    'Prove the existence half of the Fundamental Theorem of Arithmetic by strong induction — the two-step decomposition 30 = 2·15, then 15 = 3·5 — and triangulate the n-gon into n − 2 triangles with interior angles (n−2)·180°.',
    'Read the proof census — direct, contrapositive, contradiction, weak induction, strong induction, minimal counterexample — and select the winning method for postage, Frobenius and base-block questions in the GATE CS register.',
  ],
  prerequisites: ['dm-recursive-definitions'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from 3.1 and the plan                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 3.1 built the recursive machines: the factorial with its base 0! = 1 and its climb to 5! = 120; the Fibonacci register 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144; the Towers of Hanoi paying 7 moves for 3 disks and 1023 = 2¹⁰ − 1 for 10; the set recursion that generates the odds 1, 3, 5, 7, 9, 11; and the Collatz recursion, kept with its honest note that no proof of termination is known. Every one of those machines DEFINED something — what 5! is, which numbers the odd set contains — and definition is not proof. This lesson is the proof engine that closes the gap: recursion says what each member of a sequence IS, and induction is the method that turns a definition into a theorem, a statement holding for EVERY n at once. The chapter’s question — "does this hold for all n?" — receives its full toolkit here, and the toolkit has a register of its own.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves, and the engine pinned every number before a word of this prose was written. First, from weak to strong: the domino principle of Advanced Algebra, recalled with respect and then widened — the strong form licenses every fallen domino, not just the last, to tip the next. Second, the postage register: 4- and 5-cent stamps, the base block 12 through 15, the step that pays n by paying n − 4 first, and the Frobenius wall at 11 — the largest value the pair cannot pay. Third, the anchor: the well-ordering principle, the two-way bridge to strong induction, and the minimal-counterexample method with its descent. Fourth, the classic witnesses: the first-n-odds law proved two ways, the existence half of the Fundamental Theorem of Arithmetic, the triangulation of polygons, and the √2 descent re-run from lesson 1.4. Fifth, the proof census — the six-method table this book uses to choose its weapons. Sixth, the exam shape: the GATE CS register and the handoff to lesson 3.3, where the census proves ALGORITHMS correct.',
    },

    /* -------------------------------------------------------------- */
    /* 1. from weak to strong                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From Weak to Strong' },
    {
      kind: 'para',
      text: 'Advanced Algebra owns the domino principle, and this lesson begins by bowing to it. In its weak form the principle runs two clauses: a BASE case P(1), and a STEP clause — for every k, if P(k) holds then P(k+1) holds. Line up the dominoes: the hand pushes the first (the base), each domino tips the next (the step), and the whole run falls — hence P(n) for every n ≥ 1. The Logic Toolkit, Assembled (lesson 1.2) reads the verdict precisely: the two clauses together prove the universal statement, the quantifier ranging over all positive integers. Equation (3.1) fixes the schema in symbols.',
    },
    {
      kind: 'equation',
      latex: 'P(1) \\;\\wedge\\; \\Big( \\forall k \\ge 1: \\; P(k) \\implies P(k{+}1) \\Big) \\;\\Longrightarrow\\; \\forall n \\ge 1: \\; P(n) \\tag{3.1}',
      note: 'The weak schema, read as a machine: prove the base P(1); prove the step for every k; the conclusion is universal. The hypothesis of the step clause carries ONE case only — the immediately previous domino.',
    },
    {
      kind: 'para',
      text: 'The weak machine is honest, and for many theorems it is enough. But certain chains refuse to tip from the predecessor alone, and the postage problem of the next section is the canonical refuser. To pay 16 cents with 4- and 5-cent stamps, the natural move is to pay 12 first — three seats back — and then add one more 4. The weak hypothesis, which certifies only the single previous case, is silent about 12 when it stands at 15: the domino the proof needs is not the one it just tipped. The strong form of the principle repairs exactly this, by widening the hypothesis: at the moment you must prove P(k+1), you are licensed to use EVERY case already fallen — P(1) and P(2) and so on up to P(k).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Strong induction',
      text: 'To prove that P(n) holds for every n ≥ n₀ by strong induction: (1) the base block — prove P(n₀), P(n₀+1), …, P(n₀+r−1), a block r wide; and (2) the strong step — prove that for every k ≥ n₀+r−1, if P(t) holds for ALL t with n₀ ≤ t ≤ k, then P(k+1) holds. Thus the hypothesis is the whole fallen run of dominoes, not the last one: whenever every value from the block up to k satisfies P, the next value must too. The conclusion is again universal — P(n) for every n ≥ n₀ — and the block width r is dictated by the step, as the postage proof will price.',
    },
    {
      kind: 'equation',
      latex: 'P(1) \\;\\wedge\\; \\Big( \\forall k \\ge 1: \\; \\big( P(1) \\wedge P(2) \\wedge \\cdots \\wedge P(k) \\big) \\implies P(k{+}1) \\Big) \\;\\Longrightarrow\\; \\forall n \\ge 1: \\; P(n) \\tag{3.2}',
      note: 'The strong schema: the hypothesis clause is the conjunction of every earlier case. If the step needs only P(k), the weak costume suffices; if it needs any case further back, the strong costume is the one that fits.',
    },
    {
      kind: 'para',
      text: 'Set the two machines side by side and the difference is exactly one clause wide — the table below runs the comparison. The practical instrument is the reach-back column: ask how far back the step reaches, and the costume chooses itself. One seat of reach-back is the weak machine’s home ground — telescoping chains, where each case builds on the previous case alone. Any further reach is the strong machine’s: decompositions, where the case at hand splits into smaller pieces at unpredictable distances.',
    },
    {
      kind: 'table',
      caption: 'The two domino machines, compared clause by clause. The costumes differ only in the hypothesis: weak carries the last fallen domino, strong carries the whole fallen run. The reach-back column is the practical instrument — the postage step of the next section reaches back four seats, and that single number decides the costume, the base block and the block width all at once.',
      head: ['the machine', 'the hypothesis clause', 'the reach-back', 'when it wins', 'the witness'],
      rows: [
        ['weak induction', 'P(k) alone — the last fallen domino', 'one seat: k → k+1', 'telescoping one-step chains', 'the first-n-odds law (section iv)'],
        ['strong induction', 'P(1) ∧ ⋯ ∧ P(k) — every fallen domino', 'any finite distance', 'decompositions into smaller cases', 'the postage register (section ii); the FTA existence (section iv)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The two domino machines, drawn side by side. Machine A is the weak principle of Advanced Algebra’s domino lessons: the hand pushes P(1) (the amber badge — the base case), each fallen domino tips only its immediate neighbour (the single red arrow from P(k) to P(k+1)), and the hypothesis clause carries exactly one case. Machine B is the strong principle: the whole fallen run — P(1) through P(k), pooled in the teal band — jointly tips the next domino (the bold red arrow), because the strong hypothesis licenses every earlier case at once. Both machines deliver the same verdict, P(n) for every n; the difference is only how much fuel the hypothesis carries — and the postage proof of the next section will need every ounce of it.',
      svg: dm302F1(
        'The two domino machines: weak induction tips each domino with its predecessor alone; strong induction tips it with every fallen domino behind it',
        'Two machine panels. Machine A shows five dominoes, the first four fallen and the fifth standing, with an amber badge pushing the first domino as the base case and a single red arrow from the fourth domino to the fifth — the last fallen domino alone tips the next. Machine B shows the same five dominoes with a teal band pooling the four fallen ones, small ticks connecting the band to each, and a bold red arrow from the band to the standing domino — all fallen dominoes together tip the next. Footnotes state that the weak hypothesis clause carries one case and the strong carries every case, and that both machines prove the same universal verdict.',
      ),
    },
    {
      kind: 'para',
      text: 'Two quiet remarks keep the machinery honest. First, the strong form is not a stronger AXIOM — it is a derivable costume of the weak one. Given a target P, define the auxiliary statement Q(k): "P(1) and P(2) and ⋯ and P(k) all hold"; then weak induction on Q delivers strong induction on P, because Q(k) carries inside it everything the strong step wants to spend. Advanced Algebra runs that derivation in its domino-principle lessons; this book cites it and moves on. Second, both forms — weak and strong — rest on one deeper principle: every nonempty set of nonnegative integers has a least element. That anchor, the well-ordering principle, is section three’s subject, and the bridge between it and induction runs both ways.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census question',
      text: 'The metaphor this book uses for proof methods is a census: a register of residents, each with a street they own. Direct proof lives on the forward chain; contrapositive on the reversed implication; contradiction on the assumed negation — lesson 1.4, Implication, Contrapositive and Contradiction, drew those first three streets. This chapter adds the three inductive residents: weak induction, strong induction, and the minimal-counterexample method. The census question, asked before every proof is written: WHAT DOES THE STEP NEED? If the step builds the next case from the previous one alone, weak wins. If it decomposes the case into smaller pieces at any distance, strong wins. If the assumed least offender manufactures a smaller offender, the descent wins. Choosing the costume before checking the step is how examination answers die.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The base block must be as wide as the reach-back',
      text: 'The priced mistake, once: a step that spends P(n − 4) cannot launch from a single base. The first four applications of such a step — n = 16, 17, 18, 19 — reach back to 12, 13, 14, 15, so all four must be proved before the step can run; the base block is FOUR wide because the reach-back is four. A block too narrow leaves the proof standing at a value the step cannot reach; a block too wide is legal but unlean. The law: count the distance the step travels back, and lay exactly that many bases, starting where the truth starts. The examination prices this as base-block identification — one of this chapter’s three costumes, run in section six.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the postage register                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Postage Register' },
    {
      kind: 'para',
      text: 'Here is the problem that pays for the whole lesson. A post office sells stamps in exactly two denominations: 4 cents and 5 cents. A postage value n is PAYABLE if it can be met exactly — a sum of 4s and 5s, no change given. Which values are payable? The engine has already taken the census: every value n ≥ 12 is payable, and below that exactly six values are not — the set {1, 2, 3, 6, 7, 11}, whose largest member, 11, is the FROBENIUS NUMBER of the pair (4, 5). The register idiom is the book’s own: payable or not, value by value, a census — and then a proof that the census is complete. The proof is the archetype of strong induction, its base block pinned and its step pinned too: 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5, and then n = (n − 4) + one more 4 for every n ≥ 16.',
    },
    {
      kind: 'derivation',
      title: 'The postage theorem, worked in full',
      statement: 'Claim: with 4-cent and 5-cent stamps, every postage n ≥ 12 is payable. The proof is strong induction on n, with a base block four wide and a step that reaches back four.',
      steps: [
        {
          label: 'Lay the base block',
          formula: '12 = 4{+}4{+}4, \\quad 13 = 4{+}4{+}5, \\quad 14 = 4{+}5{+}5, \\quad 15 = 5{+}5{+}5',
          explanation: 'Four consecutive values, each paid explicitly: three 4s; the 4-4-5 blend; the 4-5-5 blend; three 5s. Every base is an exhibited payment — no reasoning, just stamps.',
        },
        {
          label: 'State the strong hypothesis',
          formula: '12 \\le t \\le k \\;\\Longrightarrow\\; t \\text{ payable}',
          explanation: 'Standing at k, we assume payability for every value t from 12 up to k — the whole fallen run of dominoes, not just the last one.',
        },
        {
          label: 'Run the step for n ≥ 16',
          formula: 'n \\;=\\; (n - 4) \\;{+}\\; 4',
          explanation: 'For n ≥ 16 the reach-back n − 4 satisfies 12 ≤ n − 4 < n, so the strong hypothesis pays n − 4 exactly. Add one more 4-cent stamp: a payment of n − 4 plus a single 4 is a payment of n.',
        },
        {
          label: 'Check the first four landings',
          formula: '16 = 12 + 4, \\;\\; 17 = 13 + 4, \\;\\; 18 = 14 + 4, \\;\\; 19 = 15 + 4',
          explanation: 'The step’s first four applications land exactly on the four bases — which is why the block had to be four wide. From 16 on, every new value is an earlier payable plus a 4.',
        },
        {
          label: 'Conclude by strong induction',
          formula: '\\forall\\, n \\ge 12: \\; n \\;\\text{payable}',
          explanation: 'Base block plus strong step: the fallen run grows by one at a time, and no value from 12 upward can escape it. The census is proved complete.',
        },
      ],
      result: 'Every postage n ≥ 12 is payable with 4s and 5s: the block 12–15 paid in stamps, then n = (n − 4) + 4 for every n ≥ 16 — strong induction, reach-back four, block four wide.',
    },
    {
      kind: 'figure',
      caption: 'The postage proof, drawn from its own arithmetic. Top, the base block: four panels, each an exhibited payment — 12 = 4+4+4 (three teal 4-stamps), 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5 (three amber 5-stamps) — four consecutive values, because the step reaches back exactly four seats. Below, the step itself for every n ≥ 16: pay n − 4 first (it is at least 12, so the strong hypothesis has already paid it), then add one more 4-cent stamp — the old payment plus one stamp is a payment of n, and the arrow runs on forever. The check line runs the first four landings — 16 = 12+4, 17 = 13+4, 18 = 14+4, 19 = 15+4 — every one landing on a base, which is precisely why the block had to be four wide.',
      svg: dm302F2(
        'The postage base block 12, 13, 14 and 15 paid in 4- and 5-cent stamps, and the step that pays n by paying n minus 4 first and adding one more 4',
        'Four stamp panels: 12 as three 4-stamps, 13 as 4-4-5, 14 as 4-5-5, 15 as three 5-stamps, each with its sum verified. A red bracket marks the base block as four wide, as wide as the step’s reach-back. Below, the step diagram: pay n minus 4 first — at least 12, so already payable by the strong hypothesis — then add one more 4-cent stamp to reach n. A check line lists the first four landings 16 = 12+4, 17 = 13+4, 18 = 14+4, 19 = 15+4, and footnotes state the reach-back law and the promise that every value from 12 upward is payable.',
      ),
    },
    {
      kind: 'para',
      text: 'Pause on the two design decisions, because the examination prices both. WHY STRONG: at n = 16 the proof spends P(12) — the value four seats back, not the one just behind. A weak step that knows only P(15) is stuck: payability of 15 (which is 5+5+5) says nothing about 16, because the move that works reaches back to 12, and nothing else does. The strong hypothesis — everything from 12 up — hands the proof exactly the domino it needs. WHY FOUR WIDE: the step travels back exactly four seats, so the first four landings (16 → 12, 17 → 13, 18 → 14, 19 → 15) must be guaranteed before the machine starts. Four of reach-back, four bases: the warning callout’s law, now paid for in stamps. Figure F2 drew both decisions; the number line below shows what they buy.',
    },
    {
      kind: 'figure',
      caption: 'The not-payable census on the number line. Each value from 0 to 16 is a dot: green with its payment written above when payable, red when not — and the six red dots are exactly {1, 2, 3, 6, 7, 11}: the values below both stamps (1, 2, 3), the middle failures (6, 7), and the wall itself (11, whose subtractions 11 − 4 = 7 and 11 − 5 = 6 both land on red). The bold red wall between 11 and 12 is the Frobenius number — 11 = 4·5 − 4 − 5, the largest unpayable value — and the green band from 12 onward carries the theorem’s promise: every n ≥ 12 payable, the block 12–15 plus the step n = (n − 4) + 4. Sylvester’s count closes the register: (4−1)(5−1)/2 = 6 unpayable values, and six there are.',
      svg: dm302F3(
        'The not-payable number line: 1, 2, 3, 6, 7 and 11 in red, the payable values in green with their payments shown, and the Frobenius wall standing between 11 and 12',
        'A number line from 0 to 16. Green dots at 4, 5, 8, 9, 10, 12, 13, 14, 15 and 16 carry their payments written above: 4, 5, 4+4, 4+5, 5+5, 4+4+4, 4+4+5, 4+5+5, 5+5+5 and 12+4. Red dots sit at 1, 2, 3, 6, 7 and 11, labelled as the unpayable set. A bold red wall stands between 11 and 12, labelled the Frobenius wall at 11 = 4·5 − 4 − 5, the largest unpayable value. A green band above 12 and beyond reads every n at least 12 payable. Footnotes give the register reading and Sylvester’s count of six unpayable values.',
      ),
    },
    {
      kind: 'para',
      text: 'Below the wall, the census runs value by value, and every rejection has a reason. The values 1, 2 and 3 sit below both stamps — no sum of 4s and 5s can reach them. Then 4 and 5 are paid by the stamps themselves, and 6, 7 fail the subtraction test: 6 − 4 = 2 and 6 − 5 = 1, both unpayable; 7 − 4 = 3 and 7 − 5 = 2, both unpayable — no earlier payable to build on, so no payment. The run 8 = 4+4, 9 = 4+5, 10 = 5+5 clears the middle, and then 11 fails the same test: 11 − 4 = 7 and 11 − 5 = 6, both unpayable. That is the wall — and the table registers all of it, the payable with their payments, the unpayable with their failing subtractions.',
    },
    {
      kind: 'table',
      caption: 'The postage register, value by value from 1 to 16 — the payable with their exhibited payments, the unpayable with the subtraction test that fails them. The wall stands at 11: it is the LARGEST unpayable value, because the base block 12–15 and the step n = (n − 4) + 4 cover every value beyond it. Six rejections in all — {1, 2, 3, 6, 7, 11} — the set whose count the Sylvester formula prices at (4−1)(5−1)/2 = 6.',
      head: ['n', 'payable?', 'the payment, or the reason it fails'],
      rows: [
        ['1', 'no', 'below both stamps — the smallest stamp is 4'],
        ['2', 'no', 'below both stamps'],
        ['3', 'no', 'below both stamps'],
        ['4', 'yes', '4'],
        ['5', 'yes', '5'],
        ['6', 'no', '6 − 4 = 2 and 6 − 5 = 1 — both unpayable'],
        ['7', 'no', '7 − 4 = 3 and 7 − 5 = 2 — both unpayable'],
        ['8', 'yes', '4 + 4'],
        ['9', 'yes', '4 + 5'],
        ['10', 'yes', '5 + 5'],
        ['11', 'no', '11 − 4 = 7 and 11 − 5 = 6 — both unpayable: the wall'],
        ['12', 'yes', '4 + 4 + 4 — the base block begins'],
        ['13', 'yes', '4 + 4 + 5'],
        ['14', 'yes', '4 + 5 + 5'],
        ['15', 'yes', '5 + 5 + 5 — the base block ends'],
        ['16', 'yes', '12 + 4 — the step’s first rung'],
      ],
    },
    {
      kind: 'para',
      text: 'The wall at 11 has a name and a formula. For two stamps of coprime values a and b — sharing no common factor, as 4 and 5 do not — the largest unpayable value is the FROBENIUS NUMBER of the pair, and the two-stamp formula is classical: g(a, b) = ab − a − b. The witnesses: g(4, 5) = 20 − 9 = 11, and for the pair (3, 5), g(3, 5) = 15 − 8 = 7 — with 3s and 5s the unpayable register is {1, 2, 4, 7} and the wall stands at 7, as the L6 exercises verify case by case. Even the COUNT of unpayable values has a closed form, Sylvester’s: (a−1)(b−1)/2 of them — for (4, 5) that is 3·4/2 = 6, and the register indeed lists six: 1, 2, 3, 6, 7, 11.',
    },
    {
      kind: 'equation',
      latex: 'g(a, b) \\;=\\; ab - a - b \\qquad (\\gcd(a, b) = 1) \\tag{3.3}',
      note: 'The two-stamp Frobenius formula, on coprime denominations. Witnesses: g(4, 5) = 4·5 − 4 − 5 = 11, and g(3, 5) = 3·5 − 3 − 5 = 7. Every value ABOVE g is payable — for (4, 5) that is the theorem just proved; the L6 exercises build the general argument on the small cases.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Frobenius, Sylvester, and the coin problem',
      text: 'Ferdinand Georg Frobenius posed the general question in the late nineteenth century — given denominations with no common factor, which totals can be met exactly? — and his name stuck to the largest impossible total. The two-denomination answer, ab − a − b, was pinned by James Joseph Sylvester in 1884, along with the count (a−1)(b−1)/2 of impossible totals. The postage costume is younger: stamp problems entered the literature in the twentieth century, and the register this lesson keeps — payable, unpayable, wall — is the book’s own idiom for it. For three or more denominations no closed formula is known: the general problem is genuinely hard, a research register, and NP-hard in its full generality — a fact the CS shelf’s algorithms books treat with respect.',
    },
    /* -------------------------------------------------------------- */
    /* 3. well-ordering, the anchor                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Well-Ordering, the Anchor' },
    {
      kind: 'para',
      text: 'Under every induction, quietly, stands an order principle. THE WELL-ORDERING PRINCIPLE: every nonempty set of nonnegative integers has a least element. Not “an infimum” and not “a lower bound” — a MEMBER, sitting inside the set, smaller than every other member of the set. The contrast is the whole content. The integers have no least element — subtract 1 forever. The rationals between 0 and 1 have no least element — halve forever. The reals are ordered and complete, but Real Analysis’s least-upper-bound property anchors suprema, not minima of arbitrary subsets; the open interval from 0 to 1 has an infimum, 0, that it does not contain. The nonnegative integers are different: any nonempty collection of them, however scattered, must contain its own floor. That is the anchor.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The well-ordering principle',
      text: 'Every nonempty set S of nonnegative integers has a least element: ∅ ≠ S ⊆ ℕ₀ implies there exists m ∈ S with m ≤ s for every s ∈ S. Thus the integers fail the principle (no least integer), and so do the rationals in (0, 1) (no least positive rational); the nonnegatives obey it. From this principle — and not from any property of the reals — induction draws its force: a proof that climbs from small to large is quietly spending the guarantee that IF anything fails, something fails FIRST.',
    },
    {
      kind: 'equation',
      latex: '\\varnothing \\ne S \\subseteq \\mathbb{N}_0 \\;\\Longrightarrow\\; \\exists\\, m \\in S: \\; m \\le s \\;\\; \\text{for all } s \\in S \\tag{3.4}',
      note: 'Read it as a machine for finding floors: any nonempty set of nonnegative integers — the set of counterexamples, the set of unpayable values, the set of denominators — has a least member. The minimal-counterexample method is this machine aimed at a proof.',
    },
    {
      kind: 'para',
      text: 'The bridge to induction runs both ways, and both directions deserve a walk. Read downward: if a strong-induction proof could fail, the failures would form a nonempty set, and the set would have a least member — but the least member is exactly the case the strong step most easily handles, since everything below it is already true. Read upward is subtler: strong induction can prove well-ordering itself, by an argument whose shape you should meet once in full. The derivation runs both directions; its result is the chapter’s quiet theorem — the two principles are one engine in two costumes.',
    },
    {
      kind: 'derivation',
      title: 'The two-way bridge: strong induction if and only if well-ordering',
      statement: 'Claim: over the nonnegative integers, the strong-induction principle and the well-ordering principle are equivalent — each derives the other.',
      steps: [
        {
          label: 'Well-ordering gives strong induction',
          formula: 'S = \\{\\, n \\ge 1 : \\neg P(n) \\,\\} \\text{ nonempty} \\;\\Longrightarrow\\; \\text{a least } m \\in S',
          explanation: 'Suppose the base block and the strong step both hold, yet some value fails P. The set S of failures is a nonempty set of positive integers, so by well-ordering it has a least element m. The base block proves P on its values, so m lies past the block — which means every value t below m, from the block upward, satisfies P. That is exactly the strong hypothesis standing at m − 1; the strong step forces P(m), contradicting m ∈ S. So S is empty: P holds everywhere.',
        },
        {
          label: 'Strong induction gives well-ordering',
          formula: 'Q(n):\\; n \\in S \\implies S \\text{ has a least element}',
          explanation: 'Let S be any set of nonnegative integers; prove Q(n) by strong induction. Base Q(0): if 0 lies in S, then 0 is least, for nothing nonnegative is smaller. Step: assume Q(t) for all t below n. If n is not in S, Q(n) holds with nothing to prove. If n lies in S, then either some t below n lies in S — and Q(t) supplies a least element of S — or none does, and n itself is least. So Q(n) holds for every n.',
        },
        {
          label: 'Close the argument',
          formula: 'S \\ne \\varnothing \\;\\Longrightarrow\\; \\text{take } n_0 \\in S: \\; Q(n_0) \\text{ returns a least element}',
          explanation: 'Since S is nonempty, pick any member; the statement Q, now proved for every n, hands back a least element of S. Well-ordering holds.',
        },
      ],
      result: 'Strong induction and well-ordering are equivalent: induction is the principle run forward (build up from the block), the descent is the principle run downward (no least offender can stand) — one engine, two costumes.',
    },
    {
      kind: 'para',
      text: 'The downward costume deserves its own name, because it is the method the examinations least expect and the research register most uses. THE MINIMAL-COUNTEREXAMPLE METHOD: to prove that every n satisfies P, assume the contrary — that some n fails. The set of failures is a nonempty set of nonnegative integers, so by well-ordering it has a LEAST member m. Everything below m satisfies P. Now build: either the same reasoning that powers the step produces P(m) after all — contradicting m’s membership — or it produces a failure STRICTLY SMALLER than m, contradicting m’s minimality. Either way the assumption dies, and no counterexample exists. The method is the strong-induction step re-cast, with the least offender in the leading role; the next section’s √2 proof runs it in its purest form, and the L6 exercise runs it on the Fundamental Theorem of Arithmetic.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The anchor, named',
      text: 'This lesson’s title calls well-ordering the ANCHOR, and the metaphor is exact: induction climbs, but something must hold the ladder at the bottom. The base block is the visible anchor of a proof; well-ordering is the invisible one — the guarantee that IF anything fails, something fails FIRST, and the first failure is the most exposed offender, with every smaller case already true. The census of section five lists the minimal-counterexample method as its sixth row for this reason: it wins exactly when the least offender is easier to corner than the general case. It is also, quietly, the mathematics behind every termination argument ever written — the guarantee that a strictly decreasing chain of sizes cannot run forever.',
    },
    {
      kind: 'para',
      text: 'The descent has a classical name: INFINITE DESCENT, Fermat’s method. Prove that any solution spawns a strictly smaller one; conclude that an infinite strictly descending chain of positive integers would exist; observe that well-ordering forbids it. The register idiom: the ladder cannot go down forever. Two honest notes belong here, both carried forward from earlier lessons. Lesson 3.1 kept the Collatz recursion with its no-termination-proof note: to prove that every starting value reaches 1 would be to exhibit, for every run, a measure that strictly decreases — and no such measure is known; the Collatz ladder is the most famous unsolved descent in mathematics. And the CS shelf’s verification books run the same engine on programs: a termination argument is a well-founded measure that no execution can decrease forever, and lesson 3.3 will use exactly that — the interval length in binary search — to prove that the search halts. The anchor is not decoration; it is what turns “this loop stops” into a theorem.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the classic witnesses                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Classic Witnesses' },
    {
      kind: 'para',
      text: 'Four witnesses take the stand in this section, one for each costume the census cares about. The first-n-odds law appears twice — in the weak costume and by direct pairing — because a theorem proved two ways is understood two ways. The Fundamental Theorem of Arithmetic’s existence half is the strong costume’s classic. The polygon triangulation is the direct count, dressed as a law. And the √2 descent is the sixth costume, Fermat’s own. Every number was pinned by the engine before the prose was written; the figures are drawn from the arithmetic, never the other way round.',
    },
    {
      kind: 'para',
      text: 'The law: the sum of the first n odd numbers is n². In symbols, 1 + 3 + 5 + ⋯ + (2n−1) = n². The odd numbers themselves are old friends: lesson 3.1 generated them with the set recursion “1 ∈ S; if k ∈ S then k+2 ∈ S”, producing the register 1, 3, 5, 7, 9, 11 — a structural definition, defining WHAT each member is. This law is the proving engine’s reply: a statement about the SUM of the first n members of that structurally defined set, holding for every n at once. The stations: at n = 5 the sum is 1+3+5+7+9 = 25 = 5², and at n = 10 it is 1+3+5+⋯+19 = 100 = 10² — both engine-checked, both worth carrying as witnesses.',
    },
    {
      kind: 'equation',
      latex: '1 + 3 + 5 + \\cdots + (2n - 1) \\;=\\; n^2 \\tag{3.5}',
      note: 'The first-n-odds law. Stations: n = 5 gives 25 = 5², n = 10 gives 100 = 10². The picture: each new L-shape of 2n+1 cells grows an n×n square into an (n+1)×(n+1) square — Figure F4.',
    },
    {
      kind: 'derivation',
      title: 'The odds law, first costume: weak induction',
      statement: 'Claim: 1 + 3 + 5 + ⋯ + (2n−1) = n² for every n ≥ 1. The step adds one odd and moves one index — the telescoping shape — so the weak costume fits.',
      steps: [
        {
          label: 'Prove the base',
          formula: 'n = 1: \\;\\; 1 = 1^2',
          explanation: 'The first odd is 1 and the first square is 1: the run begins. The station n = 5 will read 1+3+5+7+9 = 25 = 5²; the base is where the ladder is bolted, not where the view is best.',
        },
        {
          label: 'Assume the single predecessor',
          formula: '1 + 3 + \\cdots + (2k-1) = k^2',
          explanation: 'The weak hypothesis: only the k-th case is carried. Nothing about k − 1, nothing about k − 2 — the telescoping shape promises that the previous case is all the step will spend.',
        },
        {
          label: 'Add the next odd',
          formula: 'k^2 + (2k + 1) = (k + 1)^2',
          explanation: 'The next odd after 2k−1 is 2k+1. Adding it to the assumed sum gives k² + 2k + 1, which factors as the next square. This identity IS the telescoping step — and it is also the L-shape of Figure F4: 2k+1 new cells grow a k×k square into a (k+1)×(k+1) one.',
        },
        {
          label: 'Conclude by weak induction',
          formula: '\\forall n \\ge 1: \\; 1 + 3 + \\cdots + (2n-1) = n^2',
          explanation: 'Base plus single-reach step: the whole register falls. Check the stations: n = 5 gives 25 = 5², n = 10 gives 100 = 10².',
        },
      ],
      result: '1+3+5+⋯+(2n−1) = n² for all n ≥ 1 — weak induction suffices: the step spends only the predecessor, and k² + 2k + 1 = (k+1)² is the whole engine.',
    },
    {
      kind: 'equation',
      latex: 'k^2 + (2k + 1) \\;=\\; (k+1)^2 \\tag{3.6}',
      note: 'The telescoping step itself: add the odd 2k+1 to k² and the next square arrives. As a picture, the added cells form the L-shape of side 2k+1 — every square is the previous square plus an L. This identity is why the weak costume wins here.',
    },
    {
      kind: 'figure',
      caption: 'The odds staircase, drawn cell by cell. The 5×5 grid is banded: the first cell is the 1; each L-shaped band around it adds the next odd — +3 grows the square to 2×2, +5 to 3×3, +7 to 4×4, +9 to 5×5 — and the running ledger reads the same story in symbols: 1 = 1², 1+3 = 4 = 2², 1+3+5 = 9 = 3², 1+3+5+7 = 16 = 4², 1+3+5+7+9 = 25 = 5² — the engine-pinned witness. The panel beneath is the telescoping identity in the flesh: (n+1)² − n² = 2n+1, the differences 25 − 16 = 9, 16 − 9 = 7, 9 − 4 = 5, 4 − 1 = 3, 1 − 0 = 1 being the odds themselves, read downward — exactly the step k² + 2k + 1 = (k+1)² that the weak induction runs.',
      svg: dm302F4(
        'The first-n-odds staircase: the nested L-shapes 1, 3, 5, 7 and 9 build the 5×5 square, so 1+3+5+7+9 = 25 = 5²',
        'A five by five grid with nested L-shaped bands colored faint, teal, green, amber and orange from the inner corner outward, with a legend reading plus 1 the first cell, plus 3 the L to 2 by 2, plus 5 the L to 3 by 3, plus 7 the L to 4 by 4, plus 9 the L to 5 by 5. A ledger column lists the running sums 1 = 1 squared, 1+3 = 4, 1+3+5 = 9, 1+3+5+7 = 16 and 1+3+5+7+9 = 25, then notes the next L adds 11 to reach 36. A panel states the telescoping identity (n+1)² − n² = 2n+1 with the differences 9, 7, 5, 3, 1 listed. Footnotes give the stations 25 = 5² and 100 = 10² and note that the weak costume wins because each row is the previous row plus one L.',
      ),
    },
    {
      kind: 'para',
      text: 'The second costume is direct — no induction at all — and it is the move attributed to the schoolboy Gauss (the cousin of the Gauss formula 1+2+⋯+n = n(n+1)/2 that Algorithms as Objects priced on S(100) = 5050 and lesson 3.1 met again in the recursive sum). Write the sum twice, once forward and once backward: S = 1 + 3 + ⋯ + (2n−1), and beneath it S = (2n−1) + (2n−3) + ⋯ + 1. Add the two lines column by column: the first column gives 1 + (2n−1) = 2n; the second gives 3 + (2n−3) = 2n; and every column does the same, because the i-th odd from the front plus the i-th odd from the back is (2i−1) + (2n−2i+1) = 2n — a constant. n columns of 2n each: 2S = n·2n = 2n², so S = n². The pairing is the direct costume at its best — symmetric, calculator-free, three lines. The census registers BOTH proofs, because the telescoping step teaches the induction engine, the pairing teaches the algebra engine, and the examination has been known to ask for either by name.',
    },
    /* ------------------------------------------------------------ */
    /* 4a. the FTA existence — the strong costume’s classic          */
    /* ------------------------------------------------------------ */
    {
      kind: 'para',
      text: 'The second witness is the existence half of the Fundamental Theorem of Arithmetic: every integer n ≥ 2 is a product of primes. (The FULL theorem adds uniqueness — up to order, the factorization is THE factorization — which needs the divisibility machinery of the next chapter; this lesson proves existence, honestly labelled.) The strong costume is forced here, and the reason is structural: when n is composite it decomposes as n = a·b with BOTH factors smaller — but at unpredictable distances. The tree for 30 runs 30 = 2·15 and then 15 = 3·5: from 30 the proof jumps to 2 (twenty-eight seats back) and to 15 (fifteen seats back), not to 29. A step that can reach back ANY distance needs the strong hypothesis — every smaller case available — or, equivalently, the least-counterexample descent of the L6 exercise.',
    },
    {
      kind: 'derivation',
      title: 'The FTA existence, strong costume',
      statement: 'Claim: every integer n ≥ 2 factors into primes. Strong induction on n, with the step splitting composites into smaller factors and the strong hypothesis covering wherever they land.',
      steps: [
        {
          label: 'Prove the base',
          formula: 'n = 2: \\;\\; 2 \\text{ is prime}',
          explanation: 'A prime is its own one-factor factorization. The ladder bolts at 2 — the least integer in scope.',
        },
        {
          label: 'State the strong hypothesis',
          formula: '2 \\le t < n \\implies t = p_1 p_2 \\cdots p_r \\;\\; \\text{(all prime)}',
          explanation: 'Standing at n, assume every integer from 2 up to n − 1 factors into primes — the whole fallen run, because the decomposition about to happen lands at unpredictable distances.',
        },
        {
          label: 'Split n',
          formula: 'n \\text{ prime, or } n = a \\cdot b, \\;\\; 1 < a, b < n',
          explanation: 'If n is prime, it is its own factorization. Otherwise n is composite, and there are integers a, b with n = a·b and 1 < a, b < n — both at least 2 (so in scope) and less than n (so covered by the hypothesis).',
        },
        {
          label: 'Factor both pieces and multiply',
          formula: 'a = p_1 \\cdots p_r, \\; b = q_1 \\cdots q_s \\;\\Longrightarrow\\; n = p_1 \\cdots p_r\\, q_1 \\cdots q_s',
          explanation: 'The hypothesis factors a and b; concatenating the two lists factors n. The two-step witness: 30 = 2·15 (2 prime, 15 composite), then 15 = 3·5 — so 30 = 2·3·5.',
        },
        {
          label: 'Conclude by strong induction',
          formula: '\\forall\\, n \\ge 2: \\; n \\text{ factors into primes}',
          explanation: 'Base 2 plus a step that reaches back as far as the split sends it: the theorem holds for every n ≥ 2. The sibling witnesses: 60 = 2²·3·5, 360 = 2³·3²·5, and 97 — prime, no divisor from 2 to 96, its own factorization.',
        },
      ],
      result: 'Every n ≥ 2 is a product of primes — witnessed 30 = 2·15 → 15 = 3·5 → 30 = 2·3·5; 60 = 2²·3·5; 360 = 2³·3²·5; 97 prime, its own one-leaf factorization.',
    },
    {
      kind: 'figure',
      caption: 'The FTA decomposition tree, drawn from the two-step witness. The composite root 30 (orange panel) splits as 30 = 2·15 — step one — and 15 splits again as 15 = 3·5 — step two; the prime leaves 2, 3 and 5 carry teal rings, and multiplying the leaves returns 30 = 2·3·5. Beside it, the sibling witnesses: 60 = 2²·3·5, the tree 60 → 2·30 → 2·2·15 → 2·2·3·5 with four leaves collected; 360 = 2³·3²·5, six leaves; and 97, tested against every divisor from 2 to 96 and divisible by none — prime, its own one-leaf factorization. Every split lands on strictly smaller nodes — from 30 the proof reaches back to 2 and to 15, not to 29 — and that is precisely why the costume is strong.',
      svg: dm302F5(
        'The FTA decomposition tree: 30 = 2·15 then 15 = 3·5, with the witnesses 60 = 2²·3·5, 360 = 2³·3²·5 and 97 prime',
        'Left, a tree: the root 30 splits into the prime leaf 2 and the composite 15; 15 splits into the prime leaves 3 and 5; the leaves multiply to 30 = 2·3·5. Right, three panels: 60 = 2²·3·5 with its tree 60 to 2·30 to 2·2·15 to 2·2·3·5; 360 = 2³·3²·5 with its six-leaf tree; and 97, prime with no divisor from 2 to 96, its own one-leaf factorization. Footnotes state that every split lands on strictly smaller nodes and that well-foundedness guarantees every branch terminates at prime leaves.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Why the FTA step cannot wear the weak costume',
      text: 'The priced temptation: “induction is induction — assume P(n−1) and push.” The FTA step cannot push from n − 1, because factorization has no use for it. Decomposing 30 uses 2 and 15; the predecessor 29 is prime and contributes nothing. The step’s reach-back is dictated by the DECOMPOSITION, and decompositions land where they land — two seats back, fifteen, twenty-eight. Strong induction exists precisely for proofs whose steps reach back unpredictably far; the weak costume fits only the telescoping chains, like the odds law, whose every step spends exactly the predecessor. The census question — what does the step spend? — answers itself here: everything below.',
    },

    /* ------------------------------------------------------------ */
    /* 4b. the polygon triangulation — the direct count               */
    /* ------------------------------------------------------------ */
    {
      kind: 'para',
      text: 'The third witness is geometric, and it arrives with a law the examination loves. A convex n-gon — pentagon at n = 5, decagon at n = 10 — can be cut into triangles by diagonals drawn from a single vertex, and the count of those triangles is n − 2: from one vertex draw the n − 3 diagonals to every non-adjacent vertex, and each diagonal opens one more triangle. The pentagon: 5 − 3 = 2 diagonals, 5 − 2 = 3 triangles. The decagon: 10 − 3 = 7 diagonals, 10 − 2 = 8 triangles. Once the dissection is drawn, the interior angles add triangle by triangle — each triangle contributes 180°, none overlaps, nothing is left over — so the interior-angle law reads (n − 2)·180°: the pentagon 3·180° = 540°, the decagon 8·180° = 1440°. (An induction proves the same law by ear-clipping — remove a triangle, note that an (n−1)-gon remains, repeat — a weak reach-back of one; the fan is the direct costume, and the census prefers to exhibit it.)',
    },
    {
      kind: 'equation',
      latex: '(n - 2) \\cdot 180^\\circ \\tag{3.7}',
      note: 'The interior-angle law, read off the fan: n − 2 triangles, 180° each. The pentagon: 3·180° = 540°; the decagon: 8·180° = 1440°. A regular pentagon’s angles run 108° each; a regular decagon’s, 144° — the same totals, shared evenly.',
    },
    {
      kind: 'figure',
      caption: 'The fan triangulation, drawn from computed vertices. Left, the pentagon: the 2 red diagonals from the top vertex open 3 triangles (tinted faint, teal and amber), and the interior sum is 3·180° = 540°. Right, the decagon: 7 red diagonals from the top vertex open 8 triangles, interior sum 8·180° = 1440°. The fan is the direct costume’s exhibit — all n − 2 triangles built in one chain from one vertex, n − 3 diagonals each opening one triangle — and the footnote registers the even division: a regular pentagon’s angles run 108° each, a regular decagon’s 144°, the same totals shared round the polygon.',
      svg: dm302F6(
        'The fan triangulation: the pentagon cut into 3 triangles by 2 diagonals from one vertex, the decagon into 8 by 7',
        'Two regular polygons drawn from computed vertices. A pentagon with two red diagonals from the top vertex, cutting it into three tinted triangles, labelled the pentagon: 5 minus 2 equals 3 triangles, interior 3 times 180 equals 540 degrees. A decagon with seven red diagonals from the top vertex, cutting it into eight tinted triangles, labelled the decagon: 10 minus 2 equals 8 triangles, interior 8 times 180 equals 1440 degrees. Footnotes give the regular per-vertex angles 108 and 144 degrees and note that the fan is the direct costume while counting triangulations belongs to Combinatorics.',
      ),
    },
    {
      kind: 'para',
      text: 'A research-flavoured aside, registered for later: the fan is one way to triangulate, but not the only one. A pentagon triangulates in exactly 5 ways; a decagon in 1430; and the number of triangulations of a convex n-gon is the Catalan number C(n−2) — the Combinatorics shelf’s favourite register. This lesson needs only existence, and the fan exhibits it in one chain; but the counting question is a whole street over, and the curious reader now knows its address.',
    },

    /* ------------------------------------------------------------ */
    /* 4c. the √2 descent — the sixth costume, Fermat’s own           */
    /* ------------------------------------------------------------ */
    {
      kind: 'para',
      text: 'The fourth witness is lesson 1.4’s own proof, re-run in the descent costume. In Implication, Contrapositive and Contradiction, √2 was proved irrational by contradiction: assume √2 = a/b in lowest terms, deduce that both a and b are even, and the fraction was never in lowest terms at all. The value was located between honest fractions — 1.4² = 1.96 below 2 and 1.5² = 2.25 above it, so 1.4 < √2 < 1.5 — and to seven decimal places √2 = 1.4142136. The descent costume reorganizes the same theorem: instead of halving the pair once, it exhibits a MACHINE that, from any representation, manufactures a strictly smaller one — and must do so forever. Well-ordering forbids forever.',
    },
    {
      kind: 'derivation',
      title: 'The √2 descent, sixth costume',
      statement: 'Claim: √2 is not a ratio of integers. Suppose √2 = a/b with b ≥ 1; the descent builds an endless chain of representations with strictly shrinking positive denominators — which well-ordering forbids.',
      steps: [
        {
          label: 'Fix the bounds',
          formula: 'b < a < 2b',
          explanation: 'From 1 < √2 < 2 (since 1 < 2 < 4): dividing a/b through, the numerator sits strictly between the denominator and its double. These bounds are what keep the new pair positive.',
        },
        {
          label: 'Build the smaller pair',
          formula: '\\sqrt{2} = \\frac{2b - a}{a - b}',
          explanation: 'Cross-multiply to check: b(2b − a) = a(a − b) rearranges to 2b² = a², which is exactly the assumption √2 = a/b, squared. The new numerator 2b − a is positive (a < 2b); the new denominator a − b is positive (a > b).',
        },
        {
          label: 'Watch the denominator shrink',
          formula: '0 \\;<\\; a - b \\;<\\; b',
          explanation: 'The new denominator is a positive integer strictly smaller than b. Run the machine again on the new pair and the denominator shrinks again: b > b₁ > b₂ > ⋯ — an infinite strictly descending chain of positive integers.',
        },
        {
          label: 'Land on the anchor',
          formula: '\\{\\, b, b_1, b_2, \\ldots \\,\\} \\text{ nonempty} \\implies \\text{a least denominator exists}',
          explanation: 'By well-ordering the set of denominators in the chain has a least member — but the machine always produces a smaller one. The chain cannot exist, and neither can the original representation. Contradiction: √2 is irrational.',
        },
        {
          label: 'Echo the 1.4 register',
          formula: '\\tfrac{7}{5} \\to \\tfrac{3}{2} \\to \\tfrac{1}{1}',
          explanation: 'Run the machine on the honest approximation 7/5 = 1.4 — the very 1.4 of lesson 1.4: the new pair is (2·5 − 7)/(7 − 5) = 3/2 = 1.5, then (2·2 − 3)/(3 − 2) = 1/1 — denominators 5, 2, 1, and the machine demands a rung below 1. Had 7/5 equalled √2, every rung would have to equal √2 as well, and the ladder could never stop descending.',
        },
      ],
      result: '√2 is irrational — any representation spawns one with a strictly smaller denominator, forever; well-ordering forbids the forever. And √2 = 1.4142136 to seven decimals, living between 1.4 and 1.5.',
    },
    {
      kind: 'equation',
      latex: '\\sqrt{2} = \\frac{a}{b} \\;\\Longrightarrow\\; \\sqrt{2} = \\frac{2b - a}{a - b}, \\qquad 0 < a - b < b \\tag{3.8}',
      note: 'The descent step: a valid representation spawns another with a strictly smaller positive denominator — cross-multiplying returns 2b² = a², the assumption squared. Iterated, the denominators form b > b₁ > b₂ > ⋯, an infinite strictly descending chain of positive integers, which well-ordering forbids.',
    },
    {
      kind: 'figure',
      caption: 'The descent ladder. Left, the machine in four lines: the assumption √2 = a/b; the bounds b < a < 2b (from 1 < √2 < 2); the new pair (2b − a)/(a − b), verified by cross-multiplication; and the shrink 0 < a − b < b — every rung lands on a strictly smaller positive denominator. Right, the ladder itself: rung after rung the machine must run, the chain of denominators descending b > b₁ > b₂ > ⋯ — until it meets the green floor, well-ordering, which forbids any infinite descending chain of positive integers. The hunted value: √2 = 1.4142136 to seven decimals, living between 7/5 = 1.4 and 3/2 = 1.5 — the very pair of lesson 1.4’s register — and the echo runs it cold: on 7/5 the machine returns 3/2, then 1/1, then demands a rung below 1, which the floor forbids.',
      svg: dm302F7(
        'The descent ladder: the √2 least-denominator machine, each rung a smaller positive denominator, landing on the well-ordering floor',
        'Left, a panel with the assumption root 2 = a over b, the bounds b below a below 2b from 1 below root 2 below 2, the machine formula root 2 = (2b − a)/(a − b) with its cross-multiplication check, and the shrink 0 below a − b below b; at the bottom, root 2 = 1.4142136 to seven decimals, between 7/5 = 1.4 and 3/2 = 1.5. Right, a ladder of four rungs labelled with the pairs and their shrinking denominators, red arrows between rungs, ending on a bold green floor labelled well-ordering: no infinite descending chain of positive integers. Footnotes run the echo on 7/5 = 1.4: the machine returns 3/2 then 1/1, denominators 5, 2, 1, then demands a rung below 1.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Fermat’s ladder',
      text: 'Pierre de Fermat prized the method of infinite descent above nearly all his tools, and the √2 argument is its oldest ancestor — the Pythagoreans knew the shape of it twenty-four centuries ago (the tradition credits Hippasus, unhappily). The reorganization matters more than the age: 1.4’s contradiction costume corners the fraction ONCE (“both even — but lowest terms”), while the descent costume exhibits the machine that would have to run forever. Same theorem, two census rows — contradiction (row three) and minimal counterexample (row six) — and a proof that runs in both is understood twice.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the proof census                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Proof Census' },
    {
      kind: 'para',
      text: 'The census assembles. Six residents, six streets, and — this is the examinable point — a deterministic way to choose between them. The table below is the lesson’s centre of gravity: each row a method, each row’s second column the winning condition, each row’s third column this chapter’s own witness. Lesson 1.4 built the first three streets; this chapter built the last three; the census is where the whole register is read at once.',
    },
    {
      kind: 'table',
      caption: 'The proof census — the lesson’s centre of gravity. Read a row by its winning condition: the method earns its place when the shape of the step matches the condition, and the witness column proves the match is real — every witness in this chapter’s register was proved in the costume the table assigns it. The census is not a ranking; no row outranks another. It is a street directory, and the examiner’s favourite question — “which method?” — is answered by the second column alone.',
      head: ['the method', 'when it wins', 'this chapter’s witness'],
      rows: [
        ['direct', 'the object builds in one forward chain', 'the fan triangulation: n − 2 triangles, counted in a pass (section iv)'],
        ['contrapositive', 'the implication resists forward and flows reversed', 'if n² is even then n is even — 1.4’s register'],
        ['contradiction', 'the negation is concrete and short-lived', '√2 irrational: the both-even pair dies at lowest terms (1.4)'],
        ['weak induction', 'the step spends only the previous case', 'the first-n-odds law: k² + 2k + 1 = (k+1)²'],
        ['strong induction', 'the step decomposes into smaller cases, at any distance', 'the postage register n = (n − 4) + 4; the FTA existence 30 = 2·15'],
        ['minimal counterexample', 'the least offender breaks its own minimality', 'the √2 descent ladder; the FTA by least offender (L6)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The proof census as a table-figure: six method rows, each carrying its winning condition and its witness from this chapter’s register. Direct wins when the object builds in one forward chain — the fan triangulation is the exhibit. Contrapositive wins when the implication resists forward and flows reversed — 1.4’s even-square register. Contradiction wins when the negation is concrete and short-lived — the both-even pair dying at lowest terms. Weak induction wins when the step spends only the previous case — the odds law’s telescoping. Strong induction wins when the step decomposes n into smaller pieces — the postage step and the FTA split. The minimal counterexample wins when the least offender breaks its own minimality — the √2 ladder and the L6 descent. The footnote is the census law itself: THE STEP CHOOSES THE COSTUME.',
      svg: dm302F8(
        'The proof census: six methods — direct, contrapositive, contradiction, weak induction, strong induction, minimal counterexample — with when each wins and this chapter’s witness',
        'A table of six colored rows. Direct: the object builds in one forward chain; witness the fan triangulation, n minus 2 triangles in a pass. Contrapositive: P implies Q resists, not-Q implies not-P flows; witness 1.4’s if n² is even then n is even. Contradiction: the negation is concrete and short-lived; witness root 2 irrational, the both-even pair dying at lowest terms. Weak induction: the step needs only the previous case; witness the odds law k² + 2k + 1 = (k+1)². Strong induction: the step decomposes n into smaller pieces; witness the postage register n = (n−4) + 4 and the FTA existence. Minimal counterexample: the least offender breaks its own minimality; witness the root 2 descent ladder and the FTA by least offender. A footnote states the census law: the step chooses the costume.',
      ),
    },
    {
      kind: 'para',
      text: 'How to choose, in census order. Ask first: does the statement BUILD forward, each piece from the last, with no negation needed? Direct wins — the fan count, the Gauss pairing. Is it an implication whose forward direction resists but whose reversal flows? Contrapositive — 1.4’s “if n² is even then n is even” runs backward as “if n is odd then n² is odd”, and the backward run is easy. Is the negation concrete and short-lived — a single object to corner? Contradiction — √2’s assumed fraction dies in three lines. Does the universal statement come with a step that spends only the predecessor? Weak induction — the odds law’s k² + 2k + 1 = (k+1)². Does the step DECOMPOSE its case into smaller ones at unpredictable distances? Strong induction — the postage register, the FTA existence. And is there a measure that any counterexample would have to shrink forever? The minimal counterexample and its descent — √2 again, the FTA by least offender. The method is never a matter of taste: the step’s shape chooses the costume.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census law',
      text: 'THE STEP CHOOSES THE COSTUME. Before writing line one of a proof, interrogate the step: what does it spend? If the answer is “the previous case only”, the weak schema; if “smaller cases at any distance”, the strong schema; if “the leastness of the least offender”, the descent; if “nothing — the object builds in one chain”, go direct. Examination distractors are wrong-costume answers — a strong-induction proof launched from one base, a weak step that quietly reaches back four, a descent that never exhibits the smaller offender. The census is the antidote: name what the step spends, and the method names itself.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the chapter’s standard two-voiced one. The university discrete-mathematics course — the Rosen scope — asks for working fluency: state the strong schema, run the postage proof, prove the odds law both ways, exhibit factorization trees, read the census table. GATE CS asks the same mathematics in multiple-choice costume, and its distractors are engineered from exactly the errors this lesson has priced: the wall confused with the block, the reach-back miscounted, the costume mismatched to the step. The callout registers the three costumes; the illustrations run them; the exercises drill them at six levels — the L4 and L5 rows labelled exam-style in that register, never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) THE FROBENIUS ITEMS: with 4- and 5-cent stamps, the largest unpayable value is 11 = 4·5 − 4 − 5, and the complete unpayable register is {1, 2, 3, 6, 7, 11}; the distractors swap in 7 (unpayable but not largest), 10 (= 5+5, payable), 12 (= 4+4+4, payable) or 15 (= 5+5+5, payable). (2) THE BASE-BLOCK ITEMS: a step that pays n by paying n − 4 first needs a base block four wide — 12, 13, 14, 15 — because the first four applications land there; the distractors offer one base (too narrow: the rung at 17 needs 13), two, three (still narrow), or eight (legal but not the narrowest — and the examiner asked for narrowest). (3) THE METHOD-SELECTION ITEMS: match the statement to its winning costume — the odds law (telescoping: weak), the postage theorem (decomposition: strong), √2 (least offender: descent), the fan count (one chain: direct); the distractors are the mismatches. In all three costumes, the census question decides: what does the step spend?',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the Frobenius item, run cold',
      steps: [
        'State the item: with 4- and 5-cent stamps, the largest unpayable value — candidates 7, 10, 11, 12, 15.',
        'Run the register: 7 is unpayable (7 − 4 = 3 and 7 − 5 = 2, both unpayable); but 10 = 5+5, 12 = 4+4+4 and 15 = 5+5+5 are all paid; and 11 fails the test (11 − 4 = 7 and 11 − 5 = 6, both unpayable).',
        'Name the winner: 11 — and the formula confirms it, 4·5 − 4 − 5 = 20 − 9 = 11.',
        'Check the completeness: the unpayable register is {1, 2, 3, 6, 7, 11} — six values, exactly Sylvester’s count (4−1)(5−1)/2 = 6, and every value from 12 upward is paid by the block plus the step.',
      ],
      answer: '11 — the Frobenius number of the pair (4, 5): 4·5 − 4 − 5 = 11; the unpayable register {1, 2, 3, 6, 7, 11} tops out there, and every n ≥ 12 is paid.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the base-block item',
      steps: [
        'State the item: the step pays n as (n − 4) + one 4; find the narrowest launching block.',
        'Run the landings: 16 lands on 12, 17 on 13, 18 on 14, 19 on 15 — the step’s first four applications.',
        'Name the law: block width = reach-back = 4, so the block is {12, 13, 14, 15}, paid by 4+4+4, 4+4+5, 4+5+5, 5+5+5.',
        'Refute the distractors: one base stalls at n = 17 (it needs 13, which nothing proves); two stall at n = 18; three stall at n = 19; and a block through 19 is legal but not the narrowest — 16 through 19 are the step’s own deliveries, not bases.',
      ],
      answer: '{12, 13, 14, 15} — four wide, exactly the reach-back; the first four landings demand all four bases, and no more.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the method-selection item',
      steps: [
        'State the four statements: the odds law; the postage theorem; √2’s irrationality; the fan triangulation.',
        'Interrogate each step: the odds step spends only the predecessor (k² + 2k + 1 = (k+1)²) — weak; the postage step spends n − 4, a four-seat decomposition — strong; √2’s assumed fraction manufactures a strictly smaller one forever — the descent; the fan counts n − 2 triangles in one chain — direct.',
        'Refute the habit-answer: "all four by weak induction" is the distractor built for habit — it cannot fund the postage step (16 needs 12, not 15) and it has nothing to say to √2, which is no induction statement at all.',
        'Conclude the census law: the step’s expenditure chooses the costume — predecessor (weak), decomposition (strong), least offender (descent), forward chain (direct).',
      ],
      answer: 'weak (the odds law: telescoping), strong (the postage theorem: reach-back four), descent (√2: the shrinking denominator), direct (the fan: one chain) — the census reading.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named once so the destination is no surprise. Lesson 3.3, Recursive Algorithms and Their Correctness, puts the census to work on ALGORITHMS: merge sort’s comparison law T(n) = 2T(n/2) + (n−1) proved by strong induction at the powers of two; the binary-search probe count ⌊log₂ n⌋ + 1 — pinned as data in lesson 2.3, The Complexity Census, and now PROVED as a theorem; and the three-part correctness pattern — precondition, invariant, variant — where the variant is a descent measure, the anchor of this lesson, doing termination duty for programs. The CS shelf’s verification books call the pattern a proof of partial correctness plus a termination argument; the mathematics is entirely this chapter’s. The census is complete; the methods go to work.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 3, 2, 4] — PINNED, exact 00324)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The schema itself. Strong induction proves P(n) for every n ≥ 1 from which pair of clauses?',
          options: [
            'P(1), and for every k ≥ 1: if P(1) and P(2) and ⋯ and P(k) all hold, then P(k+1) holds — every fallen domino together tips the next',
            'P(1), and for every k ≥ 1: if P(k) holds, then P(k+1) holds — the previous domino alone tips the next',
            'P(1) and P(2), and for every k ≥ 2: if P(k) and P(k−1) hold, then P(k+1) holds — two bases for a two-step recursion',
            'P(1), and for every k ≥ 1: if P(k+1) holds, then P(1) and P(2) and ⋯ and P(k) all hold — the conclusion strengthens as k grows',
            'P(1), and for every k ≥ 1: if P(1) or P(2) or ⋯ or P(k) holds, then P(k+1) holds — any one fallen domino suffices to tip the next',
          ],
          answer: 0,
          explain: 'Option (a) is the strong schema: the hypothesis is the conjunction of ALL earlier cases — precisely the licence the postage step spends (16 needs 12, four seats back). Option (b) is the WEAK schema — Advanced Algebra’s domino principle, one seat of reach-back; it fits telescoping chains like the odds law but cannot pay for a step that reaches back four. Option (c) is the two-base costume that linear recurrences wear (the Fibonacci machine of 3.1) — a legitimate schema, but not the strong one, and it still spends only two seats of reach-back. Option (d) runs the implication backwards: the conclusion would have to be the conjunction, and the schema would prove nothing about any value not already assumed. Option (e) weakens the hypothesis to a disjunction: one fallen domino is easier to satisfy than all of them, so the schema proves LESS, not more — the strong form’s power comes from the AND.',
        },
        {
          q: 'The step, examined. In the proof that 4- and 5-cent stamps pay every n ≥ 12, the inductive step for n ≥ 16 reads:',
          options: [
            'pay n − 4 first — it is at least 12, hence payable by the strong hypothesis — then add one more 4-cent stamp',
            'pay n − 1 first, then add one more 1-cent stamp — the standard weak-induction move, one seat of reach-back',
            'pay n − 5 first — it is at least 11 — then add one more 5-cent stamp',
            'pay 12 first — payable for every n ≥ 12 — then add the difference n − 12 in 4s and 5s',
            'pay 15 first — the top of the base block — then add the difference n − 15, which the base block also covers',
          ],
          answer: 0,
          explain: 'Option (a) is the engine-pinned step: for n ≥ 16, n − 4 is at least 12 and below n, so the strong hypothesis pays it; one more 4 pays n. Option (b) reaches back one seat — but there is no 1-cent stamp: the register sells 4s and 5s and nothing else, so "add one 1-cent stamp" is a move the problem forbids. Option (c) fails at the first rung: at n = 16 it would need 16 − 5 = 11 — the Frobenius number itself, the one value above 10 that the pair cannot pay. Option (d) is the difference trap: n − 12 need not be payable — at n = 13 the difference is 1 and at n = 14 it is 2 — the step cannot spend what it has not proved. Option (e) repeats the trap one base up: n − 15 is 1 at n = 16 and 2 at n = 17. Only the four-seat reach-back lands on proved ground at every rung.',
        },
        {
          q: 'The register, complete. With 4- and 5-cent stamps only, the exact set of unpayable positive values, and the Frobenius number, are:',
          options: [
            'unpayable: {1, 2, 3, 6, 7, 10, 11} — Frobenius number 10',
            'unpayable: {1, 2, 3, 6, 7, 8, 11} — Frobenius number 11',
            'unpayable: {1, 2, 3, 6, 7} — Frobenius number 7',
            'unpayable: {1, 2, 3, 6, 7, 11} — Frobenius number 11, which equals 4·5 − 4 − 5',
            'unpayable: {1, 2, 3, 6, 7, 11, 12} — Frobenius number 12',
          ],
          answer: 3,
          explain: 'Option (d) is the engine’s census: six unpayable values, the largest 11 — the two-stamp formula ab − a − b = 20 − 9 = 11 confirming the wall. Option (a) counts 10 as unpayable, but 10 = 5+5 is paid by two 5s — and its proposed Frobenius number 10 would then itself be payable, which the number by definition can never be. Option (b) includes 8, but 8 = 4+4. Option (c) forgets the wall itself: 11 is unpayable (11 − 4 = 7 and 11 − 5 = 6, both unpayable), so the register cannot stop at 7 — the wall is the whole point of the Frobenius number. Option (e) includes 12, but 12 = 4+4+4 is the base block’s first rung — the theorem’s entire promise is that every value from 12 upward is paid.',
        },
        {
          q: 'The odds law at two stations. Evaluate 1 + 3 + 5 + ⋯ + 19 and 1 + 3 + 5 + ⋯ + 39:',
          options: [
            '99 and 399 — the law reads 1+3+⋯+(2n−1) = n² − 1, always one short of the square',
            '100 = 10² and 800 — the law holds at n = 10 but fails at n = 20, where the sum runs to n·(n+1)',
            '100 = 10² at n = 10, and 400 = 20² at n = 20 — the first-n-odds law at two stations',
            '121 = 11² and 441 = 21² — the root is one more than the count of odds',
            '90 and 380 — each sum is the count times the last-but-one odd, 10·9 and 20·19',
          ],
          answer: 2,
          explain: 'Option (c) is the law: the count of odds IS the root — ten odds summing to 10², twenty to 20², both engine-checked alongside the pinned witness 1+3+5+7+9 = 25 = 5². Option (a) is the off-by-one costume: the telescoping step k² + 2k + 1 = (k+1)² lands exactly ON the square — nothing is left over, at either station. Option (b) imports a different law: n·(n+1) is the sum 1+2+⋯+n of the first n INTEGERS (Gauss’s 5050 at n = 100), not the sum of the first n odds — at n = 20 the integers sum to 420, and neither 800 nor 420 is in play. Option (d) misprices the root: the last odd is 2n−1 (19 at n = 10), and the root is the count, not the count plus one. Option (e) half-remembers a real tool — an arithmetic sum is the count times the average term — but botches the average: the first ten odds average (1+19)/2 = 10, giving 10·10 = 100, the square itself; 10·9 uses the wrong term.',
        },
        {
          q: 'The method, opened. To prove by the minimal-counterexample method that every integer n ≥ 2 factors into primes, the FIRST move is:',
          options: [
            'exhibit the factorization of 2 — the prime base case — and climb from it',
            'assume some integer fails to factor, let m be the smallest failing witness, and factor m directly by trial division — the least offender is the easiest to factor',
            'assume every integer n ≥ 2 fails to factor, and derive a contradiction from the infinitude of failures',
            'prove the contrapositive: if n does not factor into primes, then n is below 2',
            'assume the set of counterexamples is nonempty; by well-ordering it has a least element m; then m is either prime — already a factorization — or m = a·b with 1 below both a and b and both below m, and both factor by MINIMALITY, so m factors after all: contradiction',
          ],
          answer: 4,
          explain: 'Option (e) is the method’s opening: well-ordering names the least offender, and minimality factors everything below m — that is exactly the descent’s fuel, and the contradiction is that m factors after all. Option (a) is the strong-induction costume — a legal proof of the same theorem (the L6 exercise runs it), but it is not the minimal-counterexample method; the descent never climbs from a base. Option (b) stops before the proof: factoring m "directly" is not on offer — m may be enormous; the method’s power is that MINIMALITY does the factoring of the pieces, and no trial division is ever run. Option (c) over-assumes: the method assumes SOME counterexample exists (a nonempty set), not that all do — the infinitude of failures is neither established nor needed. Option (d) mangles the costume: "every n ≥ 2 factors" is a universal statement, not an implication in n; its negation is "some n ≥ 2 fails", and the contrapositive costume does not even fit the sentence.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — The Census Ladder',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'State the strong-induction schema in full — both clauses — and name the one place it differs from the weak schema of Advanced Algebra’s domino principle.',
            solution: [
              'Recall the weak schema first: prove the base P(1); then prove, for every k ≥ 1, that P(k) implies P(k+1) — the last fallen domino tips the next.',
              'Run the strong schema beside it: prove the base P(1); then prove, for every k ≥ 1, that the conjunction P(1) and P(2) and ⋯ and P(k) implies P(k+1) — every fallen domino together tips the next.',
              'Name the difference: only the hypothesis clause changes — the strong step is licensed to spend ALL cases already proved, the weak step only the single predecessor.',
              'Conclude: both schemas deliver the same verdict, P(n) for every n ≥ 1 — the strong form simply carries more fuel, at the same two-clause price.',
            ],
            answer: 'Strong induction: base P(1), and for every k ≥ 1, (P(1) ∧ P(2) ∧ ⋯ ∧ P(k)) → P(k+1); the difference from weak is the hypothesis clause alone — the whole fallen run instead of the last domino.',
          },
          {
            q: 'Write out the postage base block in stamps — 12, 13, 14, 15 — and then pay 16, 17, 18 and 19 by the step, exhibiting the actual sums.',
            solution: [
              'Take 12: three 4s — 12 = 4+4+4.',
              'Take 13: 13 = 4+4+5; take 14: 14 = 4+5+5; take 15: 15 = 5+5+5 — the block, four wide, complete.',
              'Run the step: 16 = (16 − 4) + 4 = 12 + 4, that is 16 = 4+4+4+4.',
              'Run it on: 17 = 13 + 4 = 4+4+5+4; 18 = 14 + 4 = 4+5+5+4; 19 = 15 + 4 = 5+5+5+4.',
              'Hence every value from 12 through 19 is paid — the block launches the machine, and each rung lands on a value already paid.',
            ],
            answer: '12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5; then 16 = 4+4+4+4, 17 = 4+4+5+4, 18 = 4+5+5+4, 19 = 5+5+5+4 — the block, then the added 4 at every rung.',
            figures: [
              {
                caption: 'Solved on the figure: the base block verified in stamps — four panels, each an exhibited payment with its sum checked, the width law footnoted (four wide, the step’s reach-back) and the stall cases named (one base leaves 13 unproved; three leave 15 unproved).',
                svg: dm302S2(),
              },
            ],
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Run the payable census from 1 to 11 with reasons: for each value, payable or not, the payment or the failing subtraction test; then name the complete unpayable set and the Frobenius number.',
            solution: [
              'Check 1, 2, 3: each is below both stamps — no sum of 4s and 5s can reach them. Not payable.',
              'Check 4 and 5: paid by the stamps themselves — 4 and 5. Payable.',
              'Check 6: 6 − 4 = 2 and 6 − 5 = 1, both unpayable, so 6 is not payable. Check 7: 7 − 4 = 3 and 7 − 5 = 2, both unpayable, so 7 is not payable.',
              'Check 8, 9, 10: 8 = 4+4, 9 = 4+5, 10 = 5+5. Payable.',
              'Check 11: 11 − 4 = 7 and 11 − 5 = 6, both unpayable — not payable: the wall.',
              'Name the census: unpayable exactly {1, 2, 3, 6, 7, 11}; the Frobenius number — the largest unpayable value — is 11 = 4·5 − 4 − 5.',
            ],
            answer: 'Unpayable: {1, 2, 3, 6, 7, 11}; the Frobenius number is 11 — and since the theorem pays every n ≥ 12, the register below 12 is complete.',
          },
          {
            q: 'The odds law at its stations: compute 1+3+5+7+9, 1+3+5+⋯+19 and 1+3+5+⋯+39; name n each time; and state the law all three illustrate.',
            solution: [
              'Run the first: 1+3+5+7+9 = 25 = 5² — five odds, n = 5, the engine-pinned witness.',
              'Run the second: the last odd 19 = 2n − 1 gives n = 10; the sum is 100 = 10².',
              'Run the third: the last odd 39 = 2n − 1 gives n = 20; the sum is 400 = 20².',
              'Recall the law: 1+3+5+⋯+(2n−1) = n² — the count of odds IS the root of the square.',
              'Hence the three stations — 25 = 5², 100 = 10², 400 = 20² — are one law read at three widths, and the next odd 2n+1 always grows the square by exactly one L-shape.',
            ],
            answer: '25 = 5² at n = 5; 100 = 10² at n = 10; 400 = 20² at n = 20 — the first-n-odds law 1+3+⋯+(2n−1) = n².',
            figures: [
              {
                caption: 'Solved on the figure: the odds square drawn twice — the 5×5 grid with its L-bands of 1, 3, 5, 7 and 9 cells totalling 25 = 5², and the 10×10 grid with the tenth L of 19 cells bringing the count to 100 = 10² (the weak step there reading 81 + 19 = 100).',
                svg: dm302S3(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Prove the postage theorem in full — every n ≥ 12 payable with 4s and 5s — naming the base block, the step, the reach-back and the block width; then show that payments, once they exist, need not be unique, by paying one value two ways.',
            solution: [
              'Recall the schema: strong induction on n, the hypothesis being "every value t from 12 up to k is payable".',
              'Take the base block: 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5 — four bases, exhibited in stamps.',
              'Run the step: for n ≥ 16, the reach-back n − 4 satisfies 12 ≤ n − 4 < n, so the hypothesis pays it; add one 4 and n is paid.',
              'Check the width: the step reaches back exactly four seats, and its first four landings are 16 → 12, 17 → 13, 18 → 14, 19 → 15 — so the block must be four wide; a narrower one leaves a landing unproved.',
              'Conclude: by strong induction every n ≥ 12 is payable, and the census below is exactly {1, 2, 3, 6, 7, 11} unpayable, with the Frobenius number 11.',
              'Take non-uniqueness: 20 = 4+4+4+4+4 (five 4s) and equally 20 = 5+5+5+5 (four 5s) — one value, two payments; the register records payable-or-not, never WHICH payment.',
            ],
            answer: 'Base block 12–15 (four wide), step n = (n − 4) + 4 for n ≥ 16 — hence every n ≥ 12 is payable; and 20 is paid both as 4+4+4+4+4 and as 5+5+5+5: payments are not unique, and the register does not care.',
            figures: [
              {
                caption: 'Solved on the figure: twenty cents paid two ways — five teal 4-stamps against four amber 5-stamps, both rows summing to 20, with the register’s honesty noted (payable-or-not, never the payment) and the cousin 24 = 4+4+4+4+4+4 = 4+5+5+5+5.',
                svg: dm302S1(),
              },
            ],
          },
          {
            q: 'Prove the first-n-odds law by weak induction in full — base, hypothesis, step — and then say exactly why the weak costume suffices here while the postage theorem needed the strong one.',
            solution: [
              'Take the base: n = 1 — the sum is 1 and the square is 1², so 1 = 1.',
              'Take the hypothesis: assume 1+3+⋯+(2k−1) = k² — the single predecessor, nothing more.',
              'Run the step: add the next odd 2k+1: k² + 2k + 1 = (k+1)² — the identity that grows the square by one L-shape.',
              'Conclude: base plus step give 1+3+⋯+(2n−1) = n² for every n ≥ 1; check the stations 25 = 5² and 100 = 10².',
              'Name the costume: the step spends ONLY the predecessor — the sum to k+1 is built from the sum to k and nothing else — a telescoping one-step chain, the weak schema’s home ground; the postage step, by contrast, spends n − 4, four seats back, and no predecessor-only hypothesis can fund that.',
            ],
            answer: 'Base 1 = 1²; step k² + 2k + 1 = (k+1)²; hence 1+3+⋯+(2n−1) = n² for all n ≥ 1. Weak suffices because the chain telescopes one seat at a time; postage reaches back four, so it wears the strong costume.',
          },
          {
            q: 'The triangulation register: prove that a convex n-gon admits a fan of n − 2 triangles from one vertex; verify the pentagon (3 triangles, 540°) and the decagon (8 triangles, 1440°); and derive the interior-angle law (n−2)·180°.',
            solution: [
              'Take the fan: from vertex v₁ draw every diagonal to a non-adjacent vertex — v₃, v₄, …, v(n−1) — which is n − 3 diagonals.',
              'Run the count: the diagonals cut the polygon into the triangles (v₁, v₂, v₃), (v₁, v₃, v₄), …, (v₁, v(n−1), vₙ) — one per adjacent vertex pair after v₁, and there are n − 2 such pairs.',
              'Check the pentagon: n = 5 — two diagonals, 5 − 2 = 3 triangles; the interior angles sum to 3·180° = 540°.',
              'Check the decagon: n = 10 — seven diagonals, 10 − 2 = 8 triangles; the angles sum to 8·180° = 1440°.',
              'Conclude the angle law: the fan dissects the interior into n − 2 triangles whose angle sums partition the polygon’s interior angles exactly, so the total is (n−2)·180°.',
            ],
            answer: 'n − 3 diagonals from one vertex give n − 2 triangles; the pentagon 3 and 540°, the decagon 8 and 1440°; the interior-angle law (n−2)·180° follows because the dissection partitions the interior angles without overlap or remainder.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). With only 4-cent and 5-cent stamps, the largest postage that cannot be paid exactly is: (a) 7 (b) 10 (c) 11 (d) 12 (e) 15. Choose, and refute the four rejects.',
            solution: [
              'Run the census: the unpayable register is {1, 2, 3, 6, 7, 11} and every n ≥ 12 is payable — the largest unpayable is 11: option (c).',
              'Refute (a) 7: unpayable indeed (7 − 4 = 3 and 7 − 5 = 2, both unpayable) — but not the LARGEST; 11 stands above it, and "largest" is what the Frobenius number means.',
              'Refute (b) 10: 10 = 5+5 is payable — two 5s; a payable value cannot head the unpayable register.',
              'Refute (d) 12: 12 = 4+4+4 — the base block’s first rung; the theorem’s whole point is that 12 upward is paid.',
              'Refute (e) 15: 15 = 5+5+5 — the block’s top rung, payable.',
              'Conclude with the formula: 11 = ab − a − b = 4·5 − 4 − 5 — the two-stamp Frobenius formula, built from the ground in the L6 exercise.',
            ],
            answer: '(c) 11 — the unpayable register {1, 2, 3, 6, 7, 11} tops out at 11 = 4·5 − 4 − 5, the Frobenius number; refuted: 7 (unpayable but not largest), 10 = 5+5, 12 = 4+4+4, 15 = 5+5+5 (all payable).',
          },
          {
            q: 'Exam-style (GATE CS register). A strong-induction proof pays postage n by first paying n − 4 and then adding one 4-cent stamp. The NARROWEST base block that launches the step for all n ≥ 16 is: (a) {12} (b) {12, 13} (c) {12, 13, 14} (d) {12, 13, 14, 15} (e) {12, 13, 14, 15, 16, 17, 18, 19}. Choose, and refute the four rejects.',
            solution: [
              'Run the reach-back: the step spends n − 4, so the applications at n = 16, 17, 18, 19 land on 12, 13, 14, 15 — all four must be bases before the machine starts: option (d).',
              'Refute (a): one base covers 12 only; the rung at n = 17 needs 13, which nothing proves — the machine stalls one step in.',
              'Refute (b): covers 12 and 13; the rung at n = 18 needs 14 — stall.',
              'Refute (c): covers 12, 13, 14; the rung at n = 19 needs 15 — stall at the fourth step.',
              'Refute (e): the block through 19 is legal but not the NARROWEST — 16 through 19 are delivered by the step itself, not needed as bases; the examiner asked for narrowest, and every unnecessary base is an unlean proof, not a false one.',
              'Conclude the law: block width = reach-back — the step travels four seats, so the block is four wide.',
            ],
            answer: '(d) {12, 13, 14, 15} — the first four landings of the step; a block as wide as the reach-back, no wider, when narrowest is asked.',
          },
          {
            q: 'Exam-style (GATE CS register). Match each statement to its winning costume: (i) 1+3+⋯+(2n−1) = n²; (ii) every n ≥ 12 is payable in 4s and 5s; (iii) √2 is irrational; (iv) a convex n-gon has a triangulation with n − 2 triangles. The register is: (a) i weak, ii strong, iii descent, iv direct (b) i strong, ii weak, iii direct, iv contradiction (c) i direct, ii descent, iii weak, iv strong (d) i contradiction, ii direct, iii strong, iv weak (e) all four by weak induction. Choose, and refute the four rejects.',
            solution: [
              'Name (i): the step adds one odd to one square — k² + 2k + 1 = (k+1)² spends only the predecessor: the telescoping chain, WEAK (and the Gauss pairing gives a direct second proof).',
              'Name (ii): the step pays n by paying n − 4 — a decomposition reaching back four seats: STRONG.',
              'Name (iii): the assumed fraction spawns a strictly smaller one forever — the least-offender machine, the DESCENT (contradiction’s sharpened form).',
              'Name (iv): the fan exhibits the n − 2 triangles in one forward chain — DIRECT (an ear-clipping induction exists too, but the fan is the census’s exhibit).',
              'Refute (b) through (d): each mismatches at least one row — (b) swaps the first two and misses the descent; (c) hands the postage theorem a costume it does not need; (d) is costume soup, with a triangulation "proved" by contradiction.',
              'Refute (e): the habit-answer — "all by weak induction" cannot fund the postage step (16 needs 12, not 15) and has nothing to say to √2, which is no induction statement at all.',
            ],
            answer: '(a) — i weak (telescoping), ii strong (decomposition, reach-back four), iii descent (the shrinking denominator), iv direct (the fan); the census law: interrogate the step, not the habit.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register, extended). Prove the first-n-odds law BOTH ways, in full: (A) weak induction — base, hypothesis, telescoping step, conclusion with both stations checked; (B) the Gauss-style pairing — the sum written forward and backward, the column pairs, the division by two.',
            solution: [
              'Run (A) base: n = 1 — the sum 1 and the square 1² agree.',
              'Run (A) step: assume 1+3+⋯+(2k−1) = k²; add the next odd 2k+1 to get k² + 2k + 1 = (k+1)²; conclude by weak induction, checking 1+3+5+7+9 = 25 = 5² and 1+3+5+⋯+19 = 100 = 10².',
              'Take (B) setup: write S = 1 + 3 + ⋯ + (2n−1) and, beneath it, S = (2n−1) + (2n−3) + ⋯ + 1 — the same sum, reversed.',
              'Run (B) the columns: the i-th odd from the front is 2i−1; the i-th from the back is 2n−2i+1; each column sums to (2i−1) + (2n−2i+1) = 2n, a constant.',
              'Run (B) the count: n columns, each 2n, so 2S = n·2n = 2n² — hence S = n².',
              'Conclude the census point: two costumes, one theorem — the telescoping proof trains the induction engine, the pairing trains the algebra engine, and the examination may ask for either by name.',
            ],
            answer: '(A) base 1 = 1², step k² + 2k + 1 = (k+1)² — weak induction, stations 25 = 5² and 100 = 10²; (B) forward plus backward, every column summing to 2n, so 2S = 2n² and S = n² — the direct pairing.',
          },
          {
            q: 'Exam-style (GATE CS register, extended). Run the FTA existence proof on the witnesses: decompose 30 in two steps (30 = 2·15, then 15 = 3·5), then 60 and 360 in the same costume, and explain why 97 needs no decomposition at all — and why the reach-back here forbids the weak costume.',
            solution: [
              'Take 30: composite, so 30 = a·b with 1 below both a and b and both below 30 — the split 30 = 2·15; 2 is prime (its own factorization); 15 is composite, so split again: 15 = 3·5, both prime. Multiply the leaves: 30 = 2·3·5.',
              'Take 60: 60 = 2·30 → 2·2·15 → 2·2·3·5 — collected, 60 = 2²·3·5; the tree has four leaves, every intermediate node covered by the strong hypothesis on its way down.',
              'Take 360: 360 = 2·180 → 2·2·90 → 2·2·2·45 → 2·2·2·3·15 → 2·2·2·3·3·5 — collected, 360 = 2³·3²·5; six leaves, all prime.',
              'Take 97: test every divisor d from 2 to 96 — none divides 97 — so 97 is prime and IS its own factorization, a one-leaf tree: the induction’s base clause, crowned.',
              'Run the costume question: from 30 the proof reaches back to 2 (twenty-eight seats) and to 15 (fifteen seats), never to 29 — a decomposition lands at unpredictable distances, so only the strong hypothesis (all smaller cases) can fund every split; hence the weak costume is refused.',
            ],
            answer: '30 = 2·15 → 15 = 3·5 → 30 = 2·3·5; 60 = 2²·3·5 (tree 2·30 → 2·2·15 → 2·2·3·5); 360 = 2³·3²·5 (six leaves); 97 — prime, no divisor from 2 to 96, its own one-leaf factorization; the reach-back is unpredictable (2 and 15, not 29), so the strong costume is forced.',
          },
          {
            q: 'Exam-style (GATE CS register, extended). Re-run lesson 1.4’s √2 proof in the descent costume, in full: from an assumed √2 = a/b, derive the new representation √2 = (2b − a)/(a − b), prove the new denominator is a positive integer strictly smaller than b, and land the contradiction on well-ordering; close by contrasting the two costumes.',
            solution: [
              'Recall the bounds: from 1 < √2 < 2 (since 1 < 2 < 4) and √2 = a/b, get b < a < 2b — the numerator sits strictly between the denominator and its double.',
              'Take the new pair: verify by cross-multiplication — b(2b − a) = a(a − b) rearranges to 2b² = a², which is the assumption squared; so (2b − a)/(a − b) also equals √2.',
              'Check positivity: 2b − a is positive (a < 2b) and a − b is positive (a > b) — the new pair is a pair of positive integers.',
              'Run the shrink: a − b < b because a < 2b — the new denominator is strictly smaller; the machine runs again on the new pair, and again: b > b₁ > b₂ > ⋯ forever.',
              'Hence the contradiction: the denominators form an infinite strictly descending chain of positive integers — the set of them would be a nonempty set with no least member, which well-ordering forbids. No representation exists: √2 = 1.4142136 to seven decimals, and no fraction lands on it.',
              'Conclude the contrast: 1.4’s costume corners the pair once (both a and b even — lowest terms violated); the descent costume exhibits the machine that must run forever — same theorem, rows three and six of the census.',
            ],
            answer: '√2 = a/b forces √2 = (2b − a)/(a − b) with 0 < a − b < b — denominators descending forever, and well-ordering forbids forever; hence √2 is irrational (√2 = 1.4142136 to 7dp), 1.4’s contradiction re-run as Fermat’s descent.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register: the Frobenius formula for two coprime stamps. (A) Verify the unpayable half on the pinned pairs — g(4, 5) = 11 and g(3, 5) = 7 are both unpayable, by the subtraction test. (B) Verify the payable half on (3, 5): exhibit a base block and a step proving every n ≥ 8 payable. (C) Prove the unpayable half in general: ab − a − b cannot be written xa + yb with x, y ≥ 0. (D) Check Sylvester’s count (a−1)(b−1)/2 on both pairs.',
            solution: [
              'Take (A), the pair (4, 5): 11 − 4 = 7 and 11 − 5 = 6 — both members of the unpayable register {1, 2, 3, 6, 7, 11}, so no subtraction helps and 11 is unpayable; the census closed everything below.',
              'Take (A), the pair (3, 5): 7 − 3 = 4 and 7 − 5 = 2 — with 3s and 5s the unpayable register is {1, 2, 4, 7}, so both subtractions fail and 7 = 3·5 − 3 − 5 is unpayable.',
              'Run (B): the block 8 = 3+5, 9 = 3+3+3, 10 = 5+5 — three wide, as wide as the 3-reach; the step: for n ≥ 11, n − 3 is at least 8 and payable by the strong hypothesis, so n = (n − 3) + 3 is payable — every n ≥ 8, strong induction, reach-back three.',
              'Run (C) in general: suppose ab − a − b = xa + yb with x, y ≥ 0. Reduce modulo a: yb ≡ −b (mod a); since gcd(a, b) = 1, b is invertible mod a, so y ≡ −1 (mod a) — and y nonnegative forces y ≥ a − 1.',
              'Run (C) the finish: then yb ≥ (a − 1)b = ab − b, which exceeds ab − a − b whenever a > 0 — the b-stamps alone would overrun the total, a contradiction; so no x, y exist and g = ab − a − b is unpayable.',
              'Check (D): (4−1)(5−1)/2 = 6 unpayable values — the register {1, 2, 3, 6, 7, 11} has exactly six members; (3−1)(5−1)/2 = 4 — the register {1, 2, 4, 7} has exactly four. Sylvester’s count, verified twice.',
              'Hence the formula stands on the small cases with the general unpayable half proved: g(a, b) = ab − a − b, the wall of the register.',
            ],
            answer: 'g(4,5) = 11 and g(3,5) = 7 unpayable by the subtraction test; with 3s and 5s every n ≥ 8 is payable (block 8–10, step n = (n−3) + 3); in general ab − a − b = xa + yb forces y ≥ a − 1 mod a, so yb ≥ ab − b exceeds the total — impossible; Sylvester’s count verified: 6 and 4 unpayable values, matching (a−1)(b−1)/2.',
          },
          {
            q: 'Research register: prove that every integer n ≥ 2 factors into primes TWICE — (A) by strong induction, the forward costume; (B) by the least-counterexample descent, well-ordering’s costume — and then name precisely what the two proofs share.',
            solution: [
              'Run (A) base: 2 is prime — its own factorization; the ladder bolts at 2.',
              'Run (A) step: for n ≥ 3, either n is prime (done) or n = a·b with 1 below both a and b and both below n; both a and b lie from 2 up to n − 1, so the strong hypothesis factors each; multiplying the factorizations factors n. Conclude: every n ≥ 2 factors — the forward costume.',
              'Run (B) the assumption: suppose some n ≥ 2 fails to factor; the set of failures is a nonempty set of integers, so by well-ordering it has a least element m.',
              'Run (B) the corner: m is not 2 (2 is prime); m is not prime (a prime factors itself); so m = a·b with 1 below both a and b and both below m — and a, b are at least 2 and below m, so neither is a failure (m was least), so both factor; multiplying factors m — contradicting m’s membership in the failure set. The set is empty.',
              'Name the shared engine: both proofs spend "every smaller case already true" — the strong hypothesis assembles it going UP, minimality certifies it going DOWN; the descent is the strong induction, read backwards off the anchor.',
              'Conclude: same theorem, two census rows (five and six), one anchor — well-ordering; the census’s deepest entry.',
            ],
            answer: '(A) strong induction: base 2, split composites, factor both smaller pieces by the hypothesis; (B) least counterexample: the least failure m is neither 2 nor prime, so m = a·b with both smaller pieces factoring by minimality — m factors after all, contradiction; the shared engine: "all smaller cases true", assembled upward or certified downward.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The strong-induction schema',
      latex: 'P(1) \\;\\wedge\\; \\Big( \\forall k \\ge 1: \\; (P(1) \\wedge \\cdots \\wedge P(k)) \\implies P(k{+}1) \\Big) \\;\\Longrightarrow\\; \\forall n \\ge 1: \\; P(n)',
      note: 'The hypothesis clause carries every earlier case. The postage witness: base block 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5, then the step n = (n − 4) + 4 for every n ≥ 16 — the block as wide as the reach-back, four.',
    },
    {
      kind: 'formula',
      name: 'The well-ordering principle',
      latex: '\\varnothing \\ne S \\subseteq \\mathbb{N}_0 \\;\\Longrightarrow\\; \\exists\\, m \\in S: \\; m \\le s \\;\\text{ for all } s \\in S',
      note: 'The anchor under every induction: any nonempty set of nonnegative integers has a least element. Equivalent to strong induction by the two-way bridge of section iii; the minimal-counterexample method and the √2 descent both land on it.',
    },
    {
      kind: 'formula',
      name: 'The first-n-odds law',
      latex: '1 + 3 + 5 + \\cdots + (2n - 1) = n^2',
      note: 'Stations: 25 = 5² at n = 5, 100 = 10² at n = 10. The telescoping step k² + 2k + 1 = (k+1)² is the weak-induction engine, and each L-shape of 2n+1 cells IS the identity (n+1)² − n² made of cells — the Gauss pairing (each forward-plus-backward column sums to 2n) is the direct second proof.',
    },
    {
      kind: 'formula',
      name: 'The Frobenius number (two coprime stamps)',
      latex: 'g(a, b) = ab - a - b \\quad (\\gcd(a, b) = 1); \\qquad g(4, 5) = 4 \\cdot 5 - 4 - 5 = 11',
      note: 'The largest value not payable with stamps a and b. Witnesses: g(4, 5) = 11 — the wall of the register {1, 2, 3, 6, 7, 11} — and g(3, 5) = 7. Sylvester’s count of unpayable values: (a−1)(b−1)/2, which is 6 for (4, 5) and 4 for (3, 5). Every value above g is payable — the L6 exercise builds the argument.',
    },
    {
      kind: 'formula',
      name: 'The triangulation law',
      latex: '\\text{an } n\\text{-gon fans into } n - 2 \\text{ triangles from one vertex}',
      note: 'n − 3 diagonals from a single vertex, each opening one triangle. The pentagon: 5 − 2 = 3 triangles; the decagon: 10 − 2 = 8. Counting the WAYS to triangulate is the Catalan number C(n−2) — Combinatorics’s street: 5 ways for the pentagon, 1430 for the decagon.',
    },
    {
      kind: 'formula',
      name: 'The interior-angle law',
      latex: '(n - 2) \\cdot 180^\\circ',
      note: 'Read off the fan: n − 2 triangles, 180° each, partitioning the interior angles without overlap or remainder. The pentagon: 3·180° = 540°; the decagon: 8·180° = 1440°. Shared evenly in the regular case: 108° per vertex for the pentagon, 144° for the decagon.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'strong induction', def: 'The induction principle whose hypothesis carries EVERY earlier case: to prove P(n) for all n ≥ n₀, prove a base block P(n₀), …, P(n₀+r−1) and prove that (P(n₀) ∧ ⋯ ∧ P(k)) → P(k+1) for every k past the block. Worn by decompositions — the postage register (n = (n − 4) + 4) and the FTA existence (30 = 2·15 → 15 = 3·5). Not a stronger axiom: it derives from weak induction via the pooled statement, and it is equivalent to well-ordering.' },
        { term: 'well-ordering', def: 'The anchor: every nonempty set of nonnegative integers has a least element — ∅ ≠ S ⊆ ℕ₀ yields an m ∈ S with m ≤ s for all s ∈ S. The integers fail it (no least integer), and so do the rationals in (0, 1); the nonnegatives obey it. Equivalent to strong induction by the two-way bridge, and the principle behind every termination argument ever written.' },
        { term: 'the minimal counterexample', def: 'The well-ordering principle aimed at a proof: assume the set of failures is nonempty, take its least element m — the least offender — and corner it, since everything below m satisfies P: either the step’s reasoning produces P(m) after all, or it produces a smaller failure, and either way the assumption dies. The census’s sixth row; the √2 descent and the L6 FTA proof wear it.' },
        { term: 'the Frobenius number', def: 'For two coprime denominations a and b, the largest value not payable by nonnegative combinations of them: g(a, b) = ab − a − b. Witnesses: g(4, 5) = 11, the top of the unpayable register {1, 2, 3, 6, 7, 11}, and g(3, 5) = 7 over {1, 2, 4, 7}. Named for Frobenius, who popularized the general problem; the two-stamp answer and the count (a−1)(b−1)/2 are Sylvester’s (1884). For three or more denominations no closed formula is known.' },
        { term: 'the postage register', def: 'The book’s running exhibit for strong induction: which postage values 4- and 5-cent stamps can pay exactly. The register reads — unpayable {1, 2, 3, 6, 7, 11}, the wall at 11, the base block 12–15 paid in stamps (12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5), then every n ≥ 16 by (n − 4) + one more 4. The idiom generalizes: any coprime pair keeps the shape, with the block width equal to the reach-back.' },
        { term: 'infinite descent', def: 'Fermat’s method: prove that any solution spawns a strictly smaller one — of a positive measure that cannot decrease forever — so an infinite strictly descending chain would exist, which well-ordering forbids. The √2 ladder is the classic: √2 = a/b forces √2 = (2b − a)/(a − b) with 0 < a − b < b, the denominators shrinking rung after rung until the floor says stop (√2 = 1.4142136 to 7dp, and no fraction lands on it).' },
        { term: 'the base block', def: 'The launching rung of an induction: the consecutive values proved outright before the step takes over. The width law: the block must be as wide as the step’s reach-back — the postage step spends n − 4, so the block is 12, 13, 14, 15, four wide. Too narrow and the first landings have nowhere to land; too wide is legal but unlean. Base-block identification is a standing GATE CS costume.' },
        { term: 'structural definition', def: 'Cross-referenced from lesson 3.1, Recursive Definitions: a definition that generates a set or sequence from a base clause plus production clauses — the odds: 1 ∈ S; if k ∈ S then k+2 ∈ S, yielding the register 1, 3, 5, 7, 9, 11. A structural definition says WHAT each member is; this lesson’s proof census supplies the theorems ABOUT the defined objects — the first-n-odds law is the pair of that definition.' },
        { term: 'the first-n-odds law', def: '1 + 3 + 5 + ⋯ + (2n−1) = n² — the sum of the first n odd numbers is the n-th square. Stations: 25 = 5² at n = 5, 100 = 10² at n = 10. Proved twice in this lesson: by weak induction on the telescoping step k² + 2k + 1 = (k+1)², and directly by the Gauss-style pairing, every forward-plus-backward column summing to 2n.' },
        { term: 'the proof census', def: 'This book’s register of proof methods, six rows: direct, contrapositive, contradiction (lesson 1.4’s streets), weak induction, strong induction, minimal counterexample (this chapter’s). Each row is read by its winning condition — what the step spends — and the census law is THE STEP CHOOSES THE COSTUME. The examination’s method-selection items are census questions in multiple-choice costume.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one widened the domino principle: the weak schema P(1) plus (P(k) → P(k+1)) became the strong schema P(1) plus ((P(1) ∧ ⋯ ∧ P(k)) → P(k+1)) — every fallen domino licensed to tip the next. Section two ran the postage register: the base block 12 = 4+4+4, 13 = 4+4+5, 14 = 4+5+5, 15 = 5+5+5; the step n = (n − 4) + 4 for n ≥ 16; the unpayable set {1, 2, 3, 6, 7, 11} with the Frobenius wall at 11 = 4·5 − 4 − 5. Section three anchored everything: every nonempty set of nonnegative integers has a least element; the bridge runs both ways to strong induction; the minimal counterexample got its name. Section four heard the witnesses: the odds law 1+3+5+⋯+(2n−1) = n² twice (25 = 5², 100 = 10²), the FTA existence (30 = 2·15 → 15 = 3·5; 60 = 2²·3·5; 360 = 2³·3²·5; 97 prime), the triangulation n − 2 (the pentagon 3 and 540°, the decagon 8 and 1440°), and the √2 descent (√2 = 1.4142136, denominators shrinking forever, forbidden by the floor). Section five assembled the census — six methods, six winning conditions, one law. Section six read the exam register. The ladder is anchored; lesson 3.3 climbs it.',
    },
  ],
}
