import type { Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 1 "The Statics Frame" — COMPLETE (3 of 3).
 *
 * OPENED by ENG RUN 1 (2026-11-27, the lane's first honored :35 IST fire)
 * with lessons 1.1 and 1.2 whole and 1.3 at 99/102; CLOSED COMPLETE by ENG
 * RUN 2 (2026-11-29, the 07:35 IST fire) with the mech103 append completion
 * (the quiz '480 N' token fix, the SVG minus-law fix and the 15-exercise
 * graded block).
 *
 * The seats: 1.1 'The Free-Body Diagram: the Engineer's First Instrument'
 * (mech101, 103/103, 10,357 words), 1.2 'Force Vectors and Their
 * Resultants' (mech102, 101/101, 9,778 words) and 1.3 'Equilibrium of a
 * Particle: 2D and 3D' (mech103, 106/106, 8,275 words). The census
 * reconcile per the pointer's step (b): the 'Identities' plannedLessons
 * line was a TOC fold leak — the dot/cross identities live INSIDE 1.2 as
 * its identities section — so the honest census is the THREE lessons below
 * (no unit-review seat; the chapter closes on its planned census).
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the banked ENGINEERING_TOC_SURVEY.md records — GATE 2026 ME Section 2
 * (the syllabus line transcribed in the book.ts header), the Hibbeler 14e
 * Statics TOC, Beer & Johnston 9e Vector Mechanics as the second pole, and
 * the NPTEL IIT-Madras NOC arc — with the sibling geometry book's
 * mechanics-adjacent lessons scanned for cross-reference shape. Source keys
 * live on the lessons and in docs/project/SOURCE_LOG.md under the ENG RUN 1
 * block. Every ARITHMETIC fact is brute-force pinned in
 * docs/research/mech-ch01-wip/pin_check_mech101.py (68/68 ALL GREEN) and
 * re-pinned by scripts/verify-eng-mech-ch01.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every roster, figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 */
/* ================================================================== */
/* lesson 1.1 — from docs/research/mech-ch01-wip/part-mech101.ts        */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c11 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech1A SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const mech1ATxt = (
  x: number, y: number, s: string,
  size = 13, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech1ADot = (x: number, y: number, color = c11.ink, r = 4.5): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech1AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const mech1AArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c11.orange, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech1ALine(x1, y1, x2, y2, color, w, dash) + mech1AHead(x2, y2, a, color, 9)
}

const mech1AArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const mech1ABox = (
  x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

const mech1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the particle census: one isolated dot, four labelled arrows    */
/* ------------------------------------------------------------------ */
const mech1ACensus = (o: {
  aria: string
  wLab: string; nLab: string; tLab: string; fLab: string
  note?: string
}): string => {
  const W = 640, H = 430
  const M: [number, number] = [318, 210]
  const parts: string[] = []
  parts.push(mech1ATxt(320, 30, 'ONE BODY, FOUR ARROWS — THE WHOLE FBD IDEA', 13, c11.ink, 'middle', '700'))
  // the isolated body: a particle dot inside a faint plate
  parts.push(`<ellipse cx="${M[0]}" cy="${M[1]}" rx="52" ry="20" fill="${c11.panel}" fill-opacity="0.5" stroke="${c11.faint}" stroke-width="1.6"/>`)
  parts.push(mech1ADot(M[0], M[1], c11.ink, 7))
  parts.push(mech1ATxt(M[0] + 66, M[1] + 4, 'the body', 12, c11.tealInk, 'start'))
  // weight: straight down (orange)
  parts.push(mech1AArrow(M[0], M[1], M[0], M[1] + 128, c11.orange, 2.6))
  parts.push(mech1ATxt(M[0] + 12, M[1] + 150, o.wLab, 12.5, c11.orange, 'start'))
  // normal: straight up (green)
  parts.push(mech1AArrow(M[0], M[1], M[0], M[1] - 118, c11.green, 2.6))
  parts.push(mech1ATxt(M[0] + 12, M[1] - 118, o.nLab, 12.5, c11.green, 'start'))
  // tension: up-right along a cable (teal)
  parts.push(mech1ALine(M[0] + 92 * 0.5, M[1] - 92 * 0.6428, M[0] + 92, M[1] - 118, c11.teal, 2, '6 4'))
  parts.push(mech1AArrow(M[0], M[1], M[0] + 88, M[1] - 113, c11.teal, 2.6))
  parts.push(mech1ATxt(M[0] + 100, M[1] - 96, o.tLab, 12.5, c11.tealInk, 'start'))
  // friction: horizontally opposing motion (amber)
  parts.push(mech1AArrow(M[0], M[1], M[0] - 118, M[1], c11.amber, 2.6))
  parts.push(mech1ATxt(M[0] - 128, M[1] + 18, o.fLab, 12.5, c11.amber, 'end'))
  // a small motion tick to show the tendency friction opposes
  parts.push(mech1AArrow(M[0] - 44, M[1] + 44, M[0] - 4, M[1] + 44, c11.faint, 2))
  parts.push(mech1ATxt(M[0] + 66, M[1] + 48, 'tendency to slide', 11, c11.mid, 'start'))
  if (o.note) parts.push(mech1ATxt(320, 408, o.note, 12, c11.tealInk))
  return mech1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 + solution reuse — the incline decomposition (parametric)        */
/* ------------------------------------------------------------------ */
const mech1AIncline = (o: {
  aria: string
  theta: number // degrees
  wLab: string
  alongLab: string
  normLab: string
  nLab?: string
  pullLab?: string
  fricLab?: string
  blockLab?: string
  note?: string
}): string => {
  const W = 640, H = 460
  const th = rad(o.theta)
  const B: [number, number] = [86, 396]
  const A: [number, number] = [544, 396 - 458 * Math.tan(th)]
  const u: [number, number] = [(B[0] - A[0]) / 458 / Math.cos(th), (B[1] - A[1]) / 458 / Math.cos(th)] // down-slope (screen)
  const v: [number, number] = [Math.sin(th), Math.cos(th)] // into the slope
  const t = 0.42
  const P: [number, number] = [B[0] + t * (A[0] - B[0]), B[1] + t * (A[1] - B[1])]
  const parts: string[] = []
  // ground + slope
  parts.push(mech1ALine(40, B[1], 600, B[1], c11.ink, 2.6))
  parts.push(mech1ALine(B[0], B[1], A[0], A[1], c11.ink, 2.6))
  // angle arc + label at B
  parts.push(mech1AArc(B[0] + 56, B[1], 40, 0, -th, c11.amber, 2.2))
  parts.push(mech1ATxt(B[0] + 106, B[1] - 14, `${o.theta}\u00b0`, 12.5, c11.amber))
  // block (rotated square) on the slope at P
  parts.push(`<g transform="rotate(${(-o.theta).toFixed(2)} ${P[0].toFixed(1)} ${P[1].toFixed(1)})">${mech1ABox(P[0] - 34, P[1] - 46, 68, 46, c11.panel2, c11.orange, 6)}</g>`)
  if (o.blockLab) parts.push(mech1ATxt(P[0] + 4, P[1] - 24, o.blockLab, 12, c11.orange))
  // weight arrow straight down from the block centre
  parts.push(mech1AArrow(P[0], P[1], P[0], P[1] + 108, c11.orange, 2.8))
  parts.push(mech1ATxt(P[0] + 14, P[1] + 128, o.wLab, 12.5, c11.orange, 'start'))
  // component: along the slope (down-slope, dashed) + right-angle tick
  const aL = 128
  parts.push(mech1AArrow(P[0], P[1], P[0] + u[0] * aL, P[1] + u[1] * aL, c11.amber, 2.4))
  parts.push(mech1ATxt(P[0] + u[0] * aL + 24, 420, o.alongLab, 12, c11.amber, 'middle'))
  // component: into the slope (dashed)
  const nL = 104
  parts.push(mech1AArrow(P[0], P[1], P[0] + v[0] * nL, P[1] + v[1] * nL, c11.amber, 2.4))
  parts.push(mech1ATxt(P[0] + v[0] * (nL + 30) + 92, P[1] + v[1] * (nL + 26) - 30, o.normLab, 12, c11.amber))
  // right-angle mark between the two components
  const mx = P[0] + u[0] * 16 + v[0] * 16, my = P[1] + u[1] * 16 + v[1] * 16
  parts.push(mech1ALine(P[0] + u[0] * 16, P[1] + u[1] * 16, mx, my, c11.sep, 1.6) + mech1ALine(mx, my, P[0] + v[0] * 16, P[1] + v[1] * 16, c11.sep, 1.6))
  // normal reaction out of the slope
  if (o.nLab) {
    parts.push(mech1AArrow(P[0], P[1], P[0] - v[0] * 112, P[1] - v[1] * 112, c11.green, 2.8))
    parts.push(mech1ATxt(P[0] - v[0] * 140, P[1] - v[1] * 128, o.nLab, 12.5, c11.green, 'middle'))
  }
  // pull up the slope (cable), friction up the slope (rough case)
  if (o.pullLab) {
    parts.push(mech1AArrow(P[0] - u[0] * 44, P[1] - u[1] * 44, P[0] - u[0] * 44 + Math.cos(th) * 118, P[1] - u[1] * 44 - Math.sin(th) * 118, c11.tealInk, 2.8))
    parts.push(mech1ATxt(P[0] - u[0] * 44 + Math.cos(th) * 180, P[1] - u[1] * 44 - Math.sin(th) * 118 - 36, o.pullLab, 12.5, c11.tealInk, 'middle'))
  }
  if (o.fricLab) {
    parts.push(mech1AArrow(P[0] + u[0] * 50, P[1] + u[1] * 50, P[0] + u[0] * 50 - Math.cos(th) * 96, P[1] + u[1] * 50 - Math.sin(th) * 96, c11.red, 2.6))
    parts.push(mech1ATxt(P[0] + u[0] * 50 - Math.cos(th) * 118, P[1] + u[1] * 50 - Math.sin(th) * 106, o.fricLab, 12, c11.red, 'middle'))
  }
  if (o.note) parts.push(mech1ATxt(320, 454, o.note, 12, c11.tealInk))
  return mech1ASvg(W, H + 12, o.aria, parts)
}

const rad = (deg: number): number => (deg * Math.PI) / 180

/* ------------------------------------------------------------------ */
/* F3 + solution reuse — the action-reaction pair (parametric)         */
/* ------------------------------------------------------------------ */
const mech1APair = (o: {
  aria: string
  bookLab: string
  nLab: string
  pressLab: string
  wLab: string
  earthLab: string
  note?: string
}): string => {
  const W = 640, H = 470
  const parts: string[] = []
  // the table
  parts.push(mech1ABox(180, 268, 280, 66, c11.panel, c11.green, 8))
  parts.push(mech1ALine(150, 334, 490, 334, c11.ink, 2.6))
  // the book
  parts.push(mech1ABox(258, 204, 124, 64, c11.panel2, c11.orange, 6))
  parts.push(mech1ATxt(320, 242, o.bookLab, 12.5, c11.orange))
  // contact pair at the interface: table pushes book UP, book presses table DOWN
  parts.push(mech1AArrow(392, 240, 392, 168, c11.green, 2.8))
  parts.push(mech1ATxt(400, 164, o.nLab, 12, c11.green, 'start'))
  parts.push(mech1AArrow(392, 292, 392, 360, c11.green, 2.8))
  parts.push(mech1ATxt(400, 376, o.pressLab, 12, c11.green, 'start'))
  // gravitational pair: earth pulls book DOWN, book pulls earth UP
  parts.push(mech1AArrow(266, 236, 266, 130, c11.orange, 2.8))
  parts.push(mech1ATxt(258, 122, o.wLab, 12, c11.orange, 'end'))
  // the earth
  parts.push(`<ellipse cx="320" cy="440" rx="88" ry="22" fill="${c11.panel}" fill-opacity="0.45" stroke="${c11.teal}" stroke-width="2"/>`)
  parts.push(mech1ATxt(320, 444, 'the earth', 12, c11.tealInk))
  parts.push(mech1AArrow(238, 434, 238, 366, c11.orange, 2.8))
  parts.push(mech1ATxt(230, 396, o.earthLab, 12, c11.orange, 'end'))
  if (o.note) parts.push(mech1ATxt(320, 38, o.note, 12.5, c11.tealInk))
  return mech1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* solution reuse — the sling picture (parametric angle)               */
/* ------------------------------------------------------------------ */
const mech1ASling = (o: {
  aria: string
  theta: number
  tLab: string
  wLab: string
  ringLab?: string
  note?: string
}): string => {
  const W = 640, H = 440
  const th = rad(o.theta)
  const R: [number, number] = [320, 236]
  const L = 178
  const Ax = R[0] - L * Math.sin(th), Ay = R[1] - L * Math.cos(th)
  const Bx = R[0] + L * Math.sin(th), By = R[1] - L * Math.cos(th)
  const parts: string[] = []
  // ceiling with hatching
  parts.push(mech1ALine(Ax - 56, Ay, Bx + 56, By, c11.ink, 2.8))
  for (let i = 0; i < 14; i++) {
    const x = Ax - 50 + i * ((Bx - Ax + 100) / 13)
    parts.push(mech1ALine(x, Ay, x - 12, Ay + 14, c11.teal, 1.6))
  }
  parts.push(mech1ATxt(Bx + 66, By + 4, 'ceiling', 12, c11.tealInk, 'start'))
  // the two slings
  parts.push(mech1ALine(Ax, Ay, R[0], R[1], c11.tealInk, 2.6))
  parts.push(mech1ALine(Bx, By, R[0], R[1], c11.tealInk, 2.6))
  // tension arrows along the slings, pointing AWAY from the ring
  parts.push(mech1AArrow(R[0], R[1], R[0] - 120 * Math.sin(th), R[1] - 120 * Math.cos(th), c11.teal, 2.8))
  parts.push(mech1AArrow(R[0], R[1], R[0] + 120 * Math.sin(th), R[1] - 120 * Math.cos(th), c11.teal, 2.8))
  parts.push(mech1ATxt(R[0] - 132 * Math.sin(th) - 56 * Math.cos(th), R[1] - 120 * Math.cos(th) - 14 + 56 * Math.sin(th), o.tLab, 12, c11.tealInk))
  parts.push(mech1ATxt(R[0] + 132 * Math.sin(th) + 56 * Math.cos(th), R[1] - 120 * Math.cos(th) - 14 + 56 * Math.sin(th), o.tLab, 12, c11.tealInk))
  // the ring (the particle) + the weight
  parts.push(mech1ADot(R[0], R[1], c11.ink, 7))
  if (o.ringLab) parts.push(mech1ATxt(R[0] - 16, R[1] + 26, o.ringLab, 12, c11.ink, 'end'))
  parts.push(mech1AArrow(R[0], R[1], R[0], R[1] + 120, c11.orange, 2.8))
  parts.push(mech1ATxt(R[0] + 14, R[1] + 142, o.wLab, 12.5, c11.orange, 'start'))
  // the vertical dashed + angle arcs
  parts.push(mech1ALine(R[0], R[1], R[0], Ay - 26, c11.faint, 1.8, '5 4'))
  const av = -Math.PI / 2
  parts.push(mech1AArc(R[0], R[1], 52, av, av + th, c11.amber, 2.2))
  parts.push(mech1AArc(R[0], R[1], 52, av, av - th, c11.amber, 2.2))
  const amL = av - th / 2, amR = av + th / 2
  parts.push(mech1ATxt(R[0] + 80 * Math.cos(amL), R[1] + 80 * Math.sin(amL), `${o.theta}\u00b0`, 12, c11.amber))
  parts.push(mech1ATxt(R[0] + 80 * Math.cos(amR), R[1] + 80 * Math.sin(amR), `${o.theta}\u00b0`, 12, c11.amber))
  if (o.note) parts.push(mech1ATxt(320, 424, o.note, 12, c11.tealInk))
  return mech1ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* solution reuse — the sled census (parametric pull angle)            */
/* ------------------------------------------------------------------ */
const mech1ASled = (o: {
  aria: string
  pullDeg: number
  wLab: string
  nLab: string
  pLab: string
  pxLab: string
  pyLab: string
  fLab: string
  note?: string
}): string => {
  const W = 660, H = 440
  const th = rad(o.pullDeg)
  const M: [number, number] = [330, 240]
  const parts: string[] = []
  // ground with hatch
  parts.push(mech1ALine(60, 330, 610, 330, c11.ink, 2.8))
  for (let i = 0; i < 12; i++) {
    const x = 90 + i * 44
    parts.push(mech1ALine(x, 330, x - 12, 344, c11.teal, 1.5))
  }
  // the sled body
  parts.push(mech1ABox(M[0] - 52, M[1] - 44, 104, 74, c11.panel2, c11.orange, 10))
  parts.push(mech1ADot(M[0], M[1], c11.ink, 6))
  // weight down
  parts.push(mech1AArrow(M[0] - 26, M[1], M[0] - 26, M[1] + 128, c11.orange, 2.8))
  parts.push(mech1ATxt(M[0] - 16, M[1] + 150, o.wLab, 12, c11.orange, 'start'))
  // normal up
  parts.push(mech1AArrow(M[0] + 26, M[1], M[0] + 26, M[1] - 128, c11.green, 2.8))
  parts.push(mech1ATxt(M[0] + 36, M[1] - 122, o.nLab, 12, c11.green, 'start'))
  // the pull at angle, with dashed components
  const pl = 138
  parts.push(mech1AArrow(M[0], M[1], M[0] + pl * Math.cos(th), M[1] - pl * Math.sin(th), c11.tealInk, 2.8))
  parts.push(mech1ATxt(M[0] + pl * Math.cos(th) + 16, M[1] - pl * Math.sin(th) - 12, o.pLab, 12.5, c11.tealInk, 'start'))
  parts.push(mech1AArrow(M[0], M[1], M[0] + pl * Math.cos(th), M[1], c11.amber, 2, '6 4'))
  parts.push(mech1ATxt(M[0] + pl * Math.cos(th) / 2 + 6, M[1] + 18, o.pxLab, 11.5, c11.amber, 'middle'))
  parts.push(mech1AArrow(M[0] + pl * Math.cos(th), M[1], M[0] + pl * Math.cos(th), M[1] - pl * Math.sin(th), c11.amber, 2, '6 4'))
  parts.push(mech1ATxt(M[0] + pl * Math.cos(th) + 8, M[1] - pl * Math.sin(th) / 2, o.pyLab, 11.5, c11.amber, 'start'))
  // angle arc + label
  parts.push(mech1AArc(M[0], M[1], 48, 0, -th, c11.amber, 2))
  parts.push(mech1ATxt(M[0] + 62, M[1] - 20, `${o.pullDeg}\u00b0`, 12, c11.amber))
  // friction opposing motion
  parts.push(mech1AArrow(M[0] - 52, M[1] + 52, M[0] - 52 - 118, M[1] + 52, c11.red, 2.8))
  parts.push(mech1ATxt(M[0] - 52 - 130, M[1] + 56, o.fLab, 12, c11.red, 'end'))
  // motion tick
  parts.push(mech1AArrow(M[0] + 120, M[1] + 60, M[0] + 178, M[1] + 60, c11.faint, 2))
  parts.push(mech1ATxt(M[0] + 149, M[1] + 52, 'motion', 11, c11.mid))
  if (o.note) parts.push(mech1ATxt(330, 414, o.note, 12, c11.tealInk))
  return mech1ASvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* LESSON 1.1 — The Free-Body Diagram: the Engineer's First Instrument */
/* ================================================================== */
export const lessonMech101: Lesson = {
  id: 'mech-the-free-body-diagram-the-engineers-first-instrument',
  number: '1.1',
  title: 'The Free-Body Diagram: the Engineer\u2019s First Instrument',
  concepts: [
    'free-body diagram',
    'particle idealization',
    'rigid body',
    'newton',
    'weight',
    'tension',
    'normal force',
    'equilibrium',
  ],
  objectives: [
    'Say what mechanics studies and split it into statics and dynamics, and state the idealizations (particle, rigid body) that make the subject computable',
    'Define the newton from the second law and convert between mass, weight and the legacy kilogram-force with g = 9.80665 m/s\u00b2',
    'State Newton\u2019s three laws and use the third to keep action-reaction pairs OFF the same free-body diagram',
    'Draw the four force species \u2014 weight, tension, normal, friction \u2014 with the correct direction rule for each',
    'Produce a complete free-body diagram with the five-step checklist and audit it against the three classic mistakes',
    'Turn a free-body diagram into equilibrium equations \u03a3F = 0 and solve single-body census problems',
  ],
  prerequisites: [],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation — draw before you compute                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The engineer\u2019s first act is drawing' },
    {
      kind: 'para',
      text: 'Watch a structural engineer open a new problem. A crane must lift a shipping container; a footbridge must span a stream; a laptop charger cable must survive ten thousand bends. The untrained eye goes straight to numbers \u2014 how strong, how thick, how much material \u2014 but the engineer does something slower and stranger first: she DRAWS. Not a perspective sketch of the crane, and not a scale blueprint, but a small, almost childlike picture: one dot for the crane hook, a few straight arrows leaving it, each arrow a force with a name and a direction. That picture is called a free-body diagram, and in this book it is the first instrument \u2014 the device every single solution begins with, the way every musical performance begins with tuning.',
    },
    {
      kind: 'para',
      text: 'The claim of this lesson is blunt: the free-body diagram is not a preliminary to the engineering, it IS the engineering. Every force that matters \u2014 the weight of the load, the pull of the cable, the push of the ground, the drag of friction \u2014 has to be found, named, and pointed the right way, and if any one of them is missed, mislabelled or misplaced, the arithmetic that follows is garbage however carefully it is done. Mechanics is merciless in exactly one place: you cannot compute your way out of a wrong picture. So we shall spend this entire first lesson on the discipline of the drawing itself \u2014 what a force is, where forces hide, which direction each species of force must point, and the five-step checklist that turns a physical scene into a clean diagram.',
    },
    {
      kind: 'para',
      text: 'Statics, the subject of this book, is the study of bodies at rest under forces \u2014 the crane holding its load motionless, the bridge standing through the storm, the lamp hanging level from its two slings. Every such structure is a treaty among forces: the forces on each piece balance to zero, and the engineer\u2019s job is to read the terms of that treaty. The free-body diagram is how the treaty is read. Isolate one piece, replace everything the world does to it by labelled arrows, and the balance becomes an equation you can actually solve. The drawing habit \u2014 draw first, compute second, and never compute without the drawing \u2014 is what separates the engineer from the guesser, and it is a habit, not a talent: it is built by doing it the same correct way every time.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why a whole lesson on one skill',
      text: 'Professional mechanics courses lose more marks to faulty free-body diagrams than to faulty algebra \u2014 a missing friction arrow poisons ten correct integrations. This book therefore treats the diagram as a first-class skill with its own vocabulary (the four force species), its own procedure (the five-step checklist), and its own failure modes (the three classic mistakes). Everything in the chapters that follow \u2014 trusses, frames, machines, friction, centre of gravity \u2014 is applied free-body diagramming. Learn to draw here, and the rest of mechanics becomes bookkeeping; refuse, and it stays a maze.',
    },
    {
      kind: 'para',
      text: 'A word on where this sits in the wider library. This is the first lesson of the engineering shelf, so it assumes nothing \u2014 no prior mechanics course stands behind it. The Mathematics shelf already gave you the vector language we shall lean on informally here (components, the Pythagorean theorem, elementary trigonometry); the formal theory of vectors is carried by that shelf\u2019s linear algebra book, and the next lesson of THIS book, Lesson 1.2, develops vector addition and components in the mechanics setting. Geometry\u2019s coordinate lessons taught you to place figures on axes \u2014 the same act we perform in step (iv) of every free-body diagram below. Nothing more is presumed. What we build today is the frame on which the whole book hangs.',
    },

    /* -------------------------------------------------------------- */
    /* 2. what mechanics is — the science of forces                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'What mechanics is: forces, rest and motion' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Mechanics',
      text: 'Mechanics is said to be the science that studies the forces acting on bodies and the effects of those forces. Thus, given a body and the forces acting on it, mechanics answers two questions: how the forces hold the body in balance, and how they change the body\u2019s state of motion. The branch that treats bodies at rest \u2014 or moving with unchanging velocity \u2014 is called statics; the branch that treats bodies whose motion changes under the forces is called dynamics. This book owns statics.',
    },
    {
      kind: 'para',
      text: 'The definition deserves to be unpacked slowly, because each clause buys something. A BODY is whatever chunk of matter we choose to study \u2014 a crate, a hook, a beam, a lamp, or an idealised speck standing in for any of them. A FORCE is a push or a pull: an interaction that, acting alone, would change the body\u2019s motion \u2014 start it, stop it, speed it, slow it, or bend its path. The word EFFECT covers both great consequences of force: a body at rest can be held at rest only by forces that cancel, and a body in motion can be bent or accelerated only by forces that do not. Statics lives entirely inside the first consequence. When we say a crane holds a container, what we mean physically is that every piece of the crane \u2014 hook, cable, boom, pivot, foundation \u2014 is a body on which the surrounding world applies forces that exactly cancel.',
    },
    {
      kind: 'para',
      text: 'Statics and dynamics are not two subjects but one subject viewed from two sides, and the hinge between them is Newton\u2019s second law, which we shall meet formally below. In statics the resultant force on every studied body is zero, so nothing accelerates; in dynamics the resultant is nonzero and motion changes in proportion to it. The beautiful economy of the subject is that the ANALYSIS TOOL is identical on both sides: isolate the body, draw the free-body diagram, name the forces. Statics then closes with the condition that the arrows cancel; dynamics closes with an equation for the acceleration. So the free-body diagram you learn to draw in this lesson is the same instrument a rocket dynamicist draws \u2014 we merely use its readout differently.',
    },
    {
      kind: 'para',
      text: 'Real bodies are complicated: they bend, stretch, wear, heat up, and every atom tugs on every other. Mechanics becomes possible by idealizing \u2014 agreeing on simplified models that capture exactly what the problem at hand needs. Two idealizations matter from the first page. A PARTICLE is a body whose size can be ignored for the problem at hand: all its mass is treated as concentrated at one point, so the only thing that matters about an applied force is its magnitude, direction and point-independent line \u2014 the crane hook carrying a load behaves, for the purpose of finding cable tensions, as a particle. A RIGID BODY is a body whose size and shape matter but which never deforms: the distance between any two of its points is treated as fixed, so the crane boom \u2014 which must transmit forces from cable to pivot \u2014 is analysed as a rigid body. Neither idealization is a lie; each is a scope declaration.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The particle idealization: use it when the body is small compared with everything else in the problem, or when only the resultant of the forces matters \u2014 the hook, the ring where slings meet, a crate treated as a whole. A particle\u2019s free-body diagram is a dot with arrows, and forces may be slid anywhere along their lines of action.',
        'The rigid-body idealization: use it when the geometry of the body carries force \u2014 a beam supported at two points, a boom pivoted at a wall \u2014 so that WHERE a force is applied changes the answer. Rigid bodies arrive in Chapter 2 of the book\u2019s arc; until then, every body in this chapter is a particle.',
        'Neither idealization changes the drawing discipline: isolate the body, name every force, point every arrow correctly. The particle\u2019s diagram is simply the smallest free-body diagram there is \u2014 which is why this book begins there.',
      ],
    },
    {
      kind: 'para',
      text: 'For example, take the crane hook of the opening. Asked for the tension in each sling, we may treat hook-plus-sling-junction as a particle: three forces meet at one point, geometry of the hook is irrelevant, and the census is three arrows on a dot. Asked instead whether the crane\u2019s boom will buckle, the boom must be a rigid body: the point where the cable attaches versus the point where the pivot pushes are now different places, and the size of the boom is the whole problem. The engineer\u2019s first judgement call is always this one \u2014 which idealization does THIS question license? \u2014 and it is made before the first arrow is drawn.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the fundamental quantities and the SI                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The fundamental quantities and the SI' },
    {
      kind: 'para',
      text: 'Mechanics is built on four fundamental quantities, and everything else in the subject is defined from them. LENGTH measures extent in space; TIME measures duration; MASS measures the quantity of matter in a body \u2014 the thing that makes a loaded truck harder to start moving than a bicycle; FORCE is the push or pull, and it is not fundamental in the same deep sense as the other three \u2014 it is DEFINED through the other three by Newton\u2019s second law, which is precisely why the unit of force can be written in terms of the units of mass, length and time. The International System (SI) assigns each quantity a base unit: the metre (m) for length, the second (s) for time, the kilogram (kg) for mass \u2014 and, constructed from them, the unit of force carries its own name.',
    },
    {
      kind: 'table',
      caption: 'The four fundamental quantities of mechanics and their SI units.',
      head: ['Quantity', 'SI unit', 'Symbol', 'Measured with'],
      rows: [
        ['length', 'metre', 'm', 'rulers, tapes, surveying instruments'],
        ['time', 'second', 's', 'clocks and oscillators'],
        ['mass', 'kilogram', 'kg', 'balances (comparisons against standards)'],
        ['force', 'newton', 'N', 'spring scales and load cells, calibrated through $F = ma$'],
      ],
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The newton',
      text: 'One newton (symbol N) is said to be the force that gives a mass of one kilogram an acceleration of one metre per second squared. Thus, the defining statement of the unit is $1\\ \\text{N} = 1\\ \\text{kg}\\cdot\\text{m/s}^2$. A newton is a modest push \u2014 roughly the force of gravity on a small apple \u2014 and the definition is not a convention but a consequence: the unit of force is whatever the second law says it must be, because force is DEFINED as the thing that multiplies mass to give acceleration.',
    },
    {
      kind: 'para',
      text: 'Why must the unit of force be derived rather than chosen freely? Because the second law $F = ma$ is an equation, and equations are indifferent to decoration: if mass is in kilograms and acceleration in metres per second squared, then the force that the equation balances against is automatically the composite unit kg\u00b7m/s\u00b2. Naming that composite the newton changes nothing physical \u2014 it only saves ink. This is worth internalising early because it makes unit-checking a reliable error detector for the whole book: at the end of any solution, every term must reduce to the same composite units, and a term that does not is a mistake found before it is submitted.',
    },
    {
      kind: 'para',
      text: 'The most important force in statics is weight, and it deserves its own careful treatment. The earth pulls every body toward its centre with a force proportional to the body\u2019s mass; the proportionality constant is the acceleration a freely falling body would experience, denoted $g$. By international convention the STANDARD value is fixed exactly, so that every weight computation in every laboratory agrees: $g = 9.80665\\ \\text{m/s}^2$. Real local gravity wanders a little around this value (about 0.5 percent between equator and pole), but engineering practice \u2014 and every examination \u2014 uses the standard unless a problem states otherwise. The weight census that follows is worth memorising, because it appears in literally every problem of the chapter.',
    },
    {
      kind: 'table',
      caption: 'The weight census at standard gravity $g = 9.80665\\ \\text{m/s}^2$ \u2014 engine-verified values.',
      head: ['Mass', 'Weight $W = mg$', 'Comment'],
      rows: [
        ['1 kg', '9.80665 N', 'the anchor case: one kilogram weighs 9.80665 N exactly'],
        ['10 kg', '98.0665 N', 'multiply the anchor by ten \u2014 weight is linear in mass'],
        ['75 kg', '735.49875 N', 'a typical person \u2014 about 735 N of downward pull'],
        ['600 N (the reverse)', '61.182973 kg', 'a load cell reading 600 N corresponds to 61.182973 kg hanging from it'],
      ],
    },
    {
      kind: 'derivation',
      title: 'Weight from the second law: W = mg',
      statement: 'A body of mass $m$ falls freely near the earth with acceleration $g$ directed toward the earth\u2019s centre. The single force that produces this acceleration is the earth\u2019s pull on the body, which we name the weight $W$. Then $W = mg$, directed vertically down.',
      steps: [
        {
          label: 'Apply the second law to the freely falling body',
          formula: '\\Sigma F = m a',
          explanation: 'Newton\u2019s second law states that the resultant force on a body equals its mass times its acceleration. For the freely falling body there is exactly one force worth naming \u2014 the earth\u2019s gravitational pull \u2014 so the resultant is that pull itself.',
        },
        {
          label: 'Substitute the observed acceleration',
          formula: 'W = m \\cdot g',
          explanation: 'The observed free-fall acceleration is $g$, directed toward the earth\u2019s centre. The second law then identifies the gravitational pull: its magnitude is $mg$ and its direction is the direction of $g$ \u2014 straight down.',
        },
        {
          label: 'Fix the standard value',
          formula: 'W = m \\times 9.80665\\ \\text{N per kg}',
          explanation: 'Convention fixes $g = 9.80665\\ \\text{m/s}^2$ exactly, so one kilogram of mass weighs 9.80665 N everywhere in this book. For a 40 kg crate this gives $40 \\times 9.80665 = 392.266\\ \\text{N}$.',
        },
        {
          label: 'Note the direction rule',
          formula: '\\vec{W} = m\\vec{g},\\ \\text{vertically down}',
          explanation: 'Weight is a force like any other: it has a magnitude ($mg$), a direction (toward the earth\u2019s centre, drawn vertically down in every diagram of this book), and a point of application (the body\u2019s centre of mass). On a free-body diagram it is one arrow, never forgotten.',
        },
      ],
      result: 'The weight of a body is the earth\u2019s pull on it, of magnitude $W = mg$ with $g = 9.80665\\ \\text{m/s}^2$, directed vertically down \u2014 e.g. 1 kg weighs 9.80665 N, 75 kg weighs 735.49875 N, and a 600 N load corresponds to 61.182973 kg.',
    },
    {
      kind: 'para',
      text: 'One legacy unit deserves an honest mention because it still haunts engineering documents: the kilogram-force, written kgf, defined as the weight of one kilogram of mass at standard gravity. By the census above, $1\\ \\text{kgf} = 9.80665\\ \\text{N}$ exactly. The old unit is convenient for talking (a person \u201cweighs 75 kilos\u201d) and stubborn in old handbooks and spring-scale graduations, but it is NOT an SI unit, and in calculations it is a trap: a number in kgf silently used as if it were kilograms produces weights that are wrong by a factor of 9.80665. Convert at the door: 5.00 kgf on an old spring scale is $5.00 \\times 9.80665 = 49.03325\\ \\text{N}$, and nothing else.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution: mass is not weight',
      text: 'Mass (kilograms) is the amount of matter; weight (newtons) is the force the earth applies to it. They are proportional, not equal: $W = mg$ does the conversion, and $g = 9.80665$ is the exchange rate. The 600 N load of the census is 61.182973 kg of mass \u2014 saying \u201ca 600 kg load\u201d or \u201ca 600 N mass\u201d are both unit crimes. In every free-body diagram the arrow is the WEIGHT in newtons; the mass appears only inside the product $mg$.',
    },

    /* -------------------------------------------------------------- */
    /* 4. Newton's three laws — the ground the FBD stands on          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Newton\u2019s three laws' },
    {
      kind: 'para',
      text: 'Every rule of this book \u2014 every arrow direction, every equilibrium equation, every trap we shall warn you about \u2014 descends from three laws stated by Isaac Newton in 1687. We state them in our own words, then spend the rest of the lesson mining them for drawing discipline. The first law is the soul of statics; the second defines the newton; the third builds the pair table that keeps free-body diagrams honest.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Newton\u2019s first law (the law of equilibrium)',
      text: 'A particle stays at rest, or continues to move with constant velocity, if and only if the resultant force on it is zero. Thus, no acceleration requires and requires only that the vector sum of all forces on the particle vanishes: $\\Sigma \\vec{F} = 0$. This is THE equilibrium condition of statics \u2014 the sentence every free-body diagram exists to cash in.',
    },
    {
      kind: 'para',
      text: 'The first law does two jobs at once. As a physical statement, it kills the ancient guess that motion needs a mover: a body left alone does not slow down of its own accord \u2014 it slows down because forces (friction, drag) act on it. As an engineering tool, it converts the foggy word \u201cstable\u201d into an exact demand: for every body in this book, the arrows on its free-body diagram must CANCEL \u2014 vectorially, component by component. The lamp hangs still because two sling tensions and its weight sum to the zero vector; the crate slides to a stop because friction does NOT let the forces cancel. Statics is the study of situations where the cancellation is achieved.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Newton\u2019s second law (the law of acceleration)',
      text: 'If the resultant force on a particle is not zero, the particle accelerates in the direction of the resultant, and the magnitude of the acceleration is proportional to the resultant: $\\Sigma \\vec{F} = m\\vec{a}$. Thus, the mass $m$ is the constant of proportion \u2014 the body\u2019s resistance to having its motion changed. The unit equation $1\\ \\text{N} = 1\\ \\text{kg}\\cdot\\text{m/s}^2$ is this law read as a definition.',
    },
    {
      kind: 'para',
      text: 'In this statics chapter the second law works quietly in the background, but it still pays two visible dividends. First, the definition of the newton and the whole weight census of the previous section are its immediate consequences. Second, it tells us WHEN a body may be treated as being in equilibrium at all: a body moving at constant velocity (the sled pulled at steady speed across the snow, the crate winched up at a constant rate) has zero acceleration, so the second law with $\\vec{a} = 0$ collapses to the first law \u2014 the forces cancel exactly as if the body stood still. Moving-at-constant-speed problems are statics problems, a fact examinationiners exploit constantly.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Newton\u2019s third law (the law of action and reaction)',
      text: 'Forces always occur in pairs: if body A exerts a force on body B, then body B exerts on body A a force of equal magnitude and opposite direction. Thus, $\\vec{F}_{A\\text{ on }B} = -\\vec{F}_{B\\text{ on }A}$ \u2014 equal in magnitude, opposite in direction, and acting on DIFFERENT bodies. The two members of a pair never act on the same body, and so never appear together on one free-body diagram.',
    },
    {
      kind: 'para',
      text: 'The third law is where students lose the most marks, so we build the pair table now and refer to it forever after. Consider a 2 kg book resting on a table; the book weighs $2 \\times 9.80665 = 19.6133\\ \\text{N}$. Two action-reaction pairs are in play, and the table below states each pair\u2019s two members with their bodies spelled out. Read the pairs column by column: within each pair the forces are equal and opposite ACROSS two bodies; the two forces that balance the book (its weight and the normal force) both act ON THE BOOK \u2014 they are equal and opposite not because of the third law but because of the FIRST.',
    },
    {
      kind: 'table',
      caption: 'The action-reaction pair table for a book resting on a table (book weight 19.6133 N).',
      head: ['Pair', 'Force on body X (by Y)', 'Reaction: force on body Y (by X)', 'What the third law says'],
      rows: [
        ['gravitational', 'earth pulls book down, 19.6133 N', 'book pulls earth up, 19.6133 N', 'equal magnitude, opposite direction, bodies: book and earth'],
        ['contact', 'table pushes book up, 19.6133 N', 'book presses table down, 19.6133 N', 'equal magnitude, opposite direction, bodies: book and table'],
        ['NOT a pair', 'earth pulls book down, 19.6133 N', 'table pushes book up, 19.6133 N', 'these merely BALANCE on the same body \u2014 no law pairs them'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The action-reaction pair, drawn on two bodies. The table pushes the book up and the book presses the table down (the contact pair, green arrows); the earth pulls the book down and the book pulls the earth up (the gravitational pair, orange arrows). Each pair is equal in magnitude, opposite in direction, and spread across DIFFERENT bodies \u2014 which is why no single free-body diagram ever contains both members of a pair.',
      svg: mech1APair({
        aria: 'A book resting on a table with the two action-reaction pairs drawn: the table pushes the book up while the book presses the table down, and the earth pulls the book down while the book pulls the earth up.',
        bookLab: 'book, 2 kg',
        nLab: 'N: table pushes book up',
        pressLab: 'book presses table down',
        wLab: 'W = 19.6133 N',
        earthLab: 'book pulls earth up',
        note: 'equal magnitude, opposite direction, DIFFERENT bodies \u2014 every time',
      }),
    },
    {
      kind: 'para',
      text: 'The pair table earns its keep the moment you isolate a body. Isolate the BOOK: its free-body diagram carries the earth\u2019s pull down (19.6133 N) and the table\u2019s push up (19.6133 N) \u2014 two arrows, balancing. The REACTIONS \u2014 the book\u2019s pull on the earth, the book\u2019s press on the table \u2014 belong to the earth\u2019s and the table\u2019s diagrams, not the book\u2019s. A free-body diagram that contains both members of an action-reaction pair has silently doubled a force and will produce wrong equations. Keep the rule in your eye as you look at the figure: equal magnitude, opposite direction, different bodies \u2014 every pair, every time.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the four force species — the FBD's vocabulary               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The four force species' },
    {
      kind: 'para',
      text: 'Forces come in families, and the good news for the beginner is that in the whole of introductory statics the world does to a body can be described with just four species. Each species has a fixed ARROW RULE \u2014 a rule that tells you, without any computation, exactly which direction the arrow must point on a free-body diagram. Learn the four rules as reflexes and the drawing half of mechanics becomes mechanical in the best sense: your pencil moves correctly while your mind is free to think about the problem.',
    },
    {
      kind: 'table',
      caption: 'The four force species and their arrow rules \u2014 the vocabulary of every free-body diagram in this book.',
      head: ['Species', 'Acts along', 'Arrow points', 'Magnitude'],
      rows: [
        ['weight', 'nothing \u2014 it is action at a distance', 'toward the earth\u2019s centre: vertically down', '$mg$ with $g = 9.80665\\ \\text{m/s}^2$'],
        ['tension', 'the line of a cable, rope or sling', 'ALONG the cable, AWAY from the body (a cable only pulls)', '$T$, the same throughout a light frictionless cable'],
        ['normal force', 'the contact between two surfaces', 'perpendicular (normal) to the smooth contact surface, pushing ON the body', '$N$, whatever the balance requires'],
        ['friction', 'the contact between rough surfaces', 'ALONG the surface, opposing the tendency to slide', '$f$, up to a ceiling $f \\le \\mu N$'],
      ],
    },
    {
      kind: 'para',
      text: 'WEIGHT first. Every body near the earth is pulled toward the earth\u2019s centre; on the scale of a tabletop or a bridge span, \u201ctoward the centre\u201d is simply \u201cvertically down\u201d, the same direction at every point of the diagram. The arrow rule: one arrow, straight down, from the body\u2019s centre of mass, labelled $W = mg$. Its magnitude is never a mystery \u2014 the weight census computes it from the mass. Weight is the one force that no free-body diagram may omit, because no support, cable or contact can switch it off.',
    },
    {
      kind: 'para',
      text: 'TENSION second. A cable, rope, chain or sling can only PULL \u2014 push a rope and it goes slack. So the tension force that a cable applies to the body at its end always points ALONG the cable and AWAY from the body, from the attachment point toward the cable itself. Two honest riders: a light cable passing over a frictionless pulley carries the SAME tension throughout its length (the pulley only changes the direction of the pull, never its size \u2014 a law we shall use in Lesson 1.3), and tension is always a pull on the body you are diagramming. If your tension arrow points INTO the body along the cable, you have drawn a push \u2014 and cables cannot push.',
    },
    {
      kind: 'para',
      text: 'NORMAL force third. When two surfaces touch, each pushes the other with a force perpendicular to the touching surfaces \u2014 perpendicular because a smooth contact has no grip along its plane, only compression across it. The word \u201cnormal\u201d is the mathematician\u2019s word for perpendicular, not the opposite of \u201cabnormal\u201d. The arrow rule: on a smooth floor, the normal force on a crate points straight up; on a slope inclined at $\\theta$, it points perpendicular to the slope plane, away from the slope, INTO the body it supports. Its magnitude $N$ is not fixed by a formula in advance \u2014 it takes whatever value the equilibrium demands, which is why the normal force is almost always one of the unknowns a free-body diagram is drawn to find. On the 30-degree incline of the next section, the same 40 kg crate that weighed 392.266 N on the floor generates a normal force of only $W\\cos 30^\\circ = 339.712321\\ \\text{N}$ \u2014 the slope carries less than the full weight.',
    },
    {
      kind: 'para',
      text: 'FRICTION fourth, the only species that acts ALONG the contact surface rather than across it. Where two rough surfaces touch and one tends to slide on the other, friction acts on each body ALONG the surface, in the direction that OPPOSES the tendency to slide. Note the word tendency: friction opposes impending motion, not just motion \u2014 a crate parked on a slope is held by friction pointing up the slope even though nothing is moving. Its magnitude is bounded: friction is a reactive force, rising to exactly what equilibrium needs, but never exceeding a ceiling set by the surfaces themselves, written $f \\le \\mu N$, where $\\mu$ (the coefficient of friction) is a pure number measured for the pair of surfaces. Chapter 2 of the book\u2019s arc gives the ceiling its own lesson; today we only need the arrow rule and the bound.',
    },
    {
      kind: 'figure',
      caption: 'The four species, one picture each. Weight (orange) always points vertically down from the body; tension (teal) always points along its cable away from the body \u2014 cables only pull; the normal force (green) always points perpendicular to a smooth contact surface, pushing on the body; friction (red) always points along a rough surface against the tendency to slide, and it is capped by $f \\le \\mu N$. Four species, four reflex arrows \u2014 this is the entire vocabulary.',
      svg: (() => {
        const parts: string[] = []
        const panels: Array<[number, string, string]> = [
          [10, 'weight', 'down, magnitude mg'],
          [170, 'tension', 'along the cable, away'],
          [330, 'normal force', 'perpendicular to contact'],
          [490, 'friction', 'along, opposing slide'],
        ]
        for (const [x0, name, rule] of panels) {
          parts.push(mech1ABox(x0, 70, 146, 220, 'none', c11.faint, 10))
          parts.push(mech1ATxt(x0 + 73, 96, name, 12.5, c11.ink, 'middle', '700'))
        }
        // weight panel: body dot, arrow down
        parts.push(mech1ADot(83, 170, c11.ink, 6))
        parts.push(mech1AArrow(83, 170, 83, 250, c11.orange, 2.6))
        parts.push(mech1ATxt(83, 268, 'W = mg', 11.5, c11.orange))
        // tension panel: ceiling + cable + arrow away from body
        parts.push(mech1ALine(206, 110, 240, 110, c11.ink, 2.4))
        parts.push(mech1ADot(206, 172, c11.ink, 6))
        parts.push(mech1ALine(206, 172, 240, 110, c11.tealInk, 2.2))
        parts.push(mech1AArrow(206, 172, 229, 132, c11.teal, 2.6))
        parts.push(mech1ATxt(206, 268, 'T', 11.5, c11.tealInk))
        // normal panel: ground line + body + perpendicular arrow
        parts.push(mech1ALine(356, 250, 450, 250, c11.ink, 2.4))
        parts.push(mech1ABox(378, 214, 50, 36, c11.panel, c11.green, 5))
        parts.push(mech1AArrow(403, 214, 403, 152, c11.green, 2.6))
        parts.push(mech1ATxt(403, 268, 'N', 11.5, c11.green))
        // friction panel: ground + body + arrow along opposing motion
        parts.push(mech1ALine(516, 250, 610, 250, c11.ink, 2.4))
        parts.push(mech1ABox(538, 214, 50, 36, c11.panel, c11.green, 5))
        parts.push(mech1AArrow(563, 246, 515, 246, c11.red, 2.6))
        parts.push(mech1AArrow(575, 206, 615, 206, c11.faint, 2))
        parts.push(mech1ATxt(563, 268, 'f, motion', 11.5, c11.red))
        // rules under the panels
        parts.push(mech1ATxt(83, 310, panels[0][2], 11, c11.tealInk))
        parts.push(mech1ATxt(243, 310, panels[1][2], 11, c11.tealInk))
        parts.push(mech1ATxt(403, 310, panels[2][2], 11, c11.tealInk))
        parts.push(mech1ATxt(563, 310, panels[3][2], 11, c11.tealInk))
        parts.push(mech1ATxt(323, 344, 'four species, four reflex arrows \u2014 the vocabulary of every free-body diagram', 12, c11.ink, 'middle', '700'))
        return mech1ASvg(646, 366, 'Four small panels showing the arrow rules of the four force species: weight pointing down, tension along the cable away from the body, the normal force perpendicular to the contact surface, and friction along the surface opposing the tendency to slide.', parts)
      })(),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution: the direction is the species',
      text: 'The four arrow rules are not stylistic preferences \u2014 they are the definition of the species. An arrow labelled \u201ctension\u201d pointing into the body is not tension; an arrow labelled \u201cnormal\u201d slanting along the slope is not a normal force; a friction arrow pointing down the slope helps the slide it exists to prevent. When a diagram looks wrong, audit the arrows against the species table BEFORE redoing algebra \u2014 nine wrong answers out of ten live in an arrow, not in an equation.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE free-body diagram — the five-step checklist             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The free-body diagram: the five-step checklist' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Free-body diagram',
      text: 'A free-body diagram is said to be a sketch of a SINGLE body, isolated from its surroundings, in which every force the surroundings exert on that body is shown as a labelled arrow \u2014 and nothing else is shown. Thus, the diagram contains exactly three things: the body (as a shape or a particle dot), the forces on it (complete, labelled, correctly directed), and the axes and angles needed to resolve them. The word \u201cfree\u201d means cut free: every support, cable and contact has been REPLACED by the force it transmits, so the body stands alone with its treaty with the world written as arrows.',
    },
    {
      kind: 'para',
      text: 'The checklist turns the definition into a procedure you can run the same way every time \u2014 under exam pressure, with a cold, on a train. Five steps, in order, always:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) Isolate THE body. Decide the one body whose treaty you are reading and draw it alone \u2014 a dot if you are treating it as a particle, a clean outline if shape matters. Not the crane: the hook. Not the crane-and-the-load: the hook, OR the load, whichever the question asks. One body per diagram.',
        '(ii) Draw every APPLIED force as a labelled arrow. These are forces at a distance, chiefly the weight $W = mg$ straight down, plus any specified pull or push given in the problem. Label each with its symbol and, when known, its value.',
        '(iii) Replace each support or contact by its force species. Cut every cable and draw its tension along the cable away from the body; touch every smooth surface and draw the normal perpendicular to it; roughen any surface with a tendency to slide and draw friction along it opposing that tendency. Each replaced support contributes exactly as many arrows as the physics allows \u2014 a smooth floor one (normal), a rough floor two (normal and friction), a cable one (tension).',
        '(iv) Add axes and angles. Choose convenient $x$ and $y$ axes (aligned with the expected motion or with the slope), mark every angle a force makes with an axis, and mark the geometry angles of the problem. This is the geometry lesson\u2019s coordinate habit, imported into mechanics.',
        '(v) Mark knowns and unknowns. Write the known magnitudes on their arrows and a distinct symbol on every unknown; count the unknowns. The count is the promise of the problem \u2014 you will need exactly that many independent equilibrium equations, and the next lesson supplies them.',
      ],
    },
    {
      kind: 'para',
      text: 'The census figure below shows the finished product for a pulled crate \u2014 the same census the worked Illustrations will solve. One dot, four arrows, every arrow a species from the table, every label a symbol the equations can use. If your diagram looks like the physical scene (wheels, snow, a person pulling) it is a picture, not a free-body diagram; strip it back to the dot and the arrows.',
    },
    {
      kind: 'figure',
      caption: 'The particle census \u2014 a finished free-body diagram. The body is a dot (the particle idealization); the four arrows are the four species: weight W = mg straight down (orange), the normal force N perpendicular to the floor (green), the cable tension T along the cable away from the body (teal), and friction f along the floor against the tendency to slide (red). Four arrows, four names, one treaty \u2014 the whole idea in one picture.',
      svg: mech1ACensus({
        aria: 'A free-body diagram of a crate as a particle dot with four labelled arrows: weight W equals m g pointing down, normal force N pointing up, tension T pointing up and right along the cable, and friction f pointing left opposing the tendency to slide right.',
        wLab: 'W = mg',
        nLab: 'N',
        tLab: 'T',
        fLab: 'f',
        note: 'the five-step checklist, drawn as four arrows',
      }),
    },
    {
      kind: 'para',
      text: 'Three classic mistakes account for nearly every wrong free-body diagram, and the checklist is built to catch each one. The MISSING FORCE: some arrow is left out \u2014 most often friction (\u201cit is barely moving\u201d), the normal force on a slope (\u201cthe slope surely pushes\u201d), or a second cable \u2014 and the balance equations then lie. The INVENTED FORCE: an arrow appears with no species \u2014 the infamous \u201cma force\u201d drawn backwards on a decelerating body, a \u201ccentifugal\u201d arrow on a body that is not in a rotating frame, or the weight drawn TWICE (once at the centre, once at the contact). The WRONG-WAY ARROW: a force that exists is pointed against its species rule \u2014 tension pulling into the body, friction aiding the slide, the normal force slanting along the floor. Audit every diagram with three questions: is every arrow a species? is every species present? does every arrow obey its rule?',
    },
    {
      kind: 'para',
      text: 'The incline decomposition below is worth a slow read because it carries the geometry that half of this chapter\u2019s exercises live on. The weight $W$ points straight down \u2014 the species rule does not bend on a slope \u2014 but the SLOPE\u2019S directions are what the contact cares about: perpendicular to the slope plane the weight\u2019s component is $W\\cos\\theta$ (the part the normal force must answer), and along the slope plane it is $W\\sin\\theta$ (the part that tries to slide the body, which friction or a cable must answer). For the 40 kg crate at $\\theta = 30^\\circ$: $W = 40 \\times 9.80665 = 392.266\\ \\text{N}$, the along-slope component is $W\\sin 30^\\circ = 196.133\\ \\text{N}$, and the perpendicular component is $W\\cos 30^\\circ = 339.712321\\ \\text{N}$ \u2014 engine-verified values that Illustration 2 and Exercise 11 will use verbatim.',
    },
    {
      kind: 'figure',
      caption: 'The incline decomposition. A 40 kg crate on a 30-degree incline: the weight 392.266 N points straight down; resolved along the slope\u2019s directions it splits into W sin 30\u00b0 = 196.133 N trying to slide the crate down-slope, and W cos 30\u00b0 = 339.712321 N pressing it into the slope (the part the normal force answers). The two components recombine by Pythagoras: 196.133\u00b2 + 339.712321\u00b2 = 392.266\u00b2.',
      svg: mech1AIncline({
        aria: 'A 40 kg crate on a 30 degree incline with its weight 392.266 newtons pointing straight down, resolved into a dashed component W sin 30 degrees equal to 196.133 newtons along the slope and a dashed component W cos 30 degrees equal to 339.712321 newtons perpendicular into the slope, with the normal force N perpendicular out of the slope.',
        theta: 30,
        wLab: 'W = 392.266 N',
        alongLab: 'W sin 30\u00b0 = 196.133 N',
        normLab: 'W cos 30\u00b0 = 339.712321 N',
        nLab: 'N = W cos 30\u00b0',
        blockLab: '40 kg',
        note: 'weight stays vertical down; the slope\u2019s directions split it',
      }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the component split matters before any equation appears',
      text: 'The incline decomposition is pure geometry \u2014 similar triangles from the slope angle \u2014 and yet it does the engineering work of the whole incline family: the normal force, the cable pull that holds the crate, and the friction that replaces the cable are each read straight off the two components. When you reach the worked Illustrations, notice that NO new physics appears there \u2014 only this picture, this split, and the equilibrium sentence of the next section. That is the shape of every statics solution: the drawing does the thinking, the algebra does the typing.',
    },

    /* -------------------------------------------------------------- */
    /* 6b. from pictures to equations — the equilibrium condition     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From pictures to equations: the equilibrium condition' },
    {
      kind: 'para',
      text: 'The first law told us what equilibrium IS; the free-body diagram tells us what equilibrium IS WRITTEN AS. Since the vector sum of the arrows must be zero, and a vector sum is computed component-wise along the chosen axes, the single vector sentence $\\Sigma \\vec{F} = 0$ becomes two ordinary algebra sentences \u2014 one per axis. This translation step is where the free-body diagram pays its rent: the axes and angles of step (iv) are exactly what each component needs.',
    },
    {
      kind: 'derivation',
      title: '\u03a3F = 0: the equilibrium condition in components',
      statement: 'A particle is in equilibrium if and only if the resultant of all forces on it is zero. Resolve every force into components along two perpendicular axes $x$ and $y$; then the vector condition $\\Sigma \\vec{F} = 0$ is equivalent to the pair of scalar equations $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$.',
      steps: [
        {
          label: 'Start from the first law',
          formula: '\\Sigma \\vec{F} = \\vec{0}',
          explanation: 'Equilibrium means no acceleration, and the second law with $\\vec{a} = \\vec{0}$ forces the resultant of the arrows on the free-body diagram to vanish as a VECTOR \u2014 magnitude and direction both.',
        },
        {
          label: 'Resolve along the axes',
          formula: '\\Sigma \\vec{F} = \\left(\\Sigma F_x\\right)\\hat{\\imath} + \\left(\\Sigma F_y\\right)\\hat{\\jmath}',
          explanation: 'Each arrow contributes its $x$-component and its $y$-component \u2014 magnitude times the cosine of the angle to the respective axis \u2014 and components along the two independent directions add separately.',
        },
        {
          label: 'A zero vector has two zero components',
          formula: '\\Sigma F_x = 0, \\qquad \\Sigma F_y = 0',
          explanation: 'The only way a vector sum can be the zero vector is for each component sum to vanish. The vector sentence is therefore EXACTLY the pair of scalar equations \u2014 no stronger, no weaker.',
        },
        {
          label: 'Count the pay-off',
          formula: '2\\ \\text{equations per particle}',
          explanation: 'A particle in a plane yields two independent equilibrium equations, so a free-body diagram may contain at most two unknowns to be solvable on its own \u2014 the count promised by checklist step (v).',
        },
      ],
      result: 'For every particle in equilibrium: $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$ \u2014 two scalar equations that the free-body diagram\u2019s arrows, axes and angles feed directly.',
    },
    {
      kind: 'para',
      text: 'Note what the boxed equations do NOT contain: there is no term for the body\u2019s weight beyond the weight arrow already on the diagram, no term for \u201cmotion\u201d (there is none \u2014 equilibrium means none), and no term for the reaction forces the body exerts on the world (third-law pairs live on OTHER bodies\u2019 diagrams). Every symbol in the two equations is an arrow on the one free-body diagram \u2014 which is the deepest reason the diagram must be complete before the equations are written. A missing arrow is a missing term; an invented arrow is an extra term; either way the equations solve faithfully for the wrong picture.',
    },

    /* -------------------------------------------------------------- */
    /* 7. worked Illustrations — the three exam shapes                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The checklist in action: three worked chains' },
    {
      kind: 'para',
      text: 'Theory ends; the drill begins. The three Illustrations below are the three shapes in which this material is examined. The first hangs a lamp from two slings and reads the tension from the vertical balance \u2014 the symmetric-sling census. The second parks a crate on a smooth incline and extracts the pull and the normal force from the incline decomposition \u2014 the slope census. The third pulls a sled across snow at constant speed and shows the full four-species census with the angle read \u2014 the friction census. In each, the free-body diagram comes FIRST, drawn by the five steps, and the equations afterwards are almost an afterthought: that is the correct order of mechanics.',
    },
    {
      kind: 'example',
      title: 'A lamp of weight 25 N hangs from a ring by two identical slings, each making 45\u00b0 with the vertical. Find the tension in each sling, and the horizontal squeeze on the ring.',
      steps: [
        'Sol. Isolate the RING (particle idealization \u2014 the ring is small and all three forces meet at it). Draw the census by the checklist: the lamp\u2019s weight 25 N straight down through the ring, and two sling tensions, each along its sling pointing AWAY from the ring, at 45\u00b0 either side of the vertical.',
        'Now, resolve along the vertical: each tension contributes $T\\cos 45^\\circ$ upward, so the vertical balance $\\Sigma F_y = 0$ reads $2T\\cos 45^\\circ = 25$.',
        'Take $\\cos 45^\\circ = 1/\\sqrt{2} = 0.707107$: $T = 25 / (2 \\times 0.707107) = 17.677670\\ \\text{N}$ \u2014 each sling carries more than half the weight, the price of the angle.',
        'Check by the horizontal balance: each tension contributes $T\\sin 45^\\circ = 12.5\\ \\text{N}$ sideways, and the two horizontal components cancel left against right \u2014 consistent.',
        'Hence each sling pulls with $T = 17.677670\\ \\text{N}$, and the two pulls squeeze the ring horizontally with 12.5 N on each side, cancelling as a pair.',
      ],
      figures: [
        {
          caption: 'The sling census for the 25 N lamp: the ring drawn as a particle with the weight 25 N down and two tensions of 17.677670 N along the slings at 45\u00b0 either side of the vertical \u2014 verticals add to 25 N, horizontals cancel at 12.5 N each.',
          svg: mech1ASling({
            aria: 'A ring hanging from two slings at 45 degrees to the vertical with the weight 25 newtons pointing down and two tension arrows of 17.677670 newtons pointing along the slings away from the ring.',
            theta: 45,
            tLab: 'T = 17.677670 N',
            wLab: 'W = 25 N',
            ringLab: 'the ring',
            note: 'vertical: 2 \u00d7 12.5 = 25 \u00b7 horizontal: 12.5 cancels 12.5',
          }),
        },
      ],
    },
    {
      kind: 'example',
      title: 'A 40 kg crate rests on a smooth 30\u00b0 incline, held by a cable parallel to the slope. Find the tension in the cable and the normal force from the slope.',
      steps: [
        'Sol. Isolate the CRATE (particle). Census by the checklist: weight $W = 40 \\times 9.80665 = 392.266\\ \\text{N}$ straight down; tension $T$ along the cable up the slope; normal force $N$ perpendicular out of the slope (smooth contact \u2014 no friction arrow).',
        'Choose axes WITH the slope: $x$ up the incline, $y$ perpendicular out of it. Mark the angle the weight makes with the $y$-axis \u2014 it is the incline angle 30\u00b0, by similar triangles.',
        'Resolve the weight into the slope\u2019s directions: along the slope $W\\sin 30^\\circ = 392.266 \\times 0.5 = 196.133\\ \\text{N}$ (trying to slide the crate down); into the slope $W\\cos 30^\\circ = 392.266 \\times 0.866025 = 339.712321\\ \\text{N}$ (pressing the crate onto the slope).',
        'Now, the perpendicular balance $\\Sigma F_y = 0$: $N = W\\cos 30^\\circ = 339.712321\\ \\text{N}$ \u2014 the slope pushes with only this part of the weight, less than the full 392.266 N.',
        'And the along-slope balance $\\Sigma F_x = 0$: $T = W\\sin 30^\\circ = 196.133\\ \\text{N}$ \u2014 the cable answers exactly the sliding component.',
        'Check by Pythagoras: $196.133^2 + 339.712321^2 = 392.266^2$ \u2014 the two slope-direction components recombine to the weight. Hence $T = 196.133\\ \\text{N}$ and $N = 339.712321\\ \\text{N}$.',
      ],
      figures: [
        {
          caption: 'The incline census for Illustration 2: the 40 kg crate\u2019s weight 392.266 N split along the slope\u2019s directions into 196.133 N down-slope (answered by the cable) and 339.712321 N into the slope (answered by N) \u2014 smooth contact, so no friction arrow.',
          svg: mech1AIncline({
            aria: 'A 40 kg crate on a smooth 30 degree incline held by a cable parallel to the slope with tension 196.133 newtons, the weight 392.266 newtons resolved into 196.133 along the slope and 339.712321 into the slope, and the normal force 339.712321 newtons perpendicular out of the slope.',
            theta: 30,
            wLab: 'W = 392.266 N',
            alongLab: 'W sin 30\u00b0 = 196.133 N',
            normLab: 'W cos 30\u00b0 = 339.712321 N',
            nLab: 'N = 339.712321 N',
            pullLab: 'T = 196.133 N',
            blockLab: '40 kg',
            note: 'smooth incline: tension answers the slide, the normal answers the press',
          }),
        },
      ],
    },
    {
      kind: 'example',
      title: 'A 20 kg sled is pulled across level snow at CONSTANT velocity by a rope with 60 N of tension at 30\u00b0 above the horizontal. The kinetic friction coefficient between sled and snow is 0.312771. Draw the full census and verify it closes.',
      steps: [
        'Sol. Isolate the SLED (particle). Constant velocity means equilibrium \u2014 the first law applies even though the sled moves. Census by the checklist: weight $W = 20 \\times 9.80665 = 196.133\\ \\text{N}$ down; tension 60 N along the rope at 30\u00b0 above the horizontal; normal $N$ up; friction $f$ along the snow opposing the motion (so pointing backwards).',
        'Read the angle: the rope\u2019s horizontal component is $60\\cos 30^\\circ = 51.961524\\ \\text{N}$ and its vertical component is $60\\sin 30^\\circ = 30\\ \\text{N}$ \u2014 the pull both drags forward AND lifts.',
        'Now, the vertical balance $\\Sigma F_y = 0$: $N + 30 = 196.133$, so $N = 166.133\\ \\text{N}$ \u2014 the lift has lightened the sled by 30 N; the snow pushes less than the full weight.',
        'And the horizontal balance $\\Sigma F_x = 0$: friction must answer the dragging component, $f = 51.961524\\ \\text{N}$ \u2014 and the ceiling check $f \\le \\mu N$ gives $\\mu N = 0.312771 \\times 166.133 = 51.961524\\ \\text{N}$, exactly the friction equilibrium demands: the sled is on the verge.',
        'Check the closure: vertical $166.133 + 30 - 196.133 = 0$ and horizontal $51.961524 - 51.961524 = 0$ \u2014 both sums exactly zero.',
        'Hence the census closes with $N = 166.133\\ \\text{N}$ and $f = 51.961524\\ \\text{N}$: four arrows, two equations, one treaty honoured \u2014 the drawing did the thinking.',
      ],
      figures: [
        {
          caption: 'The sled census for Illustration 3: weight 196.133 N down, normal 166.133 N up, the 60 N pull at 30\u00b0 split into 51.961524 N forward and 30 N lift, and friction 51.961524 N backwards \u2014 the full four-species treaty, closing to zero on both axes.',
          svg: mech1ASled({
            aria: 'A sled on snow pulled at constant velocity by a 60 newton rope at 30 degrees above the horizontal: weight 196.133 newtons down, normal 166.133 newtons up, friction 51.961524 newtons backwards, and the pull split into 51.961524 forward and 30 upward.',
            pullDeg: 30,
            wLab: 'W = 196.133 N',
            nLab: 'N = 166.133 N',
            pLab: '60 N',
            pxLab: '51.961524 N',
            pyLab: '30 N',
            fLab: 'f = 51.961524 N',
            note: 'constant velocity = equilibrium: the first law reads the moving sled',
          }),
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 8. exam callout                                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the FBD is the marks',
      text: 'Three standing instructions for every mechanics paper. DRAW FIRST: no equation before the free-body diagram \u2014 many mark schemes award explicit marks for the diagram itself, and a correct diagram with a slipped sum still earns partial credit, while a lucky sum on a wrong diagram earns none. COUNT ARROWS: after drawing, count the arrows against the checklist \u2014 every contact a normal (+ friction if rough), every cable a tension, one weight, every applied load; a count that mismatches the physical scene is a missing or invented force. NAME EVERY UNKNOWN before solving: $T$, $N$, $f$ with a distinct symbol each, and stop when you have as many equations as unknowns. And the conversion trap: $1\\ \\text{kgf} = 9.80665\\ \\text{N}$ \u2014 a \u201c50 kg\u201d load must become $50 \\times 9.80665 = 490.3325\\ \\text{N}$ before it touches a diagram; examiners set kgf data precisely to catch the unit-blind.',
    },

    /* -------------------------------------------------------------- */
    /* 9. terms + formula cards                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'free-body diagram', def: 'A sketch of a SINGLE isolated body in which every force the surroundings exert on it is a labelled arrow, plus the axes and angles needed to resolve them \u2014 the first instrument of mechanics.' },
        { term: 'particle idealization', def: 'Treating a body as all its mass concentrated at one point, licensed when size is irrelevant to the question; the free-body diagram is then a dot with arrows.' },
        { term: 'rigid body', def: 'The idealization of a body whose size and shape matter but never deform \u2014 distances between its points are fixed; the crane boom, the beam, the frame.' },
        { term: 'newton', def: 'The SI unit of force: $1\\ \\text{N} = 1\\ \\text{kg}\\cdot\\text{m/s}^2$, the force that accelerates 1 kg at 1 m/s\u00b2 \u2014 defined by the second law, not chosen freely.' },
        { term: 'weight', def: 'The earth\u2019s pull on a body: $W = mg$ with $g = 9.80665\\ \\text{m/s}^2$, directed vertically down; 1 kg weighs 9.80665 N.' },
        { term: 'tension', def: 'The force a cable, rope or sling applies along its line, pointing AWAY from the body it holds \u2014 a cable can only pull, never push.' },
        { term: 'normal force', def: 'The push a contact surface applies perpendicular to itself, of magnitude $N$ that equilibrium demands; on a slope it carries only $W\\cos\\theta$ of the weight.' },
        { term: 'equilibrium', def: 'The state in which the resultant force on a body is zero, written $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$ for a particle in a plane \u2014 rest and constant velocity both qualify.' },
      ],
    },
    {
      kind: 'formula',
      name: 'Weight from mass',
      latex: 'W = mg,\\quad g = 9.80665\\ \\text{m/s}^2',
      note: 'the earth\u2019s pull, vertically down; 1 kg \u2192 9.80665 N, 10 kg \u2192 98.0665 N, 75 kg \u2192 735.49875 N, 600 N \u2194 61.182973 kg',
    },
    {
      kind: 'formula',
      name: 'The newton (SI definition of force)',
      latex: '1\\ \\text{N} = 1\\ \\text{kg}\\cdot\\text{m/s}^2',
      note: 'derived from $F = ma$, not chosen; and the legacy conversion $1\\ \\text{kgf} = 9.80665\\ \\text{N}$',
    },
    {
      kind: 'formula',
      name: 'The five-step FBD checklist',
      latex: '\\text{(i) isolate} \\to \\text{(ii) applied forces} \\to \\text{(iii) supports} \\to \\text{(iv) axes} \\to \\text{(v) knowns}',
      note: 'isolate THE body; draw every applied force; replace each support by its species; add axes and angles; mark knowns and unknowns',
    },
    {
      kind: 'formula',
      name: 'Weight components on an incline',
      latex: 'W\\sin\\theta\\ \\text{(along)},\\quad W\\cos\\theta\\ \\text{(into the slope)}',
      note: 'for the 40 kg crate at 30\u00b0: 196.133 N along, 339.712321 N into the slope; Pythagoras recombines them',
    },
    {
      kind: 'formula',
      name: 'The equilibrium condition',
      latex: '\\Sigma F_x = 0,\\qquad \\Sigma F_y = 0',
      note: 'the first law in components \u2014 two equations per particle; friction\u2019s ceiling rides alongside: $f \\le \\mu N$',
    },

    /* -------------------------------------------------------------- */
    /* 10. self-check quiz (key [1,2,0,3,1])                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The SI unit of force is defined by \u2014',
          options: [
            '1 N = 1 g\u00b7cm/s\u00b2, the old CGS unit called the dyne',
            '1 N = 1 kg\u00b7m/s\u00b2 \u2014 the force that accelerates a 1 kg mass at 1 m/s\u00b2',
            '1 N = 1 kg\u00b7m/s, the unit that measures momentum per second',
            '1 N = 9.80665 kgf, fixed by the standard weight of a kilogram',
          ],
          answer: 1,
          explain: 'The newton is not chosen freely \u2014 it is read off the second law: force is what multiplies mass (kg) to give acceleration (m/s\u00b2), so the composite unit kg\u00b7m/s\u00b2 IS the newton. Option (a) is a different system\u2019s unit (the dyne, 1 g\u00b7cm/s\u00b2 = 0.00001 N) \u2014 true about the dyne, false about the newton. Option (c) drops the per-second-squared: kg\u00b7m/s is momentum, not force \u2014 the missing squared metre-per-second is exactly the difference between push and shove. Option (d) reverses the conversion: 1 kgf = 9.80665 N, not 9.80665 kgf; and in any case the newton\u2019s definition comes from $F = ma$, not from gravity.',
        },
        {
          q: 'A crate rests on a floor. The action-reaction pair to the crate\u2019s weight is \u2014',
          options: [
            'the normal force of the floor on the crate, being equal and opposite to the weight',
            'the friction force between crate and floor, which opposes sliding',
            'the gravitational pull the crate exerts on the earth \u2014 equal in magnitude, opposite in direction, acting on a DIFFERENT body',
            'nothing \u2014 a weight has no reaction because gravity is not a contact force',
          ],
          answer: 2,
          explain: 'The third law pairs a force with its partner on the OTHER body of the interaction. The weight is the earth pulling the crate down; its pair is the crate pulling the earth up \u2014 equal magnitude, opposite direction, different bodies. Option (a) is the classic trap: the normal force equals the weight here, but both act ON THE CRATE \u2014 they balance by the FIRST law, they are not third-law partners (and on a slope the normal force does not even equal the weight). Option (b) acts along the contact and is unrelated to the weight\u2019s pair. Option (d) contradicts the third law itself: every force has a partner, contact or not.',
        },
        {
          q: 'A crate is lifted by a cable. On the crate\u2019s free-body diagram, the tension arrow is drawn \u2014',
          options: [
            'along the cable, pointing away from the crate \u2014 a cable can only pull',
            'along the cable, pointing toward the crate, since the cable carries the crate down',
            'perpendicular to the cable, in the direction the crate is about to move',
            'in any convenient direction, because tension is a scalar quantity',
          ],
          answer: 0,
          explain: 'A cable, rope or sling can only PULL: push a rope and it goes slack. The force it applies to the body therefore points along the cable and away from the body \u2014 toward the cable\u2019s other end. Option (b) draws a push where physics allows only a pull \u2014 an arrow against the species rule. Option (c) invents a perpendicular tension, which would describe a stiff rod or a rail, never a flexible cable. Option (d) confuses the tension\u2019s MAGNITUDE (which is a number) with the force itself: tension is a force \u2014 a vector with a fixed, non-negotiable line of action.',
        },
        {
          q: 'A crate sits on a smooth 30\u00b0 incline. The component of its weight ALONG the slope is \u2014',
          options: [
            'W = mg itself \u2014 the whole weight acts along the slope',
            'W cos 30\u00b0, since the cosine takes the along-slope part',
            'W tan 30\u00b0, since the slope steepens the pull',
            'W sin 30\u00b0 \u2014 for the 40 kg crate, 196.133 N along the slope',
          ],
          answer: 3,
          explain: 'The along-slope direction makes the angle 90\u00b0 minus the incline angle with the weight\u2019s vertical line, and the component along it is $W\\sin\\theta$: for $\\theta = 30^\\circ$, $W\\sin 30^\\circ = 0.5\\,W$ \u2014 for the 40 kg crate, $0.5 \\times 392.266 = 196.133$ N. Option (a) forgets the split: on a slope only PART of the weight slides the body. Option (b) picks the wrong function \u2014 $W\\cos 30^\\circ = 339.712321$ N is the INTO-THE-SLOPE component, the part the normal force answers. Option (c) has no geometric meaning here: no triangle in the decomposition carries a tangent. The engine pins all three numbers: 392.266, 196.133, 339.712321.',
        },
        {
          q: 'Which of the following legitimately belongs ON the isolated body\u2019s free-body diagram?',
          options: [
            'the force the body exerts on its support \u2014 every reaction should be shown',
            'the weight of the body \u2014 the earth\u2019s pull ON the body, drawn vertically down',
            'the mass of the body, drawn as a downward arrow labelled in kilograms',
            'the body\u2019s inertia, drawn as an arrow opposite the direction of motion',
          ],
          answer: 1,
          explain: 'A free-body diagram carries exactly the forces the world applies TO the body \u2014 and the weight (the earth\u2019s pull on the body, $W = mg$ in newtons, vertically down) is the one force no diagram may omit. Option (a) draws the third-law partners of the body\u2019s own forces \u2014 they belong to OTHER bodies\u2019 diagrams; putting them here doubles forces and corrupts the balance. Option (c) commits the mass-weight crime: mass is in kilograms and is not a force at all \u2014 the arrow would be $W = mg$ in newtons. Option (d) invents a force with no species: inertia is the body\u2019s resistance to acceleration, not a push or pull applied by anything.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1–L6, full Cengage chains)          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises \u2014 the free-body diagram',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Using $g = 9.80665\\ \\text{m/s}^2$, compute the weight in newtons of (i) a 10 kg bag of cement and (ii) a 75 kg person. Then state the arrow each weight becomes on a free-body diagram.',
              solution: [
                'Sol. Weight is the earth\u2019s pull, of magnitude $W = mg$ directed vertically down \u2014 one arrow per body, from its centre of mass.',
                'Take (i): $W = 10 \\times 9.80665 = 98.0665\\ \\text{N}$.',
                'Take (ii): $W = 75 \\times 9.80665 = 735.49875\\ \\text{N}$.',
                'Check linearity: doubling the mass doubles the weight \u2014 10 kg gives exactly ten times the 1 kg anchor of 9.80665 N \u2014 consistent.',
                'Hence (i) 98.0665 N and (ii) 735.49875 N \u2014 each drawn as a single arrow pointing straight down, labelled in newtons (never in kilograms).',
              ],
              answer: '(i) $98.0665\\ \\text{N}$; (ii) $735.49875\\ \\text{N}$ \u2014 both drawn as vertical down-arrows in newtons',
            },
            {
              q: 'A load cell reads 600 N as it lifts a mass at constant speed. What mass hangs from it? (Use the standard $g$.)',
              solution: [
                'Sol. Constant speed means equilibrium, so the cell\u2019s reading equals the weight of the hanging mass: $W = 600\\ \\text{N}$.',
                'Invert the weight law: $m = W / g = 600 / 9.80665$.',
                'Compute: $m = 61.182973\\ \\text{kg}$.',
                'Check by the forward law: $61.182973 \\times 9.80665 = 600\\ \\text{N}$ \u2014 the round trip closes.',
                'Hence the hanging mass is 61.182973 kg \u2014 the reverse trip through $W = mg$, which the weight census of this lesson pins exactly.',
              ],
              answer: '$m = 61.182973\\ \\text{kg}$ (the 600 N reading is a weight, and mass follows from $m = W/g$)',
            },
            {
              q: 'Name the force species at work in each scene, and state each arrow\u2019s direction rule: (i) a bucket hanging motionless on a rope; (ii) a book lying on a table; (iii) a drawer being pulled open; (iv) a skateboard rolling and slowing on rough pavement.',
              solution: [
                'Sol. Audit each scene against the four species and their arrow rules.',
                '(i) The rope applies TENSION, along the rope pointing away from the bucket; the earth applies WEIGHT, vertically down \u2014 two arrows, and they balance.',
                '(ii) The table applies a NORMAL force, perpendicular to the tabletop (straight up); the earth applies WEIGHT, straight down \u2014 smooth contact, so no friction arrow while nothing slides.',
                '(iii) The hand\u2019s pull is APPLIED tension along the handle; the runners apply a NORMAL force up; FRICTION acts along the drawer\u2019s runners opposing the pull.',
                '(iv) The rolling skateboard carries WEIGHT down, a NORMAL force up from the pavement, and \u2014 because it is slowing \u2014 FRICTION along the pavement opposite the motion.',
                'Hence: (i) tension + weight; (ii) normal + weight; (iii) tension + normal + friction; (iv) weight + normal + friction \u2014 every arrow obeying its species rule.',
              ],
              answer: '(i) tension + weight; (ii) normal + weight; (iii) tension + normal + friction; (iv) weight + normal + friction',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A lamp of weight 40 N hangs from a ring by two identical slings, each making 30\u00b0 with the vertical. Find the tension in each sling.',
              solution: [
                'Sol. Isolate the ring (particle): three forces meet at it \u2014 the 40 N weight down, and two tensions along the slings pointing away from the ring at 30\u00b0 either side of the vertical.',
                'Resolve vertically: each tension contributes $T\\cos 30^\\circ$ upward, so $2T\\cos 30^\\circ = 40$.',
                'Now, $\\cos 30^\\circ = 0.866025$, so $T = 40 / (2 \\times 0.866025) = 23.094011\\ \\text{N}$.',
                'Check horizontally: each tension contributes $T\\sin 30^\\circ = 11.547005\\ \\text{N}$ sideways, and the two cancel \u2014 consistent.',
                'Hence each sling carries $T = 23.094011\\ \\text{N}$ \u2014 more than the 20 N a vertical pair would share, the price of the 30\u00b0 spread.',
              ],
              answer: '$T = 23.094011\\ \\text{N}$ in each sling (horizontal check: 11.547005 N each side, cancelling)',
              figures: [
                {
                  caption: 'The sling census of Exercise 4: a 40 N lamp hung by two slings at 30\u00b0 to the vertical \u2014 each tension 23.094011 N, whose verticals sum to 40 N and horizontals (11.547005 N each) cancel.',
                  svg: mech1ASling({
                    aria: 'A ring hanging from two slings at 30 degrees to the vertical carrying a 40 newton lamp, with two tension arrows of 23.094011 newtons along the slings pointing away from the ring.',
                    theta: 30,
                    tLab: 'T = 23.094011 N',
                    wLab: 'W = 40 N',
                    ringLab: 'the ring',
                    note: 'vertical: 2 \u00d7 20 = 40 \u00b7 horizontal: 11.547005 cancels 11.547005',
                  }),
                },
              ],
            },
            {
              q: 'A 12 kg crate is held on a smooth 25\u00b0 incline by a rope parallel to the slope. Find the rope\u2019s tension and the normal force from the incline.',
              solution: [
                'Sol. Isolate the crate (particle). Census: weight $W = 12 \\times 9.80665 = 117.6798\\ \\text{N}$ straight down; tension $T$ up the slope; normal $N$ perpendicular out of the slope (smooth \u2014 no friction).',
                'Resolve the weight along the slope\u2019s directions: along $W\\sin 25^\\circ = 117.6798 \\times 0.422618 = 49.733633\\ \\text{N}$; into the slope $W\\cos 25^\\circ = 117.6798 \\times 0.906308 = 106.654119\\ \\text{N}$.',
                'Now, the along-slope balance: $T = 49.733633\\ \\text{N}$ \u2014 the rope answers exactly the sliding component.',
                'And the perpendicular balance: $N = 106.654119\\ \\text{N}$ \u2014 the slope carries less than the full weight because part of it slides.',
                'Check by Pythagoras: $49.733633^2 + 106.654119^2 = 117.6798^2$ \u2014 the components recombine. Hence $T = 49.733633\\ \\text{N}$ and $N = 106.654119\\ \\text{N}$.',
              ],
              answer: '$T = 49.733633\\ \\text{N}$ along the slope; $N = 106.654119\\ \\text{N}$ perpendicular to it',
              figures: [
                {
                  caption: 'The incline census of Exercise 5: a 12 kg crate on a smooth 25\u00b0 slope \u2014 weight 117.6798 N split into 49.733633 N along (answered by the rope) and 106.654119 N into the slope (answered by N).',
                  svg: mech1AIncline({
                    aria: 'A 12 kg crate on a smooth 25 degree incline held by a rope parallel to the slope: weight 117.6798 newtons resolved into 49.733633 newtons along the slope and 106.654119 newtons into the slope, with the normal force perpendicular out of the slope.',
                    theta: 25,
                    wLab: 'W = 117.6798 N',
                    alongLab: 'W sin 25\u00b0 = 49.733633 N',
                    normLab: 'W cos 25\u00b0 = 106.654119 N',
                    nLab: 'N = 106.654119 N',
                    pullLab: 'T = 49.733633 N',
                    blockLab: '12 kg',
                    note: 'smooth 25\u00b0 incline: the rope answers the slide, the slope answers the press',
                  }),
                },
              ],
            },
            {
              q: 'An old spring scale graduated in kilogram-force reads 5.00 kgf when a toolkit hangs from it. Express the hanging weight in newtons, and explain why the scale\u2019s unit is a trap in calculations.',
              solution: [
                'Sol. The kilogram-force is defined as the weight of one kilogram at standard gravity: $1\\ \\text{kgf} = 9.80665\\ \\text{N}$ exactly.',
                'Convert at the door: $W = 5.00 \\times 9.80665 = 49.03325\\ \\text{N}$.',
                'Check the sense: 5 kgf is five kilograms\u2019 worth of weight, and five kilograms weigh $5 \\times 9.80665 = 49.03325\\ \\text{N}$ \u2014 consistent.',
                'The trap: a kgf NUMBER used as if it were kilograms (or newtons) is wrong by a factor of 9.80665 \u2014 the unit measures force but wears a mass\u2019s name.',
                'Hence the toolkit weighs $49.03325\\ \\text{N}$; on a free-body diagram its arrow is 49.03325 N straight down, and the kgf figure never enters the arithmetic again.',
              ],
              answer: '$W = 5.00 \\times 9.80665 = 49.03325\\ \\text{N}$ (convert kgf at the door \u2014 the unit is force wearing a mass\u2019s name)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'An 8 kg bucket is raised up a well at CONSTANT speed by a rope passing over a frictionless pulley. What is the tension in the rope, and what does the pulley contribute?',
              solution: [
                'Sol. Constant speed means equilibrium \u2014 the first law, not the second. Isolate the bucket: weight $W = 8 \\times 9.80665 = 78.4532\\ \\text{N}$ down, tension $T$ up the rope.',
                'The vertical balance $\\Sigma F_y = 0$ reads $T = 78.4532\\ \\text{N}$.',
                'The pulley\u2019s contribution: a frictionless pulley only BENDS the rope \u2014 it changes the direction of the pull, never its magnitude, so the tension is the same 78.4532 N on both sides of it.',
                'Check: had the bucket accelerated, $T$ would differ from $W$ (the second law would price the difference) \u2014 at constant speed they must be equal.',
                'Hence $T = 78.4532\\ \\text{N}$ throughout the rope \u2014 the pulley law (uniform tension) earns its keep in Lesson 1.3\u2019s multi-cable problems.',
              ],
              answer: '$T = 78.4532\\ \\text{N}$ on both sides of the pulley (a frictionless pulley only bends the rope)',
            },
            {
              q: 'A 25 kg crate is dragged across a warehouse floor at constant velocity by a rope pulling with 80 N at 25\u00b0 above the horizontal; the kinetic friction coefficient is 0.3430. Find the normal force and the friction force, and verify the friction ceiling.',
              solution: [
                'Sol. Isolate the crate (particle); constant velocity = equilibrium. Census: weight $W = 25 \\times 9.80665 = 245.16625\\ \\text{N}$ down; pull 80 N at 25\u00b0; normal $N$ up; friction $f$ backwards along the floor.',
                'Read the angle: the pull\u2019s vertical component is $80\\sin 25^\\circ = 33.809461\\ \\text{N}$ and its horizontal component is $80\\cos 25^\\circ = 72.504623\\ \\text{N}$.',
                'Now, the vertical balance: $N + 33.809461 = 245.16625$, so $N = 211.356789\\ \\text{N}$ \u2014 the tilted rope lightens the crate.',
                'And the horizontal balance: $f = 72.504623\\ \\text{N}$ opposing the motion.',
                'Check the ceiling: $\\mu N = 0.3430 \\times 211.356789 = 72.504623\\ \\text{N} = f$ \u2014 the crate rides exactly at the friction ceiling, consistent with steady dragging.',
                'Hence $N = 211.356789\\ \\text{N}$ and $f = 72.504623\\ \\text{N}$, the four-species census closing on both axes.',
              ],
              answer: '$N = 211.356789\\ \\text{N}$; $f = 72.504623\\ \\text{N}$ (ceiling check: $0.3430 \\times 211.356789 = 72.504623$, exactly attained)',
            },
            {
              q: 'A 15 kg sled is pulled across snow at constant velocity by a rope with 50 N of tension at 40\u00b0 above the horizontal. Find the normal force and the friction force, and report the implied friction coefficient.',
              solution: [
                'Sol. Isolate the sled (particle); constant velocity = equilibrium. Census: weight $W = 15 \\times 9.80665 = 147.09975\\ \\text{N}$ down; pull 50 N at 40\u00b0; normal $N$ up; friction $f$ backwards.',
                'The pull\u2019s components: vertical $50\\sin 40^\\circ = 32.139380\\ \\text{N}$ (a strong lift \u2014 the 40\u00b0 angle), horizontal $50\\cos 40^\\circ = 38.302222\\ \\text{N}$.',
                'Now, vertical balance: $N = 147.09975 - 32.139380 = 114.960370\\ \\text{N}$ \u2014 the lift removes nearly a fifth of the contact force.',
                'And horizontal balance: $f = 38.302222\\ \\text{N}$.',
                'The implied coefficient: $\\mu = f / N = 38.302222 / 114.960370 = 0.3332$.',
                'Hence $N = 114.960370\\ \\text{N}$, $f = 38.302222\\ \\text{N}$, $\\mu = 0.3332$ \u2014 and note the teaching point: a steeper pull lowers $N$, which lowers the friction ceiling itself.',
              ],
              answer: '$N = 114.960370\\ \\text{N}$; $f = 38.302222\\ \\text{N}$; $\\mu = 0.3332$ (the steep pull lightens the contact and with it the friction ceiling)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A 2 kg book rests on a table. Draw the book\u2019s free-body diagram, compute the normal force, and list ALL action-reaction pairs touching the scene, stating for each pair the two bodies involved.',
              solution: [
                'Sol. Isolate the BOOK: two arrows only \u2014 weight $W = 2 \\times 9.80665 = 19.6133\\ \\text{N}$ down, normal force $N$ up.',
                'The vertical balance gives $N = 19.6133\\ \\text{N}$.',
                'Pair audit (the third law, across DIFFERENT bodies): gravitational pair \u2014 earth pulls book down 19.6133 N, book pulls earth up 19.6133 N.',
                'Contact pair \u2014 table pushes book up 19.6133 N, book presses table down 19.6133 N.',
                'Now, the audit\u2019s sharp edge: $W$ (down, on the book) and $N$ (up, on the book) are equal and opposite but are NOT a pair \u2014 both act on the SAME body; they balance by the first law. Each reaction lives on another body\u2019s diagram.',
                'Hence $N = 19.6133\\ \\text{N}$, with exactly two action-reaction pairs \u2014 gravitational (book\u2013earth) and contact (book\u2013table) \u2014 and none of their members share the book\u2019s diagram twice.',
              ],
              answer: '$N = 19.6133\\ \\text{N}$; pairs: book\u2013earth gravitational (19.6133 N each way) and book\u2013table contact (19.6133 N each way) \u2014 $W$ and $N$ balance but do not pair',
              figures: [
                {
                  caption: 'The pair diagram of Exercise 10: the two action-reaction pairs of a 2 kg book on a table \u2014 the contact pair (table pushes book up; book presses table down) and the gravitational pair (earth pulls book down; book pulls earth up) \u2014 equal magnitude, opposite direction, different bodies.',
                  svg: mech1APair({
                    aria: 'A 2 kg book on a table showing both action-reaction pairs: the table pushes the book up while the book presses the table down, and the earth pulls the book down while the book pulls the earth up, all at 19.6133 newtons.',
                    bookLab: 'book, 2 kg',
                    nLab: 'table pushes book up: 19.6133 N',
                    pressLab: 'presses table down: 19.6133 N',
                    wLab: 'W = 19.6133 N',
                    earthLab: 'pulls earth up: 19.6133 N',
                    note: 'balance is same-body; a pair is always two bodies',
                  }),
                },
              ],
            },
            {
              q: 'A 40 kg crate sits on a rough 30\u00b0 incline, just held from sliding by friction alone. Find the friction force and the normal force, and compute the minimum friction coefficient the surface must have.',
              solution: [
                'Sol. Isolate the crate (particle). Census: weight $W = 40 \\times 9.80665 = 392.266\\ \\text{N}$ down; normal $N$ perpendicular out of the slope; friction $f$ UP the slope (opposing the tendency to slide down).',
                'Resolve the weight: along the slope $W\\sin 30^\\circ = 196.133\\ \\text{N}$ down-slope; into the slope $W\\cos 30^\\circ = 339.712321\\ \\text{N}$.',
                'Now, the along-slope balance: $f = 196.133\\ \\text{N}$ \u2014 friction answers the whole sliding component.',
                'And the perpendicular balance: $N = 339.712321\\ \\text{N}$.',
                'The minimum coefficient: $\\mu_{min} = f / N = 196.133 / 339.712321 = 0.577350$ \u2014 which is exactly $\\tan 30^\\circ$, a coincidence of the geometry worth remembering.',
                'Hence $f = 196.133\\ \\text{N}$ up the slope, $N = 339.712321\\ \\text{N}$, and the surface needs $\\mu \\ge 0.577350$; a slicker surface (smaller $\\mu$) lets the crate slide.',
              ],
              answer: '$f = 196.133\\ \\text{N}$ up the slope; $N = 339.712321\\ \\text{N}$; $\\mu_{min} = 0.577350 = \\tan 30^\\circ$',
            },
            {
              q: 'A 60 kg passenger stands on a lift scale. Find the scale reading when the lift (i) moves upward at 1.5 m/s\u00b2, (ii) moves downward at 1.5 m/s\u00b2, (iii) moves at constant velocity. Which readings are equilibrium problems?',
              solution: [
                'Sol. Isolate the passenger: weight $W = 60 \\times 9.80665 = 588.399\\ \\text{N}$ down; the scale\u2019s normal force $N$ up. Here the vertical acceleration is NOT zero, so the SECOND law prices the difference: $N - W = ma$ (upward positive).',
                '(i) Accelerating up at $a = 1.5$: $N = W + ma = 60 \\times 9.80665 + 60 \\times 1.5 = 588.399 + 90 = 678.399\\ \\text{N}$.',
                '(ii) Accelerating down at $a = -1.5$: $N = 588.399 - 90 = 498.399\\ \\text{N}$.',
                '(iii) Constant velocity: $a = 0$, so $N = W = 588.399\\ \\text{N}$ \u2014 the first law at work; the lift\u2019s speed is irrelevant.',
                'Check the pattern: up adds, down subtracts, steady speed neither \u2014 and the symmetric pair (i)+(ii) sums to $2W$, the acceleration cancelling.',
                'Hence (i) 678.399 N, (ii) 498.399 N, (iii) 588.399 N; only (iii) is a pure equilibrium problem \u2014 but its answer equals the rest reading, the fact examiners exploit.',
              ],
              answer: '(i) $678.399\\ \\text{N}$; (ii) $498.399\\ \\text{N}$; (iii) $588.399\\ \\text{N}$ \u2014 only the constant-velocity case is equilibrium',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A 100 kg barrel is held on a smooth 15\u00b0 loading ramp by a cable parallel to the ramp. Draw the census and find the cable tension and the ramp\u2019s normal force. Why does the gentle 15\u00b0 angle make both forces nearly equal?',
              solution: [
                'Sol. Isolate the barrel (particle). Census: weight $W = 100 \\times 9.80665 = 980.665\\ \\text{N}$ down; tension $T$ up the ramp; normal $N$ perpendicular out of the smooth ramp \u2014 no friction arrow.',
                'Resolve the weight into the ramp\u2019s directions: along $W\\sin 15^\\circ = 980.665 \\times 0.258819 = 253.814779\\ \\text{N}$; into the ramp $W\\cos 15^\\circ = 980.665 \\times 0.965926 = 947.249650\\ \\text{N}$.',
                'Now, along-ramp balance: $T = 253.814779\\ \\text{N}$.',
                'And perpendicular balance: $N = 947.249650\\ \\text{N}$.',
                'Check by Pythagoras: $253.814779^2 + 947.249650^2 = 980.665^2$ \u2014 the components recombine to the weight.',
                'Hence $T = 253.814779\\ \\text{N}$ and $N = 947.249650\\ \\text{N}$; at 15\u00b0 the slide-share $\\sin 15^\\circ = 0.2588$ is small and the press-share $\\cos 15^\\circ = 0.9659$ is large \u2014 the smaller the angle, the more the ramp carries and the less the cable does.',
              ],
              answer: '$T = 253.814779\\ \\text{N}$ along the ramp; $N = 947.249650\\ \\text{N}$ perpendicular (at 15\u00b0 the ramp carries nearly all the weight)',
            },
            {
              q: 'A lamp of weight 50 N hangs from a ring by two identical slings each making 60\u00b0 with the vertical. Show that each sling\u2019s tension equals the lamp\u2019s weight, and explain what happens as the sling angle grows toward 90\u00b0.',
              solution: [
                'Sol. Isolate the ring: the 50 N weight down, two tensions at 60\u00b0 either side of the vertical, each pointing away along its sling.',
                'Vertical balance: $2T\\cos 60^\\circ = 50$, and $\\cos 60^\\circ = 0.5$, so $2T \\times 0.5 = T = 50\\ \\text{N}$.',
                'So each sling carries $T = 50\\ \\text{N}$ \u2014 tension EQUALS the weight at 60\u00b0, because each sling contributes only half its pull vertically.',
                'General law: $T = W / (2\\cos\\theta)$; as $\\theta$ grows, $\\cos\\theta$ shrinks and $T$ grows without bound \u2014 at 90\u00b0 the formula blows up: no finite tension can hold a lamp on horizontal slings.',
                'Check the physics of the blow-up: at $\\theta = 90^\\circ$ the slings are horizontal, contributing ZERO vertical component \u2014 the vertical balance $2T\\cos 90^\\circ = 0 = 50$ is unsatisfiable, so equilibrium is impossible.',
                'Hence $T = 50\\ \\text{N}$ at 60\u00b0, and the general lesson: slack slings are kind, taut slings are brutal \u2014 the angle tax grows to infinity as the slings approach horizontal.',
              ],
              answer: '$T = 50\\ \\text{N}$ in each sling (at 60\u00b0, $\\cos 60^\\circ = 0.5$ makes each tension equal the weight); as the angle approaches 90\u00b0 the required tension grows without bound',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A rigger proposes hanging a 25 N lamp from slings at 45\u00b0, then at 60\u00b0, then at 75\u00b0 to the vertical, arguing \u201cthe weight is 25 N, so no sling ever needs more than 12.5 N plus a bit\u201d. Refute the claim with the exact tension table, and give the horizontal-squeeze argument a site engineer would make.',
              solution: [
                'Sol. Set up the general census: two slings at angle $\\theta$ to the vertical carry $W = 25\\ \\text{N}$, so the vertical balance gives $T(\\theta) = 25 / (2\\cos\\theta)$ and each sling\u2019s horizontal squeeze is $H(\\theta) = T\\sin\\theta$.',
                'Tabulate the engine-verified values: $T(45^\\circ) = 17.677670\\ \\text{N}$; $T(60^\\circ) = 25\\ \\text{N}$; $T(75^\\circ) = 48.296291\\ \\text{N}$.',
                'Now, the refutation: at 75\u00b0 each sling carries nearly DOUBLE the lamp\u2019s weight \u2014 the \u201chalf each\u201d intuition holds only for vertical slings, where $\\cos\\theta = 1$.',
                'The engineer\u2019s argument: the horizontal squeeze grows even faster \u2014 $H(75^\\circ) = 48.296291 \\times \\sin 75^\\circ = 46.650635\\ \\text{N}$, crushing inward at almost twice the weight \u2014 and as $\\theta$ approaches 90\u00b0 both $T$ and $H$ diverge (already at 89.9\u00b0 the tension exceeds 7000 N).',
                'Check the trend: 17.677670, then 25, then 48.296291 \u2014 the tension more than doubles from 45\u00b0 to 75\u00b0, exactly as $1/\\cos\\theta$ predicts.',
                'Hence the claim is refuted: $T(45^\\circ) = 17.677670\\ \\text{N}$, $T(60^\\circ) = 25\\ \\text{N}$, $T(75^\\circ) = 48.296291\\ \\text{N}$ with squeeze $46.650635\\ \\text{N}$ \u2014 sling geometry, not lamp weight, sets the load.',
              ],
              answer: '$T = 17.677670\\ \\text{N}$ (45\u00b0), $25\\ \\text{N}$ (60\u00b0), $48.296291\\ \\text{N}$ (75\u00b0); squeeze at 75\u00b0 is $46.650635\\ \\text{N}$ \u2014 the angle, not the weight, prices the rigging',
            },
          ],
        },
      ],
    },
  ],
}

/* ================================================================== */
/* lesson 1.2 — from docs/research/mech-ch01-wip/part-mech102.ts        */
/* (palette c11 + font f11 shared with lesson 1.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* mech1B SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const mech1BTxt = (
  x: number, y: number, s: string,
  size = 13, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech1BDot = (x: number, y: number, color = c11.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech1BHead = (x: number, y: number, degAngle: number, color: string, s = 9): string => {
  const a = (degAngle * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const mech1BArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2.4,
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech1BLine(x1, y1, x2, y2, color, w) + mech1BHead(x2, y2, a, color, 9)
}

const mech1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** arc on a circle from screen-angle a0 to a1 (radians; 0 = east, clockwise positive) */
const mech1BArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2,
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

/* ------------------------------------------------------------------ */
/* F1 — the parallelogram-law construction: P = 40 N, Q = 60 N at 60°  */
/* scale 3.2 px/N, origin O = (150, 340)                               */
/* ------------------------------------------------------------------ */
const mech1BPara = (o: { aria: string; rLab?: string; alphaLab?: string }): string => {
  const O: [number, number] = [150, 340]
  const k = 3.2
  const Pt: [number, number] = [O[0] + 40 * k, O[1]] // P along +x
  const Qt: [number, number] = [O[0] + 60 * k * Math.cos(Math.PI / 3), O[1] - 60 * k * Math.sin(Math.PI / 3)]
  const Rt: [number, number] = [Pt[0] + (Qt[0] - O[0]), Pt[1] + (Qt[1] - O[1])]
  const p: string[] = []
  p.push(mech1BLine(60, O[1], 560, O[1], c11.faint, 1.6, '6 5')) // baseline
  p.push(mech1BLine(O[0], O[1], Pt[0], Pt[1], c11.green, 2.8) + mech1BHead(Pt[0], Pt[1], 0, c11.green, 10))
  p.push(mech1BLine(O[0], O[1], Qt[0], Qt[1], c11.orange, 2.8) + mech1BHead(Qt[0], Qt[1], -60, c11.orange, 10))
  p.push(mech1BLine(Pt[0], Pt[1], Rt[0], Rt[1], c11.teal, 1.8, '5 4'))
  p.push(mech1BLine(Qt[0], Qt[1], Rt[0], Rt[1], c11.teal, 1.8, '5 4'))
  p.push(mech1BLine(O[0], O[1], Rt[0], Rt[1], c11.amber, 3) + mech1BHead(Rt[0], Rt[1], -36.586776, c11.amber, 11))
  p.push(mech1BDot(O[0], O[1], c11.ink, 4.5) + mech1BTxt(O[0] - 16, O[1] + 18, 'O', 13, c11.ink, 'middle', '700'))
  p.push(mech1BArc(O[0], O[1], 26, 0, -Math.PI / 3, c11.orange, 2))
  p.push(mech1BTxt(O[0] + 48 * Math.cos(-Math.PI / 6) + 14, O[1] + 48 * Math.sin(-Math.PI / 6) - 6, '60°', 12.5, c11.orange))
  p.push(mech1BArc(O[0], O[1], 96, 0, -36.586776 * Math.PI / 180, c11.amber, 2))
  p.push(mech1BTxt(O[0] + 120 * Math.cos(-18.3 * Math.PI / 180) + 30, O[1] + 120 * Math.sin(-18.3 * Math.PI / 180), o.alphaLab ?? 'α = 36.59°', 12.5, c11.amber, 'start'))
  p.push(mech1BTxt((O[0] + Pt[0]) / 2, O[1] + 20, 'P = 40 N', 13, c11.green))
  p.push(mech1BTxt((O[0] + Qt[0]) / 2 - 34, (O[1] + Qt[1]) / 2 - 6, 'Q = 60 N', 13, c11.orange, 'end'))
  p.push(mech1BTxt((O[0] + Rt[0]) / 2 + 44, (O[1] + Rt[1]) / 2 - 14, o.rLab ?? 'R = 87.18 N', 13, c11.amber, 'start'))
  p.push(mech1BTxt(320, 26, 'THE PARALLELOGRAM LAW: R IS THE DIAGONAL THROUGH O', 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(320, 400, 'place P and Q tail to tail at O; the diagonal from O is the resultant', 11.5, c11.tealInk))
  return mech1BSvg(640, 420, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F2 — resolution into components: 300 N at the 3-4-5 angle           */
/* scale 0.9 px/N, origin (140, 330)                                   */
/* ------------------------------------------------------------------ */
const mech1BCompTri = (o: { aria: string }): string => {
  const O: [number, number] = [140, 330]
  const k = 0.9
  const Fx = 240 * k, Fy = 180 * k
  const T: [number, number] = [O[0] + Fx, O[1] - Fy]
  const p: string[] = []
  p.push(mech1BLine(70, O[1], 540, O[1], c11.green, 2))
  p.push(mech1BLine(O[0], 408, O[0], 100, c11.teal, 2))
  p.push(mech1BTxt(548, O[1] + 5, 'x', 13, c11.ink, 'start'))
  p.push(mech1BTxt(O[0] - 4, 92, 'y', 13, c11.ink, 'end'))
  p.push(mech1BLine(O[0], O[1], T[0], T[1], c11.orange, 3) + mech1BHead(T[0], T[1], -36.869898, c11.orange, 11))
  p.push(mech1BLine(O[0], O[1], T[0], O[1], c11.amber, 2, '5 4') + mech1BHead(T[0], O[1], 0, c11.amber, 8))
  p.push(mech1BLine(T[0], O[1], T[0], T[1], c11.amber, 2, '5 4') + mech1BHead(T[0], T[1], -90, c11.amber, 8))
  p.push(mech1BLine(T[0] - 10, O[1], T[0] - 10, O[1] - 10, c11.teal, 1.4) + mech1BLine(T[0] - 10, O[1] - 10, T[0], O[1] - 10, c11.teal, 1.4))
  p.push(mech1BDot(O[0], O[1], c11.ink, 4.5))
  p.push(mech1BTxt(O[0] - 16, O[1] + 18, 'O', 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt((O[0] + T[0]) / 2, O[1] + 22, 'Fx = 240 N', 12.5, c11.amber))
  p.push(mech1BTxt(T[0] + 12, (O[1] + T[1]) / 2 + 4, 'Fy = 180 N', 12.5, c11.amber, 'start'))
  p.push(mech1BTxt((O[0] + T[0]) / 2 - 40, (O[1] + T[1]) / 2 - 12, 'F = 300 N', 13, c11.orange, 'end'))
  p.push(mech1BArc(O[0], O[1], 56, 0, -36.869898 * Math.PI / 180, c11.teal, 2))
  p.push(mech1BTxt(O[0] + 92 * Math.cos(-18.4 * Math.PI / 180) + 26, O[1] + 92 * Math.sin(-18.4 * Math.PI / 180), '36.8699°', 12, c11.tealInk, 'start'))
  p.push(mech1BTxt(320, 26, 'RESOLUTION INTO COMPONENTS: F = (240, 180) N', 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(320, 400, 'the (3, 4, 5) triangle: cos = 4/5, sin = 3/5 — components exact, no calculator needed', 11.5, c11.tealInk))
  return mech1BSvg(640, 420, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F3 — the 3D direction-cosine cage for v = (2, 6, 9)                 */
/* axonometric: unit x = (0.52, 0.30), unit y = (1, 0), unit z = (0,−1)*/
/* k = 22, origin (180, 320)                                           */
/* ------------------------------------------------------------------ */
const mech1BCage = (o: { aria: string; title: string; comps: string[]; vLab: string; note: string }): string => {
  const O: [number, number] = [180, 320]
  const k = 22
  const px = (v: number[]): [number, number] => [O[0] + k * (v[0] * 0.52 + v[1]), O[1] + k * (v[0] * 0.30 - v[2])]
  const p: string[] = []
  const X = px([9, 0, 0]), Y = px([0, 11, 0]), Z = px([0, 0, 11])
  p.push(mech1BLine(O[0], O[1], X[0], X[1], c11.green, 2) + mech1BHead(X[0], X[1], Math.atan2(X[1] - O[1], X[0] - O[0]) * 180 / Math.PI, c11.green, 8))
  p.push(mech1BLine(O[0], O[1], Y[0], Y[1], c11.teal, 2) + mech1BHead(Y[0], Y[1], 0, c11.teal, 8))
  p.push(mech1BLine(O[0], O[1], Z[0], Z[1], c11.teal, 2) + mech1BHead(Z[0], Z[1], -90, c11.teal, 8))
  p.push(mech1BTxt(X[0] + 10, X[1] + 16, 'x', 13, c11.ink, 'start'))
  p.push(mech1BTxt(Y[0] + 6, Y[1] - 10, 'y', 13, c11.ink, 'start'))
  p.push(mech1BTxt(Z[0] - 4, Z[1] - 10, 'z', 13, c11.ink, 'end'))
  const C1 = px([2, 0, 0]), C2 = px([2, 6, 0]), V = px([2, 6, 9])
  p.push(mech1BLine(O[0], O[1], C1[0], C1[1], c11.amber, 2, '5 4'))
  p.push(mech1BLine(C1[0], C1[1], C2[0], C2[1], c11.amber, 2, '5 4'))
  p.push(mech1BLine(C2[0], C2[1], V[0], V[1], c11.amber, 2, '5 4'))
  p.push(mech1BLine(O[0], O[1], V[0], V[1], c11.orange, 2.8) + mech1BHead(V[0], V[1], Math.atan2(V[1] - O[1], V[0] - O[0]) * 180 / Math.PI, c11.orange, 10))
  p.push(mech1BDot(O[0], O[1], c11.ink, 4))
  p.push(mech1BTxt(O[0] - 16, O[1] + 16, 'O', 12.5, c11.ink, 'middle', '700'))
  p.push(mech1BTxt((O[0] + C1[0]) / 2, C1[1] + 16, o.comps[0], 11.5, c11.amber))
  p.push(mech1BTxt((C1[0] + C2[0]) / 2, C2[1] + 16, o.comps[1], 11.5, c11.amber))
  p.push(mech1BTxt(C2[0] + 10, (C2[1] + V[1]) / 2 + 4, o.comps[2], 11.5, c11.amber, 'start'))
  p.push(mech1BTxt(V[0] + 12, V[1] - 6, o.vLab, 13, c11.orange, 'start'))
  p.push(mech1BTxt(430, 396, 'α = 79.52° from x', 12, c11.tealInk, 'middle'))
  p.push(mech1BTxt(540, 300, 'β = 56.94°', 12, c11.tealInk, 'start'))
  p.push(mech1BTxt(192, 130, 'γ = 35.10°', 12, c11.tealInk, 'start'))
  p.push(mech1BTxt(320, 26, o.title, 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(320, 424, o.note, 11.5, c11.tealInk))
  return mech1BSvg(640, 440, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F4 — the cross-product right-hand / unit-normal diagram             */
/* ------------------------------------------------------------------ */
const mech1BCross = (o: { aria: string; title: string; nLab: string; note: string }): string => {
  const O: [number, number] = [230, 300]
  const a: [number, number] = [170, -97]
  const b: [number, number] = [80, -142]
  const A: [number, number] = [O[0] + a[0], O[1] + a[1]]
  const B: [number, number] = [O[0] + b[0], O[1] + b[1]]
  const C: [number, number] = [A[0] + b[0], A[1] + b[1]]
  const mid: [number, number] = [O[0] + (a[0] + b[0]) / 2, O[1] + (a[1] + b[1]) / 2]
  const p: string[] = []
  p.push(`<polygon points="${O[0]},${O[1]} ${A[0]},${A[1]} ${C[0]},${C[1]} ${B[0]},${B[1]}" fill="${c11.panel}" fill-opacity="0.45" stroke="${c11.amber}" stroke-width="1.6"/>`)
  p.push(mech1BArrow(O[0], O[1], A[0], A[1], c11.orange, 2.8))
  p.push(mech1BArrow(O[0], O[1], B[0], B[1], c11.orange, 2.8))
  p.push(mech1BArrow(mid[0], mid[1], mid[0], mid[1] - 120, c11.teal, 2.8))
  const aAng = Math.atan2(a[1], a[0])
  const bAng = Math.atan2(b[1], b[0])
  p.push(mech1BArc(O[0], O[1], 44, aAng, bAng, c11.green, 2.4))
  p.push(mech1BHead(O[0] + 46 * Math.cos(bAng - 0.18), O[1] + 46 * Math.sin(bAng - 0.18), (bAng - 0.18) * 180 / Math.PI + 90, c11.green, 8))
  p.push(mech1BDot(O[0], O[1], c11.ink, 4.5))
  p.push(mech1BTxt(O[0] - 16, O[1] + 18, 'O', 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(A[0] + 12, A[1] + 26, 'a = (2, 3, 6)', 12.5, c11.orange, 'start'))
  p.push(mech1BTxt(B[0] - 10, B[1] - 12, 'b = (1, 4, 8)', 12.5, c11.orange, 'end'))
  p.push(mech1BTxt(mid[0] + 12, mid[1] - 130, o.nLab, 12.5, c11.tealInk, 'start'))
  p.push(mech1BTxt(O[0] + 250, O[1] - 60, 'curl a → b', 12, c11.green, 'start'))
  p.push(mech1BTxt(320, 26, o.title, 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(320, 400, o.note, 11.5, c11.tealInk))
  return mech1BSvg(640, 420, o.aria, p)
}

export const lessonMech102: Lesson = {
  id: 'mech-force-vectors-and-their-resultants',
  number: '1.2',
  title: 'Force Vectors and Their Resultants',
  concepts: [
    'vector',
    'resultant',
    'parallelogram law',
    'rectangular components',
    'unit vector',
    'direction cosines',
    'dot product',
    'cross product',
  ],
  objectives: [
    'Classify scalars and vectors, and explain why a force needs a magnitude, a direction and a point of application',
    'Construct the resultant of two concurrent forces by the parallelogram law and compute it by the law of cosines and the law of sines',
    'Resolve any force into rectangular components using the exact Pythagorean families, and rebuild magnitude and direction with atan2 honesty',
    'Add many concurrent forces by summing components, in the plane and in space',
    'Build the unit vector along a line from two points, read a force as magnitude times unit vector, and verify direction cosines with the cos² identity',
    'Use the dot product for projections and the cross product for magnitudes, areas and unit normals, verifying every identity numerically',
  ],
  prerequisites: ['mech-the-free-body-diagram-the-engineers-first-instrument'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One force that does the work of many' },
    {
      kind: 'para',
      text: 'Lesson 1.1 gave you the free-body diagram, and the very first diagram worth drawing already poses the problem this lesson solves. A crate on a loading dock is held by one cable pulling north-east and a second cable pulling due east; a windlass adds a third pull along a guide rail. Three arrows, three different directions, one crate. The crate moves — or does not move — according to the NET effect of all three pulls, not according to any one of them. So before we can predict anything, we must be able to answer a deceptively simple question: what SINGLE force could replace these three and leave the crate exactly as well off? That single force is called the resultant, and finding it is the first computational act of engineering mechanics.',
    },
    {
      kind: 'para',
      text: 'The replacement is legitimate because of a physical fact about particles. When several concurrent forces — forces whose lines of action pass through ONE point — act on a particle, the particle responds only to their combined push and pull. It cannot distinguish between the team of forces and one force delivering the same combined shove: same strength, same direction, applied at the same point. This equivalence — many concurrent forces on one side, one force on the other — is the principle of the resultant, and it is what makes statics computable. Beer and Johnston build their whole second chapter on it: first for two forces, then for any number, in a plane and then in space.',
    },
    {
      kind: 'para',
      text: 'But the resultant cannot be found by arithmetic alone, and that is the deeper lesson waiting inside the word VECTOR. A force is not a number. It carries a magnitude (how hard it pulls) AND a direction (which way), and in the free-body discipline of Lesson 1.1 it also carries a point of application. Adding forces means adding these directed quantities correctly, and "correctly" has a precise geometric meaning — the parallelogram law — together with a precise algebraic meaning — components and unit vectors. This lesson builds the whole toolkit in the proper order: scalars versus vectors, the parallelogram law, resolution into components (with a family of exact triangles that makes most exam arithmetic painless), addition by summing components, the extension to three dimensions through direction cosines, and finally the two working identities of the dot and cross products — the tools that turn vector statements into numbers you can check.',
    },
    /* -------------------------------------------------------------- */
    /* 2. scalars and vectors                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Scalars and vectors: force carries a direction' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Scalar and vector',
      text: 'A quantity is said to be a SCALAR if it is completely characterised by a magnitude (a number with a unit), and a VECTOR if it is characterised by a magnitude AND a direction. Thus, mass is a scalar — 75 kg says everything about the mass — while force is a vector: a 500 N pull is not fully described until its direction is stated, because a 500 N pull east and a 500 N pull north-east are different forces with different effects.',
    },
    {
      kind: 'para',
      text: 'The vocabulary first. Temperature, time, mass, work and energy are scalars: one number with a unit settles them. Displacement, velocity, acceleration, momentum and — the hero of this book — force are vectors: they answer two questions, "how much?" and "which way?". Notation keeps the distinction visible. A vector is written with an arrow, $\u005cvec F$, and its magnitude — a plain non-negative number — is written without it, $F$, or with explicit bars, $\u005c|\u005cvec F\u005c|$. In handwriting the arrow is a small overbar; in print it matters enough that Beer and Johnston devote a full section to getting students out of the habit of adding forces like scalars. The magnitude of our 500 N pull is $500$ and the unit newton travels with the number; the vector is the whole directed arrow.',
    },
    {
      kind: 'para',
      text: 'A force vector carries one more piece of data than a geometry vector usually does: a POINT OF APPLICATION. The same 500 N applied at a door handle and at the hinge produce different outcomes — that difference is the business of moments, waiting in chapter 2. In THIS chapter, by the particle idealisation of Lesson 1.1, every force acts through the same point (the particle), so the point of application drops out and we may slide forces freely along their lines of action. What remains is the pure direction-and-magnitude game, and that is the game this lesson formalises.',
    },
    {
      kind: 'para',
      text: 'Two forces equal in magnitude and direction are EQUAL vectors, wherever they are drawn. A vector is an arrow, not a location — the free-vector idea. This is why a force triangle can be drawn anywhere on the page: we draw it beside the problem, not on the problem. For example:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, the weight of a 10 kg mass is $98.0665$ N of force directed vertically downward — and the weight of a 75 kg person is $75 \u00d7 9.80665 = 735.49875$ N, again directed down. The magnitudes came from scalar arithmetic (Lesson 1.1\u2019s $W = mg$); the direction came free with the physics.',
        'For example, two 100 N forces acting at the same point in the SAME direction are together equivalent to one 200 N force in that direction; in OPPOSITE directions they are equivalent to nothing at all — a 200 N north pull and a 200 N south pull cancel exactly. Magnitude arithmetic alone cannot say this; direction is load-bearing.',
        'For example, two 100 N forces at right angles are NOT equivalent to any single pull along either line: the resultant runs along the diagonal between them with magnitude $\u221a(100\u00b2 + 100\u00b2) = 141.42$ N. The diagonal is a new direction, born of the geometry.',
      ],
    },
    {
      kind: 'para',
      text: 'That third example already shows the shape of the whole lesson: directions combine geometrically. The rule that says exactly how is the parallelogram law, and we now state it formally and put it to work.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the parallelogram law                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The parallelogram law and the resultant of two forces' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The parallelogram law',
      text: 'Two forces $\u005cvec P$ and $\u005cvec Q$ acting at a point $O$ are together equivalent to a single force $\u005cvec R$ — the RESULTANT — which is the diagonal of the parallelogram formed by drawing $\u005cvec P$ and $\u005cvec Q$ as adjacent sides from $O$. Thus, $\u005cvec R = \u005cvec P + \u005cvec Q$ in vector notation, where the sum is defined by this construction and by nothing else.',
    },
    {
      kind: 'para',
      text: 'Read the definition twice: once as a recipe, once as a claim. As a recipe: place the two arrows tail to tail at $O$, complete the parallelogram with dashed copies of each force translated to the other\u2019s tip, and the diagonal from $O$ is the resultant — same tail, single arrow, ready to use in a free-body diagram. As a claim: this diagonal is not a drawing convenience but the physically equivalent force; it is the experimental content of mechanics that forces add this way, exactly as the definition says. The same construction read head-to-tail — draw $\u005cvec P$, then draw $\u005cvec Q$ starting from $\u005cvec P$\u2019s tip, then join the start of $\u005cvec P$ to the tip of $\u005cvec Q$ — is the TRIANGLE rule, and it draws the same diagonal with less ink. Triangle and parallelogram are one law wearing two costumes.',
    },
    {
      kind: 'figure',
      caption: 'The parallelogram law at work. P = 40 N and Q = 60 N act at O with 60° between them; the dashed copies complete the parallelogram and the amber diagonal is the resultant R = 87.18 N, lying 36.59° from P. The dashed baseline records that the construction lives at the single point O — the particle idealisation of Lesson 1.1 in action.',
      svg: mech1BPara({ aria: 'Two force arrows P equal to 40 newtons and Q equal to 60 newtons drawn from a common origin with 60 degrees between them, dashed parallelogram sides, and the resultant diagonal R equal to 87.18 newtons marked at 36.59 degrees from P.' }),
    },
    {
      kind: 'para',
      text: 'A construction is not a number, and engineering wants numbers. The magnitude and direction of the diagonal can be computed from the two magnitudes and the angle between the forces — the triangle $\u005cvec P$, $\u005cvec Q$, $\u005cvec R$ has known sides and one known angle, so the standard triangle identities finish the job. For the pinned witness of this lesson — $P = 40$ N, $Q = 60$ N, angle $\u03b8 = 60\u00b0$ — the magnitude follows from the law of cosines with the PLUS sign: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\u005ccos\u03b8 = 1600 + 3600 + 2(40)(60)(0.5) = 7600$, so $R = \u221a7600 = 20\u221a19 = 87.177979$ N. The direction follows from the law of sines: $\u005csin\u03b1 = Q\u005csin\u03b8/R$ gives $\u03b1 = \u005casin(60 \u00d7 0.866025/87.177979) = 36.586776\u00b0$ from $\u005cvec P$. Watch the sign convention: the PLUS in the law of cosines appears because $\u03b8$ is the angle between the two forces placed TAIL to tail; the triangle\u2019s interior angle at $O$ is its supplement $120\u00b0$. The derivation below shows why the plus is correct by building the resultant from components — which is also the bridge to the faster method that dominates the rest of the lesson.',
    },
    {
      kind: 'derivation',
      title: 'The law-of-cosines resultant, from the component sum',
      statement: 'Two forces $\u005cvec P$ and $\u005cvec Q$ act at a point with angle $\u03b8$ between them. Show that the resultant has magnitude $\u005csqrt(P\u00b2 + Q\u00b2 + 2PQ\u005ccos\u03b8)$ — the law of cosines with a plus — by resolving both forces into rectangular components and summing.',
      steps: [
        {
          label: 'Set the frame on P',
          formula: '\u005cvec P = (P, 0), \u005cquad \u005cvec Q = (Q\u005ccos\u03b8, \u005c, Q\u005csin\u03b8)',
          explanation: 'Aim the x-axis along $\u005cvec P$; then $\u005cvec P$ has no y-part, and $\u005cvec Q$, tilted by $\u03b8$, resolves into $Q\u005ccos\u03b8$ along x and $Q\u005csin\u03b8$ along y. Nothing is assumed here except the resolution rule of the next section, $F_x = F\u005ccos\u03b8$, $F_y = F\u005csin\u03b8$.',
        },
        {
          label: 'Sum the components',
          formula: 'R_x = P + Q\u005ccos\u03b8, \u005cquad R_y = Q\u005csin\u03b8',
          explanation: 'Components along the same axis are plain scalars and add arithmetically — this is the one legitimate place where vectors behave like numbers, and it is the engine of the whole component method.',
        },
        {
          label: 'Rebuild the magnitude',
          formula: 'R\u00b2 = (P + Q\u005ccos\u03b8)\u00b2 + (Q\u005csin\u03b8)\u00b2 = P\u00b2 + 2PQ\u005ccos\u03b8 + Q\u00b2(\u005ccos\u00b2\u03b8 + \u005csin\u00b2\u03b8)',
          explanation: 'Square, expand, and collect. The identity $\u005ccos\u00b2\u03b8 + \u005csin\u00b2\u03b8 = 1$ collapses the last bracket, leaving exactly the law of cosines with the plus sign.',
        },
        {
          label: 'Confirm at the witness',
          formula: 'R\u00b2 = 40\u00b2 + 60\u00b2 + 2(40)(60)(0.5) = 7600, \u005cquad R = 20\u221a19 = 87.177979',
          explanation: 'For the 40/60/60 witness the cross term contributes $+2400$, which is why the resultant (87.18 N) exceeds both $\u005csqrt(1600 + 3600) = 72.11$ N (the right-angle case) and the naive difference of magnitudes. At $\u03b8 = 120\u00b0$ the same term turns negative ($\u005ccos 120\u00b0 = \u22120.5$) and $R$ falls to $20\u221a7 = 52.915026$ N — the forces fight each other.',
        },
      ],
      result: 'The resultant of two forces at angle $\u03b8$ has magnitude $\u005csqrt(P\u00b2 + Q\u00b2 + 2PQ\u005ccos\u03b8)$ and direction $\u03b1$ from $\u005cvec P$ with $\u005csin\u03b1 = Q\u005csin\u03b8/R$ — the engine verifies both laws and their law-of-sines agreement at the 40/60/60 witness and at the 120° twin.',
    },
    {
      kind: 'para',
      text: 'One caution before we leave the geometric method, because it is a standard examination trap: the law of cosines has two costumes and the wrong one is always on sale. The resultant triangle has sides $P$, $Q$, $R$, and its INTERIOR angle between the $P$ and $Q$ sides is $180\u00b0 \u2212 \u03b8$; writing the triangle\u2019s law of cosines as $R\u00b2 = P\u00b2 + Q\u00b2 \u2212 2PQ\u005ccos(180\u00b0 \u2212 \u03b8)$ is correct, and since $\u005ccos(180\u00b0 \u2212 \u03b8) = \u2212\u005ccos\u03b8$ it lands you back at the plus. Students who grab the minus version with $\u03b8$ itself compute $R\u00b2 = 1600 + 3600 \u2212 2400 = 2800$ — the $120\u00b0$ answer — for a $60\u00b0$ problem. The check that catches the error is a direction check, not a magnitude check: the resultant of two forces must lie INSIDE the angular span between them. The minus-sign costume puts $\u03b1$ at $79.106605\u00b0$ from $\u005cvec P$ — beyond $\u005cvec Q$\u2019s own $60\u00b0$ — which is impossible for a sum of two vectors whose directions both sit inside that span. Whenever $\u03b1$ falls outside the angle between the forces, you grabbed the wrong costume; recompute with the plus.',
    },
    {
      kind: 'example',
      title: 'Forces P = 40 N and Q = 60 N act at a point with 60° between them. Find the magnitude of the resultant and its angle from P, and verify the answer by the law of sines.',
      steps: [
        'Sol. State the law: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\u005ccos\u03b8$ with $P = 40$, $Q = 60$, $\u03b8 = 60\u00b0$.',
        'Now, substitute: $R\u00b2 = 1600 + 3600 + 2(40)(60)(0.5) = 1600 + 3600 + 2400 = 7600$.',
        'So, $R = \u221a7600 = 20\u221a19 = 87.177979$ N \u2014 between the bounds $|60 \u2212 40| = 20$ and $40 + 60 = 100$, as a resultant must be.',
        'Take the direction from the law of sines: $\u005csin\u03b1 = Q\u005csin\u03b8/R = 60 \u00d7 0.8660254/87.177979 = 0.5958768$, hence $\u03b1 = 36.586776\u00b0$ from $\u005cvec P$.',
        'Check: $\u005csin\u03b1/Q = 0.5958768/60 = 0.00993128$ and $\u005csin\u03b8/R = 0.8660254/87.177979 = 0.00993128$ \u2014 the sines agree, so the triangle is honest.',
        'Hence the two cables are equivalent to one pull of $87.18$ N at $36.59\u00b0$ from the 40 N force, and the third triangle angle ($60\u00b0 \u2212 \u03b1 = 23.41\u00b0$ from Q) confirms the geometry.',
      ],
      answer: '$R = 20\u221a19 = 87.177979$ N at $\u03b1 = 36.586776\u00b0$ from P; law of sines verified exactly',
    },
    /* -------------------------------------------------------------- */
    /* 4. resolution into components: the Pythagorean family census   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Resolution into components: the Pythagorean family' },
    {
      kind: 'para',
      text: 'The parallelogram law settles WHAT the resultant means; it does not yet give a fast way to compute a many-force resultant, because parallelograms chain badly — the diagonal of the first pair must become a side of the second, and the drawing sprawls. The way out is to stop treating vectors as arrows to be drawn and start storing them as NUMBERS. Every force in a plane can be split into two perpendicular parts — an x-part and a y-part — called its RECTANGULAR COMPONENTS, and once two forces live in the same coordinate frame, adding them is column-by-column arithmetic: x-parts with x-parts, y-parts with y-parts. The geometric jungle collapses to four additions. The cost is one decomposition step per force, and the Pythagorean families make even that step cheap.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Rectangular components',
      text: 'A force $\u005cvec F$ making angle $\u03b8$ with the x-axis is said to be resolved into its rectangular components when it is replaced by the two perpendicular forces $\u005cvec F_x$ and $\u005cvec F_y$ whose vector sum is $\u005cvec F$. Thus, $F_x = F\u005ccos\u03b8$ and $F_y = F\u005csin\u03b8$ in magnitudes, with the sign of each component set by the quadrant — and $\u005cvec F = \u005cvec F_x + \u005cvec F_y$ exactly, by the parallelogram law applied to a right angle.',
    },
    {
      kind: 'para',
      text: 'The two formulas come straight from the right triangle the components form with the original arrow: the hypotenuse is $F$, the adjacent side is $F_x$, the opposite side is $F_y$. Most examination angles are not nice, but a surprising number are members of the Pythagorean families — right triangles whose sides are whole numbers — and for those the components come out EXACT, no calculator and no rounding. Drill the six workhorse triples until you recognise them on sight:',
    },
    {
      kind: 'table',
      caption: 'The Pythagorean family census — the six engine-verified primitive triples this book drills (an exhaustive sweep below hypotenuse 41 finds exactly one more, 12-35-37; these six are the workhorses)',
      head: ['Triple', 'Check', 'Angle from the first leg', 'Typical hypotenuse forces'],
      rows: [
        ['3-4-5', '$9 + 16 = 25$', '$36.869898\u00b0$', '300 N, 400 N, 500 N'],
        ['5-12-13', '$25 + 144 = 169$', '$67.380135\u00b0$', '260 N, 520 N'],
        ['8-15-17', '$64 + 225 = 289$', '$61.927513\u00b0$', '340 N'],
        ['7-24-25', '$49 + 576 = 625$', '$73.739795\u00b0$', '700 N (the sled of Illustration 3)'],
        ['20-21-29', '$400 + 441 = 841$', '$46.397181\u00b0$', '580 N'],
        ['9-40-41', '$81 + 1600 = 1681$', '$77.319617\u00b0$', '820 N'],
      ],
    },
    {
      kind: 'para',
      text: 'Every entry is verified by direct arithmetic in the engine, and the angle column is computed as $\u005coperatorname{atan2}$ of the true ratio — which brings us to the lesson\u2019s first honesty lecture. The 3-4-5 angle is $36.869898\u00b0$. It is NOT $37\u00b0$. The rounded label "37" appears in solution manuals and classroom chatter alike, and every student who substitutes $\u005ccos 37\u00b0 = 0.7986$ instead of the exact $4/5 = 0.8$ imports a half-percent error into every component and every downstream resultant. When a problem says "a force making the 3-4-5 angle", the angle IS $\u005carctan(3/4)$ and the components are EXACT fractions of the magnitude; when it says $37\u00b0$, the components are not members of the family at all. Learn the families as component recipes, not as rounded angles.',
    },
    {
      kind: 'figure',
      caption: 'The 3-4-5 component triangle. A 300 N force at the honest angle 36.8699° resolves into Fx = 240 N and Fy = 180 N exactly, because cos = 4/5 and sin = 3/5. The dashed amber legs and the right-angle marker show the resolution as a genuine right triangle with hypotenuse 300.',
      svg: mech1BCompTri({ aria: 'A 300 newton force arrow at 36.8699 degrees above the x-axis with dashed component legs 240 newtons along x and 180 newtons along y and a right-angle marker.' }),
    },
    {
      kind: 'para',
      text: 'Apply the recipe down the family: a 300 N force at the 3-4-5 angle resolves into $(240, 180)$ N — multiply the magnitude by $4/5$ and $3/5$. Its neighbours scale identically: 400 N gives $(320, 240)$ N, and 500 N gives $(400, 300)$ N. The same logic on the 5-12-13 triangle: cos $= 5/13$, sin $= 12/13$, so a 260 N force at $67.380135\u00b0$ resolves into $(100, 240)$ N exactly. Note how the engine-verifiable pairs stack into a small census table — these exact pairs are the currency of every worked chain below.',
    },
    {
      kind: 'table',
      caption: 'The component census — exact resolutions for the forces this lesson and its exercises chain together',
      head: ['Force', 'Family / angle', 'Fx', 'Fy'],
      rows: [
        ['$300$ N', '3-4-5, $36.869898\u00b0$', '$240$ N', '$180$ N'],
        ['$400$ N', '3-4-5, $36.869898\u00b0$', '$320$ N', '$240$ N'],
        ['$500$ N', '3-4-5, $36.869898\u00b0$', '$400$ N', '$300$ N'],
        ['$260$ N', '5-12-13, $67.380135\u00b0$', '$100$ N', '$240$ N'],
        ['$260$ N mirrored ($x < 0$)', '5-12-13, $112.619865\u00b0$', '$\u2212100$ N', '$240$ N'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 37° trap',
      text: 'Writing the 3-4-5 angle as 37° is a rounding habit, not a fact: $36.869898\u00b0 \u2260 37\u00b0$. The symptom downstream is components like $300\u005ccos 37\u00b0 = 239.59$ N instead of the exact $240$ N, and resultants that miss clean values by invisible slivers. Rule: if a triangle ratio is named (3-4-5, 5-12-13), work with the RATIOS; if a decimal angle is named, take its sine and cosine as given and expect inexact components.',
    },
    /* -------------------------------------------------------------- */
    /* 5. rectangular components and unit vectors                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Rectangular components and unit vectors' },
    {
      kind: 'para',
      text: 'Once a force is resolved, we want a compact notation that stores the two components in one object — and a way to go BACK from components to magnitude and direction. The notation is the unit-vector form. The symbols $\u005cvec i$ and $\u005cvec j$ denote unit vectors (vectors of magnitude exactly 1) pointing along the positive x- and y-axes; a third symbol $\u005cvec k$ will join them for the z-axis in the 3D section. Every force in the plane then has the unique address:',
    },
    {
      kind: 'equation',
      latex: '\u005cvec F = F_x\u005c,\u005cvec i + F_y\u005c,\u005cvec j',
      note: 'where $F_x = F\u005ccos\u03b8$ and $F_y = F\u005csin\u03b8$ carry the signs of their quadrants',
    },
    {
      kind: 'para',
      text: 'The two directions of travel are both worth drilling. Components FROM the magnitude: given $F$ and $\u03b8$, compute $F_x = F\u005ccos\u03b8$, $F_y = F\u005csin\u03b8$ — with the Pythagorean families giving exact values whenever $\u03b8$ belongs to one. Magnitude FROM the components: the hypotenuse rule gives $F = \u005csqrt(F_x\u00b2 + F_y\u00b2)$ — for $(240, 180)$ this is $\u005csqrt(57600 + 32400) = \u221a90000 = 300$ N, the family member we started from. Direction from the components: the naive $\u005ctan\u03b8 = F_y/F_x$ needs one piece of care that examinations love to test — the arctangent of a ratio cannot see quadrants, because $F_y/F_x$ and $(\u2212F_y)/(\u2212F_x)$ have the SAME ratio while pointing in opposite directions. The honest tool is the two-argument arctangent, written $\u005coperatorname{atan2}(F_y, F_x)$, which uses the signs of both arguments to return the angle in the correct quadrant.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The atan2 honesty rule',
      text: 'For components $F_x = \u2212100$ and $F_y = 240$, the plain ratio gives $\u005carctan(240/\u2212100) = \u221267.38\u00b0$, which points into the fourth quadrant — a lie; the force points into the second. The honest command is $\u005coperatorname{atan2}(240, \u2212100) = 112.619865\u00b0 = 180\u00b0 \u2212 67.380135\u00b0$: the mirrored 5-12-13 direction. Habit to build: when $F_x < 0$, add $180\u00b0$ to the arctangent of the ratio and the quadrant fixes itself.',
    },
    {
      kind: 'para',
      text: 'The unit-vector form does more than store components — it separates a vector into a MAGNITUDE times a DIRECTION. Factoring $F$ out of both components, $\u005cvec F = F(F_x/F, F_y/F)$, and the parenthesised pair has squared length $(F_x/F)\u00b2 + (F_y/F)\u00b2 = F\u00b2/F\u00b2 = 1$: it is a UNIT vector pointing along the force. This is the decomposition that makes the 3D section work: magnitude (a scalar, the physics) times unit vector (the geometry). For example:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, the 500 N family member: $\u005cvec F = 400\u005c,\u005cvec i + 300\u005c,\u005cvec j = 500(0.8\u005c,\u005cvec i + 0.6\u005c,\u005cvec j)$ — magnitude 500 N, direction the unit vector $(0.8, 0.6)$, which is the 3-4-5 angle dressed as numbers.',
        'For example, the mirrored 5-12-13 force of 260 N: $\u005cvec F = \u2212100\u005c,\u005cvec i + 240\u005c,\u005cvec j = 260(\u22120.3846\u005c,\u005cvec i + 0.9231\u005c,\u005cvec j)$ — the unit direction is exactly $(\u22125, 12)/13$, and the negative x-sign is what the quadrant care is for.',
        'For example, a force whose components are $(0, \u221298.0665)$ N is $98.0665$ N pointing along $\u2212\u005cvec j$ — the weight of a 10 kg mass, straight down: the unit vector carries the whole physical direction in two symbols.',
      ],
    },
    /* -------------------------------------------------------------- */
    /* 6. addition by summing components                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Addition by summing components' },
    {
      kind: 'para',
      text: 'Now the payoff of the whole component machinery, in one sentence: to add ANY number of concurrent forces, resolve each into components in one shared frame, add the x-parts, add the y-parts, and rebuild the resultant from the two sums. No parallelograms chaining into heptagons; just one decomposition and two additions, however many forces arrive. In symbols, for forces $\u005cvec F_1, \u005cvec F_2, \u005cldots, \u005cvec F_n$:',
    },
    {
      kind: 'equation',
      latex: 'R_x = \u005csum F_x, \u005cquad R_y = \u005csum F_y, \u005cquad R = \u005csqrt(R_x\u00b2 + R_y\u00b2), \u005cquad \u03b8 = \u005coperatorname{atan2}(R_y, R_x)',
      note: 'the four-line engine of every concurrent-force problem in this chapter',
    },
    {
      kind: 'para',
      text: 'The method\u2019s honesty is part of its power. Each component is a scalar with a sign; a force leaning left contributes a negative $F_x$; nothing is remembered, nothing is hand-waved. The worked Illustration below is the lesson\u2019s signature chain — a 500 N force at the 3-4-5 angle and a 260 N force on the mirrored 5-12-13 direction, chosen so every intermediate number is exact and only the final magnitude needs a square root. Follow it move by move, because the exercises repeat this shape at every level.',
    },
    {
      kind: 'example',
      title: 'F1 = 500 N acts at the 3-4-5 angle above the +x axis; F2 = 260 N acts at the same angle from the −x axis (the mirrored 5-12-13 direction, x negative). Find the resultant by summing components, and verify it against the law of cosines.',
      steps: [
        'Sol. Resolve $F_1$: at the 3-4-5 angle, $F_{1x} = 500 \u00d7 4/5 = 400$ N and $F_{1y} = 500 \u00d7 3/5 = 300$ N \u2014 exact.',
        'Resolve $F_2$: the mirrored 5-12-13 direction has unit components $(\u22125/13, 12/13)$, so $F_{2x} = \u2212260 \u00d7 5/13 = \u2212100$ N and $F_{2y} = 260 \u00d7 12/13 = 240$ N \u2014 exact, with the negative sign doing the quadrant work.',
        'Now, sum: $R_x = 400 + (\u2212100) = 300$ N and $R_y = 300 + 240 = 540$ N.',
        'So, $R = \u221a(300\u00b2 + 540\u00b2) = \u221a381600 = 20\u221a954 = 617.737808$ N, and $\u03b8 = \u005coperatorname{atan2}(540, 300) = 60.945396\u00b0$ from the +x axis \u2014 first quadrant, no correction needed.',
        'Check by the geometric route: the angle between the forces is $112.619865\u00b0 \u2212 36.869898\u00b0 = 75.749967\u00b0$, whose cosine is exactly $16/65$, so the law of cosines gives $R\u00b2 = 500\u00b2 + 260\u00b2 + 2(500)(260)(16/65) = 317600 + 64000 = 381600$ \u2014 the same 381600, both routes agreeing.',
        'Hence the two cables are equivalent to one force of $617.74$ N at $60.95\u00b0$ above the +x axis.',
      ],
      figures: [
        {
          caption: 'The component diagram for Illustration 2: F1 = (400, 300) N in orange, F2 = (−100, 240) N in teal with its dashed negative x-leg, and the resultant R = (300, 540) N in green at 60.95°. The two dashed component pairs make the addition visible leg by leg.',
          svg: mech1BSvg(640, 440, 'The component diagram: force F1 of 500 newtons resolved to 400 and 300, force F2 of 260 newtons resolved to minus 100 and 240, and resultant R of 300 and 540 newtons at 60.95 degrees.', [
            mech1BLine(80, 360, 560, 360, c11.green, 2),
            mech1BLine(200, 420, 200, 60, c11.teal, 2),
            mech1BTxt(566, 364, 'x', 13, c11.ink, 'start'),
            mech1BTxt(196, 52, 'y', 13, c11.ink, 'end'),
            mech1BLine(200, 360, 400, 360, c11.amber, 2, '5 4'),
            mech1BLine(400, 360, 400, 210, c11.amber, 2, '5 4'),
            mech1BLine(200, 360, 150, 360, c11.amber, 2, '5 4'),
            mech1BLine(150, 360, 150, 240, c11.amber, 2, '5 4'),
            mech1BArrow(200, 360, 400, 210, c11.orange, 2.8),
            mech1BArrow(200, 360, 150, 240, c11.teal, 2.8),
            mech1BArrow(200, 360, 350, 90, c11.green, 3),
            mech1BDot(200, 360, c11.ink, 4.5),
            mech1BTxt(188, 376, 'O', 12.5, c11.ink, 'middle', '700'),
            mech1BTxt(390, 192, 'F1 = (400, 300) N', 12, c11.orange, 'start'),
            mech1BTxt(150, 226, 'F2 = (\u2212100, 240) N', 12, c11.tealInk, 'middle'),
            mech1BTxt(366, 100, 'R = (300, 540) N', 12, c11.ink, 'start'),
            mech1BTxt(302, 374, '400', 11.5, c11.amber),
            mech1BTxt(414, 290, '300', 11.5, c11.amber, 'start'),
            mech1BTxt(152, 378, '\u2212100', 11.5, c11.amber),
            mech1BTxt(136, 300, '240', 11.5, c11.amber, 'end'),
            mech1BArc(200, 360, 64, 0, -60.945396 * Math.PI / 180, c11.green, 2),
            mech1BTxt(292, 322, '60.95°', 11.5, c11.ink, 'start'),
            mech1BTxt(320, 26, 'THE COMPONENT DIAGRAM: F1 + F2 = R, LEG BY LEG', 13, c11.ink, 'middle', '700'),
            mech1BTxt(320, 430, 'exact legs in; one square root out — (300, 540) N, 381600 under the radical', 11.5, c11.tealInk),
          ]),
        },
      ],
      answer: '$R = 20\u221a954 = 617.737808$ N at $\u03b8 = 60.945396\u00b0$ from +x; the law-of-cosines cross-check agrees exactly (cos = 16/65)',
    },
    {
      kind: 'para',
      text: 'Why does the component method deserve to be the default? Because it degrades gracefully. With two forces the parallelogram law is elegant; with five forces it is a homework of chained diagonals. With components, five forces cost five resolutions and two sums — the SAME work as two forces. It also survives contact with three dimensions (Section 7) and with equilibrium (Lesson 1.3, where $\u005csum F_x = 0$ and $\u005csum F_y = 0$ are literally the component sums set to zero). Beer and Johnston\u2019s advice, which this lesson hard-codes into its exercise set: resolve FIRST, add components, and only then, if a direction angle is required, compute it from the sums — components before angles, every time.',
    },
    /* -------------------------------------------------------------- */
    /* 7. forces in three dimensions                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Forces in three dimensions: unit vectors and direction cosines' },
    {
      kind: 'para',
      text: 'Real structures do not live in a plane. A hoist cable runs from an anchor on the floor to a hook above and to the side; a stay-guy pulls a mast down-and-out-and-back. The component method survives the third dimension untouched — there are simply three sums instead of two — but two new questions appear, and both are answered by the same object, the UNIT VECTOR ALONG A LINE. First: how do we specify a force\u2019s direction in space cleanly, given that "north-east-ish and up" is not engineering language? Second: how do we build the direction from the geometry the problem actually gives us — two points?',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The unit vector along a line',
      text: 'If $A$ and $B$ are two points with position vectors $\u005cvec r_A$ and $\u005cvec r_B$, the vector from $A$ to $B$ is $\u005cvec{AB} = \u005cvec r_B \u2212 \u005cvec r_A$, and the UNIT VECTOR along $AB$ is $\u005cvec\u005clambda_{AB} = \u005cvec{AB}/\u005c|\u005cvec{AB}\u005c|$ — the displacement divided by its own length. A force of magnitude $F$ directed from $A$ toward $B$ is then $\u005cvec F = F\u005c,\u005cvec\u005clambda_{AB}$: the scalar physics times the pure direction.',
    },
    {
      kind: 'para',
      text: 'The construction deserves a slow read because it is the 3D workhorse of the whole book. Take the difference of the two position vectors: that hands you a vector with the RIGHT direction but usually the wrong length (it measures the distance between the points, not the force). Dividing by that length strips the size away and leaves a pure direction — a vector of length 1, all steering and no push. Multiplying by the force magnitude puts the physics back. In the chapter\u2019s pinned witness, $A = (1, 2, 3)$ and $B = (3, 8, 12)$: the displacement is $(2, 6, 9)$, its length is $\u005csqrt(4 + 36 + 81) = \u221a121 = 11$ exactly, and the unit direction is $(2/11, 6/11, 9/11)$. A 550 N force along $AB$ is $550 \u00d7 (2, 6, 9)/11 = 50 \u00d7 (2, 6, 9) = (100, 300, 450)$ N — every component exact, because the length came out an integer.',
    },
    {
      kind: 'para',
      text: 'The components of a unit direction vector have names of their own: they are the DIRECTION COSINES, the cosines of the three angles $\u03b1$, $\u03b2$, $\u03b3$ that the vector makes with the positive x-, y- and z-axes. For $\u005cvec\u005clambda = (\u005ccos\u03b1, \u005ccos\u03b2, \u005ccos\u03b3)$ the witness reads $\u005ccos\u03b1 = 2/11$, $\u005ccos\u03b2 = 6/11$, $\u005ccos\u03b3 = 9/11$, giving the axis angles $79.524318\u00b0$, $56.944269\u00b0$ and $35.096801\u00b0$ — the vector leans furthest from the x-axis (whose component is smallest) and closest to the z-axis. And the direction cosines are not three independent numbers: they carry their own built-in receipt, the identity that this lesson derives below and chapter 1.3 will use as an automatic self-check on every cable direction.',
    },
    {
      kind: 'derivation',
      title: 'The direction-cosine identity: cos²α + cos²β + cos²γ = 1',
      statement: 'Show that the direction cosines of ANY vector satisfy $\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = 1$ — so the three cosines always square-sum to exactly one, whatever the vector\u2019s length or direction.',
      steps: [
        {
          label: 'Write the cosines as components over magnitude',
          formula: '\u005ccos\u03b1 = \u005cfrac{v_x}{\u005c|\u005cvec v\u005c|}, \u005cquad \u005ccos\u03b2 = \u005cfrac{v_y}{\u005c|\u005cvec v\u005c|}, \u005cquad \u005ccos\u03b3 = \u005cfrac{v_z}{\u005c|\u005cvec v\u005c|}',
          explanation: 'Each direction cosine is the vector\u2019s component along that axis divided by the vector\u2019s magnitude — the adjacent-side-over-hypotenuse reading of the angle $\u03b1$ between $\u005cvec v$ and the x-axis, and likewise for $\u03b2$ and $\u03b3$.',
        },
        {
          label: 'Square and sum',
          formula: '\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = \u005cfrac{v_x\u00b2 + v_y\u00b2 + v_z\u00b2}{\u005c|\u005cvec v\u005c|\u00b2}',
          explanation: 'The squares share the same denominator, so they collect over it — and the numerator is now exactly the magnitude-squared formula for the original components.',
        },
        {
          label: 'Recognise the magnitude',
          formula: 'v_x\u00b2 + v_y\u00b2 + v_z\u00b2 = \u005c|\u005cvec v\u005c|\u00b2 \u005cquad \u005cRightarrow \u005cquad \u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = \u005cfrac{\u005c|\u005cvec v\u005c|\u00b2}{\u005c|\u005cvec v\u005c|\u00b2} = 1',
          explanation: 'The definition of magnitude cancels the fraction to 1 — for every vector in space, with no assumption beyond the Pythagorean build of the magnitude itself.',
        },
        {
          label: 'Witness it on the pinned census',
          formula: '\u005cfrac{4 + 36 + 81}{121} = \u005cfrac{121}{121} = 1',
          explanation: 'For $\u005cvec v = (2, 6, 9)$ the squares are 4, 36, 81 and the magnitude squared is 121: the identity holds exactly, and the engine confirms it on every witness direction of the chapter.',
        },
      ],
      result: 'The direction cosines of every vector satisfy $\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = 1$ exactly — the receipt that tells you a computed triple of cosines is a genuine direction and not three numbers in a trench coat.',
    },
    {
      kind: 'figure',
      caption: 'The 3D direction-cosine cage. The axonometric axes carry v = (2, 6, 9) (orange) with its dashed amber component path 2 along x, 6 along y, 9 along z; the direction angles are α = 79.52° from x, β = 56.94° from y and γ = 35.10° from z, and their cosines square-sum to exactly 1.',
      svg: mech1BCage({
        aria: 'A three-dimensional axonometric cage with axes x, y and z, the vector v equal to 2, 6, 9 drawn as an orange arrow, dashed component legs labelled 2, 6 and 9, and direction angle labels alpha 79.52, beta 56.94 and gamma 35.10 degrees.',
        title: 'THE DIRECTION-COSINE CAGE: v = (2, 6, 9), |v| = 11',
        comps: ['2', '6', '9'],
        vLab: 'v = (2, 6, 9)',
        note: 'cosines (2/11, 6/11, 9/11): squares (4 + 36 + 81)/121 = 1 exactly',
      }),
    },
    {
      kind: 'table',
      caption: 'The direction-cosine census — unit directions as receipts: each row squares-sums to exactly 1',
      head: ['Direction', 'Unit vector', 'cos α, cos β, cos γ', 'Axis angles (α, β, γ)'],
      rows: [
        ['$AB$ from $(1,2,3)$ to $(3,8,12)$', '$(2, 6, 9)/11$', '$2/11, \\ 6/11, \\ 9/11$', '$79.524318\u00b0, \\ 56.944269\u00b0, \\ 35.096801\u00b0$'],
        ['the 3-4-12 family', '$(3, 4, 12)/13$', '$3/13, \\ 4/13, \\ 12/13$', '$76.657636\u00b0, \\ 72.079787\u00b0, \\ 22.619865\u00b0$'],
        ['identity receipt', '$(\u005ccos\u03b1, \u005ccos\u03b2, \u005ccos\u03b3)$', '$\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = 1$', 'for every vector, always'],
      ],
    },
    {
      kind: 'example',
      title: 'A cable runs from A = (1, 2, 3) m to B = (3, 8, 12) m and pulls its anchor at A with a tension of 550 N directed from A toward B. Write the force as a Cartesian vector.',
      steps: [
        'Sol. Take the displacement: $\u005cvec{AB} = (3 \u2212 1, \\ 8 \u2212 2, \\ 12 \u2212 3) = (2, 6, 9)$ m.',
        'Compute its length: $\u005c|\u005cvec{AB}\u005c| = \u221a(4 + 36 + 81) = \u221a121 = 11$ m \u2014 an integer, which is why this witness was chosen.',
        'Build the unit vector: $\u005cvec\u005clambda_{AB} = (2/11, \\ 6/11, \\ 9/11)$, with direction cosines $2/11$, $6/11$, $9/11$.',
        'Multiply by the magnitude: $\u005cvec F = 550 \u005c,\u005cvec\u005clambda_{AB} = 50 \u00d7 (2, 6, 9) = (100, 300, 450)$ N \u2014 exact components, no rounding anywhere.',
        'Check with the receipt: $(100\u00b2 + 300\u00b2 + 450\u00b2) = 10000 + 90000 + 202500 = 302500$, and $\u221a302500 = 550$ N \u2014 the magnitude comes back exactly; the cosines square-sum to $(4 + 36 + 81)/121 = 1$.',
        'Hence the cable pulls its anchor with the Cartesian force $(100, \\ 300, \\ 450)$ N \u2014 ready to enter any equilibrium sum of Lesson 1.3.',
      ],
      figures: [
        {
          caption: 'The 3D cage for Illustration 4: the force of 550 N lives along the pinned (2, 6, 9) direction; its exact Cartesian form is (100, 300, 450) N, and the dashed legs carry the component sizes.',
          svg: mech1BCage({
            aria: 'The axonometric cage showing a force arrow along the direction 2, 6, 9 with dashed component legs labelled 100, 300 and 450 newtons.',
            title: 'A 550 N FORCE ALONG AB = (2, 6, 9): EXACT COMPONENTS',
            comps: ['100', '300', '450'],
            vLab: 'F = 550 N',
            note: 'F = 550(2, 6, 9)/11 = (100, 300, 450) N — magnitude × unit vector',
          }),
        },
      ],
      answer: '$\u005cvec F = (100, \\ 300, \\ 450)$ N, built from $\u005cvec\u005clambda_{AB} = (2, 6, 9)/11$',
    },
    /* -------------------------------------------------------------- */
    /* 8. THE IDENTITIES FOLD — dot and cross                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Dot and Cross Products: the Working Identities' },
    {
      kind: 'para',
      text: 'Every multiplication you have met so far has been scalar times vector — a magnitude stretching or shrinking a direction. Vectors can also be multiplied by EACH OTHER, and the surprise is that there is not one way but two, each with its own personality and its own engineering job. The DOT PRODUCT reads how much of one vector lies ALONG another — it answers projection questions: how much of a slanted pull actually drives the sled forward? The CROSS PRODUCT reads how much one vector is TILTED from another — it answers perpendicularity questions: how big is the parallelogram the two vectors span, and which way does its normal point? This section is the lesson\u2019s identities fold: the two products, their properties, and their pinned numeric census, all in one place — because from chapter 2 onward these are working tools, not topics.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The dot product (scalar product)',
      text: 'The dot product of vectors $\u005cvec a$ and $\u005cvec b$ is said to be the scalar $\u005cvec a \u005ccdot \u005cvec b = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005ccos\u03b8$, where $\u03b8$ is the angle between them ($0\u00b0$ to $180\u00b0$). In rectangular components the same scalar is $\u005cvec a \u005ccdot \u005cvec b = a_x b_x + a_y b_y + a_z b_z$. Both forms are in force at once: the geometric form tells you WHAT it measures, the component form tells you how to COMPUTE it.',
    },
    {
      kind: 'derivation',
      title: 'The two dot-product forms agree',
      statement: 'Show that the component formula $a_x b_x + a_y b_y$ (written in the plane) equals the geometric formula $\u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005ccos\u03b8$, so the computational shortcut is licensed by the geometric definition.',
      steps: [
        {
          label: 'Parametrise both vectors by their angles',
          formula: '\u005cvec a = \u005c|\u005cvec a\u005c|(\u005ccos\u03c6, \u005c \u005csin\u03c6), \u005cquad \u005cvec b = \u005c|\u005cvec b\u005c|(\u005ccos\u03c8, \u005c \u005csin\u03c8)',
          explanation: 'Every plane vector can be written as its length times the unit vector at its own angle — $\u03c6$ for $\u005cvec a$, $\u005cpsi$ for $\u005cvec b$ — so the angle between them is $\u03b8 = \u03c8 \u2212 \u03c6$.',
        },
        {
          label: 'Multiply components term by term',
          formula: 'a_x b_x + a_y b_y = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|(\u005ccos\u03c6\u005ccos\u03c8 + \u005csin\u03c6\u005csin\u03c8)',
          explanation: 'Straight algebra: the products of the i-parts and of the j-parts collect into one bracket of trigonometric products.',
        },
        {
          label: 'Apply the cosine difference identity',
          formula: '\u005ccos\u03c6\u005ccos\u03c8 + \u005csin\u03c6\u005csin\u03c8 = \u005ccos(\u03c8 \u2212 \u03c6) = \u005ccos\u03b8',
          explanation: 'The standard identity does the geometry in one stroke — and the bracket becomes the cosine of the angle between the vectors, which is exactly the geometric definition.',
        },
        {
          label: 'Carry the same algebra to 3D',
          formula: 'a_x b_x + a_y b_y + a_z b_z = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005ccos\u03b8',
          explanation: 'The same computation with unit vectors built from direction cosines, using $\u005ccos\u03b8 = \u005ccos\u03b1_a\u005ccos\u03b1_b + \u005ccos\u03b2_a\u005ccos\u03b2_b + \u005ccos\u03b3_a\u005ccos\u03b3_b$, extends the agreement to space — the component form is universal.',
        },
      ],
      result: 'The geometric and component forms of the dot product are the same object: $\u005cvec a \u005ccdot \u005cvec b = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005ccos\u03b8 = a_x b_x + a_y b_y + a_z b_z$ — compute with components, interpret geometrically.',
    },
    {
      kind: 'para',
      text: 'The dot product\u2019s properties follow in one pass, each with its verified instance from the pinned census $\u005cvec a = (2, 3, 6)$ (so $\u005c|\u005cvec a\u005c| = \u005csqrt 49 = 7$) and $\u005cvec b = (1, 4, 8)$ (so $\u005c|\u005cvec b\u005c| = \u005csqrt 81 = 9$):',
    },
    {
      kind: 'list',
      items: [
        'Commutative: $\u005cvec a \u005ccdot \u005cvec b = \u005cvec b \u005ccdot \u005cvec a = 62$ — the census computes $2 + 12 + 48 = 62$ either way; order is irrelevant.',
        'Distributive over addition: $\u005cvec a \u005ccdot (\u005cvec b + \u005cvec a) = \u005cvec a \u005ccdot \u005cvec b + \u005cvec a \u005ccdot \u005cvec a = 62 + 49 = 111$ \u2014 verified exactly.',
        'Self-dot: $\u005cvec a \u005ccdot \u005cvec a = 4 + 9 + 36 = 49 = \u005c|\u005cvec a\u005c|\u00b2$ \u2014 the squared magnitude is the self-dot; this is why dotting with itself measures a vector\u2019s size.',
        'Perpendicularity: $\u005cvec a \u005ccdot \u005cvec b = 0$ if and only if the vectors are perpendicular (for nonzero vectors) \u2014 the witness $(4, 1, \u22123) \u005ccdot (1, 2, 2) = 4 + 2 \u2212 6 = 0$ certifies that pair as perpendicular with no angle computation at all.',
        'The angle recovered: $\u005ccos\u03b8 = \u005cfrac{\u005cvec a \u005ccdot \u005cvec b}{\u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|} = 62/63$, so $\u03b8 = 10.222179\u00b0$ \u2014 a shallow angle: two nearly-aligned vectors, which is exactly what a large positive dot says.',
      ],
    },
    {
      kind: 'para',
      text: 'The engineering use is the PROJECTION: the amount of $\u005cvec b$ pointing along $\u005cvec a$ is the scalar $(\u005cvec a \u005ccdot \u005cvec b)/\u005c|\u005cvec a\u005c|$ — the dot divided by the length of the direction you project onto. Here the projection of $\u005cvec b$ on $\u005cvec a$ is $62/7 = 8.857143$ units of a-length. The sled Illustration below turns this into the question an engineer actually asks: how much of a slanted pull is doing useful work along the track, and how much is wasted lifting against it?',
    },
    {
      kind: 'example',
      title: 'A sled is hauled by a 700 N force directed along the unit vector (4, 3)/5, while the track runs along the unit vector (3, 4)/5. Find the component of the pull along the track, the component across it, and the angle between pull and track.',
      steps: [
        'Sol. Compute the cosine of the angle between the two unit directions: $\u005ccos\u03b8 = (4/5)(3/5) + (3/5)(4/5) = 12/25 + 12/25 = 24/25$ \u2014 exact, no calculator.',
        'So, the angle is $\u03b8 = \u005carccos(24/25) = 16.260205\u00b0$: the pull is only a little off the track.',
        'Take the projection (the dot with the unit track vector): the drive component is $700 \u00d7 24/25 = 672$ N along the track \u2014 this is the part that actually drags the sled forward.',
        'The across-track component is the perpendicular remainder: $700 \u005csin\u03b8 = 700 \u00d7 7/25 = 196$ N \u2014 the part wasted lifting the runners (here the 7-24-25 family pays out again).',
        'Check: $672\u00b2 + 196\u00b2 = 451584 + 38416 = 490000 = 700\u00b2$ \u2014 the two components rebuild the full pull exactly.',
        'Hence $672$ N drives the sled and $196$ N wastes itself across the track, with the pull inclined at $16.26\u00b0$ to the run.',
      ],
      answer: 'drive $672$ N along the track, waste $196$ N across it; $\u03b8 = 16.260205\u00b0$ (cos $\u03b8 = 24/25$)',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cross product (vector product)',
      text: 'The cross product of vectors $\u005cvec a$ and $\u005cvec b$ is said to be the VECTOR $\u005cvec a \u005ctimes \u005cvec b$ whose magnitude is $\u005c|\u005cvec a\u005ctimes\u005cvec b\u005c| = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005csin\u03b8$ and whose direction is perpendicular to BOTH $\u005cvec a$ and $\u005cvec b$, pointed by the right-hand rule: curl the fingers of the right hand from $\u005cvec a$ toward $\u005cvec b$ through the angle $\u03b8$, and the thumb gives $\u005cvec a \u005ctimes \u005cvec b$. In rectangular components, $\u005cvec a \u005ctimes \u005cvec b = (a_y b_z \u2212 a_z b_y, \\ a_z b_x \u2212 a_x b_z, \\ a_x b_y \u2212 a_y b_x)$.',
    },
    {
      kind: 'figure',
      caption: 'The cross product read. The parallelogram spanned by a = (2, 3, 6) and b = (1, 4, 8) is the tinted panel; curling from a to b (green arc) drives the right hand so the thumb — the teal arrow — is the unit normal n = (0, −2, 1)/√5. The magnitude |a×b| = 5√5 = 11.180340 is simultaneously the parallelogram\u2019s area and |a||b|sin θ: two identities, one number.',
      svg: mech1BCross({
        aria: 'A tinted parallelogram spanned by two orange vectors a and b from a common origin, a green curl arc from a to b, and a teal upward arrow showing the unit normal direction, labelled n equal to 0, minus 2, 1 over root 5.',
        title: 'THE CROSS PRODUCT: AREA + NORMAL, BY THE RIGHT HAND',
        nLab: 'n = (0, \u22122, 1)/\u221a5',
        note: '|a\u00d7b| = |a||b| sin \u03b8 = 5\u221a5 = 11.180340 — the parallelogram\u2019s area',
      }),
    },
    {
      kind: 'para',
      text: 'The cross product\u2019s properties, each verified on the same census pair, show a temperament opposite to the dot\u2019s at every point:',
    },
    {
      kind: 'list',
      items: [
        'Anticommutative: $\u005cvec b \u005ctimes \u005cvec a = \u2212(\u005cvec a \u005ctimes \u005cvec b)$ \u2014 the census computes $\u005cvec a \u005ctimes \u005cvec b = (0, \u221210, 5)$ and $\u005cvec b \u005ctimes \u005cvec a = (0, 10, \u22125)$; reversing the order flips the normal. Order is everything here, which is why the right-hand rule names a DIRECTION and not just a size.',
        'Self-cross: $\u005cvec a \u005ctimes \u005cvec a = (0, 0, 0)$ \u2014 a vector is parallel to itself, $\u005csin 0\u00b0 = 0$: no span, no area, no normal.',
        'Parallelism detector: $\u005cvec a \u005ctimes \u005cvec b = \u005cvec 0$ if and only if the vectors are parallel \u2014 the witness $(3, 6, 9) \u005ctimes (1, 2, 3) = (18 \u2212 18, \\ 9 \u2212 9, \\ 6 \u2212 6) = \u005cvec 0$ certifies $(3, 6, 9) = 3(1, 2, 3)$ as parallel without dividing.',
        'The area reading: $\u005c|\u005cvec a \u005ctimes \u005cvec b\u005c| = 5\u221a5 = 11.180340$ is the area of the parallelogram spanned by $\u005cvec a$ and $\u005cvec b$ \u2014 the cross is a vector, and its MAGNITUDE is that area.',
        'The two identities AGREE: the geometric magnitude $\u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005csin\u03b8 = 63 \u00d7 \u221a(1 \u2212 (62/63)\u00b2) = \u221a125$ equals the component-route $\u005csqrt(0\u00b2 + 10\u00b2 + 5\u00b2) = \u221a125$ exactly \u2014 the lesson\u2019s signature check, both routes one number.',
        'The unit normal: $(\u005cvec a \u005ctimes \u005cvec b)/\u005c|\u005cvec a \u005ctimes \u005cvec b\u005c| = (0, \u22122, 1)/\u221a5$ \u2014 a unit vector (squares $(4 + 1)/5 = 1$) perpendicular to both spanners: $(0, \u22122, 1) \u005ccdot \u005cvec a = \u22126 + 6 = 0$ and $(0, \u22122, 1) \u005ccdot \u005cvec b = \u22128 + 8 = 0$, both zero as the definition demands.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two instruments, one pair of vectors',
      text: 'For the same census pair the dot reads 62 (they lean together) and the cross reads 11.18 (they are also somewhat tilted). The instruments are complementary: the dot is largest when vectors ALIGN ($\u005ccos\u03b8$ peaks at 1) and dies when they are perpendicular; the cross is largest when they TILT ($\u005csin\u03b8$ peaks at 1) and dies when they are parallel. Between them they settle every angular relationship a mechanics problem can ask \u2014 and in chapter 2 the cross grows into the moment of a force, the quantity that turns forces about points.',
    },
    /* -------------------------------------------------------------- */
    /* 9. exam corner + the component census receipt                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam corner' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: resolve first, add second, name the angle last',
      text: 'Four habits collect the marks on this material, drilled in this order. RESOLVE FIRST: the component sum is the default route for ANY force system; the parallelogram law earns its keep as the two-force geometric check (the cos = 16/65 cross-check of Illustration 2) and as the source of the law of cosines, not as the everyday computer. SPEND THE FAMILY: a direction seeded with (3, 4, 5), (5, 12, 13), (7, 24, 25) or their kin resolves in exact integers — examiners plant these angles on purpose, so recognize $\\cos\\theta = 4/5$ on sight and write components with no calculator. NAME ANGLES WITH ATAN2 HONESTY: the reference arctangent is not the direction angle until the quadrant signs have spoken — the force (\u2212100, 240) N points at $112.619865\u00b0$, not $67.380135\u00b0$, and one quadrant slip costs the whole mark. CLOSE THE RECEIPTS: in space, cos\u00b2\u03b1 + cos\u00b2\u03b2 + cos\u00b2\u03b3 = 1 is a free self-check on every computed direction (121/121 on the pinned witness); in the plane, rebuild the magnitude from the summed components to catch transcription slips. THE TWO PRODUCTS ARE ONE MARK EACH: dot for projection (how much of the pull drives ALONG the track) and perpendicularity (dot = 0); cross for the spanned area and the unit normal, and for parallelism (cross = the zero vector). Guaranteed openers from this lesson\u2019s register: a two-force resultant at a seeded angle ($87.177979$ N), a component sum with one mirrored force ($617.737808$ N), a direction-cosine rebuild ($780$ N from three cables), and one projection question (cos $\u03b8 = 62/63$).',
    },
    {
      kind: 'table',
      caption: 'The component census — the exact-Pythagorean fast paths and the honest angles. The (3, 4, 5) angle is 36.869898°, NOT 37°: the "\u2248 37\u00b0" reflex is the trap this table exists to kill; likewise the (5, 12, 13) angle is 67.380135°, not 67°.',
      head: ['Force', 'Direction family', 'Components (N)', 'Honest direction angle'],
      rows: [
        ['$300$ N at the 3-4-5 angle', '$(3, 4, 5)$', '$(240, 180)$', '$36.869898\u00b0$ from +x'],
        ['$400$ N at the 3-4-5 angle', '$(3, 4, 5)$', '$(320, 240)$', '$36.869898\u00b0$ from +x'],
        ['$500$ N at the 3-4-5 angle', '$(3, 4, 5)$', '$(400, 300)$', '$36.869898\u00b0$ from +x'],
        ['$260$ N at the mirrored 5-12-13 angle', '$(\u22125/13, \\ 12/13)$', '$(\u2212100, 240)$', '$67.380135\u00b0$ above the \u2212x axis ($112.619865\u00b0$ from +x)'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 10. terms                                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'vector', def: 'A quantity carrying a magnitude AND a direction, written $\\vec F$ with plain magnitude $F$ or $\\|\\vec F\\|$. Force is this chapter\u2019s working vector — a 500 N pull is not fully described until its direction is stated — while mass, time and energy are scalars, settled by one number.' },
        { term: 'resultant', def: 'The single force that replaces a system of concurrent forces with the same external effect on the particle: same magnitude, same direction, same point. Found geometrically by the parallelogram law for two forces, and algebraically by summing rectangular components for any number, in a plane or in space.' },
        { term: 'parallelogram law', def: 'Place two forces tail to tail at $O$, complete the parallelogram with translated copies, and the diagonal from $O$ is the resultant: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\\cos\\theta$ (the law of cosines), with direction from $P$ by the law of sines. The head-to-tail triangle draws the same diagonal with less ink.' },
        { term: 'rectangular components', def: 'The perpendicular shadows of a force on the axes: $F_x = F\\cos\\theta$, $F_y = F\\sin\\theta$. Once every force is resolved, addition becomes two scalar sums $R_x = \\Sigma F_x$, $R_y = \\Sigma F_y$ — and the exact-Pythagorean families (3, 4, 5) and (5, 12, 13) pay those components in integers.' },
        { term: 'unit vector', def: 'A vector of length 1 carrying pure direction, stripped of size. Along a line $AB$ it is $\\vec\\lambda_{AB} = \\vec{AB}/\\|\\vec{AB}\\|$ — the displacement divided by its own length — and a force of magnitude $F$ along it is $\\vec F = F\\,\\vec\\lambda_{AB}$: the scalar physics times the pure direction.' },
        { term: 'direction cosines', def: 'The components of a unit direction: $\\cos\\alpha, \\cos\\beta, \\cos\\gamma$, the cosines of the angles the vector makes with the positive x-, y- and z-axes. They are not independent — they satisfy the receipt $\\cos\u00b2\\alpha + \\cos\u00b2\\beta + \\cos\u00b2\\gamma = 1$, the built-in check that a computed triple is a genuine direction.' },
        { term: 'dot product', def: 'The scalar $\\vec a \\cdot \\vec b = \\|\\vec a\\|\\|\\vec b\\|\\cos\\theta = a_x b_x + a_y b_y + a_z b_z$: geometric form for meaning, component form for computing. It reads ALIGNMENT — largest when vectors align, zero exactly when they are perpendicular — and answers projection questions: how much of this force drives along that line?' },
        { term: 'cross product', def: 'The vector $\\vec a \\times \\vec b$ of magnitude $\\|\\vec a\\|\\|\\vec b\\|\\sin\\theta$, perpendicular to BOTH factors, pointed by the right-hand rule; anticommutative, so order names the direction. Its magnitude is the area of the parallelogram the two vectors span, and it detects parallelism: $\\vec a \\times \\vec b = \\vec 0$ if and only if the vectors are parallel.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. formula cards                                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'Resultant by the law of cosines',
      latex: 'R^2 = P^2 + Q^2 + 2PQ\\cos\\theta',
      note: 'the parallelogram law computed; direction from P by the law of sines, sin \u03b1 / Q = sin \u03b8 / R \u2014 witness: 40 N and 60 N at 60\u00b0 give R = 87.177979 N at \u03b1 = 36.586776\u00b0',
    },
    {
      kind: 'formula',
      name: 'Rectangular components',
      latex: 'F_x = F\\cos\\theta, \\qquad F_y = F\\sin\\theta',
      note: 'the exact families (3, 4, 5) and (5, 12, 13) pay integer components; the honest angles are 36.869898\u00b0 and 67.380135\u00b0 \u2014 NOT 37\u00b0',
    },
    {
      kind: 'formula',
      name: 'The unit vector along a line',
      latex: '\\vec\\lambda_{AB} = \\frac{\\vec r_B − \\vec r_A}{\\|\\vec r_B − \\vec r_A\\|}, \\qquad \\vec F = F\\,\\vec\\lambda_{AB}',
      note: 'two points buy the direction; the witness (2, 6, 9)/11 turns a 550 N pull into the exact Cartesian force (100, 300, 450) N',
    },
    {
      kind: 'formula',
      name: 'The direction-cosine identity',
      latex: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1',
      note: 'the 3D receipt: every genuine direction squares-sums to one \u2014 witness (4 + 36 + 81)/121 = 121/121 for the pinned (2, 6, 9)',
    },
    {
      kind: 'formula',
      name: 'The dot product',
      latex: '\\vec a \\cdot \\vec b = \\|\\vec a\\|\\,\\|\\vec b\\|\\cos\\theta = a_x b_x + a_y b_y + a_z b_z',
      note: 'the projection scalar; census pair gives 62 and cos \u03b8 = 62/63 (\u03b8 = 10.222179\u00b0); zero if and only if perpendicular',
    },
    {
      kind: 'formula',
      name: 'The cross product magnitude',
      latex: '\\|\\vec a \\times \\vec b\\| = \\|\\vec a\\|\\,\\|\\vec b\\|\\sin\\theta',
      note: 'the spanned parallelogram\u2019s area; census witness 5\u221a5 = 11.180340 by BOTH routes; zero if and only if parallel',
    },
    /* -------------------------------------------------------------- */
    /* 12. self-check quiz (key pinned [2, 0, 3, 1, 2])               */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Two concurrent forces $P = 40$ N and $Q = 60$ N act at $60\u00b0$ to each other. The squared magnitude $R\u00b2$ of their resultant, by the parallelogram law, is \u2014',
          options: [
            '5200 N\u00b2, from R\u00b2 = P\u00b2 + Q\u00b2 = 1600 + 3600 \u2014 the cross term never contributes',
            '10000 N\u00b2, from R\u00b2 = (P + Q)\u00b2 = 1600 + 3600 + 4800 \u2014 the angle between the forces is irrelevant',
            '7600 N\u00b2, from R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ cos 60\u00b0 = 1600 + 3600 + 2400, so R = \u221a7600 = 87.177979 N',
            '2400 N\u00b2, from the cross term 2PQ cos 60\u00b0 alone \u2014 the two squares cancel at 60\u00b0',
          ],
          answer: 2,
          explain: 'The parallelogram law spends ALL three terms: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\\cos\\theta$, and at $60\u00b0$ the cross term is $2(40)(60)(1/2) = 2400$, so $R\u00b2 = 7600$ and $R = 20\\sqrt{19} = 87.177979$ N. Option (a) drops the cross term \u2014 that is the PERPENDICULAR-case value, licensed only at $\u03b8 = 90\u00b0$ where $\u005ccos\u03b8 = 0$. Option (b) is the collinear same-sense square: $(P + Q)\u00b2$ silently sets $\u005ccos\u03b8 = 1$, i.e. $\u03b8 = 0\u00b0$, which contradicts the given $60\u00b0$. Option (d) keeps only the cross term \u2014 the squares carry the two magnitudes and never cancel; a resultant assembled from nothing but the mutual tilt the leftover $\u221a2400 = 48.99$ N would be a “resultant” assembled from nothing but the mutual tilt — a value no licensed route produces. The law is one equation with all three terms, not a menu.',
        },
        {
          q: 'A 300 N force acts at the (3, 4, 5) angle above the +x axis (cos \u03b8 = 4/5, sin \u03b8 = 3/5). Its rectangular components are \u2014',
          options: [
            '(240, 180) N \u2014 Fx = 300 \u00d7 4/5 and Fy = 300 \u00d7 3/5, both exact',
            '(180, 240) N \u2014 the legs swapped, x taking the 3 leg and y taking the 4 leg',
            '(300, 180) N \u2014 the full magnitude kept on x and only the 3 leg on y',
            '(240, 300) N \u2014 the full magnitude kept on y and only the 4 leg on x',
          ],
          answer: 0,
          explain: 'Resolution multiplies the magnitude by the direction cosines: $F_x = F\\cos\u03b8 = 300 × 4/5 = 240$ N and $F_y = F\\sin\u03b8 = 300 × 3/5 = 180$ N, so the force is $(240, 180)$ N exactly \u2014 the (3, 4, 5) family pays in integers, no calculator. Option (b) swaps the legs: that pair describes 300 N at the COMPLEMENTARY angle $53.130102\u00b0$, where $\u005ccos\u03b8 = 3/5$. Options (c) and (d) keep $F$ itself as one component \u2014 but a component is the shadow of $F$ on an axis, strictly shorter than $F$ unless the force lies ON that axis; here the force is $36.869898\u00b0$ off both axes, so BOTH components must come in below 300. The honest angle is $36.869898\u00b0$, not $37\u00b0$: the family, not the slide-rule reflex, is the authority.',
        },
        {
          q: 'For $v = (2, 6, 9)$ the direction cosines are cos \u03b1 = 2/11, cos \u03b2 = 6/11, cos \u03b3 = 9/11. The direction-cosine identity says their squares sum to \u2014',
          options: [
            '9/121 \u2014 only the largest cosine squared survives the sum',
            '41/121 \u2014 the squares 4, 36 and 81 minus the magnitude squared',
            '11/121 \u2014 the components summed, divided by the magnitude squared',
            '121/121 = 1 exactly \u2014 (4 + 36 + 81)/121, the identity in action',
          ],
          answer: 3,
          explain: 'The identity $\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = 1$ is exact for every vector: here $(2/11)\u00b2 + (6/11)\u00b2 + (9/11)\u00b2 = (4 + 36 + 81)/121 = 121/121 = 1$. Option (a) squares only one cosine \u2014 the identity demands all three, and even the largest cosine squared alone is $(9/11)\u00b2 = 81/121$, not $9/121$. Option (b) invents a subtraction: nothing in the derivation removes the magnitude squared \u2014 the numerator IS $v_x\u00b2 + v_y\u00b2 + v_z\u00b2 = \u005c|v\u005c|\u00b2$, which is why the fraction collapses to 1. Option (c) adds the components ($2 + 6 + 9 = 17$, not 11) \u2014 sums of raw components carry no cosine meaning; the identity squares FIRST, then sums. A triple of cosines that fails this receipt is arithmetic noise, not a direction.',
        },
        {
          q: 'For $a = (2, 3, 6)$ and $b = (1, 4, 8)$, the angle \u03b8 between them satisfies \u2014',
          options: [
            'cos \u03b8 = 62/7 \u2014 the dot divided by |a| only; |b| never enters',
            'cos \u03b8 = 62/63, so \u03b8 = arccos(62/63) = 10.222179\u00b0 \u2014 a shallow angle between nearly aligned vectors',
            'cos \u03b8 = 62/81 \u2014 the dot divided by |b|\u00b2; |a| never enters',
            'cos \u03b8 = 63/62 \u2014 larger than 1, so the vectors are antiparallel',
          ],
          answer: 1,
          explain: 'The dot is $a \\cdot b = 2 + 12 + 48 = 62$, the lengths are $\|a\| = 7$ and $\|b\| = 9$, and $\u005ccos\u03b8 = 62/(7 × 9) = 62/63$ \u2014 BOTH lengths enter the denominator. Then $\u03b8 = 10.222179\u00b0$, shallow, exactly what a large positive dot demands. Option (a) computes the projection of $b$ on $a$ in a-units ($62/7 = 8.857143$) \u2014 a length, not a cosine; it can exceed 1 with no contradiction. Option (b) divides by $\|b\|\u00b2$: one length times one SQUARED length is a mismatched unit, licensed by nothing. Option (d) inverts the fraction and then misreads the out-of-range value $63/62 > 1$ as antiparallelism \u2014 a cosine outside $[\u22121, 1]$ is a sign the arithmetic slipped, never a geometric verdict.',
        },
        {
          q: 'With $a = (2, 3, 6)$ and $b = (1, 4, 8)$, the cross product $a × b$ equals \u2014',
          options: [
            '(0, 10, \u22125) \u2014 the right-hand rule run from b toward a',
            '(10, 0, \u22125) \u2014 the j-slot and k-slot results interchanged',
            '(0, -10, 5), with magnitude \u221a125 = 5\u221a5 = 11.180340 \u2014 the parallelogram\u2019s area',
            '(0, \u221210, \u22125) \u2014 both non-i components negative',
          ],
          answer: 2,
          explain: 'The component formula gives $a × b = (a_y b_z \u2212 a_z b_y, \\ a_z b_x \u2212 a_x b_z, \\ a_x b_y \u2212 a_y b_x) = (24 \u2212 24, \\ 6 \u2212 16, \\ 8 \u2212 3) = (0, \u221210, 5)$, and its magnitude is $\u221a(0 + 100 + 25) = \u221a125 = 5√5 = 11.180340$ \u2014 which the geometric identity confirms: $63 × (5√5/63) = 5√5$, both routes one number. Option (a) is $b × a$, the anticommutative flip: curling the right hand from $b$ toward $a$ reverses the thumb. Option (b) scrambles the slots \u2014 the cyclic pattern fixes each slot to its own pair of components, and interchanging them is not a licensed rearrangement. Option (d) flips the k-slot: the third slot is $a_x b_y \u2212 a_y b_x = 8 \u2212 3 = +5$, and its sign is exactly what the right-hand rule and the normal $(0, \u22122, 1)/√5$ read.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. graded exercises (15, L1–L6, full Cengage solutions)       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — resultants, components, and the two products',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A 300 N force acts at the (3, 4, 5) angle above the +x axis. Resolve it into rectangular components, then rebuild the magnitude and the direction angle from the components.',
              solution: [
                'Sol. Read the family: (3, 4, 5) has leg 4 adjacent to the angle (along x) and leg 3 opposite it (along y), so cos \u03b8 = 4/5 and sin \u03b8 = 3/5.',
                'Resolve: $F_x = 300 × 4/5 = 240$ N and $F_y = 300 × 3/5 = 180$ N \u2014 exact integers, the family paying out with no calculator.',
                'Rebuild the magnitude: $√(240\u00b2 + 180\u00b2) = √(57600 + 32400) = √90000 = 300$ N \u2014 the round trip returns the given magnitude.',
                'Rebuild the angle: $θ = \\operatorname{atan2}(180, \\ 240) = 36.869898\u00b0$ \u2014 the honest angle; the reflex \u201c37\u00b0\u201d is the trap this lesson names.',
                'Hence $F = (240, \\ 180)$ N, a 300 N force at $36.869898\u00b0$ above the +x axis.',
              ],
              answer: 'F = (240, 180) N; |F| = 300 N at 36.869898° from +x — exact by the (3, 4, 5) family',
              figures: [
                {
                  caption: 'The (3, 4, 5) resolution drill for Exercise 1: legs 240 and 180 under hypotenuse 300, the honest angle 36.869898° marked at O — the family that pays exact components.',
                  svg: mech1BCompTri({
                    aria: 'Exercise 1: a 300 newton force at the 3, 4, 5 angle resolved into dashed legs 240 and 180 newtons along the axes, with the honest angle 36.8699 degrees marked at the origin.',
                  }),
                },
              ],
            },
            {
              q: 'A 260 N force acts at the (5, 12, 13) angle above the +x axis. Resolve it into rectangular components and verify the magnitude round-trips.',
              solution: [
                'Sol. The (5, 12, 13) family: leg 5 adjacent (along x), leg 12 opposite (along y), hypotenuse 13 \u2014 so cos \u03b8 = 5/13 and sin \u03b8 = 12/13.',
                'Resolve: $F_x = 260 × 5/13 = 100$ N and $F_y = 260 × 12/13 = 240$ N \u2014 exact, because $260 = 20 × 13$ lets the hypotenuse cancel.',
                'Rebuild: $√(100\u00b2 + 240\u00b2) = √(10000 + 57600) = √67600 = 260$ N \u2014 consistent.',
                'Direction: $θ = \\operatorname{atan2}(240, \\ 100) = 67.380135\u00b0$ \u2014 the 5-12-13 honest angle, steeper than its 3-4-5 cousin.',
                'Hence $F = (100, \\ 240)$ N at $67.380135\u00b0$ above the +x axis.',
              ],
              answer: 'F = (100, 240) N; |F| = 260 N at 67.380135° from +x — exact by the (5, 12, 13) family',
            },
            {
              q: 'A force has Cartesian form (−100, 240) N. Find its magnitude and its direction angle from the +x axis, and explain why the reference arctangent alone is not the answer.',
              solution: [
                'Sol. Magnitude first: $√((\u2212100)\u00b2 + 240\u00b2) = √(10000 + 57600) = √67600 = 260$ N.',
                'Reference angle: arctan$(240/100) = 67.380135\u00b0$ \u2014 the 5-12-13 angle again, but only as a REFERENCE.',
                'Quadrant check: $F_x = \u2212100 < 0$ and $F_y = 240 > 0$, so the vector lives in the second quadrant; atan2 does the correction: $θ = 180\u00b0 \u2212 67.380135\u00b0 = 112.619865\u00b0$ from +x \u2014 equivalently $67.380135\u00b0$ above the \u2212x axis.',
                'Verify by resolution: $260\\cos 112.619865\u00b0 = 260 × (\u22125/13) = \u2212100$ and $260\\sin 112.619865\u00b0 = 240$ \u2014 both components return exactly.',
                'Hence the force is 260 N at $112.619865\u00b0$ from +x; the negative x-component was the quadrant signal all along, and ignoring it would misplace the force by $45.24\u00b0$ into the first quadrant.',
              ],
              answer: '|F| = 260 N at 112.619865° from +x (67.380135° above the −x axis); components (−100, 240) N',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Two perpendicular pulls act on a pin: 240 N due east and 180 N due north. Find the resultant by components and verify it by the law of cosines.',
              solution: [
                'Sol. Components: the east pull is $(240, 0)$ N and the north pull $(0, 180)$ N; perpendicular forces share no axis work, so $R = (240 + 0, \\ 0 + 180) = (240, 180)$ N.',
                'Magnitude: $√(240\u00b2 + 180\u00b2) = √90000 = 300$ N \u2014 the (3, 4, 5) family read backwards from legs 240 and 180.',
                'Direction: $θ = \\operatorname{atan2}(180, \\ 240) = 36.869898\u00b0$ from the eastward axis.',
                'Cross-check by the law of cosines at $\u03b8 = 90\u00b0$: $R\u00b2 = 240\u00b2 + 180\u00b2 + 2(240)(180)\\cos 90\u00b0 = 57600 + 32400 + 0 = 90000$ \u2014 the cross term dies at right angles, and the same 300 N returns.',
                'Hence the resultant is 300 N at $36.869898\u00b0$ north of east.',
              ],
              answer: 'R = (240, 180) N; |R| = 300 N at 36.869898° from +x (the law of cosines with cos 90° = 0 agrees)',
            },
            {
              q: 'For a = (2, 3, 6) and b = (1, 4, 8), compute a·b by components, recover the angle between the vectors from the geometric form, and verify a·a and b·b as receipts.',
              solution: [
                'Sol. Component form: $a \\cdot b = (2)(1) + (3)(4) + (6)(8) = 2 + 12 + 48 = 62$.',
                'Lengths: $\|a\| = √(4 + 9 + 36) = √49 = 7$ and $\|b\| = √(1 + 16 + 64) = √81 = 9$, so $\|a\|\|b\| = 63$.',
                'Geometric form: $\\cos\u03b8 = 62/63$, so $θ = \\arccos(62/63) = 10.222179\u00b0$ \u2014 shallow, as a large positive dot demands.',
                'Receipts: $a \\cdot a = 4 + 9 + 36 = 49 = \|a\|\u00b2$ and $b \\cdot b = 1 + 16 + 64 = 81 = \|b\|\u00b2$ \u2014 the self-dot is the squared magnitude, both exact here.',
                'Hence $a \\cdot b = 62$ with $\u005ccos\u03b8 = 62/63$ and $\u03b8 = 10.222179\u00b0$ between the vectors.',
              ],
              answer: 'a·b = 62 with |a| = 7, |b| = 9; cos θ = 62/63 and θ = 10.222179°',
            },
            {
              q: 'A 300 N pull at the (3, 4, 5) angle and a 400 N pull at the SAME angle act on the same pin. Sum them by components and explain why the resultant\u2019s angle comes out unchanged.',
              solution: [
                'Sol. Resolve both: 300 N at the 3-4-5 angle is $(240, 180)$ N and 400 N at the same angle is $(320, 240)$ N \u2014 two exact family payouts.',
                'Sum: $R = (240 + 320, \\ 180 + 240) = (560, 420)$ N.',
                'Magnitude: $√(560\u00b2 + 420\u00b2) = √(313600 + 176400) = √490000 = 700$ N.',
                'Direction: $\\operatorname{atan2}(420, \\ 560) = 36.869898\u00b0$ \u2014 the SAME angle as both forces. No accident: each force is a multiple of the unit direction $(4/5, 3/5)$, hence collinear, and collinear same-sense forces add to a longer vector on the same line.',
                'Hence $R = 700$ N at $36.869898\u00b0$ \u2014 same-family forces stay in family.',
              ],
              answer: 'R = (560, 420) N = 700 N at 36.869898° from +x — collinear same-family forces stay in family',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Forces P = 40 N and Q = 60 N act at 60° to each other. Find the resultant by the law of cosines and its direction from P by the law of sines; then verify the direction by the component route and close the force triangle.',
              solution: [
                'Sol. Law of cosines: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\\cos 60\u00b0 = 1600 + 3600 + 2(40)(60)(0.5) = 1600 + 3600 + 2400 = 7600$.',
                'So $R = √7600 = 20√19 = 87.177979$ N \u2014 inside the bounds $\|Q \u2212 P\| = 20$ and $P + Q = 100$, as any resultant must be.',
                'Direction by the law of sines: $\\frac{\\sin\u03b1}{Q} = \\frac{\\sin 60\u00b0}{R}$, so $\\sin\u03b1 = 51.961524/87.177979$ and $α = \\arcsin(51.961524/87.177979) = 36.586776\u00b0$ from the 40 N force.',
                'Component-route agreement: $\\operatorname{atan2}(60\\sin 60\u00b0, \\ 40 + 60\\cos 60\u00b0) = \\operatorname{atan2}(51.961524, \\ 70) = 36.586776\u00b0$ \u2014 both routes give the same $36.586776\u00b0$; the angle from Q is $60\u00b0 \u2212 36.586776\u00b0 = 23.413224\u00b0$.',
                'Force-triangle closure: $36.586776\u00b0 + 120\u00b0 + 23.413224\u00b0 = 180\u00b0$ \u2014 \u03b1, the supplement of the 60\u00b0 angle, and the angle at Q\u2019s side close the triangle exactly.',
                'Hence the resultant is $87.177979$ N at $36.586776\u00b0$ from the 40 N force.',
              ],
              answer: 'R = √7600 = 20√19 = 87.177979 N at α = 36.586776° from P (and 23.413224° from Q)',
            },
            {
              q: 'F1 = 500 N acts at the (3, 4, 5) angle above +x; F2 = 260 N acts at 112.619865° from +x (the mirrored 5-12-13 direction). Sum the forces by components, find the resultant\u2019s magnitude and direction, and cross-check the magnitude by the law of cosines.',
              solution: [
                'Sol. Resolve $F_1$: at the 3-4-5 angle, $F_1 = (400, \\ 300)$ N \u2014 exact.',
                'Resolve $F_2$: the mirrored 5-12-13 direction has unit components $(\u22125/13, 12/13)$, so $F_2 = (\u2212100, \\ 240)$ N \u2014 the negative x-leg doing the quadrant work.',
                'Sum: $R = (400 \u2212 100, \\ 300 + 240) = (300, \\ 540)$ N.',
                'Magnitude: $√(300\u00b2 + 540\u00b2) = √(90000 + 291600) = √381600 = 20√954 = 617.737808$ N.',
                'Direction: $θ = \\operatorname{atan2}(540, \\ 300) = 60.945396\u00b0$ from +x \u2014 first quadrant, no correction.',
                'Geometric cross-check: the angle between the forces is $112.619865\u00b0 \u2212 36.869898\u00b0 = 75.749967\u00b0$ with $\u005ccos\u03b8 = 16/65$ exactly, so $R\u00b2 = 500\u00b2 + 260\u00b2 + 2(500)(260)(16/65) = 317600 + 64000 = 381600$ \u2014 the same 381600 under the radical, both routes one number.',
                'Hence $R = 617.737808$ N at $60.945396\u00b0$ from the +x axis.',
              ],
              answer: 'R = (300, 540) N; |R| = 20√954 = 617.737808 N at 60.945396° from +x — the law-of-cosines route (cos between = 16/65) agrees exactly',
              figures: [
                {
                  caption: 'The component-sum diagram for Exercise 8, drawn head to tail: F1 laid down from O, F2 riding on F1\u2019s tip, and R closing the triangle from O — the head-to-tail reading of (400, 300) + (\u2212100, 240) = (300, 540) N.',
                  svg: mech1BSvg(640, 420, 'Exercise 8: the head to tail component sum with F1 of 400 and 300 newtons, F2 of minus 100 and 240 newtons riding on F1 tip, and resultant R of 300 and 540 newtons closing the triangle at 60.95 degrees.', [
                    mech1BLine(70, 330, 560, 330, c11.green, 2),
                    mech1BLine(120, 390, 120, 50, c11.teal, 2),
                    mech1BTxt(568, 334, 'x', 13, c11.ink, 'start'),
                    mech1BTxt(114, 56, 'y', 13, c11.ink, 'end'),
                    mech1BLine(120, 330, 340, 330, c11.amber, 2, '5 4'),
                    mech1BLine(340, 330, 340, 165, c11.amber, 2, '5 4'),
                    mech1BLine(340, 165, 285, 165, c11.amber, 2, '5 4'),
                    mech1BLine(285, 165, 285, 33, c11.amber, 2, '5 4'),
                    mech1BArrow(120, 330, 340, 165, c11.orange, 2.8),
                    mech1BArrow(340, 165, 285, 33, c11.teal, 2.8),
                    mech1BArrow(120, 330, 285, 33, c11.green, 3),
                    mech1BDot(120, 330, c11.ink, 4.5),
                    mech1BTxt(104, 346, 'O', 13, c11.ink, 'middle', '700'),
                    mech1BTxt(250, 255, 'F1 = (400, 300) N', 12, c11.orange, 'start'),
                    mech1BTxt(278, 60, 'F2 = (\u2212100, 240) N', 12, c11.tealInk, 'end'),
                    mech1BTxt(205, 150, 'R = (300, 540) N', 12, c11.ink, 'end'),
                    mech1BTxt(230, 344, '400', 11.5, c11.amber),
                    mech1BTxt(352, 250, '300', 11.5, c11.amber, 'start'),
                    mech1BTxt(312, 179, '\u2212100', 11.5, c11.amber),
                    mech1BTxt(297, 100, '240', 11.5, c11.amber, 'start'),
                    mech1BArc(120, 330, 46, 0, -60.945396 * Math.PI / 180, c11.green, 2),
                    mech1BTxt(185, 291, '60.95°', 11.5, c11.ink),
                    mech1BTxt(320, 26, 'THE HEAD-TO-TAIL COMPONENT SUM: F1 THEN F2, R CLOSES FROM O', 13, c11.ink, 'middle', '700'),
                    mech1BTxt(320, 408, 'head to tail: F2 rides on F1\u2019s tip; R closes the triangle from O', 11.5, c11.tealInk),
                  ]),
                },
              ],
            },
            {
              q: 'For a = (2, 3, 6) and b = (1, 4, 8), compute a×b by the component formula, then verify its magnitude by BOTH routes — the component square-root and the geometric |a||b| sin θ — using cos θ = 62/63 from the dot census.',
              solution: [
                'Sol. Component formula: $a × b = (a_y b_z \u2212 a_z b_y, \\ a_z b_x \u2212 a_x b_z, \\ a_x b_y \u2212 a_y b_x)$.',
                'Substitute: $(3 × 8 \u2212 6 × 4, \\ 6 × 1 \u2212 2 × 8, \\ 2 × 4 \u2212 3 × 1) = (24 \u2212 24, \\ 6 \u2212 16, \\ 8 \u2212 3) = (0, \u221210, 5)$.',
                'Magnitude by components: $√(0\u00b2 + 100 + 25) = √125 = 5√5 = 11.180340$.',
                'Magnitude by the geometric identity: $\|a\|\|b\|\\sin\u03b8$ with $\\sin\u03b8 = √(1 \u2212 (62/63)\u00b2) = 5√5/63$, so $63 × (5√5/63) = 5√5$ \u2014 the two identities agree exactly.',
                'Hence $a × b = (0, \\ \u221210, \\ 5)$ with magnitude $5√5 = 11.180340$ \u2014 one number by two independent routes.',
              ],
              answer: 'a×b = (0, −10, 5); |a×b| = √125 = 5√5 = 11.180340, and |a||b| sin θ gives the same 5√5',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Three cables pull one ring with Cartesian forces (180, 0, 0) N, (0, 240, 0) N and (0, 0, 720) N. Find the resultant\u2019s magnitude, its direction cosines, its axis angles, and verify the direction-cosine identity.',
              solution: [
                'Sol. The three pulls are already Cartesian and mutually perpendicular, so the sums are trivial: $R = (180 + 0 + 0, \\ 0 + 240 + 0, \\ 0 + 0 + 720) = (180, \\ 240, \\ 720)$ N.',
                'Magnitude: $√(180\u00b2 + 240\u00b2 + 720\u00b2) = √(32400 + 57600 + 518400) = √608400 = 780$ N exactly, since $780\u00b2 = 608400$.',
                'Direction cosines: $\\cos\u03b1 = 180/780 = 3/13$, $\\cos\u03b2 = 240/780 = 4/13$, $\\cos\u03b3 = 720/780 = 12/13$ \u2014 the (3, 4, 12, 13) quadruple.',
                'Identity receipt: $(9 + 16 + 144)/169 = 169/169 = 1$ exactly \u2014 the triple is a genuine direction.',
                'Axis angles: $α = \\arccos(3/13) = 76.657636\u00b0$, $β = \\arccos(4/13) = 72.079787\u00b0$, $γ = \\arccos(12/13) = 22.619865\u00b0$ \u2014 note $\u03b3$ is exactly $90\u00b0 \u2212 67.380135\u00b0$, the 5-12-13 complement.',
                'Hence one 780 N force with direction cosines $(3/13, \\ 4/13, \\ 12/13)$ replaces the three cables.',
              ],
              answer: '|R| = 780 N with cosines (3/13, 4/13, 12/13); axis angles 76.657636°, 72.079787°, 22.619865°; the identity (9 + 16 + 144)/169 = 1 confirms the direction',
            },
            {
              q: 'A direction in space is carried by the vector (2, 6, 9). Compute its direction cosines and axis angles, verify the cos² identity, and then write the Cartesian force of a 275 N pull along this direction.',
              solution: [
                'Sol. Length: $√(2\u00b2 + 6\u00b2 + 9\u00b2) = √(4 + 36 + 81) = √121 = 11$ \u2014 an integer, which is why this witness pays exact ratios.',
                'Direction cosines: $\\cos\u03b1 = 2/11$, $\\cos\u03b2 = 6/11$, $\\cos\u03b3 = 9/11$.',
                'Axis angles: $α = \\arccos(2/11) = 79.524318\u00b0$, $β = \\arccos(6/11) = 56.944269\u00b0$, $γ = \\arccos(9/11) = 35.096801\u00b0$ \u2014 the vector leans farthest from x (smallest cosine) and nearest to z.',
                'Identity: $(4 + 36 + 81)/121 = 121/121 = 1$ exactly \u2014 the receipt closes.',
                'The force: $F = 275 × (2, 6, 9)/11 = 25 × (2, 6, 9) = (50, \\ 150, \\ 225)$ N; rebuild the magnitude: $√(2500 + 22500 + 50625) = √75625 = 275$ N.',
                'Hence the 275 N pull is $(50, \\ 150, \\ 225)$ N along axis angles $79.524318\u00b0$, $56.944269\u00b0$, $35.096801\u00b0$.',
              ],
              answer: 'cosines (2/11, 6/11, 9/11); angles 79.524318°, 56.944269°, 35.096801°; F = 275(2, 6, 9)/11 = (50, 150, 225) N',
              figures: [
                {
                  caption: 'The 3D axis cage for Exercise 11: the pinned direction (2, 6, 9) with axis angles \u03b1 = 79.52°, \u03b2 = 56.94° and \u03b3 = 35.10°, and the 275 N pull riding it as (50, 150, 225) N \u2014 magnitude times unit vector.',
                  svg: mech1BCage({
                    aria: 'Exercise 11: an axonometric cage with the direction 2, 6, 9 drawn as an orange arrow over dashed amber component legs, with axis angles alpha, beta and gamma marked.',
                    title: 'THE 3D AXIS CAGE: v = (2, 6, 9), |v| = 11',
                    comps: ['2', '6', '9'],
                    vLab: 'v = (2, 6, 9)',
                    note: 'cosines (2/11, 6/11, 9/11): squares (4 + 36 + 81)/121 = 121/121 = 1',
                  }),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Find \u03bb so that (2, \u03bb, 1) is perpendicular to (1, −1, 3), verify the answer by recomputing the dot, and show the nearby value \u03bb = 4 fails.',
              solution: [
                'Sol. The perpendicularity test: two nonzero vectors are perpendicular if and only if their dot is zero. Compute $(2, \\ \u03bb, \\ 1) \\cdot (1, \\ \u22121, \\ 3) = 2 \u2212 \u03bb + 3 = 5 \u2212 \u03bb$.',
                'Set the dot to zero: $5 \u2212 \u03bb = 0$ gives $λ = 5$.',
                'Verify: $(2, 5, 1) \\cdot (1, \u22121, 3) = 2 \u2212 5 + 3 = 0$ \u2014 certified. The neighbor $λ = 4$ leaves the dot at $2 \u2212 4 + 3 = 1 ≠ 0$: near-misses do not count.',
                'Same test on the lesson\u2019s witness: $(4, 1, \u22123) \\cdot (1, 2, 2) = 4 + 2 \u2212 6 = 0$ \u2014 the dot product settles perpendicularity with no angle computation at all.',
                'Hence $λ = 5$.',
              ],
              answer: 'λ = 5 — the dot 2 − λ + 3 = 5 − λ must vanish; λ = 4 leaves dot = 1 ≠ 0',
            },
            {
              q: 'For the census pair a = (2, 3, 6), b = (1, 4, 8) with a·b = 62: find the projection of b along a, the perpendicular remainder of b, and show the remainder equals |a×b|/|a|.',
              solution: [
                'Sol. The projection of $b$ along $a$ is the dot divided by the length projected onto: $(a \\cdot b)/\|a\| = 62/7 = 8.857143$ a-units \u2014 the amount of $b$ pointing along $a$.',
                'The perpendicular remainder: $|\u005cvec b_\u005cperp|\u00b2 = \u005c|b\u005c|\u00b2 \u2212 (8.857143)\u00b2 = 81 \u2212 3844/49 = (3969 \u2212 3844)/49 = 125/49$, so $|\u005cvec b_\u005cperp| = √125/7 = 5√5/7 = 1.597191$.',
                'The cross connection: $\|a × b\|/\|a\| = 11.180340/7 = 1.597191$ \u2014 EXACTLY the remainder. The cross magnitude cut down by $\|a\|$ IS the perpendicular part of $b$ relative to $a$.',
                'Rebuild check: $8.857143\u00b2 + 1.597191\u00b2 = 3844/49 + 125/49 = 3969/49 = 81 = \|b\|\u00b2$ \u2014 projection plus remainder rebuilds $b$ exactly.',
                'Hence the along part is $62/7 = 8.857143$ a-units and the across part is $5√5/7 = 1.597191$, certified two ways.',
              ],
              answer: 'projection = 62/7 = 8.857143 a-units; perpendicular remainder = 5√5/7 = 1.597191 = |a×b|/|a|',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'For the census pair a = (2, 3, 6), b = (1, 4, 8) with a×b = (0, −10, 5): build the unit normal, verify it is unit and perpendicular to BOTH spanners, compute b×a, and read the parallelogram\u2019s area.',
              solution: [
                'Sol. Unit normal: divide the cross by its own magnitude: $(0, \u221210, 5)/(5√5) = (0, \u22122, 1)/√5$.',
                'Receipt 1 (unit): squares $(4 + 1)/5 = 1$ \u2014 length exactly 1.',
                'Receipt 2 (perpendicular to both): $(0, \u22122, 1) \\cdot (2, 3, 6) = \u22126 + 6 = 0$ and $(0, \u22122, 1) \\cdot (1, 4, 8) = \u22128 + 8 = 0$ \u2014 both zero, as the definition demands.',
                'Orientation: $b × a = (0, 10, \u22125) = \u2212(a × b)$ \u2014 anticommutative; curling the right hand from $b$ toward $a$ flips the thumb, so the right-hand rule from $a$ toward $b$ fixes $(0, \u22122, 1)/√5$ as THE normal.',
                'Area reading: the parallelogram spanned by $a$ and $b$ has area $\|a × b\| = 5√5 = 11.180340$; the triangle half of it is $5.590170$.',
                'Hence the unit normal is $(0, \u22122, 1)/√5$, $b × a = (0, 10, \u22125)$, and the spanned area is $11.180340$.',
              ],
              answer: 'n = (0, −2, 1)/√5 (unit, perpendicular to both a and b); b×a = (0, 10, −5) = −(a×b); area |a×b| = 5√5 = 11.180340',
              figures: [
                {
                  caption: 'The right-hand normal read for Exercise 14: curling from a toward b sets the thumb along the unit normal n = (0, \u22122, 1)/\u221a5; the magnitude 5\u221a5 = 11.180340 arrives twice \u2014 by components and by |a||b| sin \u03b8.',
                  svg: mech1BCross({
                    aria: 'Exercise 14: the tinted parallelogram spanned by a and b from a common origin, the green curl arc from a to b, and the teal unit normal arrow labelled n.',
                    title: 'THE RIGHT-HAND NORMAL READ: a\u00d7b = (0, \u221210, 5)',
                    nLab: 'n = (0, \u22122, 1)/\u221a5',
                    note: '|a\u00d7b| = 5\u221a5 = 11.180340 = |a||b| sin \u03b8 — both identities, one number',
                  }),
                },
              ],
            },
            {
              q: 'The 120° twin: forces P = 40 N and Q = 60 N act at 120° to each other. Find the resultant by the law of cosines AND by components, give its direction from P, and compare with the 60° twin of Exercise 7.',
              solution: [
                'Sol. Law of cosines at $120\u00b0$: $R\u00b2 = 1600 + 3600 + 2(40)(60)\\cos 120\u00b0 = 5200 \u2212 2400 = 2800$, so $R = √2800 = 20√7 = 52.915026$ N.',
                'Component route: $P = (40, 0)$ and $Q = (60\\cos 120\u00b0, \\ 60\\sin 120\u00b0) = (\u221230, \\ 51.961524)$, so $R = (40 \u2212 30, \\ 0 + 51.961524) = (10, \\ 51.961524)$.',
                'Magnitude from components: $√(100 + 2700) = √2800$ \u2014 the same 2800 under the radical, both routes agreeing.',
                'Direction: $α = \\operatorname{atan2}(51.961524, \\ 10) = 79.106605\u00b0$ from $P$; the law of sines gives the same: $\\arcsin(60\\sin 120\u00b0/52.915026) = \\arcsin(0.981981) = 79.106605\u00b0$.',
                'Compare the 60\u00b0 twin: there $R = 87.177979$ N at $36.586776\u00b0$; opening the angle to $120\u00b0$ cut the resultant from $87.18$ to $52.92$ N and swung it toward Q \u2014 the cross term $2PQ\\cos\u03b8$ fell from $+2400$ to $\u22122400$.',
                'Hence the $120\u00b0$ resultant is $52.915026$ N at $79.106605\u00b0$ from the 40 N force.',
              ],
              answer: 'R = √2800 = 20√7 = 52.915026 N at 79.106605° from P; the component route (10, 51.961524) gives the same √2800',
            },
          ],
        },
      ],
    },
  ],
}

/* ================================================================== */
/* lesson 1.3 — from docs/research/mech-ch01-wip/part-mech103.ts        */
/* (palette c11 + font f11 shared with lesson 1.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* mech1C SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const mech1CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech1CDot = (x: number, y: number, color = c11.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech1CCircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech1CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const mech1CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech1CLine(x1, y1, x2, y2, color, w, dash) + mech1CHead(x2, y2, a, color, 8.5)
}

const mech1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech1CArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** right-angle mark at (x, y) between two screen directions (unit vectors) */
const mech1CRight = (x: number, y: number, ux: number, uy: number, vx: number, vy: number, s = 12, color = c11.teal): string => {
  const p1 = [x + ux * s, y + uy * s]
  const p2 = [x + (ux + vx) * s, y + (uy + vy) * s]
  const p3 = [x + vx * s, y + vy * s]
  return `<polyline points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${p3[0].toFixed(1)},${p3[1].toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`
}

/* ------------------------------------------------------------------ */
/* F1 builder — the two-cable free-body diagram of a hanging ring      */
/* math directions: cable A (−3, 4), cable B (4, 3); load W straight   */
/* down. Parameterised so the exercise variants reuse the geometry.    */
/* ------------------------------------------------------------------ */
const mech1CFbd = (o: {
  aria: string
  wLab?: string
  aLab?: string
  bLab?: string
  comps?: boolean
  title?: string
}): string => {
  const W = 640, H = 430
  const P: [number, number] = [320, 258]
  const kA = 44, kB = 44
  const A: [number, number] = [P[0] - 3 * kA, P[1] - 4 * kA] // (188, 82)
  const B: [number, number] = [P[0] + 4 * kB, P[1] - 3 * kB] // (496, 126)
  const wEnd = 388
  const parts: string[] = []
  // ceiling hatch + anchors
  parts.push(mech1CLine(80, 64, 560, 64, c11.ink, 2.5))
  for (let x = 96; x < 560; x += 26) parts.push(mech1CLine(x, 64, x - 10, 54, c11.teal, 1.6))
  parts.push(mech1CTxt(96, 46, 'ceiling', 11.5, c11.tealInk, 'start'))
  // cables (arrows INTO the ring: forces act on the ring)
  parts.push(mech1CArrow(A[0], A[1], P[0] - 3 * 22, P[1] - 4 * 22, c11.orange, 2.8))
  parts.push(mech1CArrow(B[0], B[1], P[0] + 4 * 22, P[1] - 3 * 22, c11.orange, 2.8))
  parts.push(mech1CLine(A[0], A[1], 226, 76, c11.teal, 1.6, '4 4'))
  parts.push(mech1CLine(B[0], B[1], 462, 106, c11.teal, 1.6, '4 4'))
  parts.push(mech1CDot(A[0] + 22, A[1] - 12, c11.ink, 3.5) + mech1CDot(B[0] - 22, B[1] + 12, c11.ink, 3.5))
  parts.push(mech1CTxt(160, 108, 'cable A', 12.5, c11.tealInk))
  parts.push(mech1CTxt(500, 150, 'cable B', 12.5, c11.tealInk))
  parts.push(mech1CTxt(A[0] - 62, A[1] + 58, o.aLab ?? 'T\u1D00 = 480 N', 12.5, c11.orange))
  parts.push(mech1CTxt(B[0] + 44, B[1] + 52, o.bLab ?? 'T\u0299 = 360 N', 12.5, c11.orange))
  // the ring (particle)
  parts.push(mech1CCircle(P[0], P[1], 11, c11.paper, c11.green, 3))
  parts.push(mech1CDot(P[0], P[1], c11.green, 2.5))
  parts.push(mech1CTxt(P[0] + 24, P[1] + 26, 'ring C', 13, c11.ink, 'start'))
  // weight arrow
  parts.push(mech1CArrow(P[0], P[1] + 11, P[0], wEnd, c11.green, 3))
  parts.push(mech1CTxt(P[0] + 14, (P[1] + wEnd) / 2 + 4, o.wLab ?? 'W = 600 N', 13, c11.ink, 'start'))
  // angle arcs: cable B from horizontal, cable A from vertical
  parts.push(mech1CArc(P[0], P[1], 34, Math.PI, Math.PI + Math.atan2(4, 3), c11.amber, 2))
  parts.push(mech1CTxt(P[0] - 52, P[1] + 14, '36.869898°', 11.5, c11.amber))
  parts.push(mech1CArc(P[0], P[1], 46, -Math.PI / 2, -Math.PI / 2 - Math.atan2(3, 4), c11.amber, 2))
  parts.push(mech1CTxt(P[0] - 26, P[1] - 66, '36.869898°', 11.5, c11.amber))
  // optional component rectangle for TA
  if (o.comps) {
    const cA: [number, number] = [P[0] - 3 * kA, P[1]]
    parts.push(mech1CLine(P[0], P[1], cA[0], cA[1], c11.mid, 2, '5 4'))
    parts.push(mech1CLine(cA[0], cA[1], A[0], A[1], c11.mid, 2, '5 4'))
    parts.push(mech1CTxt(cA[0] + 44, P[1] + 18, '288 N', 11.5, c11.mid))
    parts.push(mech1CTxt(cA[0] - 8, (cA[1] + A[1]) / 2, '384 N', 11.5, c11.mid, 'end'))
    parts.push(mech1CTxt(320, 414, 'components of T\u1D00: 480 × (3/5, 4/5) = (288 N, 384 N)', 12, c11.tealInk))
  }
  if (o.title) parts.push(mech1CTxt(320, 34, o.title, 13, c11.ink, 'middle', '700'))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 builder — the closing force triangle (head-to-tail)              */
/* ------------------------------------------------------------------ */
const mech1CTriangle = (o: {
  aria: string; title?: string; k?: number
  ax?: number; ay?: number; bx?: number; by?: number
  aLab?: string; bLab?: string; wLab?: string; bottom?: string
}): string => {
  const W = 640, H = 430
  const k = o.k ?? 0.42
  const ax = o.ax ?? 288, ay = o.ay ?? 384, bx = o.bx ?? 288, by = o.by ?? 216
  const O: [number, number] = [330, 380]
  const A1: [number, number] = [O[0] - ax * k, O[1] - ay * k] // tip of TA
  const A2: [number, number] = [A1[0] + bx * k, A1[1] - by * k] // tip of TB (closes to a vertical W)
  const parts: string[] = []
  parts.push(mech1CArrow(O[0], O[1], A1[0], A1[1], c11.orange, 3))
  parts.push(mech1CArrow(A1[0], A1[1], A2[0], A2[1], c11.orange, 3))
  parts.push(mech1CArrow(A2[0], A2[1], O[0], O[1], c11.green, 3))
  parts.push(mech1CDot(O[0], O[1], c11.ink, 4) + mech1CDot(A1[0], A1[1], c11.ink, 4) + mech1CDot(A2[0], A2[1], c11.ink, 4))
  // side labels
  parts.push(mech1CTxt((O[0] + A1[0]) / 2 - 72, (O[1] + A1[1]) / 2, o.aLab ?? 'T\u1D00 = 480 N', 13, c11.orange))
  parts.push(mech1CTxt(A2[0] + 76, A2[1] + 46, o.bLab ?? 'T\u0299 = 360 N', 13, c11.orange))
  parts.push(mech1CTxt(A2[0] + 20, (A2[1] + O[1]) / 2 + 26, o.wLab ?? 'W = 600 N', 13, c11.green, 'start'))
  // head-to-tail tick labels
  parts.push(mech1CTxt(O[0] + 26, O[1] - 12, 'start', 11.5, c11.tealInk, 'start'))
  parts.push(mech1CTxt(A1[0] - 8, A1[1] - 12, 'head of T\u1D00 = tail of T\u0299', 11.5, c11.tealInk, 'end'))
  parts.push(mech1CTxt(A2[0] - 10, A2[1] - 12, 'head of T\u0299', 11.5, c11.tealInk, 'end'))
  // right angle at A1 between TA and TB (interior angle = 90° because the forces are perpendicular)
  const u1: [number, number] = [(O[0] - A1[0]) / Math.hypot(O[0] - A1[0], O[1] - A1[1]), (O[1] - A1[1]) / Math.hypot(O[0] - A1[0], O[1] - A1[1])]
  const u2: [number, number] = [(A2[0] - A1[0]) / Math.hypot(A2[0] - A1[0], A2[1] - A1[1]), (A2[1] - A1[1]) / Math.hypot(A2[0] - A1[0], A2[1] - A1[1])]
  parts.push(mech1CRight(A1[0], A1[1], u1[0], u1[1], u2[0], u2[1], 14, c11.teal))
  parts.push(mech1CTxt(A1[0] + 40, A1[1] + 30, '90°', 12, c11.tealInk))
  parts.push(mech1CTxt(320, 404, o.bottom ?? '480² + 360² = 600² — a (3, 4, 5) triangle scaled by 120', 12.5, c11.tealInk))
  if (o.title) parts.push(mech1CTxt(320, 30, o.title, 13, c11.ink, 'middle', '700'))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 builder — the frictionless pulley                                */
/* ------------------------------------------------------------------ */
const mech1CPulley = (o: { aria: string; loadLab?: string; pullLab?: string }): string => {
  const W = 640, H = 400
  const C: [number, number] = [320, 128]
  const r = 46
  const parts: string[] = []
  // mount
  parts.push(mech1CLine(230, 56, 410, 56, c11.ink, 2.5))
  for (let x = 244; x < 410; x += 24) parts.push(mech1CLine(x, 56, x - 10, 46, c11.teal, 1.6))
  parts.push(mech1CLine(C[0], 56, C[0], C[1] - r, c11.ink, 2.5))
  // pulley wheel + axle
  parts.push(mech1CCircle(C[0], C[1], r, c11.panel, c11.green, 3))
  parts.push(mech1CCircle(C[0], C[1], 5, c11.ink, c11.ink, 1.5))
  parts.push(mech1CTxt(C[0] + r + 14, C[1] - 18, 'ideal pulley', 12, c11.tealInk, 'start'))
  parts.push(mech1CTxt(C[0] + r + 14, C[1], 'frictionless,', 12, c11.tealInk, 'start'))
  parts.push(mech1CTxt(C[0] + r + 14, C[1] + 18, 'massless', 12, c11.tealInk, 'start'))
  // rope: tangent left side down to load, right side down to pull
  const L: [number, number] = [C[0] - r, C[1]], R: [number, number] = [C[0] + r, C[1]]
  parts.push(mech1CArrow(L[0], L[1], L[0], 300, c11.orange, 2.8))
  parts.push(mech1CArrow(R[0], R[1], R[0], 300, c11.orange, 2.8))
  parts.push(mech1CArc(C[0], C[1], r, Math.PI, 0, c11.orange, 2.8))
  // load box + pull label
  parts.push(`<rect x="${L[0] - 34}" y="300" width="68" height="52" rx="8" fill="${c11.panel2}" stroke="${c11.green}" stroke-width="2"/>`)
  parts.push(mech1CTxt(L[0], 322, '80 kg', 12.5, c11.ink))
  parts.push(mech1CTxt(L[0], 371, 'W = 784.532 N', 11.5, c11.tealInk))
  parts.push(mech1CTxt(R[0] + 12, 326, o.pullLab ?? 'pull P', 12.5, c11.orange, 'start'))
  parts.push(mech1CTxt(R[0] + 12, 344, 'P = 784.532 N', 11.5, c11.orange, 'start'))
  // tension labels on both strands
  parts.push(mech1CTxt(L[0] - 14, 230, 'T = 784.532 N', 12, c11.amber, 'end'))
  parts.push(mech1CTxt(R[0] + 14, 230, 'T = 784.532 N', 12, c11.amber, 'start'))
  parts.push(mech1CTxt(320, 392, 'the pulley bends the rope; the tension passes through unchanged', 12.5, c11.tealInk))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 builder — the 3D cable cage (isometric sketch)                   */
/* ------------------------------------------------------------------ */
const mech1CCage = (o: {
  aria: string
  t1?: string; t2?: string; t3?: string
  wLab?: string
  title?: string
  note?: string
}): string => {
  const W = 660, H = 460
  const parts: string[] = []
  // ceiling parallelogram
  const O1: [number, number] = [130, 140]
  const v1: [number, number] = [310, -70]
  const v2: [number, number] = [150, 96]
  const C1 = O1, C2: [number, number] = [O1[0] + v1[0], O1[1] + v1[1]], C3: [number, number] = [O1[0] + v1[0] + v2[0], O1[1] + v1[1] + v2[1]], C4: [number, number] = [O1[0] + v2[0], O1[1] + v2[1]]
  parts.push(`<polygon points="${C1[0]},${C1[1]} ${C2[0]},${C2[1]} ${C3[0]},${C3[1]} ${C4[0]},${C4[1]}" fill="${c11.panel}" fill-opacity="0.32" stroke="${c11.green}" stroke-width="2"/>`)
  // faint ceiling grid
  for (let i = 1; i < 4; i++) {
    const t = i / 4
    parts.push(mech1CLine(C1[0] + v1[0] * t, C1[1] + v1[1] * t, C4[0] + v1[0] * t, C4[1] + v1[1] * t, c11.faint, 1.4))
    parts.push(mech1CLine(C1[0] + v2[0] * t, C1[1] + v2[1] * t, C2[0] + v2[0] * t, C2[1] + v2[1] * t, c11.faint, 1.4))
  }
  parts.push(mech1CTxt(430, 58, 'ceiling plane (z = 2)', 12, c11.tealInk))
  // anchors and ring
  const E1: [number, number] = [214, 118], E2: [number, number] = [408, 96], E3: [number, number] = [486, 168]
  const R: [number, number] = [330, 318]
  for (const E of [E1, E2, E3]) parts.push(mech1CDot(E[0], E[1], c11.ink, 4.5))
  parts.push(mech1CTxt(E1[0] - 12, E1[1] - 12, 'A\u2081', 12.5, c11.ink, 'end'))
  parts.push(mech1CTxt(E2[0], E2[1] - 14, 'A\u2082', 12.5, c11.ink))
  parts.push(mech1CTxt(E3[0] + 12, E3[1] - 10, 'A\u2083', 12.5, c11.ink, 'start'))
  // cables with arrows into the ring
  parts.push(mech1CArrow(E1[0], E1[1], R[0] - 12, R[1] + 9, c11.orange, 2.8))
  parts.push(mech1CArrow(E2[0], E2[1], R[0] + 9, R[1] + 11, c11.orange, 2.8))
  parts.push(mech1CArrow(E3[0], E3[1], R[0] + 16, R[1] + 4, c11.orange, 2.8))
  parts.push(mech1CTxt(246, 260, o.t1 ?? 'T\u2081', 12.5, c11.orange, 'end'))
  parts.push(mech1CTxt(452, 246, o.t2 ?? 'T\u2082', 12.5, c11.orange, 'start'))
  parts.push(mech1CTxt(468, 218, o.t3 ?? 'T\u2083', 12.5, c11.orange, 'start'))
  // ring + weight + axes triad
  parts.push(mech1CCircle(R[0], R[1], 11, c11.paper, c11.green, 3))
  parts.push(mech1CTxt(R[0] - 20, R[1] + 34, 'ring', 12.5, c11.ink, 'end'))
  parts.push(mech1CArrow(R[0], R[1] + 11, R[0], R[1] + 96, c11.green, 3))
  parts.push(mech1CTxt(R[0] + 14, R[1] + 66, o.wLab ?? 'W = 600 N', 12.5, c11.ink, 'start'))
  parts.push(mech1CLine(R[0], R[1], R[0] + 52, R[1] + 6, c11.teal, 1.8, '5 4'))
  parts.push(mech1CTxt(R[0] + 60, R[1] + 10, 'x', 12, c11.tealInk, 'start'))
  parts.push(mech1CLine(R[0], R[1], R[0] - 14, R[1] - 30, c11.teal, 1.8, '5 4'))
  parts.push(mech1CTxt(R[0] - 18, R[1] - 36, 'y', 12, c11.tealInk, 'end'))
  parts.push(mech1CLine(R[0], R[1], R[0], R[1] - 44, c11.teal, 1.8, '5 4'))
  parts.push(mech1CTxt(R[0] + 2, R[1] - 50, 'z', 12, c11.tealInk, 'start'))
  if (o.note) parts.push(mech1CTxt(330, 438, o.note, 12.5, c11.tealInk))
  if (o.title) parts.push(mech1CTxt(330, 30, o.title, 13, c11.ink, 'middle', '700'))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 builder — the closed-polygon read (equilibrium vs not)           */
/* ------------------------------------------------------------------ */
const mech1CPolygon = (o: { aria: string }): string => {
  const W = 660, H = 320
  const parts: string[] = []
  // LEFT panel: closing polygon
  const L: [number, number] = [200, 250]
  const L2: [number, number] = [118, 118] // up-left (a force)
  const L3: [number, number] = [244, 76] // up-right
  parts.push(mech1CArrow(L[0], L[1], L2[0], L2[1], c11.orange, 2.8))
  parts.push(mech1CArrow(L2[0], L2[1], L3[0], L3[1], c11.orange, 2.8))
  parts.push(mech1CArrow(L3[0], L3[1], L[0], L[1], c11.green, 2.8))
  parts.push(mech1CDot(L[0], L[1], c11.ink, 4) + mech1CDot(L2[0], L2[1], c11.ink, 4) + mech1CDot(L3[0], L3[1], c11.ink, 4))
  parts.push(mech1CTxt(180, 292, 'closes head-to-tail:', 12.5, c11.ink))
  parts.push(mech1CTxt(180, 308, 'resultant = 0 — equilibrium', 12.5, c11.green, 'middle', '700'))
  // RIGHT panel: the same three with one shortened — an open gap (the resultant)
  const Rx = 470
  const R1: [number, number] = [Rx + 60, 250]
  const R2: [number, number] = [Rx - 22, 128]
  const R3: [number, number] = [Rx + 74, 96]
  parts.push(mech1CArrow(R1[0], R1[1], R2[0], R2[1], c11.orange, 2.8))
  parts.push(mech1CArrow(R2[0], R2[1], R3[0], R3[1], c11.orange, 2.8))
  parts.push(mech1CArrow(R3[0], R3[1], R1[0], R1[1] - 70, c11.amber, 2.8))
  parts.push(mech1CArrow(R1[0], R1[1] - 70, R1[0], R1[1], c11.red, 2.8, '6 4'))
  parts.push(mech1CDot(R1[0], R1[1], c11.ink, 4) + mech1CDot(R2[0], R2[1], c11.ink, 4) + mech1CDot(R3[0], R3[1], c11.ink, 4))
  parts.push(mech1CTxt(Rx + 40, 292, 'leftover gap =', 12.5, c11.ink))
  parts.push(mech1CTxt(Rx + 40, 308, 'the resultant — NOT equilibrium', 12.5, c11.red, 'middle', '700'))
  parts.push(mech1CTxt(R1[0] + 14, (R1[1] - 70 + R1[1]) / 2 + 4, 'R', 12.5, c11.red, 'start'))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* LESSON 1.3 — Equilibrium of a Particle: 2D and 3D                   */
/* ================================================================== */
export const lessonMech103: Lesson = {
  id: 'mech-equilibrium-of-a-particle-2d-and-3d',
  number: '1.3',
  title: 'Equilibrium of a Particle: 2D and 3D',
  concepts: [
    'equilibrium',
    'free-body diagram',
    'two-force member',
    'force triangle',
    'concurrent forces',
    'spatial equilibrium',
    'pulley',
    'tension',
  ],
  objectives: [
    'State equilibrium formally as a vanishing resultant and convert $\u03a3F = 0$ into the two scalar equations of 2D and the three of 3D',
    'Draw the particle free-body diagram: replace every support and contact by its force species and name every unknown tension before any algebra',
    'Solve two-cable problems exactly in 2D, recognising perpendicular-cable structure and the 3-4-5 families that make answers exact',
    'Apply the frictionless-pulley law and the two-force-member fact as instant structural reads',
    'Solve spatial equilibrium problems by building each cable force from its unit vector, and self-audit the geometry with the direction-cosine identity',
    'Keep exact fractions through the whole chain and round once at the end',
  ],
  prerequisites: ['mech-force-vectors-and-their-resultants'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Rest is an equation' },
    {
      kind: 'para',
      text: 'A 600 N chandelier hangs motionless from two cables. It is not going anywhere, nothing is accelerating, and to the casual eye there is nothing to compute. The engineer looks at the same chandelier and sees two urgent questions: how much force is cable A carrying, and how much is cable B? Those are not academic questions \u2014 cable A is a physical object with a rated capacity, and if the answer is 480 N when the cable is rated for 400 N, the chandelier is a future accident. Everything you need to answer them is this lesson\u2019s subject: equilibrium, the condition in which the resultant of all forces acting on a body is zero. A 600 N load corresponds to a mass of about 61.182973 kg at standard gravity \u2014 modest numbers, real stakes.',
    },
    {
      kind: 'para',
      text: 'Equilibrium is the engineer\u2019s home ground. Most of the built world \u2014 buildings, bridges, cranes, cableways, the chair you are sitting on \u2014 is at rest, and every part of it is carrying force while going nowhere. Dynamics asks how forces change motion; statics asks the complementary question: what force system holds a body motionless? The answer, one equation deep, is almost startling: REST IS AN EQUATION. If the resultant force on a particle is zero, Newton\u2019s first law guarantees it stays at rest (or keeps moving in a straight line at constant speed); conversely, a particle at rest must be acted on by forces whose vector sum vanishes. So \u201cnothing is happening\u201d becomes a system of equations, and every tension in every cable of the built world is the solution of one.',
    },
    {
      kind: 'para',
      text: 'This lesson closes the chapter\u2019s arc. Lesson 1.1 gave you the free-body diagram \u2014 the discipline of isolating a body and replacing everything that touches it by force arrows. Lesson 1.2 gave you the vector machinery \u2014 components, unit vectors, direction cosines, the dot product. Now the two combine into the working method of all of statics: draw the FBD, read each force into components, set the sum to zero, solve. The method is the same in two dimensions and three; only the number of equations changes. And because the geometry of this chapter\u2019s witness problems is chosen from Pythagorean triples, the headline answers are EXACT \u2014 no rounding anywhere \u2014 while the space problems show you what honest decimals look like when the geometry refuses to be a triple.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the zero resultant buys you',
      text: 'A vanishing resultant does not mean no forces \u2014 it means forces in PERFECT BALANCE. The chandelier\u2019s ring is being pulled fiercely in three directions at once; the sum is what vanishes. This is why equilibrium problems are informative: the equation \u201cforces add to zero\u201d has unknowns in it, and solving it tells you what each cable, strut and contact must carry. The loads are real; only the imbalance is zero.',
    },
    /* -------------------------------------------------------------- */
    /* 2. equilibrium defined                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equilibrium: the definition and the equations' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Equilibrium of a particle',
      text: 'A particle is said to be in equilibrium if the resultant of ALL forces acting on it is zero. The defining condition is the vector equation $\u03a3\\vec F = 0$. By Newton\u2019s first law, a particle in equilibrium remains at rest (if initially at rest) or moves in a straight line at constant speed (if initially moving); statics concerns the first case.',
    },
    {
      kind: 'para',
      text: 'The definition is one vector equation, but a vector equation is a package of scalar equations. Two vectors are equal if and only if their components are equal, so setting the resultant to zero sets EVERY component of the resultant to zero at once. This is the step that turns pictures into algebra, and it is worth a derivation of its own before we use it.',
    },
    {
      kind: 'derivation',
      title: 'The component equations from the vector sum',
      statement: 'Show that $\u03a3\\vec F = 0$ is equivalent to the simultaneous scalar equations $\u03a3F_x = 0$ and $\u03a3F_y = 0$ in two dimensions, with $\u03a3F_z = 0$ added in three.',
      steps: [
        { label: 'Write each force in components', formula: '\\vec F_i = (F_{ix},\\ F_{iy},\\ F_{iz})', explanation: 'By Lesson 1.2, every force acting on the particle decomposes into rectangular components along the chosen axes.' },
        { label: 'Sum the forces component-wise', formula: '\u03a3\\vec F = \\left(\\textstyle\u03a3F_{ix},\\ \u03a3F_{iy},\\ \u03a3F_{iz}\\right)', explanation: 'Vector addition adds components independently: the x-component of the sum only involves x-components, and so on.' },
        { label: 'Set the sum to the zero vector', formula: '\u03a3\\vec F = \\vec 0 \\Leftrightarrow \u03a3F_{ix} = 0,\\ \u03a3F_{iy} = 0,\\ \u03a3F_{iz} = 0', explanation: 'The zero vector has every component zero, and two vectors are equal exactly when all corresponding components match.' },
        { label: 'Drop the particle indices', formula: '\u03a3F_x = 0,\\quad \u03a3F_y = 0 \\quad \\text{(2D)}; \\qquad \u03a3F_x = 0,\\ \u03a3F_y = 0,\\ \u03a3F_z = 0 \\ \\text{(3D)}', explanation: 'In a plane problem the z-components are all zero and the third equation disappears; in a space problem it stays and carries real information.' },
      ],
      result: 'Thus the vector condition $\u03a3\\vec F = 0$ is exactly the statement that each component-sum vanishes: two independent equations in a plane, three in space. Each unknown force contributes its components to these sums \u2014 the algebra has as many equations as the geometry has dimensions.',
    },
    {
      kind: 'para',
      text: 'Two reading rules follow immediately, and they shape every solve in this lesson. FIRST: the equations are SCALAR \u2014 signs matter, and a force pulling left enters the $x$-sum with a minus sign. Getting signs right is precisely what the free-body diagram is for, which is why the next section refuses to start algebra before the diagram is finished. SECOND: the number of independent equations is the dimension \u2014 two in a plane, three in space. A planar problem with three unknown force magnitudes cannot be solved by equilibrium alone; a spatial problem with four cannot. Count unknowns against equations BEFORE choosing a method: this one habit prevents the most common examination disaster, which is grinding algebra on an underdetermined system.',
    },
    {
      kind: 'para',
      text: 'For example, a ring acted on by exactly three forces can live in a plane: two equations, and if two of the forces are completely known the two unknown components of the third are found immediately. In space, the same ring needs three equations, and the honest way to feed them is the unit-vector machinery of Lesson 1.2 \u2014 build each cable force as magnitude times a unit vector $\u03bb = \\vec{AB}/|\\vec{AB}|$ computed from anchor coordinates. We will do exactly that in the three-dimensional section.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the FBD discipline applied                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The free-body discipline pays off' },
    {
      kind: 'para',
      text: 'Lesson 1.1 built the free-body diagram as a five-step checklist, and this is the lesson where the checklist starts paying rent. The steps bear repeating in compressed form, because in equilibrium problems the FBD is not decoration \u2014 it IS the equation-writing stage: (i) isolate the one body you care about (here, the chandelier\u2019s connecting ring, idealised as a particle); (ii) draw every applied force as an arrow at the point; (iii) replace each support and contact by its force species \u2014 a cable can only PULL along its length, a smooth surface can only PUSH perpendicular to itself, a rope over a pulley pulls along the rope; (iv) choose axes and mark the angles each force makes with them; (v) label knowns and unknowns with names, before any algebra. Skipping step (iii) is how students invent compressive forces in cables that cannot push; skipping step (v) is how the same unknown acquires two different names and the equations quietly contradict each other.',
    },
    {
      kind: 'para',
      text: 'The FBD of our chandelier ring has three arrows: cable A pulling up-and-left along its own length, cable B pulling up-and-right along its own length, and the weight $W = 600\\,\\text{N}$ pulling straight down. Note what the cables are NOT doing: they are not pushing, they are not pulling sideways of their own lengths, and they are not carrying the load in proportion to their lengths \u2014 only the equilibrium equations decide how the load divides between them. The figure below is the finished diagram; every symbol on it will appear in the equations verbatim.',
    },
    {
      kind: 'figure',
      caption: 'The free-body diagram of the two-cable ring. Cable A pulls along direction (−3, 4) — up and to the left; cable B pulls along (4, 3) — up and to the right; the load W = 600 N hangs straight down. Both cables make the same 36.869898 degree angle with a reference axis: B with the horizontal, A with the vertical — the 3-4-5 angle from Lesson 1.2. The dashed amber arcs mark those angles; the tensions T_A = 480 N and T_B = 360 N shown are the solution the next section derives.',
      svg: mech1CFbd({ aria: 'Free-body diagram of a ring hung from two cables: cable A pulling up and left at 36.869898 degrees from the vertical, cable B pulling up and right at 36.869898 degrees from the horizontal, and the 600 newton weight arrow pointing straight down.' }),
    },
    {
      kind: 'para',
      text: 'A structural fact from Lesson 1.1 now deserves its proof, because half of all cable-and-strut reading depends on it: what can we say about a particle acted on by EXACTLY two forces? The equilibrium equations answer instantly \u2014 and the geometry of a particle adds a bonus.',
    },
    {
      kind: 'derivation',
      title: 'The two-force particle fact',
      statement: 'A particle in equilibrium under exactly two non-zero forces carries the two forces EQUAL in magnitude, OPPOSITE in direction, and COLLINEAR (acting along the same line).',
      steps: [
        { label: 'Apply the equilibrium condition', formula: '\\vec F_1 + \\vec F_2 = \\vec 0 \\Rightarrow \\vec F_2 = -\\vec F_1', explanation: 'With only two forces the sum is F1 + F2; setting it to zero forces F2 to be the exact negative of F1 — equal magnitude, opposite direction.' },
        { label: 'Locate the lines of action', formula: '\\text{both } \\vec F_1 \\text{ and } \\vec F_2 \\text{ act at the particle}', explanation: 'For a PARTICLE every applied force is taken to act at the same point, so both lines of action pass through that point.' },
        { label: 'Conclude collinearity', formula: '\\vec F_1 \\parallel -\\vec F_1 \\text{ along one common line}', explanation: 'Since F2 = −F1, the two vectors lie on one and the same line through the particle; equal-and-opposite plus a shared point is collinearity for free.' },
      ],
      result: 'Hence a two-force particle carries its two forces equal, opposite and collinear. A crate of weight 500 N hanging from a single vertical rope is the simplest witness: the rope tension is 500 N, upward, along the rope \u2014 no computation needed, just the fact.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The two-force member read',
      text: 'Any structural member pinned at exactly two points and carrying no other load transmits force ALONG the line joining the pins, in pure tension or pure compression, equal and opposite at the two ends. Cables are the pure-tension case: a cable\u2019s tension is the same all along it, points along the line of the cable, and pulls each of its ends toward the other. When you meet a two-force member in a bigger structure, replace it instantly by a single unknown along its axis.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the exact two-cable solve                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exact two-cable solve' },
    {
      kind: 'para',
      text: 'Now the chandelier. Let $T_A$ and $T_B$ be the unknown magnitudes of the two cable tensions. Cable A pulls along the direction $(-3, 4)$, which has length $\\sqrt{(-3)^2 + 4^2} = 5$, so its unit vector is $(-3/5,\\ 4/5)$ and the force is $T_A \\cdot (-3/5,\\ 4/5)$. Cable B pulls along $(4, 3)$, likewise of length 5, giving $T_B \\cdot (4/5,\\ 3/5)$. The weight is $(0, -600)$. Equilibrium sets the component sums to zero, and because every direction in sight is built from the 3-4-5 triple, the algebra will stay inside the integers all the way to the answer.',
    },
    {
      kind: 'example',
      title: 'A 600 N chandelier hangs by two cables: cable A along the direction (−3, 4) and cable B along (4, 3). Find the tension in each cable.',
      steps: [
        'Sol. Build the FBD first: three concurrent forces at the ring \u2014 $T_A(-3/5, 4/5)$, $T_B(4/5, 3/5)$ and $(0, -600)$ \u2014 and name the unknowns $T_A$, $T_B$ (both magnitudes, in newtons).',
        'Now, write the component equations: $\u03a3F_x = -3T_A/5 + 4T_B/5 = 0$ and $\u03a3F_y = 4T_A/5 + 3T_B/5 - 600 = 0$.',
        'Clear the denominators by multiplying through by 5: $-3T_A + 4T_B = 0$ and $4T_A + 3T_B = 3000$.',
        'From the first equation, $T_A = 4T_B/3$. Substitute into the second: $4 \\cdot 4T_B/3 + 3T_B = 16T_B/3 + 9T_B/3 = 25T_B/3 = 3000$.',
        'So, $T_B = 3000 \\times 3/25 = 360$, and then $T_A = 4 \\times 360/3 = 480$ \u2014 both exact integers, no rounding anywhere.',
        'Check in the ORIGINAL component sums: $\u03a3F_x = -288 + 288 = 0$ and $\u03a3F_y = 384 + 216 - 600 = 0$, since $T_A(-3/5, 4/5) = (-288, 384)$ and $T_B(4/5, 3/5) = (288, 216)$ \u2014 both exact.',
        'Hence $T_A = 480$ N and $T_B = 360$ N.',
      ],
      figures: [
        {
          caption: 'The force triangle of the two-cable solve: T_A (480 N), T_B (360 N) and W (600 N) close head-to-tail. Because the cable directions (−3, 4) and (4, 3) are perpendicular, the triangle is right-angled and the load is the hypotenuse: 480 squared plus 360 squared equals 600 squared — the 3-4-5 triple scaled by 120.',
          svg: mech1CTriangle({ aria: 'The closing force triangle with sides 480 newtons and 360 newtons meeting at a right angle and the 600 newton weight closing the triangle as the hypotenuse, marked 480 squared plus 360 squared equals 600 squared.' }),
        },
      ],
    },
    {
      kind: 'para',
      text: 'Look INSIDE the answer before moving on, because the witness has a hidden structure that exam problems reuse constantly. The two cable directions dot to zero: $(-3)(4) + (4)(3) = -12 + 12 = 0$, so the cables are PERPENDICULAR. That single fact collapses the whole solve: the two tensions are perpendicular pulls, the weight must be their exact vector opposite, and the force triangle closes as a RIGHT triangle with the weight as hypotenuse. Check the Pythagorean identity: $480^2 + 360^2 = 230400 + 129600 = 360000 = 600^2$ \u2014 exact integer arithmetic, the 3-4-5 triple scaled by 120. The right angle of the triangle sits where the two tension arrows meet head-to-tail, and the angle between the two tension FORCES at the ring is $90°$ as well; the other two force-pair angles are $126.869898°$ between $T_B$ and $W$ and $143.130102°$ between $T_A$ and $W$. When a problem hands you perpendicular cables, you may skip straight to the Pythagorean read \u2014 the load splits as the legs of a right triangle whose hypotenuse is the weight.',
    },
    {
      kind: 'figure',
      caption: 'The closed-polygon read, the general shape behind every equilibrium solve. Left: the force polygon CLOSES head-to-tail \u2014 the walk around the polygon returns to the start, the resultant is zero, the body is in equilibrium. Right: one force too small \u2014 the polygon fails to close and the leftover gap (dashed red) is the resultant, the vector that equilibrium still owes. Open polygon, open problem.',
      svg: mech1CPolygon({ aria: 'Two panels: on the left a three-force polygon closes head-to-tail labelled equilibrium with resultant zero, on the right the same polygon fails to close leaving a red dashed gap labelled the resultant, not equilibrium.' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the answers are exact',
      text: 'Nothing here was lucky. The directions $(-3, 4)$ and $(4, 3)$ come from the Pythagorean triple $(3, 4, 5)$, so every unit vector has rational components $(\\pm 3/5, \\pm 4/5)$, so the equilibrium equations have rational coefficients, so \u2014 with a rational load \u2014 the tensions are rational. The witness pair even makes the coefficient matrix perpendicular-friendly, and the answers come out integers: 480 and 360. Lesson 1.2\u2019s triples census is the supply list for this exactness: pick directions from $(3,4,5)$, $(5,12,13)$, $(8,15,17)$ and friends, and your statics answers stay exact.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the frictionless pulley law                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The frictionless pulley law' },
    {
      kind: 'para',
      text: 'Cables rarely attach directly; they run over pulleys, and the pulley\u2019s whole job is to bend the rope. What does bending do to the tension? For an IDEAL pulley \u2014 frictionless bearing, negligible mass \u2014 the answer is: nothing. The tension is the same on both sides. The reasoning is two lines. The rope segment touching the pulley is (to the idealising eye) massless, so the net force on it must be zero; the only forces on it are the tensions pulling out at the two ends and the normal support of the (frictionless) groove, which is perpendicular to the rope\u2019s motion and hence carries no component along the rope. Zero net force along the rope therefore forces the two end-tensions to be equal. An ideal pulley changes DIRECTION, never MAGNITUDE.',
    },
    {
      kind: 'figure',
      caption: 'The frictionless pulley law. An 80 kg load (weight 784.532 N at standard gravity) hangs from one side; the rope leaves the pulley and the pull on the free side is exactly the same 784.532 N. The strand tensions printed on both sides are equal \u2014 the pulley bent the rope 180 degrees without touching the tension.',
      svg: mech1CPulley({ aria: 'An ideal pulley on a ceiling mount with an 80 kilogram load hanging on one side and a pull of 784.532 newtons on the other side, both strand tensions labelled equal.' }),
    },
    {
      kind: 'para',
      text: 'The law earns its keep in two ways. In PROBLEMS, it lets you relocate the unknown: pulling the free end of the rope in the figure requires exactly the force needed to hold the load, $P = W = 80 \\times 9.80665 = 784.532\\,\\text{N}$, and the pulley support carries the vector sum of the two strand tensions \u2014 here two equal tensions bent through $180°$, so the support carries $2 \\times 784.532 = 1569.064\\,\\text{N}$ downward. In REALITY, the law is an idealisation and the honest engineer names it as one: a real pulley\u2019s bearing has friction, so the pull side must slightly exceed the load side to start the motion, and a real rope has weight, so its tension varies along the sag. The ideal-pulley model is the leading term; the corrections are the manufacturer\u2019s problem. Throughout this book, \u201cpulley\u201d means the ideal one unless a problem states otherwise.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Counting the pulley\u2019s own weight',
      text: 'A weighted pulley block changes the accounting: if the pulley itself has mass, the two strand tensions no longer add to zero along the rope and the support force must carry the block\u2019s weight too. Unless a problem explicitly gives the pulley a mass, treat it as massless \u2014 but SAY so in your FBD notes, because an examiner checks whether the idealisation was conscious rather than accidental.',
    },
    /* -------------------------------------------------------------- */
    /* 6. equilibrium in three dimensions                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equilibrium in three dimensions' },
    {
      kind: 'para',
      text: 'Real hanging loads live in three dimensions: the chandelier hangs in a stairwell, the stage light hangs over a corner of the set, the crane hook hangs between three booms. The physics does not change \u2014 $\u03a3\\vec F = 0$ is still the whole story \u2014 but the bookkeeping gains a third equation, $\u03a3F_z = 0$, and the geometry gains the burden of specifying each cable\u2019s direction in space. This is where Lesson 1.2\u2019s unit-vector machinery becomes the daily tool: given two points $A$ (anchor) and $B$ (ring), the cable\u2019s direction is the unit vector $\\lambda = \\vec{AB}/|\\vec{AB}|$, and the force the cable delivers to the ring is its tension times that unit vector, pulling from the ring TOWARD the anchor. Three cables give three such builds; three equations solve for the three tensions.',
    },
    {
      kind: 'para',
      text: 'The workflow is worth fixing as a ritual, because spatial problems are lost in the setup far more often than in the algebra: (i) fix a coordinate frame and write the coordinates of every anchor and of the ring; (ii) form each cable\u2019s direction vector from ring to anchor, compute its length from the Pythagorean sum, and divide it out to get the unit vector; (iii) multiply each tension unknown by its unit vector and add the weight vector $(0, 0, -W)$; (iv) set each of the three component sums to zero; (v) solve the resulting linear system; (vi) audit \u2014 every tension must come out POSITIVE (a cable cannot push), and the direction cosines of every direction used must satisfy the identity of the next section. The figure below shows the assembled cage: three ceiling anchors, one ring, and the weight hanging in the $-z$ direction.',
    },
    {
      kind: 'figure',
      caption: 'The 3D cable cage. Three anchors A1, A2, A3 in the ceiling plane; cables T1, T2 and T3 run from the anchors down to the ring, where the weight W pulls along −z. The dashed triad at the ring marks the coordinate axes. Each cable force is built as tension times the unit vector pointing from the ring toward its anchor.',
      svg: mech1CCage({ aria: 'A spatial cable cage: a ceiling plane with three anchor points A1 A2 A3, three cables running down to a central ring, a weight hanging below the ring along the minus z direction, and a dashed axis triad at the ring.' }),
    },
    {
      kind: 'para',
      text: 'The first spatial witness is chosen so that the geometry does half the work. A 600 N load hangs from three cables whose directions, from the ring, are $(1, 0, 2)$, $(0, 1, 2)$ and $(-1, -1, 2)$; the three direction vectors have lengths $\\sqrt{5}$, $\\sqrt{5}$ and $\\sqrt{6}$, so the cable forces are $T_1 = a(1, 0, 2)/\\sqrt{5}$, $T_2 = a(0, 1, 2)/\\sqrt{5}$ (the first two tensions are written with the SAME unknown $a$, and the algebra will justify the presumption) and $T_3 = c(-1, -1, 2)/\\sqrt{6}$. Watch the $x$ and $y$ equations \u2014 they are twins, and the twin-ness forces the two symmetric tensions to be equal.',
    },
    {
      kind: 'example',
      title: 'Three cables with directions (1, 0, 2)/√5, (0, 1, 2)/√5 and (−1, −1, 2)/√6 hold a 600 N load. Find the three tensions.',
      steps: [
        'Sol. Build the forces: $T_1 = a(1, 0, 2)/\\sqrt{5}$, $T_2 = a(0, 1, 2)/\\sqrt{5}$, $T_3 = c(-1, -1, 2)/\\sqrt{6}$, and the weight $(0, 0, -600)$.',
        'Now, the $x$-equation: $a/\\sqrt{5} - c/\\sqrt{6} = 0$. The $y$-equation: $a/\\sqrt{5} - c/\\sqrt{6} = 0$ \u2014 identical, because T2 carries no $x$-part and T1 carries no $y$-part.',
        'So, the twins say the same thing once: $a/\\sqrt{5} = c/\\sqrt{6}$. Call the common value $k$; the presumption $T_1 = T_2$ is now a DERIVED fact, not an assumption.',
        'The $z$-equation carries the load: $2a/\\sqrt{5} + 2a/\\sqrt{5} + 2c/\\sqrt{6} = 600$, that is $4k + 2k = 6k = 600$, giving $k = 100$ exactly.',
        'Hence $a = 100\\sqrt{5}$ and $c = 100\\sqrt{6}$: $T_1 = T_2 = 223.606798$ N and $T_3 = 244.948974$ N (honest 6-decimal reads of the exact radicals).',
        'Check with the components, which are exact integers: $T_1 = (100, 0, 200)$, $T_2 = (0, 100, 200)$, $T_3 = (-100, -100, 200)$; the sums are $100 - 100 = 0$, $100 - 100 = 0$ and $200 + 200 + 200 = 600$ \u2014 equilibrium to the last integer.',
        'Hence $T_1 = T_2 = 100\\sqrt{5} = 223.606798$ N and $T_3 = 100\\sqrt{6} = 244.948974$ N, with each cable lifting exactly 200 N of the load in the $z$-direction.',
      ],
      figures: [
        {
          caption: 'The radical witness as a cage: T1 = T2 = 223.606798 N on the symmetric pair and T3 = 244.948974 N on the skew cable. The radicals live only in the magnitudes — the force components are the exact integers (100, 0, 200), (0, 100, 200) and (−100, −100, 200), and each cable lifts exactly 200 N of the 600 N load.',
          svg: mech1CCage({
            aria: 'The three dimensional cable cage with T1 and T2 labelled 223.606798 newtons and T3 labelled 244.948974 newtons, holding a 600 newton load.',
            t1: 'T\u2081 = 223.606798 N', t2: 'T\u2082 = 223.606798 N', t3: 'T\u2083 = 244.948974 N',
            note: 'components (100, 0, 200) + (0, 100, 200) + (−100, −100, 200) = (0, 0, 600)',
          }),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The symmetric-axes shortcut',
      text: 'The twin-equation moment \u2014 where the $x$ and $y$ equations come out IDENTICAL \u2014 is the signature of a symmetric setup, and it is worth recognising on sight. Here cable 1 pushes purely in $x$ and $z$, cable 2 purely in $y$ and $z$, with identical geometry, so the load splits evenly between them and the third cable must counteract their joint sideways drift. Whenever a problem\u2019s directions are mirror images of each other, PRESUME the mirrored tensions are equal, write the reduced system, and let the equations confirm the presumption. The exam-speed benefit is real: three unknowns become two before any elimination.',
    },
    /* -------------------------------------------------------------- */
    /* 7. the direction-cosine self-audit                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The direction-cosine self-audit' },
    {
      kind: 'para',
      text: 'Spatial setups produce long chains of coordinates, and a single transcribed digit poisons every equation downstream. Lesson 1.2 left behind the perfect tripwire: the direction-cosine identity. For ANY vector $(a, b, c)$ with direction angles $\\alpha$, $\\beta$, $\\gamma$ to the axes, the cosines $\\cos\\alpha = a/|\\vec v|$, $\\cos\\beta = b/|\\vec v|$, $\\cos\\gamma = c/|\\vec v|$ satisfy a one-line identity, and verifying it costs ten seconds.',
    },
    {
      kind: 'derivation',
      title: 'The direction-cosine identity',
      statement: 'For any non-zero vector $(a, b, c)$ with direction angles α, β, γ measured from the $x$, $y$, $z$ axes, prove the identity: the sum of the squares of the three direction cosines is exactly 1.',
      steps: [
        { label: 'Write the cosines as components over the length', formula: '\\cos\\alpha = \\frac{a}{|\\vec v|},\\quad \\cos\\beta = \\frac{b}{|\\vec v|},\\quad \\cos\\gamma = \\frac{c}{|\\vec v|}', explanation: 'By Lesson 1.2, each direction cosine is the corresponding component divided by the vector\u2019s magnitude \u2014 the cosines ARE the unit vector.' },
        { label: 'Sum their squares', formula: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = \\frac{a^2 + b^2 + c^2}{|\\vec v|^2}', explanation: 'The squares share the denominator |v|\u00b2, so the sum collects the squared components in one fraction.' },
        { label: 'Recognise the Pythagorean numerator', formula: 'a^2 + b^2 + c^2 = |\\vec v|^2 \\Rightarrow \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1', explanation: 'The magnitude squared IS the sum of squared components, so the fraction is exactly 1 for every direction whatever.' },
      ],
      result: 'Thus the identity holds: the three direction cosines of any spatial direction square-sum to exactly 1 — the cosines ARE the components of the unit vector, and a unit vector squares-sums to 1. Verify the identity for every direction vector you transcribe; if the sum misses 1, the coordinates are wrong.',
    },
    {
      kind: 'para',
      text: 'Audit the witnesses with it. For $(1, 0, 2)$: the cosines are $1/\\sqrt{5}$, $0$, $2/\\sqrt{5}$, and the squares sum to $1/5 + 0 + 4/5 = 1$ exactly. For $(-1, -1, 2)$: $1/6 + 1/6 + 4/6 = 1$ exactly. For $(2, 3, 6)$: $4/49 + 9/49 + 36/49 = 49/49 = 1$ exactly. For $(2, -3, 6)$ and $(-4, 3, 12)$: $49/49$ and $169/169$ respectively \u2014 again exact, since those direction lengths are the triples $(2, 3, 6)$ with length 7 and $(4, 3, 12)$ with length 13. The identity is the exam-time sanity check that costs nothing and catches every transcription slip in the direction data.',
    },
    {
      kind: 'para',
      text: 'The second spatial witness shows what happens when the geometry is NOT symmetric: the three equations must be eliminated honestly, and the answers may refuse to be integers \u2014 in which case the lesson prints exact fractions and honest 6-decimal decimals side by side. A 700 N load hangs from cables along $(2, 3, 6)/7$, $(2, -3, 6)/7$ and $(-4, 3, 12)/13$; call the tensions $p$, $q$, $r$. Both triples $(2, 3, 6)$ and $(4, 3, 12)$ are Pythagorean (lengths 7 and 13), so the unit vectors have rational components \u2014 the answers will be rational even though nothing is symmetric.',
    },
    {
      kind: 'example',
      title: 'Cables along (2, 3, 6)/7, (2, −3, 6)/7 and (−4, 3, 12)/13 balance a 700 N load. Find the three tensions exactly.',
      steps: [
        'Sol. Build the forces: $T_1 = p(2, 3, 6)/7$, $T_2 = q(2, -3, 6)/7$, $T_3 = r(-4, 3, 12)/13$, weight $(0, 0, -700)$.',
        'Now, the three component equations: $x$: $2p/7 + 2q/7 - 4r/13 = 0$; $y$: $3p/7 - 3q/7 + 3r/13 = 0$; $z$: $6p/7 + 6q/7 + 12r/13 = 700$.',
        'Clear denominators (multiply the first two by 91): $26p + 26q - 28r = 0$ and $39p - 39q + 21r = 0$ \u2014 or more cleanly, $p + q = 14r/13$ and $p - q = -7r/13$.',
        'Add and subtract the two: $2p = 7r/13$ gives $p = 7r/26$, and $q = p + q - p = 14r/13 - 7r/26 = 21r/26$ \u2014 so $q = 3p$ falls out of the geometry.',
        'Substitute into the $z$-equation: $6(p + q)/7 + 12r/13 = 6 \\times 14r/91 + 12r/13 = 12r/13 + 12r/13 = 24r/13 = 700$.',
        'So, $r = 700 \\times 13/24 = 9100/24 = 2275/6 = 379.166667$ N (exact fraction $2275/6$), then $p = 7r/26 = 1225/12 = 102.083333$ N and $q = 21r/26 = 1225/4 = 306.25$ N.',
        'Check: all three tensions are positive as a cable requires; the $z$-shares are $(6p + 6q)/7 = 350$ N and $12r/13 = 350$ N \u2014 the pair and the skew cable carry exact halves of the 700 N load; the $x$ and $y$ sums vanish exactly.',
        'Hence $p = 1225/12 = 102.083333$ N, $q = 1225/4 = 306.25$ N and $r = 2275/6 = 379.166667$ N.',
      ],
      figures: [
        {
          caption: 'The integer witness as a cage: T1 = 102.083333 N, T2 = 306.25 N, T3 = 379.166667 N on directions (2, 3, 6)/7, (2, −3, 6)/7 and (−4, 3, 12)/13. Nothing is symmetric, yet the z-load still splits into exact halves of 350 N \u2014 and q = 3p falls out of the geometry.',
          svg: mech1CCage({
            aria: 'The three dimensional cable cage for the honest decimal witness with T1 labelled 102.083333 newtons, T2 labelled 306.25 newtons and T3 labelled 379.166667 newtons holding a 700 newton load.',
            t1: 'T\u2081 = 102.083333 N', t2: 'T\u2082 = 306.25 N', t3: 'T\u2083 = 379.166667 N',
            wLab: 'W = 700 N',
            note: 'z-shares: 350 N + 350 N = 700 N',
          }),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest-decimal discipline',
      text: 'The witness answers here are exact RATIONALS \u2014 $1225/12$, $1225/4$, $2275/6$ \u2014 whose decimal expansions do not terminate. The chain never touches a rounded value: carry fractions through the algebra, and only the final report prints decimals, honestly marked to 6 places (102.083333, 306.25, 379.166667). Rounding mid-chain would inject error into equations that are EXACTLY satisfied, and a grader checking $\u03a3F_z = 700$ against your rounded tensions will find it quietly off. Fractions in the algebra, decimals only in the report \u2014 and never both pretending to be the same number.',
    },
    {
      kind: 'para',
      text: 'The three witnesses of this lesson now sit side by side, and their census is the chapter\u2019s compact summary: one planar witness solved in pure integers, one spatial witness whose radicals hide only in the magnitudes, and one spatial witness solved in exact rationals with honest decimal reports. Every value in the table below was recomputed by the engine \u2014 the component sums vanish exactly (2D) and to within $10^{-9}$ (3D) \u2014 before any prose was allowed to quote it.',
    },
    {
      kind: 'table',
      caption: 'The witness census of Lesson 1.3 \u2014 all three equilibrium witnesses with their geometry, tensions and verification receipts',
      head: ['Witness', 'Geometry', 'Tensions (N)', 'Verification receipt'],
      rows: [
        ['Two-cable exact (2D)', 'directions $(-3, 4)$ and $(4, 3)$, load $W = 600$ N', '$T_A = 480$, $T_B = 360$', 'sums $-288 + 288 = 0$, $384 + 216 - 600 = 0$ exactly; $480^2 + 360^2 = 600^2$'],
        ['Radical (3D)', 'directions $(1, 0, 2)/\\sqrt{5}$, $(0, 1, 2)/\\sqrt{5}$, $(-1, -1, 2)/\\sqrt{6}$, load $W = 600$ N', '$T_1 = T_2 = 223.606798$, $T_3 = 244.948974$', 'components $(100, 0, 200) + (0, 100, 200) + (-100, -100, 200) = (0, 0, 600)$ exactly'],
        ['Integer (3D)', 'directions $(2, 3, 6)/7$, $(2, -3, 6)/7$, $(-4, 3, 12)/13$, load $W = 700$ N', '$p = 102.083333$, $q = 306.25$, $r = 379.166667$', 'exact fractions $1225/12$, $1225/4$, $2275/6$; $z$-shares 350 + 350'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 8. how to fail — the classic mistakes                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'How equilibrium chains fail' },
    {
      kind: 'para',
      text: 'Every examination paper on this material marks the same five errors, year after year, so it pays to rehearse them as a list of refusals. Each refusal costs seconds and saves marks; each corresponds to a real failure mode the engine of this lesson was built to catch.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, the ALGEBRA-BEFORE-PICTURE failure: writing component equations before the free-body diagram is finished. The equations inherit every sin of the diagram \u2014 a cable imagined to push, an angle measured from the wrong axis \u2014 and the solve collapses with no diagnostic trace. The diagram is the debugging aid; draw it first.',
        'For example, the SIGN failure: entering both cable tensions into the $x$-sum with the same sign. In the witness, cable A pulls left ($-288$) and cable B pulls right ($+288$); flipping one sign turns a true statement into $-576 = 0$ and the algebra into nonsense. Signs come from the diagram, never from optimism.',
        'For example, the CABLE-CANNOT-PUSH failure: accepting a negative tension as an answer. A rope is a one-way device; $T < 0$ means the geometry demands a push and the cable simply goes slack \u2014 the configuration is physically wrong, and the correct response is to re-examine the setup (usually a direction was mirrored), not to report the negative number.',
        'For example, the UNBALANCED-AXIS failure: solving only the convenient equation. With two unknowns you need BOTH $\u03a3F_x = 0$ AND $\u03a3F_y = 0$; the $x$-equation alone has infinitely many solutions and the load equation is the one that pins them down. In space, all three equations are mandatory \u2014 a solution that satisfies two of three is not a solution.',
        'For example, the MID-CHAIN-ROUNDING failure: writing $T = 102.08$ and re-entering the rounded value in the next equation. The integer witness demands $p = 1225/12$ exactly; rounding early puts an error of order $10^{-3}$ N into every downstream equation and the final equilibrium check fails at exactly the tolerance you rounded away. Fractions through the chain, one rounding at the very end.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The one-line summary of the method',
      text: 'Particle equilibrium in one breath: ISOLATE the particle, REPLACE every support by its force species, NAME the unknowns, RESOLVE each force into components along chosen axes, SET each component-sum to zero, SOLVE the linear system, AUDIT \u2014 signs sensible, tensions positive, direction cosines square-summing to 1, equilibrium re-checked in the original equations. The order is not negotiable; each step feeds the next.',
    },
    /* -------------------------------------------------------------- */
    /* 9. terms + formula cards                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Terms and formulas to carry forward' },
    {
      kind: 'terms',
      items: [
        { term: 'equilibrium', def: 'The condition of a particle whose resultant of ALL applied forces is zero: $\u03a3\\vec F = 0$. By Newton\u2019s first law the particle stays at rest or keeps uniform straight-line motion; statics works the rest case.' },
        { term: 'free-body diagram', def: 'The sketch that isolates one body, replaces every support and contact by its force species, and names all knowns and unknowns before algebra. Lesson 1.1\u2019s five-step checklist; the equation-writing stage of every equilibrium solve.' },
        { term: 'two-force member', def: 'A body held in equilibrium by exactly two forces \u2014 or, structurally, a member pinned at exactly two points with no other load. It carries the two forces equal, opposite and collinear; cables are the pure-tension case.' },
        { term: 'force triangle', def: 'The head-to-tail triangle formed by three concurrent forces in equilibrium: the polygon closes exactly because the resultant is zero. For the perpendicular-cable witness it is a right triangle with the load as hypotenuse.' },
        { term: 'concurrent forces', def: 'Forces whose lines of action pass through one common point \u2014 the automatic situation for a particle, and the reason the particle\u2019s equilibrium is a pure vector-sum condition with no rotational bookkeeping.' },
        { term: 'spatial equilibrium', def: 'Equilibrium in three dimensions: the three scalar equations $\u03a3F_x = 0$, $\u03a3F_y = 0$, $\u03a3F_z = 0$, fed by cable forces built as tension times the unit vector toward each anchor.' },
        { term: 'pulley (ideal)', def: 'A frictionless, massless pulley: it changes the rope\u2019s direction but not its tension \u2014 the strand tensions on the two sides are equal. Real pulleys add bearing friction; the idealisation is named, not hidden.' },
        { term: 'tension', def: 'The force a cable, rope or strand transmits along its own length, always a PULL on the bodies it attaches to. A computed negative tension signals a slack cable \u2014 a geometry error, not an answer.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The equilibrium equations (2D and 3D)',
      latex: '\u03a3F_x = 0, \\quad \u03a3F_y = 0 \\quad (\\text{2D}); \\quad +\\ \u03a3F_z = 0 \\ (\\text{3D})',
      note: 'The vector condition $\u03a3\\vec F = 0$, read component by component \u2014 two equations in a plane, three in space.',
    },
    {
      kind: 'formula',
      name: 'The two-force member fact',
      latex: '\\vec F_2 = -\\vec F_1 \\quad \\text{(equal, opposite, collinear)}',
      note: 'The instant read for any body under exactly two forces: no computation, just the fact.',
    },
    {
      kind: 'formula',
      name: 'The unit-vector force build',
      latex: '\\vec F = F\\,\\lambda, \\qquad \u03bb = \\frac{\\vec{AB}}{|\\vec{AB}|}',
      note: 'The daily tool of spatial equilibrium: magnitude times the unit direction toward the anchor.',
    },
    {
      kind: 'formula',
      name: 'The direction-cosine identity',
      latex: '\\cos^2\u03b1 + \\cos^2\u03b2 + \\cos^2\u03b3 = 1',
      note: 'The ten-second audit of every transcribed direction \u2014 if it misses 1, the coordinates are wrong.',
    },
    {
      kind: 'formula',
      name: 'The frictionless-pulley law',
      latex: 'T_{\\text{load side}} = T_{\\text{pull side}}',
      note: 'An ideal pulley changes direction, never magnitude; the support carries the vector sum of the two strand tensions.',
    },
    {
      kind: 'formula',
      name: 'Lami\u2019s theorem (three concurrent forces in equilibrium)',
      latex: '\\frac{F_1}{\\sin\u03b1} = \\frac{F_2}{\\sin\u03b2} = \\frac{F_3}{\\sin\u03b3}',
      note: 'Each force divided by the sine of the angle between the OTHER two \u2014 the sine rule read on the closed force triangle.',
    },
    /* -------------------------------------------------------------- */
    /* 10. exam corner                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how equilibrium chains are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The four laws of the equilibrium chain',
      text: '(1) Write the component equations BEFORE substituting anything \u2014 graders award the equations as separate marks from the solve, and the equations are where the physics lives. (2) Exploit exact rational geometry when it is offered: the $(-3, 4)/(4, 3)$ family keeps the whole chain inside the integers, and answers like 480 and 360 come out exact. (3) Run the direction-cosine identity as the self-audit on every spatial direction \u2014 it is the cheapest error-catcher on the paper. (4) Never round mid-chain: carry exact fractions through the algebra and round once at the end \u2014 480 and 360 exactly in 2D, honest 6-decimal reports like 223.606798, 102.083333 and 379.166667 in 3D.',
    },
    {
      kind: 'para',
      text: 'A word on how the marks distribute, because it shapes strategy. The FBD with all forces named is typically the first mark \u2014 a correct diagram with no algebra still scores; a correct algebra with a wrong diagram does not. The component equations are the second mark; the solve is the third; the final answer WITH UNITS is the fourth. Units are not decoration \u2014 a tension of 480 without newtons is an incomplete statement, and an examiner is entitled to treat it as one. Finally, present the check: a closing line \u201ccheck: $-288 + 288 = 0$, $384 + 216 - 600 = 0$\u201d costs ten seconds and tells the grader the answer was verified, not hoped.',
    },
    /* -------------------------------------------------------------- */
    /* 11. quiz                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A particle is in equilibrium under EXACTLY two non-zero forces. The two forces must be \u2014',
          options: [
            'equal in magnitude, opposite in direction, and collinear (acting along one common line through the particle)',
            'equal in magnitude and opposite in direction, but free to act along any two different lines through the particle',
            'perpendicular to each other, with the resultant carried by a third hidden force',
            'equal in magnitude only \u2014 the directions are irrelevant because the forces cancel numerically',
          ],
          answer: 0,
          explain: 'With only two forces, $\u03a3\\vec F = \\vec F_1 + \\vec F_2 = 0$ forces $\\vec F_2 = -\\vec F_1$ \u2014 equal magnitude, opposite direction \u2014 and since both act AT the particle, their common line makes them collinear. Option (b) is the subtle trap: different lines through the same point would give a non-zero resultant unless the forces were collinear \u2014 two non-collinear pulls cannot cancel. Option (c) invents a third force that the problem forbids. Option (d) confuses cancellation with equality of magnitude alone: equal pulls in the SAME direction add, they do not cancel.',
        },
        {
          q: 'An ideal (frictionless, massless) pulley bends a rope through $120°$. Relative to the load side, the tension on the pull side is \u2014',
          options: [
            'larger, because pulling around a bend costs extra force',
            'smaller, because the pulley supports part of the load',
            'zero, because the pulley absorbs the rope\u2019s tension',
            'unchanged \u2014 exactly the same magnitude as the load side; the pulley alters only the direction of the rope',
          ],
          answer: 3,
          explain: 'The ideal-pulley law: the massless contact segment of rope has zero net force along its length, so the two strand tensions are equal \u2014 the pulley changes DIRECTION, never magnitude. Option (a) is the real-pulley instinct (bearing friction does cost a little), but the idealisation named in the lesson removes it. Option (b) confuses the pulley SUPPORT (which carries the vector sum of the two equal tensions) with the rope tension itself. Option (c) is nonsense \u2014 a zero tension could not hold the load. Note the honest caveat: real pulleys carry friction; the idealisation is conscious.',
        },
        {
          q: 'In the exact two-cable witness \u2014 cable A along $(-3, 4)$, cable B along $(4, 3)$, load 600 N \u2014 the tensions are \u2014',
          options: [
            '$T_A = 384$ N and $T_B = 216$ N \u2014 the raw components of the two cables\u2019 vertical pulls',
            '$T_A$ = 480 N and $T_B$ = 360 N \u2014 the exact integer solve, with the force triangle a (3, 4, 5) right triangle scaled by 120',
            '$T_A = 360$ N and $T_B = 480$ N \u2014 the mirror-image solve with the cables swapped',
            '$T_A = 300$ N and $T_B = 300$ N \u2014 the load shared equally because the setup looks symmetric',
          ],
          answer: 1,
          explain: 'The exact solve gives $T_A(-3/5, 4/5) = (-288, 384)$ and $T_B(4/5, 3/5) = (288, 216)$: the sums $-288 + 288 = 0$ and $384 + 216 - 600 = 0$ vanish exactly, and the magnitudes are $|T_A| = 480$ N, $|T_B| = 360$ N. Option (a) quotes component pieces as magnitudes \u2014 384 N and 216 N are the cables\u2019 y-parts, not their tensions. Option (c) swaps the cables: cable A\u2019s direction is steeper from the horizontal, and it carries the LARGER share. Option (d) is the false symmetry: equal tensions would give $\u03a3F_x = -180 + 240 \u2260 0$ \u2014 the setup only looks symmetric; the directions are not mirror images.',
        },
        {
          q: 'For a spatial direction with direction angles \u03b1, \u03b2, \u03b3 to the $x$, $y$, $z$ axes, the direction-cosine identity reads \u2014',
          options: [
            '$\\cos\u03b1 + \\cos\u03b2 + \\cos\u03b3 = 1$ \u2014 the cosines themselves sum to one',
            '$\\cos^2\u03b1 + \\cos^2\u03b2 + \\cos^2\u03b3 = 2$ \u2014 twice the unit-square',
            'the sum of their squares equals 1: $\\cos^2\u03b1 + \\cos^2\u03b2 + \\cos^2\u03b3 = 1$ \u2014 the audit every transcribed direction must pass',
            '\u03b1 + \u03b2 + \u03b3 = 180° \u2014 the direction angles of any vector sum to a half-turn',
          ],
          answer: 2,
          explain: 'The cosines are the components of the unit vector, and a unit vector squares-sums to 1: in symbols $\\cos^2\u03b1 + \\cos^2\u03b2 + \\cos^2\u03b3 = (a^2 + b^2 + c^2)/|\\vec v|^2 = 1$ for every direction whatever. Option (a) forgets the squares \u2014 the plain cosines sum to more than 1 in general (for $(2, 3, 6)$: $2/7 + 3/7 + 6/7 = 11/7$). Option (b) is the sum doubled, a number no identity supports. Option (d) is the triangle-angle myth: for $(2, 3, 6)$ the angles are roughly $73.4°$, $64.6°$, $31.0°$, summing to about $169°$, not $180°$.',
        },
        {
          q: 'The rounding law for equilibrium chains is \u2014',
          options: [
            'keep exact fractions through the whole algebra and round once at the end \u2014 the report prints honest decimals only after the equations are exactly satisfied',
            'round every component to 2 decimal places as you go, so the arithmetic stays small',
            'round only the final magnitude, to whole newtons \u2014 intermediate decimals do no harm',
            'rounding policy is irrelevant, because equilibrium is a qualitative condition',
          ],
          answer: 0,
          explain: 'Equilibrium equations are EXACT statements ($\u03a3F_z = 700$, not 700-ish); a mid-chain rounding injects error into equations that must close exactly, and the final check fails at exactly the tolerance you rounded away. Option (b) and (c) both re-enter rounded values into exact equations \u2014 the classic way a correct method produces a wrong receipt. Option (d) is false in the opposite direction: equilibrium is the most quantitative condition in statics \u2014 the engine verifies the witness sums to $10^{-9}$. The discipline: fractions in the algebra, one honest rounding in the report.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1–L6, full Cengage chains)          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — equilibrium of a particle',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Two ropes pull a small boat: 300 N due east and 400 N due north. Find the single force that keeps the boat in equilibrium, and give its magnitude and direction.',
              solution: [
                'Sol. Equilibrium asks for a zero resultant, so the balancing force must be the exact opposite of the vector sum of the two pulls.',
                'Sum the pulls by components: east contributes $(300, 0)$ and north contributes $(0, 400)$, so the resultant is $(300, 400)$, and the balance is $(-300, -400)$.',
                'Magnitude: $\\sqrt{(-300)^2 + (-400)^2} = \\sqrt{250000} = 500$ N.',
                'Direction: 300 N west and 400 N south in one arrow — the balance points 36.869898° south of west, exactly opposite the resultant.',
                'Hence the balancing force is 500 N at 36.869898° south of west — the (3, 4, 5) family again, now read as an equilibrium.',
              ],
              answer: 'the balance is $(-300, -400)$: magnitude 500 N, pointing 36.869898° south of west (300 N west + 400 N south)',
            },
            {
              q: 'State the equilibrium equations for a particle in 2D and in 3D, and give the physical reading of each zero.',
              solution: [
                'Sol. A particle is in equilibrium when the resultant of all forces acting on it vanishes: $\\Sigma \\vec F = \\vec 0$.',
                'In 2D the vector statement splits into two scalar equations, $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$ — each says the pushes along that axis cancel.',
                'In 3D a third axis appears: $\\Sigma F_x = 0$, $\\Sigma F_y = 0$, $\\Sigma F_z = 0$ — three scalar equations, so at most three unknowns for a determinate particle.',
                'The physical reading is Newton’s first law: with zero resultant the particle stays at rest or moves in a straight line at constant speed — rest is an equation, not an absence of forces.',
              ],
              answer: '2D: $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$; 3D adds $\\Sigma F_z = 0$ — Newton’s first law read componentwise',
            },
            {
              q: 'A load hangs from a ring; two cables leave the ring toward ceiling anchors. State the two-force particle fact, and explain why it does not apply to this ring.',
              solution: [
                'Sol. The two-force particle fact: a particle under EXACTLY two forces can be in equilibrium only if the two are equal in magnitude, opposite in direction, and collinear.',
                'The proof is the definition: if the resultant of two forces is zero, each must cancel the other — equal magnitudes, opposite senses — and their lines of action must coincide, which is collinearity.',
                'The ring here carries THREE forces: the two cable tensions plus the load’s weight. The fact covers two-force particles only, so it cannot decide this case.',
                'What applies instead is the full component machinery: $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$ with all three forces resolved — the two-cable solve of this lesson.',
              ],
              answer: 'the two-force fact demands equal, opposite, collinear forces and covers particles carrying exactly two forces; the ring carries three (two tensions plus the weight), so the component equations decide',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A 500 N traffic light hangs from two symmetric cables whose directions are $(-4, 3)/5$ (up-left) and $(4, 3)/5$ (up-right). Find the tension in each cable.',
              solution: [
                'Sol. Symmetry first: the two tensions are equal, say $T$ each — the x-components $4T/5$ left and $4T/5$ right cancel identically.',
                'Resolve vertically: each cable contributes $3T/5$ upward, so the vertical equation reads $2 \\times 3T/5 = 500$.',
                'Solve: $6T/5 = 500$, so $T = 5 \\times 500/6 = 1250/3 = 416.666667$ N.',
                'Check: the y-parts are $3 \\times 416.666667/5 = 250$ N each, and $250 + 250 = 500$ — the vertical equation closes.',
                'Hence each cable carries 416.666667 N — noticeably more than the 250 N a vertical pair would share, the price of the spread.',
              ],
              answer: '$T = 1250/3 = 416.666667$ N in each cable (y-parts 250 N + 250 N = 500 N; the x-parts cancel)',
            },
            {
              q: 'Two perpendicular forces act on a bracket pin: 300 N and 400 N. What single force keeps the pin in equilibrium, and what shape do the three forces make?',
              solution: [
                'Sol. Perpendicular forces add through the Pythagorean theorem before any components are taken: the resultant magnitude is $\\sqrt{300^2 + 400^2} = \\sqrt{250000} = 500$ N.',
                'The balance must cancel the resultant exactly, so its magnitude is 500 N and it points opposite the resultant.',
                'The three forces — 300 N, 400 N and the 500 N balance — satisfy $300^2 + 400^2 = 500^2$, so they close head-to-tail as a right triangle with the balance as hypotenuse.',
                'Hence the balancing force is 500 N, and the trio forms a (3, 4, 5) right triangle — the geometric read of a perpendicular pair.',
              ],
              answer: 'the balance is 500 N opposite the resultant; the trio forms a right triangle with $300^2 + 400^2 = 500^2$',
            },
            {
              q: 'An 80 kg crate hangs from one end of a rope that passes over an ideal (frictionless, massless) pulley. What pull must a worker apply at the other end to hold the crate at rest?',
              solution: [
                'Sol. Compute the weight first: $W = mg = 80 \\times 9.80665 = 784.532$ N.',
                'The ideal-pulley law: the pulley bends the rope but passes the tension through unchanged — one tension, both strands.',
                'The crate at rest is equilibrium: the rope’s up-pull on the crate equals its weight, so the rope tension is 784.532 N.',
                'By the pulley law the worker’s pull equals the rope tension: 784.532 N.',
                'Hence the worker pulls with 784.532 N — a single fixed pulley buys a change of direction, never a mechanical advantage.',
              ],
              answer: 'the pull is 784.532 N — the ideal pulley passes the tension through unchanged ($W = 80 \\times 9.80665 = 784.532$ N)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'An 800 N stage lamp hangs from a ring joined to two cables: cable A along direction $(-3, 4)$, cable B along direction $(4, 3)$. Find both tensions exactly.',
              solution: [
                'Sol. This is the lesson witness rescaled: the same unit vectors $(-3/5,\\ 4/5)$ and $(4/5,\\ 3/5)$ keep every component an integer.',
                'Name the unknowns and resolve: cable A pulls with $T_A(-3/5,\\ 4/5)$, cable B with $T_B(4/5,\\ 3/5)$, and the lamp’s weight is $(0, -800)$.',
                'The x-equation $-3T_A/5 + 4T_B/5 = 0$ gives $T_A = 4T_B/3$.',
                'The y-equation $4T_A/5 + 3T_B/5 = 800$ becomes $16T_B/15 + 9T_B/15 = 5T_B/3 = 800$, so $T_B = 480$ and $T_A = 640$.',
                'Verify in components: $640(-3/5,\\ 4/5) = (-384, 512)$ and $480(4/5,\\ 3/5) = (384, 288)$; the sums are $-384 + 384 = 0$ and $512 + 288 = 800$ — exact integers throughout.',
                'The Pythagorean receipt: $640^2 + 480^2 = 800^2$ — the perpendicular-cable right triangle again, the 600 N witness scaled by $4/3$.',
              ],
              answer: '$T_A = 640$ N and $T_B = 480$ N — components $(-384, 512)$ and $(384, 288)$, with $640^2 + 480^2 = 800^2$',
              figures: [
                {
                  caption: 'The free-body diagram of Exercise 7: the same (−3, 4)/(4, 3) cable geometry as the lesson witness, now holding an 800 N lamp. Cable A carries 640 N along (−3, 4), cable B carries 480 N along (4, 3), and the angle marks stay at 36.869898° — the geometry is the witness, the scale is not.',
                  svg: mech1CFbd({
                    aria: 'Free-body diagram of Exercise 7: a ring holding an 800 newton lamp, pulled by cable A of 640 newtons up and to the left and cable B of 480 newtons up and to the right, with the load arrow pointing straight down.',
                    wLab: 'W = 800 N',
                    aLab: 'Tᴬ = 640 N',
                    bLab: 'Tᴮ = 480 N',
                    title: 'Exercise 7 — the 800 N variant of the witness',
                  }),
                },
              ],
            },
            {
              q: 'Two cables of equal length hold a 200 N sign, each making 60° with the horizontal. Find the tension in each cable and the horizontal squeeze each anchor must resist.',
              solution: [
                'Sol. Symmetry again: equal tensions $T$ at equal angles 60° to the horizontal on either side.',
                'Resolve vertically: $2T\\sin 60^\\circ = 200$, so $T = 100/\\sin 60^\\circ = 115.470054$ N.',
                'Resolve horizontally: each cable pulls its anchor inward with $T\\cos 60^\\circ = 57.735027$ N — the two inward pulls cancel at the ring, but each anchor carries 57.735027 N of horizontal squeeze.',
                'Check: $2 \\times 115.470054 \\times 0.866025 = 200$ to six decimals — the vertical equation closes.',
                'Hence 115.470054 N per cable with a 57.735027 N squeeze at each anchor — steeper cables would carry less, flatter ones more.',
              ],
              answer: '$T = 115.470054$ N in each cable; the horizontal squeeze at each anchor is 57.735027 N',
            },
            {
              q: 'A 400 N crate rests on a frictionless ramp inclined at 30°, held by a rope parallel to the ramp surface. Find the rope tension and the ramp’s normal force.',
              solution: [
                'Sol. Work in ramp coordinates: one axis along the ramp (down-slope positive), one perpendicular to it (into the ramp positive).',
                'The weight resolves as $400\\sin 30^\\circ$ along the ramp and $400\\cos 30^\\circ$ into it.',
                'Equilibrium along the ramp: $T = 400\\sin 30^\\circ = 200$ N.',
                'Equilibrium perpendicular: $N = 400\\cos 30^\\circ = 200\\sqrt{3} = 346.410162$ N.',
                'The receipt: $T^2 + N^2 = 200^2 + 346.410162^2 = 400^2$ — the weight is the hypotenuse of its own components, as it must be.',
              ],
              answer: '$T = 200$ N and $N = 200\\sqrt{3} = 346.410162$ N, with $T^2 + N^2 = 400^2$',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A 1000 N load hangs from a ring. Cable A runs along direction $(-4, 3)$, cable B along $(3, 4)$. Find both tensions and show the force triangle is right-angled.',
              solution: [
                'Sol. Test the geometry before any algebra: $(-4)(3) + (3)(4) = -12 + 12 = 0$ — the cable directions are perpendicular, so a right-triangle read is available.',
                'Unit vectors: cable A along $(-4/5,\\ 3/5)$, cable B along $(3/5,\\ 4/5)$.',
                'The x-equation $-4T_A/5 + 3T_B/5 = 0$ gives $T_A = 3T_B/4$.',
                'The y-equation $3T_A/5 + 4T_B/5 = 1000$ becomes $9T_B/20 + 16T_B/20 = 5T_B/4 = 1000$, so $T_B = 800$ N and $T_A = 600$ N.',
                'Verify: $600(-4/5,\\ 3/5) = (-480, 360)$ and $800(3/5,\\ 4/5) = (480, 640)$; the sums are $0$ and $1000$ — exact integers throughout.',
                'The force triangle satisfies $600^2 + 800^2 = 1000^2$ — right-angled where the two tensions meet head-to-tail, the load as hypotenuse.',
              ],
              answer: '$T_A = 600$ N and $T_B = 800$ N; the force triangle is right-angled, $600^2 + 800^2 = 1000^2$',
              figures: [
                {
                  caption: 'The force triangle of Exercise 10: the tensions 600 N and 800 N close head-to-tail with the 1000 N load. The cable directions (−4, 3) and (3, 4) are perpendicular, so the triangle is right-angled with the load as hypotenuse — 600² + 800² = 1000², the (3, 4, 5) triple scaled by 200.',
                  svg: mech1CTriangle({
                    aria: 'The force triangle of Exercise 10: a 600 newton tension and an 800 newton tension closing head-to-tail with a 1000 newton load as the hypotenuse, a right angle marked where the two tensions meet.',
                    k: 0.28,
                    ax: 480, ay: 360, bx: 480, by: 640,
                    aLab: 'Tᴬ = 600 N',
                    bLab: 'Tᴮ = 800 N',
                    wLab: 'W = 1000 N',
                    bottom: '600² + 800² = 1000² — a (3, 4, 5) triangle scaled by 200',
                    title: 'Exercise 10 — the (−4, 3)/(3, 4) force triangle',
                  }),
                },
              ],
            },
            {
              q: 'A 480 N load hangs from a ring. Cable 1 runs along direction $(2, 3, 6)/7$ and cable 2 along $(-2, -3, 6)/7$. Find both tensions.',
              solution: [
                'Sol. Cable 2 is cable 1 mirrored in both x and y — the load sits on the symmetry line, so expect equal tensions $T_1 = T_2 = T$.',
                'Components: cable 1 pulls with $T(2, 3, 6)/7$, cable 2 with $T(-2, -3, 6)/7$.',
                'The x and y equations close by cancellation: $2T/7 - 2T/7 = 0$ and $3T/7 - 3T/7 = 0$.',
                'The z-equation: $6T/7 + 6T/7 = 480$, so $12T/7 = 480$ and $T = 280$ N.',
                'Verify in integers: $280(2, 3, 6)/7 = (80, 120, 240)$ and $280(-2, -3, 6)/7 = (-80, -120, 240)$; the sum is $(0, 0, 480)$ — the load exactly.',
              ],
              answer: '$T_1 = T_2 = 280$ N, with components $(80, 120, 240)$ and $(-80, -120, 240)$ summing to $(0, 0, 480)$',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A force $\\vec F$ of 210 N acts along direction $(2, 3, 6)/7$. A second force $\\vec G = (-60, -90, -60)$ N also acts on the same particle. What third force keeps the particle in equilibrium?',
              solution: [
                'Sol. Resolve $\\vec F$ first: $\\vec F = 210 \\times (2, 3, 6)/7 = (60, 90, 180)$ — integers by design.',
                'Add $\\vec G$: $\\vec F + \\vec G = (60 - 60,\\ 90 - 90,\\ 180 - 60) = (0, 0, 120)$.',
                'The balance must cancel this sum exactly: $\\vec B = (0, 0, -120)$.',
                'Its magnitude is $120$ N, directed straight down the z-axis.',
                'Receipt: all three together give $(0, 0, 0)$ — equilibrium verified componentwise, no rounding anywhere.',
              ],
              answer: 'the balance is $(0, 0, -120)$ — magnitude 120 N directed down the z-axis',
            },
            {
              q: 'A 900 N load hangs from three cables: cable 1 along $(1, 0, 2)/\\sqrt{5}$, cable 2 along $(0, 1, 2)/\\sqrt{5}$, cable 3 along $(-1, -1, 2)/\\sqrt{6}$. Find all three tensions.',
              solution: [
                'Sol. Cables 1 and 2 each own one horizontal axis and are otherwise identical, so they carry equal tension $a$; write cable 3’s tension as $c$.',
                'Components: $a(1, 0, 2)/\\sqrt{5} + a(0, 1, 2)/\\sqrt{5} + c(-1, -1, 2)/\\sqrt{6}$ must balance $(0, 0, -900)$.',
                'The x-equation gives $a/\\sqrt{5} = c/\\sqrt{6}$; the z-equation reads $4a/\\sqrt{5} + 2c/\\sqrt{6} = 900$.',
                'Substitute the first into the second: $4a/\\sqrt{5} + 2a/\\sqrt{5} = 6a/\\sqrt{5} = 900$, so $a = 150\\sqrt{5} = 335.410197$ N.',
                'Then $c = a\\sqrt{6}/\\sqrt{5} = 150\\sqrt{6} = 367.423461$ N.',
                'Integer receipt: the components are $(150, 0, 300)$, $(0, 150, 300)$ and $(-150, -150, 300)$ — summing to $(0, 0, 900)$ exactly.',
              ],
              answer: 'cables 1 and 2 carry $a = 150\\sqrt{5} = 335.410197$ N each; cable 3 carries $c = 150\\sqrt{6} = 367.423461$ N',
              figures: [
                {
                  caption: 'The 3D cable cage of Exercise 13: three cables leave the ceiling plane z = 2 — two along (1, 0, 2)/√5 and (0, 1, 2)/√5 carrying 335.410197 N each, one along (−1, −1, 2)/√6 carrying 367.423461 N — and their components (150, 0, 300), (0, 150, 300), (−150, −150, 300) sum to (0, 0, 900), the load exactly.',
                  svg: mech1CCage({
                    aria: 'The three-dimensional cable cage of Exercise 13: a ring hangs below a ceiling plane bearing a 900 newton load, with three cables — two carrying 335.410197 newtons and one carrying 367.423461 newtons — meeting at the ring.',
                    t1: 'T₁ = 335.410197 N',
                    t2: 'T₂ = 335.410197 N',
                    t3: 'T₃ = 367.423461 N',
                    wLab: 'W = 900 N',
                    note: 'anchors (1, 0, 2), (0, 1, 2), (−1, −1, 2) at z = 2',
                  }),
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'An 840 N load hangs from a ring. Cable 1 runs along $(2, 3, 6)/7$, cable 2 along $(-2, 3, 6)/7$, and a horizontal tie rope anchors the ring in the direction $(0, -1, 0)$. Find all three tensions.',
              solution: [
                'Sol. The two cables are mirror images across the yz-plane — $(2, 3, 6)$ versus $(-2, 3, 6)$ — so their x-parts cancel when the tensions are equal: write both as $p$.',
                'Components: cable 1 gives $p(2, 3, 6)/7$, cable 2 gives $p(-2, 3, 6)/7$, the tie gives $r(0, -1, 0)$, and the load is $(0, 0, -840)$.',
                'The x-equation closes by the mirror: $2p/7 - 2p/7 = 0$.',
                'The y-equation: $3p/7 + 3p/7 - r = 0$, so $r = 6p/7$.',
                'The z-equation: $6p/7 + 6p/7 = 840$, so $12p/7 = 840$ and $p = 490$ N.',
                'Then $r = 6 \\times 490/7 = 420$ N. Receipt: $490(2, 3, 6)/7 = (140, 210, 420)$, $490(-2, 3, 6)/7 = (-140, 210, 420)$, and the tie contributes $(0, -420, 0)$ — the sum is $(0, 0, 840)$, the load exactly.',
              ],
              answer: 'both cables carry $p = 490$ N and the tie carries $r = 420$ N — components $(140, 210, 420)$, $(-140, 210, 420)$ and $(0, -420, 0)$',
            },
            {
              q: 'For the lesson’s 600 N witness — cable A along $(-3, 4)$, cable B along $(4, 3)$ — verify Lami’s theorem: show that each force divided by the sine of the angle between the other two forces gives the same constant.',
              solution: [
                'Sol. Lami’s theorem: three concurrent forces in equilibrium satisfy $T_A/\\sin\\beta = T_B/\\sin\\alpha = W/\\sin\\gamma$, where each angle sits between the other two forces.',
                'The angles at the ring: $126.869898°$ between $T_B$ and $W$, $143.130102°$ between $T_A$ and $W$, and $90°$ between the two tensions.',
                'The sines come out exact: $\\sin 126.869898° = 4/5$, $\\sin 143.130102° = 3/5$ and $\\sin 90° = 1$ — the (3, 4, 5) triple hiding inside the angles.',
                'The ratios: $T_A/(4/5) = 480/(4/5) = 600$, $T_B/(3/5) = 360/(3/5) = 600$, and $W/1 = 600/1 = 600$ — one constant across all three.',
                'Hence Lami certifies the witness: 480 N, 360 N and 600 N are locked to the sines 4/5, 3/5 and 1 by the single ratio 600.',
              ],
              answer: 'all three Lami ratios equal 600 N: $480/(4/5) = 360/(3/5) = 600/1 = 600$',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter1: Chapter = {
  number: 1,
  slug: 'the-statics-frame',
  title: 'The Statics Frame',
  summary:
    'The engineer\u2019s first discipline: units and the Newton (the honest SI census), force vectors in the plane and in space, the dot and cross products as working tools, resultants, and the free-body diagram — the single drawing habit that separates the engineer from the guesser. Equilibrium of a particle in two and three dimensions closes the frame.',
  status: 'complete',
  lessons: [lessonMech101, lessonMech102, lessonMech103],
  plannedLessons: [],
}
