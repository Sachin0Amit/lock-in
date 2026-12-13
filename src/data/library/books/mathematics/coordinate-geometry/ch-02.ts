import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 2 "Straight Lines" (OPENED + CLOSED COMPLETE
 * by the MATHS LANE RUNS 150-152, 2026-12-10/11 — the whole chapter as a
 * five-seat authoring swarm, one lesson per seat, per
 * docs/project/RUN_PROTOCOL.md's WHOLE-CHAPTER CADENCE).
 *
 * The five seats: 2.1 'Slope and the Forms of a Line's Equation' (cg201 —
 * 11,127 words, six forms of the 3-4-5 spine line L: 3x + 4y - 12 = 0, key
 * 32042 after the RUN 151 re-key); 2.2 'Angles, Distances and Concurrency'
 * (cg202 — 13,371 words, the angle machine, the distance drop derived by
 * the two-area computation, the foot/image lambda-walk, the sign census,
 * the concurrency determinant, the amplitude band, key 42321 after the
 * RUN 153 re-key); 2.3 'The
 * Family of Lines' (cg203 — 13,980 words, the pencil L1 + lambda L2 through
 * I(3/5, 8/5), fixed-point extraction, the centroid identity, the farthest/
 * nearest sweep, the lambda-solver, ORCHESTRATOR-WRITTEN at RUN 152 after
 * nine empty agent deaths, key 40113 — the RUN 151 re-keyed reserve);
 * 2.4 'Shifting the Axes: Transformation to Origin' (cg204 — 14,796 words,
 * the translation machine, the shifted line, the invariants census, key
 * 43104); 2.5 'Rotation of Axes and the Invariants' (cg205 — 12,018 words,
 * the rotation pair, the invariants census, the cross-term honesty, the
 * chapter synthesis, key 43121).
 *
 * Quiz keys re-keyed at RUN 151 (2026-12-11) FIRST-SHIPPED-STANDS after the
 * exam-gap lane's statistics ch.3 shipped the original four tuples, and
 * 2.2 re-keyed AGAIN at RUN 153 (2026-12-13) FIRST-SHIPPED-STANDS after the
 * cs lane's data-structures B-trees lesson shipped 42311: this chapter now
 * carries 32042 / 42321 / 40113 / 43104 / 43121, all verified
 * library-free against the merged census, pairwise distinct. Harnesses at
 * close: v-cg151.ts 93/93 + v-cg204.ts 41/41 + v-cg203.ts 80/80 = 214/214.
 * Chapters 3-13 planned (ch.3 'Pair of Straight Lines' next per the
 * pointer). Lesson ids use the cg- prefix.
 */

/* ------------------------------------------------------------------ */
/* DLD slate palette — the ONLY colours permitted in every SVG below   */
/* ------------------------------------------------------------------ */
const cg201C = {
  ink: '#1e293b', // primary text
  mid: '#334155', // second-level text, heavy structure
  sec: '#64748b', // axes, secondary strokes
  light: '#94a3b8', // ticks, faint guides
  panel: '#e2e8f0', // panel fills
  blue: '#2563eb', // structure: the line itself
  green: '#059669', // drops, run/rise staircases, secondary structure
  violet: '#7c3aed', // accent: points, moving elements
  amber: '#d97706', // key pinned values
  red: '#dc2626', // right angles, warnings
  white: '#ffffff', // only inside filled bars / paint-order halos
}
const cg201Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg201 SVG helpers (plain text only — no $, minus is U+2212, no      */
/* carets; the halo variant strokes white BEHIND the glyph)            */
/* ------------------------------------------------------------------ */
const cg201Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg201C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg201Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg201Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg201C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg201Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg201C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg201Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg201C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg201Dot = (x: number, y: number, color = cg201C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg201Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg201Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords) */
const cg201Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = cg201C.amber, w = 1.8, ccw = false,
): string => {
  const q = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = q(a1)
  const [x2, y2] = q(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

const cg201RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = cg201C.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg201Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg201Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg201C.violet, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg201Line(sx, sy, ex, ey, color, w, dash) + cg201Head(x2, y2, ux, uy, color) +
    (both ? cg201Head(x1, y1, -ux, -uy, color) : '')
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const cg201Badge = (x: number, y: number, s: string, ring = cg201C.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${cg201C.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg201Font}" font-size="11.5" fill="${cg201C.ink}" text-anchor="middle" font-weight="700">${s}</text>`

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg201Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the slope staircase on (1,2) -> (4,6): run 3,      */
/* rise 4, m = 4/3. u = 44 px, origin (150, 428)                       */
/* ------------------------------------------------------------------ */
const cg201F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 428, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE SLOPE STAIRCASE — RUN 3, RISE 4, m = 4/3 (TRUE TO SCALE)', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(56, OY, 706, OY, cg201C.sec, 2.4))
  p.push(cg201Head(710, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 468, OX, 56, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 52, 0, -1, cg201C.sec))
  p.push(cg201Txt(716, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(64, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 62, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 466, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  // ticks
  for (const k of [-1, 1, 2, 3, 4, 5, 6, 7]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, k < 0 ? '−1' : `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line itself: y = 2 + (4/3)(x − 1), from (−1, −2/3) to (5.875, 8.5)
  p.push(cg201Line(X(-1), Y(-2 / 3), X(5.875), Y(8.5), cg201C.blue, 3))
  p.push(cg201Txt(560, 120, 'y = 2 + (4/3)(x − 1)', 12.5, cg201C.blue, 'middle', '700'))
  // the staircase: run then rise
  p.push(cg201Poly([[X(1), Y(2)], [X(4), Y(2)], [X(4), Y(6)]], cg201C.panel, 0.75, cg201C.green, 2.2, '6 4'))
  p.push(cg201RA(X(4), Y(2), -1, 0, 0, 1, 9, cg201C.red))
  p.push(cg201Txt(X(2.5), Y(2) + 20, 'run = 4 − 1 = 3', 12, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(X(4) + 12, Y(4), 'rise = 6 − 2 = 4', 12, cg201C.green, 'start', '700'))
  // witnesses
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 5.5))
  p.push(cg201Txt(X(1) - 10, Y(2) + 18, 'A (1, 2)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(4), Y(6), cg201C.violet, 5.5))
  p.push(cg201Txt(X(4) + 12, Y(6) - 6, 'B (4, 6)', 12, cg201C.ink, 'start', '700'))
  // badges + reading
  p.push(cg201Badge(560, 190, '1', cg201C.green))
  p.push(cg201Txt(584, 195, 'run = Δx = 3', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(560, 240, '2', cg201C.green))
  p.push(cg201Txt(584, 245, 'rise = Δy = 4', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(560, 290, '3', cg201C.amber))
  p.push(cg201Txt(584, 295, 'm = Δy/Δx = 4/3', 11.5, cg201C.ink, 'start', '700'))
  // footnotes
  p.push(cg201Txt(380, 492, 'slope = rise/run counted along the staircase: 4 up for every 3 across — the same 4/3 from ANY pair on the line', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 504, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the point-slope construction: P(x, y) sliding on   */
/* the 4/3 line through (1, 2); the ratio (y−2)/(x−1) held at 4/3.     */
/* u = 40 px, origin (140, 430)                                        */
/* ------------------------------------------------------------------ */
const cg201F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 140, OY = 430, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE POINT–SLOPE CONSTRUCTION — (y − 2)/(x − 1) = 4/3 FOR EVERY P ON THE LINE', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(48, OY, 716, OY, cg201C.sec, 2.4))
  p.push(cg201Head(720, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 470, OX, 52, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 48, 0, -1, cg201C.sec))
  p.push(cg201Txt(726, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(56, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 60, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 468, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [1, 2, 3, 4, 5, 6, 7]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line: y = 2 + (4/3)(x − 1) from (−0.75, 0) to (6.25, 9)
  p.push(cg201Line(X(-0.75), Y(0), X(6.25), Y(9), cg201C.blue, 3))
  p.push(cg201Txt(600, 100, 'the fixed point (1, 2)', 12, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(600, 116, 'and slope 4/3 pin the line', 12, cg201C.blue, 'middle', '700'))
  // the construction at P(5.5, 8)
  p.push(cg201Poly([[X(1), Y(2)], [X(5.5), Y(2)], [X(5.5), Y(8)]], cg201C.panel, 0.7, cg201C.green, 2, '6 4'))
  p.push(cg201RA(X(5.5), Y(2), -1, 0, 0, 1, 9, cg201C.red))
  p.push(cg201Txt(X(3.25), Y(2) + 20, 'x − 1 (run)', 12, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(X(5.5) + 10, Y(5), 'y − 2 (rise)', 12, cg201C.green, 'start', '700'))
  // points
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 6))
  p.push(cg201Txt(X(1) - 10, Y(2) + 20, 'P₁ (1, 2) — FIXED', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(5.5), Y(8), cg201C.violet, 6))
  p.push(cg201Txt(X(5.5) + 12, Y(8) - 4, 'P(x, y) — SLIDING', 12.5, cg201C.ink, 'start', '700'))
  p.push(cg201Arrow(X(5.5) + 6, Y(8) + 8, X(6.9), Y(8) + 34, cg201C.violet, 2))
  p.push(cg201Txt(X(6.9) + 8, Y(8) + 40, 'every landing keeps the ratio', 11, cg201C.violet, 'start', '600'))
  // the ratio callout
  p.push(cg201Badge(600, 220, 'm', cg201C.amber))
  p.push(cg201Txt(624, 226, '(y − 2)/(x − 1) = 4/3', 11.5, cg201C.ink, 'start', '700'))
  p.push(cg201Badge(600, 270, '1', cg201C.green))
  p.push(cg201Txt(624, 276, 'one point + one slope', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(600, 310, '2', cg201C.green))
  p.push(cg201Txt(624, 316, '= one whole line', 11.5, cg201C.ink, 'start', '600'))
  // footnotes
  p.push(cg201Txt(380, 494, 'the slope census: P on the line ⟺ the staircase from P₁ to P has rise/run = 4/3 — one equation, no exceptions', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 506, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the two-point determinant picture: the collinear   */
/* witness strip (1,2), (4,6), (7,10) with equal slope triangles.      */
/* u = 38 px, origin (110, 420)                                        */
/* ------------------------------------------------------------------ */
const cg201F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 110, OY = 420, u = 38
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE TWO-POINT CENSUS — THREE COLLINEAR WITNESSES, TWO EQUAL STAIRCASES', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(40, OY, 716, OY, cg201C.sec, 2.4))
  p.push(cg201Head(720, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 458, OX, 50, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 46, 0, -1, cg201C.sec))
  p.push(cg201Txt(726, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(48, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 58, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 456, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [1, 2, 3, 4, 5, 6, 7]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line: y = 2 + (4/3)(x − 1) from (−0.75, 0) to (7, 10)
  p.push(cg201Line(X(-0.75), Y(0), X(7), Y(10), cg201C.blue, 3))
  p.push(cg201Txt(560, 84, 'one line through (1, 2)', 12.5, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(560, 102, 'with slope 4/3', 12.5, cg201C.blue, 'middle', '700'))
  // two equal staircases
  p.push(cg201Poly([[X(1), Y(2)], [X(4), Y(2)], [X(4), Y(6)]], cg201C.panel, 0.75, cg201C.green, 2, '6 4'))
  p.push(cg201Poly([[X(4), Y(6)], [X(7), Y(6)], [X(7), Y(10)]], cg201C.panel, 0.75, cg201C.green, 2, '6 4'))
  p.push(cg201RA(X(4), Y(2), -1, 0, 0, 1, 8, cg201C.red))
  p.push(cg201RA(X(7), Y(6), -1, 0, 0, 1, 8, cg201C.red))
  p.push(cg201Txt(X(2.5), Y(2) + 19, 'run 3', 11.5, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(X(5.5), Y(6) + 19, 'run 3', 11.5, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(X(4) + 9, Y(4), 'rise 4', 11.5, cg201C.green, 'start', '700'))
  p.push(cg201Txt(X(7) + 9, Y(8), 'rise 4', 11.5, cg201C.green, 'start', '700'))
  // the three witnesses
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 5.5))
  p.push(cg201Txt(X(1) - 9, Y(2) + 20, 'A (1, 2)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(4), Y(6), cg201C.violet, 5.5))
  p.push(cg201Txt(X(4) - 9, Y(6) + 20, 'B (4, 6)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(7), Y(10), cg201C.violet, 5.5))
  p.push(cg201Txt(X(7) + 12, Y(10), 'C (7, 10)', 12, cg201C.ink, 'start', '700'))
  // badges
  p.push(cg201Badge(560, 180, '1', cg201C.green))
  p.push(cg201Txt(584, 185, 'slope AB = 4/3', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(560, 225, '2', cg201C.green))
  p.push(cg201Txt(584, 230, 'slope BC = 4/3 — equal', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(560, 270, '3', cg201C.amber))
  p.push(cg201Txt(584, 275, 'determinant Δ = 0', 11.5, cg201C.ink, 'start', '700'))
  // footnotes
  p.push(cg201Txt(380, 484, 'collinearity = one slope read twice: the two staircases are congruent, so the determinant certificate collapses to 0', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 496, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the intercept triangle of 2x + 3y − 12 = 0:        */
/* cuts (6, 0) and (0, 4), slope read as −b/a = −2/3.                  */
/* u = 52 px, origin (250, 430)                                        */
/* ------------------------------------------------------------------ */
const cg201F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 430, u = 52
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE INTERCEPT TRIANGLE — 2x + 3y − 12 = 0 CUTS THE AXES AT (6, 0) AND (0, 4)', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(64, OY, 712, OY, cg201C.sec, 2.4))
  p.push(cg201Head(716, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 460, OX, 52, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 48, 0, -1, cg201C.sec))
  p.push(cg201Txt(722, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(72, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 60, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 458, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [-1, 1, 2, 3, 4, 5, 6]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, k < 0 ? '−1' : `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the intercept triangle (panel) and the line, extended a little
  p.push(cg201Poly([[X(0), Y(0)], [X(6), Y(0)], [X(0), Y(4)]], cg201C.panel, 0.72, cg201C.green, 2.2))
  p.push(cg201Line(X(-1), Y(14 / 3), X(7), Y(-2 / 3), cg201C.blue, 3))
  p.push(cg201RA(OX, OY, 1, 0, 0, 1, 9, cg201C.red))
  // intercept witnesses
  p.push(cg201Dot(X(6), Y(0), cg201C.violet, 5.5))
  p.push(cg201Txt(X(6) + 10, Y(0) + 20, 'A (6, 0)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(0), Y(4), cg201C.violet, 5.5))
  p.push(cg201Txt(X(0) - 10, Y(4) - 8, 'B (0, 4)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Txt(X(3), OY + 40, 'a = 6 — the x-intercept', 12, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(OX - 14, Y(2), 'b = 4 — the y-intercept', 12, cg201C.green, 'end', '700'))
  // slope reading
  p.push(cg201Badge(600, 180, '1', cg201C.amber))
  p.push(cg201Txt(624, 186, 'slope = −b/a = −4/6', 11.5, cg201C.ink, 'start', '700'))
  p.push(cg201Badge(600, 226, '2', cg201C.green))
  p.push(cg201Txt(624, 232, 'triangle legs 6 and 4', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(600, 266, '3', cg201C.green))
  p.push(cg201Txt(624, 272, 'area = ab/2 = 12', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Txt(600, 330, 'y = −(2/3)x + 4', 12.5, cg201C.blue, 'middle', '700'))
  // footnotes
  p.push(cg201Txt(380, 492, 'two cuts, one triangle: the intercepts name where the line crosses the axes, and −b/a reads the slope without any point', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 504, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the normal form of L: 3x + 4y − 12 = 0; foot N at  */
/* p = 12/5 = 2.4 along the direction (cos α, sin α) = (3/5, 4/5);     */
/* the 3-4-5 triangle scaled by 2.4/5 (legs 1.44, 1.92). u = 64 px,    */
/* origin (300, 380)                                                   */
/* ------------------------------------------------------------------ */
const cg201F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 380, u = 64
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE NORMAL FORM OF L — THE FOOT N AT p = 12/5 = 2.4000000 ALONG (3/5, 4/5)', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(120, OY, 712, OY, cg201C.sec, 2.4))
  p.push(cg201Head(716, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 440, OX, 56, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 52, 0, -1, cg201C.sec))
  p.push(cg201Txt(722, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(128, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 64, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 438, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4.5))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [1, 2, 3, 4]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line L through (4, 0) and (0, 3), extended
  p.push(cg201Line(X(-0.64), Y(3.48), X(4.64), Y(-0.48), cg201C.blue, 3))
  p.push(cg201Txt(560, 130, 'L: 3x + 4y − 12 = 0', 12.5, cg201C.blue, 'middle', '700'))
  // the 3-4-5 triangle scaled by 2.4/5: legs 1.44 and 1.92
  p.push(cg201Poly([[X(0), Y(0)], [X(1.44), Y(0)], [X(1.44), Y(1.92)]], cg201C.panel, 0.72, cg201C.green, 2, '6 4'))
  p.push(cg201RA(X(1.44), Y(0), -1, 0, 0, 1, 9, cg201C.red))
  // the normal ON and the foot N
  p.push(cg201Line(OX, OY, X(1.44), Y(1.92), cg201C.amber, 3))
  p.push(cg201Dot(X(1.44), Y(1.92), cg201C.amber, 6))
  p.push(cg201Txt(X(1.44) + 12, Y(1.92) - 6, 'N (1.44, 1.92)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Halo(X(1) - 6, Y(0) + 40, '1.44 = p·cos α', 10.5, cg201C.green, 'end', '700'))
  p.push(cg201Txt(X(1.44) + 10, Y(0.96), '1.92 = p·sin α', 11.5, cg201C.green, 'start', '700'))
  p.push(cg201Halo(X(0.55), Y(1.45), 'p = 2.4', 11.5, cg201C.amber, 'end', '700'))
  // the angle α at O between X′OX and ON (screen: 0 to −53.13°)
  p.push(cg201Arc(OX, OY, 46, 0, -53.13, cg201C.amber, 2, true))
  p.push(cg201Txt(OX + 62, OY - 18, 'α', 12.5, cg201C.amber, 'middle', '700'))
  // intercept witnesses
  p.push(cg201Dot(X(4), Y(0), cg201C.violet, 5.5))
  p.push(cg201Txt(X(4) + 8, Y(0) + 20, '(4, 0)', 11.5, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(0), Y(3), cg201C.violet, 5.5))
  p.push(cg201Txt(X(0) + 10, Y(3) - 8, '(0, 3)', 11.5, cg201C.ink, 'start', '700'))
  // badges
  p.push(cg201Badge(600, 210, '1', cg201C.amber))
  p.push(cg201Txt(624, 216, 'cos α = 3/5 = 0.6', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(600, 252, '2', cg201C.amber))
  p.push(cg201Txt(624, 258, 'sin α = 4/5 = 0.8', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(600, 294, '3', cg201C.amber))
  p.push(cg201Txt(624, 300, 'p = 12/5 = 2.4000000', 11.5, cg201C.ink, 'start', '700'))
  // footnotes
  p.push(cg201Txt(380, 470, 'N is the foot of the perpendicular from the origin: |ON| = p, ON makes angle α with X′OX', 10.5, cg201C.ink, 'middle'))
  p.push(cg201Txt(380, 486, 'the 3-4-5 triangle scaled by 2.4/5 gives legs 1.44 and 1.92, hypotenuse 2.4 — the line read from its own normal', 10.5, cg201C.green, 'middle'))
  return cg201Svg(760, 498, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the parametric ray: from (2, 3) at θ = 60°, the    */
/* ±r witnesses (4.5, 7.3301270) and (−0.5, −1.3301270). u = 40 px,    */
/* origin (330, 400)                                                   */
/* ------------------------------------------------------------------ */
const cg201F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 330, OY = 400, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE SYMMETRIC (PARAMETRIC) MACHINE — r SIGNED ALONG THE θ = 60° DIRECTION', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(130, OY, 714, OY, cg201C.sec, 2.4))
  p.push(cg201Head(718, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 480, OX, 56, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 52, 0, -1, cg201C.sec))
  p.push(cg201Txt(724, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(138, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 64, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 478, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [-1, 1, 2, 3, 4, 5, 6, 7]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, k < 0 ? '−1' : `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the whole line: from r = −6.2 to r = 6.2 about (2, 3)
  p.push(cg201Line(X(2 - 3.1), Y(3 - 5.3694), X(2 + 3.1), Y(3 + 5.3694), cg201C.blue, 3))
  p.push(cg201Txt(270, 352, 'one line,', 12.5, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(270, 370, 'two signed rays', 12.5, cg201C.blue, 'middle', '700'))
  // horizontal reference + the angle θ = 60° at P
  p.push(cg201Line(X(2), Y(3), X(2) + 190, Y(3), cg201C.light, 1.8, '5 4'))
  p.push(cg201Arc(X(2), Y(3), 56, 0, -60, cg201C.amber, 2, true))
  p.push(cg201Txt(X(2) + 74, Y(3) - 22, 'θ = 60°', 12, cg201C.amber, 'middle', '700'))
  // the base point
  p.push(cg201Dot(X(2), Y(3), cg201C.violet, 6))
  p.push(cg201Txt(X(2) - 12, Y(3) + 20, 'P₁ (2, 3)', 12.5, cg201C.ink, 'end', '700'))
  // r = +5 arrow and witness
  p.push(cg201Arrow(X(2), Y(3), X(4.5), Y(3 + 4.3301), cg201C.violet, 2.6))
  p.push(cg201Dot(X(4.5), Y(3 + 4.3301), cg201C.violet, 5.5))
  p.push(cg201Txt(X(4.5) + 12, Y(3 + 4.3301) - 4, 'r = +5 → (4.5, 7.3301270)', 12, cg201C.ink, 'start', '700'))
  // r = −5 arrow and witness
  p.push(cg201Arrow(X(2), Y(3), X(-0.5), Y(3 - 4.3301), cg201C.amber, 2.6))
  p.push(cg201Dot(X(-0.5), Y(3 - 4.3301), cg201C.amber, 5.5))
  p.push(cg201Txt(X(-0.5) - 12, Y(3 - 4.3301) + 4, 'r = −5 → (−0.5, −1.3301270)', 12, cg201C.ink, 'end', '700'))
  // badges
  p.push(cg201Badge(575, 200, '1', cg201C.green))
  p.push(cg201Txt(599, 206, 'x = 2 + r·cos θ', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(575, 240, '2', cg201C.green))
  p.push(cg201Txt(599, 246, 'y = 3 + r·sin θ', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(575, 296, '3', cg201C.amber))
  p.push(cg201Txt(599, 302, 'r > 0 forward, r < 0 back', 11.5, cg201C.ink, 'start', '700'))
  // footnotes (haloed: the line's lower reach passes behind them)
  p.push(cg201Halo(380, 502, 'the symmetric form (x − x₁)/cos θ = (y − y₁)/sin θ = r: one signed number r moves along the line, cos θ = 1/2, sin θ = √3/2', 10.5, cg201C.ink, 'middle', '600'))
  p.push(cg201Halo(380, 518, 'the two witnesses are 10 apart: 5 forward plus 5 backward — PQ = |r₁ − r₂| reads straight off the parameter', 10.5, cg201C.green, 'middle', '600'))
  return cg201Svg(760, 530, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the family pencil through (1, 2): the parallel     */
/* member 3x + 4y − 11 = 0 and the perpendicular member 4x − 3y + 2=0  */
/* against L itself. u = 46 px, origin (250, 330)                      */
/* ------------------------------------------------------------------ */
const cg201F7 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 330, u = 46
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE FAMILY PENCIL THROUGH (1, 2) — PARALLEL KEEPS COEFFICIENTS, PERPENDICULAR SWAPS THEM', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(110, OY, 714, OY, cg201C.sec, 2.4))
  p.push(cg201Head(718, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 444, OX, 52, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 48, 0, -1, cg201C.sec))
  p.push(cg201Txt(724, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(118, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 60, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 442, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  // L (blue): 3x + 4y = 12 from (−1, 3.75) to (5.33, −1)
  p.push(cg201Line(X(-1), Y(3.75), X(16 / 3), Y(-1), cg201C.blue, 3))
  p.push(cg201Txt(560, 92, 'L: 3x + 4y − 12 = 0', 12, cg201C.blue, 'middle', '700'))
  // parallel member (green): 3x + 4y = 11 from (−1, 3.5) to (5, −1)
  p.push(cg201Line(X(-1), Y(3.5), X(5), Y(-1), cg201C.green, 3))
  p.push(cg201Txt(596, 176, '3x + 4y − 11 = 0', 12, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(596, 194, 'parallel member — same a, b', 10.5, cg201C.green, 'middle', '600'))
  // perpendicular member (amber): y = (4x + 2)/3 from (−2, −2) to (4.5, 6.667)
  p.push(cg201Line(X(-2), Y(-2), X(4.5), Y(20 / 3), cg201C.amber, 3))
  p.push(cg201Txt(600, 58, '4x − 3y + 2 = 0', 12, cg201C.amber, 'middle', '700'))
  p.push(cg201Txt(600, 76, 'perpendicular member — (a, b) → (b, −a)', 10.5, cg201C.amber, 'middle', '600'))
  // the hinge point (1, 2) and the right angle
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 6))
  p.push(cg201Txt(X(1) + 14, Y(2) + 18, '(1, 2)', 12.5, cg201C.ink, 'start', '700'))
  p.push(cg201RA(X(1), Y(2), 0.8, 0.6, 0.6, -0.8, 11, cg201C.red))
  // badges
  p.push(cg201Badge(570, 240, '1', cg201C.green))
  p.push(cg201Txt(594, 246, 'parallel: ax + by + k = 0', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(570, 282, '2', cg201C.amber))
  p.push(cg201Txt(594, 288, '⊥ member: bx − ay + k = 0', 11.5, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(570, 324, '3', cg201C.red))
  p.push(cg201Txt(594, 330, '(−3/4)·(4/3) = −1', 11.5, cg201C.ink, 'start', '700'))
  // footnotes
  p.push(cg201Txt(380, 470, 'all three lines are first-degree sentences; the family question is which coefficients may change without changing the direction', 10.5, cg201C.ink, 'middle'))
  p.push(cg201Txt(380, 486, 'the perpendicular member through (1, 2) coincides with the point–slope construction of slope 4/3 — two machines, one line', 10.5, cg201C.green, 'middle'))
  return cg201Svg(760, 498, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the conversion census: one line, 2x + 3y − 12=0,   */
/* read five ways around one true-to-scale picture. u = 48 px,         */
/* origin (280, 420)                                                   */
/* ------------------------------------------------------------------ */
const cg201F8 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 280, OY = 420, u = 48
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 18, 'THE CONVERSION CENSUS — ONE LINE 2x + 3y − 12 = 0, FIVE FORMS, ONE PICTURE', 13, cg201C.ink, 'middle', '700'))
  // axes
  p.push(cg201Line(70, OY, 714, OY, cg201C.sec, 2.4))
  p.push(cg201Head(718, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 462, OX, 52, cg201C.sec, 2.4))
  p.push(cg201Head(OX, 48, 0, -1, cg201C.sec))
  p.push(cg201Txt(724, OY + 5, 'X', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(78, OY + 20, 'X′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 60, 'Y', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 10, 460, 'Y′', 12.5, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 4))
  p.push(cg201Txt(OX - 10, OY + 18, 'O', 12.5, cg201C.mid, 'end', '700'))
  for (const k of [-1, 1, 2, 3, 4, 5, 6]) {
    p.push(cg201Line(X(k), OY - 5, X(k), OY + 5, cg201C.light, 1.5))
    p.push(cg201Txt(X(k), OY + 21, k < 0 ? '−1' : `${k}`, 10.5, cg201C.sec, 'middle'))
  }
  // the line, extended: from (−1.5, 5) to (7.5, −1)
  p.push(cg201Line(X(-1.5), Y(5), X(7.5), Y(-1), cg201C.blue, 3))
  // the intercept triangle
  p.push(cg201Poly([[X(0), Y(0)], [X(6), Y(0)], [X(0), Y(4)]], cg201C.panel, 0.55, cg201C.green, 1.8, '5 4'))
  // intercept witnesses
  p.push(cg201Dot(X(6), Y(0), cg201C.violet, 5.5))
  p.push(cg201Txt(X(6) + 10, Y(0) + 20, '(6, 0)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(0), Y(4), cg201C.violet, 5.5))
  p.push(cg201Txt(X(0) + 12, Y(4) - 6, '(0, 4)', 12, cg201C.ink, 'start', '700'))
  // the normal foot N₂ = (24/13, 36/13) ≈ (1.8461538, 2.7692308)
  p.push(cg201Line(OX, OY, X(24 / 13), Y(36 / 13), cg201C.amber, 2.6))
  p.push(cg201Dot(X(24 / 13), Y(36 / 13), cg201C.amber, 5.5))
  p.push(cg201Txt(X(24 / 13) - 12, Y(36 / 13) + 16, 'N₂ (1.8461538, 2.7692308)', 11, cg201C.amber, 'end', '700'))
  p.push(cg201RA(X(24 / 13), Y(36 / 13), -0.5547, -0.8321, 0.8321, -0.5547, 10, cg201C.red))
  p.push(cg201Halo(OX + 42, OY - 58, 'p = 3.3282012', 11, cg201C.amber, 'middle', '700'))
  // the parametric arrow from (6, 0) along (−3, 2)/√13 to (3, 2)
  p.push(cg201Arrow(X(6), Y(0), X(3), Y(2), cg201C.violet, 2.4, '7 4'))
  p.push(cg201Txt(X(4.5), Y(0) + 52, 'parametric ray from (6, 0)', 11, cg201C.violet, 'middle', '700'))
  // the five census badges
  p.push(cg201Badge(610, 116, '1', cg201C.blue))
  p.push(cg201Txt(634, 122, 'general: 2x + 3y − 12 = 0', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(610, 158, '2', cg201C.green))
  p.push(cg201Txt(634, 164, 'slope-intercept: y = −(2/3)x + 4', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(610, 200, '3', cg201C.green))
  p.push(cg201Txt(634, 206, 'intercept: x/6 + y/4 = 1', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(610, 242, '4', cg201C.amber))
  p.push(cg201Txt(634, 248, 'normal: p = 3.3282012,', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Txt(634, 264, 'cos α = 0.5547002, sin α = 0.8320503', 11, cg201C.ink, 'start', '600'))
  p.push(cg201Badge(610, 300, '5', cg201C.violet))
  p.push(cg201Txt(634, 306, 'parametric: from (6, 0), dir (−3, 2)/√13', 11, cg201C.ink, 'start', '600'))
  // footnotes
  p.push(cg201Txt(380, 492, 'five sentences, one geometric fact: every form carries the same line, each carrying a different working handle', 10.5, cg201C.ink, 'middle'))
  p.push(cg201Txt(380, 508, 'the census line is its own y-flavoured cousin of L — same machinery, fresh coefficients, all values engine-checked', 10.5, cg201C.green, 'middle'))
  return cg201Svg(840, 520, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — for Exercise 11: the ±r parametric census on   */
/* the θ = 60° ray from (2, 3). u = 36 px, origin (300, 340)           */
/* ------------------------------------------------------------------ */
const cg201S1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 340, u = 36
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 16, 'EXERCISE 11 — r = +5 AND r = −5 ON THE 60° RAY FROM (2, 3)', 12.5, cg201C.ink, 'middle', '700'))
  p.push(cg201Line(150, OY, 714, OY, cg201C.sec, 2))
  p.push(cg201Line(OX, 420, OX, 40, cg201C.sec, 2))
  p.push(cg201Txt(722, OY + 4, 'X', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 8, 48, 'Y', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 3.5))
  p.push(cg201Txt(OX - 8, OY + 16, 'O', 12, cg201C.mid, 'end', '700'))
  // the line from r = −5.6 to r = 5.8 about (2, 3)
  p.push(cg201Line(X(2 - 2.8), Y(3 - 4.8497), X(2 + 2.9), Y(3 + 5.0174), cg201C.blue, 2.6))
  p.push(cg201Line(X(2), Y(3), X(2) + 150, Y(3), cg201C.light, 1.6, '5 4'))
  p.push(cg201Arc(X(2), Y(3), 44, 0, -60, cg201C.amber, 1.8, true))
  p.push(cg201Txt(X(2) + 58, Y(3) - 16, '60°', 11.5, cg201C.amber, 'middle', '700'))
  // base point and witnesses
  p.push(cg201Dot(X(2), Y(3), cg201C.violet, 5.5))
  p.push(cg201Txt(X(2) - 10, Y(3) + 18, 'P₁ (2, 3)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Arrow(X(2), Y(3), X(4.5), Y(3 + 4.3301), cg201C.violet, 2.4))
  p.push(cg201Dot(X(4.5), Y(3 + 4.3301), cg201C.violet, 5))
  p.push(cg201Txt(X(4.5) + 10, Y(3 + 4.3301), 'Q (4.5, 7.3301270)', 11.5, cg201C.ink, 'start', '700'))
  p.push(cg201Arrow(X(2), Y(3), X(-0.5), Y(3 - 4.3301), cg201C.amber, 2.4))
  p.push(cg201Dot(X(-0.5), Y(3 - 4.3301), cg201C.amber, 5))
  p.push(cg201Txt(X(-0.5) - 10, Y(3 - 4.3301) + 4, 'P (−0.5, −1.3301270)', 11.5, cg201C.ink, 'end', '700'))
  p.push(cg201Txt(380, 440, 'PQ = |+5 − (−5)| = 10: the distance between two parametric points is the difference of their r values', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 452, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — for Exercise 12: the perpendicular bisector of */
/* A(2, 3), B(6, −5); midpoint M(4, −1), bisector x − 2y − 6 = 0.      */
/* u = 30 px, origin (280, 290)                                        */
/* ------------------------------------------------------------------ */
const cg201S2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 280, OY = 290, u = 30
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 16, 'EXERCISE 12 — THE PERPENDICULAR BISECTOR OF A(2, 3) AND B(6, −5)', 12.5, cg201C.ink, 'middle', '700'))
  p.push(cg201Line(90, OY, 714, OY, cg201C.sec, 2))
  p.push(cg201Line(OX, 440, OX, 34, cg201C.sec, 2))
  p.push(cg201Txt(722, OY + 4, 'X', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 8, 42, 'Y', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 3.5))
  p.push(cg201Txt(OX - 8, OY + 16, 'O', 12, cg201C.mid, 'end', '700'))
  // the bisector x − 2y − 6 = 0 from (−2, −4) to (14, 4)
  p.push(cg201Line(X(-2), Y(-4), X(14), Y(4), cg201C.blue, 2.6))
  p.push(cg201Txt(620, 130, 'x − 2y − 6 = 0', 12, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(620, 148, 'slope 1/2', 11, cg201C.blue, 'middle', '600'))
  // segment AB and midpoint M
  p.push(cg201Line(X(2), Y(3), X(6), Y(-5), cg201C.violet, 2.6))
  p.push(cg201Dot(X(2), Y(3), cg201C.violet, 5))
  p.push(cg201Txt(X(2) - 10, Y(3) - 6, 'A (2, 3)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(6), Y(-5), cg201C.violet, 5))
  p.push(cg201Txt(X(6) + 10, Y(-5) + 4, 'B (6, −5)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(4), Y(-1), cg201C.green, 5.5))
  p.push(cg201Txt(X(4) + 12, Y(-1) + 16, 'M (4, −1) — midpoint', 11.5, cg201C.green, 'start', '700'))
  // right angle between AB and the bisector at M
  p.push(cg201RA(X(4), Y(-1), 0.4472, -0.8944, 0.8944, 0.4472, 9, cg201C.red))
  p.push(cg201Txt(380, 462, 'MA = MB = √20 = 4.4721359: every point of the blue line is equidistant from A and B — that is the bisector defined', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 474, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — for Exercise 13: the altitude from A(1, 2) to  */
/* BC in triangle A(1,2), B(4,6), C(−2,3); foot H(0, 4).               */
/* u = 40 px, origin (250, 330)                                        */
/* ------------------------------------------------------------------ */
const cg201S3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 330, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 16, 'EXERCISE 13 — THE ALTITUDE FROM A(1, 2) TO BC MEETS BC AT H(0, 4)', 12.5, cg201C.ink, 'middle', '700'))
  p.push(cg201Line(70, OY, 714, OY, cg201C.sec, 2))
  p.push(cg201Line(OX, 424, OX, 34, cg201C.sec, 2))
  p.push(cg201Txt(722, OY + 4, 'X', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 8, 42, 'Y', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 3.5))
  p.push(cg201Txt(OX - 8, OY + 16, 'O', 12, cg201C.mid, 'end', '700'))
  // triangle ABC
  p.push(cg201Poly([[X(1), Y(2)], [X(4), Y(6)], [X(-2), Y(3)]], cg201C.panel, 0.7, cg201C.violet, 2.2))
  // BC extended (blue): y = x/2 + 4 from (−4, 2) to (6, 7)
  p.push(cg201Line(X(-4), Y(2), X(6), Y(7), cg201C.blue, 2.6))
  p.push(cg201Txt(560, 60, 'BC: y = x/2 + 4', 12, cg201C.blue, 'middle', '700'))
  p.push(cg201Txt(560, 78, 'slope 1/2', 11, cg201C.blue, 'middle', '600'))
  // altitude from A (green, dashed): 2x + y = 4 from (−1, 6) to (1.5, 1)
  p.push(cg201Line(X(-1), Y(6), X(1.5), Y(1), cg201C.green, 2.4, '6 4'))
  p.push(cg201Txt(140, 100, 'altitude from A:', 11.5, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(140, 116, '2x + y − 4 = 0, slope −2', 11, cg201C.green, 'middle', '600'))
  // the vertices and the foot
  p.push(cg201Dot(X(1), Y(2), cg201C.violet, 5))
  p.push(cg201Txt(X(1) + 12, Y(2) + 16, 'A (1, 2)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(4), Y(6), cg201C.violet, 5))
  p.push(cg201Txt(X(4) + 12, Y(6), 'B (4, 6)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201Dot(X(-2), Y(3), cg201C.violet, 5))
  p.push(cg201Txt(X(-2) - 12, Y(3) + 4, 'C (−2, 3)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(0), Y(4), cg201C.amber, 6))
  p.push(cg201Halo(X(0) + 12, Y(4) - 8, 'H (0, 4)', 12, cg201C.ink, 'start', '700'))
  p.push(cg201RA(X(0), Y(4), -0.8944, -0.4472, 0.4472, -0.8944, 9, cg201C.red))
  p.push(cg201Txt(380, 448, 'altitude slope = −1/(1/2) = −2; H solves 2x + y = 4 with x − 2y + 8 = 0 → H(0, 4), on the y-axis', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 460, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — for Exercise 14: the reflection-ray turn at    */
/* H(3.7320508, 0): incoming θ = −60°, reflected θ = +60°.             */
/* u = 44 px, origin (200, 300)                                        */
/* ------------------------------------------------------------------ */
const cg201S4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 300, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg201Txt(380, 16, 'EXERCISE 14 — THE RAY TURNS AT H(3.7320508, 0): −60° IN, +60° OUT', 12.5, cg201C.ink, 'middle', '700'))
  p.push(cg201Line(80, OY, 714, OY, cg201C.sec, 2.2))
  p.push(cg201Head(718, OY, 1, 0, cg201C.sec))
  p.push(cg201Line(OX, 396, OX, 36, cg201C.sec, 2))
  p.push(cg201Txt(724, OY + 4, 'X', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Txt(OX + 8, 44, 'Y', 12, cg201C.mid, 'start', '700'))
  p.push(cg201Dot(OX, OY, cg201C.mid, 3.5))
  p.push(cg201Txt(OX - 8, OY + 16, 'O', 12, cg201C.mid, 'end', '700'))
  // the incident ray from P(2, 3) down to H, then the reflected ray up
  p.push(cg201Arrow(X(2), Y(3), X(2 + Math.sqrt(3)), Y(0), cg201C.violet, 2.6))
  p.push(cg201Arrow(X(2 + Math.sqrt(3)), Y(0), X(2 + Math.sqrt(3) + 2.5), Y(2.5 * Math.sqrt(3)), cg201C.green, 2.6))
  // the normal at H (dashed) and the two 30° arcs
  p.push(cg201Line(X(2 + Math.sqrt(3)), OY, X(2 + Math.sqrt(3)), 120, cg201C.light, 1.6, '5 4'))
  p.push(cg201Arc(X(2 + Math.sqrt(3)), Y(0), 40, -90, -120, cg201C.amber, 1.8, false))
  p.push(cg201Arc(X(2 + Math.sqrt(3)), Y(0), 40, -90, -60, cg201C.amber, 1.8, true))
  p.push(cg201Txt(X(2 + Math.sqrt(3)) - 26, Y(0) - 42, '30°', 11, cg201C.amber, 'end', '700'))
  p.push(cg201Txt(X(2 + Math.sqrt(3)) + 26, Y(0) - 42, '30°', 11, cg201C.amber, 'start', '700'))
  // points
  p.push(cg201Dot(X(2), Y(3), cg201C.violet, 5))
  p.push(cg201Txt(X(2) - 10, Y(3) - 8, 'P (2, 3)', 12, cg201C.ink, 'end', '700'))
  p.push(cg201Dot(X(2 + Math.sqrt(3)), Y(0), cg201C.amber, 6))
  p.push(cg201Txt(X(2 + Math.sqrt(3)) + 8, OY + 22, 'H (3.7320508, 0)', 11.5, cg201C.ink, 'start', '700'))
  // labels
  p.push(cg201Txt(190, 250, 'incident ray θ = −60°', 11.5, cg201C.violet, 'middle', '700'))
  p.push(cg201Txt(600, 120, 'reflected ray θ = +60°', 11.5, cg201C.green, 'middle', '700'))
  p.push(cg201Txt(600, 138, '(vertical component flips sign)', 10.5, cg201C.green, 'middle', '600'))
  p.push(cg201Txt(380, 424, 'reflection in the x-axis: the signed vertical speed −√3/2 flips to +√3/2, the horizontal 1/2 survives — equal angles about the normal', 10.5, cg201C.ink, 'middle'))
  return cg201Svg(760, 436, title, desc, p)
}

/* >>> FIGURES-APPEND <<< */

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */
export const lessonCg201: Lesson = {
  id: 'cg-line-slope-and-the-forms-of-its-equation',
  number: '2.1',
  title: 'Slope and the Forms of a Line’s Equation',
  concepts: ['slope of a line', 'point-slope form', 'two-point form', 'intercept form', 'slope-intercept form', 'normal form', 'symmetric and parametric forms'],
  objectives: [
    'Compute the slope of a line from any two of its points by the difference ratio, read it as the tangent of the inclination, honour the vertical-line honesty that leaves the slope undefined, and certify parallel equality and perpendicular product −1 on the chapter witnesses 4/3 and −3/4',
    'Derive and operate the point–slope form y − y₁ = m(x − x₁) from the slope ratio itself, reduce it to the general first-degree equation, and handle the axis-parallel cases y = y₁ and x = x₁ where one of the two differences vanishes',
    'Assemble the two–point form from the equality of two slope readings, state its determinant condition, and turn the same identity into the collinearity test that admits the witness (7, 10) onto the line through (1, 2) and (4, 6)',
    'Define the x- and y-intercepts formally, derive the intercept form x/a + y/b = 1 from the axis pair (a, 0) and (0, b), read the slope −b/a straight off the intercepts, and witness the whole chain on 2x + 3y − 12 = 0',
    'Convert any first-degree equation to the normal form x cos α + y sin α = p by the signed division machine, extract p and the direction (cos α, sin α), and verify both witnesses p = 12/5 = 2.4000000 and p = 3.3282012',
    'Parametrise a line by direction cosines through the symmetric form (x − x₁)/cos θ = (y − y₁)/sin θ = r, land the ±r witnesses (4.5, 7.3301270) and (−0.5, −1.3301270), and classify the parallel and perpendicular members of a family',
  ],
  prerequisites: ['cg-axes-quadrants-and-the-address-of-a-point', 'cg-cartesian-coordinates', 'al-slope-the-steepness-theorem'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — from addresses to the line equation    */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Chapter 1 taught this book to speak one language: the ordered pair. Its opening lesson, Axes, Quadrants and the Address of a Point, installed the frame, certified the dictionary, and gave every figure an address; its closing lessons built the first machines — the slope of a segment, the angle between two lines, the shift of origin. Through all of it the POINTS were the objects and the machinery moved them. This chapter turns the camera around: the LINE itself becomes the object of study, a single algebraic sentence — a first-degree equation in x and y — that names an infinity of points at once. The straight line is the simplest locus the plane owns, the only figure whose whole character fits into two coefficients and a constant, and it is the correct first citizen for a chapter called Straight Lines: every later tool of analytic geometry — distance from a point to a line, the angle between lines, bisectors, families, transformations — will be aimed at these sentences, so the sentences must first be built, form by form, and built to interconvert.',
    },
    {
      kind: 'para',
      text: 'The plan is seven moves. First, slope: the direction census — one number read from any two points, with the vertical-line honesty faced squarely and the parallel and perpendicular laws certified on the witnesses 4/3 and −3/4. Second, the point–slope form: one fixed point plus one slope, assembled directly from the slope ratio. Third, the two–point form: two points instead of a slope, with its determinant condition doubling as the collinearity test. Fourth, the intercepts: where the line cuts the axes, and the intercept form that reads a line off its two cuts. Fifth, the normal form: the line described by the length and direction of the perpendicular from the origin — the form distances will be computed from in the next lesson. Sixth, the symmetric (parametric) form: the line as a ray machine, position read by a single signed distance r. Seventh, the families: parallel members that keep coefficients and perpendicular members that swap them, closing with the conversion census — one line read in every form at once, the skill the whole chapter exists to install.',
    },

    /* -------------------------------------------------------------- */
    /* 1. SLOPE: THE DIRECTION CENSUS                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Slope: the Direction Census' },
    {
      kind: 'para',
      text: 'A line needs a direction before it needs an equation, and the plane already owns the right number for direction. Take any two distinct points P₁(x₁, y₁) and P₂(x₂, y₂) of a non-vertical line and build the difference ratio — the rise of the staircase between them divided by its run. The Algebra lesson Slope: the Steepness Theorem proved the fact that makes this census lawful: the ratio is the SAME for every choice of pair on the line, because the small staircases between consecutive points are all similar right triangles. So the ratio is not a property of the two points you happened to pick; it is a property of the line itself. That is why it earns a name of its own — the slope of the line — and why a single number m can stand for an entire direction. In this chapter the slope stops being a formula you occasionally evaluate and becomes the identity card of the line: every equation form below is a different way of wearing the same m.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Slope of a line',
      text: 'A non-vertical line is said to have slope m (also called gradient) if, for any two distinct points P₁(x₁, y₁) and P₂(x₂, y₂) on it, $m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{\\Delta y}{\\Delta x}$ — the same value for every pair of distinct points of the line. If θ is the angle the line makes with the positive x-axis, measured counterclockwise, then $m = \\tan\\theta$. Thus, a line is said to be determined in direction by its slope alone, and two distinct lines are parallel if and only if their slopes are equal.',
    },
    {
      kind: 'equation',
      latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{\\Delta y}{\\Delta x} = \\tan\\theta \\qquad (x_2 \\neq x_1) \\tag{2.1}',
      note: 'The slope census: the difference ratio is pair-independent on a non-vertical line, and the tangent reading ties it to the inclination θ. Engine witnesses: the pair (1, 2), (4, 6) gives m = 4/3 = 1.3333; the pair (−2, 3), (4, −1) gives m = −2/3 = −0.6666667 — one rising, one falling.',
    },
    {
      kind: 'figure',
      caption: 'The slope staircase, true to scale at 44 pixels per unit: from A(1, 2) to B(4, 6) the run is Δx = 3 and the rise is Δy = 4, so the slope is m = 4/3. The green staircase is drawn as one right triangle — run first, rise second — with the right angle marked at its corner. Every other pair of points on the blue line builds a staircase similar to this one: the ratio 4/3 belongs to the line, not to the pair. This is the line the whole chapter keeps returning to: its perpendicular cousin 4x − 3y + 2 = 0 through (1, 2) will be built twice, once from the point–slope form and once from the perpendicular-member machine, and the two constructions must agree.',
      svg: cg201F1(
        'The slope staircase from A(1, 2) to B(4, 6): run 3, rise 4, slope m = 4/3, with the blue line y = 2 + (4/3)(x − 1) drawn true to scale',
        'A coordinate frame with a blue line rising through the pinned witnesses A(1, 2) and B(4, 6). A green right-triangle staircase connects A to B: a horizontal run of 3 followed by a vertical rise of 4, the right angle marked in red. Badges read run = Δx = 3, rise = Δy = 4 and m = Δy/Δx = 4/3.',
      ),
    },
    {
      kind: 'para',
      text: 'The sign of m is a direction verdict, and the census reads it without any geometry beyond arithmetic. A positive slope rises to the right: walking along the line in the direction of increasing x, y climbs. A negative slope falls to the right. A slope of zero is neither — it is the honesty of the horizontal, a line along which y never changes no matter how far x walks, so every rise is 0. And the magnitude is a steepness verdict: slope 4/3 (inclination about 53.13°, the arctangent of 4/3) is steeper than slope 1, shallower than slope 2. The tangent reading m = tan θ bundles both verdicts into one trigonometric fact: θ between 0° and 90° gives positive tan, θ between 90° and 180° gives negative tan, θ = 0° gives tan 0° = 0 for the horizontal, and θ approaching 90° blows up — which is exactly the vertical case, and it deserves its own honest paragraph.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the two slope witnesses',
      steps: [
        'Take the census on the first witness pair: through P(1, 2) and Q(4, 6), the rise is $6 - 2 = 4$ and the run is $4 - 1 = 3$.',
        'So $m = \\dfrac{4}{3} = 1.3333$: positive, hence rising to the right; inclination $\\arctan(4/3) \\approx 53.13^\\circ$, the complementary angle of the 3-4-5 triangle.',
        'Now the second witness pair: through P(−2, 3) and Q(4, −1), the rise is $-1 - 3 = -4$ and the run is $4 - (-2) = 6$.',
        'So $m = \\dfrac{-4}{6} = -\\dfrac{2}{3} = -0.6666667$: negative, hence falling to the right; the sign and the magnitude each carry their own verdict.',
        'Check the pair-independence claim: from (1, 2) to (7, 10) — a third point the engine certifies lies on the same 4/3 line — the rise is 8 and the run 6, and $\\dfrac{8}{6} = \\dfrac{4}{3}$ again.',
      ],
      answer: 'Slopes 4/3 = 1.3333 and −2/3 = −0.6666667 on the two witness pairs; the third pair re-reads 4/3, confirming the ratio belongs to the line.',
    },
    {
      kind: 'para',
      text: 'The vertical honesty first. If x₁ = x₂ the run of the census is zero and the difference ratio (y₂ − y₁)/0 is not a number — it is undefined, and no algebraic cleverness rescues it. This is not a defect of the formula; it is a true fact about the plane: a vertical line has no finite steepness because its direction makes a 90° angle with the x-axis, and tan 90° does not exist. Geometry says it independently: a vertical line is PARALLEL to the y-axis, so it never rises relative to a run — it moves in x with y hanging free, the exact reverse of the horizontal case. The practical law is therefore two-sided and both sides matter: horizontal lines have slope 0 and vertical lines have undefined slope, and confusing the two is one of the classic examination errors. The definition box below prices the mistake; the Illustration after it runs the axis-parallel pair through (2, 3) so both cases live on the same point.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The vertical-line honesty',
      text: 'A vertical line — every point of it of the form (c, y) — has UNDEFINED slope: the census formula divides by x₂ − x₁ = 0, and tan θ at θ = 90° does not exist. A horizontal line — every point of the form (x, c) — has slope exactly 0: the numerator y₂ − y₁ vanishes while the run survives. The two statements are not interchangeable; “undefined” and “zero” are different verdicts, and each exam season the interchange costs marks.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the axis-parallel pair through (2, 3)',
      steps: [
        'The horizontal member through (2, 3) is the line y = 3: EVERY point of it has ordinate 3 and nothing else is forced.',
        'Census check on any pair, say (2, 3) and (7, 3): rise $= 3 - 3 = 0$, run $= 7 - 2 = 5$, so $m = 0/5 = 0$ — defined, and exactly zero.',
        'The vertical member through (2, 3) is the line x = 2: every point has abscissa 2.',
        'Census check on (2, 3) and (2, 9): rise $= 9 - 3 = 6$, run $= 2 - 2 = 0$ — the ratio 6/0 is undefined, and no pair on the line escapes it.',
        'So the two members through (2, 3) exhaust the axis-parallel cases: y = 3 with slope 0, x = 2 with no slope at all — and they are perpendicular to each other, a fact the slope product cannot certify here (one slope does not exist) but the geometry can.',
      ],
      answer: 'y = 3 has slope 0; x = 2 has undefined slope — the vertical honesty in one picture, both members pinned on (2, 3).',
    },
    {
      kind: 'para',
      text: 'With the census in hand, the two parallel-perpendicular laws of Chapter 1 become one-line certifications. Parallel lines make equal angles with the x-axis, so equal tangents — equal slopes — and conversely equal slopes with different anchors are parallel. Perpendicular lines have inclinations differing by exactly 90°, and the tangent subtraction formula converts that into the product law: the slopes of perpendicular lines multiply to −1, provided both slopes exist (the vertical-horizontal pair is perpendicular precisely when the census is silent, as Illustration 2 just showed). These laws are the direction-census dividend: they convert parallelism and perpendicularity — geometric existence statements — into equations among numbers, which is the currency every later chapter spends. On the chapter witnesses the product law reads perfectly: slope of L is −3/4, slope of the 4/3 line is 4/3, and $(-3/4) \\times (4/3) = -1$ exactly.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Slopes of parallel and perpendicular lines',
      text: 'Two non-vertical lines with slopes m₁ and m₂ are said to be parallel if and only if $m_1 = m_2$, and perpendicular if and only if $m_1 m_2 = -1$. Thus, a line of slope m is parallel to every line ax + by + k = 0 (which has slope $-a/b$) and perpendicular to every line of slope $-1/m$ — for L: 3x + 4y − 12 = 0 the slope is −3/4 and the perpendicular slope is 4/3, whose product is −1.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE POINT–SLOPE FORM                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Point–Slope Form' },
    {
      kind: 'para',
      text: 'One fixed point and one slope: that is the entire anatomy of a non-vertical line, and the point–slope form writes the anatomy down as a single sentence. The derivation is the shortest in this book because the slope census does all the work — the form is not a new fact at all, it is the census rearranged. Let P₁(x₁, y₁) be a fixed point and m a fixed slope. A point P(x, y) lies on the line through P₁ with slope m exactly when the staircase from P₁ to P has rise/run equal to m — that is, when (y − y₁)/(x − x₁) = m, for x ≠ x₁. Multiply through by the run and the quotient becomes a product: y − y₁ = m(x − x₁). The point P(x, y) is the only variable in that sentence, and it is free to be any point of the line — including x = x₁ itself, where the product form reads 0 = 0 and honestly admits the point P₁, which the quotient form had to exclude by construction.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The point–slope form',
      text: 'The equation of a non-vertical line is said to be in point–slope form if it is written as $y - y_1 = m(x - x_1)$, where (x₁, y₁) is a fixed point of the line and m is its slope. Thus, $P(x, y)$ lies on the line $\\iff y - y_1 = m(x - x_1)$ — the slope census rearranged so that the quotient (y − y₁)/(x − x₁) becomes a product and the fixed point is admitted without exception.',
    },
    {
      kind: 'derivation',
      title: 'The point–slope form, assembled from the census',
      statement: 'Claim: the line through the fixed point P₁(x₁, y₁) with slope m has equation y − y₁ = m(x − x₁), and every point satisfying the equation lies on the line.',
      steps: [
        {
          label: 'State the membership condition',
          explanation: 'By the definition of slope, a point P(x, y) with x ≠ x₁ lies on the line through P₁ with slope m exactly when the staircase ratio equals m.',
          formula: '\\frac{y - y_1}{x - x_1} = m \\qquad (x \\neq x_1)',
        },
        {
          label: 'Clear the denominator',
          explanation: 'Multiplying by the run (x − x₁) turns the quotient into a product — and the product form no longer needs the exclusion, because it is meaningful even at x = x₁.',
          formula: 'y - y_1 = m(x - x_1)',
        },
        {
          label: 'Admit the fixed point',
          explanation: 'At P = P₁ the equation reads 0 = 0, true. So the fixed point is included automatically — the form describes the whole line, anchor included.',
          formula: '(x, y) = (x_1, y_1): \\quad 0 = 0',
        },
        {
          label: 'Read off the degree',
          explanation: 'Expanding gives y − y₁ = mx − mx₁, a first-degree equation in x and y — a line, as promised. Every point of the line satisfies it (first step, reversed) and every solution of it is a point of the line (the steps run backward).',
          formula: 'mx - y + (y_1 - m x_1) = 0',
        },
      ],
      result: 'The point–slope form y − y₁ = m(x − x₁) is exactly the slope census with the denominator cleared — Equation (2.2) below — and it is the generator from which every other form in this lesson is derived.',
    },
    {
      kind: 'equation',
      latex: 'y - y_1 = m(x - x_1) \\tag{2.2}',
      note: 'The point–slope form. Engine witness: through (1, 2) with slope 4/3 it reads y − 2 = (4/3)(x − 1), which reduces to 4x − 3y + 2 = 0 — the same line the perpendicular-member machine builds in the final section.',
    },
    {
      kind: 'figure',
      caption: 'The point–slope construction, true to scale at 40 pixels per unit: the fixed point P₁(1, 2) anchors the line, the slope 4/3 fixes its direction, and the sliding point P(x, y) — drawn here at (5.5, 8) — must keep the staircase ratio (y − 2)/(x − 1) equal to 4/3 wherever it lands. The green right triangle shows the run x − 1 and the rise y − 2 from the anchor to the current position of P; the red square marks the right angle that makes the ratio a slope at all. One point plus one slope equals one whole line: that is the census count of the picture, and the badges restate it.',
      svg: cg201F2(
        'The point–slope construction on the line through (1, 2) with slope 4/3: the sliding point P(x, y) keeps (y − 2)/(x − 1) = 4/3',
        'A coordinate frame with the blue line y = 2 + (4/3)(x − 1). The fixed point P₁(1, 2) is marked; a green dashed right triangle runs from P₁ to the sliding point P at (5.5, 8), with run labelled x − 1 and rise labelled y − 2. A violet arrow suggests P sliding along the line, and badges restate the ratio and the one-point-one-slope census.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the point–slope witness line',
      steps: [
        'Anchor the machine: fixed point (1, 2), slope $m = 4/3$. The form reads $y - 2 = \\dfrac{4}{3}(x - 1)$.',
        'Clear the fraction by multiplying through by 3: $3y - 6 = 4x - 4$.',
        'Collect everything to one side: $4x - 3y + 2 = 0$ — the general first-degree form, Equation (2.2) reduced.',
        'Verify the anchor: $4(1) - 3(2) + 2 = 4 - 6 + 2 = 0$. Verify the slope witness: $4(4) - 3(6) + 2 = 16 - 18 + 2 = 0$.',
        'Verify the collinearity witness: $4(7) - 3(10) + 2 = 28 - 30 + 2 = 0$ — the point (7, 10) is admitted, exactly as the census promised.',
        'Read the slope back off the general form: $m = -a/b = -4/(-3) = 4/3$ — the same 4/3 the construction started with, closing the loop.',
      ],
      answer: 'y − 2 = (4/3)(x − 1) reduces to 4x − 3y + 2 = 0, which the engine certifies on (1, 2), (4, 6) and (7, 10).',
    },
    {
      kind: 'para',
      text: 'The axis-parallel cases now fall out of the form as honest degeneracies instead of exceptions to memorize. A horizontal line through (x₁, y₁) has slope m = 0, so the form reads y − y₁ = 0(x − x₁), which is y = y₁ — the run (x − x₁) becomes irrelevant, exactly as the horizontal demands. A vertical line through (x₁, y₁) cannot use the form at all, because it has no slope to insert; its equation is written directly from the census of the abscissa: x = x₁, the statement that the run never leaves zero. Both cases are first-degree equations — one in y only, one in x only — and both belong to the general family ax + by + c = 0: y = y₁ is 0·x + 1·y − y₁ = 0 and x = x₁ is 1·x + 0·y − x₁ = 0. The general form is the common envelope of every form in this lesson, and its slope reading m = −a/b (for b ≠ 0) is the conversion key the whole lesson runs on.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE TWO–POINT FORM                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Two–Point Form' },
    {
      kind: 'para',
      text: 'The slope census can be run backward: instead of a slope handed to you, TWO points handed to you — and the slope between them computed first. That is the whole idea of the two–point form. If P₁(x₁, y₁) and P₂(x₂, y₂) are two distinct points with x₁ ≠ x₂, the slope of the line through them is m = (y₂ − y₁)/(x₂ − x₁) by Equation (2.1), and then the point–slope form applied at P₁ finishes the job: y − y₁ = m(x − x₁) with that m inserted. Substituting and clearing the denominator gives the two–point form in its symmetric reading — the equation that treats P₁ and P₂ identically, as it must, since neither point deserves seniority. The cross-multiplied shape (y − y₁)(x₂ − x₁) = (y₂ − y₁)(x − x₁) is worth a second look: it says the staircase from P₁ to an arbitrary P has the same rise/run as the staircase from P₁ to P₂, which is precisely the statement that P, P₁ and P₂ are collinear.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two–point form',
      text: 'The equation of a line is said to be in two–point form if it is written as $y - y_1 = \\dfrac{y_2 - y_1}{x_2 - x_1}(x - x_1)$, where (x₁, y₁) and (x₂, y₂) are two distinct points of the line with $x_1 \\neq x_2$. Thus, $P(x, y)$ lies on the line through $P_1$ and $P_2 \\iff (y - y_1)(x_2 - x_1) = (y_2 - y_1)(x - x_1)$ — the two staircases from P₁ to P and from P₁ to P₂ forced congruent.',
    },
    {
      kind: 'derivation',
      title: 'The two–point form and its determinant certificate',
      statement: 'Claim: the line through distinct P₁(x₁, y₁), P₂(x₂, y₂) (x₁ ≠ x₂) has two–point equation (y − y₁)(x₂ − x₁) = (y₂ − y₁)(x − x₁), equivalently the determinant condition Δ = 0 below.',
      steps: [
        {
          label: 'Compute the slope from the pair',
          explanation: 'The census formula (2.1) applied to the given pair yields the slope of the line — no additional data required.',
          formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
        },
        {
          label: 'Insert into the point–slope form',
          explanation: 'The point–slope form (2.2) anchored at P₁ with this slope gives the line — one derivation chained on the previous one.',
          formula: 'y - y_1 = \\frac{y_2 - y_1}{x_2 - x_1}(x - x_1)',
        },
        {
          label: 'Clear the denominator symmetrically',
          explanation: 'Multiplying both sides by (x₂ − x₁) puts the equation in the cross-multiplied form that names neither point first — the honest two-point sentence.',
          formula: '(y - y_1)(x_2 - x_1) = (y_2 - y_1)(x - x_1)',
        },
        {
          label: 'Expand and collect the determinant',
          explanation: 'Expanding and moving everything left gives x(y₁ − y₂) + y(x₂ − x₁) + (x₁y₂ − x₂y₁) = 0 — which is exactly the expansion of the 3-by-3 determinant with a row of the running point on top.',
          formula: '\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0',
        },
        {
          label: 'Read the collinearity corollary',
          explanation: 'A point (x, y) satisfies the equation exactly when it lies on the line through P₁ and P₂ — so the determinant vanishing is the general collinearity test for three points, with the third playing the role of the running point.',
          formula: '\\Delta = \\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0 \\iff \\text{collinear}',
        },
      ],
      result: 'The two–point form is the point–slope form with the slope computed on the spot, and its determinant shape doubles as the collinearity certificate used for the witness (7, 10) below.',
    },
    {
      kind: 'equation',
      latex: '\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0 \\tag{2.3}',
      note: 'The two–point determinant condition: three points are collinear exactly when this determinant vanishes. Engine witness: the rows (7, 10, 1), (1, 2, 1), (4, 6, 1) give Δ = 7(2 − 6) − 10(1 − 4) + (6 − 8) = −28 + 30 − 2 = 0 — collinear, on the 4/3 line.',
    },
    {
      kind: 'figure',
      caption: 'The two–point census picture, true to scale at 38 pixels per unit: the three engine witnesses A(1, 2), B(4, 6) and C(7, 10) sit on ONE blue line, and the two green staircases built from A to B and from B to C are congruent — run 3 and rise 4 twice over, the right angles marked. Equal staircases are the geometric content of the determinant condition: slope AB = 4/3 = slope BC means the three points cannot form a triangle. This is the collinearity reading of Equation (2.3) — one line, one census, no exceptions.',
      svg: cg201F3(
        'The collinear witness strip: A(1, 2), B(4, 6), C(7, 10) on one line with two congruent slope staircases (run 3, rise 4 each)',
        'A coordinate frame with the blue line y = 2 + (4/3)(x − 1) passing through the three violet witnesses A(1, 2), B(4, 6) and C(7, 10). Two green dashed staircases from A to B and from B to C each show run 3 and rise 4, right angles marked in red. Badges record the equal slopes and the vanishing determinant.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the two–point witness line, three ways',
      steps: [
        'Through (1, 2) and (4, 6): the slope is $m = \\dfrac{6 - 2}{4 - 1} = \\dfrac{4}{3}$, so the two–point form reads $y - 2 = \\dfrac{4}{3}(x - 1)$.',
        'Reduced: $4x - 3y + 2 = 0$ — the same sentence Illustration 3 produced by point–slope, as it must be.',
        'Determinant check on the third witness: with rows $(7, 10, 1)$, $(1, 2, 1)$, $(4, 6, 1)$ the expansion gives $7(2 - 6) - 10(1 - 4) + 1(6 - 8) = -28 + 30 - 2 = 0$.',
        'So (7, 10) is certified collinear — Equation (2.3) admits it, and indeed $4(7) - 3(10) + 2 = 0$ directly.',
        'Counter-witness for contrast: try (2, 3): $4(2) - 3(3) + 2 = 8 - 9 + 2 = 1 \\neq 0$ — one unit off the line, and the determinant refuses. The census detects a near-miss as easily as a hit.',
      ],
      answer: 'The two–point form through (1, 2), (4, 6) reduces to 4x − 3y + 2 = 0; the determinant admits (7, 10) and rejects (2, 3) by the residue 1.',
    },

    /* -------------------------------------------------------------- */
    /* 4. INTERCEPTS AND THE INTERCEPT FORM                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Intercepts and the Intercept Form' },
    {
      kind: 'para',
      text: 'Every non-vertical, non-horizontal line cuts each axis exactly once, and those two cuts deserve formal names because they are the fastest two-point description of a line the plane offers. The x-intercept is the abscissa of the point where the line crosses the x-axis — found by putting y = 0 in the equation; the y-intercept is the ordinate of the crossing point on the y-axis — found by putting x = 0. A line through (a, 0) and (0, b), with both a and b nonzero, is a line whose two points are handed over on a plate: the two–point form applied to that axis pair and simplified produces the most economical equation in this lesson, the intercept form. Its derivation is one breath: slope from (a, 0) to (0, b) is (b − 0)/(0 − a) = −b/a; the point–slope form anchored at (a, 0) reads y − 0 = −(b/a)(x − a); multiply by a, collect, and divide by ab to make both cuts appear as unit fractions — x/a + y/b = 1.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Intercepts and the intercept form',
      text: 'A line is said to have x-intercept a and y-intercept b if it meets X′OX at $(a, 0)$ and Y′OY at $(0, b)$; a line through both intercepts with $a \\neq 0, b \\neq 0$ is said to be in intercept form when written $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$. Thus, $P(x, y)$ lies on the line $\\iff \\dfrac{x}{a} + \\dfrac{y}{b} = 1$ — and the slope reads directly as $-b/a$ off the two cuts. A line through the origin, and a line parallel to an axis, admit NO intercept form: one or both of a, b vanish or fail to exist.',
    },
    {
      kind: 'derivation',
      title: 'The intercept form from the axis pair',
      statement: 'Claim: the line through (a, 0) and (0, b), a·b ≠ 0, has intercept equation x/a + y/b = 1, with slope −b/a.',
      steps: [
        {
          label: 'Slope from the axis pair',
          explanation: 'The census formula (2.1) on (a, 0) and (0, b): the rise is b − 0 and the run is 0 − a, so the slope is the negative ratio of the cuts — slope = −b/a.',
          formula: 'm = \\frac{b - 0}{0 - a} = -\\frac{b}{a}',
        },
        {
          label: 'Anchor the point–slope form at (a, 0)',
          explanation: 'Equation (2.2) at the x-axis cut: y − 0 = −(b/a)(x − a) — the line through the right cut with the right direction.',
          formula: 'y = -\\frac{b}{a}(x - a)',
        },
        {
          label: 'Clear and collect',
          explanation: 'Multiplying by a: ay = −bx + ab; moving the x-term left: bx + ay = ab.',
          formula: 'bx + ay = ab',
        },
        {
          label: 'Normalize by ab',
          explanation: 'Dividing by ab (nonzero by assumption) makes each cut appear as a unit fraction on the left and 1 on the right — the intercept form, with the symmetric reading that x/a alone reproduces the point (a, 0) and y/b alone reproduces (0, b).',
          formula: '\\frac{x}{a} + \\frac{y}{b} = 1',
        },
      ],
      result: 'The intercept form x/a + y/b = 1 — Equation (2.4) — is the two–point form wearing the axis pair, and the slope −b/a is readable before any point is substituted.',
    },
    {
      kind: 'equation',
      latex: '\\frac{x}{a} + \\frac{y}{b} = 1 \\qquad (a \\neq 0, \\; b \\neq 0) \\tag{2.4}',
      note: 'The intercept form. Engine witness: a = 6, b = 4 gives x/6 + y/4 = 1, which multiplies out to 2x + 3y − 12 = 0, cuts the axes at (6, 0) and (0, 4), and reads in slope–intercept style as y = −(2/3)x + 4 — slope −b/a = −4/6 = −2/3.',
    },
    {
      kind: 'figure',
      caption: 'The intercept triangle of the census line 2x + 3y − 12 = 0, true to scale at 52 pixels per unit: the line cuts the x-axis at A(6, 0) and the y-axis at B(0, 4), and the panel triangle with legs a = 6 and b = 4 is exactly the region the line fences off with the axes. The slope is read without any point: m = −b/a = −4/6 = −2/3, the negative ratio of the cuts — the line falls as it runs right, and the triangle’s hypotenuse shows it. Badge 3 records the triangle’s area ab/2 = 12, a quantity the next lesson will reuse when it computes areas from intercept data.',
      svg: cg201F4(
        'The intercept triangle of 2x + 3y − 12 = 0: cuts at (6, 0) and (0, 4), legs 6 and 4, slope −b/a = −2/3',
        'A coordinate frame with the blue line from (0, 4) to (6, 0) extended slightly both ways. The green-stroked panel triangle spans the origin, (6, 0) and (0, 4); the right angle at O is marked. Violet dots mark the two cuts, labels give a = 6 and b = 4, and badges read the slope −b/a = −4/6, the legs and the area 12.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — two intercept lines and their meeting point',
      steps: [
        'First line: intercepts $a = 6$, $b = 4$ — the engine line. Intercept form: $\\dfrac{x}{6} + \\dfrac{y}{4} = 1$; multiplied through by 12: $2x + 3y - 12 = 0$.',
        'Second line: intercepts $a = 3$, $b = 6$. Intercept form: $\\dfrac{x}{3} + \\dfrac{y}{6} = 1$; multiplied through by 6: $2x + y - 6 = 0$.',
        'Their intercept sums differ — $6 + 4 = 10$ against $3 + 6 = 9$ — so they are distinct lines; but each slope is read straight off its cuts: $-4/6 = -2/3$ for the first, $-6/3 = -2$ for the second.',
        'Solve the pair for the meeting point: subtract the second equation from the first: $(2x + 3y) - (2x + y) = 12 - 6$, so $2y = 6$ and $y = 3$; then $2x + 3 = 6$ gives $x = 3/2$.',
        'Verify the meeting point in BOTH intercept forms: $\\dfrac{3/2}{6} + \\dfrac{3}{4} = \\dfrac{1}{4} + \\dfrac{3}{4} = 1$ and $\\dfrac{3/2}{3} + \\dfrac{3}{6} = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$ — both satisfied, so (3/2, 3) belongs to both lines.',
      ],
      answer: 'The lines x/6 + y/4 = 1 (2x + 3y = 12) and x/3 + y/6 = 1 (2x + y = 6) meet at (3/2, 3), verified in both intercept forms.',
    },
    {
      kind: 'para',
      text: 'One reading of the intercept form has earned a name of its own, because it is the form calculators and data plots speak natively. Solving x/a + y/b = 1 for y gives y = −(b/a)x + b: a slope m = −b/a and a constant term equal to the y-intercept c = b. The slope–intercept form y = mx + c is the working form of the whole lesson — it is the point–slope form anchored at (0, c), which is why the anchor is hidden in the constant. Its census reading: put x = 0 and the equation hands back y = c (the y-cut); put y = 0 and it hands back x = −c/m (the x-cut, which exists whenever m ≠ 0). For the engine line 2x + 3y − 12 = 0 the reading is y = −(2/3)x + 4 — slope −2/3, y-intercept 4, and the x-intercept −c/m = −4/(−2/3) = 6, the whole intercept triangle recovered from two numbers. Every conversion in the final census table passes through this form at least once, which is why the next Illustration drills it.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE NORMAL FORM                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Normal Form' },
    {
      kind: 'para',
      text: 'Every form so far described a line by points or slopes chosen on it. The normal form changes the anatomy completely: it describes the line by the ONE perpendicular dropped from the origin — a single segment whose length and direction together pin the line down. Drop the perpendicular from O onto the line, let N be its foot, and write p = |ON| for the length (always nonnegative) and α for the angle the segment ON makes with the positive x-axis. Then the direction of ON is the unit vector (cos α, sin α), the foot N is the point (p cos α, p sin α), and the line is precisely the set of points whose projection onto the ON direction equals p — because ON is perpendicular to the line, the component of any point of the line along ON is constant, equal to the length of ON itself. Unpacking that projection with the dot product gives the normal equation: x cos α + y sin α = p. Two numbers — p and α — and the line is fixed, the way a circle was fixed in Chapter 1 by one centre and one radius.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The normal form',
      text: 'A line is said to be in normal form if it is written as $x\\cos\\alpha + y\\sin\\alpha = p$, where $p$ is the length of the perpendicular from the origin to the line ($p \\geq 0$) and $\\alpha$ is the angle that perpendicular makes with the positive x-axis. Thus, $P(x, y)$ lies on the line $\\iff$ the projection of $(x, y)$ along the unit normal $(\\cos\\alpha, \\sin\\alpha)$ equals $p$. Every line admits a normal form; the normal direction is defined up to a sign, and the sign rule below fixes the choice so that $p$ comes out nonnegative.',
    },
    {
      kind: 'derivation',
      title: 'The conversion machine: general form to normal form',
      statement: 'Claim: any line ax + by + c = 0 (a, b not both zero) can be written in the normal form x cos α + y sin α = p by dividing through by ±√(a² + b²), the sign chosen to make the right side nonnegative.',
      steps: [
        {
          label: 'Move the constant across',
          explanation: 'Write the line as ax + by = −c, so the left side is the dot product of (x, y) with the fixed vector (a, b) — the normal vector, perpendicular to the line.',
          formula: 'a x + b y = -c',
        },
        {
          label: 'Measure the normal vector',
          explanation: 'The length of (a, b) is √(a² + b²). Dividing the equation by this length turns the normal vector into a UNIT vector — the only change allowed to an equation, multiplying by a nonzero constant.',
          formula: '\\frac{a}{\\pm\\sqrt{a^2+b^2}} x + \\frac{b}{\\pm\\sqrt{a^2+b^2}} y = \\frac{-c}{\\pm\\sqrt{a^2+b^2}}',
        },
        {
          label: 'Choose the sign by the sign rule',
          explanation: 'Choose the sign of the divisor so the right-hand side is nonnegative: if −c > 0 divide by +√(a² + b²); if −c < 0 divide by −√(a² + b²). Then the right side is p = |c|/√(a² + b²) ≥ 0, and the left coefficients are cos α and sin α — automatically a unit vector, since cos²α + sin²α = (a² + b²)/(a² + b²) = 1.',
          formula: '\\cos\\alpha = \\frac{a}{\\pm\\sqrt{a^2+b^2}}, \\quad \\sin\\alpha = \\frac{b}{\\pm\\sqrt{a^2+b^2}}, \\quad p = \\frac{|c|}{\\sqrt{a^2+b^2}}',
        },
        {
          label: 'Verify on the spine line L',
          explanation: 'For L: 3x + 4y − 12 = 0: √(3² + 4²) = 5 (the 3-4-5 triangle), and −c = 12 > 0, so divide by +5: cos α = 3/5 = 0.6, sin α = 4/5 = 0.8, p = 12/5 = 2.4000000 — the foot N = (2.4·0.6, 2.4·0.8) = (1.44, 1.92), exactly the triangle Figure F5 draws.',
          formula: '\\frac{3}{5}x + \\frac{4}{5}y = \\frac{12}{5}',
        },
      ],
      result: 'The conversion machine delivers x cos α + y sin α = p with p = |c|/√(a² + b²) — Equation (2.5) — and the sign rule guarantees p ≥ 0 every time; forgetting the sign choice is the classic error this form examines.',
    },
    {
      kind: 'equation',
      latex: 'x\\cos\\alpha + y\\sin\\alpha = p \\qquad \\left(p = \\frac{|c|}{\\sqrt{a^2+b^2}}\\right) \\tag{2.5}',
      note: 'The normal form. Two pinned witnesses: L: 3x + 4y − 12 = 0 gives cos α = 3/5, sin α = 4/5, p = 12/5 = 2.4000000; the census line 2x + 3y = 12 gives cos α = 2/√13 = 0.5547002, sin α = 3/√13 = 0.8320503, p = 12/√13 = 3.3282012.',
    },
    {
      kind: 'figure',
      caption: 'The normal form of the spine line L: 3x + 4y − 12 = 0, true to scale at 64 pixels per unit. The amber segment ON is the perpendicular from the origin to the line, with foot N at (1.44, 1.92): its length is p = 12/5 = 2.4000000 and its direction makes the angle α with the x-axis, cos α = 3/5 = 0.6 and sin α = 4/5 = 0.8. The green panel triangle is the 3-4-5 triangle scaled by 2.4/5 — legs 1.44 = p·cos α and 1.92 = p·sin α, hypotenuse 2.4 — and the red square at the base marks the right angle that makes ON a perpendicular drop. The intercept witnesses (4, 0) and (0, 3) of L sit on the blue line exactly as the intercept form predicts.',
      svg: cg201F5(
        'The normal form of L: 3x + 4y − 12 = 0 — the perpendicular ON of length p = 2.4 at angle α, cos α = 3/5, sin α = 4/5, foot N(1.44, 1.92)',
        'A coordinate frame with the blue line L through (4, 0) and (0, 3). The amber perpendicular runs from the origin to the foot N(1.44, 1.92), with the angle α marked at the origin. A green dashed triangle shows legs 1.44 and 1.92 and hypotenuse 2.4, right angle marked. Badges list cos α = 0.6, sin α = 0.8 and p = 12/5 = 2.4000000.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the normal form of the spine line L',
      steps: [
        'Write $L$ as $3x + 4y = 12$ and measure the normal vector: $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$ — the 3-4-5 triangle.',
        'Since $-c = 12 > 0$, the sign rule says divide by $+5$: $\\dfrac{3}{5}x + \\dfrac{4}{5}y = \\dfrac{12}{5}$.',
        'Read the census: $\\cos\\alpha = 3/5 = 0.6$, $\\sin\\alpha = 4/5 = 0.8$, $p = 12/5 = 2.4000000$.',
        'Locate the foot: $N = (p\\cos\\alpha, p\\sin\\alpha) = (2.4 \\times 0.6, \\; 2.4 \\times 0.8) = (1.44, 1.92)$.',
        'Verify N on L: $3(1.44) + 4(1.92) = 4.32 + 7.68 = 12$ — and the segment ON has length $\\sqrt{1.44^2 + 1.92^2} = \\sqrt{2.0736 + 3.6864} = \\sqrt{5.76} = 2.4$ exactly.',
        'Cross-check with the distance idea: p is the distance of the origin from L, which the next lesson computes as $|c|/\\sqrt{a^2+b^2} = 12/5$ — the same number by a second road.',
      ],
      answer: 'L in normal form: (3/5)x + (4/5)y = 12/5, with cos α = 0.6, sin α = 0.8, p = 12/5 = 2.4000000 and foot N(1.44, 1.92).',
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the normal form of 2x + 3y = 12 and the sign rule at work',
      steps: [
        'The census line: $2x + 3y = 12$; the normal vector $(2, 3)$ has length $\\sqrt{13} = 3.6055513$.',
        'Here $c = -12$ (writing the line as $2x + 3y - 12 = 0$), so $-c = 12 > 0$: divide by $+\\sqrt{13}$.',
        'Normal form: $\\dfrac{2}{\\sqrt{13}}x + \\dfrac{3}{\\sqrt{13}}y = \\dfrac{12}{\\sqrt{13}}$, so $\\cos\\alpha = 2/\\sqrt{13} = 0.5547002$, $\\sin\\alpha = 3/\\sqrt{13} = 0.8320503$, $p = 12/\\sqrt{13} = 3.3282012$.',
        'Check the unit condition: $0.5547002^2 + 0.8320503^2 = 0.3076923 + 0.6923077 = 1$ — the divisor really did normalize the vector.',
        'Now flip the line to $-2x - 3y + 12 = 0$ — the SAME line, different signs. Here $-c = -12 < 0$, so the sign rule says divide by $-\\sqrt{13}$: the coefficients become $+2/\\sqrt{13}$ and $+3/\\sqrt{13}$ again and $p = 3.3282012$ again.',
        'That is the sign rule earning its keep: without it, dividing the flipped equation by $+\\sqrt{13}$ would give cos α = −0.5547002 and p = −3.3282012 — a NEGATIVE p, which the definition forbids. Same line, wrong sign, wrong form.',
      ],
      answer: '2x + 3y = 12 in normal form: cos α = 0.5547002, sin α = 0.8320503, p = 12/√13 = 3.3282012; the sign rule survives the sign-flip of the whole equation.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The sign rule is not optional',
      text: 'In the conversion to normal form, the divisor ±√(a² + b²) must be chosen so that the right side is NONNEGATIVE. A negative p is a formal contradiction — p is a length — and a p computed with the wrong sign pairs with a reflected angle (α + 180°), so both readings come out wrong together. Check by the shortcut: sign of the divisor = sign of −c.',
    },
    {
      kind: 'para',
      text: 'Why bother with a form that needs a square root and an angle, when the general form is cheaper to write? Because the normal form is the one that carries the distance in plain sight: p IS the distance of the origin from the line, and in the next lesson the distance of ANY point from ANY line will be computed by shifting this idea — move the point to the origin in your head and the same machine reads the answer. The normal form is also the form in which two parallel lines confess the gap between them: the parallel family 3x + 4y + k = 0 has every member at normal distance |k|/5 from the origin (the √(3² + 4²) = 5 denominator never changes), so the distance between 3x + 4y = 12 and 3x + 4y = 3 will be |12 − 3|/5 — arithmetic the family section below sets up. Chapter 2.2 will run this form hard; the conversion machine must be cold by then.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE SYMMETRIC (PARAMETRIC) FORM                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Symmetric (Parametric) Form' },
    {
      kind: 'para',
      text: 'The last form changes the variable itself. Instead of asking “which pairs (x, y) satisfy this equation?”, it asks “where do we stand after walking distance r along the line?” — and answers with a formula. Fix a point P₁(x₁, y₁) on the line and a direction angle θ, with direction cosines cos θ and sin θ (a unit vector in the direction of travel). A displacement of signed length r along that direction lands at the point whose coordinates add r·cos θ to the abscissa and r·sin θ to the ordinate: x = x₁ + r cos θ, y = y₁ + r sin θ. Eliminating r between the two gives the symmetric form (x − x₁)/cos θ = (y − y₁)/sin θ = r — two quotients equal to one parameter, which is why the form is called symmetric: x and y enter it identically. The parameter r is SIGNED: r > 0 lands forward along the θ-direction, r < 0 lands backward along the opposite ray, r = 0 stays at P₁. One number, the whole line.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The symmetric (parametric) form',
      text: 'A line through P₁(x₁, y₁) making angle θ with the positive x-axis is said to be in symmetric (or parametric) form when written $\\dfrac{x - x_1}{\\cos\\theta} = \\dfrac{y - y_1}{\\sin\\theta} = r$, equivalently $x = x_1 + r\\cos\\theta$, $y = y_1 + r\\sin\\theta$. Thus, every real $r$ names exactly one point of the line, the signed distance r from P₁ along the θ-direction — positive forward, negative backward — and two parametric points are |r₁ − r₂| apart along the line.',
    },
    {
      kind: 'equation',
      latex: '\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r, \\qquad x = x_1 + r\\cos\\theta, \\;\\; y = y_1 + r\\sin\\theta \\tag{2.6}',
      note: 'The symmetric (parametric) form. Engine witness: from (2, 3) at θ = 60°, r = 5 lands at (2 + 2.5, 3 + 5·0.8660254) = (4.5, 7.3301270) and r = −5 lands at (−0.5, −1.3301270) — the two ±r witnesses, 10 apart.',
    },
    {
      kind: 'figure',
      caption: 'The parametric machine, true to scale at 40 pixels per unit: the fixed point P₁(2, 3) with the horizontal reference dashed in, the angle θ = 60° marked from it, and the violet arrow running r = +5 forward to (4.5, 7.3301270) while the amber arrow runs r = −5 backward to (−0.5, −1.3301270). The forward step adds 5·cos 60° = 2.5 to the abscissa and 5·sin 60° = 4.3301270 to the ordinate; the backward step subtracts exactly the same pair — which is why the two witnesses are 10 apart and why the distance between two parametric points is the difference of their r values. One signed number r sweeps the entire line: that is the census power the form buys.',
      svg: cg201F6(
        'The parametric ray from (2, 3) at 60°: r = +5 lands at (4.5, 7.3301270), r = −5 at (−0.5, −1.3301270)',
        'A coordinate frame with the blue line through (2, 3) at inclination 60°. The violet arrow from P₁(2, 3) runs forward to Q(4.5, 7.3301270); the amber arrow runs backward to P(−0.5, −1.3301270). The 60° angle is marked from a dashed horizontal reference, and badges restate the coordinate updates x = 2 + r·cos θ and y = 3 + r·sin θ with the sign rule for r.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 8 — the ±r witnesses on the 60° ray',
      steps: [
        'Fix the machine: $P_1 = (2, 3)$ and $\\theta = 60^\\circ$, so $\\cos\\theta = 1/2$ and $\\sin\\theta = \\sqrt{3}/2 = 0.8660254$.',
        'Forward landing: $r = 5$ gives $x = 2 + 5 \\times \\tfrac{1}{2} = 4.5$ and $y = 3 + 5 \\times 0.8660254 = 3 + 4.3301270 = 7.3301270$.',
        'Backward landing: $r = -5$ flips BOTH steps: $x = 2 - 2.5 = -0.5$ and $y = 3 - 4.3301270 = -1.3301270$.',
        'So the pinned witness pair is $(4.5, 7.3301270)$ and $(-0.5, -1.3301270)$ — symmetric about $P_1$ in the parameter, not in the coordinates: their midpoint is $\\left(\\tfrac{4.5 - 0.5}{2}, \\tfrac{7.3301270 - 1.3301270}{2}\\right) = (2, 3) = P_1$, as it must be.',
        'Distance along the line: the two landings are $|5 - (-5)| = 10$ apart — and the direct distance check agrees: $\\sqrt{(4.5 + 0.5)^2 + (7.3301270 + 1.3301270)^2} = \\sqrt{25 + 75} = \\sqrt{100} = 10$.',
        'Direction cosines survive the sign: the displacement $(4.5 - 2, \\; 7.3301270 - 3) = (2.5, 4.3301270)$ is exactly $5 \\times (\\tfrac{1}{2}, \\tfrac{\\sqrt{3}}{2})$ — the parameter carries both the length and the direction at once.',
      ],
      answer: 'r = 5 lands at (4.5, 7.3301270), r = −5 at (−0.5, −1.3301270); the pair is 10 apart and symmetric about (2, 3) in the parameter.',
    },
    {
      kind: 'para',
      text: 'The parametric view reorganizes every earlier form as a special case of one machine. The direction cosines of the line can be taken as (−b, a)/√(a² + b²) from the general form ax + by + c = 0 — the normal vector (a, b) rotated a quarter turn, which is why the perpendicular member of a family swaps coefficients below. For the census line 2x + 3y = 12 the direction is (−3, 2)/√13, so cos θ = −0.8320503 and sin θ = 0.5547002: a direction cosines census on the same line the normal form dressed differently. And the form earns its keep in problems that walk along walls — reflections, shortest paths, ladder problems — because “walk r units along the line” is exactly what the parameter does. The final exercise set turns this crank on a reflection-ray problem and checks the turn geometrically.',
    },

    /* -------------------------------------------------------------- */
    /* 7. PARALLEL AND PERPENDICULAR MEMBERS                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Parallel and Perpendicular Members' },
    {
      kind: 'para',
      text: 'Everything in this lesson now converges on one question: given a line, produce the OTHER lines the problem wants — the parallel one through a given point, the perpendicular one through the same point. The answer is a coefficient census. In the general form ax + by + c = 0 the direction of the line is carried entirely by the ratio a : b; the constant c merely slides the line along its own direction. So holding (a, b) fixed and varying the constant produces the parallel family ax + by + k = 0 — infinitely many parallel members, one for each k, all with slope −a/b. And to turn a quarter-circle, rotate the normal vector (a, b) by 90°: the rotated normal is (b, −a), so the perpendicular family is bx − ay + k = 0, all members with slope b/a = −1/(−a/b) — the product law from the direction census, visible in the coefficients themselves. No slopes need be computed; the coefficients tell the whole story.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The two families of a line',
      text: 'Every line ax + by + c = 0 owns two infinite families: the parallel family $ax + by + k = 0$ (one member per constant k, each with slope $-a/b$) and the perpendicular family $bx - ay + k = 0$ (each with slope $b/a$, so $(-a/b) \\times (b/a) = -1$). Thus, a member through a given point $(x_1, y_1)$ is fixed by substituting the point to find $k$: for L: 3x + 4y − 12 = 0 the parallel member through (1, 2) is 3x + 4y − 11 = 0 and the perpendicular member is 4x − 3y + 2 = 0.',
    },
    {
      kind: 'example',
      title: 'Illustration 9 — the pencil through (1, 2), built twice',
      steps: [
        'Parallel member: keep the coefficients of $L$: $3x + 4y + k = 0$ and substitute $(1, 2)$: $3(1) + 4(2) + k = 0$, so $k = -11$ and the member is $3x + 4y - 11 = 0$.',
        'Check it: its slope is $-3/4$ — equal to the slope of $L$ — and it contains (1, 2), so it is exactly the parallel through (1, 2), parallel to $L$ and distinct from it (constants 11 against 12).',
        'Perpendicular member: swap and negate — $4x - 3y + k = 0$ — and substitute $(1, 2)$: $4(1) - 3(2) + k = 0$, so $k = 2$ and the member is $4x - 3y + 2 = 0$.',
        'Now the chapter’s small miracle: Illustration 3 built the line through (1, 2) with slope 4/3 by the point–slope form and got the SAME $4x - 3y + 2 = 0$.',
        'Why they must agree: the slope of $L$ is $-3/4$, so the perpendicular slope is $-1/(-3/4) = 4/3$ — the swap-and-negate machine and the product law are the same fact written in coefficients and in slopes respectively.',
        'The product check closes it: $(-3/4) \\times (4/3) = -1$ — perpendicularity certified both ways, and the witness (4, 6) sits on the perpendicular member too: $4(4) - 3(6) + 2 = 0$.',
      ],
      answer: 'Parallel member 3x + 4y − 11 = 0 and perpendicular member 4x − 3y + 2 = 0 through (1, 2); the latter coincides with the point–slope construction of slope 4/3.',
    },
    {
      kind: 'figure',
      caption: 'The family pencil through (1, 2), true to scale at 46 pixels per unit: the spine line L (blue), its parallel member 3x + 4y − 11 = 0 through (1, 2) (green), and its perpendicular member 4x − 3y + 2 = 0 through the same point (amber), with the right angle between the last two marked red at (1, 2). The parallel member keeps the coefficients (3, 4) and changes only the constant (12 to 11); the perpendicular member swaps them to (4, −3) — the coefficient census of the theorem box, drawn. Note how the perpendicular member also passes through (4, 6): the staircase witness of Figure F1 was a point of it all along.',
      svg: cg201F7(
        'The pencil through (1, 2): L (blue), the parallel member 3x + 4y − 11 = 0 (green) and the perpendicular member 4x − 3y + 2 = 0 (amber), right angle marked',
        'A coordinate frame with three lines: the blue spine line L: 3x + 4y − 12 = 0, the green parallel member through (1, 2), and the amber perpendicular member through (1, 2) rising steeply. The hinge point (1, 2) is a violet dot and the right angle between the parallel and perpendicular members is marked in red. Badges restate the family recipes and the slope product −1.',
      ),
    },
    {
      kind: 'para',
      text: 'One more property of the parallel family is worth parking here because the next lesson prices it: the members 3x + 4y + k = 0 are EQUIDISTANT in pairs with equal k-gaps. In normal form each member reads (3/5)x + (4/5)y = −k/5 after the sign rule, so the distance of the member with constant k from the origin is |k|/5 — the √(3² + 4²) = 5 in the denominator is the same for the whole family. The distance between 3x + 4y = 12 and 3x + 4y = 3 is therefore |12 − 3|/5 = 9/5 = 1.8, a one-line computation Chapter 2.2 will derive properly from the distance formula. This is the practical dividend of the normal form: parallel distance becomes subtraction of constants over a shared denominator.',
    },

    /* -------------------------------------------------------------- */
    /* 8. THE CONVERSION CENSUS                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Conversion Census' },
    {
      kind: 'para',
      text: 'The six forms are not six topics; they are one line wearing six outfits, and the exam asks you to change outfits at speed. The comparison table below states what each form NEEDS and what each form GIVES — the need and the guarantee — with the chapter’s own witnesses in the last column. Study the shape of the table rather than the rows: every form is a reparametrization of the same degree-one equation, so every conversion is algebra — multiply, divide, substitute, solve — and no conversion ever needs new geometry. The census line chosen for the second table and for Figure F8 is 2x + 3y − 12 = 0: a cousin of the spine line L with the same machinery but fresh coefficients, so the readings cannot be confused with L’s.',
    },
    {
      kind: 'table',
      caption: 'The six forms of the equation of a straight line — need, guarantee, and the chapter witness each carries',
      head: ['Form', 'Equation', 'Needs', 'Guarantees', 'Chapter witness'],
      rows: [
        ['Slope–intercept', 'y = mx + c', 'slope m and y-intercept c', 'instant slope and y-cut', '2x + 3y = 12 → y = −(2/3)x + 4'],
        ['Point–slope', 'y − y₁ = m(x − x₁)', 'one point and the slope', 'the line through the anchor', '(1, 2) with m = 4/3 → 4x − 3y + 2 = 0'],
        ['Two–point', 'determinant (2.3) = 0', 'two distinct points', 'the line plus the collinearity test', '(1, 2), (4, 6), (7, 10) collinear'],
        ['Intercept', 'x/a + y/b = 1', 'the two axis cuts', 'both intercepts, slope −b/a', 'x/6 + y/4 = 1 → 2x + 3y − 12 = 0'],
        ['Normal', 'x cos α + y sin α = p', 'length p and direction α of the perpendicular from O', 'distance p of the origin from the line', 'L: p = 12/5 = 2.4000000, cos α = 3/5, sin α = 4/5'],
        ['Symmetric (parametric)', '(x − x₁)/cos θ = (y − y₁)/sin θ = r', 'one point and direction angle θ', 'position by signed distance r', '(2, 3) at 60°: r = 5 → (4.5, 7.3301270)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The conversion census in one picture, true to scale at 48 pixels per unit: the line 2x + 3y − 12 = 0 drawn once, with all five non-general readings pinned to it in place. Badge 1 is the general sentence itself; badge 2 the slope–intercept reading y = −(2/3)x + 4; badge 3 the intercept reading x/6 + y/4 = 1 with the cuts (6, 0) and (0, 4) dotted in violet; badge 4 the normal reading with the perpendicular ON drawn to the foot N₂ at (1.8461538, 2.7692308), length p = 3.3282012, right angle marked; badge 5 the parametric reading from (6, 0) along the direction (−3, 2)/√13, arrowed toward (3, 2). One picture, five sentences — the census is the lesson.',
      svg: cg201F8(
        'The conversion census: the line 2x + 3y − 12 = 0 with its intercepts, normal foot N₂ and parametric direction all marked, five badges',
        'A coordinate frame with the blue line 2x + 3y − 12 = 0 through (6, 0) and (0, 4). The amber perpendicular from the origin meets the line at the foot N₂(1.8461538, 2.7692308) with the right angle marked; a violet dashed arrow from (6, 0) points along the direction (−3, 2)/√13. Five badges on the right list the general, slope–intercept, intercept, normal and parametric readings.',
      ),
    },
    {
      kind: 'table',
      caption: 'The conversion census of 2x + 3y − 12 = 0 — one line read six ways, every number engine-checked',
      head: ['Reading', 'Sentence', 'Pinned numbers'],
      rows: [
        ['General', '2x + 3y − 12 = 0', 'slope m = −a/b = −2/3 = −0.6666667'],
        ['Slope–intercept', 'y = −(2/3)x + 4', 'm = −2/3, c = 4'],
        ['Intercept', 'x/6 + y/4 = 1', 'cuts (6, 0) and (0, 4); triangle area 12'],
        ['Point–slope (anchored at (6, 0))', 'y − 0 = −(2/3)(x − 6)', 'reduces to 2x + 3y − 12 = 0'],
        ['Normal', '(2/√13)x + (3/√13)y = 12/√13', 'p = 3.3282012, cos α = 0.5547002, sin α = 0.8320503; foot N₂ (1.8461538, 2.7692308)'],
        ['Parametric (from (6, 0))', 'x = 6 − (3/√13) r, y = (2/√13) r', 'r = √13 = 3.6055513 lands at (3, 2), on the line'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 10 — one line, all six readings, one direction-cosines check',
      steps: [
        'General to slope–intercept: solve $2x + 3y = 12$ for $y$: $y = -\\dfrac{2}{3}x + 4$ — slope $-2/3 = -0.6666667$, y-intercept 4.',
        'Slope–intercept to intercept: put $y = 0$ for the x-cut: $x = 6$; put $x = 0$ for the y-cut: $y = 4$. So $\\dfrac{x}{6} + \\dfrac{y}{4} = 1$.',
        'To point–slope: anchor at the x-cut: $y - 0 = -\\dfrac{2}{3}(x - 6)$ — expand: $y = -\\dfrac{2}{3}x + 4$, the same sentence back again.',
        'To normal form: $\\sqrt{2^2 + 3^2} = \\sqrt{13}$ and $-c = 12 > 0$, so divide by $+\\sqrt{13}$: $p = 12/\\sqrt{13} = 3.3282012$, $\\cos\\alpha = 0.5547002$, $\\sin\\alpha = 0.8320503$.',
        'To parametric: the direction is $(-b, a)/\\sqrt{a^2+b^2} = (-3, 2)/\\sqrt{13}$ from the x-cut $(6, 0)$: $x = 6 - \\dfrac{3}{\\sqrt{13}} r$, $y = \\dfrac{2}{\\sqrt{13}} r$.',
        'Check the parametric census at $r = \\sqrt{13}$: $x = 6 - 3 = 3$, $y = 2$ — and $2(3) + 3(2) - 12 = 0$ certifies the landing point (3, 2) on the line.',
      ],
      answer: 'All six readings of 2x + 3y − 12 = 0 produced and cross-checked; the parametric machine lands on (3, 2) at r = √13 = 3.6055513.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The general form ax + by + c = 0 is the common envelope — every other form converts to it by expansion and to it from it by the census table.',
        'The slope–intercept form y = mx + c is the working form: read m = −a/b and c = −(c/a)… carefully — c here is the y-cut of the SOLVED form, not the constant of the general form.',
        'The point–slope and two–point forms are the constructors: they BUILD the equation from data, and the two–point determinant doubles as the collinearity test.',
        'The intercept form x/a + y/b = 1 is the axis-cuts specialist: triangle areas ab/2 and intercept sums come free.',
        'The normal form x cos α + y sin α = p is the distance specialist: p is the origin’s distance from the line, computed by the sign-ruled division by ±√(a² + b²).',
        'The symmetric (parametric) form is the motion specialist: one signed parameter r walks the line, and |r₁ − r₂| is distance along it.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. THE VOCABULARY REGISTER                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Slope (gradient)', def: 'The pair-independent rise-over-run ratio m = Δy/Δx of a non-vertical line, equal to tan θ for inclination θ; the identity card of the line’s direction.' },
        { term: 'Inclination', def: 'The angle θ, measured counterclockwise from the positive x-axis to the line, in [0°, 180°); its tangent is the slope whenever the tangent exists.' },
        { term: 'Rise and run', def: 'The signed vertical change Δy and horizontal change Δx between two points of the line; the right-triangle legs every slope reading decomposes into.' },
        { term: 'Point–slope form', def: 'The sentence y − y₁ = m(x − x₁): a line named by one fixed point and its slope — the slope census with the denominator cleared.' },
        { term: 'Two–point form', def: 'The line equation built from two distinct points, equivalently the determinant condition of Equation (2.3), whose vanishing certifies collinearity of three points.' },
        { term: 'x-intercept / y-intercept', def: 'The abscissa of the crossing with the x-axis (found at y = 0) and the ordinate of the crossing with the y-axis (found at x = 0); a line through the origin has both zero and admits no intercept form.' },
        { term: 'Intercept form', def: 'x/a + y/b = 1 for a line cutting the axes at (a, 0) and (0, b), a·b ≠ 0; its slope reads −b/a before any point is substituted.' },
        { term: 'Slope–intercept form', def: 'y = mx + c: the line named by its slope and y-cut; the point–slope form anchored at (0, c).' },
        { term: 'Normal (from the origin)', def: 'The perpendicular segment from the origin to the line; its foot N has coordinates (p cos α, p sin α) when the line is in normal form.' },
        { term: 'Normal form', def: 'x cos α + y sin α = p with p ≥ 0 the length of the origin-perpendicular and α its direction angle; produced from ax + by + c = 0 by the sign-ruled division by ±√(a² + b²).' },
        { term: 'Direction cosines', def: 'The pair (cos θ, sin θ) — a unit vector in the line’s direction; from the general form they may be taken as (−b, a)/√(a² + b²).' },
        { term: 'Symmetric (parametric) form', def: '(x − x₁)/cos θ = (y − y₁)/sin θ = r: the line walked by one signed parameter r, with distance between points read as |r₁ − r₂|.' },
        { term: 'Parallel family', def: 'The infinite set ax + by + k = 0 sharing the line’s coefficients (a, b) and varying only the constant; all members have slope −a/b and paired distances differing by |Δk|/√(a² + b²).' },
        { term: 'Perpendicular member', def: 'A member of the family bx − ay + k = 0, obtained by swapping and negating the normal vector; its slope b/a makes the product with −a/b equal −1.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE EXAM REGISTER AND THE CHAPTER ARC                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Exam Register and the Chapter Arc' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'Straight Lines is the workhorse unit of JEE Main’s Coordinate Geometry block, and lesson 2.1 is its grammar: converting a line between forms, reading slopes, intercepts and normal distances from coefficients, and testing collinearity by determinant are all single-step scoring techniques. Expect the sign rule of the normal form, the −b/a intercept-slope reading, the |r₁ − r₂| parametric distance, and “find the parallel/perpendicular member through a point” as quick-fire items; the chapter’s later lessons build the distance, angle and family machinery on exactly this foundation.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named: this lesson opened the Straight Lines arc by making the line itself the object — six forms, one census, all interconvertible. The arc now runs uphill through the measurement machinery: Angles, Distances and Concurrency (2.2) computes what these forms merely promise — the angle between two lines, the distance from a point to a line via the normal-form idea, the foot of a perpendicular and the concurrency test; The Family of Lines (2.3) promotes the pencil of Figure F7 from three lines to the general family L₁ + λL₂ = 0 and extracts fixed points from it; Shifting the Axes (2.4) and Rotation of Axes and the Invariants (2.5) move the frame itself and ask what survives the motion — closing the chapter where this lesson began, with forms that transform lawfully. Every one of those lessons will speak this lesson’s language without re-teaching it: the slope census, the sign rule, the two families, and the conversion table are now shared currency for the rest of Coordinate Geometry.',
    },

    /* -------------------------------------------------------------- */
    /* 11. THE QUIZ                                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The spine line L: 3x + 4y − 12 = 0 cuts the coordinate axes at which pair of points?',
          options: ['(12, 0) and (0, 12)', '(3, 0) and (0, 4)', '(4, 4) and (3, 3)', '(4, 0) and (0, 3)', '(0, 4) and (0, 3)'],
          answer: 3,
          explain: 'Put y = 0: 3x = 12 so x = 4, giving (4, 0); put x = 0: 4y = 12 so y = 3, giving (0, 3). Option 1 mistakes the constant for both cuts, option 2 reads the coefficients themselves, option 3 invents equal cuts, option 5 stacks both cuts on the y-axis — none of them satisfies 3x + 4y = 12 on both axes at once.',
        },
        {
          q: 'In the normal form of L: 3x + 4y − 12 = 0, the distance p of the origin from the line is',
          options: ['12/13 = 0.9230769', '5/12 = 0.4166667', '12/5 = 2.4000000', '12/25 = 0.48', '13/5 = 2.6'],
          answer: 2,
          explain: 'The conversion machine gives p = |c|/√(a² + b²) = 12/√(9 + 16) = 12/5 — the 3-4-5 triangle doing the work. Options 1 and 5 use 13 or 13/5 as if the coefficients were (2, 3) or inverted the ratio; option 4 squares the denominator; option 2 inverts p. Only 12/5 pairs with cos α = 3/5, sin α = 4/5.',
        },
        {
          q: 'A line is parametrised from (2, 3) at θ = 60°. The point at signed distance r = 5 along the forward ray is',
          options: ['(4.5, 7.3301270)', '(4.5, 6.3301270)', '(5.0, 7.3301270)', '(4.5, 7.5000000)', '(4.3301270, 7.5)'],
          answer: 0,
          explain: 'x = 2 + 5·cos 60° = 2 + 2.5 = 4.5 and y = 3 + 5·sin 60° = 3 + 4.3301270 = 7.3301270, exactly the engine value. Option 2 uses 1 for sin 60°, option 3 adds the whole r to x, option 4 rounds sin 60° to 0.9, option 5 swaps the cosine step into x and misplaces the offset into y.',
        },
        {
          q: 'The member of the family perpendicular to L: 3x + 4y − 12 = 0 that passes through (1, 2) is',
          options: ['3x + 4y − 11 = 0', '4x − 3y − 2 = 0', '3x − 4y + 5 = 0', '4x + 3y − 10 = 0', '4x − 3y + 2 = 0'],
          answer: 4,
          explain: 'The perpendicular family swaps and negates the normal vector: 4x − 3y + k = 0. Substituting (1, 2): 4 − 6 + k = 0, so k = 2 and the member is 4x − 3y + 2 = 0 — the same line the point–slope form built with slope 4/3. Option 1 is the parallel member (k = −11), option 2 flips the sign of k, options 3 and 4 rotate the normal vector incorrectly.',
        },
        {
          q: 'The slope of the spine line L: 3x + 4y − 12 = 0 is',
          options: ['3/4', '−4/3', '−3/4', '4/3', '−1'],
          answer: 2,
          explain: 'Solving for y: 4y = −3x + 12 gives y = −(3/4)x + 3, so m = −3/4 = −0.75 — negative because L falls to the right (its x-intercept 4 sits to the right of its y-intercept 3). The value 4/3 is the perpendicular slope, 3/4 drops the sign, −4/3 inverts the ratio, and −1 is no line’s slope here.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 12. THE EXERCISES — the ladder L1 to L6                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — fifteen questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Compute the slope of the line through (1, 2) and (4, 6), and the slope of the line through (−2, 3) and (4, −1). State for each whether the line rises or falls to the right.',
              solution: [
                'Take the first pair: rise $6 - 2 = 4$, run $4 - 1 = 3$.',
                'So $m_1 = 4/3 = 1.3333$ — positive, hence rising.',
                'Take the second pair: rise $-1 - 3 = -4$, run $4 - (-2) = 6$.',
                'So $m_2 = -4/6 = -2/3 = -0.6666667$ — negative, hence falling.',
                'Check the tangent reading: $\\arctan(4/3) \\approx 53.13^\\circ$ and $\\arctan(-2/3) \\approx -33.69^\\circ$, both consistent with the signs.',
              ],
              answer: 'm = 4/3 = 1.3333 (rising) and m = −2/3 = −0.6666667 (falling).',
            },
            {
              q: 'Write 2x + 3y − 12 = 0 in slope–intercept form, and read off the slope, the y-intercept and both axis cuts.',
              solution: [
                'Solve for $y$: $3y = -2x + 12$, so $y = -\\dfrac{2}{3}x + 4$.',
                'So the slope is $m = -2/3 = -0.6666667$ and the y-intercept is $c = 4$.',
                'For the x-cut put $y = 0$: $2x = 12$, so $x = 6$ — the cut $(6, 0)$.',
                'Cross-check the y-cut from the formula $-c/m = -4/(-2/3) = 6$ — consistent.',
                'So the intercept triangle has legs 6 and 4, area $\\dfrac{1}{2} \\times 6 \\times 4 = 12$.',
              ],
              answer: 'y = −(2/3)x + 4; slope −2/3 = −0.6666667, y-intercept 4, cuts (6, 0) and (0, 4).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the equation of the line through (1, 2) with slope 4/3, reduce it to the general form ax + by + c = 0, and verify the reduced equation on the point (4, 6).',
              solution: [
                'Point–slope form: $y - 2 = \\dfrac{4}{3}(x - 1)$.',
                'Multiply by 3: $3y - 6 = 4x - 4$.',
                'Collect: $4x - 3y + 2 = 0$ — general form with $a = 4$, $b = -3$, $c = 2$.',
                'Verify at (4, 6): $4(4) - 3(6) + 2 = 16 - 18 + 2 = 0$ — admitted.',
                'Read the slope back: $-a/b = -4/(-3) = 4/3$, the slope we started with.',
              ],
              answer: 'y − 2 = (4/3)(x − 1), reduced to 4x − 3y + 2 = 0; (4, 6) satisfies it exactly.',
            },
            {
              q: 'Show by TWO different methods that the points (1, 2), (4, 6) and (7, 10) are collinear.',
              solution: [
                'Method 1, slopes: $m_{AB} = \\dfrac{6 - 2}{4 - 1} = \\dfrac{4}{3}$ and $m_{BC} = \\dfrac{10 - 6}{7 - 4} = \\dfrac{4}{3}$.',
                'Equal slopes through the shared point B mean the same line — collinear.',
                'Method 2, determinant: $\\Delta = \\begin{vmatrix} 7 & 10 & 1 \\\\ 1 & 2 & 1 \\\\ 4 & 6 & 1 \\end{vmatrix} = 7(2 - 6) - 10(1 - 4) + 1(6 - 8) = -28 + 30 - 2 = 0$.',
                'A vanishing determinant is the collinearity certificate — certified twice.',
                'Consistency check: $4(7) - 3(10) + 2 = 0$ on the reduced line $4x - 3y + 2 = 0$.',
              ],
              answer: 'Both slopes equal 4/3 and the determinant is 0 — the three points are collinear on 4x − 3y + 2 = 0.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Two lines cut the axes with intercept sums a + b = 9: the first with intercepts 4 and 5, the second with intercepts 3 and 6. Write both in intercept form and reduce both to general form.',
              solution: [
                'First line: $a = 4$, $b = 5$, sum $9$. Intercept form: $\\dfrac{x}{4} + \\dfrac{y}{5} = 1$.',
                'Multiply by 20: $5x + 4y = 20$, i.e. $5x + 4y - 20 = 0$.',
                'Second line: $a = 3$, $b = 6$, sum $9$. Intercept form: $\\dfrac{x}{3} + \\dfrac{y}{6} = 1$.',
                'Multiply by 6: $2x + y = 6$, i.e. $2x + y - 6 = 0$.',
                'Their slopes read off the cuts: $-5/4 = -1.25$ and $-6/3 = -2$ — same intercept sum, different directions: the sum alone never fixes a line.',
              ],
              answer: 'x/4 + y/5 = 1 → 5x + 4y − 20 = 0, and x/3 + y/6 = 1 → 2x + y − 6 = 0; slopes −1.25 and −2.',
            },
            {
              q: 'Write the equations of the horizontal and vertical lines through (2, 3), give the slope of each, and explain why the slope product −1 test is silent on their perpendicularity.',
              solution: [
                'Horizontal member: every point has ordinate 3, so the line is $y = 3$.',
                'Its slope: on $(2, 3)$ and $(7, 3)$ the rise is 0 and the run 5, so $m = 0$.',
                'Vertical member: every point has abscissa 2, so the line is $x = 2$.',
                'Its slope: on $(2, 3)$ and $(2, 9)$ the run is 0 — the ratio $6/0$ is undefined.',
                'The product law needs BOTH slopes to exist; here one does not. The perpendicularity is geometric — the axes are perpendicular — and the silence of the product law is exactly the vertical honesty of the census.',
              ],
              answer: 'y = 3 (slope 0) and x = 2 (slope undefined); the product −1 test does not apply because one slope does not exist.',
            },
            {
              q: 'Show that L: 3x + 4y − 12 = 0 and the line 4x − 3y + 2 = 0 are perpendicular, using slopes; then verify that (1, 2) lies on the second line.',
              solution: [
                'Slope of $L$: $y = -\\dfrac{3}{4}x + 3$, so $m_1 = -3/4 = -0.75$.',
                'Slope of the second: $3y = 4x + 2$, so $y = \\dfrac{4}{3}x + \\dfrac{2}{3}$, giving $m_2 = 4/3 = 1.3333$.',
                'Product: $m_1 m_2 = (-3/4)(4/3) = -1$ exactly — perpendicular by the product law.',
                'Verify (1, 2) on the second line: $4(1) - 3(2) + 2 = 4 - 6 + 2 = 0$.',
                'So $4x - 3y + 2 = 0$ is the perpendicular member of $L$ through $(1, 2)$ — the product law and the substitution agree.',
              ],
              answer: '(−3/4)·(4/3) = −1, so the lines are perpendicular; and (1, 2) lies on 4x − 3y + 2 = 0.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Convert L: 3x + 4y − 12 = 0 to normal form, giving cos α, sin α and p; locate the foot N of the perpendicular from the origin and verify it lies on L.',
              solution: [
                'Measure the normal vector: $\\sqrt{3^2 + 4^2} = 5$ — the 3-4-5 triangle.',
                'Here $-c = 12 > 0$, so divide by $+5$: $\\dfrac{3}{5}x + \\dfrac{4}{5}y = \\dfrac{12}{5}$.',
                'Read: $\\cos\\alpha = 3/5 = 0.6$, $\\sin\\alpha = 4/5 = 0.8$, $p = 12/5 = 2.4000000$.',
                'Foot: $N = (p\\cos\\alpha, p\\sin\\alpha) = (1.44, 1.92)$.',
                'Verify on $L$: $3(1.44) + 4(1.92) = 4.32 + 7.68 = 12$ — N is on the line, and $|ON| = \\sqrt{1.44^2 + 1.92^2} = 2.4 = p$.',
              ],
              answer: '(3/5)x + (4/5)y = 12/5; cos α = 0.6, sin α = 0.8, p = 2.4000000, foot N(1.44, 1.92) verified on L.',
            },
            {
              q: 'Convert 2x + 3y = 12 to normal form, giving p and the direction to seven decimal places. Then convert the sign-flipped equation −2x − 3y + 12 = 0 and confirm the SAME normal form results.',
              solution: [
                'Normal length: $\\sqrt{2^2 + 3^2} = \\sqrt{13} = 3.6055513$.',
                'For $2x + 3y - 12 = 0$: $-c = 12 > 0$, divide by $+\\sqrt{13}$.',
                'So $\\cos\\alpha = 2/\\sqrt{13} = 0.5547002$, $\\sin\\alpha = 3/\\sqrt{13} = 0.8320503$, $p = 12/\\sqrt{13} = 3.3282012$.',
                'Unit check: $0.5547002^2 + 0.8320503^2 = 0.3076923 + 0.6923077 = 1$.',
                'For the flipped equation $-2x - 3y + 12 = 0$: $-c = -12 < 0$, so divide by $-\\sqrt{13}$ — the coefficients re-emerge as $+0.5547002$ and $+0.8320503$, and $p = 3.3282012$ again.',
                'The sign rule is what makes the two writings of one line share one normal form.',
              ],
              answer: 'cos α = 0.5547002, sin α = 0.8320503, p = 12/√13 = 3.3282012; the sign rule reproduces it from the sign-flipped equation.',
            },
            {
              q: 'Using the family machines, find the parallel and the perpendicular members of L: 3x + 4y − 12 = 0 that pass through (1, 2); then confirm the perpendicular member has slope 4/3.',
              solution: [
                'Parallel member: keep $(a, b) = (3, 4)$: $3x + 4y + k = 0$. Substituting $(1, 2)$: $3 + 8 + k = 0$, so $k = -11$ — the member $3x + 4y - 11 = 0$.',
                'Perpendicular member: swap and negate: $(4, -3)$: $4x - 3y + k = 0$. Substituting $(1, 2)$: $4 - 6 + k = 0$, so $k = 2$ — the member $4x - 3y + 2 = 0$.',
                'Slope check: $3y = 4x + 2$ gives $y = \\dfrac{4}{3}x + \\dfrac{2}{3}$ — slope $4/3$ as promised.',
                'Product check: $(-3/4) \\times (4/3) = -1$ — perpendicularity certified.',
                'The perpendicular member is exactly the point–slope construction through $(1, 2)$ with slope $4/3$: two machines, one line.',
              ],
              answer: 'Parallel member 3x + 4y − 11 = 0; perpendicular member 4x − 3y + 2 = 0 with slope 4/3, product −1 with L.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A line is parametrised from P₁(2, 3) at θ = 60°. Find the points at r = +5 and r = −5, and compute the distance between them two ways: by the parameter and by the distance formula.',
              figures: [
                {
                  caption: 'The ±r census on the 60° ray from (2, 3): Q(4.5, 7.3301270) forward, P(−0.5, −1.3301270) backward, PQ = 10.',
                  svg: cg201S1(
                    'Solution diagram: the points at r = 5 and r = −5 on the 60° line through (2, 3), ten units apart',
                    'A coordinate frame with the blue 60° line through P₁(2, 3). The violet arrow runs forward to Q(4.5, 7.3301270) and the amber arrow backward to P(−0.5, −1.3301270), with the 60° angle marked from a dashed horizontal.',
                  ),
                },
              ],
              solution: [
                'Direction cosines: $\\cos 60^\\circ = 1/2$, $\\sin 60^\\circ = \\sqrt{3}/2 = 0.8660254$.',
                'At $r = 5$: $x = 2 + 5(1/2) = 4.5$, $y = 3 + 5(0.8660254) = 7.3301270$ — the point $(4.5, 7.3301270)$.',
                'At $r = -5$: $x = 2 - 2.5 = -0.5$, $y = 3 - 4.3301270 = -1.3301270$ — the point $(-0.5, -1.3301270)$.',
                'By the parameter: the distance is $|r_1 - r_2| = |5 - (-5)| = 10$.',
                'By the formula: $\\sqrt{(4.5 + 0.5)^2 + (7.3301270 + 1.3301270)^2} = \\sqrt{25 + 75} = \\sqrt{100} = 10$ — the two roads agree.',
              ],
              answer: '(4.5, 7.3301270) and (−0.5, −1.3301270); the distance is 10 by the parameter and by the distance formula.',
            },
            {
              q: 'Find the equation of the perpendicular bisector of the segment joining A(2, 3) and B(6, −5), and verify that the midpoint M of AB lies on it.',
              figures: [
                {
                  caption: 'The perpendicular bisector of A(2, 3) and B(6, −5): midpoint M(4, −1), bisector x − 2y − 6 = 0 at right angles to AB.',
                  svg: cg201S2(
                    'Solution diagram: segment AB with midpoint M(4, −1) and the perpendicular bisector x − 2y − 6 = 0',
                    'A coordinate frame with the violet segment from A(2, 3) to B(6, −5), the green midpoint M(4, −1), and the blue bisector line x − 2y − 6 = 0 crossing AB at right angles, marked in red.',
                  ),
                },
              ],
              solution: [
                'Midpoint: $M = \\left(\\dfrac{2 + 6}{2}, \\dfrac{3 + (-5)}{2}\\right) = (4, -1)$.',
                'Slope of $AB$: $\\dfrac{-5 - 3}{6 - 2} = \\dfrac{-8}{4} = -2$.',
                'Perpendicular slope: $-1/(-2) = 1/2$ — the product $(-2)(1/2) = -1$.',
                'Bisector through $M$: $y + 1 = \\dfrac{1}{2}(x - 4)$; multiply by 2: $2y + 2 = x - 4$.',
                'Collect: $x - 2y - 6 = 0$ — the bisector.',
                'Verify $M$: $4 - 2(-1) - 6 = 4 + 2 - 6 = 0$ — the midpoint sits on its own bisector, as it must.',
                'Equidistance check: $MA = \\sqrt{4 + 16} = \\sqrt{20} = 4.4721359 = MB$.',
              ],
              answer: 'x − 2y − 6 = 0, through M(4, −1) with slope 1/2 against AB’s −2; MA = MB = √20 = 4.4721359.',
            },
            {
              q: 'In the triangle with vertices A(1, 2), B(4, 6), C(−2, 3), find the equation of the altitude from A to BC and the coordinates of its foot.',
              figures: [
                {
                  caption: 'The altitude from A(1, 2) to BC: slope −2 against BC’s 1/2, meeting at the foot H(0, 4).',
                  svg: cg201S3(
                    'Solution diagram: triangle ABC with the altitude from A meeting BC at the foot H(0, 4)',
                    'A coordinate frame with the triangle A(1, 2), B(4, 6), C(−2, 3) shaded lightly, the blue side BC extended, and the green dashed altitude 2x + y − 4 = 0 from A meeting BC at the amber foot H(0, 4), right angle marked.',
                  ),
                },
              ],
              solution: [
                'Slope of $BC$: $\\dfrac{3 - 6}{-2 - 4} = \\dfrac{-3}{-6} = \\dfrac{1}{2}$.',
                'Altitude slope: $-1/(1/2) = -2$ — the product $(1/2)(-2) = -1$.',
                'Altitude through $A(1, 2)$: $y - 2 = -2(x - 1)$, i.e. $2x + y - 4 = 0$.',
                'Side $BC$: through $B(4, 6)$ with slope $1/2$: $y = \\dfrac{1}{2}x + 4$, i.e. $x - 2y + 8 = 0$.',
                'Solve the pair $2x + y = 4$ and $x - 2y = -8$: from the first $y = 4 - 2x$; substitute: $x - 2(4 - 2x) = -8$, so $5x = 0$ and $x = 0$, $y = 4$.',
                'So the foot is $H(0, 4)$ — on the y-axis, and $2(0) + 4 - 4 = 0$ plus $0 - 8 + 8 = 0$ verify it on both lines.',
              ],
              answer: 'Altitude 2x + y − 4 = 0; the foot is H(0, 4), the y-axis cut of BC.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A ray leaves P(2, 3) travelling in the direction θ = −60° and reflects in the x-axis. Find where it strikes the x-axis, how far it has travelled to there, and the direction angle of the reflected ray.',
              figures: [
                {
                  caption: 'The reflection turn at H(3.7320508, 0): incoming θ = −60°, equal 30° angles about the normal, reflected θ = +60°.',
                  svg: cg201S4(
                    'Solution diagram: the ray from P(2, 3) at −60° striking the x-axis at H(3.7320508, 0) and reflecting at +60°',
                    'A coordinate frame with the violet incident arrow from P(2, 3) down to H(3.7320508, 0) on the x-axis, a dashed vertical normal at H with equal 30° arcs marked, and the green reflected arrow leaving at 60° above the axis.',
                  ),
                },
              ],
              solution: [
                'Parametrise the ray: $x = 2 + r\\cos(-60^\\circ) = 2 + \\dfrac{r}{2}$, $y = 3 + r\\sin(-60^\\circ) = 3 - \\dfrac{\\sqrt{3}}{2}r$.',
                'Strike the x-axis: $y = 0$ gives $r = \\dfrac{6}{\\sqrt{3}} = 2\\sqrt{3} = 3.4641016$.',
                'Landing point: $x = 2 + \\dfrac{3.4641016}{2} = 3.7320508$ — so $H = (3.7320508, 0)$, that is $(2 + \\sqrt{3}, 0)$.',
                'Travelled distance: $r = 2\\sqrt{3} = 3.4641016$.',
                'Reflection in the x-axis flips the signed vertical component: $\\sin(-60^\\circ) = -0.8660254$ becomes $+0.8660254$, while $\\cos = 0.5$ survives.',
                'So the reflected ray travels in the direction $\\theta = +60^\\circ$ — the angle of incidence equals the angle of reflection, $30^\\circ$ each about the vertical normal.',
              ],
              answer: 'It strikes H(3.7320508, 0) = (2 + √3, 0) after travelling 2√3 = 3.4641016, and leaves at θ = +60°.',
            },
            {
              q: 'Among the members of the parallel family 3x + 4y + k = 0, find all members whose intercept triangle with the axes has area 24, and write each in intercept form.',
              solution: [
                'Intercepts of the member: put $y = 0$: $x = -k/3$; put $x = 0$: $y = -k/4$.',
                'Triangle legs: $|-k/3|$ and $|-k/4|$, so the area is $\\dfrac{1}{2} \\cdot \\dfrac{|k|}{3} \\cdot \\dfrac{|k|}{4} = \\dfrac{k^2}{24}$.',
                'Set the area to 24: $\\dfrac{k^2}{24} = 24$, so $k^2 = 576$ and $k = \\pm 24$.',
                'For $k = -24$: the member $3x + 4y - 24 = 0$, intercepts $8$ and $6$, intercept form $\\dfrac{x}{8} + \\dfrac{y}{6} = 1$; area $\\dfrac{1}{2}(8)(6) = 24$ — checked.',
                'For $k = +24$: the member $3x + 4y + 24 = 0$, intercepts $-8$ and $-6$, intercept form $\\dfrac{x}{-8} + \\dfrac{y}{-6} = 1$; area again 24 — the mirror member through the third quadrant.',
                'Both are parallel to the spine line $L$ (same coefficients), at family distances $24/5 = 4.8$ from the origin on either side.',
              ],
              answer: 'k = ±24: 3x + 4y − 24 = 0 (cuts 8, 6) and 3x + 4y + 24 = 0 (cuts −8, −6), each with intercept-triangle area 24.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 13. THE FORMULA CARDS                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'Slope of a line (the census)',
      latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta',
      note: 'The same value for every pair of distinct points of a non-vertical line; undefined when x₂ = x₁ (vertical), zero when y₂ = y₁ (horizontal).',
    },
    {
      kind: 'formula',
      name: 'Point–slope and slope–intercept',
      latex: 'y - y_1 = m(x - x_1) \\;\\Longleftrightarrow\\; y = mx + c',
      note: 'The constructor and the working form; c is the y-cut, and the intercepts read x = −c/m (x-cut, m ≠ 0) and y = c (y-cut).',
    },
    {
      kind: 'formula',
      name: 'Two–point determinant (collinearity)',
      latex: '\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0',
      note: 'The line through (x₁, y₁), (x₂, y₂) with the running point (x, y) on top; the condition vanishes exactly when the three points are collinear.',
    },
    {
      kind: 'formula',
      name: 'Intercept form',
      latex: '\\frac{x}{a} + \\frac{y}{b} = 1, \\qquad m = -\\frac{b}{a}',
      note: 'Cuts (a, 0) and (0, b), a·b ≠ 0; the intercept triangle has area ab/2; fails for lines through the origin and axis-parallel lines.',
    },
    {
      kind: 'formula',
      name: 'Normal form and the conversion machine',
      latex: 'x\\cos\\alpha + y\\sin\\alpha = p, \\qquad p = \\frac{|c|}{\\sqrt{a^2 + b^2}}',
      note: 'Divide ax + by + c = 0 by ±√(a² + b²), the sign chosen so the right side is nonnegative; the foot of the perpendicular is (p cos α, p sin α).',
    },
    {
      kind: 'formula',
      name: 'Symmetric (parametric) form',
      latex: '\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r',
      note: 'The signed distance r along the direction θ lands at (x₁ + r cos θ, y₁ + r sin θ); two parametric points are |r₁ − r₂| apart along the line.',
    },

    /* >>> TAIL-KEEPER — later blocks append above this line; keep the file closed <<< */
  ],
}

/* ------------------------------------------------------------------ */
/* DLD slate palette — the locked lesson palette, nothing outside it   */
/* ------------------------------------------------------------------ */
const cg202C = {
  ink: '#1e293b', // primary text, dark badge digits
  mid: '#334155', // second-level labels, computed values
  sec: '#64748b', // secondary labels, quiet axes
  light: '#94a3b8', // faint unit ticks, guides
  panel: '#e2e8f0', // tinted fills, the strip bands
  blue: '#2563eb', // structure strokes, the axes, the spine line
  green: '#059669', // drops, feet, verified distances
  violet: '#7c3aed', // accent: images, the parallel partner, concurrency
  amber: '#d97706', // key pinned values, gap arrows, boundaries
  red: '#dc2626', // right angles, verdicts, warnings
  white: '#ffffff', // badge discs and paint-order halos only
}
const cg202F = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg202 SVG helpers (plain text only — no $, minus is U+2212, no      */
/* carets; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const cg202Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg202C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg202F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg202Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg202C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg202F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg202C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg202Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg202C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg202Dot = (x: number, y: number, color = cg202C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg202Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg202Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg202Circ = (cx: number, cy: number, r: number, color = cg202C.blue, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen; ccw = true flips to counterclockwise  */
const cg202Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = cg202C.amber, w = 1.8, ccw = false,
): string => {
  const pt = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = pt(a1)
  const [x2, y2] = pt(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const cg202Badge = (x: number, y: number, s: string, ring = cg202C.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${cg202C.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg202F}" font-size="11.5" fill="${cg202C.ink}" text-anchor="middle" font-weight="700">${s}</text>`

/** tag — the badge law for multi-character verdicts: pill h 30,         */
/** dark digit >= 10.5, colour carried by the 3px ring, white fill       */
const cg202Tag = (x: number, y: number, s: string, ring = cg202C.amber, size = 11.5): string => {
  const w = 16 + s.length * (size * 0.62)
  return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - 15).toFixed(1)}" width="${w.toFixed(1)}" height="30" rx="15" fill="${cg202C.white}" stroke="${ring}" stroke-width="3"/>` +
    `<text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" font-family="${cg202F}" font-size="${size}" fill="${cg202C.ink}" text-anchor="middle" font-weight="700" stroke="${cg202C.white}" stroke-width="3" paint-order="stroke">${s}</text>`
}

const cg202RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = cg202C.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg202Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg202Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg202C.amber, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg202Line(sx, sy, ex, ey, color, w, dash) + cg202Head(x2, y2, ux, uy, color) +
    (both ? cg202Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg202Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the angle fan: y = 2x and y = −3x meet at O;       */
/* arcs for both inclinations, the 45° acute angle and the 135°        */
/* supplement; O (250, 320), u = 50, true to scale                     */
/* ------------------------------------------------------------------ */
const cg202F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 320, u = 50
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE ANGLE FAN — SLOPES 2 AND −3 MEET AT 45° (AND ITS SUPPLEMENT 135°)', 13, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.blue, 2.8))
  p.push(cg202Head(704, OY, 1, 0, cg202C.blue))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.blue, 2.8))
  p.push(cg202Head(OX, 56, 0, -1, cg202C.blue))
  p.push(cg202Txt(712, OY + 5, 'X', 12.5, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(236, 68, 'Y', 12.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4.5))
  p.push(cg202Txt(238, OY + 18, 'O', 12.5, cg202C.ink, 'end', '700'))
  // the two lines through O: ℓ₁ slope 2, ℓ₂ slope −3
  p.push(cg202Line(X(-1.1), Y(-2.2), X(2.6), Y(5.2), cg202C.green, 2.8))
  p.push(cg202Txt(392, 66, 'ℓ₁: y = 2x  (m₁ = 2)', 12, cg202C.green, 'start', '700'))
  p.push(cg202Line(X(-1.733), Y(5.2), X(0.733), Y(-2.2), cg202C.violet, 2.8))
  p.push(cg202Txt(56, 96, 'ℓ₂: y = −3x  (m₂ = −3)', 12, cg202C.violet, 'start', '700'))
  // witness points on each line
  p.push(cg202Dot(X(1), Y(2), cg202C.green, 4.5))
  p.push(cg202Txt(X(1) + 12, Y(2) - 4, 'A (1, 2)', 11.5, cg202C.ink, 'start', '700'))
  p.push(cg202Dot(X(-1), Y(3), cg202C.violet, 4.5))
  p.push(cg202Txt(X(-1) - 12, Y(3) - 4, 'B (−1, 3)', 11.5, cg202C.ink, 'end', '700'))
  // inclination arcs from the +x direction
  p.push(cg202Arc(OX, OY, 34, 0, -63.4349, cg202C.green, 1.8, true))
  p.push(cg202Txt(296, 296, '63.4349°', 10.5, cg202C.green, 'start'))
  p.push(cg202Arc(OX, OY, 34, 0, 71.5651, cg202C.violet, 1.8))
  p.push(cg202Txt(292, 356, '71.5651°', 10.5, cg202C.violet, 'start'))
  // the acute angle 45° between ℓ₁'s right ray and ℓ₂'s left ray
  p.push(cg202Arc(OX, OY, 70, -63.4349, -108.4349, cg202C.amber, 2.4, true))
  p.push(cg202Halo(258, 224, 'θ = 45°', 12, cg202C.ink, 'middle', '700'))
  // the supplementary 135° between the two rightward rays
  p.push(cg202Arc(OX, OY, 98, -63.4349, 71.5651, cg202C.sec, 1.8))
  p.push(cg202Halo(366, 330, '135°', 11.5, cg202C.mid, 'middle', '700'))
  // footnotes
  p.push(cg202Txt(380, 448, 'tan θ = |(m₁ − m₂)/(1 + m₁m₂)| = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1 → θ = 45° — Equation (2.7)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 464, 'the formula returns the ACUTE angle: the four angles at the crossing are 45°, 135°, 45°, 135° — same two lines, other ray', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 480, 'the denominator 1 + m₁m₂ = 1 − 6 = −5 is not zero, so the pair is neither parallel (m₁ = m₂) nor perpendicular (m₁m₂ = −1)', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 492, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the distance drop: P(1,2) against L: 3x+4y=12;     */
/* triangle ABP with intercepts A(4,0), B(0,3), foot M(1.12, 2.16);    */
/* the two-area decomposition priced on the figure; O (150,350),       */
/* u = 60, true to scale                                               */
/* ------------------------------------------------------------------ */
const cg202F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 350, u = 60
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  const A: [number, number] = [X(4), Y(0)]
  const B: [number, number] = [X(0), Y(3)]
  const P: [number, number] = [X(1), Y(2)]
  const M: [number, number] = [X(1.12), Y(2.16)]
  p.push(cg202Txt(380, 16, 'THE DISTANCE DROP — ONE TRIANGLE, TWO AREA COMPUTATIONS, d = 1/5', 13, cg202C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg202Line(50, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 420, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 12, cg202C.ink, 'end', '700'))
  // the intercept triangle ABP
  p.push(cg202Poly([A, B, P], cg202C.panel, 0.7, cg202C.blue, 2.2))
  // the spine line L through A and B
  p.push(cg202Line(X(-0.8), Y(3.6), X(5.0), Y(-0.75), cg202C.blue, 2.8))
  p.push(cg202Halo(126, 122, 'L: 3x + 4y = 12', 12, cg202C.blue, 'start', '700'))
  // the perpendicular drop PM (the distance d)
  p.push(cg202Line(P[0], P[1], M[0], M[1], cg202C.green, 3.4))
  const ux = 0.8, uy = 0.6 // L's screen direction (math direction (4,-3))
  const vx = -0.6, vy = 0.8 // M -> P unit direction
  p.push(cg202RA(M[0], M[1], ux, uy, vx, vy, 8, cg202C.red))
  // points and labels
  p.push(cg202Dot(A[0], A[1], cg202C.blue, 4.5))
  p.push(cg202Txt(A[0] + 10, A[1] + 18, 'A (4, 0)', 11.5, cg202C.ink, 'start', '700'))
  p.push(cg202Dot(B[0], B[1], cg202C.blue, 4.5))
  p.push(cg202Txt(B[0] - 10, B[1] - 8, 'B (0, 3)', 11.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(P[0], P[1], cg202C.ink, 5.5))
  p.push(cg202Txt(P[0] - 14, P[1] + 8, 'P (1, 2)', 12.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(M[0], M[1], cg202C.green, 5))
  p.push(cg202Halo(M[0] + 40, M[1] - 12, 'M (1.12, 2.16) — the foot', 11, cg202C.green, 'start', '700'))
  // the two area readings
  p.push(cg202Halo(300, 262, 'AB = 5 — the 3-4-5 hypotenuse', 11.5, cg202C.mid, 'middle', '700'))
  p.push(cg202Halo(330, 288, 'Area = ½ · AB · PM = ½ · 5 · d', 11.5, cg202C.green, 'middle', '700'))
  p.push(cg202Halo(330, 306, 'shoelace Area = ½ |−4 + 3 + 0| = 0.5', 11.5, cg202C.violet, 'middle', '700'))
  p.push(cg202Halo(430, 180, 'PM = d = 1/5 = 0.2', 11.5, cg202C.amber, 'middle', '700'))
  p.push(cg202Line(400, 186, 390, 200, cg202C.light, 1.4, '3 3'))
  p.push(cg202Halo(196, 196, 'L(P) = −1 < 0', 10.5, cg202C.red, 'middle', '700'))
  // footnotes
  p.push(cg202Txt(380, 432, 'the two area expressions of the SAME triangle ABP: ½·AB·d = ½·5·d and the shoelace 0.5 → ½·5·d = 0.5 → d = 1/5 = 0.2000000', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 448, 'the 3-4-5 fingerprint: AB = √((4−0)² + (0−3)²) = √(16 + 9) = 5 — the coefficients (3, 4) of L hide the hypotenuse', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 464, 'L(P) = 3·1 + 4·2 − 12 = −1 < 0: P sits on the origin side of L, and the formula strips the sign — |−1|/√(3² + 4²)', 10.5, cg202C.red, 'middle'))
  return cg202Svg(760, 476, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the parallel strip: L: 3x+4y=12 vs L′: 3x+4y=3;    */
/* the origin perpendicular splits into 0.6 + 1.8; gap arrow 9/5;      */
/* O (150,350), u = 62, true to scale                                  */
/* ------------------------------------------------------------------ */
const cg202F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 350, u = 62
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE PARALLEL GAP — |c′ − c|/√(a² + b²) = 9/5 = 1.8, TRUE TO SCALE', 13, cg202C.ink, 'middle', '700'))
  // the strip band between the two parallels
  p.push(cg202Poly([[57, 94.3], [531.3, 450], [358.7, 460], [57, 233.8]], cg202C.panel, 0.85, 'none', 0))
  // axes (quiet)
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 12, cg202C.ink, 'end', '700'))
  // the two parallels
  p.push(cg202Line(57, 94.3, 531.3, 450, cg202C.blue, 2.8))
  p.push(cg202Line(57, 233.8, 358.7, 460, cg202C.violet, 2.6))
  p.push(cg202Halo(430, 396, 'L: 3x + 4y = 12', 12, cg202C.blue, 'start', '700'))
  p.push(cg202Halo(60, 430, 'L′: 3x + 4y = 3', 12, cg202C.violet, 'start', '700'))
  // the origin perpendicular to L (length 2.4) and to L′ (length 0.6)
  const FOOT_L: [number, number] = [X(1.44), Y(1.92)]
  const FOOT_P: [number, number] = [X(0.36), Y(0.48)]
  p.push(cg202Line(OX, OY, FOOT_L[0], FOOT_L[1], cg202C.green, 2.6))
  p.push(cg202Line(OX, OY, FOOT_P[0], FOOT_P[1], cg202C.green, 2))
  p.push(cg202Dot(FOOT_L[0], FOOT_L[1], cg202C.green, 5))
  p.push(cg202Dot(FOOT_P[0], FOOT_P[1], cg202C.violet, 5))
  // the gap arrow between the two feet
  p.push(cg202Arrow(FOOT_P[0], FOOT_P[1], FOOT_L[0], FOOT_L[1], cg202C.amber, 2.6, '', true))
  // labels
  p.push(cg202Halo(255, 300, 'd(O, L) = 12/5 = 2.4', 11, cg202C.green, 'start', '700'))
  p.push(cg202Halo(178, 340, 'd(O, L′) = 3/5 = 0.6', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(250, 262, 'gap = 9/5 = 1.8', 11.5, cg202C.amber, 'start', '700'))
  p.push(cg202Halo(100, 394, 'the strip 3 ≤ 3x + 4y ≤ 12', 11, cg202C.mid, 'start', '700'))
  // unit ticks
  for (const k of [1, 2, 3, 4, 5, 6]) {
    p.push(cg202Line(OX + k * u, OY - 4, OX + k * u, OY + 4, cg202C.light, 1.5))
    p.push(cg202Txt(OX + k * u, OY + 20, `${k}`, 10.5, cg202C.light, 'middle'))
  }
  // footnotes
  p.push(cg202Halo(380, 452, 'the c′ − c machine: same a and b on both lines, so the gap is |12 − 3|/√(3² + 4²) = 9/5 = 1.8000000 — Equation (2.9)', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 468, 'the ray check: d(O, L) = 2.4 and d(O, L′) = 0.6 along the SAME normal, and 2.4 − 0.6 = 1.8 — the machine agrees with the picture', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 484, 'the band between the parallels is where 3 ≤ 3x + 4y ≤ 12; every perpendicular walk across it costs exactly 9/5', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 496, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the foot + image construction: P(1,2), M the foot, */
/* Q the image, mirror-symmetric about L; LOCAL VIEW at 460 px per     */
/* unit, window x ∈ [0.60, 2.25], y ∈ [1.80, 2.80], true to scale      */
/* ------------------------------------------------------------------ */
const cg202F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const u = 460
  const X = (x: number): number => (x - 0.6) * u
  const Y = (y: number): number => (2.8 - y) * u
  const P: [number, number] = [X(1), Y(2)]
  const M: [number, number] = [X(1.12), Y(2.16)]
  const Q: [number, number] = [X(1.24), Y(2.32)]
  p.push(cg202Txt(380, 16, 'THE FOOT AND THE IMAGE — P, M, Q IN MIRROR SYMMETRY ABOUT L (460 px PER UNIT)', 13, cg202C.ink, 'middle', '700'))
  // faint orientation guides
  p.push(cg202Line(0, Y(2), P[0], Y(2), cg202C.light, 1.4, '4 4'))
  p.push(cg202Line(P[0], Y(2), P[0], 48, cg202C.light, 1.4, '4 4'))
  p.push(cg202Txt(24, Y(2) - 6, 'y = 2', 10.5, cg202C.light, 'start'))
  p.push(cg202Txt(P[0], 40, 'x = 1', 10.5, cg202C.light, 'middle'))
  // the spine line L
  p.push(cg202Line(X(0.6), Y(2.55), X(1.6), Y(1.8), cg202C.blue, 3))
  p.push(cg202Halo(20, 96, 'L: 3x + 4y = 12', 12.5, cg202C.blue, 'start', '700'))
  // the double step P -> M -> Q
  p.push(cg202Arrow(P[0], P[1], M[0], M[1], cg202C.green, 2.6))
  p.push(cg202Arrow(M[0], M[1], Q[0], Q[1], cg202C.violet, 2.6))
  // right angle at M between L and the step
  p.push(cg202RA(M[0], M[1], 0.8, 0.6, 0.6, -0.8, 10, cg202C.red))
  // points and labels
  p.push(cg202Dot(P[0], P[1], cg202C.ink, 6))
  p.push(cg202Txt(P[0] - 12, P[1] + 16, 'P (1, 2)', 12.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(M[0], M[1], cg202C.green, 5.5))
  p.push(cg202Txt(M[0] + 20, M[1] - 2, 'M (28/25, 54/25)', 11.5, cg202C.green, 'start', '700'))
  p.push(cg202Txt(M[0] + 20, M[1] + 14, 'the foot = (1.12, 2.16)', 10.5, cg202C.green, 'start', '600'))
  p.push(cg202Dot(Q[0], Q[1], cg202C.violet, 6))
  p.push(cg202Txt(Q[0] + 16, Q[1] - 4, 'Q (31/25, 58/25)', 11.5, cg202C.violet, 'start', '700'))
  p.push(cg202Txt(Q[0] + 16, Q[1] + 12, 'the image = (1.24, 2.32)', 10.5, cg202C.violet, 'start', '600'))
  // step labels
  p.push(cg202Halo(150, 320, 'PM = 0.2', 11, cg202C.green, 'end', '700'))
  p.push(cg202Halo(252, 246, 'MQ = 0.2', 11, cg202C.violet, 'end', '700'))
  p.push(cg202Line(560, 158, 330, 250, cg202C.light, 1.4, '3 3'))
  p.push(cg202Tag(590, 150, 'λ = 1/25 = 0.04', cg202C.amber))
  // footnotes
  p.push(cg202Txt(380, 420, 'λ = −(3·1 + 4·2 − 12)/(3² + 4²) = −(−1)/25 = 1/25 = 0.04; the foot walk is λ(a, b) = (3/25, 4/25) = (0.12, 0.16) — Equation (2.10)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 436, 'the image doubles the step: Q = P + 2λ(a, b); the midpoint of P and Q is M — the mirror symmetry certificate', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 452, 'the mirror flips the sign: L(P) = −1, L(Q) = +1 — same magnitude, opposite sides; PM = MQ = 1/5 = 0.2, true to scale', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 464, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the side-sign map: 3x−4y−8=0 divides the plane;    */
/* L(3,4) = −15 (with O) vs L(2,−6) = +22; tinted half-planes, tags;   */
/* O (400,250), u = 34, true to scale                                  */
/* ------------------------------------------------------------------ */
const cg202F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 400, OY = 250, u = 34
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE SIDE-SIGN MAP — L(x, y) = 3x − 4y − 8 SPLITS THE PLANE IN TWO', 13, cg202C.ink, 'middle', '700'))
  // half-plane tints (line crosses bottom at (197,470) and right edge at (760,47.75))
  p.push(cg202Poly([[0, 0], [760, 0], [760, 47.8], [197, 470], [0, 470]], cg202C.blue, 0.08, 'none', 0))
  p.push(cg202Poly([[197, 470], [760, 47.8], [760, 470]], cg202C.amber, 0.12, 'none', 0))
  // axes (quiet)
  p.push(cg202Line(40, OY, 720, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 440, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(728, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(392, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(388, OY + 18, 'O (L = −8)', 11, cg202C.ink, 'end', '700'))
  // the line
  p.push(cg202Line(197, 470, 760, 47.8, cg202C.blue, 2.8))
  p.push(cg202Halo(548, 196, 'L: 3x − 4y − 8 = 0', 12, cg202C.blue, 'start', '700'))
  // witness points and tags
  p.push(cg202Dot(X(3), Y(4), cg202C.ink, 5.5))
  p.push(cg202Txt(X(3) + 12, Y(4) - 4, 'P₁ (3, 4)', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Tag(580, 150, 'L(3, 4) = −15', cg202C.blue))
  p.push(cg202Line(560, 160, 522, 128, cg202C.light, 1.4, '3 3'))
  p.push(cg202Dot(X(2), Y(-6), cg202C.ink, 5.5))
  p.push(cg202Txt(X(2) + 12, Y(-6) - 18, 'P₂ (2, −6)', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Line(576, 428, 546, 448, cg202C.light, 1.4, '3 3'))
  p.push(cg202Tag(600, 420, 'L(2, −6) = +22', cg202C.amber))
  // region titles
  p.push(cg202Halo(160, 120, 'the L < 0 side — with O and P₁', 11.5, cg202C.blue, 'middle', '700'))
  p.push(cg202Halo(620, 396, 'the L > 0 side', 11.5, cg202C.amber, 'middle', '700'))
  // footnotes
  p.push(cg202Halo(380, 452, 'the census: L(3, 4) = 9 − 16 − 8 = −15 and L(2, −6) = 6 + 24 − 8 = +22 — signs disagree, so P₁ and P₂ are on OPPOSITE sides (Equation (2.11))', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 468, 'the origin shares P₁’s side: L(0, 0) = −8 — every point off the line is on exactly one side, and the line itself is L = 0', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 484, 'the above/below shortcut needs b > 0: for ax + by + c = 0 with b > 0, L > 0 means above; here b = −4 < 0 flips it — L > 0 is the BELOW side', 10.5, cg202C.amber, 'middle'))
  return cg202Svg(760, 496, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the strip region |3x+4y−12| < 2.5 between          */
/* 3x+4y=9.5 and 3x+4y=14.5; witnesses in / on / out; O (150,360),     */
/* u = 62, true to scale                                               */
/* ------------------------------------------------------------------ */
const cg202F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 360, u = 62
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE STRIP — |3x + 4y − 12| < 2.5 IS THE BAND BETWEEN 3x + 4y = 9.5 AND 14.5', 13, cg202C.ink, 'middle', '700'))
  // the strip band
  p.push(cg202Poly([[57, 65.5], [583.1, 460], [479.6, 460], [57, 143]], cg202C.panel, 0.9, 'none', 0))
  // axes (quiet)
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 12, cg202C.ink, 'end', '700'))
  // boundary lines (dashed) and the midline L (solid)
  p.push(cg202Line(57, 65.5, 583.1, 460, cg202C.amber, 2.4, '7 5'))
  p.push(cg202Line(57, 143, 479.6, 460, cg202C.amber, 2.4, '7 5'))
  p.push(cg202Line(57, 104.3, 603.2, 460, cg202C.blue, 2.8))
  p.push(cg202Halo(60, 56, '3x + 4y = 14.5', 11, cg202C.amber, 'start', '700'))
  p.push(cg202Halo(64, 168, '3x + 4y = 9.5', 11, cg202C.amber, 'start', '700'))
  p.push(cg202Halo(498, 392, 'L: 3x + 4y = 12 (the midline)', 11, cg202C.blue, 'start', '700'))
  // the true perpendicular width arrow between the boundaries
  p.push(cg202Arrow(X(3), Y(0.125), X(3.6), Y(0.925), cg202C.amber, 2.4, '', true))
  p.push(cg202Halo(390, 318, 'width 5/5 = 1.0 (0.5 each side)', 10.5, cg202C.amber, 'start', '700'))
  // witnesses
  p.push(cg202Dot(X(1), Y(2), cg202C.green, 5))
  p.push(cg202Halo(214, 232, 'P (1, 2): |L| = 1 < 2.5 — in', 11, cg202C.green, 'start', '700'))
  p.push(cg202Dot(X(2), Y(1), cg202C.green, 4.5))
  p.push(cg202Halo(286, 300, '(2, 1): |L| = 2 < 2.5 — in', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Dot(X(4), Y(0), cg202C.blue, 5))
  p.push(cg202Halo(410, 364, '(4, 0): |L| = 0 — ON the midline', 10.5, cg202C.blue, 'start', '700'))
  p.push(cg202Dot(OX, OY, cg202C.red, 5))
  p.push(cg202Halo(140, 402, 'O: |L| = 12 > 2.5 — out', 10.5, cg202C.red, 'end', '700'))
  p.push(cg202Dot(X(5), Y(5), cg202C.red, 5))
  p.push(cg202Halo(472, 54, '(5, 5): |L| = 23 — out', 10.5, cg202C.red, 'start', '700'))
  // footnotes
  p.push(cg202Halo(380, 448, 'membership is one substitution: |3·1 + 4·2 − 12| = 1 < 2.5 puts P inside; the origin reads 12 and is thrown out; (4, 0) reads 0 — ON the line itself', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 464, 'each boundary sits 2.5/√(3² + 4²) = 0.5 from the midline, so the band is 1.0 wide end to end', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 480, 'the engine pins this exact strip: |3x + 4y − 12| < 2.5 spans 3x + 4y = 9.5 to 3x + 4y = 14.5 — the boundaries are the midline constant plus and minus 2.5', 10.5, cg202C.amber, 'middle'))
  return cg202Svg(760, 492, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the concurrency map: 2x+3y=6, x−y=−1, 3x+2y=5      */
/* all through I(3/5, 8/5); the determinant census on the right;       */
/* O (150,330), u = 64, true to scale                                  */
/* ------------------------------------------------------------------ */
const cg202F7 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 330, u = 64
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE CONCURRENCY MAP — THREE LINES, ONE POINT: I (3/5, 8/5) = (0.6, 1.6)', 13, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 12, cg202C.ink, 'end', '700'))
  for (const k of [1, 2, 3, 4, 5]) {
    p.push(cg202Line(OX + k * u, OY - 4, OX + k * u, OY + 4, cg202C.light, 1.5))
    p.push(cg202Txt(OX + k * u, OY + 20, `${k}`, 10.5, cg202C.light, 'middle'))
  }
  // the three lines
  p.push(cg202Line(73.2, 150.8, 495, 432, cg202C.blue, 2.8))
  p.push(cg202Line(12.4, 403.6, 376, 40, cg202C.green, 2.8))
  p.push(cg202Line(92.4, 83.6, 324.9, 432, cg202C.violet, 2.8))
  p.push(cg202Halo(452, 434, 'L₁: 2x + 3y = 6', 11.5, cg202C.blue, 'start', '700'))
  p.push(cg202Halo(330, 58, 'L₂: x − y = −1', 11.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(268, 386, 'L₃: 3x + 2y = 5', 11.5, cg202C.violet, 'start', '700'))
  // drops from I to the axes
  p.push(cg202Line(X(0.6), Y(1.6), X(0.6), OY, cg202C.light, 1.4, '4 3'))
  p.push(cg202Line(X(0.6), Y(1.6), OX, Y(1.6), cg202C.light, 1.4, '4 3'))
  p.push(cg202Txt(X(0.6), OY + 34, '0.6', 10.5, cg202C.light, 'middle'))
  p.push(cg202Txt(OX - 20, Y(1.6) + 4, '1.6', 10.5, cg202C.light, 'end'))
  // the concurrency point
  p.push(cg202Dot(X(0.6), Y(1.6), cg202C.ink, 6))
  p.push(cg202Circ(X(0.6), Y(1.6), 12, cg202C.red, 2.2, '4 3'))
  p.push(cg202Halo(X(0.6) + 20, Y(1.6) - 10, 'I (3/5, 8/5)', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Tag(450, 200, 'L₃(I) = 0 — concurrent', cg202C.violet))
  // the determinant census, on the right
  p.push(cg202Txt(620, 108, 'the determinant census', 11.5, cg202C.mid, 'middle', '700'))
  p.push(cg202Txt(620, 130, '| 2   3   −6 |', 12, cg202C.ink, 'middle', '700'))
  p.push(cg202Txt(620, 148, '| 1  −1    1 |  =  0', 12, cg202C.ink, 'middle', '700'))
  p.push(cg202Txt(620, 166, '| 3   2   −5 |', 12, cg202C.ink, 'middle', '700'))
  p.push(cg202Txt(620, 190, '= 2(5 − 2) − 3(−5 − 3)', 10.5, cg202C.mid, 'middle'))
  p.push(cg202Txt(620, 206, '− 6(2 + 3) = 6 + 24 − 30 = 0', 10.5, cg202C.mid, 'middle'))
  // footnotes
  p.push(cg202Halo(380, 448, 'solve L₁ and L₂: (2x + 3y − 6) − 2(x − y + 1) = 5y − 8 = 0 → y = 8/5, then x = 3/5 — Equation (2.12)’s witness', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 464, 'substitute in L₃: 3·(3/5) + 2·(8/5) − 5 = (9 + 16 − 25)/5 = 0 — the third line passes through I, and the trio is concurrent', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 480, 'the determinant says the same at a glance: 6 + 24 − 30 = 0 — concurrency (or all-parallel) declared algebraically', 10.5, cg202C.violet, 'middle'))
  return cg202Svg(760, 492, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the min/max distance wheel: unit circle x²+y²=1    */
/* against L: 3x+4y−12=0; the normal ray through O with near/far       */
/* points (±3/5, ±4/5); band [7/5, 17/5]; O (300,260), u = 90          */
/* ------------------------------------------------------------------ */
const cg202F8 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 260, u = 90
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'THE MIN/MAX WHEEL — UNIT CIRCLE VS L: DISTANCES FILL [7/5, 17/5] = [1.4, 3.4]', 13, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(60, OY, 720, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(728, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(292, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4.5))
  p.push(cg202Txt(286, OY + 20, 'O', 12, cg202C.ink, 'end', '700'))
  // the spine line L (enters top at (313,0), exits right at (760,335))
  p.push(cg202Line(313, 0, 760, 335, cg202C.blue, 2.8))
  p.push(cg202Halo(600, 292, 'L: 3x + 4y = 12', 12, cg202C.blue, 'start', '700'))
  // the unit circle
  p.push(cg202Circ(OX, OY, u, cg202C.violet, 2.8))
  p.push(cg202Halo(300, 146, 'x² + y² = 1', 11.5, cg202C.violet, 'middle', '700'))
  // the normal ray: far point -> O -> near point -> foot
  const FAR: [number, number] = [X(-0.6), Y(-0.8)]
  const NEAR: [number, number] = [X(0.6), Y(0.8)]
  const FOOT: [number, number] = [X(1.44), Y(1.92)]
  p.push(cg202Line(FAR[0], FAR[1], FOOT[0], FOOT[1], cg202C.green, 2.2, '6 4'))
  // the min and max perpendiculars
  p.push(cg202Line(NEAR[0], NEAR[1], FOOT[0], FOOT[1], cg202C.amber, 2.6))
  p.push(cg202Line(FAR[0], FAR[1], NEAR[0], NEAR[1], cg202C.sec, 1.6, '3 3'))
  // points
  p.push(cg202Dot(NEAR[0], NEAR[1], cg202C.green, 5.5))
  p.push(cg202Halo(NEAR[0] + 14, NEAR[1] + 22, '(3/5, 4/5) — near point, min 7/5 = 1.4', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Dot(FAR[0], FAR[1], cg202C.violet, 5.5))
  p.push(cg202Halo(FAR[0] - 14, FAR[1] + 22, '(−3/5, −4/5) — far point, max 17/5 = 3.4', 10.5, cg202C.violet, 'end', '700'))
  p.push(cg202Dot(FOOT[0], FOOT[1], cg202C.blue, 5))
  p.push(cg202Halo(FOOT[0] + 12, FOOT[1] - 8, 'foot (1.44, 1.92), d(O, L) = 12/5 = 2.4', 10.5, cg202C.blue, 'start', '700'))
  // the band annotation
  p.push(cg202Tag(620, 400, '3cos t + 4sin t ∈ [−5, 5]', cg202C.amber))
  // footnotes
  p.push(cg202Halo(380, 448, 'the distance from (cos t, sin t) to L is |3cos t + 4sin t − 12|/5; writing 3cos t + 4sin t = 5cos(t − 53.13°) pins the range [−5, 5] — amplitude 5', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 464, 'hence the distance band: |s − 12|/5 for s ∈ [−5, 5] runs over [7/5, 17/5] = [1.4, 3.4] — min at s = 5 (the near point), max at s = −5 (the far point)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 480, 'the wheel agrees by geometry: 2.4 − 1 = 1.4 on the near side and 2.4 + 1 = 3.4 on the far side — the circle subtracting and adding its own radius', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 492, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — for Exercise L2.1: the λ-walk from (3,4) to    */
/* 3x−4y−8=0; foot (4.8, 1.6), PM = 3; O (120,350), u = 36, true scale */
/* ------------------------------------------------------------------ */
const cg202S1 = (): string => {
  const p: string[] = []
  const OX = 120, OY = 350, u = 36
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  const P: [number, number] = [X(3), Y(4)]
  const M: [number, number] = [X(4.8), Y(1.6)]
  p.push(cg202Txt(380, 16, 'SOLVED — d((3, 4), 3x − 4y − 8 = 0) = 3 VIA THE λ-WALK (u = 36 px)', 12.5, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(110, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(106, OY + 18, 'O', 11.5, cg202C.ink, 'end', '700'))
  for (const k of [2, 4, 6, 8, 10, 12, 14]) {
    p.push(cg202Line(OX + k * u, OY - 4, OX + k * u, OY + 4, cg202C.light, 1.4))
    p.push(cg202Txt(OX + k * u, OY + 18, `${k}`, 10.5, cg202C.light, 'middle'))
  }
  // the line and the walk
  p.push(cg202Line(69.3, 460, 660, 17, cg202C.blue, 2.6))
  p.push(cg202Arrow(P[0], P[1], M[0], M[1], cg202C.green, 2.6))
  p.push(cg202RA(M[0], M[1], 0.8, -0.6, -0.6, 0.8, 9, cg202C.red))
  // points and labels
  p.push(cg202Dot(P[0], P[1], cg202C.ink, 5.5))
  p.push(cg202Txt(P[0] - 12, P[1] - 6, 'P (3, 4)', 11.5, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(M[0], M[1], cg202C.green, 5))
  p.push(cg202Txt(M[0] + 12, M[1] + 14, 'M (4.8, 1.6) — the foot', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(248, 246, 'PM = d = 3', 11, cg202C.amber, 'end', '700'))
  p.push(cg202Halo(214, 222, 'L(P) = −15 < 0', 10.5, cg202C.red, 'end', '700'))
  p.push(cg202Halo(500, 80, 'L: 3x − 4y − 8 = 0', 11, cg202C.blue, 'start', '700'))
  // footnotes
  p.push(cg202Txt(380, 424, 'λ = −(9 − 16 − 8)/25 = 15/25 = 0.6; the walk is λ(a, b) = (1.8, −2.4) from P(3, 4) to the foot M(4.8, 1.6) — on the line exactly', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 440, 'PM = |λ|·√(3² + (−4)²) = 0.6·5 = 3 = |−15|/5 — the walk prices the same distance the formula returns', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 456, 'L(P) = −15 < 0: P is on the origin side; substitute, strip the sign, divide — |−15|/5 = 3', 10.5, cg202C.red, 'middle'))
  return cg202Svg(760, 470, 'The solved distance drop from (3, 4) to 3x − 4y − 8 = 0', 'A blue diagonal line, the point P(3, 4), the green perpendicular walk of length 3 to the foot M(4.8, 1.6) with the right angle marked, the census value L(P) = −15 tagged, and notes carrying the λ computation and the division by the coefficient length.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — for Exercise L4.3: the pinned trio concurrent  */
/* at I(3/5, 8/5); O (170,340), u = 62, true to scale                  */
/* ------------------------------------------------------------------ */
const cg202S2 = (): string => {
  const p: string[] = []
  const OX = 170, OY = 340, u = 62
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg202Txt(380, 16, 'SOLVED — THE PINNED TRIO MEETS AT I (3/5, 8/5) = (0.6, 1.6)', 12.5, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(160, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(156, OY + 18, 'O', 11.5, cg202C.ink, 'end', '700'))
  for (const k of [1, 2, 3, 4, 5]) {
    p.push(cg202Line(OX + k * u, OY - 4, OX + k * u, OY + 4, cg202C.light, 1.4))
    p.push(cg202Txt(OX + k * u, OY + 18, `${k}`, 10.5, cg202C.light, 'middle'))
  }
  // the three lines
  p.push(cg202Line(89.4, 162.3, 493.9, 432, cg202C.blue, 2.6))
  p.push(cg202Line(27.4, 420.6, 408, 40, cg202C.green, 2.6))
  p.push(cg202Line(108, 92, 334.6, 432, cg202C.violet, 2.6))
  p.push(cg202Halo(452, 438, 'L₁: 2x + 3y − 6 = 0', 10.5, cg202C.blue, 'start', '700'))
  p.push(cg202Halo(350, 70, 'L₂: x − y + 1 = 0', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(292, 392, 'L₃: 3x + 2y − 5 = 0', 10.5, cg202C.violet, 'start', '700'))
  // drops from I
  p.push(cg202Line(X(0.6), Y(1.6), X(0.6), OY, cg202C.light, 1.4, '4 3'))
  p.push(cg202Line(X(0.6), Y(1.6), OX, Y(1.6), cg202C.light, 1.4, '4 3'))
  p.push(cg202Txt(X(0.6), OY + 34, '0.6', 10.5, cg202C.light, 'middle'))
  p.push(cg202Txt(OX - 18, Y(1.6) + 4, '1.6', 10.5, cg202C.light, 'end'))
  // the concurrency point
  p.push(cg202Dot(X(0.6), Y(1.6), cg202C.ink, 6))
  p.push(cg202Circ(X(0.6), Y(1.6), 12, cg202C.red, 2.2, '4 3'))
  p.push(cg202Halo(X(0.6) + 18, Y(1.6) - 12, 'I (3/5, 8/5)', 11.5, cg202C.ink, 'start', '700'))
  p.push(cg202Tag(500, 190, 'L₃(I) = 0 — concurrent', cg202C.violet))
  p.push(cg202Line(468, 198, 226, 236, cg202C.light, 1.4, '3 3'))
  // footnotes
  p.push(cg202Halo(380, 448, 'solving L₁ and L₂: (2x + 3y − 6) − 2(x − y + 1) = 5y − 8 = 0 → y = 8/5; then 2x = 6 − 24/5 = 6/5 → x = 3/5', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Halo(380, 464, 'substituting in L₃: 3(3/5) + 2(8/5) − 5 = (9 + 16 − 25)/5 = 0 — concurrent at I(0.6, 1.6)', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 480, 'determinant |2 3 −6; 1 −1 1; 3 2 −5| = 2(5 − 2) − 3(−5 − 3) − 6(2 + 3) = 6 + 24 − 30 = 0 — the certificate', 10.5, cg202C.violet, 'middle'))
  return cg202Svg(760, 492, 'The solved concurrency of the pinned trio', 'Three coloured lines meeting at the ringed point I(0.6, 1.6), dashed drops reading 0.6 and 1.6, a violet tag certifying the third line vanishes at I, and notes carrying the elimination, the substitution and the determinant.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — for Exercise L5.1: foot + image from (3,1) to  */
/* 2x+5y−10=0; LOCAL VIEW, u = 460, window x ∈ [2.30, 3.95],           */
/* y ∈ [0.35, 1.15], true to scale                                     */
/* ------------------------------------------------------------------ */
const cg202S3 = (): string => {
  const p: string[] = []
  const u = 460
  const X = (x: number): number => (x - 2.3) * u
  const Y = (y: number): number => (1.15 - y) * u
  const P: [number, number] = [X(3), Y(1)]
  const M: [number, number] = [X(85 / 29), Y(24 / 29)]
  const Q: [number, number] = [X(83 / 29), Y(19 / 29)]
  p.push(cg202Txt(380, 16, 'SOLVED — FOOT AND IMAGE OF (3, 1) IN L′: 2x + 5y − 10 = 0 (LOCAL VIEW, 460 px PER UNIT)', 12.5, cg202C.ink, 'middle', '700'))
  // the line
  p.push(cg202Line(0, Y(1.08), 758.6, Y(0.42), cg202C.blue, 2.8))
  p.push(cg202Halo(560, 300, 'L′: 2x + 5y = 10', 11.5, cg202C.blue, 'start', '700'))
  // the double walk
  p.push(cg202Arrow(P[0], P[1], M[0], M[1], cg202C.green, 2.6))
  p.push(cg202Arrow(M[0], M[1], Q[0], Q[1], cg202C.violet, 2.6))
  p.push(cg202RA(M[0], M[1], 0.9285, 0.3714, 0.371, -0.9285, 9, cg202C.red))
  // points and labels
  p.push(cg202Dot(P[0], P[1], cg202C.ink, 6))
  p.push(cg202Txt(P[0] + 14, P[1] - 4, 'P (3, 1)', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Dot(M[0], M[1], cg202C.green, 5.5))
  p.push(cg202Txt(M[0] + 14, M[1] - 18, 'M (85/29, 24/29)', 11, cg202C.green, 'start', '700'))
  p.push(cg202Txt(M[0] + 14, M[1] - 4, '(2.9310, 0.8276) — the foot', 10, cg202C.green, 'start', '600'))
  p.push(cg202Dot(Q[0], Q[1], cg202C.violet, 6))
  p.push(cg202Txt(Q[0] - 14, Q[1] + 26, 'Q (83/29, 19/29) = (2.8621, 0.6552)', 10.5, cg202C.violet, 'end', '700'))
  p.push(cg202Halo(150, 190, 'PM = MQ = 1/√29 = 0.1856953', 10.5, cg202C.green, 'end', '700'))
  p.push(cg202Tag(180, 60, 'λ = −1/29', cg202C.violet))
  // footnotes
  p.push(cg202Txt(380, 372, 'L′(3, 1) = 6 + 5 − 10 = +1, so λ = −1/29: the walk goes AGAINST (a, b) = (2, 5), by (−2/29, −5/29) = (−0.0690, −0.1724)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 388, 'the image doubles: Q = (83/29, 19/29) = (2.8621, 0.6552); the midpoint of P and Q is the foot M — mirror certified', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Txt(380, 404, 'local view at 460 pixels per unit: PM = MQ = 1/√29 = 0.1856953, true to scale', 10.5, cg202C.green, 'middle'))
  return cg202Svg(760, 420, 'The solved foot and image of (3, 1) in 2x + 5y − 10 = 0', 'A local view of the blue line with the ink point P above it, the green foot M on it and the violet image Q below it, joined by two equal perpendicular arrows, right angle marked, a tag carrying λ = −1/29, and notes carrying the census value, the doubling, and the walk length.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — for Exercise L6.2: the origin’s image in L,    */
/* triangle ABQ with area 6; O (150,360), u = 62, true to scale        */
/* ------------------------------------------------------------------ */
const cg202S4 = (): string => {
  const p: string[] = []
  const OX = 150, OY = 360, u = 62
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  const A: [number, number] = [X(4), Y(0)]
  const B: [number, number] = [X(0), Y(3)]
  const Q: [number, number] = [X(2.88), Y(3.84)]
  const F: [number, number] = [X(1.44), Y(1.92)]
  p.push(cg202Txt(380, 16, 'SOLVED — THE ORIGIN’S IMAGE Q AND THE TRIANGLE AQB OF AREA 6', 12.5, cg202C.ink, 'middle', '700'))
  // axes
  p.push(cg202Line(40, OY, 700, OY, cg202C.sec, 2))
  p.push(cg202Line(OX, 430, OX, 60, cg202C.sec, 2))
  p.push(cg202Txt(708, OY + 5, 'X', 12, cg202C.ink, 'start', '700'))
  p.push(cg202Txt(140, 66, 'Y', 12, cg202C.ink, 'end', '700'))
  p.push(cg202Dot(OX, OY, cg202C.ink, 4))
  p.push(cg202Txt(138, OY + 18, 'O', 11.5, cg202C.ink, 'end', '700'))
  // the line
  p.push(cg202Line(57, 104.3, 531.3, 460, cg202C.blue, 2.8))
  p.push(cg202Halo(420, 420, 'L: 3x + 4y = 12', 11.5, cg202C.blue, 'start', '700'))
  // the triangle AQB
  p.push(cg202Poly([A, Q, B], cg202C.amber, 0.12, cg202C.amber, 2.2))
  p.push(cg202Halo(300, 220, 'area = 6', 12, cg202C.amber, 'middle', '700'))
  // the normal walk O -> F -> Q
  p.push(cg202Line(OX, OY, Q[0], Q[1], cg202C.violet, 2.2, '6 4'))
  // points
  p.push(cg202Dot(F[0], F[1], cg202C.green, 5))
  p.push(cg202Halo(F[0] + 14, F[1] + 20, 'F (36/25, 48/25) — the foot', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Dot(Q[0], Q[1], cg202C.violet, 6))
  p.push(cg202Txt(Q[0] + 12, Q[1] - 6, 'Q (72/25, 96/25) — the image', 11, cg202C.violet, 'start', '700'))
  p.push(cg202Dot(A[0], A[1], cg202C.ink, 4.5))
  p.push(cg202Txt(A[0] + 8, A[1] + 16, 'A (4, 0)', 11, cg202C.ink, 'start', '700'))
  p.push(cg202Dot(B[0], B[1], cg202C.ink, 4.5))
  p.push(cg202Txt(B[0] - 10, B[1] - 8, 'B (0, 3)', 11, cg202C.ink, 'end', '700'))
  p.push(cg202Halo(180, 302, 'OF = 12/5 = 2.4', 10.5, cg202C.green, 'start', '700'))
  p.push(cg202Halo(298, 186, 'FQ = 2.4', 10.5, cg202C.violet, 'start', '700'))
  p.push(cg202Halo(170, 330, 'OQ = 24/5 = 4.8 = 2 × 2.4', 10.5, cg202C.violet, 'start', '700'))
  // footnotes
  p.push(cg202Txt(380, 452, 'λ = 12/25 for the origin: the foot is (36/25, 48/25) = (1.44, 1.92) and the image doubles the walk — Q = (72/25, 96/25) = (2.88, 3.84)', 10.5, cg202C.ink, 'middle'))
  p.push(cg202Halo(380, 468, 'the mirror law in distances: OQ = 2·d(O, L) = 24/5 = 4.8, with O, F, Q collinear along the normal (3, 4)/5', 10.5, cg202C.ink, 'middle', '600'))
  p.push(cg202Txt(380, 484, 'the shoelace on A(4, 0), Q(72/25, 96/25), B(0, 3): ½|4·(96/25 − 3) + (72/25)·3| = ½·(84 + 216)/25 = ½·12 = 6', 10.5, cg202C.amber, 'middle'))
  return cg202Svg(760, 496, 'The solved image of the origin and the triangle AQB of area 6', 'The blue spine line with intercepts A and B, the amber tinted triangle AQB, the violet dashed normal walk from the origin through the green foot F to the violet image Q, and notes carrying the λ computation, the doubled distance, and the shoelace area.', p)
}

/* >>> FIGURE + SOLUTION BUILDERS APPEND ABOVE THIS LINE — KEEP THE FILE CLOSED <<< */

/* ------------------------------------------------------------------ */
/* LESSON 2.2 — Angles, Distances and Concurrency                      */
/* ------------------------------------------------------------------ */
export const lessonCg202: Lesson = {
  id: 'cg-angles-distances-and-concurrency',
  number: '2.2',
  title: 'Angles, Distances and Concurrency',
  concepts: ['angle between two lines', 'distance of a point from a line', 'distance between parallel lines', 'foot of the perpendicular', 'image of a point in a line', 'sides of a line', 'concurrency of three lines'],
  objectives: [
    'Compute the acute angle between two lines from their slopes with the tangent machine tan θ = |(m₁ − m₂)/(1 + m₁m₂)|, derive it from tan(A − B), and operate its two corollaries: the denominator test for perpendicularity and the numerator test for parallelism.',
    'Derive the perpendicular-distance formula d = |ax₁ + by₁ + c|/√(a² + b²) by computing one triangle’s area two ways, and run it on the pinned witnesses d = 1/5, d = 3 and d = 12/5 without losing the sign story.',
    'Measure the gap between parallel lines with the |c′ − c| machine on the 9/5 witness pair, and explain why the coefficients must be made to match before the machine is legal.',
    'Construct the foot of the perpendicular from a point to a line with the λ-machinery, verify the foot on the line, and double the step to reach the mirror image — reading both as one certificate of symmetry.',
    'Run the sign census L(x, y) = ax + by + c to sort points into same-side and opposite-side verdicts, locate the origin side, and describe the strip between two parallels as one inequality.',
    'Test three lines for concurrency by solving two and substituting in the third, connect the verdict to the vanishing 3 × 3 determinant, and read the min-max distance band [7/5, 17/5] off the amplitude machine.',
  ],
  prerequisites: ['cg-line-slope-and-the-forms-of-its-equation', 'cg-distance-section-and-the-area-of-a-polygon'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from the forms                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Questions a Line Can Now Answer' },
    {
      kind: 'para',
      text: 'Lesson 2.1 handed over the line itself, fully dressed: six interconvertible forms — point–slope, slope–intercept, two-point, intercept, normal, symmetric — every one of them read off the same census of slopes and the same 3-4-5 spine line $L:\\; 3x + 4y - 12 = 0$. The forms tell you what a line IS. This lesson teaches you what a line can be ASKED. Once two lines are on the table, the first question is angular: they cross somewhere, and the crossing has a size — how steep is the meeting, and is it a right angle? Once a point is on the table with a line, the second question is metric: how far does the point sit from the line, measured the only way geometry trusts, perpendicular? Once two parallels are on the table, the gap between them has one honest number. And once three lines are on the table, the structural question arrives: do they all pass through ONE point — are they concurrent — or does the third line shame the other two by missing the meeting?',
    },
    {
      kind: 'para',
      text: 'Six moves, in order. First, the angle machine: the tangent of the angle between two lines from their two slopes, derived from the subtraction law for tangents, with the perpendicularity and parallelism corollaries read straight off its numerator and denominator. Second, the distance machine: the perpendicular distance of a point from a line, derived the classical way by computing one triangle’s area twice, and pinned on three witnesses — $1/5 = 0.2000000$, $3$, and $12/5 = 2.4000000$. Third, the parallel-gap machine, a corollary that costs one line of algebra. Fourth, the foot-and-image construction: the λ-machinery that walks from any point to its perpendicular foot and then doubles the walk to reach the mirror image. Fifth, the sign census: which side of a line is a point on, what the strip between two parallels is, and how one substitution decides membership. Sixth, concurrency: the solve-two-substitute-in-the-third test and its determinant form, closing with the amplitude machine that bounds the distance from a whole unit circle to the spine line. Every number below was computed by the chapter’s pin engine before this prose existed — the figures are drawn from the arithmetic, never the other way round.',    },

    /* -------------------------------------------------------------- */
    /* 1. (i) the angle between two lines                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Angle Between Two Lines' },
    {
      kind: 'para',
      text: 'Two non-parallel lines in the plane cross at a point, and the crossing carries four angles: two equal acute ones and two equal obtuse ones, adding to 360 degrees in pairs. When a book says THE angle between two lines, it means the acute one — and this lesson’s first machine computes its tangent from nothing but the two slopes. The derivation is one line of trigonometry wearing coordinate clothes: a slope IS a tangent, the tangent of the line’s inclination. Give the two lines their inclinations A and B, measured from the positive x-direction; their slopes are $m_1 = \\tan A$ and $m_2 = \\tan B$. The angle between the lines is A − B or its supplement, whichever is acute — and the subtraction law for tangents hands the answer over directly. The engine pins the witness: lines of slopes 2 and −3 give tan θ = 1, hence θ = 45° exactly — Figure F1 draws the fan true to scale, with both inclinations and the supplement priced.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The angle between two lines',
      text: 'If two non-vertical, non-perpendicular lines have inclinations A and B and slopes $m_1 = \\tan A$, $m_2 = \\tan B$, the angle θ between the lines is said to be the ACUTE angle they make at their crossing, and it is determined by the tangent machine: thus, $\\tan\\theta = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right|$ — Equation (2.7). The absolute value is the acute-angle clause: it guarantees tan θ ≥ 0, so θ lands in [0°, 90°). If 1 + m₁m₂ = 0 the tangent is undefined and the lines are perpendicular (θ = 90°); if m₁ = m₂ the numerator vanishes and the lines are parallel (θ = 0°).',
    },
    {
      kind: 'equation',
      latex: '\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right| \\tag{2.7}',
      note: 'The angle machine, derived below from tan(A − B) with m₁ = tan A, m₂ = tan B. Witness: slopes 2 and −3 give tan θ = |5/(−5)| = 1, so θ = 45°. Numerator zero: parallel. Denominator zero: perpendicular — the two corollaries every exam reuses.',
    },
    {
      kind: 'figure',
      caption: 'The angle fan, true to scale at 50 pixels per unit: the green line ℓ₁: y = 2x inclines at 63.4349°, the violet line ℓ₂: y = −3x declines at 71.5651° below the axis, and at their crossing the amber arc marks the acute angle θ = 45° while the grey arc prices the supplement 135°. The tangent machine needs only the slopes: tan θ = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1, hence 45° exactly. The witness points A(1, 2) on ℓ₁ and B(−1, 3) on ℓ₂ are pinned so the slopes can be checked by the rise-over-run census of 2.1.',
      svg: cg202F1(
        'The angle fan: lines y = 2x and y = −3x crossing with inclination arcs, the acute angle 45° and its supplement 135° marked',
        'Blue axes with the two lines through the origin: a green line of slope 2 rising at 63.4349 degrees and a violet line of slope minus 3 falling at 71.5651 degrees. An amber arc marks the acute angle of 45 degrees between them and a grey arc marks the supplement of 135 degrees. Witness points A(1, 2) and B(−1, 3) are pinned on the lines, and notes below carry the tangent computation tan θ = 1 giving 45 degrees.',
      ),
    },

    {
      kind: 'derivation',
      title: 'The angle machine, derived at the inclinations',
      statement: 'Claim: if two non-vertical lines have slopes $m_1$ and $m_2$ and meet at the acute angle θ, then $\\tan\\theta = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right|$, with the two degenerate readings — parallel and perpendicular — carried by the numerator and the denominator.',
      steps: [
        {
          label: 'A slope is a tangent',
          formula: 'm_1 = \\tan A, \\qquad m_2 = \\tan B',
          explanation: 'By the definition of slope from 2.1, the slope of a non-vertical line is the tangent of its inclination — the angle the line makes with the positive x-direction, measured counterclockwise. So the two lines carry inclinations A and B with the slopes above.',
        },
        {
          label: 'The crossing angle is a difference',
          formula: '\\theta \\equiv \\pm(A - B) \\pmod{180^{\\circ}}',
          explanation: 'Translate the picture: the angle between the two lines is the angle between their directions, which is A − B or that angle’s supplement — and supplements have opposite tangents, so the tangent alone cannot tell them apart. That ambiguity is exactly what the absolute value will legislate away.',
        },
        {
          label: 'The subtraction law for tangents',
          formula: '\\tan(A - B) = \\frac{\\tan A - \\tan B}{1 + \\tan A \\tan B} = \\frac{m_1 - m_2}{1 + m_1 m_2}',
          explanation: 'The identity is elementary trigonometry, but the substitution does all the coordinate work: two slopes in, the tangent of the crossing angle out. No point of either line is ever needed — the machine runs on coefficients alone.',
        },
        {
          label: 'The acute-angle clause',
          formula: '\\tan\\theta = \\left|\\tan(A - B)\\right| = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|',
          explanation: 'Taking the absolute value forces tan θ ≥ 0, and an angle in [0°, 90°) with a nonnegative tangent is unique — so the machine always returns the ACUTE angle between the lines, never its supplement. The sign information the difference of inclinations carried is deliberately thrown away.',
        },
      ],
      result: 'Equation (2.7) stands: the acute angle between two lines is a pure function of their slopes. Its two degenerate readings are worth naming now, because they are the most-reused corollaries in the whole chapter: the numerator vanishing gives parallelism, the denominator vanishing gives perpendicularity — both corollaries below.',
    },
    {
      kind: 'para',
      text: 'The two corollaries fall out of the machine like change from a pocket, and both are worth their own sentences because the exam runs them weekly. Perpendicularity: if 1 + m₁m₂ = 0 — that is, if $m_1 m_2 = -1$ — the denominator of Equation (2.7) vanishes, the tangent is undefined, and the angle is exactly 90°. Equivalently, each slope is the negative reciprocal of the other: $m_2 = -1/m_1$. The engine’s witness is the spine pair: the spine line L: 3x + 4y − 12 = 0 has slope −3/4, and the perpendicular member through (1, 2) built in 2.1 — 4x − 3y + 2 = 0 — has slope 4/3; the product $(-3/4) \\cdot (4/3) = -1$ certifies the right angle with no picture at all. Parallelism: if the numerator vanishes — $m_1 = m_2$ — the machine reads tan θ = 0 and the angle collapses to 0°: equal slopes, one direction, no crossing. This is why 2.1’s parallel family 3x + 4y + k = 0 keeps its coefficients: same a and b, same slope, and now the same statement in angle language — the angle between a line and itself is zero.',
    },
    {
      kind: 'para',
      text: 'One honesty clause before the illustrations, because it saves marks: the machine returns the acute angle, but a drawing of two crossing lines always shows BOTH — the acute pair and the obtuse pair. If a question asks for “the obtuse angle between the lines”, compute the acute one and take its supplement: obtuse = 180° − θ. The supplement shares the tangent’s size but not its sign — tan(180° − θ) = −tan θ — which is precisely why the absolute value in Equation (2.7) had to be there. A related trap: for slopes of OPPOSITE signs the denominator 1 + m₁m₂ can be negative (the pinned witness has 1 + 2·(−3) = −5), and a student who forgets the absolute value reports a negative tangent and then an angle past 90° — reporting the supplement as if it were the answer. The machine’s contract is exact: tan θ ≥ 0, θ in [0°, 90°), supplement on request.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — our own angle census: slopes 3 and 1/3',
      steps: [
        'Name the pair: ℓ₁: y = 3x − 1 with $m_1 = 3$, and ℓ₂: y = x/3 + 4 with $m_2 = 1/3$ — two lines of our own, both crossing the y-axis away from the origin.',
        'Run the machine: tan θ = |(3 − 1/3)/(1 + 3·(1/3))| = |(8/3)/2| = 4/3.',
        'Land the angle: θ = arctan(4/3) = 53.1301024° — and the value is a fingerprint: 4/3 is the 3-4-5 triangle’s long-leg ratio, so the crossing angle here is the same 53.13° the spine line’s own geometry carries.',
        'Price the supplement: the obtuse angle at the same crossing is 180° − 53.1301024° = 126.8698976° — same lines, other ray.',
        'Check the corollaries against the pair: 1 + m₁m₂ = 1 + 1 = 2 ≠ 0 (not perpendicular) and m₁ ≠ m₂ (not parallel) — a plain ordinary crossing, machine-certified.',
      ],
      answer: 'tan θ = 4/3, so the acute angle is 53.1301024° and the obtuse supplement is 126.8698976° — the 3-4-5 fingerprint in angle form.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the pinned 45° pair, and the perpendicularity witness',
      steps: [
        'Name the pinned pair: ℓ₁: y = 2x + 1 and ℓ₂: y = −3x + 7 — slopes 2 and −3, the engine’s own witness.',
        'Run the machine: tan θ = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1 — note the denominator came out NEGATIVE, and the absolute value absorbed it.',
        'Land the angle: θ = arctan 1 = 45° exactly — no decimals, the cleanest witness the machine ever returns.',
        'Read the crossing honestly: the four angles at the meeting are 45°, 135°, 45°, 135° — the formula was asked for THE angle and returned the acute one.',
        'Run the perpendicularity witness beside it: slopes 4/3 and −3/4 multiply to −1, so the angle between 4x − 3y + 2 = 0 and the spine line L is 90° — the denominator 1 + (4/3)(−3/4) = 0 vanishing on cue.',
      ],
      answer: 'Slopes 2 and −3: tan θ = 1, θ = 45° (supplement 135°). Slopes 4/3 and −3/4: product −1, angle 90° — both corollaries and the acute clause demonstrated.',
    },

    /* -------------------------------------------------------------- */
    /* 2. (ii) the distance of a point from a line                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Distance of a Point from a Line' },
    {
      kind: 'para',
      text: 'Ask a line how far away a point is, and geometry insists on the answer being a PERPENDICULAR distance — the shortest one, the only one every geometer already trusted for heights and radii before coordinates existed. Formally: the distance of a point P from a line L is the length of the perpendicular segment from P to L, and the point where that segment lands on L is the foot of the perpendicular — a construction this lesson will promote to full machinery in its fourth section. What the forms of 2.1 now buy is an algebraic answer: given L: ax + by + c = 0 in ANY of its six costumes and P(x₁, y₁) in coefficients alone, the distance is one formula deep, and the classical derivation is a small masterpiece of bookkeeping — compute ONE triangle’s area TWO ways and equate the two readings. Figure F2 runs the derivation on the pinned triangle: A(4, 0) and B(0, 3) are L’s intercepts, P(1, 2) is the witness point, and the same area reads as ½·5·d by the base–height route and as 0.5 by the shoelace — forcing d = 1/5 = 0.2000000.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Distance of a point from a line',
      text: 'A point P(x₁, y₁) is said to be at distance d from the line L: ax + by + c = 0 if d is the length of the perpendicular from P to L; the point M of L where that perpendicular lands is the foot of the perpendicular from P. Thus, $d = \\dfrac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}}$ — Equation (2.8) — the numerator being the line’s own census value L(P) with its sign stripped, the denominator being the length of the coefficient vector (a, b). For the origin the machine collapses to $d = |c|/\\sqrt{a^2 + b^2}$, the normal-form reading p of 2.1.',
    },
    {
      kind: 'equation',
      latex: 'd = \\frac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}} \\tag{2.8}',
      note: 'The distance machine: substitute the point into the line’s own left side, strip the sign, divide by the coefficient length √(a² + b²). Pinned witnesses: d((1, 2), L) = |−1|/5 = 1/5 = 0.2000000; d((3, 4), 3x − 4y − 8 = 0) = |−15|/5 = 3; d(origin, L) = 12/5 = 2.4000000.',
    },
    {
      kind: 'figure',
      caption: 'The distance drop on the pinned triangle, true to scale at 60 pixels per unit: the spine line L: 3x + 4y = 12 cuts the axes at A(4, 0) and B(0, 3), the witness P(1, 2) sits on the origin side (L(P) = −1), and the green drop PM of length d meets L at the foot M(1.12, 2.16) with the right angle marked. The triangle ABP is then measured twice: the base–height route gives Area = ½·AB·PM = ½·5·d with AB = 5 the 3-4-5 hypotenuse, and the shoelace route of 2.1 gives exactly 0.5 — equating the two forces d = 1/5 = 0.2000000. This figure IS the derivation; the general machine below merely repeats it with letters.',
      svg: cg202F2(
        'The distance drop: P(1, 2) against L: 3x + 4y = 12, the foot M(1.12, 2.16), and the triangle ABP whose area is computed two ways to force d = 1/5',
        'Quiet axes, the blue spine line through intercepts A(4, 0) and B(0, 3), the tinted triangle ABP carrying the witness P(1, 2), and the green perpendicular drop from P to the foot M on the line with a red right-angle mark. Labels price AB as 5, the base-height area as half of 5 times d, the shoelace area as 0.5, and the drop as d = 1/5 = 0.2, with notes below stating the 3-4-5 fingerprint and the sign census L(P) = −1.',
      ),
    },

    {
      kind: 'derivation',
      title: 'The distance machine, derived by computing one area twice',
      statement: 'Claim: for every line L: ax + by + c = 0 (a, b not both zero) and every point P(x₁, y₁), the perpendicular distance from P to L is d = |ax₁ + by₁ + c|/√(a² + b²) — Equation (2.8). The derivation computes one triangle’s area two ways, exactly as Figure F2 did with numbers.',
      steps: [
        {
          label: 'The intercept triangle, in letters',
          formula: 'A\\left(-\\tfrac{c}{a},\\, 0\\right), \\qquad B\\left(0,\\, -\\tfrac{c}{b}\\right) \\quad (ab \\neq 0)',
          explanation: 'Put y = 0 and x = 0 in turn: the line meets the x-axis at A and the y-axis at B, building triangle OAB with the origin. The case a = 0 or b = 0 (an axis-parallel line) is handled directly by the same final formula, so nothing is lost by assuming ab ≠ 0 here.',
        },
        {
          label: 'First area reading: base times height',
          formula: '\\text{Area}(OAB) = \\tfrac{1}{2}\\,|AB|\\cdot d(O, L), \\qquad |AB| = \\sqrt{\\tfrac{c^2}{a^2} + \\tfrac{c^2}{b^2}} = \\frac{|c|\\,\\sqrt{a^2 + b^2}}{|ab|}',
          explanation: 'The base is the intercept segment AB, the height is exactly the quantity we are chasing — the origin’s perpendicular distance to L. The length of AB collects the two intercepts under one square root and factors into the coefficient length times |c| over |ab|.',
        },
        {
          label: 'Second area reading: the shoelace',
          formula: '\\text{Area}(OAB) = \\tfrac{1}{2}\\left|x_A y_B - x_B y_A\\right| = \\tfrac{1}{2}\\left|\\left(-\\tfrac{c}{a}\\right)\\left(-\\tfrac{c}{b}\\right)\\right| = \\frac{c^2}{2|ab|}',
          explanation: 'With the origin as a vertex, the shoelace census of 2.1 collapses to half the absolute cross-product of the two intercept points — one clean term. The same triangle now has two numerical expressions for its area, and they must agree.',
        },
        {
          label: 'Equate the two readings and solve',
          formula: '\\tfrac{1}{2} \\cdot \\frac{|c|\\sqrt{a^2+b^2}}{|ab|} \\cdot d(O, L) = \\frac{c^2}{2|ab|} \\;\\Longrightarrow\\; d(O, L) = \\frac{|c|}{\\sqrt{a^2 + b^2}}',
          explanation: 'Cancel ½|c|/|ab| from both sides and the origin distance drops out: |c| over the coefficient length — which is exactly the normal-form distance p that 2.1 read from x cos α + y sin α = p. The two lessons agree without being told to.',
        },
        {
          label: 'Slide the origin to P',
          formula: 'a(x_1 + X) + b(y_1 + Y) + c = 0 \\;\\Longleftrightarrow\\; aX + bY + (a x_1 + b y_1 + c) = 0',
          explanation: 'Shift the axes so the new origin sits at P: a point (X, Y) in the new frame is (x₁ + X, y₁ + Y) in the old. The line keeps its coefficients a, b and its constant becomes ax₁ + by₁ + c — the census value of P. The origin-distance machine, applied in the new frame, returns the general formula; the denominator never changed.',
        },
      ],
      result: 'Equation (2.8) stands, and its engine-pinned numeric check is Figure F2’s triangle: for P(1, 2) on the spine line, ½·5·d = 0.5 forces d = 1/5 = 0.2000000, matching the machine’s |3·1 + 4·2 − 12|/5 = 1/5 exactly — derivation and formula certified on the same witness.',
    },
    {
      kind: 'para',
      text: 'Run the machine on its three pinned witnesses and watch the three personalities the formula can show. First witness, the lesson’s own: P(1, 2) against the spine line L — the numerator is L(P) = 3·1 + 4·2 − 12 = −1, negative because P sits on the origin side, and the distance is |−1|/√(3² + 4²) = 1/5 = 0.2000000. Second witness: the point (3, 4) against 3x − 4y − 8 = 0 — the numerator is 9 − 16 − 8 = −15, and the distance is |−15|/5 = 3 exactly; this line has the same coefficient length 5 as L but different signs inside, and its census value at (3, 4) will return in the side-census section carrying that same −15. Third witness: the origin against L — the numerator is just |c| = 12, and the distance is 12/5 = 2.4000000, the normal-form p of 2.1 read again from the new machine. Three substitutions, three values, one formula — and note the discipline: ALWAYS substitute first, take the absolute value second, divide third; a student who divides before substituting invites arithmetic slips the exam punishes.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the three witnesses, substitution by substitution',
      steps: [
        'Witness one: d((1, 2), 3x + 4y − 12 = 0) = |3·1 + 4·2 − 12|/√(9 + 16) = |−1|/5 = 1/5 = 0.2000000 — P is a tenth of the coefficient length from its line.',
        'Witness two: d((3, 4), 3x − 4y − 8 = 0) = |9 − 16 − 8|/√(9 + 16) = |−15|/5 = 3 — a whole number, because the numerator happens to be a multiple of the coefficient length.',
        'Witness three: d((0, 0), 3x + 4y − 12 = 0) = |−12|/5 = 12/5 = 2.4000000 — the origin case where the numerator is just |c|, the 2.1 normal-form reading re-derived.',
        'Cross-check the third against the foot of the normal: 2.1’s foot of the perpendicular from O was (12/25)·(3, 4) = (1.44, 1.92), and √(1.44² + 1.92²) = √(2.0736 + 3.6864) = √5.76 = 2.4 — Pythagoras confirming the machine.',
        'Hence the family portrait: one formula, three personalities — a small fraction, a clean integer, and the normal-form p — all delivered by substitute, strip, divide.',
      ],
      answer: 'd((1, 2), L) = 1/5 = 0.2000000; d((3, 4), 3x − 4y − 8 = 0) = 3; d(O, L) = 12/5 = 2.4000000 — all three engine-pinned, all three from one machine.',
    },

    /* -------------------------------------------------------------- */
    /* 3. (iii) distance between parallel lines                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Distance Between Parallel Lines' },
    {
      kind: 'para',
      text: 'Two parallel lines never meet, so no triangle of intercepts serves as common ground — but the gap between them is still a perpendicular distance, and Equation (2.8) already knows how to measure it. The trick is to let one line do all the work: pick ANY point of one parallel and measure its distance to the other; the answer cannot depend on the choice, because every point of a parallel sits at one fixed perpendicular distance from its partner. Choose the point that makes the algebra collapse: on L′: ax + by + c′ = 0, the foot of the perpendicular from the origin — but an even cleaner route is to subtract the two origin distances. The origin’s distance to L: ax + by + c = 0 is |c|/√(a² + b²) and to L′ is |c′|/√(a² + b²), measured along the SAME normal direction (a, b) — so when the two lines sit on opposite sides of the origin, or when one reads the signed normals, the gap is the difference of the two constants over the shared coefficient length: |c′ − c|/√(a² + b²). The engine pins the witness: L: 3x + 4y = 12 against L′: 3x + 4y = 3 — same coefficients, constants 12 and 3 — gives 9/5 = 1.8000000, and Figure F3 draws the split of the origin ray that certifies it.',
    },
    {
      kind: 'equation',
      latex: 'd(L,\\, L\\prime) = \\frac{|c\\prime - c|}{\\sqrt{a^2 + b^2}} \\tag{2.9}',
      note: 'The parallel-gap machine — legal ONLY after the two equations share their a and b (divide each equation by its own √(a² + b²) first if they do not). Witness: 3x + 4y = 12 and 3x + 4y = 3 give |12 − 3|/5 = 9/5 = 1.8000000; the same pair in normal form reads p = 12/5 = 2.4 and p′ = 3/5 = 0.6 along one normal, and 2.4 − 0.6 = 1.8.',
    },
    {
      kind: 'figure',
      caption: 'The parallel gap, true to scale at 62 pixels per unit: the tinted band between L: 3x + 4y = 12 (blue) and its parallel partner L′: 3x + 4y = 3 (violet), with the origin’s perpendicular ray (direction (3, 4)/5) drawn once to both lines. Along that single normal the origin reads 2.4 to L and 0.6 to L′, and the amber double arrow between the two feet carries the difference: 2.4 − 0.6 = 9/5 = 1.8000000, exactly what the c′ − c machine returns. The band between the parallels is the strip 3 ≤ 3x + 4y ≤ 12 — the region the census section will describe by an inequality.',
      svg: cg202F3(
        'The parallel gap: L: 3x + 4y = 12 against L′: 3x + 4y = 3, the origin normal split into 0.6 and 1.8, gap = 9/5 = 1.8',
        'Quiet axes with a tinted band between a blue line and a violet parallel line. The green perpendicular from the origin runs to both lines, meeting them at two feet; the amber double arrow between the feet is labelled gap = 9/5 = 1.8, with the two origin distances 2.4 and 0.6 labelled along the ray. Notes below state the c-prime machine, the ray check, and the strip inequality.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The coefficients must match — normalize before you subtract',
      text: 'The c′ − c machine divides by ONE coefficient length, so it silently assumes both equations carry the same a and b. Feed it 3x + 4y = 12 and 6x + 8y = 6 — the same two GEOMETRIC lines as the witness pair, but with the second written in doubled coefficients — and the naive reading |12 − 6|/√(3² + 4²) = 6/5 reports a gap that is not even wrong. Normalize first: 6x + 8y = 6 divides by 2 into 3x + 4y = 3, and only then does |12 − 3|/5 = 9/5 = 1.8000000 come out. The exam’s favourite trap is a parallel pair dressed in mismatched scalings; the two-second defence is to make the coefficient vectors identical before subtracting constants.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the 9/5 witness and two parallel pairs of our own',
      steps: [
        'The pinned pair: L: 3x + 4y = 12 and L′: 3x + 4y = 3 — coefficients already matched — give d = |12 − 3|/√(3² + 4²) = 9/5 = 1.8000000.',
        'Ray check on the same pair: the origin distances are 12/5 = 2.4 and 3/5 = 0.6, both along the normal (3, 4)/5, and 2.4 − 0.6 = 1.8 — the machine and the picture agree exactly.',
        'Our own scaled pair: 6x − 8y + 15 = 0 and 6x − 8y − 35 = 0 — matched coefficients, coefficient length √(36 + 64) = 10 — give |15 − (−35)|/10 = 50/10 = 5 exactly.',
        'Our own diagonal pair: x + y − 2 = 0 and x + y − 7 = 0 give |−2 − (−7)|/√2 = 5/√2 = 3.5355339 — an irrational gap reported without embarrassment, as always.',
        'The trap drilled: 6x + 8y = 6 must be divided by 2 BEFORE pairing with 3x + 4y = 12 — normalize, then subtract; never subtract mismatched scalings.',
      ],
      answer: '9/5 = 1.8000000 (pinned), 5 (our own 6x − 8y pair), 5/√2 = 3.5355339 (our own diagonal pair) — and the normalize-first warning priced on the 6x + 8y = 6 trap.',
    },

    /* -------------------------------------------------------------- */
    /* 4. (iv) the foot of the perpendicular and the image              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Foot of the Perpendicular and the Image' },
    {
      kind: 'para',
      text: 'The distance formula returns a NUMBER; this section returns the POINT — the foot where the perpendicular lands, and then the mirror image of the whole construction. The insight that turns the problem into arithmetic is a direction fact: the coefficient vector (a, b) of L: ax + by + c = 0 points along L’s normal, because L’s own direction is (b, −a) and the dot product a·b + b·(−a) = 0 kills it. So to walk from any point P perpendicular to L, walk along (a, b) — the λ-machinery below makes the walk length exact by demanding that the walker LAND on L. One unknown λ, one linear equation, one clean answer; the image then costs nothing, because a reflection is the same walk taken twice. The engine pins the spine witness: from P(1, 2) the foot is (28/25, 54/25) = (1.1200, 2.1600) and the image is (31/25, 58/25) = (1.2400, 2.3200) — Figure F4 draws the local view at 460 pixels per unit, where the tiny 0.2-unit separation of the pinned witness becomes a full construction.',
    },
    {
      kind: 'derivation',
      title: 'The λ-machinery, derived from the walk that must land',
      statement: 'Claim: the foot of the perpendicular from P(x₁, y₁) to L: ax + by + c = 0 is M = (x₁ + λa, y₁ + λb) with λ = −(ax₁ + by₁ + c)/(a² + b²), and the image of P in L is Q = (x₁ + 2λa, y₁ + 2λb) — Equation (2.10).',
      steps: [
        {
          label: 'The normal direction',
          formula: '(a, b) \\cdot (b, -a) = ab - ba = 0',
          explanation: 'L’s own direction is (b, −a) — read it off two points of L, or from the slope −a/b — and the coefficient vector (a, b) is perpendicular to it. So the perpendicular walk from P must run parallel to (a, b): P + t(a, b) for some scalar t.',
        },
        {
          label: 'Impose the landing condition',
          formula: 'a(x_1 + ta) + b(y_1 + tb) + c = (a x_1 + b y_1 + c) + t(a^2 + b^2)',
          explanation: 'Substitute the walking point into L and collect: the constant part is exactly L(P), the census value, and the t-part carries a² + b², the square of the walk’s step length per unit t. The equation to solve is now one linear equation in one unknown.',
        },
        {
          label: 'Solve for the parameter',
          formula: 'L(P) + t(a^2 + b^2) = 0 \\;\\Longrightarrow\\; \\lambda = -\\frac{a x_1 + b y_1 + c}{a^2 + b^2}',
          explanation: 'The landing t is named λ and carries a minus sign: when L(P) is negative — P on the origin side, like the pinned witness — λ comes out positive and the walk moves AGAINST the census sign, toward the line. The sign of λ always points home.',
        },
        {
          label: 'The foot, and the verification on L',
          formula: 'M = (x_1 + \\lambda a, \\; y_1 + \\lambda b); \\qquad L(M) = L(P) + \\lambda(a^2 + b^2) = 0',
          explanation: 'The foot is the walked point, and the second formula is the built-in verification: substituting M into L returns zero BY CONSTRUCTION — the engine’s own check, 3(28/25) + 4(54/25) − 12 = (84 + 216 − 300)/25 = 0 for the pinned foot.',
        },
        {
          label: 'Double the step for the image',
          formula: 'Q = P + 2\\lambda(a, b), \\qquad \\text{midpoint of } P, Q \\;=\\; P + \\lambda(a, b) = M',
          explanation: 'A reflection in L walks from P to L and then the SAME distance again on the far side — the mirror’s defining symmetry. Doubling λ does exactly that: M is the midpoint of P and Q, and L(Q) = −L(P): the census value flips sign, keeping its magnitude.',
        },
        {
          label: 'The distance falls out for free',
          formula: 'PM = |\\lambda|\\,\\sqrt{a^2 + b^2} = \\frac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}} = d',
          explanation: 'The walk’s length is |λ| steps of size √(a² + b²) — and the result is Equation (2.8) again. The two machines are one machine seen twice: the distance formula prices the walk, the λ-machinery performs it. Witness: |1/25|·5 = 1/5.',
        },
      ],
      result: 'Equation (2.10) stands: foot (x₁ + λa, y₁ + λb), image (x₁ + 2λa, y₁ + 2λb), with λ = −(ax₁ + by₁ + c)/(a² + b²). Pinned witness: λ = 1/25 = 0.04 from P(1, 2) to the spine line — foot (1.1200, 2.1600), image (1.2400, 2.3200), midpoint certified, sign flipped, distance 1/5 recovered.',
    },
    {
      kind: 'equation',
      latex: 'M = (x_1 + \\lambda a, \\; y_1 + \\lambda b), \\quad \\lambda = -\\frac{a x_1 + b y_1 + c}{a^2 + b^2}; \\qquad Q = (x_1 + 2\\lambda a, \\; y_1 + 2\\lambda b) \\tag{2.10}',
      note: 'The foot-and-image machine: λ prices the perpendicular walk, the foot is one walk, the image is two. Witnesses: λ = 1/25 = 0.04, foot (28/25, 54/25) = (1.1200, 2.1600) verified on L, image (31/25, 58/25) = (1.2400, 2.3200) with the foot as midpoint; PM = |λ|√(a² + b²) = 1/5, the distance formula re-derived.',
    },
    {
      kind: 'figure',
      caption: 'The foot-and-image construction in local view, true to scale at 460 pixels per unit — the pinned witness separates P(1, 2), the foot M(1.12, 2.16) and the image Q(1.24, 2.32) into a readable ladder. The green arrow walks P → M by λ(a, b) = (0.12, 0.16), the violet arrow walks M → Q by the same step again, the red right angle certifies the walk is perpendicular to L, and the mirror reading is exact: PM = MQ = 1/5 = 0.2, L(P) = −1 flips to L(Q) = +1, and M is the midpoint of P and Q. The dashed guides at x = 1 and y = 2 anchor the local window to the full plane.',
      svg: cg202F4(
        'The foot and image of P(1, 2) in the spine line: the double step P → M → Q along the normal, with M the midpoint and the right angle at M',
        'A local view of the blue spine line with the ink point P, the green foot M and the violet image Q arranged along the perpendicular direction, joined by a green arrow and a violet arrow of equal length, right angle marked at M, dashed guides at x = 1 and y = 2, a tag carrying λ = 1/25 = 0.04, and notes below stating the walk, the doubling, and the sign flip.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the pinned foot and image, step by step',
      steps: [
        'Compute the census value: L(1, 2) = 3·1 + 4·2 − 12 = −1, and the coefficient square: a² + b² = 9 + 16 = 25.',
        'Price the walk: λ = −(−1)/25 = 1/25 = 0.04 — positive, because P sits on the origin side and must walk forward along (a, b) = (3, 4).',
        'Land the foot: M = (1 + 3/25, 2 + 4/25) = (28/25, 54/25) = (1.1200, 2.1600).',
        'Verify on the line: 3(28/25) + 4(54/25) − 12 = (84 + 216 − 300)/25 = 0 — the foot satisfies L exactly, as the machinery guarantees.',
        'Double for the image: Q = (1 + 6/25, 2 + 8/25) = (31/25, 58/25) = (1.2400, 2.3200); the midpoint ((1 + 31/25)/2, (2 + 58/25)/2) = (28/25, 54/25) is the foot — mirror symmetry certified.',
        'Read the signs: L(Q) = 3(31/25) + 4(58/25) − 12 = +1 — the image carries the opposite census sign with the same magnitude, the algebraic fingerprint of reflection.',
      ],
      answer: 'λ = 1/25 = 0.04; foot M = (28/25, 54/25) = (1.1200, 2.1600), verified on L; image Q = (31/25, 58/25) = (1.2400, 2.3200), midpoint M, sign flipped — all engine-pinned.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — foot and image on a line of our own coefficients',
      steps: [
        'Name our own pair: the line L′: 2x + 5y − 10 = 0 and the point P(3, 1) — coefficients (2, 5) with square 29, nothing like the 3-4-5 spine.',
        'Compute the census: L′(3, 1) = 6 + 5 − 10 = +1, so P sits on the far side this time, and λ = −1/29 — negative: the walk goes AGAINST (2, 5), down toward the line.',
        'Land the foot: M = (3 − 2/29, 1 − 5/29) = (85/29, 24/29) = (2.9310345, 0.8275862).',
        'Verify on the line: 2(85/29) + 5(24/29) − 10 = (170 + 120 − 290)/29 = 0 — our own foot certified.',
        'Double for the image: Q = (3 − 4/29, 1 − 10/29) = (83/29, 19/29) = (2.8620690, 0.6551724); midpoint ((3 + 83/29)/2, (1 + 19/29)/2) = (85/29, 24/29) = M again.',
        'Price the walk: PM = |λ|√(2² + 5²) = (1/29)·√29 = 1/√29 = 0.1856953 — and indeed L′(Q) = −1, the sign flipped as the mirror demands.',
      ],
      answer: 'λ = −1/29; foot (85/29, 24/29) = (2.9310345, 0.8275862), verified on L′; image (83/29, 19/29) = (2.8620690, 0.6551724); PM = 1/√29 = 0.1856953 — the machinery transfers to any coefficients unchanged.',
    },

    /* -------------------------------------------------------------- */
    /* 5. (v) which side? the sign census                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Which Side? The Sign Census' },
    {
      kind: 'para',
      text: 'A line does more than separate nearby from far — it divides the ENTIRE plane into two half-planes, and the division is what the distance formula has been quietly using all along: its numerator ax₁ + by₁ + c is not just raw material for an absolute value, it is a SIGNED certificate. Give the line’s left side a name, L(x, y) = ax + by + c, and evaluate it at any point: the value is zero exactly on the line, positive on one side, negative on the other — and which side is which depends only on the coefficients, so the same line always sorts points consistently. This is the second great census of the chapter after the quadrant passport of 2.1: turn a looking problem (which side of the line is the point on?) into a reading problem (what sign does the substitution return?). The engine pins the witness pair: for 3x − 4y − 8 = 0, the point (3, 4) returns −15 and the point (2, −6) returns +22 — disagreeing signs, hence opposite sides; and on x + y − 2 = 0 the points (1, 2) and (2, 3) return 1 and 3, agreeing signs, hence the same side. Figure F5 maps the whole division true to scale.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Sides of a line — the sign census',
      text: 'For the line L: ax + by + c = 0, two points P₁ and P₂ (neither on L) are said to be on the SAME side of L if L(P₁) and L(P₂) carry the same sign, and on OPPOSITE sides if the signs disagree. Thus, $L(P_1) \\cdot L(P_2) > 0 \\Longleftrightarrow$ same side, and $L(P_1) \\cdot L(P_2) < 0 \\Longleftrightarrow$ opposite sides — Equation (2.11) — the product test needing no arithmetic beyond two substitutions and one multiplication. A point ON the line returns L = 0 and belongs to neither side.',
    },
    {
      kind: 'equation',
      latex: 'L(P_1) \\cdot L(P_2) > 0 \\;\\Longleftrightarrow\\; \\text{same side}; \\qquad L(P_1) \\cdot L(P_2) < 0 \\;\\Longleftrightarrow\\; \\text{opposite sides} \\tag{2.11}',
      note: 'The side census in one product. Witnesses: (3, 4) and (2, −6) against 3x − 4y − 8 = 0 give (−15)(+22) = −330 < 0 — opposite sides; (1, 2) and (2, 3) against x + y − 2 = 0 give 1·3 = 3 > 0 — same side; the origin joins (3, 4) since L(0, 0) = −8 shares the sign.',
    },
    {
      kind: 'figure',
      caption: 'The side-sign map of 3x − 4y − 8 = 0, true to scale at 34 pixels per unit: the blue-tinted L < 0 side carries the origin (L = −8) and the witness P₁(3, 4) with its tag L = −15; the amber-tinted L > 0 side carries P₂(2, −6) with its tag L = +22. The two witnesses sit on opposite sides — the product (−15)(+22) = −330 is negative — while the origin’s −8 keeps it on P₁’s side. The footnote prices the above/below convention: with b = −4 negative, the L > 0 side is the BELOW side, the flip a b > 0 habit must never assume away.',
      svg: cg202F5(
        'The side-sign map: the two half-planes of 3x − 4y − 8 = 0 with L(3, 4) = −15 and L(2, −6) = +22 pinned as tags',
        'A blue line divides a lightly tinted plane: the upper-left side tinted blue carrying the origin and the witness (3, 4) with a blue tag reading minus 15, the lower-right side tinted amber carrying the witness (2, −6) with an amber tag reading plus 22. Region titles, the line label, and notes below state the two substitutions, the product verdict of opposite sides, and the b-negative flip of the above-below convention.',
      ),
    },

    {
      kind: 'para',
      text: 'The census grows one more clause when the two sides belong to PARALLEL lines, because then the plane has three regions: two outer half-planes and the band between — the strip. For the parallels L: ax + by + c = 0 and L′: ax + by + c′ = 0 with matched coefficients, a point P sits between them exactly when its census value lies between the two constants; rearranged, the strip is the set of points whose unnormalized census value is smaller in size than the gap between the constants: |ax + by + c| < |c′ − c|. Dividing everything by √(a² + b²) converts the condition into honest distances: P is inside the strip exactly when its distance to the midline ax + by + (c + c′)/2 = 0 is less than half the gap. The engine pins the example: |3x + 4y − 12| < 2.5 is the strip between 3x + 4y = 9.5 and 3x + 4y = 14.5 — the midline L with its constant shifted ±2.5 — each boundary sitting 2.5/5 = 0.5 from the midline in true distance, so the band is 1.0 wide end to end. Membership is one substitution, no picture needed: (1, 2) reads |−1| = 1 < 2.5 and is IN; the origin reads 12 and is OUT; (4, 0) reads 0 and stands ON the midline itself. Figure F6 draws the band with all five witnesses.',
    },
    {
      kind: 'figure',
      caption: 'The strip region, true to scale at 62 pixels per unit: the tinted band |3x + 4y − 12| < 2.5 between the dashed amber boundaries 3x + 4y = 9.5 and 3x + 4y = 14.5, with the spine line L as the solid blue midline. Inside: P(1, 2) with |L| = 1 and (2, 1) with |L| = 2; on the midline: (4, 0) with |L| = 0; outside: the origin with |L| = 12 and (5, 5) with |L| = 23. The true perpendicular width arrow between the boundaries reads 5/5 = 1.0, each boundary sitting 0.5 from the midline — the unnormalized slack divided by the coefficient length. Every verdict on this figure came from one substitution each.',
      svg: cg202F6(
        'The strip |3x + 4y − 12| < 2.5 between 3x + 4y = 9.5 and 3x + 4y = 14.5, with in/on/out witnesses pinned',
        'A tinted diagonal band between two dashed amber parallel boundary lines, the solid blue midline through them, a small double arrow pricing the true width 1.0, and five witness points: two green inside, one blue on the midline, two red outside, each with its substitution reading. Notes below carry the membership rule, the width conversion, and the engine pin.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the side census and the strip, run as one routine',
      steps: [
        'Opposite sides first: against 3x − 4y − 8 = 0, L(3, 4) = 9 − 16 − 8 = −15 and L(2, −6) = 6 + 24 − 8 = +22 — signs disagree, so the points are on opposite sides (the product −330 is negative).',
        'Same side next: against x + y − 2 = 0, L(1, 2) = 1 and L(2, 3) = 3 — signs agree, same side; and the origin L(0, 0) = −8 joins (3, 4) on its side of the first line.',
        'The strip after the sides: |3x + 4y − 12| < 2.5 — test (1, 2): |−1| = 1 < 2.5, inside; test (2, 1): |−2| = 2 < 2.5, inside and hugging the 9.5 boundary; test (0, 0): 12 > 2.5, outside.',
        'Boundary honesty: (4, 0) reads |0| = 0 — it IS on the midline L, and a point on a boundary belongs to the strip only if the inequality is not strict.',
        'Width reading: each boundary sits 2.5/√(3² + 4²) = 0.5 from the midline, so the strip’s full perpendicular width is 1.0 — census slack divided by the coefficient length, twice.',
      ],
      answer: '(3, 4) and (2, −6): opposite sides; (1, 2) and (2, 3): same side; (1, 2) and (2, 1) inside the strip, (0, 0) and (5, 5) outside, (4, 0) on the midline; width 1.0, half on each side.',
    },

    /* -------------------------------------------------------------- */
    /* 6. (vi) concurrency of three lines                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Concurrency of Three Lines' },
    {
      kind: 'para',
      text: 'Two distinct non-parallel lines ALWAYS meet — that is the chapter’s standing theorem, and 2.1’s two-point machinery finds the meeting. Three lines are another story: the third line may pass through the first two’s meeting point, or it may drift past it, and the difference is the difference between a pencil and a near-miss. Three lines are said to be CONCURRENT when all three pass through one common point; the test is as direct as geometry allows — solve two of the equations for their intersection, substitute the result into the third, and read the verdict off whether the census value vanishes. The engine pins the witness trio: L₁: 2x + 3y − 6 = 0 and L₂: x − y + 1 = 0 meet at I = (3/5, 8/5) = (0.6, 1.6), and L₃: 3x + 2y − 5 = 0 evaluated at I reads exactly 0 — three lines, one point, certified. Behind the direct test stands a one-line algebraic shadow: the 3 × 3 determinant of the six coefficients and three constants vanishing — Equation (2.12) — and Figure F7 draws the meeting with the determinant census priced alongside it.',
    },

    {
      kind: 'derivation',
      title: 'The concurrency test, derived from solve-then-substitute',
      statement: 'Claim: three lines aᵢx + bᵢy + cᵢ = 0 (i = 1, 2, 3) are concurrent or mutually parallel if and only if the coefficient determinant vanishes — Equation (2.12) — and the honest working test is: solve two equations, substitute in the third.',
      steps: [
        {
          label: 'Solve the first two',
          formula: 'I = (x_I, y_I), \\qquad L_1(I) = 0, \\quad L_2(I) = 0',
          explanation: 'Two distinct non-parallel lines meet in exactly one point I; the chapter’s 2.1 machinery — elimination or Cramer’s rule — produces it. For the pinned trio, doubling L₂ and subtracting kills x: 5y − 8 = 0 gives y = 8/5, and back-substitution gives x = 3/5.',
        },
        {
          label: 'Substitute in the third',
          formula: 'L_3(I) = a_3 x_I + b_3 y_I + c_3',
          explanation: 'The verdict is one number: zero means I lies on the third line and the trio is concurrent at I; nonzero means the third line misses the meeting by |L₃(I)|/√(a₃² + b₃²) — the distance formula pricing the near-miss.',
        },
        {
          label: 'The determinant shadow',
          formula: '\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = 0',
          explanation: 'Substituting the Cramer values of I into L₃ and multiplying through by the nonzero denominator (a₁b₂ − a₂b₁) yields exactly the 3 × 3 determinant of the coefficient table — so the vanishing determinant is the substitution test with the fractions already cleared. The pinned table |2 3 −6; 1 −1 1; 3 2 −5| collapses to 6 + 24 − 30 = 0.',
        },
        {
          label: 'The parallel honesty clause',
          formula: 'a_1 b_2 - a_2 b_1 = 0 \\;\\Longrightarrow\\; \\text{no } I \\text{ from } L_1, L_2',
          explanation: 'If the first two lines are parallel there is no intersection to substitute, and a vanishing determinant now certifies the OTHER degenerate way three lines can fail to triangulate: all three mutually parallel. Zero determinant means concurrent OR all-parallel — the substitution test distinguishes them, which is why the working method stays the master.',
        },
        {
          label: 'The linear-combination form, named honestly',
          formula: 'L_3 = \\alpha L_1 + \\beta L_2 \\;\\text{ at } I',
          explanation: 'At the common point all three census values vanish, so the third line’s value is a linear combination of the other two AT I — this is the honest reading of the pencil idea that lesson 2.3 will generalize to whole families L₁ + λL₂ = 0. What is being named here is the value combination at the meeting point, not a claim that the third EQUATION is a combination of the first two everywhere; that stronger statement holds only for special trios and is not assumed.',
        },
      ],
      result: 'Equation (2.12) stands with its working protocol: solve two, substitute in the third, and quote the determinant as the certificate. Pinned witness: L₁: 2x + 3y − 6 = 0, L₂: x − y + 1 = 0, L₃: 3x + 2y − 5 = 0 meet at I = (3/5, 8/5) = (0.6, 1.6), with the determinant 6 + 24 − 30 = 0 sealing the verdict.',
    },
    {
      kind: 'equation',
      latex: '\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = 0 \\tag{2.12}',
      note: 'The concurrency certificate: three lines are concurrent (or mutually parallel) exactly when their coefficient determinant vanishes; the substitution test decides which. Witness: |2 3 −6; 1 −1 1; 3 2 −5| = 2(5 − 2) − 3(−5 − 3) − 6(2 + 3) = 6 + 24 − 30 = 0, with I = (3/5, 8/5) = (0.6, 1.6) and L₃(I) = 0.',
    },
    {
      kind: 'figure',
      caption: 'The concurrency map, true to scale at 64 pixels per unit: L₁: 2x + 3y = 6 (blue), L₂: x − y = −1 (green) and L₃: 3x + 2y = 5 (violet) all pass through the ringed point I(3/5, 8/5) = (0.6, 1.6), whose dashed drops to the axes read 0.6 and 1.6. The violet tag certifies L₃(I) = 0 — the substitution verdict — and the determinant census sits alongside: |2 3 −6; 1 −1 1; 3 2 −5| expanded as 2(5 − 2) − 3(−5 − 3) − 6(2 + 3) = 6 + 24 − 30 = 0. Solve two, substitute in the third; the determinant repeats the answer in one line.',
      svg: cg202F7(
        'The concurrency map: three lines through I(3/5, 8/5), with the substitution tag and the vanishing determinant census',
        'Quiet axes with three coloured lines meeting at one ringed point, dashed drops reading 0.6 and 1.6 on the axes, a violet tag reading L-sub-3 at I equals zero, and the 3-by-3 determinant table with its expansion 6 plus 24 minus 30 equal to zero. Notes below carry the elimination, the substitution, and the parallel-honesty clause.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 8 — a concurrency check on a trio of our own, and the amplitude bound',
      steps: [
        'Name our own trio: x − 2y + 4 = 0, 3x + y − 9 = 0, x + y − 5 = 0 — three fresh lines, nothing borrowed from the spine.',
        'Solve the first two: from the first, x = 2y − 4; substitute into the second: 3(2y − 4) + y − 9 = 0 gives 7y = 21, so y = 3 and x = 2 — the candidate meeting is (2, 3).',
        'Substitute in the third: 2 + 3 − 5 = 0 exactly — the third line passes through (2, 3), and our trio is concurrent there.',
        'Run the determinant: |1 −2 4; 3 1 −9; 1 1 −5| = 1(−5 + 9) + 2(−15 + 9) + 4(3 − 1) = 4 − 12 + 8 = 0 — the certificate agrees with the substitution.',
        'The amplitude bound, on the spine line: the distance from any point (cos t, sin t) of the unit circle to L: 3x + 4y − 12 = 0 is |3cos t + 4sin t − 12|/5.',
        'Price the range: 3cos t + 4sin t = 5cos(t − 53.1301024°) swings in [−5, 5] — amplitude √(3² + 4²) = 5 — so the distance runs over [7/5, 17/5] = [1.4, 3.4]: minimum 1.4 at the near point (3/5, 4/5), maximum 3.4 at the far point (−3/5, −4/5).',
      ],
      answer: 'Our trio is concurrent at (2, 3), determinant 4 − 12 + 8 = 0; the unit circle’s distances to L fill exactly [7/5, 17/5] = [1.4, 3.4], attained at (3/5, 4/5) and (−3/5, −4/5).',
    },

    /* -------------------------------------------------------------- */
    /* 7. the amplitude close — the min/max distance band               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Amplitude Close: a Whole Circle Meets the Line' },
    {
      kind: 'para',
      text: 'One closing reading shows how much the distance machine can do when the point is allowed to MOVE. Let the point be (cos t, sin t) — any point of the unit circle centred at the origin — and ask for its distance to the spine line L. Substitution gives |3cos t + 4sin t − 12|/5, and the expression 3cos t + 4sin t is a single sinusoid in disguise: 3cos t + 4sin t = 5cos(t − α) with α = arctan(4/3) = 53.1301024°, the amplitude √(3² + 4²) = 5 being the coefficient length itself. So the numerator’s moving part swings over exactly [−5, 5], and the distance |s − 12|/5 with s in [−5, 5] fills the band [7/5, 17/5] = [1.4, 3.4] — the minimum when the moving part peaks at 5, the maximum when it bottoms at −5. Geometry confirms the arithmetic without breaking stride: the origin sits 12/5 = 2.4 from L, the unit circle subtracts its radius on the near side and adds it on the far side, and 2.4 − 1 = 1.4, 2.4 + 1 = 3.4 — the same band read off the wheel. Figure F8 draws it true to scale: the circle, the line, the normal ray, and the two extremal points (3/5, 4/5) and (−3/5, −4/5).',
    },
    {
      kind: 'figure',
      caption: 'The min/max distance wheel, true to scale at 90 pixels per unit: the violet unit circle x² + y² = 1 centred at the origin, the blue spine line L: 3x + 4y = 12, and the dashed green normal ray from the far point (−3/5, −4/5) through the origin and the near point (3/5, 4/5) to the foot (1.44, 1.92). The amber perpendicular prices the minimum 7/5 = 1.4 from the near point to the line; the violet far point prices the maximum 17/5 = 3.4. The amplitude tag reads 3cos t + 4sin t ∈ [−5, 5] — the sinusoid in disguise whose amplitude is the coefficient length 5 itself.',
      svg: cg202F8(
        'The min/max distance wheel: the unit circle against L, the normal ray through the near and far points, the band [7/5, 17/5]',
        'Quiet axes with a violet unit circle, a blue diagonal line in the upper right, and a dashed green normal ray running from the far point through the origin and the near point to the foot on the line. The amber segment from the near point to the foot carries the minimum 1.4, the far point carries the maximum 3.4, and an amber tag states the amplitude range. Notes below carry the sinusoid, the band, and the radius arithmetic.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Every machine in this lesson is one idea: substitute, then read',
      text: 'Look back across the six sections and the pattern is almost embarrassing: the angle between two lines substitutes slopes into a tangent identity; the distance of a point substitutes coordinates into the line’s own census value; the parallel gap subtracts two constants; the foot and image walk along (a, b) until the substitution lands; the side census multiplies two substitution values; the concurrency test substitutes a meeting point into a third equation. Six exam costumes, ONE habit — write the census value, substitute the point, read the sign, the size, or the zero. Even the amplitude close is the same habit run over a whole moving family of points at once. When a new line question appears in an exam hall, the first move is always the same: form L(P) and let the substitution testify.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson, with the pinned numbers',
      text: 'Six costumes, each engine-pinned. (1) The angle: slopes 2 and −3 give tan θ = 1, θ = 45°, supplement on request; perpendicularity is the denominator 1 + m₁m₂ vanishing (the 4/3 × −3/4 = −1 witness), parallelism the numerator m₁ − m₂ vanishing. (2) The distance: d((1, 2), L) = |−1|/5 = 1/5 = 0.2000000, d((3, 4), 3x − 4y − 8 = 0) = |−15|/5 = 3, d(origin, L) = 12/5 = 2.4000000 — substitute, strip the sign, divide by √(a² + b²). (3) The parallel gap: 3x + 4y = 12 vs 3x + 4y = 3 gives 9/5 = 1.8000000 — normalize mismatched scalings first. (4) The foot and image: λ = 1/25 = 0.04, foot (28/25, 54/25) = (1.1200, 2.1600) verified on L, image (31/25, 58/25) = (1.2400, 2.3200) with the foot as midpoint. (5) The sides: L(3, 4) = −15 vs L(2, −6) = +22 — opposite; (1, 2) and (2, 3) against x + y − 2 = 0 — same side; the strip |3x + 4y − 12| < 2.5 membership is one substitution. (6) Concurrency: the pinned trio meets at I = (3/5, 8/5) = (0.6, 1.6) with determinant 6 + 24 − 30 = 0, and the amplitude band [7/5, 17/5] = [1.4, 3.4] closes the reading. Run each pinned witness before trusting any keystroke.',
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The opening took delivery of 2.1’s forms and turned them into six questions a line can now answer. The angle machine derived tan θ = |(m₁ − m₂)/(1 + m₁m₂)| from tan(A − B), pinned the 45° witness on slopes 2 and −3, and paid out the perpendicularity and parallelism corollaries from its denominator and numerator. The distance machine computed one triangle’s area twice — ½·5·d against the shoelace 0.5 — to force d = |ax₁ + by₁ + c|/√(a² + b²), pinned on 1/5, 3 and 12/5. The parallel-gap machine read 9/5 = 1.8000000 off the c′ − c difference after the normalize-first warning. The λ-machinery walked from P(1, 2) to the foot (1.1200, 2.1600) and doubled to the image (1.2400, 2.3200), the mirror certificate in two equal steps. The sign census sorted (3, 4) and (2, −6) onto opposite sides, (1, 2) and (2, 3) onto the same side, and described the strip |3x + 4y − 12| < 2.5. The concurrency test met three lines at I(3/5, 8/5) and closed with the amplitude band [1.4, 3.4]. Next lesson the pencil behind that concurrency point becomes the object itself: the family of lines L₁ + λL₂ = 0, fixed points, and the farthest member — 2.3 will run this lesson’s machines on whole families at once.',
    },

    /* -------------------------------------------------------------- */
    /* 8. terms + formula cards + tables                                */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'angle between two lines', def: 'The ACUTE angle θ at the crossing of two non-parallel lines, computed from the slopes alone by tan θ = |(m₁ − m₂)/(1 + m₁m₂)| — Equation (2.7). The absolute value is the acute-angle clause; the obtuse angle is the supplement 180° − θ. Pinned witness: slopes 2 and −3 give tan θ = 1, θ = 45° (Figure F1).' },
        { term: 'perpendicularity test', def: 'Two lines are perpendicular exactly when the machine’s denominator vanishes: 1 + m₁m₂ = 0, that is m₁m₂ = −1 — each slope the negative reciprocal of the other. Engine witness: (4/3)(−3/4) = −1 for the spine line L and its perpendicular member 4x − 3y + 2 = 0 through (1, 2).' },
        { term: 'parallel lines (angle reading)', def: 'Two lines are parallel exactly when the machine’s numerator vanishes: m₁ = m₂, so the angle between them collapses to 0°. The parallel family 3x + 4y + k = 0 keeps its coefficients because slope lives in −a/b, and the gap between two such lines is measured by Equation (2.9).' },
        { term: 'distance of a point from a line', def: 'The length of the perpendicular segment from P(x₁, y₁) to L: ax + by + c = 0: d = |ax₁ + by₁ + c|/√(a² + b²) — Equation (2.8), derived by computing one triangle’s area two ways (Figure F2: ½·5·d = 0.5 forcing d = 1/5). Witnesses: 1/5 = 0.2000000, 3, and 12/5 = 2.4000000.' },
        { term: 'distance between parallel lines', def: 'The perpendicular gap between ax + by + c = 0 and ax + by + c′ = 0 with MATCHED coefficients: |c′ − c|/√(a² + b²) — Equation (2.9). Pinned witness: 3x + 4y = 12 vs 3x + 4y = 3 gives 9/5 = 1.8000000, the origin ray split into 2.4 and 0.6 (Figure F3). Normalize mismatched scalings before subtracting.' },
        { term: 'foot of the perpendicular', def: 'The point M where the perpendicular from P(x₁, y₁) lands on L: M = (x₁ + λa, y₁ + λb) with λ = −(ax₁ + by₁ + c)/(a² + b²) — the first half of Equation (2.10). It satisfies L(M) = 0 by construction and PM = |λ|√(a² + b²) equals the distance. Witness: λ = 1/25 = 0.04, M = (1.1200, 2.1600).' },
        { term: 'image of a point in a line', def: 'The mirror reflection Q of P in L: the same perpendicular walk taken twice, Q = (x₁ + 2λa, y₁ + 2λb) — the second half of Equation (2.10). The foot M is the midpoint of P and Q, and the census value flips sign: L(Q) = −L(P). Witness: (31/25, 58/25) = (1.2400, 2.3200), sign flipped from −1 to +1 (Figure F4).' },
        { term: 'sides of a line (the sign census)', def: 'L(x, y) = ax + by + c divides the plane into the half-planes L > 0 and L < 0; two points are on the same side iff their census values share a sign, on opposite sides iff the product L(P₁)·L(P₂) < 0 — Equation (2.11). The origin’s side is read from the sign of c. Witnesses: −15 vs +22 opposite; 1 and 3 same side (Figure F5).' },
        { term: 'strip between parallels', def: 'The band between two parallel lines with matched coefficients: |ax + by + c| < |c′ − c|, each boundary the midline constant shifted by ±|c′ − c|. In true distance each boundary sits |c′ − c|/√(a² + b²) from the midline. Engine pin: |3x + 4y − 12| < 2.5 is the band between 3x + 4y = 9.5 and 14.5, width 1.0, membership one substitution (Figure F6).' },
        { term: 'concurrency of three lines', def: 'Three lines passing through ONE common point. The working test: solve two equations, substitute the meeting into the third, require the census value to vanish; the certificate is the vanishing 3 × 3 coefficient determinant — Equation (2.12), which also covers the all-parallel degenerate case. Witness: the trio of Figure F7 meets at I = (3/5, 8/5) = (0.6, 1.6), determinant 6 + 24 − 30 = 0.' },
        { term: 'amplitude bound', def: 'The distance from every point (cos t, sin t) of the unit circle to L: 3x + 4y − 12 = 0 is |3cos t + 4sin t − 12|/5, and since 3cos t + 4sin t = 5cos(t − 53.1301024°) swings in [−5, 5] — amplitude √(3² + 4²) — the distances fill [7/5, 17/5] = [1.4, 3.4], attained at (3/5, 4/5) and (−3/5, −4/5). The radius arithmetic 2.4 ± 1 confirms it (Figure F8).' },
        { term: 'the census value L(P)', def: 'The number ax₁ + by₁ + c produced by substituting P into the line’s own left side — the raw material of the whole lesson: its absolute value over √(a² + b²) is the distance, its sign names the side, its zero certifies membership, its flip certifies reflection, and its vanishing at a meeting point certifies concurrency. One substitution, six machines.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The angle machine',
      latex: '\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right| \\qquad \\text{(acute angle; supplement } 180^{\\circ} - \\theta \\text{ on request)}',
      note: 'Equation (2.7), derived from tan(A − B) with m = tan(inclination). Numerator zero: parallel. Denominator zero: perpendicular (m₁m₂ = −1). Witness: slopes 2, −3 → tan θ = 1 → θ = 45°; our own pair 3, 1/3 → tan θ = 4/3 → 53.1301024°, supplement 126.8698976°.',
    },
    {
      kind: 'formula',
      name: 'The distance drop',
      latex: 'd = \\frac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}} \\qquad \\text{(origin: } d = |c|/\\sqrt{a^2 + b^2}\\text{)}',
      note: 'Equation (2.8), derived by computing the intercept triangle’s area two ways (Figure F2: ½·5·d = 0.5). Witnesses: d((1, 2), L) = 1/5 = 0.2000000; d((3, 4), 3x − 4y − 8 = 0) = 3; d(O, L) = 12/5 = 2.4000000. Substitute first, strip the sign second, divide third.',
    },
    {
      kind: 'formula',
      name: 'The parallel gap',
      latex: 'd = \\frac{|c\\prime - c|}{\\sqrt{a^2 + b^2}} \\qquad \\text{(matched } a, b \\text{ required)}',
      note: 'Equation (2.9). Normalize mismatched scalings first (6x + 8y = 6 → 3x + 4y = 3). Witness: |12 − 3|/5 = 9/5 = 1.8000000, cross-checked by the origin ray: 2.4 − 0.6 = 1.8. Own witnesses: |15 − (−35)|/10 = 5 and 5/√2 = 3.5355339.',
    },
    {
      kind: 'formula',
      name: 'The foot and image machine',
      latex: 'M = (x_1 + \\lambda a, \\; y_1 + \\lambda b), \\quad \\lambda = -\\frac{a x_1 + b y_1 + c}{a^2 + b^2}; \\qquad Q = (x_1 + 2\\lambda a, \\; y_1 + 2\\lambda b)',
      note: 'Equation (2.10): one walk to the foot, two walks to the image; L(M) = 0 by construction, M the midpoint of P and Q, L(Q) = −L(P), PM = |λ|√(a² + b²) = the distance. Witness: λ = 1/25 = 0.04, foot (1.1200, 2.1600), image (1.2400, 2.3200); own line 2x + 5y − 10 = 0 from (3, 1): λ = −1/29, foot (85/29, 24/29).',
    },
    {
      kind: 'formula',
      name: 'The concurrency certificate',
      latex: '\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = 0 \\qquad \\text{(concurrent or all-parallel)}',
      note: 'Equation (2.12), the substitution test with fractions cleared: solve two, substitute in the third. Witness: |2 3 −6; 1 −1 1; 3 2 −5| = 6 + 24 − 30 = 0 with I = (3/5, 8/5) = (0.6, 1.6) on 3x + 2y − 5 = 0; our own trio through (2, 3) with determinant 4 − 12 + 8 = 0.',
    },
    {
      kind: 'table',
      caption: 'The side-census table — Equation (2.11) as a field register. Two substitutions per row, one multiplication per verdict: the sign of each census value names the side, and the product of two signs settles every same-side or opposite-side question without any picture.',
      head: ['point', 'line', 'census value L(P)', 'sign', 'verdict'],
      rows: [
        ['(3, 4)', '3x − 4y − 8 = 0', '9 − 16 − 8 = −15', 'negative', 'origin side of L'],
        ['(2, −6)', '3x − 4y − 8 = 0', '6 + 24 − 8 = +22', 'positive', 'opposite side from (3, 4)'],
        ['(0, 0)', '3x − 4y − 8 = 0', '−8', 'negative', 'same side as (3, 4)'],
        ['(1, 2)', 'x + y − 2 = 0', '1 + 2 − 2 = +1', 'positive', 'same side as (2, 3)'],
        ['(2, 3)', 'x + y − 2 = 0', '2 + 3 − 2 = +3', 'positive', 'same side as (1, 2)'],
        ['(4, 0)', '3x + 4y − 12 = 0', '0', 'zero', 'ON the line — no side at all'],
      ],
    },
    {
      kind: 'table',
      caption: 'The distance-family table — every measuring machine of this lesson in one register, each with its pinned witness. The denominator is always the coefficient length √(a² + b²); the numerator is always a census value or a difference of census values — the six machines of the lesson differ only in what they substitute.',
      head: ['quantity', 'machine', 'witness', 'value'],
      rows: [
        ['point to line', 'd = |ax₁ + by₁ + c|/√(a² + b²)', '(1, 2) vs 3x + 4y − 12 = 0', '1/5 = 0.2000000'],
        ['origin to line', 'd = |c|/√(a² + b²)', 'O vs 3x + 4y − 12 = 0', '12/5 = 2.4000000'],
        ['point to line (integer)', 'same machine, clean numerator', '(3, 4) vs 3x − 4y − 8 = 0', '3'],
        ['parallel gap', 'd = |c′ − c|/√(a² + b²)', '3x + 4y = 12 vs 3x + 4y = 3', '9/5 = 1.8000000'],
        ['foot step', 'λ = −(ax₁ + by₁ + c)/(a² + b²)', '(1, 2) to L', 'λ = 1/25 = 0.04, foot (1.12, 2.16)'],
        ['image step', 'double λ: Q = P + 2λ(a, b)', '(1, 2) in L', 'image (1.24, 2.32), midpoint M'],
        ['strip half-width', '|c′ − c|/√(a² + b²) each side of the midline', 'band 9.5 to 14.5 about 12', '0.5 each side, 1.0 full'],
        ['amplitude band', '|s − 12|/5, s ∈ [−5, 5]', 'unit circle vs L', '[7/5, 17/5] = [1.4, 3.4]'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. quiz — key [4, 2, 3, 1, 0], PINNED (42310)                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The acute angle between the lines y = 2x + 1 and y = −3x + 7 is',
          options: [
            '60° — the tangent machine averaged with the inclination of the steeper line',
            '135° — the angle the picture shows between the two rightward rays',
            '30° — half of the 60° the slopes seem to suggest',
            '90° — opposite signs of the slopes force a right angle',
            '45° — tan θ = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1',
          ],
          answer: 4,
          explain: 'Run Equation (2.7) on the slopes alone: tan θ = |(m₁ − m₂)/(1 + m₁m₂)| = |(2 − (−3))/(1 + 2·(−3))| = |5/(−5)| = 1, and arctan 1 = 45° — option (e), the engine’s pinned witness. Option (a) invents an averaging rule that no machine performs. Option (b) is the SUPPLEMENT — the angle between the rightward rays is indeed 135°, but the formula and the convention return the acute angle, and the question asks for it. Option (c) halves nothing that exists. Option (d) is the classic sign-panic error: opposite slope signs only make the denominator negative — here 1 − 6 = −5 — and the absolute value absorbs it; perpendicularity needs the product m₁m₂ = −1, and 2·(−3) = −6 is not −1.',
        },
        {
          q: 'The distance of the point (1, 2) from the line 3x + 4y − 12 = 0 is',
          options: [
            '1/25 = 0.04 — the value of λ, the walk parameter',
            '1 — the census value 3·1 + 4·2 − 12, taken as the distance itself',
            '1/5 = 0.2000000 — |−1| divided by the coefficient length 5',
            '12/5 = 2.4000000 — the origin’s distance, reused for the point',
            '5 — the coefficient length itself',
          ],
          answer: 2,
          explain: 'The machine substitutes, strips the sign, then divides by √(a² + b²): the census value is 3·1 + 4·2 − 12 = −1, the coefficient length is √(9 + 16) = 5, so d = |−1|/5 = 1/5 = 0.2000000 — option (c), the engine’s pinned witness. Option (a) quotes λ = 1/25, the foot-walk parameter, whose LENGTH-step |λ|·5 = 1/5 is the distance — λ itself is not it. Option (b) forgets the division by the coefficient length: the census value measures in unnormalized units. Option (d) is the origin’s distance, a different point entirely. Option (e) divides in the wrong direction — 5 is what you divide BY.',
        },
        {
          q: 'The foot of the perpendicular from (1, 2) to 3x + 4y − 12 = 0 is',
          options: [
            '(1.12, 2.32) — the abscissa of the foot with the ordinate of the image',
            '(28/25, 58/25) — the foot’s abscissa with the image’s ordinate',
            '(31/25, 54/25) — the image’s abscissa with the foot’s ordinate',
            '(28/25, 54/25) = (1.12, 2.16) — P + λ(a, b) with λ = 1/25',
            '(1.24, 2.32) = (31/25, 58/25) — that IS the foot',
          ],
          answer: 3,
          explain: 'The machinery: λ = −(3·1 + 4·2 − 12)/25 = 1/25 = 0.04, so the foot is (1 + 3/25, 2 + 4/25) = (28/25, 54/25) = (1.1200, 2.1600) — option (d), the engine’s pinned witness, verifiable on the line: 3(28/25) + 4(54/25) = (84 + 216)/25 = 12 exactly. Options (a), (b) and (c) are frankenstein points mixing the foot’s entries with the image’s (1.24, 2.32); each fails the on-line check. Option (e) quotes the IMAGE — the doubled walk P + 2λ(a, b) — which lies on the far side of L, not on it: its census value is +1, not 0.',
        },
        {
          q: 'In the image machinery, the image Q of P(x₁, y₁) in L: ax + by + c = 0 is',
          options: [
            'P + λ(a, b) — one walk of the foot step',
            'P + (λ/2)(a, b) — half the foot step',
            'P + 2λ(a, b) — the walk doubled, M the midpoint of P and Q',
            'P − λ(a, b) — the walk reversed',
            'P + λ(a² + b²)(a, b) — the walk scaled by the coefficient square',
          ],
          answer: 2,
          explain: 'A reflection walks from P to the mirror and then the same distance again: the foot M = P + λ(a, b) is reached by ONE step, and the image by TWO — Q = P + 2λ(a, b), with M exactly the midpoint of P and Q — option (c). The pinned witness doubles 1/25: (1, 2) + (6/25, 8/25) = (31/25, 58/25) = (1.2400, 2.3200). Option (a) is the FOOT, not the image. Option (b) stops halfway. Option (d) walks AWAY from the line back toward the census side P came from. Option (e) confuses the step count λ with the step length |λ|√(a² + b²): the walk is λ steps of vector (a, b), and multiplying by a² + b² again would overshoot by a factor of 25 here.',
        },
        {
          q: 'For the line 3x − 4y − 8 = 0, the points (3, 4) and (2, −6) satisfy L(3, 4) = −15 and L(2, −6) = +22. Which verdict is correct?',
          options: [
            'same side — both magnitudes exceed the coefficient length 5',
            'opposite sides — the census signs disagree (product −330 < 0)',
            'same side — the product (−15)(+22) is positive',
            '(3, 4) lies on the line, since its distance is 3',
            '(2, −6) lies on the line, since its value is +22',
          ],
          answer: 1,
          explain: 'Equation (2.11) decides by signs alone: −15 and +22 disagree, so the product (−15)(+22) = −330 is negative and the points are on OPPOSITE sides — option (b), the engine’s pinned census. Option (a) invents a magnitude rule: distances compare points to the LINE, not sides to each other. Option (c) botches the arithmetic — a negative times a positive is negative. Options (d) and (e) confuse nonzero census values with membership: a point on the line reads exactly 0, and neither witness does; (3, 4) is at distance |−15|/5 = 3 from the line and (2, −6) at |22|/5 = 4.4 — both off the line, on opposite sides.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. exercises — 15 on the L1..L6 ladder                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Angle, Distance, Foot, Image, Side, Concurrency',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Compute the acute angle between the lines y = 3x − 1 and y = x/3 + 4, and state the obtuse angle at the same crossing.',
            solution: [
              'Read the slopes: m₁ = 3 and m₂ = 1/3 — the lines are non-vertical, and 1 + m₁m₂ = 1 + 1 = 2 ≠ 0, so the machine is legal.',
              'Run Equation (2.7): tan θ = |(3 − 1/3)/(1 + 3·(1/3))| = |(8/3)/2| = 4/3.',
              'Land the angle: θ = arctan(4/3) = 53.1301024° — the 3-4-5 fingerprint in angle form.',
              'Take the supplement for the obtuse reading: 180° − 53.1301024° = 126.8698976° — same two lines, the other pair of rays.',
              'Check the corollaries: m₁m₂ = 1 ≠ −1 (not perpendicular) and m₁ ≠ m₂ (not parallel) — an ordinary crossing, machine-certified.',
            ],
            answer: 'tan θ = 4/3; acute angle 53.1301024°; obtuse angle 126.8698976°.',
          },
          {
            q: 'Find the distance of the origin from 3x + 4y − 12 = 0, and then from 6x + 8y − 24 = 0. Explain why the two answers must agree.',
            solution: [
              'Run the origin case of Equation (2.8): the numerator is just |c|.',
              'First line: d = |−12|/√(3² + 4²) = 12/5 = 2.4000000 — the normal-form reading p of 2.1.',
              'Second line: d = |−24|/√(6² + 8²) = 24/10 = 2.4000000 — the same number.',
              'Why they must agree: 6x + 8y − 24 = 0 is the first equation multiplied by 2 — the SAME geometric line, so the distance cannot change.',
              'The machine respects the scaling because numerator and denominator both doubled: |−24|/10 = 12/5 — the census value is scale-aware, which is why Equation (2.8) never needs the line pre-normalized.',
            ],
            answer: '12/5 = 2.4000000 from both equations — scaling an equation scales numerator and denominator alike, leaving the distance unchanged.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Compute the distance of (3, 4) from 3x − 4y − 8 = 0, state which side of the line the point sits on, and verify your distance by the λ-walk.',
            solution: [
              'Substitute: L(3, 4) = 9 − 16 − 8 = −15 — negative, so the point is on the origin side (L(0, 0) = −8 shares the sign).',
              'Divide: d = |−15|/√(9 + 16) = 15/5 = 3 exactly.',
              'Price the walk: λ = −L(P)/(a² + b²) = 15/25 = 0.6.',
              'Walk: P + λ(a, b) = (3 + 1.8, 4 − 2.4) = (4.8, 1.6) — check it on the line: 3(4.8) − 4(1.6) − 8 = 14.4 − 6.4 − 8 = 0 exactly.',
              'Measure the walk: PM = |λ|·√(a² + b²) = 0.6·5 = 3 — the same distance from a second route, figure S1 drawing the whole construction true to scale.',
            ],
            answer: 'd = 3; (3, 4) is on the origin side (L = −15); the λ-walk lands on the foot (4.8, 1.6) and prices PM = 0.6·5 = 3.',
            figures: [
              {
                caption: 'Solved on the figure: the λ-walk from P(3, 4) to the foot M(4.8, 1.6) on 3x − 4y − 8 = 0, drawn true to scale at 36 pixels per unit — λ = 0.6, PM = 3, right angle at M, and the census value L(P) = −15 pinned.',
                svg: cg202S1(),
              },
            ],
          },
          {
            q: 'Show that the lines y = 2x + 3 and y = −x/2 + 1 are perpendicular, and explain what the angle machine reports in this case.',
            solution: [
              'Compute the product of the slopes: m₁m₂ = 2·(−1/2) = −1 — the perpendicularity clause fires.',
              'Watch the machine: 1 + m₁m₂ = 1 − 1 = 0, so tan θ = |(m₁ − m₂)/0| — division by zero, the tangent undefined.',
              'The report: θ = 90° exactly — the machine’s degenerate reading, not a failure.',
              'Geometric check: slope 2 inclines at arctan 2 = 63.4349487°; slope −1/2 inclines at −26.5650512°; the difference is 90.0000000° — the inclinations themselves confirm it.',
              'Hence the habit: whenever 1 + m₁m₂ = 0, declare perpendicularity directly — never attempt to divide by zero.',
            ],
            answer: 'm₁m₂ = −1, the denominator 1 + m₁m₂ = 0 vanishes, and the machine reports θ = 90° — perpendicularity as the degenerate reading of Equation (2.7).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Compute the distance of the point (5, −2) from the line 2x − 5y + 9 = 0, reporting the exact value and its 7-decimal form.',
            solution: [
              'Substitute: L(5, −2) = 10 + 10 + 9 = 29 — positive, and the origin’s own value L(0, 0) = +9 shares the sign, so the point is on the origin’s side of the line.',
              'Coefficient length: √(2² + (−5)²) = √(4 + 25) = √29.',
              'Divide: d = 29/√29 = √29 — the numerator is exactly the coefficient length squared, a designed collapse.',
              'Report honestly: d = √29 = 5.3851648 to seven decimals — irrational, and stated without embarrassment.',
              'Check the scale: the distance came out EQUAL to the coefficient length, because the numerator 29 was (√29)² — a witness worth remembering: when |L(P)| = a² + b², the distance is √(a² + b²) itself.',
            ],
            answer: 'd = 29/√29 = √29 = 5.3851648 — the numerator engineered to be the coefficient length’s own square.',
          },
          {
            q: 'For the line 2x − y + 3 = 0, decide whether (1, 1) and (−3, 0) are on the same side or opposite sides, and whether (1, 1) and (−2, −2) are.',
            solution: [
              'Substitute for (1, 1): L = 2 − 1 + 3 = +4.',
              'Substitute for (−3, 0): L = −6 + 0 + 3 = −3 — the sign disagrees with +4, so (1, 1) and (−3, 0) are on OPPOSITE sides (product −12 < 0).',
              'Substitute for (−2, −2): L = −4 + 2 + 3 = +1 — the sign agrees with +4, so (1, 1) and (−2, −2) are on the SAME side (product 4 > 0).',
              'Locate the origin: L(0, 0) = +3 — the origin shares the +4/+1 side with (1, 1) and (−2, −2), and opposes (−3, 0).',
              'Hence the routine: two substitutions and one sign comparison per pair — no plotting, no distances, Equation (2.11) throughout.',
            ],
            answer: '(1, 1) vs (−3, 0): opposite sides; (1, 1) vs (−2, −2): same side; the origin sits with (1, 1) and (−2, −2).',
          },
          {
            q: 'Find the distance between the parallel lines 6x − 8y + 15 = 0 and 6x − 8y − 35 = 0, and between x + y − 2 = 0 and x + y − 7 = 0.',
            solution: [
              'First pair — coefficients already matched: the coefficient length is √(36 + 64) = 10.',
              'Gap: d = |15 − (−35)|/10 = 50/10 = 5 exactly.',
              'Second pair — matched again: coefficient length √(1 + 1) = √2.',
              'Gap: d = |−2 − (−7)|/√2 = 5/√2 = 3.5355339 — irrational, reported to seven decimals.',
              'Cross-check the first pair by the origin ray: the origin distances are 15/10 = 1.5 and 35/10 = 3.5, both along the SAME normal (6, −8)/10; the constants 15 and −35 carry opposite signs, so the origin lies BETWEEN the lines and the gap is the sum 1.5 + 3.5 = 5 — the machine’s |15 − (−35)|/10 delivers the sum with no case-splitting.',
            ],
            answer: '5 exactly for the 6x − 8y pair; 5/√2 = 3.5355339 for the x + y pair — both with matched coefficients throughout.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Find the foot of the perpendicular from (1, 2) to 3x + 4y − 12 = 0 and the image of (1, 2) in the same line; verify the foot on the line and the midpoint claim.',
            solution: [
              'Census and square: L(1, 2) = −1 and a² + b² = 25.',
              'Price the walk: λ = −(−1)/25 = 1/25 = 0.04.',
              'Foot: M = (1 + 3/25, 2 + 4/25) = (28/25, 54/25) = (1.1200, 2.1600).',
              'Verify on the line: 3(28/25) + 4(54/25) − 12 = (84 + 216 − 300)/25 = 0 — the foot satisfies L exactly.',
              'Image: Q = (1 + 6/25, 2 + 8/25) = (31/25, 58/25) = (1.2400, 2.3200).',
              'Midpoint check: ((1 + 31/25)/2, (2 + 58/25)/2) = (28/25, 54/25) = M — the mirror certificate, with L(Q) = +1 the sign flipped as reflection demands.',
            ],
            answer: 'λ = 1/25; foot (28/25, 54/25) = (1.1200, 2.1600), on the line; image (31/25, 58/25) = (1.2400, 2.3200), midpoint the foot, sign flipped.',
          },
          {
            q: 'Decide the membership of (1, 2), (2, 1), (0, 0), (5, 5) and (4, 0) in the strip |3x + 4y − 12| < 2.5, and state the strip’s full perpendicular width.',
            solution: [
              'Membership is one substitution per point into |3x + 4y − 12|.',
              '(1, 2): |3 + 8 − 12| = 1 < 2.5 — inside.',
              '(2, 1): |6 + 4 − 12| = 2 < 2.5 — inside, closer to the 9.5 boundary.',
              '(0, 0): |−12| = 12 > 2.5 — outside; (5, 5): |15 + 20 − 12| = 23 > 2.5 — outside.',
              '(4, 0): |0| = 0 — the point is ON the midline 3x + 4y = 12 itself, hence inside for any width.',
              'Width: the boundaries are 3x + 4y = 9.5 and 14.5, each 2.5/5 = 0.5 from the midline — full perpendicular width 1.0.',
            ],
            answer: '(1, 2) and (2, 1) inside; (0, 0) and (5, 5) outside; (4, 0) on the midline; the strip is 1.0 wide (0.5 each side of L).',
          },
          {
            q: 'Show that the three lines 2x + 3y − 6 = 0, x − y + 1 = 0 and 3x + 2y − 5 = 0 are concurrent, and give the determinant certificate.',
            solution: [
              'Solve the first two: doubling the second and subtracting from the first kills x — (2x + 3y − 6) − 2(x − y + 1) = 5y − 8 = 0, so y = 8/5.',
              'Back-substitute: 2x = 6 − 3(8/5) = 6/5, so x = 3/5 — the candidate meeting is I = (3/5, 8/5) = (0.6, 1.6).',
              'Substitute in the third: 3(3/5) + 2(8/5) − 5 = (9 + 16 − 25)/5 = 0 exactly — I lies on the third line, the trio is concurrent.',
              'Certificate: |2 3 −6; 1 −1 1; 3 2 −5| = 2(5 − 2) − 3(−5 − 3) − 6(2 + 3) = 6 + 24 − 30 = 0 — the vanishing determinant, concurrent rather than all-parallel because the first two lines meet.',
              'Figure S2 draws the meeting true to scale with the substitution tag pinned at I.',
            ],
            answer: 'Concurrent at I = (3/5, 8/5) = (0.6, 1.6); the determinant 6 + 24 − 30 = 0 seals it.',
            figures: [
              {
                caption: 'Solved on the figure: the pinned trio through I(3/5, 8/5), true to scale at 62 pixels per unit — elimination giving y = 8/5 and x = 3/5, the substitution tag L₃(I) = 0, and the determinant expansion 6 + 24 − 30 = 0.',
                svg: cg202S2(),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Find the foot of the perpendicular from P(3, 1) to the line 2x + 5y − 10 = 0, then the image of P in the line; verify the foot on the line and the midpoint claim.',
            solution: [
              'Census first: L′(3, 1) = 6 + 5 − 10 = +1 — P is on the far side from the origin, so λ will come out negative.',
              'Price the walk: λ = −1/(2² + 5²) = −1/29.',
              'Foot: M = (3 + 2·(−1/29), 1 + 5·(−1/29)) = (3 − 2/29, 1 − 5/29) = (85/29, 24/29) = (2.9310345, 0.8275862).',
              'Verify on the line: 2(85/29) + 5(24/29) − 10 = (170 + 120 − 290)/29 = 0 exactly — the foot is certified.',
              'Image: Q = (3 − 4/29, 1 − 10/29) = (83/29, 19/29) = (2.8620690, 0.6551724).',
              'Midpoint check: ((3 + 83/29)/2, (1 + 19/29)/2) = (85/29, 24/29) = M; the walk length PM = |λ|√29 = √29/29 = 1/√29 = 0.1856953 — figure S3 draws the whole construction in local view.',
            ],
            answer: 'λ = −1/29; foot (85/29, 24/29) = (2.9310345, 0.8275862), on the line; image (83/29, 19/29) = (2.8620690, 0.6551724), midpoint the foot; PM = 0.1856953.',
            figures: [
              {
                caption: 'Solved on the figure: the double perpendicular walk from P(3, 1) across L′: 2x + 5y = 10 — foot M(85/29, 24/29), image Q(83/29, 19/29), λ = −1/29, PM = MQ = 1/√29 — drawn true to scale at 460 pixels per unit.',
                svg: cg202S3(),
              },
            ],
          },
          {
            q: 'A point moves on the unit circle x² + y² = 1. Show that its distance from L: 3x + 4y − 12 = 0 always lies between 7/5 and 17/5, and identify where each extreme is attained.',
            solution: [
              'Parametrise: the moving point is (cos t, sin t), and the distance machine gives d(t) = |3cos t + 4sin t − 12|/5.',
              'Collapse the sinusoid: 3cos t + 4sin t = 5cos(t − α) with α = arctan(4/3) = 53.1301024° — the amplitude √(3² + 4²) = 5 is the coefficient length itself.',
              'Bound the moving part: 3cos t + 4sin t ∈ [−5, 5] for every t.',
              'Price the band: |s − 12|/5 for s ∈ [−5, 5] is largest when s = −5: |−17|/5 = 17/5 = 3.4; smallest when s = 5: |−7|/5 = 7/5 = 1.4.',
              'Identify the extremes: s = 5 at t = α — the point (3/5, 4/5), the near point; s = −5 at t = α + 180° — the point (−3/5, −4/5), the far point.',
              'Geometric cross-check: d(O, L) = 2.4, and the circle subtracts or adds its radius along the normal — 2.4 − 1 = 1.4 and 2.4 + 1 = 3.4, the same band, no calculus spent.',
            ],
            answer: 'The distances fill [7/5, 17/5] = [1.4, 3.4]: minimum 1.4 at (3/5, 4/5), maximum 3.4 at (−3/5, −4/5) — amplitude √(3² + 4²) = 5 doing the work.',
          },
          {
            q: 'For which value of k are the lines x + 2y − 4 = 0, 3x − y + 1 = 0 and kx + y − 7 = 0 concurrent? Verify your answer twice.',
            solution: [
              'Solve the first two: from the second, y = 3x + 1; substitute into the first: x + 2(3x + 1) − 4 = 0 gives 7x − 2 = 0, so x = 2/7.',
              'Then y = 3(2/7) + 1 = 13/7 — the first two lines meet at (2/7, 13/7).',
              'Impose concurrency: k(2/7) + 13/7 − 7 = 0 → 2k/7 = 36/7 → k = 18.',
              'Verify once: 18·(2/7) + 13/7 = (36 + 13)/7 = 49/7 = 7 — the third equation reads exactly 0 at (2/7, 13/7).',
              'Verify twice — the determinant: |1 2 −4; 3 −1 1; 18 1 −7| = 1(7 − 1) − 2(−21 − 18) − 4(3 + 18) = 6 + 78 − 84 = 0 — the certificate agrees, and k = 18 is the unique value.',
            ],
            answer: 'k = 18: the trio meets at (2/7, 13/7), confirmed by direct substitution and by the vanishing determinant 6 + 78 − 84 = 0.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'A point moves on the circle x² + y² = 4. Find the minimum and maximum of its distance from L: 3x + 4y − 12 = 0, and name the points where both extremes are attained.',
            solution: [
              'Scale the moving census: for (2cos t, 2sin t), the moving part is 3(2cos t) + 4(2sin t) = 2(3cos t + 4sin t) ∈ 2·[−5, 5] = [−10, 10] — the radius multiplies the amplitude.',
              'Price the band: d = |s − 12|/5 with s ∈ [−10, 10]; the maximum is at s = −10: |−22|/5 = 22/5 = 4.4.',
              'The minimum needs care: |s − 12| is smallest at the largest s, namely s = 10, giving |10 − 12|/5 = 2/5 = 0.4 — the interval [−10, 10] does NOT reach 12, so the distance never vanishes: the circle does not touch the line.',
              'Identify the extremes: s = 10 at (2cos α, 2sin α) with α = 53.1301024° — the point (6/5, 8/5); s = −10 at (−6/5, −8/5).',
              'Geometric cross-check: d(O, L) = 2.4 with radius 2 gives 2.4 − 2 = 0.4 and 2.4 + 2 = 4.4 — the same pair, the radius arithmetic again.',
              'Hence the insight: min 2/5 = 0.4 at (6/5, 8/5), max 22/5 = 4.4 at (−6/5, −8/5) — and the positive minimum certifies the circle misses the line.',
            ],
            answer: 'Minimum 2/5 = 0.4 at (6/5, 8/5); maximum 22/5 = 4.4 at (−6/5, −8/5) — the circle approaches but never touches L.',
          },
          {
            q: 'Let Q be the image of the origin in the line L: 3x + 4y − 12 = 0. Find Q, verify d(O, Q) = 2·d(O, L), and compute the area of the triangle formed by Q and the two intercepts of L.',
            solution: [
              'Walk from the origin: L(O) = −12 and a² + b² = 25, so λ = 12/25 = 0.48.',
              'Foot first: F = (0, 0) + λ(3, 4) = (36/25, 48/25) = (1.44, 1.92) — check on the line: 3(36/25) + 4(48/25) = (108 + 192)/25 = 12 exactly.',
              'Image: Q = (0, 0) + 2λ(3, 4) = (72/25, 96/25) = (2.88, 3.84).',
              'Mirror law in distances: OQ = |2λ|·√(a² + b²) = (24/25)·5 = 24/5 = 4.8 = 2 × 2.4 — twice the origin distance, with F the midpoint of O and Q and all three collinear along the normal (3, 4)/5.',
              'The triangle: the intercepts are A(4, 0) and B(0, 3); the shoelace on A, Q, B gives ½|4(96/25 − 3) + (72/25)(3 − 0) + 0(0 − 96/25)| = ½|(84 + 216)/25| = ½·12 = 6.',
              'Figure S4 draws the whole construction true to scale — the amber triangle AQB of area 6 with the normal walk through it.',
            ],
            answer: 'Q = (72/25, 96/25) = (2.88, 3.84); OQ = 24/5 = 4.8 = 2 × d(O, L); the triangle with intercepts A(4, 0), B(0, 3) has area 6 exactly.',
            figures: [
              {
                caption: 'Solved on the figure: the origin’s normal walk through the foot F(1.44, 1.92) to the image Q(2.88, 3.84), with the amber triangle AQB over the intercepts A(4, 0), B(0, 3) — shoelace area 6, OQ = 4.8 = 2 × 2.4, true to scale at 62 pixels per unit.',
                svg: cg202S4(),
              },
            ],
          },
        ] },
/* >>> EXERCISE SETS APPEND ABOVE THIS LINE — KEEP CLOSED <<< */
      ],
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

/* ------------------------------------------------------------------ */
/* DLD slate palette — the locked lesson palette, nothing outside it   */
/* ------------------------------------------------------------------ */
const cg203C = {
  ink: '#1e293b', // primary text, dark badge digits
  mid: '#334155', // second-level labels, computed values
  sec: '#64748b', // secondary labels, quiet axes
  light: '#94a3b8', // faint unit ticks, guides
  panel: '#e2e8f0', // tinted fills, fan bands
  blue: '#2563eb', // structure strokes, axes, parent L1
  green: '#059669', // members, verified distances, nearest member
  violet: '#7c3aed', // accent: the farthest member, pencil highlights
  amber: '#d97706', // key pinned values, the pivot I, sweep arrows
  red: '#dc2626', // right angles, verdicts, warnings
  white: '#ffffff', // badge discs and paint-order halos only
}
const cg203F = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg203 SVG helpers (plain text only — no $, minus is U+2212, no      */
/* carets; the halo variant strokes white BEHIND the glyph via         */
/* paint-order, never white fill + white stroke on the same text)      */
/* ------------------------------------------------------------------ */
const cg203Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg203C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg203F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg203Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg203C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg203F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg203C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg203Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg203C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg203Dot = (x: number, y: number, color = cg203C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg203Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg203Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg203Circ = (cx: number, cy: number, r: number, color = cg203C.blue, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen; ccw = true flips to counterclockwise  */
const cg203Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = cg203C.amber, w = 1.8, ccw = false,
): string => {
  const pt = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = pt(a1)
  const [x2, y2] = pt(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r >= 17, digit >= 10.5, dark digit,      */
/** colour carried by the RING, never by the digit                       */
const cg203Badge = (x: number, y: number, s: string, ring = cg203C.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${cg203C.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg203F}" font-size="11.5" fill="${cg203C.ink}" text-anchor="middle" font-weight="700" stroke="${cg203C.white}" stroke-width="3" paint-order="stroke">${s}</text>`

/** tag — the badge law for multi-character verdicts: pill h 30,         */
/** dark digit >= 10.5, colour carried by the 3px ring, white fill       */
const cg203Tag = (x: number, y: number, s: string, ring = cg203C.amber, size = 11.5): string => {
  const w = 16 + s.length * (size * 0.62)
  return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - 15).toFixed(1)}" width="${w.toFixed(1)}" height="30" rx="15" fill="${cg203C.white}" stroke="${ring}" stroke-width="3"/>` +
    `<text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" font-family="${cg203F}" font-size="${size}" fill="${cg203C.ink}" text-anchor="middle" font-weight="700">${s}</text>`
}

const cg203RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = cg203C.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg203Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg203Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg203C.amber, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg203Line(sx, sy, ex, ey, color, w, dash) + cg203Head(x2, y2, ux, uy, color) +
    (both ? cg203Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg203Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the pencil fan: six members of F(λ) through        */
/* I(3/5, 8/5), each badged with its λ; the dashed λ→∞ limit L2;       */
/* O (230, 380), u = 90, true to scale                                 */
/* ------------------------------------------------------------------ */
const cg203F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 230, OY = 380, u = 90
  p.push(cg203Txt(380, 16, 'THE PENCIL FAN — SIX MEMBERS THROUGH I(3/5, 8/5), EACH BADGED WITH ITS λ', 13, cg203C.ink, 'middle', '700'))
  // axes
  p.push(cg203Line(40, OY, 720, OY, cg203C.blue, 2.8))
  p.push(cg203Head(720, OY, 1, 0, cg203C.blue))
  p.push(cg203Line(OX, 460, OX, 60, cg203C.blue, 2.8))
  p.push(cg203Head(OX, 56, 0, -1, cg203C.blue))
  p.push(cg203Txt(728, OY + 5, 'X', 12.5, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(216, 68, 'Y', 12.5, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4.5))
  p.push(cg203Txt(216, OY + 18, 'O', 12.5, cg203C.ink, 'end', '700'))
  // the six members (screen segments clipped at the 40..720 x 40..460 window)
  p.push(cg203Line(40, 236, 720, 236, cg203C.green, 2.6)) // λ = −2: y = 8/5
  p.push(cg203Line(40, 175, 720, 345, cg203C.sec, 2.4)) // λ = −1: x + 4y − 7 = 0
  p.push(cg203Line(40, 73.3, 620, 460, cg203C.blue, 2.8)) // λ = 0: parent L1
  p.push(cg203Line(153.3, 40, 433.3, 460, cg203C.violet, 2.4)) // λ = 1: 3x + 2y − 5 = 0
  p.push(cg203Line(235, 40, 340, 460, cg203C.mid, 2.4)) // λ = 2: 4x + y − 4 = 0
  p.push(cg203Line(284, 40, 284, 460, cg203C.ink, 2.4)) // λ = 3: x = 3/5 vertical
  p.push(cg203Line(220, 460, 480, 40, cg203C.light, 2.2, '7 5')) // L2, the λ → ∞ limit
  // dashed drops from I to the axes
  p.push(cg203Line(284, 236, 284, OY, cg203C.light, 1.6, '4 4'))
  p.push(cg203Line(284, 236, OX, 236, cg203C.light, 1.6, '4 4'))
  // the pivot I
  p.push(cg203Dot(284, 236, cg203C.amber, 6))
  p.push(cg203Circ(284, 236, 11, cg203C.amber, 2))
  p.push(cg203Halo(318, 258, 'I (3/5, 8/5)', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Halo(300, 375, '0.6', 10.5, cg203C.sec, 'start'))
  p.push(cg203Halo(216, 228, '1.6', 10.5, cg203C.sec, 'end'))
  // λ badges on the members
  p.push(cg203Badge(600, 236, 'λ=−2', cg203C.green))
  p.push(cg203Badge(660, 330, 'λ=−1', cg203C.sec))
  p.push(cg203Badge(100, 113, 'λ=0', cg203C.blue))
  p.push(cg203Badge(187, 90, 'λ=1', cg203C.violet))
  p.push(cg203Badge(239, 55, 'λ=2', cg203C.mid))
  p.push(cg203Badge(284, 400, 'λ=3', cg203C.ink))
  p.push(cg203Halo(500, 78, 'x − y + 1 = 0 — the λ → ∞ limit (dashed)', 11, cg203C.sec, 'start'))
  // footnotes
  p.push(cg203Txt(380, 448, 'F(λ) = (2x + 3y − 6) + λ(x − y + 1) = 0 — every member passes I(3/5, 8/5) = (0.6, 1.6): substitute and both parents vanish', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'slopes m(λ) = −(2+λ)/(3−λ): λ=−2 → 0 (horizontal), λ=0 → −2/3, λ=1 → −3/2, λ=2 → −4, λ=3 → ∞ (the vertical x = 3/5)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'the second parent x − y + 1 = 0 (dashed) is the λ → ∞ LIMIT, not a member — divide F(λ) by λ and let λ grow', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the fixed-point family a(x+1)+b(y+1)=0: four       */
/* members through the heart H(−1,−1), each badged with its (a, b);    */
/* O (330, 250), u = 60, true to scale                                 */
/* ------------------------------------------------------------------ */
const cg203F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 330, OY = 250, u = 60
  p.push(cg203Txt(380, 16, 'THE FIXED-POINT EXTRACTION — ONE HEART FOR EVERY (a, b)', 13, cg203C.ink, 'middle', '700'))
  // axes
  p.push(cg203Line(40, OY, 720, OY, cg203C.blue, 2.8))
  p.push(cg203Head(720, OY, 1, 0, cg203C.blue))
  p.push(cg203Line(OX, 460, OX, 60, cg203C.blue, 2.8))
  p.push(cg203Head(OX, 56, 0, -1, cg203C.blue))
  p.push(cg203Txt(728, OY + 5, 'X', 12.5, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(316, 68, 'Y', 12.5, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4.5))
  p.push(cg203Txt(316, OY + 18, 'O', 12.5, cg203C.ink, 'end', '700'))
  // the four members
  p.push(cg203Line(40, 80, 420, 460, cg203C.green, 2.6)) // (1, 1): x + y + 2 = 0
  p.push(cg203Line(40, 156.7, 495, 460, cg203C.blue, 2.6)) // (2, 3): 2x + 3y + 5 = 0
  p.push(cg203Line(40, 367.5, 720, 197.5, cg203C.violet, 2.6)) // (−1, 4): −x + 4y + 3 = 0
  p.push(cg203Line(220, 460, 360, 40, cg203C.mid, 2.6)) // (3, −1): 3x − y + 2 = 0
  // dashed drops from H to the axes
  p.push(cg203Line(270, 310, 270, OY, cg203C.light, 1.6, '4 4'))
  p.push(cg203Line(270, 310, OX, 310, cg203C.light, 1.6, '4 4'))
  // the heart H(−1, −1)
  p.push(cg203Dot(270, 310, cg203C.amber, 6))
  p.push(cg203Circ(270, 310, 16, cg203C.amber, 2.2))
  p.push(cg203Halo(238, 342, 'H (−1, −1)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Halo(256, 242, '−1', 10.5, cg203C.sec, 'end'))
  p.push(cg203Halo(338, 306, '−1', 10.5, cg203C.sec, 'start'))
  // (a, b) badges on the members
  p.push(cg203Badge(100, 140, '(1,1)', cg203C.green))
  p.push(cg203Badge(390, 390, '(2,3)', cg203C.blue))
  p.push(cg203Badge(600, 228, '(−1,4)', cg203C.violet))
  p.push(cg203Badge(300, 220, '(3,−1)', cg203C.mid))
  // member labels
  p.push(cg203Halo(120, 95, 'x + y + 2 = 0', 11, cg203C.green, 'start'))
  p.push(cg203Halo(520, 415, '2x + 3y + 5 = 0', 11, cg203C.blue, 'start'))
  p.push(cg203Halo(640, 240, '−x + 4y + 3 = 0', 11, cg203C.violet, 'start'))
  p.push(cg203Halo(180, 300, '3x − y + 2 = 0', 11, cg203C.mid, 'end'))
  // footnotes
  p.push(cg203Txt(380, 448, 'a(x + 1) + b(y + 1) = 0 expands to ax + by + (a + b) = 0 — collect by a and by b: x + 1 = 0 AND y + 1 = 0 force H(−1, −1)', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'four members drawn: (1, 1) → x + y + 2 = 0; (2, 3) → 2x + 3y + 5 = 0; (−1, 4) → −x + 4y + 3 = 0; (3, −1) → 3x − y + 2 = 0', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'two free parameters (a, b), yet every member vanishes at ONE point — the fixed point is the family’s heart: Equation (2.14)', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the centroid identity: triangle A(1,1) B(4,2)      */
/* C(3,5), G(8/3, 8/3), and the sum-zero member 16x−31y+40 = 0 through */
/* G; signed values +25/+42/−67 balance to zero; O (160,400), u = 70   */
/* ------------------------------------------------------------------ */
const cg203F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 160, OY = 400, u = 70
  p.push(cg203Txt(380, 16, 'THE CENTROID IDENTITY — THE SIGNED SUM OVER A, B, C BALANCES AT THE LINE THROUGH G', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(146, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(146, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the triangle
  p.push(cg203Poly([[230, 330], [440, 260], [370, 50]], cg203C.panel, 0.55, cg203C.blue, 2.4))
  // the sum-zero member through G
  p.push(cg203Line(40, 371.6, 682.5, 40, cg203C.amber, 2.8))
  // vertices
  p.push(cg203Dot(230, 330, cg203C.ink, 5.5))
  p.push(cg203Halo(218, 348, 'A (1, 1)', 11.5, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(440, 260, cg203C.ink, 5.5))
  p.push(cg203Halo(454, 262, 'B (4, 2)', 11.5, cg203C.ink, 'start', '700'))
  p.push(cg203Dot(370, 50, cg203C.ink, 5.5))
  p.push(cg203Halo(370, 38, 'C (3, 5)', 11.5, cg203C.ink, 'middle', '700'))
  // the centroid
  p.push(cg203Dot(346.7, 213.3, cg203C.amber, 6))
  p.push(cg203Circ(346.7, 213.3, 11, cg203C.amber, 2))
  p.push(cg203Halo(380, 232, 'G (8/3, 8/3)', 12, cg203C.ink, 'start', '700'))
  // signed-value tags
  p.push(cg203Tag(150, 290, 'L(A) = +25', cg203C.green))
  p.push(cg203Tag(490, 300, 'L(B) = +42', cg203C.green))
  p.push(cg203Tag(330, 90, 'L(C) = −67', cg203C.red))
  p.push(cg203Halo(560, 130, '16x − 31y + 40 = 0 — through G', 11, cg203C.amber, 'start'))
  // footnotes
  p.push(cg203Txt(380, 448, 'the identity L(A) + L(B) + L(C) = 3·L(G) on this member: +25 + 42 + (−67) = 0 = 3·L(G) with L(G) = 0 — Equation (2.15)', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'the zero-sum reading: a line passes through G exactly when its signed census values at the vertices ADD TO ZERO — the algebraic balance', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'G = ((1+4+3)/3, (1+2+5)/3) = (8/3, 8/3) = (2.6666667, 2.6666667) — the mean of the vertices, the balance point of the census', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the farthest-member geometry: I(3/5, 8/5),         */
/* Q(4, 3), the segment IQ, and the member 85x+35y−107 = 0 ⊥ to IQ     */
/* at I; the max distance IS |IQ| = 13√2/5; O (140,350), u = 85        */
/* ------------------------------------------------------------------ */
const cg203F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 140, OY = 350, u = 85
  p.push(cg203Txt(380, 16, 'THE FARTHEST MEMBER — PERPENDICULAR TO IQ AT I, DISTANCE EXACTLY |IQ|', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(108, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(126, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // context: the λ=0 parent faint, the dashed λ→∞ limit
  p.push(cg203Line(40, 113.3, 560, 460, cg203C.light, 1.6))
  p.push(cg203Line(40, 365, 365, 40, cg203C.light, 1.6, '7 5'))
  // the farthest member
  p.push(cg203Line(119.4, 40, 292.3, 460, cg203C.violet, 3))
  // the segment IQ (the perpendicular IS the distance)
  p.push(cg203Arrow(191, 214, 480, 95, cg203C.amber, 2.6, '', true))
  // right angle at I between the member and IQ
  p.push(cg203RA(191, 214, 0.3808, 0.9246, 0.9246, -0.3808, 13, cg203C.red))
  // points
  p.push(cg203Dot(191, 214, cg203C.amber, 6))
  p.push(cg203Circ(191, 214, 11, cg203C.amber, 2))
  p.push(cg203Halo(158, 238, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(480, 95, cg203C.ink, 6))
  p.push(cg203Halo(494, 92, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  // distance label along IQ
  p.push(cg203Halo(350, 140, 'IQ = 13√2/5 = 3.6769553 — the farthest distance', 11.5, cg203C.amber, 'middle', '700'))
  p.push(cg203Halo(340, 415, '85x + 35y − 107 = 0 — the farthest member (λ = 37/24)', 11, cg203C.violet, 'start'))
  p.push(cg203Halo(90, 130, 'λ = 0 parent (faint)', 10.5, cg203C.sec, 'start'))
  // footnotes
  p.push(cg203Txt(380, 448, 'd(Q, member) = |IQ|·|sin θ| — maximized at θ = 90°: the member ⊥ to IQ at I; the perpendicular FROM Q lands AT I, so the max distance IS |IQ|', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'λ = 37/24 from −(2+λ)/(3−λ) = −17/7: member 85x + 35y − 107 = 0 with slope −17/7 — the exact negative reciprocal of IQ’s slope 7/17', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'check: |85·4 + 35·3 − 107|/√(85² + 35²) = 338/(5√338) = √338/5 = 13√2/5 = 3.6769553 = |IQ| — Equation (2.16) certified', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the λ-slider map: three snapshots of ONE member    */
/* (λ = −2 horizontal, λ = 0 parent, λ = 3 vertical) pivoting about I; */
/* O (230, 380), u = 90, true to scale                                 */
/* ------------------------------------------------------------------ */
const cg203F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 230, OY = 380, u = 90
  p.push(cg203Txt(380, 16, 'THE λ-SLIDER — ONE MEMBER SWEEPING ABOUT THE PIVOT I AS λ GROWS', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(216, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(216, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the faint intermediate member λ = 1
  p.push(cg203Line(153.3, 40, 433.3, 460, cg203C.light, 1.6, '7 5'))
  // the three snapshots
  p.push(cg203Line(40, 236, 720, 236, cg203C.green, 2.8)) // λ = −2
  p.push(cg203Line(40, 73.3, 620, 460, cg203C.blue, 2.8)) // λ = 0
  p.push(cg203Line(284, 40, 284, 460, cg203C.ink, 2.8)) // λ = 3
  // the sweep arcs at I (0° → 33.69° → 90°, screen clockwise)
  p.push(cg203Arc(284, 236, 80, 0, 33.69, cg203C.amber, 2.2))
  p.push(cg203Arc(284, 236, 120, 33.69, 90, cg203C.amber, 2.2))
  p.push(cg203Arrow(430, 250, 340, 300, cg203C.amber, 2))
  p.push(cg203Halo(446, 258, 'λ grows', 11, cg203C.amber, 'start', '700'))
  // the pivot
  p.push(cg203Dot(284, 236, cg203C.amber, 6))
  p.push(cg203Circ(284, 236, 11, cg203C.amber, 2))
  p.push(cg203Halo(246, 262, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  // snapshot labels
  p.push(cg203Halo(640, 222, 'λ = −2: y = 8/5 (horizontal)', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(540, 420, 'λ = 0: 2x + 3y − 6 = 0 (the parent)', 11, cg203C.blue, 'middle', '700'))
  p.push(cg203Halo(302, 80, 'λ = 3: x = 3/5 (vertical)', 11, cg203C.ink, 'start', '700'))
  p.push(cg203Halo(240, 120, 'λ = 1 (faint)', 10.5, cg203C.sec, 'end'))
  // footnotes
  p.push(cg203Halo(380, 448, 'one pencil, three snapshots: λ = −2 (horizontal y = 8/5), λ = 0 (the parent 2x + 3y − 6 = 0), λ = 3 (the vertical x = 3/5)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Halo(380, 464, 'as λ grows from −2 to 3 the member sweeps a quarter turn — horizontal → steepening → vertical — pivoting about I throughout', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'λ is ANY real: the pencil is not a parametrized ray — the sweep continues past both snapshots (λ = 1/2, 8, −11/2, 37/24 all live here)', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the intercept-sum family 1/a + 1/b = 1/2: five     */
/* members converging on the fixed point K(2, 2), badged with (a, b);  */
/* O (170, 400), u = 70, true to scale                                 */
/* ------------------------------------------------------------------ */
const cg203F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 170, OY = 400, u = 70
  p.push(cg203Txt(380, 16, 'THE INTERCEPT-SUM FAMILY — FIVE MEMBERS, ONE FIXED POINT K(2, 2)', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(156, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(156, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the five members
  p.push(cg203Line(200, 40, 410, 460, cg203C.green, 2.4)) // (3, 6): 2x + y = 6
  p.push(cg203Line(90, 40, 510, 460, cg203C.blue, 2.4)) // (4, 4): x + y = 4
  p.push(cg203Line(40, 125, 710, 460, cg203C.violet, 2.4)) // (6, 3): x + 2y = 6
  p.push(cg203Line(40, 206, 720, 342, cg203C.mid, 2.4)) // (12, 12/5): x + 5y = 12
  p.push(cg203Line(266, 40, 350, 460, cg203C.sec, 2.4)) // (12/5, 12): 5x + y = 12
  // dashed drops from K to the axes
  p.push(cg203Line(310, 260, 310, OY, cg203C.light, 1.6, '4 4'))
  p.push(cg203Line(310, 260, OX, 260, cg203C.light, 1.6, '4 4'))
  // the fixed point K(2, 2)
  p.push(cg203Dot(310, 260, cg203C.amber, 6))
  p.push(cg203Circ(310, 260, 14, cg203C.amber, 2.2))
  p.push(cg203Halo(342, 282, 'K (2, 2)', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Halo(298, 246, '2', 10.5, cg203C.sec, 'end'))
  p.push(cg203Halo(322, 256, '2', 10.5, cg203C.sec, 'start'))
  // (a, b) badges
  p.push(cg203Badge(240, 120, '(3,6)', cg203C.green))
  p.push(cg203Badge(150, 100, '(4,4)', cg203C.blue))
  p.push(cg203Badge(600, 405, '(6,3)', cg203C.violet))
  p.push(cg203Badge(660, 330, '(12,2.4)', cg203C.mid))
  p.push(cg203Badge(290, 160, '(2.4,12)', cg203C.sec))
  // member labels
  p.push(cg203Halo(238, 88, '2x + y = 6', 11, cg203C.green, 'end'))
  p.push(cg203Halo(128, 68, 'x + y = 4', 11, cg203C.blue, 'end'))
  p.push(cg203Halo(480, 372, 'x + 2y = 6', 11, cg203C.violet, 'middle'))
  p.push(cg203Halo(540, 298, 'x + 5y = 12', 11, cg203C.mid, 'middle'))
  p.push(cg203Halo(330, 92, '5x + y = 12', 11, cg203C.sec, 'start'))
  // footnotes
  p.push(cg203Txt(380, 448, '1/a + 1/b = 1/2 with intercepts (a, b): x/a + y/b = 1 → bx + ay = ab = 2(a + b) → b(x − 2) + a(y − 2) = 0 — every member passes K(2, 2)', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'five members: (3, 6) → 2x + y = 6; (4, 4) → x + y = 4; (6, 3) → x + 2y = 6; (12, 12/5) → x + 5y = 12; (12/5, 12) → 5x + y = 12', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'two parameters under ONE constraint = a one-parameter family — and its fixed point (2, 2) survives every (a, b) choice', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the near/far pair: the nearest member (through Q,  */
/* d = 0) and the farthest member (⊥ to IQ at I, d = |IQ| = 13√2/5);   */
/* O (150, 345), u = 100, true to scale                                */
/* ------------------------------------------------------------------ */
const cg203F7 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 345, u = 100
  p.push(cg203Txt(380, 16, 'THE NEAR/FAR PAIR — THE SWEEP FROM d = 0 TO d = |IQ| = 13√2/5', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(136, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(136, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the two extremal members
  p.push(cg203Line(40, 255, 562.1, 40, cg203C.green, 2.8)) // nearest: 7x − 17y + 23 = 0
  p.push(cg203Line(150.3, 40, 311.8, 432, cg203C.violet, 2.8)) // farthest: 85x + 35y − 107 = 0
  // the segment IQ
  p.push(cg203Arrow(210, 185, 550, 45, cg203C.amber, 2.6, '', true))
  // right angle at I
  p.push(cg203RA(210, 185, 0.3808, 0.9246, 0.9246, -0.3808, 13, cg203C.red))
  // points
  p.push(cg203Dot(210, 185, cg203C.amber, 6))
  p.push(cg203Circ(210, 185, 11, cg203C.amber, 2))
  p.push(cg203Halo(180, 210, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(550, 45, cg203C.ink, 6))
  p.push(cg203Halo(562, 52, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  // labels
  p.push(cg203Halo(390, 100, 'IQ = 13√2/5 = 3.6769553', 11.5, cg203C.amber, 'middle', '700'))
  p.push(cg203Halo(430, 150, '7x − 17y + 23 = 0 — the NEAREST (d = 0)', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(300, 430, '85x + 35y − 107 = 0 — the FARTHEST (d = 13√2/5)', 11, cg203C.violet, 'middle', '700'))
  // footnotes
  p.push(cg203Halo(380, 448, 'the sweep: every member sits at d = |IQ|·|sin θ| from Q — the distances fill exactly [0, 13√2/5] = [0, 3.6769553] — Equation (2.16)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Halo(380, 464, 'nearest member: λ = −L₁(Q)/L₂(Q) = −11/2 — it passes THROUGH Q (d = 0); farthest: λ = 37/24, ⊥ to IQ at I (d = |IQ|)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'the extremes are unique — one nearest, one farthest — and they are members of the SAME pencil through I', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the pencil census: three pinned members of ONE     */
/* pencil through I — the nearest (through Q), the farthest (⊥ IQ),    */
/* the sum-zero member (through G); O (150, 345), u = 100              */
/* ------------------------------------------------------------------ */
const cg203F8 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 150, OY = 345, u = 100
  p.push(cg203Txt(380, 16, 'THE PENCIL CENSUS — THREE DEMANDS, THREE λ VALUES, ONE COMMON POINT', 13, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(136, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(136, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the three pinned members
  p.push(cg203Line(40, 255, 562.1, 40, cg203C.green, 2.6)) // nearest λ = −11/2
  p.push(cg203Line(150.3, 40, 323.2, 460, cg203C.violet, 2.6)) // farthest λ = 37/24
  p.push(cg203Line(40, 272.7, 490.9, 40, cg203C.amber, 2.6)) // sum-zero λ = −22/3
  // the pivot and the two demand points
  p.push(cg203Dot(210, 185, cg203C.amber, 6))
  p.push(cg203Circ(210, 185, 11, cg203C.amber, 2))
  p.push(cg203Halo(180, 212, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(550, 45, cg203C.green, 6))
  p.push(cg203Halo(562, 52, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Dot(416.7, 78.3, cg203C.ink, 6))
  p.push(cg203Halo(404, 66, 'G (8/3, 8/3)', 12, cg203C.ink, 'end', '700'))
  // member labels
  p.push(cg203Halo(430, 150, 'nearest (λ = −11/2): through Q, d = 0', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(300, 430, 'farthest (λ = 37/24): ⊥ IQ at I, d = 13√2/5', 11, cg203C.violet, 'middle', '700'))
  p.push(cg203Halo(170, 240, 'sum-zero (λ = −22/3): through G, +25 + 42 − 67 = 0', 11, cg203C.amber, 'middle', '700'))
  // footnotes
  p.push(cg203Txt(380, 448, 'the pencil census — three pinned properties, three members, ONE common point I(3/5, 8/5): every demand is one equation in λ', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'nearest member λ = −11/2 (through Q); farthest member λ = 37/24 (⊥ to IQ at I); sum-zero member λ = −22/3 (through G — the centroid identity)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'the λ-solver for a point demand: λ = −L₁(P)/L₂(P) — Equation (2.17); slope and distance demands convert the same way', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, title, desc, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — for Exercise L5.1: the farthest member from    */
/* Q(4,3) end-to-end; O (200, 360), u = 75, true to scale              */
/* ------------------------------------------------------------------ */
const cg203S1 = (): string => {
  const p: string[] = []
  const OX = 200, OY = 360, u = 75
  p.push(cg203Txt(380, 16, 'SOLVED — THE FARTHEST MEMBER: λ = 37/24, 85x + 35y − 107 = 0, d = 13√2/5 (u = 75 px)', 12.5, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(186, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(186, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // context
  p.push(cg203Line(40, 103.3, 575, 460, cg203C.light, 1.6))
  // the farthest member
  p.push(cg203Line(162.6, 40, 335.6, 460, cg203C.violet, 3))
  // the segment IQ
  p.push(cg203Arrow(245, 240, 500, 135, cg203C.amber, 2.6, '', true))
  p.push(cg203RA(245, 240, 0.3808, 0.9246, 0.9246, -0.3808, 12, cg203C.red))
  // points
  p.push(cg203Dot(245, 240, cg203C.amber, 6))
  p.push(cg203Circ(245, 240, 11, cg203C.amber, 2))
  p.push(cg203Halo(212, 262, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(500, 135, cg203C.ink, 6))
  p.push(cg203Halo(512, 132, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Halo(390, 168, 'IQ = √338/5 = 13√2/5 = 3.6769553', 11.5, cg203C.amber, 'middle', '700'))
  p.push(cg203Halo(360, 430, '(λ = 37/24): 85x + 35y − 107 = 0, slope −17/7', 11, cg203C.violet, 'middle', '700'))
  // footnotes
  p.push(cg203Halo(380, 448, 'λ from −(2+λ)/(3−λ) = −17/7 → 24λ = 37 → λ = 37/24; member (85/24)x + (35/24)y − (107/24) = 0, i.e. 85x + 35y − 107 = 0', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Halo(380, 464, 'distance: |85·4 + 35·3 − 107|/√(85² + 35²) = 338/(5√338) = √338/5 = 13√2/5 = 3.6769553 — |IQ| = √((17/5)² + (7/5)²) exactly', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'why equal: the farthest member is ⊥ to IQ at I, so the perpendicular from Q travels the WHOLE segment IQ — no longer route exists', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, 'The farthest-member construction solved on the figure', 'Quiet axes, the faint parent, the violet farthest member through I perpendicular to the amber segment IQ, the right angle marked at I, the distance priced at 13 root 2 over 5, and three notes carrying the lambda computation, the distance arithmetic and the equality argument.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — for Exercise L5.3: BOTH members at unit        */
/* distance from O, tangent to the unit circle; O (190, 330), u = 120  */
/* ------------------------------------------------------------------ */
const cg203S2 = (): string => {
  const p: string[] = []
  const OX = 190, OY = 330, u = 120
  p.push(cg203Txt(380, 16, 'SOLVED — TWO MEMBERS AT UNIT DISTANCE FROM O: λ = −5 ± 4√3 (u = 120 px)', 12.5, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(176, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(176, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // the unit circle — the distance dial
  p.push(cg203Circ(OX, OY, 120, cg203C.violet, 2.4, ''))
  // the two members
  p.push(cg203Line(235.3, 40, 349.9, 460, cg203C.green, 2.8)) // λ = −5 + 4√3
  p.push(cg203Line(40, 285.7, 409.5, 40, cg203C.blue, 2.8)) // λ = −5 − 4√3
  // radius segments to the tangent points
  p.push(cg203Line(OX, OY, 305.8, 298.4, cg203C.light, 1.8, '5 4'))
  p.push(cg203Line(OX, OY, 123.5, 230.1, cg203C.light, 1.8, '5 4'))
  p.push(cg203RA(305.8, 298.4, 0.966, 0.258, 0.258, -0.966, 11, cg203C.red))
  p.push(cg203RA(123.5, 230.1, -0.554, 0.833, 0.833, 0.554, 11, cg203C.red))
  // points
  p.push(cg203Dot(262, 138, cg203C.amber, 6))
  p.push(cg203Circ(262, 138, 11, cg203C.amber, 2))
  p.push(cg203Halo(232, 130, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(305.8, 298.4, cg203C.green, 5))
  p.push(cg203Halo(318, 306, 'T₁', 11, cg203C.green, 'start', '700'))
  p.push(cg203Dot(123.5, 230.1, cg203C.blue, 5))
  p.push(cg203Halo(110, 222, 'T₂', 11, cg203C.blue, 'end', '700'))
  // labels
  p.push(cg203Halo(258, 66, 'λ = −5 + 4√3 = 1.9282032', 11, cg203C.green, 'start', '700'))
  p.push(cg203Halo(96, 268, 'λ = −5 − 4√3 = −11.9282032', 11, cg203C.blue, 'start', '700'))
  p.push(cg203Halo(252, 326, 'r = 1 — the unit circle is the d = 1 dial', 11, cg203C.violet, 'middle', '700'))
  // footnotes
  p.push(cg203Halo(380, 448, 'demand: d(O, member) = 1 → |λ−6|/√((2+λ)² + (3−λ)²) = 1 → (λ−6)² = (2+λ)² + (3−λ)² → λ² + 10λ − 23 = 0 → λ = −5 ± 4√3', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Halo(380, 464, 'both members pass I (all members do) and both sit at distance EXACTLY 1 from O — each tangent to the unit circle, radius ⊥ member at T₁, T₂', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'the surd identity: (11 ∓ 4√3)² = 169 ∓ 88√3 = (−3 ± 4√3)² + (8 ∓ 4√3)² — numerator squared EQUALS the coefficient square, so d = 1', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, 'The two unit-distance members tangent to the unit circle', 'Quiet axes, the violet unit circle centred at the origin, two lines through I tangent to it at T1 and T2 with right angles marked, dashed radius segments, and notes carrying the lambda quadratic, the tangency reading and the surd identity.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — for Exercise L6.1: the distance sweep, six     */
/* faint members + the two extremes; O (150, 345), u = 100             */
/* ------------------------------------------------------------------ */
const cg203S3 = (): string => {
  const p: string[] = []
  const OX = 150, OY = 345, u = 100
  p.push(cg203Txt(380, 16, 'SOLVED — THE SWEEP FILLS [0, 13√2/5] EXACTLY: SIX FAINT MEMBERS + THE TWO EXTREMES', 12.5, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(136, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(136, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // six faint members λ = −3..2
  p.push(cg203Line(40, 213.3, 720, 100, cg203C.light, 1.4))
  p.push(cg203Line(40, 185, 720, 185, cg203C.light, 1.4))
  p.push(cg203Line(40, 142.5, 720, 312.5, cg203C.light, 1.4))
  p.push(cg203Line(40, 71.7, 622.5, 460, cg203C.light, 1.4))
  p.push(cg203Line(113.3, 40, 393.3, 460, cg203C.light, 1.4))
  p.push(cg203Line(173.8, 40, 278.8, 460, cg203C.light, 1.4))
  // the extremes
  p.push(cg203Line(40, 255, 562.1, 40, cg203C.green, 2.8))
  p.push(cg203Line(150.3, 40, 323.2, 460, cg203C.violet, 2.8))
  // the segment IQ
  p.push(cg203Arrow(210, 185, 550, 45, cg203C.amber, 2.6, '', true))
  // points
  p.push(cg203Dot(210, 185, cg203C.amber, 6))
  p.push(cg203Circ(210, 185, 11, cg203C.amber, 2))
  p.push(cg203Halo(180, 212, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(550, 45, cg203C.ink, 6))
  p.push(cg203Halo(562, 52, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  // labels
  p.push(cg203Halo(660, 124, 'λ = −3', 10.5, cg203C.sec, 'middle'))
  p.push(cg203Halo(660, 176, 'λ = −2', 10.5, cg203C.sec, 'middle'))
  p.push(cg203Halo(200, 76, 'λ = 2', 10.5, cg203C.sec, 'start'))
  p.push(cg203Halo(390, 100, 'IQ = 13√2/5 — the sweep’s ceiling', 11.5, cg203C.amber, 'middle', '700'))
  p.push(cg203Halo(420, 140, 'λ = −11/2: d = 0 (the floor)', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(330, 430, 'λ = 37/24: d = 13√2/5 (the ceiling)', 11, cg203C.violet, 'middle', '700'))
  // footnotes
  p.push(cg203Txt(380, 448, 'for any member M(λ), d(Q, M(λ)) = |IQ|·|sin θ(λ)| where θ(λ) is the angle at I between IQ and the member — sin θ sweeps [0, 1] as the member turns', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'd = 0 exactly when the member contains Q (θ = 0: λ = −11/2); d = |IQ| exactly when the member is ⊥ to IQ (θ = 90°: λ = 37/24) — both UNIQUE', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'every intermediate distance is attained TWICE (two symmetric members about IQ) — the interval [0, 13√2/5] is filled exactly, never exceeded', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, 'The distance sweep from d = 0 to d = 13 root 2 over 5', 'Quiet axes, six faint pencil members fanning through I, the green nearest member through Q and the violet farthest member perpendicular to the amber segment IQ, and notes carrying the sine-sweep argument and the uniqueness of both extremes.', p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — for Exercise L4.3: the member through Q        */
/* (λ = −11/2), the nearest member; O (170, 360), u = 95               */
/* ------------------------------------------------------------------ */
const cg203S4 = (): string => {
  const p: string[] = []
  const OX = 170, OY = 360, u = 95
  p.push(cg203Txt(380, 16, 'SOLVED — THE MEMBER THROUGH Q: λ = −11/2, 7x − 17y + 23 = 0, d = 0 (u = 95 px)', 12.5, cg203C.ink, 'middle', '700'))
  // axes (quiet)
  p.push(cg203Line(40, OY, 720, OY, cg203C.sec, 2))
  p.push(cg203Line(OX, 460, OX, 40, cg203C.sec, 2))
  p.push(cg203Txt(728, OY + 5, 'X', 12, cg203C.ink, 'start', '700'))
  p.push(cg203Txt(156, 52, 'Y', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(OX, OY, cg203C.ink, 4))
  p.push(cg203Txt(156, OY + 18, 'O', 12, cg203C.ink, 'end', '700'))
  // context + the member
  p.push(cg203Line(40, 83.3, 605, 460, cg203C.light, 1.6))
  p.push(cg203Line(40, 285, 635, 40, cg203C.green, 2.8))
  // the segment IQ
  p.push(cg203Arrow(227, 208, 550, 75, cg203C.amber, 2.4, '', true))
  // points
  p.push(cg203Dot(227, 208, cg203C.amber, 6))
  p.push(cg203Circ(227, 208, 11, cg203C.amber, 2))
  p.push(cg203Halo(196, 232, 'I (3/5, 8/5)', 12, cg203C.ink, 'end', '700'))
  p.push(cg203Dot(550, 75, cg203C.ink, 6))
  p.push(cg203Halo(562, 80, 'Q (4, 3)', 12, cg203C.ink, 'start', '700'))
  // labels
  p.push(cg203Halo(330, 112, '7x − 17y + 23 = 0 (λ = −11/2) passes Q', 11, cg203C.green, 'middle', '700'))
  p.push(cg203Halo(400, 168, 'λ = −L₁(Q)/L₂(Q) = −11/2', 11, cg203C.amber, 'middle', '700'))
  p.push(cg203Tag(550, 112, 'd(Q, M) = 0 — Q is ON the member', cg203C.green, 11))
  // footnotes
  p.push(cg203Txt(380, 448, 'the point demand: F(Q) = (2·4 + 3·3 − 6) + λ(4 − 3 + 1) = 11 + 2λ = 0 → λ = −11/2 — Equation (2.17) at work', 10.5, cg203C.ink, 'middle'))
  p.push(cg203Halo(380, 464, 'member: (2 − 11/2)x + (3 + 11/2)y + (−11/2 − 6) = 0 → −7x/2 + 17y/2 − 23/2 = 0 → 7x − 17y + 23 = 0 (multiplied by −2)', 10.5, cg203C.ink, 'middle', '600'))
  p.push(cg203Txt(380, 480, 'verify: 7·4 − 17·3 + 23 = 28 − 51 + 23 = 0 — Q lies ON the member; the pencil’s distance sweep therefore bottoms at 0', 10.5, cg203C.ink, 'middle'))
  return cg203Svg(760, 505, 'The member through Q solved on the figure', 'Quiet axes, the faint parent, the green member through I and Q with the lambda computation tagged, the amber segment IQ, and notes carrying the point-demand equation, the coefficient arithmetic and the on-line verification.', p)
}

export const lessonCg203: Lesson = {
  id: 'cg-the-family-of-lines',
  number: '2.3',
  title: 'The Family of Lines',
  concepts: ['family of lines through an intersection', 'the L₁ + λL₂ pencil', 'fixed point of a family', 'the centroid property', 'farthest member of a pencil', 'linear combination of lines'],
  objectives: [
    'Construct the pencil L₁ + λL₂ = 0 of all lines through the intersection of two given lines, prove the every-member-passes-I certificate by substitution, and operate the λ = 0 and λ → ∞ readings that recover the two parents honestly.',
    'Extract the fixed point of any one- or two-parameter line family by collecting the equation by its parameters and solving the forced system, and verify the extraction on the a(x+1) + b(y+1) family at (−1, −1) and the intercept-sum family at (2, 2).',
    'Prove the centroid identity L(A) + L(B) + L(C) = 3·L(G) for an arbitrary line and an arbitrary triangle, and operate its zero-sum reading: the lines through G are exactly the lines whose signed-value sum over the vertices vanishes.',
    'Derive the sweep principle d(Q, member) = |IQ|·|sin θ| for a pencil through I, conclude the distance interval [0, |IQ|], and identify the nearest member (through Q) and the farthest member (perpendicular to IQ at I) with their pinned λ values.',
    'Run the λ-solver as the workhorse: convert a pinned slope, point, perpendicularity or distance demand into one equation in λ, solve it, and verify each returned member against both its demand and its pencil membership.',
    'Read the family census honestly: λ is any real (the pencil is not a parametrized ray), the vertical and horizontal members arrive at interior λ values, and the two parents are recovered at λ = 0 and as the λ → ∞ limit — never silently.',
  ],
  prerequisites: ['cg-angles-distances-and-concurrency'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the handoff from the machines                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From One Line to a Whole Family' },
    {
      kind: 'para',
      text: 'Lesson 2.2 ended with a pointed hint: at a concurrency point, the third line’s census value behaved like a linear combination of the other two — and the promise was made that lesson 2.3 would generalize that remark to whole families. The promise is kept here. Lesson 2.1 dressed one line in six forms; lesson 2.2 taught the questions a fixed line can be asked — angles, distances, feet, images, sides, concurrency. This lesson lets the line MOVE. Hold two lines fixed — call them the parents $L_1: \\; 2x + 3y - 6 = 0$ and $L_2: \\; x - y + 1 = 0$, meeting at $I = (3/5,\\; 8/5) = (0.6,\\; 1.6)$ — and then form the combination $L_1 + \\lambda L_2$ with λ a free real parameter. Every value of λ produces a new line, and every one of those lines passes through I. The whole collection is a pencil of lines: a fan of straight members pivoting about one shared point, one member per real number.',
    },
    {
      kind: 'para',
      text: 'Four machines run the lesson. First, the pencil construction itself: the family $L_1 + \\lambda L_2 = 0$ — Equation (2.13) — derived and certified by substitution, with the λ = 0 and λ → ∞ honesty clauses that recover the two parents. Second, the fixed-point extraction: given ANY family written with its parameters collected, the point every member shares is forced out by solving the parameter-weighted system — Equation (2.14) — run on the pencil’s own heart I, on the two-parameter heart family at (−1, −1), and on the intercept-sum family at (2, 2). Third, the centroid identity: for any triangle and any line, the signed census values at the vertices add to three times the value at the centroid — Equation (2.15) — which hands back the lines through G as exactly the balanced lines. Fourth, the sweep principle: the distance from a fixed point Q to the members of a pencil is $|IQ|\\,|\\sin\\theta|$ — Equation (2.16) — so the distances fill exactly $[0,\\; |IQ|]$, the nearest member passes through Q, and the farthest member sits perpendicular to IQ at I. Every number below was computed by the chapter’s pin engine before this prose existed — the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. (i) the pencil through an intersection                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Pencil Through an Intersection' },
    {
      kind: 'para',
      text: 'Take two non-parallel lines $L_1: \\; a_1x + b_1y + c_1 = 0$ and $L_2: \\; a_2x + b_2y + c_2 = 0$ meeting at I. The family of lines passing through the intersection of L₁ and L₂ is said to be the collection of every line that vanishes at I — and the astonishing economy of coordinates is that this infinite collection is captured by ONE expression with ONE parameter: $L_1 + \\lambda L_2 = 0$, the left sides added with real weight λ. Formally: if L₁ and L₂ are non-parallel lines, the equation $(a_1x + b_1y + c_1) + \\lambda(a_2x + b_2y + c_2) = 0$ is said to define the pencil (family) of lines through their intersection, λ ranging over ALL real values — Equation (2.13). For each fixed λ the expression is a genuine line equation (the coefficient pair (a₁ + λa₂, b₁ + λb₂) cannot vanish identically when the parents are non-parallel), and as λ slides the line pivots about I — Figure F1 draws six members of our pinned pencil through I(3/5, 8/5), each badged with its λ.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The pencil of lines through an intersection',
      text: 'If two non-parallel lines $L_1: \\; a_1x + b_1y + c_1 = 0$ and $L_2: \\; a_2x + b_2y + c_2 = 0$ meet at I, the family of lines through their intersection is said to be the set of all lines $(a_1x + b_1y + c_1) + \\lambda(a_2x + b_2y + c_2) = 0$ as λ runs over the reals — Equation (2.13). Thus, every member vanishes at I, and conversely every line through I is a member for exactly one λ: the pencil and the set of lines through I are the same object, parameterized once and for all by λ.',
    },
    {
      kind: 'equation',
      latex: '(a_1x + b_1y + c_1) + \\lambda\\,(a_2x + b_2y + c_2) = 0 \\tag{2.13}',
      note: 'The pencil machine: one parameter λ buys every line through the parents’ crossing. Witness: (2x + 3y − 6) + λ(x − y + 1) = 0 expands to (2+λ)x + (3−λ)y + (λ−6) = 0, and every member passes I = (3/5, 8/5) = (0.6, 1.6) — substitute and both parents vanish at once.',
    },
    {
      kind: 'derivation',
      title: 'Why every member passes I — the substitution certificate',
      statement: 'Claim: for every real λ, the line $(a_1x + b_1y + c_1) + \\lambda(a_2x + b_2y + c_2) = 0$ passes through the intersection I of the two parents; and every line through I arises this way.',
      steps: [
        {
          label: 'The parents vanish at I',
          formula: 'L_1(I) = 0, \\qquad L_2(I) = 0',
          explanation: 'I is the intersection: by definition both parent equations read zero there. This is the entire certificate — everything else is bookkeeping.',
        },
        {
          label: 'Substitute into the member',
          formula: 'L_1(I) + \\lambda\\, L_2(I) = 0 + \\lambda \\cdot 0 = 0',
          explanation: 'The member’s census value at I is the sum of the parents’ census values with weights 1 and λ. Both vanish, so the sum vanishes for EVERY λ — no exception, no edge case, no division anywhere in the argument.',
        },
        {
          label: 'Conversely, any line through I is a member',
          formula: 'M: \\; \\alpha x + \\beta y + \\gamma = 0, \\; M(I) = 0 \\;\\Longrightarrow\\; M = \\alpha L_1 + \\lambda L_2 \\text{ after scaling}',
          explanation: 'The parents’ coefficient vectors (a₁, b₁) and (a₂, b₂) are not proportional (the lines are non-parallel), so they span the plane of coefficient pairs: (α, γ-scaled) can be written as α₁(a₁, b₁) + α₂(a₂, b₂). The constants then combine too because the values at I force γ = α₁c₁ + α₂c₂. So M is a combination α₁L₁ + α₂L₂ — divide by α₁ (if α₁ = 0, M IS L₂, the limit case below) and read λ = α₂/α₁.',
        },
        {
          label: 'One parameter, one pencil',
          formula: '\\#\\{\\text{lines through } I\\} = \\#\\{\\lambda \\in \\mathbb{R}\\}',
          explanation: 'The correspondence λ ↔ member is one-to-one up to scaling: λ and the line it builds are locked together because two members with the same λ are identical. This is why the pencil is the natural parameterization of the intersection — not a list, not a locus, a single formula.',
        },
      ],
      result: 'Equation (2.13) stands: the pencil L₁ + λL₂ = 0 is exactly the set of lines through I, certified by substitution (no member can miss I) and by dimension (no line through I can escape the pencil). The pinned witness carries both halves: every member of (2x + 3y − 6) + λ(x − y + 1) = 0 passes I = (3/5, 8/5), and the member through any pinned point P is found by solving one linear equation in λ.',
    },
    {
      kind: 'para',
      text: 'Two honesty clauses before the figures, because both are exam-grade traps. First, the λ = 0 reading: λ = 0 gives $L_1 = 0$ itself — the first parent IS a member, the zeroth one. Second, the λ → ∞ reading: the second parent $L_2 = 0$ is NOT a member for any finite λ — dividing the member equation by λ gives $L_1/\\lambda + L_2 = 0$, and as λ grows without bound the first term fades to zero, leaving exactly $L_2 = 0$. So L₂ is the LIMIT of the pencil, not a member — the honest bookkeeping that a careless writer blurs and the exam punishes. Figure F1 draws the second parent dashed precisely because of this clause: it frames the fan without belonging to it.',
    },
    {
      kind: 'figure',
      caption: 'The pencil fan, true to scale at 90 pixels per unit: six members of F(λ) = (2x + 3y − 6) + λ(x − y + 1) = 0 through the amber pivot I(3/5, 8/5) = (0.6, 1.6), each badged with its λ — the horizontal y = 8/5 at λ = −2, x + 4y − 7 = 0 at λ = −1, the parent 2x + 3y − 6 = 0 at λ = 0, 3x + 2y − 5 = 0 at λ = 1, 4x + y − 4 = 0 at λ = 2, and the vertical x = 3/5 at λ = 3. The dashed line x − y + 1 = 0 is the second parent — the λ → ∞ limit, drawn as a frame but not a member. Substituting I into any member kills both parents at once: 2(0.6) + 3(1.6) − 6 = 0 and 0.6 − 1.6 + 1 = 0.',
      svg: cg203F1(
        'The pencil fan: six members through I(3/5, 8/5) badged with their lambda values, with the second parent dashed as the lambda-to-infinity limit',
        'Blue axes with six lines fanning through one ringed amber point: a horizontal line, three lines of increasing steepness including the blue parent, a steep violet line and a vertical line, each carrying a white badge with its lambda value from minus two to three. A dashed grey line marks the second parent as the limit, and notes below carry the pencil formula, the slope census and the limit honesty.',
      ),
    },
    {
      kind: 'para',
      text: 'The slope census makes the sweep quantitative. Expanding the member, $(2+\\lambda)x + (3-\\lambda)y + (\\lambda - 6) = 0$, its slope is $m(\\lambda) = -\\dfrac{2+\\lambda}{3-\\lambda}$ — Equation (2.13) read through 2.1’s slope machine. At λ = −2 the numerator vanishes: slope 0, the horizontal member y = 8/5. At λ = 3 the denominator vanishes: slope infinite, the vertical member x = 3/5. Between them the slope runs through −2/3 (λ = 0), −3/2 (λ = 1), −4 (λ = 2) — a continuous quarter-turn from horizontal to vertical, pivoting about I the whole way. Note what the census already settles: the pencil contains exactly one horizontal and exactly one vertical member (the slope equation has at most one solution for each demand), and it contains NO member of slope +1 — setting $-(2+\\lambda)/(3-\\lambda) = 1$ gives −2 − λ = 3 − λ, the contradiction −2 = 3. The pencil is a quarter-turn, not a full circle; its members’ slopes live in the projective line minus the single forbidden value +1, which belongs to the λ → ∞ limit direction and is unreachable by any finite weight. A full circle of directions needs two pencils — a fact the pair-of-lines chapter will exploit.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the substitution certificate run on four members',
      steps: [
        'Member λ = 0: 2x + 3y − 6 = 0 at I(3/5, 8/5): 2(3/5) + 3(8/5) − 6 = (6 + 24)/5 − 6 = 30/5 − 6 = 0 — the parent, certified.',
        'Member λ = 2: 4x + y − 4 = 0 at I: 4(3/5) + 8/5 − 4 = (12 + 8)/5 − 4 = 20/5 − 4 = 0 — certified.',
        'Member λ = 3: x = 3/5 — the vertical member’s equation IS the x-coordinate of I; it passes I by construction, the cleanest certificate of the set.',
        'Member λ = −2: y = 8/5 — likewise the horizontal member’s equation IS the y-coordinate of I.',
        'The dashed limit: x − y + 1 = 0 at I: 3/5 − 8/5 + 1 = (3 − 8 + 5)/5 = 0 — the second parent vanishes at I too, but it is the λ → ∞ limit, not a member: divide the member equation by λ and watch the L₁ term die.',
      ],
      answer: 'All four pinned members and the dashed limit vanish at I(3/5, 8/5) — the substitution certificate, run on the fan of Figure F1.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — recovering the parents honestly: λ = 0 and the divide-by-λ trick',
      steps: [
        'The first parent costs nothing: set λ = 0 in (2x + 3y − 6) + λ(x − y + 1) = 0 and read 2x + 3y − 6 = 0 — L₁ is a full member, the zeroth one.',
        'The second parent resists: no finite λ kills the L₁ term inside L₁ + λL₂ — setting the member equal to L₂ would need L₁ to vanish identically, which it does not.',
        'The honest move: divide by λ — (2x + 3y − 6)/λ + (x − y + 1) = 0 — and let λ grow: the first term shrinks to 0, leaving x − y + 1 = 0.',
        'So L₂ is the λ → ∞ LIMIT of the pencil — approached, never reached: the fan pivots toward L₂ forever without ever landing on it for finite weight.',
        'The exam-grade bookkeeping: when a solution “takes λ = ∞”, it is quoting this limit — write the divide-by-λ step explicitly, because the justification is one line and its absence is a visible gap.',
      ],
      answer: 'λ = 0 returns L₁ as a member; L₂ is recovered only as the λ → ∞ limit after dividing by λ — the two parents sit asymmetrically in the pencil, and the asymmetry is real.',
    },

    /* -------------------------------------------------------------- */
    /* 2. (ii) the fixed point of a family                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Fixed Point of a Family' },
    {
      kind: 'para',
      text: 'The pencil’s members share I because the pencil was BUILT from two lines that share I — but the deeper question runs the other way. Given any family of lines written with parameters — one λ, or two free coefficients a and b — is there a point every member passes through, without the family having been designed around it? Such a point, when it exists, is the fixed point of the family, and coordinates extract it with one sweep of bookkeeping: write the family so its parameters appear LINEARLY, collect the equation by each parameter, and demand that the member vanish for ALL parameter values at once. The only way the sum can vanish for every choice of the free weights is for each weight’s bracket to vanish separately — and that forced system names the fixed point. Formally: a point H is said to be a fixed point of a family of lines if every member of the family passes through H; for a family $A(x, y) + \\lambda\\,B(x, y) = 0$ with parameter λ, H is a fixed point exactly when $A(H) = 0$ AND $B(H) = 0$ — Equation (2.14).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Fixed point and the collect-by-parameter extraction',
      text: 'A point H is said to be a fixed point of a family of lines if H lies on EVERY member. For a family written $A(x, y) + \\lambda\\,B(x, y) = 0$ (or, with two free parameters, $a\\,P(x, y) + b\\,Q(x, y) + R(x, y)$ rearranged as $a\\,P_1(x, y) + b\\,Q_1(x, y)$), the fixed points are exactly the solutions of the forced system $A(x, y) = 0, \\; B(x, y) = 0$ — Equation (2.14). Thus, the extraction is: collect by parameter, set each parameter’s coefficient to zero, solve the resulting system — no member list, no plotting, pure algebra.',
    },
    {
      kind: 'equation',
      latex: 'A(x, y) + \\lambda\\,B(x, y) = 0 \\;\\; \\text{for all } \\lambda \\;\\Longleftrightarrow\\; A(x, y) = 0 \\;\\text{ and }\\; B(x, y) = 0 \\tag{2.14}',
      note: 'The fixed-point extraction: vanishing for all λ forces both brackets to zero, because λ is free — a sum a + λb that vanishes for every λ must have a = 0 and b = 0 (take λ = 0, then any other λ). Witness: the pinned pencil (2+λ)x + (3−λ)y + (λ−6) = 0 collects as λ(x − y + 1) + (2x + 3y − 6), forcing x − y + 1 = 0 AND 2x + 3y − 6 = 0 — whose solution is I(3/5, 8/5).',
    },
    {
      kind: 'derivation',
      title: 'The extraction, derived at the two-parameter family',
      statement: 'Claim: the family $ax + by + (a + b) = 0$ — a and b free, not both zero — has the fixed point (−1, −1), and it is the unique one.',
      steps: [
        {
          label: 'Expand and collect by parameter',
          formula: 'ax + by + (a + b) = a(x + 1) + b(y + 1) = 0',
          explanation: 'The constant (a + b) splits: one a into the x-bracket, one b into the y-bracket. The family is now visibly a weighted sum — a times (x + 1) plus b times (y + 1) — with the weights a and b free.',
        },
        {
          label: 'Demand vanishing for ALL (a, b)',
          formula: 'a(x + 1) + b(y + 1) = 0 \\;\\; \\forall\\,(a, b) \\;\\Longrightarrow\\; x + 1 = 0, \\;\\; y + 1 = 0',
          explanation: 'Two free weights, so two independent demands: take (a, b) = (1, 0) to force x + 1 = 0; take (0, 1) to force y + 1 = 0. Every other pair (a, b) is then a weighted sum of these two tests, so the two conditions are exactly sufficient.',
        },
        {
          label: 'Solve the forced system',
          formula: 'x = -1, \\qquad y = -1 \\;\\Longrightarrow\\; H = (-1, -1)',
          explanation: 'The unique candidate. The family was never designed around H — it emerged from the arithmetic — which is precisely why the extraction feels like discovery rather than construction.',
        },
        {
          label: 'Verify on spot members',
          formula: '(1, 1): \\; x + y + 2 = 0 \\text{ at } (-1, -1): \\; -1 - 1 + 2 = 0; \\qquad (2, 3): \\; 2x + 3y + 5 = 0: \\; -2 - 3 + 5 = 0',
          explanation: 'Two members, two substitutions, both exact. The verification is cheap and non-negotiable: an extraction that cannot survive its own spot checks was an arithmetic slip, not a theorem.',
        },
      ],
      result: 'The family ax + by + (a + b) = 0 has the unique fixed point (−1, −1): two free parameters bought a whole two-parameter fan of lines — members x + y + 2 = 0, 2x + 3y + 5 = 0, −x + 4y + 3 = 0, 3x − y + 2 = 0 and infinitely many more — and every one of them passes through one heart, Figure F2 drawing four of them badged with their (a, b) pairs.',
    },
    {
      kind: 'figure',
      caption: 'The fixed-point extraction, true to scale at 60 pixels per unit: four members of the family a(x + 1) + b(y + 1) = 0 through the amber heart H(−1, −1), badged with their (a, b) — (1, 1) gives x + y + 2 = 0, (2, 3) gives 2x + 3y + 5 = 0, (−1, 4) gives −x + 4y + 3 = 0, (3, −1) gives 3x − y + 2 = 0. Two free parameters, infinitely many members, ONE shared point: collecting by a and by b forces x + 1 = 0 and y + 1 = 0 simultaneously, and the forced system hands over H(−1, −1) — every substitution checks: −1 − 1 + 2 = 0, −2 − 3 + 5 = 0, 1 − 4 + 3 = 0, −3 + 1 + 2 = 0.',
      svg: cg203F2(
        'The fixed-point family: four lines through the heart H(−1, −1), badged with their (a, b) parameter pairs',
        'Blue axes with four lines of different steepness all passing through one ringed amber point left of centre, each badged with its parameter pair, dashed drops reading minus one on both axes, and notes below carrying the collection step, the four member equations and the forced-system extraction.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — two extractions side by side: the pencil’s I and the heart family’s (−1, −1)',
      steps: [
        'Extraction one, the pencil itself: collect (2+λ)x + (3−λ)y + (λ−6) = 0 by λ — λ(x − y + 1) + (2x + 3y − 6) = 0.',
        'Force both brackets: x − y + 1 = 0 and 2x + 3y − 6 = 0. Solve: from the first, y = x + 1; substitute: 2x + 3x + 3 = 6, so x = 3/5 and y = 8/5 — the fixed point is I itself, as the construction promised.',
        'Extraction two, the heart family: a(x + 1) + b(y + 1) = 0 forces x + 1 = 0, y + 1 = 0 — the fixed point (−1, −1), computed above.',
        'Spot-check the heart family twice more: (−1, 4) gives −x + 4y + 3 = 0, which reads 1 − 4 + 3 = 0 at (−1, −1); (3, −1) gives 3x − y + 2 = 0, which reads −3 + 1 + 2 = 0.',
        'The contrast worth keeping: the pencil’s fixed point was VISIBLE in its construction (two parents meeting at I), while the heart family’s fixed point was HIDDEN inside the form ax + by + (a + b) = 0 until the collect-by-parameter sweep exposed it — the method works identically on both.',
      ],
      answer: 'The pencil’s fixed point is I(3/5, 8/5); the family ax + by + (a + b) = 0 has fixed point (−1, −1) — both by the same two-step extraction, collect and force.',
    },
    {
      kind: 'para',
      text: 'The method’s reach shows best on a family that looks nothing like a pencil. Take the lines that cut the axes at intercepts a and b satisfying $\\dfrac{1}{a} + \\dfrac{1}{b} = \\dfrac{1}{2}$ — a constraint on the intercepts, no pencil in sight. The member equation is the intercept form of 2.1: $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$, i.e. $bx + ay = ab$. The constraint multiplies through by ab into $a + b = \\dfrac{ab}{2}$, so $ab = 2(a + b)$ — and the member equation becomes $bx + ay = 2a + 2b$, which rearranges as $b(x - 2) + a(y - 2) = 0$. Collect by the free weights: b times (x − 2) plus a times (y − 2) — vanishing for ALL (a, b) forces x = 2 and y = 2. Every line whose intercepts satisfy the constraint passes through K(2, 2): Figure F6 draws five members — 2x + y = 6 from (a, b) = (3, 6), x + y = 4 from (4, 4), x + 2y = 6 from (6, 3), x + 5y = 12 from (12, 12/5), 5x + y = 12 from (12/5, 12) — five different slopes converging on one point no member mentions.',
    },
    {
      kind: 'figure',
      caption: 'The intercept-sum family, true to scale at 70 pixels per unit: five members of x/a + y/b = 1 with 1/a + 1/b = 1/2 through the amber fixed point K(2, 2), badged with their (a, b) — (3, 6) gives 2x + y = 6, (4, 4) gives x + y = 4, (6, 3) gives x + 2y = 6, (12, 12/5) gives x + 5y = 12, (12/5, 12) gives 5x + y = 12. The constraint ab = 2(a + b) rewrites the member as b(x − 2) + a(y − 2) = 0, and two free weights force x = 2, y = 2 — five slopes, one convergence point, no member individually aware of K.',
      svg: cg203F6(
        'The intercept-sum family: five members through the fixed point K(2, 2), badged with their intercept pairs',
        'Quiet axes with five lines of different slopes crossing at one ringed amber point right of centre, each badged with its intercept pair, dashed drops reading two on both axes, and notes below carrying the constraint algebra, the five member equations and the forced-system conclusion.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the intercept-sum family verified and extracted',
      steps: [
        'Verify the constraint on three pairs: 1/3 + 1/6 = 1/2; 1/4 + 1/4 = 1/2; 1/6 + 1/3 = 1/2 — all three qualify, with the first and third differing only by an axis swap.',
        'Verify membership at K(2, 2): 2x + y = 6 reads 4 + 2 = 6; x + y = 4 reads 2 + 2 = 4; x + 2y = 6 reads 2 + 4 = 6 — three exact zeros.',
        'Extract: bx + ay = ab with ab = 2(a + b) gives bx + ay = 2a + 2b, i.e. b(x − 2) + a(y − 2) = 0; the free weights a and b force x − 2 = 0 and y − 2 = 0.',
        'Fixed point: (2, 2) — and the extraction explains the verification: the three zeros above were forced, not lucky.',
        'The lesson-level reading: any “lines with intercept constraint” problem is secretly a fixed-point problem — extract K first, then demand the member with the extra property through K.',
      ],
      answer: 'All intercept-sum members pass K(2, 2): the constraint ab = 2(a + b) rewrites every member as b(x − 2) + a(y − 2) = 0, and the forced system (x − 2 = 0, y − 2 = 0) extracts the heart.',
    },
    {
      kind: 'table',
      caption: 'The fixed-point method table — four families, one machine. Each row collects the family by its free parameters, writes the forced system, and names the heart. The last column is the worked witness every member satisfies.',
      head: ['family', 'member form', 'forced system', 'fixed point', 'witness'],
      rows: [
        ['the pinned pencil', '(2+λ)x + (3−λ)y + (λ−6) = 0', 'x − y + 1 = 0 and 2x + 3y − 6 = 0', 'I(3/5, 8/5)', '4x + y − 4 = 0 reads 0 at I'],
        ['the heart family', 'a(x + 1) + b(y + 1) = 0', 'x + 1 = 0 and y + 1 = 0', '(−1, −1)', '2x + 3y + 5 = 0 reads 0 at H'],
        ['the shifted heart', 'a(x − 3) + b(y + 2) = 0', 'x − 3 = 0 and y + 2 = 0', '(3, −2)', '2x + 3y = 0 reads 0 at (3, −2)'],
        ['the intercept-sum family', 'b(x − 2) + a(y − 2) = 0', 'x − 2 = 0 and y − 2 = 0', '(2, 2)', '2x + y = 6 reads 0 at K'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. (iii) the centroid property                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Centroid Property' },
    {
      kind: 'para',
      text: 'The fixed-point extraction answers where a family’s heart is. The centroid property answers a subtler question: what does an arbitrary line see when it looks at a triangle? Give the triangle vertices A, B, C and the centroid G — the mean of the vertices, the balance point every geometry book defines and few exploit algebraically. Now substitute all four points into ANY line’s left side: the census values at the vertices, added, equal three times the census value at the centroid. The identity is exact for every line and every triangle — no perpendicularity, no parallelism, no specialness — and it converts questions about sums of values into questions about one point. Formally: for any line L and any triangle with vertices A, B, C and centroid G, the identity $L(A) + L(B) + L(C) = 3\\,L(G)$ is said to be the centroid property of the line’s census values — Equation (2.15). The pinned triangle is A(1, 1), B(4, 2), C(3, 5) with $G = (8/3,\\; 8/3) = (2.6666667,\\; 2.6666667)$, and Figure F3 runs the identity on the member of our pencil that passes G.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The centroid identity',
      text: 'For every line $L: \\; ax + by + c = 0$ and every triangle with vertices A, B, C and centroid $G = \\left(\\dfrac{x_A + x_B + x_C}{3},\\; \\dfrac{y_A + y_B + y_C}{3}\\right)$, the census values satisfy $L(A) + L(B) + L(C) = 3\\,L(G)$ — Equation (2.15). Thus, a line passes through G exactly when the signed census sum at the vertices vanishes: the lines through G are precisely the balanced lines, the ones whose signed values over the triangle’s corners add to zero.',
    },
    {
      kind: 'equation',
      latex: 'L(A) + L(B) + L(C) = 3\\,L(G) \\tag{2.15}',
      note: 'The centroid identity — proved by summing and dividing by three, below. Witness: L: 2x − y + 3 = 0 gives L(A) = 4, L(B) = 9, L(C) = 4, sum 17; and L(G) = 2·(8/3) − 8/3 + 3 = 17/3, so 3·L(G) = 17 exactly.',
    },
    {
      kind: 'derivation',
      title: 'The identity, derived by summing the census values',
      statement: 'Claim: for every line L: ax + by + c = 0 and every triangle A, B, C with centroid G, the signed census values obey L(A) + L(B) + L(C) = 3·L(G) — Equation (2.15).',
      steps: [
        {
          label: 'Sum the three census values',
          formula: 'L(A) + L(B) + L(C) = a(x_A + x_B + x_C) + b(y_A + y_B + y_C) + 3c',
          explanation: 'The line’s left side is linear in (x, y), so the sum of three substitutions factors: a collects the three x-coordinates, b the three y-coordinates, and the constant c is paid three times.',
        },
        {
          label: 'Factor the coordinate sums',
          formula: 'x_A + x_B + x_C = 3\\,x_G, \\qquad y_A + y_B + y_C = 3\\,y_G',
          explanation: 'This is the centroid’s definition — G is the mean of the vertices. The factoring is not a trick but the definition read backwards: three times the mean is the sum.',
        },
        {
          label: 'Assemble the right side',
          formula: 'L(A) + L(B) + L(C) = 3\\,a\\,x_G + 3\\,b\\,y_G + 3c = 3\\,(a\\,x_G + b\\,y_G + c) = 3\\,L(G)',
          explanation: 'Substitute the factored sums and pull out the 3: what remains inside the bracket is exactly the census value at G. The identity holds for every a, b, c — no condition on the line at all.',
        },
        {
          label: 'The zero-sum corollary, both directions',
          formula: 'L \\text{ passes } G \\;\\Longleftrightarrow\\; L(G) = 0 \\;\\Longleftrightarrow\\; L(A) + L(B) + L(C) = 0',
          explanation: 'The identity converts the membership test at G into a balance test at the vertices: a line through G has its signed vertex values cancel in pairs of opposite sign — and conversely, any line whose vertex values sum to zero cannot help but pass through the centroid. The census values of 2.2 return as the balance beam of the triangle.',
        },
      ],
      result: 'Equation (2.15) stands as pure linearity: sum, divide by three, compare with the mean. The engine pins it five ways — for (a, b, c) = (2, −1, 3), (1, 1, −2), (3, −4, 5), (16, −31, 40) and (−2, 5, 1), the vertex sums 17, 0, 12, 0 and 10 all equal three times the value at G(8/3, 8/3). Two of those five lines pass G (the ones with sum 0), three do not — the identity prices them all.',
    },
    {
      kind: 'figure',
      caption: 'The centroid identity, true to scale at 70 pixels per unit: the pinned triangle A(1, 1), B(4, 2), C(3, 5) with the amber centroid G(8/3, 8/3) ringed, and the sum-zero member 16x − 31y + 40 = 0 of our pencil (λ = −22/3) drawn through G. The green tags price the positive census values L(A) = +25 and L(B) = +42, the red tag prices the negative L(C) = −67, and the balance +25 + 42 − 67 = 0 = 3·L(G) certifies the zero-sum reading — the line passes G exactly because the signed values cancel.',
      svg: cg203F3(
        'The centroid identity: the triangle with G ringed and the sum-zero member through it, signed values +25, +42, −67 balancing to zero',
        'Quiet axes with the tinted triangle, its vertices labelled, the amber centroid inside ringed, the amber member line crossing the triangle through G, three tags pricing the signed census values at the vertices, and notes below carrying the identity, the zero-sum reading and the centroid arithmetic.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the identity on two lines: one balanced, one not',
      steps: [
        'Line one: L: 2x − y + 3 = 0. Values: L(A) = 2 − 1 + 3 = 4; L(B) = 8 − 2 + 3 = 9; L(C) = 6 − 5 + 3 = 4. Sum: 4 + 9 + 4 = 17.',
        'The centroid reading: L(G) = 2(8/3) − 8/3 + 3 = 16/3 − 8/3 + 9/3 = 17/3; three times it is 17 — the identity holds, and the nonzero sum certifies this line misses G.',
        'Line two: the pencil member 16x − 31y + 40 = 0 (found in Illustration 9 as the member through G). Values: L(A) = 16 − 31 + 40 = 25; L(B) = 64 − 62 + 40 = 42; L(C) = 48 − 155 + 40 = −67.',
        'The balance: 25 + 42 − 67 = 0 exactly — and L(G) = 16(8/3) − 31(8/3) + 40 = (128 − 248)/3 + 40 = −40 + 40 = 0: the line passes G, and the vertex values cancel to certify it.',
        'The working rule: to test whether a line passes a triangle’s centroid, do NOT compute G and substitute — instead add the three vertex values; zero means through G, and the sum’s nonzero value 3·L(G) even prices how far G sits from the line.',
      ],
      answer: 'L: 2x − y + 3 = 0 gives sum 17 = 3·(17/3), missing G; the member 16x − 31y + 40 = 0 gives +25 + 42 − 67 = 0, passing G — the identity reads both verdicts off the vertex arithmetic alone.',
    },
    {
      kind: 'para',
      text: 'The identity earns its exam keep on the family side. The lines through G form a pencil too — anchored at G instead of at an intersection of two given parents — and Equation (2.15) parameterizes them by balance: to find the member of ANY pencil through I that also passes G, impose the balance condition. Illustration 9 runs that construction on our pinned pencil and lands on 16x − 31y + 40 = 0 with λ = −22/3 — the amber member of Figure F3 — and the zero-sum reading then verifies it without ever substituting G again. The same identity prices distances from the centroid to any line: $d(G, L) = \\left|L(A) + L(B) + L(C)\\right|\\big/\\left(3\\sqrt{a^2 + b^2}\\right)$ — the vertex-sum reading of 2.2’s distance machine, divided by three. A line equidistant in census from the three vertices (L(A) = L(B) = L(C)) must pass G with all three values equal — and if the common value is 0, the line contains all three vertices, which no honest line does; the contradiction is the proof that a census-equalizing line must have its common value nonzero, a small point with a satisfying resolution.',
    },

    /* -------------------------------------------------------------- */
    /* 4. (iv) the farthest and nearest members                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Farthest and Nearest Members' },
    {
      kind: 'para',
      text: 'Fix a point Q off the pencil and ask the sweep question: as the member pivots about I, how far does Q sit from it, and where are the extremes? Every member passes I, so the geometry is a triangle in motion — the segment IQ of fixed length $|IQ|$ leaning against a line that turns. The distance from Q to a line through I depends only on the angle the line makes with IQ: drop the perpendicular from Q to the member and read the right triangle with hypotenuse IQ — the distance is $|IQ|$ times the sine of the angle θ between IQ and the member. As the member turns, sin θ sweeps its full range: θ = 0 puts the member ALONG IQ, so it contains Q and the distance bottoms at 0; θ = 90° stands the member PERPENDICULAR to IQ, and the sine peaks at 1, so the distance tops out at exactly $|IQ|$. Formally: the distance from Q to the member of a pencil through I making angle θ with IQ is $d = |IQ|\\,|\\sin\\theta|$ — Equation (2.16) — so the distances from Q to the members fill exactly the interval $[0,\\; |IQ|]$, attained at the member through Q (nearest, unique) and the member perpendicular to IQ at I (farthest, unique). Figure F4 draws the farthest geometry on the pinned witnesses I(3/5, 8/5) and Q(4, 3).',
    },
    {
      kind: 'equation',
      latex: 'd\\big(Q,\\; M(\\lambda)\\big) = |IQ| \\cdot |\\sin\\theta(\\lambda)| \\;\\in\\; \\big[0,\\; |IQ|\\big] \\tag{2.16}',
      note: 'The sweep principle: the extremes are θ = 0 (the member through Q, distance 0) and θ = 90° (the member ⊥ to IQ at I, distance |IQ|). Witness: |IQ| = √((17/5)² + (7/5)²) = √338/5 = 13√2/5 = 3.6769553 — the farthest member 85x + 35y − 107 = 0 delivers exactly this, and the nearest member 7x − 17y + 23 = 0 delivers 0.',
    },
    {
      kind: 'derivation',
      title: 'The sweep principle, derived at the moving right triangle',
      statement: 'Claim: for a pencil through I and a point Q with $|IQ| = D$, the distance from Q to the member making angle θ with IQ equals D·|sin θ|; hence the distances fill [0, D] with unique extremes.',
      steps: [
        {
          label: 'The moving right triangle',
          formula: 'd = D\\,|\\sin\\theta|',
          explanation: 'Drop the perpendicular from Q to the member, meeting it at the foot F. The triangle QIF is right-angled at F with hypotenuse IQ of length D, and the angle at I between IQ and the member (which contains IF) is θ. The opposite side to θ is QF itself — the distance being chased — so the elementary sine definition reads QF = D sin θ directly.',
        },
        {
          label: 'The sine sweep',
          formula: '\\theta \\in [0^{\\circ}, 180^{\\circ}] \\;\\Longrightarrow\\; |\\sin\\theta| \\in [0, 1]',
          explanation: 'The unoriented angle between two lines lives in [0°, 90°], but as the member pivots through a half-turn the angle with IQ runs the whole range — and the absolute sine collapses the outer half onto the inner one, because sin(180° − θ) = sin θ. Every value of |sin θ| in [0, 1] is attained — continuity of the sweep guarantees no gaps.',
        },
        {
          label: 'The nearest extreme',
          formula: '\\theta = 0 \\;\\Longrightarrow\\; d = 0 \\;\\Longleftrightarrow\\; Q \\text{ lies on the member}',
          explanation: 'Zero distance means Q is ON the member. The member through I and Q is the member whose direction is IQ itself — unique because two distinct members through I cannot both contain Q (they would share two points and coincide). Its λ comes from the point-demand machine of section (v).',
        },
        {
          label: 'The farthest extreme',
          formula: '\\theta = 90^{\\circ} \\;\\Longrightarrow\\; d = D = |IQ|',
          explanation: 'The sine peaks when the member stands perpendicular to IQ — and the perpendicular from Q to THAT member slides along IQ itself, landing at I: the segment IQ is the perpendicular, the foot IS the pivot, and the distance is the whole segment. Uniqueness: only one member through I is perpendicular to a given direction.',
        },
      ],
      result: 'Equation (2.16) stands with both extremes named and unique: the nearest member contains Q (distance 0), the farthest member is perpendicular to IQ at I (distance |IQ|), and every intermediate distance is attained exactly twice — two members symmetric about IQ, whose sines agree. For the pinned witnesses: D = |IQ| = √338/5 = 13√2/5 = 3.6769553, the nearest member is 7x − 17y + 23 = 0, and the farthest is 85x + 35y − 107 = 0.',
    },
    {
      kind: 'figure',
      caption: 'The farthest-member geometry, true to scale at 85 pixels per unit: the pivot I(3/5, 8/5), the demand point Q(4, 3), the amber segment IQ of length √338/5 = 13√2/5 = 3.6769553, and the violet farthest member 85x + 35y − 107 = 0 (λ = 37/24) through I, perpendicular to IQ — the right-angle mark sits at I. The perpendicular from Q to that member IS the segment IQ (it lands at the pivot), which is why the maximum distance equals |IQ| exactly: |85·4 + 35·3 − 107|/√(85² + 35²) = 338/(5√338) = √338/5. The faint λ = 0 parent and the dashed λ → ∞ limit frame the pencil.',
      svg: cg203F4(
        'The farthest member: the violet line through I perpendicular to the amber segment IQ, with the maximum distance priced at 13 root 2 over 5',
        'Quiet axes with the faint parent and the dashed limit framing the pencil, the violet member through the ringed amber pivot standing at right angles to the amber segment running to the demand point Q, the right angle marked at the pivot, and notes below carrying the sweep principle, the lambda computation and the distance check.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the farthest member computed end-to-end',
      steps: [
        'The demand: among all members of (2x + 3y − 6) + λ(x − y + 1) = 0, find the one farthest from Q(4, 3) — Equation (2.16) says it is the member ⊥ to IQ at I.',
        'The joining slope: from I(3/5, 8/5) to Q(4, 3): Δx = 17/5, Δy = 7/5, so IQ has slope (7/5)/(17/5) = 7/17.',
        'The perpendicular demand: the member’s slope must be −17/7 — set −(2+λ)/(3−λ) = −17/7, clear the signs into (2+λ)/(3−λ) = 17/7, and cross-multiply: 7(2+λ) = 17(3−λ).',
        'Solve: 14 + 7λ = 51 − 17λ → 24λ = 37 → λ = 37/24 = 1.5416667. The member: (2 + 37/24)x + (3 − 37/24)y + (37/24 − 6) = 0, i.e. (85/24)x + (35/24)y − (107/24) = 0 — multiply by 24: 85x + 35y − 107 = 0.',
        'The distance check: d(Q, member) = |85·4 + 35·3 − 107|/√(85² + 35²) = |340 + 105 − 107|/√(7225 + 1225) = 338/√8450 = 338/(5√338) = √338/5 = 13√2/5 = 3.6769553 — equal to |IQ| = √((17/5)² + (7/5)²) = √338/5 exactly, the sweep principle certified numerically.',
      ],
      answer: 'λ = 37/24 gives the farthest member 85x + 35y − 107 = 0 at distance 13√2/5 = 3.6769553 = |IQ| from Q(4, 3) — the perpendicular-to-IQ principle, computed and verified.',
    },
    {
      kind: 'para',
      text: 'The nearest member is the same machine pointed the other way: the member containing Q. The point-demand solver of section (v) delivers it here in one line — $\\lambda = -L_1(Q)/L_2(Q) = -11/2$ giving $7x - 17y + 23 = 0$ — and its distance from Q is 0 by construction, the floor of the sweep. Figure F7 draws the near/far pair together: the green nearest member through Q, the violet farthest member perpendicular to IQ at I, the amber segment IQ shared by both stories. Two remarks complete the picture. First, the extremes are UNIQUE — one member through Q (two distinct members through I cannot both contain Q), one member perpendicular to IQ — while every intermediate distance is attained TWICE, by the pair of members symmetric about IQ. Second, the sweep gives an honest interval, not just two numbers: the distances from Q to the members of the pencil fill exactly $[0,\\; 13\\sqrt{2}/5]$, never exceeding the ceiling — a claim Exercise L6.1 proves in full and Figure S3 illustrates with six faint members plus the pair.',
    },
    {
      kind: 'figure',
      caption: 'The near/far pair, true to scale at 100 pixels per unit: the green nearest member 7x − 17y + 23 = 0 (λ = −11/2) passing through Q(4, 3) — distance 0, the floor of the sweep — and the violet farthest member 85x + 35y − 107 = 0 (λ = 37/24) perpendicular to the amber segment IQ at the pivot I(3/5, 8/5) — distance |IQ| = 13√2/5 = 3.6769553, the ceiling. Both extremes are members of the SAME pencil through I; the right-angle mark sits at I; the distances fill [0, 13√2/5] exactly.',
      svg: cg203F7(
        'The near and far members together: the green member through Q at distance zero and the violet member perpendicular to IQ at the maximum distance',
        'Quiet axes with the green member running through the demand point Q and the violet member through the ringed pivot standing perpendicular to the amber segment IQ with the right angle marked, both extremes labelled with their lambda values and distances, and notes below carrying the sweep interval, the nearest-member lambda and the uniqueness remark.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The sweep is the distance machine run over a whole family at once',
      text: 'Lesson 2.2 measured ONE point against ONE line. Equation (2.16) runs that machine for every member simultaneously and reads the range off the sine sweep: substitute Q into the member (F(Q) = 11 + 2λ for our pencil), divide by the member’s coefficient length √((2+λ)² + (3−λ)²), and the resulting function of λ has its maximum and minimum forced by geometry — no calculus, no graphing, the perpendicularity argument does all the work. The exam shortcut register prices the farthest distance instantly: it is always |IQ|, needing only the two points and a square root.',
    },

    /* -------------------------------------------------------------- */
    /* 5. (v) the λ-solver                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The λ-Solver: Members with a Given Property' },
    {
      kind: 'para',
      text: 'Everything so far reads the pencil; the workhorse direction builds into it. The exam’s standard demand is: find the member of the family with a GIVEN property — through this point, of this slope, perpendicular to that line, at this distance. Because the pencil parameterizes all candidates by one real number, each demand converts into ONE equation in λ: solve it, substitute back, and the member stands there with its property provable in two substitutions. The master key is the point demand. Substituting a pinned point P into the member equation gives $L_1(P) + \\lambda\\,L_2(P) = 0$, so — when $L_2(P) \\neq 0$ — $\\lambda = -L_1(P)/L_2(P)$ — Equation (2.17). A slope demand instead sets $m(\\lambda) = m_0$ (one rational equation); a perpendicularity demand sets the member’s slope to the negative reciprocal of the target’s; a distance demand prices $|L(P) + \\lambda M(P)|/\\|(a_1 + \\lambda a_2,\\; b_1 + \\lambda b_2)\\|$ and solves the resulting equation. Figure F5 shows the slider itself — one member morphing through its three snapshot positions as λ grows.',
    },
    {
      kind: 'equation',
      latex: 'L_1(P) + \\lambda\\,L_2(P) = 0 \\;\\Longrightarrow\\; \\lambda = -\\frac{L_1(P)}{L_2(P)} \\qquad \\big(L_2(P) \\neq 0\\big) \\tag{2.17}',
      note: 'The point-demand λ-solver: the member through P exists and is unique unless P happens to make L₂(P) = 0 — in which case P lies on L₂, and if P is not I the demand is impossible for this pencil (no member through I and P exists), while P = I is satisfied by every member. Witness: P = Q(4, 3) gives L₁(Q) = 11, L₂(Q) = 2, λ = −11/2 — the nearest member of section (iv).',
    },
    {
      kind: 'figure',
      caption: 'The λ-slider map, true to scale at 90 pixels per unit: one member of the pencil captured at three values — the horizontal y = 8/5 at λ = −2 (green), the parent 2x + 3y − 6 = 0 at λ = 0 (blue), and the vertical x = 3/5 at λ = 3 (ink) — pivoting about the ringed amber point I(3/5, 8/5), with the faint dashed λ = 1 member hinting the continuity between snapshots and the amber arcs pricing the sweep from 0° through 33.69° to 90°. As λ grows the member turns a quarter-turn about I; λ is any real, so the slider never stops at the frame’s edge.',
      svg: cg203F5(
        'The lambda slider: one member captured at three positions as lambda grows, pivoting about I with the sweep arcs marked',
        'Quiet axes with the horizontal green member, the blue parent and the vertical ink member all crossing at the ringed amber pivot, a faint dashed member between them, amber sweep arcs and a growth arrow, and notes below carrying the three snapshot equations, the quarter-turn reading and the any-real honesty.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the slope demand: the member of slope 2',
      steps: [
        'The demand: m(λ) = 2 — set −(2+λ)/(3−λ) = 2 and clear the fraction: −(2+λ) = 2(3−λ).',
        'Solve: −2 − λ = 6 − 2λ → λ = 8. One linear equation, one answer — the slope census of section (i) guarantees uniqueness.',
        'The member: (2+8)x + (3−8)y + (8−6) = 0, i.e. 10x − 5y + 2 = 0 — or divided by 5, 2x − y + 2/5 = 0 in slope-intercept costume y = 2x + 2/5.',
        'Verify the slope: −10/(−5) = 2 exactly — the demand is met.',
        'Verify the membership: 10(3/5) − 5(8/5) + 2 = 6 − 8 + 2 = 0 — the member passes I, so it is genuinely a pencil member, not an impostor line of the right slope.',
      ],
      answer: 'λ = 8 builds 10x − 5y + 2 = 0: slope 2, through I(3/5, 8/5) — both halves verified.',
    },
    {
      kind: 'example',
      title: 'Illustration 8 — the point demand: the member through Q(4, 3)',
      steps: [
        'The demand: find the member through Q(4, 3) — Equation (2.17) applies with L₁(Q) = 2·4 + 3·3 − 6 = 11 and L₂(Q) = 4 − 3 + 1 = 2.',
        'Solve: λ = −11/2 = −5.5 — one division, the master key at full power.',
        'The member: (2 − 11/2)x + (3 + 11/2)y + (−11/2 − 6) = 0 → (−7/2)x + (17/2)y − 23/2 = 0 → multiply by −2: 7x − 17y + 23 = 0.',
        'Verify the demand: 7·4 − 17·3 + 23 = 28 − 51 + 23 = 0 — Q lies ON the member, Figure S4 drawing the whole construction.',
        'Name the role: this is the NEAREST member of section (iv) — the sweep’s floor d = 0 — and its slope 7/17 equals IQ’s own slope, as the θ = 0 geometry demands.',
      ],
      answer: 'λ = −11/2 builds 7x − 17y + 23 = 0 through Q(4, 3) — the nearest member, verified on the point and consistent with the sweep.',
    },
    {
      kind: 'example',
      title: 'Illustration 9 — the perpendicularity demand: the member ⊥ to the parent x − y + 1 = 0, and the member through G',
      steps: [
        'The parent x − y + 1 = 0 has slope 1, so the demanded member needs slope −1: set −(2+λ)/(3−λ) = −1.',
        'Solve: 2 + λ = 3 − λ → λ = 1/2. The member: (2 + 1/2)x + (3 − 1/2)y + (1/2 − 6) = 0 → (5/2)x + (5/2)y − (11/2) = 0 → multiply by 2: 5x + 5y − 11 = 0.',
        'Verify perpendicularity: 5x + 5y − 11 = 0 has slope −1, and (−1)·1 = −1 — the product certifies the right angle.',
        'Verify membership: 5(3/5) + 5(8/5) − 11 = 3 + 8 − 11 = 0 — through I as required.',
        'The balance demand: the member through the pinned centroid G(8/3, 8/3) needs L₁(G) + λL₂(G) = 0 with L₁(G) = 22/3 and L₂(G) = 1 — λ = −22/3. The member: (2 − 22/3)x + (3 + 22/3)y + (−22/3 − 6) = 0 → (−16/3)x + (31/3)y − (40/3) = 0 → 16x − 31y + 40 = 0 — the sum-zero member of section (iii), whose vertex values +25 + 42 − 67 = 0 the centroid identity then certifies without another substitution.',
      ],
      answer: 'λ = 1/2 builds 5x + 5y − 11 = 0 (⊥ to the second parent); λ = −22/3 builds 16x − 31y + 40 = 0 (through G, the balanced member) — two more demands, two more one-line solves.',
    },
    {
      kind: 'example',
      title: 'Illustration 10 — the distance demand: BOTH members at unit distance from the origin',
      steps: [
        'The demand: d(O, member) = 1. The member’s census at O is just its constant λ − 6, and its coefficient length is √((2+λ)² + (3−λ)²) — so the demand reads |λ − 6|/√((2+λ)² + (3−λ)²) = 1.',
        'Square it: (λ − 6)² = (2+λ)² + (3−λ)². Expand: λ² − 12λ + 36 = (λ² + 4λ + 4) + (λ² − 6λ + 9) = 2λ² − 2λ + 13.',
        'Collect: λ² + 10λ − 23 = 0 — a quadratic, hence TWO members, the honest answer the point demand never produces.',
        'Solve: λ = −5 ± 4√3, i.e. λ₁ = 1.9282032 and λ₂ = −11.9282032. The members: (−3 + 4√3)x + (8 − 4√3)y − (11 − 4√3) = 0 and −(3 + 4√3)x + (8 + 4√3)y − (11 + 4√3) = 0.',
        'The surd identity that certifies the distance: (11 ∓ 4√3)² = 169 ∓ 88√3, and (−3 ± 4√3)² + (8 ∓ 4√3)² = (57 ± 24√3) + (112 ∓ 64√3) = 169 ∓ 88√3 — numerator squared EQUALS coefficient square, so the distance is exactly 1 for both. Geometrically, Figure S2 shows both members tangent to the unit circle: a line at distance 1 from O touches the circle r = 1, and both tangents pass through I.',
      ],
      answer: 'λ = −5 ± 4√3 build the two members at unit distance from O — the distance demand is the one that can double back, and the surd identity (11 ∓ 4√3)² = (−3 ± 4√3)² + (8 ∓ 4√3)² certifies both distances exactly.',
    },
    {
      kind: 'figure',
      caption: 'The pencil census, true to scale at 100 pixels per unit: three pinned members of the ONE pencil through I(3/5, 8/5) — the green nearest member 7x − 17y + 23 = 0 (λ = −11/2) through Q(4, 3), the violet farthest member 85x + 35y − 107 = 0 (λ = 37/24) perpendicular to IQ, and the amber sum-zero member 16x − 31y + 40 = 0 (λ = −22/3) through the pinned centroid G(8/3, 8/3). Three different demands — a point, a perpendicularity, a balance — all answered by one equation in λ each, all members converging on the same amber pivot.',
      svg: cg203F8(
        'The pencil census: the nearest member through Q, the farthest member perpendicular to IQ, and the balanced member through G, all through one pivot',
        'Quiet axes with three coloured members fanning through the ringed amber pivot, the demand point Q and the centroid G marked where their members pass, each member labelled with its lambda value and its property, and notes below carrying the census summary, the three lambdas and the solver equation.',
      ),
    },
    {
      kind: 'para',
      text: 'The census table closes the machine room. Every member the lesson has touched — the six fan lines, the two parents, the three demand answers, the surd pair — sits in one register with its λ, its equation and its slope, and the slopes read top to bottom tell the sweep’s story: 0 to −∞ down the left branch, +∞ crashing to small positives after the vertical member, the demand answers slotted where their λ values place them. The register is also the cross-check: any λ quoted anywhere in the lesson can be re-expanded and re-substituted at I in seconds, and every row passes.',
    },
    {
      kind: 'table',
      caption: 'The pencil census table — the members of F(λ) = (2x + 3y − 6) + λ(x − y + 1) = 0 touched in this lesson, each with its λ, its equation, its slope and its pinned role. Every row vanishes at I(3/5, 8/5); the two parents sit at λ = 0 and at the λ → ∞ limit; the demand rows carry their sections.',
      head: ['λ', 'member equation', 'slope', 'pinned role'],
      rows: [
        ['−5 − 4√3 (−11.9282032)', '−(3+4√3)x + (8+4√3)y − (11+4√3) = 0', '≈ +0.6651650', 'unit distance from O (Illustration 10)'],
        ['−11/2 (−5.5)', '7x − 17y + 23 = 0', '7/17', 'nearest member — through Q, d = 0'],
        ['−22/3 (−7.3333333)', '16x − 31y + 40 = 0', '16/31', 'sum-zero member — through G'],
        ['−2', 'y = 8/5 (horizontal)', '0', 'the horizontal member'],
        ['−1', 'x + 4y − 7 = 0', '−1/4', 'fan member (Figure F1)'],
        ['0', '2x + 3y − 6 = 0', '−2/3', 'the first parent L₁'],
        ['1/2', '5x + 5y − 11 = 0', '−1', '⊥ to the second parent (Illustration 9)'],
        ['1', '3x + 2y − 5 = 0', '−3/2', 'fan member (Figure F1)'],
        ['2', '4x + y − 4 = 0', '−4', 'fan member (Figure F1)'],
        ['−5 + 4√3 (1.9282032)', '(−3+4√3)x + (8−4√3)y − (11−4√3) = 0', '≈ −3.6643966', 'unit distance from O (Illustration 10)'],
        ['37/24 (1.5416667)', '85x + 35y − 107 = 0', '−17/7', 'farthest member — ⊥ to IQ, d = 13√2/5'],
        ['3', 'x = 3/5 (vertical)', '∞', 'the vertical member'],
        ['8', '10x − 5y + 2 = 0', '2', 'slope demand (Illustration 7)'],
        ['λ → ∞ (limit)', 'x − y + 1 = 0 (dashed)', '1', 'the second parent L₂ — limit, not member'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson, with the pinned numbers',
      text: 'Five machines, each engine-pinned. (1) The pencil: (2x + 3y − 6) + λ(x − y + 1) = 0 — every member through I(3/5, 8/5) = (0.6, 1.6); λ = 0 recovers the first parent, the second parent is the λ → ∞ limit after dividing by λ. (2) The fixed point: collect by parameter and force — the pencil’s heart is I; the family ax + by + (a + b) = 0 hides (−1, −1); the intercept-sum family 1/a + 1/b = 1/2 hides (2, 2). (3) The centroid identity: L(A) + L(B) + L(C) = 3·L(G) on the pinned triangle A(1, 1), B(4, 2), C(3, 5), G(8/3, 8/3) — witness sums 17 and 0; the lines through G are the balanced lines. (4) The sweep: d(Q, member) = |IQ|·|sin θ| filling [0, 13√2/5] = [0, 3.6769553] — nearest member 7x − 17y + 23 = 0 (λ = −11/2, through Q), farthest 85x + 35y − 107 = 0 (λ = 37/24, ⊥ to IQ). (5) The λ-solver: λ = −L₁(P)/L₂(P) for points; slope 2 at λ = 8; ⊥ to L₂ at λ = 1/2; unit distance from O at λ = −5 ± 4√3. One equation in λ per demand; verify each member twice — property and membership.',
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The opening let the line move: the pencil L₁ + λL₂ = 0 through I(3/5, 8/5), certified by substitution in both directions, with the λ = 0 and λ → ∞ clauses recovering the parents honestly. The fixed-point extraction ran collect-and-force on three families — the pencil’s own heart I, the hidden heart (−1, −1) of a(x + 1) + b(y + 1) = 0, and the intercept-sum family’s convergence at (2, 2) — proving the method works on families that never mention their hearts. The centroid identity turned the census values into a balance beam: L(A) + L(B) + L(C) = 3·L(G), zero exactly for the lines through G, witnessed by 17 and by +25 + 42 − 67. The sweep principle measured a whole family at once — |IQ|·|sin θ| filling [0, 13√2/5] with the unique nearest member through Q and the unique farthest member perpendicular to IQ. The λ-solver closed the loop: point, slope, perpendicularity and distance demands each collapsed to one equation in λ, returning members 7x − 17y + 23 = 0, 10x − 5y + 2 = 0, 5x + 5y − 11 = 0 and the surd pair at λ = −5 ± 4√3. Next lesson the frame itself moves: 2.4 shifts the axes to a new origin, and the family idea meets the transformation idea — a line through I is also a line through I in every shifted frame, and the fixed points of translation are waiting.',
    },
    {
      kind: 'para',
      text: 'One final honesty note, because the parameter invites abuse. λ is ANY real — the pencil is not a parametrized ray, and no ordering of λ is an ordering of lines: λ = −22/3 and λ = 37/24 are neighbours in the fan despite their distance on the number line, and the vertical member at λ = 3 sits between slope −4 (λ = 2) and slope 2 (λ = 8) in direction while its parameter sits nowhere sensibly between 2 and 8 in magnitude. When a solution says “as λ varies continuously the line turns continuously”, the statement is true — the λ ↔ member correspondence is a homeomorphism onto the projective line minus one point — but its carelessness has cost marks: λ = 0 and λ = ∞ are special (they recover the parents), λ = 3 and λ = −2 are special for OUR pencil (vertical and horizontal), and no other value is anything but ordinary. Treat every λ answer as a claim to verify, and the family serves without surprising you.',
    },

    /* -------------------------------------------------------------- */
    /* 6. terms + formula cards                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'family (pencil) of lines', def: 'The set of all lines through one fixed point, written as the single expression L₁ + λL₂ = 0 from two non-parallel parents meeting there — Equation (2.13). One real parameter λ buys every member; the fan pivots about the common point I. Pinned witness: (2x + 3y − 6) + λ(x − y + 1) = 0 through I(3/5, 8/5) = (0.6, 1.6), six members drawn in Figure F1.' },
        { term: 'the member M(λ)', def: 'The single line produced by one fixed λ: expanding (2x + 3y − 6) + λ(x − y + 1) = 0 gives (2+λ)x + (3−λ)y + (λ−6) = 0, with slope m(λ) = −(2+λ)/(3−λ). Slope 0 arrives at λ = −2 (y = 8/5), slope ∞ at λ = 3 (x = 3/5), and NO finite λ gives slope +1 — the contradiction −2 = 3. The full census sits in the pencil table.' },
        { term: 'the λ honesty clauses', def: 'λ = 0 returns the first parent L₁ as a genuine member; the second parent L₂ is recovered only as the λ → ∞ LIMIT — divide the member equation by λ and let λ grow, never write “λ = ∞ is a member”. λ is any real: the pencil is not a parametrized ray, and no ordering of λ is an ordering of lines.' },
        { term: 'fixed point of a family', def: 'A point lying on EVERY member of a parameterized family. For A(x, y) + λB(x, y) = 0 the fixed points are exactly the solutions of A = 0 and B = 0 — Equation (2.14), the collect-by-parameter extraction. Witnesses: the pencil’s heart I(3/5, 8/5); (−1, −1) for ax + by + (a + b) = 0; (2, 2) for the intercept-sum family (Figure F2, Figure F6).' },
        { term: 'the collect-by-parameter extraction', def: 'The two-step machine: rewrite the family so each free parameter multiplies its own bracket, then demand vanishing for ALL parameter values — each bracket must vanish separately, and the forced system names the heart. Two free weights (a, b) give two conditions; one weight λ gives one. Works identically on families that never mention their fixed point in their definition.' },
        { term: 'the centroid identity (algebraic balance)', def: 'For any line L and any triangle with vertices A, B, C and centroid G: L(A) + L(B) + L(C) = 3·L(G) — Equation (2.15), proved by summing and factoring the mean. The zero-sum reading: the lines through G are exactly those whose signed vertex values cancel. Witnesses: sum 17 = 3·(17/3) for 2x − y + 3 = 0 (misses G); +25 + 42 − 67 = 0 for 16x − 31y + 40 = 0 (passes G) — Figure F3.' },
        { term: 'the sum-zero member', def: 'The member of the pinned pencil that passes the pinned centroid G(8/3, 8/3): λ = −L₁(G)/L₂(G) = −(22/3)/1 = −22/3, building 16x − 31y + 40 = 0. Its vertex census values +25, +42, −67 balance to zero — the centroid identity certifying the membership without substituting G again (Illustration 9, Illustration 5).' },
        { term: 'the sweep principle', def: 'For a pencil through I and a point Q: the distance from Q to the member making angle θ with IQ is d = |IQ|·|sin θ| — Equation (2.16) — so the distances fill exactly [0, |IQ|]. The extremes are unique: the member through Q (θ = 0, d = 0) and the member ⊥ to IQ at I (θ = 90°, d = |IQ|); every intermediate distance arrives twice, on members symmetric about IQ. Witness: |IQ| = √338/5 = 13√2/5 = 3.6769553 (Figure F4, Figure F7).' },
        { term: 'the nearest and farthest members', def: 'The sweep’s two extremes for Q(4, 3): nearest 7x − 17y + 23 = 0 (λ = −11/2, through Q — its slope 7/17 equals IQ’s own); farthest 85x + 35y − 107 = 0 (λ = 37/24, slope −17/7 = the negative reciprocal of 7/17, at distance 13√2/5 = 3.6769553 = |IQ| exactly, because the perpendicular from Q lands AT the pivot — Figure S1, Figure S4).' },
        { term: 'the λ-solver', def: 'The demand machine: each requested property converts to one equation in λ. Point demand: λ = −L₁(P)/L₂(P) — Equation (2.17), unique unless L₂(P) = 0. Slope demand: −(2+λ)/(3−λ) = m₀. Perpendicularity: set m(λ) to the negative reciprocal. Distance demand: |λ − 6|/√((2+λ)² + (3−λ)²) = d — the one that can return TWO members. Every answer verified twice: property and membership at I.' },
        { term: 'the intercept-sum family', def: 'The lines cutting the axes at intercepts a, b with 1/a + 1/b = 1/2: x/a + y/b = 1 → bx + ay = ab = 2(a + b) → b(x − 2) + a(y − 2) = 0 — every member through the fixed point (2, 2). Members: 2x + y = 6 from (3, 6), x + y = 4 from (4, 4), x + 2y = 6 from (6, 3), x + 5y = 12 from (12, 12/5), 5x + y = 12 from (12/5, 12) — Figure F6. The archetype of a family whose heart is hidden in a constraint.' },
        { term: 'linear combination of lines', def: 'What the pencil’s left side really is: αL₁ + βL₂ with α, β real — the raw material of the whole lesson. Any nontrivial combination αL₁ + βL₂ (not both weights zero) is a line through I; scaling a combination does not change its line; and every line through I is such a combination — the 2.2 concurrency remark promoted to a family, with β/α = λ as the single effective parameter.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The pencil machine',
      latex: '(a_1x + b_1y + c_1) + \\lambda\\,(a_2x + b_2y + c_2) = 0 \\qquad \\text{(every member passes the parents’ crossing)}',
      note: 'Equation (2.13). Witness: (2+λ)x + (3−λ)y + (λ−6) = 0 through I(3/5, 8/5). Slope m(λ) = −(2+λ)/(3−λ): 0 at λ = −2, ∞ at λ = 3, +1 unreachable. λ = 0 recovers L₁; L₂ is the λ → ∞ limit after dividing by λ.',
    },
    {
      kind: 'formula',
      name: 'The fixed-point extraction',
      latex: 'A(x, y) + \\lambda\\,B(x, y) = 0 \\;\\; \\forall \\lambda \\;\\Longleftrightarrow\\; A = 0 \\;\\text{ and }\\; B = 0',
      note: 'Equation (2.14). Collect by parameter, force each bracket. Witnesses: the pencil → I(3/5, 8/5); a(x+1) + b(y+1) = 0 → (−1, −1); a(x−3) + b(y+2) = 0 → (3, −2); b(x−2) + a(y−2) = 0 → (2, 2).',
    },
    {
      kind: 'formula',
      name: 'The centroid identity',
      latex: 'L(A) + L(B) + L(C) = 3\\,L(G) \\qquad \\text{(zero sum} \\;\\Longleftrightarrow\\; \\text{the line passes G)}',
      note: 'Equation (2.15), proved by summing the three substitutions and factoring the mean. Witness: 2x − y + 3 = 0 gives 4 + 9 + 4 = 17 = 3·(17/3); 16x − 31y + 40 = 0 gives +25 + 42 − 67 = 0 — through G. The vertex sum also prices d(G, L) = |sum|/(3√(a² + b²)).',
    },
    {
      kind: 'formula',
      name: 'The sweep principle',
      latex: 'd\\big(Q,\\; M(\\lambda)\\big) = |IQ| \\cdot |\\sin\\theta| \\;\\in\\; [0,\\; |IQ|]',
      note: 'Equation (2.16): the right triangle with hypotenuse IQ against the turning member. Nearest member (θ = 0): through Q, d = 0 — λ = −11/2, 7x − 17y + 23 = 0. Farthest (θ = 90°): ⊥ to IQ at I, d = |IQ| = √338/5 = 13√2/5 = 3.6769553 — λ = 37/24, 85x + 35y − 107 = 0.',
    },
    {
      kind: 'formula',
      name: 'The λ-solver',
      latex: '\\lambda = -\\frac{L_1(P)}{L_2(P)} \\;\\; \\text{(point demand)}, \\qquad -\\frac{2+\\lambda}{3-\\lambda} = m_0 \\;\\; \\text{(slope demand)}',
      note: 'Equation (2.17) plus its siblings. Witnesses: through Q(4, 3): λ = −11/2; slope 2: λ = 8 → 10x − 5y + 2 = 0; ⊥ to x − y + 1 = 0: λ = 1/2 → 5x + 5y − 11 = 0; distance 1 from O: λ² + 10λ − 23 = 0 → λ = −5 ± 4√3 (two members). Verify every member twice: property and membership at I.',
    },

    /* -------------------------------------------------------------- */
    /* 7. quiz — key [4, 0, 1, 1, 3], PINNED (40113, the RUN 151 re-key) */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Every member of the family (2x + 3y − 6) + λ(x − y + 1) = 0 passes through the point',
          options: [
            'the origin (0, 0) — the constant term vanishes for every λ',
            '(2, 3) — the coefficient vector of the first parent, read as a point',
            '(−1, −1) — the heart of every one-parameter family',
            '(6, 0) — the x-intercept of the first parent, shared by the family',
            '(3/5, 8/5) — the intersection of the two parents, where both census values vanish',
          ],
          answer: 4,
          explain: 'The substitution certificate: F(I) = L₁(I) + λL₂(I) = 0 + λ·0 = 0 for every λ, and I is exactly the parents’ crossing — solving 2x + 3y = 6 and x − y = −1 gives x = 3/5, y = 8/5 — option (e). Option (a) fails immediately: F(0, 0) = −6 + λ·1, zero only at λ = 6. Option (b) mistakes the parent’s coefficients for coordinates — (2, 3) satisfies neither parent: 2·2 + 3·3 − 6 = 7. Option (c) is the fixed point of the OTHER family, ax + by + (a + b) = 0 — a different lesson, a different heart. Option (d) prices one intercept of one parent; the member 3x + 2y − 5 = 0 misses (6, 0) entirely: 18 − 5 = 13.',
        },
        {
          q: 'The fixed point of the two-parameter family ax + by + (a + b) = 0 (a and b free, not both zero) is',
          options: [
            '(−1, −1) — collecting gives a(x + 1) + b(y + 1) = 0, forcing x = −1 and y = −1',
            '(1, 1) — the spot-check pair (a, b) = (1, 1) passes through it',
            '(0, 0) — the constant a + b vanishes when a = b = 0',
            '(2, 2) — the intercept-sum family’s heart, transplanted here',
            'none — two free parameters make a fixed point impossible',
          ],
          answer: 0,
          explain: 'Collect by the free weights: ax + by + (a + b) = a(x + 1) + b(y + 1), and vanishing for ALL (a, b) forces both brackets to zero — x + 1 = 0 and y + 1 = 0, so the heart is (−1, −1) — option (a), verified on members: (1, 1) gives x + y + 2 = 0, reading −1 − 1 + 2 = 0; (2, 3) gives 2x + 3y + 5 = 0, reading −2 − 3 + 5 = 0. Option (b) confuses a member’s parameter pair with a point. Option (c) is doubly wrong: a and b are NOT both zero (that kills the line), and F(0, 0) = a + b ≠ 0 in general. Option (d) belongs to the intercept-sum family — the extraction, not the label, decides. Option (e) reverses the truth: MORE parameters still pin ONE point when the brackets separate.',
        },
        {
          q: 'For any line L and any triangle with vertices A, B, C and centroid G, the identity that always holds is',
          options: [
            'L(A) + L(B) + L(C) = 0 — the vertex values always cancel',
            'L(A) + L(B) + L(C) = 3·L(G) — the vertex sum is three times the value at the centroid',
            'L(A)·L(B)·L(C) = L(G)³ — the product relationship',
            'L(G) = L(A) + L(B) + L(C) — the centroid carries the full sum',
            'L(A)² + L(B)² + L(C)² = 3·L(G)² — the sum-of-squares version',
          ],
          answer: 1,
          explain: 'The centroid identity is pure linearity: the vertex sum factors as a(Σx) + b(Σy) + 3c, and Σx = 3x_G, Σy = 3y_G by the centroid’s definition — so the sum is exactly 3·L(G) — option (b). Witness: L: 2x − y + 3 = 0 on A(1, 1), B(4, 2), C(3, 5) gives 4 + 9 + 4 = 17, and L(G) = 17/3 with G = (8/3, 8/3). Option (a) holds only for the balanced lines THROUGH G — the zero-sum reading, a corollary, not the identity. Options (c) and (e) invent multiplicative and quadratic structures that linear substitution cannot support. Option (d) drops the factor of 3 — the same slip as forgetting the mean in Σx = 3x_G.',
        },
        {
          q: 'The member of the pencil (2x + 3y − 6) + λ(x − y + 1) = 0 that is FARTHEST from Q(4, 3) is',
          options: [
            '2x + 3y − 6 = 0 — the first parent is automatically the farthest',
            '85x + 35y − 107 = 0 — the member perpendicular to IQ at I, built at λ = 37/24',
            'x − y + 1 = 0 — the second parent, the λ → ∞ limit',
            '7x − 17y + 23 = 0 — the member that passes through Q itself',
            'x = 3/5 — the vertical member at λ = 3',
          ],
          answer: 1,
          explain: 'Equation (2.16) names the farthest member: the one ⊥ to IQ at I. IQ has slope (7/5)/(17/5) = 7/17, so the member needs slope −17/7: −(2+λ)/(3−λ) = −17/7 → 24λ = 37 → λ = 37/24, building (85/24)x + (35/24)y − (107/24) = 0, i.e. 85x + 35y − 107 = 0 — option (b), and its distance from Q is |338|/(5√338) = √338/5 = |IQ| exactly. Option (a) confuses membership with extremality — the parent is at distance |11|/√13 = 3.0508511, not the maximum. Option (c) is not even a member (the limit clause). Option (d) is the NEAREST member, distance 0. Option (e) is a single member’s distance — the vertical x = 3/5 sits |4 − 3/5| = 17/5 = 3.4 from Q(4, 3) — a real value of the sweep but not its maximum: the ceiling 3.6769553 exceeds it, which is exactly why the vertical member is not the farthest.',
        },
        {
          q: 'The farthest distance from Q(4, 3) to the members of the pencil equals',
          options: [
            '0 — because the nearest member passes through Q',
            '√338 = 18.3847763 — the raw length of five times IQ',
            '13/5 = 2.6 — the horizontal leg of the joining triangle',
            '13√2/5 = 3.6769553 — the length |IQ| of the joining segment itself',
            '17/5 = 3.4 — the vertical member’s distance from Q',
          ],
          answer: 3,
          explain: 'The sweep principle tops out at |IQ|: |IQ| = √((17/5)² + (7/5)²) = √(289 + 49)/5 = √338/5 = 13√2/5 = 3.6769553 — option (d), certified by the farthest member 85x + 35y − 107 = 0 at |340 + 105 − 107|/√(7225 + 1225) = 338/(5√338) = √338/5. Option (a) is the MINIMUM, the floor of the sweep — the question asked for the ceiling. Option (b) forgets to divide by 5: √338 = 5·|IQ|. Option (c) quotes one leg of the joining triangle, not the hypotenuse. Option (e) is a single member’s distance — 17/5 = 3.4 for the vertical x = 3/5 — a real value of the sweep but not its maximum: the ceiling 3.6769553 exceeds it, which is exactly why the vertical member is not the farthest.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 8. exercises — 15 on the L1..L6 ladder                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Pencil, Fixed Points, Centroid Balance, Extremes, Demands',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Verify that 4x + y − 4 = 0 is a member of the pencil (2x + 3y − 6) + λ(x − y + 1) = 0, name its λ, and check that it passes the pencil’s common point.',
            solution: [
              'Match coefficients: (2x + 3y − 6) + λ(x − y + 1) = (2+λ)x + (3−λ)y + (λ−6). Demand 2+λ = 4, 3−λ = 1, λ−6 = −4.',
              'All three give the same λ: 4 − 2 = 2, 3 − 1 = 2, −4 + 6 = 2 — λ = 2 consistently, so the line IS the member at λ = 2.',
              'Certificate: (2x + 3y − 6) + 2(x − y + 1) = 2x + 3y − 6 + 2x − 2y + 2 = 4x + y − 4 — the combination reproduces the line exactly.',
              'Membership: 4(3/5) + 8/5 − 4 = 12/5 + 8/5 − 4 = 20/5 − 4 = 0 — the line passes I(3/5, 8/5), as every member must.',
              'The lesson: a candidate line is a member iff its coefficients fit the two-parameter pattern — three coefficient demands, one consistency check on λ.',
            ],
            answer: 'λ = 2: (2x + 3y − 6) + 2(x − y + 1) = 4x + y − 4, and 4(3/5) + 8/5 − 4 = 0 — the member passes I(3/5, 8/5).',
          },
          {
            q: 'Show that each of the lines x + y + 2 = 0, 2x + 3y + 5 = 0 and −x + 4y + 3 = 0 passes through one common point, and name the two-parameter family all three belong to.',
            solution: [
              'Substitute (−1, −1) into the first: −1 − 1 + 2 = 0 — exact.',
              'Substitute into the second: −2 − 3 + 5 = 0 — exact.',
              'Substitute into the third: 1 − 4 + 3 = 0 — exact. Three members, one heart.',
              'Name the family: each line has the form ax + by + (a + b) = 0 — (a, b) = (1, 1), (2, 3) and (−1, 4) respectively.',
              'Extract: ax + by + (a + b) = a(x + 1) + b(y + 1) = 0; vanishing for all (a, b) forces x = −1, y = −1 — the family’s fixed point, Equation (2.14).',
            ],
            answer: 'All three pass (−1, −1); they are members (a, b) = (1, 1), (2, 3), (−1, 4) of the family ax + by + (a + b) = 0 = a(x + 1) + b(y + 1) = 0, whose fixed point is (−1, −1).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Write the members of the pinned pencil at λ = −1, 0, 1, compute each slope, and verify each passes I(3/5, 8/5).',
            solution: [
              'λ = −1: (2−1)x + (3+1)y + (−1−6) = x + 4y − 7 = 0. Slope −1/4. Membership: 3/5 + 32/5 − 7 = 35/5 − 7 = 0.',
              'λ = 0: 2x + 3y − 6 = 0 — the first parent. Slope −2/3. Membership: 6/5 + 24/5 − 6 = 30/5 − 6 = 0.',
              'λ = 1: 3x + 2y − 5 = 0. Slope −3/2. Membership: 9/5 + 16/5 − 5 = 25/5 − 5 = 0.',
              'The slope census −1/4, −2/3, −3/2 descends as λ climbs — m(λ) = −(2+λ)/(3−λ) running 0.25, 0.6666667, 1.5 in magnitude.',
              'All three substitutions exact: the substitution certificate is cheap insurance — three lines, three zeros, one pivot.',
            ],
            answer: 'λ = −1: x + 4y − 7 = 0 (slope −1/4); λ = 0: 2x + 3y − 6 = 0 (slope −2/3); λ = 1: 3x + 2y − 5 = 0 (slope −3/2) — each reads exactly 0 at I(3/5, 8/5).',
          },
          {
            q: 'Extract the fixed point of the family a(x − 3) + b(y + 2) = 0 by the collect-by-parameter method, and verify it lies on the members (a, b) = (1, 0), (0, 1) and (2, 3).',
            solution: [
              'The family is already collected: a multiplies (x − 3), b multiplies (y + 2) — the weights sit on separate brackets.',
              'Vanishing for ALL (a, b) forces each bracket: x − 3 = 0 and y + 2 = 0 — the fixed point is (3, −2).',
              'Verify (1, 0): the member is x − 3 = 0 — the vertical line through (3, −2): 3 − 3 = 0.',
              'Verify (0, 1): the member is y + 2 = 0 — the horizontal line: −2 + 2 = 0.',
              'Verify (2, 3): the member is 2(x − 3) + 3(y + 2) = 2x + 3y = 0 — at (3, −2): 6 − 6 = 0. The axis-parallel members (a, b) = (1, 0) and (0, 1) are the family’s honest verticals and horizontals, and the diagonal (2, 3) passes the same heart.',
            ],
            answer: 'Fixed point (3, −2), forced by x − 3 = 0 and y + 2 = 0; verified on x − 3 = 0, y + 2 = 0 and 2x + 3y = 0.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Extract the fixed point of the pinned pencil (2x + 3y − 6) + λ(x − y + 1) = 0 itself by collecting by λ, and explain why the answer must coincide with the intersection of the two parents.',
            solution: [
              'Expand: (2+λ)x + (3−λ)y + (λ−6) = 0, then collect by λ: λ(x − y + 1) + (2x + 3y − 6) = 0.',
              'Force the brackets: x − y + 1 = 0 and 2x + 3y − 6 = 0.',
              'Solve: from the first, y = x + 1; substitute into the second: 2x + 3x + 3 = 6 → 5x = 3 → x = 3/5, y = 8/5.',
              'Fixed point: (3/5, 8/5) = (0.6, 1.6) — I.',
              'Why it must coincide: the pencil’s fixed point is the unique point on EVERY member; the parents’ intersection lies on every member by the substitution certificate; and two distinct members share only I — so the extraction cannot return anything else. The method recovers the construction, which is exactly what makes it trustworthy on families whose construction hid no such point.',
            ],
            answer: 'λ(x − y + 1) + (2x + 3y − 6) = 0 forces x − y + 1 = 0 and 2x + 3y − 6 = 0 — fixed point (3/5, 8/5) = I, the parents’ crossing as the certificate demands.',
          },
          {
            q: 'The intercept-sum family: the lines with intercepts a, b on the axes satisfying 1/a + 1/b = 1/2. Verify the three members 2x + y = 6, x + y = 4 and x + 2y = 6 all pass through one point, then extract that point by the collect method.',
            solution: [
              'Name the (a, b) pairs: 2x + y = 6 is x/3 + y/6 = 1 — (3, 6) with 1/3 + 1/6 = 1/2; x + y = 4 is x/4 + y/4 = 1 — (4, 4); x + 2y = 6 is x/6 + y/3 = 1 — (6, 3).',
              'Test (2, 2): 2·2 + 2 = 6; 2 + 2 = 4; 2 + 4 = 6 — three exact zeros, one common point.',
              'Extract in general: bx + ay = ab with ab = 2(a + b) gives bx + ay = 2a + 2b, i.e. b(x − 2) + a(y − 2) = 0.',
              'Force: the free weights a and b demand x − 2 = 0 and y − 2 = 0 — the fixed point is (2, 2).',
              'The reading: the constraint turned a two-parameter family into a one-parameter one, and its heart was never visible in the intercept form — the collect sweep exposed it.',
            ],
            answer: 'The three members pass (2, 2); in general b(x − 2) + a(y − 2) = 0 forces (2, 2) — the intercept-sum family’s fixed point.',
          },
          {
            q: 'For the triangle A(1, 1), B(4, 2), C(3, 5) and the line L: 2x − y + 3 = 0, compute L(A), L(B), L(C) and verify the centroid identity L(A) + L(B) + L(C) = 3·L(G).',
            solution: [
              'L(A) = 2·1 − 1 + 3 = 4. L(B) = 2·4 − 2 + 3 = 9. L(C) = 2·3 − 5 + 3 = 4.',
              'The sum: 4 + 9 + 4 = 17.',
              'The centroid: G = ((1+4+3)/3, (1+2+5)/3) = (8/3, 8/3) = (2.6666667, 2.6666667).',
              'L(G) = 2(8/3) − 8/3 + 3 = 16/3 − 8/3 + 9/3 = 17/3.',
              'Three times it: 3·(17/3) = 17 — equal to the vertex sum exactly. The nonzero sum also certifies the line misses G: only a zero sum would put it through the centroid.',
            ],
            answer: 'L(A) = 4, L(B) = 9, L(C) = 4, sum 17; L(G) = 17/3 and 3·L(G) = 17 — Equation (2.15) verified, and the line misses G.',
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'Find the member of the pinned pencil whose slope is 2; verify both the slope and the membership at I.',
            solution: [
              'The slope machine: m(λ) = −(2+λ)/(3−λ). Demand −(2+λ)/(3−λ) = 2.',
              'Clear the fraction: −(2+λ) = 2(3−λ) → −2 − λ = 6 − 2λ → λ = 8.',
              'Build the member: (2+8)x + (3−8)y + (8−6) = 10x − 5y + 2 = 0.',
              'Verify the slope: −10/(−5) = 2 exactly — the demand is met.',
              'Verify the membership: 10(3/5) − 5(8/5) + 2 = 6 − 8 + 2 = 0 — through I, a genuine pencil member. (The uniqueness is the slope census: m(λ) = 2 has exactly one solution because the demand is linear in λ after clearing.)',
            ],
            answer: 'λ = 8 builds 10x − 5y + 2 = 0: slope −10/(−5) = 2 and 10(3/5) − 5(8/5) + 2 = 0 — both verified.',
          },
          {
            q: 'Find the member of the pinned pencil perpendicular to the parent x − y + 1 = 0; verify the perpendicularity by the slope product and the membership at I.',
            solution: [
              'The parent x − y + 1 = 0 has slope 1, so the demanded member needs slope −1 (the product must be −1).',
              'The demand: −(2+λ)/(3−λ) = −1 → 2 + λ = 3 − λ → λ = 1/2.',
              'Build the member: (2 + 1/2)x + (3 − 1/2)y + (1/2 − 6) = (5/2)x + (5/2)y − (11/2) = 0 — multiply by 2: 5x + 5y − 11 = 0.',
              'Verify the perpendicularity: the member’s slope is −5/5 = −1, and (−1)·1 = −1 — the right angle is certified.',
              'Verify the membership: 5(3/5) + 5(8/5) − 11 = 3 + 8 − 11 = 0 — through I. The member is 5x + 5y = 11 in friendly costume: slope −1, intercepts 11/5 on both axes.',
            ],
            answer: 'λ = 1/2 builds 5x + 5y − 11 = 0: slope −1 times the parent’s 1 gives −1, and 5(3/5) + 5(8/5) − 11 = 0.',
          },
          {
            q: 'Find the member of the pinned pencil that passes Q(4, 3), state its distance from Q, and name the role this member plays in the distance sweep.',
            solution: [
              'The point demand (Equation 2.17): L₁(Q) = 2·4 + 3·3 − 6 = 11 and L₂(Q) = 4 − 3 + 1 = 2.',
              'Solve: λ = −L₁(Q)/L₂(Q) = −11/2 = −5.5.',
              'Build the member: (2 − 11/2)x + (3 + 11/2)y + (−11/2 − 6) = (−7/2)x + (17/2)y − (23/2) = 0 — multiply by −2: 7x − 17y + 23 = 0.',
              'Verify the demand: 7·4 − 17·3 + 23 = 28 − 51 + 23 = 0 — Q lies ON the member, so the distance is 0. Figure S4 draws the construction: the member through I and Q, its slope 7/17 matching IQ.',
              'Name the role: this is the NEAREST member — the sweep principle’s floor d = 0, attained uniquely by the member whose direction is IQ itself.',
            ],
            answer: 'λ = −11/2 builds 7x − 17y + 23 = 0 through Q(4, 3): distance 0 — the nearest member, the sweep’s floor.',
            figures: [
              {
                caption: 'Solved on the figure: the member through Q at λ = −11/2 — the green line 7x − 17y + 23 = 0 through I(3/5, 8/5) and Q(4, 3), the amber segment IQ, the λ-solver tagged λ = −L₁(Q)/L₂(Q) = −11/2, and the on-line verification 7·4 − 17·3 + 23 = 0 — drawn true to scale at 95 pixels per unit.',
                svg: cg203S4(),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Find the member of the pinned pencil farthest from Q(4, 3) end-to-end: the slope equation, the λ, the member’s equation, its distance from Q, and the identity that closes the argument.',
            solution: [
              'The sweep principle names the target: the member ⊥ to IQ at I. IQ’s slope: (3 − 8/5)/(4 − 3/5) = (7/5)/(17/5) = 7/17.',
              'The demand: member slope −17/7 → −(2+λ)/(3−λ) = −17/7 → (2+λ)/(3−λ) = 17/7 → 7(2+λ) = 17(3−λ) → 24λ = 37 → λ = 37/24 = 1.5416667.',
              'Build: (2 + 37/24)x + (3 − 37/24)y + (37/24 − 6) = (85/24)x + (35/24)y − (107/24) = 0 — times 24: 85x + 35y − 107 = 0.',
              'The distance: |85·4 + 35·3 − 107|/√(85² + 35²) = 338/√8450 = 338/(5√338) = √338/5 = 13√2/5 = 3.6769553.',
              'The closing identity: |IQ| = √((17/5)² + (7/5)²) = √(289 + 49)/5 = √338/5 — the same number, because the perpendicular from Q to the farthest member IS the segment IQ (it lands at the pivot). Figure S1 draws the whole construction.',
            ],
            answer: 'λ = 37/24 builds 85x + 35y − 107 = 0 at distance 13√2/5 = 3.6769553 = |IQ| from Q(4, 3) — the farthest member, the sweep’s ceiling.',
            figures: [
              {
                caption: 'Solved on the figure: the farthest-member construction — the violet member 85x + 35y − 107 = 0 through I perpendicular to the amber segment IQ, the right angle at I, the distance 13√2/5 = 3.6769553 priced along IQ, and the λ = 37/24 computation — drawn true to scale at 75 pixels per unit.',
                svg: cg203S1(),
              },
            ],
          },
          {
            q: 'Find the member of the pinned pencil that passes the centroid G(8/3, 8/3) of the pinned triangle A(1, 1), B(4, 2), C(3, 5), then verify the centroid identity’s zero-sum reading on it: the signed values at A, B, C must add to 0.',
            solution: [
              'The point demand at G: L₁(G) = 2(8/3) + 3(8/3) − 6 = 16/3 + 8 − 6 = 22/3, and L₂(G) = 8/3 − 8/3 + 1 = 1.',
              'Solve: λ = −L₁(G)/L₂(G) = −22/3 = −7.3333333.',
              'Build: (2 − 22/3)x + (3 + 22/3)y + (−22/3 − 6) = (−16/3)x + (31/3)y − (40/3) = 0 — times 3, signs cleared: 16x − 31y + 40 = 0.',
              'Verify the demand: 16(8/3) − 31(8/3) + 40 = (128 − 248)/3 + 40 = −40 + 40 = 0 — G lies on the member.',
              'The zero-sum reading: L(A) = 16 − 31 + 40 = 25, L(B) = 64 − 62 + 40 = 42, L(C) = 48 − 155 + 40 = −67 — and +25 + 42 − 67 = 0 exactly. The centroid identity certifies the membership a second way, no substitution at G needed.',
            ],
            answer: 'λ = −22/3 builds 16x − 31y + 40 = 0 through G(8/3, 8/3); the vertex values +25, +42, −67 sum to 0 — the balance beam confirms the centroid passage.',
          },
          {
            q: 'Find BOTH members of the pinned pencil at perpendicular distance exactly 1 from the origin. Report the λ equation, the surd roots, and verify the distance on one member.',
            solution: [
              'The distance demand: d(O, member) = |λ − 6|/√((2+λ)² + (3−λ)²) = 1 — the member’s constant is its census at O.',
              'Square and expand: (λ − 6)² = (2+λ)² + (3−λ)² → λ² − 12λ + 36 = 2λ² − 2λ + 13 → λ² + 10λ − 23 = 0.',
              'Solve: λ = (−10 ± √(100 + 92))/2 = −5 ± 4√3 — λ₁ = 1.9282032 and λ₂ = −11.9282032. TWO members: a distance demand is not a point demand.',
              'Verify on λ₁: the member is (−3 + 4√3)x + (8 − 4√3)y − (11 − 4√3) = 0 with constant −(11 − 4√3); the surd identity (11 − 4√3)² = 169 − 88√3 and (−3 + 4√3)² + (8 − 4√3)² = (57 + 24√3) + (112 − 64√3) = 169 − 88√3 — numerator squared EQUALS coefficient square, so the distance is exactly 1.',
              'The geometry: a line at distance 1 from O is tangent to the unit circle — both members pass I and both touch the circle r = 1, Figure S2 drawing the tangency at T₁ and T₂ with the radii perpendicular.',
            ],
            answer: 'λ = −5 ± 4√3 (1.9282032 and −11.9282032) build the two members at unit distance from O; the identity (11 ∓ 4√3)² = (−3 ± 4√3)² + (8 ∓ 4√3)² certifies both distances exactly.',
            figures: [
              {
                caption: 'Solved on the figure: the two unit-distance members — the green member at λ = −5 + 4√3 = 1.9282032 and the blue member at λ = −5 − 4√3 = −11.9282032 — both through I(3/5, 8/5), both tangent to the violet unit circle at T₁ and T₂ with right angles marked, drawn true to scale at 120 pixels per unit.',
                svg: cg203S2(),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Prove that the distances from Q(4, 3) to the members of the pinned pencil fill exactly the interval [0, 13√2/5], and identify the members attaining both ends.',
            solution: [
              'The sweep principle: every member passes I, so the distance from Q to any member is |IQ|·|sin θ| with θ the angle at I between IQ and the member — Equation (2.16), the right triangle with hypotenuse IQ.',
              'The sine sweep: as the member pivots through a half-turn, θ runs over [0°, 180°] and |sin θ| fills [0, 1] continuously — so d fills [0, |IQ|] with no gaps.',
              'The ceiling: |IQ| = √((17/5)² + (7/5)²) = √338/5 = 13√2/5 = 3.6769553, attained uniquely at θ = 90° — the member 85x + 35y − 107 = 0 (λ = 37/24), ⊥ to IQ at I.',
              'The floor: d = 0 exactly when the member contains Q — unique, the member 7x − 17y + 23 = 0 (λ = −11/2), whose direction is IQ itself.',
              'Every intermediate value twice: the two members making angles θ and 180° − θ with IQ share the same |sin θ| — symmetric about IQ, they deliver each intermediate distance as a pair. Figure S3 illustrates the sweep with six faint members between the two extremes.',
            ],
            answer: 'd(Q, member) = |IQ|·|sin θ| fills [0, 13√2/5] = [0, 3.6769553] exactly: floor 0 at 7x − 17y + 23 = 0 (through Q), ceiling 13√2/5 at 85x + 35y − 107 = 0 (⊥ to IQ) — both unique, intermediates in pairs.',
            figures: [
              {
                caption: 'Solved on the figure: the distance sweep — six faint members fanning through I(3/5, 8/5) between the green floor member through Q(4, 3) and the violet ceiling member perpendicular to the amber segment IQ, the sweep’s ceiling priced at 13√2/5 — drawn true to scale at 100 pixels per unit.',
                svg: cg203S3(),
              },
            ],
          },
          {
            q: 'A member of the pinned pencil cuts the axes at A(a, 0) and B(0, b). Derive the relation 8a + 3b = 5ab, verify it for the members 4x + y − 4 = 0 and x + 4y − 7 = 0, and read the two limit members (the vertical and the horizontal) off the relation.',
            solution: [
              'The intercept form: a member cutting the axes at (a, 0) and (0, b) is x/a + y/b = 1, i.e. bx + ay = ab.',
              'Impose the pivot: the member passes I(3/5, 8/5), so b(3/5) + a(8/5) = ab — multiply by 5: 3b + 8a = 5ab. The relation is forced.',
              'Verify on 4x + y − 4 = 0: intercepts a = 1 (x-axis at y = 0: 4x = 4) and b = 4 (y-axis: y = 4). The relation: 8·1 + 3·4 = 20 and 5·1·4 = 20 — exact.',
              'Verify on x + 4y − 7 = 0: intercepts a = 7 and b = 7/4. The relation: 8·7 + 3·(7/4) = 56 + 21/4 = 245/4 and 5·7·(7/4) = 245/4 — exact.',
              'The limits: let b → ∞ (the line flattens toward horizontal): 3b ≈ 5ab forces a = 3/5 — the vertical member x = 3/5 is the b → ∞ limit, its x-intercept 3/5 surviving while the y-intercept runs off the page. Let a → ∞: 8a ≈ 5ab forces b = 8/5 — the horizontal member y = 8/5. The relation remembers the whole pencil, extremes included.',
            ],
            answer: '8a + 3b = 5ab, verified at (a, b) = (1, 4) and (7, 7/4); the b → ∞ limit gives a = 3/5 (the vertical x = 3/5) and the a → ∞ limit gives b = 8/5 (the horizontal y = 8/5).',
          },
        ] },
/* >>> EXERCISE SETS APPEND ABOVE THIS LINE — KEEP CLOSED <<< */
      ],
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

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
  parts.push(cg204Txt(580, 206, 'new frame — dashed, letters X, Y', 11, c204.accent, 'middle', '700'))
  // footnotes
  parts.push(cg204Halo(380, 440, 'the move: origin O → O′(2, 3), both axes carried PARALLEL to themselves, unit and positive directions unchanged', 10.5, c204.ink, 'middle', '600'))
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
  parts.push(cg204Ticks(AX, AY, uA, [1, 2, 4, 5, 6, 7], false, c204.light, false))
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
  parts.push(cg204Ticks(BX, BY, uB, [-3, -2, -1, 1, 2, 4], true, c204.light, true))
  parts.push(cg204Ticks(BX, BY, uB, [1, 2, 4], false, c204.light, false))
  const Qx = BX - 1 * uB, Qy = BY - 1 * uB // (422, 300)
  parts.push(cg204Line(Qx, Qy, Qx, BY, c204.secondary, 1.8, '4 3'))
  parts.push(cg204Line(Qx, Qy, BX, Qy, c204.secondary, 1.8, '4 3'))
  parts.push(cg204RA(Qx, BY, -1, 0, 0, -1, 8))
  parts.push(cg204RA(BX, Qy, 1, 0, 0, 1, 8))
  parts.push(cg204Halo(Qx, BY - 8, 'x = −1', 10.5, c204.secondary, 'middle', '700'))
  parts.push(cg204Halo(Qx + 8, Qy - 8, 'y = 1', 10.5, c204.secondary, 'start', '700'))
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
  parts.push(cg204Halo(OX + 4 * u + 12, OY + 32, '(4, 0)', 11, c204.ink, 'start', '700'))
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
  parts.push(cg204Halo(380, 500, 'the coefficients 3 and 4 survive the move untouched; only the constant is re-addressed: −12 becomes 6, and 6 = ah + bk + c is the badge', 10.5, c204.ink, 'middle', '600'))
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
  parts.push(cg204Txt(380, 18, 'THE CONSTANT-KILL CHOICE — NEW ORIGIN ON THE LINE, CONSTANT ZERO', 13, c204.ink, 'middle', '700'))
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
  parts.push(cg204Axes(kX, kY, u, -3.1, 10.1, 2.8, 2.2, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Dot(kX, kY, c204.accent, 5))
  parts.push(cg204Halo(kX + 12, kY - 10, 'O′ (0, 3) — ON the line', 11.5, c204.accent, 'start', '700'))
  parts.push(cg204Halo(352, 244, '3X + 4Y = 0 — through the new origin now', 11.5, c204.accent, 'start', '700'))
  parts.push(cg204Badge(212, 148, '0', c204.emerald))
  parts.push(cg204Halo(236, 152, 'c′ = ah + bk + c = 0 + 12 − 12 = 0', 11, c204.ink, 'start', '700'))
  // second candidate (4, 0): also on the line; its X-axis lies along the old x-axis
  parts.push(cg204Line(OX + 4 * u, OY - 2.2 * u, OX + 4 * u, OY + 2.2 * u, c204.light, 1.8, '6 5'))
  parts.push(cg204Dot(OX + 4 * u, OY, c204.amber, 5))
  parts.push(cg204Halo(OX + 4 * u + 12, OY + 38, '(4, 0) also lies on L: 12 − 12 = 0 — it kills the constant too', 10.5, c204.ink, 'start', '700'))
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
  parts.push(cg204Halo(148, 276, 'd = 6/5 = 1.2000000', 11.5, c204.amber, 'middle', '700'))
  parts.push(cg204Halo(fX + 12, fY + 16, 'foot F (1.28, 2.04) old = (−0.72, −0.96) new', 10.5, c204.ink, 'start', '700'))
  // badge
  parts.push(cg204Badge(322, 148, '6/5', c204.amber))
  parts.push(cg204Halo(346, 152, 'same number in both frames', 10.5, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Halo(380, 492, 'the SAME perpendicular drop, priced twice: old frame |3·2 + 4·3 − 12|/5 = 6/5; new frame |3·0 + 4·0 + 6|/5 = 6/5', 10.5, c204.ink, 'middle', '600'))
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
  parts.push(cg204Txt(380, 18, 'THE INTERCEPT RE-READ — 3X + 4Y + 6 = 0 CUTS THE NEW AXES', 13, c204.ink, 'middle', '700'))
  // old frame (modest) + ticks
  parts.push(cg204Axes(OX, OY, u, -2.5, 9.8, 2.2, 5.0, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 8, 9], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // new frame (emphasised) + ticks
  parts.push(cg204Axes(nX, nY, u, -5.1, 10.1, 3.1, 2.6, c204.accent, '7 5', 'X', 'Y'))
  parts.push(cg204Ticks(nX, nY, u, [-1, 1, 2, 3, 4, 5], true, c204.light, false))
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
  parts.push(cg204Halo(iX + 20, iY - 62, '(−2, 0) — on the new X-axis', 11, c204.ink, 'start', '700'))
  parts.push(cg204Dot(jX, jY, c204.amber, 5.5))
  parts.push(cg204Halo(jX + 12, jY + 44, '(0, −1.5) — on the new Y-axis', 11, c204.ink, 'start', '700'))
  // the reading arrows along the new axes
  parts.push(cg204Arrow(nX - 6, nY, iX + 6, nY, c204.amber, 2.2))
  parts.push(cg204Halo((nX + iX) / 2, nY - 28, 'X = −2', 11, c204.amber, 'middle'))
  parts.push(cg204Arrow(nX, nY + 6, jX, jY - 6, c204.amber, 2.2))
  parts.push(cg204Halo(nX + 10, (nY + jY) / 2 + 4, 'Y = −1.5', 11, c204.amber, 'start'))
  // the old x-intercept, re-addressed but NOT a new intercept
  parts.push(cg204Dot(OX + 4 * u, OY, c204.light, 5))
  parts.push(cg204Halo(OX + 4 * u + 12, OY + 38, 'old x-intercept (4, 0) reads (2, −3) new — on the line, on NO new axis', 10.5, c204.ink, 'start', '700'))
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
  parts.push(cg204Txt(380, 18, 'THE INVARIANTS PANEL — ONE SLOPE TRIANGLE, BOTH FRAMES: m = −3/4', 13, c204.ink, 'middle', '700'))
  // old frame + ticks
  parts.push(cg204Axes(OX, OY, u, -2.5, 10.2, 3.4, 4.7, c204.structure, '', 'x', 'y'))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4, 5, 6, 7, 9, 10], true, c204.light, true))
  parts.push(cg204Ticks(OX, OY, u, [1, 2, 3, 4], false, c204.light, false))
  parts.push(cg204Dot(OX, OY, c204.ink, 4.5))
  parts.push(cg204Txt(OX - 10, OY + 18, 'O', 12.5, c204.ink, 'end', '700'))
  // new frame dashed
  parts.push(cg204Axes(nX, nY, u, -4.1, 9.1, 2.9, 2.5, c204.accent, '7 5', 'X', 'Y'))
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
  parts.push(cg204Halo((t1x + t2x) / 2, t1y + 36, 'run: Δx = 4 = ΔX (the axes are parallel)', 11, c204.ink, 'middle', '700'))
  parts.push(cg204Halo(t2x + 10, (t2y + t3y) / 2, 'rise: Δy = −3 = ΔY', 11, c204.ink, 'start', '700'))
  parts.push(cg204Halo(440, 208, 'm = rise/run = −3/4 in BOTH frames', 11.5, c204.emerald, 'middle', '700'))
  // footnotes
  parts.push(cg204Halo(380, 480, 'translation carries the axes parallel to themselves: horizontal stays horizontal, so the run 4 is ΔX = 4 as well, and the rise −3 is ΔY = −3', 10.5, c204.ink, 'middle', '600'))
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
  parts.push(cg204Halo(96, 264, 'd(O, L) = 12/5 = 2.4', 11, c204.amber, 'end', '700'))
  parts.push(cg204Halo(196, 388, 'the line avoids its origin: constant −12, distance 2.4', 10.5, c204.ink, 'middle', '600'))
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
  parts.push(cg204Halo(kX + 26, kY + 4, 'O′ (0, 3) — ON the line', 11, c204.accent, 'start', '700'))
  // the line through the new origin
  parts.push(cg204Line(kX - 3 * uR, kY - 2.25 * uR, kX + 5.5 * uR, kY + 4.125 * uR, c204.emerald, 2.8))
  parts.push(cg204Badge(520, 206, '0', c204.emerald))
  parts.push(cg204Halo(544, 210, 'no constant term', 10.5, c204.ink, 'start', '700'))
  parts.push(cg204Halo(566, 388, 'the same line now passes THROUGH its origin: constant 0', 10.5, c204.ink, 'middle', '600'))
  // footnote
  parts.push(cg204Halo(380, 422, 'the uses map: shift the frame until the equation confesses — the conic chapters run the same play', 10.5, c204.ink, 'middle', '600'))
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
  parts.push(cg204Halo(c2x + 12, c2y + 40, 'origin (4, 0): 12 − 12 = 0 — its new X-axis IS the old x-axis', 10.5, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Halo(380, 434, 'both candidates satisfy 3x + 4y − 12 = 0, so both promotions give ah + bk + c = 0 and the constant-free form 3X + 4Y = 0 in their own frames', 10.5, c204.ink, 'middle', '600'))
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
  parts.push(cg204Halo(66, 78, 'L:  3x + 4y − 12 = 0', 11.5, c204.emerald, 'start', '700'))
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
  parts.push(cg204Halo(qx + 12, qy + 22, 'Q (−1, 1) = (−3, −2) new', 11, c204.ink, 'start', '700'))
  parts.push(cg204Halo(96, 236, 'd = 11/5 = 2.2', 11.5, c204.amber, 'middle', '700'))
  parts.push(cg204Halo(fX + 10, fY + 18, 'foot (0.32, 2.76) old = (−1.68, −0.24) new', 10.5, c204.ink, 'start', '700'))
  // footnotes
  parts.push(cg204Halo(380, 434, 'old frame: |3·(−1) + 4·1 − 12|/5 = 11/5 = 2.2; new frame: |3·(−3) + 4·(−2) + 6|/5 = 11/5 = 2.2 — the census keeping score', 10.5, c204.ink, 'middle', '600'))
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

/* ------------------------------------------------------------------ */
/* DLD slate palette (the binding list for this seat)                  */
/* ------------------------------------------------------------------ */
const cg205c = {
  ink: '#1e293b', // primary text — dark slate ink
  mid: '#334155', // second-level labels, computed values
  sub: '#64748b', // secondary text, footnotes
  light: '#94a3b8', // faint grids, dashed guides, connectors
  panel: '#e2e8f0', // panel fills, tints
  blue: '#2563eb', // structure strokes, the old axes
  green: '#059669', // emerald — the spine line, invariants
  violet: '#7c3aed', // accent — the NEW (rotated) axes
  amber: '#d97706', // connectors, key pinned values, drops
  red: '#dc2626', // warnings, right angles, verdicts
  white: '#ffffff', // only inside filled pills / paint-order halo
}
const cg205f = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg205 SVG helpers (plain text only — no $; minus is U+2212; the     */
/* halo strokes white BEHIND the glyph via paint-order; badges: disc   */
/* r >= 17, digits >= 10.5, dark digit, colour carried by the RING)    */
/* ------------------------------------------------------------------ */
const cg205Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg205c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg205f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg205Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg205c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${cg205f}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg205c.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg205Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg205c.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg205Dot = (x: number, y: number, color = cg205c.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg205Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.4, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg205Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg205Circ = (cx: number, cy: number, r: number, color = cg205c.blue, w = 2.4, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);    */
/** sweep 1 = clockwise on screen; ccw = true flips to the other way   */
const cg205Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = cg205c.amber, w = 1.8, ccw = false,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r = 17, digit 11.5, dark digit,        */
/** colour carried by the RING, never by the digit                     */
const cg205Badge = (x: number, y: number, s: string, ring = cg205c.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${cg205c.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg205f}" font-size="11.5" fill="${cg205c.ink}" text-anchor="middle" font-weight="700">${s}</text>`

/** pill badge — for longer labels: white disc, coloured ring, dark text */
const cg205Pill = (x: number, y: number, s: string, ring = cg205c.violet, size = 11): string => {
  const w = s.length * size * 0.62 + 18
  return `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - 12).toFixed(1)}" width="${w.toFixed(1)}" height="24" rx="12" fill="${cg205c.white}" stroke="${ring}" stroke-width="2.4"/>` +
    `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${cg205f}" font-size="${size}" fill="${cg205c.ink}" text-anchor="middle" font-weight="700">${s}</text>`
}

const cg205RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 11, color = cg205c.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg205Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg205Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg205c.violet, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg205Line(sx, sy, ex, ey, color, w, dash) + cg205Head(x2, y2, ux, uy, color) +
    (both ? cg205Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>            */
const cg205Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the rotation frame: old axes solid blue, new axes  */
/* dashed violet turned 30°, the θ arc; O (230,330), u = 56            */
/* ------------------------------------------------------------------ */
const cg205F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 230, OY = 330
  const c = 0.8660254, s = 0.5 // cos 30°, sin 30°
  parts.push(cg205Txt(380, 18, 'THE ROTATION FRAME — OLD AXES SOLID, NEW AXES DASHED AT 30° (u = 56 px)', 13, cg205c.ink, 'middle', '700'))
  // old axes (solid blue) with arrowheads
  parts.push(cg205Line(60, OY, 706, OY, cg205c.blue, 2.8))
  parts.push(cg205Head(710, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 388, OX, 66, cg205c.blue, 2.8))
  parts.push(cg205Head(OX, 62, 0, -1, cg205c.blue))
  parts.push(cg205Txt(700, OY + 20, 'x (old, solid)', 11.5, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(248, 76, 'y (old, solid)', 11.5, cg205c.mid, 'start', '700'))
  // new axes (dashed violet) at 30°
  parts.push(cg205Arrow(OX, OY, OX + 340 * c, OY - 340 * s, cg205c.violet, 2.4, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 200 * s, OY - 200 * c, cg205c.violet, 2.4, '7 5'))
  parts.push(cg205Halo(600, 148, 'X (new, dashed)', 11.5, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(96, 120, 'Y (new, dashed)', 11.5, cg205c.violet, 'middle', '700'))
  // the origin and the theta arc
  parts.push(cg205Dot(OX, OY, cg205c.ink, 4.5))
  parts.push(cg205Txt(212, OY + 20, 'O (same origin)', 11.5, cg205c.ink, 'end', '700'))
  parts.push(cg205Arc(OX, OY, 64, 0, -30, cg205c.amber, 2, true))
  parts.push(cg205Txt(316, 310, 'θ = 30°', 11.5, cg205c.amber, 'middle', '700'))
  // a witness point read twice
  const Px = OX + 4 * 56, Py = OY - 2 * 56 // (4, 2)
  parts.push(cg205Dot(Px, Py, cg205c.amber, 5.5))
  parts.push(cg205Halo(Px + 14, Py - 8, 'P (4, 2) — the same point, two frames', 11.5, cg205c.ink, 'start', '700'))
  // footnotes
  parts.push(cg205Txt(380, 408, 'a rotation of axes turns the FRAME, not the points: both axes spin together about the SAME origin through the SAME angle θ', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 424, 'counterclockwise is the positive sense; the new axes are the old machine\u2019s basis vectors (cos θ, sin θ) and (−sin θ, cos θ)', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 440, 'every point of the plane is re-addressed at once — Figure F2 reads P(4, 2) in the 30° frame', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the re-address panel: P(4,2) read in the 30°       */
/* frame — projections onto both new axes; O (150,350), u = 56         */
/* ------------------------------------------------------------------ */
const cg205F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 150, OY = 350, u = 56
  const c = 0.8660254, s = 0.5
  parts.push(cg205Txt(380, 18, 'RE-ADDRESSING P(4, 2) IN THE 30° FRAME — PROJECTIONS ONTO THE NEW AXES', 13, cg205c.ink, 'middle', '700'))
  // old axes
  parts.push(cg205Line(56, OY, 706, OY, cg205c.blue, 2.4))
  parts.push(cg205Head(710, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 402, OX, 78, cg205c.blue, 2.4))
  parts.push(cg205Head(OX, 74, 0, -1, cg205c.blue))
  parts.push(cg205Txt(698, OY + 20, 'x', 12, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(OX + 12, 88, 'y', 12, cg205c.mid, 'start', '700'))
  // new axes (dashed violet)
  parts.push(cg205Arrow(OX, OY, OX + 400 * c, OY - 400 * s, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 210 * s, OY - 210 * c, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Halo(592, 130, 'X (new)', 11.5, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(96, 132, 'Y (new)', 11.5, cg205c.violet, 'middle', '700'))
  // old drops (faint)
  const Px = OX + 4 * u, Py = OY - 2 * u // (374, 238)
  parts.push(cg205Line(Px, Py, Px, OY, cg205c.light, 1.6, '3 4'))
  parts.push(cg205Line(Px, Py, OX, Py, cg205c.light, 1.6, '3 4'))
  parts.push(cg205Txt(Px + 4, OY + 16, '4', 10.5, cg205c.light, 'middle'))
  parts.push(cg205Txt(OX - 12, Py + 4, '2', 10.5, cg205c.light, 'end'))
  // projection feet on the new axes
  const FX = OX + 4.4641016 * u * c, FY = OY - 4.4641016 * u * s // (366.3, 225.0)
  const GX = OX + 0.2679492 * u * s, GY = OY + 0.2679492 * u * c // (157.5, 363.0)
  parts.push(cg205Line(Px, Py, FX, FY, cg205c.amber, 2, '5 4'))
  parts.push(cg205Line(Px, Py, GX, GY, cg205c.amber, 2, '5 4'))
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4.5))
  parts.push(cg205Dot(GX, GY, cg205c.violet, 4.5))
  parts.push(cg205Halo(FX + 22, FY + 30, 'X = 4.4641016', 11, cg205c.violet, 'start', '700'))
  parts.push(cg205Halo(GX - 6, GY + 26, 'Y = −0.2679492', 11, cg205c.violet, 'middle', '700'))
  // the point and the theta wedge
  parts.push(cg205Dot(Px, Py, cg205c.ink, 5.5))
  parts.push(cg205Halo(Px + 16, Py - 6, 'P', 12.5, cg205c.ink, 'start', '700'))
  parts.push(cg205Pill(480, 320, 'old (4, 2)  →  new (4.4641016, −0.2679492)', cg205c.amber, 11))
  parts.push(cg205Arc(OX, OY, 40, 0, -30, cg205c.amber, 1.8, true))
  parts.push(cg205Badge(206, 312, 'θ', cg205c.amber))
  // right angles: between the projections and the new axes
  parts.push(cg205RA(FX, FY, -c, s, s, c, 9, cg205c.red))
  // footnotes
  parts.push(cg205Halo(380, 402, 'the amber drops run PARALLEL to the new axes: one lands on the new X-axis at 4.4641016, the other on the new Y-axis at −0.2679492', 10.5, cg205c.ink, 'middle', '600'))
  parts.push(cg205Txt(380, 418, 'round trip: X cos 30° − Y sin 30° = 4.4641016 × 0.8660254 + 0.2679492 × 0.5 = 4 — the old address returns exactly', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 434, 'the point never moved; the FRAME turned — the new address is a reading, not a relocation', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 446, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the collapse: x − y = 0 becomes Y = 0 at 45°;      */
/* the emerald line lying along the new X-axis; O (200,310), u = 56    */
/* ------------------------------------------------------------------ */
const cg205F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 200, OY = 310, u = 56
  const q = 0.7071068 // cos 45° = sin 45° = 1/√2
  parts.push(cg205Txt(380, 18, 'THE COLLAPSE — x − y = 0 READS Y = 0 IN THE 45° FRAME', 13, cg205c.ink, 'middle', '700'))
  // old axes
  parts.push(cg205Line(60, OY, 700, OY, cg205c.blue, 2.4))
  parts.push(cg205Head(704, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 372, OX, 72, cg205c.blue, 2.4))
  parts.push(cg205Head(OX, 68, 0, -1, cg205c.blue))
  parts.push(cg205Txt(694, OY + 20, 'x', 12, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(OX + 12, 84, 'y', 12, cg205c.mid, 'start', '700'))
  // new axes (dashed violet at 45°)
  parts.push(cg205Arrow(OX, OY, OX + 250 * q, OY - 250 * q, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 150 * q, OY - 150 * q, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Halo(404, 118, 'X (new)', 11.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Halo(88, 196, 'Y (new)', 11.5, cg205c.violet, 'middle', '700'))
  // the line y = x drawn ON the new X-axis (emerald, heavy)
  parts.push(cg205Line(OX - 1.8 * u * q, OY + 1.8 * u * q, OX + 6.6 * u * q, OY - 6.6 * u * q, cg205c.green, 4))
  parts.push(cg205Halo(560, 108, 'y = x — now the new X-axis itself', 11.5, cg205c.green, 'middle', '700'))
  // the 45° arc
  parts.push(cg205Arc(OX, OY, 44, 0, -45, cg205c.amber, 1.8, true))
  parts.push(cg205Txt(262, 288, 'θ = 45°', 11, cg205c.amber, 'middle', '700'))
  // the witness (2, 2)
  const Px = OX + 2 * u, Py = OY - 2 * u // (312, 198)
  parts.push(cg205Dot(Px, Py, cg205c.amber, 5.5))
  parts.push(cg205Line(Px, Py, 428, 223, cg205c.light, 1.2))
  parts.push(cg205Pill(530, 232, '(2, 2) reads (2.8284271, 0.0000000)', cg205c.amber, 11))
  parts.push(cg205Halo(Px - 14, Py - 10, '(2, 2)', 11.5, cg205c.ink, 'end', '700'))
  // footnotes
  parts.push(cg205Txt(380, 400, 'substitute the forward machine: (X cos 45° − Y sin 45°) − (X sin 45° + Y cos 45°) = −√2·Y = 0 — the X-terms annihilate in pairs', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 416, 'every point of y = x now carries ordinate 0: the line has BECOME the new X-axis — the frame was chosen to lie along it', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 432, 'the pinned witness: (2, 2) reads (2.8284271, 0.0000000) — on the new axis, zero ordinate, abscissa 4/√2 = 2.8284271', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 444, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — x + y = 1 becomes X = 0.7071068 at 45°: a line     */
/* parallel to the new Y-axis; the amber drop = the origin distance;   */
/* O (240,330), u = 150                                                */
/* ------------------------------------------------------------------ */
const cg205F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 240, OY = 330, u = 150
  const q = 0.7071068
  parts.push(cg205Txt(380, 18, 'THE SECOND READING — x + y = 1 READS X = 0.7071068 IN THE 45° FRAME', 13, cg205c.ink, 'middle', '700'))
  // old axes
  parts.push(cg205Line(70, OY, 700, OY, cg205c.blue, 2.4))
  parts.push(cg205Head(704, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 440, OX, 84, cg205c.blue, 2.4))
  parts.push(cg205Head(OX, 80, 0, -1, cg205c.blue))
  parts.push(cg205Txt(694, OY + 20, 'x', 12, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(OX + 12, 94, 'y', 12, cg205c.mid, 'start', '700'))
  // new axes (dashed violet at 45°)
  parts.push(cg205Arrow(OX, OY, OX + 210 * q, OY - 210 * q, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 150 * q, OY - 150 * q, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Halo(404, 168, 'X (new)', 11.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Halo(124, 214, 'Y (new)', 11.5, cg205c.violet, 'middle', '700'))
  // the line x + y = 1 through the old intercepts
  parts.push(cg205Line(150, 90, 480, 420, cg205c.green, 3.5))
  parts.push(cg205Halo(520, 404, 'x + y = 1 (slope −1)', 11.5, cg205c.green, 'middle', '700'))
  // the perpendicular drop from O along the new X direction
  const FX = OX + q * u * q, FY = OY - q * u * q // (315, 255)
  parts.push(cg205Line(OX, OY, FX, FY, cg205c.amber, 2.6))
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4.5))
  parts.push(cg205RA(FX, FY, -q, q, q, q, 9, cg205c.red))
  parts.push(cg205Pill(360, 220, 'X = 0.7071068 = 1/√2', cg205c.violet, 11))
  parts.push(cg205Txt(290, 320, '45°', 11, cg205c.amber, 'middle', '700'))
  parts.push(cg205Arc(OX, OY, 40, 0, -45, cg205c.amber, 1.8, true))
  // old intercepts
  parts.push(cg205Dot(OX + u, OY, cg205c.green, 4.5))
  parts.push(cg205Halo(OX + u + 10, OY + 18, '(1, 0)', 11, cg205c.ink, 'start', '700'))
  parts.push(cg205Dot(OX, OY - u, cg205c.green, 4.5))
  parts.push(cg205Halo(OX - 12, OY - u - 8, '(0, 1)', 11, cg205c.ink, 'end', '700'))
  // footnotes
  parts.push(cg205Txt(380, 456, 'substitute: (X cos 45° − Y sin 45°) + (X sin 45° + Y cos 45°) = √2·X = 1 — this time the Y-terms annihilate', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 472, 'the reading X = 0.7071068 says: a line parallel to the new Y-axis, sitting 0.7071068 units along the new X-axis', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 488, 'the amber drop is the perpendicular distance 1/√2 = 0.7071068 — the SAME number the old frame gave, the first invariant of Figure F6', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 500, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the intercept invariant: L in both frames, the     */
/* intercept triangle, the rotated intercepts, the 25/144 badge;       */
/* O (250,340), u = 48                                                 */
/* ------------------------------------------------------------------ */
const cg205F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 250, OY = 340, u = 48
  const c = 0.8660254, s = 0.5
  parts.push(cg205Txt(380, 18, 'THE INTERCEPT INVARIANT — 1/a² + 1/b² READS 25/144 IN BOTH FRAMES', 13, cg205c.ink, 'middle', '700'))
  // old axes
  parts.push(cg205Line(70, OY, 720, OY, cg205c.blue, 2.4))
  parts.push(cg205Head(724, OY, 1, 0, cg205c.blue))
  parts.push(cg205Line(OX, 396, OX, 76, cg205c.blue, 2.4))
  parts.push(cg205Head(OX, 72, 0, -1, cg205c.blue))
  parts.push(cg205Txt(714, OY + 20, 'x', 12, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(OX + 12, 88, 'y', 12, cg205c.mid, 'start', '700'))
  // new axes (dashed violet at 30°)
  parts.push(cg205Arrow(OX, OY, OX + 300 * c, OY - 300 * s, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 150 * s, OY - 150 * c, cg205c.violet, 2.2, '7 5'))
  parts.push(cg205Halo(536, 180, 'X (new)', 11.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Halo(90, 76, 'Y (new)', 11.5, cg205c.violet, 'middle', '700'))
  // the intercept triangle (old frame)
  parts.push(cg205Poly([[OX, OY], [OX + 4 * u, OY], [OX, OY - 3 * u]], cg205c.panel, 0.4, cg205c.light, 1.4))
  // the spine line L
  parts.push(cg205Line(480.4, 368.8, 96.4, 80.8, cg205c.green, 3.2))
  parts.push(cg205Halo(494, 374, 'L: 3x + 4y = 12', 11.5, cg205c.green, 'start', '700'))
  // old intercepts
  parts.push(cg205Dot(OX + 4 * u, OY, cg205c.green, 4.5))
  parts.push(cg205Halo(OX + 4 * u + 10, OY - 10, 'a = 4', 11, cg205c.ink, 'start', '700'))
  parts.push(cg205Dot(OX, OY - 3 * u, cg205c.green, 4.5))
  parts.push(cg205Halo(OX - 12, OY - 3 * u - 8, 'b = 3', 11, cg205c.ink, 'end', '700'))
  // rotated intercepts on the new axes
  const FX = OX + 2.6097871 * u * c, FY = OY - 2.6097871 * u * s // (358.5, 277.4)
  const GX = OX - 6.1096635 * u * s, GY = OY - 6.1096635 * u * c // (103.4, 86.0)
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4.5))
  parts.push(cg205Halo(FX + 12, FY + 18, 'A′ = 2.6097871', 11, cg205c.violet, 'start', '700'))
  parts.push(cg205Dot(GX, GY, cg205c.violet, 4.5))
  parts.push(cg205Halo(GX + 14, GY - 4, 'B′ = 6.1096635', 11, cg205c.violet, 'start', '700'))
  // the invariant badge
  parts.push(cg205Pill(322, 272, '25/144', cg205c.green, 11.5))
  parts.push(cg205Arc(OX, OY, 40, 0, -30, cg205c.amber, 1.8, true))
  parts.push(cg205Txt(304, 320, '30°', 11, cg205c.amber, 'middle', '700'))
  // footnotes
  parts.push(cg205Txt(380, 420, 'old frame: 1/4² + 1/3² = 1/16 + 1/9 = 25/144 = 0.1736111 — the pinned reading of the spine line', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 436, 'new frame: 1/2.6097871² + 1/6.1096635² = (4.5980762² + 1.9641016²)/144 = 25.0000000/144 = 25/144 again', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 452, 'the intercepts MOVED (4 → 2.6097871, 3 → 6.1096635); their reciprocal squares did not — Equation (2.28)', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 464, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the origin-distance invariance: the same 12/5      */
/* drop in the old frame and the 30° frame (two panels)                */
/* ------------------------------------------------------------------ */
const cg205F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const c = 0.8660254, s = 0.5
  parts.push(cg205Txt(380, 18, 'THE ORIGIN DISTANCE DOES NOT MOVE — d(O, L) = 12/5 = 2.4 IN EVERY ROTATED FRAME', 13, cg205c.ink, 'middle', '700'))
  // panels
  parts.push(cg205Rect(30, 56, 330, 272, cg205c.panel, 0.25, cg205c.light, 1.4))
  parts.push(cg205Rect(400, 56, 330, 272, cg205c.panel, 0.25, cg205c.light, 1.4))
  parts.push(cg205Txt(195, 76, 'OLD FRAME — O READS 2.4', 11.5, cg205c.mid, 'middle', '700'))
  parts.push(cg205Txt(600, 76, 'NEW FRAME (30°) — O READS 2.4', 11.5, cg205c.mid, 'middle', '700'))
  // left panel: O (150,240), u = 40
  const L1x = 90, L1y = 75, L2x = 342, L2y = 264
  const FOx = 150, FOy = 240, FFx = 207.6, FFy = 163.2
  parts.push(cg205Line(70, FOy, 350, FOy, cg205c.blue, 2))
  parts.push(cg205Line(FOx, 320, FOx, 100, cg205c.blue, 2))
  parts.push(cg205Line(L1x, L1y, L2x, L2y, cg205c.green, 3))
  parts.push(cg205Dot(310, FOy, cg205c.green, 3.5))
  parts.push(cg205Dot(FOx, 120, cg205c.green, 3.5))
  parts.push(cg205Line(FOx, FOy, FFx, FFy, cg205c.amber, 2.6))
  parts.push(cg205Dot(FFx, FFy, cg205c.violet, 4))
  parts.push(cg205RA(FFx, FFy, -0.6, 0.8, 0.8, 0.6, 8, cg205c.red))
  parts.push(cg205Txt(FOx - 12, FOy + 16, 'O', 11.5, cg205c.ink, 'end', '700'))
  parts.push(cg205Txt(322, 250, 'L', 11.5, cg205c.green, 'start', '700'))
  parts.push(cg205Halo(238, 148, 'd = 12/5 = 2.4', 11, cg205c.amber, 'start', '700'))
  // right panel: O (520,240), u = 40
  const R1x = 460, R1y = 75, R2x = 712, R2y = 264
  const GOx = 520, GOy = 240, GFx = 577.6, GFy = 163.2
  parts.push(cg205Line(440, GOy, 720, GOy, cg205c.blue, 2))
  parts.push(cg205Line(GOx, 320, GOx, 100, cg205c.blue, 2))
  parts.push(cg205Arrow(GOx, GOy, GOx + 120 * c, GOy - 120 * s, cg205c.violet, 1.8, '6 4'))
  parts.push(cg205Arrow(GOx, GOy, GOx - 90 * s, GOy - 90 * c, cg205c.violet, 1.8, '6 4'))
  parts.push(cg205Line(R1x, R1y, R2x, R2y, cg205c.green, 3))
  parts.push(cg205Line(GOx, GOy, GFx, GFy, cg205c.amber, 2.6))
  parts.push(cg205Dot(GFx, GFy, cg205c.violet, 4))
  parts.push(cg205RA(GFx, GFy, -0.6, 0.8, 0.8, 0.6, 8, cg205c.red))
  parts.push(cg205Txt(GOx - 12, GOy + 16, 'O', 11.5, cg205c.ink, 'end', '700'))
  parts.push(cg205Txt(694, 250, 'L', 11.5, cg205c.green, 'start', '700'))
  parts.push(cg205Halo(608, 148, 'd = 12/5 = 2.4', 11, cg205c.amber, 'start', '700'))
  parts.push(cg205Txt(640, 118, 'frame turned 30°', 10.5, cg205c.violet, 'middle', '700'))
  // footnotes
  parts.push(cg205Txt(380, 348, 'rotation is an ISOMETRY: the perpendicular drop from O to L is one and the same segment in both panels — only the dashed frame around it has turned', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 364, 'the algebra guarantees it: A² + B² = a² + b² = 25 (Equation (2.26)), so |c|/√(A² + B²) = 12/5 = 2.4000000 survives every θ', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 376, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the invariant census: what survives vs what        */
/* changes, two columns of pills                                       */
/* ------------------------------------------------------------------ */
const cg205F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(cg205Txt(380, 18, 'THE INVARIANT CENSUS — WHAT A ROTATION OF AXES CANNOT TOUCH, AND WHAT IT RE-PRICES', 13, cg205c.ink, 'middle', '700'))
  // panels
  parts.push(cg205Rect(40, 56, 320, 296, cg205c.panel, 0.3, cg205c.green, 2.4))
  parts.push(cg205Rect(400, 56, 320, 296, cg205c.panel, 0.3, cg205c.violet, 2.4))
  parts.push(cg205Txt(200, 84, 'WHAT SURVIVES — INVARIANTS', 11.5, cg205c.green, 'middle', '700'))
  parts.push(cg205Txt(560, 84, 'WHAT CHANGES — FRAME-BOUND', 11.5, cg205c.violet, 'middle', '700'))
  // left column pills
  const L: string[] = [
    'distances between points',
    'the angle between two lines',
    'parallelism and perpendicularity',
    'the degree of the equation',
    'the origin distance p',
    'the sum 1/a² + 1/b²',
  ]
  L.forEach((s, i) => parts.push(cg205Pill(200, 122 + i * 40, s, cg205c.green, 10.5)))
  // right column pills
  const R: string[] = [
    'the slope of a line',
    'the intercepts a and b',
    'the coefficients a, b, c',
    'the addresses (x, y) of points',
    'which axis a line hugs',
    'the equation\u2019s written form',
  ]
  R.forEach((s, i) => parts.push(cg205Pill(560, 122 + i * 40, s, cg205c.violet, 10.5)))
  // the sorting arrow between panels
  parts.push(cg205Arrow(366, 204, 394, 204, cg205c.amber, 2.2, '', true))
  // footnotes
  parts.push(cg205Txt(380, 374, 'the census is the isometry theorem wearing a list: rotation preserves the dot product, so length, angle and rightness all survive', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 390, 'slopes and intercepts are ADDRESS readings: they belong to the frame, not to the line — one line, six equations, one geometry', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(380, 406, 'the degree survives because the substitution is linear: a FIRST-degree equation can never grow an XY term under a rotation', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 418, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — THE CHAPTER SYNTHESIS MAP: five stations 2.1→2.5,  */
/* the spine line with its five readings, the handoff to ch. 3         */
/* ------------------------------------------------------------------ */
const cg205F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(cg205Txt(380, 18, 'THE CHAPTER SYNTHESIS MAP — FIVE LESSONS, ONE LINE, ONE HANDOFF', 13, cg205c.ink, 'middle', '700'))
  // the five stations (flow 2.1 → 2.5)
  const SX = [100, 240, 380, 520, 660]
  const rings = [cg205c.blue, cg205c.green, cg205c.violet, cg205c.amber, cg205c.red]
  const caps: string[][] = [
    ['Slope and the Forms', 'of a Line\u2019s Equation'],
    ['Angles, Distances', 'and Concurrency'],
    ['The Family', 'of Lines'],
    ['Shifting the Axes', 'to the Origin'],
    ['Rotation and', 'the Invariants'],
  ]
  SX.forEach((x, i) => {
    if (i < 4) parts.push(cg205Arrow(x + 24, 78, SX[i + 1] - 24, 78, cg205c.amber, 2.2))
    parts.push(`<circle cx="${x}" cy="78" r="21" fill="${cg205c.white}" stroke="${rings[i]}" stroke-width="3"/>`)
    parts.push(`<text x="${x}" y="83" font-family="${cg205f}" font-size="12" fill="${cg205c.ink}" text-anchor="middle" font-weight="700">2.${i + 1}</text>`)
    parts.push(cg205Halo(x, 120, caps[i][0], 10.5, cg205c.ink, 'middle', '700'))
    parts.push(cg205Halo(x, 134, caps[i][1], 10.5, cg205c.sub, 'middle', '600'))
  })
  // the spine panel with the true-slope line
  parts.push(cg205Rect(40, 160, 680, 200, cg205c.panel, 0.35, cg205c.light, 1.4))
  parts.push(cg205Txt(120, 182, 'THE SPINE LINE', 11, cg205c.mid, 'middle', '700'))
  parts.push(cg205Line(80, 320, 310, 320, cg205c.blue, 2))
  parts.push(cg205Line(120, 345, 120, 200, cg205c.blue, 2))
  parts.push(cg205Dot(120, 320, cg205c.ink, 3.5))
  parts.push(cg205Txt(110, 334, 'O', 11, cg205c.ink, 'end', '700'))
  parts.push(cg205Line(300.2, 353.2, 72.4, 182.3, cg205c.green, 3))
  parts.push(cg205Halo(310, 350, 'L: 3x + 4y = 12', 11.5, cg205c.green, 'start', '700'))
  // five readings, each tied to a point on L
  const rows: Array<{ y: number; c: string; t: string }> = [
    { y: 195, c: cg205c.blue, t: '2.1 — six forms: slope −3/4, intercepts (4, 0), (0, 3)' },
    { y: 227, c: cg205c.green, t: '2.2 — d((1, 2), L) = 1/5; foot (1.12, 2.16)' },
    { y: 259, c: cg205c.violet, t: '2.3 — pencil through I(3/5, 8/5) = L ∩ L₂' },
    { y: 291, c: cg205c.amber, t: '2.4 — origin (2, 3): L reads 3X + 4Y + 6 = 0' },
    { y: 323, c: cg205c.red, t: '2.5 — turn 30°: 1/a² + 1/b² stays 25/144' },
  ]
  rows.forEach((r) => {
    const lx = 72.4 + (r.y - 4 - 182.3) / 0.75
    parts.push(cg205Line(lx, r.y - 4, 328, r.y - 4, cg205c.light, 1.1))
    parts.push(cg205Dot(334, r.y - 4, r.c, 4))
    parts.push(cg205Halo(344, r.y, r.t, 10.5, cg205c.ink, 'start', '600'))
  })
  // the handoff
  parts.push(cg205Arrow(660, 102, 574, 382, cg205c.amber, 2, '6 4'))
  parts.push(cg205Pill(430, 402, 'NEXT — ch. 3: Pair of Straight Lines (two lines in one equation)', cg205c.red, 11))
  parts.push(cg205Pill(430, 436, 'then the conic chapters — where rotations earn their keep', cg205c.violet, 11))
  return cg205Svg(760, 460, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the (−2, 5) re-address at 30° (exercise L2-1)  */
/* O (230,330), u = 44                                                 */
/* ------------------------------------------------------------------ */
const cg205S1 = (): string => {
  const parts: string[] = []
  const OX = 230, OY = 330, u = 44
  const c = 0.8660254, s = 0.5
  parts.push(cg205Line(50, OY, 700, OY, cg205c.blue, 2.2))
  parts.push(cg205Line(OX, 390, OX, 70, cg205c.blue, 2.2))
  parts.push(cg205Arrow(OX, OY, OX + 320 * c, OY - 320 * s, cg205c.violet, 2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 160 * s, OY - 160 * c, cg205c.violet, 2, '7 5'))
  parts.push(cg205Halo(520, 162, 'X (new)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(146, 186, 'Y (new)', 11, cg205c.violet, 'middle', '700'))
  const Px = OX - 2 * u, Py = OY - 5 * u // (142, 110)
  const FX = OX + 0.7679492 * u * c, FY = OY - 0.7679492 * u * s // (259.3, 313.1)
  const GX = OX - 5.3301270 * u * s, GY = OY - 5.3301270 * u * c // (112.7, 127.0)
  parts.push(cg205Line(Px, Py, FX, FY, cg205c.amber, 1.8, '5 4'))
  parts.push(cg205Line(Px, Py, GX, GY, cg205c.amber, 1.8, '5 4'))
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4))
  parts.push(cg205Dot(GX, GY, cg205c.violet, 4))
  parts.push(cg205Dot(Px, Py, cg205c.ink, 5))
  parts.push(cg205Halo(Px - 10, Py - 10, 'P (−2, 5)', 11, cg205c.ink, 'end', '700'))
  parts.push(cg205Pill(430, 110, 'reads (0.7679492, 5.3301270)', cg205c.amber, 10.5))
  parts.push(cg205Arc(OX, OY, 36, 0, -30, cg205c.amber, 1.6, true))
  parts.push(cg205Txt(280, 302, '30°', 10.5, cg205c.amber, 'middle', '700'))
  parts.push(cg205Txt(375, 366, 'X = −2 × 0.8660254 + 5 × 0.5 = 0.7679492;  Y = 2 × 0.5 + 5 × 0.8660254 = 5.3301270 — the inverse machine at 30°', 10.5, cg205c.ink, 'middle'))
  parts.push(cg205Txt(375, 382, 'round trip: 0.7679492 × 0.8660254 − 5.3301270 × 0.5 = 0.6650635 − 2.6650635 = −2; the y-coordinate returns 5', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 394, 'The point (−2, 5) re-addressed in the 30 degree frame', 'Blue old axes and dashed violet new axes at 30 degrees. The point P (−2, 5) projects parallel to the new axes onto the new X-axis at 0.7679492 and the new Y-axis at 5.3301270; a pill carries the reading and footnotes replay the machine and the round trip.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the tan θ = 4/3 frame: L reads X = 12/5        */
/* (exercise L3-3); O (170,320), u = 52                                */
/* ------------------------------------------------------------------ */
const cg205S2 = (): string => {
  const parts: string[] = []
  const OX = 170, OY = 320, u = 52
  parts.push(cg205Line(40, OY, 700, OY, cg205c.blue, 2.2))
  parts.push(cg205Line(OX, 386, OX, 70, cg205c.blue, 2.2))
  parts.push(cg205Arrow(OX, OY, OX + 240 * 0.6, OY - 240 * 0.8, cg205c.violet, 2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 160 * 0.8, OY - 160 * 0.6, cg205c.violet, 2, '7 5'))
  parts.push(cg205Halo(330, 122, 'X (new, along the normal)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(64, 212, 'Y (new)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Line(430, 359, 97.2, 109.4, cg205c.green, 3))
  parts.push(cg205Halo(452, 348, 'L: 3x + 4y = 12', 11, cg205c.green, 'start', '700'))
  const FX = OX + 1.44 * u, FY = OY - 1.92 * u // (244.9, 220.2)
  parts.push(cg205Line(OX, OY, FX, FY, cg205c.amber, 2.4))
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4))
  parts.push(cg205RA(FX, FY, -0.6, 0.8, 0.8, 0.6, 8, cg205c.red))
  parts.push(cg205Dot(OX + 4 * u, OY, cg205c.green, 4))
  parts.push(cg205Halo(OX + 4 * u + 8, OY - 10, '(4, 0)', 10.5, cg205c.ink, 'start', '700'))
  parts.push(cg205Dot(OX, OY - 3 * u, cg205c.green, 4))
  parts.push(cg205Halo(OX - 10, OY - 3 * u - 8, '(0, 3)', 10.5, cg205c.ink, 'end', '700'))
  parts.push(cg205Pill(360, 172, 'X = 12/5 = 2.4 (B = 0)', cg205c.violet, 10.5))
  parts.push(cg205Halo(380, 386, 'tan θ = 4/3 → sin θ = 4/5, cos θ = 3/5:  A = 3 × 3/5 + 4 × 4/5 = 5,  B = −3 × 4/5 + 4 × 3/5 = 0 — the Y-term dies', 10.5, cg205c.ink, 'middle', '600'))
  parts.push(cg205Txt(380, 402, 'the line reads 5X = 12, that is X = 12/5 = 2.4 — the perpendicular reading, and 2.4 is exactly the origin distance', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 414, 'The frame with tan theta = 4/3 reads the spine line as X = 12/5 = 2.4', 'Blue old axes; dashed violet new axes tilted so the new X-axis points along the normal of L. The emerald spine line cuts the old axes at (4, 0) and (0, 3); an amber drop from the origin along the new X-direction meets it with a red right angle at X = 2.4; a pill names the reading and footnotes carry the coefficient arithmetic.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — x + 2y = 4 at 45°: rotated intercepts and the  */
/* 5/16 badge (exercise L4-1); O (230,330), u = 44                     */
/* ------------------------------------------------------------------ */
const cg205S3 = (): string => {
  const parts: string[] = []
  const OX = 230, OY = 330, u = 44
  const q = 0.7071068
  parts.push(cg205Line(50, OY, 700, OY, cg205c.blue, 2.2))
  parts.push(cg205Line(OX, 386, OX, 80, cg205c.blue, 2.2))
  parts.push(cg205Arrow(OX, OY, OX + 220 * q, OY - 220 * q, cg205c.violet, 2, '7 5'))
  parts.push(cg205Arrow(OX, OY, OX - 150 * q, OY - 150 * q, cg205c.violet, 2, '7 5'))
  parts.push(cg205Halo(400, 158, 'X (new)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Halo(118, 216, 'Y (new)', 11, cg205c.violet, 'middle', '700'))
  parts.push(cg205Line(458.8, 356.4, 172.8, 213.4, cg205c.green, 3))
  parts.push(cg205Halo(480, 344, 'x + 2y = 4', 11, cg205c.green, 'start', '700'))
  parts.push(cg205Dot(OX + 4 * u, OY, cg205c.green, 4))
  parts.push(cg205Halo(OX + 4 * u + 8, OY - 10, '(4, 0)', 10.5, cg205c.ink, 'start', '700'))
  parts.push(cg205Dot(OX, OY - 2 * u, cg205c.green, 4))
  parts.push(cg205Halo(OX - 10, OY - 2 * u - 8, '(0, 2)', 10.5, cg205c.ink, 'end', '700'))
  const FX = OX + 1.8856181 * u * q, FY = OY - 1.8856181 * u * q // (288.7, 271.3)
  const GX = OX - 5.6568542 * u * q, GY = OY - 5.6568542 * u * q // (53.9, 153.9)
  parts.push(cg205Dot(FX, FY, cg205c.violet, 4))
  parts.push(cg205Halo(FX + 10, FY + 16, 'A′ = 4√2/3 = 1.8856181', 10.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Dot(GX, GY, cg205c.violet, 4))
  parts.push(cg205Halo(GX + 12, GY - 2, 'B′ = 4√2 = 5.6568542', 10.5, cg205c.violet, 'start', '700'))
  parts.push(cg205Badge(340, 210, '5/16', cg205c.green))
  parts.push(cg205Arc(OX, OY, 36, 0, -45, cg205c.amber, 1.6, true))
  parts.push(cg205Txt(278, 302, '45°', 10.5, cg205c.amber, 'middle', '700'))
  parts.push(cg205Halo(380, 386, 'old: 1/16 + 1/4 = 5/16 = 0.3125;  new: 9/32 + 1/32 = 10/32 = 5/16 — the invariant on the rotated intercepts', 10.5, cg205c.ink, 'middle', '600'))
  parts.push(cg205Txt(380, 402, 'A′ = 4/(cos 45° + 2 sin 45°) = 4√2/3 = 1.8856181;  B′ = 4/(−sin 45° + 2 cos 45°) = 4√2 = 5.6568542', 10.5, cg205c.sub, 'middle'))
  return cg205Svg(760, 414, 'The line x + 2y = 4 at 45 degrees: rotated intercepts 4√2/3 and 4√2, invariant 5/16', 'Blue old axes and dashed violet new axes at 45 degrees. The emerald line cuts the old axes at (4, 0) and (0, 2) and the new axes at A-prime = 1.8856181 and B-prime = 5.6568542, each foot marked violet; a green badge reads 5/16 and footnotes verify the invariant in both frames.', parts)
}

/* -- APPEND FIGURE CONSTS ABOVE THIS LINE -- */

/* ------------------------------------------------------------------ */
/* THE LESSON                                                          */
/* ------------------------------------------------------------------ */
export const lessonCg205: Lesson = {
  id: 'cg-rotation-of-axes-and-the-invariants',
  number: '2.5',
  title: 'Rotation of Axes and the Invariants',
  concepts: ['rotation of axes', 'orthogonal transformation', 'old and new coordinates under rotation', 'the intercept invariant', 'invariants under rotation', 'the chapter synthesis'],
  objectives: [
    'Operate the rotation machine in both directions: derive x = X cos θ − Y sin θ and y = X sin θ + Y cos θ from the unit-basis projection picture, run the inverse X = x cos θ + y sin θ and Y = −x sin θ + y cos θ, and certify the machine on the pinned witness (4, 2) → (4.4641016, −0.2679492) at 30° with its exact round trip',
    'Substitute the machine into first-degree equations and read what comes back: watch x − y = 0 collapse onto the new X-axis (Y = 0) at 45°, watch x + y = 1 become the vertical line X = 0.7071068, and carry out the general substitution a(X cos θ − Y sin θ) + b(X sin θ + Y cos θ) + c = 0 with its new coefficients',
    'Prove and use the intercept invariant: derive 1/a² + 1/b² = 1/p² from the normal form of x/a + y/b = 1, compute the rotated intercepts 2.6097871 and 6.1096635 of the spine line L at 30°, and confirm 1/a² + 1/b² = 25/144 in both frames',
    'Run the invariant census: prove A² + B² = a² + b² for the transformed coefficients and conclude the origin distance 12/5 survives every turn; classify what else survives (distances, angles, degree, parallelism, perpendicularity) and what honestly does not (slopes, intercepts, addresses, coefficients)',
    'Assemble the chapter synthesis: read the spine line L = 3x + 4y − 12 = 0 through all five lessons — forms, distances and concurrency, family, shift, rotation — and carry the JEE workhorse register: choosing θ to kill a coefficient, reading invariants as exam shortcuts, and the handoff to Pair of Straight Lines',
    'Name the boundary of the method honestly: a rotation of axes never breeds cross-terms in a first-degree equation, while the same substitution on second-degree equations is precisely the ground of the conic chapters — named here, taught there',
  ],
  prerequisites: ['cg-shifting-the-axes-to-the-origin', 'cg-polar-coordinates'],
  sources: ['cg-ch02-cengage-m3-02', 'cg-ch02-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* OPENING — the second rigid move, and the question it forces     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 2.4 moved the frame sideways: the origin was carried to a new point and the axes stayed parallel, and the whole plane was re-addressed at once — with every distance, slope and angle refusing to change. This lesson performs the second rigid move, the one translation cannot do: a ROTATION of the axes about the same origin. The frame turns through an angle θ, both axes spinning together like a single rigid body, and every address in the plane changes — yet the line, the triangle, the circle being read have not moved by a hair. Together the two moves are the rigid moves of the plane: shift the origin, turn the axes, and you can stand the frame anywhere and at any tilt while the geometry sits still. That fact closes the chapter with its sharpest question: if the addresses all change, WHAT survives the turn? The answer — a short census of quantities that no rotation can touch — is the deepest idea this chapter owns, and it is the doorway through which the conic chapters will one day walk. The spine line L: 3x + 4y − 12 = 0, which five lessons have read six ways, gets its final reading here.',
    },

    /* -------------------------------------------------------------- */
    /* (i) THE ROTATION MACHINE                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Rotation Machine' },
    {
      kind: 'para',
      text: 'Fix the old frame X′OX, Y′OY — the same old friends since 1.1 — and turn both axes counterclockwise about the origin O through an angle θ. The old x-axis tilts up; the old y-axis tilts left with it; the origin stays put. Every point P of the plane now carries two honest addresses at once: the OLD pair (x, y), read by dropping perpendiculars to the old axes, and the NEW pair (X, Y), read by dropping perpendiculars to the new axes. The rotation of axes is a dictionary between the two readings — nothing moves, everything is renamed. The dictionary must be exact, so it is derived, not guessed: the projection picture of Figure F1 hands it over in four lines, exactly as the translation machine was handed over in 2.4.',
    },
    {
      kind: 'para',
      text: 'The derivation rests on one reading: the new axes themselves are vectors in the old frame. The new X-axis points in the old direction that makes angle θ with the old x-axis, so its unit vector is (cos θ, sin θ); the new Y-axis is the same quarter-turn to the left, unit vector (−sin θ, cos θ). A point whose new address is (X, Y) sits X unit-steps along the first basis vector and Y unit-steps along the second. Adding the two old-frame contributions, component by component, is the whole machine — the same move that built OM and MP in 1.1, run on a tilted ruler.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — rotation of axes',
      text: 'A rotation of axes through an angle θ is said to be performed on a rectangular frame when both axes are turned in the same plane about the SAME origin O, through the SAME angle θ, counterclockwise as positive, with the unit and the perpendicularity of the frame left untouched. A point P is then said to have OLD coordinates (x, y) and NEW coordinates (X, Y) related by $x = X\\cos\\theta - Y\\sin\\theta, \\; y = X\\sin\\theta + Y\\cos\\theta$ (the forward machine, Equation (2.23)) and $X = x\\cos\\theta + y\\sin\\theta, \\; Y = -x\\sin\\theta + y\\cos\\theta$ (the inverse, Equation (2.24)). Thus the rotation is an ORTHOGONAL TRANSFORMATION: a change of orthonormal basis with the origin fixed — the dictionary is exact in both directions, and it loses nothing.',
    },
    {
      kind: 'derivation',
      title: 'The rotation machine, both directions, from the projection picture',
      statement: 'Claim: for a rotation of axes through θ, old and new coordinates satisfy Equations (2.23) and (2.24) — and each machine undoes the other exactly.',
      steps: [
        {
          label: 'Draw the new basis in old coordinates',
          explanation: 'The new X-axis is the old ray at angle θ, so its unit vector is (cos θ, sin θ); the new Y-axis, a quarter-turn ahead, is (−sin θ, cos θ). The two vectors are perpendicular unit vectors — an orthonormal pair, the tilted ruler the new readings will use.',
          formula: '\\mathbf{e}_X = (\\cos\\theta, \\; \\sin\\theta), \\qquad \\mathbf{e}_Y = (-\\sin\\theta, \\; \\cos\\theta)',
        },
        {
          label: 'Re-express the position vector',
          explanation: 'A point P with new address (X, Y) is reached from O by walking X steps along the new X-basis and Y steps along the new Y-basis. The same walk, written in the old basis, must land on the same point — that is the whole content of a change of address.',
          formula: 'x\\,\\mathbf{i} + y\\,\\mathbf{j} \\;=\\; X\\,\\mathbf{e}_X + Y\\,\\mathbf{e}_Y',
        },
        {
          label: 'Collect the components',
          explanation: 'Expanding the right side and matching the i-component and the j-component separately gives the forward machine — the old coordinates as mixtures of the new ones, cosines on the matching terms, sines crossed.',
          formula: 'x = X\\cos\\theta - Y\\sin\\theta, \\qquad y = X\\sin\\theta + Y\\cos\\theta',
        },
        {
          label: 'Invert by turning the frame back',
          explanation: 'The inverse dictionary is the same machine with the frame turned through −θ: swap θ for −θ, so cos θ stays and sin θ flips sign — or, identically, solve the two linear equations of (2.23) for X and Y. Both routes give the inverse in one line each.',
          formula: 'X = x\\cos\\theta + y\\sin\\theta, \\qquad Y = -x\\sin\\theta + y\\cos\\theta',
        },
        {
          label: 'Verify the round trip',
          explanation: 'Substituting (2.24) into (2.23), the cross-terms cancel by cos²θ + sin²θ = 1: the machines compose to the identity. The dictionary round-trips with no residue — which is exactly why invariants can be hunted in either frame at will.',
          formula: 'X\\cos^{2}\\theta + X\\sin^{2}\\theta = X, \\qquad Y\\sin^{2}\\theta + Y\\cos^{2}\\theta = Y',
        },
      ],
      result: 'The rotation of axes is one orthogonal machine read in both directions — Equations (2.23) and (2.24) — each the other run at −θ, and their composition the identity.',
    },
    {
      kind: 'equation',
      latex: 'x = X\\cos\\theta - Y\\sin\\theta, \\qquad y = X\\sin\\theta + Y\\cos\\theta \\tag{2.23}',
      note: 'The FORWARD machine: the old address (x, y) as a mixture of the new address (X, Y). Read it right-to-left to re-address: given (X, Y) in the turned frame, Equation (2.23) hands back the old (x, y). The cosine multiplies the coordinate read along the axis it agrees with; the sine carries the crossing.',
    },
    {
      kind: 'equation',
      latex: 'X = x\\cos\\theta + y\\sin\\theta, \\qquad Y = -x\\sin\\theta + y\\cos\\theta \\tag{2.24}',
      note: 'The INVERSE machine: the new address (X, Y) read directly from the old (x, y) — the projections of the point onto the two NEW axes. This is the working direction for re-addressing a known old point, and the direction Figure F2 draws.',
    },
    {
      kind: 'figure',
      caption: 'The rotation frame, true to scale: the solid blue axes are the old frame X′OX, Y′OY of lessons 1.1 through 2.4; the dashed violet axes are the new frame, the same origin turned 30° counterclockwise, the amber arc marking θ. The pinned witness P(4, 2) sits untouched while both frames claim it. The lesson\u2019s first discipline: a rotation of axes moves the FRAME, never the points — every re-addressing in this chapter is a renaming, and the θ arc is measured from the old x-axis to the new X-axis about the shared origin.',
      svg: cg205F1(
        'The rotation frame: old axes solid, new axes dashed at 30 degrees, the angle arc theta at the shared origin, and the witness point P(4, 2)',
        'A solid blue horizontal x-axis and vertical y-axis meet at the origin O. Dashed violet arrows leave O at 30 degrees and at 120 degrees, labelled X new and Y new, with an amber arc between the old x-axis and the new X-axis labelled theta = 30 degrees. An amber point labelled P (4, 2) sits in the first quadrant, claimed by both frames.',
      ),
    },

    {
      kind: 'example',
      title: 'Illustration 1 — the pinned witness: (4, 2) re-addressed at 30°, with the round trip',
      steps: [
        'Read the inverse machine (Equation (2.24)), because the old address is known and the new frame is asked for: X = x cos θ + y sin θ, Y = −x sin θ + y cos θ.',
        'Take cos 30° = 0.8660254 and sin 30° = 0.5, and substitute (x, y) = (4, 2): X = 4 × 0.8660254 + 2 × 0.5 = 3.4641016 + 1 = 4.4641016.',
        'Now the ordinate: Y = −4 × 0.5 + 2 × 0.8660254 = −2 + 1.7320508 = −0.2679492.',
        'So P(4, 2) reads (4.4641016, −0.2679492) in the 30° frame — far along the new X-axis, a hair BELOW it: the frame tilted up and away, leaving the point just under the new axis.',
        'Check the round trip with the forward machine: x = X cos θ − Y sin θ = 4.4641016 × 0.8660254 − (−0.2679492) × 0.5 = 3.8660254 + 0.1339746 = 4.',
        'And y = X sin θ + Y cos θ = 4.4641016 × 0.5 + (−0.2679492) × 0.8660254 = 2.2320508 − 0.2320508 = 2 — both old coordinates return exactly, the dictionary closing on itself.',
      ],
      answer: '(4, 2) → (4.4641016, −0.2679492); the round trip returns (4, 2) exactly — Equations (2.23) and (2.24) are inverse machines.',
    },
    {
      kind: 'figure',
      caption: 'The re-address panel, true to scale: the dashed amber projections run from P PARALLEL to the new axes — one lands on the new X-axis at 4.4641016, the other on the new Y-axis at −0.2679492. The faint grey drops to the OLD axes read 4 and 2 and are kept only for comparison: the old address and the new address are two honest certificates for one unmoved point. The pill carries both readings, and the footnote line replays the round trip that certifies the machine.',
      svg: cg205F2(
        'Re-addressing P(4, 2) in the 30 degree frame: projections parallel to the new axes land at 4.4641016 and minus 0.2679492',
        'Blue solid old axes and dashed violet new axes at 30 degrees share the origin. The point P(4, 2) drops faint grey lines to the old axes and dashed amber lines parallel to the new axes, landing at X = 4.4641016 on the new X-axis and Y = minus 0.2679492 on the new Y-axis, each foot marked. A pill states the old and new addresses, and notes below replay the round trip.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the machine at speed: (1, 1) re-addressed at 45°',
      steps: [
        'Take (x, y) = (1, 1) and θ = 45°, where cos 45° = sin 45° = 1/√2 = 0.7071068.',
        'Run the inverse machine: X = 1 × 0.7071068 + 1 × 0.7071068 = 1.4142136, and Y = −1 × 0.7071068 + 1 × 0.7071068 = 0.',
        'So (1, 1) reads (1.4142136, 0) — the ordinate has vanished: the point sits exactly ON the new X-axis.',
        'Read why: the point (1, 1) lies on the line y = x, which makes 45° with the old x-axis — precisely the tilt of the new frame — so the new X-axis runs straight through it.',
        'The distance audit: the old origin distance was √(1² + 1²) = 1.4142136, and the new origin distance is √(1.4142136² + 0²) = 1.4142136 — the frame turned, the radius to the point did not.',
      ],
      answer: '(1, 1) → (1.4142136, 0): a 45° frame swallows the diagonal y = x whole — the first whisper of the collapse phenomenon of section (ii).',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The direction trap — axes turn, points stay',
      text: 'The commonest error of the whole topic is running the machines with the angle\u2019s sign backwards. A rotation of AXES through +30° re-addresses the old unit point (1, 0) as X = 0.8660254, Y = −0.5: the new ordinate is NEGATIVE, because the frame tilted UP and away from the point sitting on the old x-axis. A rotation of POINTS through +30° would instead carry (1, 0) to (0.8660254, +0.5). The two pictures are opposite turns of one machine — axes by θ acts on coordinates like points by −θ — and mixing them flips every Y. The guard is cheap: after any re-addressing, ask whether a point on the OLD x-axis should end up just below the NEW X-axis (yes, for a positive turn — Figure F2 shows it), and test one such point before trusting the run.',
    },

    /* -------------------------------------------------------------- */
    /* (ii) LINES UNDER ROTATION                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Lines Under Rotation' },
    {
      kind: 'para',
      text: 'A line is its equation, and its equation is a census of addresses — so when every address changes, the equation changes with it. The procedure is exactly the one 2.4 used for translation, with the rotation machine in place of the shift: wherever x appears in the old equation, write $x = X\\cos\\theta - Y\\sin\\theta$; wherever y appears, write $y = X\\sin\\theta + Y\\cos\\theta$; collect the X-terms, the Y-terms and the constant; the result is the same geometric line described in the new frame. Two worked witnesses show what can come back: sometimes the line collapses onto a new axis (Y = 0), sometimes it stands perpendicular to a new axis (X = a constant) — and the choice of θ is what decides which reading a line will give.',
    },
    {
      kind: 'equation',
      latex: 'a(X\\cos\\theta - Y\\sin\\theta) + b(X\\sin\\theta + Y\\cos\\theta) + c \\;=\\; (a\\cos\\theta + b\\sin\\theta)\\,X + (-a\\sin\\theta + b\\cos\\theta)\\,Y + c \\;=\\; 0 \\tag{2.25}',
      note: 'The general first-degree substitution: ax + by + c = 0, read in a frame rotated by θ, becomes A·X + B·Y + c = 0 with new coefficients A = a cos θ + b sin θ, B = −a sin θ + b cos θ, and the constant c unchanged. The new coefficients are the old ones run through the same rotation machine — and the constant never moves under a rotation of AXES (only a shift of origin can touch it, as 2.4 showed).',
    },
    {
      kind: 'para',
      text: 'Equation (2.25) carries the whole first-degree theory in one line: the X-coefficient mixes a and b with cos θ and sin θ exactly as the coordinates do, the Y-coefficient is the crossed mixture, and the constant c rides through untouched. Setting B = 0 asks for −a sin θ + b cos θ = 0, that is tan θ = b/a — the frame whose X-axis points along the line\u2019s normal, and then the equation reads X = −c/A, a line PARALLEL to the new Y-axis at the perpendicular distance. Setting A = 0 asks for tan θ = −a/b, the frame whose X-axis lies ALONG the line, and then the equation reads Y = −c/B: the collapse. Both witnesses below are 45° frames, where the arithmetic is at its cleanest.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the collapse: x − y = 0 under a 45° rotation of the axes',
      steps: [
        'Write the forward machine into the equation: with cos 45° = sin 45° = 1/√2, the old x becomes (X − Y)/√2 and the old y becomes (X + Y)/√2.',
        'Substitute into x − y = 0: (X − Y)/√2 − (X + Y)/√2 = 0.',
        'Collect: the two X-terms cancel and the two Y-terms reinforce — the left side is −2Y/√2 = −√2·Y, so the equation reads −√2·Y = 0.',
        'Divide by −√2: Y = 0. The line has become the new X-axis — not a line PARALLEL to it, but the axis itself.',
        'Read the meaning: the frame was rotated by exactly the angle the line makes with the old x-axis (45°), so the new X-axis lies along the line and every point of it carries ordinate 0.',
        'Verify on the pinned witness: the old point (2, 2) — a point of the line — re-addresses as X = 2 × 0.7071068 + 2 × 0.7071068 = 2.8284271 and Y = −2 × 0.7071068 + 2 × 0.7071068 = 0.0000000, exactly on the new axis, as Figure F3 draws.',
      ],
      answer: 'x − y = 0 reads Y = 0 in the 45° frame — the line IS the new X-axis; witness (2, 2) → (2.8284271, 0.0000000).',
    },
    {
      kind: 'figure',
      caption: 'The collapse, true to scale: the emerald line y = x has been drawn ON the dashed violet new X-axis because the two coincide — the 45° frame was built along the line, and the substitution\u2019s algebra (−√2·Y = 0) says exactly what the picture shows. The pinned witness (2, 2) sits on the line and reads (2.8284271, 0.0000000): far along the new axis, zero across it. No line was moved; the frame simply agreed to lie along one of the plane\u2019s own directions.',
      svg: cg205F3(
        'The collapse: the line y = x coincides with the new X-axis in a 45 degree rotated frame, and the witness (2, 2) reads (2.8284271, 0)',
        'Blue solid old axes and dashed violet new axes at 45 degrees share the origin. A heavy emerald line runs along the direction of the new X-axis, labelled as having become the axis itself. The orange witness point (2, 2) sits on the line with a pill reading its new address (2.8284271, 0.0000000), and an amber arc marks theta = 45 degrees. Footnotes carry the substitution algebra.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the perpendicular reading: x + y = 1 under a 45° rotation of the axes',
      steps: [
        'Substitute the same 45° machines into x + y = 1: (X − Y)/√2 + (X + Y)/√2 = 1.',
        'Collect: this time the Y-terms cancel and the X-terms reinforce — the left side is 2X/√2 = √2·X, so the equation reads √2·X = 1.',
        'Divide by √2: X = 1/√2 = 0.7071068 — a line PARALLEL to the new Y-axis, one 0.7071068-step along the new X-axis.',
        'Check the geometry: the line x + y = 1 has slope −1, so it crosses the old x-axis at 135° and stands perpendicular to the 45° direction — exactly parallel to the new Y-axis, as the picture demands.',
        'Cross-check with the origin distance: the old frame reads d(O, x + y = 1) = |0 + 0 − 1|/√(1² + 1²) = 1/√2 = 0.7071068, and the new frame reads the same distance as the bare coordinate 0.7071068 — the perpendicular drop from O did not move, only its description changed from a distance formula to a coordinate.',
      ],
      answer: 'x + y = 1 reads X = 0.7071068 in the 45° frame — a line parallel to the new Y-axis, and the reading equals the origin distance exactly.',
    },
    {
      kind: 'figure',
      caption: 'The perpendicular reading, true to scale: the emerald line x + y = 1 passes through its old intercepts (1, 0) and (0, 1), and the amber perpendicular drop from the origin lands on it along the new X-direction — the foot is exactly 0.7071068 units out, the right angle marked. The pill names the new reading X = 0.7071068 = 1/√2: in the turned frame the line\u2019s equation has become a single coordinate statement. This figure is the seed of section (iii): the drop is an invariant waiting to be named.',
      svg: cg205F4(
        'The line x + y = 1 reads X = 0.7071068 in the 45 degree frame: a line parallel to the new Y-axis, with the perpendicular drop from the origin',
        'Blue solid old axes and dashed violet new axes at 45 degrees. The emerald line x + y = 1 passes through the old intercepts (1, 0) and (0, 1). An amber segment drops from the origin perpendicular to the line along the new X-direction, meeting it at a red right angle, the foot 0.7071068 units out; a pill states the new reading. Footnotes carry the substitution and the distance cross-check.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the general case: 2x + 3y − 6 = 0 under a 30° rotation',
      steps: [
        'Read the new coefficients from Equation (2.25) with a = 2, b = 3, c = −6, θ = 30°: A = a cos θ + b sin θ = 2 × 0.8660254 + 3 × 0.5 = 1.7320508 + 1.5 = 3.2320508.',
        'The Y-coefficient: B = −a sin θ + b cos θ = −2 × 0.5 + 3 × 0.8660254 = −1 + 2.5980762 = 1.5980762.',
        'The new equation: 3.2320508·X + 1.5980762·Y − 6 = 0 — the same line, no collapse, no perpendicular reading: a 30° frame matches neither the line nor its normal.',
        'Audit the coefficients: A² + B² = 3.2320508² + 1.5980762² = 10.4461525 + 2.5538475 = 13.0000000, and the old sum was a² + b² = 4 + 9 = 13 — the pair (A, B) has merely rotated inside the coefficient circle.',
        'Conclude the distance: d(O, L) = |c|/√(A² + B²) = 6/√13 = 1.6641006 in the new frame and 6/√13 = 1.6641006 in the old — the origin distance survived, and the reason is the identity A² + B² = a² + b² proved in section (iv).',
      ],
      answer: '2x + 3y − 6 = 0 reads 3.2320508·X + 1.5980762·Y − 6 = 0 at 30°; A² + B² = a² + b² = 13, so the origin distance 6/√13 = 1.6641006 is untouched.',
    },

    /* -------------------------------------------------------------- */
    /* (iii) THE INTERCEPT INVARIANT                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Intercept Invariant' },
    {
      kind: 'para',
      text: 'Figure F4 ended with a tease: the reading X = 0.7071068 of the line x + y = 1 was not just a coordinate — it was the line\u2019s distance from the origin wearing new clothes. That is the pattern to press: some quantity of a line stayed fixed while its description turned, and the intercept form x/a + y/b = 1 hides exactly such a quantity. The intercepts a and b themselves certainly move — 2.4\u2019s shifted frame already showed intercepts migrating (L\u2019s old intercepts 4 and 3 became −2 and −1.5 under a shift) — but the COMBINATION 1/a² + 1/b² does not: it equals 1/p², the reciprocal square of the origin distance, and the origin distance is a genuine measurement, blind to frames. The derivation below is three lines of algebra; the payoff is an invariant you can verify by hand on the spine line in two frames, which is precisely what the pinned witnesses do.',
    },
    {
      kind: 'derivation',
      title: 'The intercept invariant, from the normal form',
      statement: 'Claim: for every line x/a + y/b = 1, the quantity 1/a² + 1/b² equals 1/p², where p is the perpendicular distance from the origin — and since p is unchanged by any rotation of axes, so is 1/a² + 1/b², whatever the intercepts themselves do.',
      steps: [
        {
          label: 'Clear denominators and read the distance',
          explanation: 'The intercept form bx + ay = ab (after multiplying through by ab) is a general line ax + by = c in disguise, so the origin distance is the constant over the coefficient norm.',
          formula: 'p = \\frac{|ab|}{\\sqrt{a^{2} + b^{2}}}',
        },
        {
          label: 'Invert and split the fraction',
          explanation: 'Square and reciprocate: the numerator a² + b² splits over the denominator a²b² into two clean pieces — this is the whole combinatorial miracle of the identity.',
          formula: '\\frac{1}{p^{2}} = \\frac{a^{2} + b^{2}}{a^{2}b^{2}} = \\frac{1}{a^{2}} + \\frac{1}{b^{2}}',
        },
        {
          label: 'Turn the frame and recompute the intercepts',
          explanation: 'In a frame rotated by θ, Equation (2.25) gives the new coefficients A = a cos θ + b sin θ and B = −a sin θ + b cos θ with the constant c unchanged; the new intercepts follow by setting Y = 0 and X = 0 — Equation (2.27).',
          formula: "A' = \\frac{c}{a\\cos\\theta + b\\sin\\theta}, \\qquad B' = \\frac{c}{-a\\sin\\theta + b\\cos\\theta}",
        },
        {
          label: 'Test the sum on the new intercepts',
          explanation: 'Form the sum 1/A′² + 1/B′²: the numerator is (a cos θ + b sin θ)² + (−a sin θ + b cos θ)², and expanding it the cross-terms 2ab cos θ sin θ cancel in pairs — exactly the expansion behind Equation (2.26) — leaving a² + b². The sum survives.',
          formula: "\\frac{1}{A'^{2}} + \\frac{1}{B'^{2}} = \\frac{a^{2} + b^{2}}{c^{2}} = \\frac{1}{a^{2}} + \\frac{1}{b^{2}}",
        },
      ],
      result: 'The quantity 1/a² + 1/b² is frame-blind — equal to 1/p² in every rotated frame (Equation (2.28)) — even though a and b individually are not.',
    },
    {
      kind: 'equation',
      latex: 'A^{2} + B^{2} = a^{2} + b^{2} \\tag{2.26}',
      note: 'The coefficient norm is invariant: expanding (a cos θ + b sin θ)² + (−a sin θ + b cos θ)², the cross-terms 2ab cos θ sin θ cancel in pairs and the remaining four terms collect into a²(cos²θ + sin²θ) + b²(sin²θ + cos²θ) = a² + b². Consequence: d(O, ax + by + c = 0) = |c|/√(a² + b²) reads the same in every rotated frame — the origin distance is rotation-proof.',
    },
    {
      kind: 'equation',
      latex: "A' = \\frac{c}{a\\cos\\theta + b\\sin\\theta}, \\qquad B' = \\frac{c}{-a\\sin\\theta + b\\cos\\theta} \\tag{2.27}",
      note: 'The intercepts of ax + by = c in a frame rotated by θ: the X-intercept A′ is c over the mixed coefficient a cos θ + b sin θ, the Y-intercept B′ is c over the crossed coefficient −a sin θ + b cos θ. For the spine line at 30° these give A′ = 12/4.5980762 = 2.6097871 and B′ = 12/1.9641016 = 6.1096635 — the pinned rotated intercepts of Figure F5.',
    },
    {
      kind: 'equation',
      latex: "\\frac{1}{a^{2}} + \\frac{1}{b^{2}} \\;=\\; \\frac{1}{p^{2}} \\;=\\; \\frac{1}{A'^{2}} + \\frac{1}{B'^{2}} \\tag{2.28}",
      note: 'THE INTERCEPT INVARIANT: the sum of reciprocal intercept squares is the reciprocal square of the origin distance, and so is the same number in every rotated frame — 1/16 + 1/9 = 25/144 = 0.1736111 for the spine line, in the old frame and in the 30° frame alike. Examiners price this identity as a shortcut: p = 1/√(1/a² + 1/b²) without ever writing the general form.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the spine line\u2019s invariant, verified in both frames',
      steps: [
        'Old frame: L: 3x + 4y = 12 cuts the axes at a = 12/3 = 4 and b = 12/4 = 3, so 1/a² + 1/b² = 1/16 + 1/9 = 9/144 + 16/144 = 25/144 = 0.1736111.',
        'The normal-form reading agrees: p = 12/√(3² + 4²) = 12/5 = 2.4000000, and 1/p² = 25/144 — the two readings of Equation (2.28) match.',
        'Rotate the axes by 30°: the new X-coefficient is a cos θ + b sin θ = 3 × 0.8660254 + 4 × 0.5 = 4.5980762, so the new X-intercept is A′ = 12/4.5980762 = 2.6097871.',
        'The new Y-coefficient is −a sin θ + b cos θ = −3 × 0.5 + 4 × 0.8660254 = 1.9641016, so the new Y-intercept is B′ = 12/1.9641016 = 6.1096635.',
        'The intercepts have moved dramatically — 4 became 2.6097871 and 3 became 6.1096635 — yet 1/A′² + 1/B′² = (4.5980762² + 1.9641016²)/144 = (21.1423046 + 3.8576954)/144 = 25.0000000/144 = 25/144, to every decimal the machine carries.',
        'And the distance audit closes it: d(O, L) = 12/√(3² + 4²) = 2.4000000 in the old frame and 12/√(4.5980762² + 1.9641016²) = 12/√25.0000000 = 2.4000000 in the new — Equation (2.26) at work, Figure F5 and Figure F6 drawn from these very numbers.',
      ],
      answer: '1/a² + 1/b² = 25/144 = 0.1736111 in BOTH frames; the rotated intercepts are 2.6097871 and 6.1096635, and d(O, L) = 12/5 = 2.4 throughout.',
    },
    {
      kind: 'figure',
      caption: 'The intercept invariant, true to scale: the emerald spine line L: 3x + 4y = 12 with its OLD intercepts a = 4 and b = 3 (the shaded triangle) and its NEW intercepts A′ = 2.6097871 on the 30° X-axis and B′ = 6.1096635 on the 30° Y-axis. The badge carries the number that refused to move: 25/144. The footnotes replay both frames\u2019 arithmetic, including the exact square-sum (4.5980762² + 1.9641016² = 25) that makes the second reading exact rather than approximate.',
      svg: cg205F5(
        'The intercept invariant: the line 3x + 4y = 12 with old intercepts 4 and 3, rotated intercepts 2.6097871 and 6.1096635 on the 30 degree axes, and the badge 25/144',
        'Blue solid old axes and dashed violet new axes at 30 degrees. The emerald line L: 3x + 4y = 12 cuts the old axes at a = 4 and b = 3, forming the shaded intercept triangle, and cuts the new axes at A-prime = 2.6097871 and B-prime = 6.1096635, each foot marked violet. A green badge reads 25/144. Footnotes carry both frames\u2019 arithmetic.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the origin distance survives every turn',
      steps: [
        'State the claim under test: d(O, L) = 12/5 = 2.4000000 for the spine line, computed in 2.2\u2019s distance machine as |3·0 + 4·0 − 12|/√(3² + 4²) = 12/5.',
        'Ask what a rotation does to the machine: it replaces (a, b) by (A, B) = (a cos θ + b sin θ, −a sin θ + b cos θ) and leaves c = −12 alone.',
        'Apply Equation (2.26): A² + B² = a² + b² = 25 for EVERY θ, so the denominator √(A² + B²) stays 5.',
        'Read the new frame: d(O, L) = |c|/√(A² + B²) = 12/5 = 2.4000000 — the same decimal, whether θ is 0°, 30°, 45° or any angle at all.',
        'Read the geometry: rotation is an isometry — it preserves dot products, hence lengths, hence the perpendicular drop from O to L, which is one and the same segment before and after the turn (Figure F6).',
        'Collect the invariant family so far: the origin distance 2.4, its reciprocal square 25/144, and the round-trip guarantee of Equations (2.23)–(2.24) — three frame-blind facts, one pattern.',
      ],
      answer: 'd(O, L) = 12/5 = 2.4000000 in every rotated frame — the isometry reading and the algebra reading (A² + B² = a² + b²) agree exactly.',
    },
    {
      kind: 'figure',
      caption: 'The origin-distance invariance, two panels side by side: the same origin O, the same emerald line L, the same amber perpendicular drop of length 12/5 = 2.4 — once in the old frame, once in the frame turned 30° (dashed violet axes). The drop, its foot and its right angle are identical in both panels; only the frame around them has turned. The footnote names the two proofs: the isometry reading (rotation preserves lengths) and the algebra reading (Equation (2.26)).',
      svg: cg205F6(
        'The origin distance d(O, L) = 12/5 = 2.4 shown in the old frame and in the frame rotated 30 degrees: the same drop in both panels',
        'Two bordered panels. In each, blue axes meet at an origin O, an emerald line L runs with slope minus three quarters, and an amber perpendicular drop from O lands on L with a red right angle at the foot, labelled d = 12/5 = 2.4. In the right panel dashed violet axes turned 30 degrees overlay the same picture. Footnotes state the isometry and the algebra behind the invariance.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Theorem — what a rotation of axes cannot change (first-degree case)',
      text: 'For every line ax + by + c = 0 read in a frame rotated by θ: (i) the coefficient norm is invariant, $A^{2} + B^{2} = a^{2} + b^{2}$ (Equation (2.26)); (ii) hence the origin distance $|c|/\\sqrt{a^{2} + b^{2}}$ is invariant, and for the spine line it stays 12/5 = 2.4 in every frame; (iii) hence the intercept invariant $1/a^{2} + 1/b^{2} = 1/p^{2}$ holds in every frame (Equation (2.28)) — the spine line returns 25/144 = 0.1736111 twice, with rotated intercepts 2.6097871 and 6.1096635; (iv) the constant c is invariant because the origin is fixed. Thus every one of these is a measurement, not an address.',
    },

    /* -------------------------------------------------------------- */
    /* (iv) WHAT SURVIVES — THE INVARIANT CENSUS                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'What Survives: the Invariant Census' },
    {
      kind: 'para',
      text: 'Three invariants have now been caught in the act — the origin distance, its reciprocal-square in intercept clothing, and the round-trip integrity of the machines themselves — and the honest question is the census: what ELSE survives a turn, and what does not? The answer sorts into two piles, and the sorting principle is the deepest sentence in this chapter: a quantity survives exactly when it is a MEASUREMENT (something built from dot products — lengths, angles, right angles), and it changes exactly when it is an ADDRESS (something read off the frame — coordinates, slopes, intercepts, coefficients). Rotation is an isometry, an orthogonal transformation: it preserves the dot product, and every dot-product quantity inherits the preservation. Every frame-reading inherits the change. Figure F7 draws the two piles; the table prices each row with its witness.',
    },
    {
      kind: 'figure',
      caption: 'The invariant census as a picture: the emerald panel gathers what no rotation can touch — distances, angles, parallelism, perpendicularity, the degree of the equation, the origin distance, the intercept sum — and the violet panel gathers what the turn re-prices — slopes, intercepts, coefficients, addresses, the equation\u2019s written form. The amber arrow between the panels is the sorting principle: measurements survive, addresses change. The footnote line adds the degree guarantee: a first-degree equation never grows an XY term under rotation.',
      svg: cg205F7(
        'The invariant census: a green panel of quantities that survive rotation (distances, angles, parallelism, degree, origin distance, intercept sum) beside a violet panel of quantities that change (slopes, intercepts, coefficients, addresses, written form)',
        'Two bordered panels side by side. The left green-bordered panel lists six surviving quantities as pills; the right violet-bordered panel lists six frame-bound quantities as pills. An amber double arrow sits between the panels. Three footnote lines state the isometry principle, the address reading principle, and the degree guarantee.',
      ),
    },
    {
      kind: 'table',
      caption: 'The invariant census, row by row: each quantity, its verdict under a rotation of axes, the machinery that decides it, and the pinned witness that certifies it.',
      head: ['quantity', 'survives?', 'the machinery', 'the witness'],
      rows: [
        ['distance between two points', 'yes — isometry', 'the dot product is preserved', 'd(P, Q) reads the same at every θ'],
        ['angle between two lines', 'yes', 'slopes re-read through tan θ, angle intact', 'the axes\u2019 images stay 90° apart'],
        ['parallelism and perpendicularity', 'yes', 'A₁B₂ − A₂B₁ = 0 and A₁A₂ + B₁B₂ = 0 survive', 'the collapsed Y = 0 keeps its neighbours'],
        ['degree of the equation', 'yes', 'linear substitution into a linear form is linear', 'x = 2 → X − Y = 2√2 = 2.8284271, still degree 1'],
        ['origin distance p', 'yes', 'A² + B² = a² + b² (Equation (2.26))', 'L: 12/5 = 2.4 at every θ'],
        ['intercept sum 1/a² + 1/b²', 'yes — it is 1/p²', 'Equation (2.28)', 'L: 25/144 in both frames'],
        ['the slope of a line', 'no', 'm re-read through the turn', 'slope −2 becomes 3 at 45° (Y = 3X)'],
        ['the intercepts a and b', 'no', 'Equation (2.27) re-prices them', '4, 3 → 2.6097871, 6.1096635 at 30°'],
        ['the point addresses', 'no', 'Equations (2.23)–(2.24)', '(4, 2) → (4.4641016, −0.2679492)'],
      ],
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The slopes move: a line of old slope m reads in the turned frame with a new slope mixed from m and θ — the witness pair of Illustration 5 saw the pair (A, B) = (3.2320508, 1.5980762) emerge from (2, 3), and the exercise register below watches slope −2 become 3 under a 45° turn.',
        'The intercepts move: Equation (2.27) re-prices both of them, and the spine line\u2019s pair (4, 3) became (2.6097871, 6.1096635) at 30° — moved, yet with their reciprocal squares locked at 25/144.',
        'The coefficients move, all three slots that depend on a and b — only the constant c is rotation-proof, because only the origin is fixed; a SHIFT of origin (2.4) moves c instead and leaves a, b alone — the two rigid moves touch disjoint parts of the equation.',
        'The addresses move: every point of the plane is re-addressed at once, the witness being (4, 2) → (4.4641016, −0.2679492) with its exact round trip.',
        'The written form moves: the same line may read Y = 0 (collapsed onto an axis), X = p (perpendicular to an axis) or a full two-term equation, depending on θ — which is why the exam insists on the frame before accepting any reading.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census works — the isometry sentence',
      text: 'A rotation of axes is an orthogonal transformation: it changes basis from (1, 0), (0, 1) to the unit pair (cos θ, sin θ), (−sin θ, cos θ), and orthonormal bases compute the same dot product. Every length is a square root of a dot product with itself; every angle is a ratio of dot products; parallelism and perpendicularity are dot-product statements. So the whole left panel of Figure F7 is one theorem wearing six costumes. The right panel is the same sentence read backwards: coordinates, slopes and intercepts are not dot products — they are comparisons against the frame\u2019s private directions — and the frame\u2019s private directions are exactly what the turn moved. This is the reason 2.2\u2019s distance machine and angle machine needed no repair after 2.4\u2019s shift, and it is the reason none is needed here.',
    },
    {
      kind: 'para',
      text: 'One honesty note, named precisely and left untaught. Substituting Equations (2.23) into a SECOND-degree equation — an x², an xy, a y² — mixes the new monomials among themselves: x·y becomes (X cos θ − Y sin θ)(X sin θ + Y cos θ), which carries an XY term of its own, and the conic chapters live on exactly that mixing, choosing θ to kill the cross-term and reveal a circle, ellipse, parabola or hyperbola in standard position. For FIRST-degree equations the danger is absent — a linear substitution of a linear form is linear, and no XY term can be born — which is why this lesson can make degree an invariant and promise it in writing. The conic doorstep is now visible from here: the same machine, one degree higher, is the whole of chapter 4\u2019s method. It is named so that the bridge is honest; it is not developed, because that ground has its own seats.',
    },
    {
      kind: 'example',
      title: 'Illustration 8 — the degree guarantee at work: x = 2 under a 45° rotation',
      steps: [
        'Take the vertical line x = 2 and turn the axes by 45°: substitute the forward machine x = (X − Y)/√2.',
        'The equation reads (X − Y)/√2 = 2, and multiplying through by √2 gives X − Y = 2√2 = 2.8284271.',
        'Inspect the form: two terms, both first-degree, no XY product anywhere — the equation is still a line\u2019s equation, degree 1, as promised.',
        'Cross-check the geometry: x = 2 is parallel to the old y-axis; the turned frame\u2019s X − Y = 2√2 has slope 1 in the new frame, which is exactly parallel to the old y-axis as seen from the 45° frame — the line\u2019s direction survived, its description changed.',
        'Contrast, by naming only: had the equation been x·y = 2, the same substitution would have mixed X², XY and Y² terms — degree survives, but the cross-term is the conic chapters\u2019 business, not ours.',
      ],
      answer: 'x = 2 reads X − Y = 2.8284271 in the 45° frame — degree 1 preserved, no cross-term possible at first degree; the guarantee holds in writing.',
    },

    /* -------------------------------------------------------------- */
    /* (v) THE CHAPTER SYNTHESIS                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Synthesis — Five Lessons, One Line' },
    {
      kind: 'para',
      text: 'This is the seat where the chapter closes, and the closing arc maps all five lessons at once. The chapter asked one question five ways: what is a straight line, and what can be said about it that survives every change of viewpoint? Lesson 2.1 gave the line its names — slope first, then the six equation forms, each a different address for the same object. Lesson 2.2 taught measurement: angles between lines, distances of points from lines, the foot and the image, concurrency of three lines — the machines that turn pictures into numbers. Lesson 2.3 taught population: the family of lines, the pencil through a common point, the fixed point hiding in a parameter, the farthest member — the line joined to its kin. Lesson 2.4 performed the first rigid move, the sideways shift, and proved the first invariance: measurements survive translation. This lesson performed the second rigid move, the turn, and completed the census: measurements survive EVERYTHING the frame can do to itself. The map of Figure F8 walks the arc; the table below reads one single line — the spine line L: 3x + 4y − 12 = 0 — in all five lessons\u2019 languages, which is the chapter\u2019s whole argument compressed into one row-set.',
    },
    {
      kind: 'figure',
      caption: 'The chapter synthesis map: five stations (2.1 slope and forms, 2.2 angles distances concurrency, 2.3 the family, 2.4 the shift, 2.5 the rotation) chained left to right by amber arrows, and beneath them the spine panel where the true-slope line L: 3x + 4y = 12 carries one reading per lesson, each tied by a thin connector to a point on the line. From station 2.5 the amber handoff arrow drops to the next chapter — Pair of Straight Lines, two lines in one equation — and beyond it the conic doorstep. The figure is the chapter\u2019s table of contents drawn as a journey.',
      svg: cg205F8(
        'The chapter synthesis map: five lesson stations chained by arrows above the spine line 3x + 4y = 12 carrying one reading per lesson, with a handoff arrow to chapter 3',
        'Five white discs labelled 2.1 through 2.5 with coloured rings sit in a row, each captioned with its lesson name, joined by amber arrows. Below, a bordered panel holds a small true-scale drawing of the emerald line L: 3x + 4y = 12 on blue mini-axes, with five colour-dotted readings listed to its right, one per lesson. An amber dashed arrow leads from the 2.5 disc down to two pills naming the next chapter and the conic doorstep.',
      ),
    },
    {
      kind: 'table',
      caption: 'The spine line L: 3x + 4y − 12 = 0 read across all five lessons — the chapter synthesis in one table: the question each lesson answered, the reading L carries there, and the tool each lesson left in the register.',
      head: ['lesson', 'the question it answers', 'L as it reads there', 'the tool it leaves behind'],
      rows: [
        ['2.1 Slope and the Forms', 'which way, and how steep?', 'slope −3/4; intercepts (4, 0) and (0, 3); point-slope, two-point, intercept, slope-intercept, normal, symmetric — all six written', 'the forms and the slope machine'],
        ['2.2 Angles, Distances, Concurrency', 'how far? at what angle? do they meet?', 'd((1, 2), L) = 1/5; foot (1.12, 2.16); image (1.24, 2.32); normal form p = 12/5 with cos α = 3/5, sin α = 4/5', 'the distance, foot and image machines'],
        ['2.3 The Family of Lines', 'what do a line\u2019s kin share?', 'the pencil through I(3/5, 8/5) = L ∩ L₂; members L + λL₂; the centroid identity L(A) + L(B) + L(C) = 3L(G)', 'the λ-family and fixed-point machines'],
        ['2.4 Shifting the Axes', 'what survives a sideways move?', 'origin (2, 3): L reads 3X + 4Y + 6 = 0; the distance cross-check 6/5 = 1.2 in both frames; constant-kill at (0, 3) → 3X + 4Y = 0', 'the translation machine, the first invariants'],
        ['2.5 Rotation and the Invariants', 'what survives a turn?', 'intercepts 4, 3 → 2.6097871, 6.1096635 at 30°; 1/a² + 1/b² = 25/144 forever; d(O, L) = 12/5 in every frame', 'the rotation machine and the full census'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 9 — one line, five lessons: the walk in numbers',
      steps: [
        'Station 2.1 reads L\u2019s forms: slope −3/4, intercept form x/4 + y/3 = 1, slope-intercept y = −(3/4)x + 3, normal form (3/5)x + (4/5)y = 12/5 — one line, six descriptions, all consistent.',
        'Station 2.2 measures it: the distance of P(1, 2) from L is |3 + 8 − 12|/5 = 1/5 = 0.2; the foot of the perpendicular is (28/25, 54/25) = (1.12, 2.16); the image of P is (31/25, 58/25) = (1.24, 2.32).',
        'Station 2.3 populates it: L meets 2x + 3y − 6 = 0 at I(3/5, 8/5), and every line (3x + 4y − 12) + λ(2x + 3y − 6) = 0 passes through I — the family machine holding L\u2019s hand.',
        'Station 2.4 moves the frame: origin to (2, 3) re-addresses L as 3X + 4Y + 6 = 0, and the new origin\u2019s distance to L is 6/5 = 1.2 — read in either frame, the check 2.4 pinned.',
        'Station 2.5 turns the frame: at 30° the intercepts move to 2.6097871 and 6.1096635, while 1/a² + 1/b² stays 25/144 and d(O, L) stays 12/5 = 2.4 — the census closing the register.',
        'The moral of the walk: five different machines, one unchanging object — the line was never any of its descriptions; the chapter\u2019s invariants are the proofs of that sentence.',
      ],
      answer: 'The spine line reads: slope −3/4 (2.1), d((1, 2), L) = 1/5 (2.2), pencil through (3/5, 8/5) (2.3), 3X + 4Y + 6 = 0 from (2, 3) (2.4), 25/144 and 12/5 under any turn (2.5).',
    },
    {
      kind: 'para',
      text: 'The examination register — the JEE workhorse habits this chapter leaves behind. First, choose the frame: when a question prices a line\u2019s distance or asks where a line sits relative to an axis, choosing θ to kill a coefficient (tan θ = b/a for the perpendicular reading, tan θ = −a/b for the collapse) converts a two-term equation into a one-term reading, and one-term equations are answered by inspection. Second, read invariants as checks: any distance you compute in a moved frame must agree with the old-frame value (2.4\u2019s 6/5, this lesson\u2019s 12/5), and any intercept sum must return 1/p² — if the numbers disagree, the frame was mis-set, and the invariant catches the error before the answer sheet does. Third, run the machine table: (2.23) forward, (2.24) inverse, (2.25) substitution, (2.27) intercepts, (2.28) the invariant — five formulas cover every rotation question the syllabus asks at this level. The Illustration below runs habit one end to end.',
    },
    {
      kind: 'example',
      title: 'Illustration 10 — the workhorse: choose θ to kill the X-coefficient',
      steps: [
        'Task: read the line 2x + y − 4 = 0 in a frame whose X-axis lies ALONG the line — that is, choose θ so the new equation has no X-term (A = 0) and the line reads Y = constant.',
        'Set A = a cos θ + b sin θ = 0 with a = 2, b = 1: 2 cos θ + sin θ = 0, so tan θ = −2 — the frame whose X-axis is parallel to the line of slope −2, exactly the collapse condition.',
        'Turn instead to the cousin frame that kills B (tan θ = b/a = 1/2): sin θ = 1/√5 = 0.4472136, cos θ = 2/√5 = 0.8944272, and then A = 2 × 0.8944272 + 1 × 0.4472136 = 2.2360680 = √5.',
        'The new equation: √5·Y − 4 = 0, that is Y = 4/√5 = 1.7888544 — a line parallel to the new X-axis, 1.7888544 units above it.',
        'The invariant check: the origin distance of 2x + y − 4 = 0 is |−4|/√(2² + 1²) = 4/√5 = 1.7888544, and the new reading says exactly 1.7888544 — Equation (2.26) catching the arithmetic before any examiner can.',
        'The register\u2019s lesson: the choice of θ is a problem-solving MOVE, not a ritual — the frame you choose decides how much work remains.',
      ],
      answer: 'tan θ = 1/2 turns 2x + y − 4 = 0 into Y = 4/√5 = 1.7888544, and the invariant confirms it equals the origin distance 4/√5.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam callout — what the chapter will ask, and what this seat answers',
      text: 'The rotation-of-axes inventory asked at this level is short and the chapter now owns all of it: re-address a point (run Equation (2.24), verify by the round trip), transform a line\u2019s equation (Equation (2.25) or direct substitution), find the θ that collapses a line onto an axis or stands it perpendicular (tan θ = −a/b along, tan θ = b/a across), and quote the invariants (the origin distance, the intercept sum 25/144-style, the degree guarantee). The classic traps are the direction trap of this lesson\u2019s warning box (axes by θ acts like points by −θ), the intercept trap (intercepts MOVE under rotation — only their reciprocal-square sum is fixed), and the constant trap (a rotation leaves c alone; a shift moves c — the two moves are not interchangeable). Numbers to carry cold from this seat: (4, 2) → (4.4641016, −0.2679492) at 30°; (2, 2) → (2.8284271, 0) at 45°; x + y = 1 → X = 0.7071068; the spine line\u2019s 25/144 and 12/5 in every frame.',
    },
    {
      kind: 'para',
      text: 'The handoff. Chapter 2 ends here with its instrument complete: a line can be named six ways, measured, joined to its family, and read from a frame that has been shifted or turned — with a census of quantities that no rigid move can alter. Chapter 3, Pair of Straight Lines, opens by putting TWO lines into one equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 and asking what the family machines can do for a pair — the angle between them, their bisectors, their point of intersection, all read without ever separating the pair. And beyond it, the conic chapters will take the rotation machine of this lesson to its full power, choosing θ to kill cross-terms in second-degree equations and revealing the ellipse and the hyperbola in standard position — the doorstep this chapter has reached, named in section (iv) and left honestly unopened. The instrument is yours; the next chapter simply runs it on two lines at once.',
    },

    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The axes are rotated through 30° counterclockwise about the same origin. The old point (4, 2) now reads',
          options: [
            '(2.2320508, 4.4641016) — the coordinates swapped and squared',
            '(4.4641016, 0.2679492) — a positive ordinate, because the turn lifted the point',
            '(2.0000000, 4.0000000) — the distances from the new axes, both positive',
            '(5.0000000, 0.0000000) — the point\u2019s distance from the origin, placed on the new axis',
            '(4.4641016, −0.2679492) — the inverse machine with cos 30° = 0.8660254, sin 30° = 0.5',
          ],
          answer: 4,
          explain: 'Run Equation (2.24), the inverse machine, because the old address is known: X = 4 × 0.8660254 + 2 × 0.5 = 4.4641016 and Y = −4 × 0.5 + 2 × 0.8660254 = −0.2679492 — option (e), the pinned witness. Option (b) is the direction trap: the frame tilted UP and away from the point, so a point on the old x-axis ends just BELOW the new one — the ordinate is negative, and this point, which sits below the new X-axis, correctly reads −0.2679492. Option (c) confuses the new coordinates with distances from the new axes, which are |X| and |Y|, not the signed readings. Option (d) replaces the address with the origin distance 4.4721360 ≈ 5, which is invariant but is not an address. The round trip certifies the right option: 4.4641016 × 0.8660254 − (−0.2679492) × 0.5 = 3.8660254 + 0.1339746 = 4, and the y-coordinate returns 2 as well.',
        },
        {
          q: 'Under a 45° rotation of the axes, the line x − y = 0 becomes',
          options: [
            'X + Y = 0 — the line tilts the other way',
            'X = 0 — the line has become the new Y-axis',
            '√2·X = 0, an equation about the abscissa alone',
            'Y = 0 — the line IS the new X-axis, witness (2, 2) → (2.8284271, 0)',
            'it is unchanged: rotations of axes leave lines fixed',
          ],
          answer: 3,
          explain: 'Substitute the forward machine: (X − Y)/√2 − (X + Y)/√2 = −2Y/√2 = −√2·Y = 0, so the equation reads Y = 0 — option (d). The pinned witness confirms it: the old point (2, 2) lies on the line and reads X = 4/√2 = 2.8284271, Y = 0, exactly on the new X-axis, as Figure F3 draws. Option (a) errs in the substitution signs: the y-machine ADDS Y sin θ to X sin θ, so the difference eliminates X, not Y. Option (b) is the collapse of the OTHER diagonal: x + y = 0 would read X = 0 at 45°. Option (c) has the right flavour (Y-terms gone) but kills the wrong variable — the surviving terms are in Y. Option (e) denies the whole lesson: a rotation of axes changes every address, and a line\u2019s equation is written in addresses.',
        },
        {
          q: 'Under the same 45° rotation, the line x + y = 1 reads',
          options: [
            'Y = 1 — the intercept survives unchanged',
            'X = 0.7071068 = 1/√2 — a line parallel to the new Y-axis, the reading equal to the origin distance',
            'X + Y = 1 — rotations never alter a line\u2019s equation',
            '√2·Y = 1, a line parallel to the new X-axis',
          ],
          answer: 1,
          explain: 'Substitute: (X − Y)/√2 + (X + Y)/√2 = 2X/√2 = √2·X = 1, so X = 1/√2 = 0.7071068 — option (b), the pinned reading of Figure F4. The cross-check seals it: the origin distance of x + y = 1 is 1/√(1² + 1²) = 0.7071068, and a line parallel to the new Y-axis at coordinate X = 0.7071068 sits exactly that far from the origin — measurement and address agree. Option (a) mistakes the intercept for an invariant: intercepts move under rotation (only 1/a² + 1/b² is fixed). Option (c) denies that the equation changes — but the line\u2019s slope −1 is a frame reading, and the frame turned. Option (d) kills the wrong coefficient: the Y-terms cancelled, not the X-terms, so the equation constrains X.',
        },
        {
          q: 'The spine line L: 3x + 4y = 12 has intercepts a = 4, b = 3. After rotating the axes by 30°, the quantity 1/a² + 1/b²',
          options: [
            'becomes 1/2.6097871 + 1/6.1096635, a different number, because intercepts change',
            'becomes 25/72 — the turn halves it',
            'stays 25/144 = 0.1736111: the rotated intercepts 2.6097871 and 6.1096635 give the same sum, since the sum equals 1/p²',
            'is undefined in the new frame — the line no longer cuts both axes',
          ],
          answer: 2,
          explain: 'The intercept invariant (Equation (2.28)) is the whole point: 1/a² + 1/b² = 1/p², and the origin distance p is rotation-proof, so the sum must survive. The numbers run both ways: old frame 1/16 + 1/9 = 25/144 = 0.1736111; new frame 1/2.6097871² + 1/6.1096635² = (4.5980762² + 1.9641016²)/144 = 25.0000000/144 — the same 25/144, option (c). Option (a) drops the squares: 1/A′ + 1/B′ is a different (frame-bound) quantity, and the invariant is about reciprocal SQUARES. Option (b) invents a halving no theorem supplies. Option (d) is false on the arithmetic: the rotated intercepts 2.6097871 and 6.1096635 exist (Figure F5 draws both feet), so the line still cuts both new axes — the invariant holds precisely because they do.',
        },
        {
          q: 'As the axes rotate through ANY angle θ, the distance from the origin to the spine line L: 3x + 4y − 12 = 0 is',
          options: [
            '2.4 only when θ = 0; it grows as the frame turns',
            '12/5 = 2.4 in every frame — A² + B² = a² + b² keeps the denominator at 5',
            '12/√25 = 12/5 in the old frame but |−12|/√(A² + B²) with A, B changing, so it varies',
            '25/144, the intercept invariant, read as a distance',
          ],
          answer: 1,
          explain: 'Option (b) is the origin-distance invariance: under any rotation the coefficients go to A = a cos θ + b sin θ and B = −a sin θ + b cos θ, and Equation (2.26) gives A² + B² = a² + b² = 25 for every θ, so d = |−12|/√25 = 12/5 = 2.4000000 always — Figure F6 drew the same drop in two frames. Option (a) forgets that the COEFFICIENTS move with the frame: the growing-frame picture applies to fixed-coefficient formulas fed wrong inputs, not to the line\u2019s true reading. Option (c) is half-right and stops early — A and B do change, but their squares sum to the constant 25, which is exactly the content of the identity; the distance cannot vary. Option (d) confuses the invariant with its reciprocal square: 25/144 is 1/p², a dimensionless ratio, not a distance — the distance is its reciprocal square root, 2.4.',
        },
      ],
    },

    {
      kind: 'exercises',
      title: 'Exercises — The Machine, the Collapse, the Invariants',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Write the rotation-of-axes machines for θ = 90° (forward and inverse), and re-address the point (2, 0) in a frame rotated 90°. Verify by the round trip.',
            solution: [
              'Write the machines at 90°, where cos 90° = 0 and sin 90° = 1: forward x = −Y, y = X; inverse X = y, Y = −x.',
              'Take (x, y) = (2, 0) in the inverse machine: X = 0, Y = −2.',
              'So (2, 0) reads (0, −2) — the old unit-arm point swings to the negative new Y-axis, exactly the direction trap of this lesson (the frame turned up, the point stayed put).',
              'Check the round trip with the forward machine: x = X cos 90° − Y sin 90° = 0 − (−2)(1) = 2, and y = X sin 90° + Y cos 90° = 0 — both old coordinates return.',
            ],
            answer: 'At 90°: x = −Y, y = X; X = y, Y = −x. (2, 0) → (0, −2); the round trip returns (2, 0) exactly.',
          },
          {
            q: 'Re-address the point (1, 1) under a 45° rotation of the axes, and state which axis it lands on.',
            solution: [
              'Use the inverse machine at 45°, where cos 45° = sin 45° = 0.7071068: X = x cos θ + y sin θ, Y = −x sin θ + y cos θ.',
              'Take (1, 1): X = 1 × 0.7071068 + 1 × 0.7071068 = 1.4142136, and Y = −1 × 0.7071068 + 1 × 0.7071068 = 0.',
              'So the reading is (1.4142136, 0) — the ordinate is ZERO.',
              'Hence the point sits exactly on the new X-axis: the line y = x makes 45° with the old x-axis, and the 45° frame was built along it (the collapse of Illustration 3 seen from the point\u2019s side).',
            ],
            answer: '(1, 1) → (1.4142136, 0) — on the new X-axis, ordinate 0, abscissa √2.',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'Re-address the point (−2, 5) under a 30° rotation of the axes, giving seven-decimal readings, and verify the round trip.',
            solution: [
              'Run the inverse machine at 30° (cos 30° = 0.8660254, sin 30° = 0.5): X = x cos θ + y sin θ, Y = −x sin θ + y cos θ.',
              'Take (−2, 5): X = −2 × 0.8660254 + 5 × 0.5 = −1.7320508 + 2.5 = 0.7679492.',
              'Now Y = 2 × 0.5 + 5 × 0.8660254 = 1 + 4.3301270 = 5.3301270.',
              'So (−2, 5) reads (0.7679492, 5.3301270) — the point sits just past the new Y-axis, deep in the second quadrant of the new frame (Figure S1 draws both projections).',
              'Verify the round trip: x = X cos 30° − Y sin 30° = 0.7679492 × 0.8660254 − 5.3301270 × 0.5 = 0.6650635 − 2.6650635 = −2, and y = X sin 30° + Y cos 30° = 0.3839746 + 4.6160254 = 5.',
            ],
            answer: '(−2, 5) → (0.7679492, 5.3301270); the round trip returns (−2, 5) exactly.',
            figures: [
              {
                caption: 'Solved on the figure: the point (−2, 5) with its dashed projections onto the 30° axes — the feet land at 0.7679492 on the new X-axis and 5.3301270 out the new Y-axis — with the machine\u2019s arithmetic and the round trip on the footnote lines.',
                svg: cg205S1(),
              },
            ],
          },
          {
            q: 'The line 2x + y = 0 is read in a frame rotated by 45°. Find its new equation and its new slope, and check the slope against the angle the line makes with the new X-axis.',
            solution: [
              'Substitute the forward machine: with cos 45° = sin 45° = 0.7071068, x = (X − Y)/√2 and y = (X + Y)/√2.',
              'The equation becomes 2(X − Y)/√2 + (X + Y)/√2 = 0.',
              'Collect: (3X − Y)/√2 = 0, so the new equation is Y = 3X — new slope 3.',
              'Check by angles: the old slope is −2, so the line makes arctan(−2) with the old x-axis, that is −63.435°; the new X-axis sits at 45°; the angle between line and new axis is −63.435° − 45° ≡ 71.565°, and tan 71.565° = 3 — the new slope is confirmed.',
              'Hence the lesson\u2019s pattern: slopes are frame readings (they moved from −2 to 3), while the line itself never stirred.',
            ],
            answer: '2x + y = 0 reads Y = 3X in the 45° frame — new slope 3, confirmed by tan 71.565° = 3.',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'Through what angle θ must the axes be rotated so that the line x − √3·y = 0 becomes the new X-axis? Verify on the point (1, 1/√3).',
            solution: [
              'The line x − √3·y = 0 has slope 1/√3, so it makes arctan(1/√3) = 30° with the old x-axis.',
              'For the line to BE the new X-axis, the frame must turn by exactly that angle: θ = 30°.',
              'Verify with the inverse machine at 30° on the line\u2019s point (1, 1/√3): X = 1 × 0.8660254 + (1/√3) × 0.5 = 0.8660254 + 0.2886751 = 1.1547005.',
              'Y = −1 × 0.5 + (1/√3) × 0.8660254 = −0.5 + 0.5 = 0 — the ordinate vanishes, the point sits on the new X-axis.',
              'Hence the collapse condition confirmed: the new equation is Y = 0, the same reading x − y = 0 earned at 45° (Illustration 3), now earned at 30° by a line of slope 1/√3.',
            ],
            answer: 'θ = 30°; the witness (1, 1/√3) reads (1.1547005, 0.0000000) — the line collapses to Y = 0.',
          },
          {
            q: 'Re-address the point (5, 0) under a 60° rotation of the axes, and verify that the origin distance is the same in both frames.',
            solution: [
              'Run the inverse machine at 60° (cos 60° = 0.5, sin 60° = 0.8660254): X = 5 × 0.5 + 0 = 2.5.',
              'Y = −5 × 0.8660254 + 0 × 0.5 = −4.3301270.',
              'So (5, 0) reads (2.5, −4.3301270) — the unit-arm point swings far below the new X-axis, the direction trap at its largest.',
              'Old origin distance: √(5² + 0²) = 5.',
              'New origin distance: √(2.5² + 4.3301270²) = √(6.25 + 18.75) = √25 = 5 — identical, as the isometry census promised (distances survive every turn).',
            ],
            answer: '(5, 0) → (2.5, −4.3301270); the origin distance is 5 in both frames.',
          },
          {
            q: 'Find the angle θ (as a tan) for which the spine line L: 3x + 4y − 12 = 0 becomes parallel to the new Y-axis, and give the new equation.',
            solution: [
              'Parallel to the new Y-axis means no Y-term: the coefficient B = −a sin θ + b cos θ must vanish, with a = 3, b = 4.',
              'Set −3 sin θ + 4 cos θ = 0: tan θ = 4/3 — the frame whose X-axis points along the line\u2019s normal.',
              'Take sin θ = 4/5 and cos θ = 3/5 (the 3-4-5 triangle): A = 3 × 3/5 + 4 × 4/5 = 9/5 + 16/5 = 5, and B = −3 × 4/5 + 4 × 3/5 = −12/5 + 12/5 = 0.',
              'The new equation: 5X − 12 = 0, that is X = 12/5 = 2.4.',
              'The invariant closes it: 12/5 is exactly the origin distance of L — a line parallel to the new Y-axis at the perpendicular reading must sit at d(O, L), and it does (Figure S2 draws the frame and the drop).',
            ],
            answer: 'tan θ = 4/3; L reads 5X = 12, that is X = 12/5 = 2.4 — the perpendicular reading at the origin distance.',
            figures: [
              {
                caption: 'Solved on the figure: the tan θ = 4/3 frame with its new X-axis along the normal of L — the emerald spine line cuts the old axes at (4, 0) and (0, 3), the amber drop from O along the new X-direction meets it with a right angle at X = 12/5 = 2.4, and the footnotes carry the coefficient arithmetic that killed the Y-term.',
                svg: cg205S2(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'The line x + 2y = 4 has intercepts a = 4 and b = 2. Rotate the axes by 45°, compute both new intercepts, and verify the intercept invariant in both frames.',
            solution: [
              'Old frame: 1/a² + 1/b² = 1/16 + 1/4 = 1/16 + 4/16 = 5/16 = 0.3125.',
              'New X-coefficient: a cos 45° + b sin 45° = (1 + 2)/√2 = 3/√2 = 2.1213204, so the new X-intercept is A′ = 4/(3/√2) = 4√2/3 = 1.8856181.',
              'New Y-coefficient: −a sin 45° + b cos 45° = (−1 + 2)/√2 = 1/√2 = 0.7071068, so the new Y-intercept is B′ = 4/(1/√2) = 4√2 = 5.6568542.',
              'New-frame sum: 1/A′² + 1/B′² = 9/32 + 1/32 = 10/32 = 5/16 — the same 0.3125, the invariant holding on the moved intercepts (Figure S3).',
              'Cross-check with the origin distance: p = 4/√(1 + 4) = 4/√5 = 1.7888544, and 1/p² = 5/16 — both readings of Equation (2.28) agree.',
            ],
            answer: 'A′ = 4√2/3 = 1.8856181, B′ = 4√2 = 5.6568542; 1/a² + 1/b² = 5/16 = 0.3125 in BOTH frames, equal to 1/p² with p = 4/√5.',
            figures: [
              {
                caption: 'Solved on the figure: the emerald line x + 2y = 4 with old intercepts (4, 0) and (0, 2), its 45°-frame intercepts A′ = 1.8856181 and B′ = 5.6568542 marked on the dashed axes, the green 5/16 badge, and both frames\u2019 arithmetic on the footnote lines.',
                svg: cg205S3(),
              },
            ],
          },
          {
            q: 'Read the line 2x + 3y = 6 in a frame rotated by 90°. Give the new equation, the new intercepts, and verify the origin distance is unchanged.',
            solution: [
              'At 90° the machines collapse to x = −Y and y = X (cos 90° = 0, sin 90° = 1).',
              'Substitute: 2(−Y) + 3X = 6, that is 3X − 2Y = 6.',
              'New intercepts: X-axis where Y = 0 gives X = 2; Y-axis where X = 0 gives Y = −3 — the old pair (3, 0), (0, 2) has swapped with one sign flipped.',
              'Old origin distance: 6/√(4 + 9) = 6/√13 = 1.6641006.',
              'New origin distance: 6/√(9 + 4) = 6/√13 = 1.6641006 — identical, the coefficient norm A² + B² = a² + b² = 13 surviving the quarter-turn.',
            ],
            answer: '2x + 3y = 6 reads 3X − 2Y = 6 at 90°; new intercepts (2, 0) and (0, −3); d(O, L) = 6/√13 = 1.6641006 in both frames.',
          },
          {
            q: 'A point has new address (3, 4) in a frame rotated 45° from the original. Find its old address, and verify by running the forward machine back.',
            solution: [
              'This is the inverse direction in reverse: the OLD address comes from the forward machine x = X cos θ − Y sin θ, y = X sin θ + Y cos θ.',
              'At 45°: x = (3 − 4)/√2 = −1/√2 = −0.7071068.',
              'y = (3 + 4)/√2 = 7/√2 = 4.9497475.',
              'So the old address is (−0.7071068, 4.9497475) — a quadrant-II point that the 45° frame reads as a clean quadrant-I (3, 4).',
              'Verify forward into the new frame: X = x cos 45° + y sin 45° = (−0.7071068 + 4.9497475) × 0.7071068 = 4.2426407 × 0.7071068 = 3.0000000, and Y = (0.7071068 + 4.9497475) × 0.7071068 = 5.6568542 × 0.7071068 = 4.0000000 — both new coordinates return.',
            ],
            answer: 'Old address (−0.7071068, 4.9497475); the forward machine returns (3, 4) exactly.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Prove that A² + B² = a² + b² for the transformed coefficients of ax + by + c = 0 under a rotation through θ, and conclude that the origin distance is rotation-invariant.',
            solution: [
              'Write the transformed coefficients from Equation (2.25): A = a cos θ + b sin θ and B = −a sin θ + b cos θ.',
              'Expand the sum of squares: A² + B² = a² cos²θ + 2ab cos θ sin θ + b² sin²θ + a² sin²θ − 2ab sin θ cos θ + b² cos²θ.',
              'The cross-terms cancel in pairs: 2ab cos θ sin θ − 2ab sin θ cos θ = 0.',
              'Collect by cos²θ + sin²θ = 1: A² + B² = a²(cos²θ + sin²θ) + b²(sin²θ + cos²θ) = a² + b² — an identity in θ, true for every angle.',
              'Conclude: d(O, L) = |c|/√(A² + B²) = |c|/√(a² + b²), the same number in every rotated frame — the algebraic face of the isometry (the spine line: 12/5 = 2.4 at every θ).',
            ],
            answer: 'A² + B² = a² + b² (cross-terms cancel, cos²θ + sin²θ = 1); hence d(O, L) = |c|/√(a² + b²) is rotation-invariant — Equation (2.26).',
          },
          {
            q: 'For the line x/5 + y/12 = 1, compute 1/a² + 1/b², deduce the origin distance from the invariant reading, and confirm against the direct distance formula.',
            solution: [
              'Compute the invariant sum: 1/5² + 1/12² = 1/25 + 1/144 = 144/3600 + 25/3600 = 169/3600 = 0.0469444.',
              'Read the distance from the invariant: p = 1/√(169/3600) = 60/13 = 4.6153846.',
              'Confirm directly: clear denominators to 12x + 5y = 60, so p = 60/√(12² + 5²) = 60/13 = 4.6153846 — the two readings match digit for digit.',
              'Notice the 5-12-13 triangle inside: √(12² + 5²) = 13, the same triple the origin-distance lesson of 1.1 pinned at (−5, −12) → 13.',
              'The exam shortcut stands: for ANY intercept line, p = 1/√(1/a² + 1/b²) with no general form ever written — and being 1/p², the sum 169/3600 survives every rotation.',
            ],
            answer: '1/25 + 1/144 = 169/3600 = 0.0469444; p = 60/13 = 4.6153846 by the invariant and by the direct formula — identical.',
          },
          {
            q: 'Explain why the degree of a polynomial equation is never changed by a rotation of axes, why a FIRST-degree equation can never acquire an XY term, and name (without developing) where the cross-term machinery is actually needed.',
            solution: [
              'The substitution is linear: x and y are replaced by linear combinations of X and Y (Equations (2.23)).',
              'A linear substitution of a linear form is linear: ax + by + c maps to A·X + B·Y + c — no product of two new variables can appear, so a first-degree equation stays first-degree and the degree is an invariant.',
              'The same reasoning bounds the damage generally: each substitution multiplies degrees additively at worst, and here the multiplier is 1, so NO degree can grow — a quadratic stays a quadratic, a cubic a cubic.',
              'For second-degree equations the term x·y becomes (X cos θ − Y sin θ)(X sin θ + Y cos θ), which mixes X², XY and Y² — cross-terms are born and killed by choice of θ.',
              'Name the ground and stop: that cross-term machinery is the method of the conic chapters (circle, ellipse, parabola, hyperbola in standard position), deliberately not developed in this first-degree seat.',
            ],
            answer: 'Degree is invariant because the substitution is linear with multiplier 1; first-degree equations cannot grow XY terms; the cross-term machinery belongs to the conic chapters — named here, taught there.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'A point is re-addressed under a 30° rotation, and then the new frame is rotated a further 60° (total 90°). Show that re-addressing (4, 2) by the two successive moves gives the same answer as one direct 90° move — the composition of rotations is a rotation.',
            solution: [
              'First move (30°), on the pinned witness: (4, 2) → (4.4641016, −0.2679492).',
              'Second move (60° more), applied to that new address: X″ = X cos 60° + Y sin 60° = 4.4641016 × 0.5 + (−0.2679492) × 0.8660254 = 2.2320508 − 0.2320508 = 2.0.',
              'Y″ = −X sin 60° + Y cos 60° = −4.4641016 × 0.8660254 + (−0.2679492) × 0.5 = −3.8660254 − 0.1339746 = −4.0.',
              'The two-step result: (4, 2) → (2, −4).',
              'Direct 90° move: X = x cos 90° + y sin 90° = 4 × 0 + 2 × 1 = 2, and Y = −x sin 90° + y cos 90° = −4 + 0 = −4 — identical.',
              'Hence the structural fact: rotating axes by θ₁ then θ₂ re-addresses exactly as one rotation by θ₁ + θ₂ — the machine composes, which is why the invariants could not care less how many small turns built the big one.',
            ],
            answer: 'Two-step (30° then 60°) and direct 90° both give (4, 2) → (2, −4): rotation of axes composes by adding angles.',
          },
          {
            q: 'The lines 2x + y = 0 and x − 2y = 0 are perpendicular (their slopes multiply to −1). Read both lines in a frame rotated by 30° and verify that the new slopes still multiply to −1 — perpendicularity is invariant.',
            solution: [
              'Transformed coefficients from Equation (2.25) at 30° (cos = 0.8660254, sin = 0.5): for 2x + y = 0, A₁ = 2 × 0.8660254 + 1 × 0.5 = 2.2320508 and B₁ = −2 × 0.5 + 1 × 0.8660254 = −0.1339746.',
              'New slope of the first line: m₁ = −A₁/B₁ = −2.2320508/(−0.1339746) = 16.6602540 (exactly 8 + 5√3).',
              'For x − 2y = 0: A₂ = 1 × 0.8660254 − 2 × 0.5 = −0.1339746 and B₂ = −1 × 0.5 − 2 × 0.8660254 = −2.2320508.',
              'New slope of the second line: m₂ = −A₂/B₂ = 0.1339746/(−2.2320508) = −0.0600231 (exactly −1/(8 + 5√3)).',
              'Multiply: m₁ · m₂ = 16.6602540 × (−0.0600231) = −1.0000000 — the product survives.',
              'Algebraically the product is −(2 cos θ + sin θ)(2 sin θ − cos θ)/[(2 sin θ − cos θ)(2 cos θ + sin θ)] = −1 for EVERY θ: the denominator and numerator cancel identically, so perpendicularity is a dot-product statement and no turn can break it.',
            ],
            answer: 'New slopes 16.6602540 and −0.0600231 (= 8 + 5√3 and −1/(8 + 5√3)); the product is −1 at 30° and identically −1 at every θ — perpendicularity is invariant.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The rotation machine (both directions)',
      latex: 'x = X\\cos\\theta - Y\\sin\\theta, \\quad y = X\\sin\\theta + Y\\cos\\theta \\qquad X = x\\cos\\theta + y\\sin\\theta, \\quad Y = -x\\sin\\theta + y\\cos\\theta',
      note: 'Equations (2.23) and (2.24): the forward machine mixes old-out-of-new, the inverse reads the projections onto the new axes; each is the other run at −θ, and their composition is the identity (cos²θ + sin²θ = 1). Pinned witness: (4, 2) → (4.4641016, −0.2679492) at 30°, round trip exact; (1, 1) → (1.4142136, 0) at 45°.',
    },
    {
      kind: 'formula',
      name: 'The transformed first-degree equation',
      latex: 'a(X\\cos\\theta - Y\\sin\\theta) + b(X\\sin\\theta + Y\\cos\\theta) + c = 0 \\;\\Longleftrightarrow\\; A\\,X + B\\,Y + c = 0',
      note: 'Equation (2.25) with A = a cos θ + b sin θ, B = −a sin θ + b cos θ, c unchanged: the constant never moves under a rotation of AXES (only a shift touches it). Kill B by tan θ = b/a → the perpendicular reading X = −c/A; kill A by tan θ = −a/b → the collapse Y = −c/B.',
    },
    {
      kind: 'formula',
      name: 'The coefficient norm identity',
      latex: 'A^{2} + B^{2} = a^{2} + b^{2} \\qquad \\Longrightarrow \\qquad d(O,\\, L) = \\frac{|c|}{\\sqrt{a^{2} + b^{2}}} \\text{ in every frame}',
      note: 'Equation (2.26): the cross-terms cancel in pairs and cos²θ + sin²θ = 1 collects the rest. The origin distance is rotation-invariant — the spine line holds 12/5 = 2.4 at every θ, and 2x + 3y − 6 = 0 holds 6/√13 = 1.6641006 at 30° as at 0°.',
    },
    {
      kind: 'formula',
      name: 'The rotated intercepts',
      latex: "A' = \\frac{c}{a\\cos\\theta + b\\sin\\theta}, \\qquad B' = \\frac{c}{-a\\sin\\theta + b\\cos\\theta}",
      note: 'Equation (2.27): intercepts MOVE under rotation — the spine line\u2019s 4, 3 became 2.6097871 and 6.1096635 at 30°. Only the constant c is shared between the frames; both denominators are the transformed coefficients of Equation (2.25).',
    },
    {
      kind: 'formula',
      name: 'The intercept invariant',
      latex: "\\frac{1}{a^{2}} + \\frac{1}{b^{2}} = \\frac{1}{p^{2}} = \\frac{1}{A'^{2}} + \\frac{1}{B'^{2}} \\qquad \\text{(so } p = 1\\Big/\\sqrt{\\tfrac{1}{a^{2}} + \\tfrac{1}{b^{2}}}\\text{)}",
      note: 'Equation (2.28): the sum of reciprocal intercept SQUARES is frame-blind because it equals 1/p² and p is an isometry reading. Witness: 1/16 + 1/9 = 25/144 = 0.1736111 in both frames of Figure F5; the shortcut computes p with no general form.',
    },
    {
      kind: 'formula',
      name: 'The invariant census (the chapter\u2019s closing register)',
      latex: '\\text{survive: distances, angles, parallelism, perpendicularity, degree, } p, \\; 1/a^{2} + 1/b^{2} \\qquad \\text{move: slopes, intercepts, } (a, b), \\text{ addresses}',
      note: 'The sorting principle: measurements (dot products) survive the isometry; addresses (frame readings) move. Composition: rotation by θ₁ then θ₂ acts as one rotation by θ₁ + θ₂ — the two-step witness (4, 2) → (2, −4) via 30° + 60° = 90°. Named, not taught: second-degree cross-terms are the conic chapters\u2019 ground.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'rotation of axes', def: 'The transformation in which both axes turn in the plane about the SAME origin through the SAME angle θ (counterclockwise positive), the unit and the perpendicularity untouched, and every point of the plane is re-addressed at once. It is the second rigid move of the frame (2.4\u2019s shift was the first), and its dictionary is Equations (2.23)–(2.24) — one machine read in both directions.' },
        { term: 'orthogonal transformation', def: 'A change of basis between orthonormal pairs — here from (1, 0), (0, 1) to (cos θ, sin θ), (−sin θ, cos θ) — which preserves the dot product and hence every length and angle built from it. The rotation of axes is the plane\u2019s orthogonal transformation par excellence, and the invariant census (Figure F7) is its consequence list.' },
        { term: 'old and new coordinates', def: 'The two honest addresses (x, y) and (X, Y) every point carries once the frame has turned: the old pair read on the old axes by perpendicular drops, the new pair read on the turned axes the same way. Neither is the true one — both are readings — and the machines translate between them with no residue, as the round trips certify.' },
        { term: 'the forward machine', def: 'Equation (2.23): x = X cos θ − Y sin θ, y = X sin θ + Y cos θ — the old coordinates as mixtures of the new. Used when a NEW address must be carried back to the old frame (exercise L4-3), and inside every line substitution, where it converts an equation\u2019s variables one at a time.' },
        { term: 'the inverse machine', def: 'Equation (2.24): X = x cos θ + y sin θ, Y = −x sin θ + y cos θ — the projections of the point onto the two new axes. The working direction of re-addressing; its sin-terms carry the opposite sign from the forward machine\u2019s, and mixing the two signs is the direction trap this lesson warns about.' },
        { term: 're-addressing', def: 'The act of computing a point\u2019s second address after the frame moves. It relocates nothing: (4, 2) → (4.4641016, −0.2679492) at 30° is a renaming, not a journey — the pinned witness of Figure F2, whose round trip returns (4, 2) exactly.' },
        { term: 'the collapse', def: 'The reading in which a line\u2019s equation reduces to Y = 0 because the frame was turned to lie along the line: x − y = 0 at 45° (witness (2, 2) → (2.8284271, 0)). Its cousin is the perpendicular reading X = p, earned when the frame\u2019s X-axis lies along the line\u2019s normal (tan θ = b/a; the spine line reads X = 12/5 = 2.4). Choosing θ to force either reading is the chapter\u2019s chief problem-solving move.' },
        { term: 'the intercept invariant', def: 'The frame-blind quantity 1/a² + 1/b² = 1/p² (Equation (2.28)): the intercepts a and b move under rotation (4, 3 → 2.6097871, 6.1096635 on the spine line at 30°), but their reciprocal-square sum stays 25/144 = 0.1736111 in every frame. Derived from the normal form in three lines; the exam\u2019s shortest route to a line\u2019s origin distance.' },
        { term: 'invariant', def: 'A quantity that every rotation of axes leaves untouched — the census: distances between points, angles between lines, parallelism, perpendicularity, the degree of the equation, the origin distance p, and the intercept sum. An invariant is a MEASUREMENT (a dot-product quantity); its opposite is an address (a frame reading) — slopes, intercepts, coefficients, coordinates — which the turn re-prices. The word names the chapter\u2019s deepest sorting principle.' },
        { term: 'isometry', def: 'A transformation that preserves distances. A rotation of axes is an isometry of the plane\u2019s description: it moves the ruler, not the objects, so every distance, angle and right angle reads the same after the turn (Figure F6\u2019s two panels show one unchanged drop). Algebraically: A² + B² = a² + b², Equation (2.26).' },
        { term: 'the cross-term honesty', def: 'The named boundary of this lesson: substituting Equations (2.23) into a SECOND-degree equation mixes X², XY and Y² (x·y acquires an XY term), and choosing θ to kill that cross-term is the conic chapters\u2019 method. At first degree no cross-term can be born — a linear substitution of a linear form is linear — which is why degree is an invariant and is promised in writing here.' },
        { term: 'the chapter synthesis', def: 'The closing arc of section (v): five lessons mapped as one journey (2.1 forms → 2.2 measurement → 2.3 family → 2.4 shift → 2.5 rotation), the spine line L: 3x + 4y − 12 = 0 read in all five languages (Table: slope −3/4; d((1, 2), L) = 1/5; pencil through (3/5, 8/5); 3X + 4Y + 6 = 0 from (2, 3); 25/144 and 12/5 forever), and the handoff to ch. 3\u2019s Pair of Straight Lines and the conic doorstep beyond.' },
      ],
    },
    {
      kind: 'para',
      text: 'The lesson, walked one last time. The rotation machine was built from the projection picture and certified on the pinned witness: (4, 2) reads (4.4641016, −0.2679492) in the 30° frame, the round trip returning (4, 2) exactly, with the direction trap (axes turn, points stay) priced in a warning box. Lines were put through the machine: x − y = 0 collapsed to Y = 0 at 45° with witness (2, 2) → (2.8284271, 0), x + y = 1 read X = 0.7071068 = its own origin distance, and the general substitution (2.25) priced the new coefficients A and B with c untouched. The invariants were caught and proved: the coefficient norm A² + B² = a² + b², the origin distance 12/5 = 2.4 in every frame, and the intercept sum 25/144 = 0.1736111 holding while the intercepts themselves moved to 2.6097871 and 6.1096635. The census sorted everything: measurements survive, addresses move, degree is safe, and the cross-term ground was named for the conics and left honestly alone. And the chapter closed its own circle: one line, five lessons, one map — forms, measurement, family, shift, rotation — handed on to Pair of Straight Lines with the instrument complete. The frame is yours to turn now; nothing true will fall off when you do.',
    },

/* -- APPEND SECTIONS ABOVE THIS LINE -- */
  ],
}

export const chapter2: Chapter = {
  number: 2,
  slug: 'straight-lines',
  title: 'Straight Lines',
  summary:
    'The line algebraically owned: slope and its readings, every standard form of the equation (slope-intercept, point-slope, two-point, intercept, normal), the angle between two lines, concurrency conditions, the distance of a point from a line, the family of lines through an intersection, and the shifting of axes. The JEE workhorse chapter — built with every formula derived from the two foundations: slope and the distance formula.',
  status: 'complete',
  lessons: [lessonCg201, lessonCg202, lessonCg203, lessonCg204, lessonCg205],
}
