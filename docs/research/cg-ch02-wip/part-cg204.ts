import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* cg204 — Shifting the Axes: Transformation to Origin (seat D, 2.4)   */
/* palette: the DLD slate family pinned by the chapter spec            */
/* ------------------------------------------------------------------ */
const c204 = {
  ink: '#1e293b', // primary text — slate ink
  midInk: '#334155', // mid ink — second-level labels, tick numbers
  secondary: '#64748b', // secondary — old-frame drops, quiet labels
  light: '#94a3b8', // light — faint grids, secondary dashed guides
  panel: '#e2e8f0', // slate panel tint — triangle and region fills
  structure: '#2563eb', // structure blue — the OLD frame axes (solid)
  emerald: '#059669', // emerald — the spine line L itself
  accent: '#7c3aed', // accent violet — the NEW frame axes (dashed)
  amber: '#d97706', // amber — points, subtraction arrows, pinned values
  warning: '#dc2626', // warning red — right angles, verdicts
  white: '#ffffff', // white — only inside badges and paint-order halos
}
const f204 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg204 SVG helpers (plain text only — no $, minus is U+2212; the     */
/* halo variant strokes white BEHIND the glyph via paint-order, never  */
/* white fill + white stroke on the same text)                         */
/* ------------------------------------------------------------------ */
const cg204Txt = (
  x: number, y: number, s: string,
  size = 13, color = c204.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f204}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg204Halo = (
  x: number, y: number, s: string,
  size = 11, color = c204.ink, anchor = 'middle', weight = '700',
): string =>
  `<text x="${x}" y="${y}" font-family="${f204}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${c204.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg204Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c204.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg204Dot = (x: number, y: number, color = c204.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg204Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 1.6, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg204Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.2, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const cg204Badge = (x: number, y: number, s: string, ring = c204.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${c204.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f204}" font-size="11.5" fill="#1e293b" text-anchor="middle" font-weight="700">${s}</text>`

const cg204RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 10, color = c204.warning,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg204Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg204Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c204.amber, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg204Line(sx, sy, ex, ey, color, w, dash) + cg204Head(x2, y2, ux, uy, color) +
    (both ? cg204Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg204Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** one frame of axes: solid or dashed arms with arrowheads and end      */
/** letters. (ox, oy) = origin in screen coords, u = px per unit,        */
/** xNeg/xPos/yNeg/yPos = arm reaches in units (yNeg BELOW the origin).  */
const cg204Axes = (
  ox: number, oy: number, u: number,
  xNeg: number, xPos: number, yNeg: number, yPos: number,
  color: string, dash: string, xLab: string, yLab: string,
): string => {
  const parts: string[] = []
  const x1 = ox + xNeg * u, x2 = ox + xPos * u
  const yB = oy + yNeg * u, yT = oy - yPos * u
  parts.push(cg204Line(x1, oy, x2 - 8, oy, color, 2.6, dash))
  parts.push(cg204Head(x2, oy, 1, 0, color))
  parts.push(cg204Line(ox, yB, ox, yT + 8, color, 2.6, dash))
  parts.push(cg204Head(ox, yT, 0, -1, color))
  parts.push(cg204Txt(x2 + 8, oy + 5, xLab, 12.5, c204.midInk, 'start', '700'))
  parts.push(cg204Txt(ox + 9, yT + 6, yLab, 12.5, c204.midInk, 'start', '700'))
  return parts.join('')
}

/** signed integer ticks with labels along one axis of a frame */
const cg204Ticks = (
  ox: number, oy: number, u: number, ks: number[],
  horiz: boolean, color: string, below: boolean,
): string => {
  const parts: string[] = []
  for (const k of ks) {
    const tx = horiz ? ox + k * u : ox
    const ty = horiz ? oy : oy - k * u
    parts.push(cg204Line(tx - (horiz ? 0 : 4), ty - (horiz ? 4 : 0), tx + (horiz ? 0 : 4), ty + (horiz ? 4 : 0), color, 1.5))
    const lx = horiz ? tx : tx + (below ? 12 : -12)
    const ly = horiz ? ty + (below ? 16 : -8) : ty + 4
    const lab = k < 0 ? `−${-k}` : `${k}` // U+2212 minus in SVG text
    parts.push(cg204Txt(lx, ly, lab, 10.5, c204.secondary, horiz ? 'middle' : below ? 'start' : 'end'))
  }
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the two frames: old axes solid through O, new      */
/* axes dashed through O′(2, 3); u = 44, O = (150, 370)                */
/* ------------------------------------------------------------------ */
const cg204F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 150, OY = 370, u = 44
  const nX = OX + 2 * u, nY = OY - 3 * u // O′ at screen (238, 234)
  parts.push(cg204Txt(380, 18, 'THE TWO FRAMES — OLD AXES SOLID ABOUT O, NEW AXES DASHED ABOUT O′(2, 3)', 13, c204.ink, 'middle', '700'))
  // old frame (solid blue) with ticks
  parts.push(cg204Axes(OX, OY, u, -2.4, 11.4, 1.5, 6.3, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // new frame (dashed violet) with its own ticks
  parts.push(cg204Axes(nX, nY, u, -4.3, 10.3, 2.3, 4.6, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Ticks(nX, nY, u, [-2, -1, 1, 2, 3, 4, 5, 6, 7, 8], true, c204.light, false))
  parts.push(cg204Ticks(nX, nY, u, [-1, 1, 2, 3, 4], false, c204.light, true))
  parts.push(cg204Dot(nX, nY, c204.accent, 4.5))
  parts.push(cg204Halo(nX + 14, nY + 20, 'O′ (2, 3)', 12.5, c204.accent, 'start', '700'))
  // the move arrow O -> O′
  parts.push(cg204Arrow(OX + 8, OY - 8, nX - 10, nY + 10, c204.amber, 2.4, '3 3'))
  parts.push(cg204Halo(212, 312, '+2 right, +3 up', 11.5, c204.amber, 'start', '700'))
  // frame tags
  parts.push(cg204Txt(600, 352, 'old frame — solid, letters x, y', 11, c204.structure, 'middle', '700'))
  parts.push(cg204Txt(580, 222, 'new frame — dashed, letters X, Y', 11, c204.accent, 'middle', '700'))
  // footnotes
  parts.push(cg204Txt(380, 440, 'the move: origin O → O′(2, 3), both axes carried PARALLEL to themselves, unit and positive directions unchanged', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 456, 'two frames, one plane: every point of it is about to carry two addresses — (x, y) about O and (X, Y) about O′', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the re-address panel: (5, 7) → (3, 4) and          */
/* (−1, 1) → (−3, −2), each with old drops, new drops and the          */
/* subtraction arrows; u = 30 per panel                                */
/* ------------------------------------------------------------------ */
const cg204F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(cg204Txt(380, 18, 'THE RE-ADDRESS PANEL — (5, 7) READS (3, 4) AND (−1, 1) READS (−3, −2) ABOUT O′(2, 3)', 13, c204.ink, 'middle', '700'))
  parts.push(cg204Line(380, 40, 380, 424, c204.panel, 2.2))
  // ---- panel A : P(5, 7) -> (3, 4) ----
  const AX = 84, AY = 330, uA = 30
  parts.push(cg204Txt(196, 42, 'PANEL A — the subtraction in quadrant I', 11.5, c204.ink, 'middle', '700'))
  parts.push(cg204Axes(AX, AY, uA, -1.6, 9.3, 1.1, 8.8, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(AX, AY, uA, [1, 2, 3, 4, 5, 6, 7, 8], true, c204.light, true))
  parts.push(cg204Ticks(AX, AY, uA, [1, 2, 3, 4, 5, 6, 7], false, c204.light, false))
  // old-frame drops (secondary dashed)
  const Px = AX + 5 * uA, Py = AY - 7 * uA // (234, 120)
  parts.push(cg204Line(Px, Py, Px, AY, c204.secondary, 1.8, '4 3'))
  parts.push(cg204Line(Px, Py, AX, Py, c204.secondary, 1.8, '4 3'))
  parts.push(cg204RA(Px, AY, -1, 0, 0, -1, 8))
  parts.push(cg204RA(AX, Py, 1, 0, 0, 1, 8))
  parts.push(cg204Txt(Px + 10, AY - 8, 'x = 5', 10.5, c204.secondary, 'start', '700'))
  parts.push(cg204Txt(AX + 8, Py - 8, 'y = 7', 10.5, c204.secondary, 'start', '700'))
  // new frame (dashed violet) + new drops (accent dashed)
  const nAX = AX + 2 * uA, nAY = AY - 3 * uA // O′ (144, 240)
  parts.push(cg204Axes(nAX, nAY, uA, -2.6, 6.7, 1.7, 5.5, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Line(Px, Py, Px, nAY, c204.accent, 1.8, '4 3'))
  parts.push(cg204Line(Px, Py, nAX, Py, c204.accent, 1.8, '4 3'))
  parts.push(cg204RA(Px, nAY, -1, 0, 0, -1, 8))
  parts.push(cg204RA(nAX, Py, 1, 0, 0, 1, 8))
  // the subtraction arrows along the new axes
  parts.push(cg204Arrow(nAX + 6, nAY, Px - 6, nAY, c204.amber, 2.2))
  parts.push(cg204Halo((nAX + Px) / 2, nAY - 8, 'X = 5 − 2 = 3', 11, c204.amber, 'middle'))
  parts.push(cg204Arrow(nAX, nAY - 6, nAX, Py + 6, c204.amber, 2.2))
  parts.push(cg204Halo(nAX - 8, (nAY + Py) / 2 + 4, 'Y = 7 − 3 = 4', 11, c204.amber, 'end'))
  // points
  parts.push(cg204Dot(nAX, nAY, c204.accent, 4))
  parts.push(cg204Halo(nAX - 8, nAY + 18, 'O′', 11.5, c204.accent, 'end', '700'))
  parts.push(cg204Dot(Px, Py, c204.amber, 5))
  parts.push(cg204Halo(Px + 10, Py - 6, 'P (5, 7) = (3, 4)', 11.5, c204.ink, 'start', '700'))
  // ---- panel B : Q(−1, 1) -> (−3, −2) ----
  const BX = 452, BY = 330, uB = 30
  parts.push(cg204Txt(566, 42, 'PANEL B — the subtraction across signs', 11.5, c204.ink, 'middle', '700'))
  parts.push(cg204Axes(BX, BY, uB, -3.5, 4.7, 1.1, 4.5, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(BX, BY, uB, [-3, -2, -1, 1, 2, 3, 4], true, c204.light, true))
  parts.push(cg204Ticks(BX, BY, uB, [1, 2, 3, 4], false, c204.light, false))
  const Qx = BX - 1 * uB, Qy = BY - 1 * uB // (422, 300)
  parts.push(cg204Line(Qx, Qy, Qx, BY, c204.secondary, 1.8, '4 3'))
  parts.push(cg204Line(Qx, Qy, BX, Qy, c204.secondary, 1.8, '4 3'))
  parts.push(cg204RA(Qx, BY, -1, 0, 0, -1, 8))
  parts.push(cg204RA(BX, Qy, 1, 0, 0, 1, 8))
  parts.push(cg204Txt(Qx, BY + 16, 'x = −1', 10.5, c204.secondary, 'middle', '700'))
  parts.push(cg204Txt(BX - 6, Qy - 8, 'y = 1', 10.5, c204.secondary, 'end', '700'))
  const nBX = BX + 2 * uB, nBY = BY - 3 * uB // O′ (512, 240)
  parts.push(cg204Axes(nBX, nBY, uB, -4.5, 3.7, 2.7, 4.7, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Line(Qx, Qy, Qx, nBY, c204.accent, 1.8, '4 3'))
  parts.push(cg204Line(Qx, Qy, nBX, Qy, c204.accent, 1.8, '4 3'))
  parts.push(cg204RA(Qx, nBY, -1, 0, 0, -1, 8))
  parts.push(cg204RA(nBX, Qy, 1, 0, 0, 1, 8))
  // subtraction arrows pointing the NEGATIVE ways this time
  parts.push(cg204Arrow(nBX - 6, nBY, Qx + 6, nBY, c204.amber, 2.2))
  parts.push(cg204Halo((nBX + Qx) / 2, nBY - 8, 'X = −1 − 2 = −3', 11, c204.amber, 'middle'))
  parts.push(cg204Arrow(nBX, nBY + 6, nBX, Qy - 6, c204.amber, 2.2))
  parts.push(cg204Halo(nBX + 8, (nBY + Qy) / 2 + 4, 'Y = 1 − 3 = −2', 11, c204.amber, 'start'))
  parts.push(cg204Dot(nBX, nBY, c204.accent, 4))
  parts.push(cg204Halo(nBX + 8, nBY + 18, 'O′', 11.5, c204.accent, 'start', '700'))
  parts.push(cg204Dot(Qx, Qy, c204.amber, 5))
  parts.push(cg204Halo(Qx - 8, Qy - 6, 'Q (−1, 1) = (−3, −2)', 11.5, c204.ink, 'end', '700'))
  // footnotes
  parts.push(cg204Txt(380, 444, 'the subtraction arrows ARE the re-addressing: X = x − 2, Y = y − 3 — each new coordinate is the old one minus the new origin’s own coordinate', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 460, 'the signs come free: P lands ABOVE the new X-axis (Y = +4), Q lands BELOW it (Y = −2) and LEFT of the new Y-axis (X = −3)', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 470, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the line in both frames: L solid about O, the      */
/* same line named 3X + 4Y + 6 = 0 about O′, the constant-6 badge;     */
/* u = 36, O = (150, 368)                                              */
/* ------------------------------------------------------------------ */
const cg204F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 150, OY = 368, u = 36
  const nX = OX + 2 * u, nY = OY - 3 * u // O′ (222, 260)
  parts.push(cg204Txt(380, 18, 'ONE LINE, TWO NAMES — 3x + 4y − 12 = 0 ABOUT O, 3X + 4Y + 6 = 0 ABOUT O′(2, 3)', 13, c204.ink, 'middle', '700'))
  // old frame + ticks
  parts.push(cg204Axes(OX, OY, u, -2.5, 12.5, 3.5, 6.4, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // the line, solid emerald, one single line
  parts.push(cg204Line(OX - 2.5 * u, OY - 4.875 * u, OX + 8 * u, OY + 3 * u, c204.emerald, 3))
  parts.push(cg204Halo(96, 180, 'L:  3x + 4y − 12 = 0', 11.5, c204.emerald, 'start', '700'))
  // old intercepts
  parts.push(cg204Dot(OX + 4 * u, OY, c204.amber, 5))
  parts.push(cg204Halo(OX + 4 * u + 12, OY + 16, '(4, 0)', 11, c204.ink, 'start', '700'))
  parts.push(cg204Dot(OX, OY - 3 * u, c204.amber, 5))
  parts.push(cg204Halo(OX + 10, OY - 3 * u - 8, '(0, 3)', 11, c204.ink, 'start', '700'))
  // new frame (dashed) + O′
  parts.push(cg204Axes(nX, nY, u, -4.3, 10.9, 2.7, 4.5, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(nX, nY, c204.accent, 4.5))
  parts.push(cg204Halo(nX - 10, nY + 20, 'O′ (2, 3)', 11.5, c204.accent, 'end', '700'))
  // new-frame name of the same line, lower right along it
  parts.push(cg204Halo(392, 424, '3X + 4Y + 6 = 0 — the SAME line', 11.5, c204.accent, 'start', '700'))
  // the constant-6 badge
  parts.push(cg204Badge(272, 206, '6', c204.amber))
  parts.push(cg204Halo(296, 210, 'ah + bk + c = 3·2 + 4·3 − 12 = 6', 11, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Txt(380, 500, 'the coefficients 3 and 4 survive the move untouched; only the constant is re-addressed: −12 becomes 6, and 6 = ah + bk + c is the badge', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 516, 'every point of the line satisfies both equations — the equation is a statement about points, and no point has moved', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 530, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the constant-kill choice: new origin (0, 3) ON     */
/* the line, new axes dashed through it, 3X + 4Y = 0; (4, 0) works     */
/* too; u = 46, O = (170, 330)                                         */
/* ------------------------------------------------------------------ */
const cg204F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 170, OY = 330, u = 46
  parts.push(cg204Txt(380, 18, 'THE CONSTANT-KILL CHOICE — PUT THE NEW ORIGIN ON THE LINE, AND THE CONSTANT DIES', 13, c204.ink, 'middle', '700'))
  // old frame + ticks
  parts.push(cg204Axes(OX, OY, u, -2.3, 11.3, 3.4, 6.0, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // the line
  parts.push(cg204Line(OX - 2 * u, OY - 4.5 * u, OX + 7.5 * u, OY + 2.625 * u, c204.emerald, 3))
  parts.push(cg204Halo(96, 122, 'L:  3x + 4y − 12 = 0', 11.5, c204.emerald, 'start', '700'))
  // chosen new origin (0, 3) — ON the line — with its dashed axes
  const kX = OX, kY = OY - 3 * u // (170, 192)
  parts.push(cg204Axes(kX, kY, u, -3.1, 10.1, 2.8, 3.8, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(kX, kY, c204.accent, 5))
  parts.push(cg204Halo(kX + 12, kY - 10, 'O′ (0, 3) — ON the line', 11.5, c204.accent, 'start', '700'))
  parts.push(cg204Halo(352, 244, '3X + 4Y = 0 — through the new origin now', 11.5, c204.accent, 'start', '700'))
  parts.push(cg204Badge(212, 148, '0', c204.emerald))
  parts.push(cg204Halo(236, 152, 'c′ = ah + bk + c = 0 + 12 − 12 = 0', 11, c204.ink, 'start', '700'))
  // second candidate (4, 0): also on the line; its X-axis lies along the old x-axis
  parts.push(cg204Line(OX + 4 * u, OY - 2.2 * u, OX + 4 * u, OY + 2.2 * u, c204.light, 1.8, '6 5'))
  parts.push(cg204Dot(OX + 4 * u, OY, c204.amber, 5))
  parts.push(cg204Halo(OX + 4 * u + 12, OY + 20, '(4, 0) also lies on L: 12 − 12 = 0 — it kills the constant too', 10.5, c204.ink, 'start', '700'))
  // old intercept reminders
  parts.push(cg204Dot(OX, OY - 3 * u, c204.amber, 4))
  // footnotes
  parts.push(cg204Txt(380, 500, 'any point of L may be promoted: (0, 3) and (4, 0) both satisfy 3x + 4y − 12 = 0, so both give ah + bk + c = 0', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 516, 'the prize: 3X + 4Y = 0 — a line THROUGH the new origin, no constant term; a line through the origin is the simplest thing the algebra knows', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 530, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the distance invariance: one perpendicular drop    */
/* from O′ to L priced in both frames at 6/5 = 1.2; u = 50,            */
/* O = (140, 350)                                                      */
/* ------------------------------------------------------------------ */
const cg204F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 140, OY = 350, u = 50
  const nX = OX + 2 * u, nY = OY - 3 * u // O′ (240, 200)
  const fX = OX + 1.28 * u, fY = OY - 2.04 * u // foot (204, 248)
  parts.push(cg204Txt(380, 18, 'THE DISTANCE INVARIANCE — ONE DROP FROM O′ TO L, PRICED 6/5 = 1.2 IN BOTH FRAMES', 13, c204.ink, 'middle', '700'))
  // old frame + ticks
  parts.push(cg204Axes(OX, OY, u, -2.4, 10.4, 2.9, 6.4, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // the line
  parts.push(cg204Line(OX - 2.4 * u, OY - 4.8 * u, OX + 7.2 * u, OY + 2.4 * u, c204.emerald, 3))
  parts.push(cg204Halo(80, 130, 'L:  3x + 4y − 12 = 0', 11.5, c204.emerald, 'start', '700'))
  // new frame dashed
  parts.push(cg204Axes(nX, nY, u, -3.4, 8.6, 2.4, 3.4, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(nX, nY, c204.accent, 4.5))
  parts.push(cg204Halo(nX + 12, nY - 10, 'O′ (2, 3) = (0, 0) new', 11.5, c204.accent, 'start', '700'))
  // the drop, with right angle at the foot
  parts.push(cg204Line(nX, nY, fX, fY, c204.amber, 2.8))
  parts.push(cg204Dot(fX, fY, c204.ink, 4))
  parts.push(cg204RA(fX, fY, 0.8, 0.6, 0.6, -0.8, 9))
  parts.push(cg204Halo(148, 258, 'd = 6/5 = 1.2000000', 11.5, c204.amber, 'middle', '700'))
  parts.push(cg204Halo(fX + 12, fY + 16, 'foot F (1.28, 2.04) old = (−0.72, −0.96) new', 10.5, c204.ink, 'start', '700'))
  // badge
  parts.push(cg204Badge(322, 148, '6/5', c204.amber))
  parts.push(cg204Halo(346, 152, 'same number in both frames', 10.5, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Txt(380, 492, 'the SAME perpendicular drop, priced twice: old frame |3·2 + 4·3 − 12|/5 = 6/5; new frame |3·0 + 4·0 + 6|/5 = 6/5', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 508, 'distance between fixed points is an INVARIANT: 6/5 = 1.2000000 in both frames — only the description of the drop changed', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 524, 'but d(O, L) = 12/5 = 2.4 while d(O′, L) = 6/5 = 1.2 — a distance INVOLVING THE ORIGIN is frame-bound, and the constant term is its algebraic shadow', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 536, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the intercept re-read: (−2, 0) and (0, −1.5) on    */
/* the NEW axes; u = 46, O = (170, 330), O′ = (262, 192)               */
/* ------------------------------------------------------------------ */
const cg204F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 170, OY = 330, u = 46
  const nX = OX + 2 * u, nY = OY - 3 * u // O′ (262, 192)
  parts.push(cg204Txt(380, 18, 'THE INTERCEPT RE-READ — 3X + 4Y + 6 = 0 CUTS THE NEW AXES AT (−2, 0) AND (0, −1.5)', 13, c204.ink, 'middle', '700'))
  // old frame (modest) + ticks
  parts.push(cg204Axes(OX, OY, u, -2.5, 9.8, 2.2, 5.0, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 8, 9], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // new frame (emphasised) + ticks
  parts.push(cg204Axes(nX, nY, u, -5.1, 10.1, 3.1, 3.9, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Ticks(nX, nY, u, [-2, -1, 1, 2, 3, 4, 5], true, c204.light, false))
  parts.push(cg204Ticks(nX, nY, u, [-2, -1, 1, 2, 3], false, c204.light, true))
  parts.push(cg204Dot(nX, nY, c204.accent, 4.5))
  parts.push(cg204Halo(nX - 12, nY + 20, 'O′ (2, 3)', 11.5, c204.accent, 'end', '700'))
  // the line
  parts.push(cg204Line(OX - 2.5 * u, OY - 4.875 * u, OX + 8 * u, OY + 3 * u, c204.emerald, 3))
  parts.push(cg204Halo(70, 96, '3X + 4Y + 6 = 0', 11.5, c204.emerald, 'start', '700'))
  // the new-frame intercepts
  const iX = OX, iY = nY // (−2, 0) new = old (0, 3) at (170, 192)
  const jX = nX, jY = nY + 1.5 * u // (0, −1.5) new = old (2, 1.5) at (262, 261)
  parts.push(cg204Dot(iX, iY, c204.amber, 5.5))
  parts.push(cg204Halo(iX, iY - 16, '(−2, 0) — on the new X-axis', 11, c204.ink, 'middle', '700'))
  parts.push(cg204Dot(jX, jY, c204.amber, 5.5))
  parts.push(cg204Halo(jX + 12, jY + 18, '(0, −1.5) — on the new Y-axis', 11, c204.ink, 'start', '700'))
  // the reading arrows along the new axes
  parts.push(cg204Arrow(nX - 6, nY, iX + 6, nY, c204.amber, 2.2))
  parts.push(cg204Halo((nX + iX) / 2, nY - 8, 'X = −2', 11, c204.amber, 'middle'))
  parts.push(cg204Arrow(nX, nY + 6, jX, jY - 6, c204.amber, 2.2))
  parts.push(cg204Halo(nX + 10, (nY + jY) / 2 + 4, 'Y = −1.5', 11, c204.amber, 'start'))
  // the old x-intercept, re-addressed but NOT a new intercept
  parts.push(cg204Dot(OX + 4 * u, OY, c204.light, 5))
  parts.push(cg204Halo(OX + 4 * u + 12, OY + 20, 'old x-intercept (4, 0) reads (2, −3) new — on the line, on NO new axis', 10.5, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Txt(380, 484, 'intercepts are read against whichever axes the frame owns: put Y = 0 → X = −2; put X = 0 → Y = −1.5 — Equation (2.19) with one entry zeroed', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 500, 'the new X-intercept (−2, 0) is the OLD y-intercept (0, 3): the new X-axis IS the old line y = 3, and it meets L exactly there', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 512, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the invariants panel: the slope triangle against   */
/* both frames, run 4 and rise −3 = ΔX 4, ΔY −3; u = 46,               */
/* O = (150, 300)                                                      */
/* ------------------------------------------------------------------ */
const cg204F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 150, OY = 300, u = 46
  const nX = OX + 2 * u, nY = OY - 3 * u // O′ (242, 162)
  parts.push(cg204Txt(380, 18, 'THE INVARIANTS PANEL — ONE SLOPE TRIANGLE SERVES BOTH FRAMES: m = −3/4 EITHER WAY', 13, c204.ink, 'middle', '700'))
  // old frame + ticks
  parts.push(cg204Axes(OX, OY, u, -2.5, 10.2, 3.4, 4.7, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // new frame dashed
  parts.push(cg204Axes(nX, nY, u, -4.1, 9.1, 2.9, 3.0, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(nX, nY, c204.accent, 4.5))
  parts.push(cg204Halo(nX - 10, nY + 20, 'O′ (2, 3)', 11.5, c204.accent, 'end', '700'))
  // the slope triangle: (4, 0) -> (8, 0) -> (8, −3)
  const t1x = OX + 4 * u, t1y = OY // (334, 300)
  const t2x = OX + 8 * u, t2y = OY // (518, 300)
  const t3x = OX + 8 * u, t3y = OY + 3 * u // (518, 438)
  parts.push(cg204Poly([[t1x, t1y], [t2x, t2y], [t3x, t3y]], c204.panel, 0.55, c204.light, 1.6))
  // the line (the hypotenuse IS the line)
  parts.push(cg204Line(OX - 0.5 * u, OY - 3.375 * u, OX + 9 * u, OY + 3.75 * u, c204.emerald, 3))
  parts.push(cg204RA(t2x, t2y, -1, 0, 0, 1, 10))
  // labels on the legs
  parts.push(cg204Halo((t1x + t2x) / 2, t1y + 18, 'run: Δx = 4 = ΔX (the axes are parallel)', 11, c204.ink, 'middle', '700'))
  parts.push(cg204Halo(t2x + 10, (t2y + t3y) / 2, 'rise: Δy = −3 = ΔY', 11, c204.ink, 'start', '700'))
  parts.push(cg204Halo(440, 208, 'm = rise/run = −3/4 in BOTH frames', 11.5, c204.emerald, 'middle', '700'))
  // footnotes
  parts.push(cg204Txt(380, 480, 'translation carries the axes parallel to themselves: horizontal stays horizontal, so the run 4 is ΔX = 4 as well, and the rise −3 is ΔY = −3', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 496, 'the slope is a ratio of two invariants — every shifted line keeps its slope, and perpendicularity m₁m₂ = −1 rides along free', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 508, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the uses map: before/after simplicity. LEFT: L     */
/* about O, constant −12, distance 2.4; RIGHT: the same line about the */
/* promoted origin (0, 3), constant 0. u = 32 per panel                */
/* ------------------------------------------------------------------ */
const cg204F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(cg204Txt(380, 18, 'THE USES MAP — THE SAME LINE, READ ABOUT TWO ORIGINS: THE CONSTANT IS THE ONLY DIFFERENCE', 13, c204.ink, 'middle', '700'))
  parts.push(cg204Line(380, 36, 380, 396, c204.panel, 2.2))
  // ---- left panel: BEFORE ----
  const LX = 104, LY = 340, uL = 32
  parts.push(cg204Txt(196, 40, 'BEFORE — about O', 12, c204.ink, 'middle', '700'))
  parts.push(cg204Txt(196, 58, '3x + 4y − 12 = 0', 12, c204.emerald, 'middle', '700'))
  parts.push(cg204Axes(LX, LY, uL, -1.5, 8.4, 1.2, 6.8, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(LX, LY, uL, [1, 2, 3, 4, 5, 6, 7, 8], true, c204.light, true))
  parts.push(cg204Ticks(LX, LY, uL, [1, 2, 3, 4, 5, 6], false, c204.light, false))
  parts.push(cg204Dot(LX, LY, c204.ink, 4.5))
  parts.push(cg204Txt(LX - 8, LY + 16, 'O', 11, c204.ink, 'end', '700'))
  // the line + the drop from O
  parts.push(cg204Line(LX - 1.5 * uL, LY - 4.125 * uL, LX + 7 * uL, LY + 2.25 * uL, c204.emerald, 2.8))
  const gX = LX + 1.44 * uL, gY = LY - 1.92 * uL
  parts.push(cg204Line(LX, LY, gX, gY, c204.amber, 2.4))
  parts.push(cg204Dot(gX, gY, c204.ink, 3.5))
  parts.push(cg204RA(gX, gY, 0.8, 0.6, -0.6, 0.8, 8))
  parts.push(cg204Halo(96, 302, 'd(O, L) = 12/5 = 2.4', 11, c204.amber, 'end', '700'))
  parts.push(cg204Txt(196, 388, 'the line avoids its origin: constant −12, distance 2.4', 10.5, c204.ink, 'middle'))
  // ---- right panel: AFTER ----
  const RX = 466, RY = 340, uR = 32
  parts.push(cg204Txt(566, 40, 'AFTER — about O′(0, 3)', 12, c204.ink, 'middle', '700'))
  parts.push(cg204Txt(566, 58, '3X + 4Y = 0', 12, c204.accent, 'middle', '700'))
  // old frame demoted to light
  parts.push(cg204Axes(RX, RY, uR, -1.5, 8.4, 1.2, 3.2, c204.light, '', 'x', 'y'))
  parts.push(cg204Dot(RX, RY, c204.light, 4))
  // new origin on the line, new frame dashed
  const kX = RX, kY = RY - 3 * uR // (466, 244)
  parts.push(cg204Axes(kX, kY, uR, -2.9, 8.0, 2.4, 4.5, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(kX, kY, c204.accent, 5))
  parts.push(cg204Halo(kX + 10, kY - 10, 'O′ (0, 3) — ON the line', 11, c204.accent, 'start', '700'))
  // the line through the new origin
  parts.push(cg204Line(kX - 3 * uR, kY - 2.25 * uR, kX + 5.5 * uR, kY + 4.125 * uR, c204.emerald, 2.8))
  parts.push(cg204Badge(520, 206, '0', c204.emerald))
  parts.push(cg204Halo(544, 210, 'no constant term', 10.5, c204.ink, 'start', '700'))
  parts.push(cg204Txt(566, 388, 'the same line now passes THROUGH its origin: constant 0', 10.5, c204.ink, 'middle'))
  // footnote
  parts.push(cg204Txt(380, 422, 'the uses map: shift the frame until the equation confesses — the constant-kill is the line-specialist’s move, and the conic chapters will run the same play on circles and parabolas', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 434, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the line 2x − 5y + 3 = 0 in both frames for    */
/* exercise L3-1: witness (1, 1) = (−1, −2); u = 40, O = (140, 340)    */
/* ------------------------------------------------------------------ */
const cg204S1 = (): string => {
  const parts: string[] = []
  const OX = 140, OY = 340, u = 40
  const nX = OX + 2 * u, nY = OY - 3 * u // O′ (220, 220)
  parts.push(cg204Txt(380, 18, 'SOLVED ON THE FIGURE — 2x − 5y + 3 = 0 ABOUT O, 2X − 5Y − 8 = 0 ABOUT O′(2, 3)', 13, c204.ink, 'middle', '700'))
  parts.push(cg204Axes(OX, OY, u, -2.2, 9.2, 1.6, 5.6, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 8, 9], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // the line: from (−1.5, 0) to (7.5, 3.6)
  parts.push(cg204Line(OX - 1.5 * u, OY, OX + 7.5 * u, OY - 3.6 * u, c204.emerald, 3))
  parts.push(cg204Halo(356, 186, '2x − 5y + 3 = 0', 11.5, c204.emerald, 'start', '700'))
  parts.push(cg204Halo(300, 128, '2X − 5Y − 8 = 0 — the same line', 11.5, c204.accent, 'start', '700'))
  // new frame + relocated constant
  parts.push(cg204Axes(nX, nY, u, -3.2, 8.2, 2.6, 4.4, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(nX, nY, c204.accent, 4.5))
  parts.push(cg204Halo(nX - 10, nY + 20, 'O′ (2, 3)', 11.5, c204.accent, 'end', '700'))
  parts.push(cg204Halo(nX + 14, nY + 40, 'ah + bk + c = 2·2 − 5·3 + 3 = −8', 10.5, c204.ink, 'start', '700'))
  // witness (1, 1) = (−1, −2)
  const wx = OX + 1 * u, wy = OY - 1 * u
  parts.push(cg204Dot(wx, wy, c204.amber, 5.5))
  parts.push(cg204Halo(wx + 12, wy + 20, 'witness (1, 1) = (−1, −2): 0 = 0 both frames', 10.5, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Txt(380, 434, 'one line, two names; the witness (1, 1) re-addressed to (−1, −2) satisfies the old left side 2·1 − 5·1 + 3 = 0 and the new 2(−1) − 5(−2) − 8 = 0', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 450, 'coefficients 2, −5 untouched; constant re-addressed to −8; slope −a/b = 2/5 in both frames', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 462, 'The line 2x − 5y + 3 = 0 re-addressed to 2X − 5Y − 8 = 0 about (2, 3), with the witness point satisfying both equations', 'Solid blue old axes and dashed violet new axes through O′(2, 3), one emerald line labelled with both equations, the amber witness at (1, 1) equal to (−1, −2) annotated with its zero left side in both frames, and notes stating the relocated constant minus 8 and the unchanged slope.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the constant-kill candidates (0, 3) and        */
/* (4, 0) both on L, for exercise L4-1; u = 42, O = (150, 320)         */
/* ------------------------------------------------------------------ */
const cg204S2 = (): string => {
  const parts: string[] = []
  const OX = 150, OY = 320, u = 42
  parts.push(cg204Txt(380, 18, 'SOLVED ON THE FIGURE — (0, 3) AND (4, 0) BOTH LIE ON L, AND EITHER PROMOTION GIVES 3X + 4Y = 0', 13, c204.ink, 'middle', '700'))
  parts.push(cg204Axes(OX, OY, u, -2.2, 11.2, 2.6, 5.4, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // the line
  parts.push(cg204Line(OX - 1.5 * u, OY - 4.125 * u, OX + 7 * u, OY + 2.25 * u, c204.emerald, 3))
  parts.push(cg204Halo(90, 138, 'L:  3x + 4y − 12 = 0', 11.5, c204.emerald, 'start', '700'))
  // candidate 1: (0, 3) with dashed frame
  const c1x = OX, c1y = OY - 3 * u
  parts.push(cg204Axes(c1x, c1y, u, -2.6, 9.6, 2.0, 3.4, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(c1x, c1y, c204.accent, 5))
  parts.push(cg204Halo(c1x + 12, c1y - 10, 'origin (0, 3): 0 + 12 − 12 = 0', 11, c204.accent, 'start', '700'))
  parts.push(cg204Halo(262, 152, '3X + 4Y = 0 — through (0, 3)', 11.5, c204.accent, 'start', '700'))
  parts.push(cg204Badge(192, 108, '0', c204.emerald))
  // candidate 2: (4, 0) — its X-axis lies along the old x-axis
  const c2x = OX + 4 * u, c2y = OY
  parts.push(cg204Line(c2x, c2y - 2.2 * u, c2x, c2y + 2.2 * u, c204.light, 1.8, '6 5'))
  parts.push(cg204Dot(c2x, c2y, c204.amber, 5.5))
  parts.push(cg204Halo(c2x + 12, c2y + 22, 'origin (4, 0): 12 − 12 = 0 — its new X-axis IS the old x-axis', 10.5, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Txt(380, 434, 'both candidates satisfy 3x + 4y − 12 = 0, so both promotions give ah + bk + c = 0 and the constant-free form 3X + 4Y = 0 in their own frames', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 450, 'the equation is unique; the frame is not — any point of L serves, and the intercept reading is traded away for the zero constant', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 462, 'The constant-kill witnesses: the origins (0, 3) and (4, 0) both on the line L, each yielding the constant-free equation 3X + 4Y = 0', 'Solid blue old axes with the emerald spine line, dashed violet new axes through (0, 3) on the line annotated with its zero left side and a badge marked 0, a light dashed vertical through (4, 0) also on the line annotated as the alternative origin, and notes on uniqueness and the cost in intercepts.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the distance of (−1, 1) from L priced in       */
/* both frames at 11/5 = 2.2, for exercise L5-2; u = 44, O = (170, 320)*/
/* ------------------------------------------------------------------ */
const cg204S3 = (): string => {
  const parts: string[] = []
  const OX = 170, OY = 320, u = 44
  const nX = OX + 2 * u, nY = OY - 3 * u // O′ (258, 188)
  const fX = OX + 0.32 * u, fY = OY - 2.76 * u // foot (184.1, 198.6)
  parts.push(cg204Txt(380, 18, 'SOLVED ON THE FIGURE — ONE DROP FROM Q(−1, 1) TO L, PRICED 11/5 = 2.2 IN BOTH FRAMES', 13, c204.ink, 'middle', '700'))
  parts.push(cg204Axes(OX, OY, u, -3.2, 9.2, 1.8, 5.2, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [-3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // the line
  parts.push(cg204Line(OX - 2.5 * u, OY - 4.875 * u, OX + 7.5 * u, OY + 2.625 * u, c204.emerald, 3))
  parts.push(cg204Halo(66, 96, 'L:  3x + 4y − 12 = 0', 11.5, c204.emerald, 'start', '700'))
  // new frame
  parts.push(cg204Axes(nX, nY, u, -4.2, 7.8, 2.6, 3.6, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(nX, nY, c204.accent, 4.5))
  parts.push(cg204Halo(nX + 12, nY - 10, 'O′ (2, 3)', 11.5, c204.accent, 'start', '700'))
  // Q and its one drop to the foot
  const qx = OX - 1 * u, qy = OY - 1 * u
  parts.push(cg204Line(qx, qy, fX, fY, c204.amber, 2.8))
  parts.push(cg204Dot(fX, fY, c204.ink, 4))
  parts.push(cg204RA(fX, fY, 0.8, 0.6, -0.6, 0.8, 8))
  parts.push(cg204Dot(qx, qy, c204.amber, 5.5))
  parts.push(cg204Halo(qx - 10, qy + 22, 'Q (−1, 1) = (−3, −2) new', 11, c204.ink, 'end', '700'))
  parts.push(cg204Halo(96, 236, 'd = 11/5 = 2.2', 11.5, c204.amber, 'middle', '700'))
  parts.push(cg204Halo(fX + 10, fY + 18, 'foot (0.32, 2.76) old = (−1.68, −0.24) new', 10.5, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Txt(380, 434, 'old frame: |3·(−1) + 4·1 − 12|/5 = 11/5 = 2.2; new frame: |3·(−3) + 4·(−2) + 6|/5 = 11/5 = 2.2 — the census keeping score', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 450, 'the witness did not move and the line did not move, so the distance could not — while Q’s origin distances √2 and √13 differ lawfully', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 462, 'The distance of Q from the line L computed as 11/5 = 2.2 in both frames, with the shared perpendicular foot marked', 'Solid old axes and dashed violet new axes through O′(2, 3), the emerald line, the amber point Q at (−1, 1) equal to (−3, −2), one amber perpendicular drop to the foot on the line with a right angle, the label 11/5 equals 2.2, and notes giving both computations.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the witness triangle A(1, 1), B(4, 2), C(3, 5) */
/* in both frames, centroid and area, for exercise L6-2;               */
/* u = 44, O = (200, 330)                                              */
/* ------------------------------------------------------------------ */
const cg204S4 = (): string => {
  const parts: string[] = []
  const OX = 200, OY = 330, u = 44
  const nX = OX + 2 * u, nY = OY - 3 * u // O′ (288, 198)
  parts.push(cg204Txt(380, 18, 'SOLVED ON THE FIGURE — THE WITNESS TRIANGLE IN BOTH FRAMES: AREA 5 EITHER WAY', 13, c204.ink, 'middle', '700'))
  parts.push(cg204Axes(OX, OY, u, -2.4, 8.2, 1.6, 5.6, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [-2, -1, 1, 2, 3, 4, 5, 6, 7, 8], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // new frame
  parts.push(cg204Axes(nX, nY, u, -3.6, 7.4, 2.6, 3.6, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(nX, nY, c204.accent, 4.5))
  parts.push(cg204Halo(nX - 10, nY + 20, 'O′ (2, 3)', 11.5, c204.accent, 'end', '700'))
  // the triangle (one triangle, two address sets)
  const ax = OX + 1 * u, ay = OY - 1 * u // A (244, 286)
  const bx = OX + 4 * u, by = OY - 2 * u // B (376, 242)
  const cx = OX + 3 * u, cy = OY - 5 * u // C (332, 110)
  parts.push(cg204Poly([[ax, ay], [bx, by], [cx, cy]], c204.panel, 0.5, c204.emerald, 2.4))
  parts.push(cg204Dot(ax, ay, c204.amber, 5))
  parts.push(cg204Dot(bx, by, c204.amber, 5))
  parts.push(cg204Dot(cx, cy, c204.amber, 5))
  parts.push(cg204Halo(ax - 8, ay + 18, 'A (1, 1) = (−1, −2)', 11, c204.ink, 'end', '700'))
  parts.push(cg204Halo(bx + 12, by + 4, 'B (4, 2) = (2, −1)', 11, c204.ink, 'start', '700'))
  parts.push(cg204Halo(cx + 12, cy - 4, 'C (3, 5) = (1, 2)', 11, c204.ink, 'start', '700'))
  // centroid
  const gx = OX + (8 / 3) * u, gy = OY - (8 / 3) * u
  parts.push(cg204Dot(gx, gy, c204.warning, 4.5))
  parts.push(cg204Halo(gx + 34, gy - 6, 'G (8/3, 8/3) = (2/3, −1/3)', 10.5, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Txt(380, 452, 're-addressed vertices (−1, −2), (2, −1), (1, 2); the centroid re-addresses with them: (8/3, 8/3) → (2/3, −1/3) — averages commute with translations', 10.5, c204.ink, 'middle'))
  parts.push(cg204Txt(380, 468, 'shoelace census: half of |−3 + 16 − 3| = 5 about O, and half of |3 + 8 − 1| = 5 about O′ — the area invariant closing the chapter’s triangle', 10.5, c204.ink, 'middle'))
  return cg204Svg(760, 480, 'The witness triangle in both frames: vertices carrying old and new addresses, centroid re-addressed, area 5 in each frame', 'Solid blue old axes and dashed violet new axes through O′(2, 3), one tinted triangle with amber vertices labelled with both address pairs, the centroid marked and annotated with both readings, and notes on the re-addressed vertices and the equal shoelace areas.', parts)
}

/* -- APPEND FIGURE BUILDERS ABOVE THIS LINE -- */

export const lessonCg204: Lesson = {
  id: 'cg-shifting-the-axes-to-the-origin',
  number: '2.4',
  title: 'Shifting the Axes: Transformation to Origin',
  concepts: ['translation of axes', 'transformation to new origin', 'old and new coordinates', 'the shifted equation', 'invariants under translation', 'choosing the new origin'],
  objectives: [
    'Perform the translation of axes to a new origin (h, k) as a formal transformation: run both substitution arrows of Equation (2.18) on the pinned witnesses (5, 7) → (3, 4) and (−1, 1) → (−3, −2), and reverse them exactly',
    'Derive the shifted equation of any curve by substituting the round trip x = X + h, y = Y + k, proving the relocation law for a line: coefficients invariant, constant re-addressed to ah + bk + c, with L as the worked witness',
    'Operate the constant-kill choice: place the new origin on the line so ah + bk + c = 0, verify (0, 3) and (4, 0) both reduce L to 3X + 4Y = 0, and own the honesty that the choice is not unique',
    'Audit the invariants under translation — degree, slopes, distances between points, angles between lines, areas — and separate them from the frame-bound quantities: constants, intercepts and origin distances, with the distance cross-check 6/5 = 1.2000000 certified in both frames',
    'Read equations in the moved frame: the new-frame intercepts (−2, 0) and (0, −1.5) of 3X + 4Y + 6 = 0, the through-the-origin reading of a constant-killed line, and the discipline of converting every answer back to the frame the question asked about',
    'Choose the new origin deliberately for the job at hand — passing a line through the new origin, simplifying a reading, preparing the standard-position habit the conic chapters will industrialise — and hand the rigid-frame program to the rotation of lesson 2.5',
  ],
  prerequisites: ['cg-line-slope-and-the-forms-of-its-equation', 'cg-cartesian-coordinates'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the machine promoted to a method                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Chapter 1 ended by teaching the frame to move. In Cartesian Coordinates — the closing lesson of the previous chapter — the shift of origin appeared as a piece of bookkeeping: move the origin to O′(h, k), carry both axes parallel to themselves, and every point trades its old address (x, y) for a new one, with distances, slopes and areas provably indifferent to the move. This lesson promotes that machine into a METHOD, and the promotion is the whole point. A shift is worth performing when it makes an EQUATION simpler: we move the frame to where the equation is happiest, read the geometry in the moved frame — intercepts, distances, slopes, all in the new currency — and convert back the moment an old-frame answer is demanded. The spine line L: 3x + 4y − 12 = 0, born in Slope and the Forms of a Line’s Equation and distance-trained in Angles, Distances and Concurrency, serves as the working witness through every section: shifted to the new origin (2, 3) it reads 3X + 4Y + 6 = 0, and every one of those numbers was pinned by the chapter engine before a word of this prose existed. The frame is the same frame; the method is new: move first, understand second, translate back third.',
    },
    {
      kind: 'para',
      text: 'One warning before the machinery starts, because it is the misconception this lesson exists to kill. A translation of axes does not MOVE anything. No point slides, no line travels, no figure is carried anywhere — the plane and everything on it stand exactly where they stood. What moves is the READING APPARATUS: the origin and the two axes, picked up and set down elsewhere, parallel to themselves. The consequence is precise and worth stating at the door: every quantity that belongs to the geometry — distances between points, slopes of lines, angles between lines, areas of regions, the degree of an equation — survives the move unchanged, while every quantity that belongs to the description — coordinates, constant terms, intercepts, distances measured from the origin — is re-addressed. The whole lesson is one long exercise in keeping those two ledgers separate, and the spine line will audit both: same line, same slope −3/4, same distances, and yet a new equation 3X + 4Y + 6 = 0 with a new constant 6 where the old one read −12.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE TRANSLATION MACHINE — the formal transformation           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Translation Machine' },
    {
      kind: 'para',
      text: 'Install the machine in its formal dress first. To translate the axes to a new origin, choose any point O′ of the plane — its old address will be called (h, k) — and perform three acts: the origin O is retired and O′ promoted in its place; both axes are carried parallel to themselves, the x-direction and the y-direction each keeping their old positive sense; and the unit is left untouched, because a change of scale would be a change of ruler, and this is a lesson about moving, not resizing. Every point of the plane now carries two addresses at once: the old pair (x, y) read from O along the old axes, and the new pair (X, Y) read from O′ along the new axes. The two pairs are not independent — they are two names of one and the same point — and the whole machine is the exact dictionary between the names. The derivation below builds that dictionary at the drops, on the shared foot of the perpendicular, and the engine’s witnesses run it forward and back with no residue.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Translation of axes to a new origin',
      text: 'A translation of axes to a new origin O′(h, k) is said to be the transformation that retires the origin O, promotes the point of old address (h, k) to be the new origin, carries both axes parallel to themselves with the unit and the positive directions unchanged, and re-addresses every point P: the point that carried (x, y) about O carries (X, Y) about O′, where X and Y are the signed distances of P from the new axes read along them. Thus $X = x - h$ and $Y = y - k$ forward, and $x = X + h$ and $y = Y + k$ backward — Equation (2.18) states the law in both directions. The transformation changes the description and cannot touch the geometry: no point moves, no distance changes, no angle turns.',
    },
    {
      kind: 'equation',
      latex: '\\text{translation to } O\'(h, k): \\quad X = x - h, \\;\\; Y = y - k \\qquad \\Longleftrightarrow \\qquad x = X + h, \\;\\; y = Y + k \\tag{2.18}',
      note: 'The translation substitution in both directions. Forward (old to new): subtract the new origin’s coordinates. Backward (new to old): add them again. The pinned witnesses (5, 7) ↔ (3, 4) and (−1, 1) ↔ (−3, −2) under (h, k) = (2, 3) run both arrows with no residue, and Equation (2.19) will spend the backward arrow on whole equations.',
    },
    {
      kind: 'derivation',
      title: 'The substitution law, derived at the drops',
      statement: 'Claim: when the origin moves to O′(h, k) with both axes carried parallel to themselves, the point with old address (x, y) carries the new address X = x − h, Y = y − k — and the round trip x = X + h, y = Y + k returns every point exactly.',
      steps: [
        {
          label: 'Both frames read along the same lines',
          formula: 'OM = x, \\qquad O\'M = X, \\qquad OO\' = h \\quad \\text{along one shared axis}',
          explanation: 'Drop the perpendicular from P to the x-direction: because the new x-axis is parallel to the old one, the foot M serves both frames — the old and new abscissas are two signed readings along parallel (indeed collinear, for the x-pair) axes from two different zeros. Three signed lengths therefore sit on one line: OM from O, O′M from O′, and the gap OO′ = h between the zeros.',
        },
        {
          label: 'Subtract the zeros',
          formula: 'X = OM - OO\' = x - h, \\qquad Y = y - k',
          explanation: 'With both zeros on the same line and the same unit throughout, the new reading is the old reading minus the distance between the zeros: the abscissa loses h, the ordinate loses k. Nothing is measured twice, no angle is consulted — the subtraction IS the re-addressing, which is why the machine is safe to run blind.',
        },
        {
          label: 'Reverse the move',
          formula: 'x = X + h, \\qquad y = Y + k',
          explanation: 'Solving the two equations for the old entries reverses the shift exactly: add back what was subtracted. A machine that undoes itself with no residue can be spent without fear, and this backward arrow is the one that does the real work ahead — it is how whole equations will be carried from the old frame into the new.',
        },
        {
          label: 'The engine’s witnesses',
          formula: '(5, 7) \\to (3, 4), \\qquad (-1, 1) \\to (-3, -2), \\qquad (3, 4) \\to (5, 7)',
          explanation: 'The pinned re-addressings run forward and back: (5, 7) reads (3, 4) about O′(2, 3), and (−1, 1) reads (−3, −2); the round trip returns both. The origins are no exception: the old origin (0, 0) wears the new badge (−2, −3), and the new origin wears the old address (2, 3) — the two zeros re-address each other, and nothing else in the plane is privileged.',
        },
      ],
      result: 'Translation of axes is exact bookkeeping: X = x − h, Y = y − k forward, x = X + h, y = Y + k backward — Equation (2.18), engine-pinned on (5, 7) → (3, 4) and (−1, 1) → (−3, −2), with the origins re-addressing each other as (−2, −3) and (0, 0).',
    },
    {
      kind: 'para',
      text: 'Figure F1 draws the two frames on one plane, and the picture is worth a slow look because half the errors of this topic are picture errors. The old frame is solid, its axes wearing the lowercase letters x and y; the new frame is dashed, its axes wearing the capitals X and Y; the two x-axes are PARALLEL — indeed the new one is the old line y = 3 in old-frame language — and the two y-axes are parallel the same way. The amber arrow marks the move itself: two units right, three units up, the pair (h, k) = (2, 3) doing its work. Notice what the picture already knows: the new origin O′ sits at the old address (2, 3), the old origin O would sit at the new address (−2, −3), and the new X-axis cuts the old y-axis exactly three units above O — the frame’s seams have moved even though nothing else has.',
    },
    {
      kind: 'figure',
      caption: 'The two frames, true to scale at 44 pixels per unit: the solid blue old axes X′OX-style about O with their lowercase letters, and the dashed violet new axes about O′(2, 3) with their capitals, each carrying its own tick scale. The amber arrow marks the move: +2 right, +3 up, the axes carried parallel with the unit untouched. Nothing in the plane has moved; the reading apparatus has. Every point now holds two addresses at once, and the rest of the lesson is the dictionary between them.',
      svg: cg204F1(
        'The two frames: the old solid axes about O labelled x and y, and the new dashed axes through O′(2, 3) labelled X and Y, with the move arrow between the origins',
        'A coordinate plane with a solid blue pair of axes through the origin O, tick-numbered in both directions, and a dashed violet pair of parallel axes through the point O′ at old address (2, 3), separately tick-numbered and labelled X and Y. An amber dashed arrow runs from O to O′ annotated plus two right, plus three up. Notes below state that both axes are carried parallel with the unit unchanged and that every point now carries two addresses.',
      ),
    },
    {
      kind: 'para',
      text: 'Figure F2 runs the machine on the two pinned witnesses, one in each sign climate, and the subtraction arrows carry the whole argument. In panel A the point P(5, 7) sits comfortably in the old first quadrant: its old drops read x = 5 and y = 7 along the solid axes; its new drops read X = 3 and Y = 4 along the dashed ones; and the amber arrows on the new axes show the subtraction being done — 5 minus 2 is 3, 7 minus 3 is 4. In panel B the witness crosses signs: Q(−1, 1) sits LEFT of the old y-axis and ABOVE the old x-axis, and after the move it finds itself BELOW the new X-axis (Y = 1 − 3 = −2) and LEFT of the new Y-axis (X = −1 − 2 = −3). The arrows now point in the negative directions of the new frame, which is exactly how the signs are born: no new rule, the same subtraction, and the geometry of the situation decides the signs without being asked.',
    },
    {
      kind: 'figure',
      caption: 'The re-address panel, true to scale at 30 pixels per unit in each half. Panel A: P(5, 7) with solid-frame drops reading x = 5, y = 7 and dashed-frame drops reading X = 3, Y = 4, the amber subtraction arrows running along the new axes from O′ to each foot. Panel B: Q(−1, 1), whose subtraction crosses zero — X = −1 − 2 = −3 and Y = 1 − 3 = −2 — so the arrows run the negative ways and the point lands below the new X-axis and left of the new Y-axis. The dictionary is the same in both panels; only the signs of the answers differ, and the signs were never a rule to memorize.',
      svg: cg204F2(
        'The re-address panel: P(5, 7) re-addressed to (3, 4) and Q(−1, 1) re-addressed to (−3, −2) about the new origin (2, 3), each with old drops, new drops and amber subtraction arrows',
        'Two side-by-side panels, each showing solid blue old axes and dashed violet new axes through O′. In panel A the point P at old address (5, 7) shows dashed drops to both old axes labelled x equals 5 and y equals 7, drops to the new axes, and amber arrows annotated X equals 5 minus 2 equals 3 and Y equals 7 minus 3 equals 4. In panel B the point Q at (−1, 1) shows the subtraction crossing into negative new coordinates, X equals minus 3 and Y equals minus 2, with arrows running the negative directions. Notes below state the subtraction law and that the signs arrive free with it.',
      ),
    },
    {
      kind: 'table',
      caption: 'The old/new address table — the dictionary of Equation (2.18) in rows. Every row is one point wearing two names, and the middle column is the entire computation: subtract h = 2 from the first entry, k = 3 from the second. Read the two origin rows together: the new origin is the only point whose new address is (0, 0), and the old origin pays for the move by wearing (−2, −3) — the shift’s receipt, signed in coordinates.',
      head: ['point', 'old address (x, y)', 'the subtraction', 'new address (X, Y)', 'where it sits in the new frame'],
      rows: [
        ['P', '(5, 7)', '(5 − 2, 7 − 3)', '(3, 4)', 'quadrant I of the new frame, 3 along and 4 up'],
        ['Q', '(−1, 1)', '(−1 − 2, 1 − 3)', '(−3, −2)', 'quadrant III of the new frame, below and left of O′'],
        ['the old origin O', '(0, 0)', '(0 − 2, 0 − 3)', '(−2, −3)', 'below and left of the new origin, by the move itself'],
        ['the new origin O′', '(2, 3)', '(2 − 2, 3 − 3)', '(0, 0)', 'the new frame’s own zero — the whole point of the move'],
        ['R (ours)', '(4, 2)', '(4 − 2, 2 − 3)', '(2, −1)', 'just below the new X-axis'],
        ['S (ours)', '(−2, 5)', '(−2 − 2, 5 − 3)', '(−4, 2)', 'left of the new Y-axis and above the new X-axis'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Translation re-addresses; it does not move — and that is its power',
      text: 'Keep the two verbs apart for life. To TRANSLATE A POINT (the chapter 1 slide machine) is to move a point: (2, 3) + (4, −2) = (6, 1) put the point somewhere new. To TRANSLATE THE AXES is to move the frame and leave the points alone: the same plane, fresh numbers. The test is instant — after an axis translation the distance between any two points is unchanged, while after a point translation the point has genuinely gone somewhere. Everything powerful in this lesson comes from the second verb: because the points cannot feel the move, we may move the frame as often as we like, wherever it helps, and no geometric truth can be injured by the moving. The frame is a reading instrument, and an instrument may be repositioned freely so long as the readings are labelled with the instrument’s position — which is exactly what the pair (h, k) does.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE EQUATION UNDER TRANSLATION                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Equation Under Translation' },
    {
      kind: 'para',
      text: 'Points were the rehearsal; equations are the performance. An equation is a statement about points — ax + by + c = 0 says of each of its points that its coordinates satisfy a certain relation — and since a translation re-addresses every point without moving it, the honest way to discover what an equation says about the NEW frame is mechanical: take the old equation, and wherever an old coordinate appears, write it in the new frame’s currency using the round trip x = X + h, y = Y + k from Equation (2.18). That substitution is the entire method. No geometry is being guessed, no diagram consulted — the backward arrow of the translation machine rewrites the description, and what survives the rewrite is what the equation really says. The spine line goes first and goes slowly, every line of the arithmetic on show, because this one computation is the template for every shifted equation the conic chapters will ever run.',
    },
    {
      kind: 'derivation',
      title: 'The shifted equation, derived by substitution',
      statement: 'Claim: under the translation to O′(2, 3), the line L: 3x + 4y − 12 = 0 reads 3X + 4Y + 6 = 0 — coefficients unchanged, constant re-addressed to ah + bk + c = 6 — and in general ax + by + c = 0 becomes aX + bY + (ah + bk + c) = 0.',
      steps: [
        {
          label: 'Substitute the round trip',
          formula: 'x = X + 2, \\qquad y = Y + 3',
          explanation: 'Every point of L carries old coordinates satisfying 3x + 4y − 12 = 0, and the backward arrow of Equation (2.18) rewrites those old coordinates as X + 2 and Y + 3. Substituting is pure renaming: the set of points is untouched, only the letters change.',
        },
        {
          label: 'Expand and collect the families',
          formula: '3(X + 2) + 4(Y + 3) - 12 \\;=\\; 3X + 6 + 4Y + 12 - 12',
          explanation: 'Distribute: the X-family collects as 3X, the Y-family as 4Y, and the constant column sums 6 + 12 − 12. The coefficients 3 and 4 pass through untouched — a translation multiplies nothing, so it can never scale a coefficient; this is the first appearance of the invariance the whole lesson turns on.',
        },
        {
          label: 'Read the relocated constant',
          formula: '3X + 4Y + 6 = 0, \\qquad ah + bk + c = 3 \\cdot 2 + 4 \\cdot 3 - 12 = 6',
          explanation: 'The constant column is exactly the old left side evaluated at the new origin: L(2, 3) = 6 + 12 − 12 = 6. The engine pinned it before the prose existed, and Figure F3 wears it as its badge. The old constant −12 has not vanished; it has been re-addressed, like every other frame-bound number.',
        },
        {
          label: 'Check on the witness point',
          formula: '(5, 7) \\to (3, 4): \\quad 3 \\cdot 3 + 4 \\cdot 4 + 6 = 31 \\;=\\; 3 \\cdot 5 + 4 \\cdot 7 - 12',
          explanation: 'The witness satisfies both equations with the SAME value 31: the old left side at (5, 7) reads 15 + 28 − 12 = 31 and the new left side at (3, 4) reads 9 + 16 + 6 = 31. An equation’s left side is itself a function of the POINT, and the point has not moved — so the value must transfer across the frames, moved only by the constant column. This 31 = 31 check is the cheapest audit any shifted equation can run.',
        },
        {
          label: 'The general line',
          formula: 'ax + by + c = 0 \\;\\longrightarrow\\; aX + bY + (ah + bk + c) = 0',
          explanation: 'The same substitution in general dress: a(X + h) + b(Y + k) + c = aX + bY + (ah + bk + c). Coefficients invariant, constant re-addressed to L(h, k) — the old left side at the new origin, the single number that decides whether the new origin sits on the line.',
        },
      ],
      result: 'Under the shift to (2, 3), L reads 3X + 4Y + 6 = 0; in general aX + bY + (ah + bk + c) = 0 — Equation (2.19) — with the coefficients a, b invariant and the constant re-addressed to the old left side at the new origin.',
    },
    {
      kind: 'equation',
      latex: 'ax + by + c = 0 \\quad \\longrightarrow \\quad aX + bY + (ah + bk + c) = 0 \\tag{2.19}',
      note: 'The shifted equation of a line. The coefficients a and b are invariants of the translation; the constant term is re-addressed to ah + bk + c — the old left side evaluated at the new origin. Witness: 3x + 4y − 12 = 0 about O′(2, 3) becomes 3X + 4Y + 6 = 0, with 3·2 + 4·3 − 12 = 6; the slope −a/b = −3/4 survives untouched, being a ratio of invariants.',
    },
    {
      kind: 'para',
      text: 'Figure F3 shows the punchline as a picture: ONE emerald line drawn once, wearing two names. About the solid old frame it reads 3x + 4y − 12 = 0; about the dashed new frame it reads 3X + 4Y + 6 = 0; and the amber badge near O′ carries the relocated constant 6, computed as 3·2 + 4·3 − 12. Look at what did not happen: the line did not tilt (the coefficients are intact, so the slope is intact), the line did not move (no point moved), and nothing was redrawn. What happened is bookkeeping — the constant, which measures how far the line sits from the ORIGIN, had to change because the origin changed. The old constant −12 priced the line’s avoidance of O; the new constant 6 prices its avoidance of O′, from the other side, and both prices are honest simultaneously because they are prices of different questions.',
    },
    {
      kind: 'figure',
      caption: 'The line in both frames, true to scale at 36 pixels per unit: one emerald line, drawn once, labelled 3x + 4y − 12 = 0 about the solid old frame and 3X + 4Y + 6 = 0 about the dashed new frame through O′(2, 3). The old intercepts (4, 0) and (0, 3) are dotted; the amber ring badge carries the relocated constant 6 = ah + bk + c = 3·2 + 4·3 − 12. The coefficients survive, the slope survives, the line survives — only the constant moved, because the constant is a distance-price from an origin that itself moved.',
      svg: cg204F3(
        'The line in both frames: one emerald line labelled 3x + 4y − 12 = 0 about the old axes and 3X + 4Y + 6 = 0 about the new dashed axes, with the constant-6 badge at O′',
        'A coordinate plane with solid blue old axes, dashed violet new axes through O′(2, 3), and a single emerald line cutting the old axes at (4, 0) and (0, 3). The line carries both names, an amber badge marked 6 sits near the new origin annotated ah plus bk plus c equals 6, and notes below state that coefficients survive while constants are re-addressed.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The relocation theorem for a line',
      text: 'A line ax + by + c = 0 is said to be carried by the translation to O′(h, k) into the equation aX + bY + (ah + bk + c) = 0 — the same set of points, re-addressed. Thus $a$ and $b$ are invariants of the translation: no shift of origin can change a line’s coefficients, hence never its slope $-a/b$. The constant term is re-addressed to $ah + bk + c$, the value of the old left side at the new origin; and for every point of the plane the left side’s VALUE transfers — $ax + by + c$ at $(x, y)$ equals $aX + bY + (ah + bk + c)$ at the same point’s new address, the 31 = 31 audit of the derivation run in general. The pinned witness: L about O′(2, 3) reads 3X + 4Y + 6 = 0.',
    },
    {
      kind: 'para',
      text: 'The value-transfer deserves its own sentence of praise, because it is the working tool the exercises will spend most. Since X = x − h and Y = y − k, the new left side at a point is aX + bY + (ah + bk + c) = a(x − h) + b(y − k) + ah + bk + c = ax + by + c — an identity, algebra closing to zero cancel pair by pair. So the left side of a line’s equation is a frame-independent NUMBER attached to each point of the plane; the frames disagree only about how that number is ASSEMBLED from coordinates. This is why a point can be tested for membership of a line in either frame, whichever assembly is cheaper, and why the sign of the left side — the side-of-the-line census of lesson 2.2 — is also frame-independent: the same point lies on the same side of the same line, whatever the axes say. Translation changes the arithmetic of everything; it changes the truth of nothing.',
    },

    /* -------------------------------------------------------------- */
    /* 3. CHOOSING THE NEW ORIGIN — the constant-kill                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Choosing the New Origin' },
    {
      kind: 'para',
      text: 'So far the shift has been performed for us, at the engine’s chosen (2, 3). Now the method earns its keep, because the choice of new origin is OURS. The relocated constant ah + bk + c is a function of the destination: move the origin elsewhere and the constant moves with it — indeed the new constant is precisely the old left side L(h, k) evaluated at the point promoted, so choosing an origin is choosing a value of L. The cleverest choice is the one that makes the constant vanish: pick the new origin ON the line itself. Then ah + bk + c = 0 and the shifted equation collapses to aX + bY = 0 — a line through the new origin, the simplest object in the algebra of lines, carrying no constant term at all. One dial, one turn, and the equation confesses its shape.',
    },
    {
      kind: 'equation',
      latex: 'ah + bk + c = 0 \\quad \\Longleftrightarrow \\quad \\text{the new origin lies on } ax + by + c = 0 \\quad \\Longrightarrow \\quad aX + bY = 0 \\tag{2.20}',
      note: 'The constant-kill condition. The shifted constant ah + bk + c vanishes exactly when the promoted point (h, k) satisfies the old equation — when the new origin is a point OF the line. Witnesses on L: (0, 3) gives 0 + 12 − 12 = 0 and (4, 0) gives 12 + 0 − 12 = 0, and each promotion turns L into 3X + 4Y = 0.',
    },
    {
      kind: 'para',
      text: 'Run the witnesses. Promote (0, 3): it lies on L because 3·0 + 4·3 − 12 = 12 − 12 = 0, so with h = 0, k = 3 the relocated constant is 0 + 12 − 12 = 0 and the shifted equation is 3X + 4Y = 0 — the line now passes through its own new origin. Promote (4, 0): it lies on L because 12 + 0 − 12 = 0, and the shifted equation is again 3X + 4Y = 0, though now the phrase X, Y refers to a different dashed frame, one whose X-axis lies along the old x-axis. Both promotions are drawn in Figure F4: the chosen origin (0, 3) with its full dashed frame, and the alternative (4, 0) marked with its vertical seam. The geometry behind the trick is visible in the picture: a line through the origin is a line whose constant is zero — always was, in every frame — so to make a given line constant-free, put an origin on it.',
    },
    {
      kind: 'figure',
      caption: 'The constant-kill choice, true to scale at 46 pixels per unit: the new origin promoted to (0, 3) — a point of L itself — with the dashed new axes through it and the equation reading 3X + 4Y = 0, badge c′ = 0. The alternative (4, 0), also on the line, is marked: its promotion kills the constant equally, and its new X-axis would lie along the old x-axis. Any point of L may be promoted; every one of them leaves the same constant-free form 3X + 4Y = 0, because a line through the new origin is exactly what a zero constant means.',
      svg: cg204F4(
        'The constant-kill choice: the new origin placed on the line at (0, 3) with dashed new axes through it and the reduced equation 3X + 4Y = 0; the alternative origin (4, 0) also on the line',
        'Solid blue old axes with the emerald line 3x plus 4y minus 12 equals 0 cutting them at (4, 0) and (0, 3). Dashed violet new axes run through (0, 3), which is labelled as lying on the line, and the same line is annotated 3X plus 4Y equals 0 through the new origin with a badge marked 0. A light dashed vertical marks the alternative origin (4, 0), and notes below state that any point of the line may be promoted and that the constant dies for all of them.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The choice is not unique — claim the equation, never a unique origin',
      text: 'Two honesty flags, priced here once. First: the constant-kill choice is NOT unique — every point of L kills the constant, and L has infinitely many points, so (0, 3) and (4, 0) are witnesses, not the answer. An exam response that says the origin must be (0, 3) is wrong; the correct claim is the weaker, stronger one: the new origin may be ANY point of the line, and for every choice the shifted equation takes the same coefficient-and-zero form 3X + 4Y = 0. Second: do not confuse the frames — after promoting (4, 0), the symbol X means something different than after promoting (0, 3), even though the printed equation looks identical. The equation 3X + 4Y = 0 is unique; the frame it is written in is not. And note what the trick costs: a line through the new origin has BOTH intercepts equal to zero, so the intercept reading is deliberately destroyed by the constant-kill — you cannot make every number simple at once, and choosing which reading to simplify is the art.',
    },
    {
      kind: 'para',
      text: 'What is unique, by contrast, is the slope. Whatever origin is promoted — (0, 3), (4, 0), or any other point of L — the shifted equation keeps the coefficients 3 and 4, so the slope stays −3/4 in every frame the translation can build. This is worth stating as the section’s balance: a translation of axes has exactly one dial, the constant term; it cannot turn the coefficients, hence cannot turn the line’s direction, hence cannot change which lines are parallel or perpendicular. If a problem demands a changed direction, translation is the wrong tool — that job belongs to rotation, and the next lesson owns it. The division of labor between the two frame-moves is thus already visible: translation moves WHERE the origin sits and rescales nothing but the constants; rotation moves WHICH WAY the axes point and leaves the origin alone. Together they will form the complete rigid-frame toolkit, and this lesson supplies the half that moves the origin.',
    },

    /* -------------------------------------------------------------- */
    /* 4. WHAT DOES NOT MOVE — THE INVARIANTS                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'What Does Not Move: the Invariants' },
    {
      kind: 'para',
      text: 'The relocation theorem named the one thing that moves; now the census names everything that does not. A translation of axes is a rigid move of the reading apparatus, and rigidity has consequences the algebra cannot dodge: the DEGREE of an equation survives (a line stays a line — no substitution can breed X² or XY terms out of aX + bY); the SLOPE of every line survives (a ratio of invariant coefficients, −3/4 for L in both frames); the DISTANCE between any two fixed points survives (the shift cancels inside every coordinate difference, the cancellation Cartesian Coordinates proved once and this lesson inherits); the ANGLE between two lines survives (slopes unchanged, so every tan-of-angle formula reads the same in both frames, and perpendicular partners stay perpendicular); and the AREA of any region survives (the shoelace cross-terms cancel around the cycle, witness to come). What does not survive is exactly the frame-bound list: constant terms, intercepts, distances measured from the origin, the origin’s own address. Equation (2.21) states the census in one line, and the rest of the section certifies its most exam-livable rows on the spine line.',
    },
    {
      kind: 'equation',
      latex: '\\text{under } x = X + h, \\; y = Y + k: \\quad \\text{degree, slopes, distances, angles, areas — INVARIANT} \\quad \\bullet \\quad \\text{constants, intercepts, origin distances — re-addressed} \\tag{2.21}',
      note: 'The invariants census of a translation, in one line. The left list is the geometry — nothing on it can be changed by moving the frame. The right list is the description — everything on it is measured FROM the frame, so it moves when the frame moves. The licence this grants: run any computation in whichever frame makes the arithmetic kindest, then convert the answer home with Equation (2.18).',
    },
    {
      kind: 'derivation',
      title: 'The distance cross-check, computed in both frames',
      statement: 'Claim: the distance from the new origin to the shifted line is the same measurement as the distance from the old-frame point (h, k) to L — witness: d((2, 3), L) = 6/5 = 1.2000000 = d((0, 0), 3X + 4Y + 6 = 0).',
      steps: [
        {
          label: 'The old-frame computation',
          formula: 'd((2, 3),\\; 3x + 4y - 12 = 0) = \\frac{|3 \\cdot 2 + 4 \\cdot 3 - 12|}{\\sqrt{3^{2} + 4^{2}}} = \\frac{6}{5}',
          explanation: 'The point-to-line distance machine of Angles, Distances and Concurrency, run about O: the numerator is the left side at the point — 6 + 12 − 12 = 6 — and the denominator is the 3-4-5 norm 5. The engine pins the landing: 6/5 = 1.2000000.',
        },
        {
          label: 'The new-frame computation',
          formula: 'd((0, 0),\\; 3X + 4Y + 6 = 0) = \\frac{|3 \\cdot 0 + 4 \\cdot 0 + 6|}{\\sqrt{3^{2} + 4^{2}}} = \\frac{6}{5}',
          explanation: 'The same machine, run about O′ on the shifted equation: the new origin carries the new address (0, 0), so the numerator is the relocated constant 6 alone. The denominator is unchanged — the coefficients are invariants — and the landing is 6/5 = 1.2000000, digit for digit.',
        },
        {
          label: 'Why they must agree',
          formula: '\\text{the point } (2, 3) \\text{ of the old frame IS the point } (0, 0) \\text{ of the new frame}',
          explanation: 'There is only ONE perpendicular drop being measured — from the promoted point to the line — and the two frames merely write it in two currencies. The little 3-4-5 triangle standing on that drop is the same triangle in both languages; only its labels moved. A disagreement here would not be a paradox, it would be an arithmetic blunder.',
        },
        {
          label: 'The contrast that teaches',
          formula: 'd(O,\\; L) = \\frac{12}{5} = 2.4 \\qquad \\text{but} \\qquad d(O\',\\; L) = \\frac{6}{5} = 1.2',
          explanation: 'The distance from THE ORIGIN to L is frame-bound: it fell from 2.4 to 1.2 when the origin moved, because the point being measured FROM changed. Distances between fixed points are invariants; distances involving the origin are not — and the constant term of a line’s equation is the algebraic shadow of exactly this distinction, which is why constants move while slopes do not.',
        },
      ],
      result: 'd((2, 3), L) = d(O′, 3X + 4Y + 6 = 0) = 6/5 = 1.2000000 — one perpendicular drop, two currencies; distances between fixed points are invariant, distances from the origin are frame-bound.',
    },
    {
      kind: 'equation',
      latex: 'd \\;=\\; \\frac{\\,\\left|aX_{0} + bY_{0} + (ah + bk + c)\\right|\\,}{\\sqrt{a^{2} + b^{2}}} \\tag{2.22}',
      note: 'The point-to-line distance machine of Angles, Distances and Concurrency, run in the shifted frame: the numerator assembles from new coordinates and the relocated constant, and the denominator is untouched by the translation. Witness: the new origin (0, 0) gives |6|/5 = 6/5 = 1.2000000 — the same drop the old frame priced as |3·2 + 4·3 − 12|/5.',
    },
    {
      kind: 'para',
      text: 'Figure F5 draws the single drop and prices it twice. The amber segment runs from O′ to its foot F on L — the foot sits at the old address (1.28, 2.04) and the new address (−0.72, −0.96), both computed from the λ-machinery of lesson 2.2 — and the red right angle at F certifies that the drop is perpendicular to the line in BOTH frames at once, because the line is one line and the drop is one segment. The old frame reads the numerator as |3·2 + 4·3 − 12| = 6; the new frame reads it as |3·0 + 4·0 + 6| = 6; the denominator 5 is common property. The badge says what matters: 6/5 either way, 1.2000000 to seven decimals, an engine-pinned constant of the whole operation. And the third footnote is the warning shot: d(O, L) = 2.4 and d(O′, L) = 1.2 are DIFFERENT numbers, lawfully — they measure from different points, and no invariance was ever promised for that.',
    },
    {
      kind: 'figure',
      caption: 'The distance invariance, true to scale at 50 pixels per unit: one amber perpendicular drop from O′(2, 3) to its foot F(1.28, 2.04) on L, right angle marked, priced in both frames at 6/5 = 1.2000000 — the old frame reading the numerator as 3·2 + 4·3 − 12 and the new frame as 3·0 + 4·0 + 6, the denominator 5 shared because the coefficients are invariants. The contrast footnote does the teaching: d(O, L) = 2.4 but d(O′, L) = 1.2, lawfully different, because a distance involving the origin moves with the origin.',
      svg: cg204F5(
        'The distance invariance: the perpendicular drop from O′(2, 3) to L measured as 6/5 = 1.2 in both the old and the new frame, with the foot and right angle marked',
        'Solid blue old axes and dashed violet new axes through O′, with the emerald line 3x plus 4y minus 12 equals 0. An amber perpendicular segment runs from O′ to the foot on the line, marked with a red right angle and labelled d equals 6 over 5 equals 1.2000000, and a badge repeats 6/5. Notes below give both computations and the contrast between distances from the two origins.',
      ),
    },
    {
      kind: 'para',
      text: 'Intercepts deserve their own reading, because they are the frame-bound quantity students most often assume is invariant. An intercept is where a curve meets AN AXIS — and the axes have moved. The shifted equation 3X + 4Y + 6 = 0 is read against the new axes exactly as lesson 2.1 taught: put Y = 0 and 3X + 6 = 0 gives X = −2, so the new X-intercept is (−2, 0); put X = 0 and 4Y + 6 = 0 gives Y = −1.5, so the new Y-intercept is (0, −1.5). Figure F6 draws both readings with amber dots and the reading arrows along the new axes. Now the beautiful cross-check: the point (−2, 0) NEW is the point (0, 3) OLD — the new X-axis is the old line y = 3, which cuts L precisely at L’s old y-intercept. Meanwhile the old x-intercept (4, 0) re-addresses to (2, −3) in the new frame — still on the line, since 3·2 + 4·(−3) + 6 = 0 — but on no new axis, and therefore the name intercept does not attach to it anymore. Same points, same line; the intercept LIST has been rebuilt around a moved frame, exactly as Equation (2.21) promised.',
    },
    {
      kind: 'figure',
      caption: 'The intercept re-read, true to scale at 46 pixels per unit with the new frame emphasised: 3X + 4Y + 6 = 0 cuts the new X-axis at (−2, 0) and the new Y-axis at (0, −1.5), amber dots with reading arrows X = −2 and Y = −1.5 running along the new axes from O′. The old x-intercept (4, 0) is drawn grey: re-addressed it reads (2, −3), on the line but on no new axis — intercepts belong to the frame, not to the line. The new X-intercept is the old y-intercept, because the new X-axis is the old line y = 3.',
      svg: cg204F6(
        'The intercept re-read: the shifted equation 3X + 4Y + 6 = 0 cutting the new axes at (−2, 0) and (0, −1.5), with the old x-intercept shown re-addressed but no longer an intercept',
        'A coordinate plane with modest solid old axes and bold dashed violet new axes through O′(2, 3). The emerald line cuts the new X-axis at the amber point labelled (−2, 0) and the new Y-axis at (0, −1.5), each with an amber reading arrow from O′. A grey dot marks the old intercept (4, 0) annotated as reading (2, −3) in the new frame. Notes below state the intercept rule and identify the new X-intercept with the old y-intercept.',
      ),
    },
    {
      kind: 'figure',
      caption: 'The invariants panel, true to scale at 46 pixels per unit: the slope triangle built on L from the old point (4, 0) — run 4 along the old x-axis, rise −3 down to (8, −3), hypotenuse the line itself, right angle marked at (8, 0). Because the new axes are parallel to the old ones, the same run is ΔX = 4 and the same rise is ΔY = −3: one triangle, two frames, one slope −3/4. The slope is a ratio of invariants, which is why no translation can tilt a line, and why perpendicularity m₁m₂ = −1 survives every shift unchecked.',
      svg: cg204F7(
        'The invariants panel: one slope triangle with run 4 and rise −3 serving both frames, giving slope −3/4 in each',
        'Solid old axes and dashed violet new axes through O′(2, 3), with the emerald line and a tinted slope triangle from (4, 0) along to (8, 0) and down to (8, −3). The legs are labelled run Δx equals 4 equals ΔX and rise Δy equals −3 equals ΔY, and a caption states the slope is minus three quarters in both frames. Notes below explain that parallel axes share the triangle and that perpendicularity survives.',
      ),
    },
    {
      kind: 'table',
      caption: 'The invariant / not-invariant census — the balance sheet of a translation, every row engine-computed on this lesson’s witnesses. Read the verdict column as the licence: INVARIANT rows may be computed in either frame at the reader’s pleasure; RE-ADDRESSED rows must be recomputed after every move, and quoted only with their frame named.',
      head: ['quantity', 'under the translation to (2, 3)', 'witness on the spine line', 'verdict'],
      rows: [
        ['degree of an equation', 'no substitution can raise or lower it', 'L is degree 1 before and after — no cross-terms born', 'INVARIANT'],
        ['slope of a line', 'a ratio of invariant coefficients', '−3/4 about O and −3/4 about O′(2, 3)', 'INVARIANT'],
        ['distance between two fixed points', 'the shift cancels inside every difference', 'd((5, 7), (−1, 1)) = sqrt(72) = 8.4852814 in both frames', 'INVARIANT'],
        ['angle between two lines', 'slopes unchanged, so the angle formula reads the same', 'perpendicular partners stay perpendicular after any shift', 'INVARIANT'],
        ['area of a region', 'shoelace cross-terms cancel around the cycle', 'the witness triangle A(1, 1), B(4, 2), C(3, 5): area 5 in both frames', 'INVARIANT'],
        ['constant term of an equation', 'c is re-addressed to ah + bk + c', '−12 becomes 6 for L about (2, 3)', 'RE-ADDRESSED'],
        ['intercepts of a line', 'read against axes that have themselves moved', '(4, 0), (0, 3) become (−2, 0), (0, −1.5)', 'RE-ADDRESSED'],
        ['distance from the origin', 'the origin is no longer the same point', 'd(O, L) = 2.4 about O; d(O′, L) = 1.2 about O′', 'RE-ADDRESSED'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The census is a licence to compute wherever the arithmetic is kindest',
      text: 'Why certify invariants at all? Because every INVARIANT row is a standing permission: a distance, a slope, an angle, an area may be computed in ANY translated frame and the answer will be the answer. The working habit this licenses runs in three moves — shift to the frame where the numbers are smallest (often the constant-kill origin, sometimes a point whose coordinates make the left side vanish), do the computation there, and convert the result home with x = X + h, y = Y + k. The RE-ADDRESSED rows are the audit trail: any quantity from that list must be quoted with its frame attached, because 2.4 and 1.2 are both honest distances from L and neither is the other. The deepest sentence of the section is the old one inherited from Cartesian Coordinates: a frame change can touch the description of everything and the truth of nothing — and the census is that sentence made checkable, row by row, on numbers the engine verified before this lesson existed.',
    },

    /* -------------------------------------------------------------- */
    /* 5. WHY SHIFT — THE USES                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why Shift: the Uses' },
    {
      kind: 'para',
      text: 'The machine works; the method is knowing when to run it. A shift of origin buys exactly one kind of simplicity at a time — it re-addresses the frame-bound column of the census — so the art is choosing the destination that simplifies the reading the problem actually needs. The classic uses, all on show in this lesson: kill the constant of a line by promoting a point of the line, so the equation reads aX + bY = 0 and every aX + bY term is pure signed area from the new origin; re-centre a reading by promoting a special point of a figure, so that point becomes (0, 0) and every distance from it sheds a subtraction; shrink arithmetic by promoting the point a problem keeps measuring from, because a distance FROM THE PROMOTED POINT is computed with the relocated constant doing the work the old coordinates did. Beyond the line, the same play repeats at scale: a circle off-centre confesses its centre when the origin arrives there, a parabola off-vertex becomes the parent curve Y = X² when the origin lands on its vertex — the standard-position habit that the conic chapters will industrialise, named here and deliberately not taught, because those curves own their own lessons. Figure F8 shows the line-specialist’s version in one before/after frame.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Name the goal: decide which frame-bound reading should become simple — a constant to kill, a point to re-centre, a measurement to shrink — because a translation simplifies exactly the description column of the census, one choice at a time.',
        'Choose the new origin to serve the goal: promote a point OF the line to kill its constant (ah + bk + c = 0, Equation (2.20)); promote a special point of the figure to make it read (0, 0); promote wherever the promised arithmetic is kindest.',
        'Carry the equations across by substituting the round trip x = X + h, y = Y + k and collecting the families — coefficients invariant, constants re-addressed to ah + bk + c (Equation (2.19)).',
        'Read the geometry in the new frame: intercepts against the new axes, slopes from the untouched coefficients, distances from the new origin — every frame-bound answer quoted with its frame attached (Equation (2.21)).',
        'Convert every answer home: a new-frame point (X, Y) is the old-frame point (X + h, Y + k) — the round trip of Equation (2.18) closing the loop in the direction the question asked.',
        'Audit on one witness: re-run a single point through both frames and confirm the left side’s value transfers (the 31 = 31 habit) — the cheapest insurance in the chapter.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The uses map, true to scale at 32 pixels per unit per panel. BEFORE: about O the line reads 3x + 4y − 12 = 0 — a constant term −12, the origin sitting 12/5 = 2.4 away from the line (amber drop, right angle marked). AFTER: the origin promoted to (0, 3), a point of the line itself, and the same emerald line reads 3X + 4Y = 0 — through the new origin, no constant, badge 0. The old frame is demoted to grey in the after-panel: it still exists, but the reading now belongs to the frame that makes the equation confess.',
      svg: cg204F8(
        'The uses map: before, the line 3x + 4y − 12 = 0 avoids the origin O at distance 2.4; after promoting the origin to (0, 3) on the line, the same line reads 3X + 4Y = 0 with no constant',
        'Two side-by-side panels sharing one emerald line. The left panel shows solid blue old axes, the line missing the origin, and the amber perpendicular drop labelled d equals 2.4. The right panel shows the old axes faded to grey, dashed violet new axes through O′ at (0, 3) which lies on the line, and the same line annotated 3X plus 4Y equals 0 through the new origin with a badge marked 0. A note below states the uses map: shift the frame until the equation confesses.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the line and the point, re-read in the shifted frame',
      steps: [
        'Name the shift: origin to O′(2, 3); the round trip is x = X + 2, y = Y + 3 (Equation (2.18)).',
        'Carry the line: 3(X + 2) + 4(Y + 3) − 12 = 3X + 4Y + 6 = 0 — coefficients intact, constant re-addressed to 3·2 + 4·3 − 12 = 6 (Equation (2.19)).',
        'Carry the point: (5, 7) reads (3, 4) about O′ — the pinned witness, X = 5 − 2 = 3 and Y = 7 − 3 = 4.',
        'Read the distance in the new frame: |3·3 + 4·4 + 6|/5 = 31/5 = 6.2; the old frame reads |3·5 + 4·7 − 12|/5 = 31/5 = 6.2 — one value, two assemblies, the value-transfer of the relocation theorem at work.',
        'Convert home: the distance 31/5 needs no conversion — it is a number attached to the point, frame-independent by the census; the point itself returns as (3 + 2, 4 + 3) = (5, 7), closing the round trip with no residue.',
      ],
      answer: 'About O′(2, 3): L reads 3X + 4Y + 6 = 0, the point (5, 7) reads (3, 4), and the point-to-line distance is 31/5 = 6.2 in both frames — the same value assembled two ways.',
    },
    {
      kind: 'para',
      text: 'Illustration 1 is the whole method in five moves, and it is worth noticing which parts were cheap. The line was carried by one substitution; the point by one subtraction; the distance by two small absolute values — and the answer did not need converting at all, because distance is an invariant and the census said so in advance. The only place care was spent was the constant column, the single dial a translation owns. Every exercise below runs the same five moves on different witnesses; the reader who owns Illustration 1 owns them all.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the exam shape of this lesson                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape of this lesson' },
    {
      kind: 'para',
      text: 'No board paper asks for the philosophy of frames; it asks five costumes, and every costume is one of this lesson’s moves in exam clothes. The first is re-addressing recall: a point and a shift in, a new address out — with the origins themselves as the favourite twist, because (0, 0) → (−2, −3) catches the careless. The second is the shifted equation: substitute the round trip, collect the families, quote the relocated constant — the trap is shifting the coefficients too, which no translation can do. The third is the constant-kill: find an origin on the line, or recognize one offered — with the non-uniqueness honesty priced, since any point of the line works. The fourth is the invariants census: which quantities survive, which are re-addressed — slope −3/4 versus intercepts (−2, 0) and (0, −1.5), distance 6/5 = 1.2000000 from the new origin either way versus origin distances 2.4 and 1.2. The fifth is the reverse read: given the new equation, recover the old one by substituting the forward arrow. The Illustrations below run the costumes at full length, and the fifteen exercises drill all five at six levels.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — a second line under the same shift: 2x − 5y + 3 = 0',
      steps: [
        'Carry the line: a = 2, b = −5, c = 3, so the relocated constant is ah + bk + c = 2·2 − 5·3 + 3 = 4 − 15 + 3 = −8: the shifted equation is 2X − 5Y − 8 = 0.',
        'Watch the sign discipline: b = −5 multiplies k = 3 to give −15 — the relocation law handles negative coefficients with no new rule, and the expansion 2(X + 2) − 5(Y + 3) + 3 confirms it term by term.',
        'Test an on-line witness: the old point (1, 1) lies on 2x − 5y + 3 = 0 (2 − 5 + 3 = 0) and re-addresses to (−1, −2); the new left side there is 2(−1) − 5(−2) − 8 = −2 + 10 − 8 = 0 — the 0 = 0 audit.',
        'Test an off-line witness for the value-transfer: the old (5, 7) → new (3, 4); old left side 2·5 − 5·7 + 3 = −22; new left side 2·3 − 5·4 − 8 = −22 — equal, as the relocation theorem promised.',
        'Read the slope: −a/b = −2/(−5) = 2/5 in both frames — the coefficient invariance doing its quiet work.',
      ],
      answer: '2x − 5y + 3 = 0 reads 2X − 5Y − 8 = 0 about (2, 3); witnesses (−1, −2) with 0 = 0 and (3, 4) with −22 = −22; slope 2/5 in both frames.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the constant-kill on a fresh line: 5x − 12y + 13 = 0',
      steps: [
        'Find a point on the line: try h = 7 — then 5·7 + 13 = 48 remains, and 48/12 = 4, so k = 4: the point (7, 4) satisfies 5·7 − 12·4 + 13 = 35 − 48 + 13 = 0.',
        'Promote it: the relocated constant is ah + bk + c = 5·7 − 12·4 + 13 = 0 by construction — the 5-12-13 triple appearing as arithmetic rather than accident.',
        'Write the shifted equation: 5X − 12Y = 0 — the line through the new origin, slope 5/12 in both frames, no constant anywhere.',
        'Check the round trip: the new-frame point (12, 5) satisfies 60 − 60 = 0 and is the old point (19, 9); the old line there reads 95 − 108 + 13 = 0 — both assemblies agree.',
        'Hence the recipe: to constant-kill any line, solve ah + bk + c = 0 for ONE convenient point — any point of the line serves, and the exam accepts the simplest.',
      ],
      answer: '(7, 4) lies on 5x − 12y + 13 = 0; promoting it gives 5X − 12Y = 0; the new-frame (12, 5) is the old (19, 9) and satisfies both equations.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the intercept bookkeeping, old list against new',
      steps: [
        'Read the old intercepts of L: (4, 0) and (0, 3), from 3x = 12 and 4y = 12 — the lesson 2.1 readings, unchanged.',
        'Re-address the old pair: (4, 0) → (4 − 2, 0 − 3) = (2, −3) and (0, 3) → (−2, 0) — subtract the origin pair (2, 3) from each.',
        'Read the new intercepts directly from 3X + 4Y + 6 = 0: put Y = 0 → X = −2, and put X = 0 → Y = −1.5: the list (−2, 0), (0, −1.5).',
        'Compare the lists: the re-addressed old y-intercept (−2, 0) IS the new X-intercept — the new X-axis is the old line y = 3, meeting L where it always did; but the re-addressed old x-intercept (2, −3) is no intercept at all, and the new Y-intercept (0, −1.5) — the old point (2, 1.5) — was nobody’s old intercept.',
        'Hence the law: intercept lists are rebuilt, never preserved — an intercept is a meeting with AN AXIS, and the axes are new.',
      ],
      answer: 'Re-addressed old intercepts: (2, −3), (−2, 0); new intercepts: (−2, 0), (0, −1.5) — the lists share exactly one point, and the share is the moved axis meeting the line where it always met it.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 — perpendicularity carried across the shift',
      steps: [
        'Name the pair: l₁: x + 2y − 3 = 0 with slope −1/2, and l₂: 2x − y + 1 = 0 with slope 2 — product (−1/2)·2 = −1, perpendicular about O.',
        'Carry both under the shift to (2, 3): l₁ gains constant 1·2 + 2·3 − 3 = 5, reading X + 2Y + 5 = 0; l₂ gains 2·2 − 1·3 + 1 = 2, reading 2X − Y + 2 = 0.',
        'Recompute the slopes: −1/2 and 2 again — the coefficients never moved, so the slopes never moved.',
        'Recompute the product: (−1/2)·2 = −1 — perpendicular about O′, with no new work and no new rule.',
        'Hence the census row: angles are invariants, and perpendicularity is the cheapest angle — a translation cannot make perpendicular lines lean apart, however far the origin travels.',
      ],
      answer: 'X + 2Y + 5 = 0 and 2X − Y + 2 = 0, slopes −1/2 and 2: the pair is perpendicular in both frames, the product −1 computed from identical coefficients.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — chained shifts collapse to one',
      steps: [
        'Run the first shift: origin to (2, 3); a point of new address (X, Y) has old address (X + 2, Y + 3).',
        'Run a second shift inside the first: the new frame’s own origin moves to (1, −1) in NEW coordinates; call the twice-new address (X′, Y′), so X = X′ + 1 and Y = Y′ − 1.',
        'Compose the substitutions: x = X + 2 = (X′ + 1) + 2 = X′ + 3 and y = Y + 3 = (Y′ − 1) + 3 = Y′ + 2 — the two shifts collapse to ONE shift with (h, k) = (3, 2).',
        'Carry the line through both: 3X + 4Y + 6 = 0 becomes 3(X′ + 1) + 4(Y′ − 1) + 6 = 3X′ + 4Y′ + 5 = 0 — the constant re-relocated by the second shift’s 3·1 + 4·(−1) = −1.',
        'Hence the group law: shifts compose by adding the pairs, (2, 3) + (1, −1) = (3, 2), and any chain of translations is a single translation — the machinery never tangles.',
      ],
      answer: 'Two shifts compose to one: (2, 3) then (1, −1) is the single shift (3, 2); the line reads 3X′ + 4Y′ + 5 = 0 in the twice-shifted frame.',
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the full dossier of the point (5, 7) across the shift',
      steps: [
        'Carry the address: (5, 7) reads (3, 4) about O′(2, 3) — the pinned subtraction, quadrant I in both frames.',
        'Old origin distance: OP = the square root of 5² + 7² = the square root of 74 ≈ 8.6023253 — Pythagoras at the old drop foot.',
        'New origin distance: O′P = the square root of 3² + 4² = 5 exactly — the 3-4-5 triple landing at the new frame’s own Pythagoras.',
        'Compare honestly: 8.6023253 and 5 are DIFFERENT numbers measuring from DIFFERENT points — the origin is frame-bound, and no invariance was ever promised for origin distances.',
        'Close the round trip: (3 + 2, 4 + 3) = (5, 7) — the dossier’s every entry converts home with no residue.',
      ],
      answer: '(5, 7) reads (3, 4); OP = sqrt(74) ≈ 8.6023253 about O, O′P = 5 about O′ — different origins, lawfully different distances; the round trip closes.',
    },
    {
      kind: 'example',
      title: 'Illustration 8 — a shift chosen to re-centre a reading: promote (5, 7) itself',
      steps: [
        'Name the choice: promote the point (5, 7) — the shift pair is (h, k) = (5, 7), and the round trip is x = X + 5, y = Y + 7.',
        'The promoted point reads (0, 0) by construction — re-centring is the whole point of choosing it.',
        'Carry the spine line: the relocated constant is L(5, 7) = 3·5 + 4·7 − 12 = 15 + 28 − 12 = 31, so L reads 3X + 4Y + 31 = 0 about the new origin.',
        'Read the distance for free: d(new origin, 3X + 4Y + 31 = 0) = 31/5 = 6.2 — the relocated constant delivering the distance with no new machinery, and matching Illustration 1’s value-transfer audit digit for digit.',
        'Hence the habit: any measurement FROM a point P becomes constant-reading arithmetic by promoting P — the shift as a re-centring tool.',
      ],
      answer: 'About (5, 7): the point reads (0, 0) and L reads 3X + 4Y + 31 = 0 — the constant 31 = L(5, 7) handing over the distance 31/5 = 6.2 immediately.',
    },
    {
      kind: 'example',
      title: 'Illustration 9 — midpoints commute with the shift',
      steps: [
        'Take the pinned pair: (5, 7) and (−1, 1), whose old-frame midpoint is ((5 − 1)/2, (7 + 1)/2) = (2, 4).',
        'Re-address the midpoint: (2, 4) → (0, 1) — subtract the origin pair once.',
        'Run the new frame directly: the re-addressed points are (3, 4) and (−3, −2), whose midpoint is ((3 − 3)/2, (4 − 2)/2) = (0, 1).',
        'Compare: (0, 1) = (0, 1) — the midpoint of the re-addressed pair IS the re-addressed midpoint, averages commuting with translations.',
        'Hence the census footnote: midpoints are half-sums, and a translation passes through sums unchanged apart from the expected shift — the signature of purely linear bookkeeping, inherited from Cartesian Coordinates.',
      ],
      answer: 'The midpoint (2, 4) old = (0, 1) new, computed both ways — midpoints commute with the shift, the expected re-addressing and nothing more.',
    },
    {
      kind: 'example',
      title: 'Illustration 10 — the shifted line in slope-intercept dress',
      steps: [
        'Take the shifted equation: 3X + 4Y + 6 = 0, the spine line in the frame with origin (2, 3).',
        'Solve for Y: 4Y = −3X − 6, so Y = −(3/4)X − 1.5 — the slope-intercept costume, lesson 2.1’s form, now in new-frame letters.',
        'Read the slope: −3/4 — identical to the old-frame reading, the coefficient invariance stated as a slope.',
        'Read the intercept: −1.5, the new Y-intercept — the frame-bound entry, different from the old y-intercept 3 because the Y-axis has moved.',
        'Hence the unity: every form of a line’s equation survives the shift with only its constant column re-addressed — the forms belong to the geometry, the constants to the frame.',
      ],
      answer: 'Y = −(3/4)X − 1.5: slope −3/4 (invariant), Y-intercept −1.5 (re-addressed) — the slope-intercept reading of 3X + 4Y + 6 = 0.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The five costumes, with the pinned numbers',
      text: '(1) Re-addressing recall: (5, 7) → (3, 4) and (−1, 1) → (−3, −2) under (2, 3), with the origins trading badges (0, 0) → (−2, −3) and (2, 3) → (0, 0); the trap is ADDING the origin’s coordinates instead of subtracting. (2) The shifted equation: substitute the round trip and collect — 3x + 4y − 12 = 0 → 3X + 4Y + 6 = 0, constant ah + bk + c = 3·2 + 4·3 − 12 = 6; the trap is shifting the coefficients too, which no translation can do. (3) The constant-kill: any point of the line works — (0, 3) gives 0 + 12 − 12 = 0 and (4, 0) gives 12 − 12 = 0, both yielding 3X + 4Y = 0; the traps are claiming a UNIQUE origin and expecting the slope to change (it cannot — translation has one dial). (4) The invariants census: slope −3/4 intact, distances between fixed points intact (witness sqrt(72) = 8.4852814), perpendicularity and areas intact; the frame-bound list — constants (−12 → 6), intercepts ((4, 0), (0, 3) → (−2, 0), (0, −1.5)), origin distances (2.4 → 1.2) — must carry its frame label. (5) The reverse read: an equation offered as 2X + 3Y − 12 = 0 about (2, 3) came from 2(x − 2) + 3(y − 3) − 12 = 0, that is 2x + 3y − 25 = 0 — substitute, expand, collect. Before trusting any answer, run the 31 = 31 value-transfer audit on one witness point.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [4, 3, 1, 0, 2] — PINNED, exact 43102)                */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'With the origin shifted to O′(2, 3), the point whose old address is (5, 7) carries which new address?',
          options: [
            '(8, 10) — the shift adds the new origin’s coordinates to the old address',
            '(7, 4) — only the abscissa is re-addressed; the ordinate keeps its old value',
            '(4, 3) — the pair is re-addressed and then written in swapped order',
            '(5, 7) — a translation of axes moves the points, so every address survives',
            '(3, 4) — X = 5 − 2 = 3 and Y = 7 − 3 = 4, the subtraction law of Equation (2.18)',
          ],
          answer: 4,
          explain: 'Run the subtraction law, not an instinct about adding: the new address is read FROM the new origin, so each new coordinate is the old one minus the coordinate of O′ — X = 5 − 2 = 3, Y = 7 − 3 = 4, option (e). Option (a) runs the machine backwards: adding (h, k) is the round trip that returns OLD addresses, not new ones. Option (b) re-addresses only half the pair — the shift moves the origin along BOTH axes, so both entries pay. Option (c) adds an illegal swap: the order of a pair is never touched by a translation. Option (d) is the misconception the lesson opened with — a translation of axes moves the FRAME, not the points, so the addresses are exactly what changes. The pinned witnesses (5, 7) → (3, 4) and (−1, 1) → (−3, −2) run this law all lesson long.',
        },
        {
          q: 'Under the translation of the origin to (2, 3), the line L: 3x + 4y − 12 = 0 becomes which equation in the new frame?',
          options: [
            '3X + 4Y − 12 = 0 — the constant term survives a translation untouched',
            '3X + 4Y = 0 — the line must pass through the new origin after any shift',
            '3X + 4Y + 18 = 0 — the constant column collects as 6 + 12 with nothing to subtract',
            '3X + 4Y + 6 = 0 — substituting x = X + 2, y = Y + 3 gives 3X + 6 + 4Y + 12 − 12 = 0',
            'X + Y + 2 = 0 — the coefficients are divided through by the size of the shift',
          ],
          answer: 3,
          explain: 'Substitute and collect — that is the whole method: x = X + 2 and y = Y + 3 turn 3x + 4y − 12 into 3(X + 2) + 4(Y + 3) − 12 = 3X + 6 + 4Y + 12 − 12 = 3X + 4Y + 6 — option (d), engine-pinned. Option (a) forgets that the constant is frame-bound: −12 priced the line’s distance from O, and O has been retired. Option (b) confuses this lesson’s arbitrary shift with the constant-kill choice: the origin (2, 3) is NOT on L (3·2 + 4·3 − 12 = 6 ≠ 0), so the shifted line does not pass through O′ and the constant is 6, not 0. Option (c) miscollects: 6 + 12 − 12 = 6, not 18. Option (e) invents a division that no translation performs — the coefficients are invariants, and the slope stays −3/4.',
        },
        {
          q: 'The constant term of the shifted equation — the value ah + bk + c when 3x + 4y − 12 = 0 is re-addressed to the new origin (2, 3) — equals',
          options: [
            '−12 — a constant term cannot change under a rigid move of the frame',
            '6 — ah + bk + c = 3·2 + 4·3 − 12 = 6 + 12 − 12',
            '0 — the new origin always lies on the line, so the constant must die',
            '12 — the shift pair (2, 3) contributes 12 and the old constant was −12',
            '−6 — the constant flips sign whenever the origin moves',
          ],
          answer: 1,
          explain: 'The relocated constant is the old left side evaluated at the promoted point: L(2, 3) = 3·2 + 4·3 − 12 = 6 + 12 − 12 = 6 — option (b), the engine’s pinned value and the badge on Figure F3. Option (a) overreaches the invariants census: constants are precisely the RE-ADDRESSED column, not the invariant one. Option (c) describes the constant-kill choice — the new origin ON the line, like (0, 3) or (4, 0) — but (2, 3) is off the line, with L(2, 3) = 6 ≠ 0. Option (d) drops the old constant from its own sum: the full computation is ah + bk + c = 6 + 12 + (−12), not 12 alone. Option (e) invents a sign-flip rule that exists nowhere in the algebra — expand 3(X + 2) + 4(Y + 3) − 12 and watch the honest 6 emerge.',
        },
        {
          q: 'Which choice of new origin kills the constant term of 3x + 4y − 12 = 0, leaving the constant-free equation 3X + 4Y = 0?',
          options: [
            '(0, 3) — it lies on the line: 3·0 + 4·3 − 12 = 0, so ah + bk + c = 0',
            '(2, 3) — this lesson’s shift; the constant must vanish by the relocation law',
            '(4, 3) — directly above the x-intercept, where the left side must vanish',
            '(0, 0) — the old origin, whose promotion changes nothing and kills everything',
            '(3, 4) — the re-addressed image of (5, 7), therefore a point of the line',
          ],
          answer: 0,
          explain: 'The constant dies exactly when the promoted point satisfies the old equation: ah + bk + c = L(h, k), and L(0, 3) = 0 + 12 − 12 = 0 — option (a), one of the two pinned witnesses, with (4, 0) the other. Option (b) is the working shift of this lesson, and L(2, 3) = 6 — the constant became 6, not 0; being the new origin does not put a point on the line. Option (c) misreads the geometry: (4, 3) does not lie on L (12 + 12 − 12 = 12 ≠ 0), and sitting above an intercept is irrelevant to the left side. Option (d) fails twice: promoting the old origin is the identity shift, and L(0, 0) = −12 anyway. Option (e) confuses re-addressing with membership: (3, 4) is where (5, 7) went, but the check is the left side there — 9 + 16 + 6 = 31 ≠ 0 — so it is not on the line. And the honesty flag: the choice is NOT unique — every point of L kills the constant.',
        },
        {
          q: 'A translation of axes to a new origin is performed, and the line L keeps its coefficients 3 and 4. Which statement about the two frames is TRUE?',
          options: [
            'the slope of L changes, because the axes it is measured against have moved',
            'every distance in the figure must be recomputed from scratch in the new frame',
            'the intercepts of L are invariant, because the line itself does not move',
            'the constant term of the shifted equation stays −12, since the equation describes the same line',
            'the slope of L is the same in both frames — −3/4 about O and −3/4 about O′(2, 3)',
          ],
          answer: 4,
          explain: 'Slope is the ratio −a/b of the coefficients, and the coefficients are invariants of any translation — so L leans at −3/4 about O and about O′ alike, option (e), the fact Figure F7 certifies with one slope triangle serving both frames. Option (a) is the classic fear, and the word that dissolves it is PARALLEL: the axes moved without turning, which is exactly why the ratio cannot change — turning axes is rotation’s job, next lesson. Option (b) overcounts the work: distances between fixed points are invariants (witness 6/5 = 1.2000000 priced in both frames), so nothing needs recomputing. Option (d) is the intercept trap: intercepts are meetings with AXES, and the axes are new — (4, 0), (0, 3) become (−2, 0), (0, −1.5). Option (c) is the constant trap: same line, yes — and a re-addressed constant, −12 → 6, because the constant prices the line’s distance from an origin that moved.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Subtract, Substitute, Simplify',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'The origin is shifted to O′(2, 3). Re-address the pinned witnesses (5, 7) and (−1, 1) in the new frame, and give the new badge the old origin O must wear.',
            solution: [
              'Recall the forward law: X = x − h, Y = y − k with (h, k) = (2, 3) — subtract the origin pair from every address (Equation (2.18)).',
              'Take (5, 7): X = 5 − 2 = 3 and Y = 7 − 3 = 4 — the new address is (3, 4), quadrant I of the new frame.',
              'Take (−1, 1): X = −1 − 2 = −3 and Y = 1 − 3 = −2 — the new address is (−3, −2), quadrant III of the new frame.',
              'Take the old origin itself: (0, 0) → (0 − 2, 0 − 3) = (−2, −3) — the frame’s receipt for the move.',
              'Check that the signs came free: no quadrant rule was consulted; the subtraction alone placed both witnesses.',
            ],
            answer: '(5, 7) → (3, 4); (−1, 1) → (−3, −2); the old origin wears (−2, −3) — all by the subtraction X = x − 2, Y = y − 3.',
          },
          {
            q: 'Working in the frame whose origin is O′(2, 3), you have computed two points as (3, 4) and (−3, −2). Convert both back to old addresses, and name the pinned pair you have just reconstructed.',
            solution: [
              'Recall the round trip: x = X + h, y = Y + k with (h, k) = (2, 3) — add the origin pair back (Equation (2.18)).',
              'Take (3, 4): x = 3 + 2 = 5 and y = 4 + 3 = 7 — the old address is (5, 7).',
              'Take (−3, −2): x = −3 + 2 = −1 and y = −2 + 3 = 1 — the old address is (−1, 1).',
              'Name the pair: these are exactly the lesson’s pinned witnesses, returned with no residue — the machine undoes itself.',
              'Audit: (3 + 2, 4 + 3) = (5, 7) and (−3 + 2, −2 + 3) = (−1, 1) — both round trips close exactly.',
            ],
            answer: '(3, 4) → (5, 7) and (−3, −2) → (−1, 1) — the pinned witness pair, recovered by the round trip x = X + 2, y = Y + 3.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Shift the origin to (2, 3) and find the new equation of the line x + y = 6.',
            solution: [
              'Substitute the round trip: x = X + 2 and y = Y + 3 into x + y = 6.',
              'Collect: (X + 2) + (Y + 3) = 6 becomes X + Y + 5 = 6, that is X + Y = 1.',
              'Cross-check by the relocation law: a = b = 1 and c = −6, so the new constant is ah + bk + c = 2 + 3 − 6 = −1 — the equation X + Y − 1 = 0, the same line in standard dress.',
              'Read the geometry: the new intercepts are (1, 0) and (0, 1) — the old points (3, 3) and (2, 4), both satisfying x + y = 6, both honest.',
              'Note what survived: the coefficient pair (1, 1), hence the slope −1 — a translation never tilts a line.',
            ],
            answer: 'X + Y = 1, equivalently X + Y − 1 = 0, with new intercepts (1, 0) and (0, 1) and slope −1 preserved.',
          },
          {
            q: 'The equation 3X + 4Y + 6 = 0 is the spine line L re-addressed to the origin (2, 3). Recover the old equation by substituting the forward arrow, and confirm the relocated constant by the formula ah + bk + c.',
            solution: [
              'Substitute the forward arrow: X = x − 2 and Y = y − 3 into the new equation.',
              'Expand and collect: 3(x − 2) + 4(y − 3) + 6 = 3x − 6 + 4y − 12 + 6 = 3x + 4y − 12 = 0 — the spine line, recovered.',
              'Confirm the constant: a = 3, b = 4, c = −12 with (h, k) = (2, 3) gives ah + bk + c = 6 + 12 − 12 = 6 — exactly the constant the new equation carries.',
              'Audit on the witness: the old (5, 7) satisfies 15 + 28 − 12 = 31, and its new address (3, 4) satisfies 9 + 16 + 6 = 31 — the value transfers, both equations describe one line.',
              'Hence the lesson: the round trip runs both ways with no residue — Equation (2.18) is a genuine dictionary, not a one-way street.',
            ],
            answer: 'The old equation is 3x + 4y − 12 = 0; the constant check ah + bk + c = 6 agrees, and the witness audit reads 31 = 31 in both frames.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Shift the origin to (2, 3) and find the new equation of 2x − 5y + 3 = 0. Verify your answer on the old point (1, 1), and state what happens to the slope.',
            solution: [
              'Compute the relocated constant: ah + bk + c = 2·2 + (−5)·3 + 3 = 4 − 15 + 3 = −8 (Equation (2.19)).',
              'Write the shifted equation: 2X − 5Y − 8 = 0 — coefficients 2 and −5 untouched, constant re-addressed to −8.',
              'Verify on the witness: the old (1, 1) satisfies 2·1 − 5·1 + 3 = 0 and re-addresses to (−1, −2); the new left side there is 2(−1) − 5(−2) − 8 = −2 + 10 − 8 = 0 — the 0 = 0 audit.',
              'Read the slope: −a/b = −2/(−5) = 2/5 before and after — the coefficient invariance at work, no recomputation needed.',
              'Figure S1 draws the one line wearing both names about the two frames.',
            ],
            answer: '2X − 5Y − 8 = 0 about (2, 3); the witness (1, 1) = (−1, −2) satisfies both sides with 0; the slope 2/5 survives untouched.',
            figures: [
              {
                caption: 'Solved on the figure: the line 2x − 5y + 3 = 0 about O and 2X − 5Y − 8 = 0 about O′(2, 3) — one emerald line, the relocated constant −8 annotated at the new origin, and the witness (1, 1) = (−1, −2) satisfying both equations with 0.',
                svg: cg204S1(),
              },
            ],
          },
          {
            q: 'The origin is moved to (1, −2). Find the shifted equation of x − 2y + 4 = 0 and verify it on a point of your own choosing.',
            solution: [
              'Compute the relocated constant: ah + bk + c = 1·1 + (−2)(−2) + 4 = 1 + 4 + 4 = 9.',
              'Write the shifted equation: X − 2Y + 9 = 0 — coefficients intact, constant grown from 4 to 9.',
              'Choose a witness: the old point (0, 2) lies on x − 2y + 4 = 0 (0 − 4 + 4 = 0) and re-addresses to (0 − 1, 2 + 2) = (−1, 4).',
              'Run the audit: the new left side at (−1, 4) is (−1) − 2·4 + 9 = −1 − 8 + 9 = 0 — the witness passes in both frames.',
              'Read the constant’s meaning: L(1, −2) = 9 prices the new origin’s distance from the line at 9/√5 ≈ 4.0249224 — the origin moved AWAY from the line, and the constant grew accordingly.',
            ],
            answer: 'X − 2Y + 9 = 0 about (1, −2); witness (0, 2) = (−1, 4) satisfies both with 0; the new constant 9 = L(1, −2) prices the origin’s distance 9/√5 ≈ 4.0249224 from the line.',
          },
          {
            q: 'In a frame whose origin is (2, 3), a line is found to read 2X + 3Y − 12 = 0. What was the line’s equation in the old frame? Verify by the relocated-constant formula.',
            solution: [
              'Substitute the forward arrow: X = x − 2 and Y = y − 3 into 2X + 3Y − 12 = 0.',
              'Expand and collect: 2(x − 2) + 3(y − 3) − 12 = 2x + 3y − 4 − 9 − 12 = 2x + 3y − 25 = 0 — the old equation.',
              'Verify by the formula: a = 2, b = 3, c = −25 with (h, k) = (2, 3) gives ah + bk + c = 4 + 9 − 25 = −12 — exactly the constant the new equation carries.',
              'Witness audit: the old (11, 1) satisfies 22 + 3 − 25 = 0 and re-addresses to (9, −2); the new left side there is 18 − 6 − 12 = 0 — both assemblies agree.',
              'Hence the reverse costume: to recover an old equation, substitute X = x − h, Y = y − k — the same dictionary, read backwards.',
            ],
            answer: 'The old equation is 2x + 3y − 25 = 0; the constant check gives 4 + 9 − 25 = −12, agreeing with the new equation’s constant, and the witness (11, 1) = (9, −2) passes both.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'For the spine line L: 3x + 4y − 12 = 0, show that BOTH (0, 3) and (4, 0) kill the constant when promoted to new origin, write the constant-free equation each produces, and state the honesty about uniqueness.',
            solution: [
              'Test the first candidate: L(0, 3) = 3·0 + 4·3 − 12 = 0 — the point lies on the line, so promoting it gives ah + bk + c = 0 (Equation (2.20)).',
              'Test the second: L(4, 0) = 3·4 + 4·0 − 12 = 0 — also on the line, also a constant-kill origin.',
              'Write the equation each produces: with the constant gone, the shifted equation is 3X + 4Y = 0 in either frame — a line through the new origin.',
              'State the honesty: the choice is NOT unique — every point of L serves, the two witnesses being merely the pinned favourites; and the two frames are different even though the printed equation is the same.',
              'Note the cost: a line through the new origin has both intercepts zero, so the intercept reading is traded away — Figure S2 shows both candidates sitting on the line.',
            ],
            answer: 'Both (0, 3) and (4, 0) lie on L, and each promotion yields 3X + 4Y = 0 in its own frame; the choice is not unique — any point of L kills the constant.',
            figures: [
              {
                caption: 'Solved on the figure: both constant-kill candidates drawn true to scale — the promoted origin (0, 3) with its dashed frame and badge 0, and the alternative (4, 0) on the line whose new X-axis would lie along the old x-axis — each yielding 3X + 4Y = 0 in its own frame.',
                svg: cg204S2(),
              },
            ],
          },
          {
            q: 'Find a point (h, k) on the line 5x − 12y + 13 = 0 whose promotion kills the constant, and write the resulting shifted equation.',
            solution: [
              'Set the condition: ah + bk + c = 0 is 5h − 12k + 13 = 0 — one equation, two unknowns, so pick a convenient h and solve for k.',
              'Try h = 7: 35 − 12k + 13 = 0 gives 12k = 48 and k = 4 — the point (7, 4), confirmed by 5·7 − 12·4 + 13 = 35 − 48 + 13 = 0.',
              'Write the shifted equation: 5X − 12Y = 0 — the line through the new origin, slope 5/12 in both frames.',
              'Round-trip check: the new-frame point (12, 5) satisfies 60 − 60 = 0 and is the old point (19, 9); the old line there reads 95 − 108 + 13 = 0 — both assemblies agree.',
              'Hence the recipe: one linear condition, one free choice — any point of the line serves, and the simplest is the best.',
            ],
            answer: '(h, k) = (7, 4) lies on 5x − 12y + 13 = 0; the promotion gives 5X − 12Y = 0; check: the new (12, 5) is the old (19, 9), satisfying both equations.',
          },
          {
            q: 'The line x + 2y − 7 = 0 is re-addressed to the origin (−1, 2). Find the new equation, its new-frame intercepts, and reconcile them with the old intercepts (7, 0) and (0, 3.5).',
            solution: [
              'Compute the relocated constant: ah + bk + c = 1·(−1) + 2·2 − 7 = −1 + 4 − 7 = −4 — the shifted equation is X + 2Y − 4 = 0.',
              'Read the new intercepts: put Y = 0 → X = 4, so (4, 0); put X = 0 → Y = 2, so (0, 2).',
              'Reconcile the first: the new (4, 0) is the old point (4 − 1, 0 + 2) = (3, 2), and x + 2y − 7 at (3, 2) reads 3 + 4 − 7 = 0 — the new X-intercept is an old point of the line, though not an old intercept.',
              'Reconcile the second: the new (0, 2) is the old point (−1, 4), and −1 + 8 − 7 = 0 — likewise on the line in old clothes.',
              'Note the honesty: the old intercepts re-address to (8, −2) and (1, 1.5) — on the line (8 − 4 − 4 = 0 and 1 + 3 − 4 = 0), on no new axis; intercept lists are rebuilt, never preserved.',
            ],
            answer: 'X + 2Y − 4 = 0 with new intercepts (4, 0) and (0, 2) — the old points (3, 2) and (−1, 4); the old intercepts (7, 0), (0, 3.5) stay on the line but lose their intercept status.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Compute the distance of the new origin (2, 3) from L: 3x + 4y − 12 = 0 in the old frame, and the distance of the new origin from 3X + 4Y + 6 = 0 in the new frame; explain why the two answers must agree.',
            solution: [
              'Run the old-frame machine: d((2, 3), L) = |3·2 + 4·3 − 12|/√(3² + 4²) = 6/5 = 1.2000000 — the numerator is the relocated constant itself.',
              'Run the new-frame machine: the new origin carries the new address (0, 0), so d = |3·0 + 4·0 + 6|/√(3² + 4²) = 6/5 = 1.2000000.',
              'Explain the agreement: there is only ONE perpendicular drop — from the promoted point to the line — written in two currencies; the denominator is shared because the coefficients are invariants.',
              'Contrast, for the census: d(O, L) = 12/5 = 2.4 but d(O′, L) = 6/5 = 1.2 — distances involving the ORIGIN are frame-bound, and the constant term is their algebraic shadow.',
              'Hence the habit: the shifted equation’s constant, read over the untouched norm, hands you the new origin’s distance from the line with no new machinery.',
            ],
            answer: 'Both computations return 6/5 = 1.2000000 — one drop, two currencies; while d(O, L) = 2.4 and d(O′, L) = 1.2 differ lawfully, the origin having moved.',
          },
          {
            q: 'The point Q has old address (−1, 1) and new address (−3, −2) in the frame with origin (2, 3). Compute its distance from L: 3x + 4y − 12 = 0 in BOTH frames and confirm the census.',
            solution: [
              'Old frame first: d(Q, L) = |3·(−1) + 4·1 − 12|/5 = |−3 + 4 − 12|/5 = 11/5 = 2.2.',
              'New frame next: Q reads (−3, −2), and the shifted line is 3X + 4Y + 6 = 0, so d = |3·(−3) + 4·(−2) + 6|/5 = |−9 − 8 + 6|/5 = 11/5 = 2.2.',
              'Confirm the census: distance between fixed objects is an invariant — the point did not move, the line did not move; the two assemblies merely agree, digit for digit.',
              'Locate the foot for the figure: the perpendicular foot from Q lands at the old point (0.32, 2.76), which reads (−1.68, −0.24) new — Figure S3 draws the one drop both frames share.',
              'Note the contrast: Q’s distance from the ORIGIN changed — √2 ≈ 1.4142136 old against √13 ≈ 3.6055513 new — lawfully, because the origin is not a fixed object.',
            ],
            answer: '11/5 = 2.2 in both frames — the invariant distance — while Q’s origin distances √2 ≈ 1.4142136 and √13 ≈ 3.6055513 differ lawfully, the origin not being a fixed object.',
            figures: [
              {
                caption: 'Solved on the figure: the single amber drop from Q(−1, 1) = (−3, −2) to its foot (0.32, 2.76) on L, right angle marked, priced 11/5 = 2.2 by the old assembly and by the new — the invariant distance drawn once.',
                svg: cg204S3(),
              },
            ],
          },
          {
            q: 'The lines x + 2y − 3 = 0 and 2x − y + 1 = 0 are re-addressed to the origin (2, 3). Find both new equations and show that their perpendicularity survives; state the census row that makes this automatic.',
            solution: [
              'Carry the first: ah + bk + c = 1·2 + 2·3 − 3 = 5, so l₁ reads X + 2Y + 5 = 0.',
              'Carry the second: 2·2 + (−1)·3 + 1 = 4 − 3 + 1 = 2, so l₂ reads 2X − Y + 2 = 0.',
              'Recompute the slopes: −1/2 and 2 — the coefficients are invariants, so the slopes never had a chance to move.',
              'Recompute the product: (−1/2)·2 = −1 — perpendicular about O′ exactly as about O; the angle row of the census (Equation (2.21)) makes this automatic.',
              'Hence the teaching: translations cannot turn lines — if a problem needs a changed direction, the tool is rotation, and lesson 2.5 owns it.',
            ],
            answer: 'X + 2Y + 5 = 0 and 2X − Y + 2 = 0 with slopes −1/2 and 2: the product −1 survives, perpendicularity being an invariant of every translation.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'A shift takes the origin to (2, 3); then, in the NEW frame, a second shift takes the frame’s origin to (1, −1) in new coordinates. Show that the composition is a single shift, find its pair, and carry the line 3X + 4Y + 6 = 0 through both moves.',
            solution: [
              'Name the twice-new address (X′, Y′): the second shift gives X = X′ + 1 and Y = Y′ − 1, and the first gives x = X + 2, y = Y + 3.',
              'Compose by substitution: x = (X′ + 1) + 2 = X′ + 3 and y = (Y′ − 1) + 3 = Y′ + 2 — one single shift with pair (3, 2).',
              'Observe the group law: the pairs add — (2, 3) + (1, −1) = (3, 2) — so any chain of translations collapses to one translation.',
              'Carry the line through the second shift: 3(X′ + 1) + 4(Y′ − 1) + 6 = 3X′ + 4Y′ + (3 − 4 + 6) = 3X′ + 4Y′ + 5 = 0.',
              'Confirm by the relocation law: the second shift’s constant change is a·1 + b·(−1) = 3 − 4 = −1, applied to the standing constant 6 → 5 — the machinery never tangles.',
            ],
            answer: 'The composition is the single shift (3, 2), and the line reads 3X′ + 4Y′ + 5 = 0 in the twice-shifted frame — shifts add, constants re-relocate, coefficients sleep.',
          },
          {
            q: 'The chapter’s witness triangle has vertices A(1, 1), B(4, 2), C(3, 5). Re-address all three vertices in the frame with origin (2, 3), compute the centroid in both frames, and verify the shoelace area is an invariant.',
            solution: [
              'Re-address the vertices: A → (−1, −2), B → (2, −1), C → (1, 2) — subtract the origin pair (2, 3) from each old address.',
              'Compute the old centroid: ((1 + 4 + 3)/3, (1 + 2 + 5)/3) = (8/3, 8/3) — the chapter’s pinned G.',
              'Compute the new centroid: ((−1 + 2 + 1)/3, (−2 − 1 + 2)/3) = (2/3, −1/3) — and indeed (8/3 − 2, 8/3 − 3) = (2/3, −1/3): the centroid re-addresses WITH its points, averages commuting with translations.',
              'Shoelace the old triangle: half of |1(2 − 5) + 4(5 − 1) + 3(1 − 2)| = half of |−3 + 16 − 3| = 5.',
              'Shoelace the new triangle: half of |(−1)(−1 − 2) + 2(2 + 2) + 1(−2 + 1)| = half of |3 + 8 − 1| = 5 — the area invariant closing the census, Figure S4 drawing both frames around the same triangle.',
            ],
            answer: 'New vertices (−1, −2), (2, −1), (1, 2); centroid (8/3, 8/3) old and (2/3, −1/3) new — the same point re-addressed; area 5 in both frames.',
            figures: [
              {
                caption: 'Solved on the figure: the witness triangle with dual-labelled vertices A(1, 1) = (−1, −2), B(4, 2) = (2, −1), C(3, 5) = (1, 2), the centroid marked at (8/3, 8/3) = (2/3, −1/3), and the shoelace census reading 5 in both frames.',
                svg: cg204S4(),
              },
            ],
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The translation substitution',
      latex: 'X = x - h, \\;\\; Y = y - k \\qquad \\Longleftrightarrow \\qquad x = X + h, \\;\\; y = Y + k',
      note: 'Equation (2.18): the shift to O′(h, k) in both directions — subtract to re-address, add to return, no residue either way. Witnesses: (5, 7) ↔ (3, 4) and (−1, 1) ↔ (−3, −2) under (2, 3), with the origins trading badges (0, 0) ↔ (−2, −3).',
    },
    {
      kind: 'formula',
      name: 'The shifted equation of a line',
      latex: 'ax + by + c = 0 \\quad \\longrightarrow \\quad aX + bY + (ah + bk + c) = 0',
      note: 'Equation (2.19): coefficients invariant, constant re-addressed to ah + bk + c — the old left side evaluated at the new origin. Witness: 3x + 4y − 12 = 0 about (2, 3) reads 3X + 4Y + 6 = 0, with 3·2 + 4·3 − 12 = 6; slope −a/b = −3/4 survives.',
    },
    {
      kind: 'formula',
      name: 'The constant-kill choice',
      latex: 'ah + bk + c = 0 \\;\\; \\Longleftrightarrow \\;\\; \\text{the new origin lies on the line} \\;\\; \\Longrightarrow \\;\\; aX + bY = 0',
      note: 'Equation (2.20): promote any point of the line and the constant dies — witnesses (0, 3) and (4, 0) on L both give 3X + 4Y = 0; the choice is NOT unique, every point of the line serves, and the intercept reading is the price.',
    },
    {
      kind: 'formula',
      name: 'The relocated constant is the old left side at the new origin',
      latex: 'aX + bY + L(h, k) = 0, \\qquad L(h, k) = ah + bk + c',
      note: 'The reading that organizes the whole lesson: the shifted constant is L evaluated at the promoted point — L(2, 3) = 6, L(0, 3) = 0 — and the left side’s VALUE transfers between frames for every point (the 31 = 31 audit), the algebraic shadow of the frame-bound origin distance.',
    },
    {
      kind: 'formula',
      name: 'The invariants census of a translation',
      latex: '\\text{degree, slopes, distances, angles, areas — INVARIANT} \\quad \\bullet \\quad \\text{constants, intercepts, origin distances — RE-ADDRESSED}',
      note: 'Equation (2.21): the licence to compute wherever the arithmetic is kindest. Witnesses: slope −3/4 in both frames; d((5, 7), (−1, 1)) = sqrt(72) = 8.4852814 in both; the witness triangle’s area 5 in both; against intercepts (4, 0), (0, 3) → (−2, 0), (0, −1.5) and origin distances 2.4 → 1.2.',
    },
    {
      kind: 'formula',
      name: 'The distance reading in the shifted frame',
      latex: 'd \\;=\\; \\frac{\\,\\left|aX_{0} + bY_{0} + (ah + bk + c)\\right|\\,}{\\sqrt{a^{2} + b^{2}}}',
      note: 'Equation (2.22): the point-to-line machine of lesson 2.2, run in the new currency — the numerator carries the relocated constant, the denominator is untouched. Witness: the new origin gives |6|/5 = 6/5 = 1.2000000, the same drop the old frame priced as |3·2 + 4·3 − 12|/5.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'translation of axes', def: 'The rigid re-addressing move: the origin retired, a chosen point O′(h, k) promoted, both axes carried parallel to themselves with the unit and positive directions unchanged. Nothing in the plane moves — only the reading apparatus — which is why every geometric quantity survives and every frame-bound quantity is re-addressed. The formal definition is the lesson’s first callout; the law is Equation (2.18).' },
        { term: 'transformation to new origin', def: 'The full formal act of re-addressing every point P from (x, y) about O to (X, Y) about O′, with X = x − h and Y = y − k as the exact dictionary. The transformation is invertible with no residue — the round trip x = X + h, y = Y + k returns every point — which is the licence the whole method spends.' },
        { term: 'old and new coordinates', def: 'The two names every point wears after a shift: (x, y) read from the old origin along the old axes, (X, Y) read from the new origin along the parallel new axes. Neither is more real; the capitals are pure notation for frame two. The pinned dictionary runs (5, 7) ↔ (3, 4) and (−1, 1) ↔ (−3, −2) under (h, k) = (2, 3).' },
        { term: 'the shifted equation', def: 'The old equation rewritten in new-frame currency by substituting x = X + h, y = Y + k. For a line: aX + bY + (ah + bk + c) = 0 (Equation (2.19)) — coefficients invariant, constant re-addressed. The spine witness: 3x + 4y − 12 = 0 reads 3X + 4Y + 6 = 0 about (2, 3). One line, two names; Figure F3 draws the pair.' },
        { term: 'the relocated constant', def: 'The new constant term ah + bk + c, which is the old left side L(h, k) evaluated at the promoted point. It prices the new origin’s signed distance-position from the line — L(2, 3) = 6 for the spine shift, L(0, 3) = 0 for the constant-kill — and its value-transfer property (31 = 31 on the witness) is the cheapest audit any shifted computation can run.' },
        { term: 'the constant-kill choice', def: 'Promoting a point OF the line to be the new origin, so ah + bk + c = 0 and the equation collapses to aX + bY = 0 — a line through the new origin (Equation (2.20)). Witnesses (0, 3) and (4, 0) on L. The choice is deliberately NOT unique — every point of the line serves — and the intercept reading is the price paid, both intercepts becoming zero.' },
        { term: 'invariant under translation', def: 'A quantity the shift cannot touch: the degree of an equation, the slope of a line (a ratio of invariant coefficients), the distance between two fixed points (witness sqrt(72) = 8.4852814 in both frames), the angle between two lines (perpendicularity rides free), and the area of a region (witness triangle, 5 in both frames). Equation (2.21) states the census; every INVARIANT row is a licence to compute in whichever frame is kindest.' },
        { term: 'frame-bound quantity', def: 'A quantity measured FROM the frame, hence re-addressed by any move: constant terms (−12 → 6), intercepts ((4, 0), (0, 3) → (−2, 0), (0, −1.5)), distances involving the origin (2.4 → 1.2), and the origin’s own address. The discipline: quote every frame-bound number with its frame attached — 2.4 and 1.2 are both honest distances from L, and neither is the other.' },
        { term: 're-addressing', def: 'The act of assigning a point its new-frame coordinates — pure subtraction, no geometry consulted: X = x − h, Y = y − k. The signs of the new address come free with the arithmetic, as the two witnesses show: (5, 7) lands above the new X-axis at (3, 4), and (−1, 1) lands below it and left of the new Y-axis at (−3, −2). Figure F2 draws the subtraction arrows doing all the work.' },
        { term: 'the standard-position habit', def: 'The method-level payoff named but not taught here: choosing the new origin so a curve’s equation confesses its natural form — a line through its origin reads aX + bY = 0, a circle promoted to its own centre reads X² + Y² = r², a parabola promoted to its vertex reads Y = X². The conic chapters industrialise this habit; this lesson supplies the line-specialist’s version and the discipline of converting every answer home.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The machine was made formal: a translation of axes to O′(h, k) re-addresses every point by subtraction — X = x − h, Y = y − k, with the round trip closing on the pinned witnesses (5, 7) → (3, 4) and (−1, 1) → (−3, −2) and the origins trading badges (−2, −3) and (0, 0). The equation followed by substitution: coefficients invariant, constant re-addressed to ah + bk + c — the spine line reading 3X + 4Y + 6 = 0 about (2, 3), its value-transfer audited at 31 = 31. The choice became ours: promote any point of the line — (0, 3) and (4, 0) the pinned witnesses — and the constant dies, leaving 3X + 4Y = 0, with the honesty that the origin is not unique but the slope is. The census fixed what cannot move: degree, slopes, distances (6/5 = 1.2000000 priced in both frames), angles, areas — against the frame-bound list of constants, intercepts ((−2, 0), (0, −1.5) new) and origin distances (2.4 old, 1.2 new). And the uses bound it: kill a constant, re-centre a reading, prepare the standard-position habit the conic chapters will run at scale. One frame-move remains, and it is the one this lesson refused to fake: turning the axes about a fixed origin, where the invariants survive by a subtler trigonometric cancellation and the cross-terms of the conics are born and killed. Lesson 2.5 — Rotation of Axes and the Invariants — completes the rigid frame; bring the discipline of the two ledgers, because rotation will spend it harder.',
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}
