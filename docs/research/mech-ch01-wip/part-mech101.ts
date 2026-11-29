import type { Lesson } from '../../../src/data/library/types'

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
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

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
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>`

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
  if (o.note) parts.push(mech1ATxt(320, 442, o.note, 12, c11.tealInk))
  return mech1ASvg(W, H, o.aria, parts)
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
