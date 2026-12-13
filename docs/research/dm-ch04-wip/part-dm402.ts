import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the dm402 seat:     */
/* green-ink / teal / amber family, the census hues; every hex pinned  */
/* by the spec, the cross-seat collision law honored — dm402c, never   */
/* a bare dm)                                                          */
/* ------------------------------------------------------------------ */
const dm402c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — second-level labels, axis numerals
  green: '#16a34a', // vivid green — structure strokes, positive terms, the axes
  teal: '#0d9488', // vivid teal — registers, circles, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text, captions
  amber: '#d97706', // bright amber — the 5-register, key pinned values
  orange: '#ea580c', // vivid orange — the double-counted zones, witnesses
  red: '#dc2626', // vivid red — the overlap hatches, refunds, warnings
  panel: '#fef3c7', // amber tinted panel
  panel2: '#ffedd5', // orange tinted panel
  sep: '#fcd34d', // amber-300 separators, band fills
  faint: '#5eead4', // teal-300 faint grids, box fills
  white: '#ffffff',
  paper: '#fffdf5',
}
const f402 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* dm402 SVG helpers (plain text only — no $, no carets, minus is     */
/* U+2212; the XML law holds: inside these strings, < is &lt; and      */
/* & is &amp;, never raw; the halo variant strokes white BEHIND the    */
/* glyph via paint-order)                                              */
/* ------------------------------------------------------------------ */
const dm402Txt = (
  x: number, y: number, s: string,
  size = 13, color = dm402c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f402}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const dm402Halo = (
  x: number, y: number, s: string,
  size = 11, color = dm402c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f402}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${dm402c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const dm402Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm402c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm402Dot = (x: number, y: number, color = dm402c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const dm402Circ = (cx: number, cy: number, r: number, color = dm402c.teal, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const dm402Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const dm402Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const dm402Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = dm402c.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return dm402Line(sx, sy, ex, ey, color, w, dash) + dm402Head(x2, y2, ux, uy, color) +
    (both ? dm402Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — disc r = 17, digit ≥ 10.5, dark digit, colour in the ring */
const dm402Badge = (x: number, y: number, s: string, ring = dm402c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${dm402c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f402}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

/** filled polygon through points — the region fills */
const dm402Poly = (pts: Array<[number, number]>, fill: string, fillOp: number): string => {
  const s = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return `<polygon points="${s}" fill="${fill}" fill-opacity="${fillOp}" stroke="none"/>`
}

/** code-computed smooth curve through sample points (Catmull-Rom       */
/** converted to cubic Bézier segments)                                 */
const dm402Smooth = (pts: Array<[number, number]>, color: string, w: number, dash = ''): string => {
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
const dm402Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two-set Venn: the naive sum pays the both-9    */
/* twice (the hatched lens), the law refunds one copy:                 */
/* 22 + 18 − 9 = 31 at least one, 40 − 31 = 9 neither                  */
/* ------------------------------------------------------------------ */
const dm402F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE OVERLAP CORRECTION — THE BOTH-9 PAID TWICE, REFUNDED ONCE', 12.5, dm402c.ink, 'middle', '700'))
  /* the universe — the class of 40 */
  parts.push(dm402Rect(42, 42, 520, 324, dm402c.paper, 0.9, dm402c.sep, 1.8))
  parts.push(dm402Txt(58, 62, 'U — the class of 40', 10.5, dm402c.mid, 'start', '700'))
  /* the two circles, centers 160 apart */
  const ax = 196, bx = 356, cy = 214, r = 116
  parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm402c.teal}" fill-opacity="0.16" stroke="${dm402c.teal}" stroke-width="3"/>`)
  parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm402c.amber}" fill-opacity="0.16" stroke="${dm402c.amber}" stroke-width="3"/>`)
  /* the lens — the overlap, hatched red: paid twice by the naive sum */
  const hh = Math.sqrt(r * r - 80 * 80)
  const mx = (ax + bx) / 2
  parts.push(`<defs><pattern id="h402f1" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="${dm402c.red}" stroke-width="2.4"/></pattern></defs>`)
  parts.push(`<path d="M ${mx} ${(cy - hh).toFixed(1)} A ${r} ${r} 0 0 1 ${mx} ${(cy + hh).toFixed(1)} A ${r} ${r} 0 0 1 ${mx} ${(cy - hh).toFixed(1)} Z" fill="url(#h402f1)" stroke="${dm402c.red}" stroke-width="2.4"/>`)
  /* the set labels above the circles */
  parts.push(dm402Halo(150, 84, 'M — mathematics: 22', 11.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(402, 84, 'C — computer science: 18', 11.5, dm402c.amber, 'middle', '700'))
  /* the region counts */
  parts.push(dm402Txt(148, 172, '13', 21, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(148, 192, 'math only', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(276, 208, '9', 21, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(276, 228, 'both — the lens', 9.5, dm402c.red, 'middle', '700'))
  parts.push(dm402Txt(404, 172, '9', 21, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(404, 192, 'CS only', 10, dm402c.amber, 'middle'))
  parts.push(dm402Txt(92, 330, 'neither = 9', 11.5, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(92, 348, '40 − 31', 10, dm402c.mid, 'middle'))
  /* the union census panel */
  parts.push(dm402Rect(584, 60, 160, 292, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(664, 84, 'THE UNION CENSUS', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(664, 118, '22 + 18', 16, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(664, 144, '− 9', 16, dm402c.red, 'middle', '700'))
  parts.push(dm402Txt(664, 172, '= 31', 16, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(664, 196, 'at least one subject', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(664, 228, 'neither: 40 − 31 = 9', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(664, 260, 'the naive 22 + 18 = 40', 10.5, dm402c.red, 'middle'))
  parts.push(dm402Txt(664, 278, 'pays the both-9 twice —', 10.5, dm402c.red, 'middle'))
  parts.push(dm402Txt(664, 296, 'and would enroll the', 10.5, dm402c.red, 'middle'))
  parts.push(dm402Txt(664, 314, 'whole class in something', 10.5, dm402c.red, 'middle'))
  parts.push(dm402Txt(664, 340, 'audit: 13+9+9+9 = 40', 10.5, dm402c.ink, 'middle', '700'))
  /* the footnotes */
  parts.push(dm402Txt(380, 388, 'the law: |A ∪ B| = |A| + |B| − |A ∩ B| — the refund restores a double payment to a single one; the overlap keeps exactly one seat at the census', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 410, 'the neither-count closes the register: the complement of a union is the universe minus the union — 40 − 31 = 9, lesson 1.3’s census recalled whole', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 428, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the three-set Venn, the alternating census         */
/* colour-coded: singles green, pairwise lenses hatched red, the       */
/* triple zone teal — 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74              */
/* ------------------------------------------------------------------ */
const dm402F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE ALTERNATING CENSUS — 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74', 12.5, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(380, 44, 'DIVISIBLE BY 2, 3 OR 5 IN 1..100 — EVERY REGION OF THE DIAGRAM PRICED', 10.5, dm402c.mid, 'middle', '700'))
  const r = 100
  const A: [number, number] = [295, 190]
  const B: [number, number] = [425, 190]
  const C: [number, number] = [360, 300]
  const circ = (cc: [number, number], fill: string): string =>
    `<circle cx="${cc[0]}" cy="${cc[1]}" r="${r}" fill="${fill}" fill-opacity="0.15" stroke="${fill}" stroke-width="2.8"/>`
  parts.push(circ(A, dm402c.teal))
  parts.push(circ(B, dm402c.amber))
  parts.push(circ(C, dm402c.green))
  /* the red hatch pattern for every pairwise lens */
  parts.push(`<defs><pattern id="h402f2" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="${dm402c.red}" stroke-width="2.2"/></pattern></defs>`)
  /* geometry helpers — every point code-computed */
  const norm = (a: number): number => {
    let t = a
    while (t > Math.PI) t -= 2 * Math.PI
    while (t < -Math.PI) t += 2 * Math.PI
    return t
  }
  const arcPts = (cc: [number, number], a1: number, a2: number, n = 14): string => {
    const s: string[] = []
    for (let i = 0; i <= n; i++) {
      const a = a1 + ((a2 - a1) * i) / n
      s.push(`${(cc[0] + r * Math.cos(a)).toFixed(1)},${(cc[1] + r * Math.sin(a)).toFixed(1)}`)
    }
    return s.join(' ')
  }
  const lensPts = (p: [number, number], q: [number, number]): Array<[number, number]> => {
    const dx = q[0] - p[0], dy = q[1] - p[1]
    const d = Math.hypot(dx, dy)
    const a = d / 2
    const h = Math.sqrt(r * r - a * a)
    const mx = p[0] + (a * dx) / d, my = p[1] + (a * dy) / d
    return [
      [mx - (h * dy) / d, my + (h * dx) / d],
      [mx + (h * dy) / d, my - (h * dx) / d],
    ]
  }
  const lensPath = (p: [number, number], q: [number, number]): string => {
    const [P1, P2] = lensPts(p, q)
    const phi = Math.atan2(q[1] - p[1], q[0] - p[0])
    const t1 = norm(Math.atan2(P1[1] - p[1], P1[0] - p[0]) - phi)
    const t2 = norm(Math.atan2(P2[1] - p[1], P2[0] - p[0]) - phi)
    const arc1 = arcPts(p, phi + t1, phi + t2)
    const psi = phi + Math.PI
    const s1 = norm(Math.atan2(P2[1] - q[1], P2[0] - q[0]) - psi)
    const s2 = norm(Math.atan2(P1[1] - q[1], P1[0] - q[0]) - psi)
    const arc2 = arcPts(q, psi + s1, psi + s2)
    return `<polygon points="${arc1} ${arc2}" fill="url(#h402f2)" stroke="${dm402c.red}" stroke-width="1.8"/>`
  }
  /* the three pairwise lenses, hatched */
  parts.push(lensPath(A, B))
  parts.push(lensPath(A, C))
  parts.push(lensPath(B, C))
  /* the triple zone — the curvilinear triangle, filled solid teal on top */
  const inC = (p: [number, number]): boolean => Math.hypot(p[0] - C[0], p[1] - C[1]) < r
  const inA = (p: [number, number]): boolean => Math.hypot(p[0] - A[0], p[1] - A[1]) < r
  const inB = (p: [number, number]): boolean => Math.hypot(p[0] - B[0], p[1] - B[1]) < r
  const ab = lensPts(A, B).find((p) => inC(p)) as [number, number]
  const ac = lensPts(A, C).find((p) => inB(p)) as [number, number]
  const bc = lensPts(B, C).find((p) => inA(p)) as [number, number]
  const G: [number, number] = [
    (ab[0] + ac[0] + bc[0]) / 3,
    (ab[1] + ac[1] + bc[1]) / 3,
  ]
  const centreArc = (x: [number, number], v1: [number, number], v2: [number, number]): string => {
    const phi = Math.atan2(G[1] - x[1], G[0] - x[0])
    const t1 = norm(Math.atan2(v1[1] - x[1], v1[0] - x[0]) - phi)
    const t2 = norm(Math.atan2(v2[1] - x[1], v2[0] - x[0]) - phi)
    return arcPts(x, phi + t1, phi + t2, 10)
  }
  const centre =
    `<polygon points="${centreArc(A, ab, ac)} ${centreArc(C, ac, bc)} ${centreArc(B, bc, ab)}" fill="${dm402c.faint}" fill-opacity="0.95" stroke="${dm402c.tealInk}" stroke-width="1.8"/>`
  parts.push(centre)
  /* the region prices */
  parts.push(dm402Txt(240, 160, '50', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(240, 178, '2s only', 9.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(480, 160, '33', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(480, 178, '3s only', 9.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(360, 356, '20', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(360, 374, '5s only', 9.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Halo(360, 152, '− 16', 15, dm402c.red, 'middle', '700'))
  parts.push(dm402Halo(296, 254, '− 10', 15, dm402c.red, 'middle', '700'))
  parts.push(dm402Halo(424, 254, '− 6', 15, dm402c.red, 'middle', '700'))
  parts.push(dm402Halo(360, 232, '+ 3', 15, dm402c.tealInk, 'middle', '700'))
  /* the set names */
  parts.push(dm402Halo(238, 88, 'A — the 2s', 11, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(482, 88, 'B — the 3s', 11, dm402c.amber, 'middle', '700'))
  parts.push(dm402Halo(360, 418, 'C — the 5s', 11, dm402c.green, 'middle', '700'))
  /* the ledger panel */
  parts.push(dm402Rect(560, 96, 186, 210, dm402c.white, 0.9, dm402c.sep, 1.6))
  parts.push(dm402Txt(653, 120, 'THE TERMS, CODED', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Rect(576, 136, 16, 16, dm402c.green, 0.45, dm402c.green, 1.4))
  parts.push(dm402Txt(600, 149, 'singles: 103', 10.5, dm402c.ink, 'start', '600'))
  parts.push(dm402Rect(576, 164, 16, 16, dm402c.red, 0.35, dm402c.red, 1.4))
  parts.push(dm402Txt(600, 177, 'pairs: −32', 10.5, dm402c.ink, 'start', '600'))
  parts.push(dm402Rect(576, 192, 16, 16, dm402c.faint, 0.9, dm402c.tealInk, 1.4))
  parts.push(dm402Txt(600, 205, 'the triple: +3', 10.5, dm402c.ink, 'start', '600'))
  parts.push(dm402Txt(653, 240, '50 + 33 + 20 = 103', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(653, 262, '− 16 − 10 − 6 = − 32', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(653, 284, '+ 3 = 74', 11, dm402c.green, 'middle', '700'))
  /* the footnotes */
  parts.push(dm402Txt(380, 444, 'the multiples of 30 — 30, 60, 90 — were paid three times as singles and refunded three times as pairs: net zero — so the law restores ONE seat, the +3', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 466, 'each of the seven zones of the diagram carries its term of the census: three singles, three pairwise refunds, one triple restored', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 480, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the divisibility register: the 1..100 grid, the    */
/* 3s teal, the 5s amber, the six 15s orange and double-ringed —       */
/* the union 33 + 20 − 6 = 47                                          */
/* ------------------------------------------------------------------ */
const dm402F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE DIVISIBILITY REGISTER — 3s AND 5s ACROSS 1..100', 13, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(186, 42, 'the grid, cell by cell', 10.5, dm402c.mid, 'middle', '700'))
  const cellFill = (n: number): { fill: string; ring: string; op: number; w: number } => {
    if (n % 15 === 0) return { fill: dm402c.orange, ring: dm402c.red, op: 0.5, w: 2.4 }
    if (n % 3 === 0) return { fill: dm402c.teal, ring: dm402c.tealInk, op: 0.4, w: 1.1 }
    if (n % 5 === 0) return { fill: dm402c.amber, ring: dm402c.amber, op: 0.4, w: 1.1 }
    return { fill: dm402c.paper, ring: dm402c.ink, op: 0.9, w: 0.7 }
  }
  for (let n = 1; n <= 100; n++) {
    const row = Math.floor((n - 1) / 10)
    const col = (n - 1) % 10
    const x = 36 + col * 29
    const y = 56 + row * 29
    const c = cellFill(n)
    const hot = n % 3 === 0 || n % 5 === 0
    parts.push(dm402Rect(x, y, 27, 27, c.fill, c.op, c.ring, c.w))
    parts.push(dm402Txt(x + 13.5, y + 18, `${n}`, 9.5, hot ? dm402c.ink : dm402c.mid, 'middle', hot ? '700' : '400'))
  }
  /* the legend chips */
  const chip = (y: number, fill: string, ring: string, op: number): string =>
    dm402Rect(366, y, 18, 18, fill, op, ring, 1.6)
  parts.push(chip(64, dm402c.teal, dm402c.tealInk, 0.4))
  parts.push(dm402Txt(392, 77, 'multiples of 3 — 33 cells', 11, dm402c.ink, 'start', '600'))
  parts.push(chip(94, dm402c.amber, dm402c.amber, 0.4))
  parts.push(dm402Txt(392, 107, 'multiples of 5 — 20 cells', 11, dm402c.ink, 'start', '600'))
  parts.push(chip(124, dm402c.orange, dm402c.red, 0.5))
  parts.push(dm402Txt(392, 137, 'multiples of 15 — 6 cells, in BOTH registers', 11, dm402c.red, 'start', '700'))
  /* the union panel */
  parts.push(dm402Rect(366, 158, 380, 156, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(556, 182, 'THE UNION CENSUS', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(556, 210, '⌊100/3⌋ = 33   ⌊100/5⌋ = 20   ⌊100/15⌋ = 6', 11.5, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(556, 240, '33 + 20 − 6 = 47', 15, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(556, 266, 'divisible by 3 or 5 — 47 cells of the hundred', 10.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(556, 294, 'neither: 100 − 47 = 53', 11.5, dm402c.ink, 'middle', '700'))
  /* the footnotes */
  parts.push(dm402Txt(380, 340, 'the six orange cells — 15, 30, 45, 60, 75, 90 — are the census’s hinge: paid once by the 3-register, once by the 5-register, refunded once by the law', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 362, 'the register generalises: 2, 3 or 5 runs the same grid through three sets — the 74 of the alternating census, next figure', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 382, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the surjection machine: 6 inputs into 3 boxes,    */
/* the ledger 3⁶ = 729 all, − 3·2⁶ = 192 box-missers,                 */
/* + 3 the constants: 729 − 192 + 3 = 540                              */
/* ------------------------------------------------------------------ */
const dm402F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE SURJECTION MACHINE — ONTO FROM A 6-SET TO A 3-SET', 13, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(180, 44, 'THE DOMAIN — SIX INPUTS', 10.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Txt(330, 44, 'THE CODOMAIN — THREE BOXES', 10.5, dm402c.tealInk, 'middle', '700'))
  const names = ['a', 'b', 'c', 'd', 'e', 'f']
  const dy = [92, 128, 164, 200, 236, 272]
  for (let i = 0; i < 6; i++) {
    parts.push(dm402Dot(130, dy[i], dm402c.teal, 7))
    parts.push(dm402Txt(102, dy[i] + 4, names[i], 12, dm402c.ink, 'middle', '700'))
  }
  const boxes = [116, 186, 256]
  for (let j = 0; j < 3; j++) {
    parts.push(dm402Rect(292, boxes[j] - 20, 76, 40, dm402c.faint, 0.5, dm402c.teal, 2.2))
    parts.push(dm402Txt(330, boxes[j] + 5, `${j + 1}`, 15, dm402c.tealInk, 'middle', '700'))
  }
  /* a sample onto function: all three boxes hit */
  const send = [0, 1, 2, 0, 2, 1]
  for (let i = 0; i < 6; i++) parts.push(dm402Arrow(140, dy[i], 288, boxes[send[i]], dm402c.teal, 1.8))
  parts.push(dm402Txt(206, 306, 'the drawn sample is ONTO — every box hit', 10.5, dm402c.green, 'middle', '700'))
  /* the ledger */
  parts.push(dm402Rect(424, 56, 322, 252, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(585, 80, 'THE LEDGER — WHICH FUNCTIONS COUNT', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(585, 108, 'all functions: each input picks a box', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(585, 132, '3⁶ = 729', 15, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(585, 162, 'miss a FIXED box: 2⁶ = 64 each', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(585, 184, 'miss some box: 3 · 2⁶ = 192 — SUBTRACT', 11, dm402c.red, 'middle', '700'))
  parts.push(dm402Txt(585, 214, 'miss TWO fixed boxes: 1⁶ = 1 each', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(585, 236, 'the three constants, paid twice above: RESTORE 3', 10.5, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(585, 266, '729 − 192 + 3 = 540', 15, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(585, 292, 'not onto: 729 − 540 = 189', 10.5, dm402c.mid, 'middle'))
  /* the formula footnotes */
  parts.push(dm402Txt(380, 340, 'onto(m → n) = nᵐ − C(n,1)(n−1)ᵐ + C(n,2)(n−2)ᵐ − ⋯ — the alternating census run on the missed boxes', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 362, 'a constant function misses TWO boxes — subtracted once per missed box — so the census restores it once: that is the +3', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the derangement register: !3 and !4 listed as      */
/* chip rows, !5 = 44 and !6 = 265 read off the alternating formula    */
/* ------------------------------------------------------------------ */
const dm402F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE DERANGEMENT REGISTER — !3 THROUGH !6', 13, dm402c.ink, 'middle', '700'))
  const chip = (x: number, y: number, v: number, col: string): string =>
    dm402Rect(x, y, 24, 30, dm402c.white, 0.95, col, 2) +
    dm402Txt(x + 12, y + 21, `${v}`, 14, dm402c.ink, 'middle', '700')
  const row = (cx: number, y: number, digits: number[], col: string): string => {
    const cw = 26
    const total = digits.length * cw + (digits.length - 1) * 4
    const x0 = cx - total / 2
    let s = ''
    for (let j = 0; j < digits.length; j++) s += chip(x0 + j * (cw + 4), y, digits[j], col)
    return s
  }
  const panels = [
    { x: 16, w: 178, head: '!3 = 2' },
    { x: 202, w: 178, head: '!4 = 9' },
    { x: 388, w: 178, head: '!5 = 44' },
    { x: 574, w: 178, head: '!6 = 265' },
  ]
  for (const p of panels) parts.push(dm402Rect(p.x, 38, p.w, 246, dm402c.white, 0.9, dm402c.sep, 1.6))
  parts.push(dm402Txt(105, 62, '!3 = 2', 15, dm402c.ink, 'middle', '700'))
  parts.push(row(105, 80, [2, 3, 1], dm402c.teal))
  parts.push(row(105, 124, [3, 1, 2], dm402c.teal))
  parts.push(dm402Txt(105, 196, 'every digit displaced —', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(105, 214, 'no hat home, either row', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(105, 236, 'the two of them, listed in full', 10, dm402c.mid, 'middle', '700'))
  parts.push(dm402Txt(105, 256, 'row: 2 3 1 and 3 1 2', 10, dm402c.mid, 'middle'))
  parts.push(dm402Txt(291, 62, '!4 = 9', 15, dm402c.ink, 'middle', '700'))
  parts.push(row(291, 84, [2, 1, 4, 3], dm402c.teal))
  parts.push(dm402Txt(291, 158, 'and eight more — 9 in all:', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(291, 176, '2143, 2341, 2413, 3142,', 9.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(291, 192, '3412, 3421, 4123, 4312, 4321', 9.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(291, 216, 'listing dies at !5 —', 10, dm402c.mid, 'middle', '700'))
  parts.push(dm402Txt(291, 234, 'the formula takes over', 10, dm402c.mid, 'middle'))
  parts.push(dm402Txt(477, 62, '!5 = 44', 15, dm402c.ink, 'middle', '700'))
  parts.push(dm402Rect(433, 96, 88, 42, dm402c.panel2, 0.85, dm402c.orange, 2.4))
  parts.push(dm402Txt(477, 124, '44', 19, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(477, 166, '120·(1 − 1 + 1/2 − 1/6', 10, dm402c.ink, 'middle'))
  parts.push(dm402Txt(477, 184, '+ 1/24 − 1/120) = 44', 10, dm402c.ink, 'middle'))
  parts.push(dm402Txt(477, 212, 'the alternating sum = 11/30,', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(477, 230, 'and 120 · 11/30 = 44', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(663, 62, '!6 = 265', 15, dm402c.ink, 'middle', '700'))
  parts.push(dm402Rect(609, 96, 108, 42, dm402c.panel2, 0.85, dm402c.orange, 2.4))
  parts.push(dm402Txt(663, 124, '265', 19, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(663, 166, '720·(1 − 1 + 1/2 − 1/6 + 1/24', 9.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(663, 184, '− 1/120 + 1/720) = 265', 10, dm402c.ink, 'middle'))
  parts.push(dm402Txt(663, 212, 'the alternating sum = 265/720,', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(663, 230, 'and 720 · 265/720 = 265', 10, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(380, 314, 'no digit home, in any row — the register grows by the alternating formula, not by listing; !5 and !6 are read off the sum, never enumerated', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 336, 'the proportions as they fall: 2/6 = 0.3333333, 9/24 = 0.375, 44/120 = 0.3666667, 265/720 = 0.3680556 — the limit taking shape', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 356, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the hat-check story: six hats, the 6-cycle return  */
/* drawn, the ledger 720 total, 265 nobody right, 455 somebody right   */
/* ------------------------------------------------------------------ */
const dm402F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE HAT-CHECK PROBLEM — 265 WRONG WAYS AGAINST 720', 13, dm402c.ink, 'middle', '700'))
  const gy = [96, 132, 168, 204, 240, 276]
  for (let i = 0; i < 6; i++) {
    /* the hat: brim plus crown */
    parts.push(dm402Rect(74, gy[i] - 4, 28, 4, dm402c.teal, 0.9, dm402c.tealInk, 1.4))
    parts.push(dm402Rect(80, gy[i] - 20, 16, 16, dm402c.faint, 0.8, dm402c.tealInk, 1.4))
    parts.push(dm402Txt(88, gy[i] + 18, `hat ${i + 1}`, 9.5, dm402c.tealInk, 'middle'))
  }
  for (let i = 0; i < 6; i++) {
    parts.push(dm402Dot(306, gy[i], dm402c.amber, 7))
    parts.push(dm402Txt(322, gy[i] + 4, `guest ${i + 1}`, 10.5, dm402c.ink, 'start', '600'))
  }
  /* the drawn return: hat i to guest i+1, wrapping — a 6-cycle, nobody right */
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6
    parts.push(dm402Arrow(104, gy[i] - 6, 294, gy[j], dm402c.teal, 1.8))
  }
  parts.push(dm402Txt(196, 306, 'the drawn return: hat 1 to guest 2, hat 2 to guest 3, ⋯, hat 6 to guest 1', 10.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(196, 324, 'a 6-cycle — nobody right, one of the 265', 10.5, dm402c.green, 'middle', '700'))
  /* the ledger */
  parts.push(dm402Rect(424, 56, 320, 240, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(584, 80, 'THE LEDGER', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(584, 108, 'all returns: 6! = 720', 12, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(584, 138, 'nobody right: !6 = 265', 12.5, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(584, 168, 'somebody right: 720 − 265 = 455', 12, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(584, 202, 'the proportion: 265/720 = 0.3680556', 12, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(584, 232, 'the limit it tends to: 1/e = 0.3678794', 11, dm402c.red, 'middle', '700'))
  parts.push(dm402Txt(584, 262, 'the gap: 0.0001762 — under 1/7! = 0.0001984', 10, dm402c.mid, 'middle'))
  /* the proportion bar: the 720 returns split 265 to 455 */
  const barX = 60, barW = 360, barY = 350
  const greenW = (265 / 720) * barW
  parts.push(dm402Rect(barX, barY, greenW, 16, dm402c.green, 0.65, dm402c.green, 1.2))
  parts.push(dm402Rect(barX + greenW, barY, barW - greenW, 16, dm402c.amber, 0.4, dm402c.amber, 1.2))
  parts.push(dm402Txt(barX + greenW / 2, barY + 30, '265 nobody right', 10, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(barX + greenW + (barW - greenW) / 2, barY + 30, '455 somebody right', 10, dm402c.amber, 'middle', '700'))
  parts.push(dm402Txt(584, barY + 12, 'the 720 returns, split 265 : 455', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 392, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the proportion curve: !n/n! from n = 1 to n = 8,   */
/* zigzagging onto the dashed limit line 1/e = 0.3678794               */
/* ------------------------------------------------------------------ */
const dm402F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE PROPORTION CURVE — !n/n! FALLING ONTO 1/e', 13, dm402c.ink, 'middle', '700'))
  const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1))
  const der = (n: number): number => {
    let s = 0
    for (let k = 0; k <= n; k++) s += (k % 2 === 0 ? 1 : -1) / fact(k)
    return Math.round(fact(n) * s)
  }
  const NMAX = 8
  const x0 = 96, x1 = 656, y0 = 352, y1 = 88
  const vx = (n: number): number => x0 + ((n - 1) * (x1 - x0)) / (NMAX - 1)
  const vy = (v: number): number => y0 - (v / 0.55) * (y0 - y1)
  /* the gridlines */
  for (let g = 0; g <= 5; g++) {
    const v = g / 10
    parts.push(dm402Line(x0, vy(v), x1, vy(v), dm402c.ink, g === 0 ? 2.4 : 0.8, g === 0 ? '' : '3 4'))
    parts.push(dm402Txt(x0 - 10, vy(v) + 3.5, `${v.toFixed(1)}`, 9.5, dm402c.mid, 'end', '600'))
  }
  /* the limit line 1/e = 0.3678794 */
  const einv = 0.3678794
  parts.push(dm402Line(x0, vy(einv), 700, vy(einv), dm402c.red, 2, '7 5'))
  parts.push(dm402Halo(700, vy(einv) - 10, 'the limit: 1/e = 0.3678794', 10.5, dm402c.red, 'end', '700'))
  /* the curve and its stations */
  const pts: Array<[number, number]> = []
  for (let n = 1; n <= NMAX; n++) pts.push([vx(n), vy(der(n) / fact(n))])
  parts.push(dm402Smooth(pts, dm402c.teal, 3))
  for (let n = 1; n <= NMAX; n++) parts.push(dm402Dot(vx(n), vy(der(n) / fact(n)), dm402c.tealInk, 4.5))
  for (let n = 1; n <= NMAX; n++) parts.push(dm402Txt(vx(n), y0 + 22, `${n}`, 10, dm402c.mid, 'middle', '600'))
  parts.push(dm402Txt(376, y0 + 42, 'n — the number of hats', 10.5, dm402c.tealInk, 'middle'))
  /* the station labels */
  parts.push(dm402Halo(vx(1) + 14, vy(0) - 10, '!1 = 0', 9.5, dm402c.tealInk, 'start', '700'))
  parts.push(dm402Halo(vx(2), vy(0.5) - 12, '0.5', 10, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(vx(3), vy(1 / 3) + 22, '0.3333333', 9.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(vx(4), vy(0.375) - 14, '0.375', 9.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(vx(5), vy(44 / 120) + 24, '0.3666667', 9.5, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Badge(vx(6), vy(265 / 720) - 36, '!6', dm402c.orange))
  parts.push(dm402Halo(vx(6), vy(265 / 720) - 16, '0.3680556', 10, dm402c.orange, 'middle', '700'))
  parts.push(dm402Halo(vx(7) + 12, vy(1854 / 5040) + 22, '0.3678571', 9, dm402c.tealInk, 'start', '600'))
  parts.push(dm402Halo(vx(8), vy(14833 / 40320) - 14, '0.3678819', 9, dm402c.tealInk, 'end', '600'))
  /* the footnotes */
  parts.push(dm402Txt(380, 434, 'the register zigzags onto its limit: 0, 0.5, 0.3333333, 0.375, 0.3666667, 0.3680556, 0.3678571, 0.3678819 — each swing smaller than the last', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 456, 'the series behind it: !n/n! = 1 − 1 + 1/2! − 1/3! + ⋯ ± 1/n! — the partial sums of 1/e, Real Analysis’s constant, converging from both sides', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 472, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the totient machine: φ(12) = 4, the coprimes      */
/* {1, 5, 7, 11} green among the twelve, the 2s teal, the 3s amber,    */
/* the 6s orange and double-counted — 12 − 6 − 4 + 2 = 4              */
/* ------------------------------------------------------------------ */
const dm402F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 20, 'THE TOTIENT MACHINE — φ(12) = 4, THE COPRIMES AMONG 1..12', 13, dm402c.ink, 'middle', '700'))
  for (let k = 1; k <= 12; k++) {
    const x = 42 + (k - 1) * 42
    let fill = dm402c.green, ring = dm402c.green, op = 0.45
    if (k % 2 === 0 && k % 3 === 0) { fill = dm402c.orange; ring = dm402c.red; op = 0.6 }
    else if (k % 2 === 0) { fill = dm402c.teal; ring = dm402c.tealInk; op = 0.4 }
    else if (k % 3 === 0) { fill = dm402c.amber; ring = dm402c.amber; op = 0.45 }
    parts.push(dm402Rect(x, 54, 38, 46, fill, op, ring, 2))
    parts.push(dm402Txt(x + 19, 84, `${k}`, 15, dm402c.ink, 'middle', '700'))
  }
  /* the legend */
  const rows = [
    { c: dm402c.green, op: 0.45, t: 'coprime to 12: {1, 5, 7, 11} — 4 cells — φ(12) = 4' },
    { c: dm402c.teal, op: 0.4, t: 'share the factor 2: 6 cells (2, 4, 6, 8, 10, 12)' },
    { c: dm402c.amber, op: 0.45, t: 'share the factor 3: 4 cells (3, 6, 9, 12)' },
    { c: dm402c.orange, op: 0.6, t: 'share both — the 6-multiples {6, 12}: subtracted twice, restored once' },
  ]
  for (let i = 0; i < rows.length; i++) {
    parts.push(dm402Rect(42, 130 + i * 28, 18, 18, rows[i].c, rows[i].op, dm402c.ink, 1.2))
    parts.push(dm402Txt(68, 143 + i * 28, rows[i].t, 10.5, dm402c.ink, 'start', '600'))
  }
  /* the ledger panel */
  parts.push(dm402Rect(556, 122, 190, 148, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(651, 146, 'THE LEDGER', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(651, 174, '12 − 6 − 4 + 2 = 4', 13, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(651, 200, 'φ(12) = 4', 13, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(651, 226, 'φ(60) = 16', 12, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(651, 252, 'φ(360) = 96', 12, dm402c.ink, 'middle', '700'))
  /* the footnotes */
  parts.push(dm402Txt(380, 262, 'the non-coprimes are exactly the union of the 2-register and the 3-register — the two-set law with the overlap {6, 12}: 6 + 4 − 2 = 8, and 12 − 8 = 4', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 284, 'φ(60) = 60·(1/2)·(2/3)·(4/5) = 16 and φ(360) = 360·(1/2)·(2/3)·(4/5) = 96 — the same prime skeleton {2, 3, 5} at a different width', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 306, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the union count verified: the 3-or-5 register  */
/* as a two-set Venn, 33 + 20 − 6 = 47, audited by the four regions    */
/* ------------------------------------------------------------------ */
const dm402S1 = (): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 18, 'S1 — THE UNION COUNT VERIFIED: 33 + 20 − 6 = 47', 13, dm402c.ink, 'middle', '700'))
  const r = 84, ax = 232, bx = 372, cy = 168
  parts.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="${dm402c.teal}" fill-opacity="0.15" stroke="${dm402c.teal}" stroke-width="2.8"/>`)
  parts.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${dm402c.amber}" fill-opacity="0.15" stroke="${dm402c.amber}" stroke-width="2.8"/>`)
  const hh = Math.sqrt(r * r - 70 * 70)
  const mx = (ax + bx) / 2
  parts.push(`<defs><pattern id="h402s1" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="${dm402c.red}" stroke-width="2.2"/></pattern></defs>`)
  parts.push(`<path d="M ${mx} ${(cy - hh).toFixed(1)} A ${r} ${r} 0 0 1 ${mx} ${(cy + hh).toFixed(1)} A ${r} ${r} 0 0 1 ${mx} ${(cy - hh).toFixed(1)} Z" fill="url(#h402s1)" stroke="${dm402c.red}" stroke-width="2"/>`)
  parts.push(dm402Halo(196, 162, '27', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(196, 182, '3s only', 9.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Halo(302, 162, '6', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(302, 182, 'both — the 15s', 9, dm402c.red, 'middle'))
  parts.push(dm402Halo(408, 162, '14', 17, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(408, 182, '5s only', 9.5, dm402c.amber, 'middle'))
  parts.push(dm402Halo(204, 58, 'the 3s — 33', 11, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Halo(400, 58, 'the 5s — 20', 11, dm402c.amber, 'middle', '700'))
  parts.push(dm402Txt(88, 268, '53 — in neither register', 10.5, dm402c.mid, 'middle', '700'))
  /* the audit panel */
  parts.push(dm402Rect(500, 48, 244, 224, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(622, 72, 'THE AUDIT, BOTH ROADS', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(622, 100, 'T only: 33 − 6 = 27', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(622, 124, 'both: 6', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(622, 148, 'F only: 20 − 6 = 14', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(622, 180, 'union: 27 + 6 + 14 = 47', 11.5, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(622, 204, '= 33 + 20 − 6 = 47 ✓', 11.5, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(622, 232, 'neither: 100 − 47 = 53', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(622, 256, 'and 47 + 53 = 100, closed', 10.5, dm402c.tealInk, 'middle'))
  parts.push(dm402Txt(380, 298, 'the register closed twice — once by the law, once by the four-region audit: both roads read 47, and the complement holds the other 53 of the hundred', 10.5, dm402c.ink, 'middle'))
  return dm402Svg(760, 314, 'The union count verified: the 3-or-5 register as a two-set Venn — 27 three-only, 6 both, 14 five-only, union 47, neither 53', 'A Venn diagram with two overlapping circles. The left circle holds the 33 multiples of 3, with 27 in the three-only region; the right holds the 20 multiples of 5, with 14 five-only; the hatched lens holds the 6 multiples of 15. An audit panel reads: three-only 27, both 6, five-only 14, union 27 plus 6 plus 14 equals 47, equal to 33 plus 20 minus 6 equals 47, neither 100 minus 47 equals 53, and 47 plus 53 equals 100. A footnote states that both roads read 47.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — a derangement listed: the nine of four,        */
/* every row checked digit by digit                                    */
/* ------------------------------------------------------------------ */
const dm402S2 = (): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 18, 'S2 — THE NINE DERANGEMENTS OF FOUR, LISTED', 13, dm402c.ink, 'middle', '700'))
  const entries = [
    [2, 1, 4, 3], [2, 3, 4, 1], [2, 4, 1, 3],
    [3, 1, 4, 2], [3, 4, 1, 2], [3, 4, 2, 1],
    [4, 1, 2, 3], [4, 3, 1, 2], [4, 3, 2, 1],
  ]
  const chip = (x: number, y: number, v: number): string =>
    dm402Rect(x, y, 22, 28, dm402c.white, 0.95, dm402c.teal, 1.8) +
    dm402Txt(x + 11, y + 20, `${v}`, 13, dm402c.ink, 'middle', '700')
  for (let e = 0; e < 9; e++) {
    const col = e % 3
    const row = Math.floor(e / 3)
    const px = 24 + col * 244
    const py = 40 + row * 76
    parts.push(dm402Rect(px, py, 228, 68, dm402c.paper, 0.9, dm402c.sep, 1.4))
    for (let j = 0; j < 4; j++) parts.push(chip(px + 18 + j * 26, py + 12, entries[e][j]))
    parts.push(dm402Txt(px + 166, py + 32, '✓', 16, dm402c.green, 'middle', '700'))
    parts.push(dm402Txt(px + 166, py + 52, 'none home', 8.5, dm402c.green, 'middle', '700'))
  }
  parts.push(dm402Txt(380, 296, 'nine returns of the twenty-four — the register !4 = 9; beside it !3 = 2 (231, 312); above it !5 = 44 and !6 = 265, read off the formula', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 316, 'every row checked: position 1 never holds 1, position 2 never holds 2, position 3 never holds 3, position 4 never holds 4 — no hat home, nine times over', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 332, 'The nine derangements of four listed as chip rows — 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321 — each checked with no digit home', 'A three by three grid of nine panels, each holding a four-digit derangement of 1, 2, 3, 4 as four chips: 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312 and 4321. Each panel carries a green check and the phrase none home. Footnotes state that nine of the twenty-four returns leave nobody right, that !3 = 2 sits beside the register as 231 and 312, that !5 = 44 and !6 = 265 are read off the formula instead of listed, and that every row is checked position by position.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — a totient computed: φ(360) = 96, the full       */
/* alternating census with running subtotals                           */
/* ------------------------------------------------------------------ */
const dm402S3 = (): string => {
  const parts: string[] = []
  parts.push(dm402Txt(380, 18, 'S3 — φ(360) = 96, THE FULL ALTERNATING CENSUS', 13, dm402c.ink, 'middle', '700'))
  const rows = [
    { term: '360', note: 'every number from 1 to 360', run: '360', col: dm402c.ink },
    { term: '− 180', note: 'multiples of 2', run: '180', col: dm402c.red },
    { term: '− 120', note: 'multiples of 3', run: '60', col: dm402c.red },
    { term: '− 72', note: 'multiples of 5', run: '−12', col: dm402c.red },
    { term: '+ 60', note: 'multiples of 6 — paid twice, refunded', run: '48', col: dm402c.green },
    { term: '+ 36', note: 'multiples of 10 — paid twice, refunded', run: '84', col: dm402c.green },
    { term: '+ 24', note: 'multiples of 15 — paid twice, refunded', run: '108', col: dm402c.green },
    { term: '− 12', note: 'multiples of 30 — net zero: 1 − 3 + 3 − 1', run: '96', col: dm402c.red },
  ]
  parts.push(dm402Txt(88, 38, 'the term', 9.5, dm402c.mid, 'end', '700'))
  parts.push(dm402Txt(104, 38, 'the register', 9.5, dm402c.mid, 'start', '700'))
  parts.push(dm402Txt(466, 38, 'running', 9.5, dm402c.mid, 'end', '700'))
  for (let i = 0; i < rows.length; i++) {
    const y = 58 + i * 28
    parts.push(dm402Txt(88, y, rows[i].term, 13, rows[i].col, 'end', '700'))
    parts.push(dm402Txt(104, y, rows[i].note, 10.5, dm402c.ink, 'start', '600'))
    parts.push(dm402Txt(466, y, rows[i].run, 12, i === 7 ? dm402c.green : dm402c.ink, 'end', i === 7 ? '700' : '600'))
    if (i < 7) parts.push(dm402Line(80, y + 9, 470, y + 9, dm402c.sep, 0.8))
  }
  /* the product-form panel */
  parts.push(dm402Rect(492, 62, 252, 196, dm402c.panel, 0.5, dm402c.sep, 1.6))
  parts.push(dm402Txt(618, 86, 'THE PRODUCT FORM', 11, dm402c.ink, 'middle', '700'))
  parts.push(dm402Txt(618, 114, '360 = 2³·3²·5', 12, dm402c.tealInk, 'middle', '700'))
  parts.push(dm402Txt(618, 142, 'φ(360) = 360·(1/2)·(2/3)·(4/5)', 11, dm402c.ink, 'middle', '600'))
  parts.push(dm402Txt(618, 170, '= 96', 15, dm402c.green, 'middle', '700'))
  parts.push(dm402Txt(618, 198, 'the running count dips to −12', 10, dm402c.red, 'middle'))
  parts.push(dm402Txt(618, 216, 'before the pairs restore it —', 10, dm402c.red, 'middle'))
  parts.push(dm402Txt(618, 234, 'the overshoot is the census, honest', 10, dm402c.red, 'middle'))
  parts.push(dm402Txt(380, 292, 'the 30-multiples {30, 60, ⋯, 360} were subtracted three times as singles and restored three times as pairs — net zero — so the last term restores ONE seat: −12; the coprimes are what survives: 96', 10.5, dm402c.ink, 'middle'))
  parts.push(dm402Txt(380, 312, 'the same skeleton as φ(60) = 16: 60 = 2²·3·5 and 60·(1/2)·(2/3)·(4/5) = 16 — both densities 4/15, the totient’s structural tell', 10.5, dm402c.tealInk, 'middle'))
  return dm402Svg(760, 332, 'A totient computed: phi of 360 equals 96, the alternating census 360 minus 180 minus 120 minus 72 plus 60 plus 36 plus 24 minus 12 with running subtotals', 'An eight-row ledger. Row one: 360, every number from 1 to 360, running 360. Row two: minus 180, multiples of 2, running 180. Row three: minus 120, multiples of 3, running 60. Row four: minus 72, multiples of 5, running minus 12. Row five: plus 60, multiples of 6 paid twice and refunded, running 48. Row six: plus 36, multiples of 10, running 84. Row seven: plus 24, multiples of 15, running 108. Row eight: minus 12, multiples of 30 with net zero, running 96. A side panel gives the product form: 360 = 2 cubed times 3 squared times 5, phi of 360 = 360 times one half times two thirds times four fifths equals 96. Footnotes explain the negative dip and the shared skeleton with phi of 60.', parts)
}

/* -- MORE dm402 FIGURES ABOVE THIS ANCHOR -- */

/* ------------------------------------------------------------------ */
/* THE LESSON                                                           */
/* ------------------------------------------------------------------ */
export const lessonDm402: Lesson = {
  id: 'dm-inclusion-exclusion-and-derangements',
  number: '4.2',
  title: 'Inclusion–Exclusion and Derangements',
  concepts: [
    'inclusion-exclusion',
    'the alternating census',
    'surjections',
    'derangements',
    'the hat-check problem',
    'Euler’s totient',
  ],
  objectives: [
    'Derive the two-set law |A ∪ B| = |A| + |B| − |A ∩ B| from the double-counted overlap, and recall the chapter-one census 22 + 18 − 9 = 31 as the law’s anchor witness.',
    'Run the alternating census — singles − pairs + triple — and its n-set generalization, computing the engine-pinned registers: divisible by 3 or 5 in 1..100 gives 33 + 20 − 6 = 47, and by 2, 3 or 5 gives 74.',
    'Count surjections by inclusion–exclusion — nᵐ − C(n,1)(n−1)ᵐ + ⋯ — and verify the witness machine from a 6-set onto a 3-set: 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540.',
    'Define the derangement as the fixed-point-free permutation, compute the register !3 = 2, !4 = 9, !5 = 44, !6 = 265 by the alternating formula, and tell the hat-check story at full width.',
    'Trace the hat-check proportion !6/6! = 0.3680556 toward its limit 1/e = 0.3678794, bounding the gap by the first omitted term and naming Real Analysis as the destination’s owner.',
    'Compute Euler’s totient by inclusion–exclusion as φ(n) = n times the product of (1 − 1/p) over the prime factors, verifying φ(12) = 4, φ(60) = 16 and φ(360) = 96 on the coprime reading.',
  ],
  prerequisites: ['dm-the-pigeonhole-principle-at-depth', 'dm-sets-functions-and-sequences-at-work'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from 4.1 and the plan                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.1 proved existence by crowding: thirteen people force a shared birth month, 367 force a shared birthday, and every 2-colouring of K₆ hides a monochromatic triangle — the pigeonhole principle at depth. Its verdicts are magnificent and uncounted: SOME box is crowded, the principle says, and it never says by how many. This lesson is the complementary machine. Where the pigeonhole guarantees, inclusion–exclusion COUNTS — and it counts the hard way, through the overlaps, because the easy way is wrong. The addition principle of Advanced Algebra’s counting chapters is honest only for disjoint sets: |A| + |B| when A and B share nothing. The moment two sets share residents, the naive sum pays the shared twice, and every formula in this lesson is a repair of that one double payment. The chapter’s engine pinned every number before a word of this prose was written: the class census 22 + 18 − 9 = 31, the divisibility registers 33 + 20 − 6 = 47 and 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, the surjection count 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540, the derangement register !3 = 2, !4 = 9, !5 = 44, !6 = 265 with its proportion and its limit, and the totients φ(12) = 4, φ(60) = 16, φ(360) = 96. One repair carries all of them.',
    },
    {
      kind: 'para',
      text: 'The plan is six moves. First, the overlap correction: the two-set law derived as a refund, with the chapter-one census 22 + 18 − 9 = 31 recalled as the anchor witness — the same class of 40, counted again with the law named. Second, the alternating census: the three-set law as singles − pairs + triple, the n-set law stated, and the pinned registers run in full — 33 + 20 − 6 = 47 for the 3-or-5 warm-up, then 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 for the 2-3-5 machine. Third, surjections counted: the onto formula by inclusion–exclusion, and the witness 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540 from a 6-set onto a 3-set, with Combinatorics named as the owner of the deeper register. Fourth, derangements and the hat-check problem: the register computed by the formula, the story told honestly, and the proportion !6/6! = 0.3680556 traced toward 1/e = 0.3678794 — Real Analysis owns the destination. Fifth, the totient counted: φ by the product over prime factors, with φ(12) = 4, φ(60) = 16, φ(360) = 96 as witnesses and Number Theory as the deep ground. Sixth, the exam shape: the GATE CS register and the handoff to lesson 4.3, where recurrences count these same objects by other means.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the overlap correction                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Overlap Correction' },
    {
      kind: 'para',
      text: 'Advanced Algebra’s counting chapters state the addition principle with perfect honesty: if A and B are disjoint, then |A ∪ B| = |A| + |B|. Disjointness is the whole ticket. A census-taker who counts the mathematics street and then the computer-science street gets the union right only if nobody lives on both — and in every real register, somebody does. Lesson 1.3, Sets, Functions and Sequences at Work, met the somebody: a class of 40 students with 22 studying mathematics, 18 studying computer science, and 9 studying both. The naive sum 22 + 18 = 40 pays those 9 students twice — once inside each subject count — and then declares, absurdly, that every student in the class studies at least one of the two, erasing the 9 who study neither. The overlap is not a nuisance at the edge of the count. It is the count’s central term, and this lesson is its repair.',
    },
    {
      kind: 'para',
      text: 'The law itself is one line, and the whole chapter stands on it. Before the formal statement, the census metaphor once, because the book keeps its promises in it: a union is a street directory, and the two-set law is the auditor who pays each resident exactly once. A resident of A only is paid by the |A| term alone. A resident of B only, by the |B| term alone. A resident of both arrives with two payments — one from each set that holds them — and the law reclaims one: net one payment, the same as everyone else. Nothing is subtracted from residents who were never double-paid; the refund is aimed exactly at the overlap. That targeting is what the naive sum lacks, and it is what the three-set law of the next section will have to work harder to keep.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Inclusion–exclusion (the two-set law)',
      text: 'For any two finite sets A and B: |A ∪ B| = |A| + |B| − |A ∩ B|. Thus every element of the union is paid exactly once by the right side: an element in exactly one set arrives once (inside |A| or inside |B|), and an element in both arrives twice and is refunded once. The naive sum |A| + |B| is the union census ONLY when the intersection is empty; the minus sign is a refund of a double payment, never a punishment of the overlap.',
    },
    {
      kind: 'equation',
      latex: '|A \\cup B| \\;=\\; |A| \\,+\, |B| \\,-\\, |A \\cap B| \\tag{4.1}',
      note: 'Read the law as an audit identity: |A| + |B| = |A ∪ B| + |A ∩ B|. The two given counts, split across the union and the overlap, always balance — 22 + 18 = 31 + 9 in the class census.',
    },
    {
      kind: 'derivation',
      title: 'The two-set law, derived by the region audit',
      statement: 'Claim: for any two finite sets A and B, |A ∪ B| = |A| + |B| − |A ∩ B|. The proof splits the diagram into its three disjoint regions and counts each side of the law separately.',
      steps: [
        {
          label: 'Split the union',
          formula: 'A \\cup B \\;=\\; (A \\setminus B) \\;\\cup\\; (A \\cap B) \\;\\cup\\; (B \\setminus A)',
          explanation: 'The three pieces are pairwise disjoint — the left-only residents, the shared residents, the right-only residents. Every count that follows is a count of disjoint pieces, where addition is honest.',
        },
        {
          label: 'Count the singles',
          formula: '|A| = |A \\setminus B| + |A \\cap B|, \\qquad |B| = |B \\setminus A| + |A \\cap B|',
          explanation: 'Each given set is the disjoint union of its exclusive part and the overlap — the both-residents sit inside |A| and inside |B| at the same time. This double membership is the whole engine of the law.',
        },
        {
          label: 'Add and compare',
          formula: '|A| + |B| = |A \\setminus B| + |B \\setminus A| + 2\\,|A \\cap B|',
          explanation: 'Adding the two equations pays the overlap TWICE — once from each side. The union, by the split of the first step, holds exactly ONE copy of it.',
        },
        {
          label: 'Refund one copy',
          formula: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B|',
          explanation: 'Subtract the second payment: one copy of the overlap remains, exactly as the union demands. The minus sign is a refund, not a punishment.',
        },
      ],
      result: 'The union census holds for every pair of finite sets: |A ∪ B| = |A| + |B| − |A ∩ B| — the naive sum with one refund per shared resident. Thus a shared element is paid twice and refunded once: net once, like every other resident of the union.',
    },
    {
      kind: 'para',
      text: 'Now the anchor witness, worked in full, region by region — the register this book banked in chapter one and recalls here as the chapter-four foundation. Mathematics only: 22 − 9 = 13. Both subjects: 9, the overlap itself. Computer science only: 18 − 9 = 9. The union, by the law: 22 + 18 − 9 = 31 study at least one of the two subjects. The neither count, by the complement: 40 − 31 = 9. And the audit that closes the register: 13 + 9 + 9 + 9 = 40 — three of the four regions read 9, the census’s own double-9 joke from lesson 1.3, with the mathematics-only 13 as the straight face that keeps the class at 40. Every one of these numbers was engine-pinned before lesson 1.3’s prose was written, and the engine pins them again for this lesson: the register is the same, and the law is what this chapter adds to it.',
    },
    {
      kind: 'figure',
      caption: 'The overlap correction, drawn. Two registers inside one universe: M, the 22 mathematics students (teal circle), and C, the 18 computer-science students (amber circle), inside the class of 40. The naive sum 22 + 18 = 40 pays the 9 both-students twice — the red-hatched lens — and would enroll the entire class in at least one subject. The two-set law refunds one both-payment: |M ∪ C| = 22 + 18 − 9 = 31 study at least one, and the complement closes the register — neither = 40 − 31 = 9. The four regions audit the census at 13 + 9 + 9 + 9 = 40: mathematics only 13, both 9, computer science only 9, neither 9 — three of the four reading 9, lesson 1.3’s double-9 joke, recalled here as the anchor of the whole chapter’s counting.',
      svg: dm402F1(
        'The two-set Venn: two registers of 22 and 18 inside a class of 40, the overlap of 9 hatched and refunded once, union 31, neither 9',
        'A Venn diagram with two overlapping circles inside a universe rectangle of 40. The left circle holds the 22 mathematics students, with 13 mathematics-only; the right circle holds the 18 computer-science students, with 9 computer-science-only; the lens-shaped overlap of 9 both-students is hatched red, labelled as counted twice by the naive sum 22 plus 18 and refunded once. A side panel runs the union census: 22 plus 18 minus 9 equals 31 at least one; neither equals 40 minus 31 equals 9; the naive sum 40 would enroll the whole class; the audit reads 13 plus 9 plus 9 plus 9 equals 40. Footnotes state the law and the complement reading.',
      ),
    },
    {
      kind: 'table',
      caption: 'The 40-student census of lesson 1.3, recalled region by region — the anchor witness of the two-set law. The naive sum 22 + 18 = 40 pays the both-9 twice and would enroll the entire class in at least one subject, erasing the nine who study neither; the law refunds one both-payment, and the four regions close the audit at exactly 40. Three of the four regions read 9 — the census’s double-9 joke — with the mathematics-only 13 as the straight face.',
      head: ['the region', 'the count', 'the reading'],
      rows: [
        ['mathematics only', '13', '22 − 9 — the mathematics register minus the shared'],
        ['both subjects', '9', 'the overlap — paid twice by the naive sum, once by the law'],
        ['computer science only', '9', '18 − 9 — the computer-science register minus the shared'],
        ['neither subject', '9', '40 − 31 — the complement of the union'],
        ['at least one (the union)', '31', '22 + 18 − 9 — the two-set law, the anchor witness'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two priced mistakes',
      text: 'The examination prices exactly two mis-signs of the overlap term. Subtracting TWICE gives 22 + 18 − 9 − 9 = 22: the both-students are erased from a union they belong to — the number 22 describes no region of the diagram. ADDING the overlap gives 22 + 18 + 9 = 49: a union of 49 inside a universe of 40, more residents than the class holds. The audit identity catches both: |A| + |B| = |A ∪ B| + |A ∩ B|, that is 40 = 31 + 9 — any answer that breaks the balance has mis-signed the refund.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The refund and the complement',
      text: 'Two readings make the law a working tool rather than a formula to misquote. THE REFUND READING: the minus sign never removes a resident; it removes a second PAYMENT. The both-9 stay in the union 31 — one of their two payments is reclaimed, and they keep their seat. THE COMPLEMENT READING: the law also closes the outside of the diagram — neither = |U| − |A ∪ B| = 40 − 31 = 9. A union census always produces four regions (left only, both, right only, neither), and the two-set law plus the universe counts all four without a single new idea. Every GATE CS union item is one of these four regions wearing a different story.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the alternating census                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Alternating Census' },
    {
      kind: 'para',
      text: 'Two sets was the repair of one double payment. Three sets is where the census earns its name, because the refunds start overlapping too. Let A, B and C be finite sets, and audit a resident by r, the number of sets that hold them: r = 0 in none, r = 1 in exactly one, r = 2 in exactly two, r = 3 in all three. The union wants each resident once. The naive sum of singles pays an r-resident r times. The pairwise intersections — subtracted — refund them C(r,2) times. The triple — added back — restores C(r,3). For r = 2 the ledger reads 2 − 1 = 1: matched. For r = 3 it reads 3 − 3 + 1 = 1: matched — and the +1 is the term the examination loves to drop. For r = 1 and r = 0 the ledger is trivially right. Singles − pairs + triple: every resident paid exactly once, whatever their class — the alternating census.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The alternating census (inclusion–exclusion, three sets and n sets)',
      text: 'For finite sets A, B, C: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. For n sets: the union is the sum of the singles, minus the sum of the pairs, plus the sum of the triples, alternating to the n-fold intersection — the k-fold terms carrying the sign (−1) raised to k+1. Thus the law is one alternating sum, and every resident is paid exactly once because Σ(−1)ᵏ⁺¹C(r,k) = 1 for every r ≥ 1: the binomial identity at the heart of the audit.',
    },
    {
      kind: 'equation',
      latex: '|A \\cup B \\cup C| \\;=\\; |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C| \\tag{4.2}',
      note: 'The three-set law: singles − pairs + triple. The class-census shape of (4.1) survives, but the refunds now overlap — a resident of all three sets is paid 3, refunded 3, restored 1.',
    },
    {
      kind: 'equation',
      latex: '\\left| \\bigcup_{i=1}^{n} A_i \\right| \\;=\\; \\sum_{i} |A_i| \\; - \\; \\sum_{i \\lt j} |A_i \\cap A_j| \\; + \\; \\cdots \\; + \\; (-1)^{n+1} \\left| \\bigcap_{i=1}^{n} A_i \\right| \\tag{4.3}',
      note: 'The n-set law — the alternating census in full. Each term is a k-fold intersection; the signs alternate; the audit identity Σ(−1)ᵏ⁺¹C(r,k) = 1 makes every resident’s net payment exactly one.',
    },
    {
      kind: 'derivation',
      title: 'The three-set law, by the membership audit',
      statement: 'Claim: |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|. The proof audits one resident at a time, by the number of sets that contain them.',
      steps: [
        {
          label: 'Fix a resident x',
          formula: 'r \\;=\\; \\#\\{ \\text{sets among } A, B, C \\text{ that hold } x \\}',
          explanation: 'Every resident falls into exactly one class: r = 0 (in none), r = 1 (in one set), r = 2 (in exactly two), r = 3 (in all three). The audit computes what each class contributes to each side of the law.',
        },
        {
          label: 'Check r = 0 and r = 1',
          formula: 'r = 0: \\; 0 = 0; \\qquad r = 1: \\; 1 = 1',
          explanation: 'A resident in no set is counted nowhere — both sides zero. A resident in exactly one set is counted once on the left, and once on the right inside their single |A| term, with no pair or triple term ever touching them: matched.',
        },
        {
          label: 'Check r = 2',
          formula: '2 - 1 = 1',
          explanation: 'A resident in exactly two sets — say A and B — is counted once on the left. On the right they arrive twice (|A| and |B|) and leave once (−|A ∩ B|): 2 − 1 = 1. Matched.',
        },
        {
          label: 'Check r = 3',
          formula: '3 - 3 + 1 = 1',
          explanation: 'A resident in all three sets arrives three times as a single, leaves three times as a pair (once per pair they belong to), and returns once in the triple: 3 − 3 + 1 = 1. Matched — and this is the +1 the examination loves to drop.',
        },
        {
          label: 'Sum the audit',
          formula: '\\text{every class matches} \\;\\Longrightarrow\\; \\text{the totals agree}',
          explanation: 'Both sides pay each resident exactly once, resident by resident, so the totals are equal. The same audit with the full binomial identity runs the n-set law of equation (4.3).',
        },
      ],
      result: 'Singles − pairs + triple: every resident paid exactly once, whatever their class — the house shorthand at r = 3 being 3 − 3 + 1 = 1, and the fully-loaded identity 1 − 3 + 3 − 1 = 0 pricing the net refund of a triple resident.',
    },
    {
      kind: 'para',
      text: 'The register idiom, warmed up on two sets before the three-set machine runs. Which numbers from 1 to 100 are divisible by 3 or by 5? The 3-register: ⌊100/3⌋ = 33 multiples — a floor, because 3·33 = 99 fits inside the hundred and 3·34 = 102 does not. The 5-register: ⌊100/5⌋ = 20 multiples, exact, since 5·20 = 100 itself belongs to the register. The overlap: divisible by both means divisible by 15, and ⌊100/15⌋ = 6 — the register 15, 30, 45, 60, 75, 90, ending at 90 because 15·7 = 105 overruns the hundred. The law: 33 + 20 − 6 = 47 numbers divisible by 3 or 5, and 100 − 47 = 53 divisible by neither. The audit regions close it: 27 in the 3s only, 6 in both, 14 in the 5s only — 27 + 6 + 14 = 47, and 47 + 53 = 100.',
    },
    {
      kind: 'figure',
      caption: 'The divisibility register, cell by cell. The 1..100 grid, ten by ten: every multiple of 3 tinted teal (33 cells), every multiple of 5 tinted amber (20 cells), and the six multiples of 15 — 15, 30, 45, 60, 75, 90 — orange with a red ring, because those six cells live in BOTH registers and are exactly what the naive sum 33 + 20 = 53 would double-pay. The two-set law runs the union census: ⌊100/3⌋ = 33, ⌊100/5⌋ = 20, ⌊100/15⌋ = 6, and 33 + 20 − 6 = 47, with 100 − 47 = 53 cells divisible by neither. The grid is the engine’s own output — every colour computed, none asserted — and it generalises: run 2, 3 and 5 through the same grid and the three-set machine of the next figure prices 74 of the hundred.',
      svg: dm402F3(
        'The divisibility register: the 1..100 grid with multiples of 3 in teal, multiples of 5 in amber, and the six multiples of 15 double-counted in orange',
        'A ten by ten grid of the numbers 1 to 100. Multiples of 3 are tinted teal, 33 cells; multiples of 5 are tinted amber, 20 cells; the six multiples of 15 — 15, 30, 45, 60, 75, 90 — are orange with red rings, labelled as counted in both registers. A union panel reads: floor of 100 over 3 equals 33, floor of 100 over 5 equals 20, floor of 100 over 15 equals 6, and 33 plus 20 minus 6 equals 47, with neither 53. Footnotes name the six orange cells as the census hinge and note that 2, 3 or 5 runs the same grid to 74.',
      ),
    },
    {
      kind: 'para',
      text: 'Now the engine’s own pinned computation, the one this section exists to run in full: the numbers from 1 to 100 divisible by 2, 3 or 5. The singles: ⌊100/2⌋ = 50, ⌊100/3⌋ = 33, ⌊100/5⌋ = 20 — already summing to 103, three past the hundred. The pairs: divisible by 2 and 3 means divisible by 6, ⌊100/6⌋ = 16; by 2 and 5 means by 10, ⌊100/10⌋ = 10; by 3 and 5 means by 15, ⌊100/15⌋ = 6 — refunds totalling 32. The triple: divisible by all three means by 30, and ⌊100/30⌋ = 3 — the register 30, 60, 90. The law: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, with 100 − 74 = 26 numbers divisible by none of the three. And the reading that makes the +3 inevitable: each multiple of 30 was paid three times as a single and refunded three times as a pair — net zero, one seat short — so the triple term restores exactly one seat.',
    },
    {
      kind: 'figure',
      caption: 'The alternating census on the divisibility registers, drawn as the three-set Venn. Circle A holds the 50 multiples of 2, circle B the 33 multiples of 3, circle C the 20 multiples of 5 — each region carrying its term of the law, colour-coded: the singles in green (+50, +33, +20), the three pairwise lenses hatched red (−16 for the multiples of 6, −10 for the 10s, −6 for the 15s), and the central triple zone in solid teal (+3, the multiples of 30). The ledger assembles the same terms: singles 103, pairs −32, triple +3, union 103 − 32 + 3 = 74. The footnote is the census’s hinge: the multiples of 30 — 30, 60, 90 — were paid three times as singles and refunded three times as pairs, net zero, so the law restores ONE seat, the +3 that turns 71 into 74.',
      svg: dm402F2(
        'The three-set Venn for divisibility by 2, 3 and 5 in 1..100, colour-coded: green singles 50, 33, 20, red-hatched pairs 16, 10, 6, and the teal triple 3, totalling 74',
        'A three-circle Venn diagram. Circle A holds the 50 multiples of 2, circle B the 33 multiples of 3, circle C the 20 multiples of 5. The three single-only zones are marked with green plus labels 50, 33 and 20; the three pairwise lens zones are hatched red and marked minus 16, minus 10 and minus 6; the central triple zone is filled teal and marked plus 3. A ledger panel reads: singles 50 plus 33 plus 20 equals 103; pairs minus 16 minus 10 minus 6 equals minus 32; plus 3 gives 74. Footnotes explain that the multiples of 30 were paid three times as singles and refunded three times as pairs, so the law restores one seat.',
      ),
    },
    {
      kind: 'table',
      caption: 'The alternating census on 1..100 — divisible by 2, 3 or 5, term by engine-pinned term. The singles overpay (103), the pairs over-refund (−32), the triple restores one seat (+3): 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, with 26 numbers divisible by none of the three. The warm-up register — divisible by 3 or 5 — runs 33 + 20 − 6 = 47 with complement 53, and both rows are the same law at different widths.',
      head: ['the term', 'the register', 'the count'],
      rows: [
        ['+ singles', '⌊100/2⌋, ⌊100/3⌋, ⌊100/5⌋', '50 + 33 + 20 = 103'],
        ['− pairs', '⌊100/6⌋, ⌊100/10⌋, ⌊100/15⌋', '16 + 10 + 6 = 32'],
        ['+ the triple', '⌊100/30⌋ — the register 30, 60, 90', '3'],
        ['= the union', 'divisible by 2, 3 or 5', '103 − 32 + 3 = 74'],
        ['the complement', 'divisible by none of the three', '100 − 74 = 26'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census law',
      text: 'EVERY RESIDENT, EXACTLY ONE PAYMENT. The membership audit is the whole proof and the whole mnemonic: an element in exactly r of the n sets contributes Σ(−1)ᵏ⁺¹C(r,k) = 1 to the right side, for every r from 1 to n, and 0 when r = 0. The house shorthand at r = 3: pay three, refund three, restore one — 3 − 3 + 1 = 1; the fully-loaded zone of the 2-3-5 register reads 1 − 3 + 3 − 1 = 0 net across the pair terms. Sign errors are not algebra slips in this law; they are census errors — a resident double-billed or erased — and the audit identity catches them term by term.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 103 and the 71 — the two priced traps',
      text: 'The two standard distractors for the 2-3-5 register, both engine-priced here. THE 103: the singles alone — 50 + 33 + 20 — forgetting that the pairwise zones were paid twice; it overcounts by 103 − 74 = 29, which is exactly the 32 of pairwise refunds minus the 3 of the triple. THE 71: singles − pairs with the triple never restored — 50 + 33 + 20 − 16 − 10 − 6 = 71 — undercounting by exactly the 3 multiples of 30, erased from a union they belong to. Every multiple-choice field for a three-set union is built from these two errors plus the sign-flipped variants (77 = 74 + 3 restores the triple twice; 68 subtracts it once too often). Price them here, and the register can never surprise again.',
    },
    {
      kind: 'para',
      text: 'Where does the law go from here? Two roads, both named so the map is honest. Combinatorics owns one: its generating-function chapters turn the entire alternating sum into a single coefficient read off a product — the same census, run by machinery this book does not build. Lesson 4.3 owns the other: the recurrences. The derangement register computed two sections below satisfies !n = (n−1)·(!(n−1) + !(n−2)) — check it cold: 5·(44 + 9) = 265 — and lesson 4.3 solves exactly that kind of recurrence by its characteristic equation, counting the same objects by other means. This chapter keeps the census itself, and the next two sections put it to work on the three registers the examination asks for by name: surjections, derangements, and Euler’s totient.',
    },
    /* -------------------------------------------------------------- */
    /* 3. surjections, counted                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Surjections, Counted' },
    {
      kind: 'para',
      text: 'Lesson 1.5, Surjections, Injections, Inverses and Composition, built the function census: an injection never sends two inputs to one output, a surjection leaves no output unhit, a bijection is both. This section counts the surjections — the onto functions — and the count is the alternating census wearing its most useful costume. Fix a 6-element domain and a 3-element codomain. How many functions are there in all? The multiplication principle of Advanced Algebra answers: each of the 6 inputs independently picks one of the 3 outputs, so the total is 3⁶ = 729. How many of those 729 are onto? A function fails exactly when some box of the codomain is never hit — and “misses some box” is a union of failure sets. Which is to say: the alternating census, again. The failures are counted by the law, the census runs, and the onto count is what survives the subtraction.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The surjection count (the onto law)',
      text: 'The number of onto functions from an m-element set to an n-element set is onto(m → n) = nᵐ − C(n,1)·(n−1)ᵐ + C(n,2)·(n−2)ᵐ − ⋯ — the total, minus the functions missing a fixed box, plus those missing a fixed pair of boxes, alternating. Thus onto(m → n) = Σ(−1)ᵏ C(n,k)(n−k)ᵐ, the alternating census run on the missed boxes; the k = n term vanishes for m ≥ 1 (nothing maps onto the empty box-set), so the sum effectively stops at k = n − 1.',
    },
    {
      kind: 'equation',
      latex: '\\mathrm{onto}(m \\to n) \\;=\\; n^m - \\binom{n}{1}(n-1)^m + \\binom{n}{2}(n-2)^m - \\cdots \\;=\\; \\sum_{k=0}^{n} (-1)^{k} \\binom{n}{k} (n-k)^m \\tag{4.4}',
      note: 'All functions, minus the box-missers, plus the pair-missers, alternating — the n-set law aimed at the failure sets A_i = the functions that never hit box i.',
    },
    {
      kind: 'derivation',
      title: 'The onto formula, by the missed-box census',
      statement: 'Claim: onto(m → n) = Σ(−1)ᵏ C(n,k)(n−k)ᵐ, summed over k from 0 to n. The proof runs the alternating census on the functions that MISS a codomain element, and subtracts the union of the failure sets from the total.',
      steps: [
        {
          label: 'Name the failure sets',
          formula: 'A_i \\;=\\; \\{ f : \\text{box } i \\text{ is never hit} \\}',
          explanation: 'A function fails to be onto exactly when it misses at least one box: the failures are the union A_1 ∪ ⋯ ∪ A_n. The onto count will be the total nᵐ minus that union.',
        },
        {
          label: 'Count a k-fold miss',
          formula: '\\left| A_{i_1} \\cap \\cdots \\cap A_{i_k} \\right| \\;=\\; (n-k)^m',
          explanation: 'A function missing k fixed boxes sends every one of its m inputs into the remaining n − k boxes: (n − k)ᵐ choices. There are C(n,k) ways to choose which k boxes are missed.',
        },
        {
          label: 'Run the alternating census',
          formula: '\\left| A_1 \\cup \\cdots \\cup A_n \\right| \\;=\\; \\binom{n}{1}(n-1)^m - \\binom{n}{2}(n-2)^m + \\cdots',
          explanation: 'The union of the failure sets by the n-set law: singles − pairs + ⋯, each term a k-fold miss count from the previous step.',
        },
        {
          label: 'Subtract from the total',
          formula: '\\mathrm{onto}(m \\to n) \\;=\\; n^m - \\left| A_1 \\cup \\cdots \\cup A_n \\right| \\;=\\; \\sum_{k=0}^{n} (-1)^{k}\\binom{n}{k}(n-k)^m',
          explanation: 'Every function is onto or misses something. Subtracting the union from nᵐ leaves exactly the onto functions, and re-indexing folds the total into the k = 0 term of the sum.',
        },
      ],
      result: 'onto(m → n) = Σ(−1)ᵏ C(n,k)(n−k)ᵐ — at m = 6, n = 3: 3⁶ − 3·2⁶ + 3·1⁶ = 729 − 192 + 3 = 540 surjections from a 6-set onto a 3-set, the engine-pinned witness.',
    },
    {
      kind: 'para',
      text: 'The witness, term by term, because the examination asks for the build and not just the verdict. All functions: 3⁶ = 729 — each of the six inputs picks one of three boxes. Subtract the box-missers: fix a box (three ways to fix it), and the functions avoiding that box send every input into the other two: 2⁶ = 64 each, so 3·64 = 192 subtracted. Restore the double-missers: a function missing two fixed boxes is constant into the one remaining box — there are exactly 3 such constants, and each was subtracted twice above (once per missed box), so the census refunds each once: +3. The machine: 729 − 192 + 3 = 540. The complement: 729 − 540 = 189 functions are NOT onto — the 3 constants among them, plus the 186 functions that crowd into exactly two of the three boxes while missing the third. Check the census on those 189 directly: choose the missed box (3 ways), choose a two-box function onto the other two (2⁶ − 2 each, all two-box functions minus the two constants): 3·(64 − 2) = 186, plus the 3 constants counted zero times there and once here: 186 + 3 = 189. The register closes.',
    },
    {
      kind: 'figure',
      caption: 'The surjection machine, drawn. Six inputs (a through f, teal dots) shoot arrows into three codomain boxes — the sample drawn is onto, every box hit — while the ledger builds the count from the census: all functions 3⁶ = 729; the box-missers 3·2⁶ = 192, subtracted (a function avoiding one fixed box has 2⁶ = 64 shapes, and there are three boxes to fix); the three constant functions, which miss TWO boxes each and were therefore subtracted twice, restored once: +3. The verdict: 729 − 192 + 3 = 540 surjections from a 6-set onto a 3-set, with 189 functions not onto. The footnote carries the general law — onto(m → n) = nᵐ − C(n,1)(n−1)ᵐ + C(n,2)(n−2)ᵐ − ⋯ — the alternating census run on the missed boxes.',
      svg: dm402F4(
        'The surjection machine: six inputs into three boxes, a sample onto function drawn, and the ledger building 729 − 192 + 3 = 540',
        'Left, six teal input dots labelled a through f, each with an arrow into one of three boxes labelled 1, 2 and 3 — the drawn sample hits every box, so it is onto. A ledger panel reads: all functions 3 to the 6 equals 729; miss a fixed box, 2 to the 6 equals 64 each; miss some box, 3 times 64 equals 192, subtracted; miss two fixed boxes, 1 each, the three constants paid twice above, restore 3; verdict 729 minus 192 plus 3 equals 540, not onto 189. Footnotes state the general onto formula and the reason for the plus 3: a constant function misses two boxes and is subtracted once per missed box.',
      ),
    },
    {
      kind: 'para',
      text: 'Trust the machine by running it at the edges, where the answers are known by hand. onto(2 → 3): two inputs cannot hit three boxes, and the machine agrees — 3² − 3·2² + 3·1² = 9 − 12 + 3 = 0. onto(3 → 3): onto means bijective when the sizes match, and the machine returns 3³ − 3·2³ + 3 = 27 − 24 + 3 = 6 = 3!, exactly the six bijections. onto(4 → 2): all sixteen functions minus the two constants — 2⁴ − 2·1⁴ = 14, and the census agrees. A counting formula that fails its edge cases is a misremembered formula; this one pays at every width, and the table registers the checks alongside the pinned witness.',
    },
    {
      kind: 'table',
      caption: 'The surjection machine at four widths — the onto formula verified at the edges before the pinned witness is trusted. A 2-set cannot cover 3 boxes (the machine returns 0); a 3-set onto 3 boxes must be a bijection (6 = 3!); a 4-set onto 2 boxes is all sixteen functions minus the two constants (14); and the engine’s own witness builds 540 = 729 − 192 + 3 from a 6-set onto a 3-set. Every row is the same formula, Σ(−1)ᵏ C(n,k)(n−k)ᵐ, at a different width.',
      head: ['the machine', 'the build', 'the verdict'],
      rows: [
        ['onto(2 → 3)', '3² − 3·2² + 3·1² = 9 − 12 + 3', '0 — two inputs cannot hit three boxes'],
        ['onto(3 → 3)', '3³ − 3·2³ + 3·1³ = 27 − 24 + 3', '6 = 3! — exactly the bijections'],
        ['onto(4 → 2)', '2⁴ − 2·1⁴ = 16 − 2', '14 — all sixteen minus the two constants'],
        ['onto(6 → 3)', '3⁶ − 3·2⁶ + 3 = 729 − 192 + 3', '540 — the engine-pinned witness'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The constants are the hinge',
      text: 'The +3 in 729 − 192 + 3 is the smallest term and the whole machine’s hinge. A constant function — every input into one box — misses TWO boxes at once, so it is counted twice inside 3·2⁶ (once per missed box) and must be refunded once. The general law: a function missing exactly j of the n boxes appears in the failure census with net weight C(j,1) − C(j,2) + ⋯ + (−1)ʲ⁺¹C(j,j) = 1 — counted once, as a failure should be. The census never counts functions twice in its verdict; it counts each failure EXACTLY once, which is why the subtraction leaves precisely the 540 onto functions and nothing else.',
    },
    {
      kind: 'para',
      text: 'One division turns the onto count into a named register. Divide onto(m → n) by n!: the quotient is S(m,n), the number of ways to partition an m-set into n nonempty blocks — the Stirling numbers of the second kind — because an onto function’s fibres (the preimages of the n boxes) form exactly such a partition, and the box labels can then be assigned in n! ways. Check it small: onto(3 → 2) = 2³ − 2·1³ = 6, and 6 ÷ 2! = 3 = S(3,2) — the three partitions {1,2}{3}, {1,3}{2}, {2,3}{1}. Check it at the witness: 540 ÷ 3! = 90 = S(6,3). Combinatorics owns the deeper ground — its Stirling chapters build the table, the recurrences and the generating functions that count all the widths at once; this lesson counts the surjections and hands the quotient over by name. The GATE CS register asks for the count itself; the research register asks for the proof, and the L6 exercise builds it in full.',
    },

    /* -------------------------------------------------------------- */
    /* 4. derangements: the hat-check problem                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Derangements: the Hat-Check Problem' },
    {
      kind: 'para',
      text: 'The scene is a restaurant with a careless cloakroom attendant. Six diners check six hats; at closing time the attendant returns the hats at random, every arrangement of hats to diners as likely as any other. The question the problem asks is the pessimist’s: in how many of the returns does NOBODY get their own hat back? Behind the story stands a permutation — hat p(i) goes to diner i — and the property that matters is the FIXED POINT: p(i) = i means diner i is served their own hat. A derangement is a permutation with no fixed point at all, and !n — read “bang n” or “subfactorial n” — counts the derangements of n objects. The hat-check question at six diners is thus: how many of the 6! = 720 returns are derangements? The answer — 265 — is one number this lesson computes three ways: by listing (while listing is possible), by the alternating formula, and by the recurrence lesson 4.3 will solve.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Derangement and the fixed point',
      text: 'A fixed point of a permutation p is an index i with p(i) = i — the hat that finds its owner. A derangement is a permutation with no fixed point: p(i) ≠ i for every i. Thus !n, the derangement number, counts the arrangements of n objects in which no object stays in its own place — the n-hat returns with nobody served their own. The register opens honestly: !1 = 0 (the lone hat has nowhere else to go), !2 = 1 (the single swap), !3 = 2 (the arrangements 231 and 312, listed in full below).',
    },
    {
      kind: 'para',
      text: 'List while listing is possible, because the formula means nothing until the small register is ground truth. One hat: the single return serves the owner — !1 = 0. Two hats: swap or serve — !2 = 1, the swap. Three hats: 3! = 6 returns, of which two displace every hat — 231 (hat 2 to diner 1, hat 3 to diner 2, hat 1 to diner 3) and 312 — so !3 = 2. Four hats: the register jumps to !4 = 9 — the nine arrangements 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321, each with every digit displaced, and the listing already costs more patience than it earns. Five hats: !5 = 44. Six: !6 = 265. Past four, nobody lists — the formula counts what the eye cannot, and the register becomes the formula’s own output: 120·(11/30) = 44 and 720·(265/720) = 265, both computed below and both engine-pinned before this paragraph was written.',
    },
    {
      kind: 'figure',
      caption: 'The derangement register, panel by panel. !3 = 2 listed in full — the chip rows 2 3 1 and 3 1 2, every digit displaced, no hat home in either row. !4 = 9 — the arrangement 2 1 4 3 drawn as chips, with the other eight (2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321 minus the drawn one) named beside it: nine in all, and the last width at which listing is human. !5 = 44 and !6 = 265 — read off the alternating formula, never enumerated: 120·(1 − 1 + 1/2 − 1/6 + 1/24 − 1/120) = 120·(11/30) = 44, and 720·(1 − 1 + 1/2 − 1/6 + 1/24 − 1/120 + 1/720) = 720·(265/720) = 265. The footnote line runs the proportions as they fall — 2/6 = 0.3333333, 9/24 = 0.375, 44/120 = 0.3666667, 265/720 = 0.3680556 — the limit taking shape four rows in.',
      svg: dm402F5(
        'The derangement register: !3 = 2 listed as chip rows, !4 = 9 with one arrangement drawn and the rest named, !5 = 44 and !6 = 265 read off the alternating formula',
        'Four panels. Panel one: !3 = 2, with two chip rows showing 2 3 1 and 3 1 2, every digit displaced. Panel two: !4 = 9, with the chip row 2 1 4 3 drawn and the other eight derangements listed as four-digit strings: 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321. Panel three: !5 = 44 on a plaque, with the build 120 times the alternating sum equals 44. Panel four: !6 = 265 on a plaque, with the build 720 times the alternating sum 265 over 720. Footnotes state that the register grows by the formula, not by listing, and list the falling proportions.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The derangement formula, by the fixed-point census',
      statement: 'Claim: !n = n!·Σ(−1)ᵏ/k!. The proof runs the alternating census on the permutations that FIX at least one point, and subtracts that union from the n! total — the same machine as the surjection count, aimed at fixed points instead of missed boxes.',
      steps: [
        {
          label: 'Name the fixed-point sets',
          formula: 'A_i \\;=\\; \\{ p : p(i) = i \\}',
          explanation: 'A permutation fails to be a derangement exactly when it fixes something. A_i is the register of permutations fixing i, and the failures are the union A_1 ∪ ⋯ ∪ A_n.',
        },
        {
          label: 'Count a k-fold fix',
          formula: '\\left| A_{i_1} \\cap \\cdots \\cap A_{i_k} \\right| \\;=\\; (n-k)!',
          explanation: 'Fixing k named points leaves the other n − k elements to permute freely: (n − k)! ways. There are C(n,k) ways to choose which k points are fixed.',
        },
        {
          label: 'Run the census on the union',
          formula: '\\left| A_1 \\cup \\cdots \\cup A_n \\right| \\;=\\; \\binom{n}{1}(n-1)! - \\binom{n}{2}(n-2)! + \\cdots',
          explanation: 'The n-set law once more: singles − pairs + ⋯ over the failure sets, every term a k-fold fix count from the previous step.',
        },
        {
          label: 'Subtract from n!',
          formula: '!n \\;=\\; n! - \\left| A_1 \\cup \\cdots \\cup A_n \\right|',
          explanation: 'The permutations with at least one fixed point are exactly the non-derangements. Removing their union from the n! total leaves the derangement register.',
        },
        {
          label: 'Fold into one sum',
          formula: '!n \\;=\\; \\sum_{k=0}^{n} (-1)^{k} \\binom{n}{k} (n-k)! \\;=\\; n! \\sum_{k=0}^{n} \\frac{(-1)^{k}}{k!}',
          explanation: 'Because C(n,k)·(n−k)! = n!/k!, every term is a signed unit of n! — the whole count is n! times the alternating reciprocal-factorial sum.',
        },
      ],
      result: '!n = n!·Σ(−1)ᵏ/k! — the register: !3 = 6·(1/3) = 2, !4 = 24·(3/8) = 9, !5 = 120·(11/30) = 44, !6 = 720·(265/720) = 265, every row engine-pinned before the prose.',
    },
    {
      kind: 'equation',
      latex: '!n \\;=\\; n! \\sum_{k=0}^{n} \\frac{(-1)^{k}}{k!} \\;=\\; n! \\left( 1 - 1 + \\frac{1}{2!} - \\frac{1}{3!} + \\cdots \\pm \\frac{1}{n!} \\right) \\tag{4.5}',
      note: 'The derangement formula: n! times the alternating reciprocal factorials. At n = 4 the bracket is 9/24 = 3/8 and 24·(3/8) = 9; at n = 6 it is 265/720 and 720·(265/720) = 265.',
    },
    {
      kind: 'table',
      caption: 'The derangement register, n by n — the alternating formula’s own output, with the proportion !n/n! zigzagging onto its limit. The proportion column is the hat-check probability at each width: 0.3680556 at six hats, against the destination 1/e = 0.3678794 — already within one part in two thousand. The first row is honest arithmetic, not a formality: the lone hat has nowhere else to go, so !1 = 0 and the proportion opens at zero.',
      head: ['n', 'n!', '!n', '!n/n!'],
      rows: [
        ['1', '1', '0', '0.0000000'],
        ['2', '2', '1', '0.5000000'],
        ['3', '6', '2', '0.3333333'],
        ['4', '24', '9', '0.3750000'],
        ['5', '120', '44', '0.3666667'],
        ['6', '720', '265', '0.3680556'],
      ],
    },
    {
      kind: 'para',
      text: 'The story, told at full width. Six hats return in 6! = 720 equally likely arrangements. Of these, !6 = 265 serve nobody their own — the derangements — and 720 − 265 = 455 serve somebody. The pessimist’s probability is therefore 265/720 = 0.3680556: a shade over 36.8 percent, not the naive half, and not the "only one arrangement works" 1/720 either. The proportion bar splits 265 against 455 — the somebody-right event is nearly twice as likely as the nobody-right one — and yet the register’s quiet surprise is how LITTLE the proportion moves as the cloakroom grows: at five hats it was 44/120 = 0.3666667, at four 9/24 = 0.375, and it is converging to a destination this section names exactly.',
    },
    {
      kind: 'figure',
      caption: 'The hat-check story, drawn. Six hats on the left (brim and crown, teal), six guests on the right (amber dots); the drawn return is a 6-cycle — hat 1 to guest 2, hat 2 to guest 3, and so on to hat 6 to guest 1 — one of the 265 derangements, with nobody served their own. The ledger runs the census of returns: 6! = 720 total; !6 = 265 nobody right; 720 − 265 = 455 somebody right; the proportion 265/720 = 0.3680556; the limit it tends to, 1/e = 0.3678794; and the gap 0.0001762, honestly bounded by the first omitted term 1/7! = 0.0001984. The bar at the foot splits the 720 returns 265 to 455 — the pessimist’s event is the green minority, not the half the intuition expects.',
      svg: dm402F6(
        'The hat-check story: six hats returned along a 6-cycle with nobody right, and the ledger 720 total returns, 265 nobody right, 455 somebody right, proportion 0.3680556',
        'Left, six hats drawn as brim and crown shapes, labelled hat one through hat six. Right, six amber guest dots. Teal arrows carry each hat to the next guest in a six-cycle: hat one to guest two, hat two to guest three, through hat six to guest one — a derangement, nobody right. A ledger panel reads: all returns 6! = 720; nobody right !6 = 265; somebody right 720 minus 265 equals 455; the proportion 265 over 720 equals 0.3680556; the limit it tends to, 1 over e equals 0.3678794; the gap 0.0001762, under 1/7! = 0.0001984. A bar at the foot splits the 720 returns 265 to 455.',
      ),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Montmor, 1708 — the problem of the rencontres',
      text: 'Pierre Rémond de Montmort printed the problème des rencontres — the matching problem, the hat-check’s ancestor — in his 1708 Essai d’analyse sur les jeux de hazard, and solved it by exactly the alternating subtraction this section builds: one of inclusion–exclusion’s first worked triumphs. Abraham de Moivre carried the count further and read off the limit, !n/n! → 1/e. The cloakroom costume is the twentieth century’s polish; the mathematics is three centuries old, and the census that carries this chapter was BUILT on this problem before it was named.',
    },
    {
      kind: 'para',
      text: 'Why 1/e — and what the limit does and does not say. Divide the derangement formula by n! and the factorial falls away: !n/n! = Σ(−1)ᵏ/k! = 1 − 1 + 1/2! − 1/3! + ⋯ ± 1/n!, a partial sum of the series whose total is 1/e = 0.3678794. So the hat-check proportion IS that partial sum, and the register zigzags onto its limit: 0.5, 0.3333333, 0.375, 0.3666667, 0.3680556, 0.3678571, 0.3678819 — each swing smaller than the last, converging from both sides. At six hats the gap is 0.3680556 − 0.3678794 = 0.0001762, and the honest bound prices it: an alternating series of decreasing terms misses its total by less than the first omitted term, here 1/7! = 1/5040 = 0.0001984. The verification is numerical and the statement is exact; the convergence proof — that the partial sums converge, and to what — belongs to the series chapters of Real Analysis, and this book names that owner rather than renting its ground.',
    },
    {
      kind: 'equation',
      latex: '\\lim_{n \\to \\infty} \\frac{!n}{n!} \\;=\\; \\sum_{k=0}^{\\infty} \\frac{(-1)^{k}}{k!} \\;=\\; \\frac{1}{e} \\;\\approx\\; 0.3678794 \\tag{4.6}',
      note: 'The hat-check limit: the derangement proportion is the partial sum of the 1/e series, so it converges there — 0.3680556 at n = 6, within 0.0001762, inside the 1/7! = 0.0001984 bound. Real Analysis owns the convergence.',
    },
    {
      kind: 'figure',
      caption: 'The proportion curve. The stations !n/n! for n = 1 to n = 8, plotted and smoothed in teal, falling onto the dashed red limit line at 1/e = 0.3678794: the register opens at 0 (!1 = 0 — the lone hat always finds its owner), jumps to 0.5 at two hats, drops to 0.3333333, rises to 0.375, and from there zigzags in shrinking swings — 0.3666667, the pinned 0.3680556 at the badged n = 6 station, 0.3678571, 0.3678819. Every value is computed by the formula inside the figure — no station asserted. The footnote names the series behind the curve: !n/n! = 1 − 1 + 1/2! − 1/3! + ⋯ ± 1/n!, the partial sums of 1/e converging from both sides.',
      svg: dm402F7(
        'The proportion curve: !n over n! from one to eight hats, zigzagging onto the dashed limit line at 1/e = 0.3678794, with the n = 6 station badged at 0.3680556',
        'A line graph. The horizontal axis runs from n = 1 to n = 8 hats; the vertical axis from 0 to 0.5. Teal dots mark the stations 0, 0.5, 0.3333333, 0.375, 0.3666667, 0.3680556, 0.3678571 and 0.3678819, joined by a smooth curve; a dashed red horizontal line at 1/e = 0.3678794 runs beneath the later stations, labelled as the limit. The n = 6 station carries a badge and the label 0.3680556. Footnotes list the zigzag register and name the alternating series 1 minus 1 plus 1/2! minus 1/3! and so on as the partial sums of 1 over e.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: '!n is not n! − 1 — the register’s priced traps',
      text: 'The derangement distractors, priced once. THE 719 TRAP: !6 = 720 − 1 subtracts only the all-right return — but every return with ANY hat right fails derangement, and there are 455 of those, not one. THE 455 TRAP: 455 = 720 − 265 is the COMPLEMENT — the at-least-one-right count, the event the pessimist did not ask for. THE LIMIT TRAP: 0.3678794 is where the proportion TENDS; at six hats the honest value is 0.3680556, differing in the fourth decimal — an item asking “at n = 6” and answered with 1/e has received the destination instead of the journey. And the notation itself misleads the hasty: !n is a single symbol, the subfactorial — never “factorial, then subtract something”. The register is !3 = 2, !4 = 9, !5 = 44, !6 = 265; own it row by row.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the totient, counted                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Totient, Counted' },
    {
      kind: 'para',
      text: 'The last register the census prices is Euler’s totient — the coprime census, the count of the numbers from 1 to n that share no factor with n. Coprime first, precisely: two integers are coprime when their greatest common divisor is 1 — sharing nothing beyond the unit. Lesson 4.1 worked the sharing relation from the other side, its divisible-pair theorem living on exactly this ground; here the relation becomes a counting question. For n = 12: which of the numbers 1 through 12 share nothing with 12? Read off by eye: {1, 5, 7, 11} — four of them, so φ(12) = 4. The non-coprimes are the other eight — {2, 3, 4, 6, 8, 9, 10, 12} — and every one of them is divisible by 2 or by 3. That is the observation that brings the whole lesson to bear: the non-coprime zone is a UNION of prime-multiple registers, its complement is the totient, and the alternating census prices it at once.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Euler’s totient and coprimality',
      text: 'Two integers are coprime when their greatest common divisor is 1. Euler’s totient φ(n) is the number of integers k with 1 ≤ k ≤ n and gcd(k, n) = 1 — the coprime census of n. Thus φ(n) counts the numbers up to n that share no prime factor with n: φ(12) = 4 (the register {1, 5, 7, 11}), φ(60) = 16, φ(360) = 96. For a prime p, every smaller positive integer is coprime to it, so φ(p) = p − 1 — the count’s extremal case.',
    },
    {
      kind: 'para',
      text: 'Run φ(12) by the two-set law, every term named. The 2-register inside 1..12: six cells, {2, 4, 6, 8, 10, 12}. The 3-register: four cells, {3, 6, 9, 12}. The overlap — divisible by both — is the 6-register: {6, 12}, two cells. The union of the non-coprimes: 6 + 4 − 2 = 8, and the totient is its complement: 12 − 8 = 4. The audit regions close the count honestly: four coprimes {1, 5, 7, 11}, four even-only {2, 4, 8, 10}, two three-only {3, 9}, two sharing both {6, 12} — 4 + 4 + 2 + 2 = 12, the whole register partitioned; the census and the listing agree, and the figure draws exactly this grid.',
    },
    {
      kind: 'figure',
      caption: 'The totient machine at n = 12. Twelve cells in a row — 1 through 12 — classified by sharing: the coprimes {1, 5, 7, 11} green (four cells: φ(12) = 4); the sharers of the factor 2 teal (2, 4, 6, 8, 10, 12 — six cells); the sharers of the factor 3 amber (3, 6, 9, 12 — four cells); and the two cells that share both — the 6-multiples {6, 12} — orange with the double-count mark, because they were subtracted twice (once as 2s, once as 3s) and must be refunded once. The ledger: 12 − 6 − 4 + 2 = 4, the two-set census on the divisibility registers with the {6, 12} overlap. The side panel carries the siblings: φ(60) = 60·(1/2)·(2/3)·(4/5) = 16 and φ(360) = 360·(1/2)·(2/3)·(4/5) = 96 — the same prime skeleton {2, 3, 5} at a different width.',
      svg: dm402F8(
        'The totient machine: phi of 12 equals 4 — the coprimes 1, 5, 7 and 11 in green among the twelve cells, the 2-sharers teal, the 3-sharers amber, and the 6-multiples orange as the double-counted overlap',
        'A row of twelve cells numbered 1 to 12. The cells 1, 5, 7 and 11 are green, labelled coprime to 12, four cells, phi of 12 equals 4. The even cells 2, 4, 6, 8, 10 and 12 are teal, labelled share the factor 2, six cells. The cells 3, 6, 9 and 12 are amber, labelled share the factor 3, four cells. The cells 6 and 12 are orange, labelled share both, subtracted twice and restored once. A ledger panel reads 12 minus 6 minus 4 plus 2 equals 4, phi of 12 equals 4, phi of 60 equals 16, phi of 360 equals 96. Footnotes state that the non-coprimes are the union of the 2-register and the 3-register with overlap 6 and 12, and that 60 and 360 share the prime skeleton 2, 3, 5.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The totient product, by the prime-multiple census',
      statement: 'Claim: if n factorizes into the distinct primes p₁, p₂, ⋯, p_r — each to whatever power it holds — then φ(n) = n·(1 − 1/p₁)·(1 − 1/p₂)⋯(1 − 1/p_r). The proof runs the alternating census on the multiples of the prime factors — and every term divides n exactly, which is what makes the formula clean.',
      steps: [
        {
          label: 'Name the non-coprime sets',
          formula: 'M_p \\;=\\; \\{\\, k \\le n : p \\text{ divides } k \\,\\}',
          explanation: 'A number from 1 to n fails the coprimality test exactly when it shares a prime factor with n — that is, when it is a multiple of at least one of the r distinct primes. The non-coprimes are the union of the M_p.',
        },
        {
          label: 'Count a k-fold overlap',
          formula: '\\left| M_{p_1} \\cap \\cdots \\cap M_{p_k} \\right| \\;=\\; \\frac{n}{p_1 p_2 \\cdots p_k}',
          explanation: 'The numbers divisible by each of k distinct primes are the multiples of their product — and because that product divides n, the count is the exact quotient, no floors needed. This is the totient’s quiet advantage over the divisibility registers of section two.',
        },
        {
          label: 'Run the census',
          formula: '\\text{non-coprimes} \\;=\\; \\sum_{k=1}^{r} (-1)^{k+1} \\sum \\frac{n}{p_{i_1} \\cdots p_{i_k}}',
          explanation: 'Singles − pairs + ⋯ over the r prime sets, the n-set law with every term an exact quotient of n.',
        },
        {
          label: 'Factor out n',
          formula: '\\varphi(n) \\;=\\; n \\left( 1 - \\sum \\frac{1}{p_i} + \\sum \\frac{1}{p_i p_j} - \\cdots \\right) \\;=\\; n \\prod_{i=1}^{r} \\left( 1 - \\frac{1}{p_i} \\right)',
          explanation: 'Each factor of the expanded product picks each prime at most once — exactly the pattern of the alternating sum. The sum IS the product, term by term, and the census collapses into a multiplication.',
        },
      ],
      result: 'φ(n) = n·∏(1 − 1/p) over the distinct prime factors — φ(12) = 12·(1/2)·(2/3) = 4; φ(60) = 60·(1/2)·(2/3)·(4/5) = 16; φ(360) = 360·(1/2)·(2/3)·(4/5) = 96.',
    },
    {
      kind: 'equation',
      latex: '\\varphi(n) \\;=\\; n \\prod_{p \\mid n} \\left( 1 - \\frac{1}{p} \\right) \\tag{4.7}',
      note: 'The totient product: the alternating census on the prime-multiple registers, collapsed — every term an exact quotient of n. Witnesses: φ(12) = 4, φ(60) = 16, φ(360) = 96.',
    },
    {
      kind: 'para',
      text: 'The witnesses, run in both costumes. For 12 = 2²·3: the census reads 12 − 6 − 4 + 2 = 4 — the multiples of 2 are six, of 3 are four, of 6 are two, refunded once — and the product reads 12·(1/2)·(2/3) = 4. For 60 = 2²·3·5 — the very factorization lesson 3.2 pinned as its Fundamental Theorem witness — the census runs 60 − 30 − 20 − 12 + 10 + 6 + 4 − 2 = 16 and the product 60·(1/2)·(2/3)·(4/5) = 16. For 360 = 2³·3²·5, the other 3.2 witness: the census runs 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12 = 96 and the product 360·(1/2)·(2/3)·(4/5) = 96. Two costumes, one count, at every width — and the table registers all three witnesses with the density column carrying the structural tell.',
    },
    {
      kind: 'table',
      caption: 'The totient witnesses, all engine-pinned. The factorizations are lesson 3.2’s own register — 60 = 2²·3·5 and 360 = 2³·3²·5 were the Fundamental Theorem witnesses, and they return here as totient inputs. The product column is the inclusion–exclusion collapse; the census column is the same law expanded. The density column proves the structural fact quietly: the same prime skeleton gives the same density — 4/15 for both 60 and 360.',
      head: ['n', 'the factorization (3.2’s register)', 'the product build', 'the census build', 'φ(n)', 'φ(n)/n'],
      rows: [
        ['12', '2²·3', '12·(1/2)·(2/3)', '12 − 6 − 4 + 2', '4', '1/3'],
        ['60', '2²·3·5', '60·(1/2)·(2/3)·(4/5)', '60 − 30 − 20 − 12 + 10 + 6 + 4 − 2', '16', '4/15'],
        ['360', '2³·3²·5', '360·(1/2)·(2/3)·(4/5)', '360 − 180 − 120 − 72 + 60 + 36 + 24 − 12', '96', '4/15'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Same skeleton, same density',
      text: 'φ(60)/60 = 16/60 = 4/15 and φ(360)/360 = 96/360 = 4/15 — the same density, because the totient’s fraction depends only on the SET of distinct primes, never on their exponents: φ(n)/n = ∏(1 − 1/p). 60 = 2²·3·5 and 360 = 2³·3²·5 share the skeleton {2, 3, 5}, so both leave exactly 4/15 of their registers coprime. The examination’s totient items are density questions in disguise: multiply n by a prime it already contains and φ(n)/n does not move — φ(60) = 16 and φ(120) = 120·(1/2)·(2/3)·(4/5) = 32, the density unchanged at 4/15.',
    },
    {
      kind: 'para',
      text: 'Number Theory owns the deep ground, and this lesson names the owner before leaving. Euler’s theorem: for gcd(a, n) = 1, the φ(n)-th power of a is congruent to 1 modulo n — the totient’s reward, the engine underneath modular exponentiation and the RSA padlock, whose arithmetic runs on totient counts of enormous semiprimes. The natural proof of the theorem counts the coprime residues and permutes them by multiplication; the multiplicativity of the totient — φ(mn) = φ(m)·φ(n) whenever m and n are coprime — has its natural proof in the Chinese remainder theorem, Number Theory’s ground again. This lesson counts; that book proves. The census has now priced four registers in a row — unions, surjections, derangements, totients — and the last section reads what the examination does with them.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape                                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Shape' },
    {
      kind: 'para',
      text: 'The register this lesson trains for is the chapter’s standard two-voiced one. The university course — the Rosen scope — asks for working fluency: state the laws, run the divisibility registers, build the surjection count, compute the derangement register by the formula, price the totient by the product. GATE CS asks the same mathematics in multiple-choice costume, and its distractors are engineered from exactly the errors this lesson has priced: the overlap never refunded (53, 103), the triple never restored (71), the complement event swapped for the event (455), the limit swapped for the value (0.3678794 at n = 6). The callout registers the three costumes; the illustrations run them cold; the exercises drill them at six levels, the L4 and L5 rows labelled exam-style in that register — never as real past-paper questions, which this book does not reproduce.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The three costumes, every number engine-pinned',
      text: '(1) THE UNION ITEMS: divisible by 3 or 5 in 1..100 is 33 + 20 − 6 = 47 (distractors: 53 = no refund; 46 = the 3-floor botched at 32; 39 = the overlap misfloored at 14; 50 = ⌊100/2⌋, the wrong divisor); divisible by 2, 3 or 5 is 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 (distractors: 103 singles only, 71 triple dropped, 77 triple doubled, 68 triple subtracted instead of restored). (2) THE DERANGEMENT ITEMS: the register !3 = 2, !4 = 9, !5 = 44, !6 = 265 (distractors: 24 = 4!, 23 = 4! − 1, 12 = half of 4!, 44 = !5 borrowed for the four-hat item; at six hats: 719 = 720 − 1, 455 = the complement, 720 = all returns). (3) THE ONTO AND TOTIENT ITEMS: onto(6 → 3) = 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540 (distractors: 729 = all functions, 192 = the subtrahend alone, 189 = the non-onto complement); φ(360) = 360·(1/2)·(2/3)·(4/5) = 96 (distractors: 264 = the non-coprime union, 180 = the evens alone, 120 = a third of 360, 48 = a factor dropped).',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the union item, run cold',
      steps: [
        'State the item: from 1 to 100, the count divisible by 3 or by 5 — candidates 53, 39, 47, 50, 46.',
        'Run the floors: ⌊100/3⌋ = 33 (3·33 = 99 fits, 3·34 = 102 does not); ⌊100/5⌋ = 20 (exact, 5·20 = 100); ⌊100/15⌋ = 6 (15·6 = 90, 15·7 = 105).',
        'Run the law: 33 + 20 − 6 = 47 — the six 15-multiples refunded once.',
        'Refute the field: 53 = 33 + 20 with no refund; 39 = 33 + 20 − 14 with the overlap misfloored; 50 = ⌊100/2⌋, the wrong divisor register; 46 = 32 + 20 − 6 with the 3s floor botched.',
        'Close by audit: 27 (3-only) + 6 (both) + 14 (5-only) = 47, and 47 + 53 = 100 — the register closed on both roads.',
      ],
      answer: '47 — ⌊100/3⌋ + ⌊100/5⌋ − ⌊100/15⌋ = 33 + 20 − 6; the audit 27 + 6 + 14 = 47 and the complement 53 close it.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the derangement item, run cold',
      steps: [
        'State the item: five letters into five wrong envelopes — candidates 120, 76, 44, 119, 45.',
        'Run the formula: !5 = 120·(1 − 1 + 1/2 − 1/6 + 1/24 − 1/120) = 120·(11/30) = 44.',
        'Refute the field: 120 = 5!, every return; 119 = 120 − 1, only the all-right return removed; 76 = 120 − 44, the at-least-one-right complement — the inverted event; 45 = 44 + 1, the identity added back for no reason.',
        'Check the register: !3 = 2, !4 = 9, !5 = 44, !6 = 265 — 44 sits in the pinned row, between 9 and 265.',
        'Read the proportion: 44/120 = 0.3666667, one swing below the limit 1/e = 0.3678794 — the zigzag of the register curve.',
      ],
      answer: '44 — 120·(11/30); the register row !5 = 44, with 76 the complement count the item never asked for.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the totient item, run cold',
      steps: [
        'State the item: φ(360) — candidates 96, 264, 120, 48, 180.',
        'Run the product: 360 = 2³·3²·5 (lesson 3.2’s factorization witness), so φ(360) = 360·(1/2)·(2/3)·(4/5) = 96.',
        'Run the census beside it: 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12 = 96 — and the non-coprime union it subtracts is 264.',
        'Refute the field: 264 = the non-coprime union, the complement of the question; 120 = 360/3, a thirds trap; 48 = 360·(2/15), a factor dropped; 180 = ⌊360/2⌋, the 2-register alone.',
        'Check the skeleton: 60 and 360 share the primes {2, 3, 5}, so φ(360)/360 = φ(60)/60 = 4/15 — 96/360 = 16/60, the same density.',
      ],
      answer: 'φ(360) = 96 — by the product 360·(1/2)·(2/3)·(4/5) and by the census 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12; 264 is the non-coprime union it complements.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named once so the destination is no surprise. Lesson 4.3, Linear Recurrence Relations, counts the same objects by other means: the derangement register satisfies !n = (n−1)·(!(n−1) + !(n−2)) — verified cold at 5·(44 + 9) = 265 — and that recurrence falls to the characteristic-equation method exactly as the Fibonacci machine of lesson 3.1 did; the Hanoi count 2ⁿ − 1, pinned as data in chapter 3, returns there as a solved recurrence. Inclusion–exclusion counts the objects once, here; the recurrences count them again, there; and Combinatorics’ generating functions count all the widths at once, in that book. Three machines, one register — and this lesson’s side of the ledger is closed.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [0, 0, 3, 1, 4] — PINNED, exact 00314)                  */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The overlap correction itself. Why does the two-set law subtract |A ∩ B| exactly ONCE?',
          options: [
            'Each element of A ∩ B is paid twice by |A| + |B| — once inside each term — and the union wants it once, so one payment is refunded',
            'The intersection is empty whenever the law is needed, so the term is a formality that never changes the count',
            'Each element of A ∩ B must be counted twice in the union as well, so the subtraction removes only the single-set residents',
            'The subtraction removes the complement — the residents in neither set — so that the union counts only its own members',
            'The law subtracts |A ∩ B| from each of |A| and |B| before adding, refunding two copies in total',
          ],
          answer: 0,
          explain: 'Option (a) is the audit: a both-resident arrives twice and is refunded once — 22 + 18 − 9 = 31, the chapter-one census. Option (b) inverts the condition: the law is NEEDED exactly when the intersection is nonempty; when it is empty the naive sum is already right, and the term is zero by arithmetic, not by formality. Option (c) has the union double-counting: a union counts each resident once, always — the double payment lives only in the sum |A| + |B|. Option (d) imports the complement: the neither-count enters only through |U| − |A ∪ B| = 40 − 31 = 9, never through the law’s own term. Option (e) is the over-refund: |A| + |B| − 2|A ∩ B| = 40 − 18 = 22 erases the both-9 from a union they belong to — the priced mistake of section one.',
        },
        {
          q: 'The warm-up register. In 1..100, how many integers are divisible by 3 or by 5?',
          options: [
            '47 — ⌊100/3⌋ + ⌊100/5⌋ − ⌊100/15⌋ = 33 + 20 − 6',
            '53 — 33 + 20, the two registers summed',
            '46 — 33 + 20 − 7, the overlap taken as seven',
            '52 — 33 + 20 − 1, the 15-multiples counted once',
            '50 — half of the hundred, the register of the 2s misplaced',
          ],
          answer: 0,
          explain: 'Option (a) is the engine-pinned census: 33 multiples of 3, 20 of 5, and the six multiples of 15 — 15, 30, 45, 60, 75, 90 — refunded once: 33 + 20 − 6 = 47, with 53 in neither register. Option (b) forgets the refund: the six 15-multiples live in BOTH registers and would be paid twice — the naive 53 is the census’s own priced trap. Option (c) misfloors the overlap: 15·6 = 90 fits inside the hundred and 15·7 = 105 does not, so ⌊100/15⌋ = 6, not 7. Option (d) subtracts an invented single overlap — one unit cannot refund six residents, and 52 still overcounts by five. Option (e) is the wrong divisor register entirely: ⌊100/2⌋ = 50 counts the evens, and evens were never the question.',
        },
        {
          q: 'The pinned computation. Divisible by 2, 3 or 5 in 1..100 — the alternating census runs:',
          options: [
            '50 + 33 + 20 = 103 — the singles, nothing further',
            '50 + 33 + 20 − 16 − 10 − 6 = 71 — the pairs subtracted, the triple never restored',
            '50 + 33 + 20 − 16 − 10 − 6 + 3 + 3 = 77 — the triple restored twice',
            '50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 — singles, pairs, the triple back once',
            '50 + 33 + 20 − 16 − 10 − 6 − 3 = 68 — the triple subtracted with the pairs',
          ],
          answer: 3,
          explain: 'Option (d) is the engine-pinned law: singles 103, pairs −32, triple +3 — 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, with 26 of the hundred divisible by none of the three. Option (a) is the singles-only trap: the pairwise zones were paid twice and are still owed their net 29 refunds (32 − 3). Option (b) drops the triple: the multiples of 30 — 30, 60, 90 — were paid three times as singles and refunded three times as pairs, net zero, so one seat must be restored: +3, and 71 is exactly three short. Option (c) restores the triple twice: 77 overcounts by exactly ⌊100/30⌋ = 3 residents — the 30-multiples paid for twice. Option (e) subtracts the triple a fourth time: 68 erases the three 30-multiples from a union they belong to — the sign error the membership audit forbids.',
        },
        {
          q: 'The onto machine. From a 6-set to a 3-set, the number of SURJECTIVE functions is:',
          options: [
            '729 = 3⁶ — every function, onto or not',
            '540 = 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 — all functions, minus the box-missers, plus the twice-subtracted constants',
            '192 = 3·2⁶ — the box-missers alone, the subtrahend mistaken for the verdict',
            '726 = 729 − 3 — the three constant functions removed, the other non-onto functions forgotten',
            '720 = 6! — every arrangement of the six inputs',
          ],
          answer: 1,
          explain: 'Option (b) is the engine-pinned machine: 729 functions in all, 192 that miss some fixed box (three boxes × 2⁶ = 64 each), and +3 restoring the three constants — each misses TWO boxes, was subtracted twice, and is refunded once: 729 − 192 + 3 = 540. Option (a) counts the 189 non-onto functions as if they hit every box: 729 − 540 = 189 of them crowd into two boxes or fewer. Option (c) hands over the subtrahend: the functions missing at least one box actually number 189, not 192, because the three constants were counted twice inside the 192 — the subtrahend has not had its own census run. Option (d) removes only the 3 constants and leaves the 186 functions that hit exactly two boxes on the books. Option (e) is the register mismatch: 6! counts arrangements of six objects into six places — a permutation count, while the codomain here has three boxes.',
        },
        {
          q: 'The hat-check item. Six hats are returned at random. The probability that NOBODY gets their own hat is exactly:',
          options: [
            '1/720 ≈ 0.0013889 — a single lucky arrangement among the 720',
            '455/720 ≈ 0.6319444 — the majority event',
            '1/2 — an even split between nobody-right and somebody-right',
            '1/e = 0.3678794 — the limit, reached already at six hats',
            '265/720 = 0.3680556 — !6 of the 720 returns, the engine-pinned proportion',
          ],
          answer: 4,
          explain: 'Option (e) is the register: !6 = 265 derangements of six hats — 265/720 = 0.3680556, the engine-pinned proportion. Option (a) counts one specific arrangement — the all-right return is exactly one of the 720, but the pessimist’s event holds 265 of them. Option (b) inverts the event: 455 = 720 − 265 counts the returns with SOMEBODY right — the complement, and the majority. Option (c) is the intuition trap: 265 against 455 is nowhere near even — the somebody-right event is nearly twice as likely as the nobody-right one. Option (d) is the limit trap: 1/e = 0.3678794 is where the proportion TENDS; at n = 6 the honest value is 0.3680556, the two differing in the fourth decimal, the gap 0.0001762 sitting inside the 1/7! = 0.0001984 bound — the destination, not the journey.',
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
            q: 'State the two-set law in symbols, then run it on the chapter-one census: a class of 40 with 22 studying mathematics, 18 studying computer science and 9 studying both — the union, the neither count, and the audit of all four regions.',
            solution: [
              'State the law: for finite sets A and B, |A ∪ B| = |A| + |B| − |A ∩ B| — the naive sum with one refund per shared resident.',
              'Take the registers: |M| = 22, |C| = 18, |M ∩ C| = 9, inside the universe |U| = 40.',
              'Run the union: |M ∪ C| = 22 + 18 − 9 = 31 study at least one subject.',
              'Run the complement: neither = 40 − 31 = 9 — the outside of the union inside the universe.',
              'Hence the audit: mathematics only 22 − 9 = 13, both 9, computer science only 18 − 9 = 9, neither 9 — and 13 + 9 + 9 + 9 = 40, the register closed.',
            ],
            answer: '31 at least one subject, 9 neither; the four regions 13 + 9 + 9 + 9 = 40 — the two-set law on the chapter-one census.',
          },
          {
            q: 'List both derangements of {1, 2, 3} and verify each digit by digit; then explain why !1 = 0 and !2 = 1 — the register’s first two rows.',
            solution: [
              'Take the six returns of three hats: the 3! = 6 permutations of 1, 2, 3.',
              'Check each for a fixed point: 123 fixes all three; 132 fixes 1; 213 fixes 3; 321 fixes 2; 231 and 312 fix none.',
              'Conclude the derangements: 231 and 312 — !3 = 2, every digit displaced in both rows.',
              'Take the small widths: with one hat the only return is 1 — a fixed point, so !1 = 0; with two hats the returns are 12 (two fixed points) and 21 (none), so !2 = 1, the swap.',
              'Hence the register opens 0, 1, 2 — and the next row, !4 = 9, is where listing stops being fun.',
            ],
            answer: '!3 = 2 — the returns 231 and 312, every digit displaced; !1 = 0 (the lone hat must go home), !2 = 1 (the single swap).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Run the 3-or-5 census in 1..100 by the two-set law: the three floor counts with their justifications, the union, the complement, and the four-region audit that closes the register.',
            solution: [
              'Run the floors: ⌊100/3⌋ = 33 since 3·33 = 99 fits and 3·34 = 102 does not; ⌊100/5⌋ = 20 since 5·20 = 100 exactly; ⌊100/15⌋ = 6 since 15·6 = 90 fits and 15·7 = 105 does not.',
              'Run the law: 33 + 20 − 6 = 47 numbers divisible by 3 or by 5.',
              'Run the complement: 100 − 47 = 53 divisible by neither.',
              'Audit the regions: 3-only = 33 − 6 = 27, both = 6, 5-only = 20 − 6 = 14 — and 27 + 6 + 14 = 47, with 47 + 53 = 100.',
              'Hence the register closed twice — once by the law, once by the audit — and both roads read 47.',
            ],
            answer: '⌊100/3⌋ = 33, ⌊100/5⌋ = 20, ⌊100/15⌋ = 6; union 33 + 20 − 6 = 47; complement 53; audit 27 + 6 + 14 = 47.',
            figures: [
              {
                caption: 'Solved on the figure: the union count verified — the 3-register (33) and the 5-register (20) as overlapping circles, the six 15-multiples hatched in the lens, and both roads to 47: the law’s 33 + 20 − 6 and the audit’s 27 + 6 + 14, with the 53 complement closing the hundred.',
                svg: dm402S1(),
              },
            ],
          },
          {
            q: 'Compute !4 and !5 from the formula !n = n!·Σ(−1)ᵏ/k!, writing each alternating sum as a single fraction before multiplying; then check !4 by listing the nine derangements.',
            solution: [
              'Take the formula: !n = n! times the alternating reciprocal factorials, summed from k = 0 to n.',
              'Run n = 4: the bracket is 1 − 1 + 1/2 − 1/6 + 1/24 = (24 − 24 + 12 − 4 + 1)/24 = 9/24 = 3/8; hence !4 = 24·(3/8) = 9.',
              'Run n = 5: the bracket is (120 − 120 + 60 − 20 + 5 − 1)/120 = 44/120 = 11/30; hence !5 = 120·(11/30) = 44.',
              'Check n = 4 by listing: 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321 — nine rows, no digit home in any.',
              'Hence the register reads !3 = 2, !4 = 9, !5 = 44 — the formula matching the listing at every width where listing is possible.',
            ],
            answer: '!4 = 24·(3/8) = 9 and !5 = 120·(11/30) = 44 — the nine of four listed and checked digit by digit.',
            figures: [
              {
                caption: 'Solved on the figure: a derangement listed — the nine returns of four hats as chip rows, 2143 through 4321, each checked position by position (position 1 never holds 1, ⋯, position 4 never holds 4), with the register’s neighbours !3 = 2 and !5 = 44, !6 = 265 named.',
                svg: dm402S2(),
              },
            ],
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Run the full alternating census for “divisible by 2, 3 or 5 in 1..100”: all seven floor counts, the pinned sum, the complement, and the membership identity that prices the multiples of 30.',
            solution: [
              'Run the singles: ⌊100/2⌋ = 50, ⌊100/3⌋ = 33, ⌊100/5⌋ = 20 — summing to 103.',
              'Run the pairs: divisible by 2 and 3 means by 6, ⌊100/6⌋ = 16; by 2 and 5 means by 10, ⌊100/10⌋ = 10; by 3 and 5 means by 15, ⌊100/15⌋ = 6 — summing to 32.',
              'Run the triple: divisible by all three means by 30, ⌊100/30⌋ = 3 — the register 30, 60, 90.',
              'Assemble: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; the complement is 100 − 74 = 26.',
              'Price the 30-multiples by the membership identity: paid three times as singles, refunded three times as pairs, restored once — net 3 − 3 + 1 = 1 seat, exactly one, as the union demands.',
              'Hence the pinned register: 74, with 26 of the hundred divisible by none of the three.',
            ],
            answer: '50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; complement 26; the 30-multiples {30, 60, 90} paid 3 − 3 + 1 = 1 net by the census.',
          },
          {
            q: 'Count the surjections from a 6-set onto a 3-set by the formula, term by term; then verify the machine at the edges onto(2 → 3) and onto(3 → 3).',
            solution: [
              'Take the formula: onto(m → n) = nᵐ − C(n,1)(n−1)ᵐ + C(n,2)(n−2)ᵐ − ⋯.',
              'Run the witness: 3⁶ − 3·2⁶ + 3·1⁶ = 729 − 192 + 3 = 540.',
              'Name the terms: 729 is every function; 192 = 3 × 64 counts the box-missers (fix a box, the other two receive everything); +3 refunds the three constants, each subtracted twice.',
              'Check the edge onto(2 → 3): 3² − 3·2² + 3·1² = 9 − 12 + 3 = 0 — two inputs cannot hit three boxes.',
              'Check the edge onto(3 → 3): 3³ − 3·2³ + 3·1³ = 27 − 24 + 3 = 6 = 3! — exactly the bijections.',
              'Hence the machine is trusted at its edges and pinned at its centre: 540.',
            ],
            answer: 'onto(6 → 3) = 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540; edges: onto(2 → 3) = 0 and onto(3 → 3) = 6 = 3!.',
          },
          {
            q: 'Compute !6 by the formula (as 720 times a single fraction) and the hat-check proportion !6/6! to seven decimals; then bound the distance to 1/e by the first omitted term and check the bound numerically.',
            solution: [
              'Take the formula at n = 6: !6 = 720·(1 − 1 + 1/2 − 1/6 + 1/24 − 1/120 + 1/720).',
              'Run the bracket: (720 − 720 + 360 − 120 + 30 − 6 + 1)/720 = 265/720.',
              'Hence !6 = 720·(265/720) = 265 — the pinned register row.',
              'Run the proportion: 265/720 = 0.3680556 to seven decimals.',
              'Bound the gap: 0.3680556 − 0.3678794 = 0.0001762, and the first omitted term of the series is 1/7! = 1/5040 = 0.0001984 — the gap sits inside the bound, as the alternating-series law promises.',
              'Hence the register row and its limit quality both verified: 265 of 720, within one part in five thousand of 1/e.',
            ],
            answer: '!6 = 265; the proportion 265/720 = 0.3680556; the gap to 1/e = 0.3678794 is 0.0001762 < 1/7! = 0.0001984.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Exam-style (GATE CS register). Among the integers from 1 to 100, how many are divisible by 3 or by 5? (a) 53 (b) 39 (c) 47 (d) 50 (e) 46. Choose, and refute the four rejects.',
            solution: [
              'Run the census: 33 + 20 − 6 = 47 — option (c).',
              'Refute (a) 53: 33 + 20 with no refund — the six 15-multiples would be paid twice.',
              'Refute (b) 39: the overlap misfloored at 14 — but 15·6 = 90 fits inside the hundred and 15·7 = 105 does not, so the refund is 6, not 14.',
              'Refute (d) 50: ⌊100/2⌋ — the 2-register, the wrong divisor entirely.',
              'Refute (e) 46: the 3-floor botched at 32 (3·33 = 99 fits, so 33) — the off-by-one floor.',
              'Hence 47, closed by the audit 27 + 6 + 14 = 47 and the complement 53.',
            ],
            answer: '(c) 47 — ⌊100/3⌋ + ⌊100/5⌋ − ⌊100/15⌋ = 33 + 20 − 6; refuted: 53 (no refund), 39 (overlap misfloored), 50 (wrong divisor), 46 (3-floor botched).',
          },
          {
            q: 'Exam-style (GATE CS register). Four letters go into four addressed envelopes at random. The number of placements in which NO letter finds its own envelope is: (a) 24 (b) 23 (c) 9 (d) 44 (e) 12. Choose, and refute the four rejects.',
            solution: [
              'Run the formula: !4 = 24·(1 − 1 + 1/2 − 1/6 + 1/24) = 24·(3/8) = 9 — option (c).',
              'Refute (a) 24: 4! — every placement, right or wrong; the item asked for all-wrong.',
              'Refute (b) 23: 24 − 1 removes only the all-right placement — every placement with ANY letter right fails, and there are 24 − 9 = 15 of those, not one.',
              'Refute (d) 44: !5 — the register row one width up, borrowed for the wrong n.',
              'Refute (e) 12: half of 24, the proportion trap — the true proportion is near 1/e ≈ 0.37, and 24·(1/e) ≈ 8.8 is not even an integer; the register gives exactly 9.',
              'Hence 9, verified by the listing: 2143, 2341, 2413, 3142, 3412, 3421, 4123, 4312, 4321.',
            ],
            answer: '(c) 9 — !4 = 24·(3/8); refuted: 24 = 4!, 23 = 4! − 1 (fifteen placements have some letter right, not one), 44 = !5, 12 = the half trap.',
          },
          {
            q: 'Exam-style (GATE CS register). Among the integers from 1 to 100, the count divisible by 2, 3 or 5 is: (a) 103 (b) 71 (c) 74 (d) 77 (e) 68. Choose, and refute the four rejects.',
            solution: [
              'Run the census: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 — option (c).',
              'Refute (a) 103: the singles only — the pairwise zones were paid twice and never refunded.',
              'Refute (b) 71: the pairs subtracted but the triple never restored — the three 30-multiples erased from a union they belong to.',
              'Refute (d) 77: the triple restored twice — the three 30-multiples paid double.',
              'Refute (e) 68: the triple subtracted a fourth time — the sign error the membership audit forbids.',
              'Hence 74, with the complement 26 divisible by none of the three.',
            ],
            answer: '(c) 74 — singles 103, pairs −32, triple +3; refuted: 103 (singles only), 71 (triple dropped), 77 (triple doubled), 68 (triple mis-signed).',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Exam-style (GATE CS register, extended). The number of onto functions from a 6-element set to a 3-element set is: (a) 729 (b) 192 (c) 540 (d) 189 (e) 726. Choose, refute the four rejects, and verify the build term by term.',
            solution: [
              'Run the machine: 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540 — option (c).',
              'Refute (a) 729: all functions — the 189 non-onto ones included among the onto.',
              'Refute (b) 192: the subtrahend alone — the first census row of the failure union, whose true union count is 189 (the three constants were counted twice inside 192).',
              'Refute (d) 189: the complement — the functions NOT onto; the item asked for onto.',
              'Refute (e) 726: only the three constants removed — the 186 functions that hit exactly two boxes are still on the books.',
              'Hence 540 — 729 all, minus 192 box-missers, plus 3 constants refunded — and 540 + 189 = 729 closes the register.',
            ],
            answer: '(c) 540 — 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3; refuted: 729 (all functions), 192 (the subtrahend), 189 (the complement), 726 (constants only removed).',
          },
          {
            q: 'Exam-style (GATE CS register, extended). Euler’s totient φ(360), computed both by the product form and by the full alternating census, is: (a) 96 (b) 264 (c) 120 (d) 48 (e) 180. Choose, refute the four rejects, and run both builds in full.',
            solution: [
              'Take the factorization: 360 = 2³·3²·5 — lesson 3.2’s Fundamental Theorem witness.',
              'Run the product: 360·(1/2)·(2/3)·(4/5) = 96 — option (a).',
              'Run the census beside it: 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12 = 96 — the two costumes agree.',
              'Refute (b) 264: the non-coprime union, 360 − 96 — the complement of the question.',
              'Refute (c) 120, (d) 48 and (e) 180: 120 = 360/3, a thirds trap; 48 = 360·(2/15), a factor dropped from the product; 180 = ⌊360/2⌋, the 2-register alone.',
              'Hence 96, and the density checks the skeleton: 96/360 = 4/15 = 16/60 = φ(60)/60 — the same prime set, the same density.',
            ],
            answer: '(a) φ(360) = 96 — product 360·(1/2)·(2/3)·(4/5), census 360 − 180 − 120 − 72 + 60 + 36 + 24 − 12; refuted: 264 (the complement union), 120 (thirds), 48 (a factor dropped), 180 (the evens alone).',
            figures: [
              {
                caption: 'Solved on the figure: a totient computed — φ(360) = 96 as the eight-row alternating census with running subtotals (360, 180, 60, −12, 48, 84, 108, 96), the product form 360·(1/2)·(2/3)·(4/5) beside it, and the honest note that the running count dips below zero before the pairs restore it.',
                svg: dm402S3(),
              },
            ],
          },
          {
            q: 'Exam-style (GATE CS register, extended). A careless cloakroom returns six hats at random. The probability that nobody gets their own hat, and the honest comparison with the limit, are: (a) 1/720, and the event is nowhere near a limit (b) 455/720, and the majority wins (c) 1/2, and the register sits at the limit (d) 265/720 = 0.3680556, within 0.0001762 of 1/e = 0.3678794, inside the 1/7! bound (e) 0.3678794 exactly, the limit reached. Choose, and refute the four rejects.',
            solution: [
              'Run the count: !6 = 265 of the 720 returns — option (d).',
              'Refute (a): 1/720 is ONE arrangement — the all-right return; the pessimist’s event holds 265 arrangements, not one.',
              'Refute (b): 455/720 ≈ 0.6319444 is the complement event — somebody right, the majority, not the event asked.',
              'Refute (c): the split is 265 against 455 — nowhere near even, and no station of the register sits AT the limit.',
              'Refute (e): 1/e = 0.3678794 is the limit; at n = 6 the honest value is 0.3680556 — the destination offered for the journey.',
              'Hence (d): 265/720 = 0.3680556, the gap 0.0001762 inside 1/7! = 0.0001984 — the alternating bound doing its duty.',
            ],
            answer: '(d) 265/720 = 0.3680556, within 0.0001762 of the limit 1/e = 0.3678794, inside the 1/7! = 0.0001984 bound; refuted: 1/720 (one arrangement), 455/720 (the complement), 1/2 (nowhere near even), 0.3678794 exactly (the limit, not the value).',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Research register: prove the derangement formula !n = n!·Σ(−1)ᵏ/k! by inclusion–exclusion over the fixed points. (A) Define the failure sets and compute the k-fold intersections. (B) Run the census on their union and subtract from n!. (C) Verify the closed form at n = 3 and n = 6. (D) Derive the bound on |!n/n! − 1/e| and check it at n = 6.',
            solution: [
              'Take (A): let A_i be the permutations fixing i; then |A_i| = (n−1)!, the other n − 1 elements permuting freely. A k-fold intersection A_{i1} ∩ ⋯ ∩ A_{ik} fixes k named points and permutes the rest: (n−k)! ways, with C(n,k) choices of the names.',
              'Run (B): the union of the A_i — the permutations with at least one fixed point — is, by the n-set law, Σ(−1)ᵏ⁺¹C(n,k)(n−k)! over k from 1 to n.',
              'Subtract (B): !n = n! − that union, which re-indexes to the sum of (−1)ᵏC(n,k)(n−k)! over k from 0 to n — and since C(n,k)(n−k)! = n!/k!, this folds to !n = n!·Σ(−1)ᵏ/k!.',
              'Verify (C) at n = 3: 6·(1 − 1 + 1/2 − 1/6) = 6·(1/3) = 2 = !3 — the arrangements 231 and 312. At n = 6: 720·(265/720) = 265 = !6 — the pinned row.',
              'Derive (D): !n/n! = Σ(−1)ᵏ/k! is a partial sum of the series for 1/e; an alternating series of decreasing terms misses its total by less than the first omitted term, so |!n/n! − 1/e| < 1/(n+1)!.',
              'Check (D) at n = 6: the gap 0.3680556 − 0.3678794 = 0.0001762 < 1/7! = 1/5040 = 0.0001984 — the bound holds with room to spare.',
              'Hence the formula is proved from the census, verified at two pinned rows, and its convergence quality priced by the alternating bound.',
            ],
            answer: '!n = n! − Σ(−1)ᵏ⁺¹C(n,k)(n−k)! = n!·Σ(−1)ᵏ/k!; checks !3 = 2 and !6 = 265; the bound |!n/n! − 1/e| < 1/(n+1)! verified at n = 6 by 0.0001762 < 0.0001984.',
          },
          {
            q: 'Research register: prove the surjection formula onto(m → n) = Σ(−1)ᵏC(n,k)(n−k)ᵐ by inclusion–exclusion on the missed codomain elements; verify at 6 → 3 and 3 → 3; then hand the quotient to the Stirling numbers — define S(m,n) = onto(m → n)/n!, check S(3,2) = 3 against the partitions of a 3-set into 2 blocks, and price S(6,3).',
            solution: [
              'Take the failure sets: A_i = the functions that never hit box i; a function is not onto exactly when it lies in A_1 ∪ ⋯ ∪ A_n.',
              'Count the k-fold miss: a function missing k fixed boxes maps into the remaining n − k boxes — (n−k)ᵐ of them — with C(n,k) choices of which boxes are missed.',
              'Run the census: the union of the A_i is Σ(−1)ᵏ⁺¹C(n,k)(n−k)ᵐ by the n-set law; subtracting from nᵐ and re-indexing gives onto(m → n) as the sum of (−1)ᵏC(n,k)(n−k)ᵐ over k from 0 to n.',
              'Verify at 6 → 3: 3⁶ − 3·2⁶ + 3·1⁶ = 729 − 192 + 3 = 540 — the pinned witness. At 3 → 3: 3³ − 3·2³ + 3·1³ = 27 − 24 + 3 = 6 = 3! — the bijections, as onto between equal finite sizes must be.',
              'Hand over: S(m,n) = onto(m → n)/n! — S(3,2) = 6/2 = 3, matching the three partitions {1,2}{3}, {1,3}{2}, {2,3}{1}; and S(6,3) = 540/6 = 90.',
              'Hence the surjection formula is proved from the census, verified at two widths, and connected to the partition register by one division — Combinatorics owns the deeper table.',
            ],
            answer: 'onto(m → n) = Σ(−1)ᵏC(n,k)(n−k)ᵐ, proved by the missed-box census; checks: 540 at 6 → 3 and 6 = 3! at 3 → 3; S(3,2) = 3 (the three partitions) and S(6,3) = 540/3! = 90.',
          },
        ] },
      ],
    },
    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The two-set law (inclusion–exclusion)',
      latex: '|A \\cup B| \\;=\\; |A| + |B| - |A \\cap B|',
      note: 'The union census: the naive sum with one refund per shared resident. The anchor witness: 22 + 18 − 9 = 31 at least one subject, 40 − 31 = 9 neither — the chapter-one class census. The audit identity |A| + |B| = |A ∪ B| + |A ∩ B| catches every mis-sign of the refund.',
    },
    {
      kind: 'formula',
      name: 'The alternating census (n sets)',
      latex: '\\left| \\bigcup_{i=1}^{n} A_i \\right| \\;=\\; \\sum_{i} |A_i| - \\sum_{i \\lt j} |A_i \\cap A_j| + \\cdots + (-1)^{n+1} \\left| \\bigcap_{i=1}^{n} A_i \\right|',
      note: 'Singles − pairs + triples − ⋯: every resident paid exactly once, by the binomial identity Σ(−1)ᵏ⁺¹C(r,k) = 1. The pinned witness: divisible by 2, 3 or 5 in 1..100 is 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74; the warm-up 3-or-5 register is 33 + 20 − 6 = 47.',
    },
    {
      kind: 'formula',
      name: 'The surjection formula',
      latex: '\\mathrm{onto}(m \\to n) \\;=\\; \\sum_{k=0}^{n} (-1)^{k} \\binom{n}{k} (n-k)^{m}',
      note: 'All functions, minus the box-missers, plus the pair-missers, alternating — the census run on the missed codomain boxes. The pinned witness: onto(6 → 3) = 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540. Divided by n!, the count hands over the Stirling numbers of the second kind — Combinatorics owns that deeper register.',
    },
    {
      kind: 'formula',
      name: 'The derangement formula',
      latex: '!n \\;=\\; n! \\sum_{k=0}^{n} \\frac{(-1)^{k}}{k!}',
      note: 'The permutations with no fixed point: n! times the alternating reciprocal factorials. The register: !3 = 2, !4 = 9, !5 = 44, !6 = 265. The recurrence !n = (n−1)·(!(n−1) + !(n−2)) — check 5·(44 + 9) = 265 — re-counts the same register by other means: lesson 4.3’s ground.',
    },
    {
      kind: 'formula',
      name: 'The hat-check limit',
      latex: '\\lim_{n \\to \\infty} \\frac{!n}{n!} \\;=\\; \\frac{1}{e} \\approx 0.3678794',
      note: 'The alternating sum is a partial sum of the series for 1/e, so the proportion converges there — at six hats, 265/720 = 0.3680556, within 0.0001762 of the limit, inside the first-omitted-term bound 1/7! = 0.0001984. Real Analysis owns the convergence proof.',
    },
    {
      kind: 'formula',
      name: 'The totient product',
      latex: '\\varphi(n) \\;=\\; n \\prod_{p \\mid n} \\left( 1 - \\frac{1}{p} \\right)',
      note: 'The coprime census by inclusion–exclusion over the prime-multiple registers — every term an exact quotient of n, so the alternating sum collapses to a product. Witnesses: φ(12) = 4, φ(60) = 16, φ(360) = 96; the deep ground is Number Theory’s.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'inclusion-exclusion', def: 'The counting principle that repairs the naive sum when sets overlap: |A ∪ B| = |A| + |B| − |A ∩ B|, and for n sets the alternating census — singles − pairs + triples − ⋯. Shared residents are paid once by each set that holds them and refunded until exactly one payment remains. Every formula in this lesson — the surjection count, the derangement register, the totient product — is one census run on one family of failure sets.' },
        { term: 'the alternating census', def: 'This book’s name for the n-set inclusion–exclusion law: add the singles, subtract the pairs, add the triples, alternating to the n-fold intersection. The audit that proves it: a resident in exactly r sets contributes 1 − C(r,2) + ⋯ = 1 to the right side when r ≥ 1, and 0 when r = 0. The pinned register: 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74 for the 2s, 3s and 5s in 1..100; the warm-up register 33 + 20 − 6 = 47 for the 3s and 5s.' },
        { term: 'surjection', def: 'An onto function: every element of the codomain is the image of something. Lesson 1.5 built the function census — injections, surjections, bijections; this lesson counts the surjections: onto(m → n) = Σ(−1)ᵏC(n,k)(n−k)ᵐ, the pinned witness being 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540 from a 6-set onto a 3-set. Divided by n!, the count hands over the Stirling numbers of the second kind.' },
        { term: 'derangement', def: 'A permutation with no fixed point: p(i) ≠ i for every i. The register: !1 = 0, !2 = 1, !3 = 2, !4 = 9, !5 = 44, !6 = 265 — computed by !n = n!·Σ(−1)ᵏ/k!, never by listing past !4. The subfactorial notation !n (read “bang n”) marks the register against the factorial n! it lives inside; the complement count n! − !n is the register of returns with at least one owner served.' },
        { term: 'the hat-check problem', def: 'The derangement count in its story costume: n hats returned at random, and the question “does nobody get their own?”. The answer at six hats: !6 = 265 wrong ways out of 6! = 720, the proportion 265/720 = 0.3680556 — tending to 1/e = 0.3678794 as the cloakroom grows. Montmort printed the problème des rencontres in 1708; the careless attendant is eternal.' },
        { term: 'the fixed point', def: 'Of a permutation p, an index i with p(i) = i — the hat that finds its owner. The derangement is the fixed-point-free permutation; the complement count n! − !n is the register of returns with at least one owner served (455 of the 720 at six hats). The fixed-point census — A_i = the permutations fixing i, with |A_{i1} ∩ ⋯ ∩ A_{ik}| = (n−k)! — is the engine of the derangement formula.' },
        { term: 'Euler’s totient', def: 'The coprime census: φ(n) counts the integers k with 1 ≤ k ≤ n and gcd(k, n) = 1. Computed by inclusion–exclusion as φ(n) = n·∏(1 − 1/p) over the distinct primes — φ(12) = 4 (the register {1, 5, 7, 11}), φ(60) = 16, φ(360) = 96. Euler’s theorem — a raised to φ(n) is 1 modulo n for coprime a — is the count’s deep reward; Number Theory owns that ground.' },
        { term: 'coprime', def: 'Sharing no common factor beyond 1: gcd(a, b) = 1. The totient counts the numbers coprime to n; 1 is coprime to everything and sits in every φ register, as {1, 5, 7, 11} shows for 12. Primality is the extreme case — every smaller positive integer is coprime to a prime, so φ(p) = p − 1 — and the same prime skeleton gives the same density: φ(n)/n depends only on the set of primes, never the exponents.' },
        { term: 'the derangement register', def: 'The pinned values !3 = 2, !4 = 9, !5 = 44, !6 = 265 — the rows this lesson computes, verifies and cross-checks, with the proportions 2/6 = 0.3333333, 9/24 = 0.375, 44/120 = 0.3666667 and 265/720 = 0.3680556 zigzagging onto the limit. The register satisfies the recurrence !n = (n−1)·(!(n−1) + !(n−2)) — check: 5·(44 + 9) = 265 — which lesson 4.3 solves by its characteristic equation: the same numbers, counted by another machine.' },
        { term: 'Stirling numbers of the second kind', def: 'S(m, n): the number of ways to partition an m-set into n nonempty blocks. The bridge: onto(m → n) = n!·S(m,n), because an onto function’s fibres are a partition dressed in box labels. S(3,2) = 3 with onto(3 → 2) = 6 = 2!·3 — the check; S(6,3) = 90 with onto(6 → 3) = 540. Combinatorics owns the deeper register, with generating functions that count all the widths at once.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. Section one corrected the overlap: the naive sum 22 + 18 = 40 pays the both-9 twice, and the two-set law refunds one copy — |A ∪ B| = |A| + |B| − |A ∩ B|, the union 31, the neither 9, the audit 13 + 9 + 9 + 9 = 40. Section two ran the alternating census: the warm-up register 33 + 20 − 6 = 47, then the pinned three-set law 50 + 33 + 20 − 16 − 10 − 6 + 3 = 74, with the membership identity 1 − 3 + 3 − 1 = 0 pricing the fully-loaded zone and the 103-and-71 traps named. Section three counted the surjections: onto(m → n) = Σ(−1)ᵏC(n,k)(n−k)ᵐ, the witness 3⁶ − 3·2⁶ + 3 = 729 − 192 + 3 = 540, the edges checked at 0 and 6 = 3!, the quotient handed to the Stirling numbers. Section four told the hat-check honestly: the derangement defined as the fixed-point-free permutation, the register !3 = 2, !4 = 9, !5 = 44, !6 = 265 computed by n!·Σ(−1)ᵏ/k!, the proportion 265/720 = 0.3680556, the limit 1/e = 0.3678794 named as Real Analysis’s destination with the gap 0.0001762 honestly inside 1/7! = 0.0001984. Section five counted the totient: φ(n) = n·∏(1 − 1/p), the witnesses φ(12) = 4, φ(60) = 16, φ(360) = 96 run in both costumes, the density 4/15 telling the skeleton’s story, Number Theory owning the deep ground. Section six read the exam register. The census is complete; lesson 4.3 counts the same objects by other means.',
    },
  ],
}
