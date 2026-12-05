import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — teal family,        */
/* hue-shifted to the synthesis-and-theorem-map chapter)               */
/* ------------------------------------------------------------------ */
const c122 = {
  ink: '#134e4a', // primary text — deep teal ink
  mid: '#0f766e', // mid teal — node rings, structure, bundles
  teal: '#0891b2', // cross-chapter arrows, computed witnesses
  amber: '#b45309', // within-chapter chips, highlights, pinned values
  orange: '#c2410c', // the landmark arcs, cross-book edges
  red: '#b91c1c', // stuck points, warnings
  green: '#15803d', // verdicts, protocol stamps
  panel: '#ccfbf1', // teal tinted fill
  panel2: '#fef9c3', // amber tinted fill
  sep: '#99f6e4', // light separators, box fills
  faint: '#5eead4', // faint arcs, dashed guides
  white: '#ffffff',
  paper: '#f0fdfa',
}
const f122 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* geo122 SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const geo122Txt = (
  x: number, y: number, s: string,
  size = 13, color = c122.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${f122}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="${size >= 14 ? (size / 4).toFixed(1) : '3'}" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo122Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c122.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo122Dot = (x: number, y: number, color = c122.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo122Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '', rx = 0,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo122Circ = (cx: number, cy: number, r: number, color = c122.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo122Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill = 'none', fillOp = 0, stroke = c122.mid, sw = 2.4, dash = '',
): string =>
  `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** count chip — white fill, coloured RING, dark digits ≥ 10.5 (badge law) */
const geo122Badge = (x: number, y: number, s: string, ring: string, r = 10.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c122.white}" stroke="${ring}" stroke-width="2.2"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 3.7).toFixed(1)}" font-family="${f122}" font-size="10.5" fill="${c122.ink}" text-anchor="middle" font-weight="700" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo122Path = (d: string, color: string, w: number, dash = ''): string =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const geo122Head = (x: number, y: number, ux: number, uy: number, color: string, k = 9): string => {
  const bx = x - k * ux, by = y - k * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end */
const geo122Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c122.mid, w = 2.2, dash = '',
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return geo122Line(x1, y1, ex, ey, color, w, dash) + geo122Head(x2, y2, ux, uy, color)
}

/** svg wrapper: role="img" + <title> + <desc>, plain text only, minus = U+2212 */
const geo122Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* THE CHAPTER PREREQUISITE MATRIX (spec §2 — computed from the        */
/* shipped ch.1-11 exports by scripts/census_geo146.ts; binding).      */
/* Row r = the CITING chapter, column c = the CITED chapter:           */
/* M[r][c] = number of prerequisite edges from ch r lessons into       */
/* ch c lessons. Diagonal = within-chapter (self) edges.               */
/* Diagonal sum 56, off-diagonal sum 67, + 3 cross-book = 126.         */
/* ------------------------------------------------------------------ */
const G122_M: number[][] = [
  [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [4, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 10, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 4, 6, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 2, 4, 5, 0, 0, 0, 0, 0, 0],
  [0, 0, 2, 1, 3, 1, 0, 0, 0, 0, 0],
  [0, 0, 1, 4, 1, 3, 7, 0, 0, 0, 0],
  [3, 0, 3, 3, 0, 1, 3, 3, 0, 0, 0],
  [2, 0, 0, 2, 0, 2, 1, 0, 3, 0, 0],
  [0, 0, 0, 3, 0, 0, 0, 1, 4, 9, 0],
  [3, 4, 0, 0, 0, 0, 0, 0, 0, 2, 0],
]
const G122_LESSONS = [4, 4, 6, 4, 4, 3, 8, 4, 3, 5, 3]
const G122_NAMES = ['Foundations', 'Angles', 'Triangles', 'Similarity', 'Transforms', 'Polygons', 'Circles', 'Constructions', 'Areas', 'Solids', 'Postulates']

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — THE THEOREM MAP (the flagship). An 11-node         */
/* layered DAG drawn straight from the matrix: x = chapter number,     */
/* y = a damped barycenter pass over the citation network (the map     */
/* braids into two bands), node radius ∝ lesson count, arrow width     */
/* and midpoint chip = the matrix entry, within-chapter edges as       */
/* corner count-chips on the rim. The four reach-back arcs (ch8→ch1,   */
/* ch9→ch1, ch11→ch1, ch11→ch2) are routed over the top / under the    */
/* bottom so the braid stays readable. 27 bundled cross-chapter        */
/* arrows + 10 self counts + 3 cross-book edges (Figure B6) = 126.     */
/* ------------------------------------------------------------------ */
const geo122B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const n = 11
  /* ---- code-computed layout ------------------------------------- */
  const X: number[] = [], R: number[] = []
  for (let i = 0; i < n; i++) { X.push(68 + i * 61); R.push(14 + G122_LESSONS[i] * 1.25) }
  const outd = G122_M.map((row) => row.reduce((a, b) => a + b, 0))
  const ind: number[] = Array(n).fill(0)
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) ind[j] += G122_M[i][j]
  const Y: number[] = []
  for (let i = 0; i < n; i++) Y.push(280 + (outd[i] - ind[i]) * 9)
  const linkW = (i: number, j: number): number => (i === j ? 0 : G122_M[i][j] + G122_M[j][i])
  for (let it = 0; it < 90; it++) {
    for (let i = 0; i < n; i++) {
      let sw = 0, sy = 0
      for (let j = 0; j < n; j++) { const w = linkW(i, j); if (w > 0) { sw += w; sy += w * Y[j] } }
      if (sw > 0) Y[i] = 0.4 * Y[i] + 0.6 * (sy / sw)
      Y[i] = Math.max(140, Math.min(440, Y[i]))
    }
  }
  for (let pass = 0; pass < 60; pass++) {
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (Math.abs(X[i] - X[j]) < 80 && Math.abs(Y[i] - Y[j]) < R[i] + R[j] + 24) {
        const push = (R[i] + R[j] + 24 - Math.abs(Y[i] - Y[j])) / 2 + 1
        const dir = Y[i] <= Y[j] ? -1 : 1
        Y[i] += dir * push * 0.5; Y[j] -= dir * push * 0.5
      }
    }
    for (let i = 0; i < n; i++) Y[i] = Math.max(140, Math.min(440, Y[i]))
  }
  const upper = (i: number): boolean => Y[i] < 300
  const rim = (i: number, toward: number, back = 2): [number, number] => {
    const dx = X[toward] - X[i], dy = Y[toward] - Y[i]
    const len = Math.hypot(dx, dy)
    return [X[i] + (dx / len) * (R[i] + back), Y[i] + (dy / len) * (R[i] + back)]
  }
  const rimAt = (i: number, angDeg: number, back = 2): [number, number] => {
    const a = (angDeg * Math.PI) / 180
    return [X[i] + Math.cos(a) * (R[i] + back), Y[i] + Math.sin(a) * (R[i] + back)]
  }
  const landmark = (c: number, r: number): boolean =>
    (c === 8 && r === 9) || (c === 0 && r === 10) || (c === 1 && r === 10)
  const edgeCol = (c: number, r: number): string => (landmark(c, r) ? c122.orange : c122.teal)

  /* ---- edges: bundled cross-chapter arrows ----------------------- */
  // chips are COLLECTED during the edge passes and emitted after every path
  // is on the canvas, so each chip's haloed digit out-paints every arrow
  // (the detector's halo exemption needs the geometry to precede the text)
  const edgeChips: Array<[number, number, string, string]> = []
  // per-edge perpendicular bow overrides (rightward chords: negative = up)
  const bowOverride: Record<string, number> = { '2,7': 80, '2,5': -40, '3,6': -16, '3,8': -18, '5,8': -20 }
  const drawQuad = (c: number, r: number, bow: number): void => {
    const [sx, sy] = rim(c, r)
    const dx = X[r] - X[c], dy = Y[r] - Y[c]
    const len = Math.hypot(dx, dy)
    const ux = dx / len, uy = dy / len
    const [ex0, ey0] = rim(r, c, 11)
    const ex = ex0, ey = ey0
    const mx = (sx + ex) / 2, my = (sy + ey) / 2
    const cxp = mx - uy * bow, cyp = my + ux * bow
    const w = G122_M[r][c]
    const col = edgeCol(c, r)
    parts.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cxp.toFixed(1)} ${cyp.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(1.4 + w * 0.55).toFixed(2)}" stroke-linecap="round" opacity="0.92"/>`)
    parts.push(geo122Head(ex, ey, ux, uy, col))
    if (w >= 2) {
      const tx = 0.36 * sx + 0.48 * cxp + 0.16 * ex
      const ty = 0.36 * sy + 0.48 * cyp + 0.16 * ey
      edgeChips.push([tx, ty, '\u00d7' + w, col])
    }
  }
  // the two over-the-top reach-backs (explicit controls)
  const drawOver = (c: number, r: number, cxp: number, cyp: number, angS: number, angE: number): void => {
    const [sx, sy] = rimAt(c, angS)
    const [ex, ey] = rimAt(r, angE, 11)
    const ux = (ex - cxp) / Math.hypot(ex - cxp, ey - cyp)
    const uy = (ey - cyp) / Math.hypot(ex - cxp, ey - cyp)
    const w = G122_M[r][c]
    const col = edgeCol(c, r)
    parts.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cxp.toFixed(1)} ${cyp.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(1.4 + w * 0.55).toFixed(2)}" stroke-linecap="round" opacity="0.92"/>`)
    parts.push(geo122Head(ex, ey, ux, uy, col))
    const tx = 0.25 * sx + 0.5 * cxp + 0.25 * ex
    const ty = 0.25 * sy + 0.5 * cyp + 0.25 * ey
    edgeChips.push([tx, ty, '\u00d7' + w, col])
  }
  // the two under-the-bottom reach-backs (explicit multi-cubic paths)
  const drawUnder = (d: string, chipX: number, chipY: number, w: number, endX: number, endY: number, fromX: number, fromY: number): void => {
    const col = c122.orange
    parts.push(geo122Path(d, col, 1.4 + w * 0.55))
    const ux = (endX - fromX) / Math.hypot(endX - fromX, endY - fromY)
    const uy = (endY - fromY) / Math.hypot(endX - fromX, endY - fromY)
    parts.push(geo122Head(endX, endY, ux, uy, col))
    edgeChips.push([chipX, chipY, '\u00d7' + w, col])
  }
  for (let r = 1; r < n; r++) {
    for (let c = 0; c < r; c++) {
      const w = G122_M[r][c]
      if (w <= 0) continue
      if ((c === 0 && r === 10) || (c === 0 && r === 8) || (c === 0 && r === 7) || (c === 1 && r === 10)) continue
      const key = c + ',' + r
      if (key in bowOverride) { drawQuad(c, r, bowOverride[key]); continue }
      if (upper(c) === upper(r)) {
        const chord = Math.hypot(X[r] - X[c], Y[r] - Y[c])
        const off = Math.min(160, 40 + chord * 0.3)
        drawQuad(c, r, upper(c) ? -off : off)
      } else {
        drawQuad(c, r, (c + r) % 2 === 0 ? 14 : -14)
      }
    }
  }
  // ch1 -> ch11 (×3) and ch1 -> ch9 (×2) over the top
  drawOver(0, 10, 373, 88, -135, -95)
  drawOver(0, 8, 270, 102, -60, -80)
  // ch1 -> ch8 (×3): sweep under the whole braid, arrive at ch8's lower-right rim
  {
    const [ex, ey] = rimAt(7, 55, 11)
    drawUnder(
      `M ${rimAt(0, 145).map((v) => v.toFixed(1)).join(' ')} C 42 390, 170 452, 320 450 C 440 448, 520 420, 526 368 C 528 352, ${(ex + 12).toFixed(1)} ${(ey + 6).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
      110, 425, 3, ex, ey, ex + 12, ey + 6,
    )
  }
  // ch2 -> ch11 (×4): sweep under, arrive at ch11's lower-left rim
  {
    const [ex, ey] = rimAt(10, 125, 11)
    drawUnder(
      `M ${rimAt(1, 205).map((v) => v.toFixed(1)).join(' ')} C 95 445, 240 486, 400 480 C 540 474, 625 435, 648 355 C 655 325, ${(ex - 4).toFixed(1)} ${(ey + 12).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
      150, 426, 4, ex, ey, ex - 4, ey + 12,
    )
  }
  // every arrow path is on the canvas — emit the collected count chips now
  for (const [chipX, chipY, chipLab, chipCol] of edgeChips) parts.push(geo122Badge(chipX, chipY, chipLab, chipCol))

  /* ---- nodes ------------------------------------------------------ */
  for (let i = 0; i < n; i++) {
    const fill = i === 6 ? c122.panel2 : c122.panel
    parts.push(`<circle cx="${X[i].toFixed(1)}" cy="${Y[i].toFixed(1)}" r="${R[i].toFixed(1)}" fill="${fill}" fill-opacity="0.92" stroke="${i === 6 ? c122.amber : c122.mid}" stroke-width="${i === 6 ? 3.2 : 2.4}"/>`)
    parts.push(geo122Txt(X[i], Y[i] - 3, 'ch' + (i + 1), i === 6 ? 13.5 : 12.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(X[i], Y[i] + 12, G122_LESSONS[i] + ' ln', 10.5, i === 6 ? c122.amber : c122.mid, 'middle', '700'))
    // within-chapter (self) edges as corner count chips on the rim
    const self = G122_M[i][i]
    if (self > 0) {
      // E-side chip (outside the label zone — the rim chips collided with the
      // 'chN'/'N ln' labels on small nodes; the detector caught ch1/ch3/ch5/ch9/ch6)
      parts.push(geo122Badge(X[i] + R[i] + 16, upper(i) ? Y[i] - 6 : Y[i] + 6, '\u00d7' + self, c122.amber))
    }
    // short chapter name: upper band -> below the node (into the braid gap);
    // lower band -> below the node (open space)
    const ny = upper(i) ? Y[i] + R[i] + 32 : Y[i] + R[i] + 24
    parts.push(geo122Txt(X[i], ny, G122_NAMES[i], 10.5, c122.ink, 'middle', '600'))
  }

  /* ---- header + legend -------------------------------------------- */
  parts.push(geo122Txt(380, 18, 'THE THEOREM MAP \u2014 48 LESSONS \u00b7 11 CHAPTERS \u00b7 126 PREREQUISITE EDGES', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, 'computed from the chapter matrix: x = chapter number \u00b7 y = barycenter of the citation network \u00b7 node size \u221d lesson count', 10.5, c122.mid, 'middle'))
  parts.push(geo122Arrow(36, 449, 78, 449, c122.teal, 3.2))
  parts.push(geo122Txt(86, 453, 'cross-chapter dependency \u2014 width and chip = edge count (27 bundles, 67 edges)', 10.5, c122.ink, 'start'))
  parts.push(geo122Badge(512, 449, '\u00d7N', c122.amber))
  parts.push(geo122Txt(526, 453, 'within-chapter edges (56)', 10.5, c122.ink, 'start'))
  parts.push(geo122Arrow(36, 470, 78, 470, c122.orange, 3.6))
  parts.push(geo122Txt(86, 474, 'the landmark arcs \u2014 ch10\u2192ch9 \u00d74 (solids on areas) \u00b7 ch11\u2192ch1 \u00d73 and ch11\u2192ch2 \u00d74 (the postulate story comes home)', 10.5, c122.ink, 'start'))
  parts.push(geo122Txt(36, 495, 'ch7 (amber disc) is the engine room \u2014 8 lessons, 83,349 words \u00b7 nothing cites ch11 \u00b7 + 3 cross-book edges leave the map (Figure B6)', 10.5, c122.mid, 'start'))
  parts.push(geo122Txt(36, 511, '126 = 56 + 67 + 3, every position and weight computed from the matrix \u2014 the map is the book viewed from above', 10.5, c122.mid, 'start'))
  return geo122Svg(760, 520, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the Euclid precedent: Book I as a dependency       */
/* ladder. 23 definitions / 5 postulates / 5 common notions feed a     */
/* 48-step staircase (step height ∝ proposition number, so the         */
/* ladder literally rises to I.47–I.48); milestones at I.4, I.8,       */
/* I.29 (the fifth postulate's first use) and I.32 (the angle sum);    */
/* the capstone pair boxed in amber.                                   */
/* ------------------------------------------------------------------ */
const geo122B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo122Txt(380, 18, 'THE EUCLID PRECEDENT \u2014 BOOK I AS A DEPENDENCY LADDER', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, '23 definitions + 5 postulates + 5 common notions feed 48 propositions \u2014 the ladder rises to the Pythagoras pair', 10.5, c122.mid, 'middle'))
  const boxes: Array<[string, string, number]> = [
    ['23 DEFINITIONS', 'points, lines, circles, angles', 62],
    ['5 POSTULATES', 'the rules of the game', 116],
    ['5 COMMON NOTIONS', 'the shared logic', 170],
  ]
  for (const [head, sub, y] of boxes) {
    parts.push(geo122Rect(28, y, 132, 40, c122.panel, 0.9, c122.mid, 2.2, '', 6))
    parts.push(geo122Txt(94, y + 17, head, 11.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(94, y + 32, sub, 10.5, c122.mid, 'middle'))
  }
  parts.push(geo122Arrow(162, 82, 206, 316, c122.teal, 2.2))
  parts.push(geo122Arrow(162, 136, 210, 322, c122.teal, 2.2))
  parts.push(geo122Arrow(162, 190, 214, 327, c122.teal, 2.2))
  for (let i = 1; i <= 48; i++) {
    const x = 214 + (i - 1) * 10.2
    const h = i * 4.5
    const top = i >= 47
    parts.push(geo122Rect(x, 330 - h, 8.6, h, top ? c122.panel2 : c122.panel, 0.95, top ? c122.amber : c122.mid, top ? 2.4 : 1.3))
  }
  parts.push(geo122Line(206, 331.5, 706, 331.5, c122.ink, 2.4))
  parts.push(geo122Txt(210, 348, 'I.1', 10.5, c122.ink, 'start', '700'))
  parts.push(geo122Txt(700, 348, 'I.48', 10.5, c122.ink, 'end', '700'))
  // milestones (tick + label above the step)
  const milestone = (i: number, label: string, anchor: 'start' | 'end' | 'middle', ly: number): void => {
    const cx = 214 + (i - 1) * 10.2 + 4.3
    const topY = 330 - i * 4.5
    parts.push(geo122Line(cx, topY - 2, cx, topY - 9, c122.amber, 2))
    parts.push(geo122Txt(cx, ly, label, 10.5, c122.amber, anchor, '700'))
  }
  milestone(4, 'I.4 \u00b7 SAS', 'middle', 292)
  milestone(8, 'I.8 \u00b7 SSS', 'middle', 274)
  milestone(29, 'I.29 \u2014 the fifth postulate\u2019s first use', 'end', 188)
  milestone(32, 'I.32 \u00b7 the angle sum', 'start', 172)
  // capstone
  parts.push(geo122Rect(596, 52, 146, 46, c122.panel2, 0.95, c122.amber, 2.6, '', 8))
  parts.push(geo122Txt(669, 72, 'I.47 \u00b7 I.48', 15, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(669, 90, 'the Pythagoras pair \u2014 the top', 10.5, c122.amber, 'middle', '700'))
  parts.push(geo122Arrow(697.7, 112, 697.7, 100, c122.amber, 2.4))
  parts.push(geo122Txt(380, 372, 'each proposition is proved only from the definitions, postulates, common notions and EARLIER propositions \u2014 the ordering is a topological sort', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 390, '23 + 5 + 5 + 48 = 81 entries \u00b7 the Elements ships 48 propositions in Book I, this book ships 48 lessons \u2014 one ladder, one rung count', 10.5, c122.mid, 'middle'))
  parts.push(geo122Txt(380, 408, 'the map idea is Euclid\u2019s own architecture \u2014 Joyce\u2019s online edition walks the dependencies proposition by proposition', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the congruence + similarity spine close-up: four   */
/* chapter columns with lesson rows, lesson-level citation counts as   */
/* chips (in-degree), the within-chapter counts as amber corner chips  */
/* on the headers, and the bundled matrix corridors as thick arrows.   */
/* ------------------------------------------------------------------ */
const geo122B3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo122Txt(380, 18, 'THE CONGRUENCE + SIMILARITY SPINES, CLOSE UP \u2014 THE LOAD-BEARING LESSONS', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, 'chips = incoming citations (in-degree) at lesson level \u00b7 amber rows = the two hubs \u00b7 corner chips = within-chapter edges', 10.5, c122.mid, 'middle'))
  const cols: Array<{ x: number; head: string; sub: string; self: number; rows: Array<[string, number]> }> = [
    { x: 24, head: 'ch1 \u00b7 Foundations', sub: '4 lessons \u00b7 35,791 words', self: 6, rows: [
      ['1.1 Undefined Words', 5], ['1.2 Five Postulates', 5], ['1.3 Axioms & Proof', 4], ['1.4 Incidence', 4],
    ] },
    { x: 204, head: 'ch2 \u00b7 Angles', sub: '4 lessons \u00b7 38,983 words', self: 6, rows: [
      ['2.1 Angles', 3], ['2.2 Fifth Postulate', 5], ['2.3 Transversal', 1], ['2.4 Angle Sum', 2],
    ] },
    { x: 384, head: 'ch3 \u00b7 Triangles', sub: '6 lessons \u00b7 63,039 words', self: 10, rows: [
      ['3.1 Congruence Idea', 5], ['3.2 Congruence Crit.', 12], ['3.3 Isosceles', 2], ['3.4 Inequalities', 2], ['3.5 Ceva & Menelaus', 1], ['3.6 Stewart', 0],
    ] },
    { x: 564, head: 'ch4 \u00b7 Similarity', sub: '4 lessons \u00b7 44,193 words', self: 6, rows: [
      ['4.1 Similar Figures', 6], ['4.2 Thales (BPT)', 4], ['4.3 Similarity Crit.', 2], ['4.4 Pythagoras', 10],
    ] },
  ]
  const W = 150
  for (const col of cols) {
    parts.push(geo122Rect(col.x, 46, W, 36, c122.sep, 0.7, c122.mid, 2.4, '', 6))
    parts.push(geo122Txt(col.x + W / 2, 61, col.head, 11.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(col.x + W / 2, 76, col.sub, 10.5, c122.mid, 'middle'))
    parts.push(geo122Badge(col.x + W - 12, 50, '\u00d7' + col.self, c122.amber))
    col.rows.forEach((row, k) => {
      const y = 94 + k * 30
      const hub = row[1] >= 10
      parts.push(geo122Rect(col.x, y, W, 26, hub ? c122.panel2 : c122.panel, 0.85, hub ? c122.amber : c122.mid, hub ? 2.4 : 1.6, '', 5))
      parts.push(geo122Txt(col.x + 10, y + 17, row[0], 10.5, c122.ink, 'start', hub ? '700' : '600'))
      parts.push(geo122Badge(col.x + W - 15, y + 13, '\u00d7' + row[1], hub ? c122.amber : c122.teal))
    })
  }
  const gap = (a: number, b: number, w: number): void => {
    const x1 = a + W + 3, x2 = b - 3, mid = (x1 + x2) / 2
    parts.push(geo122Arrow(x1, 139, x2, 139, c122.teal, 1.6 + w * 0.55))
    parts.push(geo122Badge(mid, 123, '\u00d7' + w, c122.teal))
  }
  gap(24, 204, 4)
  gap(204, 384, 1)
  gap(384, 564, 4)
  parts.push(geo122Txt(380, 296, 'the corridors: ch2\u2192ch1 \u00d74 \u2014 all four ch2 lessons cite 1.4 Incidence \u00b7 ch3\u2192ch2 \u00d71 \u2014 3.1 cites 2.4 Angle Sum \u00b7 ch4\u2192ch3 \u00d74 \u2014 4.1, 4.2 and 4.3 all cite 3.2', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 314, '3.2 The Congruence Criteria: SAS, ASA, AAS, SSS, RHS \u2014 12 incoming edges, 9.8% of the 123 in-book edges: the most-cited lesson in the book', 10.5, c122.amber, 'middle', '700'))
  parts.push(geo122Txt(380, 332, '4.4 Pythagoras Proved: the Theorem Earned \u2014 10 incoming edges from five chapters \u00b7 4.1 Similar Figures (6) is the doorway between the two hubs', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 348, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the circle engine: ch7 with its complete edge      */
/* census. Four feeder boxes (ch3 ×1, ch4 ×4, ch5 ×1, ch6 ×3) on the   */
/* left, the ch7 ring with its 8 lesson chips (in-degrees) and the     */
/* ×7 self chip on the rim, two outflow boxes (ch8 ×3, ch9 ×1) on the  */
/* right: 16 declared + 4 outgoing = 20 edges touching ch7.            */
/* ------------------------------------------------------------------ */
const geo122B4 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo122Txt(380, 18, 'THE CIRCLE ENGINE \u2014 CH7 AND ITS SIXTEEN DECLARED EDGES', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, 'the densest cluster on the map \u00b7 8 lessons \u00b7 83,349 words \u00b7 16.5% of the book\u2019s words', 10.5, c122.mid, 'middle'))
  const feeders: Array<[string, string, number]> = [
    ['ch3 \u00b7 Triangles', '\u00d71 \u2014 3.5 Ceva & Menelaus \u2192 7.8', 72],
    ['ch4 \u00b7 Similarity', '\u00d74 \u2014 4.4 \u00d73 (7.1, 7.3, 7.5) \u00b7 4.1 \u2192 7.6', 144],
    ['ch5 \u00b7 Transforms', '\u00d71 \u2014 5.4 Dilations \u2192 7.7', 216],
    ['ch6 \u00b7 Polygons', '\u00d73 \u2014 6.3 \u00d72 (7.1, 7.2) \u00b7 6.1 \u2192 7.4', 288],
  ]
  const CX = 390, CY = 215, CR = 100
  const ringPt = (deg: number, rad: number): [number, number] => {
    const a = (deg * Math.PI) / 180
    return [CX + rad * Math.cos(a), CY + rad * Math.sin(a)]
  }
  for (const [head, sub, y] of feeders) {
    parts.push(geo122Rect(28, y, 146, 48, c122.panel, 0.9, c122.mid, 2.2, '', 6))
    parts.push(geo122Txt(101, y + 19, head, 11.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(101, y + 36, sub, 10.5, c122.mid, 'middle'))
  }
  // arrows feeders -> ring (count chips mid-way)
  const feedArrow = (y: number, deg: number, w: number): void => {
    const [ex, ey] = ringPt(deg, CR + 2)
    parts.push(geo122Arrow(176, y + 24, ex, ey, c122.teal, 1.4 + w * 0.55))
    parts.push(geo122Badge((176 + ex) / 2, (y + 24 + ey) / 2 - 13, '\u00d7' + w, c122.teal))
  }
  feedArrow(72, 200, 1)
  feedArrow(144, 185, 4)
  feedArrow(216, 170, 1)
  feedArrow(288, 155, 3)
  // the ring
  parts.push(geo122Circ(CX, CY, CR, c122.mid, 3))
  parts.push(geo122Circ(CX, CY, CR - 26, c122.faint, 1.2, '4 4'))
  parts.push(geo122Txt(CX, 196, 'ch7', 17, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(CX, 214, 'THE CIRCLE', 11.5, c122.mid, 'middle', '700'))
  parts.push(geo122Txt(CX, 230, '8 lessons', 10.5, c122.mid, 'middle'))
  parts.push(geo122Txt(CX, 242, '83,349 words', 10.5, c122.mid, 'middle'))
  parts.push(geo122Badge(CX, CY - CR, '\u00d77', c122.amber))
  parts.push(geo122Txt(CX, CY - CR - 26, 'within-chapter', 10.5, c122.amber, 'middle', '700'))
  // the 8 lesson chips on the inner ring (in-degree counts)
  const ringLessons: Array<[string, number]> = [
    ['7.1 \u00b73', 270], ['7.2 \u00b74', 315], ['7.3 \u00b73', 0], ['7.4 \u00b71', 45],
    ['7.5 \u00b70', 90], ['7.6 \u00b70', 135], ['7.7 \u00b70', 180], ['7.8 \u00b70', 225],
  ]
  for (const [lab, deg] of ringLessons) {
    const [x, y] = ringPt(deg, 62)
    const hub = lab.includes('\u00d74')
    parts.push(geo122Rect(x - 25, y - 11, 50, 22, hub ? c122.panel2 : c122.panel, 0.95, hub ? c122.amber : c122.mid, hub ? 2.2 : 1.6, '', 5))
    parts.push(geo122Txt(x, y + 4, lab, 10.5, c122.ink, 'middle', hub ? '700' : '600'))
  }
  // outflow boxes
  const outs: Array<[string, string, number]> = [
    ['ch8 \u00b7 Constructions', '\u00d73 \u2014 8.3 \u2190 7.3 \u00b7 8.4 \u2190 7.2, 7.1', 118],
    ['ch9 \u00b7 Areas', '\u00d71 \u2014 9.3 \u2190 7.2', 240],
  ]
  for (const [head, sub, y] of outs) {
    parts.push(geo122Rect(586, y, 146, 48, c122.panel, 0.9, c122.mid, 2.2, '', 6))
    parts.push(geo122Txt(659, y + 19, head, 11.5, c122.ink, 'middle', '700'))
    parts.push(geo122Txt(659, y + 36, sub, 10.5, c122.mid, 'middle'))
  }
  const outArrow = (y: number, deg: number, w: number): void => {
    const [sx, sy] = ringPt(deg, CR + 2)
    parts.push(geo122Arrow(sx, sy, 584, y + 24, c122.teal, 1.4 + w * 0.55))
    parts.push(geo122Badge((sx + 584) / 2, (sy + y + 24) / 2 - 13, '\u00d7' + w, c122.teal))
  }
  outArrow(118, 345, 3)
  outArrow(240, 25, 1)
  parts.push(geo122Txt(380, 372, '16 declared edges: 7 within-chapter + 4 from ch4 + 3 from ch6 + 1 from ch3 + 1 from ch5 \u2014 every ch7 lesson cites exactly 2', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 390, '4 outgoing: ch8 \u00d73 (8.3, 8.4 \u00d72) and ch9 \u00d71 (9.3) \u2014 twenty edges touch ch7, more than any other chapter', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 408, 'ring chips = lesson in-degrees \u00b7 7.2 Angles in a Circle is the hub (\u00d74) \u00b7 7.5\u20137.8 sit at \u00d70 \u2014 the specialist frontier', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 424, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the synthesis census: per-chapter words as         */
/* horizontal bars, code-scaled to the ch7 maximum (83,349 -> 445 px), */
/* ch7 highlighted in amber as the engine room, the mean chapter      */
/* (504,127 / 11 = 45,829.7) as a dashed reference line.               */
/* ------------------------------------------------------------------ */
const geo122B5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const WORDS = [35791, 38983, 63039, 44193, 44238, 29004, 83349, 43296, 27014, 54007, 41213]
  const LN = [4, 4, 6, 4, 4, 3, 8, 4, 3, 5, 3]
  const NAMES = ['Foundations', 'Angles', 'Triangles', 'Similarity', 'Transforms', 'Polygons', 'Circles', 'Constructions', 'Areas', 'Solids', 'Postulates']
  const MAXW = 83349, X0 = 232, BW = 445
  const scale = (w: number): number => (w / MAXW) * BW
  const mean = 504127 / 11
  parts.push(geo122Txt(380, 18, 'THE SYNTHESIS CENSUS \u2014 WORDS PER CHAPTER (11 CHAPTERS, 504,127 WORDS)', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, 'bar length code-scaled to the ch7 maximum \u00b7 dashed line = the mean chapter at 45,830 words', 10.5, c122.mid, 'middle'))
  // mean reference line
  const mx = X0 + scale(mean)
  parts.push(geo122Line(mx, 50, mx, 396, c122.red, 1.6, '6 5'))
  parts.push(geo122Txt(mx + 5, 46, 'mean 45,830', 10.5, c122.red, 'start', '700'))
  for (let i = 0; i < 11; i++) {
    const y = 62 + i * 31
    const w = scale(WORDS[i])
    const engine = i === 6
    parts.push(geo122Rect(X0, y, w, 20, engine ? c122.panel2 : c122.panel, 0.95, engine ? c122.amber : c122.teal, engine ? 2.4 : 1.8, '', 4))
    parts.push(geo122Txt(X0 - 10, y + 15, 'ch' + (i + 1) + ' ' + NAMES[i] + ' \u00b7 ' + LN[i] + ' ln', 10.5, c122.ink, 'end', '600'))
    parts.push(geo122Txt(X0 + w + 26, y + 14, WORDS[i].toLocaleString('en-US'), 10.5, engine ? c122.amber : c122.teal, 'start', '700'))
    if (engine) {
      parts.push(geo122Txt(X0 + w - 8, y + 15, 'THE ENGINE ROOM \u2014 16.5% of the book\u2019s words', 10.5, c122.amber, 'end', '700'))
    }
  }
  parts.push(geo122Line(X0, 50, X0, 396, c122.ink, 2))
  parts.push(geo122Txt(380, 416, 'every chapter ships exactly 15 exercises and 5 quiz items per lesson \u2014 720 = 48 \u00d7 15 and 240 = 48 \u00d7 5, the house law of Equation (12.7)', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 434, 'only ch3 (63,039) and ch7 (83,349) break the 54,000-word line \u2014 the two chapters where proof-craft is taught for its own sake', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the three cross-book edges: 5.1 -> FM + AL,        */
/* 6.3 -> FM. The geometry book panel on the left, the two island      */
/* books on the right, dashed orange ferries between them.             */
/* ------------------------------------------------------------------ */
const geo122B6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo122Txt(380, 18, 'THE THREE EDGES THAT LEAVE THE BOOK \u2014 NO BOOK IS AN ISLAND', 13, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(380, 35, '126 = 123 in-book + 3 cross-book \u2014 the only declared prerequisites whose ids live outside the geometry book', 10.5, c122.mid, 'middle'))
  // the geometry book panel
  parts.push(geo122Rect(36, 62, 306, 268, c122.panel, 0.55, c122.mid, 2.8, '', 12))
  parts.push(geo122Txt(189, 88, 'THE GEOMETRY BOOK', 12.5, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(189, 106, '48 lessons \u00b7 11 chapters \u00b7 123 in-book edges', 10.5, c122.mid, 'middle'))
  // lesson chips inside the book
  parts.push(geo122Rect(56, 138, 266, 44, c122.white, 0.9, c122.teal, 2, '', 6))
  parts.push(geo122Txt(189, 156, '5.1 The Rigid Motions:', 11, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(189, 172, 'Slides, Flips and Turns', 10.5, c122.ink, 'middle'))
  parts.push(geo122Rect(56, 232, 266, 44, c122.white, 0.9, c122.teal, 2, '', 6))
  parts.push(geo122Txt(189, 250, '6.3 Polygons: Vertex, Side,', 11, c122.ink, 'middle', '700'))
  parts.push(geo122Txt(189, 266, 'Angle Sums, Convexity', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(189, 306, 'the citing lessons live in ch5 and ch6', 10.5, c122.mid, 'middle'))
  // the islands
  parts.push(geo122Rect(474, 68, 252, 138, c122.sep, 0.7, c122.amber, 2.4, '', 10))
  parts.push(geo122Txt(600, 90, 'FOUNDATION MATHEMATICS', 11.5, c122.ink, 'middle', '700'))
  parts.push(geo122Rect(488, 104, 224, 30, c122.white, 0.9, c122.amber, 1.8, '', 5))
  parts.push(geo122Txt(600, 123, 'fm-angles-and-their-measurement', 10.5, c122.ink, 'middle'))
  parts.push(geo122Rect(488, 144, 224, 30, c122.white, 0.9, c122.amber, 1.8, '', 5))
  parts.push(geo122Txt(600, 163, 'fm-triangles-and-the-angle-sum', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(600, 192, 'cited by 5.1 and by 6.3', 10.5, c122.amber, 'middle'))
  parts.push(geo122Rect(474, 236, 252, 94, c122.sep, 0.7, c122.orange, 2.4, '', 10))
  parts.push(geo122Txt(600, 258, 'ELEMENTARY ALGEBRA', 11.5, c122.ink, 'middle', '700'))
  parts.push(geo122Rect(488, 272, 224, 30, c122.white, 0.9, c122.orange, 1.8, '', 5))
  parts.push(geo122Txt(600, 291, 'al-the-coordinate-plane-and-linear-graphs', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(600, 320, 'cited by 5.1', 10.5, c122.orange, 'middle'))
  // the three ferries (dashed orange arrows)
  parts.push(geo122Arrow(324, 160, 472, 119, c122.orange, 2.4, '7 6'))
  parts.push(geo122Arrow(324, 176, 472, 287, c122.orange, 2.4, '7 6'))
  parts.push(geo122Arrow(324, 254, 472, 159, c122.orange, 2.4, '7 6'))
  parts.push(geo122Badge(398, 120, '\u00d71', c122.orange))
  parts.push(geo122Badge(398, 247, '\u00d71', c122.orange))
  parts.push(geo122Badge(398, 190, '\u00d71', c122.orange))
  parts.push(geo122Txt(380, 356, 'the ferries: 5.1 \u2192 fm-angles-and-their-measurement \u00b7 5.1 \u2192 al-the-coordinate-plane-and-linear-graphs \u00b7 6.3 \u2192 fm-triangles-and-the-angle-sum', 10.5, c122.ink, 'middle'))
  parts.push(geo122Txt(380, 374, 'the map\u2019s honesty: a dependency graph that pretends its island is the world has lied by omission', 10.5, c122.mid, 'middle'))
  return geo122Svg(760, 388, title, desc, parts)
}

/* ------------------------------------------------------------------ */
export const lessonGeo122: Lesson = {
  id: 'geo-the-book-in-one-page-the-theorem-map',
  number: '12.2',
  title: 'The Book in One Page: the Theorem Map',
  concepts: ['theorem map', 'dependency graph', 'postulate-to-volume arc', 'the congruence spine', 'the circle engine', 'the synthesis census', 'Euclid Book I as precedent'],
  objectives: [
    'Read the theorem map as a drawn object: eleven chapter nodes sized by lesson count, bundled prerequisite arrows weighted by citation count, corner chips for within-chapter wiring \u2014 every position computed from the chapter matrix, nothing sketched by hand',
    'Trace the Euclid precedent: Book I\u2019s 23 definitions, 5 postulates and 5 common notions feeding 48 propositions, with the Pythagoras pair I.47\u2013I.48 at the top of the dependency ladder \u2014 the map idea is Euclid\u2019s own architecture',
    'Walk the book\u2019s eight spines on the map \u2014 congruence, similarity, the transformation bypass, the quadrilateral branch, the circle engine, the construction discipline, the area layer, the postulate epilogue \u2014 naming each spine\u2019s load-bearing lessons by their own titles',
    'Read the synthesis census as a teaching instrument: 48 lessons, 11 complete chapters, 504,127 words, 523 terms, 259 formula cards, 240 quiz items, 720 exercises and 126 prerequisite edges \u2014 and say what each count teaches about the book\u2019s shape',
    'Split the 126 edges exactly \u2014 56 within-chapter + 67 cross-chapter + 3 cross-book \u2014 by deriving the split from the matrix diagonal and off-diagonal sums rather than memorizing it',
    'Use the map diagnostically: locate a stuck problem\u2019s chapter, walk its prerequisites backwards through the transitive closure, and assemble the minimal revision set \u2014 the protocol that turns a drawing into a study instrument',
  ],
  prerequisites: [
    'geo-euclids-five-postulates-the-rules-of-the-game',
    'geo-axioms-theorems-and-the-shape-of-a-proof',
    'geo-equivalent-forms-of-the-parallel-postulate',
  ],
  sources: ['geo-ch12-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — one page, one drawing, the whole book              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One page, one drawing, the whole book' },
    {
      kind: 'para',
      text: 'Every lesson in this book ends the same way: it files its debts. Before a single paragraph is written, the lesson declares its prerequisites \u2014 the earlier lessons a reader must already command \u2014 and the library records every declaration. Forty-eight lessons have now shipped across eleven complete chapters, and their declarations add up to one hundred and twenty-six prerequisite edges. This lesson draws all of them at once. The result is the theorem map: the whole book on one page, every lesson a node, every prerequisite declaration an arrow, every chapter a bundle of nodes compressed into one disc. Read it left to right and you see the book\u2019s arc \u2014 postulates at the left edge, volumes at the right. Read it right to left and you see the book\u2019s debts \u2014 every arrow a later lesson paying an earlier one back. The map is not an illustration of the book; it IS the book, viewed from above.',
    },
    {
      kind: 'para',
      text: 'The map is computed, not sketched. A census script re-reads the eleven shipped chapter exports and recomputes, lesson by lesson and block by block, every count this lesson quotes: 48 lessons, 11 complete chapters, 504,127 words, 523 terms, 259 formula cards, 240 quiz items, 720 exercise questions, and the 126 prerequisite edges \u2014 56 of them staying within a chapter, 67 crossing between chapters, and 3 leaving the book entirely. The same pass assembles the chapter prerequisite matrix, an eleven-by-eleven table whose row-r, column-c entry counts the edges from chapter r\u2019s lessons back into chapter c\u2019s lessons. Figure B1 draws the map straight from that matrix: node positions from a barycenter pass over the citation network, node size from the lesson count, arrow width and count-chip from the matrix entry. Nothing in the figure was placed by taste; if the book changed tomorrow, the map would change with it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The theorem map, defined',
      text: 'Take the book\u2019s 48 lessons as nodes and the prerequisite declarations as directed edges, each edge pointing FROM the prerequisite TO the lesson that needs it. Bundled by chapter, the graph has eleven nodes and three kinds of edge: WITHIN-CHAPTER edges, a lesson citing a sibling in the same chapter \u2014 56 of them, drawn as amber corner chips; CROSS-CHAPTER edges, a lesson citing an earlier chapter \u2014 67 of them, drawn as weighted teal arrows; and CROSS-BOOK edges, a lesson citing another book in the library entirely \u2014 3 of them, drawn in Figure B6. The bundled graph is a directed ACYCLIC graph: no lesson ever cites a later lesson, so no arrow can run backwards \u2014 the DAG property this lesson proves in Section 2 and that Euclid pioneered twenty-three centuries ago.',
    },
    {
      kind: 'figure',
      caption: 'The theorem map: the book\u2019s 126 prerequisite edges as one drawing, computed from the chapter prerequisite matrix. Eleven chapter discs sit at x-positions given by chapter number, their heights settled by a barycenter pass over the citation network \u2014 which is why the map braids into two bands. Disc area is proportional to lesson count (ch7, the amber engine room, is largest at 8 lessons); arrow width and the small chips encode the matrix entries (ch2\u2192ch1 \u00d74, ch4\u2192ch3 \u00d74, ch10\u2192ch9 \u00d74); amber corner chips carry the within-chapter counts (ch3\u2019s \u00d710 is the deepest self-wiring in the book). The orange arcs are the landmarks: ch10\u2192ch9, the heaviest single feed, and ch11\u2019s reach-backs to ch1 \u00d73 and ch2 \u00d74 \u2014 the postulate story coming home. Nothing cites ch11: it is the terminal chapter.',
      svg: geo122B1(
        'The theorem map: an eleven-node layered DAG of the geometry book\u2019s 126 prerequisite edges, computed from the chapter prerequisite matrix',
        'Eleven discs labelled ch1 to ch11 braid into two bands, sized by lesson count, with teal arrows whose width and count chips encode cross-chapter dependency counts, amber corner chips for within-chapter edges, and orange landmark arcs: ch10 to ch9 times four, ch11 to ch1 times three, ch11 to ch2 times four, plus reach-back arcs from ch8 and ch9 to ch1 routed over the top and under the bottom. Chapter 7 is highlighted as the engine room and chapter 11 marked as the terminal chapter that nothing cites.',
      ),
    },
    {
      kind: 'equation',
      latex: '126 \\;=\\; \\underbrace{56}_{\\text{within-chapter}} \\;+\\; \\underbrace{67}_{\\text{cross-chapter}} \\;+\\; \\underbrace{3}_{\\text{cross-book}} \\tag{12.5}',
      note: 'The edge census identity. The diagonal of the chapter matrix sums to 56 (the within-chapter edges), the off-diagonal in-book entries to 67, and three edges leave the book: 5.1 The Rigid Motions cites Foundation Mathematics\u2019 fm-angles-and-their-measurement and Elementary Algebra\u2019s al-the-coordinate-plane-and-linear-graphs, and 6.3 Polygons cites Foundation Mathematics\u2019 fm-triangles-and-the-angle-sum. The derivation section rebuilds this split from the matrix itself.',
    },
    {
      kind: 'para',
      text: 'Learn to read the figure before walking it. The eleven discs sit left to right in chapter order \u2014 foundations at the left edge, the postulate epilogue at the right \u2014 and their heights come from letting each chapter drift toward the chapters it converses with, which is why the map braids into two bands rather than a line. A disc\u2019s area is proportional to its chapter\u2019s lesson count: chapter 7\u2019s amber disc, the eight-lesson circle engine, is the largest object on the page. Arrow thickness and the count-chips encode weight \u2014 chapter 3\u2019s lessons declare ten edges that stay inside chapter 3, the deepest self-wiring in the book, while the heaviest single feed into any chapter is the solids chapter leaning on the areas chapter four separate times. Two long arcs sweep over the top and two under the bottom: the reach-backs, lessons far to the right citing lessons at the very left. And one disc stands alone at the right edge with an empty rim: nothing in chapters 1 through 10 cites a chapter 11 lesson. The postulate story is a destination, not a station.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the Euclid precedent — Book I as a dependency ladder          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The precedent: Euclid drew it first' },
    {
      kind: 'para',
      text: 'The idea is older than paper. Euclid\u2019s Elements, compiled around 300 BC, opens Book I with 23 definitions \u2014 point, line, circle, right angle and their kin \u2014 then 5 postulates, then 5 common notions, and then runs 48 propositions in an order that IS a dependency graph: each proposition is proved only from the definitions, the postulates, the common notions and the propositions that came before it. Proposition I.1 builds an equilateral triangle with two circles, the third postulate doing the work; the angle-sum theorem I.32 stands on the parallel machinery of I.29 through I.31; and at the very top of the ladder sits the pair every schoolchild can quote \u2014 I.47, the Pythagorean theorem, and I.48, its converse \u2014 the deepest results in the book with the longest dependency towers beneath them. Euclid\u2019s ordering is a topological sort of his own dependency graph: the book\u2019s sequence is the map, walked. Figure B2 draws the ladder.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Euclid\u2019s architecture, walked online',
      text: 'Our source for this section is David E. Joyce\u2019s online edition of the Elements at Clark University, whose proposition pages list exactly which earlier entries each proof uses \u2014 so the whole of Book I can be read as one drawn map, with I.47\u2013I.48 at the top of the dependency graph. The modern echo is the concept-map tradition in mathematics education, studied for this run under the Boxer and Clutter reference in our source log: nodes for concepts, arrows for the dependencies that carry them, the learner\u2019s task precisely the task of this lesson \u2014 to see the structure from above. One coincidence we decline to over-read but happily report: the Elements ships 48 propositions in Book I, and this book ships 48 lessons. Euclid\u2019s ladder and ours have the same rung count.',
    },
    {
      kind: 'figure',
      caption: 'The Euclid precedent: Book I of the Elements as a dependency ladder. The 23 definitions, 5 postulates and 5 common notions (left, the foundation boxes) feed a staircase of 48 propositions, each proved only from what precedes it. The milestones mark the rungs this book has already visited: I.4 (SAS) and I.8 (SSS) are the congruence criteria of Lesson 3.2; I.29 is where the fifth postulate does its first day\u2019s work (the subject of Lesson 11.1); I.32 is the angle sum (Lesson 2.4). The capstone is the Pythagoras pair I.47\u2013I.48 \u2014 the top of Book I\u2019s dependency graph, the longest towers of prerequisites in Euclid\u2019s book, exactly as 4.4 Pythagoras Proved stands on the deepest chains in ours.',
      svg: geo122B2(
        'The Euclid precedent: Book I of the Elements as a dependency ladder rising to the Pythagoras pair',
        'Three foundation boxes on the left (23 definitions, 5 postulates, 5 common notions) send arrows into a staircase of 48 rising teal steps representing the propositions of Book I, with milestone flags at I.4, I.8, I.29 and I.32 and an amber capstone box at the top right holding I.47 and I.48, the Pythagoras pair, with a note that each proposition is proved only from earlier entries.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Theorem \u2014 the forward-flow law (the map is a DAG)',
      text: 'Every prerequisite declaration in this book points at a lesson that comes EARLIER in the book\u2019s order; consequently the lesson graph, and the chapter map of Figure B1, is a directed acyclic graph. Proof: suppose a directed cycle of lessons existed, each citing the next. Take the lesson of that cycle which comes earliest in the book\u2019s order; its prerequisite inside the cycle must come later \u2014 contradicting the law that declarations point only backwards. Hence no cycle, and the map can be drawn with every cross-chapter arrow flowing left to right, postulates at the left edge, volumes at the right \u2014 exactly the layout Figure B1 computes. The same law holds in Euclid: no proposition of Book I cites a later proposition, which is why his ladder climbs but never loops.',
    },
    {
      kind: 'equation',
      latex: '23 + 5 + 5 + 48 = 81 \\tag{12.6}',
      note: 'The Euclid Book I census: 23 definitions, 5 postulates, 5 common notions and 48 propositions \u2014 81 entries, one dependency graph. The Pythagoras pair I.47\u2013I.48 sits at its top; this book\u2019s counterpart census (Section 4) reads 48 lessons, 523 terms, 259 formula cards, 240 quiz items, 720 exercises and 126 prerequisite edges across 11 chapters.',
    },
    {
      kind: 'para',
      text: 'Why the precedent matters to a geometry student: because it licenses the reading habit this lesson teaches. A theorem you cannot yet prove is not a hole in your knowledge \u2014 it is a TOWER you have not yet built, and the map tells you exactly which storeys are missing. When Euclid wants I.47, he does not wish for talent; he walks down the ladder and collects I.4, I.8, the area propositions, the parallel machinery \u2014 each one already banked. The Elements is twenty-three centuries of evidence that mathematics is learnable in exactly one direction: along the arrows. Our book simply makes the arrows visible. The next sections walk them.',
    },

    /* -------------------------------------------------------------- */
    /* 3. walking the map — spine by spine                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Walking the map: the book\u2019s eight spines' },
    {
      kind: 'para',
      text: 'Seen from above, the book is not a single chain but a braid of corridors \u2014 eight of them, each with its own character and its own load-bearing lessons. We walk them in the order the map draws them: the congruence spine and the similarity spine down the middle (the oldest and deepest corridors), then the transformation bypass and the quadrilateral branch, the circle engine, the construction discipline, the area layer, and finally the postulate epilogue \u2014 the corridor that sweeps back to the book\u2019s first pages. Each spine is named by OUR lesson titles, because the map\u2019s nodes are lessons, not abstractions; the counts quoted are the matrix entries and the lesson-level citation counts the census computes.',
    },
    { kind: 'heading', text: 'The congruence spine: ch1 \u2192 ch2 \u2192 ch3' },
    {
      kind: 'para',
      text: 'The oldest corridor starts at the left edge. Chapter 1, Points, Lines and Planes: the Axiomatic Idea, ships four lessons \u2014 The Undefined Words and the Defined Ones; Euclid\u2019s Five Postulates: the Rules of the Game; Axioms, Theorems and the Shape of a Proof; Incidence: how Points, Lines and Planes Interlock \u2014 and chapter 2, Angles, Parallel Lines and the Transversal, cites it four times: every one of the four ch2 lessons stands on 1.4 Incidence. Chapter 3, Triangles: Congruence and the Craft of Proof, reaches back into ch2 exactly once \u2014 3.1 Congruence: the Idea of Same Shape and Size cites 2.4 Angle Sum of a Triangle and Its Consequences \u2014 and then turns inward: ten within-chapter edges tie its six lessons into the most self-referential chapter in the book, with 3.2 The Congruence Criteria: SAS, ASA, AAS, SSS, RHS at the centre, cited by four of its five siblings.',
    },
    {
      kind: 'para',
      text: 'That lesson is the single most-cited node on the whole map: twelve incoming edges, roughly one in every ten of the 123 in-book declarations. The census can name its admirers: its own siblings 3.3 Isosceles Triangles, 3.4 Inequalities in a Triangle, 3.5 The Cevian Theorems: Ceva and Menelaus and 3.6 Stewart\u2019s Theorem and the Median Relation; the similarity trio 4.1, 4.2 and 4.3; 5.2 Composing Transformations and the Isometry Idea; the quadrilateral pair 6.1 and 6.2; and the construction pair 8.1 and 8.2. Five chapters send for the congruence criteria \u2014 no other lesson is so widely quoted. If the book has a load-bearing wall, this is it, and Figure B3 draws the corridor it lives in, with every citation count on the record.',
    },
    {
      kind: 'figure',
      caption: 'The congruence and similarity spines, close up: four chapter columns with their lesson rows and lesson-level citation counts (the \u00d7N chips; amber corner chips on the headers are the within-chapter edge counts). The bundled arrows are the matrix corridors \u2014 ch2\u2192ch1 \u00d74 (all four angle lessons cite 1.4 Incidence), ch3\u2192ch2 \u00d71 (3.1 cites 2.4 Angle Sum), ch4\u2192ch3 \u00d74 (4.1, 4.2 and 4.3 all cite 3.2). The two amber rows are the hubs: 3.2 The Congruence Criteria with 12 incoming edges \u2014 the book\u2019s most-cited lesson \u2014 and 4.4 Pythagoras Proved with 10, with 4.1 Similar Figures (6) as the doorway between them.',
      svg: geo122B3(
        'The congruence and similarity spines close up: chapter columns one to four with lesson rows, citation counts and bundled dependency arrows',
        'Four tall columns labelled ch1 Foundations, ch2 Angles, ch3 Triangles and ch4 Similarity, each listing its lessons with citation-count chips; thick teal arrows between the columns carry the counts 4, 1 and 4; amber corner chips on the headers show within-chapter edge counts 6, 6, 10 and 6; the rows for 3.2 The Congruence Criteria and 4.4 Pythagoras Proved are highlighted as the two hub lessons with 12 and 10 incoming edges.',
      ),
    },
    { kind: 'heading', text: 'The similarity spine: ch3 \u2192 ch4' },
    {
      kind: 'para',
      text: 'The second corridor branches off the first. 4.1 Similar Figures: Same Shape at Any Scale opens by citing 3.1 and 3.2 \u2014 congruence re-read as same shape at ANY size \u2014 and the chapter climbs its own six-edge ladder: 4.2 The Basic Proportionality Theorem (Thales) stands on 4.1 and 3.2; 4.3 The Similarity Criteria: AA, SAS, SSS on 4.1, 4.2 and 3.2; and 4.4 Pythagoras Proved: the Theorem Earned on all three, the summit of the spine. The bundles read ch4\u2192ch3 \u00d74 and ch4 self \u00d76 \u2014 every lesson citing its predecessors, a textbook dependency ladder in miniature, the same shape as Euclid\u2019s.',
    },
    {
      kind: 'para',
      text: 'And the summit is the book\u2019s second hub. 4.4 Pythagoras Proved carries ten incoming edges from five different chapters: 5.4 Dilations, Scale Factors and Similarity Re-Read; 7.1 Chords and Arcs, 7.3 Tangents and the Alternate Segment Theorem and 7.5 Power of a Point in the circle engine; 8.2 Bisectors, Perpendiculars and Standard Triangles in the constructions; 9.1 Areas of Rectangles, Parallelograms and Triangles and 9.2 Heron\u2019s Formula, Derived; and 10.1, 10.2 and 10.3 in the solids chapter. Wherever the book needs a distance it sends for Pythagoras \u2014 the metric spine. Read together, the two hubs carry the map\u2019s deepest fact: congruence (12 citations) and the metric (10) are the load-bearing walls, and 4.1 Similar Figures (6 citations) is the doorway between them. Everything to the right of ch4 stands on this pair of walls.',
    },

    { kind: 'heading', text: 'The transformation bypass: ch5' },
    {
      kind: 'para',
      text: 'The third corridor is a bypass, not a ladder. Chapter 5, Transformations and Symmetry: the Rigid-Motion Idea, sends only two arrows back into the main spine \u2014 5.1 The Rigid Motions: Slides, Flips and Turns cites 3.1 Congruence, and 5.2 Composing Transformations and the Isometry Idea cites 3.2 \u2014 and spends five edges wiring its own four lessons. But 5.1 also declares the map\u2019s two strangest prerequisites: fm-angles-and-their-measurement from Foundation Mathematics and al-the-coordinate-plane-and-linear-graphs from Elementary Algebra \u2014 two of the only three edges in the whole book that leave it (6.3 Polygons adds the third, fm-triangles-and-the-angle-sum). The motion picture of geometry needs its angle measurements and its coordinate habit imported from the neighbouring books: no book is an island. The bypass rejoins the main road at 5.4 Dilations, Scale Factors and Similarity Re-Read \u2014 the only lesson in the book that declares six prerequisites (5.1, 5.2, 4.1, 4.2, 4.3 and 4.4), the widest fan on the map, similarity re-read through the lens of scaling.',
    },
    { kind: 'heading', text: 'The quadrilateral branch: ch6' },
    {
      kind: 'para',
      text: 'Chapter 6, Quadrilaterals and Polygons, is a short branch \u2014 three lessons \u2014 but its wiring shows the map\u2019s economy. 6.1 Parallelograms and Their Family Tree cites 3.2 and 5.1; 6.2 The Midpoint Theorem and the Trapezium cites 3.2, 4.2 The Basic Proportionality Theorem (Thales) and 5.3 Line and Rotational Symmetry; 6.3 Polygons: Vertex, Side, Angle Sums, Convexity cites 6.1 and 5.3, plus the Foundation Mathematics triangle lesson across the water. The bundles read ch6\u2192ch3 \u00d72, ch6\u2192ch4 \u00d71, ch6\u2192ch5 \u00d73, one self-edge, one cross-book edge. The branch is a junction, not a dead end: 6.1\u2019s parallelogram facts feed the circle engine\u2019s cyclic quadrilaterals (7.4) and the area chapter (9.1, 9.2); 6.3\u2019s polygon angle sums feed the first circle lessons (7.1, 7.2) and the polygon constructions (8.4). Three lessons, seven edges out, nine edges in \u2014 the map\u2019s compactest hub of passage.',
    },
    { kind: 'heading', text: 'The circle engine: ch7, the densest cluster' },
    {
      kind: 'para',
      text: 'Now the engine room. Chapter 7, The Circle: Chords, Angles and Tangents, is the largest chapter in the book \u2014 eight lessons, 83,349 words, 81 terms, 38 formula cards, 40 quiz items, 120 exercises; 16.5% of the book\u2019s words live here. Its sixteen declared prerequisite edges form the densest bundle on the map: seven within-chapter (7.2 cites 7.1; 7.3 cites 7.2; 7.4 cites 7.2; 7.5 cites 7.3; 7.6 cites 7.4; 7.7 cites 7.3; 7.8 cites 7.1), four from ch4 \u2014 three of them Pythagoras, with 7.1 Chords and Arcs, 7.3 Tangents and the Alternate Segment Theorem and 7.5 Power of a Point all citing 4.4, plus 4.1 into 7.6 Ptolemy\u2019s Theorem \u2014 three from ch6 (6.3 into both 7.1 and 7.2, 6.1 into 7.4), one from ch3 (3.5\u2019s cevians into 7.8 The Nine-Point Circle and Euler\u2019s Line) and one from ch5 (5.4\u2019s dilations into 7.7 Common Tangents and Centres of Similitude). Every ch7 lesson declares exactly two prerequisites: the chapter is dense because it is long, not because any lesson is greedy.',
    },
    {
      kind: 'para',
      text: 'And the engine drives forward: four outgoing cross-chapter edges \u2014 8.3 cites 7.3, 8.4 cites 7.2 and 7.1, and 9.3 cites 7.2 \u2014 so twenty edges touch ch7 in total, more than any other chapter. Inside the ring, the citation census has structure: 7.2 Angles in a Circle: Centre, Circumference, Segment is the chapter\u2019s hub with four incoming edges; 7.1 and 7.3 carry three each; 7.4 carries one; and 7.5 through 7.8 carry none \u2014 the frontier of the chapter, specialist results that end corridors rather than feed them, at least within the shipped eleven chapters. Figure B4 draws the cluster with its whole edge census on the record.',
    },
    {
      kind: 'figure',
      caption: 'The circle engine: ch7 with its complete edge census. The eight lesson chips ride the ring with their in-degrees (7.2 is the hub at \u00d74; 7.5\u20137.8 sit at \u00d70 \u2014 the specialist frontier). Incoming bundles from the left: ch4 \u00d74 (Pythagoras \u00d73, Similar Figures \u00d71), ch6 \u00d73, ch3 \u00d71, ch5 \u00d71; the \u00d77 chip on the rim is the within-chapter wiring; outgoing to the right: ch8 \u00d73 and ch9 \u00d71. Sixteen declared edges + four outgoing = twenty edges touching ch7, the densest cluster in the book \u2014 8 lessons, 83,349 words, 16.5% of the book.',
      svg: geo122B4(
        'The circle engine: chapter 7 as a large ring with its eight lessons, incoming dependency bundles from chapters 3, 4, 5 and 6, and outgoing edges to chapters 8 and 9',
        'A large teal ring labelled ch7 The Circle with eight lesson chips (7.1 to 7.8) riding inside it, each marked with its citation count; four feeder boxes on the left (ch3 Triangles times one, ch4 Similarity times four, ch5 Transforms times one, ch6 Polygons times three) send arrows into the ring; two boxes on the right (ch8 Constructions times three, ch9 Areas times one) receive arrows out; an amber chip on the rim counts the seven within-chapter edges; notes list the sixteen declared edges and the twenty total edges touching the chapter.',
      ),
    },
    { kind: 'heading', text: 'The construction discipline: ch8 reaches back' },
    {
      kind: 'para',
      text: 'The eighth chapter is the discipline chapter \u2014 Ruler-and-Compass Constructions \u2014 and its wiring is the map\u2019s most eloquent gesture. 8.1 The Compass-and-Straightedge Discipline cites 1.1 The Undefined Words and the Defined Ones, 1.2 Euclid\u2019s Five Postulates: the Rules of the Game and 1.3 Axioms, Theorems and the Shape of a Proof \u2014 the ch8\u2192ch1 \u00d73 bundle, a reach across seven chapters to stand on the book\u2019s first principles. The tools return to where the axioms live: a construction is a proof made of lines and circles, and its licence is the postulates themselves. The rest of the chapter wires forward \u2014 8.2 Bisectors, Perpendiculars and Standard Triangles cites 3.2, 3.3 Isosceles Triangles and 4.4; 8.3 Tangents and Similar Figures by Construction cites 7.3, 4.1 and 4.3; 8.4 Inscribed, Circumscribed and the Regular Polygons cites 7.2, 7.1 and 6.3. Sixteen declared edges in all, tying ch7\u2019s sixteen \u2014 and both are beaten only by ch10\u2019s seventeen.',
    },
    { kind: 'heading', text: 'The area layer: ch9 \u2192 ch10, the heaviest arc' },
    {
      kind: 'para',
      text: 'The area layer runs ch9 into ch10. Chapter 9, Areas: Heron\u2019s Formula and the Plane Region, is the leanest chapter in the book \u2014 27,014 words across three lessons \u2014 and its reach-backs are a foundations-and-metric mix: 9.1 Areas of Rectangles, Parallelograms and Triangles cites 1.1, 1.2, 4.4 and 6.1; 9.2 Heron\u2019s Formula, Derived cites 4.4, 6.1 and 9.1; 9.3 Sectors, Segments and Combinations of Figures cites 9.1, 9.2 and 7.2. The bundles read ch9\u2192ch1 \u00d72, ch9\u2192ch4 \u00d72, ch9\u2192ch6 \u00d72, ch9\u2192ch7 \u00d71 and three self-edges \u2014 the lightest wiring of any multi-lesson chapter, because area is a terminal operation: it consumes geometry and produces numbers.',
    },
    {
      kind: 'para',
      text: 'Chapter 10, Surface Areas and Volumes, is the map\u2019s hungriest chapter: seventeen declared edges, the heaviest out-degree in the book. Nine stay inside \u2014 the whole chapter stands on 10.1 Cross-Sections and Solids of Revolution, cited by all four of its siblings \u2014 and the rest reach back \u00d73 into ch4 (10.1, 10.2 and 10.3 all cite 4.4), \u00d71 into ch8 (10.1 cites 8.3\u2019s similar figures by construction), and \u00d74 into ch9: 10.1 cites both 9.1 and 9.3, 10.2 cites 9.1, 10.3 cites 9.3 \u2014 the heaviest single cross-chapter feed on the map, drawn as the fattest amber arrow in Figure B1. The reading is the moral of the whole layer: solids are areas, stacked and revolved. When the volumes chapter needs its formulae, it does not reach for new axioms; it sends for the plane regions it already owns.',
    },
    { kind: 'heading', text: 'The postulate epilogue: ch11 comes home' },
    {
      kind: 'para',
      text: 'The last corridor is the homecoming. Chapter 11, Proof, the Postulates and the Non-Euclidean Door, declares nine edges and not one points forward: 11.1 Equivalent Forms of the Parallel Postulate cites 1.3, 2.2 Parallel Lines and the Fifth Postulate and 2.4 Angle Sum of a Triangle and Its Consequences; 11.2 Hilbert\u2019s Axioms: the Full Rulebook cites 1.2, 1.3 and 2.2; 11.3 The Non-Euclidean Door: when Parallel Lines Misbehave cites 2.2, 10.1 Cross-Sections and Solids of Revolution and 10.5 Relation in Half Angle of Cone and Solid Angle at the Vertex. The bundles read ch11\u2192ch1 \u00d73, ch11\u2192ch2 \u00d74, ch11\u2192ch10 \u00d72 \u2014 with zero self-edges and, uniquely, zero incoming: nothing in chapters 1 through 10 cites a chapter 11 lesson. The postulate story ends the book by walking back to its beginning \u2014 the orange arcs of Figure B1 sweeping over the top and under the bottom of the whole map are this chapter\u2019s arms, reaching home. And the deepest chain in the book ends here too: twenty-four lessons from 1.1 to 11.3, the postulate-to-volume arc in one line (the exercises walk it).',
    },
    {
      kind: 'table',
      caption: 'The eight spines of the map, with their load-bearing lessons named by title and their declared edge bundles (matrix entries).',
      head: ['spine', 'chapters', 'load-bearing lessons (by title)', 'declared edges'],
      rows: [
        ['the congruence spine', 'ch1 \u2192 ch2 \u2192 ch3', 'Incidence (1.4, cited \u00d74); Angle Sum of a Triangle (2.4); The Congruence Criteria (3.2, cited \u00d712 \u2014 the book\u2019s most-cited lesson)', 'ch2\u2192ch1 \u00d74 \u00b7 ch3\u2192ch2 \u00d71 \u00b7 ch3 self \u00d710'],
        ['the similarity spine', 'ch3 \u2192 ch4', 'Similar Figures (4.1, \u00d76); The Basic Proportionality Theorem (4.2, \u00d74); Pythagoras Proved (4.4, \u00d710)', 'ch4\u2192ch3 \u00d74 \u00b7 ch4 self \u00d76'],
        ['the transformation bypass', 'ch5', 'The Rigid Motions (5.1, \u00d74); Dilations, Scale Factors and Similarity Re-Read (5.4 \u2014 the widest fan, 6 declared)', 'ch5\u2192ch3 \u00d72 \u00b7 ch5\u2192ch4 \u00d74 \u00b7 ch5 self \u00d75 \u00b7 2 cross-book'],
        ['the quadrilateral branch', 'ch6', 'Parallelograms and Their Family Tree (6.1, \u00d74); The Midpoint Theorem and the Trapezium (6.2)', 'ch6\u2192ch3 \u00d72 \u00b7 ch6\u2192ch4 \u00d71 \u00b7 ch6\u2192ch5 \u00d73 \u00b7 ch6 self \u00d71 \u00b7 1 cross-book'],
        ['the circle engine', 'ch7', 'Angles in a Circle (7.2, \u00d74); Chords and Arcs (7.1, \u00d73); Tangents and the Alternate Segment Theorem (7.3, \u00d73)', 'from ch3 \u00d71 \u00b7 from ch4 \u00d74 \u00b7 from ch5 \u00d71 \u00b7 from ch6 \u00d73 \u00b7 ch7 self \u00d77 \u00b7 out to ch8 \u00d73, ch9 \u00d71'],
        ['the construction discipline', 'ch8', 'The Compass-and-Straightedge Discipline (8.1) reaching back to 1.1, 1.2, 1.3 \u2014 the tools return to first principles', 'ch8\u2192ch1 \u00d73 \u00b7 ch8\u2192ch3 \u00d73 \u00b7 ch8\u2192ch4 \u00d73 \u00b7 ch8\u2192ch6 \u00d71 \u00b7 ch8\u2192ch7 \u00d73 \u00b7 ch8 self \u00d73'],
        ['the area layer', 'ch9 \u2192 ch10', 'Areas of Rectangles, Parallelograms and Triangles (9.1, \u00d74); Cross-Sections and Solids of Revolution (10.1, \u00d75); Pythagoras Proved (4.4, cited by 10.1\u201310.3)', 'ch9\u2192ch1 \u00d72 \u00b7 ch9\u2192ch4 \u00d72 \u00b7 ch9\u2192ch6 \u00d72 \u00b7 ch9\u2192ch7 \u00d71 \u00b7 ch9 self \u00d73 \u00b7 ch10\u2192ch4 \u00d73 \u00b7 ch10\u2192ch8 \u00d71 \u00b7 ch10\u2192ch9 \u00d74 \u00b7 ch10 self \u00d79'],
        ['the postulate epilogue', 'ch11', 'Parallel Lines and the Fifth Postulate (2.2, cited \u00d75); Euclid\u2019s Five Postulates (1.2, \u00d75); Axioms, Theorems and the Shape of a Proof (1.3, \u00d74)', 'ch11\u2192ch1 \u00d73 \u00b7 ch11\u2192ch2 \u00d74 \u00b7 ch11\u2192ch10 \u00d72 \u00b7 ch11 self \u00d70 \u00b7 in-degree 0 (the terminal chapter)'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 4. the synthesis census — the counts as a teaching instrument    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The synthesis census: what the counts say' },
    {
      kind: 'para',
      text: 'A map needs a gazetteer. The census table below is the book\u2019s: for each of the eleven chapters, its lesson count, its words, its terms, its formula cards, its quiz items and its exercise questions \u2014 every number recomputed from the shipped exports, none of them estimated. Read it as a teaching instrument, not a scoreboard. The lesson column tells you where the book spends its chapters: three on areas, three on the postulate story, eight \u2014 eight! \u2014 on the circle. The words column tells you where the book spends its prose: chapter 7 alone carries 83,349 of the book\u2019s 504,127 words. The right-hand columns tell you the house discipline held to the last page: every chapter ships exactly fifteen exercises per lesson and five quiz items per lesson, so the columns are just the lesson column in arithmetic disguise.',
    },
    {
      kind: 'table',
      caption: 'The synthesis census \u2014 the eleven chapters of the geometry book, every count computed from the shipped ch.1\u201311 exports (the whole-book totals: 48 lessons, 504,127 words, 523 terms, 259 formula cards, 240 quiz items, 720 exercises).',
      head: ['chapter', 'lessons', 'words', 'terms', 'formula cards', 'quiz items', 'exercises'],
      rows: [
        ['ch1 Points, Lines and Planes', '4', '35,791', '44', '20', '20', '60'],
        ['ch2 Angles, Parallel Lines, Transversal', '4', '38,983', '45', '21', '20', '60'],
        ['ch3 Triangles: Congruence and Proof', '6', '63,039', '75', '32', '30', '90'],
        ['ch4 Similarity: the Geometry of Proportion', '4', '44,193', '42', '20', '20', '60'],
        ['ch5 Transformations and Symmetry', '4', '44,238', '52', '20', '20', '60'],
        ['ch6 Quadrilaterals and Polygons', '3', '29,004', '34', '15', '15', '45'],
        ['ch7 The Circle: Chords, Angles, Tangents', '8', '83,349', '81', '38', '40', '120'],
        ['ch8 Ruler-and-Compass Constructions', '4', '43,296', '41', '20', '20', '60'],
        ['ch9 Areas: Heron\u2019s Formula', '3', '27,014', '33', '21', '15', '45'],
        ['ch10 Surface Areas and Volumes', '5', '54,007', '52', '34', '25', '75'],
        ['ch11 Proof, Postulates, Non-Euclidean', '3', '41,213', '24', '18', '15', '45'],
      ],
    },
    {
      kind: 'para',
      text: 'Three readings of the table earn their keep. First, the engine room: chapter 7 is the largest chapter on every axis \u2014 lessons (8), words (83,349), terms (81), formula cards (38), quiz items (40) and exercises (120) \u2014 and Figure B5 shows how far ahead of the field it runs, with the book\u2019s mean chapter (45,830 words) drawn for scale. Second, the lean finishers: the three-lesson chapters (ch6, ch9, ch11) are the book\u2019s compact units, and ch9\u2019s 27,014 words make it the leanest chapter of all \u2014 area consumes geometry and produces numbers. Third, the per-lesson means, which the table hides and Equation (12.7) exposes: the average lesson runs 10,502.6 words, but ch11\u2019s lessons are the wordiest in the book (41,213 \u00f7 3 = 13,737.7 words each \u2014 the postulate story does not come cheap) while ch1\u2019s are the leanest (35,791 \u00f7 4 = 8,947.8 \u2014 axioms are shorter than their consequences).',
    },
    {
      kind: 'figure',
      caption: 'The synthesis census in one chart: words per chapter as horizontal bars (teal), with chapter 7 \u2014 the engine room \u2014 highlighted in amber at 83,349 words, 16.5% of the book. The dashed line is the mean chapter at 45,830 words (504,127 \u00f7 11). The bars bunch in the 27,000\u201354,000 band; only ch3 (63,039) and ch7 (83,349) break out \u2014 the two chapters where the book\u2019s proof-craft is taught for its own sake.',
      svg: geo122B5(
        'The synthesis census: horizontal bar chart of words per chapter, chapter 7 highlighted as the engine room, with the mean chapter marked',
        'Eleven horizontal teal bars for chapters one to eleven with their word counts as chips at the bar ends (35,791 up to 83,349); the chapter 7 bar is amber and labelled the engine room; a dashed vertical line marks the mean of 45,830 words; chapter labels on the left carry lesson counts; notes state that every chapter ships exactly fifteen exercises and five quiz items per lesson.',
      ),
    },
    {
      kind: 'equation',
      latex: '\\frac{720}{48} = 15, \\qquad \\frac{240}{48} = 5, \\qquad \\frac{504\\,127}{48} = 10\\,502.6 \\tag{12.7}',
      note: 'The house density law. Every lesson in the book ships exactly 15 exercise questions and 5 quiz items \u2014 the exercise and quiz columns of the census are the lesson column times 15 and times 5 \u2014 and the mean lesson runs 10,502.6 words. The extremes: ch11\u2019s lessons average 13,737.7 words each (the wordiest), ch1\u2019s 8,947.8 (the leanest); ch7\u2019s eight lessons average 10,418.6, almost exactly the book mean.',
    },
    {
      kind: 'para',
      text: 'Behind the map sits its source code: the chapter prerequisite matrix, printed in full below. Row r is a chapter\u2019s shopping list \u2014 the row sums (the out-degrees) are the prerequisite edges its lessons declare, with ch10 the hungriest at 17. Column c is a chapter\u2019s resum\u00e9 \u2014 the column sums (the in-degrees) are the citations its lessons receive, with ch4 the most-cited chapter at 23 and ch11 the never-cited at 0. The diagonal is the self-wiring: ch3\u2019s 10 is the deepest in the book, ch11\u2019s 0 the sign of a chapter that never looks at itself. Every arrow in Figure B1 is one non-zero entry of this table; the derivation below compresses the whole census out of it.',
    },
    {
      kind: 'table',
      caption: 'The chapter prerequisite matrix in full \u2014 row = the citing chapter, column = the cited chapter, entry = the number of prerequisite edges (the diagonal counts within-chapter edges; the final column is each chapter\u2019s out-degree).',
      head: ['cites \\ ch', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10', 'ch11', 'out'],
      rows: [
        ['ch1', '6', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '6'],
        ['ch2', '4', '6', '0', '0', '0', '0', '0', '0', '0', '0', '0', '10'],
        ['ch3', '0', '1', '10', '0', '0', '0', '0', '0', '0', '0', '0', '11'],
        ['ch4', '0', '0', '4', '6', '0', '0', '0', '0', '0', '0', '0', '10'],
        ['ch5', '0', '0', '2', '4', '5', '0', '0', '0', '0', '0', '0', '11'],
        ['ch6', '0', '0', '2', '1', '3', '1', '0', '0', '0', '0', '0', '7'],
        ['ch7', '0', '0', '1', '4', '1', '3', '7', '0', '0', '0', '0', '16'],
        ['ch8', '3', '0', '3', '3', '0', '1', '3', '3', '0', '0', '0', '16'],
        ['ch9', '2', '0', '0', '2', '0', '2', '1', '0', '3', '0', '0', '10'],
        ['ch10', '0', '0', '0', '3', '0', '0', '0', '1', '4', '9', '0', '17'],
        ['ch11', '3', '4', '0', '0', '0', '0', '0', '0', '0', '2', '0', '9'],
      ],
    },
    {
      kind: 'derivation',
      title: 'The edge census from the matrix',
      statement: 'Claim: the chapter prerequisite matrix alone reproduces the whole edge census of Equation (12.5) \u2014 the within-chapter, cross-chapter and cross-book splits follow from two row sums and a subtraction.',
      steps: [
        {
          label: 'Sum the diagonal (within-chapter edges)',
          formula: '6+6+10+6+5+1+7+3+3+9+0 = 56',
          explanation: 'Each diagonal entry counts the prerequisite edges that stay inside one chapter: ch1 6, ch2 6, ch3 10, ch4 6, ch5 5, ch6 1, ch7 7, ch8 3, ch9 3, ch10 9, ch11 0. The triangles chapter is the most self-referential in the book at ten; the postulate chapter, alone, never cites itself.',
        },
        {
          label: 'Sum every in-book entry',
          formula: '\\sum_{i,j} m_{ij} = 123',
          explanation: 'Adding all 121 entries \u2014 equivalently adding the row totals 6+10+11+10+11+7+16+16+10+17+9 \u2014 counts every prerequisite declaration whose target lesson lives inside the geometry book: 123 edges.',
        },
        {
          label: 'Subtract',
          formula: '123 - 56 = 67',
          explanation: 'The off-diagonal entries are exactly the cross-chapter edges: a lesson citing a lesson of a different, earlier chapter. Sixty-seven of them \u2014 the teal arrows of Figure B1.',
        },
        {
          label: 'Count the departures',
          formula: '126 - 123 = 3',
          explanation: 'The census counted 126 declared prerequisite edges in total; three of their targets are ids that live outside the geometry book \u2014 the two ferried by 5.1 (fm-angles-and-their-measurement from Foundation Mathematics, al-the-coordinate-plane-and-linear-graphs from Elementary Algebra) and the one by 6.3 (fm-triangles-and-the-angle-sum).',
        },
      ],
      result: '56 + 67 + 3 = 126 \u2014 the split of Equation (12.5) is not a fact to memorize but a pair of row sums and one subtraction, reproducible from the matrix at any time (Figure B6 draws the three departures).',
    },
    {
      kind: 'para',
      text: 'The three departing edges deserve their own picture, because they are the map\u2019s honesty. A dependency graph that pretends its island is the world has lied by omission: the rigid motions of chapter 5 arrive with an angle-measurement habit formed in Foundation Mathematics and a coordinate habit formed in Elementary Algebra, and the polygon angle sums of 6.3 lean on the triangle angle sum the reader met there. Twenty-three of the book\u2019s twenty-five mathematical habits are home-grown; the last two arrive by ferry \u2014 and the map draws the ferry routes.',
    },
    {
      kind: 'figure',
      caption: 'The three edges that leave the book: 5.1 The Rigid Motions cites fm-angles-and-their-measurement (Foundation Mathematics) and al-the-coordinate-plane-and-linear-graphs (Elementary Algebra); 6.3 Polygons cites fm-triangles-and-the-angle-sum (Foundation Mathematics). Dashed orange arrows \u2014 the only edges on the map whose target ids live outside the geometry book. 126 = 123 in-book + 3 cross-book: no book is an island.',
      svg: geo122B6(
        'The three cross-book prerequisite edges: from geometry lessons 5.1 and 6.3 to Foundation Mathematics and Elementary Algebra',
        'A teal panel on the left represents the geometry book with 48 lessons, 11 chapters and 123 in-book edges, containing chips for lessons 5.1 The Rigid Motions and 6.3 Polygons; two island boxes on the right represent Foundation Mathematics (holding fm-angles-and-their-measurement and fm-triangles-and-the-angle-sum) and Elementary Algebra (holding al-the-coordinate-plane-and-linear-graphs); three dashed orange arrows ferry from the geometry lessons to the islands.',
      ),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The census as an exam register',
      text: 'Synthesis lessons are examined as reading questions, and every costume reduces to five moves. (1) Matrix reads: a row is a chapter\u2019s declared prerequisites (out-degree; ch10\u2019s 17 is the heaviest), a column is its received citations (in-degree; ch4\u2019s 23 is the most, ch11\u2019s 0 the unique zero) \u2014 do not transpose them. (2) Census arithmetic: 720 \u00f7 48 = 15 exercises and 240 \u00f7 48 = 5 quiz items per lesson, exactly, in every chapter; 504,127 \u00f7 48 = 10,502.6 mean words. (3) The landmark facts: ch3 carries the deepest self-wiring (10); the heaviest cross-chapter feed is ch10\u2192ch9 \u00d74 (with ch7\u2192ch4 \u00d74 and ch11\u2192ch2 \u00d74 tying it, but only ch10\u2192ch9 is a chapter\u2019s heaviest single dependency); ch11 reaches home \u2014 ch1 \u00d73 and ch2 \u00d74 with nothing citing it; Euclid\u2019s Book I runs 23 definitions, 5 postulates, 5 common notions, 48 propositions with I.47\u2013I.48 at the top. (4) The split: 126 = 56 + 67 + 3, derived not memorized. (5) The traps: calling ch7 the most self-referential chapter (it is the largest and the most-cited cluster, but ch3 owns the self-title at 10 vs 7); forgetting the 3 cross-book edges when reconciling 123 against 126; reading \u00d7N chips as lesson counts rather than edge counts. Run the witness check before trusting any answer: the matrix row for ch11 must sum to 9.',
    },

    /* -------------------------------------------------------------- */
    /* 5. using the map — the revision protocol and the diagnostic      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Using the map: the revision protocol' },
    {
      kind: 'para',
      text: 'A map is only as good as the journeys it saves. The theorem map earns its keep twice: as a REVISION instrument before an examination, and as a DIAGNOSTIC instrument when a problem will not move. The revision use comes first. Find your chapter on the map; read its row of the matrix (what it declares it needs); walk those chapters\u2019 rows in turn, backwards, until the walk closes at ch1; revise in the reverse of walking order \u2014 foundations first \u2014 and the material will re-assemble in the order it was built. The diagnostic use is sharper. A stuck problem is almost never stuck where it stands: it is stuck one or two arrows back, in a prerequisite the solver cannot actually run. Locate the problem\u2019s chapter, walk ITS prerequisites backwards, and test at each stop \u2014 the first lesson you cannot pass is the real location of the blockage, whatever the worksheet says.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Find the chapter: place the problem\u2019s topic on the map \u2014 a circle angle chase lives in ch7, a frustum volume in ch10, a proof about parallels in ch2 or ch11.',
        'Read the row: the chapter\u2019s matrix row names what its lessons declare \u2014 ch10\u2019s row reads ch4 \u00d73, ch8 \u00d71, ch9 \u00d74, self \u00d79, so a solids problem stands on similarity, constructions and above all areas.',
        'Walk backwards: follow the arrows against their direction through the prerequisite chapters, collecting lessons until the walk closes \u2014 the transitive closure is the problem\u2019s true territory.',
        'Rank by recurrence: the lessons that appear at several levels of the walk (4.4 Pythagoras, 3.2 The Congruence Criteria, 9.1 Areas) are the load-bearing ones \u2014 revise those first and hardest.',
        'Test at the direct prerequisites: attempt one exercise from each directly cited lesson; every pass retires an arrow, and when the direct four (or two, or six) are green, the original problem is no longer stuck \u2014 it is merely work.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The map\u2019s honest limits',
      text: 'Three cautions keep the instrument honest. First, the map records DECLARED prerequisites \u2014 what each lesson\u2019s author formally requires \u2014 not every implicit dependence; a reader who never opens 3.4 Inequalities in a Triangle can still formally satisfy every arrow into chapter 4, though the craft will feel thin. Second, chapter-level bundling hides lesson-level structure: the ch10\u2192ch9 \u00d74 arrow is four specific citations (10.1\u21929.1, 10.1\u21929.3, 10.2\u21929.1, 10.3\u21929.3), and which one matters depends on the problem. Third, citation count is not importance: 3.6 Stewart\u2019s Theorem and the Median Relation carries zero citations and is no orphan \u2014 it is a specialist tool, cited by no lesson of the shipped chapters yet fully proved; the map measures traffic, not value. Use the map to plan revision, never to rank lessons.',
    },
    {
      kind: 'example',
      title: 'Illustration \u2014 the diagnostic walk: a problem stuck in 10.3',
      steps: [
        'Start at the stuck lesson: 10.3 Pyramids, Cones and Frustums declares four prerequisites \u2014 10.1 Cross-Sections and Solids of Revolution, 10.2 Prisms and Cylinders, 4.4 Pythagoras Proved and 9.3 Sectors, Segments and Combinations of Figures.',
        'Take the first level down: 10.1 needs 9.3, 9.1, 8.3 and 4.4; 10.2 needs 10.1, 9.1 and 4.4; 4.4 needs 4.1, 4.2 and 4.3; 9.3 needs 9.1, 9.2 and 7.2.',
        'Now watch the hubs accumulate: 4.4 was on the list from the start and returns via 10.1, 10.2, 9.1 and 9.2; 9.1 Areas returns via 10.1, 10.2, 9.2 and 9.3; 3.2 The Congruence Criteria arrives deep in the walk and never leaves it.',
        'Close the transitive closure: the backwards walk reaches 31 of the book\u2019s 48 lessons \u2014 64.6% of the book stands underneath one cone problem.',
        'So order the revision: the four direct prerequisites first (an hour each), then the recurring hubs by how often the walk re-encounters them \u2014 4.4, 9.1, 3.2 \u2014 then the remainder only as the exercises demand it.',
        'Hence the verdict: a problem stuck in 10.3 is rarely a solids problem; it is a Pythagoras-or-areas problem wearing a cone \u2014 and the map said so in four arrows.',
      ],
      answer: 'direct set {10.1, 10.2, 4.4, 9.3}; transitive closure 31 of 48 lessons (64.6% of the book); revision order \u2014 the four direct prerequisites, then the recurring hubs 4.4 Pythagoras Proved, 9.1 Areas and 3.2 The Congruence Criteria, then the rest on demand.',
    },
    {
      kind: 'para',
      text: 'The protocol generalizes, and the deepest walks make the point vivid. The longest backward chain in the book runs twenty-four lessons \u2014 from 1.1 The Undefined Words and the Defined Ones through 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 4.1, 4.2, 4.3, 4.4, 7.1, 7.2, 7.3, 8.3, 10.1, 10.2, 10.3, 10.4, 10.5, and finally 11.3 The Non-Euclidean Door: when Parallel Lines Misbehave. A reader standing at the non-Euclidean door is standing on a tower of twenty-three earlier lessons \u2014 the postulate-to-volume arc in a single line. That is the map\u2019s last and largest lesson: depth is real, it is measurable, and it is exactly what the exercises below ask you to measure.',
    },

    /* -------------------------------------------------------------- */
    /* terms                                                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'theorem map', def: 'The book\u2019s prerequisite declarations drawn as one directed graph: nodes are lessons (bundled by chapter into discs), arrows run from each prerequisite to the lesson that needs it. This book\u2019s map has 11 bundled nodes and 126 edges \u2014 56 within-chapter, 67 cross-chapter and 3 cross-book \u2014 and every position, size and weight in the flagship figure is computed from the chapter matrix, never sketched.' },
        { term: 'dependency graph', def: 'Any directed graph whose arrows mean \u2018is required for\u2019: read backwards it is a map of debts, read forwards a flow of knowledge. Ours is acyclic by the forward-flow law (no lesson cites a later lesson), so it can be layered \u2014 x by chapter, y by barycenter \u2014 with every arrow flowing left to right, postulates to volumes.' },
        { term: 'prerequisite edge', def: 'One declaration: lesson L lists lesson P among the lessons a reader must already command. The book\u2019s 48 lessons declare 126 of them; the edge is the atom of the census, the unit the matrix counts and the map draws.' },
        { term: 'within-chapter edge (self-edge)', def: 'A prerequisite edge whose two ends live in the same chapter \u2014 the diagonal of the matrix, drawn as an amber corner chip. Fifty-six in the book; ch3\u2019s ten is the deepest self-wiring, ch11\u2019s zero the mark of a chapter that never cites itself.' },
        { term: 'cross-chapter edge', def: 'A prerequisite edge from a lesson of one chapter to a lesson of an earlier chapter \u2014 the off-diagonal entries, the teal arrows. Sixty-seven in the book; the heaviest is the ch10\u2192ch9 feed at \u00d74, with ch7\u2192ch4 and ch11\u2192ch2 tying it; every one points forward in book order.' },
        { term: 'cross-book edge', def: 'A declared prerequisite whose target id lives in another book of the library \u2014 exactly three: 5.1 cites Foundation Mathematics\u2019 fm-angles-and-their-measurement and Elementary Algebra\u2019s al-the-coordinate-plane-and-linear-graphs, and 6.3 cites Foundation Mathematics\u2019 fm-triangles-and-the-angle-sum. The map\u2019s only departures; no book is an island.' },
        { term: 'spine', def: 'A corridor of the map: a bundle of chapters feeding forward along one theme. The book has eight \u2014 the congruence spine (ch1\u2192ch2\u2192ch3), the similarity spine (ch3\u2192ch4), the transformation bypass (ch5), the quadrilateral branch (ch6), the circle engine (ch7), the construction discipline (ch8), the area layer (ch9\u2192ch10) and the postulate epilogue (ch11) \u2014 and together they tile the map\u2019s whole arrow stock.' },
        { term: 'in-degree and out-degree (citation counts)', def: 'For a chapter or lesson: out-degree is the prerequisite count it declares (its shopping list \u2014 ch10 the heaviest chapter at 17, 5.4 the widest lesson fan at 6); in-degree is the citations it receives (its resum\u00e9 \u2014 3.2 The Congruence Criteria the most-cited lesson at 12, ch4 the most-cited chapter at 23, ch11 the unique chapter at 0). The matrix\u2019s row sums and column sums, respectively.' },
        { term: 'the synthesis census', def: 'The computed inventory of the shipped book: 48 lessons, 11 complete chapters, 504,127 words, 523 terms, 259 formula cards, 240 quiz items, 720 exercises and 126 prerequisite edges, with the full per-chapter table and the 11\u00d711 matrix recomputable from the exports at any time \u2014 the gazetteer behind every figure and count in this lesson.' },
        { term: 'layered DAG', def: 'A directed acyclic graph drawn in tiers so that every arrow advances in one direction. The theorem map layers by chapter (x) and citation barycenter (y); Euclid\u2019s Book I is the precedent \u2014 23 definitions, 5 postulates, 5 common notions feeding 48 propositions in an order that is a topological sort of their dependencies, with the Pythagoras pair I.47\u2013I.48 at the top.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards — the map's pocket census                         */
    /* -------------------------------------------------------------- */
    { kind: 'formula', name: 'The edge reconciliation', latex: '126 = 56 + 67 + 3', note: 'Total declared prerequisite edges = within-chapter + cross-chapter + the three cross-book ferries (5.1 → Foundation Mathematics and Elementary Algebra; 6.3 → Foundation Mathematics). Run this witness check before trusting any census answer.' },
    { kind: 'formula', name: 'The per-lesson discipline', latex: '720 \\div 48 = 15, \\qquad 240 \\div 48 = 5', note: 'Every chapter of this book ships exactly 15 exercise questions and exactly 5 quiz items per lesson — the census divides evenly, and a remainder here would mean a lesson was counted twice or a set was left half-written.' },
    { kind: 'formula', name: 'The Euclid precedent census', latex: '23 + 5 + 5 + 48 = 81', note: 'Book I of the Elements: 23 definitions, 5 postulates, 5 common notions, then 48 propositions ordered as a topological sort of their dependencies — I.47 and I.48, the Pythagoras pair, stand at the top of the ladder.' },
    { kind: 'formula', name: 'The most-cited chapter', latex: '\\sum_{r=1}^{11} M[r][4] = 6+4+1+4+3+2+3 = 23', note: 'Chapter 4 (similarity and Pythagoras) receives 23 prerequisite citations — the book\u2019s busiest destination. The column sum of the matrix\u2019s ch4 column; no other column reaches 20.' },
    { kind: 'formula', name: 'The heaviest cross-arrows', latex: 'M[10][9] = M[7][4] = M[11][2] = 4', note: 'A three-way tie for the heaviest weight any cross-chapter arrow carries: the solids lean on the areas, the circle engine leans on similarity, and the postulate epilogue leans on the parallel-lines chapter.' },
    { kind: 'formula', name: 'The barycenter of the circle engine', latex: '\\bar{c}_{ch7} = \\frac{1\\cdot 3 + 4\\cdot 4 + 1\\cdot 5 + 3\\cdot 6 + 7\\cdot 7}{16} = \\frac{91}{16} = 5.6875', note: 'The mean cited chapter of ch7\u2019s sixteen declared edges: the circle engine\u2019s centre of mass sits between ch5 and ch6 — it draws on the whole middle book, not on any single supplier.' },

    /* -------------------------------------------------------------- */
    /* exercises (15 — L1×2, L2×2, L3×3, L4×3, L5×3, L6×2)             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Working with the theorem map',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'On the theorem map, what exactly does a NODE represent, and what does an ARROW represent?',
              solution: [
                'Recall the two definitions of the census.',
                'Now, a node is one LESSON of the book — 48 nodes in all, grouped into the eleven chapter tiers.',
                'So, an arrow is one declared PREREQUISITE: the tail lesson names the head lesson among its prerequisites, meaning "read the head first".',
                'Hence the map is a picture of the book\u2019s 126 reading obligations, one arrow each.',
              ],
              answer: 'A node is a lesson (48 in all); an arrow is a declared prerequisite edge — an instruction to read the cited lesson first (126 arrows in all).',
            },
            {
              q: 'Euclid\u2019s Book I is the map\u2019s precedent. State its four-part census: definitions, postulates, common notions, propositions.',
              solution: [
                'Recall the formula card: 23 + 5 + 5 + 48 = 81.',
                'So, 23 definitions open the book, then 5 postulates and 5 common notions — the unproved inputs.',
                'Then, 48 propositions follow, each proved only from entries before it.',
                'Hence the census: 23 definitions, 5 postulates, 5 common notions, 48 propositions — and the Pythagoras pair I.47\u2013I.48 closes the ladder at its top.',
              ],
              answer: '23 definitions, 5 postulates, 5 common notions, 48 propositions (81 entries; I.47\u2013I.48 at the top of the dependency ladder).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Read the synthesis census table: how many lessons, words, quiz items and exercise questions does the shipped book carry?',
              solution: [
                'Take the TOTAL row of the census table (the computed gazetteer, not a guess).',
                'So, the counts read: 48 lessons across 11 complete chapters.',
                'Now, the word count is 504,127 — half a million words of geometry.',
                'Check, the assessment stock: 240 quiz items and 720 exercise questions.',
                'Hence the census: 48 / 504,127 / 240 / 720.',
              ],
              answer: '48 lessons, 504,127 words, 240 quiz items, 720 exercise questions.',
            },
            {
              q: 'Show that the exercise census divides evenly across the lessons, and state what a remainder would betray.',
              solution: [
                'Take the two census numbers: 720 exercise questions over 48 lessons.',
                'Now, divide: 720 \u00f7 48 = 15 exactly — no remainder.',
                'So, every lesson of the book ships exactly 15 exercise questions (and likewise 240 \u00f7 48 = 5 quiz items).',
                'Hence a remainder in either division would mean the census double-counted a lesson or a set was left half-written — the check catches both bookkeeping sins at once.',
              ],
              answer: '720 \u00f7 48 = 15 exactly (and 240 \u00f7 48 = 5); a remainder would betray a miscount or an incomplete set.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The map carries 126 arrows. Reconcile the total against the matrix: 56 within-chapter, 67 cross-chapter — where do the remaining 3 go, and which lessons declare them?',
              solution: [
                'Take the matrix census: the diagonal sums to 56, the off-diagonal to 67, so the matrix accounts for 123 arrows.',
                'Now, 126 \u2212 123 = 3 arrows never landed in any matrix cell — their target ids live OUTSIDE the geometry book.',
                'So, name the three ferries: 5.1 The Rigid Motions cites Foundation Mathematics\u2019 fm-angles-and-their-measurement and Elementary Algebra\u2019s al-the-coordinate-plane-and-linear-graphs, and 6.3 Polygons cites Foundation Mathematics\u2019 fm-triangles-and-the-angle-sum.',
                'Check, Figure B6 draws exactly these three dashed departures.',
                'Hence 126 = 56 + 67 + 3, and no book is an island.',
              ],
              answer: '126 = 56 + 67 + 3: the three cross-book edges are 5.1 \u2192 fm-angles-and-their-measurement, 5.1 \u2192 al-the-coordinate-plane-and-linear-graphs and 6.3 \u2192 fm-triangles-and-the-angle-sum.',
              figures: [
                {
                  caption: 'The edge reconciliation as a balance: 56 within-chapter edges + 67 cross-chapter edges + 3 cross-book ferries = the map\u2019s 126 arrows.',
                  svg: geo122Svg(760, 180, 'Edge reconciliation: 56 + 67 + 3 = 126', 'Four panels: within-chapter 56, cross-chapter 67, cross-book 3, total 126.', [
                    geo122Rect(25, 35, 155, 105, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(102, 95, '56', 34, c122.ink, 'middle', '700'),
                    geo122Txt(102, 125, 'within-chapter', 11, c122.teal, 'middle', '600'),
                    geo122Txt(197, 100, '+', 26, c122.ink, 'middle', '700'),
                    geo122Rect(215, 35, 155, 105, c122.panel, 0.9, c122.mid, 2),
                    geo122Txt(292, 95, '67', 34, c122.ink, 'middle', '700'),
                    geo122Txt(292, 125, 'cross-chapter', 11, c122.mid, 'middle', '600'),
                    geo122Txt(388, 100, '+', 26, c122.ink, 'middle', '700'),
                    geo122Rect(405, 35, 155, 105, c122.panel2, 0.9, c122.amber, 2),
                    geo122Txt(482, 95, '3', 34, c122.ink, 'middle', '700'),
                    geo122Txt(482, 125, 'cross-book', 11, c122.amber, 'middle', '600'),
                    geo122Txt(578, 100, '=', 26, c122.ink, 'middle', '700'),
                    geo122Rect(596, 35, 140, 105, c122.white, 1, c122.orange, 3),
                    geo122Txt(666, 95, '126', 34, c122.orange, 'middle', '700'),
                    geo122Txt(666, 125, 'total edges', 11, c122.ink, 'middle', '600'),
                  ]),
                },
              ],
            },
            {
              q: 'Read ch7\u2019s matrix row [0, 0, 1, 4, 1, 3, 7, 0, 0, 0, 0]. Compute the chapter\u2019s total out-degree, and name its heaviest single supplier.',
              solution: [
                'Take the row and add the entries: 1 + 4 + 1 + 3 + 7.',
                'Now, 1 + 4 + 1 + 3 + 7 = 16 — sixteen declared prerequisites, the book\u2019s second-heaviest chapter out-degree.',
                'So, the heaviest single entry is the 7 — the within-chapter self-wiring: seven of the eight circle lessons cite a circle sibling.',
                'But, among CROSS-chapter suppliers the heaviest is ch4 with 4 arrows — and all four are the same lesson: Pythagoras (4.4), cited by 7.1, 7.2, 7.3 and 7.5.',
                'Hence out-degree 16; heaviest cross-supplier ch4, carried entirely by Lesson 4.4.',
              ],
              answer: 'Out-degree 16 (1+4+1+3+7); the heaviest cross-chapter supplier is ch4 with 4 arrows — every one of them Lesson 4.4, Pythagoras.',
            },
            {
              q: 'Which chapter receives the most prerequisite citations in the whole book? Compute the column sum from the matrix rows given in the census section and defend the total.',
              solution: [
                'Take the ch4 column of the matrix, entry by entry down the rows: ch1 0, ch2 0, ch3 0, ch4 6 (self), ch5 4, ch6 1, ch7 4, ch8 3, ch9 2, ch10 3, ch11 0.',
                'Now, sum them: 6 + 4 + 1 + 4 + 3 + 2 + 3 = 23.',
                'So, ch4 — similarity and Pythagoras — is the book\u2019s most-cited chapter at 23 inbound arrows.',
                'Check, the nearest rival: ch1\u2019s column sums to 6 + 4 + 3 + 2 = 15, and ch3\u2019s to 1 + 4 + 2 + 2 + 2 + 1 + 3 = 15 — eight behind.',
                'Hence the answer: ch4, in-degree 23, the busiest destination on the map — the price of owning Pythagoras.',
              ],
              answer: 'Chapter 4 (Similarity and Pythagoras), in-degree 6+4+1+4+3+2+3 = 23 — eight ahead of the nearest rivals ch1 and ch3 (15 each).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Walk the prerequisite chain of Lesson 10.3 "Pyramids, Cones and Frustums" backwards ONE full step and list its four direct prerequisites; then say which of the four is the deepest root of the book.',
              solution: [
                'Take 10.3\u2019s declared prerequisites: 10.1 Cross-Sections and Solids of Revolution, 10.2 Prisms and Cylinders, 4.4 Pythagoras, 9.3 Sectors, Segments and Combinations.',
                'So, the direct prerequisite set is {10.1, 10.2, 4.4, 9.3} — two solids lessons, one areas lesson, one similarity lesson.',
                'Now, the deepest root: 4.4 Pythagoras sits in ch4, and ch4\u2019s own lessons cite ch3 (congruence), which cites ch2 (angles), which cites ch1 (the postulates).',
                'But, 10.1, 10.2 and 9.3 THEMSELVES cite 4.4 and ch9\u2019s spine — so every path from 10.3 funnels through ch1\u2019s foundations eventually.',
                'Hence the four direct prerequisites are 10.1, 10.2, 4.4, 9.3; the deepest root beneath them all is the ch1 foundation layer (with 4.4 the busiest single funnel on the walk).',
              ],
              answer: 'Direct prerequisites: 10.1, 10.2, 4.4 (Pythagoras) and 9.3; the deepest root under all four paths is the ch1 foundation layer — Euclid\u2019s rules of the game.',
            },
            {
              q: 'A mini-map has five nodes A, B, C, D, E with arrows A\u2192C, B\u2192C, C\u2192D, B\u2192D, D\u2192E (an arrow X\u2192Y means "Y requires X"). Give a reading order that respects every arrow — a topological sort — and explain why Euclid\u2019s proposition order is exactly this discipline.',
              solution: [
                'Take the arrow stock: A\u2192C, B\u2192C, C\u2192D, B\u2192D, D\u2192E.',
                'Now, find the sources (no inbound arrows): A and B — they may be read first, in either order.',
                'So, after A and B, C\u2019s suppliers (A, B) are done: C becomes readable; then D (needs C and B); then E (needs D).',
                'Hence one valid order is A, B, C, D, E (another is B, A, C, D, E) — every arrow points from an earlier entry to a later one.',
                'But, that IS Euclid\u2019s discipline: Book I\u2019s 48 propositions are ordered so each is proved only from entries before it — a topological sort of the dependency graph, with I.47\u2013I.48 last because nothing sits above them.',
              ],
              answer: 'A, B, C, D, E (or B, A, C, D, E) — every arrow advances; Euclid\u2019s Book I proposition order is the same topological-sort discipline, which is why the Pythagoras pair can close the book.',
            },
            {
              q: 'Complete this out-degree table for three chapters from the matrix, then rank them by total declared prerequisites: ch2 [4,6,0,\u2026], ch8 [3,0,3,3,0,1,3,3,0,0,0], ch10 [0,0,0,3,0,0,0,1,4,9,0].',
              solution: [
                'Take each row and add its entries.',
                'So, ch2: 4 + 6 = 10 declared prerequisites.',
                'Now, ch8: 3 + 3 + 3 + 1 + 3 + 3 = 16.',
                'And, ch10: 3 + 1 + 4 + 9 = 17 — the heaviest out-degree of any chapter in the book.',
                'Hence the ranking: ch10 (17) first, ch8 and ch7 tied second (16 each), ch2 (10) last of the three — the solids chapter shops the widest, exactly as the area-layer spine predicts.',
              ],
              answer: 'ch2 = 10, ch8 = 16, ch10 = 17; ranked ch10 > ch8 = ch7 > ch2 — ch10 carries the book\u2019s heaviest shopping list.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A competitor is stuck on a hard cyclic-quadrilateral problem. Using the map, decide which chapters to revise first, in what order, and justify the order by arrow weights.',
              solution: [
                'Take the problem\u2019s home chapter: ch7, the circle engine.',
                'Now, read ch7\u2019s inbound cross-chapter arrows from the matrix: ch3 \u00d71, ch4 \u00d74, ch5 \u00d71, ch6 \u00d73.',
                'So, rank the suppliers by weight: ch4 (4 arrows, all Pythagoras 4.4), then ch6 (3), then ch3 and ch5 (1 each).',
                'Check, the within-chapter spine too: ch7\u2019s seven self-arrows say the circle theorems build on EACH OTHER — 7.4 Cyclic Quadrilaterals is the problem\u2019s own doorstep, citing 7.1\u20137.3.',
                'Hence the revision order: 7.1\u21927.4 first (the chapter\u2019s own spine), then ch4\u2019s Pythagoras, then ch6\u2019s parallelogram family, then ch3 and ch5 as needed — the map prices every detour.',
              ],
              answer: 'Revise ch7\u2019s own spine (7.1\u20137.4) first, then ch4 (\u00d74, Pythagoras), ch6 (\u00d73), ch3 (\u00d71), ch5 (\u00d71) — arrow weights set the order.',
              figures: [
                {
                  caption: 'Where a stuck circle problem sends you: ch7\u2019s four cross-chapter suppliers with their arrow weights — the revision order reads ch4 (\u00d74), ch6 (\u00d73), ch3 (\u00d71), ch5 (\u00d71).',
                  svg: geo122Svg(760, 300, 'Revision walk for a stuck circle problem', 'Four source chapters on the left with weighted arrows into ch7 on the right; ch4 heaviest at four arrows.', [
                    geo122Rect(40, 30, 170, 44, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(125, 58, 'ch3 Triangles', 13, c122.ink, 'middle', '700'),
                    geo122Rect(40, 95, 170, 44, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(125, 123, 'ch4 Similarity', 13, c122.ink, 'middle', '700'),
                    geo122Rect(40, 160, 170, 44, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(125, 188, 'ch5 Motions', 13, c122.ink, 'middle', '700'),
                    geo122Rect(40, 225, 170, 44, c122.panel, 0.9, c122.teal, 2),
                    geo122Txt(125, 253, 'ch6 Parallelograms', 13, c122.ink, 'middle', '700'),
                    geo122Arrow(212, 52, 552, 150, c122.teal, 2),
                    geo122Arrow(212, 117, 552, 150, c122.mid, 3.2),
                    geo122Arrow(212, 182, 552, 150, c122.teal, 2),
                    geo122Arrow(212, 247, 552, 150, c122.mid, 2.8),
                    geo122Badge(258, 36, '\u00d71', c122.teal),
                    geo122Badge(258, 101, '\u00d74', c122.mid),
                    geo122Badge(258, 166, '\u00d71', c122.teal),
                    geo122Badge(258, 231, '\u00d73', c122.mid),
                    geo122Rect(556, 105, 164, 90, c122.white, 1, c122.orange, 3),
                    geo122Txt(638, 142, 'ch7', 20, c122.orange, 'middle', '700'),
                    geo122Txt(638, 168, 'the circle engine', 11.5, c122.ink, 'middle', '600'),
                    geo122Txt(380, 285, 'revision order: ch7\u2019s own spine, then ch4 (\u00d74), ch6 (\u00d73), ch3 (\u00d71), ch5 (\u00d71)', 11.5, c122.ink, 'middle', '600'),
                  ]),
                },
              ],
            },
            {
              q: 'The circle engine\u2019s "barycenter" is the mean cited chapter of its declared edges. Compute it for ch7 from the row [0, 0, 1, 4, 1, 3, 7, 0, 0, 0, 0] and interpret the position.',
              solution: [
                'Take the row\u2019s nonzero entries as (weight, cited chapter) pairs: (1, ch3), (4, ch4), (1, ch5), (3, ch6), (7, ch7).',
                'Now, the edge total is 1 + 4 + 1 + 3 + 7 = 16, the weights\u2019 sum.',
                'So, the barycenter is (1\u00b73 + 4\u00b74 + 1\u00b75 + 3\u00b76 + 7\u00b77) \u00f7 16 = (3 + 16 + 5 + 18 + 49) \u00f7 16 = 91 \u00f7 16 = 5.6875.',
                'Check, the seven self-arrows at ch7 pull the mean right; the four ch4 arrows pull it left.',
                'Hence \u0109(ch7) = 5.6875 — the circle engine\u2019s centre of mass sits between ch5 and ch6: it draws on the whole middle book rather than leaning on one supplier, exactly what an eight-lesson engine room should do.',
              ],
              answer: '(1\u00b73 + 4\u00b74 + 1\u00b75 + 3\u00b76 + 7\u00b77) \u00f7 16 = 91 \u00f7 16 = 5.6875, between ch5 and ch6 — a broad, well-fed cluster, not a one-supplier satellite.',
            },
            {
              q: 'The census says the book averages 10,502.6 words per lesson. Verify the division, then judge the claim: "ch7 is the engine room because it is the biggest chapter" — does the per-lesson average support calling ch7 the engine room, or is a different statistic doing that work?',
              solution: [
                'Take the census pair: 504,127 words over 48 lessons.',
                'Now, divide: 504,127 \u00f7 48 = 10,502.6458\u2026 \u2248 10,502.6 words per lesson on average.',
                'So, ch7\u2019s own average: 83,349 \u00f7 8 = 10,418.6 per lesson — slightly BELOW the book average.',
                'But, ch3\u2019s average is 63,039 \u00f7 6 = 10,506.5, marginally above it — so per-lesson size does NOT separate ch7 from the pack.',
                'Hence the division verifies (10,502.6), and the "engine room" title is NOT a size-per-lesson claim: it rests on ch7\u2019s totals (8 lessons, 83,349 words, 16 declared edges, 81 terms — all book-leading) and its dense self-wiring. The honest sentence is "the biggest AND the most self-referential major chapter", not "the densest per lesson".',
              ],
              answer: '504,127 \u00f7 48 = 10,502.6 verified; but ch7 averages 10,418.6 per lesson — below the mean — so the engine-room title rides the chapter TOTALS and self-wiring, not per-lesson density.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove that the theorem map is ACYCLIC — that no lesson can transitively cite itself — using the two-level ordering the book maintains.',
              solution: [
                'Take the two orderings the book keeps: chapters are numbered 1..11 and every CROSS-chapter arrow points from a higher-numbered chapter\u2019s lesson to a lower-numbered one (a prerequisite is always in the same or an EARLIER chapter).',
                'Now, suppose a cycle existed: l\u2081 \u2192 l\u2082 \u2192 \u2026 \u2192 l\u2096 \u2192 l\u2081 (each arrow "cites").',
                'So, walk the chapter numbers around the cycle: each arrow keeps the chapter index the same or lowers it, and at least the arrows that change chapters strictly lower it; returning to the start forces the chapter index to be non-increasing all the way round and equal at the end.',
                'But then every arrow of the cycle must be WITHIN one chapter — and within a chapter the lesson numbers 1..n give the same argument: a citation goes to the same or an earlier-numbered lesson, and the cycle closes only if every arrow stays put, which a declared edge (two distinct lessons) never does.',
                'Hence no cycle exists: the map is a DAG, the chapter-then-lesson ordering is a topological sort of it, and no lesson is its own ancestor.',
              ],
              answer: 'Chapter numbers never increase along an arrow, and neither do lesson numbers within a chapter — a cycle would need the indices to return to their start after only non-increasing steps with at least one strict step, impossible; the map is a DAG.',
              figures: [
                {
                  caption: 'Why the map cannot loop: cross-chapter arrows only advance left (to earlier chapters), within-chapter arrows only climb (to earlier lessons) — a backward edge would make a lesson its own ancestor, and the census shows none exist.',
                  svg: geo122Svg(760, 250, 'The acyclicity ladder', 'A chapter axis with a leftward cross-chapter arrow, an upward within-chapter arrow, and a forbidden backward loop crossed out.', [
                    geo122Line(50, 215, 710, 215, c122.ink, 2),
                    geo122Head(710, 215, 1, 0, c122.ink),
                    geo122Txt(90, 235, 'ch1', 11.5, c122.ink, 'middle', '600'),
                    geo122Txt(290, 235, 'ch2', 11.5, c122.ink, 'middle', '600'),
                    geo122Txt(490, 235, 'ch3', 11.5, c122.ink, 'middle', '600'),
                    geo122Txt(690, 235, 'ch4', 11.5, c122.ink, 'middle', '600'),
                    geo122Dot(300, 140, c122.mid, 4.5),
                    geo122Txt(300, 126, '2.2', 11.5, c122.ink, 'middle', '600'),
                    geo122Dot(500, 175, c122.mid, 4.5),
                    geo122Txt(517, 175, '3.4', 11.5, c122.ink, 'start', '600'),
                    geo122Arrow(288, 143, 512, 172, c122.mid, 2.4),
                    geo122Txt(400, 143, 'cross-chapter: always earlier', 11.5, c122.mid, 'middle', '600'),
                    geo122Dot(560, 90, c122.teal, 4.5),
                    geo122Txt(577, 90, '3.3', 11.5, c122.ink, 'start', '600'),
                    geo122Dot(560, 180, c122.teal, 4.5),
                    geo122Txt(577, 180, '3.1', 11.5, c122.ink, 'start', '600'),
                    geo122Arrow(560, 168, 560, 103, c122.teal, 2.4),
                    geo122Txt(640, 137, 'within-chapter: always up', 11.5, c122.teal, 'middle', '600'),
                    geo122Path('M 120 60 C 260 20, 480 30, 620 65', c122.red, 2.4, '6 5'),
                    geo122Arrow(620, 65, 668, 96, c122.red, 2.4, '6 5'),
                    geo122Line(96, 44, 152, 92, c122.red, 3),
                    geo122Line(152, 44, 96, 92, c122.red, 3),
                    geo122Txt(370, 80, 'a backward edge (forbidden \u2014 none exist on the map)', 11.5, c122.red, 'middle', '600'),
                  ]),
                },
              ],
            },
            {
              q: 'Three NEW lessons are proposed: (a) a transformation lemma proving every rotation preserves angle sums; (b) a corollary giving the volume of a spherical cap from the sphere\u2019s volume; (c) a historical remark on Hilbert\u2019s completeness axiom. Assign each to its chapter and spine on the map, declare its natural prerequisites, and justify each placement.',
              solution: [
                'Take lesson (a), the rotation-preserves-angle-sums lemma: rotations are the subject of ch5 (The Rigid Motions), and angle sums belong to ch2 — so it is a ch5 lesson.',
                'So, its prerequisites: 5.1 and 5.2 (the motion and composition lessons) plus 2.4 (Angle Sum of a Triangle and Its Consequences) — the transformation bypass citing the congruence spine\u2019s base.',
                'Now, lesson (b), the spherical-cap volume corollary: sphere volumes live in ch10 (10.4 Spheres, Hemispheres and Combinations of Solids), so it extends 10.4 — prerequisites 10.4 and 10.3 (the cone/pyramid frustum machinery it computes with).',
                'And, lesson (c), the Hilbert completeness remark: ch11 is the postulate story\u2019s home (11.2 Hilbert\u2019s Axioms: the Full Rulebook cites it directly), so it is a ch11 remark with prerequisite 11.2 alone.',
                'Hence the placements: (a) \u2192 ch5, transformation bypass, prereqs {5.1, 5.2, 2.4}; (b) \u2192 ch10, the area layer\u2019s summit, prereqs {10.4, 10.3}; (c) \u2192 ch11, the postulate epilogue, prereq {11.2} — each arrow lands in an earlier chapter, so the map stays a DAG.',
              ],
              answer: '(a) ch5 (transformation bypass), prereqs 5.1, 5.2, 2.4; (b) ch10 (area layer summit), prereqs 10.4, 10.3; (c) ch11 (postulate epilogue), prereq 11.2 — all arrows point earlier, the DAG is preserved.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* closing — the door this lesson opens                            */
    /* -------------------------------------------------------------- */
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The map ends at a doorstep',
      text: 'One page, one drawing, the whole book: forty-eight lessons and one hundred twenty-six reading obligations, ordered so nothing is asked before it is earned. But the map has a last property no census table shows — it points OUTWARD. The same figure that maps triangles, circles and solids also shows where geometry goes next: the three cross-book ferries of Figure B6 run to Foundation Mathematics and Elementary Algebra, and the very next lesson of this book steps through a different door entirely. In 1637 a French mathematician published an essay in which figures acquired addresses — and every theorem on this page learned to speak algebra. That lesson is the doorstep, and the book\u2019s last.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [2,4,1,3,0] — PINNED, exact 24130)                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'In the theorem map of Figure B1, what exactly do the eleven discs and the arrows between them represent?',
          options: [
            'the discs are the book\u2019s 48 lessons, one per lesson; the arrows join consecutive lessons inside each chapter',
            'the discs are the eleven chapters, sized by word count; the arrows show which chapter was written first',
            'the discs are the eleven chapters, sized by lesson count; each arrow bundles the prerequisite edges from one chapter\u2019s lessons into an earlier chapter\u2019s lessons, its weight the number of such citations',
            'the discs are the book\u2019s eight spines; the arrows are the 126 exercises',
            'the discs are the eleven chapters; the arrows point from each chapter to the chapters that cite it, so every arrow runs right to left',
          ],
          answer: 2,
          explain: 'The map bundles by chapter: eleven discs at x-positions ch1 to ch11, radius proportional to lesson count (4, 4, 6, 4, 4, 3, 8, 4, 3, 5, 3 \u2014 which is why ch7\u2019s disc dominates), and each arrow carries the prerequisite citations of one chapter\u2019s lessons into an earlier chapter, its stroke width and count-chip equal to the matrix entry (ch2\u2192ch1 \u00d74, ch4\u2192ch3 \u00d74, ch10\u2192ch9 \u00d74). Within-chapter edges are the amber corner chips on the rims, not arrows. Option (a) confuses the bundled view with the underlying 48-lesson graph the census computes from. Option (b) gets the sizing wrong \u2014 words are Figure B5\u2019s axis, not the map\u2019s \u2014 and invents an authorship order no arrow carries. Option (d) swaps the layers for the edges: the spines are corridors OF arrows, not nodes. Option (e) reverses every arrow: dependencies flow from the prerequisite forward to the chapter that needs them, left to right, by the forward-flow law \u2014 a right-to-left map would be a map of debts drawn upside down.',
        },
        {
          q: 'How many prerequisite edges stay INSIDE chapter 3, Triangles \u2014 the most self-referential chapter in the book?',
          options: [
            '3 \u2014 one per pair of adjacent lessons',
            '6 \u2014 one per lesson in the chapter',
            '7 \u2014 the same count that makes ch7 the engine room',
            '9 \u2014 tied with ch10\u2019s self-wiring',
            '10 \u2014 the diagonal entry m(ch3, ch3), the deepest self-wiring of any chapter',
          ],
          answer: 4,
          explain: 'Chapter 3\u2019s six lessons declare ten within-chapter edges: 3.2 cites 3.1; 3.3 cites 3.1 and 3.2; 3.4 cites 3.1, 3.2 and 3.3; 3.5 cites 3.2 and 3.4; 3.6 cites 3.2 and 3.4 \u2014 ten edges, the diagonal of the matrix and the amber \u00d710 chip on the map. Option (a) undercounts wildly; option (b) quotes the self-count of ch1, ch2 and ch4 (6 each) as if it were universal; option (c) hands ch3\u2019s title to ch7 \u2014 the engine room leads the book in size (8 lessons), words (83,349) and total declared edges (16), but its self-count is 7, three behind; option (d) is ch10\u2019s count (9), one off and one chapter wrong. The most self-referential chapter is the proof-craft chapter, which is exactly what one would hope: triangles are where the book teaches theorems to talk to each other.',
        },
        {
          q: 'Chapter 10, Surface Areas and Volumes, declares 17 prerequisite edges \u2014 the heaviest out-degree in the book. Which earlier chapter does it lean on most heavily?',
          options: [
            'ch4 (Similarity) \u2014 \u00d76, every metric fact routed through Pythagoras',
            'ch9 (Areas) \u2014 \u00d74, the heaviest single cross-chapter feed on the map',
            'ch8 (Constructions) \u2014 \u00d74, the solids built by construction',
            'ch7 (Circles) \u2014 \u00d74, every solid of revolution quoted from the circle engine',
            'ch1 (Foundations) \u2014 \u00d74, volume theory returning to the postulates',
          ],
          answer: 1,
          explain: 'Chapter 10\u2019s matrix row reads ch4 \u00d73, ch8 \u00d71, ch9 \u00d74, self \u00d79 \u2014 and the areas feed is the heaviest: 10.1 Cross-Sections and Solids of Revolution cites both 9.1 and 9.3, 10.2 Prisms and Cylinders cites 9.1, and 10.3 Pyramids, Cones and Frustums cites 9.3. The moral the map draws: solids are areas, stacked and revolved. Option (a) overprices ch4 \u2014 its \u00d73 is real but every one of the three is Pythagoras (4.4 cited by 10.1, 10.2 and 10.3), and three is not six. Option (c) is one edge, not four: only 10.1 cites 8.3\u2019s similar figures by construction. Options (d) and (e) are zero-edge chapters for ch10 \u2014 the circle engine and the foundations feed the book\u2019s middle, not its volumes. For the record, \u00d74 is the heaviest weight any cross-chapter arrow carries anywhere on the map \u2014 a three-way tie among ch10\u2192ch9, ch7\u2192ch4 and ch11\u2192ch2 \u2014 but only ch10\u2192ch9 is its citing chapter\u2019s heaviest single dependency.',
        },
        {
          q: 'In Euclid\u2019s Elements, Book I \u2014 the theorem map\u2019s twenty-three-century-old precedent \u2014 which propositions sit at the TOP of the dependency ladder?',
          options: [
            'I.1 and I.2 \u2014 the first constructions, on which everything else is built',
            'I.4 and I.8 \u2014 the congruence criteria SAS and SSS',
            'I.29 and I.32 \u2014 the parallel machinery and the angle sum',
            'I.47 and I.48 \u2014 the Pythagorean theorem and its converse, the results with the longest towers of prerequisites beneath them',
            'the 23 definitions \u2014 every proposition is proved from them directly',
          ],
          answer: 3,
          explain: 'Book I\u2019s census reads 23 definitions + 5 postulates + 5 common notions + 48 propositions \u2014 81 entries \u2014 and the propositions are ordered so that each is proved only from entries before it. The top of that ladder, the results with the most storeys banked beneath them, are I.47 (the Pythagorean theorem) and I.48 (its converse): the capstone of Figure B2 and the pair Joyce\u2019s edition places at the head of Book I\u2019s dependency graph. Option (a) names the BOTTOM of the ladder. Option (b) names early rungs \u2014 the congruence criteria this book teaches as Lesson 3.2. Option (c) names the middle \u2014 I.29 is where the fifth postulate first goes to work (Lesson 11.1\u2019s subject) and I.32 is the angle sum (Lesson 2.4). Option (e) mistakes the foundation for the building: definitions are the floor the ladder stands on, not its top, and propositions cite propositions far more than they cite definitions. The map idea \u2014 order by dependency, deepest results last \u2014 is Euclid\u2019s own architecture.',
        },
        {
          q: 'How many of the book\u2019s 126 prerequisite edges point at lessons OUTSIDE the geometry book?',
          options: [
            '3 \u2014 5.1 The Rigid Motions cites fm-angles-and-their-measurement and al-the-coordinate-plane-and-linear-graphs, and 6.3 Polygons cites fm-triangles-and-the-angle-sum',
            '0 \u2014 the book is fully self-contained',
            '1 \u2014 only the coordinate-plane citation from Elementary Algebra',
            '6 \u2014 two per three-lesson chapter',
            '13 \u2014 one for every cross-chapter corridor on the map',
          ],
          answer: 0,
          explain: 'The census counts 126 declared edges; the matrix accounts for 123 of them (56 within-chapter + 67 cross-chapter), and the remaining three leave the book: 5.1 The Rigid Motions: Slides, Flips and Turns cites Foundation Mathematics\u2019 fm-angles-and-their-measurement and Elementary Algebra\u2019s al-the-coordinate-plane-and-linear-graphs, and 6.3 Polygons: Vertex, Side, Angle Sums, Convexity cites Foundation Mathematics\u2019 fm-triangles-and-the-angle-sum \u2014 the dashed orange ferries of Figure B6. Option (b) is the island\u2019s vanity: the motion picture of geometry arrives with measurement and coordinate habits formed in the neighbouring books. Option (c) forgets the two Foundation Mathematics edges. Option (d) invents a rule the matrix contradicts \u2014 the three departures all leave from two lessons (5.1 twice, 6.3 once), not from three-lesson chapters in general. Option (e) confuses the 13 cross-chapter corridors (bundles) with the 67 cross-chapter edges, none of which leaves the book. The reconciliation 126 = 123 + 3 is the witness check: run it before trusting any census answer.',
        },
      ],
    },

    /* -- APPEND TAIL (later sections land above this line) -- */
  ],
}
