import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c41 = {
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
const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech4C SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const mech4CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c41.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech4CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c41.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech4CDot = (x: number, y: number, color = c41.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech4CCircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech4CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const mech4CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c41.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech4CLine(x1, y1, x2, y2, color, w, dash) + mech4CHead(x2, y2, a, color, 8.5)
}

/** arrow from (x1,y1) by a WORLD force (fx, fy) scaled by k px/N (screen y is flipped) */
const mech4CForce = (x: number, y: number, fx: number, fy: number, k: number, color = c41.orange, w = 2.6): string =>
  mech4CArrow(x, y, x + fx * k, y - fy * k, color, w)

const mech4CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** true-to-scale circular arc: angles in radians, screen coords (y down) */
const mech4CArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** a curved moment/rotation arrow with a head at the end */
const mech4CMoment = (cx: number, cy: number, r: number, a0: number, a1: number, color = c41.red, s = 8.5): string => {
  const hx = cx + r * Math.cos(a1), hy = cy + r * Math.sin(a1)
  const tangent = (a1 * 180) / Math.PI + (a1 < a0 ? 90 : -90)
  return mech4CArc(cx, cy, r, a0, a1, color, 2.4) + mech4CHead(hx, hy, tangent, color, s)
}

/** pivot support: a filled circle on a small triangle */
const mech4CPivot = (x: number, y: number, size = 14): string =>
  `<polygon points="${x},${y} ${x - size},${y + size * 1.3} ${x + size},${y + size * 1.3}" fill="${c41.panel}" stroke="${c41.green}" stroke-width="2.4"/>` +
  mech4CCircle(x, y, 5.5, c41.white, c41.ink, 2.4)

/** a short dimension tick pair along a line (perpendicular end bars) */
const mech4CDim = (x1: number, y1: number, x2: number, y2: number, color = c41.amber): string => {
  const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2
  const ux = Math.cos(a) * 5, uy = Math.sin(a) * 5
  return mech4CLine(x1, y1, x2, y2, color, 1.6) +
    mech4CLine(x1 - ux, y1 - uy, x1 + ux, y1 + uy, color, 1.6) +
    mech4CLine(x2 - ux, y2 - uy, x2 + ux, y2 + uy, color, 1.6)
}

/* ================================================================== */
/* F1 — the belt over a drum: the tension arc and the element forces    */
/* Drum r = 120 px at (330, 250) in an 800 × 460 viewBox; wrap β = π    */
/* over the top; T1 tight on the left, T2 slack on the right.           */
/* ================================================================== */
const mech4CDrum = (o: { aria: string }): string => {
  const W = 800, H = 460
  const cx = 330, cy = 250, r = 120
  const parts: string[] = []
  // the drum
  parts.push(mech4CCircle(cx, cy, r, c41.paper, c41.green, 3))
  parts.push(mech4CDot(cx, cy, c41.ink, 4))
  // the contact arc: exactly β = π over the top (angle 0 -> −π through 3π/2)
  parts.push(mech4CArc(cx, cy, r, 0, -Math.PI, c41.orange, 5.5))
  // a highlighted belt element between θ and θ + dθ (top-left of the wrap)
  const e0 = -2.42, e1 = -2.08
  parts.push(mech4CArc(cx, cy, r, e0, e1, c41.red, 7))
  // rope sides hanging down from the two tangent points
  parts.push(mech4CLine(cx - r, cy, cx - r, 400, c41.ink, 2.6))
  parts.push(mech4CLine(cx + r, cy, cx + r, 400, c41.ink, 2.6))
  // tension arrows pulling away along the ropes
  parts.push(mech4CArrow(cx - r, 310, cx - r, 404, c41.orange, 2.8))
  parts.push(mech4CArrow(cx + r, 310, cx + r, 404, c41.teal, 2.8))
  // element force arrows (drawn from the element into the drum interior)
  const am = (e0 + e1) / 2
  const ux = Math.cos(am), uy = Math.sin(am)
  const tx = -Math.sin(am), ty = Math.cos(am)
  // dN: the drum pushes the element radially OUTWARD
  parts.push(mech4CArrow(cx + 62 * ux, cy + 62 * uy, cx + 108 * ux, cy + 108 * uy, c41.amber, 2.4))
  // μ dN: friction along the belt (toward the slack side, opposing slip)
  parts.push(mech4CArrow(cx + 84 * Math.cos(e0 + 0.05), cy + 84 * Math.sin(e0 + 0.05), cx + 84 * Math.cos(e1 - 0.05), cy + 84 * Math.sin(e1 - 0.05), c41.tealInk, 2.4))
  // T + dT at the tight-side end of the element (pointing back along the belt)
  const aT = e0, px1 = cx + (r - 2) * Math.cos(aT), py1 = cy + (r - 2) * Math.sin(aT)
  parts.push(mech4CArrow(px1, py1, px1 + 62 * Math.sin(aT), py1 - 62 * Math.cos(aT), c41.orange, 2.6))
  // T at the slack-side end of the element
  const aS = e1, px2 = cx + (r - 2) * Math.cos(aS), py2 = cy + (r - 2) * Math.sin(aS)
  parts.push(mech4CArrow(px2, py2, px2 - 62 * Math.sin(aS), py2 + 62 * Math.cos(aS), c41.teal, 2.6))
  // labels (all placed in the empty interior / margins, ≥ 30 px off strokes)
  parts.push(mech4CTxt(96, 356, 'T1 (tight)', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(566, 356, 'T2 (slack)', 13, c41.tealInk, 'start'))
  parts.push(mech4CTxt(352, 196, 'dN', 12.5, c41.amber))
  parts.push(mech4CTxt(312, 252, 'μ dN', 12.5, c41.tealInk, 'end'))
  parts.push(mech4CTxt(168, 180, 'T + dT', 12.5, c41.orange, 'end'))
  parts.push(mech4CTxt(348, 128, 'T', 12.5, c41.teal, 'start'))
  parts.push(mech4CTxt(330, 60, 'belt element between θ and θ + dθ (red)', 12.5, c41.red))
  parts.push(mech4CTxt(606, 168, 'contact arc', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(606, 188, 'β = π (180°)', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(96, 446, 'the drum turns; the belt grips it', 12, c41.teal, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* F2 — the simple band brake: anchor at the pivot, tight side on the   */
/* lever arm a = 80 mm, actuator at L = 400 mm; wrap β = 270°.          */
/* ================================================================== */
const mech4CBand = (o: { aria: string }): string => {
  const W = 800, H = 500
  const cx = 330, cy = 240, r = 95
  const parts: string[] = []
  // the drum
  parts.push(mech4CCircle(cx, cy, r, c41.paper, c41.green, 3))
  parts.push(mech4CDot(cx, cy, c41.ink, 4))
  // the band wrap: exactly 270° (1.5π) from a = 0.75π (bottom-left) round
  // the left, the top and the right, ending at a = 2.25π (bottom-right)
  parts.push(mech4CArc(cx, cy, r, 0.75 * Math.PI, 2.25 * Math.PI, c41.orange, 5))
  // slack end: tangent stub from the wrap start, then down to the pivot
  const s0 = 0.75 * Math.PI
  const sx = cx + r * Math.cos(s0), sy = cy + r * Math.sin(s0)
  parts.push(mech4CLine(sx, sy, sx + 34 * Math.sin(s0), sy - 34 * Math.cos(s0), c41.tealInk, 2.6))
  parts.push(mech4CLine(sx + 34 * Math.sin(s0), sy - 34 * Math.cos(s0), 250, 390, c41.tealInk, 2.6))
  // tight end: tangent stub from the wrap end, then down to the lever pin
  const s1 = 2.25 * Math.PI
  const ex = cx + r * Math.cos(s1), ey = cy + r * Math.sin(s1)
  parts.push(mech4CLine(ex, ey, ex - 34 * Math.sin(s1), ey + 34 * Math.cos(s1), c41.orange, 3))
  parts.push(mech4CLine(ex - 34 * Math.sin(s1), ey + 34 * Math.cos(s1), 330, 390, c41.orange, 3))
  // the lever: pivot at (250, 390); tight band pinned at (330, 390) — a = 80;
  // actuator at (650, 390) — L = 400
  parts.push(mech4CLine(250, 390, 650, 390, c41.green, 5))
  parts.push(mech4CPivot(250, 390, 14))
  parts.push(mech4CCircle(330, 390, 6, c41.white, c41.orange, 2.4))
  // the actuator force pressing the far end DOWN
  parts.push(mech4CArrow(650, 306, 650, 386, c41.red, 2.8))
  // rotation arrow on the drum (the braking torque opposes it)
  parts.push(mech4CMoment(cx, cy, 46, -0.5, 0.9, c41.teal))
  // labels
  parts.push(mech4CTxt(608, 148, 'band, wrap β = 270°', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(608, 168, '(3π/2 rad)', 12, c41.orange, 'start'))
  parts.push(mech4CTxt(460, 290, 'T2 (slack) to pivot', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(420, 354, 'T1 (tight side)', 12.5, c41.orange, 'start'))
  parts.push(mech4CTxt(682, 340, 'F_act', 13, c41.red, 'start'))
  parts.push(mech4CTxt(682, 360, '(actuator)', 12, c41.red, 'start'))
  parts.push(mech4CTxt(170, 372, 'pivot', 12.5, c41.ink, 'middle'))
  parts.push(mech4CTxt(290, 470, 'a = 80 mm', 12.5, c41.amber))
  parts.push(mech4CTxt(490, 470, 'L = 400 mm', 12.5, c41.amber))
  parts.push(mech4CDim(250, 420, 330, 420, c41.amber))
  parts.push(mech4CDim(330, 420, 650, 420, c41.amber))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* F3 — the disc clutch annulus: the face the axial squeeze presses     */
/* ro = 100 mm -> 140 px, ri = 60 mm -> 84 px (1400 px/m).              */
/* ================================================================== */
const mech4CClutch = (o: { aria: string }): string => {
  const W = 800, H = 430
  const cx = 300, cy = 215, ro = 140, ri = 84
  const parts: string[] = []
  parts.push(mech4CCircle(cx, cy, ro, c41.panel, c41.green, 3))
  parts.push(mech4CCircle(cx, cy, ri, c41.paper, c41.teal, 2.6))
  parts.push(mech4CDot(cx, cy, c41.ink, 4))
  // a shaded friction element between two radii (top-right of the face)
  const e0 = -0.9, e1 = -0.7, rm = (ri + ro) / 2
  parts.push(mech4CLine(cx + (ri - 4) * Math.cos(e0), cy + (ri - 4) * Math.sin(e0), cx + (ro + 4) * Math.cos(e0), cy + (ro + 4) * Math.sin(e0), c41.amber, 2.2))
  parts.push(mech4CLine(cx + (ri - 4) * Math.cos(e1), cy + (ri - 4) * Math.sin(e1), cx + (ro + 4) * Math.cos(e1), cy + (ro + 4) * Math.sin(e1), c41.amber, 2.2))
  parts.push(mech4CArc(cx, cy, rm, e0, e1, c41.amber, 2.2))
  // the axial squeeze: arrow above the annulus pointing down at the face
  parts.push(mech4CArrow(cx, 18, cx, 52, c41.orange, 2.8))
  parts.push(mech4CDot(cx, cy, c41.faint, 8))
  // radius dimensions (true-to-scale rays)
  const ra = 0.15 * Math.PI
  parts.push(mech4CLine(cx + 26 * Math.cos(ra), cy + 26 * Math.sin(ra), cx + ro * Math.cos(ra), cy + ro * Math.sin(ra), c41.amber, 1.6))
  const rb = 0.85 * Math.PI
  parts.push(mech4CLine(cx + 30 * Math.cos(rb), cy + 30 * Math.sin(rb), cx + ri * Math.cos(rb), cy + ri * Math.sin(rb), c41.amber, 1.6))
  // labels
  parts.push(mech4CTxt(50, 44, 'W = 2000 N (axial)', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(50, 400, 'the axial squeeze presses', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(50, 420, 'the two faces together', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(506, 82, 'friction element', 12.5, c41.amber, 'start'))
  parts.push(mech4CTxt(506, 102, 'dA = r dr dθ', 12.5, c41.amber, 'start'))
  parts.push(mech4CTxt(472, 272, 'ro = 100 mm', 12.5, c41.amber, 'start'))
  parts.push(mech4CTxt(144, 300, 'ri = 60 mm', 12.5, c41.amber, 'end'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* F4 — the flat-belt drive: two equal pulleys, 180° contact each       */
/* ================================================================== */
const mech4CDrive = (o: { aria: string }): string => {
  const W = 800, H = 430
  const cy = 215, r = 75, x1 = 250, x2 = 550
  const parts: string[] = []
  // the two pulleys
  parts.push(mech4CCircle(x1, cy, r, c41.paper, c41.green, 3))
  parts.push(mech4CCircle(x2, cy, r, c41.paper, c41.teal, 3))
  parts.push(mech4CDot(x1, cy, c41.ink, 4))
  parts.push(mech4CDot(x2, cy, c41.ink, 4))
  // the belt: top tangent, bottom tangent, and the two true 180° arcs
  parts.push(mech4CLine(x1, cy - r, x2, cy - r, c41.orange, 4))
  parts.push(mech4CLine(x1, cy + r, x2, cy + r, c41.orange, 4))
  parts.push(mech4CArc(x1, cy, r, -Math.PI / 2, -1.5 * Math.PI, c41.orange, 4))
  parts.push(mech4CArc(x2, cy, r, -Math.PI / 2, Math.PI / 2, c41.orange, 4))
  // direction arrows on the belt (tight top runs to the right, slack returns)
  parts.push(mech4CArrow(320, cy - r, 400, cy - r, c41.red, 3))
  parts.push(mech4CArrow(480, cy + r, 400, cy + r, c41.tealInk, 3))
  // rotation arrows inside the pulleys (upper halves, away from the labels)
  parts.push(mech4CMoment(x1, cy, 38, 3.6, 4.6, c41.teal))
  parts.push(mech4CMoment(x2, cy, 38, 3.6, 4.6, c41.teal))
  // labels
  parts.push(mech4CTxt(350, 96, 'T1 (tight side)', 13, c41.red))
  parts.push(mech4CTxt(350, 340, 'T2 (slack side)', 13, c41.tealInk))
  parts.push(mech4CTxt(x1, 248, 'driver', 12.5, c41.ink))
  parts.push(mech4CTxt(x2, 248, 'driven', 12.5, c41.ink))
  parts.push(mech4CTxt(664, 208, 'β = π (each)', 12.5, c41.orange, 'start'))
  parts.push(mech4CTxt(664, 228, 'contact angle', 12, c41.orange, 'start'))
  parts.push(mech4CTxt(64, 60, 'equal 300 mm pulleys at 1000 rpm', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(64, 80, 'μ = 0.25, Tmax = 1200 N', 12.5, c41.tealInk, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* F5 — the V-belt groove: normal-force decomposition (half-angle 20°)  */
/* ================================================================== */
const mech4CGroove = (o: { aria: string }): string => {
  const W = 800, H = 430
  const ax = 400, ay = 372, sl = Math.sin(20 * Math.PI / 180), cl = Math.cos(20 * Math.PI / 180)
  const L = 250
  const lx = ax - L * sl, ly = ay - L * cl
  const rx = ax + L * sl, ry = ay - L * cl
  const parts: string[] = []
  // the groove walls (true to scale: each 20° from the vertical)
  parts.push(mech4CLine(ax, ay, lx, ly, c41.green, 4))
  parts.push(mech4CLine(ax, ay, rx, ry, c41.green, 4))
  for (let t = 0.12; t <= 0.95; t += 0.115) {
    parts.push(mech4CLine(ax + (lx - ax) * t, ay + (ly - ay) * t, ax + (lx - ax) * t - 16, ay + (ly - ay) * t, c41.teal, 1.6))
    parts.push(mech4CLine(ax + (rx - ax) * t, ay + (ry - ay) * t, ax + (rx - ax) * t + 16, ay + (ry - ay) * t, c41.teal, 1.6))
  }
  // the belt cross-section: a wedge with sides parallel to the walls
  const bh = 158
  const blx = ax - bh * sl, bly = ay - bh
  const brx = ax + bh * sl, bry = ay - bh
  parts.push(`<polygon points="${ax},${ay - 44} ${blx},${bly} ${brx},${bry}" fill="${c41.panel2}" stroke="${c41.amber}" stroke-width="2.6"/>`)
  // the two face normals N (perpendicular to each wall, pushing into the belt)
  const cy2 = ay - 120
  const lcx = ax - (ay - cy2) * sl, rcx = ax + (ay - cy2) * sl
  parts.push(mech4CArrow(lcx - 6, cy2, lcx + 46, cy2 - 17, c41.orange, 2.6))
  parts.push(mech4CArrow(rcx + 6, cy2, rcx - 46, cy2 - 17, c41.orange, 2.6))
  parts.push(mech4CTxt(lcx - 42, cy2 + 26, 'N', 13.5, c41.orange))
  parts.push(mech4CTxt(rcx + 42, cy2 + 26, 'N', 13.5, c41.orange))
  // the radial resultant of the pair: 2N sin 20° pointing away from the apex
  parts.push(mech4CArrow(ax, ay - 60, ax, ay - 132, c41.red, 2.8, '6 4'))
  // the included-angle arc at the top opening
  parts.push(mech4CArc(ax, ay, 208, -Math.PI / 2 - 0.349, -Math.PI / 2 + 0.349, c41.amber, 2))
  // labels
  parts.push(mech4CTxt(400, 124, 'included 40°', 13, c41.amber))
  parts.push(mech4CTxt(216, 208, 'radial resultant', 12.5, c41.red, 'end'))
  parts.push(mech4CTxt(216, 228, '2N sin 20°', 12.5, c41.red, 'end'))
  parts.push(mech4CTxt(560, 208, 'each side carries', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(560, 228, 'N = T/(2 sin 20°)', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(64, 60, 'the groove wedge: μ′ = μ/sin 20°', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(64, 80, 'walls true to scale (20° each side)', 12.5, c41.tealInk, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* solution figures (compact diagrams inside worked solutions)          */
/* ================================================================== */
const mech4CSolDrum = (o: { aria: string; t1: string; t2: string; top: string }): string => {
  const W = 560, H = 370
  const cx = 280, cy = 150, r = 75
  const parts: string[] = []
  parts.push(mech4CCircle(cx, cy, r, c41.paper, c41.green, 2.6))
  parts.push(mech4CDot(cx, cy, c41.ink, 3.5))
  parts.push(mech4CArc(cx, cy, r, 0, -Math.PI, c41.orange, 4))
  parts.push(mech4CLine(cx - r, cy, cx - r, 300, c41.ink, 2.4))
  parts.push(mech4CLine(cx + r, cy, cx + r, 300, c41.ink, 2.4))
  parts.push(mech4CArrow(cx - r, 268, cx - r, 304, c41.orange, 2.6))
  parts.push(mech4CArrow(cx + r, 268, cx + r, 304, c41.tealInk, 2.6))
  parts.push(mech4CTxt(cx, 40, o.top, 12.5, c41.tealInk))
  parts.push(mech4CTxt(150, 350, o.t1, 12.5, c41.orange))
  parts.push(mech4CTxt(410, 350, o.t2, 12.5, c41.tealInk))
  return mech4CSvg(W, H, o.aria, parts)
}

const mech4CSolLever = (o: { aria: string }): string => {
  const W = 700, H = 330
  const parts: string[] = []
  parts.push(mech4CLine(60, 240, 520, 240, c41.green, 4))
  parts.push(mech4CPivot(60, 240, 13))
  parts.push(mech4CCircle(140, 240, 6, c41.white, c41.orange, 2.4))
  parts.push(mech4CArrow(140, 232, 140, 182, c41.orange, 2.6))
  parts.push(mech4CArrow(520, 246, 520, 302, c41.red, 2.8))
  parts.push(mech4CTxt(60, 60, 'ΣM_pivot: F_act·L = T1·a', 12.5, c41.ink, 'start'))
  parts.push(mech4CTxt(104, 200, 'T1 = 3964 N', 12.5, c41.orange, 'end'))
  parts.push(mech4CTxt(556, 250, 'F_act = 792.85 N', 12.5, c41.red, 'start'))
  parts.push(mech4CDim(60, 265, 140, 265, c41.amber))
  parts.push(mech4CDim(140, 265, 520, 265, c41.amber))
  parts.push(mech4CTxt(100, 318, 'a = 80 mm', 12.5, c41.amber))
  parts.push(mech4CTxt(330, 318, 'L = 400 mm', 12.5, c41.amber))
  return mech4CSvg(W, H, o.aria, parts)
}

const mech4CSolAnnulus = (o: { aria: string; roTxt: string; riTxt: string; wTxt: string; note: string }): string => {
  const W = 620, H = 380
  const cx = 200, cy = 190, ro = 108, ri = 60
  const parts: string[] = []
  parts.push(mech4CCircle(cx, cy, ro, c41.panel, c41.green, 2.6))
  parts.push(mech4CCircle(cx, cy, ri, c41.paper, c41.teal, 2.4))
  parts.push(mech4CDot(cx, cy, c41.ink, 3.5))
  parts.push(mech4CTxt(40, 50, o.wTxt, 12.5, c41.orange, 'start'))
  parts.push(mech4CTxt(345, 195, o.roTxt, 12.5, c41.amber, 'start'))
  parts.push(mech4CTxt(200, 345, o.riTxt, 12.5, c41.amber))
  parts.push(mech4CTxt(330, 330, o.note, 12.5, c41.tealInk, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

const mech4CSolCapstan = (o: { aria: string; top: string; pull: string; hold: string }): string => {
  const W = 640, H = 380
  const cx = 280, cy = 180
  const parts: string[] = []
  parts.push(mech4CCircle(cx, cy, 60, c41.paper, c41.green, 2.6))
  for (let i = 0; i < 4; i++) parts.push(mech4CCircle(cx, cy, 67 + i * 7, c41.paper, c41.orange, 1.8))
  parts.push(mech4CDot(cx, cy, c41.ink, 3.5))
  parts.push(mech4CLine(cx - 87, cy, cx - 87, 300, c41.ink, 2.4))
  parts.push(mech4CLine(cx + 87, cy, cx + 87, 300, c41.ink, 2.4))
  parts.push(mech4CArrow(cx - 87, 270, cx - 87, 304, c41.tealInk, 2.6))
  parts.push(mech4CArrow(cx + 87, 270, cx + 87, 304, c41.orange, 2.6))
  parts.push(mech4CTxt(cx, 52, o.top, 12.5, c41.tealInk))
  parts.push(mech4CTxt(160, 340, o.hold, 12.5, c41.tealInk, 'end'))
  parts.push(mech4CTxt(400, 340, o.pull, 12.5, c41.orange, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonMech403: Lesson = {
  id: 'mech-belt-pulley-systems-and-brake-clutch-friction',
  number: '4.3',
  title: 'Belt-Pulley Systems and Brake/Clutch Friction',
  concepts: [
    'belt friction',
    'capstan law',
    'contact angle',
    'band brake',
    'disc clutch',
    'uniform wear',
    'uniform pressure',
    'V-belt groove factor',
  ],
  objectives: [
    'Derive the capstan law $T_1/T_2 = e^{\\mu\\beta}$ from the equilibrium of a differential belt element and use it to hold loads on fixed drums',
    'Size a band brake: convert a torque capacity into a tension difference, split it with the capstan law, and find the actuating force on the lever',
    'Integrate the friction of a disc clutch over its annulus under the uniform-wear and uniform-pressure assumptions and choose between them',
    'Compute the maximum power a flat-belt drive can transmit from the maximum tension, the coefficient of friction and the contact angle',
    'Locate the governing contact angle of an open belt on unequal pulleys and price the V-belt\u2019s groove factor against the flat belt',
    'State the exam-critical reading habits: radians for wrap angles, T1 as the tight side, and the smaller wrap governing slip',
  ],
  prerequisites: ['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Friction as the Transmission' },
    {
      kind: 'para',
      text: 'A docker throws a rope twice around a bollard and stops a ship. A belt grips a spinning pulley and carries ten kilowatts across an open frame. A clutch carries an engine\u2019s full torque through nothing but a spring\u2019s axial squeeze on two polished discs. Three machines, three scales, one law: the tension ratio across a frictional contact grows EXPONENTIALLY with the angle of wrap. Lesson 4.1 priced friction as a nuisance \u2014 the force that opposes sliding, the coefficient that caps what a surface can carry. This lesson turns the same Coulomb law of Lesson 4.1 inside out and uses it as the TRANSMISSION: friction is no longer the thing that spoils the calculation, it is the thing the machine is made of.',
    },
    {
      kind: 'para',
      text: 'The exponential is what makes these devices remarkable. Every other force law we have met \u2014 levers, wedges, screws \u2014 gives a ratio that grows LINEARLY with a geometric quantity: double the lever arm and you double the mechanical advantage. The wrapped belt multiplies instead: double the wrap and the tension ratio SQUARED. That is why a modest coefficient of friction ($\\mu = 0.15$, the slickness of a hemp rope on a wet post) can hold a ship with a few wraps, and why a belt needs only half a turn on each pulley to transmit serious power. The whole lesson is the pricing of that exponential, machine by machine.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One law, four machines',
      text: 'The capstan law $T_1/T_2 = e^{\\mu\\beta}$ prices every device in this lesson: the rope on the bollard (holding), the band brake (dissipating), the flat-belt drive (transmitting), the V-belt (the same law with a groove-multiplied coefficient). The disc clutch is the one exception \u2014 it wraps through ZERO angle and carries its friction by INTEGRATION over an annular face instead. Hold both ideas together: exponential in the wrap, integral over the face.',
    },
    {
      kind: 'para',
      text: 'Here is the plan. First we derive the capstan law from the equilibrium of a small belt element \u2014 the derivation is ours, it is short, and everything else in the lesson falls out of it. Second we hold a load on a fixed drum and meet the drum\u2019s bearing torque, the reaction the frame must carry. Third we build the band brake, where the same law converts a torque capacity into a pair of tensions and a lever arm. Fourth we integrate the friction of a disc clutch over its annulus under two wear assumptions and price their difference. Fifth we transmit power with a flat belt and find its maximum. Sixth we handle unequal pulleys, where the smaller contact angle governs, and price the V-belt\u2019s groove factor. A closing scope note says honestly what we do NOT do here \u2014 belt-drive design belongs to the future theory-of-machines book.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the capstan law derived                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Capstan Law Derived' },
    {
      kind: 'para',
      text: 'The language first, because every formula below is spoken in it. A flexible rope, belt or band passing over a drum is said to be at the verge of slipping when the friction between rope and drum is at its Coulomb limit everywhere along the contact. The side of the rope with the LARGER tension is called the TIGHT side and its tension is written $T_1$; the side with the smaller tension is the SLACK side, tension $T_2$. The CONTACT ANGLE $\\beta$ is the total angle, in RADIANS, over which the rope touches the drum \u2014 half a turn is $\\pi$, a full turn is $2\\pi$, three wraps is $6\\pi$. With those words fixed, the law of belt friction says: at the verge of slipping the two tensions stand in the ratio of an exponential of the product of the coefficient of friction and the contact angle.',
    },
    {
      kind: 'derivation',
      title: 'The capstan law from a differential element',
      statement: 'Derive the relation between the tight- and slack-side tensions of a rope on the verge of slipping over a drum: show that $T_1/T_2 = e^{\\mu\\beta}$, where $\\mu$ is the coefficient of friction and $\\beta$ the contact angle in radians.',
      steps: [
        { label: 'Cut out an element', formula: 'T \\text{ at } \\theta, \\quad T + dT \\text{ at } \\theta + d\\theta', explanation: 'Consider the element of rope that spans a small angle $d\\theta$ of the contact arc. The tension varies continuously along the rope, from $T$ at one end of the element to $T + dT$ at the other; the difference $dT$ is carried entirely by the friction under the element.' },
        { label: 'Resolve along and across the tangent', formula: 'dN = T\\, d\\theta \\quad \\Rightarrow \\quad dF = dT', explanation: 'For a small $d\\theta$ the two tensions differ in direction by $d\\theta$, so their inward components add to $T\\,d\\theta$ (the $dT\\,d\\theta$ product is second-order and dies): the drum pushes back with normal force $dN = T\\,d\\theta$. Along the tangent, equilibrium says the friction $dF$ carries the tension difference: $dF = dT$.' },
        { label: 'Apply the Coulomb limit', formula: 'dT = \\mu\\, dN = \\mu T\\, d\\theta', explanation: 'At the verge of slipping the friction is at its Coulomb limit from Lesson 4.1, $dF = \\mu\\, dN$ with the same $\\mu$ at every point of the contact. Substituting the normal force gives the differential equation $dT = \\mu T\\, d\\theta$.' },
        { label: 'Integrate over the whole contact', formula: '\\int_{T_2}^{T_1} \\frac{dT}{T} = \\mu \\int_0^{\\beta} d\\theta \\;\\Rightarrow\\; \\ln\\frac{T_1}{T_2} = \\mu\\beta', explanation: 'The left integral is the logarithm; the right is the total contact angle. Exponentiating both sides turns the logarithm into the law: the tension ratio is the exponential of $\\mu\\beta$.' },
      ],
      result: 'Thus, at the verge of slipping, $T_1/T_2 = e^{\\mu\\beta}$: the ratio depends on the coefficient of friction and the contact angle ALONE \u2014 never on the drum radius, never on the rope\u2019s weight, never on the speed. It is exponential in exactly the two quantities a rigger controls: wrap more, or roughen the post.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 \u2014 the belt over the drum that the derivation analyses. The contact arc is drawn true to scale at exactly $\\beta = \\pi$: the rope touches the drum over the top half, from the left tangent point to the right. The red segment is the differential element between $\\theta$ and $\\theta + d\\theta$; the amber arrow is the normal reaction $dN$ pushing the element radially outward, the teal arrow the friction $\\mu\\, dN$ along the belt. The tension grows from $T$ to $T + dT$ across the element, and from $T_2$ (slack, right) to $T_1$ (tight, left) across the whole wrap.',
      svg: mech4CDrum({ aria: 'A rope wraps half a turn over the top of a drum: the tight side T one hangs on the left with the large tension, the slack side T two on the right. A red element of the rope spans a small angle; the normal force d N pushes it outward and the friction mu d N acts along the belt.' }),
    },
    {
      kind: 'para',
      text: 'The numbers make the law tangible, so let us price five contacts that recur throughout the chapter. One wrap at $\\mu = 0.3$ gives $e^{0.3\\pi} = 2.566332$: the tight side carries two and a half times the slack side. One wrap at $\\mu = 0.25$ gives $e^{0.25\\pi} = 2.193280$. Three wraps of a slick rope at $\\mu = 0.15$ give $e^{0.15 \\cdot 6\\pi} = 16.902024$ \u2014 the dock capstan\u2019s arithmetic, to which we return below. The band brake\u2019s quarter-turn-plus-half wrap of $270°$ at $\\mu = 0.3$ gives $e^{0.3 \\cdot 1.5\\pi} = 4.111207$. And a full turn of a high-friction belt at $\\mu = 0.5$ gives $e^{0.5 \\cdot 2\\pi} = 23.140693$. Notice what the exponential is doing: three wraps at $\\mu = 0.15$ (total exponent $0.9\\pi$) beats one wrap at $\\mu = 0.3$ (exponent $0.3\\pi$) by a factor of $e^{0.6\\pi} \\approx 6.6$ \u2014 wrap is cheaper than roughness.',
    },
    {
      kind: 'list',
      items: [
        'Doubling the WRAP doubles the exponent: three wraps at $\\mu = 0.15$ give $e^{0.9\\pi} = 16.902024$; six wraps would give its square, $e^{1.8\\pi} = 285.68$.',
        'Doubling $\\mu$ doubles the exponent the same way: at $\\beta = \\pi$, $\\mu = 0.5$ gives $e^{0.5\\pi} = 4.810477$, exactly the square of $e^{0.25\\pi} = 2.193280$.',
        'The drum radius NEVER enters: a rope wrapped $\\pi$ radians around a bollard and around a capstan drum of different radius obeys the same ratio. Radius affects only the bending of the rope and the bearing loads, not the tension ratio.',
        'The law holds only AT the verge of slipping. Below the verge the ratio is whatever the load demands; the exponential is the CEILING the friction can support.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The radian discipline',
      text: 'The single most common examination error in belt friction is entering the contact angle in DEGREES. The exponent is $\\mu\\beta$ with $\\beta$ in radians because the derivation\u2019s integral is taken over an ANGLE, and the radian is the angle unit that makes arc length and radius cancel. A $180°$ wrap is $\\pi = 3.141593$ rad, not $180$. Every ratio in this lesson is computed with radians; convert first, then exponentiate.',
    },
    /* -------------------------------------------------------------- */
    /* 3. holding a load on a fixed drum                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Holding a Load on a Fixed Drum' },
    {
      kind: 'para',
      text: 'The capstan law\u2019s first application is the oldest: hold something heavy with something light. A load $W$ hangs on the tight side of a rope wrapped around a fixed drum; the rigger pulls the slack side with force $H$. At the verge of slipping \u2014 the load just about to run away \u2014 the law reads $W/H = e^{\\mu\\beta}$, so the holding force is $H = W/e^{\\mu\\beta}$. Everything the rigger buys with wrap, the exponential pays back in holding force.',
    },
    {
      kind: 'para',
      text: 'Take the chapter\u2019s witness: a $5$ kN load held on a drum with one wrap ($\\beta = \\pi$) at $\\mu = 0.25$. The ratio is $e^{0.25\\pi} = 2.193280$, so the hold force is $H = 5000/2.193280 = 2279.690639$ N. Read that honestly: with NO wrap at all the rigger would pull the full $5000$ N; one wrap of a moderately rough drum cuts the pull to $45.6$ percent of the load. Three wraps at the same coefficient would cut it to $5000/e^{0.75\\pi} = 473.935$ N \u2014 the difference between a workman straining and a workman holding the rope with one hand.',
    },
    {
      kind: 'para',
      text: 'But the drum does not get the friction for free. The rope presses the tension difference into the drum as a TORQUE: the net moment the rope applies to the drum is $(T_1 - T_2)\\,r$, and because the drum is fixed, its bearings must carry it. For the witness drum of radius $250$ mm: $(5000 - 2279.690639) \\times 0.25 = 680.077340$ N·m. That is a serious number \u2014 the bearing and its supporting frame see two-thirds of a kilonewton-metre of torque from a rope a workman can hold. Whenever a drum \u201cabsorbs\u201d friction, something structural pays for it; the free-body habit of Lesson 2.1 applies to drums exactly as to levers.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Drum torque and the bearing reaction',
      text: 'A rope or belt at tensions $T_1$ and $T_2$ wrapped over a drum of radius $r$ applies to the drum the torque $M = (T_1 - T_2)\\,r$, directed to oppose the slipping. A FIXED drum passes this torque to its bearings; a ROTATING drum (a pulley) passes it to whatever drives or brakes it. The symbolic restatement: $M = (T_1 - T_2)\\,r$, with $T_1$ the tight side. This one line is the bridge from holding problems to brake and clutch problems.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the band brake                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Band Brake' },
    {
      kind: 'para',
      text: 'Wrap a steel band around a drum, anchor one end, pull the other through a lever, and you have a BAND BRAKE: the drum\u2019s rotation is opposed by the friction of the band, and the braking torque is exactly the drum torque of the previous section, $M = (T_1 - T_2)\\,r$. The design question runs the law backwards. The capacity is specified \u2014 say the chapter\u2019s brake must resist $600$ N·m on a drum of radius $200$ mm \u2014 so the tension difference is fixed by division: $T_1 - T_2 = 600/0.2 = 3000$ N, an exact rational. The capstan law then says the RATIO: at the band\u2019s wrap of $270° = 1.5\\pi$ rad and $\\mu = 0.3$, $T_1/T_2 = e^{0.3 \\cdot 1.5\\pi} = 4.111207$. Two equations, two tensions.',
    },
    {
      kind: 'para',
      text: 'Solve them: $T_2(ratio - 1) = 3000$ gives $T_2 = 3000/(4.111207 - 1) = 964.255950$ N and $T_1 = 4.111207 \\times 964.255950 = 3964.255950$ N. The receipt closes exactly: $T_1 - T_2 = 3964.255950 - 964.255950 = 3000.000000$ N. The tight side carries four times the slack side \u2014 that asymmetry is the exponential\u2019s signature, and it is why band brakes are sensitive to which end is anchored where.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 \u2014 the simple band brake. The band wraps the drum through exactly $270°$ (the arc is true to scale, $3\\pi/2$ rad); the SLACK end ($T_2$) is anchored at the lever\u2019s pivot, and the TIGHT end ($T_1$) pulls on the lever pin $80$ mm along the lever. The actuator presses down at $400$ mm from the pivot with $F_{act} = T_1 \\cdot a/L = 792.851190$ N. Anchoring the slack end at the pivot is what makes the force small: the lever fights the tight side, but through a $5:1$ lever arm.',
      svg: mech4CBand({ aria: 'A band brake: a band wraps two hundred and seventy degrees around a drum; the slack end anchors at the lever pivot and the tight end pulls on a pin eighty millimetres along the lever; an actuator presses down four hundred millimetres from the pivot with a force of seven hundred ninety three newtons.' }),
    },
    {
      kind: 'para',
      text: 'The lever closes the design. In the SIMPLE band brake the slack end is anchored at the pivot itself, so the lever feels only the tight side: taking moments about the pivot, $F_{act} \\cdot L = T_1 \\cdot a$, where $a = 80$ mm is the pin\u2019s arm and $L = 400$ mm the actuator\u2019s. Hence $F_{act} = 3964.255950 \\times 0.08/0.4 = 792.851190$ N. The 5:1 arm does the work: without it the operator would have to supply the full tight-side tension of $3964.255950$ N at the drum. And note the honest price of the anchoring choice \u2014 anchoring the TIGHT end at the pivot and putting the slack end on the lever would demand only $T_2 \\cdot a/L = 192.851190$ N, but the arrangement would lose the self-energising behaviour: with the slack end anchored, the braking torque drags the band toward the tight side, which pulls the lever pin in the SAME sense as the actuator, so the grip itself helps hold the setting as the band wears and warms. Band brakes are bought for that steadiness, and the $792.851190$ N actuator against a $600$ N·m capacity is the honest price.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the disc clutch                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Disc Clutch: Torque from an Axial Squeeze' },
    {
      kind: 'para',
      text: 'The band brake wraps its friction through $270°$; the disc clutch wraps through ZERO. Two annular faces are pressed together by an axial force $W$ (a spring, a diaphragm, a driver\u2019s foot); the friction between them, integrated over the annulus, carries the torque. The geometry: outer radius $r_o$, inner radius $r_i$, and a friction element at radius $r$ spanning $dr$ and $d\\theta$, whose area is $dA = r\\, dr\\, d\\theta$. The axial pressure $p$ on the element contributes $dW = p\\, dA$ and the friction torque $dT = \\mu\\, r\\, dW = \\mu\\, p\\, r^2\\, dr\\, d\\theta$ \u2014 the extra factor $r$ is the moment arm, and it is why the OUTER parts of the face do most of the work.',
    },
    {
      kind: 'para',
      text: 'One unknown remains before the integral can be done: how does the pressure $p$ vary with $r$? Two assumptions price the whole subject. UNIFORM PRESSURE takes $p$ = constant \u2014 the honest description of a NEW, unworn, perfectly rigid face. UNIFORM WEAR takes $p\\, r$ = constant \u2014 the honest description of a face that has been slipping in service for a while, because wear depth is proportional to the frictional work $p \\cdot$ (sliding distance), and the sliding distance at radius $r$ grows with $r$; for the face to wear down to a plane, the pressure must fall in inverse proportion to $r$. Every clutch that has been used is a uniform-wear clutch.',
    },
    {
      kind: 'derivation',
      title: 'The clutch torque under both wear assumptions',
      statement: 'Integrate the friction torque of a disc clutch of axial force $W$, coefficient $\\mu$, outer radius $r_o$ and inner radius $r_i$, first under the uniform-pressure assumption $p = $ const and then under the uniform-wear assumption $p\\, r = $ const.',
      steps: [
        { label: 'Set up the element and the torque arm', formula: 'dT = \\mu\\, (p\\, r\\, d\\theta\\, dr)\\, r', explanation: 'The element at radius $r$ carries normal force $p\\, dA$ with $dA = r\\, dr\\, d\\theta$; its friction $\\mu\\, p\\, dA$ acts tangentially, so its moment about the axis is the friction times the arm $r$.' },
        { label: 'Uniform pressure: substitute p = const', formula: 'W = p\\,\\pi (r_o^2 - r_i^2) \\;\\Rightarrow\\; T = \\frac{2}{3}\\,\\mu W\\, \\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2}', explanation: 'Integrating $dT$ over $\\theta$ from $0$ to $2\\pi$ and $r$ from $r_i$ to $r_o$ gives $T = \\tfrac{2\\pi\\mu p}{3}(r_o^3 - r_i^3)$; eliminating $p$ through the axial balance $W = p\\pi(r_o^2 - r_i^2)$ gives the stated form.' },
        { label: 'Uniform wear: substitute p = C/r', formula: 'T = \\mu C \\int_0^{2\\pi}\\!\\! \\int_{r_i}^{r_o} r\\, dr\\, d\\theta = \\pi \\mu C (r_o^2 - r_i^2)', explanation: 'With $p = C/r$ the integrand $\\mu\\, p\\, r^2 = \\mu C r$ integrates cleanly. The axial balance fixes $C$: $W = \\int p\\, dA = C \\int r\\, d\\theta\\, dr = \\pi C (r_o^2 - r_i^2)$, so $\\pi C (r_o^2 - r_i^2) = W$.' },
        { label: 'Read the wear result as a mean radius', formula: 'T = \\mu W \\frac{r_o + r_i}{2}', explanation: 'Substituting $C = W/[\\pi(r_o^2 - r_i^2)]$ and factoring $r_o^2 - r_i^2 = (r_o - r_i)(r_o + r_i)$ collapses the wear formula to $\\mu W$ times the MEAN radius $(r_o + r_i)/2$ \u2014 the clutch behaves as if all its friction acted at the mean radius.' },
      ],
      result: 'Thus the two assumptions price as $T_{wear} = \\mu W (r_o + r_i)/2$ and $T_{pressure} = \\tfrac{2}{3} \\mu W (r_o^3 - r_i^3)/(r_o^2 - r_i^2)$, and the pressure answer is ALWAYS the larger of the pair, because it weights the outer radius more heavily. Design against uniform wear: the run-in face is the face the machine will actually have.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 \u2014 the disc clutch\u2019s annulus, drawn true to scale ($r_o = 100$ mm, $r_i = 60$ mm). The axial force $W$ squeezes the faces together (the arrow points along the axis, out of the page); the amber sector is the friction element of area $dA = r\\, dr\\, d\\theta$ whose torque contribution is $\\mu\\, p\\, r^2\\, dr\\, d\\theta$. Integrating the element over the annulus under $p\\, r = $ const collapses the whole face to $\\mu W$ acting at the mean radius $(r_o + r_i)/2 = 80$ mm.',
      svg: mech4CClutch({ aria: 'A disc clutch annulus with outer radius one hundred millimetres and inner radius sixty millimetres: an axial force presses the faces together and an amber friction element spans a small angle and a thin radial band of the face.' }),
    },
    {
      kind: 'para',
      text: 'Now the chapter\u2019s witness clutch: $\\mu = 0.25$, $W = 2000$ N axial, $r_o = 100$ mm, $r_i = 60$ mm. The arithmetic is exact rational in millimetres-to-metres. Uniform wear: $T = \\mu W (r_o + r_i)/2 = 0.25 \\times 2000 \\times 0.080 = 40$ N·m exactly. Uniform pressure: $T = \\tfrac{2}{3} \\times 0.25 \\times 2000 \\times (0.1^3 - 0.06^3)/(0.1^2 - 0.06^2) = 40.833333$ N·m exactly ($245/6$). The spread between the assumptions is $0.833333$ N·m \u2014 $2.083333$ percent \u2014 and the pressure assumption is the optimistic one. That two-percent spread is the whole design decision: a clutch SPECIFIED on uniform pressure will be two percent weak the day it runs in. Multi-plate clutches multiply linearly: $n$ pairs of friction faces carry $n$ times the torque, so two pairs give $80$ N·m exactly.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the mean radius is the designer\u2019s friend',
      text: 'The uniform-wear result $T = \\mu W (r_o + r_i)/2$ says a clutch\u2019s entire friction can be lumped at the mean radius. The mean radius is also exactly what a torque $T$ and an axial force $W$ imply for the TANGENTIALLY effective friction radius \u2014 so sizing a clutch is a two-line calculation: pick $\\mu$ and $W$ from the lining and the spring, compute the required mean radius $r_m = T/(\\mu W)$, and choose $r_o$, $r_i$ straddling it. The pressure formula exists to be compared against \u2014 and to lose, two percent at a time.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the flat-belt drive                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Flat-Belt Drive: Maximum Power' },
    {
      kind: 'para',
      text: 'Turn the holding problem into a transmission and the numbers become money. A flat belt runs over two pulleys; the DRIVER pulls the belt\u2019s lower (tight) run, the belt returns along the upper (slack) run, and the torque delivered to the driven pulley is the drum torque again: $(T_1 - T_2)\\, r$. The belt\u2019s tight side may not exceed $T_{max}$ (the belt\u2019s rated tension), and the slack side may not fall below what the capstan law demands against slip: $T_1/T_2 \\le e^{\\mu\\beta}$. Maximum power rides exactly on the double verge \u2014 $T_1 = T_{max}$ AND $T_1/T_2 = e^{\\mu\\beta}$ simultaneously.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 \u2014 the chapter\u2019s flat-belt drive: two equal $300$ mm pulleys, so each contact angle is exactly $\\pi$ (the arcs are true to scale). The tight run carries $T_1 = 1200$ N to the driven pulley; the slack run returns $T_2 = 547.125753$ N. The belt speed is $v = \\omega r = 15.707963$ m/s, and the power is the tension difference times the speed: $P = 652.874247 \\times 15.707963 = 10255.324685$ W.',
      svg: mech4CDrive({ aria: 'A flat belt drive with two equal pulleys: the belt wraps half a turn on each, the tight upper run carries T one to the right and the slack lower run returns T two to the left, with rotation arrows on both pulleys.' }),
    },
    {
      kind: 'para',
      text: 'The chapter drive: equal $300$ mm pulleys at $1000$ rpm, $\\mu = 0.25$, $T_{max} = 1200$ N, contact angle $\\beta = \\pi$ on each pulley (equal pulleys split the wrap exactly). The ratio is $e^{0.25\\pi} = 2.193280$, so $T_2 = 1200/2.193280 = 547.125753$ N and the tension difference is $\\Delta T = 1200 - 547.125753 = 652.874247$ N. The belt speed is the peripheral speed of the pulley: $\\omega = 2\\pi \\times 1000/60 = 104.719755$ rad/s and $v = \\omega r = 104.719755 \\times 0.15 = 15.707963$ m/s. Power is force times velocity: $P_{max} = \\Delta T \\cdot v = 652.874247 \\times 15.707963 = 10255.324685$ W \u2014 about $10.26$ kW from a belt whose tight side carries only $1200$ N.',
    },
    {
      kind: 'para',
      text: 'Two receipts close the drive. First the torque: $(T_1 - T_2)\\, r = 652.874247 \\times 0.15 = 97.931137$ N·m \u2014 the drum-torque line of the holding section, now doing useful work at the driven shaft. Second the cross-check: power equals torque times angular speed, $P = T\\,\\omega = 97.931137 \\times 104.719755 = 10255.324685$ W \u2014 the same number to twelve decimal places (the engine\u2019s two independent routes agree to better than $10^{-9}$). When a belt-drive answer does not pass BOTH checks, one of the tensions is wrong.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Maximum power of a belt drive',
      text: 'A belt drive of contact angle $\\beta$ (radians), coefficient $\\mu$, pulley radius $r$ at angular speed $\\omega$, and rated tension $T_{max}$ transmits at most $P = \\Delta T \\cdot v$ with $\\Delta T = T_{max}(1 - 1/e^{\\mu\\beta})$ and $v = \\omega r$; equivalently $P = (T_1 - T_2)\\, r\\, \\omega$. The slack side at maximum power is $T_{max}/e^{\\mu\\beta}$ \u2014 never zero, because a belt needs pre-tension to grip at all.',
    },
    /* -------------------------------------------------------------- */
    /* 7. unequal pulleys                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Unequal Pulleys and the Governing Wrap' },
    {
      kind: 'para',
      text: 'Equal pulleys were a kindness; real drives step speed up or down, and then the two contact angles DIFFER. For an OPEN belt on pulleys of diameter $D > d$ with centre distance $C$, the belt leaves each pulley turned by the small angle $\\alpha$ with $\\sin\\alpha = (D - d)/(2C)$: the smaller pulley is touched over $\\pi - 2\\alpha$ radians and the larger over $\\pi + 2\\alpha$. The chapter witness: $D = 400$ mm, $d = 200$ mm, $C = 600$ mm \u2014 so $\\sin\\alpha = 0.2/1.2 = 1/6$ and $\\alpha = 9.594068°$. The contact angles follow: small pulley $180° - 19.188136° = 160.811864°$ ($2.806696$ rad), large pulley $199.188136°$. The two angles sum to $360°$ \u2014 the belt is inextensible and the wrap it does not get on one pulley it gets on the other.',
    },
    {
      kind: 'para',
      text: 'Which angle governs? The capstan law is monotone in $\\beta$: the SMALLER contact angle gives the SMALLER traction ratio, so slip always threatens the SMALL pulley first. At $\\mu = 0.25$ the small pulley\u2019s ratio is $e^{0.25 \\times 2.806696} = 2.017127$ against the large pulley\u2019s $e^{0.25 \\times 3.475507} = 2.398342$: designing on the large pulley\u2019s $\\pi$-ish angle would overstate the drive\u2019s capacity by nearly twenty percent. The honest design rule: compute the wrap of the SMALLER pulley and use it, always. (The same arcsin(1/6) family returns in the exercises with $D = 300$, $d = 150$, $C = 450$ \u2014 halve all three dimensions and $\\sin\\alpha$ is unchanged.)',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The small pulley owns the design',
      text: 'Every belt-drive quantity that depends on slip \u2014 the traction ratio, the maximum power, the pre-tension needed \u2014 is governed by the SMALLER of the two contact angles. The larger pulley\u2019s generous wrap is a bystander. Examination answers that quote $\\beta = \\pi$ for a stepped drive have already lost the mark: compute $\\alpha$, subtract twice it on the small side, convert to radians, and only then exponentiate.',
    },
    /* -------------------------------------------------------------- */
    /* 8. the V-belt                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The V-Belt\u2019s Wedge Action' },
    {
      kind: 'para',
      text: 'A flat belt grips by friction alone; a V-belt sits in a GROOVE, and the geometry multiplies the grip. When the belt tensions squeeze the wedge into the V, the groove\u2019s two walls each push on the belt with normal force $N$ perpendicular to the wall; the radial components of the pair must balance the belt\u2019s radial squeeze $T\\, d\\theta$, and each carries $N = T/(2 \\sin\\alpha_{half})$ where $\\alpha_{half}$ is the groove\u2019s HALF-angle. The friction available on each wall is $\\mu N$, so the effective tangential grip per unit of radial force is multiplied by $1/\\sin\\alpha_{half}$: the V-belt behaves exactly like a flat belt with a boosted coefficient $\\mu\\prime = \\mu/\\sin\\alpha_{half}$.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 \u2014 the V-groove\u2019s normal-force decomposition, walls drawn true to scale at $20°$ each side of the vertical (included $40°$). Each wall\u2019s normal $N$ is perpendicular to the wall and larger than the radial squeeze it belongs to: $N = T/(2 \\sin 20°) = 1.461902\\,T$. The radial resultant of the pair is $2N \\sin 20°$ \u2014 exactly the flat-belt squeeze \u2014 while the friction rides on the FULL $N$ on each wall. That difference is the wedge action.',
      svg: mech4CGroove({ aria: 'A V-belt groove cross section with walls at twenty degrees each side of vertical: the belt wedge sits between them, each wall pushes with normal force N perpendicular to the wall, and the radial resultant of the pair is two N sin twenty degrees pointing away from the apex.' }),
    },
    {
      kind: 'para',
      text: 'Price it with the chapter\u2019s numbers: groove half-angle $20°$, $\\mu = 0.25$. Then $\\mu\\prime = 0.25/\\sin 20° = 0.25/0.342020 = 0.730951$ \u2014 the groove nearly TRIPLES the working coefficient. The traction ratio follows: $e^{\\mu\\prime\\pi} = 9.937849$ against the flat belt\u2019s $2.193280$ at the same $\\mu$ \u2014 a factor of $9.937849/2.193280 = 4.531044$. Four and a half times the traction from a wedge of sandpaper-angle geometry. That is why automotive accessory belts, machine-tool drives and compressor drives are V-belts: the same small pulleys and the same pre-tension transmit several times the power.',
    },
    {
      kind: 'para',
      text: 'The trade priced honestly: the wedge\u2019s extra normal force means extra bearing friction and HEAT, the small pulleys bend the belt through tighter arcs so the bending losses rise, and the groove must be machined and kept aligned. A V-belt is bought for traction density \u2014 grip per millimetre of width \u2014 not for efficiency; a long centre-distance drive carrying modest power is still the flat belt\u2019s territory.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Scope: where this lesson ends and the theory of machines begins',
      text: 'Everything above prices FRICTION \u2014 the grip of rope, band, face and wedge. A working belt-DRIVE system asks three further questions this lesson deliberately does not answer: where to place an IDLER to tune the wrap angles and pre-tension; how to model BELT CREEP (the elastic slip that makes the speed ratio differ slightly from the pulley ratio); and how to lay out MULTI-STAGE drives for a given overall ratio. All three belong to the theory-of-machines book\u2019s transmission chapter, cross-referenced there \u2014 the GATE syllabus lists belt-pulley once, and the honest split is friction here, transmission design there.',
    },
    /* -------------------------------------------------------------- */
    /* 9. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'para',
      text: 'Three illustrations close the loop between the law and the machines: the capstan derivation carried all the way to the dock, the band brake priced end to end from torque capacity to actuating force, and the clutch integrated under both wear assumptions. Each is worked in the full chain \u2014 given, law, arithmetic, receipt, verdict \u2014 because these are the three chains the examination repeats, and each closes on a receipt the reader can check by hand.',
    },
    {
      kind: 'example',
      title: 'Worked Illustration 1 \u2014 the capstan law, from the element to the dock: a rope wrapped three times around a capstan drum at \u03bc = 0.15; the docker sustains a 500 N pull. Derive the grip and find the ship load it holds at the verge of slipping.',
      steps: [
        'Sol. Cut out the element of rope spanning a small angle $d\\theta$ of the third wrap: the tensions $T$ and $T + dT$ at its ends differ in direction by $d\\theta$, so equilibrium across the tangent gives $dN = T\\, d\\theta$ (the $dT\\, d\\theta$ product is second-order and dies), and equilibrium along the tangent gives $dF = dT$ \u2014 the friction under the element carries the whole tension difference.',
        'Now, at the verge of slipping the Coulomb limit of Lesson 4.1 holds at every point of the contact, with the same \u03bc for rope and drum: $dT = \\mu\\, dN = \\mu T\\, d\\theta$.',
        'Separate the variables and integrate over the whole contact: $\\int_{T_2}^{T_1} \\frac{dT}{T} = \\mu \\int_0^{\\beta} d\\theta$, so $\\ln\\frac{T_1}{T_2} = \\mu\\beta$ and the capstan law reads $T_1/T_2 = e^{\\mu\\beta}$.',
        'So, the numbers: three wraps is $\\beta = 3 \\times 2\\pi = 6\\pi$ rad and the exponent is $0.15 \\times 6\\pi = 2.827433$; the ratio is $e^{2.827433} = 16.902024$.',
        'The docker\u2019s 500 N pull is the slack side, so the ship\u2019s load on the tight side is $T_1 = 500 \\times 16.902024 = 8451.012086$ N \u2014 about 8.45 kN held by half a kilonewton of arm force.',
        'Check the honesty of the exponential: one wrap alone gives $e^{0.15\\pi} = 1.601978$ (a hold of about 801 N); the third wrap multiplies that ratio by $e^{0.3\\pi} = 2.566332$ \u2014 wrap is bought in multiplications, not additions.',
        'Hence the grip is $T_1/T_2 = 16.902024$ and the 500 N pull holds 8451.012086 N \u2248 8.45 kN at the verge of slipping.',
      ],
      answer: '$T_1/T_2 = e^{0.15 \\times 6\\pi} = 16.902024$; the 500 N pull holds $T_1 = 8451.012086$ N \u2248 8.45 kN',
    },
    {
      kind: 'example',
      title: 'Worked Illustration 2 \u2014 the band brake end to end: a drum of radius 200 mm must be braked with 600 N·m; the band wraps 270° on \u03bc = 0.3; the slack end anchors at the lever pivot, the tight side pins the lever 80 mm along, and the actuator works at 400 mm. Find the tensions and the actuating force.',
      steps: [
        'Sol. Convert the capacity into a tension difference: the braking torque is the drum torque $(T_1 - T_2)\\, r$, so $T_1 - T_2 = 600/0.2 = 3000$ N \u2014 an exact rational, and the receipt every later step must close on.',
        'Convert the wrap: $270° = 1.5\\pi = 4.712389$ rad. The capstan law prices the ratio: $T_1/T_2 = e^{0.3 \\times 1.5\\pi} = e^{1.413717} = 4.111207$.',
        'Solve the pair: substituting $T_1 = 4.111207\\, T_2$ into the difference gives $(4.111207 - 1)\\, T_2 = 3000$, so $T_2 = 3000/3.111207 = 964.255950$ N.',
        'So, the tight side: $T_1 = 4.111207 \\times 964.255950 = 3964.255950$ N, and the receipt closes exactly: $T_1 - T_2 = 3000.000000$ N \u2014 the asymmetry is the exponential\u2019s signature.',
        'Now, the lever: with the slack end anchored at the pivot the lever feels only the tight side; moments about the pivot give $F_{act} \\cdot L = T_1 \\cdot a$, so $F_{act} = 3964.255950 \\times 0.08/0.4 = 792.851190$ N.',
        'Check back up the chain: $(T_1 - T_2) \\times 0.2 = 3000 \\times 0.2 = 600$ N·m \u2014 the capacity the band was sized for \u2014 and the actuator supplies one fifth of the tight-side tension, the 5:1 lever arm\u2019s whole worth.',
        'Hence $T_2 = 964.255950$ N, $T_1 = 3964.255950$ N and $F_{act} = 792.851190$ N.',
      ],
      answer: '$T_2 = 964.255950$ N, $T_1 = 3964.255950$ N, $F_{act} = 792.851190$ N',
    },
    {
      kind: 'example',
      title: 'Worked Illustration 3 \u2014 the disc clutch under both wear assumptions: \u03bc = 0.25, W = 2000 N axial, r\u2092 = 100 mm, r\u1d62 = 60 mm. Find the torque under uniform wear and under uniform pressure, the design spread, and the two-pair total.',
      steps: [
        'Sol. Uniform wear takes $p\\, r = $ constant, and the integrated friction collapses to \u03bcW acting at the mean radius: $T = \\mu W (r_o + r_i)/2 = 0.25 \\times 2000 \\times (0.100 + 0.060)/2 = 0.25 \\times 2000 \\times 0.080 = 40$ N·m exactly.',
        'Uniform pressure takes $p = $ constant: $T = \\tfrac{2}{3}\\,\\mu W\\, \\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2}$, and the radius factor in exact rational metres is $(0.1^3 - 0.06^3)/(0.1^2 - 0.06^2) = 0.000784/0.0064 = 49/400 = 0.1225$ m.',
        'So, the pressure torque: $T = \\tfrac{2}{3} \\times 0.25 \\times 2000 \\times 0.1225 = 40.833333$ N·m exactly \u2014 $245/6$, the engine\u2019s rational receipt.',
        'Now, the design spread: $40.833333 - 40 = 0.833333$ N·m, which is 2.083333 percent of the wear value \u2014 and the pressure answer is the optimistic one, because constant pressure weights the long-arm outer annulus more heavily than a worn face ever does.',
        'Decide: the face will run in, a run-in face wears to $p\\, r = $ constant, so the uniform-wear value of 40 N·m is the honest design torque; specifying on pressure ships a clutch two percent weak on day one.',
        'Check the multi-plate rule: every interface of a stack feels the full axial W (it is transmitted through the plates), so $n$ pairs carry $n$ times the torque \u2014 two pairs close at $2 \\times 40 = 80$ N·m exactly.',
        'Hence $T_{wear} = 40$ N·m, $T_{pressure} = 40.833333$ N·m (245/6), a 2.083333 percent spread, and 80 N·m for two pairs.',
      ],
      answer: '$T_{wear} = 40$ N·m; $T_{pressure} = 40.833333$ N·m (245/6); two pairs: 80 N·m',
    },
    {
      kind: 'example',
      title: 'Worked Illustration 4 \u2014 the flat-belt drive at maximum power: two equal 300 mm pulleys at 1000 rpm, \u03bc = 0.25, rated tension T\u2098\u2090\u2093 = 1200 N, \u03b2 = \u03c0 on each pulley. Find the tensions, the belt speed and the maximum transmissible power.',
      steps: [
        'Sol. State the double verge: the tight side rides at the belt\u2019s rating, $T_1 = T_{max} = 1200$ N, AND the capstan law holds at the slip verge \u2014 maximum power rides on both conditions simultaneously.',
        'The ratio: equal pulleys split the wrap exactly, so $\\beta = \\pi$ and $T_1/T_2 = e^{0.25\\pi} = 2.193280$.',
        'The slack side: $T_2 = 1200/2.193280 = 547.125753$ N, and the tension difference is $\\Delta T = 1200 - 547.125753 = 652.874247$ N.',
        'The belt speed: $\\omega = 2\\pi \\times 1000/60 = 104.719755$ rad/s and $v = \\omega r = 104.719755 \\times 0.15 = 15.707963$ m/s.',
        'So, the power: $P = \\Delta T \\times v = 652.874247 \\times 15.707963 = 10255.324685$ W \u2014 about 10.26 kW from a belt whose tight side carries only 1200 N.',
        'Now, the torque at the driven shaft: $(T_1 - T_2)\\, r = 652.874247 \\times 0.15 = 97.931137$ N·m \u2014 the drum-torque line of the holding section, now doing useful work.',
        'Check the second route: $P = T \\cdot \\omega = 97.931137 \\times 104.719755 = 10255.324685$ W \u2014 the two independent routes agree to better than $10^{-9}$; a belt-drive answer that fails one of them has a wrong tension.',
        'Read the slack-side share honestly: $T_2/T_1 = 0.455938$, so at most 54.4 percent of the rated tension is ever delivered as net force \u2014 the rest returns as pre-tension, which is why drives are tensioned before they are loaded.',
        'Hence $T_2 = 547.125753$ N, $\\Delta T = 652.874247$ N, $v = 15.707963$ m/s and $P_{max} = 10255.324685$ W \u2248 10.26 kW.',
      ],
      answer: '$T_2 = 547.125753$ N; $\\Delta T = 652.874247$ N; $v = 15.707963$ m/s; $P_{max} = 10255.324685$ W \u2248 10.26 kW',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Five habits that carry the belt-friction marks',
      text: '(1) T1 is ALWAYS the tight side \u2014 the larger tension, the side the load pulls or the actuator fights from; label it on the free-body diagram before computing, because every later formula speaks of T1 first. (2) \u03b2 is in RADIANS: $180° = \\pi$, $270° = 1.5\\pi$; entering degrees into the exponent is the classic lost mark \u2014 convert first, then exponentiate. (3) On unequal pulleys the SMALLER contact angle governs: compute $\\alpha$ with $\\sin\\alpha = (D - d)/(2C)$, subtract twice it on the small pulley, and check that one first \u2014 the large pulley\u2019s generous wrap is a bystander. (4) Torque capacity is $(T_1 - T_2)\\, r$: convert the moment to a tension difference before touching the exponential, and carry the difference as an exact receipt. (5) A run-in clutch is a UNIFORM WEAR clutch, $T = \\mu W (r_o + r_i)/2$; the uniform-pressure formula is the optimistic new-face bound, not the design value.',
    },
    /* -------------------------------------------------------------- */
    /* 10. graded exercises (15, L1-L6, full Cengage chains)           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Graded Exercises' },
    {
      kind: 'para',
      text: 'The fifteen exercises below are graded L1 to L6 \u2014 recognition, one-law applications, two-stage designs, and the honest scope read. Work each with the discipline the lesson taught: convert the wrap to radians first, carry the receipts (tension differences that close exactly, powers that close by two routes), and state the verdict with its units. A full solution chain follows every question in the Cengage manner, and four of the solutions carry the diagram to reproduce in an examination book. The levels are the marking ladder: L1 asks for a single law read off the given numbers; L2 chains one law with one conversion; L3 designs \u2014 a brake from a capacity, a clutch under a second assumption, a drive with unequal wraps; L4 multiplies a capacity or traces a receipt across questions; L5 prices a whole machine \u2014 a drive\u2019s power, a capstan\u2019s hold and its inverse; L6 designs within a budget or reads the honest scope of the subject.',
    },
    {
      kind: 'exercises',
      title: 'Exercises \u2014 belt friction, band brakes, clutches and belt drives',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A mooring rope wraps a bollard through 180° with \u03bc = 0.20 between rope and bollard. Compute the tension ratio at the verge of slipping, and the ratio a full turn (360°) would give at the same coefficient.',
              solution: [
                'Sol. Convert the wrap to radians first: 180° = \u03c0 rad. The capstan law gives $T_1/T_2 = e^{\\mu\\beta} = e^{0.2\\pi} = 1.874456$.',
                'Read it: the tight side carries 87.4 percent more than the slack side across a half turn at this coefficient \u2014 the exponential\u2019s work in a single wrap.',
                'A full turn doubles the exponent: $e^{0.2 \\times 2\\pi} = e^{0.4\\pi} = (e^{0.2\\pi})^2 = 1.874456^2 = 3.513586$ \u2014 doubling the wrap SQUARES the ratio.',
                'Check the radian discipline: entering 180 instead of \u03c0 would give $e^{36}$, a number ten orders of magnitude too large \u2014 the classic examination error the radian rule exists to prevent.',
                'So, the same bollard at \u03bc = 0.25 would give $e^{0.25\\pi} = 2.193280$ \u2014 roughness multiplies the exponent exactly as wrap does, which is why riggers both add turns and add friction.',
                'Hence the half-turn ratio is 1.874456 and the full-turn ratio is 3.513586.',
              ],
              answer: '$e^{0.2\\pi} = 1.874456$; a full turn: $e^{0.4\\pi} = 3.513586$',
            },
            {
              q: 'A belt wraps TWO complete turns around a driven shaft guard with \u03bc = 0.30. Find the tension ratio at the verge of slipping, and the percentage by which it exceeds the single-wrap ratio.',
              solution: [
                'Sol. Two complete turns is $\\beta = 2 \\times 2\\pi = 4\\pi$ rad; the exponent is $0.3 \\times 4\\pi = 3.769911$.',
                'The ratio: $T_1/T_2 = e^{3.769911} = 43.376212$ \u2014 the tight side carries forty-three times the slack side.',
                'One wrap at the same \u03bc gives $e^{0.3\\pi} = 2.566332$; the two-wrap ratio exceeds it by the factor $e^{0.3 \\times 3\\pi} = 16.902024$ \u2014 three extra half-wraps multiply, they do not add.',
                'As a percentage: $(43.376212 - 2.566332)/2.566332 \\times 100 = 1590.2$ percent \u2014 no linear force law behaves like this.',
                'Check the doubling law: four turns would give $e^{0.3 \\times 8\\pi} = (43.376212)^2 = 1881.495783$ \u2014 the exponential\u2019s honesty priced once more, each extra wrap multiplying what is already there.',
                'Hence the two-wrap ratio is 43.376212, about 1590.2 percent above the single wrap.',
              ],
              answer: '$e^{0.3 \\times 4\\pi} = 43.376212$ (1590.2 percent above the single wrap)',
            },
            {
              q: 'A V-belt runs in a groove of half-angle 15° with \u03bc = 0.20 on each wall. Compute the effective (groove-multiplied) coefficient \u03bc\u2032 and the half-turn traction ratio, and compare with the flat belt at the same \u03bc.',
              solution: [
                'Sol. The groove wedge multiplies the coefficient by $1/\\sin(\\text{half-angle})$: $\\mu^{\\prime} = 0.20/\\sin 15° = 0.20/0.258819 = 0.772741$.',
                'The wedge nearly quadruples the working coefficient \u2014 each wall\u2019s normal force exceeds the radial squeeze it belongs to, and the friction rides on the FULL normal.',
                'The traction ratio over half a turn: $e^{\\mu^{\\prime}\\pi} = e^{0.772741\\pi} = 11.332066$.',
                'The flat belt at the same \u03bc gives $e^{0.2\\pi} = 1.874456$; the groove multiplies the grip by $11.332066/1.874456 = 6.05$.',
                'Hence \u03bc\u2032 = 0.772741 and the V-belt\u2019s half-turn ratio is 11.332066, six times the flat belt\u2019s.',
              ],
              answer: '$\\mu^{\\prime} = 0.20/\\sin 15° = 0.772741$; half-turn ratio $11.332066$ (6.05\u00d7 the flat belt)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A 3 kN load hangs from the tight side of a rope wrapped one half-turn (\u03b2 = 180°) around a fixed drum with \u03bc = 0.30. Find the hold force at the slack end, and the percentage of the load the rope\u2019s friction carries.',
              solution: [
                'Sol. The ratio at the verge of slipping: $e^{0.3\\pi} = 2.566332$, so the hold force is $T_2 = 3000/2.566332 = 1168.983412$ N.',
                'The friction carries the rest: $3000 - 1168.983412 = 1831.016588$ N, which is 61.0 percent of the load.',
                'Check the reading: without wrap the hand would carry 100 percent of 3000 N; one half-turn at \u03bc = 0.3 cuts the hand\u2019s share to 38.97 percent.',
                'The drum pays for the friction: the bearing torque is $(T_1 - T_2)\\, r$, and a later exercise prices it at r = 200 mm.',
                'Hence the hold force is 1168.983412 N \u2014 about 39 percent of the load.',
              ],
              answer: '$T_2 = 3000/2.566332 = 1168.983412$ N',
              figures: [
                {
                  caption: 'Solution figure \u2014 the drum with the tension arc for the 3 kN hold: half a turn of contact drawn true to scale (\u03b2 = \u03c0, the orange arc), the tight side carrying 3000 N on the left and the slack side the computed hold force on the right. The ratio 2.566332 is the exponential\u2019s whole work; the rope sides hang from the exact tangent points.',
                  svg: mech4CSolDrum({ aria: 'Solution drum: a rope wraps half a turn over the top of a drum, the tight side carries three thousand newtons on the left and the slack side carries about one thousand one hundred sixty nine newtons on the right, arrows pulling away along both rope sides.' , t1: 'T1 = 3000 N (tight)', t2: 'T2 = 1168.983 N', top: 'one wrap, \u03bc = 0.3' }),
                },
              ],
            },
            {
              q: 'A disc clutch works under the uniform-wear assumption with \u03bc = 0.30, axial force W = 1500 N, outer radius 90 mm and inner radius 50 mm. Compute the torque it carries, and the mean radius the friction acts at.',
              solution: [
                'Sol. Uniform wear collapses the whole face to \u03bcW at the mean radius: $T = \\mu W (r_o + r_i)/2$.',
                'The mean radius in metres: $(0.090 + 0.050)/2 = 0.070$ m exactly.',
                'The torque: $T = 0.3 \\times 1500 \\times 0.070 = 31.5$ N·m exactly.',
                'Check by the lever law: the total friction force is \u03bcW = 450 N, and $450 \\times 0.070 = 31.5$ N·m \u2014 the same number, because the wear assumption lumps every element\u2019s friction at the mean radius.',
                'Hence T = 31.5 N·m at a mean radius of 70 mm.',
              ],
              answer: '$T = 0.3 \\times 1500 \\times 0.070 = 31.5$ N·m (mean radius 70 mm)',
              figures: [
                {
                  caption: 'Solution figure \u2014 the clutch annulus for the uniform-wear torque: outer radius 90 mm, inner radius 50 mm, the axial squeeze W = 1500 N pressing the faces together. Under p·r = constant the entire face integrates to \u03bcW acting at the mean radius (90 + 50)/2 = 70 mm, giving 31.5 N·m exactly.',
                  svg: mech4CSolAnnulus({ aria: 'Solution clutch annulus: two concentric circles with outer radius ninety millimetres and inner radius fifty millimetres, an axial force of one thousand five hundred newtons squeezing the faces, all friction lumped at the seventy millimetre mean radius under the uniform wear assumption.', wTxt: 'W = 1500 N axial', roTxt: 'ro = 90 mm', riTxt: 'ri = 50 mm', note: 'uniform wear at 70 mm' }),
                },
              ],
            },
            {
              q: 'The chapter\u2019s band brake (drum radius 200 mm, capacity 600 N·m, wrap 270°, \u03bc = 0.3, so T1 = 3964.255950 N and T2 = 964.255950 N) has its slack end anchored at the lever pivot, its tight side pinned 80 mm along the lever, and its actuator working at 400 mm. Compute the actuating force, and the force the SAME lever would need with the tight end anchored at the pivot instead.',
              solution: [
                'Sol. With the slack end anchored at the pivot, the lever\u2019s moment equation feels only the tight side: $F_{act} \\cdot L = T_1 \\cdot a$ about the pivot.',
                'Numbers: $F_{act} = T_1 \\times a/L = 3964.255950 \\times 0.08/0.4 = 792.851190$ N \u2014 the 5:1 arm does the work.',
                'The reversed anchoring (tight end at the pivot) puts the SLACK side on the lever: $F_{act} = T_2 \\times 0.08/0.4 = 964.255950 \\times 0.2 = 192.851190$ N.',
                'So, the 610 N difference is the self-energising price: anchoring the slack end lets the drum\u2019s drag pull the band toward its own tight side, and the grip helps hold the setting as the lining wears \u2014 the steadier brake costs the larger actuator.',
                'Hence 792.851190 N with the slack end anchored, against 192.851190 N reversed.',
              ],
              answer: '$F_{act} = 3964.255950 \\times 0.08/0.4 = 792.851190$ N (reversed anchoring: 192.851190 N)',
              figures: [
                {
                  caption: 'Solution figure \u2014 the band-brake lever geometry: the pivot takes the anchored slack end, the tight side pulls the pin at a = 80 mm with 3964.255950 N, and the actuator at L = 400 mm answers with 792.851190 N. Moments about the pivot kill the pivot reaction and leave F_act·L = T1·a.',
                  svg: mech4CSolLever({ aria: 'Solution band brake lever: a horizontal lever on a pivot, the tight band side pulling up on a pin eighty millimetres along the lever with about three thousand nine hundred sixty four newtons, and the actuator pressing down four hundred millimetres from the pivot with about seven hundred ninety three newtons; the moment equation about the pivot balances the two.' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Design a simple band brake: the drum of radius 150 mm must resist 450 N·m; the band wraps 180° with \u03bc = 0.35; the slack end anchors at the pivot. Find the tension difference, the capstan ratio, and both band tensions.',
              solution: [
                'Sol. The tension difference is exact: $\\Delta T = 450/0.15 = 3000$ N \u2014 the torque capacity divided by the drum radius.',
                'The wrap in radians: $180° = \\pi$; the ratio is $e^{0.35\\pi} = 3.002837$.',
                'Solve the pair: $(ratio - 1)\\, T_2 = 3000$, so $T_2 = 3000/(3.002837 - 1) = 1497.875443$ N.',
                'So, the tight side: $T_1 = T_2 + \\Delta T = 1497.875443 + 3000 = 4497.875443$ N, and the receipt closes: $T_1 - T_2 = 3000.000000$ N.',
                'Check the torque back: $3000 \\times 0.15 = 450$ N·m \u2014 the capacity the band was sized for.',
                'Hence \u0394T = 3000 N, ratio 3.002837, T2 = 1497.875443 N and T1 = 4497.875443 N.',
              ],
              answer: '$\\Delta T = 3000$ N; ratio $3.002837$; $T_2 = 1497.875443$ N, $T_1 = 4497.875443$ N',
            },
            {
              q: 'Recompute the clutch of the L2 set (\u03bc = 0.30, W = 1500 N, r\u2092 = 90 mm, r\u1d62 = 50 mm) under the uniform-pressure assumption, and reconcile the two answers.',
              solution: [
                'Sol. Uniform pressure integrates the constant p over the annulus: $T = \\tfrac{2}{3}\\,\\mu W\\, \\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2}$.',
                'The radius factor in exact rational metres: $(0.09^3 - 0.05^3)/(0.09^2 - 0.05^2) = (0.000729 - 0.000125)/(0.0081 - 0.0025) = 0.000604/0.0056 = 151/1400$ m.',
                'The torque: $T = \\tfrac{2}{3} \\times 0.3 \\times 1500 \\times 151/1400 = 453/14 = 32.357143$ N·m.',
                'Now, reconcile: the wear answer was 31.5 N·m, so the pressure assumption prices the SAME clutch $32.357143 - 31.5 = 0.857143$ N·m higher \u2014 2.72 percent \u2014 because constant pressure weights the long-arm outer annulus more heavily than the worn face ever does.',
                'Hence T = 32.357143 N·m under uniform pressure against 31.5 N·m under uniform wear \u2014 the pressure figure is the optimistic bound, not the design value.',
              ],
              answer: '$T = 453/14 = 32.357143$ N·m (2.72 percent above the wear value)',
            },
            {
              q: 'An open flat belt connects pulleys of D = 300 mm and d = 150 mm with centre distance C = 450 mm. Compute the contact angles on both pulleys, and state which one governs slip.',
              solution: [
                'Sol. The leave angle: $\\sin\\alpha = (D - d)/(2C) = 0.150/0.900 = 1/6$, so $\\alpha = \\arcsin(1/6) = 9.594068°$ \u2014 the same arcsin(1/6) family as the chapter\u2019s 400/200/600 drive, because halving all three lengths leaves the ratio untouched.',
                'The small pulley is touched over $\\beta_{small} = 180° - 2\\alpha = 180° - 19.188136° = 160.811864°$ (2.806696 rad).',
                'The large pulley gains what the small one loses: $\\beta_{large} = 180° + 19.188136° = 199.188136°$ (3.476489 rad).',
                'Check the partition: $160.811864° + 199.188136° = 360°$ \u2014 the belt is inextensible, so the two wraps share the full turn between them.',
                'Slip is governed by the SMALLER wrap: the small pulley\u2019s 160.811864° sets the traction ratio, and every drive calculation starts there \u2014 the large pulley\u2019s generous wrap is a bystander.',
                'Hence the contact angles are 160.811864° and 199.188136°, and the small pulley governs.',
              ],
              answer: '$\\alpha = 9.594068°$; $160.811864°$ (small pulley) and $199.188136°$ (large pulley)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The clutch of the L2/L3 set is rebuilt as a multi-plate unit with THREE pairs of friction surfaces (\u03bc = 0.30, W = 1500 N, r\u2092 = 90 mm, r\u1d62 = 50 mm, uniform wear). Compute the total torque capacity, and explain why pairs multiply linearly.',
              solution: [
                'Sol. In a multi-plate stack the axial force is transmitted THROUGH the plates, so every one of the interfaces feels the full W \u2014 the interfaces share the axial load the way series resistors share current, not the way parallel springs share force.',
                'Each interface therefore carries the uniform-wear torque of the L2 exercise: $T_{pair} = 0.3 \\times 1500 \\times 0.070 = 31.5$ N·m.',
                'The capacities add: $T_{total} = 3 \\times 31.5 = 94.5$ N·m exactly.',
                'Check against the lesson\u2019s two-pair witness: $2 \\times 40 = 80$ N·m for the chapter clutch \u2014 the same linear rule, $n$ pairs for $n$ times the torque on the same axial squeeze.',
                'Hence the three-pair clutch carries 94.5 N·m.',
              ],
              answer: '$T = 3 \\times 31.5 = 94.5$ N·m',
            },
            {
              q: 'For the hold of the L2 set (3 kN load, \u03b2 = \u03c0, \u03bc = 0.3, hold 1168.983412 N), find the torque the fixed drum\u2019s bearings must carry when the drum radius is 200 mm, and explain where that torque goes if the drum is released to spin.',
              solution: [
                'Sol. The rope\u2019s tension difference presses the torque into the drum: $M = (T_1 - T_2)\\, r$.',
                'Numbers: $M = (3000 - 1168.983412) \\times 0.2 = 1831.016588 \\times 0.2 = 366.203318$ N·m.',
                'Now, the bearings must carry it: a fixed drum passes the full friction torque to its mounting, which is why capstan posts and bollards are massive \u2014 the free-body habit of the frames lesson applies to drums exactly as to levers.',
                'If the drum were released, it would spin up while the rope still slipped, and the same $(T_1 - T_2)\\, r$ would go into accelerating the drum instead of into the bearings \u2014 friction torque does not vanish, it moves to whatever pays for it.',
                'Hence the bearing torque is 366.203318 N·m.',
              ],
              answer: '$M = (3000 - 1168.983412) \\times 0.2 = 366.203318$ N·m',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A flat-belt drive has two equal 200 mm pulleys at 1200 rpm, \u03bc = 0.30 and a rated tight-side tension T\u2098\u2090\u2093 = 800 N, with \u03b2 = \u03c0 on each pulley. Compute T2, the tension difference, the belt speed, the maximum power, the transmitted torque, and verify P = T\u00b7\u03c9.',
              solution: [
                'Sol. The traction ratio: $e^{0.3\\pi} = 2.566332$, so the slack side is $T_2 = 800/2.566332 = 311.728910$ N and the difference is $\\Delta T = 800 - 311.728910 = 488.271090$ N.',
                'The belt speed: $\\omega = 2\\pi \\times 1200/60 = 125.663706$ rad/s and $v = \\omega r = 125.663706 \\times 0.1 = 12.566371$ m/s.',
                'The maximum power rides the double verge \u2014 T1 = T\u2098\u2090\u2093 AND slip on the verge: $P = \\Delta T \\times v = 488.271090 \\times 12.566371 = 6135.795478$ W, about 6.14 kW.',
                'The torque at the driven shaft: $(T_1 - T_2)\\, r = 488.271090 \\times 0.1 = 48.827109$ N·m.',
                'Check the second route: $P = T \\cdot \\omega = 48.827109 \\times 125.663706 = 6135.795478$ W \u2014 the two independent routes agree to better than $10^{-9}$, and a belt answer that fails one of them has a wrong tension.',
                'Hence T2 = 311.728910 N, \u0394T = 488.271090 N, v = 12.566371 m/s, P = 6135.795478 W, torque 48.827109 N·m.',
              ],
              answer: '$P = 6135.795478$ W ($T_2 = 311.728910$ N, $\\Delta T = 488.271090$ N, $v = 12.566371$ m/s)',
            },
            {
              q: 'A dock capstan is worked with 4 wraps of rope at \u03bc = 0.12; a docker can sustain a 300 N pull. What ship load can be held at the verge of slipping, and how many wraps would hold 12 kN at the same pull?',
              solution: [
                'Sol. Four wraps is $\\beta = 4 \\times 2\\pi = 8\\pi$ rad; the exponent is $0.12 \\times 8\\pi = 3.015929$.',
                'The ratio: $e^{3.015929} = 20.408040$.',
                'So, the held load: $T_1 = 300 \\times 20.408040 = 6122.412040$ N \u2014 about 6.12 kN held by a 300 N pull.',
                'The inverse design: to hold 12 kN at the same 300 N pull needs a ratio of 40, so $\\mu\\beta = \\ln 40 = 3.688879$ and $\\beta = 3.688879/0.12 = 30.740662$ rad \u2014 $30.740662/(2\\pi) = 4.89$ wraps, so specify 5 wraps and the margin is free.',
                'Check the inverse by the law\u2019s monotonicity: 5 wraps give $e^{0.12 \\times 10\\pi} = e^{3.769911} = 43.376212$, and $300 \\times 43.376212 = 13012.9$ N > 12 kN \u2014 closed with margin.',
                'Hence 6122.412040 N at 4 wraps, and 5 wraps to hold 12 kN.',
              ],
              answer: '$T_1 = 300 \\times 20.408040 = 6122.412040$ N (about 6.12 kN); 12 kN needs 5 wraps',
              figures: [
                {
                  caption: 'Solution figure \u2014 the four-wrap dock capstan: the rope coils drawn true to scale around the drum, the docker\u2019s 300 N pull on one side and the 6122.412040 N ship load on the other. Four wraps put the exponent at 0.12 \u00d7 8\u03c0 = 3.015929; the exponential\u2019s twenty-fold multiplication is the whole machine.',
                  svg: mech4CSolCapstan({ aria: 'Solution dock capstan: a drum with four coils of rope drawn as concentric rings, the docker pulling three hundred newtons on the right side and the ship load of about six thousand one hundred twenty two newtons held on the left side.', top: 'four wraps, \u03bc = 0.12', pull: 'pull = 300 N', hold: 'holds 6122.4 N' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design within a budget: the chapter\u2019s drive (equal 300 mm pulleys at 1000 rpm, \u03bc = 0.25, \u03b2 = \u03c0) must deliver exactly 2.2 kW. Find the required tension difference and the largest permissible tight-side tension T\u2098\u2090\u2093, and verify the design closes.',
              solution: [
                'Sol. The belt speed is fixed by the geometry: $v = \\omega r = (2\\pi \\times 1000/60) \\times 0.15 = 15.707963$ m/s.',
                'The required tension difference: $\\Delta T = P/v = 2200/15.707963 = 140.056350$ N.',
                'The drive\u2019s traction ceiling: at \u03bc = 0.25 and \u03b2 = \u03c0 the ratio is $e^{0.25\\pi} = 2.193280$, so $T_2 = T_1/2.193280$ and $\\Delta T = T_1 (1 - 1/2.193280) = 0.544062\\, T_1$.',
                'Invert: $T_{max} = 140.056350/0.544062 = 257.427247$ N.',
                'Check the closure: $T_2 = 257.427247/2.193280 = 117.370897$ N and $(257.427247 - 117.370897) \\times 15.707963 = 140.056350 \\times 15.707963 = 2200.000000$ W \u2014 the budget is met exactly.',
                'Hence \u0394T = 140.056350 N and T\u2098\u2090\u2093 = 257.427247 N.',
              ],
              answer: '$\\Delta T = 140.056350$ N; $T_{max} = 257.427247$ N',
            },
            {
              q: 'The scope read: a client asks your opinion on (i) where to place an idler to raise pre-tension, (ii) how to model belt creep so the speed ratio can be corrected, and (iii) how to lay out a multi-stage drive for an overall ratio of 20. State honestly which of these this lesson\u2019s friction toolkit answers, and where the rest belongs.',
              solution: [
                'Sol. This lesson priced FRICTION: the capstan exponential on the contact arc, the $(T_1 - T_2)\\, r$ torque, the clutch integrals, the groove factor. None of (i), (ii), (iii) is a friction question, and the honest answer says so before touching any of them.',
                'Idler placement tunes wrap angles and pre-tension \u2014 it changes \u03b2, but its design rules (take-up geometry, bearing loads, flat-versus-V idler choice) belong to the theory-of-machines book\u2019s transmission chapter, cross-referenced.',
                'Belt creep is ELASTIC slip: the tight side stretches more than the slack side, so the belt crawls fractionally slower over the driver than the pulley surface \u2014 an elasticity correction to the speed ratio that \u03bc and \u03b2 alone cannot price.',
                'Multi-stage layout for an overall ratio of 20 is ratio allocation across stages, minimum pulley diameters, centre distances \u2014 transmission geometry, again the theory-of-machines book.',
                'Write the memo the client can act on: this lesson supplies the grip numbers every stage of their system will assume \u2014 \u03bc, \u03b2, the $(T_1 - T_2)\\, r$ torque, the groove factor \u2014 and the transmission chapter supplies the layout rules that consume them; the two books are complementary, not redundant, and neither answers the other\u2019s questions.',
                'Hence all three are out of scope here: idler placement, belt creep and multi-stage layout belong to the transmission chapter, while this lesson owns the friction alone.',
              ],
              answer: 'None of the three: idler placement, belt creep and multi-stage layout all belong to the theory-of-machines book (cross-referenced); this lesson owns the friction alone.',
            },
          ],
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. self-check quiz                                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'What makes the capstan law so much more powerful than a lever\u2019s linear advantage?',
          options: [
            'The ratio grows EXPONENTIALLY with the product \u03bc\u03b2: doubling the wrap or the coefficient multiplies the grip by a fixed factor instead of merely adding to it',
            'The drum radius multiplies the ratio, so larger drums grip proportionally better',
            'The belt\u2019s own weight adds to the tight-side tension as it wraps',
            'The ratio grows linearly with the wrap, so long contacts accumulate grip additively',
          ],
          answer: 0,
          explain: 'The law is $T_1/T_2 = e^{\\mu\\beta}$: the exponent makes wrap purchases multiplicative \u2014 three wraps at \u03bc = 0.15 give $e^{0.9\\pi} = 16.902024$, six wraps its square. Option (b) is false: the drum radius never enters the ratio, it only sets bending and bearing loads. Option (c) is false: the derivation neglects the rope\u2019s weight and the law holds without it. Option (d) describes a linear law \u2014 the very thing the exponential is not; levers add arm length, belts multiply wrap.',
        },
        {
          q: 'The contact angle \u03b2 enters the capstan law in \u2014',
          options: [
            'degrees, matching how a protractor measures the wrap',
            'turns, with one full turn entered as 1',
            'radians, because the derivation integrates an angle and 180° must be entered as \u03c0',
            'any unit, provided the coefficient is adjusted to match',
          ],
          answer: 2,
          explain: 'The integral $\\int_0^{\\beta} d\\theta$ is taken over an angle in radians, so $e^{\\mu\\beta}$ demands \u03b2 in radians: $180° = \\pi = 3.141593$ and $270° = 1.5\\pi$. Option (a) is the classic error \u2014 entering 180 for \u03c0 inflates the exponent by the factor $180/\\pi \\approx 57.3$ and the ratio by $e^{53.6}$. Option (b) has the right instinct but the wrong constant: the exponent is dimensionless through radians, not turns. Option (d) is false \u2014 \u03bc is a property of the pair of surfaces, not a unit conversion.',
        },
        {
          q: 'An open belt runs on a large pulley and a small pulley. Which contact angle sets the drive\u2019s traction ratio?',
          options: [
            'the average of the two contact angles',
            'the SMALLER contact angle \u2014 the small pulley\u2019s wrap, where slip threatens first',
            'the larger contact angle, since the big pulley does more of the gripping',
            'either one, because both pulleys always see exactly 180°',
          ],
          answer: 1,
          explain: 'The capstan ratio is monotone in \u03b2, so the smaller wrap gives the smaller ceiling: on the chapter\u2019s 400/200/600 drive the small pulley sees 160.811864° against the large pulley\u2019s 199.188136°, and the small one slips first \u2014 option (b). Option (a) averages away the very asymmetry that governs. Option (c) trusts the bystander. Option (d) is true only for equal pulleys; a stepped drive always splits the wrap unevenly through the leave angle $\\alpha$.',
        },
        {
          q: 'A run-in disc clutch should be sized with \u2014',
          options: [
            'the uniform-pressure formula, because clutches ship unworn',
            'the capstan law applied at the mean radius',
            'the tight-side tension times the mean radius',
            'the uniform wear formula $T = \\mu W (r_o + r_i)/2$ \u2014 the mean-radius torque the face actually carries once it has run in',
          ],
          answer: 3,
          explain: 'Wear depth scales with the frictional work p \u00d7 sliding distance, and the sliding distance grows with r, so a used face settles to p·r = constant and its torque collapses to \u03bcW at the mean radius \u2014 option (d). Option (a) is the optimistic new-face bound: 40.833333 N·m against 40 here, two percent weak the day the clutch runs in. Option (b) mixes laws \u2014 a clutch wraps through ZERO angle, so the capstan exponential never applies. Option (c) confuses the drum-torque line $(T_1 - T_2)\\, r$ with the clutch\u2019s $\\mu W (r_o + r_i)/2$.',
        },
        {
          q: 'At maximum power a belt drive transmits \u2014',
          options: [
            'the full tight-side tension times the belt speed, $T_1 v$',
            'zero power, because the belt is on the verge of slipping',
            'the slack-side tension times the belt speed, $T_2 v$',
            'the difference between tight and slack tension times the belt speed, $P = (T_1 - T_2)\\, v$, equal to $(T_1 - T_2)\\, r\\, \\omega$',
          ],
          answer: 3,
          explain: 'Power is net force times speed: the tight side delivers $T_1 v$ to the driven pulley while the slack side takes $T_2 v$ back, so the transmitted power is $(T_1 - T_2)\\, v$ \u2014 option (d); the chapter drive closes at $652.874247 \\times 15.707963 = 10255.324685$ W by both routes. Option (a) counts the return tension as useful work. Option (b) mistakes the slip verge for zero delivery \u2014 the verge is where power is MAXIMUM for the given rated tension. Option (c) is the returned fraction, not the transmitted one.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. terms + formula cards                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Terms and formulas to carry forward' },
    {
      kind: 'terms',
      items: [
        { term: 'tight side (T1)', def: 'The side of a rope, belt or band carrying the LARGER tension; at the verge of slipping it is the side the load pulls or the actuator fights from. Every ratio, torque and power formula in this lesson speaks of T1 first, which is why the free-body diagram is labelled before any computing.' },
        { term: 'slack side (T2)', def: 'The side carrying the smaller tension \u2014 the holding hand\u2019s pull, the anchored band end, the belt\u2019s return run. The capstan law says how small T2 may be: no smaller than T1 divided by $e^{\\mu\\beta}$, and a drive\u2019s pre-tension exists to keep it from falling below that ceiling.' },
        { term: 'contact angle (\u03b2)', def: 'The total angle, in RADIANS, over which the flexible element touches the drum: half a turn is \u03c0, a full turn 2\u03c0, n wraps 2n\u03c0. It is the exponential\u2019s only geometric input \u2014 the drum radius never enters the tension ratio, it only sets bending and bearing loads.' },
        { term: 'verge of slipping', def: 'The operating point at which the friction is at its Coulomb limit everywhere along the contact, so the capstan law holds as an equality. Below the verge the tension ratio is whatever the load demands; the exponential is the CEILING the friction can support, not a law the tensions must obey.' },
        { term: 'self-energising (band brake)', def: 'The property of a band brake anchored so the drum\u2019s drag pulls the band toward its own tight side: the grip helps hold the setting as the lining wears and warms. It is bought with a larger actuating force than the reversed anchoring needs \u2014 792.851190 N against 192.851190 N in the chapter brake.' },
        { term: 'uniform wear', def: 'The design assumption p·r = constant for a clutch face that has slipped in service: wear depth grows with frictional work, so the pressure must fall as 1/r, and the torque collapses to $T = \\mu W (r_o + r_i)/2$ \u2014 \u03bcW at the mean radius. Every used clutch is a uniform-wear clutch.' },
        { term: 'uniform pressure', def: 'The assumption p = constant, honest only for a new, unworn, rigid face. It weights the long-arm outer annulus more heavily and always gives the larger, optimistic torque $T = \\tfrac{2}{3}\\mu W (r_o^3 - r_i^3)/(r_o^2 - r_i^2)$ \u2014 2.083333 percent high on the chapter clutch.' },
        { term: 'groove half-angle', def: 'Half the included angle of the V-groove the belt sits in. Each wall carries $N = T/(2 \\sin \\alpha_{half})$ and the effective coefficient becomes \u03bc\u2032 = \u03bc/sin \u03b1_half \u2014 the wedge action that buys traction density (0.730951 against 0.25 here) at the price of heat and bending loss.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The capstan law (belt friction)',
      latex: 'T_1/T_2 = e^{\\mu\\beta}\\;, \\quad \\beta \\text{ in radians}',
      note: 'At the verge of slipping; one wrap at \u03bc = 0.3 gives 2.566332. The ratio never depends on the drum radius \u2014 only on the wrap and the coefficient.',
    },
    {
      kind: 'formula',
      name: 'The torque capacity',
      latex: 'M = (T_1 - T_2)\\, r',
      note: 'The rope, band or belt presses the tension difference into the drum as a torque; a fixed drum passes it to the bearings, a rotating one to the shaft. The chapter brake: 3000 \u00d7 0.2 = 600 N·m.',
    },
    {
      kind: 'formula',
      name: 'Uniform wear (the run-in clutch)',
      latex: 'T = \\mu W\\, \\frac{r_o + r_i}{2}',
      note: 'p·r = constant; all friction at the mean radius. The chapter clutch: 0.25 \u00d7 2000 \u00d7 0.080 = 40 N·m exactly; n pairs multiply by n.',
    },
    {
      kind: 'formula',
      name: 'Uniform pressure (the new face)',
      latex: 'T = \\frac{2}{3}\\,\\mu W\\, \\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2}',
      note: 'p = constant; always the larger, optimistic answer \u2014 40.833333 N·m (245/6) against the wear value on the chapter clutch.',
    },
    {
      kind: 'formula',
      name: 'The V-belt groove factor',
      latex: '\\mu^{\\prime} = \\frac{\\mu}{\\sin \\alpha_{half}}',
      note: 'Half-angle 20° at \u03bc = 0.25 gives \u03bc\u2032 = 0.730951 and a half-turn traction ratio of 9.937849 \u2014 4.531044\u00d7 the flat belt\u2019s at the same \u03bc.',
    },
    {
      kind: 'formula',
      name: 'The belt drive\u2019s maximum power',
      latex: 'P_{max} = (T_1 - T_2)\\, v = (T_1 - T_2)\\, r\\, \\omega',
      note: 'With T1 = T\u2098\u2090\u2093 and $T_1/T_2 = e^{\\mu\\beta}$ simultaneously; the chapter drive closes at 10255.324685 W by both routes, agreeing to $10^{-9}$.',
    },
    /* -------------------------------------------------------------- */
    /* 13. the witness census                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The lesson\u2019s promise was that every number is engine-verified before it is printed. The census below collects the witnesses: the capstan ratios, the drum hold and its bearing torque, the dock capstan, the band brake\u2019s three numbers, the clutch pair, the belt drive\u2019s maximum power, the unequal wraps and the groove factor \u2014 each recomputed by exact arithmetic (Math.exp and Math.asin to six decimal places, exact rationals for the clutch), several by two independent routes that agree to $10^{-9}$.',
    },
    {
      kind: 'table',
      caption: 'The witness census \u2014 every magnitude recomputed before the prose was written; the receipts close exactly where the arithmetic is rational',
      head: ['Device', 'Given', 'Law applied', 'Witness value'],
      rows: [
        ['Rope on a drum, one wrap', '\u03bc = 0.3, \u03b2 = \u03c0', '$T_1/T_2 = e^{\\mu\\beta}$', 'ratio 2.566332'],
        ['Fixed drum holding 5 kN', '\u03bc = 0.25, \u03b2 = \u03c0, r = 250 mm', '$H = W/e^{\\mu\\beta}$; $(T_1 - T_2)\\, r$', 'hold 2279.690639 N; bearing torque 680.077340 N·m'],
        ['Dock capstan, 3 wraps', '\u03bc = 0.15, \u03b2 = 6\u03c0, 500 N pull', '$500\\, e^{0.15 \\times 6\\pi}$', 'holds 8451.012086 N \u2248 8.45 kN'],
        ['Simple band brake', '600 N·m at r = 200 mm; 270°, \u03bc = 0.3', '$\\Delta T$; $e^{\\mu\\beta}$; lever $F = T_1 a/L$', 'T2 964.255950 N; T1 3964.255950 N; F_act 792.851190 N'],
        ['Disc clutch, both assumptions', '\u03bc = 0.25, W = 2000 N, r\u2092 = 100 mm, r\u1d62 = 60 mm', 'wear vs pressure integrals', '40 N·m wear; 40.833333 N·m pressure (2.083333 percent spread)'],
        ['Flat-belt drive', '300 mm pulleys, 1000 rpm, \u03bc = 0.25, T\u2098\u2090\u2093 = 1200 N', '$P = \\Delta T \\cdot v$, cross-checked $T \\cdot \\omega$', 'P = 10255.324685 W (\u2248 10.26 kW)'],
        ['Unequal pulleys, open belt', 'D = 400, d = 200, C = 600 mm', '$\\arcsin((D - d)/2C)$', 'wraps 160.811864° and 199.188136° \u2014 the small one governs'],
        ['V-belt in a 40° groove', 'half-angle 20°, \u03bc = 0.25', '$\\mu^{\\prime} = \\mu/\\sin 20°$', '\u03bc\u2032 = 0.730951; traction \u00d74.531044 the flat belt\u2019s'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the census as a lesson about receipts. Every row closes on an exact or engine-recomputed number, and the same five magnitudes \u2014 a wrap in radians, a coefficient, a tension difference, a radius, a speed \u2014 reappear under different names: the drum hold\u2019s torque is the band brake\u2019s capacity, the band brake\u2019s tensions are the drive\u2019s tensions, the drive\u2019s power is the tension difference times the speed. One exponential law prices the bollard, the brake, the clutch face and the belt, and the honest reader can re-derive any row of the census in a page margin. The census doubles as the revision sheet: cover the witness column, recompute it from the given, and the chapter is learned.',
    },
  ],
}


