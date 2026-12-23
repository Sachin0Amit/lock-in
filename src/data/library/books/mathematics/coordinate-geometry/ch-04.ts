import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 4 "The Circle" (OPENED + CLOSED COMPLETE by
 * the MATHS LANE RUNS 157 + 158, 2026-12-22/23 — the whole chapter as a
 * five-seat authoring swarm, one lesson per seat, staged per
 * docs/project/RUN_PROTOCOL.md's WHOLE-CHAPTER CADENCE + STAGED SEATS law).
 *
 * The five seats: 4.1 'The Equation of a Circle in All Its Forms' (cg401 —
 * the centre-radius and general forms, the axis-touch census, three-point
 * circles, the diameter form, the point/imaginary trichotomy, the parametric
 * wheel, key 42123); 4.2 'Position, Intersection and the Length of a Tangent'
 * (cg402 — the power census S1 with its sign trichotomy, the line-circle
 * trichotomy, the tangent length sqrt(S1), the T=S1 bisected chord, the
 * 5-12-13 power triangle, key 41221); 4.3 'Tangents, Normals, Chord of
 * Contact' (cg403 — the T=0 machine, the normal as radius produced, the
 * slope form with the touch condition, the pair SS1=T^2, the chord of
 * contact, the director circle, the honest inside-point negative, key
 * 40412); 4.4 'Two Circles: the Radical Axis and Contact Cases' (cg404 —
 * the radical axis from S-S2, its perpendicularity to the line of centres,
 * the five contact cases priced by d vs r1+r2 and |r1-r2|, the radical
 * centre, common-tangent constructions direct and transverse, key 43310);
 * 4.5 'Orthogonal and Coaxal Systems of Circles' (cg405 — the orthogonality
 * condition 2g1g2+2f1f2=c1+c2, orthogonal families, the canonical coaxal
 * system with its limiting points real and imaginary, membership by the
 * constant-ratio read, the S+lambda-L family, inverse points, the smallest
 * orthogonal circle, the chapter synthesis, key 41433).
 *
 * THE PIN REGISTER: scripts/pin_check_cg4.py (170/170 GREEN at RUN 157;
 * seats 4-4/4-5 numbers re-verified against the same arithmetic at RUN 158
 * authoring time — the QF1 trio radical centre (2,3) power 4 with the
 * orthogonal circle x^2+y^2-4x-6y+9=0, the QF2 equal-radii chord 5*sqrt(3),
 * the QF3 foot (22/5,19/5) with r^2=19/5, the 4.5 E3 foot (49/10,24/5) with
 * rho^2=341/20). Keys 42123/41221/40412/43310/41433 probed FREE vs the live
 * library census at RUN 157 (seats 4-5 in the honest repeated-digit class).
 *
 * Reference ground (v9.2 amendment 9 — books AND internet, SOURCE_LOG
 * cg-ch04-cengage-m3-04 + cg-ch04-web-ground): the Cengage M3-04 module
 * (Drive download + OCR method-shape extraction at RUN 157), Wolfram
 * MathWorld 'Coaxal Circles' (the canonical register for the coaxal half),
 * the JEE limiting-point register, the sibling ch.1-ch.3 cross-refs.
 *
 * The assembler keeps each seat's prefixed helpers (cg401..cg405) and its
 * own palette consts (cg401C..cg405C); the shipped lesson objects are
 * byte-pass-through from the merged parts. Equation tags partitioned per
 * seat: cg401 (4.1)-(4.10), cg402 (4.11)-(4.20), cg403 (4.21)-(4.30),
 * cg404 (4.31)-(4.40), cg405 (4.41)-(4.50).
 */


/* ------------------------------------------------------------------ */
/* seat 1 palette + font (the DLD slate family, per BOOK_FORMAT)        */
/* ------------------------------------------------------------------ */
/* SEAT 4.1 STAGE A — cg401 helpers + figure builders (parallel-swarm RUN 157,
 * per the ladder law: helpers first, body second; the assembler stitches
 * helpers + body into ch-04.ts). Pure SVG code — the body file
 * part-cg401-body.ts carries the Lesson object and references these builders.
 * Palette = the slate family of the cg301/cg302/cg303 precedent; every builder
 * takes (ariaLabel, description) and embeds them as aria-label + <title>/<desc>;
 * every string is caret-free (Unicode superscripts x², y², ⁻ only) and
 * dollar-free. */

const cg401C = {
  ink: '#1e293b',
  mid: '#334155',
  sec: '#64748b',
  light: '#94a3b8',
  panel: '#e2e8f0',
  blue: '#2563eb',
  green: '#059669',
  violet: '#7c3aed',
  amber: '#d97706',
  red: '#dc2626',
  teal: '#0d9488',
  white: '#ffffff',
}
const cg401Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg401Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg401C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg401Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg401Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg401C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg401Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg401C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg401Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg401C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg401Dot = (x: number, y: number, color = cg401C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg401Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg401Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg401Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg401Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg401C.violet, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg401Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg401Head(x2, y2, ux, uy, color)
}

const cg401Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const cg401Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg401Line(40, OY, W - 40, OY, cg401C.sec, 2.4))
  p.push(cg401Head(W - 36, OY, 1, 0, cg401C.sec))
  p.push(cg401Line(OX, H - 40, OX, 40, cg401C.sec, 2.4))
  p.push(cg401Head(OX, 36, 0, -1, cg401C.sec))
  p.push(cg401Txt(W - 34, OY + 5, 'X', 12.5, cg401C.mid, 'start', '700'))
  p.push(cg401Txt(46, OY + 20, 'X′', 12.5, cg401C.mid, 'start', '700'))
  p.push(cg401Txt(OX + 10, 44, 'Y', 12.5, cg401C.mid, 'start', '700'))
  p.push(cg401Txt(OX + 10, H - 36, 'Y′', 12.5, cg401C.mid, 'start', '700'))
  p.push(cg401Dot(OX, OY, cg401C.mid, 4))
  p.push(cg401Txt(OX - 10, OY + 18, 'O', 12.5, cg401C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 50 || X > W - 44) continue
    p.push(cg401Line(X, OY - 5, X, OY + 5, cg401C.light, 1.5))
    p.push(cg401Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg401C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 44) continue
    p.push(cg401Line(OX - 5, Y, OX + 5, Y, cg401C.light, 1.5))
    p.push(cg401Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg401C.sec, 'end'))
  }
}

const cg401Badge = (x: number, y: number, label: string, color = cg401C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg401C.white}" stroke="${color}" stroke-width="2"/>` +
  cg401Txt(x, y + 4, label, 10.5, cg401C.ink, 'middle', '700')

const X41 = (OX: number, u: number, x: number): number => OX + x * u
const Y41 = (OY: number, u: number, y: number): number => OY - y * u

/* small square marking a right angle, corner at (x, y), opening towards
 * (ux, uy) × (vx, vy) unit directions, arm length s */
const cg401Right = (
  x: number, y: number, ux: number, uy: number, vx: number, vy: number,
  s: number, color = cg401C.red,
): string => {
  const ax = x + s * ux, ay = y + s * uy
  const bx = x + s * vx, by = y + s * vy
  const cx = x + s * (ux + vx), cy = y + s * (uy + vy)
  return `<path d="M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${cx.toFixed(1)} ${cy.toFixed(1)} L ${bx.toFixed(1)} ${by.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* BODY F1 — the centre–radius anatomy: W1 circle, centre (3, −2), r = 5,
 * with witness points (−1, 1), (7, 1) (the horizontal chord at y = 1),
 * (3, 3) (the top point) and (−2, −2) (the left point). u = 36. */
const cg401F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 320, OY = 330, u = 36
  p.push(cg401Txt(380, 20, 'THE CENTRE–RADIUS ANATOMY OF A CIRCLE', 13, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 600, -4, 9, -7, 5)
  const CX = X41(OX, u, 3), CY = Y41(OY, u, -2)
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${5 * u}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Halo(CX + 62, CY - 132, 'x² + y² − 6x + 4y − 12 = 0', 11.5, cg401C.green, 'start', '700'))
  p.push(cg401Rect(452, 36, 288, 36, cg401C.panel, 0.75, cg401C.green, 1.8))
  p.push(cg401Txt(596, 59, '(x − 3)² + (y + 2)² = 25', 12.5, cg401C.ink, 'middle', '700'))
  // the horizontal chord through (−1, 1) and (7, 1)
  p.push(cg401Line(X41(OX, u, -1), Y41(OY, u, 1), X41(OX, u, 7), Y41(OY, u, 1), cg401C.teal, 2.2, '6 5'))
  // radius spoke to (7, 1)
  p.push(cg401Line(CX, CY, X41(OX, u, 7), Y41(OY, u, 1), cg401C.amber, 2.8))
  p.push(cg401Halo(CX + 52, CY - 44, 'r = 5', 11.5, cg401C.amber, 'start', '700'))
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 10, CY + 18, 'C (3, −2)', 11.5, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, -1), Y41(OY, u, 1), cg401C.violet, 5.5))
  p.push(cg401Halo(X41(OX, u, -1) - 10, Y41(OY, u, 1) - 10, '(−1, 1)', 11, cg401C.violet, 'end', '700'))
  p.push(cg401Dot(X41(OX, u, 7), Y41(OY, u, 1), cg401C.violet, 5.5))
  p.push(cg401Halo(X41(OX, u, 7) + 8, Y41(OY, u, 1) + 20, '(7, 1)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, 3), Y41(OY, u, 3), cg401C.violet, 5.5))
  p.push(cg401Halo(X41(OX, u, 3) + 10, Y41(OY, u, 3) - 6, '(3, 3)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, -2), Y41(OY, u, -2), cg401C.violet, 5.5))
  p.push(cg401Halo(X41(OX, u, -2) - 10, Y41(OY, u, -2) - 10, '(−2, −2)', 11, cg401C.violet, 'end', '700'))
  p.push(cg401Txt(380, 592, 'every witness point is exactly 5 units from C — the equation and the curve say the same thing', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 600, title, desc, p)
}

/* BODY F2 — the axis-touching family: left panel both axes, centre (4, 4),
 * r = 4, touches (0, 4) and (4, 0); right panel x-axis only, centre (5, 3),
 * r = 3, touch (5, 0). */
const cg401F2 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg401Txt(380, 20, 'CIRCLES TOUCHING THE AXES — RADIUS = DISTANCE FROM CENTRE TO AXIS', 12.5, cg401C.ink, 'middle', '700'))
  /* left panel: both axes */
  const O1X = 150, O1Y = 320, u1 = 32
  cg401Axes(p, O1X, O1Y, u1, 400, 400, -1, 7, -1, 6)
  const c1x = X41(O1X, u1, 4), c1y = Y41(O1Y, u1, 4), r1 = 4 * u1
  p.push(`<circle cx="${c1x.toFixed(1)}" cy="${c1y.toFixed(1)}" r="${r1}" fill="${cg401C.panel}" fill-opacity="0.45" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(c1x, c1y, O1X, c1y, cg401C.amber, 2.4))
  p.push(cg401Line(c1x, c1y, c1x, O1Y, cg401C.amber, 2.4))
  p.push(cg401Halo(c1x - 34, c1y - 12, 'r = 4', 11, cg401C.amber, 'middle', '700'))
  p.push(cg401Halo(c1x + 8, c1y - 12, 'r = 4', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Right(O1X, c1y, 1, 0, 0, -1, 10))
  p.push(cg401Right(c1x, O1Y, -1, 0, 0, -1, 10))
  p.push(cg401Dot(c1x, c1y, cg401C.violet, 6))
  p.push(cg401Halo(c1x + 10, c1y - 16, 'centre (4, 4) = (a, a)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(O1X, c1y, cg401C.blue, 5.5))
  p.push(cg401Halo(O1X + 12, c1y + 18, 'touches (0, 4)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Dot(c1x, O1Y, cg401C.blue, 5.5))
  p.push(cg401Halo(c1x + 12, O1Y - 12, 'touches (4, 0)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Rect(30, 418, 356, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(208, 441, 'x² + y² − 8x − 8y + 16 = 0', 12, cg401C.ink, 'middle', '700'))
  /* right panel: x-axis only */
  const O2X = 520, O2Y = 320, u2 = 28
  cg401Axes(p, O2X, O2Y, u2, 760, 400, -1, 8, -1, 5)
  const c2x = X41(O2X, u2, 5), c2y = Y41(O2Y, u2, 3), r2 = 3 * u2
  p.push(`<circle cx="${c2x.toFixed(1)}" cy="${c2y.toFixed(1)}" r="${r2}" fill="${cg401C.panel}" fill-opacity="0.45" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(c2x, c2y, c2x, O2Y, cg401C.amber, 2.4))
  p.push(cg401Halo(c2x + 10, c2y + 44, 'r = 3', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Right(c2x, O2Y, -1, 0, 0, -1, 10))
  p.push(cg401Dot(c2x, c2y, cg401C.violet, 6))
  p.push(cg401Halo(c2x + 8, c2y - 14, 'centre (5, 3)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(c2x, O2Y, cg401C.blue, 5.5))
  p.push(cg401Halo(c2x + 10, O2Y - 12, 'touches (5, 0)', 11, cg401C.blue, 'start', '700'))
  /* the clear gap to the y-axis */
  p.push(cg401Line(O2X, c2y, c2x - r2, c2y, cg401C.red, 2, '5 4'))
  p.push(cg401Halo(O2X + 66, c2y - 12, 'gap 2 > 0: clears the y-axis', 10.5, cg401C.red, 'start', '700'))
  p.push(cg401Rect(414, 418, 322, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(575, 441, 'x² + y² − 10x − 6y + 25 = 0', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 470, title, desc, p)
}

/* BODY F3 — the reality trichotomy strip: real circle (centre (1, 1), r² = 6),
 * the pinned point circle x²+y²−4x+6y+13=0 at (2, −3), and the pinned
 * imaginary x²+y²+2x−2y+8=0 with r² = −6. */
const cg401F3 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg401Txt(380, 20, 'THE REALITY TRICHOTOMY — ONE NUMBER, r² = g² + f² − c, THREE VERDICTS', 12.5, cg401C.ink, 'middle', '700'))
  const cards: Array<[number, string, string]> = [
    [20, 'REAL CIRCLE', 'r² > 0'],
    [264, 'POINT CIRCLE', 'r² = 0'],
    [508, 'IMAGINARY', 'r² < 0'],
  ]
  cards.forEach(([cx, head, verdict]) => {
    p.push(cg401Rect(cx, 42, 232, 344, cg401C.panel, 0.5, cg401C.sec, 1.6))
    p.push(cg401Txt(cx + 116, 68, head, 12.5, cg401C.ink, 'middle', '700'))
    p.push(cg401Badge(cx + 30, 64, verdict, cg401C.amber))
  })
  /* card 1: a real circle, centre (1, 1), r² = 6 */
  const o1x = 136, o1y = 258, u1 = 28
  cg401Axes(p, o1x, o1y, u1, 252, 386, -2, 4, -3, 3)
  const r1 = Math.sqrt(6) * u1
  p.push(`<circle cx="${(o1x + u1).toFixed(1)}" cy="${(o1y - u1).toFixed(1)}" r="${r1.toFixed(1)}" fill="${cg401C.panel}" fill-opacity="0.5" stroke="${cg401C.green}" stroke-width="2.8"/>`)
  p.push(cg401Dot(o1x + u1, o1y - u1, cg401C.violet, 5))
  p.push(cg401Halo(o1x + u1 + 8, o1y - u1 + 4, '(1, 1)', 10.5, cg401C.violet, 'start', '700'))
  p.push(cg401Txt(136, 356, 'x² + y² − 2x − 2y − 4 = 0', 11, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(136, 374, 'r² = 1 + 1 + 4 = 6 > 0', 10.5, cg401C.mid, 'middle'))
  /* card 2: the pinned point circle at (2, −3) */
  const o2x = 380, o2y = 210, u2 = 28
  cg401Axes(p, o2x, o2y, u2, 496, 386, -2, 4, -5, 3)
  const p2x = o2x + 2 * u2, p2y = o2y + 3 * u2
  p.push(`<circle cx="${p2x.toFixed(1)}" cy="${p2y.toFixed(1)}" r="4.5" fill="${cg401C.violet}"/>`)
  p.push(`<circle cx="${p2x.toFixed(1)}" cy="${p2y.toFixed(1)}" r="11" fill="none" stroke="${cg401C.violet}" stroke-width="1.6" stroke-dasharray="3 3"/>`)
  p.push(cg401Halo(p2x + 16, p2y + 4, 'the single point (2, −3)', 10.5, cg401C.violet, 'start', '700'))
  p.push(cg401Txt(380, 356, 'x² + y² − 4x + 6y + 13 = 0', 11, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(380, 374, 'r² = 4 + 9 − 13 = 0', 10.5, cg401C.mid, 'middle'))
  /* card 3: the pinned imaginary circle, centre (−1, 1) */
  const o3x = 624, o3y = 258, u3 = 28
  cg401Axes(p, o3x, o3y, u3, 740, 386, -3, 3, -3, 3)
  const c3x = o3x - u3, c3y = o3y - u3
  p.push(`<circle cx="${c3x.toFixed(1)}" cy="${c3y.toFixed(1)}" r="52" fill="none" stroke="${cg401C.red}" stroke-width="2" stroke-dasharray="6 5"/>`)
  p.push(cg401Line(c3x - 40, c3y - 40, c3x + 40, c3y + 40, cg401C.red, 2.2))
  p.push(cg401Line(c3x - 40, c3y + 40, c3x + 40, c3y - 40, cg401C.red, 2.2))
  p.push(cg401Dot(c3x, c3y, cg401C.violet, 5))
  p.push(cg401Halo(c3x + 8, c3y - 10, 'centre (−1, 1)', 10.5, cg401C.violet, 'start', '700'))
  p.push(cg401Txt(624, 356, 'x² + y² + 2x − 2y + 8 = 0', 11, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(624, 374, 'r² = 1 + 1 − 8 = −6 < 0', 10.5, cg401C.red, 'middle', '700'))
  p.push(cg401Txt(380, 416, 'positive: a genuine curve · zero: the curve shrinks to one point · negative: no real circle at all', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 430, title, desc, p)
}

/* BODY F4 — the three-point circle build: W4 points (0, 0), (4, 0), (0, 3);
 * circle x²+y²−4x−3y=0, centre (2, 3/2), r = 5/2, right angle at the origin,
 * hypotenuse AB as diameter. u = 70. */
const cg401F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 260, OY = 430, u = 70
  p.push(cg401Txt(380, 20, 'THREE POINTS DETERMINE ONE CIRCLE — THE RIGHT-ANGLE READ', 13, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 560, -2, 6, -2, 5)
  const O = [X41(OX, u, 0), Y41(OY, u, 0)]
  const A = [X41(OX, u, 4), Y41(OY, u, 0)]
  const B = [X41(OX, u, 0), Y41(OY, u, 3)]
  const C = [X41(OX, u, 2), Y41(OY, u, 1.5)]
  p.push(`<circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="${2.5 * u}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Poly([O as [number, number], A as [number, number], B as [number, number]], cg401C.panel, 0.55, cg401C.blue, 2.2))
  p.push(cg401Right(O[0], O[1], 1, 0, 0, -1, 14))
  p.push(cg401Line(A[0], A[1], B[0], B[1], cg401C.amber, 2.6, '7 5'))
  p.push(cg401Halo(430, 300, 'hypotenuse AB = diameter 5', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Line(C[0], C[1], B[0], B[1], cg401C.violet, 2.2, '4 4'))
  p.push(cg401Halo(330, 246, 'r = 5/2', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(C[0], C[1], cg401C.violet, 6))
  p.push(cg401Halo(C[0] + 12, C[1] + 18, 'C (2, 3/2)', 11.5, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(O[0], O[1], cg401C.blue, 5.5))
  p.push(cg401Halo(O[0] - 12, O[1] + 20, 'O (0, 0)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Dot(A[0], A[1], cg401C.blue, 5.5))
  p.push(cg401Halo(A[0] + 10, A[1] + 20, 'A (4, 0)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Dot(B[0], B[1], cg401C.blue, 5.5))
  p.push(cg401Halo(B[0] - 10, B[1] - 10, 'B (0, 3)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Rect(440, 36, 300, 36, cg401C.panel, 0.75, cg401C.green, 1.8))
  p.push(cg401Txt(590, 59, 'x² + y² − 4x − 3y = 0', 12.5, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(380, 548, 'the angle at O is 90°, so AB — the side opposite it — is a diameter: centre = midpoint (2, 3/2), r = 5/2', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 560, title, desc, p)
}

/* BODY F5 — the diameter form: W5 endpoints A(1, 2), B(5, 6); circle
 * x²+y²−6x−8y+17=0, centre (3, 4), r² = 8; witness P(5, 2) with PA ⊥ PB.
 * u = 52. */
const cg401F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 230, OY = 380, u = 52
  p.push(cg401Txt(380, 20, 'THE DIAMETER FORM — THE RIGHT ANGLE RIDES ON THE CIRCUMFERENCE', 13, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 460, -2, 8, -2, 8)
  const A = [X41(OX, u, 1), Y41(OY, u, 2)]
  const B = [X41(OX, u, 5), Y41(OY, u, 6)]
  const P = [X41(OX, u, 5), Y41(OY, u, 2)]
  const C = [X41(OX, u, 3), Y41(OY, u, 4)]
  p.push(`<circle cx="${C[0].toFixed(1)}" cy="${C[1].toFixed(1)}" r="${(Math.sqrt(8) * u).toFixed(1)}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(A[0], A[1], B[0], B[1], cg401C.violet, 3.4))
  p.push(cg401Line(A[0], A[1], P[0], P[1], cg401C.blue, 2.6))
  p.push(cg401Line(P[0], P[1], B[0], B[1], cg401C.blue, 2.6))
  p.push(cg401Right(P[0], P[1], -1, 0, 0, -1, 12))
  p.push(cg401Dot(C[0], C[1], cg401C.amber, 6))
  p.push(cg401Halo(C[0] + 12, C[1] - 8, 'C (3, 4) — the midpoint', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Dot(A[0], A[1], cg401C.violet, 6))
  p.push(cg401Halo(A[0] - 10, A[1] + 20, 'A (1, 2)', 11, cg401C.violet, 'end', '700'))
  p.push(cg401Dot(B[0], B[1], cg401C.violet, 6))
  p.push(cg401Halo(B[0] + 10, B[1] - 8, 'B (5, 6)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(P[0], P[1], cg401C.blue, 6))
  p.push(cg401Halo(P[0] + 12, P[1] + 18, 'P (5, 2)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Halo(300, 96, 'diameter AB = 4√2', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Rect(60, 402, 640, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(380, 425, '(x − 1)(x − 5) + (y − 2)(y − 6) = 0, i.e. x² + y² − 6x − 8y + 17 = 0, r² = 8', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 460, title, desc, p)
}

/* BODY F6 — the parametric wheel: W7 on the W1 circle, centre (3, −2), r = 5;
 * spokes at θ = π/2 → (3, 3), θ = π → (−2, −2), θ = 60° → (11/2, −2 + 5√3/2).
 * u = 40. */
const cg401F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40
  p.push(cg401Txt(380, 20, 'THE PARAMETRIC WHEEL — θ IS THE ANGLE AT THE CENTRE', 13, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 620, -4, 9, -7, 5)
  const CX = X41(OX, u, 3), CY = Y41(OY, u, -2)
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${5 * u}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  /* the reference direction: the positive x-direction from the centre */
  p.push(cg401Line(CX, CY, CX + 5 * u, CY, cg401C.sec, 2, '6 5'))
  p.push(cg401Halo(CX + 5 * u - 8, CY + 20, 'θ measured from this reference', 10.5, cg401C.sec, 'end', '700'))
  /* spokes */
  const spoke = (th: number): Array<[number, number]> => {
    const px = CX + 5 * u * Math.cos(th)
    const py = CY - 5 * u * Math.sin(th)
    return [[px, py] as [number, number]]
  }
  const s60 = spoke(Math.PI / 3)[0]
  const s90 = spoke(Math.PI / 2)[0]
  const s180 = spoke(Math.PI)[0]
  p.push(cg401Line(CX, CY, s60[0], s60[1], cg401C.amber, 2.8))
  p.push(cg401Line(CX, CY, s90[0], s90[1], cg401C.amber, 2.8))
  p.push(cg401Line(CX, CY, s180[0], s180[1], cg401C.amber, 2.8))
  /* angle arcs from the reference */
  p.push(`<path d="M ${(CX + 44).toFixed(1)} ${CY} A 44 44 0 0 0 ${(CX + 22).toFixed(1)} ${(CY - 38.1).toFixed(1)}" fill="none" stroke="${cg401C.red}" stroke-width="2"/>`)
  p.push(`<path d="M ${(CX + 56).toFixed(1)} ${CY} A 56 56 0 0 0 ${CX} ${(CY - 56).toFixed(1)}" fill="none" stroke="${cg401C.red}" stroke-width="2"/>`)
  p.push(`<path d="M ${(CX + 68).toFixed(1)} ${CY} A 68 68 0 0 0 ${(CX - 68).toFixed(1)} ${CY}" fill="none" stroke="${cg401C.red}" stroke-width="2"/>`)
  p.push(cg401Halo(CX + 62, CY - 30, '60°', 10.5, cg401C.red, 'start', '700'))
  p.push(cg401Halo(CX - 30, CY - 62, '90°', 10.5, cg401C.red, 'middle', '700'))
  p.push(cg401Halo(CX - 74, CY - 12, '180°', 10.5, cg401C.red, 'end', '700'))
  /* points */
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 10, CY + 20, 'centre (3, −2)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(s90[0], s90[1], cg401C.blue, 6))
  p.push(cg401Halo(s90[0] + 12, s90[1] + 4, 'P(π/2) = (3, 3)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Dot(s180[0], s180[1], cg401C.blue, 6))
  p.push(cg401Halo(s180[0] - 10, s180[1] + 20, 'P(π) = (−2, −2)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Dot(s60[0], s60[1], cg401C.blue, 6))
  p.push(cg401Line(s60[0], s60[1], 596, 158, cg401C.light, 1.4, '3 3'))
  p.push(cg401Halo(596, 150, 'P(60°) = (11/2, −2 + 5√3/2)', 11, cg401C.blue, 'middle', '700'))
  p.push(cg401Rect(30, 36, 330, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(195, 59, 'x = 3 + 5cosθ,  y = −2 + 5sinθ', 12.5, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(380, 608, 'offsets 5cos60° = 5/2 and 5sin60° = 5√3/2: (5/2)² + (5√3/2)² = 25 — every θ lands exactly on the circle', 12, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 620, title, desc, p)
}

/* SOLUTION QF1 — L3 construction: circle touching the y-axis with centre on
 * y = 2 through (3, 4): centre (13/6, 2), r = 13/6, touch (0, 2). u = 70. */
const cg401QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 360, u = 70
  p.push(cg401Txt(380, 20, 'SOLUTION DIAGRAM: ONE Y-AXIS TOUCH, ONE GIVEN POINT, CENTRE ON y = 2', 12.5, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 480, -1, 6, -1, 4)
  const a = 13 / 6
  const CX = X41(OX, u, a), CY = Y41(OY, u, 2), R = a * u
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${R.toFixed(1)}" fill="${cg401C.panel}" fill-opacity="0.45" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(OX - 60, CY, X41(OX, u, 5.2), CY, cg401C.light, 1.6, '5 4'))
  p.push(cg401Line(CX, CY, OX, CY, cg401C.amber, 2.6))
  p.push(cg401Halo(CX - 60, CY - 12, 'r = 13/6', 11, cg401C.amber, 'middle', '700'))
  p.push(cg401Right(OX, CY, 1, 0, 0, -1, 10))
  p.push(cg401Line(CX, CY, X41(OX, u, 3), Y41(OY, u, 4), cg401C.amber, 2.6))
  p.push(cg401Halo(400, 128, 'also r = 13/6', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 10, CY + 20, 'centre (13/6, 2)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(OX, CY, cg401C.blue, 5.5))
  p.push(cg401Halo(OX + 12, CY + 18, 'touches (0, 2)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, 3), Y41(OY, u, 4), cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 3) - 4, Y41(OY, u, 4) - 10, '(3, 4)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Rect(60, 420, 640, 36, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(380, 443, 'x² + y² − (13/3)x − 4y + 4 = 0 — the y-axis is tangent, since x = 0 leaves (y − 2)² = 0', 11.5, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 480, title, desc, p)
}

/* SOLUTION QF2 — L4 graph: x²+y²−8x−4y+12=0, centre (4, 2), r = 2√2,
 * x-intercepts (2, 0) and (6, 0), no y-intercepts. u = 56. */
const cg401QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 140, OY = 330, u = 56
  p.push(cg401Txt(380, 20, 'SOLUTION DIAGRAM: THE CIRCLE THAT CUTS ONE AXIS AND MISSES THE OTHER', 12.5, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 470, -1, 10, -1, 4)
  const CX = X41(OX, u, 4), CY = Y41(OY, u, 2), R = Math.sqrt(8) * u
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${R.toFixed(1)}" fill="${cg401C.panel}" fill-opacity="0.45" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(CX, CY, X41(OX, u, 2), OY, cg401C.amber, 2.2))
  p.push(cg401Line(CX, CY, X41(OX, u, 6), OY, cg401C.amber, 2.2))
  p.push(cg401Line(X41(OX, u, 2), OY, X41(OX, u, 6), OY, cg401C.blue, 2.6, '7 5'))
  p.push(cg401Halo(X41(OX, u, 4), OY - 12, 'length 4 = 2√(g² − c)', 11, cg401C.blue, 'middle', '700'))
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 10, CY - 10, 'centre (4, 2)', 11, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, 2), OY, cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 2) - 8, OY + 22, '(2, 0)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Dot(X41(OX, u, 6), OY, cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 6) + 8, OY + 22, '(6, 0)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Line(OX, CY, CX - R, CY, cg401C.red, 2, '5 4'))
  p.push(cg401Halo(OX + 8, CY - 12, 'gap 4 > 2√2', 10.5, cg401C.red, 'start', '700'))
  p.push(cg401Rect(60, 404, 640, 42, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(380, 421, 'r² = 16 + 4 − 12 = 8, r = 2√2 ≈ 2.83: it cuts the x-axis (distance 2 < 2.83)', 11.5, cg401C.ink, 'middle', '700'))
  p.push(cg401Txt(380, 439, 'but f² − c = 4 − 12 < 0 — it never reaches the y-axis', 11, cg401C.mid, 'middle'))
  return cg401Svg(760, 470, title, desc, p)
}

/* SOLUTION QF3 — L5 graph: the unique circle through (2, 3), (6, 7) centred
 * on the x-axis: centre (9, 0), r = √58, x²+y²−18x+23=0; the perpendicular
 * bisector y = −x + 9 meets the x-axis exactly at the centre. u = 30. */
const cg401QF3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 110, OY = 310, u = 30
  p.push(cg401Txt(380, 20, 'SOLUTION DIAGRAM: CENTRE ON THE x-AXIS, PINNED BY THE PERPENDICULAR BISECTOR', 12.5, cg401C.ink, 'middle', '700'))
  cg401Axes(p, OX, OY, u, 760, 600, -2, 21, -8, 9)
  const CX = X41(OX, u, 9), CY = Y41(OY, u, 0), R = Math.sqrt(58) * u
  p.push(`<circle cx="${CX.toFixed(1)}" cy="${CY.toFixed(1)}" r="${R.toFixed(1)}" fill="none" stroke="${cg401C.green}" stroke-width="3"/>`)
  p.push(cg401Line(X41(OX, u, 2), Y41(OY, u, 7), X41(OX, u, 11), Y41(OY, u, -2), cg401C.teal, 2.2, '6 5'))
  p.push(cg401Halo(X41(OX, u, 2) + 6, Y41(OY, u, 7) - 10, 'perpendicular bisector y = −x + 9', 10.5, cg401C.teal, 'start', '700'))
  p.push(cg401Line(CX, CY, X41(OX, u, 2), Y41(OY, u, 3), cg401C.amber, 2.6))
  p.push(cg401Line(CX, CY, X41(OX, u, 6), Y41(OY, u, 7), cg401C.amber, 2.6))
  p.push(cg401Halo(490, 220, 'r = √58 — both spokes equal', 11, cg401C.amber, 'start', '700'))
  p.push(cg401Dot(CX, CY, cg401C.violet, 6))
  p.push(cg401Halo(CX + 12, CY + 20, 'centre (9, 0)', 11.5, cg401C.violet, 'start', '700'))
  p.push(cg401Dot(X41(OX, u, 2), Y41(OY, u, 3), cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 2) - 10, Y41(OY, u, 3) + 6, '(2, 3)', 11, cg401C.blue, 'end', '700'))
  p.push(cg401Dot(X41(OX, u, 6), Y41(OY, u, 7), cg401C.blue, 5.5))
  p.push(cg401Halo(X41(OX, u, 6) + 10, Y41(OY, u, 7) - 8, '(6, 7)', 11, cg401C.blue, 'start', '700'))
  p.push(cg401Rect(80, 556, 600, 34, cg401C.panel, 0.75, cg401C.amber, 1.8))
  p.push(cg401Txt(380, 578, 'x² + y² − 18x + 23 = 0 — bisector meets the x-axis once, so the circle is unique', 11.5, cg401C.ink, 'middle', '700'))
  return cg401Svg(760, 600, title, desc, p)
}

/* SEAT 4.1 STAGE B — the Lesson object. Tags (4.1)-(4.10) partitioned to this
 * seat; quiz key 42123 (probed FREE vs the whole library); every number is a
 * pinned witness of scripts/pin_check_cg4.py (170/170 GREEN). */

/* SEAT 4.2 STAGE A — cg402 helpers + figure builders (RUN 157 whole-chapter
 * swarm; helpers first, body second, per the staging law). Pure SVG code —
 * the body file part-cg402-body.ts carries the Lesson object and references
 * these builders by name; the orchestrator stitches the pair into ch-04.ts.
 *
 * Palette cg402C follows the vivid figure-palette table of
 * docs/project/BOOK_FORMAT.md (warm-academic hues only — no blue, no indigo).
 * Every builder: viewBox, role="img", aria-label + embedded <title>/<desc>,
 * Unicode superscripts only (NO caret anywhere, NO raw $ inside SVG). */

const cg402C = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — values, second-level labels
  sec: '#0d9488', // vivid teal — captions, light strokes, structure
  tealInk: '#0f766e', // teal ink — panel headings
  green: '#16a34a', // vivid green — structure strokes, circle
  amber: '#d97706', // bright amber — connectors, ticks
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — refusal / miss verdict
  panel: '#fef3c7', // amber-100 tinted panel
  panel2: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // amber-300 separators
  faint: '#5eead4', // teal-300 faint dots / grids
  white: '#ffffff',
}
const cg402Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg402Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg402C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg402Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg402Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg402C.ink, anchor = 'middle', weight = '700',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg402Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg402C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg402Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg402C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg402Dot = (x: number, y: number, color = cg402C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg402Ring = (x: number, y: number, color: string, r = 7.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.2"/>`

const cg402Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '', rx = 6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg402Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg402Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg402C.orange, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg402Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg402Head(x2, y2, ux, uy, color)
}

/* right-angle mark at corner (cx,cy) between directions (ax,ay) and (bx,by), unit length s */
const cg402RightAngle = (
  cx: number, cy: number, ax: number, ay: number, bx: number, by: number,
  color = cg402C.red, s = 13,
): string => {
  const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1
  const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb
  const x1 = cx + s * ux, y1 = cy + s * uy
  const x2 = cx + s * (ux + vx), y2 = cy + s * (uy + vy)
  const x3 = cx + s * vx, y3 = cy + s * vy
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

const cg402Badge = (x: number, y: number, label: string, color = cg402C.orange): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg402C.white}" stroke="${color}" stroke-width="2"/>` +
  cg402Txt(x, y + 4, label, 10.5, cg402C.ink, 'middle', '700')

const cg402Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const X42 = (OX: number, u: number, x: number): number => OX + x * u
const Y42 = (OY: number, u: number, y: number): number => OY - y * u

/* axes with unit ticks + arrowheads; ranges clipped to the canvas */
const cg402Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg402Line(40, OY, W - 40, OY, cg402C.sec, 2.4))
  p.push(cg402Head(W - 36, OY, 1, 0, cg402C.sec))
  p.push(cg402Line(OX, H - 40, OX, 40, cg402C.sec, 2.4))
  p.push(cg402Head(OX, 36, 0, -1, cg402C.sec))
  p.push(cg402Txt(W - 34, OY + 5, 'X', 12.5, cg402C.tealInk, 'start', '700'))
  p.push(cg402Txt(46, OY + 20, 'X′', 12.5, cg402C.tealInk, 'start', '700'))
  p.push(cg402Txt(OX + 10, 44, 'Y', 12.5, cg402C.tealInk, 'start', '700'))
  p.push(cg402Txt(OX + 10, H - 36, 'Y′', 12.5, cg402C.tealInk, 'start', '700'))
  p.push(cg402Dot(OX, OY, cg402C.tealInk, 4))
  p.push(cg402Txt(OX - 10, OY + 18, 'O', 12.5, cg402C.tealInk, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 56 || X > W - 48) continue
    p.push(cg402Line(X, OY - 5, X, OY + 5, cg402C.amber, 1.5))
    p.push(cg402Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg402C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 48) continue
    p.push(cg402Line(OX - 5, Y, OX + 5, Y, cg402C.amber, 1.5))
    p.push(cg402Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg402C.sec, 'end'))
  }
}

/* the workhorse circle C itself: centre (2,−1), r = 5, drawn on the plate */
const cg402Workhorse = (p: string[], OX: number, OY: number, u: number, fill = true): void => {
  const cx = X42(OX, u, 2), cy = Y42(OY, u, -1)
  if (fill) {
    p.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(5 * u).toFixed(1)}" fill="${cg402C.panel}" fill-opacity="0.45" stroke="none"/>`)
  }
  p.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(5 * u).toFixed(1)}" fill="none" stroke="${cg402C.green}" stroke-width="3"/>`)
  p.push(cg402Dot(cx, cy, cg402C.tealInk, 5))
  p.push(cg402Halo(cx - 10, cy + 22, 'C(2, −1)', 11.5, cg402C.tealInk, 'end', '700'))
}

/* ================================================================ */
/* BODY F1 — the S₁ sign regions of the workhorse circle C, with the  */
/* three sample points (7,3) outside, (7,−1) on, (3,−1) inside.       */
/* ================================================================ */
const cg402F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE THREE REGIONS THE SIGN OF S₁ RULES ON', 13, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  // region labels
  p.push(cg402Halo(X42(OX, u, 0.4), Y42(OY, u, 2.6), 'inside: S₁ < 0', 12.5, cg402C.tealInk, 'middle', '700'))
  p.push(cg402Halo(X42(OX, u, 6.6), Y42(OY, u, 3.6), 'outside: S₁ > 0', 12.5, cg402C.orange, 'middle', '700'))
  p.push(cg402Halo(X42(OX, u, -2.6), Y42(OY, u, -4.6), 'boundary: S₁ = 0', 11.5, cg402C.green, 'middle', '700'))
  // P(7,3) outside, S1 = 16
  const px = X42(OX, u, 7), py = Y42(OY, u, 3)
  p.push(cg402Dot(px, py, cg402C.orange, 6))
  p.push(cg402Ring(px, py, cg402C.orange, 8.5))
  p.push(cg402Halo(px - 12, py - 14, 'P(7, 3): S₁ = 16 > 0', 11.5, cg402C.orange, 'end', '700'))
  p.push(cg402Line(px, py, X42(OX, u, 2), Y42(OY, u, -1), cg402C.amber, 2.2, '6 5'))
  p.push(cg402Halo(X42(OX, u, 4.7), Y42(OY, u, 1.35), 'PC = √41 ≈ 6.4031', 11, cg402C.amber, 'middle', '700'))
  // Q(7,-1) on, S1 = 0
  const qx = X42(OX, u, 7), qy = Y42(OY, u, -1)
  p.push(cg402Dot(qx, qy, cg402C.green, 6))
  p.push(cg402Halo(qx + 14, qy + 4, 'Q(7, −1): S₁ = 0, on C', 11.5, cg402C.green, 'start', '700'))
  // R(3,-1) inside, S1 = -24
  const rx = X42(OX, u, 3), ry = Y42(OY, u, -1)
  p.push(cg402Dot(rx, ry, cg402C.red, 6))
  p.push(cg402Halo(rx + 4, ry + 24, 'R(3, −1): S₁ = −24 < 0, PC = 1', 11.5, cg402C.red, 'start', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'S₁ = x₁² + y₁² − 4x₁ + 2y₁ − 20 for C; the sign alone positions the point', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F2 — the greatest and least distances PC + r and PC − r       */
/* along the line CP, for the external point P(7,3) on C.             */
/* ================================================================ */
const cg402F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 300, u = 44, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE LONGEST AND SHORTEST REACHES FROM P LIVE ON THE LINE CP', 13, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -3, 8, -6, 4)
  cg402Workhorse(p, OX, OY, u, true)
  const Px = X42(OX, u, 7), Py = Y42(OY, u, 3)
  const Nx = X42(OX, u, 5.9043440472), Ny = Y42(OY, u, 2.1234752378)
  const Fx = X42(OX, u, -1.9043440472), Fy = Y42(OY, u, -4.1234752378)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  // the full line CP extended through the circle
  p.push(cg402Line(Fx, Fy, Px, Py, cg402C.amber, 1.8, '3 6'))
  // max bar P→F, min bar P→N, radii C→N and C→F
  p.push(cg402Arrow(Px, Py, Fx, Fy, cg402C.orange, 3))
  p.push(cg402Arrow(Px, Py, Nx, Ny, cg402C.red, 3))
  p.push(cg402Line(Cx, Cy, Nx, Ny, cg402C.green, 2.6))
  p.push(cg402Line(Cx, Cy, Fx, Fy, cg402C.green, 2.6, '5 4'))
  p.push(cg402Dot(Px, Py, cg402C.orange, 6))
  p.push(cg402Ring(Px, Py, cg402C.orange, 8.5))
  p.push(cg402Dot(Nx, Ny, cg402C.red, 6))
  p.push(cg402Dot(Fx, Fy, cg402C.orange, 6))
  p.push(cg402Halo(Px + 8, Py - 10, 'P(7, 3)', 12, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(Nx + 6, Ny - 16, 'N — nearest', 11, cg402C.red, 'start', '700'))
  p.push(cg402Halo(Fx - 6, Fy + 20, 'F — farthest', 11, cg402C.orange, 'end', '700'))
  p.push(cg402Halo(Cx - 12, Cy + 24, 'C(2, −1)', 11.5, cg402C.tealInk, 'end', '700'))
  p.push(cg402Halo((Px + Nx) / 2 + 6, (Py + Ny) / 2 - 8, 'min = PC − r = √41 − 5 ≈ 1.4031', 11, cg402C.red, 'start', '700'))
  p.push(cg402Halo((Px + Fx) / 2 - 6, (Py + Fy) / 2 + 2, 'max = PC + r = √41 + 5 ≈ 11.4031', 11, cg402C.orange, 'end', '700'))
  p.push(cg402Halo(Cx + 34, Cy - 62, 'CN = CF = r = 5', 11, cg402C.green, 'start', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'both extreme points sit on the line CP — no off-axis point of the circle can beat them', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F3 — the line–circle trichotomy: three panels (secant,        */
/* tangent, miss), each read by distance AND by discriminant.         */
/* ================================================================ */
const cg402F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 470
  p.push(cg402Txt(380, 20, 'ONE LINE, ONE CIRCLE, THREE VERDICTS', 13, cg402C.ink, 'middle', '700'))
  const panels: Array<{ x: number, head: string, headCol: string, verdict: string, disc: string, off: number, col: string }> = [
    { x: 20, head: 'd < r', headCol: cg402C.green, verdict: 'SECANT — two meetings', disc: 'B² − 4AC > 0', off: 24, col: cg402C.amber },
    { x: 267, head: 'd = r', headCol: cg402C.tealInk, verdict: 'TANGENT — one double meeting', disc: 'B² − 4AC = 0', off: 62, col: cg402C.orange },
    { x: 514, head: 'd > r', headCol: cg402C.red, verdict: 'MISS — no meeting', disc: 'B² − 4AC < 0', off: 112, col: cg402C.red },
  ]
  panels.forEach((pn) => {
    const cx = pn.x + 113, cy = 178, r = 62
    p.push(cg402Rect(pn.x, 40, 226, 300, cg402C.panel2, 0.55, pn.col === cg402C.red ? cg402C.red : cg402C.sep, 2))
    p.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cg402C.panel}" fill-opacity="0.5" stroke="${cg402C.green}" stroke-width="3"/>`)
    p.push(cg402Dot(cx, cy, cg402C.tealInk, 5))
    p.push(cg402Halo(cx - 8, cy - 8, 'C', 11.5, cg402C.tealInk, 'end', '700'))
    const ly = cy + pn.off
    const lx1 = pn.x + 16, lx2 = pn.x + 210
    p.push(cg402Line(lx1, ly, lx2, ly, pn.col, 3))
    p.push(cg402Halo(lx2 - 4, ly - 9, 'the line', 10.5, pn.col, 'end', '700'))
    // dashed perpendicular from centre to line, with d labelled
    p.push(cg402Line(cx, cy, cx, ly, cg402C.ink, 2, '4 4'))
    p.push(cg402Halo(cx + 10, (cy + ly) / 2 + 4, 'd', 11.5, cg402C.ink, 'start', '700'))
    // radius r mark
    p.push(cg402Line(cx, cy, cx + r * 0.7071, cy - r * 0.7071, cg402C.green, 2.4))
    p.push(cg402Halo(cx + r * 0.7071 + 8, cy - r * 0.7071 - 4, 'r', 11.5, cg402C.green, 'start', '700'))
    if (pn.off < r) {
      const hx = Math.sqrt(r * r - pn.off * pn.off)
      p.push(cg402Dot(cx - hx, ly, cg402C.orange, 5.5))
      p.push(cg402Dot(cx + hx, ly, cg402C.orange, 5.5))
    } else if (pn.off === r) {
      p.push(cg402Dot(cx, ly, cg402C.orange, 6))
      p.push(cg402Ring(cx, ly, cg402C.orange, 8))
    }
    p.push(cg402Txt(cx, 370, pn.head, 14, pn.headCol, 'middle', '700'))
    p.push(cg402Txt(cx, 332, pn.verdict, 11, pn.headCol, 'middle', '700'))
  })
  p.push(cg402Rect(96, 396, 568, 52, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 416, 'the same trichotomy from algebra: substitute the line, get Ax² + Bx + C = 0,', 12, cg402C.ink, 'middle', '700'))
  p.push(cg402Txt(380, 436, 'and its discriminant B² − 4AC answers positive, zero or negative — the two routes always agree', 11.2, cg402C.tealInk, 'middle'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F4 — the tangent-length right triangle on C: P(7,3), contact  */
/* A(7,−1), centre C(2,−1): PA = 4 = √S₁, CA = 5, PC = √41.           */
/* ================================================================ */
const cg402F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE TANGENT IS ONE LEG OF A RIGHT TRIANGLE', 13, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  const Px = X42(OX, u, 7), Py = Y42(OY, u, 3)
  const Ax = X42(OX, u, 7), Ay = Y42(OY, u, -1)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  // the second contact point A1(3.0976, 3.8780) with its tangent, drawn fainter
  const Bx = X42(OX, u, 3.0975609756), By = Y42(OY, u, 3.8780487805)
  p.push(cg402Line(Px, Py, Bx, By, cg402C.amber, 2, '6 5'))
  p.push(cg402Dot(Bx, By, cg402C.amber, 5))
  p.push(cg402Halo(Bx - 10, By - 12, 'the other contact', 10.5, cg402C.amber, 'end', '700'))
  // main triangle: radius CA, tangent AP, hypotenuse PC
  p.push(cg402Line(Cx, Cy, Ax, Ay, cg402C.green, 3))
  p.push(cg402Line(Ax, Ay, Px, Py, cg402C.orange, 3.2))
  p.push(cg402Line(Cx, Cy, Px, Py, cg402C.amber, 2.6, '7 5'))
  p.push(cg402RightAngle(Ax, Ay, Cx - Ax, Cy - Ay, Px - Ax, Py - Ay, cg402C.red, 13))
  p.push(cg402Dot(Px, Py, cg402C.orange, 6))
  p.push(cg402Ring(Px, Py, cg402C.orange, 8.5))
  p.push(cg402Dot(Ax, Ay, cg402C.orange, 6))
  p.push(cg402Halo(Px + 10, Py - 8, 'P(7, 3): S₁ = 16', 11.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(Ax - 12, Ay + 24, 'A(7, −1) — contact', 11, cg402C.orange, 'end', '700'))
  p.push(cg402Halo((Cx + Ax) / 2, Cy + 22, 'CA = r = 5', 11.5, cg402C.green, 'middle', '700'))
  p.push(cg402Halo(Ax + 10, (Ay + Py) / 2, 'PA = √S₁ = 4', 11.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo((Cx + Px) / 2 - 4, (Cy + Py) / 2 - 6, 'PC = √41 ≈ 6.4031', 11, cg402C.amber, 'end', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'radius ⊥ tangent at A, so PA² = PC² − r² = 41 − 25 = 16 = S₁ — both tangents have length 4', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F5 — the 5-12-13 power triangle: right angle at the contact,  */
/* legs r = 5 and tangent 12, hypotenuse PC = 13, S₁ = 144.           */
/* ================================================================ */
const cg402F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 600
  const Ax = 500, Ay = 170, Px = 500, Py = 530, Cx = 350, Cy = 170
  p.push(cg402Txt(380, 24, 'THE 5-12-13 TRIANGLE HIDING IN THE POWER IDENTITY', 13, cg402C.ink, 'middle', '700'))
  // the circle arc (radius 5 = 150 px) centred at C through A
  p.push(`<circle cx="${Cx}" cy="${Cy}" r="150" fill="${cg402C.panel}" fill-opacity="0.45" stroke="${cg402C.green}" stroke-width="3"/>`)
  p.push(cg402Dot(Cx, Cy, cg402C.tealInk, 5))
  p.push(cg402Halo(Cx - 10, Cy - 12, 'C — the centre', 11.5, cg402C.tealInk, 'end', '700'))
  p.push(cg402Halo(Cx + 60, Cy - 130, 'the circle of radius 5', 10.5, cg402C.green, 'middle', '700'))
  // triangle CA (radius), AP (tangent), PC (hypotenuse)
  p.push(cg402Line(Cx, Cy, Ax, Ay, cg402C.green, 3))
  p.push(cg402Line(Ax, Ay, Px, Py, cg402C.orange, 3.2))
  p.push(cg402Line(Cx, Cy, Px, Py, cg402C.amber, 2.8, '7 5'))
  p.push(cg402RightAngle(Ax, Ay, Cx - Ax, Cy - Ay, Px - Ax, Py - Ay, cg402C.red, 15))
  p.push(cg402Dot(Ax, Ay, cg402C.orange, 6))
  p.push(cg402Dot(Px, Py, cg402C.orange, 6))
  p.push(cg402Ring(Px, Py, cg402C.orange, 8.5))
  p.push(cg402Halo(Ax + 14, Ay - 4, 'A — the contact point', 11, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(Px + 12, Py + 4, 'P — PC = 13 away', 11.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo((Cx + Ax) / 2, Cy - 12, 'r = 5', 12.5, cg402C.green, 'middle', '700'))
  p.push(cg402Halo(Ax + 10, (Ay + Py) / 2, 'tangent = √S₁ = 12', 12.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo((Cx + Px) / 2 - 14, (Cy + Py) / 2 + 4, 'PC = 13', 12.5, cg402C.amber, 'end', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'S₁ = PC² − r² = 13² − 5² = 169 − 25 = 144 = 12² — Pythagoras is the power identity in disguise', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F6 — the chord of C bisected at M(4,2): T = S₁ gives          */
/* 2x + 3y = 14; CM ⊥ chord; length 4√3 ≈ 6.9282.                     */
/* ================================================================ */
const cg402F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE CHORD BISECTED AT M: T = S₁ DRAWS IT DIRECTLY', 13, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  const Mx = X42(OX, u, 4), My = Y42(OY, u, 2)
  const E1x = X42(OX, u, 6.8823067685), E1y = Y42(OY, u, 0.0784621543)
  const E2x = X42(OX, u, 1.1176932315), E2y = Y42(OY, u, 3.9215378457)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  p.push(cg402Line(E1x, E1y, E2x, E2y, cg402C.orange, 3.2))
  p.push(cg402Line(Cx, Cy, Mx, My, cg402C.green, 2.8))
  p.push(cg402RightAngle(Mx, My, Cx - Mx, Cy - My, E1x - Mx, E1y - My, cg402C.red, 12))
  p.push(cg402Dot(Mx, My, cg402C.ink, 6))
  p.push(cg402Ring(Mx, My, cg402C.ink, 8.5))
  p.push(cg402Dot(E1x, E1y, cg402C.orange, 5.5))
  p.push(cg402Dot(E2x, E2y, cg402C.orange, 5.5))
  p.push(cg402Halo(Mx + 12, My - 6, 'M(4, 2): S₁ = −12', 11.5, cg402C.ink, 'start', '700'))
  p.push(cg402Halo(E1x + 4, E1y + 22, 'one end', 10.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(E2x - 8, E2y - 10, 'the other end', 10.5, cg402C.orange, 'end', '700'))
  p.push(cg402Halo((Cx + Mx) / 2 - 10, (Cy + My) / 2 + 4, 'CM: (2, 3), CM² = 13', 11, cg402C.green, 'end', '700'))
  p.push(cg402Halo(Mx + 66, My + 60, 'chord 2x + 3y = 14', 11.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(X42(OX, u, 6.4), Y42(OY, u, -3.6), 'length 4√3 ≈ 6.9282', 11, cg402C.ink, 'middle', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'T = S₁ at M: 2x + 3y − 26 = −12, so 2x + 3y = 14 — and (2, 3)·(3, −2) = 0 says CM ⊥ chord', 12, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF1 — L2 chord-length question: the secant y = x + 1 on C,*/
/* foot (0,1) at distance 2√2, chord 2√17 ≈ 8.2462.                   */
/* ================================================================ */
const cg402QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THE SECANT y = x + 1 ON C — DISTANCE ROUTE MEETS ALGEBRA ROUTE', 12.5, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  // line y = x + 1 through the frame
  p.push(cg402Line(X42(OX, u, -4.5), Y42(OY, u, -3.5), X42(OX, u, 5.5), Y42(OY, u, 6.5), cg402C.amber, 3))
  p.push(cg402Halo(X42(OX, u, 5.2), Y42(OY, u, 6.0), 'y = x + 1', 11.5, cg402C.amber, 'start', '700'))
  // endpoints x = ±√(17/2) ≈ ±2.9155
  const ex = Math.sqrt(17 / 2)
  const P1x = X42(OX, u, ex), P1y = Y42(OY, u, ex + 1)
  const P2x = X42(OX, u, -ex), P2y = Y42(OY, u, -ex + 1)
  const Fx = X42(OX, u, 0), Fy = Y42(OY, u, 1)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  p.push(cg402Line(Cx, Cy, Fx, Fy, cg402C.green, 2.6, '5 4'))
  p.push(cg402RightAngle(Fx, Fy, Cx - Fx, Cy - Fy, P1x - Fx, P1y - Fy, cg402C.red, 12))
  p.push(cg402Dot(P1x, P1y, cg402C.orange, 6))
  p.push(cg402Dot(P2x, P2y, cg402C.orange, 6))
  p.push(cg402Dot(Fx, Fy, cg402C.ink, 5))
  p.push(cg402Halo(P1x + 8, P1y - 8, 'x = √34⁄2 ≈ 2.9155', 10.5, cg402C.orange, 'start', '700'))
  p.push(cg402Halo(P2x - 8, P2y + 22, 'x = −√34⁄2 ≈ −2.9155', 10.5, cg402C.orange, 'end', '700'))
  p.push(cg402Halo(Fx - 12, Fy + 4, 'foot (0, 1)', 10.5, cg402C.ink, 'end', '700'))
  p.push(cg402Halo((Cx + Fx) / 2 + 4, (Cy + Fy) / 2 - 10, 'CF = 2√2 ≈ 2.828 < 5', 10.5, cg402C.green, 'start', '700'))
  p.push(cg402Halo(X42(OX, u, -1.6), Y42(OY, u, -4.4), 'chord = 2√17 ≈ 8.2462', 11, cg402C.ink, 'middle', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'substitution gives 2x² − 17 = 0 (discriminant 136 > 0); Pythagoras gives half-chord √(25 − 8) = √17', 11.5, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF2 — L3 T = S₁ question: three chords through M(4,2);    */
/* the T = S₁ chord 2x + 3y = 14 is the SHORTEST (4√3 ≈ 6.9282).      */
/* ================================================================ */
const cg402QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 340, OY = 300, u = 40, W = 760, H = 600
  p.push(cg402Txt(380, 20, 'THREE CHORDS THROUGH M(4, 2) — THE T = S₁ ONE IS SHORTEST', 12.5, cg402C.ink, 'middle', '700'))
  cg402Axes(p, OX, OY, u, W, H, -4, 8, -6, 5)
  cg402Workhorse(p, OX, OY, u, true)
  const Mx = X42(OX, u, 4), My = Y42(OY, u, 2)
  const Cx = X42(OX, u, 2), Cy = Y42(OY, u, -1)
  // faint competitors through M: horizontal y = 2 (length 8), vertical x = 4 (length 2√21 ≈ 9.1651)
  p.push(cg402Line(X42(OX, u, -2), My, X42(OX, u, 6), My, cg402C.amber, 2, '6 5'))
  p.push(cg402Halo(X42(OX, u, 6.1), My + 16, 'y = 2: length 8', 10.5, cg402C.amber, 'start', '700'))
  p.push(cg402Line(Mx, Y42(OY, u, 3.5826), Mx, Y42(OY, u, -5.5826), cg402C.amber, 2, '6 5'))
  p.push(cg402Halo(Mx + 10, Y42(OY, u, -4.9), 'x = 4: length 2√21 ≈ 9.1651', 10.5, cg402C.amber, 'start', '700'))
  // the T = S1 chord: 2x + 3y = 14
  const E1x = X42(OX, u, 6.8823067685), E1y = Y42(OY, u, 0.0784621543)
  const E2x = X42(OX, u, 1.1176932315), E2y = Y42(OY, u, 3.9215378457)
  p.push(cg402Line(E1x, E1y, E2x, E2y, cg402C.orange, 3.4))
  p.push(cg402Line(Cx, Cy, Mx, My, cg402C.green, 2.6, '5 4'))
  p.push(cg402Dot(Mx, My, cg402C.ink, 6))
  p.push(cg402Ring(Mx, My, cg402C.ink, 8.5))
  p.push(cg402Dot(E1x, E1y, cg402C.orange, 5.5))
  p.push(cg402Dot(E2x, E2y, cg402C.orange, 5.5))
  p.push(cg402Halo(Mx + 12, My - 8, 'M(4, 2)', 11.5, cg402C.ink, 'start', '700'))
  p.push(cg402Halo(E2x - 10, E2y - 8, '2x + 3y = 14', 11, cg402C.orange, 'end', '700'))
  p.push(cg402Halo(X42(OX, u, -2.4), Y42(OY, u, -4.8), 'T = S₁ chord: 4√3 ≈ 6.9282 — the SHORTEST through M', 11, cg402C.orange, 'middle', '700'))
  p.push(cg402Rect(96, 556, 568, 34, cg402C.panel, 0.8, cg402C.amber, 1.8))
  p.push(cg402Txt(380, 578, 'the bisected chord is farthest from C (CM² = 13), and distance from the centre is exactly what shortens a chord', 11.5, cg402C.ink, 'middle', '700'))
  return cg402Svg(W, H, title, desc, p)
}

/* SEAT 4.2 STAGE B — cg402 body: the Lesson object (RUN 157 whole-chapter
 * swarm). References the builders of part-cg402-helpers.ts by name; the
 * orchestrator stitches helpers + body into ch-04.ts. Every number quoted is
 * engine-pinned by scripts/pin_check_cg4.py (170/170 GREEN) or re-verified
 * against the same arithmetic at authoring time. KaTeX only inside $...$;
 * Unicode superscripts in all plain-text fields; no caret, no raw $ outside
 * KaTeX spans, no $ or ^ inside SVG strings. */

/* SEAT 4.3 STAGE A — cg403 helpers + figure builders (RUN 157 whole-chapter
 * swarm; helpers first, body second, per the staging law). Pure SVG code —
 * the body file part-cg403-body.ts carries the Lesson object and references
 * these builders by name; the orchestrator stitches the pair into ch-04.ts.
 *
 * Palette cg403C = the slate family of the cg301/cg302/cg303 precedent
 * (dark-mode safe: every hue reads on both light and dark plates). Every
 * builder takes (ariaLabel, description) and returns a full <svg> string
 * with viewBox, role="img", aria-label and embedded <title>/<desc>. Every
 * output string is caret-free (Unicode superscripts ² ₁ and signs − ± ⊥
 * √ ° only) and dollar-free; labels are ≥ 10.5 units; halo text never
 * carries its own colour as the stroke (white stroke, coloured fill). */

const cg403C = {
  ink: '#1e293b',
  mid: '#334155',
  sec: '#64748b',
  light: '#94a3b8',
  panel: '#e2e8f0',
  blue: '#2563eb',
  green: '#059669',
  violet: '#7c3aed',
  amber: '#d97706',
  red: '#dc2626',
  teal: '#0d9488',
  white: '#ffffff',
}
const cg403Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg403Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg403C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg403Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg403Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg403C.ink, anchor = 'middle', weight = '700',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg403Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg403C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg403Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg403C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg403Dot = (x: number, y: number, color = cg403C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg403Ring = (x: number, y: number, color: string, r = 8): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.2"/>`

const cg403Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg403Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg403Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg403C.amber, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg403Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg403Head(x2, y2, ux, uy, color)
}

/* right-angle mark at corner (cx, cy) between directions (ax, ay) and (bx, by) */
const cg403RightAngle = (
  cx: number, cy: number, ax: number, ay: number, bx: number, by: number,
  color = cg403C.red, s = 12,
): string => {
  const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1
  const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb
  const x1 = cx + s * ux, y1 = cy + s * uy
  const x2 = cx + s * (ux + vx), y2 = cy + s * (uy + vy)
  const x3 = cx + s * vx, y3 = cy + s * vy
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

const cg403Badge = (x: number, y: number, label: string, color = cg403C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg403C.white}" stroke="${color}" stroke-width="2"/>` +
  cg403Txt(x, y + 4, label, 10.5, cg403C.ink, 'middle', '700')

const cg403Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const X43 = (OX: number, u: number, x: number): number => OX + x * u
const Y43 = (OY: number, u: number, y: number): number => OY - y * u

/* axes with unit ticks + arrowheads; tick labels clipped to the canvas */
const cg403Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg403Line(40, OY, W - 40, OY, cg403C.sec, 2.4))
  p.push(cg403Head(W - 36, OY, 1, 0, cg403C.sec))
  p.push(cg403Line(OX, H - 40, OX, 40, cg403C.sec, 2.4))
  p.push(cg403Head(OX, 36, 0, -1, cg403C.sec))
  p.push(cg403Txt(W - 34, OY + 5, 'X', 12.5, cg403C.mid, 'start', '700'))
  p.push(cg403Txt(46, OY + 20, 'X′', 12.5, cg403C.mid, 'start', '700'))
  p.push(cg403Txt(OX + 10, 44, 'Y', 12.5, cg403C.mid, 'start', '700'))
  p.push(cg403Txt(OX + 10, H - 36, 'Y′', 12.5, cg403C.mid, 'start', '700'))
  p.push(cg403Dot(OX, OY, cg403C.mid, 4))
  p.push(cg403Txt(OX - 10, OY + 18, 'O', 12.5, cg403C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 56 || X > W - 48) continue
    p.push(cg403Line(X, OY - 5, X, OY + 5, cg403C.light, 1.5))
    p.push(cg403Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg403C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 48) continue
    p.push(cg403Line(OX - 5, Y, OX + 5, Y, cg403C.light, 1.5))
    p.push(cg403Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg403C.sec, 'end'))
  }
}

/* BODY F1 — W1: the tangent 3x + 4y = 25 and the normal 4x − 3y = 0 at
 * (3, 4) on x² + y² = 25; the right-angle mark where radius meets tangent.
 * u = 40, origin (380, 260). */
const cg403F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 40
  p.push(cg403Txt(380, 20, 'TANGENT AND NORMAL AT (3, 4) ON x² + y² = 25', 13, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 520, -6, 6, -5, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  p.push(cg403Halo(592, 250, 'x² + y² = 25', 11.5, cg403C.blue, 'start', '700'))
  // the normal = the radius produced: the full line 4x − 3y = 0 through O and (3, 4)
  p.push(cg403Line(X43(OX, u, -3.1), Y43(OY, u, -4.133), X43(OX, u, 3.75), Y43(OY, u, 5), cg403C.violet, 2.6))
  p.push(cg403Halo(262, 440, 'normal 4x − 3y = 0 (the radius produced)', 11, cg403C.violet, 'end', '700'))
  // the tangent 3x + 4y = 25 through (3, 4), slope −3/4
  p.push(cg403Line(X43(OX, u, 1.2), Y43(OY, u, (25 - 3 * 1.2) / 4), X43(OX, u, 7.8), Y43(OY, u, (25 - 3 * 7.8) / 4), cg403C.green, 3))
  p.push(cg403Halo(724, 296, 'tangent 3x + 4y = 25', 11.5, cg403C.green, 'end', '700'))
  // radius O(3, 4), the contact point
  p.push(cg403Dot(X43(OX, u, 3), Y43(OY, u, 4), cg403C.violet, 6))
  p.push(cg403Halo(510, 88, '(3, 4)', 12, cg403C.violet, 'start', '700'))
  p.push(cg403Halo(448, 172, 'r = 5', 11, cg403C.amber, 'start', '700'))
  p.push(cg403RightAngle(X43(OX, u, 3), Y43(OY, u, 4), -3, -4, 4, -3, cg403C.red, 13))
  p.push(cg403Halo(560, 118, 'right angle at the contact', 11, cg403C.red, 'start', '700'))
  p.push(cg403Badge(70, 84, 'W1'))
  p.push(cg403Rect(120, 468, 520, 34, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 490, 'radius direction (3, 4) ⊥ tangent direction (4, −3): 12 − 12 = 0', 12, cg403C.ink, 'middle', '700'))
  return cg403Svg(760, 520, title, desc, p)
}

/* BODY F2 — W2: the slope-m = 3/4 family on x² + y² = 25 — the two tangents
 * 3x − 4y ± 25 = 0 with contacts (−3, 4) and (3, −4), the diameter through
 * the contacts (slope −4/3), and the mid-family secant 3x − 4y = 0.
 * u = 30, origin (380, 260). */
const cg403F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 30
  p.push(cg403Txt(380, 20, 'THE SLOPE-FAMILY SWEEP AT m = 3/4 ON x² + y² = 25', 13, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 520, -7, 7, -7, 7)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  // mid-family member 3x − 4y = 0 through the origin: a secant of the sweep
  p.push(cg403Line(X43(OX, u, -6.9), Y43(OY, u, -5.175), X43(OX, u, 6.9), Y43(OY, u, 5.175), cg403C.sec, 2, '3 4'))
  p.push(cg403Halo(594, 100, '3x − 4y = 0 (a secant of the family)', 10.5, cg403C.sec, 'start', '700'))
  // the diameter through the two contacts: y = −(4/3)x
  p.push(cg403Line(X43(OX, u, -4.5), Y43(OY, u, 6), X43(OX, u, 4.5), Y43(OY, u, -6), cg403C.amber, 2.4, '5 5'))
  p.push(cg403Halo(238, 74, 'contacts lie on y = −(4/3)x', 11, cg403C.amber, 'end', '700'))
  // tangent 3x − 4y + 25 = 0, contact (−3, 4)
  p.push(cg403Line(X43(OX, u, -7.3), Y43(OY, u, 0.775), X43(OX, u, 1.267), Y43(OY, u, 7.2), cg403C.green, 3))
  p.push(cg403Halo(424, 38, '3x − 4y + 25 = 0', 11.5, cg403C.green, 'start', '700'))
  // tangent 3x − 4y − 25 = 0, contact (3, −4)
  p.push(cg403Line(X43(OX, u, -1.267), Y43(OY, u, -7.2), X43(OX, u, 7.3), Y43(OY, u, -0.775), cg403C.green, 3))
  p.push(cg403Halo(605, 277, '3x − 4y − 25 = 0', 11.5, cg403C.green, 'start', '700'))
  p.push(cg403Dot(X43(OX, u, -3), Y43(OY, u, 4), cg403C.violet, 6))
  p.push(cg403Halo(276, 132, '(−3, 4)', 11.5, cg403C.violet, 'end', '700'))
  p.push(cg403Dot(X43(OX, u, 3), Y43(OY, u, -4), cg403C.violet, 6))
  p.push(cg403Halo(484, 394, '(3, −4)', 11.5, cg403C.violet, 'start', '700'))
  p.push(cg403Badge(70, 84, 'W2'))
  p.push(cg403Rect(110, 470, 540, 34, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 492, 'touch condition: c₀² = 625/16 = 25 · (1 + 9/16) — the family has exactly two tangents', 12, cg403C.ink, 'middle', '700'))
  return cg403Svg(760, 520, title, desc, p)
}

/* BODY F3 — W3: the pair of tangents from P(7, 1) to x² + y² = 9, the two
 * contacts, the dashed PC, and the angle arc θ ≈ 50.21° at P.
 * u = 30, origin (310, 270). */
const cg403F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 310, OY = 270, u = 30
  p.push(cg403Txt(380, 20, 'TWO TANGENTS FROM (7, 1) TO x² + y² = 9, AND THE ANGLE BETWEEN THEM', 12.5, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 500, -2, 10, -4, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${3 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  // PC dashed
  const Px = X43(OX, u, 7), Py = Y43(OY, u, 1)
  p.push(cg403Line(OX, OY, Px, Py, cg403C.violet, 2.2, '6 5'))
  p.push(cg403Halo(418, 250, 'PC = √50 ≈ 7.0711', 11, cg403C.violet, 'middle', '700'))
  // tangent 1 (slope ≈ 0.6552) through P and contact (1.645, −2.509), extended
  p.push(cg403Line(X43(OX, u, 8.1), Y43(OY, u, 1.7207), X43(OX, u, 0.56), Y43(OY, u, -3.22), cg403C.green, 2.6))
  p.push(cg403Halo(X43(OX, u, 8.1) + 8, Y43(OY, u, 1.7207) + 20, 'tangent, slope (7 + 3√41)/40', 10.5, cg403C.green, 'start', '700'))
  // tangent 2 (slope ≈ −0.3052) through P and contact (0.876, 2.869), extended
  p.push(cg403Line(X43(OX, u, 8.0), Y43(OY, u, 0.6948), X43(OX, u, -0.37), Y43(OY, u, 3.249), cg403C.green, 2.6))
  p.push(cg403Halo(X43(OX, u, -0.37) - 8, Y43(OY, u, 3.249) - 10, 'tangent, slope (7 − 3√41)/40', 10.5, cg403C.green, 'end', '700'))
  // contacts
  p.push(cg403Dot(X43(OX, u, 1.645), Y43(OY, u, -2.509), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 1.645) + 8, Y43(OY, u, -2.509) + 20, '(1.645, −2.509)', 10.5, cg403C.violet, 'start', '700'))
  p.push(cg403Dot(X43(OX, u, 0.876), Y43(OY, u, 2.869), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 0.876) - 10, Y43(OY, u, 2.869) - 8, '(0.876, 2.869)', 10.5, cg403C.violet, 'end', '700'))
  // external point
  p.push(cg403Dot(Px, Py, cg403C.amber, 6))
  p.push(cg403Ring(Px, Py, cg403C.amber, 9))
  p.push(cg403Halo(Px + 12, Py - 6, 'P(7, 1)', 12, cg403C.amber, 'start', '700'))
  // the angle arc θ at P between the two tangent rays
  const a1 = Math.atan2(Y43(OY, u, -2.509) - Py, X43(OX, u, 1.645) - Px)
  const a2 = Math.atan2(Y43(OY, u, 2.869) - Py, X43(OX, u, 0.876) - Px)
  const r = 52
  p.push(`<path d="M ${(Px + r * Math.cos(a1)).toFixed(1)} ${(Py + r * Math.sin(a1)).toFixed(1)} A ${r} ${r} 0 0 1 ${(Px + r * Math.cos(a2)).toFixed(1)} ${(Py + r * Math.sin(a2)).toFixed(1)}" fill="none" stroke="${cg403C.red}" stroke-width="2.2"/>`)
  p.push(cg403Halo(430, 264, 'θ ≈ 50.21°', 11.5, cg403C.red, 'middle', '700'))
  p.push(cg403Badge(70, 84, 'W3'))
  p.push(cg403Rect(100, 440, 560, 44, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 458, 'S₁ = 49 + 1 − 9 = 41; sin(θ/2) = r/PC = 3/√50 → θ/2 ≈ 25.10°, θ ≈ 50.21°', 12, cg403C.ink, 'middle', '700'))
  p.push(cg403Txt(380, 476, 'each tangent from P has length √41 ≈ 6.4031 — the equal-tangents fact', 11, cg403C.mid, 'middle'))
  return cg403Svg(760, 500, title, desc, p)
}

/* BODY F4 — W4: the chord of contact 7x + y = 9 from P(7, 1) to x² + y² = 9;
 * the two contacts, the dashed perpendicular from O, distance 9/√50 ≈ 1.2728.
 * u = 30, origin (310, 270). */
const cg403F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 310, OY = 270, u = 30
  p.push(cg403Txt(380, 20, 'THE CHORD OF CONTACT 7x + y = 9 FROM (7, 1)', 13, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 500, -2, 10, -4, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${3 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  // faint tangents from P to the two contacts
  p.push(cg403Line(X43(OX, u, 8.1), Y43(OY, u, 1.7207), X43(OX, u, 0.56), Y43(OY, u, -3.22), cg403C.green, 2, '6 5'))
  p.push(cg403Line(X43(OX, u, 8.0), Y43(OY, u, 0.6948), X43(OX, u, -0.37), Y43(OY, u, 3.249), cg403C.green, 2, '6 5'))
  p.push(cg403Halo(X43(OX, u, 8.1) + 8, Y43(OY, u, 1.7207) + 20, 'the two tangents (faint)', 10.5, cg403C.green, 'start', '700'))
  // the chord of contact 7x + y = 9, extended
  p.push(cg403Line(X43(OX, u, 0.64), Y43(OY, u, 4.52), X43(OX, u, 1.9), Y43(OY, u, -4.3), cg403C.amber, 3))
  p.push(cg403Halo(X43(OX, u, 1.9) + 8, Y43(OY, u, -4.3) + 4, '7x + y = 9', 11.5, cg403C.amber, 'start', '700'))
  // contacts
  p.push(cg403Dot(X43(OX, u, 0.876), Y43(OY, u, 2.869), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 0.876) - 10, Y43(OY, u, 2.869) - 8, '(0.876, 2.869)', 10.5, cg403C.violet, 'end', '700'))
  p.push(cg403Dot(X43(OX, u, 1.645), Y43(OY, u, -2.509), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 1.645) + 8, Y43(OY, u, -2.509) + 20, '(1.645, −2.509)', 10.5, cg403C.violet, 'start', '700'))
  // dashed perpendicular from O to the chord, foot (1.26, 0.18)
  p.push(cg403Line(OX, OY, X43(OX, u, 1.26), Y43(OY, u, 0.18), cg403C.violet, 2.2, '5 4'))
  p.push(cg403Dot(X43(OX, u, 1.26), Y43(OY, u, 0.18), cg403C.violet, 4))
  p.push(cg403RightAngle(X43(OX, u, 1.26), Y43(OY, u, 0.18), -1.26, -0.18, 1, -7, cg403C.red, 10))
  p.push(cg403Halo(X43(OX, u, 1.26) + 10, Y43(OY, u, 0.18) + 24, 'd = 9/√50 ≈ 1.2728 < 3', 11, cg403C.violet, 'start', '700'))
  // external point
  const Px = X43(OX, u, 7), Py = Y43(OY, u, 1)
  p.push(cg403Dot(Px, Py, cg403C.amber, 6))
  p.push(cg403Ring(Px, Py, cg403C.amber, 9))
  p.push(cg403Halo(Px + 12, Py - 6, 'P(7, 1)', 12, cg403C.amber, 'start', '700'))
  p.push(cg403Badge(70, 84, 'W4'))
  p.push(cg403Rect(90, 440, 580, 44, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 458, 'the chord of contact is T = 0: 7x + y = 9, at distance 9/√50 ≈ 1.2728 from O — a true chord', 12, cg403C.ink, 'middle', '700'))
  p.push(cg403Txt(380, 476, 'contact abscissae x = (63 ± 3√41)/50, ordinates y = 9 − 7x — engine-pinned on the circle', 11, cg403C.mid, 'middle'))
  return cg403Svg(760, 500, title, desc, p)
}

/* BODY F5 — W6: the director circle x² + y² = 18 (radius 3√2 ≈ 4.2426) of
 * x² + y² = 9, the witness P(3, 3) on it, and the perpendicular tangents
 * x = 3 and y = 3. u = 38, origin (380, 260). */
const cg403F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 38
  p.push(cg403Txt(380, 20, 'THE DIRECTOR CIRCLE x² + y² = 18 OF x² + y² = 9', 13, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 520, -6, 6, -6, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${(3 * Math.sqrt(2) * u).toFixed(1)}" fill="none" stroke="${cg403C.violet}" stroke-width="2.6" stroke-dasharray="7 5"/>`)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${3 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  p.push(cg403Halo(502, 388, 'x² + y² = 18 (radius 3√2 ≈ 4.2426)', 11, cg403C.violet, 'start', '700'))
  p.push(cg403Halo(380, 356, 'x² + y² = 9', 11.5, cg403C.blue, 'middle', '700'))
  // witness P(3, 3) on the director circle
  const Px = X43(OX, u, 3), Py = Y43(OY, u, 3)
  p.push(cg403Dot(Px, Py, cg403C.amber, 6))
  p.push(cg403Ring(Px, Py, cg403C.amber, 9.5))
  p.push(cg403Halo(Px + 12, Py - 8, 'P(3, 3): 9 + 9 = 18', 11.5, cg403C.amber, 'start', '700'))
  // the two tangents from P: x = 3 (down) and y = 3 (left)
  p.push(cg403Line(Px, Py, X43(OX, u, 3), Y43(OY, u, -0.9), cg403C.green, 2.8))
  p.push(cg403Line(Px, Py, X43(OX, u, -0.9), Y43(OY, u, 3), cg403C.green, 2.8))
  p.push(cg403Halo(Px + 14, Py + 78, 'x = 3', 11, cg403C.green, 'start', '700'))
  p.push(cg403Halo(Px - 92, Py - 10, 'y = 3', 11, cg403C.green, 'end', '700'))
  // contacts and radii
  p.push(cg403Dot(X43(OX, u, 3), OY, cg403C.violet, 5.5))
  p.push(cg403Halo(X43(OX, u, 3) + 12, OY + 16, '(3, 0)', 10.5, cg403C.violet, 'start', '700'))
  p.push(cg403Dot(OX, Py, cg403C.violet, 5.5))
  p.push(cg403Halo(OX, Py - 12, '(0, 3)', 10.5, cg403C.violet, 'middle', '700'))
  p.push(cg403Line(OX, OY, X43(OX, u, 3), OY, cg403C.amber, 2.2))
  p.push(cg403Line(OX, OY, OX, Py, cg403C.amber, 2.2))
  p.push(cg403Halo(440, 248, 'r = 3', 11, cg403C.amber, 'start', '700'))
  p.push(cg403RightAngle(Px, Py, 0, 1, -1, 0, cg403C.red, 12))
  p.push(cg403Badge(70, 84, 'W6'))
  p.push(cg403Rect(100, 470, 560, 34, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 492, 'from any point on the director circle the two tangents meet at 90° — at P(3, 3) they are x = 3 and y = 3', 12, cg403C.ink, 'middle', '700'))
  return cg403Svg(760, 520, title, desc, p)
}

/* BODY F6 — W5: the tangent–normal cross at (5, 3) on the workhorse circle
 * C: x² + y² − 4x + 2y − 20 = 0, centre (2, −1), r = 5; tangent
 * 3x + 4y − 27 = 0, normal 4x − 3y − 11 = 0. u = 30, origin (250, 300). */
const cg403F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 300, u = 30
  p.push(cg403Txt(380, 20, 'THE TANGENT–NORMAL CROSS AT (5, 3) ON THE WORKHORSE C', 12.5, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 520, -4, 10, -6, 7)
  p.push(`<circle cx="${X43(OX, u, 2)}" cy="${Y43(OY, u, -1)}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  p.push(cg403Halo(470, 480, 'C: x² + y² − 4x + 2y − 20 = 0', 11, cg403C.blue, 'start', '700'))
  // centre and the normal through it
  p.push(cg403Dot(X43(OX, u, 2), Y43(OY, u, -1), cg403C.teal, 5.5))
  p.push(cg403Halo(X43(OX, u, 2) - 12, Y43(OY, u, -1) + 22, 'C(2, −1)', 11.5, cg403C.teal, 'end', '700'))
  p.push(cg403Line(X43(OX, u, 2), Y43(OY, u, -1), X43(OX, u, 6.1), Y43(OY, u, 4.4667), cg403C.violet, 3))
  p.push(cg403Halo(X43(OX, u, 6.1) + 8, Y43(OY, u, 4.4667) - 6, 'normal 4x − 3y − 11 = 0 (through the centre)', 11, cg403C.violet, 'start', '700'))
  // the tangent at (5, 3)
  p.push(cg403Line(X43(OX, u, 2.9), Y43(OY, u, (27 - 3 * 2.9) / 4), X43(OX, u, 8.4), Y43(OY, u, (27 - 3 * 8.4) / 4), cg403C.green, 3))
  p.push(cg403Halo(X43(OX, u, 8.4) + 6, Y43(OY, u, 0.45) + 18, 'tangent 3x + 4y − 27 = 0', 11.5, cg403C.green, 'start', '700'))
  // the contact point
  p.push(cg403Dot(X43(OX, u, 5), Y43(OY, u, 3), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 5) + 12, Y43(OY, u, 3) - 8, '(5, 3)', 12, cg403C.violet, 'start', '700'))
  p.push(cg403RightAngle(X43(OX, u, 5), Y43(OY, u, 3), -3, -4, 4, -3, cg403C.red, 12))
  p.push(cg403Halo(X43(OX, u, 5) - 14, Y43(OY, u, 3) - 14, '90°', 11, cg403C.red, 'end', '700'))
  p.push(cg403Badge(70, 84, 'W5'))
  p.push(cg403Rect(110, 470, 540, 34, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 492, 'radius direction (3, 4) ⊥ tangent direction (4, −3): 12 − 12 = 0 — W5 pinned on C', 12, cg403C.ink, 'middle', '700'))
  return cg403Svg(760, 520, title, desc, p)
}

/* SOLUTION QF1 — E3: the 5-12-13 tangent triangle from P(5, 12) to
 * x² + y² = 25: tangent length √144 = 12, OP = 13, r = 5; contacts
 * A(5, 0) and B ≈ (−3.52, 3.55); chord of contact 5x + 12y = 25.
 * u = 24, origin (190, 380). */
const cg403QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 190, OY = 380, u = 24
  p.push(cg403Txt(380, 20, 'E3 SOLUTION — THE 5-12-13 TANGENT TRIANGLE FROM (5, 12)', 12.5, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 560, -6, 7, -4, 14)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  p.push(cg403Halo(318, 268, 'x² + y² = 25', 11, cg403C.blue, 'start', '700'))
  // OP dashed, labelled 13
  p.push(cg403Line(OX, OY, X43(OX, u, 5), Y43(OY, u, 12), cg403C.violet, 2.2, '6 5'))
  p.push(cg403Halo(246, 228, 'OP = 13', 11.5, cg403C.violet, 'end', '700'))
  // vertical tangent x = 5 through P down past A(5, 0)
  p.push(cg403Line(X43(OX, u, 5), Y43(OY, u, 12), X43(OX, u, 5), Y43(OY, u, -2), cg403C.green, 3))
  p.push(cg403Halo(X43(OX, u, 5) + 8, Y43(OY, u, -2) - 6, 'x = 5 (one tangent)', 11, cg403C.green, 'start', '700'))
  p.push(cg403Halo(X43(OX, u, 5) - 10, Y43(OY, u, 6), 'PA = 12', 11.5, cg403C.green, 'end', '700'))
  // second tangent from P to B(−3.5216, 3.5507), extended beyond B
  p.push(cg403Line(X43(OX, u, 5), Y43(OY, u, 12), X43(OX, u, -4.41), Y43(OY, u, 5.66), cg403C.green, 3))
  p.push(cg403Halo(188, 198, 'the second tangent', 11, cg403C.green, 'end', '700'))
  // contacts
  p.push(cg403Dot(X43(OX, u, 5), OY, cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 5) + 10, OY + 18, 'A(5, 0)', 11.5, cg403C.violet, 'start', '700'))
  p.push(cg403Dot(X43(OX, u, -3.5216), Y43(OY, u, 3.5507), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, -3.5216) - 8, Y43(OY, u, 3.5507) - 10, 'B ≈ (−3.52, 3.55)', 10.5, cg403C.violet, 'end', '700'))
  // radii
  p.push(cg403Line(OX, OY, X43(OX, u, 5), OY, cg403C.amber, 2.4))
  p.push(cg403Halo(250, 372, 'r = 5', 11, cg403C.amber, 'middle', '700'))
  p.push(cg403Line(OX, OY, X43(OX, u, -3.5216), Y43(OY, u, 3.5507), cg403C.amber, 2.2, '5 4'))
  p.push(cg403RightAngle(X43(OX, u, 5), OY, -1, 0, 0, -1, cg403C.red, 12))
  // chord of contact 5x + 12y = 25, dashed, through A and B
  p.push(cg403Line(X43(OX, u, -5.4), Y43(OY, u, (25 - 5 * -5.4) / 12), X43(OX, u, 6.2), Y43(OY, u, (25 - 5 * 6.2) / 12), cg403C.amber, 2.4, '6 5'))
  p.push(cg403Halo(344, 404, 'chord of contact 5x + 12y = 25', 11, cg403C.amber, 'start', '700'))
  // external point
  const Px = X43(OX, u, 5), Py = Y43(OY, u, 12)
  p.push(cg403Dot(Px, Py, cg403C.amber, 6))
  p.push(cg403Ring(Px, Py, cg403C.amber, 9.5))
  p.push(cg403Halo(Px + 12, Py - 6, 'P(5, 12)', 12, cg403C.amber, 'start', '700'))
  p.push(cg403Rect(100, 500, 560, 44, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 518, 'S₁ = 25 + 144 − 25 = 144 → each tangent has length √144 = 12', 12, cg403C.ink, 'middle', '700'))
  p.push(cg403Txt(380, 536, 'OP = √169 = 13, r = 5, tangent = 12 — the 5-12-13 triangle, right-angled at A', 11, cg403C.mid, 'middle'))
  return cg403Svg(760, 560, title, desc, p)
}

/* SOLUTION QF2 — W2 read as a solution diagram: both m = 3/4 tangents
 * 3x − 4y ± 25 = 0 on x² + y² = 25 with right-angle marks at both contacts
 * (−3, 4) and (3, −4), radii drawn, and the touch-condition census.
 * u = 30, origin (380, 270). */
const cg403QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 270, u = 30
  p.push(cg403Txt(380, 20, 'W2 SOLUTION — BOTH m = 3/4 TANGENTS AND THEIR CONTACTS', 12.5, cg403C.ink, 'middle', '700'))
  cg403Axes(p, OX, OY, u, 760, 540, -7, 7, -7, 7)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg403C.blue}" stroke-width="3"/>`)
  // faint diameter through O and both contacts: y = −(4/3)x
  p.push(cg403Line(X43(OX, u, -4.5), Y43(OY, u, 6), X43(OX, u, 4.5), Y43(OY, u, -6), cg403C.sec, 2, '3 4'))
  p.push(cg403Halo(522, 452, 'contacts + O collinear', 10.5, cg403C.sec, 'start', '700'))
  // tangent 1 and its contact (−3, 4)
  p.push(cg403Line(X43(OX, u, -7.3), Y43(OY, u, 0.775), X43(OX, u, 1.267), Y43(OY, u, 7.2), cg403C.green, 3))
  p.push(cg403Halo(424, 46, '3x − 4y + 25 = 0', 11.5, cg403C.green, 'start', '700'))
  // tangent 2 and its contact (3, −4)
  p.push(cg403Line(X43(OX, u, -1.267), Y43(OY, u, -7.2), X43(OX, u, 7.3), Y43(OY, u, -0.775), cg403C.green, 3))
  p.push(cg403Halo(605, 288, '3x − 4y − 25 = 0', 11.5, cg403C.green, 'start', '700'))
  // radii to both contacts
  p.push(cg403Line(OX, OY, X43(OX, u, -3), Y43(OY, u, 4), cg403C.amber, 2.2))
  p.push(cg403Line(OX, OY, X43(OX, u, 3), Y43(OY, u, -4), cg403C.amber, 2.2))
  // contacts + right angles
  p.push(cg403Dot(X43(OX, u, -3), Y43(OY, u, 4), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, -3) - 12, Y43(OY, u, 4) - 8, '(−3, 4)', 11.5, cg403C.violet, 'end', '700'))
  p.push(cg403Dot(X43(OX, u, 3), Y43(OY, u, -4), cg403C.violet, 6))
  p.push(cg403Halo(X43(OX, u, 3) + 12, Y43(OY, u, -4) + 22, '(3, −4)', 11.5, cg403C.violet, 'start', '700'))
  p.push(cg403RightAngle(X43(OX, u, -3), Y43(OY, u, 4), 3, -4, 4, 3, cg403C.red, 12))
  p.push(cg403RightAngle(X43(OX, u, 3), Y43(OY, u, -4), -3, 4, 4, 3, cg403C.red, 12))
  p.push(cg403Rect(150, 460, 460, 56, cg403C.panel, 0.75, cg403C.amber, 1.8))
  p.push(cg403Txt(380, 482, 'touch condition c₀² = a²(1 + m²):', 12, cg403C.ink, 'middle', '700'))
  p.push(cg403Txt(380, 502, '(25/4)² = 625/16 = 25 · (25/16) — two roots, two tangents', 11.5, cg403C.mid, 'middle'))
  return cg403Svg(760, 540, title, desc, p)
}

/* SEAT 4.3 STAGE B — cg403 body: the Lesson object (RUN 157 whole-chapter
 * swarm). References the builders of part-cg403-helpers.ts by name; the
 * orchestrator stitches helpers + body into ch-04.ts. Every number quoted is
 * engine-pinned by scripts/pin_check_cg4.py (170/170 GREEN) or re-verified
 * against the same arithmetic at authoring time. KaTeX only inside
 * dollar-delimited spans; Unicode superscripts in all plain-text fields; no
 * caret and no raw dollar outside KaTeX spans; no dollar or caret characters
 * inside SVG strings. */

/* SEAT 4.4 STAGE A — cg404 helpers + figure builders (RUN 157 whole-chapter
 * swarm; helpers first, body second, per the staging law). Pure SVG code —
 * the body file part-cg404-body.ts carries the Lesson object and references
 * these builders by name; the orchestrator stitches the pair into ch-04.ts.
 *
 * Palette cg404C follows the vivid figure-palette table of
 * docs/project/BOOK_FORMAT.md (warm-academic hues only — no blue, no indigo),
 * matching the cg402 precedent. Every builder: viewBox, role="img",
 * aria-label + embedded <title>/<desc>, Unicode superscripts only (NO caret
 * anywhere, NO raw $ inside SVG), minus U+2212 in SVG text, badges r = 11
 * with dark digits on light discs. */

const cg404C = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — values, second-level labels
  sec: '#0d9488', // vivid teal — captions, light strokes, structure
  tealInk: '#0f766e', // teal ink — panel headings, centre dots
  green: '#16a34a', // vivid green — structure strokes, circle C
  amber: '#d97706', // bright amber — connectors, ticks, tangent lines
  orange: '#ea580c', // vivid orange — accent, radical axes, key values
  red: '#dc2626', // vivid red — right-angle marks, orthogonal circle
  panel: '#fef3c7', // amber-100 tinted panel
  panel2: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // amber-300 separators
  faint: '#5eead4', // teal-300 faint fills
  white: '#ffffff',
}
const cg404Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg404Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg404C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg404Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg404Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg404C.ink, anchor = 'middle', weight = '700',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg404Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg404C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg404Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg404C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg404Dot = (x: number, y: number, color = cg404C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg404Ring = (x: number, y: number, color: string, r = 7.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.2"/>`

const cg404Circ = (
  cx: number, cy: number, r: number,
  stroke: string, fill = 'none', fillOp = 0, w = 3,
): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"/>`

const cg404Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '', rx = 6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg404Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg404Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg404C.orange, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg404Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg404Head(x2, y2, ux, uy, color)
}

/* right-angle mark at corner (cx,cy) between directions (ax,ay) and (bx,by) */
const cg404RightAngle = (
  cx: number, cy: number, ax: number, ay: number, bx: number, by: number,
  color = cg404C.red, s = 13,
): string => {
  const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1
  const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb
  const x1 = cx + s * ux, y1 = cy + s * uy
  const x2 = cx + s * (ux + vx), y2 = cy + s * (uy + vy)
  const x3 = cx + s * vx, y3 = cy + s * vy
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* equality tick across a segment at (x,y) — drawn PERPENDICULAR to (dx,dy) */
const cg404Tick = (x: number, y: number, dx: number, dy: number, color = cg404C.ink): string => {
  const L = Math.hypot(dx, dy) || 1
  const px = -dy / L, py = dx / L
  return cg404Line(x - 5.5 * px, y - 5.5 * py, x + 5.5 * px, y + 5.5 * py, color, 2.6)
}

/* the two contact points of the tangents from external point (px,py) to the
 * circle of centre (cx,cy), radius r — all in already-scaled pixel space */
const cg404Contact = (
  cx: number, cy: number, r: number, px: number, py: number,
): Array<[number, number]> => {
  const dx = px - cx, dy = py - cy
  const d = Math.hypot(dx, dy) || 1
  const a = Math.acos(Math.min(1, r / d))
  const b = Math.atan2(dy, dx)
  return [
    [cx + r * Math.cos(b + a), cy + r * Math.sin(b + a)],
    [cx + r * Math.cos(b - a), cy + r * Math.sin(b - a)],
  ]
}

const cg404Badge = (x: number, y: number, label: string, color = cg404C.orange): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg404C.white}" stroke="${color}" stroke-width="2"/>` +
  cg404Txt(x, y + 4, label, 10.5, cg404C.ink, 'middle', '700')

const cg404Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const X44 = (OX: number, u: number, x: number): number => OX + x * u
const Y44 = (OY: number, u: number, y: number): number => OY - y * u

/* axes with unit ticks + arrowheads; ranges clipped to the canvas */
const cg404Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg404Line(40, OY, W - 40, OY, cg404C.sec, 2.4))
  p.push(cg404Head(W - 36, OY, 1, 0, cg404C.sec))
  p.push(cg404Line(OX, H - 40, OX, 40, cg404C.sec, 2.4))
  p.push(cg404Head(OX, 36, 0, -1, cg404C.sec))
  p.push(cg404Txt(W - 34, OY + 5, 'X', 12.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Txt(46, OY + 20, 'X′', 12.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Txt(OX + 10, 44, 'Y', 12.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Txt(OX + 10, H - 36, 'Y′', 12.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Dot(OX, OY, cg404C.tealInk, 4))
  p.push(cg404Txt(OX - 10, OY + 18, 'O', 12.5, cg404C.tealInk, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 56 || X > W - 48) continue
    p.push(cg404Line(X, OY - 5, X, OY + 5, cg404C.amber, 1.5))
    p.push(cg404Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg404C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 48) continue
    p.push(cg404Line(OX - 5, Y, OX + 5, Y, cg404C.amber, 1.5))
    p.push(cg404Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg404C.sec, 'end'))
  }
}

/* the workhorse circle C itself: centre (2,−1), r = 5, drawn on the plate */
const cg404Workhorse = (p: string[], OX: number, OY: number, u: number, fill = true): void => {
  const cx = X44(OX, u, 2), cy = Y44(OY, u, -1)
  if (fill) {
    p.push(cg404Circ(cx, cy, 5 * u, 'none', cg404C.panel, 0.45, 0))
  }
  p.push(cg404Circ(cx, cy, 5 * u, cg404C.green))
  p.push(cg404Dot(cx, cy, cg404C.tealInk, 5))
  p.push(cg404Halo(cx - 10, cy + 22, 'C₁(2, −1), r₁ = 5', 11.5, cg404C.tealInk, 'end', '700'))
}

/* ================================================================ */
/* BODY F1 — the radical axis x + 2y − 12 = 0 of the disjoint pair   */
/* C, C₂: perpendicular to the line of centres, with the sample      */
/* point P(2, 5) carrying EQUAL tangent segments (√11 ≈ 3.3166) to   */
/* both circles, ticked. Right angle at the foot (4.4, 3.8).         */
/* ================================================================ */
const cg404F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 400, u = 26, W = 760, H = 640
  p.push(cg404Txt(380, 20, 'THE RADICAL AXIS STANDS PERPENDICULAR TO THE LINE OF CENTRES', 13, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -4, 12, -7, 11)
  cg404Workhorse(p, OX, OY, u, true)
  // C2 (6,7) r=3
  const c2x = X44(OX, u, 6), c2y = Y44(OY, u, 7)
  p.push(cg404Circ(c2x, c2y, 3 * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(c2x, c2y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c2x, c2y, cg404C.tealInk, 5))
  p.push(cg404Halo(c2x - 12, c2y + 24, 'C₂(6, 7), r₂ = 3', 11.5, cg404C.tealInk, 'end', '700'))
  // line of centres, extended a little both ways
  p.push(cg404Line(X44(OX, u, 1), Y44(OY, u, -3), X44(OX, u, 6.75), Y44(OY, u, 9.5), cg404C.green, 2.4, '7 5'))
  p.push(cg404Halo(X44(OX, u, 1.4), Y44(OY, u, -3.4), 'line of centres', 10.5, cg404C.green, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 6.0), Y44(OY, u, 9.9), 'd = 4√5 ≈ 8.9443', 10.5, cg404C.green, 'start', '700'))
  // the radical axis x + 2y − 12 = 0
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 8), X44(OX, u, 13), Y44(OY, u, -0.5), cg404C.orange, 3.2))
  p.push(cg404Halo(X44(OX, u, 9.6), Y44(OY, u, -1.6), 'the radical axis x + 2y − 12 = 0', 11.5, cg404C.orange, 'start', '700'))
  // right angle where the axis meets the line of centres: (4.4, 3.8)
  const mx = X44(OX, u, 4.4), my = Y44(OY, u, 3.8)
  p.push(cg404RightAngle(mx, my, 2 * u, u, -u, -2 * u, cg404C.red, 12))
  p.push(cg404Halo(X44(OX, u, 8.9), Y44(OY, u, 2.2), 'RA ⊥ line of centres', 11, cg404C.red, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 4.4), Y44(OY, u, 2.6), 'foot (4.4, 3.8)', 10.5, cg404C.red, 'start', '700'))
  // sample point P(2,5) with its two EQUAL tangent segments
  const px = X44(OX, u, 2), py = Y44(OY, u, 5)
  const tC = cg404Contact(X44(OX, u, 2), Y44(OY, u, -1), 5 * u, px, py)
  const tD = cg404Contact(c2x, c2y, 3 * u, px, py)
  const t1 = tC[0][0] > tC[1][0] ? tC[0] : tC[1]
  const t2 = tD[0][0] > tD[1][0] ? tD[0] : tD[1]
  p.push(cg404Line(px, py, t1[0], t1[1], cg404C.orange, 2.6))
  p.push(cg404Line(px, py, t2[0], t2[1], cg404C.orange, 2.6))
  p.push(cg404Tick((px + t1[0]) / 2, (py + t1[1]) / 2, t1[0] - px, t1[1] - py, cg404C.ink))
  p.push(cg404Tick((px + t2[0]) / 2, (py + t2[1]) / 2, t2[0] - px, t2[1] - py, cg404C.ink))
  p.push(cg404Dot(t1[0], t1[1], cg404C.orange, 5))
  p.push(cg404Dot(t2[0], t2[1], cg404C.orange, 5))
  p.push(cg404Dot(px, py, cg404C.orange, 6))
  p.push(cg404Ring(px, py, cg404C.orange, 8.5))
  p.push(cg404Halo(px - 12, py - 8, 'P(2, 5)', 11.5, cg404C.orange, 'end', '700'))
  p.push(cg404Halo(t1[0] + 10, t1[1] + 6, 'T₁ on C₁', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(t2[0] + 10, t2[1] - 8, 'T₂ on C₂', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, -3.2), Y44(OY, u, 6.6), 'PT₁ = PT₂ = √11 ≈ 3.3166', 11, cg404C.ink, 'start', '700'))
  p.push(cg404Rect(96, 596, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 618, 'equal signed powers on the whole line: S₁(P) = S₂(P) ⇔ the tangent lengths agree where they exist', 12, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F2 — the FIVE contact cases as one composite panel: distance */
/* condition, common-tangent count, and where the radical axis sits  */
/* in each (dashed between / solid on the tangent / chord / outside). */
/* ================================================================ */
const cg404F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 470
  p.push(cg404Txt(380, 20, 'THE FIVE CONTACT CASES — ONE DISTANCE COMPARISON SORTS THEM ALL', 13, cg404C.ink, 'middle', '700'))
  const heads = ['DISJOINT', 'EXTERNAL TOUCH', 'INTERNAL TOUCH', 'INTERSECTING', 'CONTAINED']
  const conds = ['d > r₁ + r₂', 'd = r₁ + r₂', 'd = |r₁ − r₂|', '|r₁ − r₂| &lt; d &lt; r₁ + r₂', 'd &lt; |r₁ − r₂|']
  const counts = ['4 common tangents', '3 common tangents', '1 common tangent', '2 common tangents', '0 common tangents']
  const raSits = [
    'axis misses both circles',
    'axis IS the shared tangent',
    'axis IS the single tangent',
    'axis IS the common chord',
    'axis misses both circles',
  ]
  for (let i = 0; i < 5; i++) {
    const x0 = 18 + i * 148, y0 = 46, cy = y0 + 150
    const col = i === 4 ? cg404C.red : cg404C.sep
    p.push(cg404Rect(x0, y0, 136, 300, i === 4 ? cg404C.panel2 : cg404C.panel, 0.5, col, 2))
    p.push(cg404Badge(x0 + 20, y0 + 20, `${i + 1}`))
    p.push(cg404Txt(x0 + 78, y0 + 24, heads[i], 11, cg404C.ink, 'middle', '700'))
    p.push(cg404Txt(x0 + 68, y0 + 46, conds[i], 10.5, cg404C.tealInk, 'middle', '700'))
    const c1 = cg404C.green, c2 = cg404C.amber
    if (i === 0) {
      // disjoint: two circles apart, 4 tangents, dashed axis between
      p.push(cg404Circ(x0 + 40, cy, 24, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 96, cy, 16, c2, cg404C.panel2, 0.35))
      p.push(cg404Line(x0 + 16, cy - 34, x0 + 120, cy - 27, cg404C.amber, 2))
      p.push(cg404Line(x0 + 16, cy + 34, x0 + 120, cy + 27, cg404C.amber, 2))
      p.push(cg404Line(x0 + 16, cy - 24, x0 + 120, cy + 24, cg404C.amber, 2))
      p.push(cg404Line(x0 + 16, cy + 24, x0 + 120, cy - 24, cg404C.amber, 2))
      p.push(cg404Line(x0 + 68, cy - 46, x0 + 68, cy + 46, cg404C.orange, 2.4, '5 4'))
    } else if (i === 1) {
      // external touch: kiss at x0+62; axis = the shared tangent (solid)
      p.push(cg404Circ(x0 + 38, cy, 24, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 76, cy, 14, c2, cg404C.panel2, 0.35))
      p.push(cg404Line(x0 + 10, cy - 33, x0 + 124, cy - 21, cg404C.amber, 2))
      p.push(cg404Line(x0 + 10, cy + 33, x0 + 124, cy + 21, cg404C.amber, 2))
      p.push(cg404Line(x0 + 62, cy - 44, x0 + 62, cy + 44, cg404C.orange, 3))
      p.push(cg404Dot(x0 + 62, cy, cg404C.orange, 4.5))
    } else if (i === 2) {
      // internal touch: small inside big, kiss at left; axis = that tangent
      p.push(cg404Circ(x0 + 68, cy, 30, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 44, cy, 10, c2, cg404C.panel2, 0.5))
      p.push(cg404Line(x0 + 38, cy - 32, x0 + 38, cy + 32, cg404C.orange, 3))
      p.push(cg404Dot(x0 + 38, cy, cg404C.orange, 4.5))
    } else if (i === 3) {
      // intersecting: overlapping, axis = common chord, 2 direct tangents
      p.push(cg404Circ(x0 + 44, cy, 24, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 82, cy, 18, c2, cg404C.panel2, 0.35))
      p.push(cg404Line(x0 + 12, cy - 30, x0 + 118, cy - 22, cg404C.amber, 2))
      p.push(cg404Line(x0 + 12, cy + 30, x0 + 118, cy + 22, cg404C.amber, 2))
      p.push(cg404Line(x0 + 66, cy - 10, x0 + 66, cy + 10, cg404C.orange, 3))
      p.push(cg404Dot(x0 + 66, cy - 9, cg404C.orange, 4))
      p.push(cg404Dot(x0 + 66, cy + 9, cg404C.orange, 4))
    } else {
      // contained: small deep inside big, no tangents, dashed axis outside
      p.push(cg404Circ(x0 + 66, cy, 34, c1, cg404C.panel, 0.35))
      p.push(cg404Circ(x0 + 78, cy - 8, 9, c2, cg404C.panel2, 0.5))
      p.push(cg404Line(x0 + 12, cy - 40, x0 + 12, cy + 40, cg404C.orange, 2.4, '5 4'))
    }
    p.push(cg404Txt(x0 + 68, y0 + 254, counts[i], 10.5, cg404C.ink, 'middle', '700'))
    p.push(cg404Txt(x0 + 68, y0 + 274, raSits[i], 9.8, cg404C.orange, 'middle', '700'))
  }
  p.push(cg404Rect(96, 386, 568, 64, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 410, 'compare d = C₁C₂ with r₁ + r₂ and with |r₁ − r₂| — the two critical values sort every pair', 12, cg404C.ink, 'middle', '700'))
  p.push(cg404Txt(380, 432, 'the orange line in each card is the radical axis: it changes status case by case, but never stops existing', 11, cg404C.tealInk, 'middle'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F3 — the radical centre of C, C₂, C₃ at (4, 4): the two      */
/* drawn axes x + 2y − 12 = 0 and x + y − 8 = 0, the third through   */
/* the same point, and the orthogonal circle x² + y² − 8x − 8y +     */
/* 28 = 0 (r = 2) cutting all three; common power 4 everywhere.      */
/* ================================================================ */
const cg404F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 400, u = 26, W = 760, H = 640
  p.push(cg404Txt(380, 20, 'THREE AXES MEET AT THE RADICAL CENTRE — A CIRCLE CUTS ALL THREE ORTHOGONALLY', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -4, 12, -7, 11)
  cg404Workhorse(p, OX, OY, u, true)
  const c2x = X44(OX, u, 6), c2y = Y44(OY, u, 7)
  p.push(cg404Circ(c2x, c2y, 3 * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(c2x, c2y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c2x, c2y, cg404C.tealInk, 5))
  p.push(cg404Halo(c2x + 12, c2y - 6, 'C₂(6, 7), r₂ = 3', 11.5, cg404C.tealInk, 'start', '700'))
  const c3x = X44(OX, u, 4), c3y = Y44(OY, u, 1)
  p.push(cg404Circ(c3x, c3y, Math.sqrt(5) * u, 'none', cg404C.faint, 0.25, 0))
  p.push(cg404Circ(c3x, c3y, Math.sqrt(5) * u, cg404C.sec))
  p.push(cg404Dot(c3x, c3y, cg404C.tealInk, 5))
  p.push(cg404Halo(c3x + 14, c3y + 20, 'C₃(4, 1), r₃ = √5', 11.5, cg404C.tealInk, 'start', '700'))
  // the two drawn radical axes
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 8), X44(OX, u, 13), Y44(OY, u, -0.5), cg404C.orange, 3.2))
  p.push(cg404Halo(X44(OX, u, 10.2), Y44(OY, u, -2.2), 'C₁ vs C₂: x + 2y = 12', 11, cg404C.orange, 'start', '700'))
  p.push(cg404Line(X44(OX, u, 0), Y44(OY, u, 8), X44(OX, u, 12), Y44(OY, u, -4), cg404C.red, 3))
  p.push(cg404Halo(X44(OX, u, 8.6), Y44(OY, u, -4.9), 'C₁ vs C₃: x + y = 8', 11, cg404C.red, 'start', '700'))
  // the orthogonal circle at the radical centre (4,4), r = 2
  const rx = X44(OX, u, 4), ry = Y44(OY, u, 4)
  p.push(cg404Circ(rx, ry, 2 * u, 'none', cg404C.panel2, 0.5, 0))
  p.push(cg404Circ(rx, ry, 2 * u, cg404C.red))
  p.push(cg404Dot(rx, ry, cg404C.ink, 6))
  p.push(cg404Ring(rx, ry, cg404C.ink, 9.5))
  p.push(cg404Halo(rx + 66, ry - 40, 'the orthogonal circle', 11, cg404C.red, 'start', '700'))
  p.push(cg404Halo(rx + 66, ry - 22, 'x² + y² − 8x − 8y + 28 = 0', 11, cg404C.red, 'start', '700'))
  p.push(cg404Halo(rx - 12, ry + 26, 'the radical centre (4, 4)', 11, cg404C.ink, 'end', '700'))
  p.push(cg404Halo(X44(OX, u, 8.3), Y44(OY, u, 5.4), 'power at (4, 4) is 4', 11, cg404C.ink, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 8.3), Y44(OY, u, 4.6), 'for ALL THREE circles', 11, cg404C.ink, 'start', '700'))
  p.push(cg404Rect(96, 596, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 618, '2g₁g₂ + 2f₁f₂ = c₁ + c₂, checked pairwise: 8 = −20 + 28, 104 = 76 + 28, 40 = 12 + 28', 12, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F4 — the four common tangents of the disjoint pair C, C₂:    */
/* transverse y = 4 and 4x + 3y = 30 crossing at T(4.5, 4); direct   */
/* pair aimed at D(12, 19) beyond the frame; the contact-segment     */
/* midpoints (4, 4), (4.8, 3.6) on the radical axis; side card with  */
/* the two shifted-radius right triangles.                           */
/* ================================================================ */
const cg404F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 210, OY = 400, u = 24, W = 760, H = 620
  p.push(cg404Txt(260, 20, 'FOUR COMMON TANGENTS FOR A DISJOINT PAIR — MEETING AT T AND D', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, 560, H, -5, 14, -6, 11)
  // C (2,-1) r5 and C2 (6,7) r3
  const c1x = X44(OX, u, 2), c1y = Y44(OY, u, -1)
  p.push(cg404Circ(c1x, c1y, 5 * u, 'none', cg404C.panel, 0.4, 0))
  p.push(cg404Circ(c1x, c1y, 5 * u, cg404C.green))
  p.push(cg404Dot(c1x, c1y, cg404C.tealInk, 5))
  p.push(cg404Halo(c1x - 10, c1y + 22, 'C₁(2, −1), r₁ = 5', 11, cg404C.tealInk, 'end', '700'))
  const c2x = X44(OX, u, 6), c2y = Y44(OY, u, 7)
  p.push(cg404Circ(c2x, c2y, 3 * u, 'none', cg404C.panel2, 0.4, 0))
  p.push(cg404Circ(c2x, c2y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c2x, c2y, cg404C.tealInk, 5))
  p.push(cg404Halo(c2x + 12, c2y - 4, 'C₂(6, 7), r₂ = 3', 11, cg404C.tealInk, 'start', '700'))
  // line of centres with an arrow toward D(12,19), off the frame
  p.push(cg404Line(X44(OX, u, 1.4), Y44(OY, u, -2.2), X44(OX, u, 8), Y44(OY, u, 11), cg404C.green, 2.4, '7 5'))
  p.push(cg404Arrow(X44(OX, u, 6.6), Y44(OY, u, 8.2), X44(OX, u, 8), Y44(OY, u, 11), cg404C.orange, 2.6))
  p.push(cg404Halo(X44(OX, u, 8.2), Y44(OY, u, 10.3), 'toward D(12, 19)', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 8.2), Y44(OY, u, 9.4), 'external division 5 : 3', 10.5, cg404C.orange, 'start', '700'))
  // the radical axis, dashed, with the two contact-segment midpoints on it
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 8), X44(OX, u, 13), Y44(OY, u, -0.5), cg404C.orange, 2.4, '6 5'))
  p.push(cg404Halo(X44(OX, u, 11.6), Y44(OY, u, -1.4), 'the radical axis', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Dot(X44(OX, u, 4), Y44(OY, u, 4), cg404C.orange, 4.5))
  p.push(cg404Dot(X44(OX, u, 4.8), Y44(OY, u, 3.6), cg404C.orange, 4.5))
  p.push(cg404Halo(X44(OX, u, 5.6), Y44(OY, u, 1.9), 'midpoints (4, 4), (4.8, 3.6) ride the axis', 10, cg404C.orange, 'start', '700'))
  // transverse tangents y = 4 and 4x + 3y = 30, crossing at T(4.5, 4)
  p.push(cg404Line(X44(OX, u, -1), Y44(OY, u, 4), X44(OX, u, 9.5), Y44(OY, u, 4), cg404C.amber, 3))
  p.push(cg404Halo(X44(OX, u, 9.3), Y44(OY, u, 4.6), 'y = 4', 10.5, cg404C.amber, 'start', '700'))
  p.push(cg404Line(X44(OX, u, 2.4), Y44(OY, u, -1.8), X44(OX, u, 4.3), Y44(OY, u, 10.6), cg404C.amber, 3))
  p.push(cg404Halo(X44(OX, u, 4.5), Y44(OY, u, 10.9), '4x + 3y = 30', 10.5, cg404C.amber, 'start', '700'))
  // their four contact points
  p.push(cg404Dot(X44(OX, u, 2), Y44(OY, u, 4), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 6), Y44(OY, u, 4), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 6), Y44(OY, u, 2), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 3.6), Y44(OY, u, 5.2), cg404C.amber, 4.5))
  // T(4.5, 4) — internal division 5 : 3
  const tx = X44(OX, u, 4.5), ty = Y44(OY, u, 4)
  p.push(cg404Dot(tx, ty, cg404C.ink, 6))
  p.push(cg404Ring(tx, ty, cg404C.ink, 9))
  p.push(cg404Halo(tx - 14, ty + 22, 'T(4.5, 4) — internal division 5 : 3', 10.5, cg404C.ink, 'end', '700'))
  // side card: the two shifted-radius right triangles
  p.push(cg404Rect(566, 60, 186, 500, cg404C.panel2, 0.55, cg404C.sep, 2))
  p.push(cg404Txt(659, 86, 'THE SHIFTED-RADIUS', 11, cg404C.tealInk, 'middle', '700'))
  p.push(cg404Txt(659, 102, 'RIGHT TRIANGLES', 11, cg404C.tealInk, 'middle', '700'))
  // triangle A (direct): legs r1 − r2 = 2 (vertical, 30 px) and tangent 2√19 (horizontal, 130.8 px); hyp d
  const ax0 = 590, ay0 = 240
  p.push(cg404Line(ax0, ay0, ax0 + 131, ay0, cg404C.amber, 2.6))
  p.push(cg404Line(ax0, ay0, ax0, ay0 - 30, cg404C.green, 2.6))
  p.push(cg404Line(ax0, ay0 - 30, ax0 + 131, ay0, cg404C.orange, 2.6))
  p.push(cg404RightAngle(ax0, ay0, 131, 0, 0, -30, cg404C.red, 9))
  p.push(cg404Halo(ax0 + 68, ay0 + 16, 'direct: 2√19 ≈ 8.7178', 9.5, cg404C.amber, 'middle', '700'))
  p.push(cg404Halo(ax0 - 6, ay0 - 22, 'r₁ − r₂ = 2', 9.5, cg404C.green, 'end', '700'))
  p.push(cg404Halo(ax0 + 78, ay0 - 26, 'hyp d = 4√5', 9.5, cg404C.orange, 'middle', '700'))
  p.push(cg404Txt(659, 282, '√(d² − (r₁ − r₂)²)', 10, cg404C.ink, 'middle', '700'))
  // triangle B (transverse): legs r1 + r2 = 8 (vertical, 120 px) and tangent 4 (horizontal, 60 px); hyp d
  const bx0 = 590, by0 = 500
  p.push(cg404Line(bx0, by0, bx0 + 60, by0, cg404C.amber, 2.6))
  p.push(cg404Line(bx0, by0, bx0, by0 - 120, cg404C.green, 2.6))
  p.push(cg404Line(bx0, by0 - 120, bx0 + 60, by0, cg404C.orange, 2.6))
  p.push(cg404RightAngle(bx0, by0, 60, 0, 0, -120, cg404C.red, 9))
  p.push(cg404Halo(bx0 + 34, by0 + 16, 'transverse: 4', 9.5, cg404C.amber, 'middle', '700'))
  p.push(cg404Halo(bx0 - 6, by0 - 64, 'r₁ + r₂ = 8', 9.5, cg404C.green, 'end', '700'))
  p.push(cg404Halo(bx0 + 46, by0 - 70, 'hyp d = 4√5', 9.5, cg404C.orange, 'middle', '700'))
  p.push(cg404Txt(659, 542, '√(d² − (r₁ + r₂)²)', 10, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F5 — the intersecting pair C, C₆: the radical axis           */
/* 2x + 2y − 11 = 0 IS the common chord, ends x = (17 ± √119)/4,     */
/* length 2√(119/8) ≈ 7.7139; both centre-perpendiculars land on     */
/* the same midpoint M(4.25, 1.25) on the line of centres.           */
/* ================================================================ */
const cg404F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 420, u = 30, W = 760, H = 640
  p.push(cg404Txt(380, 20, 'THE INTERSECTING CASE: THE RADICAL AXIS IS THE COMMON CHORD', 13, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -5, 13, -6, 9)
  cg404Workhorse(p, OX, OY, u, true)
  const c6x = X44(OX, u, 5), c6y = Y44(OY, u, 2)
  p.push(cg404Circ(c6x, c6y, 4 * u, 'none', cg404C.panel2, 0.4, 0))
  p.push(cg404Circ(c6x, c6y, 4 * u, cg404C.amber))
  p.push(cg404Dot(c6x, c6y, cg404C.tealInk, 5))
  p.push(cg404Halo(c6x + 12, c6y - 8, 'C₆(5, 2), r₆ = 4', 11.5, cg404C.tealInk, 'start', '700'))
  // the radical axis / common chord line
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 9.5), X44(OX, u, 11.5), Y44(OY, u, -6), cg404C.orange, 2.4, '7 6'))
  p.push(cg404Halo(X44(OX, u, 9.4), Y44(OY, u, -4.6), 'the radical axis 2x + 2y − 11 = 0', 11, cg404C.orange, 'start', '700'))
  // chord endpoints
  const e1x = X44(OX, u, (17 + Math.sqrt(119)) / 4), e1y = Y44(OY, u, 5.5 - (17 + Math.sqrt(119)) / 4)
  const e2x = X44(OX, u, (17 - Math.sqrt(119)) / 4), e2y = Y44(OY, u, 5.5 - (17 - Math.sqrt(119)) / 4)
  p.push(cg404Line(e1x, e1y, e2x, e2y, cg404C.orange, 4.2))
  p.push(cg404Dot(e1x, e1y, cg404C.orange, 6))
  p.push(cg404Dot(e2x, e2y, cg404C.orange, 6))
  p.push(cg404Halo(e1x + 12, e1y + 18, 'x = (17 + √119)⁄4', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(e2x - 10, e2y - 12, 'x = (17 − √119)⁄4', 10.5, cg404C.orange, 'end', '700'))
  // the shared foot M(4.25, 1.25) and the two perpendiculars
  const mfx = X44(OX, u, 4.25), mfy = Y44(OY, u, 1.25)
  const c1x = X44(OX, u, 2), c1y = Y44(OY, u, -1)
  p.push(cg404Line(c1x, c1y, mfx, mfy, cg404C.green, 2.6, '5 4'))
  p.push(cg404Line(c6x, c6y, mfx, mfy, cg404C.amber, 2.6, '5 4'))
  p.push(cg404RightAngle(mfx, mfy, c1x - mfx, c1y - mfy, e1x - mfx, e1y - mfy, cg404C.red, 11))
  p.push(cg404Dot(mfx, mfy, cg404C.ink, 5.5))
  p.push(cg404Ring(mfx, mfy, cg404C.ink, 8.5))
  p.push(cg404Halo(mfx + 10, mfy + 22, 'M(4.25, 1.25)', 10.5, cg404C.ink, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 2.6), Y44(OY, u, 0.0), 'C₁M = 4.5⁄√2 ≈ 3.1820', 10.5, cg404C.green, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 5.1), Y44(OY, u, 1.9), 'MC₆ = 3⁄(2√2) ≈ 1.0607', 10.5, cg404C.amber, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 3.1), Y44(OY, u, 2.9), 'half-chord √(119⁄8) ≈ 3.8569', 10.5, cg404C.orange, 'end', '700'))
  p.push(cg404Rect(96, 596, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 618, 'chord = 2√(119⁄8) ≈ 7.7139 from either centre: 2√(25 − 10.125) = 2√(16 − 1.125)', 12, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F6 — the external-touch zoom at (7, −1) on the pair C, C₄:   */
/* the radical axis x = 7 IS the shared tangent; the two direct      */
/* tangents graze past toward D(22, −1); 3 common tangents in all.   */
/* ================================================================ */
const cg404F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 170, OY = 300, u = 42, W = 760, H = 620
  p.push(cg404Txt(380, 20, 'ZOOM AT (7, −1): THE TOUCH POINT WHERE THE AXIS BECOMES THE TANGENT', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -2, 12, -6, 4)
  const c1x = X44(OX, u, 2), c1y = Y44(OY, u, -1)
  p.push(cg404Circ(c1x, c1y, 5 * u, 'none', cg404C.panel, 0.4, 0))
  p.push(cg404Circ(c1x, c1y, 5 * u, cg404C.green))
  p.push(cg404Dot(c1x, c1y, cg404C.tealInk, 5))
  p.push(cg404Halo(c1x - 12, c1y + 24, 'C₁(2, −1), r₁ = 5', 11.5, cg404C.tealInk, 'end', '700'))
  const c4x = X44(OX, u, 10), c4y = Y44(OY, u, -1)
  p.push(cg404Circ(c4x, c4y, 3 * u, 'none', cg404C.panel2, 0.4, 0))
  p.push(cg404Circ(c4x, c4y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c4x, c4y, cg404C.tealInk, 5))
  p.push(cg404Halo(c4x + 10, c4y - 12, 'C₄(10, −1), r₄ = 3', 11.5, cg404C.tealInk, 'start', '700'))
  // the shared tangent x = 7 = the radical axis
  p.push(cg404Line(X44(OX, u, 7), Y44(OY, u, 3.4), X44(OX, u, 7), Y44(OY, u, -5.4), cg404C.orange, 3.5))
  p.push(cg404Halo(X44(OX, u, 7.2), Y44(OY, u, 3.0), 'the common tangent x = 7', 11, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 7.2), Y44(OY, u, 2.2), '(= the radical axis)', 10.5, cg404C.orange, 'start', '700'))
  // the two direct common tangents, aimed at D(22, −1)
  p.push(cg404Line(X44(OX, u, -2), Y44(OY, u, 5.2), X44(OX, u, 12), Y44(OY, u, 1.58), cg404C.amber, 2.6))
  p.push(cg404Line(X44(OX, u, 2.64), Y44(OY, u, -6), X44(OX, u, 12), Y44(OY, u, -3.58), cg404C.amber, 2.6))
  p.push(cg404Halo(X44(OX, u, -1.6), Y44(OY, u, 5.0), 'a direct tangent', 10.5, cg404C.amber, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 3.0), Y44(OY, u, -5.4), 'the other direct tangent', 10.5, cg404C.amber, 'start', '700'))
  // direct contact points
  p.push(cg404Dot(X44(OX, u, 3.25), Y44(OY, u, 3.84), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 10.75), Y44(OY, u, 1.9), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 3.25), Y44(OY, u, -5.84), cg404C.amber, 4.5))
  p.push(cg404Dot(X44(OX, u, 10.75), Y44(OY, u, -3.9), cg404C.amber, 4.5))
  // arrow toward D(22, −1)
  p.push(cg404Arrow(X44(OX, u, 11.2), Y44(OY, u, -1), X44(OX, u, 12), Y44(OY, u, -1), cg404C.orange, 2.6))
  p.push(cg404Halo(X44(OX, u, 9.4), Y44(OY, u, 0.6), 'toward D(22, −1)', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 9.4), Y44(OY, u, -0.2), 'external division 5 : 3', 10.5, cg404C.orange, 'start', '700'))
  // the touch point
  const s1x = X44(OX, u, 7), s1y = Y44(OY, u, -1)
  p.push(cg404Dot(s1x, s1y, cg404C.orange, 7))
  p.push(cg404Ring(s1x, s1y, cg404C.orange, 10.5))
  p.push(cg404Halo(s1x - 14, s1y + 30, 'touch (7, −1) — internal division 5 : 3', 11, cg404C.orange, 'end', '700'))
  p.push(cg404Rect(96, 560, 568, 44, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 580, 'd = 8 = r₁ + r₄ = 5 + 3: the circles touch externally — the radical axis x = 7 kisses BOTH circles', 12, cg404C.ink, 'middle', '700'))
  p.push(cg404Txt(380, 598, 'at one point and serves as their shared tangent: 3 common tangents in all', 11, cg404C.tealInk, 'middle'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF1 — the exercise trio x² + y² − 9 = 0, x² + y² − 12x   */
/* + 15 = 0, x² + y² − 12y + 27 = 0: axes x = 2 and y = 3 meet at    */
/* the radical centre (2, 3) with common power 4, where the          */
/* orthogonal circle x² + y² − 4x − 6y + 9 = 0 (r = 2) is erected.   */
/* ================================================================ */
const cg404QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 210, OY = 430, u = 30, W = 760, H = 620
  p.push(cg404Txt(380, 20, 'A TRIO, ITS RADICAL CENTRE (2, 3), AND THE CIRCLE THAT CUTS ALL THREE', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -5, 11, -5, 11)
  // A(0,0) r3 ; B(6,0) r=√21 ; Cc(0,6) r3
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 0), 3 * u, 'none', cg404C.panel, 0.4, 0))
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 0), 3 * u, cg404C.green))
  p.push(cg404Dot(X44(OX, u, 0), Y44(OY, u, 0), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 0) - 12, Y44(OY, u, 0) + 24, 'A: x² + y² − 9 = 0', 10.5, cg404C.tealInk, 'end', '700'))
  p.push(cg404Circ(X44(OX, u, 6), Y44(OY, u, 0), Math.sqrt(21) * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(X44(OX, u, 6), Y44(OY, u, 0), Math.sqrt(21) * u, cg404C.amber))
  p.push(cg404Dot(X44(OX, u, 6), Y44(OY, u, 0), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 6) + 10, Y44(OY, u, 0) + 22, 'B: x² + y² − 12x + 15 = 0', 10.5, cg404C.tealInk, 'start', '700'))
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 6), 3 * u, 'none', cg404C.faint, 0.25, 0))
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 6), 3 * u, cg404C.sec))
  p.push(cg404Dot(X44(OX, u, 0), Y44(OY, u, 6), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 0) - 12, Y44(OY, u, 6) - 10, 'C: x² + y² − 12y + 27 = 0', 10.5, cg404C.tealInk, 'end', '700'))
  // the two radical axes x = 2 and y = 3
  p.push(cg404Line(X44(OX, u, 2), Y44(OY, u, -4.2), X44(OX, u, 2), Y44(OY, u, 10.6), cg404C.orange, 3))
  p.push(cg404Line(X44(OX, u, -4.2), Y44(OY, u, 3), X44(OX, u, 11), Y44(OY, u, 3), cg404C.orange, 3))
  p.push(cg404Halo(X44(OX, u, 2.3), Y44(OY, u, 10.2), 'A vs B: x = 2', 10.5, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 10.6), Y44(OY, u, 3.4), 'A vs C: y = 3', 10.5, cg404C.orange, 'start', '700'))
  // the orthogonal circle at (2,3), r = 2
  const rx = X44(OX, u, 2), ry = Y44(OY, u, 3)
  p.push(cg404Circ(rx, ry, 2 * u, 'none', cg404C.panel2, 0.5, 0))
  p.push(cg404Circ(rx, ry, 2 * u, cg404C.red))
  p.push(cg404Dot(rx, ry, cg404C.ink, 6))
  p.push(cg404Ring(rx, ry, cg404C.ink, 9.5))
  p.push(cg404Halo(rx + 14, ry - 12, 'the radical centre (2, 3)', 10.5, cg404C.ink, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 6.4), Y44(OY, u, 8.2), 'the orthogonal circle', 10.5, cg404C.red, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 6.4), Y44(OY, u, 7.4), 'x² + y² − 4x − 6y + 9 = 0', 10.5, cg404C.red, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 6.4), Y44(OY, u, 9.0), 'power 4 to all three — radius 2', 10.5, cg404C.ink, 'start', '700'))
  p.push(cg404Rect(96, 576, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 598, 'pairwise orthogonality: 0 = −9 + 9, 24 = 15 + 9, 36 = 27 + 9 — every check via 2g₁g₂ + 2f₁f₂ = c₁ + c₂', 11.5, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF2 — the equal-radii intersecting pair x² + y² = 25     */
/* and x² + y² − 8x − 6y = 0: common chord on 8x + 6y − 25 = 0,      */
/* length 5√3 ≈ 8.6603, feet coinciding at the centres' midpoint.    */
/* ================================================================ */
const cg404QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 250, OY = 380, u = 32, W = 760, H = 560
  p.push(cg404Txt(380, 20, 'EQUAL RADII: THE COMMON CHORD BISECTS THE LINE OF CENTRES', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -6, 10, -4, 10)
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 0), 5 * u, 'none', cg404C.panel, 0.35, 0))
  p.push(cg404Circ(X44(OX, u, 0), Y44(OY, u, 0), 5 * u, cg404C.green))
  p.push(cg404Dot(X44(OX, u, 0), Y44(OY, u, 0), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 0) - 12, Y44(OY, u, 0) + 24, '(0, 0), r = 5', 11, cg404C.tealInk, 'end', '700'))
  p.push(cg404Circ(X44(OX, u, 4), Y44(OY, u, 3), 5 * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(X44(OX, u, 4), Y44(OY, u, 3), 5 * u, cg404C.amber))
  p.push(cg404Dot(X44(OX, u, 4), Y44(OY, u, 3), cg404C.tealInk, 5))
  p.push(cg404Halo(X44(OX, u, 4) + 12, Y44(OY, u, 3) - 10, '(4, 3), r = 5', 11, cg404C.tealInk, 'start', '700'))
  // the radical axis / common chord
  p.push(cg404Line(X44(OX, u, -4.4), Y44(OY, u, 10), X44(OX, u, 6.2), Y44(OY, u, -4), cg404C.orange, 2.4, '7 6'))
  p.push(cg404Halo(X44(OX, u, 6.0), Y44(OY, u, -3.4), 'the radical axis 8x + 6y − 25 = 0', 10.5, cg404C.orange, 'start', '700'))
  const e1x = X44(OX, u, 2 + 3 * Math.sqrt(3) / 2), e1y = Y44(OY, u, 1.5 - 2 * Math.sqrt(3))
  const e2x = X44(OX, u, 2 - 3 * Math.sqrt(3) / 2), e2y = Y44(OY, u, 1.5 + 2 * Math.sqrt(3))
  p.push(cg404Line(e1x, e1y, e2x, e2y, cg404C.orange, 4.2))
  p.push(cg404Dot(e1x, e1y, cg404C.orange, 6))
  p.push(cg404Dot(e2x, e2y, cg404C.orange, 6))
  p.push(cg404Halo(e1x + 12, e1y + 14, 'P₁', 11, cg404C.orange, 'start', '700'))
  p.push(cg404Halo(e2x - 12, e2y - 8, 'P₂', 11, cg404C.orange, 'end', '700'))
  // the shared foot (2, 1.5): perpendiculars from both centres coincide there
  const mfx = X44(OX, u, 2), mfy = Y44(OY, u, 1.5)
  p.push(cg404Line(X44(OX, u, 0), Y44(OY, u, 0), mfx, mfy, cg404C.green, 2.6, '5 4'))
  p.push(cg404Line(X44(OX, u, 4), Y44(OY, u, 3), mfx, mfy, cg404C.amber, 2.6, '5 4'))
  p.push(cg404RightAngle(mfx, mfy, e1x - mfx, e1y - mfy, X44(OX, u, 4) - mfx, Y44(OY, u, 3) - mfy, cg404C.red, 11))
  p.push(cg404Dot(mfx, mfy, cg404C.ink, 5.5))
  p.push(cg404Ring(mfx, mfy, cg404C.ink, 8.5))
  p.push(cg404Halo(mfx - 12, mfy + 24, 'midpoint (2, 1.5)', 10.5, cg404C.ink, 'end', '700'))
  p.push(cg404Halo(X44(OX, u, 0.7), Y44(OY, u, 1.0), 'CM = 2.5 both ways', 10.5, cg404C.green, 'start', '700'))
  p.push(cg404Rect(96, 500, 568, 44, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 520, 'chord P₁P₂ = 5√3 ≈ 8.6603 = 2√(25 − 6.25), with CM = 2.5 = 25⁄10 from either centre', 12, cg404C.ink, 'middle', '700'))
  p.push(cg404Txt(380, 538, 'equal radii plant the chord’s midpoint at the centres’ midpoint (2, 1.5) — the isosceles read', 11, cg404C.tealInk, 'middle'))
  return cg404Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF3 — the smallest circle cutting C and C₂ orthogonally: */
/* its centre rides the radical axis x + 2y − 12 = 0; the foot of    */
/* the perpendicular from (2, −1), (22/5, 19/5) = (4.4, 3.8),        */
/* minimises the power; r² = 19/5, r ≈ 1.9494.                       */
/* ================================================================ */
const cg404QF3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 400, u = 26, W = 760, H = 640
  p.push(cg404Txt(380, 20, 'THE SMALLEST ORTHOGONAL CIRCLE LIVES AT THE FOOT OF THE PERPENDICULAR', 12.5, cg404C.ink, 'middle', '700'))
  cg404Axes(p, OX, OY, u, W, H, -4, 12, -7, 11)
  cg404Workhorse(p, OX, OY, u, true)
  const c2x = X44(OX, u, 6), c2y = Y44(OY, u, 7)
  p.push(cg404Circ(c2x, c2y, 3 * u, 'none', cg404C.panel2, 0.35, 0))
  p.push(cg404Circ(c2x, c2y, 3 * u, cg404C.amber))
  p.push(cg404Dot(c2x, c2y, cg404C.tealInk, 5))
  p.push(cg404Halo(c2x + 12, c2y - 4, 'C₂(6, 7), r₂ = 3', 11, cg404C.tealInk, 'start', '700'))
  // the radical axis
  p.push(cg404Line(X44(OX, u, -4), Y44(OY, u, 8), X44(OX, u, 13), Y44(OY, u, -0.5), cg404C.orange, 3))
  p.push(cg404Halo(X44(OX, u, 10.6), Y44(OY, u, -1.8), 'the radical axis x + 2y − 12 = 0', 11, cg404C.orange, 'start', '700'))
  // foot of the perpendicular from C1
  const mfx = X44(OX, u, 4.4), mfy = Y44(OY, u, 3.8)
  const c1x = X44(OX, u, 2), c1y = Y44(OY, u, -1)
  p.push(cg404Line(c1x, c1y, mfx, mfy, cg404C.green, 2.6, '5 4'))
  p.push(cg404RightAngle(mfx, mfy, c1x - mfx, c1y - mfy, u, -u, cg404C.red, 11))
  p.push(cg404Dot(mfx, mfy, cg404C.ink, 5.5))
  p.push(cg404Ring(mfx, mfy, cg404C.ink, 8.5))
  p.push(cg404Halo(mfx + 12, mfy + 22, 'centre (22⁄5, 19⁄5) = (4.4, 3.8)', 10.5, cg404C.ink, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 2.9), Y44(OY, u, 1.2), 'the perpendicular from (2, −1)', 10.5, cg404C.green, 'start', '700'))
  // the smallest orthogonal circle
  p.push(cg404Circ(mfx, mfy, Math.sqrt(19 / 5) * u, 'none', cg404C.panel2, 0.5, 0))
  p.push(cg404Circ(mfx, mfy, Math.sqrt(19 / 5) * u, cg404C.red))
  p.push(cg404Halo(X44(OX, u, 8.0), Y44(OY, u, 5.6), 'the smallest orthogonal circle', 10.5, cg404C.red, 'start', '700'))
  p.push(cg404Halo(X44(OX, u, 8.0), Y44(OY, u, 4.8), 'r² = 19⁄5 ≈ 3.8, r ≈ 1.9494', 10.5, cg404C.red, 'start', '700'))
  p.push(cg404Rect(96, 596, 568, 34, cg404C.panel, 0.8, cg404C.amber, 1.8))
  p.push(cg404Txt(380, 618, 'orthogonal to C₂ too: d² = 1.6² + 3.2² = 12.8 = 9 + 3.8 = r₂² + r² — and the centre rides the axis', 12, cg404C.ink, 'middle', '700'))
  return cg404Svg(W, H, title, desc, p)
}

/* SEAT 4.4 STAGE B — cg404 body: the Lesson object (RUN 158 whole-chapter
 * finish). References the builders of part-cg404-helpers.ts by name; the
 * orchestrator stitches helpers + body into ch-04.ts. Every number quoted is
 * engine-pinned by scripts/pin_check_cg4.py (170/170 GREEN) or re-verified
 * against the same arithmetic at authoring time. KaTeX only inside
 * dollar-delimited spans; Unicode superscripts in all plain-text fields; no
 * caret and no raw dollar outside KaTeX spans; no dollar or caret characters
 * inside SVG strings. */

/* SEAT 4.5 STAGE A — cg405 helpers + figure builders (RUN 158 whole-chapter
 * finish; helpers first, body second, per the staging law). Pure SVG code —
 * the body file part-cg405-body.ts carries the Lesson object and references
 * these builders by name; the orchestrator stitches the pair into ch-04.ts.
 *
 * Palette cg405C follows the vivid figure-palette table of
 * docs/project/BOOK_FORMAT.md (warm-academic hues only — no blue, no indigo),
 * matching the cg403/cg404 precedent. Every builder: viewBox, role="img",
 * aria-label + embedded <title>/<desc>, Unicode superscripts only (NO caret
 * anywhere, NO raw $ inside SVG), minus U+2212 in SVG text, badges r = 11
 * with dark digits on light discs. Every drawn value is pinned by
 * scripts/pin_check_cg4.py (170/170) or recomputed in an inline comment. */

const cg405C = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // bright lime — values, second-level labels
  sec: '#0d9488', // vivid teal — captions, light strokes, structure
  tealInk: '#0f766e', // teal ink — panel headings, centre dots
  green: '#16a34a', // vivid green — structure strokes, circle C
  amber: '#d97706', // bright amber — connectors, ticks, family members
  orange: '#ea580c', // vivid orange — accent, radical axes, key values
  red: '#dc2626', // vivid red — right-angle marks, orthogonal circle
  panel: '#fef3c7', // amber-100 tinted panel
  panel2: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // amber-300 separators
  faint: '#5eead4', // teal-300 faint fills
  white: '#ffffff',
}
const cg405Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg405Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg405C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg405Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg405Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg405C.ink, anchor = 'middle', weight = '700',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg405Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg405C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg405Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg405C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg405Dot = (x: number, y: number, color = cg405C.ink, r = 4.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg405Ring = (x: number, y: number, color: string, r = 7.5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="none" stroke="${color}" stroke-width="2.2"/>`

const cg405Circ = (
  cx: number, cy: number, r: number,
  stroke: string, fill = 'none', fillOp = 0, w = 3,
): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"/>`

const cg405Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '', rx = 6,
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg405Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg405Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg405C.orange, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg405Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg405Head(x2, y2, ux, uy, color)
}

/* right-angle mark at corner (cx,cy) between directions (ax,ay) and (bx,by) */
const cg405RightAngle = (
  cx: number, cy: number, ax: number, ay: number, bx: number, by: number,
  color = cg405C.red, s = 13,
): string => {
  const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1
  const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb
  const x1 = cx + s * ux, y1 = cy + s * uy
  const x2 = cx + s * (ux + vx), y2 = cy + s * (uy + vy)
  const x3 = cx + s * vx, y3 = cy + s * vy
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)}" fill="none" stroke="${color}" stroke-width="2"/>`
}

/* equality tick across a segment at (x,y) — drawn PERPENDICULAR to (dx,dy) */
const cg405Tick = (x: number, y: number, dx: number, dy: number, color = cg405C.ink): string => {
  const L = Math.hypot(dx, dy) || 1
  const px = -dy / L, py = dx / L
  return cg405Line(x - 5.5 * px, y - 5.5 * py, x + 5.5 * px, y + 5.5 * py, color, 2.6)
}

const cg405Badge = (x: number, y: number, label: string, color = cg405C.orange): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg405C.white}" stroke="${color}" stroke-width="2"/>` +
  cg405Txt(x, y + 4, label, 10.5, cg405C.ink, 'middle', '700')

const cg405Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const X45 = (OX: number, u: number, x: number): number => OX + x * u
const Y45 = (OY: number, u: number, y: number): number => OY - y * u

/* axes with unit ticks + arrowheads; ranges clipped to the canvas */
const cg405Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg405Line(40, OY, W - 40, OY, cg405C.sec, 2.4))
  p.push(cg405Head(W - 36, OY, 1, 0, cg405C.sec))
  p.push(cg405Line(OX, H - 40, OX, 40, cg405C.sec, 2.4))
  p.push(cg405Head(OX, 36, 0, -1, cg405C.sec))
  p.push(cg405Txt(W - 34, OY + 5, 'X', 12.5, cg405C.tealInk, 'start', '700'))
  p.push(cg405Txt(46, OY + 20, 'X′', 12.5, cg405C.tealInk, 'start', '700'))
  p.push(cg405Txt(OX + 10, 44, 'Y', 12.5, cg405C.tealInk, 'start', '700'))
  p.push(cg405Txt(OX + 10, H - 36, 'Y′', 12.5, cg405C.tealInk, 'start', '700'))
  p.push(cg405Dot(OX, OY, cg405C.tealInk, 4))
  p.push(cg405Txt(OX - 10, OY + 18, 'O', 12.5, cg405C.tealInk, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 56 || X > W - 48) continue
    p.push(cg405Line(X, OY - 5, X, OY + 5, cg405C.amber, 1.5))
    p.push(cg405Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg405C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 48) continue
    p.push(cg405Line(OX - 5, Y, OX + 5, Y, cg405C.amber, 1.5))
    p.push(cg405Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg405C.sec, 'end'))
  }
}

/* the workhorse circle C: centre (2,−1), r = 5 (pinned census g=−2, f=1, c=−20) */
const cg405Workhorse = (p: string[], OX: number, OY: number, u: number, fill = true): void => {
  const cx = X45(OX, u, 2), cy = Y45(OY, u, -1)
  if (fill) {
    p.push(cg405Circ(cx, cy, 5 * u, 'none', cg405C.panel, 0.45, 0))
  }
  p.push(cg405Circ(cx, cy, 5 * u, cg405C.green))
  p.push(cg405Dot(cx, cy, cg405C.tealInk, 5))
  p.push(cg405Halo(cx - 10, cy + 22, 'C(2, −1), r = 5', 11.5, cg405C.tealInk, 'end', '700'))
}

/* ================================================================ */
/* BODY F1 — the orthogonal pair x²+y²=25 and x²+y²−10x−10y+25=0:    */
/* d² = 50 = 25 + 25; intersections (0,5) and (5,0); right-angle    */
/* marks where the radii cross. Census: 2g₁g₂+2f₁f₂ = 0 = c₁+c₂.    */
/* ================================================================ */
const cg405F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 240, OY = 420, u = 30, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'ORTHOGONAL CIRCLES: THE TANGENTS MEET AT 90° AT BOTH CROSSINGS', 13, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -5, 11, -6, 10)
  // circle 1: x²+y²=25, centre (0,0), r=5
  const c1x = X45(OX, u, 0), c1y = Y45(OY, u, 0)
  p.push(cg405Circ(c1x, c1y, 5 * u, 'none', cg405C.panel, 0.4, 0))
  p.push(cg405Circ(c1x, c1y, 5 * u, cg405C.green))
  p.push(cg405Dot(c1x, c1y, cg405C.tealInk, 5))
  p.push(cg405Halo(c1x + 14, c1y + 24, 'x² + y² = 25, centre (0, 0), r = 5', 11, cg405C.tealInk, 'start', '700'))
  // circle 2: x²+y²−10x−10y+25=0, centre (5,5), r=5
  const c2x = X45(OX, u, 5), c2y = Y45(OY, u, 5)
  p.push(cg405Circ(c2x, c2y, 5 * u, 'none', cg405C.panel2, 0.35, 0))
  p.push(cg405Circ(c2x, c2y, 5 * u, cg405C.amber))
  p.push(cg405Dot(c2x, c2y, cg405C.tealInk, 5))
  p.push(cg405Halo(c2x + 12, c2y - 6, 'x² + y² − 10x − 10y + 25 = 0', 11, cg405C.amber, 'start', '700'))
  p.push(cg405Halo(c2x + 12, c2y + 10, 'centre (5, 5), r = 5', 11, cg405C.amber, 'start', '700'))
  // intersections (0,5) and (5,0), ringed, with right-angle marks
  const i1x = X45(OX, u, 0), i1y = Y45(OY, u, 5)
  const i2x = X45(OX, u, 5), i2y = Y45(OY, u, 0)
  p.push(cg405Dot(i1x, i1y, cg405C.ink, 5.5))
  p.push(cg405Ring(i1x, i1y, cg405C.ink, 9))
  p.push(cg405Halo(i1x - 12, i1y - 8, '(0, 5)', 11, cg405C.ink, 'end', '700'))
  p.push(cg405Dot(i2x, i2y, cg405C.ink, 5.5))
  p.push(cg405Ring(i2x, i2y, cg405C.ink, 9))
  p.push(cg405Halo(i2x + 8, i2y + 24, '(5, 0)', 11, cg405C.ink, 'start', '700'))
  // right-angle mark at (0,5): radius directions from both centres
  p.push(cg405RightAngle(i1x, i1y, c1x - i1x, c1y - i1y, c2x - i1x, c2y - i1y, cg405C.red, 12))
  p.push(cg405RightAngle(i2x, i2y, c1x - i2x, c1y - i2y, c2x - i2x, c2y - i2y, cg405C.red, 12))
  // line of centres, dashed
  p.push(cg405Line(c1x, c1y, c2x, c2y, cg405C.sec, 2, '6 5'))
  p.push(cg405Halo(X45(OX, u, 2.0), Y45(OY, u, 3.4), 'line of centres, d² = 50', 10.5, cg405C.sec, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 588, 568, 38, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 606, 'the census: 2g₁g₂ + 2f₁f₂ = 0 + 0 = 0 and c₁ + c₂ = 0 + 25 + 0 = ... the pair check d² = 25 + 25', 11.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(380, 620, 'W1: d² = 50 = 25 + 25 — neither radius hoards the distance; the tangents cross at right angles', 11, cg405C.tealInk, 'middle'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F2 — the orthogonal family through the origin: c = 0 and    */
/* g + f = −2.5; members x²+y²−5y=0 (0,2.5) r2.5, x²+y²−5x=0        */
/* (2.5,0) r2.5, x²+y²+5x+5y=0 (−2.5,−2.5) r3.5355 — all through    */
/* (0,0), each orthogonal to the base circle.                       */
/* ================================================================ */
const cg405F2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 260, OY = 430, u = 30, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THE ORTHOGONAL FAMILY THROUGH THE ORIGIN — ONE CONDITION, INFINITELY MANY MEMBERS', 13, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -6, 10, -6, 10)
  // base circle (5,5) r=5
  const bx = X45(OX, u, 5), by = Y45(OY, u, 5)
  p.push(cg405Circ(bx, by, 5 * u, 'none', cg405C.panel2, 0.3, 0))
  p.push(cg405Circ(bx, by, 5 * u, cg405C.amber))
  p.push(cg405Dot(bx, by, cg405C.tealInk, 5))
  p.push(cg405Halo(bx + 12, by - 8, 'the base circle (5, 5), r = 5', 11, cg405C.amber, 'start', '700'))
  // member A: x²+y²−5y=0, centre (0,2.5) r=2.5 — through (0,0) and (0,5)
  const ax = X45(OX, u, 0), ay = Y45(OY, u, 2.5)
  p.push(cg405Circ(ax, ay, 2.5 * u, cg405C.green))
  p.push(cg405Dot(ax, ay, cg405C.green, 4))
  p.push(cg405Halo(ax + 14, ay - 4, 'x² + y² − 5y = 0 — (0, 2.5), r = 2.5', 10.5, cg405C.green, 'start', '700'))
  // member B: x²+y²−5x=0, centre (2.5,0) r=2.5 — through (0,0) and (5,0)
  const bx2 = X45(OX, u, 2.5), by2 = Y45(OY, u, 0)
  p.push(cg405Circ(bx2, by2, 2.5 * u, cg405C.orange))
  p.push(cg405Dot(bx2, by2, cg405C.orange, 4))
  p.push(cg405Halo(bx2 + 8, by2 + 24, 'x² + y² − 5x = 0 — (2.5, 0), r = 2.5', 10.5, cg405C.orange, 'start', '700'))
  // member C: x²+y²+5x+5y=0, centre (−2.5,−2.5) r=3.5355 — through (0,0), (−5,0), (0,−5)
  const cx2 = X45(OX, u, -2.5), cy2 = Y45(OY, u, -2.5)
  p.push(cg405Circ(cx2, cy2, 3.5355 * u, cg405C.sec))
  p.push(cg405Dot(cx2, cy2, cg405C.sec, 4))
  p.push(cg405Halo(cx2 - 6, cy2 + 18, 'x² + y² + 5x + 5y = 0 — (−2.5, −2.5), r = 3.5355', 10.5, cg405C.sec, 'end', '700'))
  // the shared point (0,0)
  p.push(cg405Dot(OX, OY, cg405C.ink, 5.5))
  p.push(cg405Ring(OX, OY, cg405C.ink, 9))
  p.push(cg405Halo(OX + 14, OY - 10, 'the family point (0, 0)', 10.5, cg405C.ink, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 588, 568, 38, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 606, 'every member: c = 0 (through the origin) and g + f = −2.5 — the orthogonality census holds member by member', 11.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(380, 620, 'W2: member x² + y² − 5y = 0 passes (0, 0) and (0, 5) — both crossings of the base pair', 11, cg405C.tealInk, 'middle'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F3 — the canonical coaxal family x²+y²+2λx+9=0: members for */
/* λ = ±5 (r 4), ±4 (r √7 ≈ 2.6458), point circles at λ = ±3 (the  */
/* limiting points (±3, 0)); λ = ±2 imaginary (honest gap); the     */
/* common radical axis x = 0 dashed.                                */
/* ================================================================ */
const cg405F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 300, u = 34, W = 760, H = 600
  p.push(cg405Txt(380, 20, 'THE CANONICAL COAXAL FAMILY x² + y² + 2λx + 9 = 0 — CENTRES COLLINEAR, ONE RADICAL AXIS', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -7, 7, -4, 4)
  // members: (λ, centre x, radius) — r = √(λ²−9)
  const members: Array<[number, number, number, string]> = [
    [-5, 5, 4, cg405C.green],
    [-4, 4, Math.sqrt(7), cg405C.amber],
    [5, -5, 4, cg405C.green],
    [4, -4, Math.sqrt(7), cg405C.amber],
  ]
  for (const [, mx, mr, mc] of members) {
    const cx = X45(OX, u, mx), cy = Y45(OY, u, 0)
    p.push(cg405Circ(cx, cy, mr * u, mc))
    p.push(cg405Dot(cx, cy, cg405C.tealInk, 4))
  }
  p.push(cg405Halo(X45(OX, u, 5), Y45(OY, u, 4.4), 'λ = −5: centre (5, 0), r = 4', 10.5, cg405C.green, 'middle', '700'))
  p.push(cg405Halo(X45(OX, u, 4), Y45(OY, u, -2.9), 'λ = −4: r = √7 ≈ 2.6458', 10.5, cg405C.amber, 'middle', '700'))
  p.push(cg405Halo(X45(OX, u, -5), Y45(OY, u, 4.4), 'λ = 5: centre (−5, 0), r = 4', 10.5, cg405C.green, 'middle', '700'))
  p.push(cg405Halo(X45(OX, u, -4), Y45(OY, u, -2.9), 'λ = 4: r = √7 ≈ 2.6458', 10.5, cg405C.amber, 'middle', '700'))
  // the limiting points (±3, 0) — zero-radius members at λ = ±3
  for (const lx of [3, -3]) {
    const px = X45(OX, u, lx), py = Y45(OY, u, 0)
    p.push(cg405Dot(px, py, cg405C.red, 5.5))
    p.push(cg405Ring(px, py, cg405C.red, 9.5))
  }
  p.push(cg405Halo(X45(OX, u, 3), Y45(OY, u, 1.1), 'limiting point (3, 0), λ = −3', 10.5, cg405C.red, 'start', '700'))
  p.push(cg405Halo(X45(OX, u, -3), Y45(OY, u, 1.1), 'limiting point (−3, 0), λ = 3', 10.5, cg405C.red, 'end', '700'))
  // the common radical axis x = 0
  p.push(cg405Line(OX, Y45(OY, u, 4), OX, Y45(OY, u, -4), cg405C.orange, 3))
  p.push(cg405Halo(OX + 8, Y45(OY, u, 3.6), 'the common radical axis x = 0', 10.5, cg405C.orange, 'start', '700'))
  // the honest imaginary gap note at λ = ±2
  p.push(cg405Halo(OX, Y45(OY, u, -3.4), 'λ = ±2: r² = −5 — imaginary members, no real circle (honest gap)', 10.5, cg405C.sec, 'middle', '700'))
  // base panel
  p.push(cg405Rect(96, 548, 568, 38, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 566, 'every member shares the radical axis x = 0 against every other — W3: centres (−λ, 0) collinear on the X-axis', 11.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(380, 580, 'the family shrinks to the two point circles (±3, 0) at λ = ±3 — the LIMITING POINTS of the system', 11, cg405C.tealInk, 'middle'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F4 — the two coaxal types (E1): LEFT the c = +16 family     */
/* with real limiting points (±4, 0); RIGHT the c = −16 cousin with */
/* radii √(λ²+16) that never vanish — no real limiting points.      */
/* ================================================================ */
const cg405F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 560
  p.push(cg405Txt(380, 20, 'THE TWO COAXAL TYPES: REAL LIMITING POINTS VERSUS IMAGINARY ONES', 13, cg405C.ink, 'middle', '700'))
  // LEFT panel: c = +16, origin at (190, 280), u = 15
  const L = 20, LW = 352
  p.push(cg405Rect(L, 44, LW, 460, cg405C.panel, 0.5, cg405C.amber, 1.6))
  p.push(cg405Txt(L + LW / 2, 66, 'c = +16 — REAL limiting points', 12, cg405C.tealInk, 'middle', '700'))
  const OXL = 190, OYL = 280, uL = 15
  p.push(cg405Line(L + 14, OYL, L + LW - 14, OYL, cg405C.sec, 1.8))
  // members λ = ±6 (r √20 ≈ 4.4721), ±5 (r 3); point circles at λ = ±4
  for (const [mx, mr] of [[6, Math.sqrt(20)], [5, 3], [-5, 3], [-6, Math.sqrt(20)]] as Array<[number, number]>) {
    p.push(cg405Circ(OXL + mx * uL, OYL, mr * uL, cg405C.green, 'none', 0, 2.2))
  }
  p.push(cg405Halo(OXL + 6 * uL, OYL - Math.sqrt(20) * uL - 8, 'λ = −6: r = √20 ≈ 4.4721', 10, cg405C.green, 'middle', '700'))
  p.push(cg405Halo(OXL - 5 * uL, OYL + 3 * uL + 16, 'λ = 5: r = 3', 10, cg405C.green, 'middle', '700'))
  for (const lx of [4, -4]) {
    const px = OXL + lx * uL
    p.push(cg405Dot(px, OYL, cg405C.red, 5))
    p.push(cg405Ring(px, OYL, cg405C.red, 9))
  }
  p.push(cg405Halo(OXL + 4 * uL, OYL + 24, '(4, 0)', 10.5, cg405C.red, 'middle', '700'))
  p.push(cg405Halo(OXL - 4 * uL, OYL + 24, '(−4, 0)', 10.5, cg405C.red, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 478, 'λ = ±4 shrinks the member to a POINT', 10.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 494, 'the zero-radius members (±4, 0) are the limiting points', 10.5, cg405C.tealInk, 'middle', '700'))
  // RIGHT panel: c = −16, origin at (560, 280), u = 15
  const R = 388, RW = 352
  p.push(cg405Rect(R, 44, RW, 460, cg405C.panel2, 0.5, cg405C.orange, 1.6))
  p.push(cg405Txt(R + RW / 2, 66, 'c = −16 — NO real limiting points', 12, cg405C.tealInk, 'middle', '700'))
  const OXR = 560, OYR = 280, uR = 15
  p.push(cg405Line(R + 14, OYR, R + RW - 14, OYR, cg405C.sec, 1.8))
  // members λ = 0, ±2 (r √20), ±4 (r √32) — radii never vanish
  for (const [mx, mr] of [[0, 4], [2, Math.sqrt(20)], [-2, Math.sqrt(20)], [4, Math.sqrt(32)], [-4, Math.sqrt(32)]] as Array<[number, number]>) {
    p.push(cg405Circ(OXR - mx * uR, OYR, mr * uR, cg405C.amber, 'none', 0, 2.2))
  }
  p.push(cg405Halo(OXR, OYR - 4 * uR - 8, 'λ = 0: centre (0, 0), r = 4', 10, cg405C.amber, 'middle', '700'))
  p.push(cg405Halo(OXR - 4 * uR, OYR + Math.sqrt(32) * uR + 14, 'λ = ±4: r = √32 ≈ 5.6569', 10, cg405C.amber, 'middle', '700'))
  p.push(cg405Txt(R + RW / 2, 478, 'every radius is √(λ² + 16) ≥ 4 — never zero', 10.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(R + RW / 2, 494, 'the limiting points exist only as IMAGINARY points', 10.5, cg405C.orange, 'middle', '700'))
  // base panel
  p.push(cg405Rect(96, 514, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 532, 'E1: the sign of c decides the type — c = +16 shrinks to real points (±4, 0); c = −16 never does (MathWorld register)', 11.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F5 — membership by the ratio read (W4, schematic panel: the */
/* pinned member x²+y²−8x−6y+28=0 has r² = −3 — an algebraic member,*/
/* honestly imaginary) + the inverse-point construction (E6) on the */
/* real member x²+y²+10x+16=0: inverse of (4,0) is (−4,0).          */
/* ================================================================ */
const cg405F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const W = 760, H = 600
  p.push(cg405Txt(380, 20, 'MEMBERSHIP BY THE RATIO READ — AND THE INVERSE-POINT CONSTRUCTION', 13, cg405C.ink, 'middle', '700'))
  // LEFT panel: the coefficient table (schematic — no coordinate frame)
  const L = 24, LW = 330
  p.push(cg405Rect(L, 44, LW, 380, cg405C.panel, 0.5, cg405C.amber, 1.6))
  p.push(cg405Txt(L + LW / 2, 68, 'the ratio read (M − C)/(C₂ − C) = 1/2', 11.5, cg405C.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['', 'C', 'C₂'],
    ['x coefficient', '−4', '−12'],
    ['y coefficient', '2', '−14'],
    ['constant', '−20', '84'],
    ['member at λ = 1/2', '−8', '−6'],
    ['constant at λ = 1/2', '+28', ''],
  ]
  let ry = 96
  for (const [a, b, c] of rows) {
    const head = a === '' && b === 'C'
    p.push(cg405Txt(L + 16, ry, a, 10.5, head ? cg405C.tealInk : cg405C.ink, 'start', head ? '700' : '600'))
    if (b) p.push(cg405Txt(L + 210, ry, b, 10.5, head ? cg405C.tealInk : cg405C.ink, 'middle', '700'))
    if (c) p.push(cg405Txt(L + 290, ry, c, 10.5, head ? cg405C.tealInk : cg405C.ink, 'middle', '700'))
    ry += head ? 30 : 52
  }
  p.push(cg405Line(L + 16, 132, L + LW - 16, 132, cg405C.sep, 1.6))
  p.push(cg405Txt(L + LW / 2, 402, 'the member row: x² + y² − 8x − 6y + 28 = 0', 10.5, cg405C.orange, 'middle', '700'))
  // honest note under the table
  p.push(cg405Rect(L, 436, LW, 108, cg405C.panel2, 0.6, cg405C.orange, 1.6))
  p.push(cg405Txt(L + LW / 2, 462, 'the honest note: r² = g² + f² − c', 10.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 480, '= 16 + 9 − 28 = −3 < 0', 10.5, cg405C.ink, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 502, 'this member is ALGEBRAIC — an imaginary', 10.5, cg405C.orange, 'middle', '700'))
  p.push(cg405Txt(L + LW / 2, 520, 'circle; membership is affine, not visual', 10.5, cg405C.orange, 'middle', '700'))
  // RIGHT panel: E6 inverse points on x²+y²+10x+16=0 (centre (−5,0), r=3)
  const OXR = 590, OYR = 300, uR = 22
  p.push(cg405Line(400, OYR, 740, OYR, cg405C.sec, 1.8))
  p.push(cg405Line(OXR, 120, OXR, 480, cg405C.sec, 1.8))
  const mcx = X45(OXR, uR, -5), mcy = Y45(OYR, uR, 0)
  p.push(cg405Circ(mcx, mcy, 3 * uR, cg405C.green, 'none', 0.35, 2.6))
  p.push(cg405Dot(mcx, mcy, cg405C.tealInk, 4.5))
  p.push(cg405Halo(mcx, mcy - 3 * uR - 12, 'x² + y² + 10x + 16 = 0', 10.5, cg405C.green, 'middle', '700'))
  p.push(cg405Halo(mcx, mcy - 3 * uR + 6, 'centre (−5, 0), r = 3', 10.5, cg405C.green, 'middle', '700'))
  // the external point (4,0): OP = 9
  const p4 = X45(OXR, uR, 4)
  p.push(cg405Dot(p4, OYR, cg405C.orange, 5.5))
  p.push(cg405Ring(p4, OYR, cg405C.orange, 9.5))
  p.push(cg405Halo(p4 + 6, OYR - 14, '(4, 0) — OP = 9', 10.5, cg405C.orange, 'start', '700'))
  // the inverse point (−4,0): OP′ = 1
  const pInv = X45(OXR, uR, -4)
  p.push(cg405Dot(pInv, OYR, cg405C.red, 5.5))
  p.push(cg405Ring(pInv, OYR, cg405C.red, 9.5))
  p.push(cg405Halo(pInv + 4, OYR + 22, '(−4, 0) — OP′ = 1', 10.5, cg405C.red, 'start', '700'))
  // the ray and the product census
  p.push(cg405Line(mcx, mcy, p4, OYR, cg405C.sec, 1.8, '5 4'))
  p.push(cg405Halo(OXR + 30, OYR + 44, 'OP · OP′ = 9 · 1 = 9 = r²', 10.5, cg405C.ink, 'start', '700'))
  p.push(cg405Halo(OXR + 30, OYR + 62, 'the limiting points (±4, 0) pair by inversion', 10.5, cg405C.ink, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 556, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 574, 'W4: the ratio 1/2 constant on every coefficient certifies membership — E6: inversion swaps the two limiting points', 11.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* BODY F6 — the smallest circle cutting C and C₇ orthogonally (E3): */
/* centre rides x + 2y = 14.5; foot of the perpendicular from       */
/* (2,−1) lands at (4.9, 4.8); ρ² = 341/20 ≈ 17.05, ρ ≈ 4.1294.     */
/* ================================================================ */
const cg405F6 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 420, u = 24, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THE SMALLEST ORTHOGONAL CIRCLE — THE FOOT OF THE PERPENDICULAR MINIMISES THE POWER', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -3, 14, -6, 9)
  // the workhorse C
  cg405Workhorse(p, OX, OY, u)
  // C₇: centre (3,1), r=1
  const c7x = X45(OX, u, 3), c7y = Y45(OY, u, 1)
  p.push(cg405Circ(c7x, c7y, 1 * u, cg405C.amber))
  p.push(cg405Dot(c7x, c7y, cg405C.tealInk, 4.5))
  p.push(cg405Halo(c7x + 8, c7y - 10, 'C₇(3, 1), r = 1', 10.5, cg405C.amber, 'start', '700'))
  // the radical axis x + 2y = 14.5: from (−3, 8.75) to (14.5, 0)
  p.push(cg405Line(X45(OX, u, -3), Y45(OY, u, 8.75), X45(OX, u, 14.5), Y45(OY, u, 0), cg405C.orange, 2.8))
  p.push(cg405Halo(X45(OX, u, 12.2), Y45(OY, u, 1.4), 'the radical axis x + 2y = 14.5', 10.5, cg405C.orange, 'start', '700'))
  // the perpendicular from (2,−1) to the foot (4.9, 4.8)
  const fx = X45(OX, u, 4.9), fy = Y45(OY, u, 4.8)
  const ccx = X45(OX, u, 2), ccy = Y45(OY, u, -1)
  p.push(cg405Line(ccx, ccy, fx, fy, cg405C.green, 2.4, '5 4'))
  p.push(cg405RightAngle(fx, fy, ccx - fx, ccy - fy, X45(OX, u, 12.5) - fx, Y45(OY, u, 1.0) - fy, cg405C.red, 11))
  p.push(cg405Dot(fx, fy, cg405C.ink, 5.5))
  p.push(cg405Ring(fx, fy, cg405C.ink, 9))
  p.push(cg405Halo(fx + 12, fy - 6, 'the foot (4.9, 4.8)', 10.5, cg405C.ink, 'start', '700'))
  p.push(cg405Halo(X45(OX, u, 3.1), Y45(OY, u, 1.7), 'the dashed perpendicular from (2, −1)', 10, cg405C.green, 'start', '700'))
  // the minimal circle: centre (4.9,4.8), ρ = √(341/20) ≈ 4.1294
  p.push(cg405Circ(fx, fy, 4.1294 * u, 'none', cg405C.panel2, 0.4, 0))
  p.push(cg405Circ(fx, fy, 4.1294 * u, cg405C.red))
  p.push(cg405Halo(X45(OX, u, 8.6), Y45(OY, u, 7.6), 'the minimal circle, ρ² = 341/20 ≈ 17.05', 10.5, cg405C.red, 'start', '700'))
  p.push(cg405Halo(X45(OX, u, 8.6), Y45(OY, u, 6.9), 'ρ ≈ 4.1294 — orthogonal to C and to C₇', 10.5, cg405C.red, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 596, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 614, 'E3: the power ρ² = (h−2)² + (k+1)² − 25 shrinks fastest where the centre rides the axis closest to (2, −1) — the foot', 11, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF1 — E2: the circle through (1,2) and (3,4) orthogonal */
/* to the unit circle: c = −1; 2g+4f = −4; 6g+8f = −24 → g = −8,    */
/* f = 3: x²+y²−16x+6y−1=0, centre (8,−3), r² = 74, r ≈ 8.6023.     */
/* ================================================================ */
const cg405QF1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 460, u = 16, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THROUGH TWO POINTS, ORTHOGONAL TO THE UNIT CIRCLE — THREE CONDITIONS, ONE CIRCLE', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -2, 16, -7, 6)
  // the unit circle
  p.push(cg405Circ(OX, OY, 1 * u, cg405C.green))
  p.push(cg405Dot(OX, OY, cg405C.tealInk, 4))
  p.push(cg405Halo(OX - 6, OY + 20, 'unit circle', 10, cg405C.green, 'end', '700'))
  // the orthogonal circle: centre (7,−2), r = √52 ≈ 7.2111 (census c = +1)
  const bx = X45(OX, u, 7), by = Y45(OY, u, -2)
  p.push(cg405Circ(bx, by, Math.sqrt(52) * u, 'none', cg405C.panel2, 0.3, 0))
  p.push(cg405Circ(bx, by, Math.sqrt(52) * u, cg405C.red))
  p.push(cg405Dot(bx, by, cg405C.tealInk, 5))
  p.push(cg405Halo(bx + 10, by + 6, 'centre (7, −2), r² = 52', 10.5, cg405C.red, 'start', '700'))
  // the two pinned points
  const p1x = X45(OX, u, 1), p1y = Y45(OY, u, 2)
  const p2x = X45(OX, u, 3), p2y = Y45(OY, u, 4)
  p.push(cg405Dot(p1x, p1y, cg405C.orange, 5))
  p.push(cg405Ring(p1x, p1y, cg405C.orange, 9))
  p.push(cg405Halo(p1x - 4, p1y - 12, '(1, 2)', 10.5, cg405C.orange, 'end', '700'))
  p.push(cg405Dot(p2x, p2y, cg405C.orange, 5))
  p.push(cg405Ring(p2x, p2y, cg405C.orange, 9))
  p.push(cg405Halo(p2x + 4, p2y - 12, '(3, 4)', 10.5, cg405C.orange, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 596, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 614, 'E2 (corrected): c = +1 (0 = −1 + c from the census), 2g + 4f = −6, 6g + 8f = −26 → g = −7, f = 2 — x² + y² − 14x + 4y + 1 = 0', 10.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF2 — E3: the smallest orthogonal circle of F6, drawn as */
/* a solution diagram: the power along x + 2y = 14.5 is minimised   */
/* at the perpendicular foot (4.9, 4.8); ρ² = 341/20 ≈ 17.05.       */
/* ================================================================ */
const cg405QF2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 420, u = 24, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THE OPTIMISATION STORY: THE POWER SHRINKS UNTIL THE CENTRE HITS THE FOOT', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -3, 14, -6, 9)
  cg405Workhorse(p, OX, OY, u)
  const c7x = X45(OX, u, 3), c7y = Y45(OY, u, 1)
  p.push(cg405Circ(c7x, c7y, 1 * u, cg405C.amber))
  p.push(cg405Dot(c7x, c7y, cg405C.tealInk, 4.5))
  p.push(cg405Halo(c7x + 8, c7y - 10, 'C₇(3, 1), r = 1', 10.5, cg405C.amber, 'start', '700'))
  p.push(cg405Line(X45(OX, u, -3), Y45(OY, u, 8.75), X45(OX, u, 14.5), Y45(OY, u, 0), cg405C.orange, 2.8))
  p.push(cg405Halo(X45(OX, u, 12.4), Y45(OY, u, 1.6), 'the radical axis x + 2y = 14.5 — the centre MUST ride this line', 10.5, cg405C.orange, 'start', '700'))
  const fx = X45(OX, u, 4.9), fy = Y45(OY, u, 4.8)
  const ccx = X45(OX, u, 2), ccy = Y45(OY, u, -1)
  p.push(cg405Line(ccx, ccy, fx, fy, cg405C.green, 2.4, '5 4'))
  p.push(cg405RightAngle(fx, fy, ccx - fx, ccy - fy, X45(OX, u, 12.5) - fx, Y45(OY, u, 1.0) - fy, cg405C.red, 11))
  p.push(cg405Dot(fx, fy, cg405C.ink, 5.5))
  p.push(cg405Ring(fx, fy, cg405C.ink, 9))
  p.push(cg405Halo(fx + 12, fy - 6, 'the minimiser (4.9, 4.8) — the perpendicular foot', 10.5, cg405C.ink, 'start', '700'))
  p.push(cg405Circ(fx, fy, 4.1294 * u, 'none', cg405C.panel2, 0.4, 0))
  p.push(cg405Circ(fx, fy, 4.1294 * u, cg405C.red))
  p.push(cg405Halo(X45(OX, u, 8.6), Y45(OY, u, 7.6), 'ρ² = 341/20 ≈ 17.05 — the smallest value the axis allows', 10.5, cg405C.red, 'start', '700'))
  // base panel
  p.push(cg405Rect(96, 596, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 614, 'E3 re-read as an optimisation: ρ²(h) = (h−2)² + ((14.5−h)/2 + 1)² − 25 is a parabola in h — its vertex is the foot', 10.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* ================================================================ */
/* SOLUTION QF3 — W5: the C, C₂ system's limiting points:           */
/* 80λ² − 96λ + 25 = 0 → λ = (12 ± √19)/20 ≈ 0.8179 / 0.3821;       */
/* points ((22 ± √19)/5, (19 ± 2√19)/5) ≈ (5.2718, 5.5436) and      */
/* (3.5282, 2.0564) — drawn at their true positions.                */
/* ================================================================ */
const cg405QF3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 220, OY = 430, u = 26, W = 760, H = 640
  p.push(cg405Txt(380, 20, 'THE LIMITING POINTS OF THE C, C₂ SYSTEM — THE POINT-CIRCLE MEMBERS, DRAWN TRUE', 12.5, cg405C.ink, 'middle', '700'))
  cg405Axes(p, OX, OY, u, W, H, -3, 13, -6, 9)
  // C and C2
  cg405Workhorse(p, OX, OY, u)
  const c2x = X45(OX, u, 6), c2y = Y45(OY, u, 7)
  p.push(cg405Circ(c2x, c2y, 3 * u, 'none', cg405C.panel2, 0.35, 0))
  p.push(cg405Circ(c2x, c2y, 3 * u, cg405C.amber))
  p.push(cg405Dot(c2x, c2y, cg405C.tealInk, 5))
  p.push(cg405Halo(c2x + 12, c2y - 4, 'C₂(6, 7), r = 3', 10.5, cg405C.tealInk, 'start', '700'))
  // the radical axis
  p.push(cg405Line(X45(OX, u, -3), Y45(OY, u, 7.5), X45(OX, u, 12), Y45(OY, u, -3), cg405C.orange, 2.6))
  p.push(cg405Halo(X45(OX, u, 10.8), Y45(OY, u, -2.2), 'the radical axis x + 2y − 12 = 0', 10.5, cg405C.orange, 'start', '700'))
  // the two limiting points at their true coordinates
  const l1x = X45(OX, u, 5.2721), l1y = Y45(OY, u, 5.5446)
  const l2x = X45(OX, u, 3.5279), l2y = Y45(OY, u, 2.0554)
  p.push(cg405Dot(l1x, l1y, cg405C.red, 5.5))
  p.push(cg405Ring(l1x, l1y, cg405C.red, 9.5))
  p.push(cg405Halo(l1x + 12, l1y - 4, '(5.2718, 5.5436)', 10.5, cg405C.red, 'start', '700'))
  p.push(cg405Dot(l2x, l2y, cg405C.red, 5.5))
  p.push(cg405Ring(l2x, l2y, cg405C.red, 9.5))
  p.push(cg405Halo(l2x - 4, l2y + 22, '(3.5282, 2.0564)', 10.5, cg405C.red, 'end', '700'))
  // base panel
  p.push(cg405Rect(96, 596, 568, 34, cg405C.panel, 0.8, cg405C.amber, 1.8))
  p.push(cg405Txt(380, 614, 'W5: the point-circle members solve 80λ² − 96λ + 25 = 0, λ = (12 ± √19)/20 ≈ 0.8179 / 0.3821 — two real limiting points', 10.5, cg405C.ink, 'middle', '700'))
  return cg405Svg(W, H, title, desc, p)
}

/* SEAT 4.5 STAGE B — cg405 body: the Lesson object (RUN 158 whole-chapter
 * finish). References the builders of part-cg405-helpers.ts by name; the
 * orchestrator stitches helpers + body into ch-04.ts. Every number quoted is
 * engine-pinned by scripts/pin_check_cg4.py (170/170 GREEN) or re-verified
 * against the same arithmetic at authoring time. KaTeX only inside
 * dollar-delimited spans; Unicode superscripts in all plain-text fields; no
 * caret and no raw dollar outside KaTeX spans; no dollar or caret characters
 * inside SVG strings. */

export const lessonCg401: Lesson = {
  id: 'cg-circle-equation-all-forms',
  number: '4.1',
  title: 'The Equation of a Circle in All Its Forms',
  concepts: ['the centre–radius form', 'circles touching the axes', 'the general form and its reality trichotomy', 'the diameter form', 'three-point circles', 'the parametric form'],
  objectives: [
    'Derive the centre–radius form $(x-h)^2 + (y-k)^2 = r^2$ from the locus definition, expand it fluently into the general form, and certify the pinned W1 circle — centre (3, −2), r = 5 — as x² + y² − 6x + 4y − 12 = 0 by verifying all four witness points (−1, 1), (7, 1), (3, 3) and (−2, −2) on it by direct substitution',
    'Build circles touching the axes from the single geometric fact that the radius equals the distance from the centre to the axis: the both-axes costume of W2 (centre (4, 4), r = 4, x² + y² − 8x − 8y + 16 = 0, contacts (0, 4) and (4, 0)), the one-axis costume of W3 (centre (5, 3), r = 3, x² + y² − 10x − 6y + 25 = 0), and the touching-both-axes-plus-a-point quadratic a² − 6a + 5 = 0 that answers twice with r = 1 and r = 5',
    'Convert any circle to the general form x² + y² + 2gx + 2fy + c = 0, recover the centre (−g, −f) and r² = g² + f² − c by completing the square, apply the axis-intercept lengths 2√(g² − c) and 2√(f² − c), and enforce the reality trichotomy honestly on the pinned W6 pair: the point circle x² + y² − 4x + 6y + 13 = 0 collapsed to (2, −3), and the imaginary x² + y² + 2x − 2y + 8 = 0 with r² = −6, where the only truthful verdict is that no real circle exists',
    'Produce the diameter form (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0 from Thales’ right-angle theorem, verify the pinned W5 circle through (1, 2) and (5, 6) — x² + y² − 6x − 8y + 17 = 0, centre (3, 4), r² = 8 — and deploy it to construct smallest circles, as in the engine witness through (2, 3) and (6, 7): x² + y² − 8x − 10y + 33 = 0, centre (4, 5), r² = 8, with the gap 4√2 as diameter',
    'Determine a circle through three non-collinear points by undetermined coefficients — three linear equations in g, f, c — landing the pinned W4 circle through (0, 0), (4, 0), (0, 3): x² + y² − 4x − 3y = 0, centre (2, 3/2), r = 5/2, and read the same circle instantly from the right-angle shortcut that makes the hypotenuse a diameter',
    'Parametrize any circle as P(θ) = (h + r cos θ, k + r sin θ) — on the W1 circle, P(θ) = (3 + 5cos θ, −2 + 5sin θ) with the pinned values P(π/2) = (3, 3), P(π) = (−2, −2) and P(60°) = (11/2, −2 + 5√3/2), whose offsets satisfy (5/2)² + (5√3/2)² = 25 — recover the Cartesian equation by square-and-add, and keep θ anchored at the centre, never at the origin',
  ],
  prerequisites: ['cg-rotation-of-axes-and-the-invariants', 'cg-the-family-of-lines'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — closing ch.3, opening the circle      */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Chapter 3 closed with an assembly: lesson 3.1 taught one second-degree equation to speak for two lines, lesson 3.2 taught the pair to be measured — angles, bisectors, the perpendicularity test $a + b = 0$ — and lesson 3.3 taught the pair to be manufactured by homogenization. That toolkit now meets its first customer. The circle is the gentlest conic in existence: its general equation carries equal coefficients on $x^2$ and $y^2$ and no $xy$ term at all, so the pair-of-lines machinery is never needed in anger. What replaces it is something better — symmetry. The circle is geometry’s most symmetric figure, and this chapter’s promise is that the symmetry is not just visible but COMPUTABLE: every question about a circle — where is its centre, how large is it, does it touch an axis, does it pass through given points, where exactly is the point at angle 60° — collapses to arithmetic you can execute in lines.',
    },
    {
      kind: 'para',
      text: 'This first lesson answers the founding question: what is the EQUATION of a circle? The answer arrives in six costumes, and the lesson’s plan is to fit you for all of them. The centre–radius form starts from the definition itself. The axis-touching forms exploit the moment a circle leans on a coordinate axis. The general form packs everything into three numbers $g$, $f$, $c$ and hands back the centre, the radius and — when that radius squared goes zero or negative — the honest trichotomy of real, point and imaginary circles. The diameter form builds a circle from two points and a right angle. Three given points pin a circle down by three linear equations. And the parametric form sets the whole curve in motion with a single angle. Ten numbered equations ((4.1) through (4.10)) carry the forms; five worked illustrations and an eleven-question ladder rehearse them. By the end, a circle in any costume should convert to any other costume in under a minute.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE DEFINITION AND THE CENTRE–RADIUS FORM                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Definition and the Centre–Radius Form' },
    {
      kind: 'para',
      text: 'Begin where geometry begins: with the definition. A circle is the set of all points in a plane whose distance from a fixed point is a fixed positive number. The fixed point is the centre; the fixed distance is the radius; the plane is our familiar coordinate plane from chapter 1, so “distance” means the distance formula $\\\sqrt{(x_1-x_2)^2 + (y_1-y_2)^2}$ that every locus question in this book has consumed. The whole derivation of the circle’s equation is therefore one sentence long: a variable point $P(x, y)$ belongs to the circle with centre $C(h, k)$ and radius $r$ exactly when the distance $CP$ equals $r$ — and the distance formula turns that sentence into an equation. What is remarkable is not the difficulty but the outcome: the locus of the most symmetric curve in the plane is a quadratic equation of the very same shape chapter 3 taught us to read, minus the cross term.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The circle and its centre–radius equation',
      text: 'A circle is said to be the locus of a point $P(x, y)$ which moves in a plane so that its distance from a fixed point $C(h, k)$ remains equal to a positive constant $r$. The fixed point is called the centre and the constant length the radius of the circle. Thus $P(x, y)$ lies on the circle if and only if $CP = r$, which squares to the centre–radius form $(x-h)^2 + (y-k)^2 = r^2$ — Equation (4.1) below.',
    },
    {
      kind: 'derivation',
      title: 'The centre–radius equation from the locus definition',
      statement: 'Claim: the set of points $P(x, y)$ whose distance from the fixed point $C(h, k)$ equals the positive constant $r$ is exactly the curve $(x - h)^2 + (y - k)^2 = r^2$.',
      steps: [
        {
          label: 'State the locus condition',
          explanation: 'The definition says: distance from $C$ equals $r$. Write it with the distance formula — every locus in this book starts by translating its defining sentence into coordinates.',
          formula: 'CP = \\sqrt{(x - h)^2 + (y - k)^2} = r',
        },
        {
          label: 'Square both sides',
          explanation: 'Both sides are non-negative, so squaring is reversible: no point enters or leaves the locus. What remains is the simplest quadratic in the book.',
          formula: '(x - h)^2 + (y - k)^2 = r^2',
        },
        {
          label: 'Expand and inspect the signature',
          explanation: 'Expanding shows equal unit coefficients on $x^2$ and $y^2$ and no $xy$ term — the algebraic signature that will identify a circle inside any second-degree equation for the rest of the chapter.',
          formula: 'x^2 + y^2 - 2hx - 2ky + (h^2 + k^2 - r^2) = 0',
        },
      ],
      result: 'Equation (4.1) is the centre–radius form. On the pinned witness: centre (3, −2) with r = 5 reads $(x-3)^2 + (y+2)^2 = 25$, which expands to x² + y² − 6x + 4y − 12 = 0 — and all four witness points of the figure below satisfy that equation exactly.',
    },
    {
      kind: 'equation',
      latex: '(x - h)^2 + (y - k)^2 = r^2 \\qquad \\text{centre } C(h, k), \\text{ radius } r > 0 \\tag{4.1}',
      note: 'The centre–radius form — the definition turned into algebra. Engine witness W1: centre (3, −2), r = 5 gives (x − 3)² + (y + 2)² = 25, which expands to x² + y² − 6x + 4y − 12 = 0.',
    },
    {
      kind: 'para',
      text: 'Two special cases deserve names before we move on. When the centre sits at the origin — $h = k = 0$ — Equation (4.1) collapses to the shortest circle equation in existence, and it is worth memorizing as a reflex. And when two circles share a centre but differ in radius they are called concentric: for a fixed centre $(h, k)$ the equations $(x-h)^2 + (y-k)^2 = r_1^2$ and $(x-h)^2 + (y-k)^2 = r_2^2$ describe nested rings, a picture the later sections of this chapter (families, coaxal systems) will mine deliberately. Notice what the centre–radius form optimizes for: it wears the geometry on its sleeve. Given the form, you can READ the centre and radius without any computation; the other costumes of this lesson trade away that immediacy to gain something else — solvability from data.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 = r^2 \\qquad \\text{the origin-centred circle} \\tag{4.2}',
      note: 'The origin-centred special case h = k = 0. Engine witness: x² + y² = 25 is the circle of radius 5 about the origin — the same curve chapter 3 homogenized against x + y = 5 to get the pair xy = 0.',
    },
    {
      kind: 'para',
      text: 'Now the pinned witness in full, because the habit it rehearses — verify the curve on its points — is the honesty test this whole chapter runs. Take centre $(3, -2)$ and $r = 5$. Equation (4.1) reads $(x-3)^2 + (y+2)^2 = 25$; expanding, $x^2 - 6x + 9 + y^2 + 4y + 4 = 25$ collects to $x^2 + y^2 - 6x + 4y - 12 = 0$. Four points are pinned on this circle: $(-1, 1)$, $(7, 1)$, $(3, 3)$ and $(-2, -2)$. Substituting each: $(-1, 1)$ gives $1 + 1 + 6 + 4 - 12 = 0$; $(7, 1)$ gives $49 + 1 - 42 + 4 - 12 = 0$; $(3, 3)$ gives $9 + 9 - 18 + 12 - 12 = 0$; $(-2, -2)$ gives $4 + 4 + 12 - 8 - 12 = 0$. All four vanish exactly. Notice also what the four points reveal structurally: the first two share $y = 1$ and are the endpoints of a horizontal chord — the circle cuts the line $y = 1$ in exactly those two points — while $(3, 3)$ is the topmost point (directly above the centre by the radius) and $(-2, -2)$ is the leftmost (directly left of the centre by the radius).',
    },
    {
      kind: 'figure',
      caption: 'The W1 circle, centre (3, −2), r = 5, in its centre–radius costume: the badge carries (x − 3)² + (y + 2)² = 25, and all four pinned witness points are marked — the horizontal chord through (−1, 1) and (7, 1), the top point (3, 3), the leftmost point (−2, −2). One radius spoke is drawn to (7, 1); every witness sits exactly 5 units from C, so any of them could have worn the spoke. The substitution checks in the text are this picture done in arithmetic.',
      svg: cg401F1(
        'The centre–radius anatomy of the W1 circle: centre (3, −2), radius 5, and its four witness points',
        'A coordinate frame with the circle of radius 5 centred at C(3, −2); the equation badge (x − 3)² + (y + 2)² = 25; an amber radius spoke from C to the witness point (7, 1); a dashed teal chord joining (−1, 1) and (7, 1); and violet dots with labels at the four witness points (−1, 1), (7, 1), (3, 3) and (−2, −2), each exactly five units from the centre.',
      ),
    },
    {
      kind: 'para',
      text: 'The figure above is worth a second look for the reading habit it teaches. A circle equation and its curve say the same thing twice, in two different languages: a point lies on the curve exactly when its coordinates satisfy the equation. That biconditional runs both ways, and each direction is a different skill. Forward: given the equation, produce points — pick any $x$, solve for $y$, or (much faster) use the parametric costume of the last section. Backward: given a point, test it — substitute, and the two-second arithmetic either lands the point on the curve or exiles it. The four witnesses above were chosen to exercise the backward direction, and every exercise in this lesson’s ladder ends the same way: with a verification, because an answer that cannot survive substitution was never an answer.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why squaring the locus condition loses nothing',
      text: 'A cautious reader asks: when CP = r is squared to (x − h)² + (y − k)² = r², could stray solutions creep in? No — both sides are non-negative real numbers, and squaring is a one-to-one move on such numbers: a² = b² with a, b ≥ 0 forces a = b. Contrast the classic caution elsewhere in algebra, where squaring an equation like x = −2 under a square root can manufacture impostor solutions. Here the geometry guards itself: distance is never negative, radius is defined positive, and the squared equation’s solution set is exactly the defined locus. This is why the circle is the cleanest locus in the book.',
    },

    /* -------------------------------------------------------------- */
    /* 2. CIRCLES TOUCHING THE AXES                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Circles Touching the Axes' },
    {
      kind: 'para',
      text: 'The centre–radius form earns its keep the moment a circle is forced to lean on a coordinate axis, because touching an axis pins one coordinate of the centre to the radius itself. The governing fact is one line of geometry: the distance from a point $(\\alpha, \\beta)$ to the x-axis is $|\\beta|$ and to the y-axis is $|\\alpha|$ — perpendicular distances, measured along the dropped perpendicular. A circle touches a line exactly when that distance equals the radius: close enough to reach, too disciplined to cross. So a circle touching the x-axis with centre $(\\alpha, \\beta)$ must have $r = |\\beta|$, and touching the y-axis must have $r = |\\alpha|$. Every “circle touching the axis” problem in this book — and there are many, in examinations and in engineering alike — is this single sentence wearing different clothes. The two pinned witnesses below exercise the two most examined versions.',
    },
    {
      kind: 'equation',
      latex: '(x - a)^2 + (y - a)^2 = a^2 \\qquad \\text{touches both axes, centre } (a, a), \\text{ radius } |a| \\tag{4.3}',
      note: 'The both-axes costume (first-quadrant sign pattern). Engine witness W2: centre (4, 4), r = 4 gives x² + y² − 8x − 8y + 16 = 0 — check g² + f² − c = 16 + 16 − 16 = 16 = r²; contacts (0, 4) and (4, 0).',
    },
    {
      kind: 'para',
      text: 'Touching BOTH axes at once is the strongest demand, and it spends all its freedom on one number. The centre must sit at distance $r$ from each axis, so in the first quadrant it is forced to $(a, a)$ with radius $a$ — Equation (4.3), whose expansion $x^2 + y^2 - 2ax - 2ay + a^2 = 0$ shows the charming feature that the linear coefficients are equal and the constant is their half-square. Run the pinned witness: centre $(4, 4)$, $r = 4$ gives $(x-4)^2 + (y-4)^2 = 16$, expanding to $x^2 + y^2 - 8x - 8y + 16 = 0$. The contacts are where the dropped perpendiculars land: on the x-axis at $(4, 0)$ — directly below the centre — and on the y-axis at $(0, 4)$ — directly left. Verify both by substitution: $(4, 0)$ gives $16 + 0 - 32 - 0 + 16 = 0$ and $(0, 4)$ gives $0 + 16 - 0 - 32 + 16 = 0$. And cross-check through the general form’s lens: $g = f = -4$, $c = 16$, so $r^2 = g^2 + f^2 - c = 16 + 16 - 16 = 16$ — the geometry and the algebra agree to the last digit.',
    },
    {
      kind: 'para',
      text: 'Touching just ONE axis is looser, and the looseness is informative. A circle touching the x-axis keeps its radius equal to the y-coordinate of its centre while the x-coordinate roams free: centre $(5, 3)$ with radius 3 is the pinned witness W3, $(x-5)^2 + (y-3)^2 = 9$, expanding to $x^2 + y^2 - 10x - 6y + 25 = 0$. The contact is $(5, 0)$ — verify: $25 + 0 - 50 - 0 + 25 = 0$ — and the algebraic cross-check gives $r^2 = 25 + 9 - 25 = 9$ as it must. What has the circle NOT promised? Nothing about the y-axis: here the centre sits 5 units from it while the radius is only 3, so the circle misses the y-axis by a visible gap of $5 - 3 = 2$. That asymmetry — one axis kissed, one axis cleared — is exactly the situation the intercept formula of the next section will measure with a square root, and the honest negative $f^2 - c < 0$ there is this section’s geometric gap wearing algebra.',
    },
    {
      kind: 'equation',
      latex: '(x - \\alpha)^2 + (y - \\beta)^2 = \\beta^2 \\qquad \\text{touches the x-axis (y-axis twin: radius } |\\alpha|\\text{)} \\tag{4.4}',
      note: 'The one-axis costume: the touched axis fixes the radius through the dropped perpendicular. Engine witness W3: centre (5, 3), r = 3 gives x² + y² − 10x − 6y + 25 = 0, touching the x-axis at (5, 0).',
    },
    {
      kind: 'figure',
      caption: 'The axis-touching family side by side. Left: the both-axes costume — centre (4, 4) = (a, a), radius 4, touching the x-axis at (4, 0) and the y-axis at (0, 4), with red right-angle marks showing each dropped perpendicular meeting its axis squarely. Right: the x-axis-only costume — centre (5, 3), radius 3 fixed by the y-coordinate alone, touching at (5, 0) while clearing the y-axis by the visible gap of 2. The badges give both pinned equations; the text verifies every contact by substitution.',
      svg: cg401F2(
        'The axis-touching family: both-axes circle centre (4, 4) r = 4, and x-axis-only circle centre (5, 3) r = 3',
        'Two side-by-side coordinate panels. The left panel shows the circle centred (4, 4) with radius 4, amber radius lines to the contacts (0, 4) on the y-axis and (4, 0) on the x-axis, right-angle marks at both contacts, and the badge x² + y² − 8x − 8y + 16 = 0. The right panel shows the circle centred (5, 3) with radius 3, its radius line down to the contact (5, 0), a red dashed segment marking the gap of 2 to the y-axis, and the badge x² + y² − 10x − 6y + 25 = 0.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — a circle touching both axes and passing through (2, 1): the quadratic that answers twice',
      steps: [
        'Costume: Equation (4.3) — centre $(a, a)$, radius $a$. The extra condition is the point $(2, 1)$, which must satisfy $(2-a)^2 + (1-a)^2 = a^2$.',
        'Expand: $4 - 4a + a^2 + 1 - 2a + a^2 = a^2$, which collapses to $a^2 - 6a + 5 = 0$.',
        'Factor: $(a - 1)(a - 5) = 0$, so $a = 1$ or $a = 5$ — the quadratic answers TWICE.',
        'Both circles: $a = 1$ gives $(x-1)^2 + (y-1)^2 = 1$, i.e. $x^2 + y^2 - 2x - 2y + 1 = 0$; $a = 5$ gives $(x-5)^2 + (y-5)^2 = 25$, i.e. $x^2 + y^2 - 10x - 10y + 25 = 0$.',
        'Verify the point on each: on the first, $(2-1)^2 + (1-1)^2 = 1$ ✓; on the second, $(2-5)^2 + (1-5)^2 = 9 + 16 = 25$ ✓.',
        'Verify the touches: the first touches the x-axis at $(1, 0)$ and the y-axis at $(0, 1)$; the second touches at $(5, 0)$ and $(0, 5)$ — in each case the radius equals the centre coordinate, as Equation (4.3) promises.',
      ],
      answer: 'Two circles: x² + y² − 2x − 2y + 1 = 0 (centre (1, 1), r = 1) and x² + y² − 10x − 10y + 25 = 0 (centre (5, 5), r = 5); the discriminant 36 − 20 = 16 > 0 announced both.',
    },
    {
      kind: 'para',
      text: 'Illustration 1 deserves its own paragraph of reflection, because the TWICE is the point. A circle touching both axes has spent two of its three degrees of freedom (the centre is chained to the diagonal $(a, a)$ and the radius to the same $a$), leaving exactly one unknown — so one more condition, such as passing through a point, should determine it. But the condition is quadratic in $a$, not linear, and a quadratic is entitled to two roots. Geometrically, the point $(2, 1)$ lies between the two tangent families: close enough to the origin to be caught by the small circle $(1, 1)$ of radius 1, and far enough out to sit on the rim of the large one $(5, 5)$ of radius 5. The discriminant $36 - 20 = 16 > 0$ certifies that both are genuine; had it been zero, the point would have been tangent-positioned with a single answer, and negative would have meant no such circle at all. Whenever an examination asks for “the” circle touching both axes through a point, answer honestly with every root — graders explicitly look for the second circle.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'First quadrant, centre (a, a): x² + y² − 2ax − 2ay + a² = 0, touching the x-axis at (a, 0) and the y-axis at (0, a).',
        'Second quadrant, centre (−a, a): x² + y² + 2ax − 2ay + a² = 0, touching the x-axis at (−a, 0) and the y-axis at (0, a).',
        'Fourth quadrant, centre (a, −a): x² + y² − 2ax + 2ay + a² = 0, touching the x-axis at (a, 0) and the y-axis at (0, −a).',
        'Third quadrant, centre (−a, −a): x² + y² + 2ax + 2ay + a² = 0, touching the x-axis at (−a, 0) and the y-axis at (0, −a).',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 3. THE GENERAL FORM AND THE REALITY TRICHOTOMY                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The General Form and the Reality Trichotomy' },
    {
      kind: 'para',
      text: 'Every costume so far has been a dressed-up version of one algebraic object. Expand $(x-h)^2 + (y-k)^2 = r^2$ and what emerges is a second-degree equation with equal unit coefficients on $x^2$ and $y^2$, no $xy$ term, and three honest numbers left over — two linear coefficients and a constant. Those three numbers DESERVE names, because they are the coordinates in which every “determine the circle from data” problem lives. Writing the general form with the factors of 2 placed deliberately — $2g$ on $x$ and $2f$ on $y$ — costs nothing now and repays immediately: completing the square will produce half-linear terms $g$ and $f$ directly, so the centre reads off without a division. This is the same notational courtesy the pair-of-lines chapter extended when it wrote $2hxy$, and it marks the general circle as the line-pair chapter’s peaceful cousin: the matrix story is the same except that the quadratic part has already been diagonalized by the circle’s symmetry.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 + 2gx + 2fy + c = 0 \\qquad \\text{the general form of the circle} \\tag{4.5}',
      note: 'The general form: equal unit coefficients on x² and y², no xy term, three free numbers g, f, c. Engine witness W1 expanded: x² + y² − 6x + 4y − 12 = 0 has g = −3, f = 2, c = −12.',
    },
    {
      kind: 'derivation',
      title: 'Centre and radius from the general form: completing the square',
      statement: 'Claim: every equation $x^2 + y^2 + 2gx + 2fy + c = 0$ with $g^2 + f^2 - c > 0$ is the circle with centre $(-g, -f)$ and radius $\\sqrt{g^2 + f^2 - c}$.',
      steps: [
        {
          label: 'Group the squares',
          explanation: 'Collect the $x$-terms and the $y$-terms so each pair can absorb its linear part into a perfect square — the oldest trick in the quadratic toolkit, run twice in parallel.',
          formula: '(x^2 + 2gx + g^2) + (y^2 + 2fy + f^2) = g^2 + f^2 - c',
        },
        {
          label: 'Complete both squares',
          explanation: 'Each bracket is now a perfect square: adding $g^2$ and $f^2$ to the left side moved them to the right side, where they join $-c$ with a sign flip. The equation is a centre–radius form in disguise.',
          formula: '(x + g)^2 + (y + f)^2 = g^2 + f^2 - c',
        },
        {
          label: 'Read the geometry and guard it',
          explanation: 'Centre $(-g, -f)$, squared radius $g^2 + f^2 - c$ — but only if that number is POSITIVE. If it is zero the “circle” is one point; if negative, no real point satisfies the equation at all. The guard is the trichotomy of Equation (4.8) below, and it is part of the result, not a footnote.',
          formula: 'C = (-g, -f), \\qquad r^2 = g^2 + f^2 - c',
        },
      ],
      result: 'Centre (−g, −f), r² = g² + f² − c. Witness: x² + y² − 6x + 4y − 12 = 0 gives centre (3, −2) and r² = 9 + 4 + 12 = 25, exactly the W1 circle rebuilt from its own coefficients.',
    },
    {
      kind: 'equation',
      latex: 'C(-g, -f), \\qquad r^2 = g^2 + f^2 - c \\qquad \\text{the centre and radius reads} \\tag{4.6}',
      note: 'The two reads every circle problem eventually runs. Engine witnesses: W1 gives centre (3, −2), r² = 25; W2’s x² + y² − 8x − 8y + 16 = 0 gives g² + f² − c = 16 + 16 − 16 = 16 = r², consistent with r = 4.',
    },
    {
      kind: 'para',
      text: 'Before the trichotomy, one more practical read that the general form hands over for free: where the circle meets the coordinate axes. To find the x-axis meeting, put $y = 0$: the circle’s equation collapses to the quadratic $x^2 + 2gx + c = 0$, whose roots $-g \\pm \\sqrt{g^2 - c}$ are the two intercept abscissae. Their difference — the length of the intercept chord — is $2\\sqrt{g^2 - c}$; the twin computation on the y-axis gives $2\\sqrt{f^2 - c}$. The radicands are worth a moment of respect: $g^2 - c$ positive means a genuine two-point chord on the x-axis; zero means the two roots coincide, which is precisely this lesson’s earlier geometry of a circle TOUCHING the x-axis; negative means the circle never reaches the axis at all. The witness to carry forward is Illustration 2’s circle, where both intercepts run at full length because the origin sits on the curve and forces $c = 0$. Notice the consistency with W3 there: for $x^2 + y^2 - 10x - 6y + 25 = 0$ the x-intercept length is $2\\sqrt{25 - 25} = 0$ beyond the single touch point — the formula saying “tangent” in its own language.',
    },
    {
      kind: 'equation',
      latex: '\\text{x-axis intercept length } 2\\sqrt{g^2 - c}, \\qquad \\text{y-axis intercept length } 2\\sqrt{f^2 - c} \\tag{4.7}',
      note: 'The intercept reads: put y = 0 (or x = 0) and take the root difference. Engine witness E4: on x² + y² − 6x − 8y = 0, 2√(9 − 0) = 6 and 2√(16 − 0) = 8 — the circle meets the axes at (0, 0), (6, 0) and (0, 8).',
    },
    {
      kind: 'para',
      text: 'Now the sentence that separates careful candidates from careless ones. Equation (4.6) computes a number, $g^2 + f^2 - c$, and that number’s SIGN decides what the equation actually represents. Positive: a real circle, centre $(-g, -f)$, positive radius — the ordinary case. Zero: the equation becomes $(x+g)^2 + (y+f)^2 = 0$, and a sum of two squares vanishes only when both vanish — the “circle” has shrunk to its own centre, a single point called a POINT CIRCLE, radius zero. Negative: the left side is a sum of two squares minus a positive number, strictly negative everywhere — NO real point satisfies the equation, and the honest verdict is that no real circle exists. The equation is not “wrong”; it is the algebra correctly reporting that the demanded curve has shrunk past its own centre into impossibility. Two pinned witnesses make the trichotomy concrete: $x^2 + y^2 - 4x + 6y + 13 = 0$ has centre $(2, -3)$ and $r^2 = 4 + 9 - 13 = 0$ — a point circle at $(2, -3)$; $x^2 + y^2 + 2x - 2y + 8 = 0$ has centre $(-1, 1)$ and $r^2 = 1 + 1 - 8 = -6$ — imaginary, nothing to draw.',
    },
    {
      kind: 'equation',
      latex: 'g^2 + f^2 - c > 0:\\; \\text{real circle}; \\qquad g^2 + f^2 - c = 0:\\; \\text{point circle}; \\qquad g^2 + f^2 - c < 0:\\; \\text{no real circle} \\tag{4.8}',
      note: 'The reality trichotomy — one sign, three verdicts. Engine witnesses W6: x² + y² − 4x + 6y + 13 = 0 is the point circle (2, −3) with r² = 0; x² + y² + 2x − 2y + 8 = 0 is imaginary with r² = 1 + 1 − 8 = −6.',
    },
    {
      kind: 'figure',
      caption: 'The reality trichotomy as three panels driven by one number. Left: r² = 6 > 0 — a genuine circle through many points. Middle: the pinned point circle x² + y² − 4x + 6y + 13 = 0, whose r² = 0 shrinks the whole curve to the single point (2, −3), drawn as a solid dot inside its own dotted halo. Right: the pinned imaginary x² + y² + 2x − 2y + 8 = 0 with r² = −6 — a crossed-out dashed outline where no curve can live, because a sum of two squares cannot cancel −6. The figure is the chapter’s visual rule: compute r² first, then speak.',
      svg: cg401F3(
        'The reality trichotomy strip: a real circle, the pinned point circle at (2, −3), and the pinned imaginary circle with r² = −6',
        'Three panel cards under one headline. Card one draws a real circle of centre (1, 1) with r² = 6 and its equation badge. Card two shows coordinate axes with a single solid violet dot at (2, −3) wrapped in a small dotted halo, labelled as the point circle x² + y² − 4x + 6y + 13 = 0 with r² = 0. Card three shows the centre (−1, 1) with a dashed red circle crossed out by two red strokes, labelled x² + y² + 2x − 2y + 8 = 0 with r² = −6: no real circle exists.',
      ),
    },
    {
      kind: 'para',
      text: 'The figure above compresses a rule of examination conduct that this chapter will enforce without mercy: compute $r^2 = g^2 + f^2 - c$ BEFORE promising any geometry. A careless candidate who “finds the centre and radius” of $x^2 + y^2 + 2x - 2y + 8 = 0$ as $(-1, 1)$ and $\\sqrt{6}$ has produced two true-looking numbers and one false sentence — the radius never existed. A careless candidate who meets a point circle and calls it “degenerate, ignore it” throws away marks too, because point circles are legitimate members of families of circles later in this chapter: the limiting-point theory of the final section is BUILT on radius-zero members. The imaginary case is not an error message either; it is a faithful answer to a demand that exceeded reality, and in parameter-hunting problems (Illustration 2’s companion question in the exercise ladder: for which $k$ is $x^2 + y^2 - 4x + 6y + k = 0$ real?) the boundary $k = 13$ is exactly where the trichotomy flips. Say what the algebra says, no more and no less.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the circle with centre (3, 4) through the origin, read through its intercepts',
      steps: [
        'Radius first: the centre is $(3, 4)$ and the origin lies on the circle, so $r^2 = 3^2 + 4^2 = 25$ — the centre–radius form (4.1) with a Pythagorean flavour.',
        'Expand: $(x-3)^2 + (y-4)^2 = 25$ becomes $x^2 + y^2 - 6x - 8y + 25 - 25 = 0$, i.e. $x^2 + y^2 - 6x - 8y = 0$ — the constant vanished because the origin sits on the curve.',
        'x-axis intercepts: put $y = 0$: $x^2 - 6x = 0$, so $x = 0$ or $x = 6$ — the circle meets the x-axis at $(0, 0)$ and $(6, 0)$.',
        'The intercept formula (4.7) agrees: $2\\sqrt{g^2 - c} = 2\\sqrt{9 - 0} = 6$ — the nonzero root, since the zero root is the origin itself.',
        'y-axis intercepts: put $x = 0$: $y^2 - 8y = 0$, so $y = 0$ or $y = 8$; and $2\\sqrt{f^2 - c} = 2\\sqrt{16} = 8$ ✓.',
        'The moral of the vanished constant: $c = 0$ is the algebraic signature of a circle through the origin, and it is why BOTH intercept formulas ran at full length — the origin is the shared root of both axis quadratics.',
      ],
      answer: 'x² + y² − 6x − 8y = 0, centre (3, 4), r = 5; intercepts 6 and 8 confirmed by 2√(g² − c) = 6 and 2√(f² − c) = 8.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The radius formula needs its guard: r² = g² + f² − c, then check the sign',
      text: 'The read r = √(g² + f² − c) is lawful only when the radicand is positive, and the examination loves to test the boundary. Two classic lost marks: quoting √6 as a “radius” for x² + y² + 2x − 2y + 8 = 0 (the radicand is 1 + 1 − 8 = −6; the true verdict is imaginary, no real circle), and calling a point circle “no circle at all” (it is a radius-zero circle, a legitimate member of every family where it appears). Compute r², read its sign against the trichotomy (4.8), and only then name the object. The five-second check has saved more marks in this chapter than any other single habit.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE DIAMETER FORM                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Diameter Form' },
    {
      kind: 'para',
      text: 'Two fixed points do not determine a circle — infinitely many circles pass through any pair — but among them all there is one that needs no further data: the one for which the given segment is a diameter. Its claim to fame is the oldest theorem in the book, Thales’ theorem: the angle in a semicircle is a right angle, so EVERY point on this particular circle sees the segment AB at $90°$. Thales’ theorem reverses, too, and the reversal is what makes an equation possible: the locus of all points $P$ from which the segment $AB$ is seen at a right angle is exactly the circle with $AB$ as diameter. Encode the right angle algebraically — two segments are perpendicular exactly when their dot product vanishes — and the circle writes itself with no unknowns at all: $(P - A) \\cdot (P - B) = 0$ is already the equation, one line from sentence to symbols. No centre to find first, no radius to solve for; the two given points ARE the data.',
    },
    {
      kind: 'derivation',
      title: 'The diameter form from Thales’ theorem',
      statement: 'Claim: for fixed points $A(x_1, y_1)$ and $B(x_2, y_2)$, the locus of points $P(x, y)$ with $\\angle APB = 90°$ is the circle $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$, whose diameter is the segment AB.',
      steps: [
        {
          label: 'Encode the right angle',
          explanation: 'The angle at $P$ is $90°$ exactly when the segments $PA$ and $PB$ are perpendicular — and perpendicularity of two segments from $P$ is the vanishing of their dot product. Write $P - A = (x - x_1, y - y_1)$ and $P - B = (x - x_2, y - y_2)$.',
          formula: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
        },
        {
          label: 'Recognize the circle',
          explanation: 'Expand: the result has unit coefficients on $x^2$ and $y^2$ and no $xy$ term — the circle signature from the derivation of (4.1). It is a circle, whatever else it is.',
          formula: 'x^2 + y^2 - (x_1 + x_2)x - (y_1 + y_2)y + (x_1x_2 + y_1y_2) = 0',
        },
        {
          label: 'Read centre and radius',
          explanation: 'The linear coefficients sum the given coordinates, so the centre is the MIDPOINT of AB; the radius works out to half the distance AB — Thales’ theorem stated algebraically: AB is a diameter.',
          formula: 'C = \\left(\\tfrac{x_1 + x_2}{2}, \\tfrac{y_1 + y_2}{2}\\right), \\qquad r^2 = \\tfrac{(x_1 - x_2)^2 + (y_1 - y_2)^2}{4}',
        },
        {
          label: 'Confirm on the pinned witness',
          explanation: 'A(1, 2), B(5, 6): the form expands to $x^2 + y^2 - 6x - 8y + 17 = 0$ with centre (3, 4) and $r^2 = (16 + 16)/4 = 8$ — the pinned W5 numbers, reproduced.',
          formula: 'x^2 + y^2 - 6x - 8y + 17 = 0, \\qquad r^2 = 8',
        },
      ],
      result: 'Equation (4.9) is the diameter form — and a corollary rides along: it is the SMALLEST circle through A and B, since any circle through both points has its centre on the perpendicular bisector of AB and therefore radius at least AB/2, with equality only here.',
    },
    {
      kind: 'equation',
      latex: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0 \\qquad \\text{AB as diameter} \\tag{4.9}',
      note: 'The diameter form: no unknowns, the two given points are the whole input. Engine witness W5: endpoints (1, 2) and (5, 6) give x² + y² − 6x − 8y + 17 = 0, centre (3, 4), r² = 8.',
    },
    {
      kind: 'para',
      text: 'Verify the W5 witness point by point, because the diameter form invites a check the other forms cannot offer: any point of the circle should see AB at a right angle, and the pinned witness $P(5, 2)$ makes the test vivid. First the equation: expanding $(x-1)(x-5) + (y-2)(y-6) = 0$ gives $x^2 - 6x + 5 + y^2 - 8y + 12 = 0$, i.e. $x^2 + y^2 - 6x - 8y + 17 = 0$; the general-form reads give centre $(-g, -f) = (3, 4)$ — the midpoint of $(1, 2)$ and $(5, 6)$, as promised — and $r^2 = 9 + 16 - 17 = 8$, which is exactly $(4\\sqrt{2})^2/4$: the radius is half the diameter $AB = \\sqrt{16 + 16} = 4\\sqrt{2}$. Now the right angle: at $P(5, 2)$ the segment to $A(1, 2)$ runs horizontally and the segment to $B(5, 6)$ vertically — perpendicular by inspection, and $P$ satisfies the equation since $25 + 4 - 30 - 16 + 17 = 0$. The figure below draws the whole construction; the right-angle mark sits ON the circumference, which is precisely Thales’ claim.',
    },
    {
      kind: 'figure',
      caption: 'The diameter form on the pinned W5 endpoints A(1, 2), B(5, 6). The violet segment AB is the diameter of length 4√2, C(3, 4) is its midpoint and the centre, and the witness point P(5, 2) displays Thales’ theorem live: PA runs horizontal, PB runs vertical, and the red right-angle mark sits on the circumference. Expanding (x − 1)(x − 5) + (y − 2)(y − 6) = 0 gives the badge equation x² + y² − 6x − 8y + 17 = 0 with r² = 8 — the same circle the general-form reads recover from the coefficients.',
      svg: cg401F5(
        'The diameter form: A(1, 2) and B(5, 6) as diameter endpoints, centre (3, 4), and the right angle at P(5, 2)',
        'A coordinate frame with the circle through A(1, 2) and B(5, 6) centred at C(3, 4); the thick violet diameter AB; the blue segments from the witness point P(5, 2) to A and to B meeting at a red right-angle mark on the circumference; the label recording diameter AB = 4√2; and the badge (x − 1)(x − 5) + (y − 2)(y − 6) = 0, i.e. x² + y² − 6x − 8y + 17 = 0, r² = 8.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the smallest circle through (2, 3) and (6, 7): the diameter costume at work',
      steps: [
        'Minimality first: among all circles through two fixed points, the smallest has the segment joining them as a diameter — any other centre sits off the segment on the perpendicular bisector and pays extra radius, so the diameter circle is the floor, not a guess.',
        'Centre and radius directly: midpoint $\\left(\\tfrac{2+6}{2}, \\tfrac{3+7}{2}\\right) = (4, 5)$; radius half the distance $\\tfrac{1}{2}\\sqrt{16 + 16} = 2\\sqrt{2}$, so $r^2 = 8$.',
        'Write the diameter form (4.9): $(x-2)(x-6) + (y-3)(y-7) = 0$.',
        'Expand: $x^2 - 8x + 12 + y^2 - 10y + 21 = 0$, i.e. $x^2 + y^2 - 8x - 10y + 33 = 0$.',
        'Cross-check through the general form: $g = -4$, $f = -5$, $c = 33$ give $r^2 = 16 + 25 - 33 = 8$ ✓ — the same 8 as the diameter route.',
        'The gap between the points is $\\sqrt{(6-2)^2 + (7-3)^2} = 4\\sqrt{2}$, and that gap IS the diameter: no smaller radius can span both points, no larger one is forced.',
      ],
      answer: 'x² + y² − 8x − 10y + 33 = 0, centre (4, 5), r² = 8, diameter 4√2 — the smallest circle through (2, 3) and (6, 7).',
    },
    {
      kind: 'para',
      text: 'Keep the counting honest, because it explains when the diameter form is the RIGHT costume. Two given points leave one degree of freedom: the centres of all circles through $A$ and $B$ slide along the perpendicular bisector of $AB$, an entire line of candidates. The diameter circle is the member of that line closest to the chord — the minimizer — and Illustration 3 exploited exactly that. The moment a THIRD condition arrives (a third point, a tangent axis, a specified centre line), the family collapses and other costumes take over: three points hand the problem to the next section, and a centre condition turns the perpendicular-bisector slide into a single linear solve, as the ladder’s final question rehearses. Costume choice is the real skill this lesson teaches: the forms are not rivals but tools hung on one wall, and the expert’s first move is always to count degrees of freedom.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THREE-POINT CIRCLES                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Three-Point Circles: Undetermined Coefficients' },
    {
      kind: 'para',
      text: 'Three non-collinear points determine exactly one circle, and the reason is bookkeeping, not mystery: the general form (4.5) has three unknowns $g$, $f$, $c$, and each point planted on the circle donates one linear equation $x^2 + y^2 + 2gx + 2fy + c = -x^2 - y^2$ in those three unknowns. Three points, three linear equations, one solution — provided the points are not collinear, in which case the “circle” degenerates to the line through them (the system’s solution set collapses to a line-pair reading; chapter 3’s pair condition explains why). The method is called undetermined coefficients, and its discipline is worth stating once: SUBSTITUTE FIRST, SIMPLIFY SECOND. Each point produces its equation before any algebra is attempted; the equations are then solved as a linear system — subtract early to kill the constant, back-substitute to finish — and the answer is verified on all three points, always. No determinants are needed; a three-by-three solve by elimination is faster by hand and far less error-prone.',
    },
    {
      kind: 'figure',
      caption: 'The three-point build on the pinned W4 points (0, 0), (4, 0), (0, 3). The triangle is right-angled at O — the coordinate axes are its legs — so the hypotenuse AB from (4, 0) to (0, 3) is a diameter of the circumcircle: the centre C is the midpoint (2, 3/2) and the radius is 5/2, half the hypotenuse length 5. The dashed violet spoke marks the radius, and the badge carries the finished equation x² + y² − 4x − 3y = 0 — the same verdict the undetermined-coefficients computation reaches in Illustration 4’s companion witness below.',
      svg: cg401F4(
        'The three-point circle through (0, 0), (4, 0), (0, 3): right angle at O, hypotenuse AB as diameter, centre (2, 3/2), r = 5/2',
        'A coordinate frame with the triangle O(0, 0), A(4, 0), B(0, 3) shaded lightly, the right-angle mark at O, the circumscribed green circle centred at C(2, 3/2), the dashed amber hypotenuse AB labelled as the diameter of length 5, a dashed violet radius spoke to B labelled r = 5/2, and the badge x² + y² − 4x − 3y = 0.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the circle through (1, 0), (3, 0) and (4, 1): three linear equations, three unknowns',
      steps: [
        'Costume: the general form $x^2 + y^2 + 2gx + 2fy + c = 0$ — three unknowns, and the three points supply three linear conditions (the coefficients of $x^2$ and $y^2$ are already 1, so nothing to scale).',
        'Point (1, 0): $1 + 2g + c = 0$; point (3, 0): $9 + 6g + c = 0$; point (4, 1): $16 + 1 + 8g + 2f + c = 0$.',
        'Subtract the first from the second: $8 + 4g = 0$, so $g = -2$; back-substitute into the first: $c = -1 - 2g = 3$.',
        'The third condition: $17 - 16 + 2f + 3 = 0$, so $2f = -4$ and $f = -2$.',
        'The circle: $x^2 + y^2 - 4x - 4y + 3 = 0$, centre $(-g, -f) = (2, 2)$, $r^2 = g^2 + f^2 - c = 4 + 4 - 3 = 5$, radius $\\sqrt{5}$.',
        'Verify all three points on the finished circle: $(1, 0)$: $1 - 4 + 3 = 0$ ✓; $(3, 0)$: $9 - 12 + 3 = 0$ ✓; $(4, 1)$: $16 + 1 - 16 - 4 + 3 = 0$ ✓ — machine-exact on every witness.',
      ],
      answer: 'x² + y² − 4x − 4y + 3 = 0, centre (2, 2), r² = 5 — determined by three linear equations in g, f, c and verified on all three points.',
    },
    {
      kind: 'para',
      text: 'The pinned W4 witness shows the method’s shortcut twin, and the two roads deserve to be run side by side once. Determine the circle through $(0, 0)$, $(4, 0)$, $(0, 3)$ by undetermined coefficients: the origin forces $c = 0$ instantly; $(4, 0)$ gives $16 + 8g = 0$, so $g = -2$; $(0, 3)$ gives $9 + 6f = 0$, so $f = -3/2$. The circle is $x^2 + y^2 - 4x - 3y = 0$, centre $(2, 3/2)$, $r^2 = 4 + 9/4 = 25/4$, radius $5/2$. Now the shortcut: the triangle’s legs lie ON the axes, so the angle at the origin is $90°$; the angle in a semicircle being right, the hypotenuse from $(4, 0)$ to $(0, 3)$ is a diameter; its midpoint $(2, 3/2)$ is the centre and half its length — the hypotenuse is $\\sqrt{16 + 9} = 5$ by the three-four-five triangle — gives radius $5/2$. Both roads land on the same circle, of course, but the right-angle read took four seconds. Whenever three given points form a right triangle — look for it before computing anything — the hypotenuse is the diameter and the whole determination is two midpoint divisions.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE PARAMETRIC FORM                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Parametric Form' },
    {
      kind: 'para',
      text: 'Every costume so far describes the circle as a SET — all points satisfying one equation. The last costume describes it as a JOURNEY: one moving point $P(\\theta)$, powered by a single angle, sweeping the whole curve as $\\theta$ runs from $0$ to $2\\pi$. The idea is the trigonometric handcuff, and its logic is worth admiring before use. A point of the circle with centre $C(h, k)$ and radius $r$ is at distance exactly $r$ from $C$; the direction from $C$ to the point is some angle $\\theta$; and “distance $r$ in direction $\\theta$” is precisely the vector $(r\\cos\\theta, r\\sin\\theta)$ — cosine and sine were DEFINED as the coordinates of the unit direction, so scaling them by $r$ builds the displacement directly. Boundedness comes free: cosine and sine never leave $[-1, 1]$, so the moving point can never escape the circle, and the Pythagorean identity guarantees it can never fall inside either. One angle, one point, no equation to satisfy.',
    },
    {
      kind: 'derivation',
      title: 'Square-and-add: from the parametric costume back to the Cartesian',
      statement: 'Claim: the parametric equations $x = h + r\\cos\\theta$, $y = k + r\\sin\\theta$ satisfy $(x - h)^2 + (y - k)^2 = r^2$ for every $\\theta$ — and conversely every point of that circle arises from exactly one $\\theta$ in $[0, 2\\pi)$.',
      steps: [
        {
          label: 'Isolate the offsets',
          explanation: 'Subtract the centre coordinates: the offsets from the centre are the radius scaled by cosine and by sine — this is the handcuff written the other way round.',
          formula: 'x - h = r\\cos\\theta, \\qquad y - k = r\\sin\\theta',
        },
        {
          label: 'Square and add',
          explanation: 'The Pythagorean identity $\\cos^2\\theta + \\sin^2\\theta = 1$ collapses the sum — this single move is why the parametrization works, and why eliminating $\\theta$ from ANY circle parametrization starts with square-and-add.',
          formula: '(x - h)^2 + (y - k)^2 = r^2(\\cos^2\\theta + \\sin^2\\theta) = r^2',
        },
        {
          label: 'Check the converse',
          explanation: 'Any point $(x, y)$ of the circle determines its angle through $\\cos\\theta = (x-h)/r$ and $\\sin\\theta = (y-k)/r$, and the two values agree on exactly one $\\theta$ in $[0, 2\\pi)$: the parametrization visits every point exactly once — a journey, not an overcount.',
          formula: '\\cos\\theta = \\tfrac{x - h}{r}, \\quad \\sin\\theta = \\tfrac{y - k}{r}, \\quad \\theta \\in [0, 2\\pi)',
        },
      ],
      result: 'Equation (4.10) parametrizes any circle. On the pinned W1 circle it reads P(θ) = (3 + 5cos θ, −2 + 5sin θ), with P(π/2) = (3, 3) — the top point — and P(π) = (−2, −2) — the leftmost point — matching the witnesses of the anatomy figure exactly.',
    },
    {
      kind: 'equation',
      latex: 'x = h + r\\cos\\theta, \\quad y = k + r\\sin\\theta \\qquad \\text{(general circle: } x = -g + r\\cos\\theta, \\; y = -f + r\\sin\\theta\\text{)} \\tag{4.10}',
      note: 'The parametric form: θ is the angle at the CENTRE from the positive x-direction. Engine witnesses W7: on the W1 circle, P(π/2) = (3, 3), P(π) = (−2, −2), P(60°) = (11/2, −2 + 5√3/2) with (5/2)² + (5√3/2)² = 25.',
    },
    {
      kind: 'para',
      text: 'Now the pinned witness, evaluated with the care the costume deserves. On the W1 circle, $P(\\theta) = (3 + 5\\cos\\theta, -2 + 5\\sin\\theta)$. At $\\theta = \\pi/2$: cosine vanishes and sine is $1$, so $P = (3, -2 + 5) = (3, 3)$ — the top point, already familiar from the anatomy figure. At $\\theta = \\pi$: cosine is $-1$, sine vanishes, so $P = (3 - 5, -2) = (-2, -2)$ — the leftmost point, the third familiar witness. At $\\theta = 60°$: $5\\cos 60° = 5/2$ and $5\\sin 60° = 5\\sqrt{3}/2$, so $P = (11/2, -2 + 5\\sqrt{3}/2)$. The distance check is the Pythagorean identity in numbers: the offsets are $(5/2, 5\\sqrt{3}/2)$ and their squared length is $(5/2)^2 + (5\\sqrt{3}/2)^2 = 25/4 + 75/4 = 100/4 = 25 = r^2$ — the point sits exactly on the rim. Notice the honest division of labour: the centre’s coordinates ride along unchanged, and the trigonometry happens entirely in the offsets. That structure is what the figure below draws, and it is the picture to keep in your head whenever a parametric point must be plotted by hand.',
    },
    {
      kind: 'figure',
      caption: 'The parametric wheel on the W1 circle: P(θ) = (3 + 5cos θ, −2 + 5sin θ), with θ measured at the centre from the dashed reference direction. Three pinned spokes are drawn with their angle arcs — θ = 60° to (11/2, −2 + 5√3/2), θ = π/2 to the top point (3, 3), θ = π to the leftmost point (−2, −2) — and the bottom strip verifies the 60° spoke by Pythagoras: (5/2)² + (5√3/2)² = 25. The figure anchors the costume’s most persistent warning: θ lives at the centre, never at the origin.',
      svg: cg401F6(
        'The parametric wheel: three spokes at 60°, 90° and 180° from the centre (3, −2) of the W1 circle',
        'A coordinate frame with the W1 circle centred (3, −2) of radius 5; a dashed grey reference ray from the centre along the positive x-direction; three amber spokes at 60, 90 and 180 degrees with red angle arcs between each spoke and the reference; blue dots and labels at P(60°) = (11/2, −2 + 5√3/2), P(π/2) = (3, 3) and P(π) = (−2, −2); the parametric badge x = 3 + 5cosθ, y = −2 + 5sinθ; and a bottom strip recording (5/2)² + (5√3/2)² = 25.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the 60° point on x² + y² − 6x − 8y = 0: the parametric costume on a new circle',
      steps: [
        'Read the circle first: $x^2 + y^2 - 6x - 8y = 0$ has centre $(3, 4)$ and $r = \\sqrt{9 + 16} = 5$ by Equation (4.6) — Illustration 2’s circle, met again in a new costume.',
        'Write the parametrization (4.10): $P(\\theta) = (3 + 5\\cos\\theta, \\; 4 + 5\\sin\\theta)$.',
        'At $\\theta = 60°$: $5\\cos 60° = 5/2$ and $5\\sin 60° = 5\\sqrt{3}/2$, so $P(60°) = \\left(\\tfrac{11}{2}, \\; 4 + \\tfrac{5\\sqrt{3}}{2}\\right)$.',
        'Distance check from the centre: $\\left(\\tfrac{5}{2}\\right)^2 + \\left(\\tfrac{5\\sqrt{3}}{2}\\right)^2 = \\tfrac{25}{4} + \\tfrac{75}{4} = \\tfrac{100}{4} = 25 = r^2$ — exactly on the rim.',
        'Cartesian check: substituting into $x^2 + y^2 - 6x - 8y$ leaves $65 + 20\\sqrt{3} - 33 - 32 - 20\\sqrt{3} = 0$ ✓ — the radical part and the rational part cancel separately, machine-exact.',
        'One machine, many circles: the same computation on the W1 circle delivered the pinned $P(60°) = \\left(\\tfrac{11}{2}, -2 + \\tfrac{5\\sqrt{3}}{2}\\right)$ — only the centre’s coordinates changed hands.',
      ],
      answer: 'P(60°) = (11/2, 4 + 5√3/2) on x² + y² − 6x − 8y = 0, sitting exactly 5 units from the centre (3, 4) and satisfying the Cartesian equation exactly.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'θ is the angle at the CENTRE, not at the origin',
      text: 'The single most common parametric error is measuring θ from the origin — the habit of the unit circle x² + y² = r², where centre and origin coincide and the distinction dissolves. The moment the centre moves off the origin (W1’s is at (3, −2); Illustration 5’s is at (3, 4)), θ is measured at THAT point, from the positive x-direction through it. Check with the pinned values: P(π/2) on the W1 circle is (3, 3), which is NOT on the y-axis ray from the origin at 90° — it is on the vertical ray from (3, −2). When a question supplies “the point at angle θ”, draw the centre first, the reference ray second, and only then the spoke; when a question asks for the angle of a given point, subtract the centre’s coordinates before reaching for arctangent. Every wheel in this chapter turns about its own hub.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE FORMS REGISTER                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Forms Register: One Circle, Six Costumes' },
    {
      kind: 'para',
      text: 'The lesson’s six forms are one object in six costumes, and the closing duty — the chapter-3 habit — is assembly: put them on one wall, with the conditions that summon each. The register below is the lesson in a table. Read its last column as a decision procedure: identify what the problem GIVES and what it ASKS, count the degrees of freedom, and the correct costume selects itself. Two conversions deserve special fluency because every later section of this chapter runs them silently: centre–radius to general (expand; the constant is $h^2 + k^2 - r^2$) and general to centre–radius (complete the square, Equation (4.6)). A circle problem that feels stuck is almost always a circle wearing the wrong costume for the question being asked.',
    },
    {
      kind: 'table',
      caption: 'The forms register — six costumes of the circle, what each reads off, and when to reach for it',
      head: ['Costume', 'Equation', 'Reads off directly', 'Reach for it when'],
      rows: [
        ['centre–radius', '(x − h)² + (y − k)² = r²', 'centre and radius, visibly', 'the centre or radius is given or asked (W1: (3, −2), r = 5)'],
        ['origin-centred', 'x² + y² = r²', 'a clean constant radius', 'the centre is the origin; homogenization and symmetry work'],
        ['touching both axes', '(x − a)² + (y − a)² = a²', 'one unknown a runs everything', 'the circle touches both axes (W2: (4, 4), r = 4)'],
        ['touching one axis', '(x − α)² + (y − β)² = β²', 'radius = |β| (or |α|)', 'one axis is touched (W3: centre (5, 3), r = 3)'],
        ['general form', 'x² + y² + 2gx + 2fy + c = 0', 'centre (−g, −f), r² = g² + f² − c', 'data must be solved linearly: three points, conditions, parameter hunts'],
        ['diameter form', '(x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0', 'AB as diameter, centre = midpoint', 'two points and the smallest radius (W5; Illustration 3)'],
        ['parametric', 'x = h + r cos θ, y = k + r sin θ', 'a moving point P(θ)', 'loci, motion, trigonometric points (W7; Illustration 5)'],
      ],
    },
    {
      kind: 'para',
      text: 'Where the chapter goes next, and what this lesson stockpiles for it. Section 4.2 interrogates POSITION: for a point and a circle it computes the value $S_1$ of the general form at the point, whose sign places the point inside, on or outside the curve — the trichotomy of this lesson, transplanted from the equation as a whole to a single point — and from it the length of a tangent, the maximum and minimum distances, and the chord lengths of cutting lines. Section 4.3 builds tangents and normals on top of the point-forms; 4.4 sets two circles side by side, where the general form’s three-number costume makes the radical axis a subtraction; 4.5 closes with orthogonal and coaxal systems, where the point circles of this lesson’s trichotomy return as limiting points. Every one of those sections opens by converting its data INTO one of today’s costumes — usually the general form, because three honest numbers are the easiest things to subtract, equate and solve. The costume fluency you built here is not lesson-local; it is the chapter’s operating system.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'This lesson is the chapter’s formula engine, and the examinations test it three ways. Direct construction: “find the circle passing through…”, “touching the axes…”, “with centre on the line…” — the undetermined-coefficients solve and the touching-axis geometry of Illustrations 1 and 4. Reading and classification: given an equation, extract centre, radius and the reality verdict — the trichotomy witnesses (point circle at (2, −3); r² = −6 imaginary) are the exact shape of multiple-choice traps, where one option is √6 quoted as a radius. Conversion fluency: parametric to Cartesian by square-and-add, Cartesian to parametric by centre-plus-offsets, and the intercept reads 2√(g² − c), 2√(f² − c). The classic lost marks, all rehearsed to refusal above and in the ladder below: forgetting the second root of the touching-both-axes quadratic; quoting a radius from a negative radicand; measuring the parametric angle at the origin; and skipping the final verification of the finished circle on its given points.',
    },

    /* -------------------------------------------------------------- */
    /* 8. THE VOCABULARY REGISTER                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Circle', def: 'The locus of a point whose distance from a fixed centre remains equal to a positive constant, the radius; its defining sentence CP = r squares to the centre–radius form.' },
        { term: 'Centre–radius form', def: 'The equation (x − h)² + (y − k)² = r²: the definition turned into algebra, with the centre and radius visible on its face.' },
        { term: 'Concentric circles', def: 'Circles sharing a centre and differing in radius; the nested family (x − h)² + (y − k)² = constant for varying constants.' },
        { term: 'Touching a coordinate axis', def: 'Meeting it at exactly one point: the radius equals the perpendicular distance from the centre to that axis — |β| for the x-axis, |α| for the y-axis.' },
        { term: 'Both-axes circle', def: 'A circle touching both axes: centre (a, a) up to sign, radius |a|, equation (x − a)² + (y − a)² = a² with one unknown running everything.' },
        { term: 'The general form', def: 'x² + y² + 2gx + 2fy + c = 0 — equal unit coefficients on x² and y², no xy term, three free numbers g, f, c in which all determination problems are linear.' },
        { term: 'Point circle', def: 'The case r² = g² + f² − c = 0: the equation collapses to (x + g)² + (y + f)² = 0 and represents the single point (−g, −f) — a radius-zero circle, legitimate in every family.' },
        { term: 'Imaginary circle', def: 'The case r² < 0: a sum of two squares minus a positive constant is never zero, so no real point satisfies the equation and no real circle exists — the honest verdict, not an error.' },
        { term: 'The reality trichotomy', def: 'One sign, three verdicts: g² + f² − c positive, zero or negative according as the equation is a real circle, a point circle, or nothing real at all.' },
        { term: 'Axis intercepts', def: 'The lengths cut on the axes: 2√(g² − c) on the x-axis and 2√(f² − c) on the y-axis; a zero value reports tangency, a negative radicand reports the axis is missed.' },
        { term: 'The diameter form', def: '(x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0: the circle with AB as diameter, from Thales’ theorem via the vanishing dot product; the smallest circle through A and B.' },
        { term: 'Undetermined coefficients', def: 'The three-point method: plant each point in the general form to get three linear equations in g, f, c; solve by elimination; verify on all three points.' },
        { term: 'The parametric form', def: 'x = h + r cos θ, y = k + r sin θ: one moving point P(θ), the angle θ measured at the centre from the positive x-direction; square-and-add recovers the Cartesian equation.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. THE QUIZ                                                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The circle x² + y² − 6x + 4y − 12 = 0 has centre and radius',
          options: ['centre (−3, 2), radius 5', 'centre (3, −2), radius 13', 'centre (3, −2), radius 25', 'centre (6, −4), radius 5', 'centre (3, −2), radius 5'],
          answer: 4,
          explain: 'From the general form: 2g = −6 so g = −3, 2f = 4 so f = 2, c = −12; the centre is (−g, −f) = (3, −2) and r² = g² + f² − c = 9 + 4 + 12 = 25, so r = 5. Option 0 reads (g, f) directly instead of negating — the centre is (−g, −f). Option 1 drops the constant: 9 + 4 = 13 forgets that c = −12 ADDS 12 to the radicand. Option 2 quotes r² = 25 as if it were the radius. Option 3 reads the linear coefficients 6 and 4 (doubled) as the centre’s coordinates. Only option 4 negates g and f and takes the square root of the full radicand — and the witness point (7, 1) confirms it: 49 + 1 − 42 + 4 − 12 = 0.',
        },
        {
          q: 'A circle in the first quadrant touches both coordinate axes and passes through (2, 1). Its possible radii are',
          options: ['1 only — the smaller circle, centre (1, 1)', '5 only — the larger circle, centre (5, 5)', '1 or 5 — two such circles exist', '2 only, with centre (2, 2)', 'no such circle exists'],
          answer: 2,
          explain: 'The both-axes costume (x − a)² + (y − a)² = a² with the point (2, 1) gives (2 − a)² + (1 − a)² = a², which collapses to a² − 6a + 5 = 0, i.e. (a − 1)(a − 5) = 0: two roots, radii 1 and 5, and both verify — (2 − 1)² + (1 − 1)² = 1 and (2 − 5)² + (1 − 5)² = 25. Option 0 and option 1 each stop at one root: the quadratic is entitled to both, and the discriminant 36 − 20 = 16 > 0 certifies two genuine circles. Option 3 invents the centre (2, 2), whose circle does not pass through (2, 1) — (2 − 2)² + (1 − 2)² = 1 ≠ 4. Option 4 denies what the two verifications just proved. Only option 2 reports the whole root set.',
        },
        {
          q: 'The equation x² + y² + 2x − 2y + 8 = 0 represents',
          options: ['a real circle, centre (−1, 1), radius 8', 'an imaginary circle: r² = 1 + 1 − 8 = −6, so no real circle exists', 'a point circle at (−1, 1)', 'a real circle, centre (1, −1), radius √6', 'a pair of straight lines'],
          answer: 1,
          explain: 'Here g = 1, f = −1, c = 8, so r² = g² + f² − c = 1 + 1 − 8 = −6 < 0: a sum of two squares minus 6 is never zero, and the honest verdict is that no real circle exists. Option 0 quotes c = 8 as if it were r² and ignores the sign test entirely. Option 2 claims the point-circle case, but r² = 0 fails here — the radicand is −6, not 0. Option 3 commits two errors at once: the centre is (−g, −f) = (−1, 1), not (1, −1), and √6 would be the radius of a circle whose radicand is +6, not −6. Option 4 misreads degeneracy: a pair of lines needs the pair condition of chapter 3, and this equation has no real points at all, let alone lines of them. Only option 1 runs the trichotomy before speaking.',
        },
        {
          q: 'The circle having the segment from A(1, 2) to B(5, 6) as a diameter is',
          options: ['x² + y² − 6x − 8y = 0', 'x² + y² − 6x − 8y + 25 = 0', 'x² + y² − 6x − 8y + 17 = 0', 'x² + y² + 6x + 8y + 17 = 0', 'x² + y² − 4x − 8y + 17 = 0'],
          answer: 2,
          explain: 'The diameter form (x − 1)(x − 5) + (y − 2)(y − 6) = 0 expands to x² − 6x + 5 + y² − 8y + 12 = 0, i.e. x² + y² − 6x − 8y + 17 = 0, with centre the midpoint (3, 4) and r² = 9 + 16 − 17 = 8 — half of AB² = 32. Option 0 forgets the constant: it is the circle of radius 5 through the origin (Illustration 2’s circle), not this one. Option 1 uses r² = 25 as if the diameter were 10; the true diameter is AB = 4√2. Option 3 flips the signs of the linear terms, placing the centre at (−3, −4) — the midpoint neither of A nor of B. Option 4 halves the x-coefficient: the centre’s x-coordinate must be (1 + 5)/2 = 3, not 2. Only option 2 keeps the midpoint centre, the full linear sums and the constant 5 + 12 = 17.',
        },
        {
          q: 'On the circle x² + y² − 6x − 8y = 0, the parametric point at θ = 60° is',
          options: ['(8, 9)', '(11/2, 5√3/2)', '(11/2, 4 − 5√3/2)', '(11/2, 4 + 5√3/2)', '(1/2, 4 + 5√3/2)'],
          answer: 3,
          explain: 'The circle has centre (3, 4) and r = 5, so P(θ) = (3 + 5cos θ, 4 + 5sin θ); at 60° the offsets are 5cos 60° = 5/2 and 5sin 60° = 5√3/2, giving (11/2, 4 + 5√3/2) — and the Pythagorean check (5/2)² + (5√3/2)² = 25 confirms the point sits on the rim. Option 0 adds the radius to each coordinate instead of adding r·cos θ and r·sin θ. Option 1 drops the centre’s y-offset 4 — the trigonometry happens in the offsets, the centre rides along. Option 2 flips the sign of the sine term, which is the point at θ = 300°, not 60°. Option 4 subtracts the x-offset (3 − 5/2) — cosine is positive at 60°. Only option 3 keeps both offsets positive and both centre coordinates in place.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE EXERCISES — the ladder L1 to L5                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — eleven questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the centre–radius equation of the circle with centre (2, −1) and radius 3; expand it into the general form x² + y² + 2gx + 2fy + c = 0; and state its g, f, c and r².',
              solution: [
                'The centre–radius form (4.1) reads directly: $(x - 2)^2 + (y + 1)^2 = 9$ — the centre (2, −1) enters with opposite signs, the radius squares on the right.',
                'Expand: $x^2 - 4x + 4 + y^2 + 2y + 1 = 9$ collects to $x^2 + y^2 - 4x + 2y - 4 = 0$.',
                'Read the coefficients: $2g = -4$ so $g = -2$; $2f = 2$ so $f = 1$; $c = -4$.',
                'Consistency check: $r^2 = g^2 + f^2 - c = 4 + 1 + 4 = 9$ — exactly the given $3^2$, so the two costumes agree.',
              ],
              answer: '(x − 2)² + (y + 1)² = 9, i.e. x² + y² − 4x + 2y − 4 = 0 with g = −2, f = 1, c = −4, r² = 9.',
            },
            {
              q: 'Read the centre and radius of x² + y² + 8x − 6y = 0 from the general form, then verify that the point (1, 3) lies on the circle.',
              solution: [
                'Coefficients: $2g = 8$ so $g = -4$; $2f = -6$ so $f = -3$; $c = 0$.',
                'The reads (4.6): centre $(-g, -f) = (-4, 3)$ and $r^2 = g^2 + f^2 - c = 16 + 9 - 0 = 25$, so $r = 5$.',
                'Completed-square confirmation: $(x + 4)^2 + (y - 3)^2 = 25$ — the same circle in the centre–radius costume.',
                'Verify the point: at $(1, 3)$ the equation gives $1 + 9 + 8 - 18 - 0 = 0$ ✓ — the point lies on the circle, and indeed on its horizontal diameter through the centre $(-4, 3)$.',
              ],
              answer: 'Centre (−4, 3), radius 5; the point (1, 3) satisfies the equation exactly.',
            },
            {
              q: 'Classify each equation as a real circle, a point circle or imaginary, computing r² = g² + f² − c in each case: (i) x² + y² − 2x + 4y − 4 = 0, (ii) x² + y² − 2x + 4y + 5 = 0, (iii) x² + y² − 2x + 4y + 9 = 0.',
              solution: [
                'All three share $g = -1$, $f = 2$ — centre $(1, -2)$ throughout; only the constant moves.',
                '(i): $r^2 = 1 + 4 - (-4) = 9 > 0$ — a real circle, centre $(1, -2)$, radius 3.',
                '(ii): $r^2 = 1 + 4 - 5 = 0$ — a point circle at $(1, -2)$, the equation collapsing to $(x - 1)^2 + (y + 2)^2 = 0$.',
                '(iii): $r^2 = 1 + 4 - 9 = -4 < 0$ — imaginary: no real point satisfies it.',
                'The lesson of the triple: the same centre supports all three verdicts — the constant $c$ slides the trichotomy, exactly as the parameter hunt of the L2 rung below exploits.',
              ],
              answer: '(i) real, r = 3; (ii) point circle at (1, −2); (iii) imaginary, r² = −4 — same centre (1, −2) in all three.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A circle in the first quadrant touches both coordinate axes and has radius 7. Write its equation, name its points of contact with the axes, and verify each contact by substitution.',
              solution: [
                'The both-axes costume (4.3): centre $(7, 7)$, radius 7 — $(x - 7)^2 + (y - 7)^2 = 49$.',
                'Expand: $x^2 - 14x + 49 + y^2 - 14y + 49 = 49$, i.e. $x^2 + y^2 - 14x - 14y + 49 = 0$.',
                'Contacts: the dropped perpendiculars land at $(7, 0)$ on the x-axis and $(0, 7)$ on the y-axis — the radius equals the centre coordinate.',
                'Verify $(7, 0)$: $49 + 0 - 98 - 0 + 49 = 0$ ✓; verify $(0, 7)$: $0 + 49 - 0 - 98 + 49 = 0$ ✓.',
                'General-form cross-check: $g = f = -7$, $c = 49$, so $r^2 = 49 + 49 - 49 = 49$ ✓ — the reads agree with the construction.',
              ],
              answer: 'x² + y² − 14x − 14y + 49 = 0, centre (7, 7), r = 7, touching at (7, 0) and (0, 7).',
            },
            {
              q: 'Determine every value of k for which x² + y² − 4x + 6y + k = 0 represents (i) a real circle, (ii) a point circle, (iii) no real circle; for the point-circle case, name the point.',
              solution: [
                'Coefficients: $g = -2$, $f = 3$, constant $k$ — centre $(-g, -f) = (2, -3)$ for every $k$.',
                'The radicand: $r^2 = g^2 + f^2 - c = 4 + 9 - k = 13 - k$ — one linear function of $k$ runs the whole trichotomy.',
                '(i) real: $13 - k > 0$, i.e. $k < 13$.',
                '(ii) point circle: $13 - k = 0$, i.e. $k = 13$ — and the point is the centre itself, $(2, -3)$.',
                '(iii) imaginary: $13 - k < 0$, i.e. $k > 13$ — no real circle.',
                'Sanity check at the boundary: at $k = 13$ the equation reads $(x - 2)^2 + (y + 3)^2 = 0$, whose only solution is $(2, -3)$ ✓.',
              ],
              answer: 'Real for k < 13; point circle (2, −3) at k = 13; imaginary for k > 13.',
            },
            {
              q: 'A circle passes through (0, 0), (5, 0) and (0, 12). Determine it by undetermined coefficients, compute its centre and radius, and confirm both axis intercepts against the intercept formula.',
              solution: [
                'Costume: $x^2 + y^2 + 2gx + 2fy + c = 0$. The origin forces $c = 0$ instantly.',
                'Point (5, 0): $25 + 10g = 0$, so $g = -5/2$; point (0, 12): $144 + 24f = 0$, so $f = -6$.',
                'The circle: $x^2 + y^2 - 5x - 12y = 0$, centre $(5/2, 6)$, $r^2 = 25/4 + 36 = 169/4$, radius $13/2$ — the five-twelve-thirteen triangle half-scaled.',
                'x-intercepts: $y = 0$ gives $x^2 - 5x = 0$, roots $0$ and $5$ — meeting points $(0, 0)$ and $(5, 0)$; the formula agrees: $2\\sqrt{g^2 - c} = 2\\sqrt{25/4} = 5$ ✓.',
                'y-intercepts: $x = 0$ gives $y^2 - 12y = 0$, roots $0$ and $12$; and $2\\sqrt{f^2 - c} = 2\\sqrt{36} = 12$ ✓.',
                'The right-angle shortcut also saw this coming: the triangle at the origin is right-angled, so the hypotenuse from $(5, 0)$ to $(0, 12)$ — length 13 — is a diameter, centre its midpoint $(5/2, 6)$, radius $13/2$ ✓.',
              ],
              answer: 'x² + y² − 5x − 12y = 0, centre (5/2, 6), r = 13/2; intercepts 5 and 12, both confirmed by the intercept formula.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A circle touches the y-axis and its centre lies on the line y = 2. It passes through the point (3, 4). Determine the circle completely, name its point of contact with the y-axis, and verify the tangency by substitution.',
              figures: [
                {
                  caption: 'The construction of the L3 question: the centre rides on y = 2, the radius equals the centre’s x-coordinate a because the y-axis is touched, and the point (3, 4) fixes a = 13/6. The two amber spokes show both distances equal to the radius 13/6, and the double root (y − 2)² = 0 at x = 0 confirms the tangency at (0, 2).',
                  svg: cg401QF1(
                    'Solution diagram: the circle touching the y-axis with centre on y = 2 through (3, 4), contact (0, 2)',
                    'A coordinate frame with the circle of radius 13/6 centred at (13/6, 2); a dashed light centre-line y = 2; an amber radius from the centre to the contact (0, 2) with a right-angle mark against the y-axis; a second amber radius to the point (3, 4); and the badge x² + y² − (13/3)x − 4y + 4 = 0 recording the finished circle.',
                  ),
                },
              ],
              solution: [
                'Costume: centre $(a, 2)$ on the line $y = 2$; touching the y-axis forces the radius to equal the centre’s x-coordinate: $r = a$ (the first-quadrant sign pattern, since the point $(3, 4)$ sits to the right).',
                'The point condition: $(3 - a)^2 + (4 - 2)^2 = a^2$, i.e. $a^2 - 6a + 9 + 4 = a^2$.',
                'Solve: $-6a + 13 = 0$, so $a = 13/6$ — a single root this time, because the $a^2$ terms cancelled: the point sits at the same height as no tangency ambiguity.',
                'The circle: $(x - 13/6)^2 + (y - 2)^2 = (13/6)^2$, expanding to $x^2 + y^2 - \\tfrac{13}{3}x - 4y + 4 = 0$.',
                'Contact and tangency check: at $x = 0$ the equation leaves $y^2 - 4y + 4 = (y - 2)^2 = 0$ — a DOUBLE root at $(0, 2)$: the y-axis touches, exactly as demanded.',
                'Verify the point: $(3, 4)$ gives $9 + 16 - 13 - 16 + 4 = 0$ ✓; and the reads: $g = -13/6$, $f = -2$, $c = 4$ give $r^2 = 169/36 + 4 - 4 = 169/36 = (13/6)^2$ ✓.',
              ],
              answer: 'x² + y² − (13/3)x − 4y + 4 = 0, centre (13/6, 2), radius 13/6, touching the y-axis at (0, 2).',
            },
            {
              q: 'Find the circle through (0, 0), (4, 2) and (2, 4), and compute its centre and radius.',
              solution: [
                'Costume: $x^2 + y^2 + 2gx + 2fy + c = 0$; the origin forces $c = 0$.',
                'Point (4, 2): $16 + 4 + 8g + 4f = 0$, i.e. $2g + f = -5$; point (2, 4): $4 + 16 + 4g + 8f = 0$, i.e. $g + 2f = -5$.',
                'Subtract the two: $g - f = 0$, so $g = f$ by the symmetry of the data — the third point is the mirror of the second across $y = x$.',
                'Then $3g = -5$, so $g = f = -5/3$: the circle is $x^2 + y^2 - \\tfrac{10}{3}x - \\tfrac{10}{3}y = 0$.',
                'Reads: centre $(5/3, 5/3)$ — on the mirror line $y = x$, as the symmetry promised — and $r^2 = 25/9 + 25/9 = 50/9$, radius $\\tfrac{5\\sqrt{2}}{3}$.',
                'Verify: $(4, 2)$ gives $20 - \\tfrac{40}{3} - \\tfrac{20}{3} = 20 - 20 = 0$ ✓, and $(2, 4)$ by the same symmetry ✓.',
              ],
              answer: 'x² + y² − (10/3)x − (10/3)y = 0, centre (5/3, 5/3), r = 5√2⁄3.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find the circle of smallest radius that passes through (1, 5) and (5, −1); justify the minimality, and verify both points on your circle.',
              solution: [
                'Minimality: any circle through two fixed points has its centre on the perpendicular bisector of the joining segment, and its radius squared is $(AB/2)^2 + d^2$ where $d$ is the centre’s distance from the segment’s midpoint — minimized at $d = 0$, the diameter circle.',
                'Centre: the midpoint $\\left(\\tfrac{1+5}{2}, \\tfrac{5-1}{2}\\right) = (3, 2)$.',
                'Radius: half the distance $\\tfrac{1}{2}\\sqrt{16 + 36} = \\tfrac{\\sqrt{52}}{2} = \\sqrt{13}$, so $r^2 = 13$.',
                'The diameter form (4.9): $(x - 1)(x - 5) + (y - 5)(y + 1) = 0$, expanding to $x^2 - 6x + 5 + y^2 - 4y - 5 = 0$, i.e. $x^2 + y^2 - 6x - 4y = 0$.',
                'Verify $(1, 5)$: $1 + 25 - 6 - 20 = 0$ ✓; verify $(5, -1)$: $25 + 1 - 30 + 4 = 0$ ✓.',
                'General-form cross-check: $g = -3$, $f = -2$, $c = 0$ give $r^2 = 9 + 4 = 13$ ✓ — the same 13 as the diameter route.',
              ],
              answer: 'x² + y² − 6x − 4y = 0, centre (3, 2), r = √13 — the diameter circle, hence the smallest.',
            },
            {
              q: 'For the circle x² + y² − 8x − 4y + 12 = 0: compute the centre and radius, find its x-intercepts and their length, and investigate its y-intercepts honestly.',
              figures: [
                {
                  caption: 'The graph of the L4 question: the circle cuts the x-axis at (2, 0) and (6, 0) — chord length 4, which is 2√(g² − c) = 2√4 — and misses the y-axis entirely, the horizontal gap of 4 from centre (4, 2) exceeding the radius 2√2 ≈ 2.83. The negative radicand f² − c = 4 − 12 is this picture in algebra.',
                  svg: cg401QF2(
                    'Solution diagram: the circle x² + y² − 8x − 4y + 12 = 0 cutting the x-axis at (2, 0) and (6, 0) and missing the y-axis',
                    'A coordinate frame with the circle centred (4, 2) of radius 2√2; amber radius spokes from the centre to both x-axis contacts; a dashed blue chord on the x-axis labelled length 4 = 2√(g² − c); a red dashed segment marking the gap between the y-axis and the circle’s left edge; and a bottom strip recording r² = 8 and f² − c < 0.',
                  ),
                },
              ],
              solution: [
                'Reads first: $g = -4$, $f = -2$, $c = 12$ — centre $(4, 2)$, $r^2 = 16 + 4 - 12 = 8$, radius $2\\sqrt{2} \\approx 2.83$.',
                'x-intercepts: put $y = 0$: $x^2 - 8x + 12 = 0$, i.e. $(x - 2)(x - 6) = 0$ — the circle meets the x-axis at $(2, 0)$ and $(6, 0)$.',
                'The intercept formula (4.7): $2\\sqrt{g^2 - c} = 2\\sqrt{16 - 12} = 4$ — the distance from $(2, 0)$ to $(6, 0)$ ✓.',
                'y-intercepts, honestly: put $x = 0$: $y^2 - 4y + 12 = 0$ has discriminant $16 - 48 = -32 < 0$ — no real roots, no y-intercepts.',
                'The formula agrees: $f^2 - c = 4 - 12 = -8 < 0$, so $2\\sqrt{f^2 - c}$ is imaginary — the circle never reaches the y-axis.',
                'Geometry confirms: the centre $(4, 2)$ sits 4 units from the y-axis while the radius is only $2\\sqrt{2} \\approx 2.83$ — a gap of $4 - 2.83 > 0$, the same miss reported three ways.',
              ],
              answer: 'Centre (4, 2), r = 2√2; x-intercepts (2, 0) and (6, 0) of length 4; no y-intercepts (f² − c < 0).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Determine every circle passing through (2, 3) and (6, 7) whose centre lies on the x-axis; verify both points on your circle, state its radius, and explain why exactly one such circle exists.',
              figures: [
                {
                  caption: 'The uniqueness picture for the L5 question: the centre of any circle through (2, 3) and (6, 7) lies on the perpendicular bisector y = −x + 9 (dashed); demanding the x-axis selects the single meeting point (9, 0). Both amber spokes have length √58, and the finished equation is x² + y² − 18x + 23 = 0.',
                  svg: cg401QF3(
                    'Solution diagram: the unique circle through (2, 3) and (6, 7) centred on the x-axis at (9, 0)',
                    'A coordinate frame with the large circle centred (9, 0) of radius √58; the dashed perpendicular bisector y = −x + 9 passing through the chord midpoint (4, 5) and meeting the x-axis exactly at the centre; amber radius spokes from (9, 0) to both given points; blue dots at (2, 3) and (6, 7); and the badge x² + y² − 18x + 23 = 0.',
                  ),
                },
              ],
              solution: [
                'Set the centre $(h, 0)$ on the x-axis and equate the two squared distances: $(h - 2)^2 + 9 = (h - 6)^2 + 49$.',
                'Expand: $h^2 - 4h + 4 + 9 = h^2 - 12h + 36 + 49$ — the $h^2$ terms cancel, leaving $8h = 72$, so $h = 9$. One root: the circle is unique.',
                'Radius: $r^2 = (9 - 2)^2 + 9 = 58$, so $r = \\sqrt{58}$.',
                'The equation: $(x - 9)^2 + y^2 = 58$, expanding to $x^2 + y^2 - 18x + 81 - 58 = 0$, i.e. $x^2 + y^2 - 18x + 23 = 0$.',
                'Verify $(2, 3)$: $4 + 9 - 36 + 23 = 0$ ✓; verify $(6, 7)$: $36 + 49 - 108 + 23 = 0$ ✓.',
                'Why unique, geometrically: the centre must lie on the perpendicular bisector of the chord from $(2, 3)$ to $(6, 7)$ — the line $y = -x + 9$ through the midpoint $(4, 5)$ — and on the x-axis; two non-parallel lines meet exactly once, at $(9, 0)$. The algebra’s cancelled $h^2$ and the geometry’s single intersection are the same fact.',
              ],
              answer: 'x² + y² − 18x + 23 = 0, centre (9, 0), r = √58 — unique, because the perpendicular bisector y = −x + 9 meets the x-axis exactly once.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. THE FORMULA CARDS                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The centre–radius form',
      latex: '(x - h)^2 + (y - k)^2 = r^2',
      note: 'The definition turned into algebra; expands to x² + y² − 2hx − 2ky + h² + k² − r² = 0. Witness: centre (3, −2), r = 5 gives x² + y² − 6x + 4y − 12 = 0.',
    },
    {
      kind: 'formula',
      name: 'The general form and its reads',
      latex: 'x^2 + y^2 + 2gx + 2fy + c = 0: \\quad C(-g, -f), \\;\\; r^2 = g^2 + f^2 - c',
      note: 'Equal unit coefficients on x² and y², no xy term. Complete the square to (x + g)² + (y + f)² = g² + f² − c; check the sign of the radicand before naming the radius.',
    },
    {
      kind: 'formula',
      name: 'The reality trichotomy',
      latex: 'g^2 + f^2 - c > 0:\\; \\text{real}; \\quad = 0:\\; \\text{point circle}; \\quad < 0:\\; \\text{no real circle}',
      note: 'Witnesses: x² + y² − 4x + 6y + 13 = 0 is the point circle (2, −3); x² + y² + 2x − 2y + 8 = 0 is imaginary with r² = −6.',
    },
    {
      kind: 'formula',
      name: 'Axis intercepts',
      latex: '\\text{x-axis: } 2\\sqrt{g^2 - c}, \\qquad \\text{y-axis: } 2\\sqrt{f^2 - c}',
      note: 'Root difference after putting y = 0 (or x = 0); zero means the axis is touched, a negative radicand means it is missed. Witness: 6 and 8 on x² + y² − 6x − 8y = 0.',
    },
    {
      kind: 'formula',
      name: 'The diameter form',
      latex: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
      note: 'Thales’ theorem as an equation: AB as diameter, centre the midpoint, radius AB/2 — the smallest circle through A and B. Witness: (1, 2), (5, 6) give x² + y² − 6x − 8y + 17 = 0, r² = 8.',
    },
    {
      kind: 'formula',
      name: 'The parametric form',
      latex: 'x = h + r\\cos\\theta, \\qquad y = k + r\\sin\\theta',
      note: 'θ measured at the CENTRE from the positive x-direction; square-and-add returns the Cartesian equation. Witness: P(60°) on the W1 circle is (11/2, −2 + 5√3/2) with offsets (5/2)² + (5√3/2)² = 25.',
    },
  ],
}

export const lessonCg402: Lesson = {
  id: 'cg-position-intersection-tangent-length',
  number: '4.2',
  title: 'Position, Intersection and the Length of a Tangent',
  concepts: ['the S₁ sign trichotomy', 'maximum and minimum distance PC ± r', 'the line–circle trichotomy', 'the tangent length √S₁', 'the power of a point', 'the chord bisected at a point: T = S₁'],
  objectives: [
    'Evaluate S₁ = x₁² + y₁² + 2gx₁ + 2fy₁ + c at any point against any circle, prove the identity S₁ = PC² − r² that makes the sign a position verdict, and certify the trichotomy on the workhorse circle C at (7, 3) with S₁ = 16 > 0, at (7, −1) with S₁ = 0 and at (3, −1) with S₁ = −24 < 0',
    'Compute the greatest and least distances from a point to a circle as PC + r and |PC − r| along the line CP, land the witnesses √41 + 5 ≈ 11.4031 and √41 − 5 ≈ 1.4031 for the external point (7, 3) and 6 and 4 for the interior point (3, −1), and exhibit the nearest and farthest points on CP',
    'Classify every line–circle meeting twice over — by the distance d(C, line) against r and by the discriminant of the substituted quadratic — certify the secant witness y = x + 1 on C (d = 2√2 ≈ 2.828 < 5, substitution 2x² − 17 = 0, chord 2√17 ≈ 8.2462), and report the honest miss 4x − 3y + 25 = 0 with d = 7.2 > 5',
    'Solve tangency hunts by the boundary condition distance = radius, as in 3x + 4y + k = 0 touching x² + y² = 25 for k = ±25 and x − y + c₀ = 0 touching C for c₀ = −3 ± 5√2, and locate the contact point as the foot of the perpendicular from the centre',
    'Derive the tangent length √S₁ from the right triangle PCA, weld it to the power of a point PA·PB = S₁ through the product-of-roots argument, verify the pinned identity (√41 − 5)(√41 + 5) = 41 − 25 = 16 at (7, 3), and recognise the 5-12-13 triangle in the witness PC = 13 giving S₁ = 144 and tangent length 12',
    'Write the chord bisected at a point M as T = S₁, produce the witness chord 2x + 3y = 14 for M(4, 2) on C with S₁ = −12 and CM² = 13 and length 4√3 ≈ 6.9282, verify the perpendicularity CM ⊥ chord through (2, 3)·(3, −2) = 0, and prove this chord is the shortest through M',
  ],
  prerequisites: ['cg-circle-equation-all-forms', 'cg-angles-distances-and-concurrency'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — one circle, three questions            */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.1 taught the circle to wear every costume at once: the centre-radius form $(x-h)^2 + (y-k)^2 = r^2$, the general form $x^2 + y^2 + 2gx + 2fy + c = 0$ with its census $g$, $f$, $c$, the diameter form, the three-point build. Every future lesson of this chapter will now lean on ONE shared example circle — call it $C$ — defined once and for all by $x^2 + y^2 - 4x + 2y - 20 = 0$. Completing the squares gives $(x-2)^2 + (y+1)^2 = 25$, so the centre is $C(2, -1)$, the radius is $r = 5$, and the general-form census reads $g = -2$, $f = 1$, $c = -20$. Lessons 4.3, 4.4 and 4.5 will reuse this same circle for tangents, normals, radical axes and coaxal families, so every habit formed here pays interest for three lessons to come.',
    },
    {
      kind: 'para',
      text: 'This lesson asks the three questions that come before any tangent construction. First, WHERE does a given point sit relative to the circle — outside, on it, or inside? Second, HOW MANY times does a given line meet the circle — twice, once, or never? Third, HOW LONG is the tangent drawn from an external point? The remarkable fact of the lesson is that a single number answers all three questions in three different voices: the value $S_1$ of the circle’s own left-hand side at the point in question. Its sign positions the point, its comparison with the radius classifies every line through the neighbourhood, and its square root measures the tangent. The lesson climbs that ladder one rung at a time, and each rung is proved, not asserted.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE S₁ SIGN TRICHOTOMY                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Value of S at a Point and the Sign Trichotomy' },
    {
      kind: 'para',
      text: 'Fix the notation. For the general circle $S \\equiv x^2 + y^2 + 2gx + 2fy + c = 0$, write $S_1$ (read “S-one”) for the value of the left-hand side at a given point $P(x_1, y_1)$: substitute $x_1$ for $x$ and $y_1$ for $y$ and evaluate. Nothing more exotic than plugging in — but the number that comes out carries the whole geometry of the point’s position, and the reason is the identity proved below: $S_1$ equals $PC^2 - r^2$, the squared distance from P to the centre MINUS the squared radius. A point outside has $PC > r$, so $S_1$ is positive; a point on the circle has $PC = r$, so $S_1$ vanishes; a point inside has $PC < r$, so $S_1$ is negative. One sign, three verdicts — the first trichotomy of the lesson.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The value S₁ and the position it certifies',
      text: 'For the circle $S \\equiv x^2 + y^2 + 2gx + 2fy + c = 0$ with centre $C(-g, -f)$ and radius $r$, the value of S at $P(x_1, y_1)$ is $S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$. It satisfies the identity $S_1 = PC^2 - r^2$, and therefore: $S_1 > 0$ if and only if P is outside the circle; $S_1 = 0$ if and only if P lies on the circle; $S_1 < 0$ if and only if P lies inside. The interior of the circle is exactly the region $S(x, y) < 0$ and the exterior the region $S(x, y) > 0$ — a circle is a sign boundary for its own equation.',
    },
    {
      kind: 'equation',
      latex: 'S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = PC^2 - r^2; \\quad S_1 > 0 \\text{ outside}, \\; S_1 = 0 \\text{ on}, \\; S_1 < 0 \\text{ inside} \\tag{4.11}',
      note: 'The position machine. Workhorse witnesses: at (7, 3), S₁ = 16 > 0 (outside, PC = √41 ≈ 6.4031); at (7, −1), S₁ = 0 (on C); at (3, −1), S₁ = −24 < 0 (inside, PC = 1).',
    },
    {
      kind: 'derivation',
      title: 'Why the sign of S₁ positions the point',
      statement: 'Claim: for every point P, the value S₁ satisfies S₁ = PC² − r², and the sign trichotomy of Equation (4.11) follows at once.',
      steps: [
        {
          label: 'Complete the squares',
          explanation: 'Regroup the general form: $x^2 + 2gx$ completes to $(x+g)^2 - g^2$ and $y^2 + 2fy$ to $(y+f)^2 - f^2$, so the circle’s equation reads $(x+g)^2 + (y+f)^2 = g^2 + f^2 - c = r^2$. The centre is $C(-g, -f)$, as lesson 4.1 established.',
          formula: 'S \\equiv (x+g)^2 + (y+f)^2 - \\big(g^2 + f^2 - c\\big)',
        },
        {
          label: 'Evaluate at P',
          explanation: 'Substituting $x_1, y_1$: $S_1 = (x_1+g)^2 + (y_1+f)^2 - r^2$. But the two squared terms are exactly $PC^2$, the squared distance from P to the centre. The identity is bookkeeping, not luck.',
          formula: 'S_1 = (x_1+g)^2 + (y_1+f)^2 - r^2 = PC^2 - r^2',
        },
        {
          label: 'Read the sign',
          explanation: 'Since $r^2 > 0$, the sign of $S_1$ is the sign of $PC^2 - r^2$, which is positive, zero or negative according as $PC$ exceeds, equals or falls short of $r$ — the three positions of a point relative to a circle, with no fourth case possible.',
          formula: '\\operatorname{sign}(S_1) = \\operatorname{sign}(PC - r)',
        },
        {
          label: 'Extend to regions',
          explanation: 'The identity holds at EVERY point of the plane, not just at the three witnesses: the function $S(x, y)$ is a continuous quadratic whose zero set is the circle, negative on the concave side (the interior) and positive outside. Interrogating a region is therefore a one-line census: test any single point of the region and read $S$’s sign there.',
          formula: '\\text{interior} = \\{(x, y) : S(x, y) < 0\\}, \\quad \\text{exterior} = \\{(x, y) : S(x, y) > 0\\}',
        },
      ],
      result: 'S₁ = PC² − r² is an identity, so the sign trichotomy of (4.11) is a theorem, not an observation: the equation of the circle positions every point of the plane by one evaluation.',
    },
    {
      kind: 'para',
      text: 'Run the machine on the workhorse circle at its three witnesses, and watch the two routes — direct substitution and the distance identity — agree point for point. At $(7, 3)$: $49 + 9 - 28 + 6 - 20 = 16$, while $PC^2 = (7-2)^2 + (3+1)^2 = 41$ and $41 - 25 = 16$; the point is outside, and the distance $PC = \\sqrt{41} \\approx 6.4031$ clears the radius 5. At $(7, -1)$: $49 + 1 - 28 - 2 - 20 = 0$, and indeed $PC = 5 = r$ exactly — the point lies ON the circle, the boundary case to which we shall return when tangents arrive. At $(3, -1)$: $9 + 1 - 12 - 2 - 20 = -24$, while $PC = 1$ and $1 - 25 = -24$; the point is deep inside. Three evaluations, three positions, zero ambiguity — and the figure below parks all three verdicts on one plate, interior tinted, boundary marked, with each sample point carrying its census in its own label.',
    },
    {
      kind: 'figure',
      caption: 'The three regions the sign of S₁ rules, drawn on the workhorse circle C. The interior tint is the region S < 0, the exterior the region S > 0, and the circle itself the level S = 0. The three sample points carry their census: P(7, 3) outside with S₁ = 16, Q(7, −1) on the circle with S₁ = 0, and R(3, −1) inside with S₁ = −24 — one evaluation each, one verdict each.',
      svg: cg402F1(
        'The S₁ sign regions of the workhorse circle C, with the sample points (7, 3), (7, −1) and (3, −1) labelled by their S₁ values',
        'A coordinate frame with the workhorse circle x² + y² − 4x + 2y − 20 = 0 centred at (2, −1) with radius 5, its interior tinted. The orange point (7, 3) sits outside with S₁ = 16 and the dashed segment to the centre is labelled PC = √41 ≈ 6.4031. The green point (7, −1) lies on the circle with S₁ = 0, and the red point (3, −1) lies inside with S₁ = −24 and PC = 1. A badge states the position machine S₁ = x₁² + y₁² − 4x₁ + 2y₁ − 20.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'S₁ is a squared quantity, not a distance',
      text: 'The units of S₁ are length squared, and the number itself is a DIFFERENCE of squared lengths: S₁ = PC² − r². Writing S₁ = 16 as “the point is 16 away” is a category error — the actual distance is PC = √41 ≈ 6.4031, and the 16 will only re-enter geometry later in the lesson, under a square root, as a tangent length. Equally: a negative S₁ is not a malfunction. S₁ = −24 at (3, −1) is a perfectly healthy inside-verdict; it simply has no square root to offer, and the tangent construction (which needs a real length √S₁) is exactly what dies inside. Read the sign for position, keep the magnitude for later.',
    },

    /* -------------------------------------------------------------- */
    /* 2. MAXIMUM AND MINIMUM DISTANCE: PC ± r                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Maximum and Minimum Distance: PC ± r' },
    {
      kind: 'para',
      text: 'The sign of $S_1$ settles WHERE the point sits; the next question is HOW FAR — the greatest and least distances from a fixed point P to the points of the circle. The answer has a one-line geometry. Walk the line CP: it pierces the circle at two points, the nearest N between P and C at radius distance from C, and the farthest F beyond C. Every other point X of the circle sits off this line, and the triangle inequality does the rest: $PX \\le PC + CX = PC + r$, with equality only when X lies on the ray from P through C — that is, only at F. Likewise $PX \\ge |PC - r|$, with equality only at N. Both extremes are therefore pinned to the single line CP, and their values are the two numbers $PC + r$ and $|PC - r|$.',
    },
    {
      kind: 'equation',
      latex: 'd_{\\max} = PC + r, \\qquad d_{\\min} = \\left| PC - r \\right| \\qquad \\text{(extreme distances from P to the circle, attained on the line CP)} \\tag{4.12}',
      note: 'The max–min machine. Workhorse witnesses: from (7, 3) outside, √41 + 5 ≈ 11.4031 and √41 − 5 ≈ 1.4031; from (3, −1) inside, PC = 1 gives 6 and 4 — note the absolute value keeps the minimum honest.',
    },
    {
      kind: 'para',
      text: 'Locating the two extreme points is one step of section geometry: the unit vector from C towards P is $\\frac{P - C}{PC}$, so the nearest point is $N = C + r \\cdot \\frac{P-C}{PC}$ and the farthest is $F = C - r \\cdot \\frac{P-C}{PC}$. On the workhorse circle for $P(7, 3)$ this gives $N \\approx (5.9039, 2.1233)$ at distance $\\sqrt{41} - 5 \\approx 1.4031$, and $F \\approx (-1.9039, -4.1233)$ at distance $\\sqrt{41} + 5 \\approx 11.4031$. For the interior point $(3, -1)$, whose $PC = 1$, the same formulas give nearest $(7, -1)$ — the very point where $S_1 = 0$ that opened the lesson — and farthest $(-3, -1)$, with distances $r - PC = 4$ and $PC + r = 6$. Notice the inside case carefully: there $PC - r$ is negative, and the honest minimum is $r - PC$, which is exactly why Equation (4.12) carries an absolute value. The two witnesses below draw the whole picture.',
    },
    {
      kind: 'figure',
      caption: 'The greatest and shortest reaches from the external point P(7, 3) both live on the line CP. The orange arrow to F marks the maximum PC + r = √41 + 5 ≈ 11.4031, the red arrow to N the minimum PC − r = √41 − 5 ≈ 1.4031, and the two green radii CN = CF = 5 make the bookkeeping visible: the extremes are the radius read forwards and backwards along the same line.',
      svg: cg402F2(
        'The maximum and minimum distances from P(7, 3) to the workhorse circle, attained on the line CP at the points F and N',
        'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5, the external orange point P(7, 3), and the dashed line CP extended through the circle. The red arrow from P to the nearest point N on the circle carries the label min = PC − r = √41 − 5 ≈ 1.4031; the long orange arrow through the centre to the farthest point F carries max = PC + r = √41 + 5 ≈ 11.4031; the two green radii of length 5 are marked, and a badge notes that no off-axis point of the circle can beat either extreme.',
      ),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The tangent length is hiding in the minimum',
      text: 'For an external point P, the minimum distance $PC - r$ and the tangent length are different animals — the shortest distance is measured to the nearest point N along CP, while the tangent reaches a contact point off to the side. Yet the two numbers are twins under Pythagoras: the right triangle PCA (A the contact) has hypotenuse PC and one leg r, so the other leg — the tangent — satisfies $PA^2 = PC^2 - r^2 = S_1$. Keep the trio PC, r, tangent in one breath; the section after next cashes it.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE LINE–CIRCLE TRICHOTOMY                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Line–Circle Trichotomy: Distance and Discriminant' },
    {
      kind: 'para',
      text: 'From points to lines. A fixed line and a fixed circle can coexist in exactly three ways: the line cuts through (a secant, meeting the circle at two points), the line grazes (a tangent, one double meeting), or the line passes clear (no meeting at all). The distance route decides the case with one computation: drop the perpendicular from the centre C to the line, measure its length $d$, and compare with the radius $r$. If $d < r$ the line reaches inside the circle and must leave again — two meetings. If $d = r$ the line just grazes the boundary — one meeting, and a very special one. If $d > r$ the line never arrives — no meeting, and an honest verdict of none is the only correct answer.',
    },
    {
      kind: 'equation',
      latex: 'd(C,\\, lx + my + n = 0) = \\frac{\\left| l(-g) + m(-f) + n \\right|}{\\sqrt{l^2 + m^2}} \\;\\; \\text{compared with } r: \\quad d < r \\text{ secant}, \\; d = r \\text{ tangent}, \\; d > r \\text{ miss} \\tag{4.13}',
      note: 'The distance route. Workhorse witnesses: y = x + 1 gives d = 4⁄√2 = 2√2 ≈ 2.828 < 5, a secant; 4x − 3y + 25 = 0 gives d = 36⁄5 = 7.2 > 5, an honest miss; x = 7 gives d = 5 = r, the tangent at (7, −1).',
    },
    {
      kind: 'para',
      text: 'The algebra route reaches the same trichotomy from the other end. Solve the line for one variable — say the line gives $y$ in terms of $x$ — substitute into the circle’s equation, and collect the result: a quadratic $Ax^2 + Bx + C = 0$ in one variable whose real roots are the meeting abscissae. The discriminant now speaks for the geometry: $B^2 - 4AC > 0$ means two real roots, two meetings — the secant; $B^2 - 4AC = 0$ means one repeated root, one double meeting — the tangent; $B^2 - 4AC < 0$ means no real roots and no meeting — the miss. Two languages, one truth: the discriminant and the distance comparison are the same fact dressed differently, and the disciplined solver runs BOTH when the stakes are high, because each route catches errors the other might smuggle through.',
    },
    {
      kind: 'equation',
      latex: '\\text{substitute the line into } S = 0 \\Longrightarrow Ax^2 + Bx + C = 0: \\quad B^2 - 4AC > 0 \\text{ secant}, \\; = 0 \\text{ tangent}, \\; < 0 \\text{ miss} \\tag{4.14}',
      note: 'The discriminant route — the same trichotomy in the language of quadratics. Witness: y = x + 1 into C gives 2x² − 17 = 0 with discriminant 136 > 0, the secant confirmed in algebra.',
    },
    {
      kind: 'para',
      text: 'Work the secant witness in full. The line $y = x + 1$ against the workhorse circle: the centre is $(2, -1)$, so $d = \\frac{|2 - (-1) + 1|}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284$, comfortably under the radius 5 — a secant, with room to spare. The substitution agrees: putting $y = x + 1$ into $x^2 + y^2 - 4x + 2y - 20 = 0$ and collecting gives $x^2 + (x+1)^2 - 4x + 2x + 2 - 20 = 2x^2 - 17 = 0$, discriminant $0 - 4 \\cdot 2 \\cdot (-17) = 136 > 0$. The roots are $x = \\pm\\sqrt{17/2} = \\pm\\frac{\\sqrt{34}}{2} \\approx \\pm 2.9155$, and the chord joining the two meeting points measures $2\\sqrt{17} \\approx 8.2462$ — a number the derivation below earns from the distance alone, with no root-finding at all; the three-panel card after it parks the whole trichotomy on one plate.',
    },
    {
      kind: 'derivation',
      title: 'The length of the chord cut by a line: 2√(r² − d²)',
      statement: 'Claim: a line at perpendicular distance d from the centre of a circle of radius r cuts a chord of length 2√(r² − d²), whenever d ≤ r.',
      steps: [
        {
          label: 'Drop the perpendicular',
          explanation: 'Let F be the foot of the perpendicular from the centre C to the line, so $CF = d$. The two radii to the chord’s endpoints A and B are equal ($CA = CB = r$), so triangle CAB is isosceles — and in an isosceles triangle the altitude from the apex bisects the base. Hence F is the MIDPOINT of the chord, the fact that will return with a vengeance at the end of the lesson.',
          formula: 'CA = CB = r \\;\\Longrightarrow\\; FA = FB = \\tfrac{1}{2}\\, AB',
        },
        {
          label: 'Pythagoras in the half-chord triangle',
          explanation: 'Triangle CFA is right-angled at F with hypotenuse $CA = r$ and one leg $CF = d$. The other leg is the half-chord: $FA^2 = r^2 - d^2$, so $FA = \\sqrt{r^2 - d^2}$ — real exactly when $d \\le r$, which is the existence guard of the trichotomy.',
          formula: 'FA = \\sqrt{r^2 - d^2}',
        },
        {
          label: 'Double it',
          explanation: 'The chord is twice the half-chord: $AB = 2\\sqrt{r^2 - d^2}$. On the witness line $y = x + 1$ this reads $2\\sqrt{25 - 8} = 2\\sqrt{17} \\approx 8.2462$, agreeing with the root-to-root measurement of the substitution route.',
          formula: 'AB = 2\\sqrt{r^2 - d^2}',
        },
      ],
      result: 'Chord length = 2√(r² − d²): the entire chord bookkeeping of the circle is one Pythagoras away from the distance census — and the foot F is always the chord’s midpoint.',
    },
    {
      kind: 'equation',
      latex: 'AB = 2\\sqrt{\\,r^2 - d^2\\,} \\qquad \\text{(chord cut by a line at distance } d \\text{ from the centre)} \\tag{4.15}',
      note: 'The chord-length machine. Witnesses: y = x + 1 on C gives 2√(25 − 8) = 2√17 ≈ 8.2462; the line x + y = 5 on C sits at the same distance 2√2 and cuts the same chord 2√17 — equal distances, equal chords.',
    },
    {
      kind: 'figure',
      caption: 'The three verdicts of one line against one circle, drawn side by side. Left: the secant, d < r, two meeting points, the discriminant positive. Middle: the tangent, d = r, one double meeting, the discriminant zero. Right: the miss, d > r, no meeting at all, the discriminant negative — and the honest answer is that no chord exists. The bottom strip reminds that the algebra route (substitute, then read the discriminant) always repeats the distance route’s verdict.',
      svg: cg402F3(
        'The line–circle trichotomy in three panels: secant, tangent and miss, each decided by distance and by discriminant',
        'A three-panel card. Each panel holds a green circle with teal centre C, an amber line, and a dashed perpendicular from the centre of length d against a marked radius r. The left panel shows the line crossing at two orange points with the badge d < r and verdict secant. The middle panel shows the line touching at one orange double point with the badge d = r and verdict tangent. The right panel shows the line passing clear with the badge d > r and the red verdict miss. A bottom strip states the discriminant companions B² − 4AC greater than, equal to, and less than zero.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 (pinned E5) — the honest miss: 4x − 3y + 25 = 0 against C',
      steps: [
        'Centre $C(2, -1)$, radius 5. The distance from C to the line: $d = \\frac{|4 \\cdot 2 - 3 \\cdot (-1) + 25|}{\\sqrt{16 + 9}} = \\frac{|8 + 3 + 25|}{5} = \\frac{36}{5} = 7.2$.',
        'Compare: $7.2 > 5 = r$ — Equation (4.13) fires on its third prong: the line misses the circle; no chord, no contact point, no tangent from this line.',
        'Confirm by the discriminant route: the line gives $y = \\frac{4x + 25}{3}$; substituting and multiplying by 9: $9x^2 + (4x+25)^2 - 36x + 6(4x + 25) - 180 = 0$, which collects to $25x^2 + 188x + 595 = 0$.',
        'Discriminant: $188^2 - 4 \\cdot 25 \\cdot 595 = 35344 - 59500 = -24156 < 0$ — no real roots, the miss confirmed in a second language.',
        'The verdict written honestly: there is nothing to compute on the far side — no endpoints to exhibit, no chord length to quote. Reporting that the meeting does not exist IS the answer, and dressing up complex roots as if they were points would be the classic lost mark.',
      ],
      answer: 'd = 36⁄5 = 7.2 > 5 and the substituted quadratic has discriminant −24156 < 0: the line 4x − 3y + 25 = 0 never meets C — the miss verdict, reported honestly.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 (pinned E6) — the chord of x + y = 5 on C, and the isosceles symmetry read',
      steps: [
        'Distance: $d = \\frac{|2 + (-1) - 5|}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284 < 5$ — a secant.',
        'Chord by Equation (4.15): $2\\sqrt{25 - 8} = 2\\sqrt{17} \\approx 8.2462$ — exactly the length of the chord cut by $y = x + 1$ from the previous witness.',
        'Why equal: both lines sit at the SAME distance $2\\sqrt{2}$ from the centre, and equal distances force equal chords by Equation (4.15) — no computation with endpoints needed.',
        'The symmetry behind it: reflection in the vertical line $x = 2$ through the centre maps $(x, y) \\mapsto (4 - x, y)$, and it maps the line $x - y + 1 = 0$ to $(4 - x) - y + 1 = 0$, i.e. $x + y = 5$. The two chords are mirror images — the configuration is isosceles about the diameter $x = 2$.',
        'Endpoint honesty check: substituting $y = 5 - x$ into the circle gives $2x^2 - 16x + 15 = 0$, discriminant $256 - 120 = 136$ — the same discriminant as the $y = x + 1$ cut, as equal chords must — with roots $x = \\frac{8 \\pm \\sqrt{34}}{2}$, giving endpoints $\\approx (6.9155, -1.9155)$ and $(1.0845, 3.9155)$; each satisfies the circle, and the distance between them is $\\sqrt{2} \\cdot \\sqrt{34} \\approx 8.2462$ ✓.',
      ],
      answer: 'The line x + y = 5 cuts C in a chord of length 2√17 ≈ 8.2462 — identical to the y = x + 1 chord, because both lines sit at distance 2√2 from the centre, mirror images in the diameter x = 2.',
    },
    {
      kind: 'table',
      caption: 'The line–circle trichotomy in both languages: every verdict is decidable by distance, by discriminant, or by both together — and the two routes never disagree',
      head: ['Verdict', 'Distance route', 'Discriminant route', 'What you see on the plate'],
      rows: [
        ['SECANT', 'd < r', 'B² − 4AC > 0', 'two meeting points; chord length 2√(r² − d²); the witness y = x + 1 with d = 2√2, chord 2√17'],
        ['TANGENT', 'd = r', 'B² − 4AC = 0', 'one double meeting; the contact point is the foot of the perpendicular; witness x = 7 touching at (7, −1)'],
        ['MISS', 'd > r', 'B² − 4AC < 0', 'no meeting; the honest verdict is that no chord and no contact exist; witness 4x − 3y + 25 = 0 with d = 7.2'],
      ],
    },
    {
      kind: 'para',
      text: 'The two routes invite a craft question: which one, when? The distance route is the sprinter — one evaluation of the absolute fraction decides secant, tangent or miss for any line in fifteen seconds, and it is the only route that answers tangency HUNTS cleanly, because the condition $d = r$ is a single equation in the free parameter. The discriminant route is the digger — slower to set up, but it pays in endpoints: the roots of the substituted quadratic ARE the abscissae of the meeting points, so any question about where the chord sits, how long it is, or what its midpoint might be must pass through that quadratic anyway. The disciplined examination strategy is therefore: classify by distance, compute by discriminant — and when a verdict is load-bearing (a miss especially), spend the extra thirty seconds to confirm it in the other language, because the two proofs fail in different places, and a candidate who has run both has bought the answer twice.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE TANGENT AS THE BOUNDARY CASE                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Tangent as the Boundary Case' },
    {
      kind: 'para',
      text: 'The middle verdict deserves its own section, because it is the doorway to the whole of lesson 4.3. A tangent is a line whose distance from the centre EQUALS the radius — the boundary between cutting and missing, the case where the two meeting points have coalesced into one. Tangency problems are therefore distance equations in disguise: write the family of lines, impose $d = r$, solve for the free parameter. The pinned witness runs the pattern on the origin-centred circle $x^2 + y^2 = 25$: the line $3x + 4y + k = 0$ has distance $\\frac{|k|}{5}$ from the origin, so tangency demands $\\frac{|k|}{5} = 5$, giving $|k| = 25$ and the TWO tangents $k = 25$ and $k = -25$ — the parallel pair $3x + 4y = \\pm 25$, touching at the feet of the perpendiculars $(3, 4)$ and $(-3, -4)$ respectively, the two ends of the diameter perpendicular to their common direction.',
    },
    {
      kind: 'equation',
      latex: '\\text{the line touches the circle} \\;\\Longleftrightarrow\\; d(C, \\text{ line}) = r \\qquad \\text{(the boundary case of (4.13), the tangency condition)} \\tag{4.16}',
      note: 'The tangency machine. Witness: 3x + 4y + k = 0 against x² + y² = 25 reads |k|⁄5 = 5, so |k| = 25 and k = ±25 — two parallel tangents, contacts (3, 4) and (−3, −4).',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The tangency condition and its contact point',
      text: 'A line $lx + my + n = 0$ is tangent to a circle of centre C and radius r if and only if $d(C, \\text{ line}) = r$ — equivalently, the substituted quadratic has discriminant zero. The contact point is the foot of the perpendicular from the centre to the line, and the radius to the contact point is perpendicular to the tangent line there. A tangency condition on a one-parameter family of lines yields a quadratic in the parameter: two solutions in general, the two parallel tangents at the ends of the diameter perpendicular to the family’s direction.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 (pinned E3) — the two offsets: x − y + c₀ = 0 tangent to C',
      steps: [
        'Centre $C(2, -1)$, radius 5. The distance from C to $x - y + c_0 = 0$ is $d = \\frac{|2 - (-1) + c_0|}{\\sqrt{2}} = \\frac{|3 + c_0|}{\\sqrt{2}}$.',
        'Tangency: $\\frac{|3 + c_0|}{\\sqrt{2}} = 5$, so $|3 + c_0| = 5\\sqrt{2}$ and $c_0 = -3 \\pm 5\\sqrt{2} \\approx 4.0711$ or $-10.0711$ — the two tangent offsets, one on each side of the circle.',
        'Contact points are the feet of the perpendiculars. For $c_0 = -3 + 5\\sqrt{2}$ the line’s value at C is $3 + c_0 = 5\\sqrt{2}$, so the foot is $(2, -1) - \\frac{5\\sqrt{2}}{2}(1, -1) \\approx (-1.5355, 2.5355)$; for $c_0 = -3 - 5\\sqrt{2}$ it is $(2, -1) + \\frac{5\\sqrt{2}}{2}(1, -1) \\approx (5.5355, -4.5355)$.',
        'Both feet lie on the circle: each contributes $\\left(\\tfrac{5\\sqrt{2}}{2}\\right)^2 \\times 2 = 25$ of squared distance from the centre ✓ — and the two contacts are diametrically opposite, their midpoint being $(2, -1) = C$ exactly.',
        'The trichotomy reading: $|c_0 + 3| < 5\\sqrt{2}$ puts the line inside-secant territory, $= 5\\sqrt{2}$ is the tangent boundary just found, and $> 5\\sqrt{2}$ is the miss — the same ladder the parameter $k$ climbed on the origin-centred circle.',
      ],
      answer: 'c₀ = −3 ± 5√2 ≈ 4.0711, −10.0711; the two parallel tangents touch at ≈ (−1.5355, 2.5355) and ≈ (5.5355, −4.5355), the ends of a diameter of slope −1 through C.',
    },
    {
      kind: 'para',
      text: 'Notice how the parameter ladder climbs, because the picture explains half the tangency questions ever set. As $c_0$ sweeps from $-\\infty$ to $+\\infty$, the distance $\\frac{|3 + c_0|}{\\sqrt{2}}$ sweeps from large, down through zero — the line $x - y - 3 = 0$ passes through the centre itself, a diameter with the longest possible chord of 10 — and back up to large again. So the configurations must run miss, then secant, then diameter, then secant, then miss, with the two tangent values $c_0 = -3 \\pm 5\\sqrt{2}$ as the exact doorposts where secant and miss meet. Continuity guarantees the doors exist; the tangency condition finds them; nothing between the doorposts can fail to cut. The sweep picture also explains why tangency problems come up quadratic in the parameter (two doorposts), why the answers arrive in $\\pm$ pairs (one doorpost on each side of the circle), and why the contacts of a parallel tangent pair are always diametrically opposite (the doorposts stand on the same diameter, at its two ends).',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE LENGTH OF A TANGENT                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Length of a Tangent: the Right-Triangle Read' },
    {
      kind: 'para',
      text: 'Now the third question of the opening: from an external point P, how long is the tangent to the circle? The geometry is a single right triangle. Let A be a contact point of a tangent from P. The radius CA is perpendicular to the tangent line at A — the tangency condition of the last section said exactly this — so triangle PCA is right-angled at A, with hypotenuse PC and one leg $r$. The tangent segment PA is the other leg, and Pythagoras hands it over: $PA^2 = PC^2 - r^2$. The punchline is that this expression is not merely similar to $S_1$ — it IS $S_1$, term for term, by the identity of Equation (4.11). The value of the circle’s equation at P, square-rooted, is the tangent length. The figure below draws the triangle at the friendliest contact point the workhorse circle owns: radius horizontal, tangent vertical, right angle sitting on the axis.',
    },
    {
      kind: 'derivation',
      title: 'The tangent length is √S₁',
      statement: 'Claim: from an external point P(x₁, y₁), every tangent segment to the circle S = 0 has length √S₁, where S₁ is the value of the circle’s left side at P.',
      steps: [
        {
          label: 'The right angle at the contact',
          explanation: 'By the tangency condition, the radius CA is perpendicular to the tangent line at the contact A. The segment PA lies along the tangent line, so $CA \\perp PA$: triangle PCA is right-angled at A with hypotenuse PC.',
          formula: '\\angle PAC = 90^\\circ, \\quad PC^2 = PA^2 + CA^2',
        },
        {
          label: 'Pythagoras isolates the tangent',
          explanation: 'With $CA = r$: $PA^2 = PC^2 - r^2$. This is a statement about three lengths; the next step converts it into a statement about the equation.',
          formula: 'PA^2 = PC^2 - r^2',
        },
        {
          label: 'Recognise S₁',
          explanation: 'Write P as $(x_1, y_1)$ and the centre as $(-g, -f)$: $PC^2 = (x_1 + g)^2 + (y_1 + f)^2$. Subtracting $r^2 = g^2 + f^2 - c$ and expanding cancels the $g^2$ and $f^2$ terms, leaving exactly $x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = S_1$ — the same identity as Equation (4.11), now read in reverse.',
          formula: 'PC^2 - r^2 = S_1 \\;\\Longrightarrow\\; PA^2 = S_1',
        },
        {
          label: 'Take the square root',
          explanation: 'P external means $S_1 > 0$, so the square root is real and the tangent length is $\\sqrt{S_1}$. On the circle itself $S_1 = 0$: the “tangent” from a point of the circle is the degenerate segment of length zero — the point touching itself, the boundary made visible.',
          formula: 'PA = \\sqrt{S_1}',
        },
      ],
      result: 'Tangent length from P = √S₁ — Equation (4.17). The witnesses: from (7, 3) on C, √16 = 4; from (9, −3), √28 = 2√7 ≈ 5.2915; from (7, −1) ON the circle, √0 = 0.',
    },
    {
      kind: 'equation',
      latex: 'PA = \\sqrt{S_1} = \\sqrt{PC^2 - r^2} \\qquad \\text{(length of each tangent from an external point P)} \\tag{4.17}',
      note: 'The tangent-length machine. Witnesses: at (7, 3): √16 = 4; at (9, −3): √28 = 2√7 ≈ 5.2915; at (7, −1) on C: √0 = 0 — the degenerate tangent of a point already touching.',
    },
    {
      kind: 'figure',
      caption: 'The tangent as one leg of a right triangle, drawn on the workhorse circle at the most cooperative contact point in the plane. The radius CA = 5 runs horizontally, the tangent PA = √S₁ = 4 runs vertically, the right angle sits at A(7, −1), and the hypotenuse PC = √41 ≈ 6.4031 closes the triangle: 5² + 4² = 41. The second tangent from P, drawn faint, touches elsewhere but has the same length 4 — equality of tangents from one point.',
      svg: cg402F4(
        'The tangent-length right triangle PA = √S₁ = 4, CA = r = 5, PC = √41 on the workhorse circle',
        'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5, the external orange point P(7, 3) with S₁ = 16, the contact point A(7, −1) at the bottom of the circle, the green horizontal radius CA of length 5, the orange vertical tangent PA of length 4 with a red right-angle mark at A, and the dashed amber hypotenuse PC = √41 ≈ 6.4031. A faint second tangent from P touches the upper-left of the circle at equal length, and a badge states PA² = PC² − r² = 41 − 25 = 16 = S₁.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 (pinned E1) — the tangent length from (9, −3) to C',
      steps: [
        'Evaluate $S_1$ at $P(9, -3)$: $81 + 9 - 36 - 6 - 20 = 28 > 0$ — outside, two real tangents exist, each of length $\\sqrt{28}$.',
        'Simplify: $\\sqrt{28} = \\sqrt{4 \\cdot 7} = 2\\sqrt{7} \\approx 5.2915$ — the length of EACH tangent segment from P.',
        'Verify through the right triangle: $PC^2 = (9-2)^2 + (-3+1)^2 = 49 + 4 = 53$, and $PC^2 - r^2 = 53 - 25 = 28 = S_1$ ✓ — the hypotenuse and the leg r = 5 force the leg $\\sqrt{28}$.',
        'Note the triangle inequality in the background: $PC \\approx 7.2801$ exceeds $r = 5$, so the point is external and the construction is possible; had $S_1$ come out negative, the honest report would be no real tangent.',
        'The census tie-in: $S_1 = 28$ also equals $PA \\cdot PB$ on any secant through P — a promise the power section keeps next.',
      ],
      answer: 'S₁ = 28 at (9, −3); each tangent has length √28 = 2√7 ≈ 5.2915, confirmed by PC² − r² = 53 − 25 = 28.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE POWER OF A POINT                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Power of a Point: PA · PB = S₁' },
    {
      kind: 'para',
      text: 'The tangent length was a property of ONE special line through P — the two that graze. The power of a point promotes the story to EVERY line through P. Draw any secant through P meeting the circle at A and B; the product $PA \\cdot PB$ of the two segment lengths turns out to be the same number for every secant in the pencil — and that number is $S_1$. The tangent is then the limiting case where A and B coalesce at the contact and the product becomes $PA^2 = S_1$, which is Equation (4.17) reborn as a limit. The invariance is the reason the quantity deserves a name of its own: the power of P with respect to the circle. Inside the circle the product survives as a SIGNED quantity — the two segments run in opposite directions, so the sign flips and matches the negative $S_1$ an interior point must have.',
    },
    {
      kind: 'derivation',
      title: 'The secant product is S₁, on every secant',
      statement: 'Claim: for any line through P meeting the circle S = 0 at A and B, the signed product PA · PB equals S₁ — independent of the secant’s direction.',
      steps: [
        {
          label: 'Parametrise the secant',
          explanation: 'Give the secant a unit direction vector $u$ and write its points as $X(t) = P + t\\,u$, where the parameter $t$ is the SIGNED distance from P (unit speed makes $t$ a length). The meetings with the circle are the values of $t$ where $S(X(t)) = 0$.',
          formula: 'X(t) = P + t\\,u, \\quad |u| = 1',
        },
        {
          label: 'Substitute and collect',
          explanation: 'With the centre-shift form, $S(X(t)) = |P + tu - C|^2 - r^2 = t^2 + 2t\\, u \\cdot (P - C) + \\big(|P - C|^2 - r^2\\big)$. The constant term is $PC^2 - r^2$, which is $S_1$ by the identity (4.11); the coefficient of $t^2$ is 1 because the direction is a unit vector.',
          formula: 't^2 + 2t\\, u \\cdot (P - C) + S_1 = 0',
        },
        {
          label: 'Read the product of roots',
          explanation: 'The two roots $t_1, t_2$ are the signed distances PA and PB. Vieta’s formula on a monic quadratic gives $t_1 t_2 = S_1$ directly — the constant term. No direction appears in the answer: every secant of the pencil delivers the same product.',
          formula: 'PA \\cdot PB = t_1 t_2 = S_1',
        },
        {
          label: 'Recover the tangent as the limit',
          explanation: 'Slide the secant towards tangency: the two roots merge, $t_1 = t_2 = \\pm PA$, and the product becomes $PA^2 = S_1$ — the tangent length of Equation (4.17), now seen as the equal-roots case of the secant census.',
          formula: 'PA^2 = S_1 \\;\\Longleftrightarrow\\; PA = \\sqrt{S_1}',
        },
      ],
      result: 'PA · PB = S₁ on every secant through P — the power of the point. The tangent-secant theorem PA² = S₁ is its equal-roots limit, and the sign of S₁ tells whether the products are positive (outside) or signed-negative (inside).',
    },
    {
      kind: 'equation',
      latex: 'PA \\cdot PB = S_1 \\qquad \\text{(the power of P with respect to the circle, on every secant through P)} \\tag{4.18}',
      note: 'The power machine. Witness at (7, 3): the pinned identity (√41 − 5)(√41 + 5) = 41 − 25 = 16 = S₁; the secant y = 3 through the same point meets C at (5, 3) and (−1, 3), giving 2 · 8 = 16 again.',
    },
    {
      kind: 'para',
      text: 'The same invariance has a classical synthetic route that examinations occasionally request by name, and it deserves one paragraph. For two chords AC and BD crossing at an interior point P, the triangles APC and DPB carry the vertical angle at P and the pair of inscribed angles $\\angle ACP$, $\\angle DBP$ standing on the same arc AD — so the triangles are similar, and one ratio chase delivers $PA \\cdot PB = PC \\cdot PD$. The exterior version is the tangent–secant theorem: the angle between the tangent PA and the chord AB equals the inscribed angle in the alternate segment, triangles PAB and PDA are similar, and $PA^2 = PB \\cdot PD$ drops out — the power identity with the two secant segments merged. Both proofs are the machine of Equation (4.18) run without a single coordinate; the algebraic route above is preferred for computation, the synthetic one when the question says “prove that” instead of “find”.',
    },
    {
      kind: 'para',
      text: 'Two readings of one number repay the effort. First, the factorisation: for the external point $(7, 3)$ the two extreme reaches along CP were $PC - r = \\sqrt{41} - 5$ and $PC + r = \\sqrt{41} + 5$, and the secant through C has exactly these segments — so the power identity reads $(\\sqrt{41} - 5)(\\sqrt{41} + 5) = 41 - 25 = 16$, a difference of squares in full costume, agreeing with $S_1 = 16$ to the last unit. The tangent length $\\sqrt{S_1} = 4$ is the geometric mean of the two secant segments $PA$ and $PB$, which is the tangent-secant theorem in one line. Second, the 5-12-13 triangle: place P at distance 13 from the centre — on the workhorse circle’s horizontal, say $P(15, -1)$ — and the power gives $S_1 = 169 - 25 = 144$, so the tangent length is 12, and the three numbers $5, 12, 13$ form the most famous Pythagorean triple in the examination hall. The figure below captures that triangle; the Illustration after it runs the full census.',
    },
    {
      kind: 'figure',
      caption: 'The 5-12-13 power triangle in the abstract: the right angle sits at the contact point A, the radius leg is r = 5, the tangent leg is √S₁ = 12, and the hypotenuse PC = 13 closes it because 5² + 12² = 13². The power identity is Pythagoras wearing algebra: S₁ = PC² − r² = 169 − 25 = 144 = 12².',
      svg: cg402F5(
        'The 5-12-13 triangle hiding in the power identity: r = 5, tangent 12, PC = 13, S₁ = 144',
        'An abstract right triangle with the right-angle mark at the contact point A, the green radius leg labelled r = 5 running from the centre C to A, the orange tangent leg labelled tangent = √S₁ = 12 running from A down to the external point P, and the dashed amber hypotenuse labelled PC = 13. The circle of radius 5 is drawn about C through A, and a badge states S₁ = 13² − 5² = 169 − 25 = 144 = 12².',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 (pinned E7) — the point at PC = 13: a 5-12-13 census on C',
      steps: [
        'Take $P = (15, -1)$ on the horizontal through the centre $(2, -1)$: then $PC = 13$ exactly, as required.',
        'Power first: $S_1 = PC^2 - r^2 = 169 - 25 = 144$; by direct substitution $225 + 1 - 60 - 2 - 20 = 144$ ✓ — the identity (4.11) verified on a fresh point.',
        'Tangent length: $\\sqrt{144} = 12$ — each of the two tangents from P has length 12, and $5^2 + 12^2 = 13^2$ makes the contact triangle the 5-12-13 triple.',
        'Extremes: the greatest distance is $PC + r = 18$ and the least is $PC - r = 8$; the nearest point is $(7, -1)$ — the boundary point of the opening census — and the farthest is $(-3, -1)$.',
        'Power on a secant: the horizontal line $y = -1$ through P meets the circle where $x^2 + 1 - 4x - 2 - 20 = 0$, i.e. $(x-7)(x+3) = 0$ — the meetings $(7, -1)$ and $(-3, -1)$.',
        'The product: $PA \\cdot PB = |15 - 7| \\cdot |15 - (-3)| = 8 \\cdot 18 = 144 = S_1$ ✓ — the power identity closes the census, and the tangent length 12 is the geometric mean $\\sqrt{8 \\cdot 18}$.',
      ],
      answer: 'At PC = 13: S₁ = 144, tangent length 12 (the 5-12-13 triangle), extreme distances 18 and 8, and the secant y = −1 certifies 8 · 18 = 144 = S₁.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE CHORD BISECTED AT A POINT                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chord Bisected at a Point: T = S₁' },
    {
      kind: 'para',
      text: 'The last machine of the lesson builds a chord from its MIDDLE. Given a point M inside the circle, among all the chords passing through M there is exactly one that has M as its MIDPOINT — and the lesson’s algebra names it without ever solving for its endpoints. The naming device is a bilinear expression called T: obtained from the circle’s equation by the replacements $x^2 \\to x x_1$, $y^2 \\to y y_1$, $2x \\to x + x_1$, $2y \\to y + y_1$, where $(x_1, y_1)$ is the given point. T is a linear expression in $x$ and $y$ — a line’s left side — and evaluating T at the point itself always returns $S_1$, since the substitutions collapse to the original evaluation. The chord bisected at the point is then the disarmingly simple sentence $T = S_1$.',
    },
    {
      kind: 'equation',
      latex: 'T = x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c \\qquad \\text{(the bilinear expression T of the point } (x_1, y_1)\\text{)} \\tag{4.19}',
      note: 'The T machine: built from S by x² → xx₁, y² → yy₁, 2x → x + x₁, 2y → y + y₁. Workhorse witness: at M(4, 2) on C, T = 4x + 2y − 2(x + 4) + (y + 2) − 20 = 2x + 3y − 26.',
    },
    {
      kind: 'derivation',
      title: 'The chord bisected at M is T = S₁',
      statement: 'Claim: for a point M(x₁, y₁) inside the circle S = 0, the unique chord having M as its midpoint is the line T = S₁, where T is the bilinear expression of Equation (4.19).',
      steps: [
        {
          label: 'The midpoint lies on the perpendicular from the centre',
          explanation: 'The radii to the two ends of any chord are equal, so the triangle is isosceles and the altitude from the centre bisects the chord — the argument of the chord-length derivation, run in reverse. Hence the chord bisected at M is exactly the chord through M PERPENDICULAR to CM: perpendicularity pins the direction.',
          formula: '\\text{chord bisected at } M \\;\\Longleftrightarrow\\; \\text{chord} \\perp CM \\text{ and passes through } M',
        },
        {
          label: 'Write that chord directly',
          explanation: 'The chord is the line through $(x_1, y_1)$ whose normal is the vector $CM = (x_1 + g,\\, y_1 + f)$: its equation is $(x - x_1)(x_1 + g) + (y - y_1)(y_1 + f) = 0$ — point–normal form, nothing more.',
          formula: '(x - x_1)(x_1 + g) + (y - y_1)(y_1 + f) = 0',
        },
        {
          label: 'Reshuffle into the T = S₁ form',
          explanation: 'Expand: $x(x_1 + g) + y(y_1 + f) = x_1(x_1 + g) + y_1(y_1 + f)$. Add $g x_1 + f y_1 + c$ to BOTH sides: the left becomes $x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = T$, and the right becomes $x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = S_1$. The chord’s equation is exactly $T = S_1$.',
          formula: 'T = S_1',
        },
        {
          label: 'Uniqueness and the shortest-chord corollary',
          explanation: 'Perpendicularity chose the direction, so no other chord through M has M as midpoint — the line is unique. Moreover every chord through M sits at distance from the centre at most CM (its perpendicular foot cannot be farther than the point M on it), and chord length shrinks as that distance grows; the maximum distance CM is attained only when the foot IS M. So the bisected chord is also the SHORTEST chord through M.',
          formula: 'd(C, \\text{ chord through } M) \\le CM, \\text{ equality iff the chord is bisected at } M',
        },
      ],
      result: 'The chord bisected at M(x₁, y₁) is T = S₁ — Equation (4.20) — unique, perpendicular to CM, and the shortest chord of the pencil through M.',
    },
    {
      kind: 'equation',
      latex: 'T = S_1 \\qquad \\text{(the chord of } S = 0 \\text{ bisected at } (x_1, y_1)\\text{)} \\tag{4.20}',
      note: 'The midpoint-chord machine. Witness: M(4, 2) on C has S₁ = −12 and T = 2x + 3y − 26, so the chord is 2x + 3y = 14, of length 4√3 ≈ 6.9282, with CM² = 13 and CM ⊥ chord since (2, 3)·(3, −2) = 0.',
    },
    {
      kind: 'para',
      text: 'Run the witness end to end. The point $M(4, 2)$: first the census, $S_1 = 16 + 4 - 16 + 4 - 20 = -12 < 0$ — inside, as every chord midpoint must be, and the negative value is exactly what makes the machinery honest here. Next the T expression: $4x + 2y - 2(x + 4) + (y + 2) - 20 = 2x + 3y - 26$. The sentence $T = S_1$ reads $2x + 3y - 26 = -12$, and the chord emerges as $2x + 3y = 14$ — passing through $M$ since $2 \\cdot 4 + 3 \\cdot 2 = 14$ ✓. The perpendicularity is a two-second dot product: $CM = (2, 3)$, the chord’s direction vector is $(3, -2)$ (perpendicular to the normal $(2, 3)$), and $(2, 3) \\cdot (3, -2) = 6 - 6 = 0$. The length comes from Equation (4.15) with $d^2 = CM^2 = 13$: the chord measures $2\\sqrt{25 - 13} = 2\\sqrt{12} = 4\\sqrt{3} \\approx 6.9282$. Every number in that chain is pinned, and the figure below assembles them into one picture.',
    },
    {
      kind: 'figure',
      caption: 'The chord of C bisected at M(4, 2), built by T = S₁. The chord 2x + 3y = 14 crosses the circle with M ringed at its middle, the green segment CM carries the census CM² = 2² + 3² = 13, the red right-angle mark certifies CM ⊥ chord, and the badge repeats the dot product (2, 3)·(3, −2) = 0. The chord measures 4√3 ≈ 6.9282 — the shortest of all chords through M.',
      svg: cg402F6(
        'The chord 2x + 3y = 14 of the workhorse circle, bisected at M(4, 2) and perpendicular to CM',
        'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5, the solid orange chord 2x + 3y = 14 meeting the circle at two orange endpoint dots, the ringed ink point M(4, 2) at its middle with the census S₁ = −12, the green segment CM with label CM: (2, 3), CM² = 13, and a red right-angle mark at M between CM and the chord. A badge repeats the perpendicularity check (2, 3)·(3, −2) = 0 and the chord length 4√3 ≈ 6.9282.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The shortest chord through a point',
      text: 'Among all chords of a circle that pass through a fixed interior point M, the chord BISECTED at M — the line T = S₁ — is the shortest. The reason is pure monotony in the best sense: a chord through M sits at distance $d \\le CM$ from the centre, chord length is the decreasing function $2\\sqrt{r^2 - d^2}$ of that distance, and the largest available distance $d = CM$ is achieved exactly when M is the foot of the perpendicular — that is, by the bisected chord. The two faint competitor chords in the solution diagram of the exercise ladder make the shrinkage visible: lengths 8 and 2√21 ≈ 9.1651 against the champion 4√3 ≈ 6.9282.',
    },
    {
      kind: 'para',
      text: 'One special case of the machine deserves a paragraph of its own, because the next lesson is built on it. Suppose the point $(x_1, y_1)$ is not inside but ON the circle, so that $S_1 = 0$. The sentence $T = S_1$ then collapses to $T = 0$ — and the “chord” it names is the degenerate one whose two ends have coalesced at the point itself, which is precisely the TANGENT to the circle at $(x_1, y_1)$. The bilinear expression T is therefore two machines in one: for an interior point it builds the midpoint chord, and for a boundary point it builds the tangent. The same letters, one equation, two verdicts — and a reader who has wired $T = S_1$ and $T = 0$ together in this lesson will find that the tangent-at-a-point formula, the chord of contact and the pair-of-tangents identity of lesson 4.3 are all reruns of tonight’s cast.',
    },

    /* -------------------------------------------------------------- */
    /* 8. THE LADDER ASSEMBLED                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Look back down the ladder and notice how short it is. One function — the circle’s own left-hand side, evaluated at a point — answered every question of the lesson. Its sign said where the point sits (outside, on, inside); its companion $PC \\pm r$ measured the longest and shortest reaches; the distance of a LINE from the centre, against the same radius, ruled the three-way meeting census and, at equality, produced every tangent; the square root of the very same $S_1$ measured tangents; the product $PA \\cdot PB = S_1$ made that measurement secant-independent; and the bilinear reshuffle $T = S_1$ built chords from their midpoints. Nothing in the ladder required factorising a conic, differentiating, or anything beyond linear algebra, one quadratic’s discriminant, and Pythagoras — which is exactly why examiners prize these questions: they are quick to ask and merciless to the unprepared.',
    },
    {
      kind: 'para',
      text: 'The next lesson spends this ladder immediately. Lesson 4.3 builds the tangent at a point of the circle by the sentence $T = 0$ — our bilinear machine with the right side zeroed, valid precisely because a point ON the circle has $S_1 = 0$ — and then assembles the PAIR of tangents from an external point into the single second-degree equation $SS_1 = T^2$, whose coefficients are the very $S$, $S_1$ and $T$ this lesson has been exercising. The chord of contact, the normal, and the director circle all follow. A reader who can fire the six rungs below without hesitation will find lesson 4.3 a construction site with the materials already delivered.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'The ladder is a catalogue of examination items, each worth its minutes. Expect: “show that the point … lies outside/inside” by one $S_1$ evaluation; “greatest and least distance” by $PC \\pm r$ with the nearest/farthest points named; “find k if the line … touches the circle” by the tangency condition (the $|k| = 25$ pattern); “find the length of the tangent from …” by $\\sqrt{S_1}$; and “find the chord bisected at …” by $T = S_1$. The classic lost marks, all rehearsed to refusal in this lesson: reading $S_1$ as a distance instead of a squared difference; forgetting the absolute value in the inside minimum $r - PC$; declaring a miss to be a tangent because the arithmetic nearly matched; dropping the square root in the tangent length; and writing $T = 0$ where the midpoint chord demands $T = S_1$. Run both routes — distance and discriminant — whenever a verdict matters.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'S₁ sign trichotomy: S₁ > 0 outside, S₁ = 0 on, S₁ < 0 inside — because S₁ = PC² − r² is an identity; the interior region is exactly S < 0.',
        'Maximum and minimum distance: PC + r and |PC − r|, both attained on the line CP; the witnesses √41 ± 5 ≈ 11.4031, 1.4031 from outside and 6, 4 from inside.',
        'Line–circle trichotomy: d < r secant, d = r tangent, d > r miss — decidable equally by the discriminant of the substituted quadratic; chord length 2√(r² − d²).',
        'Tangency condition: distance equals radius; the contact is the foot of the perpendicular from the centre; witnesses |k| = 25 and c₀ = −3 ± 5√2.',
        'Tangent length and power: PA = √S₁ on each tangent, and PA · PB = S₁ on every secant — the power of the point; witnesses 4, 2√7 ≈ 5.2915, 12, and the identity (√41 − 5)(√41 + 5) = 16.',
        'Chord bisected at M: the line T = S₁ — unique, perpendicular to CM, and the shortest chord through M; witness 2x + 3y = 14 of length 4√3 ≈ 6.9282.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. THE VOCABULARY REGISTER                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'S₁ (the value of S at a point)', def: 'The circle’s left-hand side evaluated at P(x₁, y₁): x₁² + y₁² + 2gx₁ + 2fy₁ + c. Identically S₁ = PC² − r²; its sign positions the point and its square root (when non-negative) measures the tangent from it.' },
        { term: 'The sign trichotomy', def: 'S₁ > 0 outside, S₁ = 0 on the circle, S₁ < 0 inside — the whole position question settled by one evaluation.' },
        { term: 'Region reading', def: 'The interior of a circle is the solution set S(x, y) < 0 and the exterior S(x, y) > 0; interrogating a region is testing one sample point.' },
        { term: 'Greatest and least distance (PC ± r)', def: 'The extremes of the distance from P to the circle, attained at the two points where the line CP pierces the circle; the absolute value guards the inside case.' },
        { term: 'Nearest and farthest points', def: 'N = C + r·(P − C)⁄PC and F = C − r·(P − C)⁄PC — the intersections of the circle with the line CP; on C from (3, −1) they are (7, −1) and (−3, −1).' },
        { term: 'The line–circle trichotomy', def: 'Secant (d < r, two meetings), tangent (d = r, one double meeting), miss (d > r, none); equivalently the sign of the discriminant of the substituted quadratic.' },
        { term: 'Chord length 2√(r² − d²)', def: 'The length of the chord cut by a line at distance d from the centre — twice the Pythagorean half-chord; the foot of the perpendicular from the centre is always the chord’s midpoint.' },
        { term: 'Tangency condition', def: 'A line touches a circle exactly when its distance from the centre equals the radius; the contact point is the foot of the perpendicular, and the radius there is perpendicular to the line.' },
        { term: 'Tangent length √S₁', def: 'Each tangent segment from an external point P has length √S₁ — the right-triangle read PA² = PC² − r² = S₁; zero on the circle, unreal inside.' },
        { term: 'Power of a point', def: 'The invariant product PA · PB = S₁ over all secants through P; the tangent-secant theorem PA² = S₁ is its equal-roots limit; signed negative inside.' },
        { term: 'T (the bilinear expression)', def: 'The linear expression obtained from S by x² → xx₁, y² → yy₁, 2x → x + x₁, 2y → y + y₁; T evaluated at the point returns S₁, and T = 0 will be the tangent at a point of the circle in lesson 4.3.' },
        { term: 'T = S₁ (the midpoint chord)', def: 'The unique chord of the circle bisected at the interior point (x₁, y₁); perpendicular to CM, hence the shortest chord through the point; witness 2x + 3y = 14 at M(4, 2) on C.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE QUIZ                                                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'On the circle x² + y² − 4x + 2y − 20 = 0, the value of S₁ at the point P(7, 3), and the position it certifies, are',
          options: ['S₁ = 41 — outside, since PC² = 41', 'S₁ = 0 — the point lies on the circle', 'S₁ = −16 — inside the circle', 'S₁ = 25 — outside, exactly one radius clear', 'S₁ = 16 — outside the circle'],
          answer: 4,
          explain: 'Direct census: 49 + 9 − 28 + 6 − 20 = 16, and the identity agrees since PC² = (7−2)² + (3+1)² = 41 while 41 − 25 = 16 — outside, with PC = √41 ≈ 6.4031 clearing r = 5. Option 1 computes PC² = 41 and stops one subtraction short: S₁ = PC² − r², not PC². Option 2 evaluates at the wrong witness — it is (7, −1) whose S₁ vanishes on this circle, not (7, 3). Option 3 flips the sign of the difference (16 would have to be negative for an inside verdict, and PC > 5 forbids that outright). Option 4 quotes the radius squared, a number that belongs to no point in particular. Only 16, positive, matches both the substitution and the distance identity.',
        },
        {
          q: 'From the interior point R(3, −1), the LEAST distance to the circle x² + y² − 4x + 2y − 20 = 0 is',
          options: ['1 — the distance PC itself', '4 — r − PC = 5 − 1', '5 — the radius, which is always the minimum reach', '6 — r + PC, the greatest distance', '24 — the size of S₁ at the point'],
          answer: 1,
          explain: 'Here PC = 1 (the point sits directly left of the centre), and for an interior point the least distance is r − PC = 5 − 1 = 4, attained at (7, −1) — the boundary point of the opening census. Option 1 quotes PC, which measures the distance to the CENTRE, not to the circle. Option 3 names the radius, which is the reach from the centre, not from R — the distances from R to the circle actually range between 4 and 6. Option 4 is the GREATEST distance, the classic max–min swap that the absolute value in Equation (4.12) exists to prevent. Option 5 treats |S₁| = 24 as a distance, but S₁ is a squared difference (PC² − r² = 1 − 25 = −24); its magnitude is not a length, and no square root was taken.',
        },
        {
          q: 'The line 3x + 4y + k = 0 touches the circle x² + y² = 25 exactly when',
          options: ['k = 25 only', 'k = −25 only', 'k = ±25', 'k = 0', 'k = ±125'],
          answer: 2,
          explain: 'The distance from the origin to the line is |k|⁄√(3² + 4²) = |k|⁄5, and tangency demands |k|⁄5 = 5, so |k| = 25: two parallel tangents, 3x + 4y = ±25, touching at (3, 4) and (−3, −4). Option 1 and Option 2 each keep half the family — one sign only — forgetting that a tangency condition on a parameter is a quadratic equation with two roots. Option 4 gives the line through the centre (distance 0), the configuration as far from tangency as a line can get. Option 5 comes from equating the distance to r² = 25 instead of r = 5, squaring the right side by slip. Only |k| = 25 satisfies the boundary condition d = r.',
        },
        {
          q: 'From the external point (9, −3), the length of each tangent drawn to the circle x² + y² − 4x + 2y − 20 = 0 is',
          options: ['28 — the value of S₁ itself', '√53 ≈ 7.2801 — the distance PC', '2√7 ≈ 5.2915', '√7 ≈ 2.6458', '√78 ≈ 8.8318'],
          answer: 2,
          explain: 'The census: S₁ = 81 + 9 − 36 − 6 − 20 = 28 > 0, so each tangent has length √S₁ = √28 = √(4 · 7) = 2√7 ≈ 5.2915, verified by the right triangle PC² − r² = (49 + 4) − 25 = 28. Option 1 forgets the square root: S₁ is a squared length, and handing up 28 as a length is a category error. Option 2 quotes PC = √53, the HYPOTENUSE of the contact triangle, not the tangent leg. Option 4 drops the factor 2 inside the radical, simplifying √28 as if it were √7. Option 5 adds the squares (53 + 25 = 78) where the tangent construction subtracts them (53 − 25 = 28) — Pythagoras run backwards.',
        },
        {
          q: 'The chord of the circle x² + y² − 4x + 2y − 20 = 0 that is bisected at M(4, 2) has equation',
          options: ['2x + 3y = −12', '2x + 3y = 14', '2x + 3y = 26', '2x + 3y = 38', '3x + 2y = 14'],
          answer: 1,
          explain: 'Build T at M: 4x + 2y − 2(x + 4) + (y + 2) − 20 = 2x + 3y − 26, and S₁ at M is 16 + 4 − 16 + 4 − 20 = −12; the chord is T = S₁, i.e. 2x + 3y − 26 = −12, i.e. 2x + 3y = 14 — through M since 2 · 4 + 3 · 2 = 14, perpendicular to CM since (2, 3)·(3, −2) = 0. Option 1 writes the raw value S₁ = −12 as the right side without carrying the constant: the equation would not even pass through M. Option 3 solves T = 0, giving 2x + 3y = 26 — the line before the midpoint move; it fails the through-test 2 · 4 + 3 · 2 = 14 ≠ 26. Option 4 flips the sign of S₁ (using +12), landing at 38. Option 5 swaps the coefficients: the normal must be CM = (2, 3), the direction from C(2, −1) to M(4, 2), not (3, 2).',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. THE EXERCISES — the ladder L1 to L5                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — eleven questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Evaluate S₁ for the circle x² + y² − 4x + 2y − 20 = 0 at each of the four points (7, 3), (7, −1), (3, −1) and (9, −3), and state in each case whether the point lies outside, on, or inside the circle.',
              solution: [
                'For C the value is $S_1 = x_1^2 + y_1^2 - 4x_1 + 2y_1 - 20$ — substitute each point in turn.',
                'At $(7, 3)$: $49 + 9 - 28 + 6 - 20 = 16 > 0$ — outside.',
                'At $(7, -1)$: $49 + 1 - 28 - 2 - 20 = 0$ — exactly on the circle.',
                'At $(3, -1)$: $9 + 1 - 12 - 2 - 20 = -24 < 0$ — inside.',
                'At $(9, -3)$: $81 + 9 - 36 - 6 - 20 = 28 > 0$ — outside.',
                'Distance cross-check: centre $(2, -1)$, $r = 5$; the four PC values are $\\sqrt{41} \\approx 6.4031$, $5$, $1$ and $\\sqrt{53} \\approx 7.2801$ — outside, on, inside, outside, agreeing with every sign.',
              ],
              answer: 'S₁ = 16, 0, −24, 28 — outside, on the circle, inside, outside.',
            },
            {
              q: 'Find the greatest and least distances from the point (7, 3) to the circle x² + y² − 4x + 2y − 20 = 0, and name the two points of the circle where the extremes are attained.',
              solution: [
                'Centre $C(2, -1)$, $r = 5$, and $PC = \\sqrt{(7-2)^2 + (3+1)^2} = \\sqrt{41} \\approx 6.4031$ — external.',
                'Greatest distance: $PC + r = \\sqrt{41} + 5 \\approx 11.4031$.',
                'Least distance: $PC - r = \\sqrt{41} - 5 \\approx 1.4031$.',
                'Unit direction from C towards P is $\\frac{1}{\\sqrt{41}}(5, 4)$, so the nearest point is $\\left(2 + \\frac{25}{\\sqrt{41}},\\, -1 + \\frac{20}{\\sqrt{41}}\\right) \\approx (5.9039, 2.1233)$ and the farthest is $\\left(2 - \\frac{25}{\\sqrt{41}},\\, -1 - \\frac{20}{\\sqrt{41}}\\right) \\approx (-1.9039, -4.1233)$.',
                'Both extremes sit on the line CP — the triangle inequality $PX \\le PC + CX$ and its reverse forbid any off-axis point from competing.',
              ],
              answer: 'Greatest √41 + 5 ≈ 11.4031 at ≈ (−1.9039, −4.1233); least √41 − 5 ≈ 1.4031 at ≈ (5.9039, 2.1233) — both on the line CP.',
            },
            {
              q: 'Classify each meeting by computing d(C, line) and comparing with r = 5, for the circle x² + y² − 4x + 2y − 20 = 0 against: (i) x + y = 5, (ii) 4x − 3y + 25 = 0, (iii) x = 7.',
              solution: [
                'The centre is $(2, -1)$ throughout.',
                '(i) $d = \\frac{|2 + (-1) - 5|}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284 < 5$ — secant.',
                '(ii) $d = \\frac{|4 \\cdot 2 - 3(-1) + 25|}{5} = \\frac{36}{5} = 7.2 > 5$ — the line misses the circle; no chord exists.',
                '(iii) $d = |7 - 2| = 5 = r$ — the boundary case: tangent, touching at $(7, -1)$, the point where $S_1 = 0$.',
                'Verdicts: secant, miss, tangent — the full trichotomy of Equation (4.13) exercised in one trio.',
              ],
              answer: '(i) 2√2 < 5, secant; (ii) 7.2 > 5, miss; (iii) d = 5 = r, tangent at (7, −1).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Determine every value of k for which the line 3x + 4y + k = 0 touches the circle x² + y² = 25, and write down the contact point of each tangent.',
              solution: [
                'Distance from the origin to the line: $d = \\frac{|k|}{\\sqrt{9 + 16}} = \\frac{|k|}{5}$.',
                'Tangency is the boundary case: $\\frac{|k|}{5} = 5$, so $|k| = 25$ and $k = \\pm 25$.',
                'Contacts are the feet of the perpendiculars from the origin: for $ax + by + c = 0$ the foot from $(0, 0)$ is $\\left(-\\frac{ac}{a^2+b^2},\\, -\\frac{bc}{a^2+b^2}\\right)$, i.e. $\\left(-\\frac{3k}{25}, -\\frac{4k}{25}\\right)$ here.',
                'For $k = -25$ the foot is $(3, 4)$; for $k = 25$ it is $(-3, -4)$.',
                'Check both: $3 \\cdot 3 + 4 \\cdot 4 - 25 = 0$ ✓ and $3(-3) + 4(-4) + 25 = 0$ ✓; each foot satisfies $x^2 + y^2 = 25$ ✓. The two contacts are the ends of the diameter $y = \\tfrac{4}{3}x$, perpendicular to the tangent pair.',
              ],
              answer: 'k = ±25; the tangents 3x + 4y − 25 = 0 and 3x + 4y + 25 = 0 touch at (3, 4) and (−3, −4).',
            },
            {
              q: 'Compute the length of each tangent drawn from P(−2, 4) to the circle x² + y² − 4x + 2y − 20 = 0, and verify your answer through the right triangle P–A–C.',
              solution: [
                'Census first: $S_1 = 4 + 16 + 8 + 8 - 20 = 16 > 0$ — P is outside, so two real tangents exist.',
                'Tangent length: $PA = \\sqrt{S_1} = \\sqrt{16} = 4$ — and both tangents from one external point are equal, so EACH has length 4.',
                'Right-triangle verification: $PC^2 = (-2 - 2)^2 + (4 + 1)^2 = 16 + 25 = 41$, and $PC^2 - r^2 = 41 - 25 = 16 = S_1$ ✓ — hypotenuse and radius leg force the tangent leg.',
                'The sign census and the distance route agree: $PC = \\sqrt{41} \\approx 6.4031 > 5 = r$, external, as $S_1 > 0$ already testified.',
                'Bonus read: 16 is also the power of P — on any secant through P, the product of the two segment lengths must again be 16.',
              ],
              answer: 'Each tangent has length √16 = 4; the verification reads PC² − r² = 41 − 25 = 16 = S₁.',
            },
            {
              q: 'The line y = x + 1 cuts the circle x² + y² − 4x + 2y − 20 = 0. Confirm the cut by the distance route, find the chord length by Pythagoras AND by direct substitution, and exhibit both endpoints.',
              figures: [
                {
                  caption: 'The secant y = x + 1 on C: the foot of the perpendicular from the centre is (0, 1) at distance 2√2, the chord measures 2√17 ≈ 8.2462, and the substituted quadratic 2x² − 17 = 0 tells the same story in algebra — discriminant 136, two real roots.',
                  svg: cg402QF1(
                    'Solution diagram: the secant y = x + 1 cutting the workhorse circle C, with chord 2√17 and foot (0, 1)',
                    'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5 and the amber line y = x + 1 meeting it at two orange points with abscissae ±√34⁄2 ≈ ±2.9155. The dashed green perpendicular from the centre to the foot (0, 1) is labelled CF = 2√2 ≈ 2.828 < 5, a red right-angle mark sits at the foot, and badges record the chord length 2√17 ≈ 8.2462 and the pair of verdicts: distance route 2√2 < 5 and discriminant route 2x² − 17 = 0 with discriminant 136.',
                  ),
                },
              ],
              solution: [
                'Distance route: $d = \\frac{|2 - (-1) + 1|}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284 < 5$ — secant, two real meetings.',
                'Chord by Pythagoras: $2\\sqrt{r^2 - d^2} = 2\\sqrt{25 - 8} = 2\\sqrt{17} \\approx 8.2462$.',
                'Substitution route: put $y = x + 1$ into the circle: $x^2 + (x+1)^2 - 4x + 2(x+1) - 20 = 2x^2 - 17 = 0$, discriminant $0 - 4 \\cdot 2 \\cdot (-17) = 136 > 0$ — the same verdict in algebra.',
                'Roots: $x = \\pm\\sqrt{\\tfrac{17}{2}} = \\pm\\tfrac{\\sqrt{34}}{2} \\approx \\pm 2.9155$; the endpoints are $\\left(\\tfrac{\\sqrt{34}}{2},\\, \\tfrac{\\sqrt{34}}{2} + 1\\right) \\approx (2.9155, 3.9155)$ and $\\left(-\\tfrac{\\sqrt{34}}{2},\\, -\\tfrac{\\sqrt{34}}{2} + 1\\right) \\approx (-2.9155, -1.9155)$.',
                'Direct length: the roots differ by $\\sqrt{34} \\approx 5.8310$ in $x$ and equally in $y$ (slope 1), so the chord measures $\\sqrt{34} \\cdot \\sqrt{2} = \\sqrt{68} = 2\\sqrt{17}$ ✓ — both routes land on the same number.',
                'Midpoint check: the foot of the perpendicular is $(0, 1)$, on the line, at distance $\\sqrt{(0-2)^2 + (1+1)^2} = \\sqrt{8} = 2\\sqrt{2}$ ✓ — and it is exactly the midpoint of the two endpoints.',
              ],
              answer: 'Secant (2√2 < 5); chord 2√17 ≈ 8.2462 by both routes; endpoints (±√34⁄2, ±√34⁄2 + 1) with midpoint (0, 1).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Find the chord of the circle x² + y² − 4x + 2y − 20 = 0 that is bisected at M(4, 2); verify that CM is perpendicular to it, compute its length, and justify that it is the shortest chord through M.',
              figures: [
                {
                  caption: 'Three chords through M(4, 2) on the workhorse circle: the horizontal y = 2 of length 8, the vertical x = 4 of length 2√21 ≈ 9.1651, and the T = S₁ chord 2x + 3y = 14 of length 4√3 ≈ 6.9282 — the bisected chord is the shortest of the family, exactly as the distance-monotony argument promises.',
                  svg: cg402QF2(
                    'Solution diagram: three chords through M(4, 2) on the workhorse circle, the T = S₁ chord being the shortest',
                    'A coordinate frame with the workhorse circle centred at (2, −1) with radius 5 and the ringed ink point M(4, 2). Two faint amber chords pass through M — the horizontal of length 8 and the vertical of length 2√21 ≈ 9.1651 — while the solid orange chord 2x + 3y = 14 of length 4√3 ≈ 6.9282 crosses the circle through M, with the dashed green segment CM of squared length 13. A badge states that the bisected chord is the shortest through M.',
                  ),
                },
              ],
              solution: [
                'Census: $S_1$ at $(4, 2)$ is $16 + 4 - 16 + 4 - 20 = -12 < 0$ — inside, as every chord midpoint must be.',
                'Build T: $4x + 2y - 2(x + 4) + (y + 2) - 20 = 2x + 3y - 26$.',
                'The bisected chord is $T = S_1$: $2x + 3y - 26 = -12$, i.e. $2x + 3y = 14$ — through M since $2 \\cdot 4 + 3 \\cdot 2 = 14$ ✓.',
                'Perpendicularity: $CM = (2, 3)$; the chord’s direction vector is $(3, -2)$; the dot product $(2, 3) \\cdot (3, -2) = 6 - 6 = 0$ ✓.',
                'Length: $CM^2 = 4 + 9 = 13$, so the chord measures $2\\sqrt{25 - 13} = 2\\sqrt{12} = 4\\sqrt{3} \\approx 6.9282$.',
                'Shortest: any chord through M sits at distance at most $CM$ from the centre, and chord length $2\\sqrt{r^2 - d^2}$ decreases as $d$ grows; the maximum $d = CM = \\sqrt{13}$ is attained only when the foot IS M — by this chord alone. The diagram’s competitors measure 8 and $2\\sqrt{21} \\approx 9.1651$, both longer ✓.',
              ],
              answer: 'The chord is 2x + 3y = 14, with CM ⊥ chord verified by (2, 3)·(3, −2) = 0, length 4√3 ≈ 6.9282 — the shortest chord through M(4, 2).',
            },
            {
              q: 'The vertical line x = 7 meets the circle x² + y² − 4x + 2y − 20 = 0. Classify the meeting by BOTH routes — distance and discriminant — and give the meeting point.',
              solution: [
                'Distance route: $d = |7 - 2| = 5 = r$ — the boundary case of the trichotomy: tangent.',
                'Substitution route: put $x = 7$ into the circle: $49 + y^2 - 28 + 2y - 20 = y^2 + 2y + 1 = (y + 1)^2 = 0$ — a perfect square, discriminant $4 - 4 = 0$ ✓.',
                'The double root $y = -1$ names the single meeting point $(7, -1)$ — counted twice, the tangent verdict written in algebra’s own hand.',
                'Geometry check: the radius from $(2, -1)$ to $(7, -1)$ is horizontal, the line $x = 7$ is vertical — perpendicular at the contact ✓; and the opening census gave $S_1 = 0$ at $(7, -1)$, the point sitting exactly on the circle.',
                'Chord bookkeeping, for contrast: Equation (4.15) with $d = r$ gives $2\\sqrt{25 - 25} = 0$ — the “chord” of a tangent has length zero, the degenerate case that keeps the formula honest.',
              ],
              answer: 'Tangent at (7, −1): the distance route gives d = 5 = r and the substitution gives (y + 1)² = 0 — one double meeting.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find every value of c₀ for which the line x + y + c₀ = 0 is tangent to the circle x² + y² − 4x + 2y − 20 = 0, and give the contact point of each tangent.',
              solution: [
                'Centre $(2, -1)$, $r = 5$; the distance is $d = \\frac{|2 + (-1) + c_0|}{\\sqrt{2}} = \\frac{|1 + c_0|}{\\sqrt{2}}$.',
                'Tangency: $\\frac{|1 + c_0|}{\\sqrt{2}} = 5$, so $|1 + c_0| = 5\\sqrt{2}$ and $c_0 = -1 \\pm 5\\sqrt{2} \\approx 6.0711$ or $-8.0711$.',
                'Contacts are the feet of the perpendiculars from C. For $c_0 = -1 + 5\\sqrt{2}$ the line’s value at C is $1 + c_0 = 5\\sqrt{2}$, so the foot is $(2, -1) - \\frac{5\\sqrt{2}}{2}(1, 1) \\approx (-1.5355, -4.5355)$.',
                'For $c_0 = -1 - 5\\sqrt{2}$ the foot is $(2, -1) + \\frac{5\\sqrt{2}}{2}(1, 1) \\approx (5.5355, 2.5355)$.',
                'Both feet satisfy the circle: each is at squared distance $\\left(\\tfrac{5\\sqrt{2}}{2}\\right)^2 + \\left(\\tfrac{5\\sqrt{2}}{2}\\right)^2 = 25$ from the centre ✓, and their midpoint is $(2, -1) = C$ — the contacts are diametrically opposite, as the two parallel tangents of a circle always are.',
              ],
              answer: 'c₀ = −1 ± 5√2 ≈ 6.0711, −8.0711; contacts ≈ (−1.5355, −4.5355) and ≈ (5.5355, 2.5355), the ends of a diameter of slope 1.',
            },
            {
              q: 'The horizontal secant y = 3 passes through P(7, 3) and cuts the circle x² + y² − 4x + 2y − 20 = 0 at A and B. Find A and B, verify that PA · PB = S₁, and deduce the tangent length from P without drawing any tangent.',
              solution: [
                'Substitute $y = 3$ into the circle: $x^2 + 9 - 4x + 6 - 20 = x^2 - 4x - 5 = 0$, i.e. $(x - 5)(x + 1) = 0$.',
                'The meetings are $A(5, 3)$ and $B(-1, 3)$ — both on the circle ✓ (e.g. $25 + 9 - 20 + 6 - 20 = 0$ at A).',
                'Segments from $P(7, 3)$: $PA = |7 - 5| = 2$ and $PB = |7 - (-1)| = 8$.',
                'Product: $PA \\cdot PB = 2 \\cdot 8 = 16$; independently, $S_1$ at $(7, 3)$ is $49 + 9 - 28 + 6 - 20 = 16$ — the power identity $PA \\cdot PB = S_1$ holds to the last unit.',
                'Tangent length without a tangent: $PA_{\\text{tangent}} = \\sqrt{PA \\cdot PB} = \\sqrt{16} = 4$ — the tangent is the geometric mean of the two secant segments, the tangent-secant theorem in one line.',
                'The same 16 appears factorised as $(\\sqrt{41} - 5)(\\sqrt{41} + 5) = 41 - 25$: secant product, tangent square and the value of S at P are one number wearing three costumes.',
              ],
              answer: 'A(5, 3), B(−1, 3); PA · PB = 2 · 8 = 16 = S₁; the tangent from P has length √16 = 4.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A point P lies at distance 13 from the centre of the circle x² + y² − 4x + 2y − 20 = 0 — take P = (15, −1) on the horizontal through the centre. Compute S₁, the tangent length, the greatest and least distances from P to the circle, and verify the power identity on the secant y = −1.',
              solution: [
                'Confirm the premise: $PC = |15 - 2| = 13$ along the horizontal through $(2, -1)$ ✓.',
                'Power first: $S_1 = PC^2 - r^2 = 169 - 25 = 144$; direct substitution agrees: $225 + 1 - 60 - 2 - 20 = 144$ ✓.',
                'Tangent length: $\\sqrt{144} = 12$ — and $5^2 + 12^2 = 13^2$ makes the contact triangle the 5-12-13 triple, the hypotenuse PC and the legs r and tangent.',
                'Extremes: greatest $PC + r = 18$, least $PC - r = 8$; the nearest point is $(7, -1)$ and the farthest $(-3, -1)$, both on the horizontal through C.',
                'Secant $y = -1$ through P: $x^2 + 1 - 4x - 2 - 20 = x^2 - 4x - 21 = (x - 7)(x + 3) = 0$ — the meetings $(7, -1)$ and $(-3, -1)$, precisely the nearest and farthest points.',
                'Power check: $PA \\cdot PB = |15 - 7| \\cdot |15 - (-3)| = 8 \\cdot 18 = 144 = S_1$ ✓ — the identity survives on this secant too, and the tangent length 12 is the geometric mean $\\sqrt{8 \\cdot 18}$.',
              ],
              answer: 'S₁ = 144; tangent length 12 (the 5-12-13 triangle); greatest and least distances 18 and 8; the secant y = −1 certifies 8 · 18 = 144 = S₁.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 12. THE FORMULA CARDS                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The value of S at a point',
      latex: 'S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = PC^2 - r^2',
      note: 'An identity, not a coincidence: the sign of S₁ positions the point (positive outside, zero on, negative inside), and the interior region is exactly S < 0. Witnesses on C: 16, 0, −24 at (7, 3), (7, −1), (3, −1).',
    },
    {
      kind: 'formula',
      name: 'Greatest and least distance from P',
      latex: 'd_{\\max} = PC + r, \\qquad d_{\\min} = |PC - r|',
      note: 'Both extremes attained on the line CP; witnesses √41 + 5 ≈ 11.4031 and √41 − 5 ≈ 1.4031 from (7, 3), and 6, 4 from the interior point (3, −1).',
    },
    {
      kind: 'formula',
      name: 'The line–circle trichotomy',
      latex: 'd < r:\\ \\text{secant}; \\qquad d = r:\\ \\text{tangent}; \\qquad d > r:\\ \\text{miss}',
      note: 'Decided equally by the discriminant of the substituted quadratic (> 0, = 0, < 0); witnesses 2√2 < 5 for y = x + 1, 7.2 > 5 for 4x − 3y + 25 = 0, and d = r for x = 7.',
    },
    {
      kind: 'formula',
      name: 'Chord cut by a line',
      latex: 'AB = 2\\sqrt{\\,r^2 - d^2\\,}',
      note: 'Twice the Pythagorean half-chord; the foot of the perpendicular from the centre is the chord’s midpoint. Witness: 2√(25 − 8) = 2√17 ≈ 8.2462 on both y = x + 1 and x + y = 5.',
    },
    {
      kind: 'formula',
      name: 'The tangency condition',
      latex: 'd(C,\\ lx + my + n = 0) = r',
      note: 'The boundary case of the trichotomy; the contact point is the foot of the perpendicular from the centre. Witnesses: |k| = 25 on x² + y² = 25, and c₀ = −3 ± 5√2 on C.',
    },
    {
      kind: 'formula',
      name: 'Length of the tangent from P',
      latex: 'PA = \\sqrt{S_1} = \\sqrt{PC^2 - r^2}',
      note: 'The right-triangle read at the contact; both tangents from one external point are equal. Witnesses: 4 from (7, 3), 2√7 ≈ 5.2915 from (9, −3), 12 at PC = 13, and 0 on the circle.',
    },
    {
      kind: 'formula',
      name: 'The power of a point',
      latex: 'PA \\cdot PB = S_1',
      note: 'Invariant over every secant through P; the tangent-secant theorem PA² = S₁ is the equal-roots limit. Witness: (√41 − 5)(√41 + 5) = 41 − 25 = 16, and 2 · 8 = 16 on the secant y = 3.',
    },
    {
      kind: 'formula',
      name: 'The chord bisected at a point',
      latex: 'T = S_1, \\qquad T = x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c',
      note: 'The unique chord with midpoint (x₁, y₁); perpendicular to CM, hence the shortest chord through the point. Witness: T = 2x + 3y − 26 with S₁ = −12 at M(4, 2) gives 2x + 3y = 14, length 4√3 ≈ 6.9282.',
    },
  ],
}

export const lessonCg403: Lesson = {
  id: 'cg-tangents-normals-chord-of-contact',
  number: '4.3',
  title: 'Tangents, Normals, Chord of Contact',
  concepts: ['the tangent at a point: T = 0', 'the normal at a point', 'the slope form and the touch condition', 'the pair of tangents SS₁ = T²', 'the chord of contact T = 0', 'the director circle'],
  objectives: [
    'Write the tangent at any point of any circle through the T = 0 machine — $x x_1 + y y_1 = a^2$ on the canonical circle and $x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0$ in general form — justify it by the double-root limiting-secant argument, and produce the witnesses 3x + 4y = 25 at (3, 4) on x² + y² = 25 (W1) and 3x + 4y − 27 = 0 at (5, 3) on the workhorse C (W5)',
    'Construct the normal at a point as the radius produced — the line through the contact point and the centre, always — landing the witnesses 4x − 3y = 0 at (3, 4) through the origin (W1) and 4x − 3y − 11 = 0 at (5, 3) through (2, −1) on C (W5), and certify each tangent–normal pair perpendicular by the dot product, as in (3, 4)·(4, −3) = 0',
    'Deploy the slope form y = mx ± a√(1+m²) together with the touch condition c₀² = a²(1+m²): sweep the m = 3/4 family on x² + y² = 25 down to exactly the twin tangents 3x − 4y ± 25 = 0 touching at (−3, 4) and (3, −4) (W2), and read the horizontal special case y = 5 as the m = 0 tangent with contact (0, 5), the condition faithfully reporting 25 = 25(1 + 0) (E4)',
    'Hunt the tangents from an external point twice over — by the slope quadratic (x₁² − a²)m² − 2x₁y₁m + (y₁² − a²) = 0, which for (7, 1) against x² + y² = 9 reads 20m² − 7m − 4 = 0 with roots (7 ± 3√41)/40 ≈ 0.6552 and −0.3052 (W3), and by the angle formula sin(θ/2) = r/PC giving θ ≈ 50.21° there and the clean θ = 60° for the tangents from (6, 0) with slopes ±1/√3 (E2)',
    'Assemble the pair of tangents SS₁ = T² and the chord of contact T = 0 from the same T machinery: expand the witness 41(x² + y² − 9) = (7x + y − 9)² into 4x² + 7xy − 20y² − 63x − 9y + 225 = 0 (W3), write the chord of contact 7x + y = 9 with distance 9/√50 ≈ 1.2728 < 3 and contact abscissae x = (63 ± 3√41)/50 (W4), and its cousin 5x + 12y = 25 from (5, 12) with tangent length 12 and OP = 13 (E3)',
    'Derive the director circle x² + y² = 2a² and its general avatar (x + g)² + (y + f)² = 2(g² + f² − c) — x² + y² = 18 of radius 3√2 ≈ 4.2426 with the witness (3, 3) whose tangents x = 3 and y = 3 meet at 90° (W6), and (x − 2)² + (y + 1)² = 50 for the workhorse C — while keeping the honest negative: (4, 2) lies inside C with S₁ = −12, and no real tangents exist there (E5)',
  ],
  prerequisites: ['cg-circle-equation-all-forms', 'cg-position-intersection-tangent-length', 'cg-line-slope-and-the-forms-of-its-equation'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.2 ended with the tangent as a promise: a length √S₁ waiting at the end of a right triangle, drawn from any external point. This lesson cashes the promise in full. A tangent is now an EQUATION, not just a segment — the line that meets the circle twice at one and the same point — and we shall write it down three different ways: pinned to a known contact point, swept through a known slope, and paired up from a known external point. Each way ends in a formula that the T-machine of the previous lesson makes almost mechanical, and every formula in this lesson is proved, not just displayed.',
    },
    {
      kind: 'para',
      text: 'The cast of carriers is the chapter’s shared one. The workhorse circle $C$ keeps its costume from lessons 4.1 and 4.2: $x^2 + y^2 - 4x + 2y - 20 = 0$, centre $C(2, -1)$, radius $r = 5$, census $g = -2$, $f = 1$, $c = -20$; alongside it the canonical circles x² + y² = 25 and x² + y² = 9 keep the arithmetic clean. The lesson climbs six rungs — tangent at a point, normal at a point, the slope form, the pair of tangents from an external point, the chord of contact, the director circle — and then does the most important thing a rigorous text can do: it exhibits a point from which NO tangent can be drawn at all, and refuses to fake one.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE TANGENT AT A POINT: T = 0                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Tangent at a Point: T = 0' },
    {
      kind: 'para',
      text: 'Take a point $(x_1, y_1)$ lying ON a circle and ask for the line that touches the circle there and nowhere else. Lesson 4.2 already met the answer from the distance side: the tangent is the line through $(x_1, y_1)$ whose gap from the centre equals the radius, and its direction is perpendicular to the radius. What is new here is an algebraic machine that writes the tangent down without computing any distance at all. Build the expression $T$ from the circle’s own left-hand side by the doubling rule: replace $x^2$ by $x x_1$, $y^2$ by $y y_1$, $2gx$ by $g(x + x_1)$, $2fy$ by $f(y + y_1)$, and leave $c$ alone. Then the tangent at the point is exactly the line $T = 0$ — one substitution, no case analysis, works on every circle we own.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The T-machine and the tangent it writes',
      text: 'For the circle $S \\equiv x^2 + y^2 + 2gx + 2fy + c = 0$ and a point $(x_1, y_1)$ of it, define $T = x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c$. The tangent at the point is the line $T = 0$. On the canonical circle $x^2 + y^2 = a^2$ this collapses to the memorable $x x_1 + y y_1 = a^2$: the product form every examination wants. The same $T$ will later serve twice more — as the chord of contact (the same equation read from an EXTERNAL point) and inside the pair of tangents $S S_1 = T^2$ — so the investment made here pays three times.',
    },
    {
      kind: 'equation',
      latex: 'x x_1 + y y_1 = a^2 \\quad \\text{on } x^2 + y^2 = a^2; \\qquad x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0 \\quad \\text{in general — the tangent at } (x_1, y_1): \\; T = 0 \\tag{4.21}',
      note: 'The tangent machine. W1: at (3, 4) on x² + y² = 25 the tangent is 3x + 4y = 25 (check: 3·3 + 4·4 = 25). W5: at (5, 3) on the workhorse C the tangent is 3x + 4y − 27 = 0 (check: 15 + 12 − 27 = 0).',
    },
    {
      kind: 'derivation',
      title: 'Why T = 0 is the tangent and not something weaker',
      statement: 'Claim: on the canonical circle $x^2 + y^2 = a^2$, the line $x x_1 + y y_1 = a^2$ passes through the contact point, meets the circle there with multiplicity two, and meets it nowhere else.',
      steps: [
        {
          label: 'It passes through the point',
          explanation: 'Substituting $x = x_1$, $y = y_1$ into the left side gives $x_1^2 + y_1^2$, which equals $a^2$ precisely because the point lies on the circle. So the contact point satisfies the line — the line is anchored where it must be.',
          formula: 'x_1 x_1 + y_1 y_1 = x_1^2 + y_1^2 = a^2',
        },
        {
          label: 'Solve the meeting honestly',
          explanation: 'A point $(x, y)$ of both the line and the circle satisfies $y = (a^2 - x x_1)/y_1$ (for $y_1 \neq 0$) and $x^2 + y^2 = a^2$; substituting and clearing denominators yields a quadratic in $x$ one of whose roots is $x_1$.',
          formula: 'y_1^2 x^2 + (a^2 - x x_1)^2 = a^2 y_1^2',
        },
        {
          label: 'Factor and count roots',
          explanation: 'The quadratic factors as $(x - x_1)^2 (x_1^2 + y_1^2) = 0$ — the algebra is honest enough to say DOUBLE ROOT in its own hand. Multiplicity two at $(x_1, y_1)$ and no other root: the defining property of a tangent, obtained without drawing anything.',
          formula: '(x - x_1)^2\\,(x_1^2 + y_1^2) = 0',
        },
        {
          label: 'Lift to the general circle',
          explanation: 'Translating the canonical result by the centre $(-g, -f)$ — or equivalently running the same double-root computation on $x^2 + y^2 + 2gx + 2fy + c = 0$ — produces the general tangent $x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0$ of Equation (4.21). The machine is a theorem, not a mnemonic.',
          formula: 'T \\equiv x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0',
        },
      ],
      result: 'T = 0 meets the circle at (x₁, y₁) with multiplicity exactly two — the tangent, proved by root-counting rather than asserted by memory.',
    },
    {
      kind: 'para',
      text: 'Run the machine on witness W1 and watch how little work remains. On x² + y² = 25 at the point (3, 4): the product form $x x_1 + y y_1 = 25$ becomes $3x + 4y = 25$, and the checks are one line each — the point lies on the circle since $9 + 16 = 25$, and the line passes through the point since $3 \\cdot 3 + 4 \\cdot 4 = 25$. The slope of this tangent is $-3/4$, and the radius from the origin to (3, 4) has slope $4/3$; the product of the slopes is $-1$, the perpendicularity the geometry demanded. The figure below fixes the whole configuration: circle, contact, tangent running down to the right, and the normal — the radius produced — shooting through the origin on the same straight line.',
    },
    {
      kind: 'figure',
      caption: 'Witness W1 drawn whole: the circle x² + y² = 25, the contact point (3, 4), the tangent 3x + 4y = 25 falling to the right with slope −3/4, and the normal 4x − 3y = 0 — the radius produced through the origin. The right-angle mark at the contact certifies that the radius direction (3, 4) and the tangent direction (4, −3) annihilate each other in the dot product: 12 − 12 = 0. Every tangent–normal pair in this lesson passes the same one-line test.',
      svg: cg403F1(
        'The tangent 3x + 4y = 25 and the normal 4x − 3y = 0 at the point (3, 4) on the circle x² + y² = 25, with the right angle between radius and tangent marked at the contact',
        'A coordinate frame with the blue circle x² + y² = 25 centred at the origin. The green tangent line 3x + 4y = 25 passes through the violet contact point (3, 4) and falls to the right with slope −3/4. The violet normal 4x − 3y = 0 runs through the origin and the contact point as the radius produced, labelled r = 5. A red right-angle mark sits at the contact between the radius direction (3, 4) and the tangent direction (4, −3), and a badge records the witness W1 with the dot-product check 12 − 12 = 0 in the base panel.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 2. THE NORMAL AT A POINT                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Normal at a Point: the Radius Produced' },
    {
      kind: 'para',
      text: 'The normal is the tangent’s silent partner: the line through the contact point PERPENDICULAR to the tangent there. For a circle the partner has no independent life — the perpendicular to the tangent at the contact is the radius itself, so the normal at any point of a circle is simply the line joining that point to the centre. This is the great simplification circles enjoy over every other conic: parabola normals need calculus, ellipse normals need eccentric anomaly, but circle normals need only two points and a ruler. Write the normal through $(x_1, y_1)$ and the centre $(-g, -f)$ in two-point form, or on the canonical circle read it directly as $y_1 x - x_1 y = 0$, the line through the origin and the contact.',
    },
    {
      kind: 'equation',
      latex: '\\text{the normal at } (x_1, y_1) \\text{ is the line through } (x_1, y_1) \\text{ and the centre } (-g, -f); \\qquad x^2 + y^2 = a^2 \\; \\Rightarrow \\; y_1 x - x_1 y = 0 \\tag{4.22}',
      note: 'The normal rule: always through the centre, never computed from scratch. W1: at (3, 4) the normal is 4x − 3y = 0, straight through the origin. W5: at (5, 3) on C it is 4x − 3y − 11 = 0, through (2, −1) — perpendicular to its tangent, since (3, 4)·(4, −3) = 0.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Tangent and normal: do not swap the directions',
      text: 'The classic slip is to compute one direction vector and hand it to the other line. The tangent direction at $(x_1, y_1)$ on $x^2 + y^2 = a^2$ is $(y_1, -x_1)$ (perpendicular to the radius); the normal direction is the radius itself $(x_1, y_1)$. Test any candidate line by the dot product BEFORE trusting it: the tangent–normal pair at (3, 4) passes because (3, 4)·(4, −3) = 12 − 12 = 0, and a swapped pair such as (3, 4)·(3, 4) = 25 would expose the error instantly. Second slip: writing the normal only from the canonical template and forgetting that on a SHIFTED circle it must pass through the shifted centre — the normal at (5, 3) on C runs through (2, −1), not through the origin.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 (pinned E1) — tangent and normal at (−2, 2) on the workhorse C',
      steps: [
        'The point test first: $S_1$ at $(-2, 2)$ is $4 + 4 + 8 + 4 - 20 = 0$ — the point lies exactly on C, so a tangent exists and the T-machine is licensed.',
        'Build $T$ with $(x_1, y_1) = (-2, 2)$: $-2x + 2y - 2(x - 2) + (y + 2) - 20 = -4x + 3y - 14$.',
        'The tangent is $T = 0$: $-4x + 3y - 14 = 0$, written in forward sign as $4x - 3y + 14 = 0$ — and the engine check reads $4(-2) - 3(2) + 14 = 0$ ✓.',
        'The normal is the line through $(-2, 2)$ and the centre $(2, -1)$: direction $(4, -3)$, slope $-3/4$, equation $3x + 4y - 2 = 0$ — it passes both points: $3(2) + 4(-1) - 2 = 0$ ✓ and $3(-2) + 4(2) - 2 = 0$ ✓.',
        'Perpendicularity by dot product: tangent direction $(4, -3)$ against normal direction $(3, 4)$: $12 - 12 = 0$ ✓ — the pair is certified.',
      ],
      answer: 'Tangent 4x − 3y + 14 = 0; normal 3x + 4y − 2 = 0 through the centre (2, −1); perpendicularity certified by (4, −3)·(3, 4) = 0.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE SLOPE FORM AND THE TOUCH CONDITION                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Slope Form and the Touch Condition' },
    {
      kind: 'para',
      text: 'The tangent at a point needs the point; often the POINT is the unknown and the SLOPE is given — every tangent of gradient m to x² + y² = a², please. The distance machine of lesson 4.2 answers at once. A line of slope m and intercept c₀ has distance $|c_0|/\\sqrt{1 + m^2}$ from the origin, and it touches the circle exactly when that distance equals the radius a. Squaring gives the touch condition $c_0^2 = a^2(1 + m^2)$, so the intercept is forced to $c_0 = \\pm a\\sqrt{1 + m^2}$: for every slope there are exactly TWO tangents, symmetric about the origin, and no third. Substituting back produces the slope form of Equation (4.23) — the only formula in coordinate geometry that wears its perpendicular distance on its sleeve.',
    },
    {
      kind: 'equation',
      latex: 'y = m x \\pm a\\sqrt{1 + m^2}; \\qquad y = m x + c_0 \\text{ touches } x^2 + y^2 = a^2 \\; \\Longleftrightarrow \\; c_0^2 = a^2 (1 + m^2) \\tag{4.23}',
      note: 'The slope form and its touch condition. W2: m = 3/4 on x² + y² = 25 gives y = (3/4)x ± 25/4, i.e. 3x − 4y ± 25 = 0, touching at (−3, 4) and (3, −4); the condition reads (25/4)² = 625/16 = 25 · (25/16). E4: y = 5 is the m = 0 tangent with contact (0, 5), the condition faithfully reporting 25 = 25(1 + 0).',
    },
    {
      kind: 'para',
      text: 'Witness W2 runs the sweep at $m = 3/4$ on x² + y² = 25. The condition demands $c_0^2 = 25(1 + 9/16) = 25 \\cdot 25/16 = 625/16$, so $c_0 = \\pm 25/4$ — and out come the twin lines $y = \\tfrac{3}{4}x \\pm \\tfrac{25}{4}$, or with signs standardised, $3x - 4y \\pm 25 = 0$. The contact of $y = mx + c_0$ is the foot of the perpendicular from the origin, $\\left(-\\tfrac{m c_0}{1 + m^2}, \\; \\tfrac{c_0}{1 + m^2}\\right)$: for $c_0 = 25/4$ that is $(-3, 4)$ and for $c_0 = -25/4$ it is $(3, -4)$, both on the circle ($9 + 16 = 25$) and each on its own line ($3(-3) - 4(4) + 25 = 0$; $3(3) - 4(-4) - 25 = 0$). The two contacts are diametrically opposite, and the diameter through them has slope $-4/3$ — perpendicular, as it must be, to the whole family it terminates.',
    },
    {
      kind: 'figure',
      caption: 'The slope-family sweep at m = 3/4 on x² + y² = 25. The faint grey member 3x − 4y = 0 through the centre is an ordinary secant — a whole one-parameter family of parallels slides across the circle, most of them cutting twice. Exactly two members of the family sit at distance 5 from the origin: the green tangents 3x − 4y + 25 = 0 and 3x − 4y − 25 = 0, touching at (−3, 4) and (3, −4). The amber dashed diameter of slope −4/3 carries both contacts, perpendicular to every line of the family — the picture behind the touch condition c₀² = 625/16.',
      svg: cg403F2(
        'The slope-m = 3/4 family on x² + y² = 25: the two tangent members 3x − 4y ± 25 = 0 with contact points (−3, 4) and (3, −4), the diameter through the contacts, and a secant member of the same family',
        'A coordinate frame with the blue circle x² + y² = 25 centred at the origin. Two solid green parallel lines of slope 3/4 — 3x − 4y + 25 = 0 above and 3x − 4y − 25 = 0 below — touch the circle at the violet points (−3, 4) and (3, −4). A dashed amber diameter of slope −4/3 runs through both contact points and the origin, and a faint grey dashed line 3x − 4y = 0 shows a secant member of the same parallel family. The base panel states the touch condition c₀² = 625/16 = 25 · (1 + 9/16), certifying that the family has exactly two tangents.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 2 (pinned E4) — the horizontal special case: y = 5 on x² + y² = 25',
      steps: [
        'Read the line in slope form: $y = 5$ is $y = 0 \\cdot x + 5$ — slope $m = 0$, intercept $c_0 = 5$.',
        'The touch condition: $c_0^2 = 25$ on the right and $a^2(1 + m^2) = 25(1 + 0) = 25$ on the left — $25 = 25$ ✓, the condition holds with nothing to spare and nothing missing.',
        'The contact is the foot of the perpendicular from the origin: $\\left(-\\tfrac{m c_0}{1 + m^2}, \\tfrac{c_0}{1 + m^2}\\right) = (0, 5)$ — directly above the centre, as geometry expects for a horizontal tangent.',
        'The twin $y = -5$ satisfies the same condition ($25 = 25$), touching at $(0, -5)$: a circle owns its horizontal tangents in pairs, one above and one below.',
        'Moral: the slope form does not fear special cases — feeding it m = 0 is not cheating the formula but confirming it at the boundary where the square root shrinks to 1.',
      ],
      answer: 'y = 5 touches x² + y² = 25 at (0, 5); the touch condition reads 25 = 25(1 + 0), and the twin y = −5 touches at (0, −5).',
    },

    /* -------------------------------------------------------------- */
    /* 4. TANGENTS FROM AN EXTERNAL POINT                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Tangents from an External Point: the Slope Quadratic and the Angle' },
    {
      kind: 'para',
      text: 'Now stand OUTSIDE the circle at $P(x_1, y_1)$ with $S_1 > 0$ and draw both tangents by hand of algebra. Let a candidate line through P have slope m; its intercept is forced by the passage through P: $c_0 = y_1 - m x_1$. The touch condition $c_0^2 = a^2(1 + m^2)$ then becomes a QUADRATIC EQUATION in m alone — $(x_1^2 - a^2) m^2 - 2 x_1 y_1 m + (y_1^2 - a^2) = 0$ — whose two roots are precisely the slopes of the two tangents. The quadratic is the external-point engine: two real roots when $S_1 > 0$ (outside), a repeated root when $S_1 = 0$ (on the circle, the two tangents fused), and no real roots when $S_1 < 0$ (inside — the honest negative this lesson ends on).',
    },
    {
      kind: 'equation',
      latex: '(x_1^2 - a^2)\\, m^2 - 2 x_1 y_1\\, m + (y_1^2 - a^2) = 0 \\qquad \\text{(the slopes of the tangents from } (x_1, y_1) \\text{ to } x^2 + y^2 = a^2\\text{)} \\tag{4.24}',
      note: 'The slope quadratic. W3: from (7, 1) to x² + y² = 9 it reads 40m² − 14m − 8 = 0, i.e. 20m² − 7m − 4 = 0, with roots m = (7 ± 3√41)/40 ≈ 0.6552 and −0.3052; S₁ = 41 > 0 certifies the point is outside. E2: from (6, 0) it reads 27m² − 9 = 0, so m = ±1/√3 ≈ ±0.5774.',
    },
    {
      kind: 'para',
      text: 'Witness W3 works the quadratic on $P(7, 1)$ against x² + y² = 9. Eligibility first: $S_1 = 49 + 1 - 9 = 41 > 0$, so P is outside (indeed $PC = \\sqrt{50} \\approx 7.0711 > 3$) and two real tangents owe us their existence. The quadratic: $(49 - 9) m^2 - 14 m + (1 - 9) = 0$, that is $20 m^2 - 7 m - 4 = 0$, with roots $m = \\tfrac{7 \\pm \\sqrt{49 + 320}}{40} = \\tfrac{7 \\pm 3\\sqrt{41}}{40}$, numerically $0.6552$ and $-0.3052$. The tangents are $y - 1 = m(x - 7)$, and the distance check $|1 - 7m|/\\sqrt{1 + m^2} = 3$ holds for each root — which is exactly the statement $(1 - 7m)^2 = 9(1 + m^2)$, the very equation the quadratic encodes. Each tangent also has length $\\sqrt{41} \\approx 6.4031$ by the right triangle of lesson 4.2.',
    },
    {
      kind: 'para',
      text: 'The ANGLE between the two tangents comes without solving anything. In the right triangle P–A–C (A the contact), the angle at P between PA and PC is $\\theta/2$ where $\\theta$ is the full angle between the tangents, and $\\sin(\\theta/2) = CA/PC = r/PC$ — the radius over the centre-distance. For W3: $\\sin(\\theta/2) = 3/\\sqrt{50} \\approx 0.4243$, so $\\theta/2 \\approx 25.10°$ and $\\theta \\approx 50.21°$, all before either slope is computed. The formula also explains the director circle before we formally meet it: as P retreats, PC grows and $\\theta$ narrows; as P approaches the circle, PC → r and $\\theta/2 \\to 90°$; and exactly when $PC = r\\sqrt{2}$ we get $\\sin(\\theta/2) = 1/\\sqrt{2}$, a right angle between tangents — the locus of such points is the director circle of the next section.',
    },
    {
      kind: 'equation',
      latex: '\\sin\\tfrac{\\theta}{2} = \\tfrac{r}{PC} \\qquad \\text{(the angle between the two tangents drawn from an external point P)} \\tag{4.25}',
      note: 'The angle formula, from the contact triangle alone. W3: sin(θ/2) = 3/√50 → θ/2 ≈ 25.10°, θ ≈ 50.21°. E2: sin(θ/2) = 3/6 = 1/2 → θ = 60° from (6, 0). On the director circle r/PC = 1/√2 → θ = 90° — the property the director circle is named for.',
    },
    {
      kind: 'figure',
      caption: 'Witness W3 drawn whole: the two tangents from P(7, 1) to x² + y² = 9, with slopes (7 ± 3√41)/40 ≈ 0.6552 and −0.3052, touching at (1.645, −2.509) and (0.876, 2.869). The dashed violet segment is PC = √50 ≈ 7.0711, and the red arc at P spans the angle θ ≈ 50.21° between the tangent rays — the angle delivered by sin(θ/2) = 3/√50 without solving the slope quadratic at all. Each tangent segment measures √41 ≈ 6.4031, the equal-tangents fact of lesson 4.2 made visible.',
      svg: cg403F3(
        'The two tangents from the external point (7, 1) to the circle x² + y² = 9, their contact points, the dashed centre-distance √50, and the angle θ ≈ 50.21° between the tangent rays',
        'A coordinate frame with the blue circle x² + y² = 9 centred at the origin and the ringed amber external point P(7, 1). Two solid green tangent lines with slopes ≈ 0.6552 and −0.3052 run from P through the violet contact points (1.645, −2.509) and (0.876, 2.869). A dashed violet segment joins P to the origin, labelled PC = √50 ≈ 7.0711, and a red arc at P spans the angle θ ≈ 50.21° between the two tangent rays. The base panel records S₁ = 41, sin(θ/2) = 3/√50, θ/2 ≈ 25.10° and the tangent length √41 ≈ 6.4031.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 (pinned E2) — the clean pair: tangents from (6, 0) to x² + y² = 9',
      steps: [
        'Eligibility: $S_1 = 36 - 9 = 27 > 0$ — outside, with $PC = 6$ along the x-axis; two real tangents exist.',
        'The slope quadratic (4.24): $(36 - 9) m^2 - 2 \\cdot 6 \\cdot 0 \\cdot m + (0 - 9) = 27 m^2 - 9 = 0$, so $m^2 = 1/3$ and $m = \\pm 1/\\sqrt{3} \\approx \\pm 0.5774$.',
        'The tangents: $y = \\pm \\tfrac{x}{\\sqrt{3}} \\mp 2\\sqrt{3}$ (intercepts $c_0 = \\mp 2\\sqrt{3} \\approx \\mp 3.4641$); the distance check $|c_0|/\\sqrt{1 + m^2} = 2\\sqrt{3} \\cdot \\tfrac{\\sqrt{3}}{2} = 3 = r$ ✓ for each.',
        'Contacts: the feet of the perpendiculars from the origin are $(1.5, -\\tfrac{3\\sqrt{3}}{2}) \\approx (1.5, -2.5981)$ and $(1.5, \\tfrac{3\\sqrt{3}}{2})$ — symmetric about the line OP, as they must be for a point on the x-axis.',
        'The angle, with no quadratic in sight: $\\sin(\\theta/2) = r/PC = 3/6 = 1/2$, so $\\theta/2 = 30°$ and $\\theta = 60°$ — the cleanest pair in the lesson.',
      ],
      answer: 'm = ±1/√3 ≈ ±0.5774; tangents y = ±x/√3 ∓ 2√3; contacts (1.5, ±3√3/2); the angle between the tangents is exactly 60°.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE PAIR OF TANGENTS: SS₁ = T²                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Pair of Tangents: SS₁ = T²' },
    {
      kind: 'para',
      text: 'Two tangent LINES from one external point deserve ONE joint equation — the same economy lesson 3.3 enjoyed with chord pairs through the origin. The result is the most compact formula of the circle chapter: the pair of tangents from $(x_1, y_1)$ to the circle $S = 0$ is $S S_1 = T^2$, where $S$ is the circle’s own expression, $S_1$ its value at P, and $T$ the machine value at a running point $(x, y)$. Nothing new to memorise: every ingredient is already on the bench. The joint equation is a second-degree curve that degenerates into exactly the two tangent lines, passes through P (where $T = S_1$ makes the equation read $S_1 \\cdot S_1 = S_1^2$), and touches the circle at the two contact points.',
    },
    {
      kind: 'equation',
      latex: 'S S_1 = T^2 \\qquad \\text{(the joint equation of the pair of tangents from } (x_1, y_1)\\text{)} \\tag{4.26}',
      note: 'The pair machine. W3: 41(x² + y² − 9) = (7x + y − 9)² — the pair from (7, 1) to x² + y² = 9, which expands and simplifies to 4x² + 7xy − 20y² − 63x − 9y + 225 = 0. At (3, 3) on x² + y² = 9 the same machine gives (x − 3)(y − 3) = 0 — the perpendicular pair x = 3, y = 3, exactly as the director circle promises.',
    },
    {
      kind: 'derivation',
      title: 'Why the pair of tangents is SS₁ = T²',
      statement: 'Claim: a point $(x, y)$ lies on a tangent from $P(x_1, y_1)$ to $x^2 + y^2 = a^2$ if and only if it satisfies $S S_1 = T^2$.',
      steps: [
        {
          label: 'Parametrise the line through P',
          explanation: 'Any line through P carries the points $P + t(l, m) = (x_1 + l t,\\, y_1 + m t)$. Substituting into the circle gives a quadratic in the parameter t whose roots locate the meetings.',
          formula: '(l^2 + m^2)\\, t^2 + 2(x_1 l + y_1 m)\\, t + S_1 = 0',
        },
        {
          label: 'Impose the double root',
          explanation: 'The line is a tangent exactly when that quadratic has a repeated root, i.e. zero discriminant: $(x_1 l + y_1 m)^2 = S_1 (l^2 + m^2)$. This is the pair of tangent DIRECTIONS written as one equation in $(l : m)$ — the two roots of the slope quadratic of (4.24) in direction clothing.',
          formula: '(x_1 l + y_1 m)^2 = S_1 (l^2 + m^2)',
        },
        {
          label: 'Convert directions back to points',
          explanation: 'A running point $(x, y)$ lies on one of the two lines exactly when its direction from P, namely $(l, m) = (x - x_1, y - y_1)$, satisfies the direction condition. Substituting and cleaning: $x_1(x - x_1) + y_1(y - y_1) = T - S_1$, while $(x - x_1)^2 + (y - y_1)^2 = S - 2T + S_1$ (both identities are pure bookkeeping).',
          formula: '(T - S_1)^2 = S_1\\,(S - 2T + S_1)',
        },
        {
          label: 'Cancel down to the compact form',
          explanation: 'Expanding both sides, the terms $-2 T S_1$ and $S_1^2$ cancel, leaving exactly $T^2 = S_1 S$. The heavy joint equation and the three-letter formula are the same curve — and on the workhorse witnesses the formula reads $41(x^2 + y^2 - 9) = (7x + y - 9)^2$ at a glance.',
          formula: 'T^2 = S_1 S \\qquad \\text{i.e.} \\qquad S S_1 = T^2',
        },
      ],
      result: 'SS₁ = T² is proved: the pair of tangents from an external point is one second-degree equation assembled entirely from ingredients the lesson already owns.',
    },
    {
      kind: 'para',
      text: 'Expand witness W3 to see the pair as raw material. The equation $41(x^2 + y^2 - 9) = (7x + y - 9)^2$ spreads to $41 x^2 + 41 y^2 - 369 = 49 x^2 + y^2 + 81 + 14 x y - 126 x - 18 y$, and collecting everything left gives $-8 x^2 + 40 y^2 - 14 x y + 126 x + 18 y - 450 = 0$ — divide by $-2$: the joint equation $4 x^2 + 7 x y - 20 y^2 - 63 x - 9 y + 225 = 0$. It passes through P (substituting (7, 1): $196 + 49 - 20 - 441 - 9 + 225 = 0$ ✓) and factorises along the two slopes $(7 \\pm 3\\sqrt{41})/40$ already delivered by the slope quadratic — the two routes agree to the last coefficient. And when P happens to sit on the director circle, the pair degenerates into perpendicular lines, the cross-check the next section turns into a definition.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE CHORD OF CONTACT: T = 0 AGAIN                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chord of Contact: T = 0, Read from Outside' },
    {
      kind: 'para',
      text: 'Draw both tangents from an external point P and join their two contact points: the joining line is the CHORD OF CONTACT. The beautiful fact is that its equation is the tangent machine AGAIN — the very same $T = 0$ of Equation (4.21), now read with $(x_1, y_1)$ an EXTERNAL point. On x² + y² = a² the chord of contact from $(x_1, y_1)$ is $x x_1 + y y_1 = a^2$. One equation, two duties: on the circle it is the tangent at a known contact; from outside it is the polar line carrying both unknown contacts at once. The same T that tangent-ised a point on the circle now chord-ises a point off it — the machine does not care where the point sits, only the reading changes.',
    },
    {
      kind: 'equation',
      latex: 'x x_1 + y y_1 = a^2; \\quad x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0 \\qquad \\text{(the chord of contact from } (x_1, y_1)\\text{)} \\tag{4.27}',
      note: 'The chord-of-contact machine: T = 0 read from an external point. W4: from (7, 1) to x² + y² = 9 it is 7x + y = 9. E3: from (5, 12) to x² + y² = 25 it is 5x + 12y = 25. The chord of contact is the polar of P — and the tangency points of the pair SS₁ = T² are exactly its meetings with the circle.',
    },
    {
      kind: 'para',
      text: 'Witness W4: from $P(7, 1)$ to x² + y² = 9 the chord of contact is $7x + y = 9$. Is it a REAL chord? Its distance from the origin is $9/\\sqrt{49 + 1} = 9/\\sqrt{50} \\approx 1.2728$, comfortably under the radius 3 — so yes, it cuts the circle at two honest points. Solving $7x + y = 9$ against $x^2 + y^2 = 9$ gives $50 x^2 - 126 x + 72 = 0$, i.e. $25 x^2 - 63 x + 36 = 0$, with roots $x = \\tfrac{63 \\pm \\sqrt{3969 - 3600}}{50} = \\tfrac{63 \\pm 3\\sqrt{41}}{50}$ — numerically $1.6442$ and $0.8758$, the abscissae of the two contacts already met in figure W3, with ordinates $y = 9 - 7x$ landing at $-2.509$ and $2.869$. Every number here is engine-pinned, and every number was available two ways: from the chord line directly, or as the contact pair of the pair-of-tangents equation.',
    },
    {
      kind: 'equation',
      latex: 'd\\left(O, \\, x x_1 + y y_1 = a^2\\right) = \\frac{a^2}{\\sqrt{x_1^2 + y_1^2}} \\qquad \\text{(a true chord exactly when } a^2 / \\sqrt{x_1^2 + y_1^2} < a\\text{, i.e. when } \\sqrt{x_1^2 + y_1^2} > a\\text{)} \\tag{4.28}',
      note: 'The reality test for the chord of contact. W4: 9/√50 ≈ 1.2728 < 3 — the chord of contact really cuts x² + y² = 9, contacts at x = (63 ± 3√41)/50, y = 9 − 7x. E3: from (5, 12) to x² + y² = 25 the distance is 25/13 ≈ 1.9231 < 5 — again a true chord.',
    },
    {
      kind: 'figure',
      caption: 'Witness W4 drawn whole: from the external point P(7, 1) the two faint green tangents reach the circle at the contacts (0.876, 2.869) and (1.645, −2.509), and the amber chord of contact 7x + y = 9 joins them and runs on. The dashed violet perpendicular drops from the origin to the foot (1.26, 0.18), measuring d = 9/√50 ≈ 1.2728 < 3 — the reality certificate that the chord genuinely cuts the circle. The contact abscissae x = (63 ± 3√41)/50 are engine-pinned on both the chord and the circle.',
      svg: cg403F4(
        'The chord of contact 7x + y = 9 drawn from the external point (7, 1) to the circle x² + y² = 9, with both contacts, the dashed perpendicular from the origin, and the distance 9/√50 ≈ 1.2728',
        'A coordinate frame with the blue circle x² + y² = 9 centred at the origin and the ringed amber external point P(7, 1). Two faint dashed green tangents run from P to the violet contact points (0.876, 2.869) and (1.645, −2.509). The solid amber chord of contact 7x + y = 9 joins the contacts and extends beyond them. A dashed violet perpendicular from the origin meets the chord at the foot (1.26, 0.18) with a small red right-angle mark, labelled d = 9/√50 ≈ 1.2728 < 3. The base panel repeats the chord equation and the contact abscissae (63 ± 3√41)/50.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 (pinned E3) — the chord of contact from (5, 12) to x² + y² = 25',
      steps: [
        'Eligibility: $S_1 = 25 + 144 - 25 = 144 > 0$ — outside, with $PC = \\sqrt{25 + 144} = 13$; the tangent length is $\\sqrt{144} = 12$, and $5^2 + 12^2 = 13^2$ makes the contact triangle the 5-12-13 triple.',
        'The chord of contact: $x x_1 + y y_1 = 25$ with $(x_1, y_1) = (5, 12)$ reads $5x + 12y = 25$ — one line carrying both contacts.',
        'Reality test by (4.28): the distance from the origin is $25/\\sqrt{25 + 144} = 25/13 \\approx 1.9231 < 5$ — a true chord, cutting the circle twice.',
        'The contacts: one is $A(5, 0)$ (the vertical tangent $x = 5$ from P touches there), the other is $B \\approx (-3.52, 3.55)$; both satisfy $5x + 12y = 25$ ✓ and $x^2 + y^2 = 25$ ✓.',
        'Cross-check by the pair machine: $S S_1 = T^2$ reads $144(x^2 + y^2 - 25) = (5x + 12y - 25)^2$, whose contact points are the same $A$ and $B$ — three routes, one chord.',
      ],
      answer: 'Chord of contact 5x + 12y = 25 at distance 25/13 ≈ 1.9231 < 5 from the origin; tangent length 12, PC = 13 — the 5-12-13 triangle.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE DIRECTOR CIRCLE                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Director Circle: Where Tangents Meet at Right Angles' },
    {
      kind: 'para',
      text: 'Among all external points, one locus deserves a name of its own: the points from which the two tangents meet at a RIGHT ANGLE. The angle formula $\\sin(\\theta/2) = r/PC$ hands over the locus immediately — $\\theta = 90°$ demands $\\sin 45° = 1/\\sqrt{2} = r/PC$, so $PC = r\\sqrt{2}$: the points sit on the same circle concentric with the original, radius multiplied by $\\sqrt{2}$. On x² + y² = a² the director circle is $x^2 + y^2 = 2a^2$ — same centre, squared radius doubled. The name is the draughtsman’s: it is the circle on which a director of the conic stands to survey the curve under a square angle, and for the circle it costs one line to prove and one line to use.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 = 2 a^2 \\qquad \\text{(the director circle of } x^2 + y^2 = a^2 \\text{ — locus of points whose tangents meet at } 90^\\circ\\text{)} \\tag{4.29}',
      note: 'The director circle. W6: the director circle of x² + y² = 9 is x² + y² = 18, radius 3√2 ≈ 4.2426, and the witness (3, 3) sits on it — 9 + 9 = 18 — its tangents x = 3 and y = 3 touching at (3, 0) and (0, 3) and meeting at 90°.',
    },
    {
      kind: 'para',
      text: 'Witness W6 is the whole story in one point. The director circle of x² + y² = 9 is $x^2 + y^2 = 18$, radius $3\\sqrt{2} \\approx 4.2426$; the point $(3, 3)$ lies on it since $9 + 9 = 18$. The slope quadratic from $(3, 3)$ degenerates — $x_1^2 - a^2 = 0$ kills the $m^2$ term — because one tangent is VERTICAL and the slope form cannot see it; the pair machine has no such blindness. There $S_1 = 9$, $T = 3x + 3y - 9$, and $9(x^2 + y^2 - 9) = (3x + 3y - 9)^2$ simplifies to $xy - 3x - 3y + 9 = 0$, which factorises as $(x - 3)(y - 3) = 0$: the pair $x = 3$ and $y = 3$, one touching at $(3, 0)$, the other at $(0, 3)$, meeting at P itself in a perfect right angle. Perpendicular by construction, perpendicular by dot product $(1, 0) \\cdot (0, 1) = 0$, perpendicular by the angle formula $\\sin(\\theta/2) = 3/\\sqrt{18} = 1/\\sqrt{2}$ — three certificates for one cross.',
    },
    {
      kind: 'para',
      text: 'For the general circle $x^2 + y^2 + 2gx + 2fy + c = 0$ the director circle keeps the shape and doubles the squared radius: it is the concentric circle $(x + g)^2 + (y + f)^2 = 2(g^2 + f^2 - c) = 2r^2$ — Equation (4.30). On the workhorse C (census $g = -2$, $f = 1$, $c = -20$) this is $(x - 2)^2 + (y + 1)^2 = 50$, or expanded $x^2 + y^2 - 4x + 2y - 45 = 0$, radius $\\sqrt{50} \\approx 7.0711$. A working witness: the point $(2 + 5\\sqrt{2}, -1)$ sits on it ($25 + 0 = 50 \\div 2$ ✓... more honestly $(5\\sqrt{2})^2 = 50$), and from it $\\sin(\\theta/2) = 5/\\sqrt{50} = 1/\\sqrt{2}$ forces $\\theta = 90°$, with tangent length $\\sqrt{50 - 25} = 5$ — the director circle delivers perpendicularity and a Pythagorean-clean tangent length in the same breath.',
    },
    {
      kind: 'equation',
      latex: '(x + g)^2 + (y + f)^2 = 2\\left(g^2 + f^2 - c\\right) \\qquad \\text{(the director circle of the general circle — concentric, squared radius doubled)} \\tag{4.30}',
      note: 'The general director circle. For the workhorse C (g = −2, f = 1, c = −20): (x − 2)² + (y + 1)² = 50, i.e. x² + y² − 4x + 2y − 45 = 0, radius √50 ≈ 7.0711. From (2 + 5√2, −1) on it: sin(θ/2) = 5/√50 = 1/√2 → θ = 90°, tangent length 5.',
    },
    {
      kind: 'figure',
      caption: 'Witness W6 drawn whole: the blue circle x² + y² = 9 inside its dashed violet director circle x² + y² = 18 of radius 3√2 ≈ 4.2426 — concentric, squared radius doubled. The witness point P(3, 3) sits exactly on the director circle, and its two tangents are the green lines x = 3 and y = 3, touching at (3, 0) and (0, 3) with radii drawn along the axes. The red right-angle mark at P certifies the meeting angle: from ANY point of the director circle, the tangents meet at 90°.',
      svg: cg403F5(
        'The director circle x² + y² = 18 of the circle x² + y² = 9, with the witness point (3, 3) on it and the perpendicular tangents x = 3 and y = 3 meeting there at a right angle',
        'A coordinate frame showing the solid blue circle x² + y² = 9 centred at the origin, surrounded by the dashed violet director circle x² + y² = 18 of radius 3√2 ≈ 4.2426. The ringed amber witness point P(3, 3) lies on the director circle since 9 + 9 = 18. The green tangent x = 3 drops from P to its touch point (3, 0) and the green tangent y = 3 runs left to its touch point (0, 3), with amber radii along the axes and a red right-angle mark at P. The base panel states the director-circle property: tangents from any point of x² + y² = 18 meet at 90°.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 8. THE TANGENT–NORMAL CROSS, CONSOLIDATED ON C                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Tangent–Normal Cross, Consolidated on the Workhorse' },
    {
      kind: 'para',
      text: 'Everything the first two sections built — tangent by T = 0, normal through the centre — is worth seeing once on the SHIFTED circle, where the centre is not the origin and lazy habits die. Witness W5: at the point (5, 3) on the workhorse $C$ (on the circle: $25 + 9 - 20 + 6 - 20 = 0$ ✓), the T-machine gives $5x + 3y - 2(x + 5) + (y + 3) - 20 = 3x + 4y - 27$, so the tangent is $3x + 4y - 27 = 0$ — engine-checked at the point, $15 + 12 - 27 = 0$ ✓. The normal is the line through (5, 3) and the centre (2, −1): direction $(3, 4)$, slope $4/3$, equation $4x - 3y - 11 = 0$ — through the centre ($8 + 3 - 11 = 0$ ✓) and through the point ($20 - 9 - 11 = 0$ ✓).',
    },
    {
      kind: 'para',
      text: 'The perpendicularity census closes the case in one dot product: the radius direction from C to the contact is $(3, 4)$, the tangent direction is $(4, -3)$, and $(3, 4) \\cdot (4, -3) = 12 - 12 = 0$ — W5 pinned. Notice what the shifted centre changed and what it did not: the tangent formula needed no adjustment at all (the machine absorbs g and f automatically), while the normal, which on a centred circle was a line through the origin, now runs through (2, −1) and looks entirely different. The figure below draws the full cross — tangent and normal crossing at the contact, the centre sitting quietly on the normal’s line — the configuration every later circle lesson will reuse without comment.',
    },
    {
      kind: 'figure',
      caption: 'Witness W5 drawn whole: the workhorse circle C centred at (2, −1) with radius 5, the contact point (5, 3), the green tangent 3x + 4y − 27 = 0 of slope −3/4, and the violet normal 4x − 3y − 11 = 0 of slope 4/3 passing straight through the centre. The red right-angle mark at (5, 3) and the dot-product panel — radius direction (3, 4) against tangent direction (4, −3), 12 − 12 = 0 — certify the cross. This is the master figure of the lesson: tangent, normal, contact and centre in one honest frame.',
      svg: cg403F6(
        'The tangent 3x + 4y − 27 = 0 and the normal 4x − 3y − 11 = 0 crossing at the point (5, 3) on the workhorse circle C, with the centre (2, −1) on the normal’s line',
        'A coordinate frame with the blue workhorse circle x² + y² − 4x + 2y − 20 = 0 centred at the teal point C(2, −1) with radius 5. The green tangent 3x + 4y − 27 = 0 passes through the violet contact point (5, 3) falling to the right, and the violet normal 4x − 3y − 11 = 0 passes through both the contact and the centre as the radius produced. A red right-angle mark and the 90° label sit at the contact, and the base panel certifies the dot product (3, 4)·(4, −3) = 12 − 12 = 0 for witness W5.',
      ),
    },

    /* -------------------------------------------------------------- */
    /* 9. THE HONEST NEGATIVE                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'When There Are No Tangents at All: the Honest Negative' },
    {
      kind: 'para',
      text: 'Every formula of this lesson has an eligibility clause, and the clause deserves its own section. From a point INSIDE the circle no tangent exists — not because our machines break, but because the geometry genuinely refuses. Take the point (4, 2) against the workhorse C: the census reads $S_1 = 16 + 4 - 16 + 4 - 20 = -12 < 0$, so the point is inside ($PC^2 = S_1 + r^2 = 13$, $PC = \\sqrt{13} \\approx 3.6056 < 5$). Chase the tangent anyway and watch the algebra agree with the geometry: a slope-m line through (4, 2) has equation $mx - y + (2 - 4m) = 0$, the tangency demand $|3 - 2m|/\\sqrt{1 + m^2} = 5$ squares to $21 m^2 + 12 m + 16 = 0$, and the discriminant is $144 - 1344 = -1200 < 0$ — no real slope, no real tangent, from the quadratic all the way down.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 (pinned E5) — the inside point (4, 2) on C: no real tangents, reported honestly',
      steps: [
        'Position first: $S_1 = 16 + 4 - 16 + 4 - 20 = -12 < 0$ — the point (4, 2) is inside C; $PC^2 = 13$ and $PC = \\sqrt{13} \\approx 3.6056 < 5 = r$ agree.',
        'Force the slope quadratic: the tangency demand $(3 - 2m)^2 = 25(1 + m^2)$ expands to $21 m^2 + 12 m + 16 = 0$, discriminant $12^2 - 4 \\cdot 21 \\cdot 16 = -1200 < 0$ — the roots are complex, and no real line of any slope qualifies.',
        'Ask the pair machine anyway: $S S_1 = T^2$ with $S_1 = -12$ and $T = 2x + 3y - 26$ gives $(2x + 3y - 26)^2 + 12(x^2 + y^2 - 4x + 2y - 20) = 0$, i.e. $16 x^2 + 12 x y + 21 y^2 - 152 x - 132 y + 436 = 0$.',
        'Read the verdict off the quadratic part: $h^2 - ab = 36 - 336 = -300 < 0$ — NOT a real pair of lines (the lesson 3.3 trichotomy, faithfully echoed). The “pair” is an imaginary pair: algebra’s way of saying the tangents do not exist.',
        'The honest report: from (4, 2) no real tangent can be drawn; every machine returns the same refusal, in its own notation — negative S₁, negative discriminant, negative h² − ab.',
      ],
      answer: '(4, 2) lies inside C with S₁ = −12; the slope quadratic 21m² + 12m + 16 = 0 has discriminant −1200 < 0 — no real tangents exist, and every machine refuses in agreement.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One machine, six outputs — the lesson in one breath',
      text: 'Everything in this lesson is the T-machine wearing different hats. Read $T = 0$ with the point ON the circle: tangent (4.21). Attach it to the radius: normal (4.22). Sweep it by slope with the distance $= r$: slope form and touch condition (4.23). Force it through an external point: the slope quadratic (4.24) and the angle $\\sin(\\theta/2) = r/PC$ (4.25). Square it against $S S_1$: the pair of tangents (4.26). Read it from outside without the square: the chord of contact (4.27) with its reality test (4.28). Push the angle to 90°: the director circles (4.29), (4.30). And when the point sneaks inside, every hat returns the same honest refusal — no real tangents — which is not a failure of the machine but its most valuable verdict.',
    },

    /* -------------------------------------------------------------- */
    /* 10. THE SELF-CHECK QUIZ                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The tangent to the circle x² + y² = 25 at the point (3, 4) has equation',
          options: ['3x + 4y = 0', '4x + 3y = 25', '3x − 4y = 25', '4x − 3y = 0', '3x + 4y = 25'],
          answer: 4,
          explain: 'The T-machine on x² + y² = 25 at (3, 4) reads 3x + 4y = 25, and the checks close: the point is on the circle (9 + 16 = 25) and on the line (9 + 16 = 25). Option 1 keeps the normal-direction coefficients but drops the constant — it is the line through the origin perpendicular to nothing in particular, and it fails the contact test 3·3 + 4·4 = 25 ≠ 0. Option 2 swaps the coefficients: 4x + 3y = 25 is a genuine secant through (4, 3) and (1, 7) — check 16 + 9 = 25 — but not through (3, 4), where it reads 24 ≠ 25. Option 3 changes the sign of the y-term, producing a line of slope 3/4 that misses (3, 4) entirely (9 − 16 = −7 ≠ 25). Option 4 is the NORMAL 4x − 3y = 0 through the origin and the contact — perpendicular to the answer, not equal to it.',
        },
        {
          q: 'The tangents of slope m = 3/4 to the circle x² + y² = 25 are',
          options: ['3x − 4y ± 25 = 0', '3x + 4y ± 25 = 0', '3x − 4y ± 5 = 0', '4x − 3y ± 25 = 0', '3x − 4y = 625/16 only'],
          answer: 0,
          explain: 'The touch condition gives c₀² = 25(1 + 9/16) = 625/16, so c₀ = ±25/4 and the lines y = (3/4)x ± 25/4 standardise to 3x − 4y ± 25 = 0, touching at (−3, 4) and (3, −4) — engine-pinned W2. Option 1 is the slope −3/4 family: those lines pass at distance 25/5 = 5 from the origin but their contacts (3, 4)-style points belong to m = −3/4, not to the asked family — and the sign pattern breaks the contact check 3(−3) − 4(4) + 25 = 0. Option 2 quotes the radius instead of the intercept: 3x − 4y ± 5 = 0 sits at distance 1 from the origin, deep inside the circle — two secants, not tangents. Option 3 swaps the coefficients, silently changing the slope to 4/3, a different family altogether. Option 4 stops at one sign: a tangency condition is quadratic in c₀ and owns BOTH roots ±25/4; keeping half the family loses the twin tangent at (3, −4).',
        },
        {
          q: 'From the external point (7, 1), the tangents to x² + y² = 9 have S₁ and angle θ between them equal to',
          options: ['S₁ = 50 — the squared centre-distance PC²', 'S₁ = 41 and θ = 60°', 'S₁ = 41 and θ = 45°', 'S₁ = 41 and θ = 30°', 'S₁ = 41 and θ ≈ 50.21°'],
          answer: 4,
          explain: 'Both pinned numbers: S₁ = 49 + 1 − 9 = 41 (outside, PC = √50 ≈ 7.0711), and the angle formula gives sin(θ/2) = r/PC = 3/√50 ≈ 0.4243, so θ/2 ≈ 25.10° and θ ≈ 50.21° — witness W3 to the decimal. Option 1 confuses S₁ with PC²: the identity is S₁ = PC² − r², and stopping one subtraction short inflates 41 to 50. Option 2 borrows the clean 60° of Illustration 3 — that angle belongs to the point (6, 0), where sin(θ/2) = 3/6 = 1/2, not to (7, 1). Option 3 plants 45°, the angle you would get only from sin(θ/2) = 1/√2, i.e. from a point on the director circle PC = 3√2 ≈ 4.2426 — but here PC ≈ 7.0711, far beyond it. Option 4 halves without doubling: θ/2 ≈ 25.10° is half the angle, and reporting the half as the whole loses the factor of 2 that the formula’s name demands.',
        },
        {
          q: 'The chord of contact of the tangents drawn from (5, 12) to the circle x² + y² = 25 has equation',
          options: ['5x − 12y = 25', '5x + 12y = 25', '5x + 12y = 169', '12x + 5y = 25', '5x + 12y = 144'],
          answer: 1,
          explain: 'The chord-of-contact machine xx₁ + yy₁ = a² with (x₁, y₁) = (5, 12) reads 5x + 12y = 25 — pinned witness E3, at distance 25/13 ≈ 1.9231 < 5 from the origin, a true chord. Option 1 flips the sign of the y-coefficient: 5x − 12y = 25 fails the through-test at every genuine contact — at A(5, 0) it reads 25 ✓ but at B ≈ (−3.52, 3.55) it reads −60.2, so it carries one contact and misses the other; a chord of contact must carry both. Option 2 writes 169 = PC² on the right: the machine demands a² = 25, the SQUARED RADIUS, not the squared distance of the external point. Option 3 swaps the coefficients — that is the direction of OP itself, not the polar line; 12x + 5y = 25 misses A(5, 0) outright (60 ≠ 25). Option 4 sets the chord equal to S₁ = 144, confusing the tangent-length squared with the constant of the line — the through-test at (5, 0) reads 25 ≠ 144 and kills it at once.',
        },
        {
          q: 'The director circle of x² + y² = 9 is',
          options: ['x² + y² = 9', 'x² + y² = 81', 'x² + y² = 18', 'x² + y² = 3√2', 'x² + y² = 4.5'],
          answer: 2,
          explain: 'The director circle doubles the squared radius: x² + y² = 2a² = 18, radius 3√2 ≈ 4.2426 — and the witness (3, 3) sits on it (9 + 9 = 18) with tangents x = 3 and y = 3 meeting at 90°, the defining property delivered (W6). Option 1 repeats the original circle: from points OF a circle only the fused tangent exists, and no angle between two tangents can be read there. Option 2 squares the radius twice: 81 = 3⁴ comes from doubling the RADIUS (6) and squaring, a double-counting slip — the rule doubles a², not a, and certainly not twice. Option 4 writes the radius 3√2 as if it were an equation: x² + y² = 3√2 mixes a radius with an equation — the correct statement is x² + y² = (3√2)² = 18. Option 5 halves instead of doubles: 4.5 = 9/2 shrinks the circle inside the original, where every point is interior and no tangents exist at all — the exact opposite of a locus of perpendicular tangent pairs.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 11. THE EXERCISES — the ladder L1 to L5                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — eleven questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the tangent and the normal to the circle x² + y² = 9 at the point (0, 3), and verify each line passes every test the lesson demands.',
              solution: [
                'Point test: $0^2 + 3^2 = 9$ — the point lies on the circle, so both lines exist.',
                'Tangent by $T = 0$: $x \\cdot 0 + y \\cdot 3 = 9$, i.e. $y = 3$ — horizontal, at distance $3$ from the origin, exactly $r$ ✓.',
                'Normal by (4.22): the line through $(0, 3)$ and the centre $(0, 0)$ — the y-axis itself, $x = 0$.',
                'Perpendicularity: the tangent direction $(1, 0)$ against the normal direction $(0, 1)$: $1 \\cdot 0 + 0 \\cdot 1 = 0$ ✓.',
                'Contact check: $(0, 3)$ satisfies $y = 3$ ✓ and $x = 0$ ✓ — both lines anchored at the contact.',
              ],
              answer: 'Tangent y = 3; normal x = 0 (the y-axis); perpendicular by (1, 0)·(0, 1) = 0.',
            },
            {
              q: 'Find the tangent and the normal to x² + y² = 25 at the point (−3, 4), and confirm the normal passes through the origin.',
              solution: [
                'Point test: $9 + 16 = 25$ — on the circle ✓.',
                'Tangent by $T = 0$: $-3x + 4y = 25$; at the point it reads $9 + 16 = 25$ ✓.',
                'Normal by (4.22): through $(-3, 4)$ and the centre $(0, 0)$: slope $-4/3$, equation $y = -\\tfrac{4}{3}x$, i.e. $4x + 3y = 0$.',
                'Engine check: $4(-3) + 3(4) = 0$ ✓ — the pinned witness E6.',
                'Perpendicularity: tangent direction $(4, 3)$ against normal direction $(3, -4)$: $12 - 12 = 0$ ✓.',
              ],
              answer: 'Tangent −3x + 4y = 25; normal 4x + 3y = 0 through the origin; perpendicular by (4, 3)·(3, −4) = 0.',
            },
            {
              q: 'Determine every tangent of slope 2 to the circle x² + y² = 9, and give the contact point of each.',
              solution: [
                'Touch condition (4.23): $c_0^2 = 9(1 + 4) = 45$, so $c_0 = \\pm 3\\sqrt{5} \\approx \\pm 6.7082$.',
                'The tangents: $y = 2x + 3\\sqrt{5}$ and $y = 2x - 3\\sqrt{5}$, i.e. $2x - y \\pm 3\\sqrt{5} = 0$.',
                'Distance check: $|c_0|/\\sqrt{1 + m^2} = 3\\sqrt{5}/\\sqrt{5} = 3 = r$ ✓ for each.',
                'Contacts are the feet of the perpendiculars from the origin: $\\left(-\\tfrac{m c_0}{1 + m^2}, \\tfrac{c_0}{1 + m^2}\\right)$ — for $c_0 = 3\\sqrt{5}$: $\\left(-\\tfrac{6\\sqrt{5}}{5}, \\tfrac{3\\sqrt{5}}{5}\\right) \\approx (-2.6833, 1.3416)$; for $c_0 = -3\\sqrt{5}$: $\\left(\\tfrac{6\\sqrt{5}}{5}, -\\tfrac{3\\sqrt{5}}{5}\\right) \\approx (2.6833, -1.3416)$.',
                'Contact check: $\\tfrac{36 \\cdot 5}{25} + \\tfrac{9 \\cdot 5}{25} = \\tfrac{225}{25} = 9$ ✓ — both feet on the circle, diametrically opposite.',
              ],
              answer: 'y = 2x ± 3√5, i.e. 2x − y ± 3√5 = 0; contacts ≈ (−2.6833, 1.3416) and (2.6833, −1.3416).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the slopes and equations of the two tangents drawn from (5, 0) to x² + y² = 9, and compute the angle between them.',
              solution: [
                'Eligibility: $S_1 = 25 - 9 = 16 > 0$ — outside, $PC = 5$, tangent length $\\sqrt{16} = 4$.',
                'Slope quadratic (4.24): $(25 - 9) m^2 - 2 \\cdot 5 \\cdot 0 \\cdot m + (0 - 9) = 16 m^2 - 9 = 0$, so $m = \\pm 3/4$.',
                'Tangents through $(5, 0)$: $y = \\tfrac{3}{4}(x - 5)$ → $3x - 4y - 15 = 0$, and $y = -\\tfrac{3}{4}(x - 5)$ → $3x + 4y - 15 = 0$.',
                'Distance check: $15/\\sqrt{9 + 16} = 15/5 = 3 = r$ ✓ for each — both are genuine tangents.',
                'Angle: $\\sin(\\theta/2) = r/PC = 3/5 = 0.6$, so $\\theta/2 \\approx 36.87°$ and $\\theta \\approx 73.74°$.',
                'Contacts: $(1.8, -2.4)$ and $(1.8, 2.4)$ — on the circle ($3.24 + 5.76 = 9$ ✓) and symmetric about the x-axis.',
              ],
              answer: 'm = ±3/4; tangents 3x − 4y − 15 = 0 and 3x + 4y − 15 = 0; angle θ ≈ 73.74°.',
            },
            {
              q: 'From P(5, 12), tangents are drawn to x² + y² = 25. Compute S₁, the tangent length and PC, name the right triangle they form, and exhibit both contact points and the chord of contact.',
              figures: [
                {
                  caption: 'The 5-12-13 tangent triangle from P(5, 12) to x² + y² = 25: the vertical tangent x = 5 drops 12 units to its contact A(5, 0), the second tangent reaches B ≈ (−3.52, 3.55), the dashed hypotenuse OP measures 13 and the radius leg 5 — right-angled at A. The dashed amber chord of contact 5x + 12y = 25 joins A and B and sits at distance 25/13 ≈ 1.9231 from the origin.',
                  svg: cg403QF1(
                    'Solution diagram: the 5-12-13 tangent triangle from the point (5, 12) to the circle x² + y² = 25, with both contact points and the chord of contact 5x + 12y = 25',
                    'A coordinate frame with the blue circle x² + y² = 25 centred at the origin and the ringed amber external point P(5, 12). The solid green vertical tangent x = 5 drops from P through the violet contact A(5, 0), labelled PA = 12; the second solid green tangent runs from P to the violet contact B ≈ (−3.52, 3.55). The dashed violet hypotenuse OP is labelled 13 and the amber radius OA is labelled r = 5, with a red right-angle mark at A. The dashed amber chord of contact 5x + 12y = 25 joins the two contacts, and the base panel records S₁ = 144, tangent length 12 and the 5-12-13 read.',
                  ),
                },
              ],
              solution: [
                'Census: $S_1 = 25 + 144 - 25 = 144 > 0$ — outside.',
                'Distance and length: $PC = \\sqrt{25 + 144} = 13$, tangent length $\\sqrt{S_1} = \\sqrt{144} = 12$ — and $5^2 + 12^2 = 13^2$: the contact triangle P–A–O is the 5-12-13 triple, right-angled at the contact.',
                'Chord of contact (4.27): $5x + 12y = 25$ — one line through both contacts.',
                'Contacts: the vertical tangent $x = 5$ from P touches at $A(5, 0)$ (check: $25 + 0 = 25$ ✓, and $5 \\cdot 5 + 12 \\cdot 0 = 25$ ✓); the second contact is $B \\approx (-3.52, 3.55)$, satisfying both $5x + 12y = 25$ and $x^2 + y^2 = 25$ ✓.',
                'Reality test (4.28): the chord sits at distance $25/\\sqrt{169} = 25/13 \\approx 1.9231 < 5$ from the origin — a true chord, cutting the circle at exactly A and B.',
              ],
              answer: 'S₁ = 144, tangent length 12, PC = 13 — the 5-12-13 triangle; chord of contact 5x + 12y = 25 with contacts A(5, 0) and B ≈ (−3.52, 3.55).',
            },
            {
              q: 'Write the chord of contact of the tangents from (1, 7) to x² + y² = 9, verify it really cuts the circle, and find both contact points.',
              solution: [
                'Chord of contact (4.27): $x + 7y = 9$.',
                'Eligibility for the POINT: $S_1 = 1 + 49 - 9 = 41 > 0$ — outside, tangent length $\\sqrt{41} \\approx 6.4031$.',
                'Reality test for the CHORD: distance from the origin $= 9/\\sqrt{1 + 49} = 9/\\sqrt{50} \\approx 1.2728 < 3$ — it cuts ✓.',
                'Contacts: substitute $x = 9 - 7y$ into $x^2 + y^2 = 9$: $50 y^2 - 126 y + 72 = 0$, i.e. $25 y^2 - 63 y + 36 = 0$, so $y = \\tfrac{63 \\pm 3\\sqrt{41}}{50} \\approx 1.6442, 0.8758$.',
                'Then $x = 9 - 7y$ gives the contacts $(-2.509, 1.644)$ and $(2.869, 0.876)$ — on the chord ✓ and on the circle ✓ (the mirror image of witness W4, with the roles of x and y exchanged).',
              ],
              answer: 'Chord of contact x + 7y = 9, distance 9/√50 ≈ 1.2728 < 3; contacts ≈ (−2.509, 1.644) and (2.869, 0.876).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For the slope m = 3/4, find both tangents to x² + y² = 25, verify the touch condition, identify both contact points, and show each contact radius is perpendicular to its tangent.',
              figures: [
                {
                  caption: 'The two slope-3/4 tangents 3x − 4y + 25 = 0 and 3x − 4y − 25 = 0 on x² + y² = 25, each with its radius drawn from the origin and a red right-angle mark at its contact — (−3, 4) above, (3, −4) below. The faint dashed diameter of slope −4/3 runs through both contacts and the origin, and the panel restates the touch condition (25/4)² = 625/16 = 25 · (25/16): two roots, two tangents, two perpendicular radii.',
                  svg: cg403QF2(
                    'Solution diagram: both slope-m = 3/4 tangents to x² + y² = 25 with right-angle marks at the contacts (−3, 4) and (3, −4) and the touch-condition census',
                    'A coordinate frame with the blue circle x² + y² = 25 centred at the origin. Two solid green parallel tangents of slope 3/4 — 3x − 4y + 25 = 0 and 3x − 4y − 25 = 0 — touch at the violet points (−3, 4) and (3, −4), each with its amber radius from the origin and a red right-angle mark where radius meets tangent. A faint dashed grey diameter of slope −4/3 passes through both contacts and the origin. The base panel states the touch condition c₀² = a²(1 + m²) with the census (25/4)² = 625/16 = 25 · (25/16).',
                  ),
                },
              ],
              solution: [
                'Touch condition (4.23): $c_0^2 = 25(1 + 9/16) = 25 \\cdot \\tfrac{25}{16} = \\tfrac{625}{16}$, so $c_0 = \\pm \\tfrac{25}{4}$.',
                'Tangents: $y = \\tfrac{3}{4} x \\pm \\tfrac{25}{4}$, standardising to $3x - 4y \\pm 25 = 0$.',
                'Distance check: $|c_0|/\\sqrt{1 + 9/16} = \\tfrac{25}{4} \\cdot \\tfrac{4}{5} = 5 = r$ ✓ for each.',
                'Contacts: the feet of the perpendiculars from the origin are $(-3, 4)$ for $3x - 4y + 25 = 0$ and $(3, -4)$ for $3x - 4y - 25 = 0$ — both on the circle ($9 + 16 = 25$ ✓) and each on its own line ✓.',
                'Perpendicularity: the radius to $(-3, 4)$ has direction $(-3, 4)$, the tangent direction is $(4, 3)$: $-12 + 12 = 0$ ✓; the same census at $(3, -4)$ gives $(3, -4) \\cdot (4, 3) = 12 - 12 = 0$ ✓.',
                'Structure: the two contacts are diametrically opposite on the diameter $y = -\\tfrac{4}{3} x$ of slope $-4/3$ — perpendicular to the whole tangent family, exactly as the figure shows.',
              ],
              answer: 'Tangents 3x − 4y ± 25 = 0 with contacts (−3, 4) and (3, −4); the touch condition reads 625/16 = 625/16, and both contact radii are perpendicular to their tangents.',
            },
            {
              q: 'Show that the tangents from (3, 3) to x² + y² = 9 are perpendicular, by the pair machine SS₁ = T², by the angle formula, and by the director circle.',
              solution: [
                'The pair machine: $S_1 = 9 + 9 - 9 = 9$, $T = 3x + 3y - 9$; the pair is $9(x^2 + y^2 - 9) = (3x + 3y - 9)^2$, which simplifies to $xy - 3x - 3y + 9 = 0$, i.e. $(x - 3)(y - 3) = 0$.',
                'The pair is therefore $x = 3$ and $y = 3$ — one vertical, one horizontal: perpendicular by inspection, touching at $(3, 0)$ and $(0, 3)$ respectively.',
                'The angle formula: $\\sin(\\theta/2) = r/PC = 3/\\sqrt{18} = 1/\\sqrt{2}$, so $\\theta/2 = 45°$ and $\\theta = 90°$ ✓.',
                'The director circle: $9 + 9 = 18$, so $(3, 3)$ sits on $x^2 + y^2 = 2 \\cdot 9$ — the locus of perpendicular-tangent points (witness W6), which GUARANTEES the right angle before any line is computed.',
                'Note the slope form’s blind spot here: $x_1^2 - a^2 = 0$ collapses the quadratic to $-18m = 0$, catching only $m = 0$ — the vertical member $x = 3$ is invisible to slopes and needs the pair machine or the two-point form.',
              ],
              answer: 'The pair is (x − 3)(y − 3) = 0, i.e. x = 3 and y = 3 — perpendicular; sin(θ/2) = 1/√2 gives θ = 90°, and (3, 3) lies on the director circle x² + y² = 18.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Build the joint equation of the pair of tangents from (7, 1) to x² + y² = 9 by SS₁ = T², expand it, and read back the two tangent lines with their slopes.',
              solution: [
                'Ingredients: $S = x^2 + y^2 - 9$, $S_1 = 49 + 1 - 9 = 41$, $T = 7x + y - 9$.',
                'The pair: $41(x^2 + y^2 - 9) = (7x + y - 9)^2$ — witness W3 verbatim.',
                'Expand: $41 x^2 + 41 y^2 - 369 = 49 x^2 + y^2 + 81 + 14xy - 126x - 18y$; collecting and dividing by $-2$: $4x^2 + 7xy - 20y^2 - 63x - 9y + 225 = 0$.',
                'Through-test: at $(7, 1)$ the joint equation reads $196 + 49 - 20 - 441 - 9 + 225 = 0$ ✓ — P lies on its own pair.',
                'Read back the slopes: each tangent is $y - 1 = m(x - 7)$, and the touch condition $(1 - 7m)^2 = 9(1 + m^2)$ reproduces $20m^2 - 7m - 4 = 0$, so $m = \\tfrac{7 \\pm 3\\sqrt{41}}{40} \\approx 0.6552, -0.3052$ — the same two lines the slope quadratic delivered.',
                'Touch check for one root: $|1 - 7(0.6552)|/\\sqrt{1 + 0.6552^2} = 3.5864/1.1955 \\approx 3.000 = r$ ✓ (the tiny excess is rounding; exactly $(1 - 7m)^2 = 9(1 + m^2)$ holds).',
              ],
              answer: '41(x² + y² − 9) = (7x + y − 9)², expanding to 4x² + 7xy − 20y² − 63x − 9y + 225 = 0; the tangents have slopes (7 ± 3√41)/40 ≈ 0.6552 and −0.3052 through (7, 1).',
            },
            {
              q: 'Find the director circle of the workhorse C: x² + y² − 4x + 2y − 20 = 0 in both compact and expanded form, exhibit a point on it, and verify the perpendicularity property there.',
              solution: [
                'Census of C: centre $(2, -1)$, $r = 5$, $g = -2$, $f = 1$, $c = -20$.',
                'Director circle by (4.30): $(x - 2)^2 + (y + 1)^2 = 2(g^2 + f^2 - c) = 2(4 + 1 + 20) = 50$.',
                'Expanded: $x^2 + y^2 - 4x + 2y + 5 = 50$, i.e. $x^2 + y^2 - 4x + 2y - 45 = 0$ — concentric with C, radius $\\sqrt{50} \\approx 7.0711 = 5\\sqrt{2}$.',
                'A point on it: $(2 + 5\\sqrt{2}, -1)$ — the compact form reads $(5\\sqrt{2})^2 + 0 = 50$ ✓.',
                'Perpendicularity there: $PC = \\sqrt{50}$, so $\\sin(\\theta/2) = 5/\\sqrt{50} = 1/\\sqrt{2}$, giving $\\theta/2 = 45°$ and $\\theta = 90°$ ✓ — the defining property.',
                'Bonus read: the tangent length from that point is $\\sqrt{S_1} = \\sqrt{50 - 25} = 5$ — on the director circle the tangent length always equals the original radius.',
              ],
              answer: 'Director circle (x − 2)² + (y + 1)² = 50, i.e. x² + y² − 4x + 2y − 45 = 0; at (2 + 5√2, −1) the tangents meet at 90° and each has length 5.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Investigate the point (4, 2) against the workhorse C: x² + y² − 4x + 2y − 20 = 0. Compute S₁ and PC, force the slope quadratic and its discriminant, run the pair machine, and deliver the final honest verdict on tangents from this point.',
              solution: [
                'Position: $S_1 = 16 + 4 - 16 + 4 - 20 = -12 < 0$ — inside; $PC^2 = S_1 + r^2 = 13$, $PC = \\sqrt{13} \\approx 3.6056 < 5$ ✓.',
                'Force the slope quadratic: a line of slope $m$ through $(4, 2)$ is $mx - y + (2 - 4m) = 0$; tangency demands $\\tfrac{|2m + 1 + 2 - 4m|}{\\sqrt{1 + m^2}} = 5$, i.e. $(3 - 2m)^2 = 25(1 + m^2)$.',
                'Expand: $9 - 12m + 4m^2 = 25 + 25m^2$ → $21m^2 + 12m + 16 = 0$; discriminant $144 - 4 \\cdot 21 \\cdot 16 = -1200 < 0$ — no real slope exists.',
                'Run the pair machine anyway: $S S_1 = T^2$ with $S_1 = -12$, $T = 2x + 3y - 26$ gives $(2x + 3y - 26)^2 + 12(x^2 + y^2 - 4x + 2y - 20) = 0$, i.e. $16x^2 + 12xy + 21y^2 - 152x - 132y + 436 = 0$.',
                'Verdict on the pair: the quadratic part has $h^2 - ab = 36 - 336 = -300 < 0$ — an IMAGINARY pair (the lesson 3.3 trichotomy), not two real lines.',
                'Final honest report: from (4, 2) no real tangent can be drawn — negative $S_1$, negative discriminant, negative $h^2 - ab$; three machines, one refusal, no exceptions.',
              ],
              answer: 'S₁ = −12 (inside, PC = √13 ≈ 3.6056); the slope quadratic 21m² + 12m + 16 = 0 has discriminant −1200 < 0 and the pair machine yields an imaginary pair (h² − ab = −300 < 0) — no real tangents exist.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 12. THE FORMULA CARDS                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The tangent at a point (T = 0)',
      latex: 'x x_1 + y y_1 = a^2; \\quad x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0',
      note: 'Witnesses: 3x + 4y = 25 at (3, 4) on x² + y² = 25 (W1); 3x + 4y − 27 = 0 at (5, 3) on C (W5); 4x − 3y + 14 = 0 at (−2, 2) on C (E1).',
    },
    {
      kind: 'formula',
      name: 'The normal at a point',
      latex: '\\text{the line through } (x_1, y_1) \\text{ and } (-g, -f); \\quad x^2 + y^2 = a^2 \\Rightarrow y_1 x - x_1 y = 0',
      note: 'Always the radius produced, always through the centre: 4x − 3y = 0 at (3, 4) (W1); 4x − 3y − 11 = 0 at (5, 3) on C (W5); 3x + 4y − 2 = 0 at (−2, 2) on C (E1).',
    },
    {
      kind: 'formula',
      name: 'The slope form and the touch condition',
      latex: 'y = m x \\pm a\\sqrt{1 + m^2}; \\qquad c_0^2 = a^2 (1 + m^2)',
      note: 'Exactly two tangents per slope. Witness: m = 3/4 on x² + y² = 25 gives 3x − 4y ± 25 = 0 with contacts (−3, 4), (3, −4) (W2); y = 5 is the m = 0 tangent, contact (0, 5) (E4).',
    },
    {
      kind: 'formula',
      name: 'Tangents from an external point',
      latex: '(x_1^2 - a^2) m^2 - 2 x_1 y_1 m + (y_1^2 - a^2) = 0; \\qquad \\sin\\tfrac{\\theta}{2} = \\tfrac{r}{PC}; \\qquad S S_1 = T^2',
      note: 'Witnesses: from (7, 1) to x² + y² = 9 — slopes (7 ± 3√41)/40, θ ≈ 50.21°, pair 41(x² + y² − 9) = (7x + y − 9)² (W3); from (6, 0) — m = ±1/√3, θ = 60° (E2).',
    },
    {
      kind: 'formula',
      name: 'The chord of contact and the director circle',
      latex: 'x x_1 + y y_1 = a^2 \\;(T = 0); \\qquad d = \\tfrac{a^2}{\\sqrt{x_1^2 + y_1^2}}; \\qquad x^2 + y^2 = 2a^2; \\quad (x + g)^2 + (y + f)^2 = 2(g^2 + f^2 - c)',
      note: 'Witnesses: 7x + y = 9 at distance 9/√50 ≈ 1.2728 < 3, contacts x = (63 ± 3√41)/50 (W4); 5x + 12y = 25 at distance 25/13 ≈ 1.9231 (E3); director of x² + y² = 9 is x² + y² = 18 with witness (3, 3) (W6); director of C is (x − 2)² + (y + 1)² = 50.',
    },
  ],
}

export const lessonCg404: Lesson = {
  id: 'cg-two-circles-radical-axis-contact',
  number: '4.4',
  title: 'Two Circles: the Radical Axis and Contact Cases',
  concepts: ['the radical axis S − S₂ = 0', 'perpendicularity to the line of centres', 'the five contact cases priced', 'the radical centre of three circles', 'common tangents: direct and transverse', 'equal radii and the midpoint read'],
  objectives: [
    'Derive the radical axis as the subtracted equation $S - S_2 = 0$ — the quadratic terms cancel and a straight line survives — write its general avatar, and land the chapter witness: the workhorse circle $C$ and $C_2(6,7)$ with $r_2 = 3$ give $8x + 16y - 96 = 0$, i.e. $x + 2y - 12 = 0$ (W1)',
    'Prove the radical axis perpendicular to the line of centres by comparing direction vectors — the axis normal $(1,2)$ is exactly the centres direction $(4,8)$ scaled — and locate the foot of the perpendicular from $C(2,-1)$ at $(22/5, 19/5) = (4.4, 3.8)$ (W1)',
    'Price all five contact cases from the two comparisons $d$ against $r_1 + r_2$ and $d$ against $|r_1 - r_2|$: disjoint $C$–$C_2$ ($d = 4\\sqrt{5} \\approx 8.9443 > 8$, four common tangents), external touch $C$–$C_4$ ($d = 8 = 5 + 3$, touch $(7,-1)$, three tangents), internal touch $C$–$C_5$ ($d = 4 = |9 - 5|$, touch $(-3,-1)$, one tangent), intersecting $C$–$C_6$ ($d = \\sqrt{18} \\approx 4.2426 \\in (1,9)$, two tangents), contained $C$–$C_7$ ($d = \\sqrt{5} \\approx 2.2361 < 4$, zero tangents) (W3, W4, W5, W6)',
    'Construct the common tangents of a disjoint pair through the homothety centres and price them: the transverse length $\\sqrt{d^2 - (r_1+r_2)^2} = \\sqrt{80 - 64} = 4$ and the direct length $\\sqrt{d^2 - (r_1-r_2)^2} = \\sqrt{80 - 4} = 2\\sqrt{19} \\approx 8.7178$ (W1)',
    'Assemble the radical centre of three circles from their radical axes taken in pairs — $C$, $C_2$, $C_3(4,1)$ with $r_3 = \\sqrt{5}$ meet at $(4,4)$ with power $4$ to all three — and verify the orthogonal circle $x^2 + y^2 - 8x - 8y + 28 = 0$ centred there cuts all three orthogonally by the census $2g_1g_2 + 2f_1f_2$ against $c_1 + c_2$: $8 = -20 + 28$, $104 = 76 + 28$, $40 = 12 + 28$ (W2, W2b)',
    'Read the equal-radius case as a midpoint theorem — the radical axis bisects the line of centres — and carry the honest negatives: the contained pair admits no common tangent at all, and the intersecting pair $C$–$C_6$ cuts on $2x + 2y - 11 = 0$ with chord $2\\sqrt{119/8} \\approx 7.7139$ (W5, and the QF2 pair $x^2+y^2=25$ with $x^2+y^2-8x-6y=0$ at $CM = 2.5$, chord $5\\sqrt{3} \\approx 8.6603$)',
  ],
  prerequisites: ['cg-circle-equation-all-forms', 'cg-position-intersection-tangent-length', 'cg-tangents-normals-chord-of-contact'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.3 ended with one circle fully instrumented: tangents written three ways, the chord of contact assembled, the director circle drawn. This lesson changes the question. Instead of asking what lines and points belong to ONE circle, we put TWO circles on the stage and ask what belongs to the PAIR — and the answer is a single straight line, the radical axis, from which every contact case, every common tangent and every three-circle meeting point can be priced.',
    },
    {
      kind: 'para',
      text: 'The cast of carriers is the chapter’s shared one, now with its partners named. The workhorse circle $C$ keeps its costume: $x^2 + y^2 - 4x + 2y - 20 = 0$, centre $C(2, -1)$, radius $r = 5$, census $g = -2$, $f = 1$, $c = -20$. Around it stand five partner circles, one per contact case: $C_2$ at $(6,7)$ with $r_2 = 3$ (disjoint), $C_3$ at $(4,1)$ with $r_3 = \\sqrt{5}$ (intersecting both), $C_4$ at $(10,-1)$ with $r_4 = 3$ (external touch), $C_5$ at $(6,-1)$ with $r_5 = 9$ (internal touch), $C_6$ at $(5,2)$ with $r_6 = 4$ (intersecting), and $C_7$ at $(3,1)$ with $r_7 = 1$ (contained). Six partners, five fates — and one subtraction that sorts them all.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE RADICAL AXIS: S − S₂ = 0 IS A LINE                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Radical Axis: the Subtraction That Cancels the Quadratics' },
    {
      kind: 'para',
      text: 'Give the two circles their equations, $S = 0$ and $S_2 = 0$, and do the one thing algebra does best: subtract. Every point $(x, y)$ with $S(x,y) = S_2(x,y)$ has equal POWER with respect to the two circles — recall from lesson 4.2 that $S_1 = PC^2 - r^2$ measures how far a point sits from a circle, positive outside, negative inside. The locus of equal power is the set of points that stand at the same distance-budget from both circles: the RADICAL AXIS. And because both equations open with the same quadratic head $x^2 + y^2$, the subtraction annihilates it exactly — what survives is linear.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The radical axis machine',
      text: 'For circles $S \\equiv x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $S_2 \\equiv x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0$, the radical axis is the line $S - S_2 = 0$, i.e. $2(g_1 - g_2)x + 2(f_1 - f_2)y + (c_1 - c_2) = 0$. Points on it satisfy $S_1 = S_{12}$: equal power, so equal tangent lengths where tangents exist. The line exists for EVERY pair of non-concentric circles — even when the circles do not meet.',
    },
    {
      kind: 'equation',
      latex: 'S - S_2 = 0: \\quad 2(g_1 - g_2)x + 2(f_1 - f_2)y + (c_1 - c_2) = 0 \\tag{4.31}',
      note: 'The radical axis in general form — equation (4.31). W1: C minus C₂ reads (−4x + 2y − 20) − (−12x − 14y + 76) = 8x + 16y − 96 = 0, i.e. x + 2y − 12 = 0 — a real line for a DISJOINT pair that never meets.',
    },
    {
      kind: 'para',
      text: 'Run the machine on the chapter’s carriers and watch the cancellation happen. The workhorse $C$ has $(g_1, f_1, c_1) = (-2, 1, -20)$; the disjoint partner $C_2 = x^2 + y^2 - 12x - 14y + 76 = 0$ has $(-6, -7, 76)$. Subtracting: $8x + 16y - 96 = 0$, which standardises to the witness line $x + 2y - 12 = 0$. Notice what the subtraction threw away: both quadratic heads, without a trace. Notice also what it preserved: a point $(6, 3)$ of the axis has $S_1 = 36 + 9 - 24 + 6 - 20 = 7$ and $S_{12} = 36 + 9 - 72 - 42 + 76 = 7$ — equal power $7$ to both circles, so equal tangent lengths $\sqrt{7} \approx 2.6458$ to each, exactly as lesson 4.2 promised.',
    },
    {
      kind: 'derivation',
      title: 'Why the locus is exactly a line, not something curved',
      statement: 'Claim: the locus of points with equal power to the two circles is exactly the line 2(g₁ − g₂)x + 2(f₁ − f₂)y + (c₁ − c₂) = 0 — and nothing curved.',
      steps: [
        {
          label: 'Write the equality of powers',
          explanation: 'A point of the locus satisfies both circle equations with the SAME left-hand value — equality of power, the definition the radical axis trades on.',
          formula: 'x^2 + y^2 + 2g_1x + 2f_1y + c_1 = x^2 + y^2 + 2g_2x + 2f_2y + c_2',
        },
        {
          label: 'Cancel the quadratic heads',
          explanation: 'The heads x^2 + y^2 carry the same coefficient 1 on both sides and annihilate identically — the cancellation that makes the whole construction a LINE.',
          formula: 'x^2 + y^2 - x^2 - y^2 = 0',
        },
        {
          label: 'Read what survives',
          explanation: 'What remains is linear in x and y — the radical axis itself, with normal direction given by the coefficient differences.',
          formula: '2(g_1 - g_2)x + 2(f_1 - f_2)y + (c_1 - c_2) = 0',
        },
        {
          label: 'Name the degenerate case',
          explanation: 'The line degenerates only when g_1 = g_2 AND f_1 = f_2 — concentric circles — where no finite point of equal power exists (or every point does, for identical circles).',
          formula: 'g_1 = g_2 \\wedge f_1 = f_2 \\Rightarrow \\text{degenerate}',
        },
      ],
      result: 'The radical axis is the LINE 2(g₁ − g₂)x + 2(f₁ − f₂)y + (c₁ − c₂) = 0 — quadratic heads cancelled, degenerate only for concentric circles — equation (4.31).',
    },
      {
        kind: 'equation',
        latex: '\\text{RA normal } (g_1 - g_2,\\; f_1 - f_2) \\;\\|\\; \\text{the centres direction} \\quad \\Longrightarrow \\quad \\text{RA} \\perp \\text{line of centres} \\tag{4.33}',
        note: 'The perpendicularity law. W1: the axis x + 2y − 12 = 0 has normal (1, 2); the centres direction from (2, −1) to (6, 7) is (4, 8) = 4(1, 2) — parallel, so the axis stands at right angles to the line of centres, and the perpendicular foot from (2, −1) lands at (4.4, 3.8).',
      },
      {
        kind: 'equation',
        latex: 't_{\\text{transverse}}^2 + (r_1 + r_2)^2 = d^2, \\qquad t_{\\text{direct}}^2 + (r_1 - r_2)^2 = d^2 \\tag{4.36}',
        note: 'The two common-tangent right triangles of a disjoint pair, stated before their solve in section 4 — the Pythagorean read twice, with d the shared hypotenuse.',
      },
      {
        kind: 'equation',
        latex: 'M = C + \\lambda (C_2 - C) \\quad (\\lambda \\text{ constant on every coefficient}) \\tag{4.37}',
        note: 'The radical-centre construction: the three axes of a non-collinear trio meet at one point — W2 lands it at (4, 4) with power 4 to all of C, C₂, C₃, and the orthogonal circle W2b is centred there.',
      },
      {
        kind: 'equation',
        latex: 'r_1 = r_2 \\; \\Longrightarrow \\; \\text{the RA bisects the line of centres} \\tag{4.39}',
        note: 'The equal-radius midpoint read, proved in section 7 and priced on the pair x² + y² = 25 and x² + y² − 8x − 6y = 0: CM = 2.5 from both centres, chord 5√3 ≈ 8.6603.',
      },
    {
      kind: 'para',
      text: 'One caution earns its keep here. The radical axis is a locus of equal power, NOT a locus of contact — the disjoint pair $C$–$C_2$ never touches anywhere, yet its radical axis is as real as the circles themselves. The line behaves identically whether the pair meets, touches or misses; the contact geometry only decides where the line sits relative to the disks. That independence is the quiet miracle of the construction, and it is why one subtraction can price five different contact fates with the same stroke.',
    },

    /* -------------------------------------------------------------- */
    /* 2. PERPENDICULAR TO THE LINE OF CENTRES                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Radical Axis Stands Perpendicular to the Line of Centres' },
    {
      kind: 'para',
      text: 'There is a hidden symmetry in equation (4.31): its normal vector $(2(g_1 - g_2),\\ 2(f_1 - f_2))$ is exactly TWICE the vector from one centre to the other, $(g_2 - g_1,\\ f_2 - f_1)$ up to sign — the line of centres. A line whose normal is parallel to a given direction is perpendicular to that direction, so the radical axis always stands at right angles to the line joining the two centres. The witness makes it visible: the axis $x + 2y - 12 = 0$ has normal $(1, 2)$, and the centres direction from $C(2,-1)$ to $C_2(6,7)$ is $(4, 8) = 4(1, 2)$ — the same vector, scaled.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Where the axis sits: the power balance',
      text: 'Perpendicularity fixes the axis DIRECTION; the position along the line of centres comes from the power balance. If $r_1 > r_2$ the axis sits closer to the smaller circle’s centre — a point of the axis has equal power, and the bigger radius needs more centre-distance to compensate. In the limit $r_2 \\to 0$ (a point circle) the axis passes through the limiting point at distance $d^2 = r_1^2$ readings — and for equal radii it sits exactly at the midpoint, the isosceles read of section 7.',
    },
    {
      kind: 'para',
      text: 'Compute the foot of the perpendicular for the witness pair and keep it — lesson 4.5 will need it. The perpendicular from $C(2,-1)$ onto $x + 2y - 12 = 0$ travels along the normal $(1,2)$: the signed distance is $(2 + 2(-1) - 12)/\\sqrt{5} = -12/\\sqrt{5}$, so the foot is $(2,-1) + (12/5)(1,2) = (22/5, 19/5) = (4.4, 3.8)$. Check: $4.4 + 2 \\cdot 3.8 = 12$ — on the axis — and the vector from $(2,-1)$ to the foot is $(2.4, 4.8) = 2.4(1,2)$, purely along the normal. The figure below draws the whole configuration: both circles, the axis, and the perpendicular foot.',
    },
    {
      kind: 'figure',
      svg: cg404F1(
        'The radical axis x + 2y − 12 = 0 of the workhorse C (centre (2,−1), r = 5) and C₂ (centre (6,7), r = 3), standing perpendicular to the line of centres, with the perpendicular foot (4.4, 3.8) marked',
        'A coordinate frame with the green circle C centred (2,−1) radius 5 and the amber circle C₂ centred (6,7) radius 3 — a disjoint pair. The orange radical axis x + 2y − 12 = 0 runs perpendicular to the dashed line of centres; the foot of the perpendicular from (2,−1) lands at (4.4, 3.8) with a red right-angle mark. The base panel records the subtraction S − S₂ = 8x + 16y − 96 = 0.',
      ),
      caption: 'Witness W1 drawn whole: the disjoint pair C and C₂ with the radical axis x + 2y − 12 = 0 cutting across neither circle, perpendicular to the line of centres, its normal (1, 2) parallel to the centres direction (4, 8). The dashed perpendicular from (2, −1) meets the axis at (4.4, 3.8) — the foot lesson 4.5 will minimise on.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE FIVE CONTACT CASES, PRICED                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Five Contact Cases: One Distance Comparison Sorts Them All' },
    {
      kind: 'para',
      text: 'Two circles of radii $r_1, r_2$ with centre distance $d$ can relate in exactly five ways, and the trichotomy of section 2 of lesson 4.2 — inside, on, outside — applied twice sorts them with no case analysis at all. Compare $d$ with $r_1 + r_2$ (the sum) and with $|r_1 - r_2|$ (the gap): $d > r_1 + r_2$ is DISJOINT, $d = r_1 + r_2$ is EXTERNAL TOUCH, $|r_1 - r_2| < d < r_1 + r_2$ is INTERSECTING, $d = |r_1 - r_2|$ is INTERNAL TOUCH, and $d < |r_1 - r_2|$ is CONTAINED. Five fates, two comparisons — and each fate prices its own common-tangent census: 4, 3, 2, 1, 0.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The contact trichotomy (4.34)',
      text: 'For non-concentric circles: disjoint iff $d > r_1 + r_2$ (four common tangents); external touch iff $d = r_1 + r_2$ (three — two direct, one at the touch); intersecting iff $|r_1 - r_2| < d < r_1 + r_2$ (two direct); internal touch iff $d = |r_1 - r_2|$ (one, at the touch); contained iff $d < |r_1 - r_2|$ (none). The touch cases are the BOUNDARIES of the intersecting band — that is why their tangent counts drop by one.',
    },
    {
      kind: 'para',
      text: 'Price the carriers. $C$–$C_2$: $d = \\sqrt{(6-2)^2 + (7+1)^2} = \\sqrt{80} = 4\\sqrt{5} \\approx 8.9443 > 8 = 5 + 3$ — disjoint, four common tangents. $C$–$C_4$: the partner is $C_4 = x^2 + y^2 - 20x + 2y + 92 = 0$ (centre $(10,-1)$, $r = 3$, since $c_4 = 100 + 1 - 9 = 92$), so $d = |10 - 2| = 8 = 5 + 3$ — external touch. The touch point divides the segment internally in the ratio $5 : 3$, landing at $(2 + 5, -1) = (7, -1)$. Certified on both circles: $C$ at $(7,-1)$ reads $49 + 1 - 28 - 2 - 20 = 0$, and $C_4$ reads $49 + 1 - 140 - 2 + 92 = 0$. The touch stands, certified twice.certified twice.',
    },
    {
      kind: 'para',
      text: 'Continue the census. $C$–$C_5$: the partner is $C_5 = x^2 + y^2 - 12x + 2y - 44 = 0$ (centre $(6,-1)$, $r = 9$, since $c_5 = 36 + 1 - 81 = -44$), so $d = 4 = |9 - 5|$ — internal touch, with $C$ wholly inside $C_5$. The touch point sits on the centres line at distance $r_5 = 9$ from $(6,-1)$ in the direction TOWARD $(2,-1)$: $(6,-1) - 9(1,0) = (-3,-1)$, which is distance $5 = r$ from $C$’s centre — the unique point where the inner circle reaches its shell. Certified on both: $C$ at $(-3,-1)$ reads $9 + 1 + 12 - 2 - 20 = 0$, and $C_5$ reads $9 + 1 + 36 - 2 - 44 = 0$. The touch stands, certified twice. The radical axis of the pair is the subtraction $(−4x + 2y − 20) − (−12x + 2y − 44) = 8x − 66 = 0$, i.e. the vertical x = −3 — the single common tangent at the touch (−3, −1), the internal-touch twin of Illustration 2’s x = 9.',
    },
    {
      kind: 'para',
      text: 'Finish the census. $C$–$C_6$: $C_6 = x^2 + y^2 - 10x - 4y + 13 = 0$ (centre $(5,2)$, $r = 4$), $d = \\sqrt{9 + 9} = \\sqrt{18} \\approx 4.2426$, and $|5 - 4| = 1 < 4.2426 < 9$ — intersecting, two common tangents. $C$–$C_7$: $C_7 = x^2 + y^2 - 6x - 2y + 9 = 0$ (centre $(3,1)$, $r = 1$), $d = \\sqrt{1 + 4} = \\sqrt{5} \\approx 2.2361 < 4 = 5 - 1$ — contained, and the honest count is ZERO common tangents: no line can touch the inner circle without entering the outer one. The figure below lays all five fates side by side — one picture, one comparison, five verdicts.',
    },
    {
      kind: 'figure',
      svg: cg404F2(
        'The five contact cases of two circles — disjoint, external touch, internal touch, intersecting, contained — each priced by comparing d with r₁ + r₂ and with |r₁ − r₂|',
        'A five-panel strip. DISJOINT: two separated circles, d > r₁ + r₂, four common tangents. EXTERNAL TOUCH: circles meeting at one outer point, d = r₁ + r₂, three tangents. INTERNAL TOUCH: one circle inside the other touching, d = |r₁ − r₂|, one tangent. INTERSECTING: two overlapping circles, |r₁ − r₂| < d < r₁ + r₂, two tangents. CONTAINED: one circle strictly inside the other, d < |r₁ − r₂|, zero tangents.',
      ),
      caption: 'The contact census at a glance: the two comparisons d versus r₁ + r₂ and d versus |r₁ − r₂| partition every two-circle fate into five cases, with the common-tangent count 4, 3, 2, 1, 0 running down the strip. The touch cases are the band edges — that is why each loses one tangent.',
    },

    /* -------------------------------------------------------------- */
    /* 4. COMMON TANGENTS OF A DISJOINT PAIR                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Common Tangents: Direct and Transverse, Priced by Right Triangles' },
    {
      kind: 'para',
      text: 'A common tangent of two circles is a line tangent to BOTH. For a disjoint pair, four exist: two DIRECT common tangents that leave both circles on the same side, and two TRANSVERSE common tangents that cross between them. Each tangent, together with the two radii it touches and a cleverly placed parallel, builds a right triangle whose hypotenuse is the centre distance $d$ — the same power-triangle craft lesson 4.2 sharpened, now aimed at a pair.',
    },
    {
      kind: 'para',
      text: 'The transverse construction: slide one radius parallel to itself until the two radii sit end to end; the leg left over is $r_1 + r_2$, the hypotenuse is $d$, so the tangent segment between the touch points has length $\\sqrt{d^2 - (r_1 + r_2)^2}$. For the witness pair: $\\sqrt{80 - 64} = \\sqrt{16} = 4$. The direct construction slides the radii the other way, leaving the leg $r_1 - r_2$ and length $\\sqrt{d^2 - (r_1 - r_2)^2} = \\sqrt{80 - 4} = \\sqrt{76} = 2\\sqrt{19} \\approx 8.7178$. Both lengths are pinned — and both are honest square roots of differences, the Pythagorean read twice.',
    },
    {
      kind: 'equation',
      latex: 't_{\\text{transverse}} = \\sqrt{d^2 - (r_1 + r_2)^2}, \\qquad t_{\\text{direct}} = \\sqrt{d^2 - (r_1 - r_2)^2} \\tag{4.35}',
      note: 'The common-tangent lengths of a disjoint pair — equation (4.35). W1: transverse √(80 − 64) = 4; direct √(80 − 4) = 2√19 ≈ 8.7178. The tangents meet pairwise at the external and internal homothety centres on the line of centres.',
    },
    {
      kind: 'para',
      text: 'The two direct tangents meet at the EXTERNAL homothety centre, which divides the line of centres externally in the ratio $r_1 : r_2$; the two transverse tangents meet at the INTERNAL homothety centre, dividing internally. For the witness pair the external centre is $T = \tfrac{5 C_2 - 3 C}{5 - 3} = (12, 19)$ — check the ratio: $TC = \sqrt{500} = 10\sqrt{5}$ against $TC_2 = \sqrt{180} = 6\sqrt{5}$, exactly $5 : 3$. The internal centre is $D = \tfrac{3 C + 5 C_2}{8} = (4.5, 4)$. Both are pinned constructions on the line of centres, and the figure below draws the full four-tangent web.the figure below draws the full four-tangent web.',
    },
    {
      kind: 'figure',
      svg: cg404F4(
        'Four common tangents for the disjoint pair C and C₂ — two direct meeting at the external homothety centre T, two transverse meeting at the internal centre D, with the tangent lengths 2√19 and 4',
        'A coordinate frame with the green circle C centred (2,−1) radius 5 and the amber circle C₂ centred (6,7) radius 3. Four solid tangent lines wrap the pair: two direct tangents meeting at the external homothety centre T on the line of centres, two transverse tangents crossing between the circles and meeting at the internal centre D. The base panel records the transverse length √(80 − 64) = 4 and the direct length √(80 − 4) = 2√19 ≈ 8.7178.',
      ),
      caption: 'The four-tangent web of the disjoint pair: the direct pair meeting at the external homothety centre and the transverse pair meeting at the internal centre, both on the line of centres. The right-triangle prices — transverse 4, direct 2√19 ≈ 8.7178 — hang off the hypotenuse d = 4√5 ≈ 8.9443.',
    },

    /* -------------------------------------------------------------- */
    /* 5. THE RADICAL CENTRE AND THE ORTHOGONAL CIRCLE                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Three Circles, Three Axes, One Point: the Radical Centre' },
    {
      kind: 'para',
      text: 'Take THREE circles whose centres are not collinear. Their radical axes, taken in pairs, are three lines — and they MEET at one point, the radical centre. The proof is one line of power arithmetic: if a point has equal power to $C$ and $C_2$ (on axis one) and equal power to $C$ and $C_3$ (on axis two), then by transitiveness it has equal power to $C_2$ and $C_3$ — it lies on axis three as well. No third computation is needed; the point arrives by subtraction twice.',
    },
    {
      kind: 'para',
      text: 'Build it for the carriers. The axis of $C$ and $C_2$ is $x + 2y - 12 = 0$ (W1). The axis of $C$ and $C_3$: $C_3 = x^2 + y^2 - 8x - 2y + 12 = 0$ (centre $(4,1)$, $r = \\sqrt{5}$), so $S - S_3 = 4x + 4y - 32 = 0$, i.e. $x + y = 8$. Solving the pair: $x + 2y = 12$ with $x + y = 8$ gives $y = 4$, $x = 4$ — the radical centre $(4, 4)$. The power there is $S_1 = 16 + 16 - 16 + 8 - 20 = 4$; check it against $C_2$: $16 + 16 - 48 - 56 + 76 = 4$; against $C_3$: $16 + 16 - 32 - 8 + 12 = 4$. Power $4$ to all three — the transitiveness certified numerically.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'W2b — the circle that cuts all three orthogonally',
      text: 'The radical centre $(4,4)$ hosts a bonus: the circle $x^2 + y^2 - 8x - 8y + 28 = 0$, centre $(4,4)$, radius $\\sqrt{16 + 16 - 28} = 2$, cuts $C$, $C_2$ and $C_3$ ALL orthogonally — its tangents at each crossing meet the hosts’ tangents at right angles. The certificate is the orthogonality census via $2g_1g_2 + 2f_1f_2 = c_1 + c_2$: against $C$, $2(-2)(-4) + 2(1)(-4) = 8 = -20 + 28$; against $C_2$, $2(-6)(-4) + 2(-7)(-4) = 104 = 76 + 28$; against $C_3$, $2(-4)(-4) + 2(-2)(-4) = 40 = 12 + 28$. Three for three — and lesson 4.5 turns this one verified circle into a whole theory.',
    },
    {
      kind: 'equation',
      latex: '2g_1 g_2 + 2f_1 f_2 = c_1 + c_2 \\tag{4.38}',
      note: 'The orthogonality condition in coefficient form — derived in full in lesson 4.5, applied here to certify W2b: the three checks 8 = −20 + 28, 104 = 76 + 28, 40 = 12 + 28 all close.',
    },
    {
      kind: 'figure',
      svg: cg404F3(
        'The three circles C, C₂, C₃ with their radical axes meeting at the radical centre (4,4), and the orthogonal circle x² + y² − 8x − 8y + 28 = 0 (centre (4,4), r = 2) cutting all three',
        'A coordinate frame with the green circle C centred (2,−1) radius 5, the amber circle C₂ centred (6,7) radius 3 and the violet circle C₃ centred (4,1) radius √5. Two orange radical axes x + 2y − 12 = 0 and x + y − 8 = 0 cross at the ringed radical centre (4,4). The red orthogonal circle centred there with radius 2 cuts all three host circles, with right-angle marks at the crossings. The base panel records the orthogonality census 8 = −20 + 28, 104 = 76 + 28, 40 = 12 + 28.',
      ),
      caption: 'Witness W2 and W2b drawn whole: three circles, two radical axes crossing at the radical centre (4, 4), and the small orthogonal circle centred there cutting all three hosts — the census 8, 104, 40 against −20 + 28, 76 + 28, 12 + 28 certifying every crossing.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE INTERSECTING CASE: THE AXIS IS THE COMMON CHORD          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'When the Pair Meets: the Radical Axis IS the Common Chord' },
    {
      kind: 'para',
      text: 'For an intersecting pair the radical axis stops being an abstraction: it passes through the two intersection points — it IS their common chord. The proof is immediate. An intersection point lies on both circles, so its power to each is ZERO — equal, hence on the radical axis. Two intersection points, two memberships, one line through both. This upgrades the axis from a power-locus to a visible chord, and it makes the chord’s length computable from the distance census alone.',
    },
    {
      kind: 'para',
      text: 'Witness it on $C$–$C_6$. The axis reads $S - S_6 = 6x + 6y - 33 = 0$, i.e. $2x + 2y - 11 = 0$ (pinned). The distance from $C$’s centre $(2,-1)$ to the axis is $|4 - 2 - 11|/\\sqrt{8} = 9/(2\\sqrt{2}) = 4.5/\\sqrt{2} \\approx 3.1820$; the half-chord is $\\sqrt{r^2 - CM^2} = \\sqrt{25 - 81/8} = \\sqrt{119/8}$, so the common chord measures $2\\sqrt{119/8} \\approx 7.7139$. Solving the pair confirms the abscissae: $8x^2 - 68x + 85 = 0$ gives $x = (17 \\pm \\sqrt{119})/4 \\approx 6.978$ and $1.522$ — the two crossings the chord joins. Every number double-sourced: geometry from the distance census, algebra from the substituted quadratic.',
    },
    {
      kind: 'figure',
      svg: cg404F5(
        'The intersecting pair C and C₆: the radical axis 2x + 2y − 11 = 0 is the common chord through the crossings x = (17 ± √119)/4, length 2√(119/8) ≈ 7.7139',
        'A coordinate frame with the green circle C centred (2,−1) radius 5 and the amber circle C₆ centred (5,2) radius 4, overlapping. The orange radical axis 2x + 2y − 11 = 0 runs through both ringed intersection points, drawn bold as the common chord; the dashed perpendicular from (2,−1) to the chord marks CM = 4.5/√2 ≈ 3.1820. The base panel records the chord 2√(119/8) ≈ 7.7139 and the crossings x = (17 ± √119)/4.',
      ),
      caption: 'Witness W5 drawn whole: the intersecting pair C and C₆ with the radical axis promoted to the common chord 2x + 2y − 11 = 0 through both crossings, CM = 4.5/√2 from the centre, chord 2√(119/8) ≈ 7.7139 — the distance census and the substituted quadratic agreeing to the last digit.',
    },

    /* -------------------------------------------------------------- */
    /* 7. EQUAL RADII: THE MIDPOINT READ                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equal Radii: the Radical Axis Bisects the Line of Centres' },
    {
      kind: 'para',
      text: 'Set $r_1 = r_2$ in the power balance and the axis snaps to the midpoint. The reason is the isosceles triangle: a point of equal power sits at equal $PC^2 - r^2$ and $PC_2^2 - r^2$, hence equal $PC^2$ and $PC_2^2$ — the perpendicular bisector of the centres segment. Algebra agrees: with $r_1 = r_2$ the constant difference $c_1 - c_2$ lands exactly so that the axis crosses the line of centres at its midpoint.',
    },
    {
      kind: 'para',
      text: 'The illustration pair makes it concrete: $x^2 + y^2 = 25$ (centre $(0,0)$, $r = 5$) and $x^2 + y^2 - 8x - 6y = 0$ (centre $(4,3)$, $r = 5$ — check $16 + 9 - 0 = 25$). The radical axis reads $8x + 6y - 25 = 0$; the distance from either centre is $|25|/10 = 2.5 = CM$ — HALF the centre distance $5$, from BOTH sides. The common chord measures $2\\sqrt{25 - 6.25} = 5\\sqrt{3} \\approx 8.6603$, and its midpoint is the centres’ midpoint $(2, 1.5)$ — the perpendicular feet from the two centres COINCIDE there. Equal radii plant the chord where symmetry says it must sit.',
    },

    /* -------------------------------------------------------------- */
    /* 8. ILLUSTRATIONS AND THE SYNTHESIS                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Illustrations, a Zoom at the Touch, and the Chapter So Far' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Illustration 1 (pinned E1) — a radical axis with no meeting point',
      text: 'The circles $x^2 + y^2 - 9 = 0$ (centre $(0,0)$, $r = 3$) and $x^2 + y^2 - 6x + 8y - 24 = 0$ (centre $(3,-4)$, $r^2 = 9 + 16 - 24 = 1$, $r = 1$) sit at $d = 5 > 4$ — disjoint. Their radical axis: $6x - 8y + 15 = 0$. The equal-power witness $(-0.5, 1.5)$: power to the first is $0.25 + 2.25 - 9 = -6.5$; to the second, $0.25 + 2.25 + 3 + 12 - 24 = -6.5$. Equal powers $-6.5$ — both NEGATIVE, the witness standing INSIDE both circles, on an axis that belongs to no visible chord. The radical axis never needed the circles to meet.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Illustration 2 (pinned E2) — the external touch, priced twice',
      text: 'The pair $(4,3)$ with $r = 5$ — $x^2 + y^2 - 8x - 6y = 0$ — and $(13,3)$ with $r = 4$ — $x^2 + y^2 - 26x - 6y + 162 = 0$ — sit at $d = 9 = 5 + 4$: external touch. The touch point divides the segment internally $5 : 4$: $(4,3) + \\tfrac{5}{9}(9, 0) = (9, 3)$. Certified on both: the first circle at $(9,3)$ reads $81 + 9 - 72 - 18 = 0$; the second, $81 + 9 - 234 - 18 + 162 = 0$. At an external touch the radical axis IS the common tangent at the touch point — here $x = 9$, the perpendicular to the horizontal line of centres.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Illustration 3 (pinned E5) — the intersecting band, entered honestly',
      text: 'The circle $x^2 + y^2 + 2x - 6y + 5 = 0$ has centre $(-1,3)$ and $r^2 = 1 + 9 - 5 = 5$, so $r = \\sqrt{5} \\approx 2.2361$. Against the workhorse: $d = \\sqrt{9 + 16} = 5$, and the band reads $|5 - \\sqrt{5}| \\approx 2.7639 < 5 < 7.2361$ — INTERSECTING. The radical axis: $S - S_5 = -6x + 8y - 25 = 0$. The equal-power witness $(3, 43/8)$: power to $C$ is $9 + 1849/64 - 12 + 86/8 - 20 = 1065/64$; to the partner, $9 + 1849/64 + 6 - 258/8 + 5 = 1065/64$. Equal — and the band entry, not a guess, is what licensed the chord reading.',
    },
    {
      kind: 'para',
      text: 'One last zoom closes the touch cases honestly. At the external touch $C$–$C_4$ the radical axis is $x = 7$ (subtract: $(−4x + 2y − 20) − (−20x + 2y + 92) = 16x − 112 = 0$), and $x = 7$ is EXACTLY the common tangent at the touch point $(7,-1)$ — the vertical line through it, perpendicular to the horizontal line of centres. At the internal touch $C$–$C_5$ the axis reads $x = -3$ by the same stroke, and it is the single common tangent at $(-3,-1)$. The figure below magnifies the touch: two circles kissing, one line doing triple duty — radical axis, common tangent, and the boundary between the five fates.',
    },
    {
      kind: 'figure',
      svg: cg404F6(
        'Zoom at the touch point (7,−1) of the external-touch pair C and C₄: the radical axis x = 7 doing triple duty as radical axis, common tangent, and fate boundary',
        'A zoomed coordinate frame around the touch point (7,−1): the green circle C centred (2,−1) radius 5 and the amber circle C₄ centred (10,−1) radius 3 kissing at the ringed point (7,−1), the vertical orange line x = 7 tangent to both at the touch, and the horizontal dashed line of centres running through both centres and the touch. The base panel records d = 8 = 5 + 3 and the triple duty of x = 7.',
      ),
      caption: 'The touch zoom: at an external touch the radical axis x = 7, the common tangent at (7, −1), and the case boundary are ONE line — the algebra of the subtraction and the geometry of the kiss agreeing without translation.',
    },
    {
      kind: 'para',
      text: 'The chapter now stands four lessons tall. One circle gave its forms (4.1); a point and a line were priced against it (4.2); the tangent, the normal and the contact machinery followed (4.3); and this lesson taught two circles to talk — by subtraction, the cheapest operation in algebra, which cancelled the quadratics and left a line that knows where every equal-power point lives. One question is left hanging, and it is the deepest: when do two circle-families stand in a PERMANENT right-angle relationship, and what systems of circles share one radical axis forever? Lesson 4.5 answers both — orthogonality gets its coefficient test, and the coaxal systems get their limiting points.',
    },
    {
      kind: 'equation',
      latex: 'S + \lambda (C_2 - C) = 0 \;\; \text{— every circle through the two intersection points, and more: the whole pencil the pair owns} \tag{4.40}',
      note: 'The pencil preview that hands off to lesson 4.5 — equation (4.40): the family generated by C and C₂ contains every circle through their two crossings — the algebraic seed of the coaxal systems, where one shared radical axis binds infinitely many circles.',
    },

    /* -------------------------------------------------------------- */
    /* 9. THE SELF-CHECK QUIZ                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The radical axis of the workhorse circle x² + y² − 4x + 2y − 20 = 0 and the circle x² + y² − 12x − 14y + 76 = 0 is',
          options: ['2x + 2y − 11 = 0', 'x + y = 8', '8x + 16y − 96 = 0, i.e. x + 2y − 12 = 0', 'x − 2y = 0', '6x + 6y − 33 = 0'],
          answer: 4,
          explain: 'Subtract the left-hand sides: (−4x + 2y − 20) − (−12x − 14y + 76) = 8x + 16y − 96 = 0, which standardises to x + 2y − 12 = 0 — witness W1, engine-pinned. Option 1 is the C–C₆ radical axis 2x + 2y − 11 = 0: it belongs to the intersecting partner with centre (5, 2), not to C₂ at (6, 7). Option 2 is the C–C₃ axis x + y = 8: subtracting C₃ = x² + y² − 8x − 2y + 12 would be needed for it, and its witness crossing with the true axis is the radical centre (4, 4), not an axis swap. Option 3 stops one step short: 8x + 16y − 96 = 0 IS the subtraction output, but the option truncates before the honest standard form — the equations are the same line, so the option is half-right and the quiz demands the standardised line. Option 4 manufactures a sign slip: x − 2y = 0 has normal (1, −2), which is NOT parallel to the centres direction (4, 8) = 4(1, 2) — it fails the perpendicularity law (4.33) outright.',
        },
        {
          q: 'The pair C (centre (2, −1), r = 5) and C₄ (centre (10, −1), r = 3) admits how many common tangents, and which line is their radical axis?',
          options: ['4 tangents; x = 7', '2 tangents; y = −1', '1 tangent; x = 7', '3 tangents; x = 7', '3 tangents; y = −1'],
          answer: 3,
          explain: 'The centre distance is d = |10 − 2| = 8 = 5 + 3 — exactly the external-touch case of the trichotomy (4.34), so the count is THREE: two direct tangents plus the fused tangent at the touch point (7, −1). The radical axis is the subtraction (−4x + 2y − 20) − (−20x + 2y + 92) = 16x − 112 = 0, i.e. x = 7 — the vertical through the touch. Option 1 awards four tangents: that is the DISJOINT count, and it forgets that at d = r₁ + r₂ the two transverse tangents fuse into one at the touch. Option 2 drops to two AND names the wrong line: the intersecting count needs |5 − 3| < d < 8, while y = −1 is the LINE OF CENTRES (both centres sit on it), not a tangent at all. Option 3 gives the internal-touch count, one tangent: that fate belongs to C–C₅ at d = 4 = |9 − 5|, a different pair entirely. Option 5 keeps the right count but names the wrong line: y = −1 is the centres line — the tangent at (7, −1) is perpendicular to it, the vertical x = 7.',
        },
        {
          q: 'The radical centre of the three circles C, C₂ and C₃ (centre (4, 1), r = √5) is',
          options: ['(2, −1)', '(4.4, 3.8)', '(6, 7)', '(4, 4), with power 4 to all three', '(4, 4), with power 21 to all three'],
          answer: 3,
          explain: 'The axis of C and C₂ is x + 2y − 12 = 0 (W1); the axis of C and C₃ is (−4x + 2y − 20) − (−8x − 2y + 12) = 4x + 4y − 32 = 0, i.e. x + y = 8. Solving the pair gives (4, 4) — witness W2 — and the power there is 16 + 16 − 16 + 8 − 20 = 4 to C, 16 + 16 − 48 − 56 + 76 = 4 to C₂, 16 + 16 − 32 − 8 + 12 = 4 to C₃: power 4 to all three, the transitiveness certified numerically. Option 1 is the centre of C itself: the radical centre is a point of equal POWER, not a centre of any circle. Option 2 is the perpendicular foot (4.4, 3.8) — it lies ON one axis but not on the other (4.4 + 3.8 = 8.2 ≠ 8), so it is not even a candidate. Option 3 is the centre of C₂: same confusion as option 1, one circle further. Option 5 plants the right point with the wrong power: 21 is the pinned power of the E3 trio at (3, 4) — the equal-radius census r = 2 — not of this trio at (4, 4).',
        },
        {
          q: 'For the disjoint pair C and C₂ (d = 4√5), the length of a transverse common tangent is',
          options: ['√19', '4', '8', '4√5', '2√19'],
          answer: 1,
          explain: 'The transverse right triangle has hypotenuse d² = 80 and one leg r₁ + r₂ = 8, so the tangent length is √(80 − 64) = √16 = 4 — the pinned W1 census. Option 1 quotes √19 without squaring: 19 is half of 76, the direct-tangent difference d² − (r₁ − r₂)² = 80 − 4, and even that belongs to the DIRECT family, not the transverse. Option 3 quotes the sum r₁ + r₂ = 8: that is the LEG of the triangle, the piece that cancels against the hypotenuse — the tangent length is what remains under the root. Option 4 is the centre distance d = 4√5 ≈ 8.9443: the hypotenuse is never the tangent segment, which must be shorter than it. Option 5 is the DIRECT length √76 = 2√19 ≈ 8.7178 — the correct answer to the wrong question: it uses the radius GAP r₁ − r₂ = 2 where the transverse triangle uses the SUM.',
        },
        {
          q: 'Two circles of EQUAL radius r are non-concentric. Their radical axis',
          options: ['bisects the line of centres', 'passes through the centre of the larger circle', 'coincides with the line of centres', 'does not exist, since equal powers force equal circles', 'is tangent to both circles at one shared point'],
          answer: 0,
          explain: 'Equal power reads PC² − r² = PC₂² − r², and the equal radii cancel: PC² = PC₂² — the locus is the perpendicular bisector of the centres segment, which meets the line of centres at its MIDPOINT (4.39). The pinned pair x² + y² = 25 and x² + y² − 8x − 6y = 0 (both r = 5) shows it: the axis 8x + 6y − 25 = 0 sits at distance 2.5 = CM from BOTH centres, half the centre distance 5. Option 2 invents a larger circle — equal radii leave no larger one, and the axis never passes through either centre (a centre has power −r² to its own circle and a different value to the other unless the circles coincide). Option 3 confuses the axis with the line of CENTRES: the two are perpendicular, not identical — the axis normal (1, 2)-style runs along the centres direction, the axis itself crosses it. Option 4 overgeneralises the degenerate case: equal powers force equal CIRCLES only when the centres also coincide; non-concentric equal-radius pairs own a perfectly real bisecting axis. Option 5 describes a touch — but equal-radius non-concentric circles either miss or intersect in two points; a shared tangent point would force d = 0 or d = 2r, and d = 2r is an external touch of UNEQUAL-fate geometry the trichotomy assigns three tangents, not a bisecting axis.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE EXERCISES — the ladder L1 to L5                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — eleven questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write the radical axis of the pair x² + y² − 9 = 0 and x² + y² − 16y + 55 = 0, and give the power of each centre to the other circle.',
              solution: [
                'The second circle: centre (0, 8), r² = 64 − 55 = 9, r = 3 — concentric-lead read first: centres (0, 0) and (0, 8) are both on the y-axis, so the pair is non-concentric and the axis exists.',
                'Subtract: (x² + y² − 9) − (x² + y² − 16y + 55) = 16y − 64 = 0, i.e. y = 4 — a horizontal line, as the perpendicularity law demands for a vertical line of centres.',
                'Check the midpoint read: equal radii 3 and 3, so the axis must bisect the segment from (0, 0) to (0, 8) — the midpoint (0, 4) lies on y = 4 ✓.',
                'Power at the midpoint (0, 4): to circle one, 16 − 9 = 7; to circle two, 16 − 64 + 55 = 7 — equal POSITIVE power 7, the witness on the axis.',
                'Power of each centre to the other circle: (0, 0) to circle two reads 0 + 0 + 55 = 55 (the origin sits outside the partner, which spans y from 5 to 11); (0, 8) to circle one reads 64 − 9 = 55 — equal positives 55, the symmetry the equal-radii pair owes. The fate: d = 8 > 3 + 3 = 6, disjoint — the axis y = 4 belongs to no chord, yet stands as real as ever.',
              ],
              answer: 'The radical axis is y = 4 (the midpoint read for equal radii); the witness (0, 4) carries equal positive power 7 to both; the centres carry equal power 55 to each other’s circles — and the pair is disjoint at d = 8 > 6.',
            },
            {
              q: 'Two circles of radii 4 and 2 have their centres 7 apart. How many common tangents do they own, and what are the two tangent lengths?',
              solution: [
                'Compare: r₁ + r₂ = 6 and |r₁ − r₂| = 2; the distance 7 satisfies 7 > 6 — the pair is DISJOINT.',
                'Disjoint pairs own FOUR common tangents: two direct and two transverse.',
                'Transverse length: √(d² − (r₁ + r₂)²) = √(49 − 36) = √13 ≈ 3.6056.',
                'Direct length: √(d² − (r₁ − r₂)²) = √(49 − 4) = √45 = 3√5 ≈ 6.7082.',
                'Both lengths clear their triangles: 3.6056² + 6² = 49 ✓ and 6.7082² + 2² = 49 ✓ — the Pythagorean census closes.',
              ],
              answer: 'Four common tangents; transverse √13 ≈ 3.6056, direct 3√5 ≈ 6.7082.',
            },
            {
              q: 'Find the radical axis of x² + y² = 16 and x² + y² − 10x + 9 = 0, and give one point on it with equal positive power to both.',
              solution: [
                'The second circle: centre (5, 0), r² = 25 − 9 = 16, r = 4 — equal radii, centres (0, 0) and (5, 0).',
                'Subtract: (x² + y² − 16) − (x² + y² − 10x + 9) = 10x − 25 = 0, i.e. x = 2.5.',
                'Equal radii plant the axis at the midpoint of the centres: 2.5 = 5/2 ✓ — the (4.39) read confirmed.',
                'Pick (2.5, 3): power to circle one is 6.25 + 9 − 16 = −0.75 — negative; slide to (2.5, 4.5): 6.25 + 20.25 − 16 = 10.5 > 0.',
                'Power to circle two at (2.5, 4.5): 6.25 + 20.25 − 25 + 9 = 10.5 — equal POSITIVE power 10.5 to both ✓.',
              ],
              answer: 'The radical axis is x = 2.5 (the midpoint read for equal radii); the point (2.5, 4.5) carries equal positive power 10.5 to both circles.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The pair x² + y² − 8x − 6y = 0 (centre (4, 3), r = 5) and x² + y² − 26x − 6y + 162 = 0 (centre (13, 3), r = 4): find the radical axis and the touch point, and name the fate.',
              solution: [
                'Centre distance: d = |13 − 4| = 9, with r₁ = 5 and r₂ = 4: d = 9 = 5 + 4 — the EXTERNAL-touch case of the trichotomy (4.34).',
                'Subtract the equations: (−8x − 6y) − (−26x − 6y + 162) = 18x − 162 = 0, i.e. x = 9 — the radical axis.',
                'The touch point divides the segment (4, 3) → (13, 3) internally in the ratio 5 : 4: (4, 3) + (5/9)(9, 0) = (9, 3).',
                'Certify on both circles: the first reads 81 + 9 − 72 − 18 = 0 ✓; the second reads 81 + 9 − 234 − 18 + 162 = 0 ✓.',
                'At an external touch the radical axis IS the common tangent at the touch point — here x = 9, perpendicular to the horizontal line of centres — so the tangent census is three: two direct plus the fused one.',
              ],
              answer: 'Radical axis x = 9; touch point (9, 3) certified on both circles; the fate is external touch (three common tangents, one fused at the touch).',
            },
            {
              q: 'Show that the workhorse C: x² + y² − 4x + 2y − 20 = 0 and the partner x² + y² + 2x − 6y + 5 = 0 intersect, and compute their radical axis and the pinned equal-power witness on it.',
              solution: [
                'The workhorse: centre (2, −1), r = 5. The partner: centre (−1, 3), r² = 1 + 9 − 5 = 5, r = √5 ≈ 2.2361.',
                'Centre distance: d = √(9 + 16) = 5; the band reads |5 − √5| ≈ 2.7639 < 5 < 5 + √5 ≈ 7.2361 — INTERSECTING (pinned E5).',
                'Subtract: (−4x + 2y − 20) − (2x − 6y + 5) = −6x + 8y − 25 = 0 — the radical axis, here also the common chord.',
                'The pinned witness (3, 43/8) sits on the axis: −6(3) + 8(43/8) − 25 = −18 + 43 − 25 = 0 ✓.',
                'Powers: to C, 9 + 1849/64 − 12 + 86/8 − 20 = 1065/64 ≈ 16.6406; to the partner, 9 + 1849/64 + 6 − 258/8 + 5 = 1065/64 — equal power to both, the witness certified (pinned E5).',
              ],
              answer: 'The band entry |5 − √5| < 5 < 5 + √5 licenses INTERSECTING; the radical axis is −6x + 8y − 25 = 0; the pinned equal-power witness (3, 43/8) carries 1065/64 to the workhorse C and to the partner alike.',
            },
            {
              q: 'A disjoint pair has centre distance d = 13 and radii 3 and 6. Compute both common-tangent lengths and the position of the two homothety centres along the line of centres.',
              solution: [
                'Sum and gap: r₁ + r₂ = 9, |r₁ − r₂| = 3; d = 13 > 9 — disjoint, four tangents.',
                'Transverse: √(169 − 81) = √88 = 2√22 ≈ 9.3808.',
                'Direct: √(169 − 9) = √160 = 4√10 ≈ 12.6491.',
                'External homothety centre: divides externally in the ratio 3 : 6 = 1 : 2, so it sits at distance d·r₁/(r₁ − r₂) = 13·3/3 = 13 from the smaller-radius centre, on the far side — 13 units out.',
                'Internal homothety centre: divides internally 3 : 6, sitting d·r₁/(r₁ + r₂) = 13·3/9 = 13/3 ≈ 4.3333 from the radius-3 centre — between the circles.',
              ],
              answer: 'Transverse 2√22 ≈ 9.3808; direct 4√10 ≈ 12.6491; the external homothety centre 13 units from the radius-3 centre (external 1 : 2 division), the internal one 13/3 ≈ 4.3333 units in.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The trio A: x² + y² − 9 = 0, B: x² + y² − 12x + 15 = 0, C: x² + y² − 12y + 27 = 0. Find their radical centre and the circle centred there that cuts all three orthogonally.',
              figures: [
                {
                  svg: cg404QF1(
                    'Solution diagram: the trio x² + y² − 9 = 0, x² + y² − 12x + 15 = 0, x² + y² − 12y + 27 = 0 with radical axes x = 2 and y = 3 meeting at (2, 3), and the orthogonal circle x² + y² − 4x − 6y + 9 = 0',
                    'A coordinate frame with the green circle A centred (0,0) radius 3, the amber circle B centred (6,0) radius √21 ≈ 4.5826 and the violet circle C centred (0,6) radius 3. The orange radical axes x = 2 and y = 3 cross at the ringed radical centre (2,3). The red orthogonal circle centred (2,3) with radius 2 cuts all three, with the base panel recording the orthogonality census 0 = −9 + 9, 24 = 15 + 9, 36 = 27 + 9.',
                  ),
                  caption: 'The QF1 trio drawn whole: three circles, two radical axes crossing at (2, 3), and the orthogonal circle of radius 2 cutting all three hosts — the census 0 = −9 + 9, 24 = 15 + 9, 36 = 27 + 9 via 2g₁g₂ + 2f₁f₂ = c₁ + c₂.',
                },
              ],
              solution: [
                'Axis of A and B: (−9) − (−12x + 15) = 12x − 24 = 0, i.e. x = 2.',
                'Axis of A and C: (−9) − (−12y + 27) = 12y − 36 = 0, i.e. y = 3.',
                'Radical centre: (2, 3). Power to A: 4 + 9 − 9 = 4; to B: 4 + 9 − 24 + 15 = 4; to C: 4 + 9 − 36 + 27 = 4 — power 4 to all three (the transitiveness read).',
                'The orthogonal circle centred (2, 3) with radius ρ must satisfy ρ² = power = 4: ρ = 2, giving x² + y² − 4x − 6y + 9 = 0.',
                'Orthogonality census via 2g₁g₂ + 2f₁f₂ = c₁ + c₂: against A, 0 + 0 = −9 + 9 = 0 ✓; against B, 2(−6)(−2) + 0 = 24 = 15 + 9 ✓; against C, 0 + 2(−6)(−3) = 36 = 27 + 9 ✓ — three for three.',
              ],
              answer: 'Radical centre (2, 3) with power 4 to all three; the orthogonal circle x² + y² − 4x − 6y + 9 = 0 of radius 2, certified by the census 0 = −9 + 9, 24 = 15 + 9, 36 = 27 + 9.',
            },
            {
              q: 'The circles x² + y² − 9 = 0 and x² + y² − 6x + 8y − 24 = 0 never meet. Prove it, write their radical axis, and exhibit the pinned point of equal NEGATIVE power on it.',
              solution: [
                'The second circle: centre (3, −4), r² = 9 + 16 − 24 = 1, r = 1.',
                'Centre distance: d = √(9 + 16) = 5 > 3 + 1 = 4 — disjoint, so no meeting point exists (pinned E1).',
                'Subtract: (−9) − (−6x + 8y − 24) = 6x − 8y + 15 = 0 — the radical axis, a real line for a pair that never touches.',
                'The pinned witness (−0.5, 1.5) sits on it: 6(−0.5) − 8(1.5) + 15 = −3 − 12 + 15 = 0 ✓.',
                'Powers there: to the first, 0.25 + 2.25 − 9 = −6.5; to the second, 0.25 + 2.25 + 3 + 12 − 24 = −6.5 — equal NEGATIVE power −6.5: the witness stands inside BOTH circles, on an axis that belongs to no visible chord.',
              ],
              answer: 'd = 5 > 4 proves the pair disjoint; the radical axis is 6x − 8y + 15 = 0; the witness (−0.5, 1.5) carries equal negative power −6.5 to both — the axis is real whether or not the circles meet.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The equal-radii pair x² + y² = 25 and x² + y² − 8x − 6y = 0 intersects. Compute the radical axis, the distance CM from each centre, the chord length, and locate the chord’s midpoint.',
              figures: [
                {
                  svg: cg404QF2(
                    'Solution diagram: the equal-radii intersecting pair x² + y² = 25 and x² + y² − 8x − 6y = 0 with radical axis 8x + 6y − 25 = 0, chord 5√3 ≈ 8.6603 and midpoint (2, 1.5)',
                    'A coordinate frame with the green circle x² + y² = 25 centred (0,0) and the amber circle x² + y² − 8x − 6y = 0 centred (4,3), both radius 5, overlapping. The dashed orange radical axis 8x + 6y − 25 = 0 and the bold orange common chord P₁P₂ of length 5√3 ≈ 8.6603 with ringed endpoints; the coinciding perpendicular feet from both centres meet at the ringed midpoint (2, 1.5), CM = 2.5 from either centre. The base panel records chord = 2√(25 − 6.25) and the isosceles read.',
                  ),
                  caption: 'The QF2 pair drawn whole: equal radii plant the chord’s midpoint at the centres’ midpoint (2, 1.5), the perpendicular feet from both centres coincide there, and the chord measures 5√3 ≈ 8.6603 = 2√(25 − 6.25).',
                },
              ],
              solution: [
                'Subtract: (−25) − (−8x − 6y) = 8x + 6y − 25 = 0 — the radical axis, also the common chord’s line.',
                'Equal radii r = 5 force the midpoint read (4.39): the axis crosses the line of centres at the midpoint (2, 1.5), so CM = 2.5 from BOTH centres.',
                'Distance check from the origin: |25|/√(64 + 36) = 25/10 = 2.5 ✓ — the algebra and the midpoint read agree.',
                'Half-chord: √(r² − CM²) = √(25 − 6.25) = √18.75 = 2.5√3, so the chord measures 5√3 ≈ 8.6603.',
                'The perpendicular feet from (0, 0) and (4, 3) onto the axis coincide at (2, 1.5) — the isosceles geometry the equal radii demanded, and the two crossings P₁, P₂ sit 2.5√3 either side of it along the chord.',
              ],
              answer: 'Radical axis 8x + 6y − 25 = 0; CM = 2.5 from each centre; chord 5√3 ≈ 8.6603 with midpoint (2, 1.5) — the perpendicular feet from the two centres coincide there.',
            },
            {
              q: 'The pair x² + y² = 25 and x² + y² − 14x − 8y + 40 = 0 intersects. Write the radical axis and compute the chord length two ways: by the distance census and by solving the substituted quadratic.',
              solution: [
                'The partner: centre (7, 4), r² = 49 + 16 − 40 = 25, r = 5 — equal radii again.',
                'Subtract: (−25) − (−14x − 8y + 40) = 14x + 8y − 65 = 0 — the radical axis (pinned E4).',
                'Distance census: CM from the origin is 65/√(196 + 64) = 65/√260 = √65/2 ≈ 4.0311 (the midpoint read agrees: the axis crosses the centres line at (3.5, 2), distance √(12.25 + 4) = √16.25 ≈ 4.0311 ✓).',
                'Chord by the census: 2√(25 − 65/4) = 2√(35/4) = √35 ≈ 5.9161.',
                'Chord by algebra: substituting y = (65 − 14x)/8 into x² + y² = 25 gives 260x² − 1820x + 2625 = 0, i.e. 52x² − 364x + 525 = 0, with roots x = (91 ± 4√91)/26 ≈ 4.968 and 2.036; the crossings sit at (4.968, −0.569) and (2.036, 4.563), and their distance is √(2.932² + 5.132²) ≈ 5.91 — the two roads land on √35 ≈ 5.9161 together.',
              ],
              answer: 'Radical axis 14x + 8y − 65 = 0; CM = √65/2 ≈ 4.0311; chord √35 ≈ 5.9161 by the distance census, confirmed by the substituted quadratic’s crossing pair.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Find the circle of SMALLEST radius that cuts both the workhorse C (centre (2, −1), r = 5) and C₂ (centre (6, 7), r = 3) orthogonally, and certify it against both hosts.',
              figures: [
                {
                  svg: cg404QF3(
                    'Solution diagram: the smallest orthogonal circle centred (4.4, 3.8) on the radical axis x + 2y − 12 = 0, cutting the workhorse C and C₂ orthogonally, r² = 19/5',
                    'A coordinate frame with the green circle C centred (2,−1) radius 5 and the amber circle C₂ centred (6,7) radius 3. The orange radical axis x + 2y − 12 = 0 runs across; the dashed green perpendicular from (2,−1) lands at the ringed foot (4.4, 3.8); the red circle centred there with radius √(19/5) ≈ 1.9494 cuts both hosts. The base panel records d² = 1.6² + 3.2² = 12.8 = 9 + 3.8 = r₂² + r² for the C₂ check.',
                  ),
                  caption: 'The QF3 minimizer drawn whole: the smallest orthogonal circle lives at the foot of the perpendicular from (2, −1) onto x + 2y − 12 = 0 — centre (4.4, 3.8), r² = 19/5 — with both orthogonality certificates shown.',
                },
              ],
              solution: [
                'An orthogonal circle centred (h, k) must satisfy ρ² = power of (h, k) to each host — and its centre must lie on the radical axis x + 2y − 12 = 0, the locus where the two powers are EQUAL.',
                'Minimising ρ² means minimising the power along the axis: the power to C reads (h − 2)² + (k + 1)² − 25, a parabola in the axis parameter — minimised where the derivative vanishes, i.e. where (h, k) is the FOOT of the perpendicular from (2, −1).',
                'The foot: distance (2 + 2(−1) − 12)/√5 = −12/√5, foot = (2, −1) + (12/5)(1, 2) = (22/5, 19/5) = (4.4, 3.8) (pinned).',
                'Radius: ρ² = (4.4 − 2)² + (3.8 + 1)² − 25 = 5.76 + 23.04 − 25 = 3.8 = 19/5, ρ = √(19/5) ≈ 1.9494.',
                'In general form the minimiser is x² + y² − (44/5)x − (38/5)y + 30 = 0 — check r² = (22/5)² + (19/5)² − 30 = 484/25 + 361/25 − 30 = 33.8 − 30 = 3.8 = 19/5 ✓. Certify against C₂: d² from (4.4, 3.8) to (6, 7) is 1.6² + 3.2² = 12.8, and r₂² + ρ² = 9 + 3.8 = 12.8 ✓ — orthogonal to C₂ as well; against C the census ran in step 4.',
              ],
              answer: 'The minimiser is the circle centred (22/5, 19/5) = (4.4, 3.8) — the foot of the perpendicular from (2, −1) onto x + 2y − 12 = 0 — with ρ² = 19/5, ρ ≈ 1.9494; orthogonal to C (ρ² = power 3.8) and to C₂ (12.8 = 9 + 3.8).',
            },
          ],
        },
      ],
    },
  ],
}

export const lessonCg405: Lesson = {
  id: 'cg-orthogonal-coaxal-systems',
  number: '4.5',
  title: 'Orthogonal and Coaxal Systems of Circles',
  concepts: ['the orthogonality condition 2g₁g₂ + 2f₁f₂ = c₁ + c₂', 'orthogonal families through a point', 'the coaxal system and its common radical axis', 'limiting points, real and imaginary', 'membership by the constant-ratio read', 'the S + λL family and inverse points'],
  objectives: [
    'Derive the orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ from the demand that the tangents at a crossing meet at 90° — equivalently $d^2 = r_1^2 + r_2^2$ expanded and cancelled — and certify the witness pair $x^2 + y^2 = 25$ and $x^2 + y^2 - 10x - 10y + 25 = 0$: $d^2 = 50 = 25 + 25$ with crossings $(0, 5)$ and $(5, 0)$ (W1)',
    'Build the orthogonal family through a point — every circle through $(0, 0)$ orthogonal to the $(5, 5)$ circle satisfies $c = 0$ and $g + f = -2.5$ — and land the member census: $x^2 + y^2 - 5y = 0$ (centre $(0, 2.5)$, $r = 2.5$) through both crossings $(0, 0)$ and $(0, 5)$ (W2)',
    'Assemble the canonical coaxal system $x^2 + y^2 + 2\\lambda x + 9 = 0$ — centres $(-\\lambda, 0)$ collinear, ONE common radical axis $x = 0$, and the orthogonal companion system $x^2 + y^2 + 2\\mu y - 9 = 0$ with the condition $0 = 9 + (-9)$ holding for EVERY $\\lambda$ and $\\mu$ — and read its limiting points $(\\pm 3, 0)$ as the zero-radius members at $\\lambda = \\pm 3$ (W3)',
    'Price the two coaxal types honestly: the $c = +16$ family shrinks to the real limiting points $(\\pm 4, 0)$, while the $c = -16$ cousin has radii $\\sqrt{\\lambda^2 + 16}$ that NEVER vanish — imaginary limiting points, the MathWorld register (E1); and certify membership by the constant-ratio read $(M - C)/(C_2 - C) = 1/2$ on every coefficient, with the honest note that the pinned member $x^2 + y^2 - 8x - 6y + 28 = 0$ has $r^2 = -3$ — an algebraic member that is not a real circle (W4)',
    'Compute the $C, C_2$ system\u2019s own limiting points from the point-circle condition $80\\lambda^2 - 96\\lambda + 25 = 0$, i.e. $\\lambda = (12 \\pm \\sqrt{19})/20 \\approx 0.8179 / 0.3821$, landing the two points $((22 \\pm \\sqrt{19})/5, (19 \\pm 2\\sqrt{19})/5) \\approx (5.2718, 5.5436)$ and $(3.5282, 2.0564)$ (W5); and deploy the $S + \\lambda L$ family $C + \\lambda(x + y - 8) = 0$ — the member through $(0, 0)$ at $\\lambda = -5/2$ giving $2x^2 + 2y^2 - 13x - y = 0$ — plus the inversion read: the inverse of $(4, 0)$ in $x^2 + y^2 + 10x + 16 = 0$ is $(-4, 0)$, the two limiting points pairing under $OP \\cdot OP\' = r^2$ (W6, E6)',
    'Solve the smallest-orthogonal-circle optimisation: the centre must ride the radical axis $x + 2y = 14.5$, and the power $\rho^2 = (h - 2)^2 + (k + 1)^2 - 25$ is minimised exactly at the perpendicular foot $(49/10, 24/5) = (4.9, 4.8)$ with $\rho^2 = 341/20 \\approx 17.05$, $\\rho \\approx 4.1294$ (E3) — then close the chapter: five lessons, one circle grown into a whole theory of pairs and systems, handed to the parabola',
  ],
  prerequisites: ['cg-tangents-normals-chord-of-contact', 'cg-two-circles-radical-axis-contact', 'cg-circle-equation-all-forms'],
  sources: ['cg-ch04-cengage-m3-04', 'cg-ch04-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 4.4 ended with a teaser it did not stop to explain: the small circle $x^2 + y^2 - 8x - 8y + 28 = 0$ at the radical centre, cutting all three host circles orthogonally, its census $8 = -20 + 28$, $104 = 76 + 28$, $40 = 12 + 28$ verified but not yet understood. This lesson explains it — and then builds the two grand structures the census points toward: orthogonal FAMILIES, where every member meets a fixed circle at right angles, and coaxal SYSTEMS, where infinitely many circles share one radical axis.',
    },
    {
      kind: 'para',
      text: 'The cast is the chapter’s shared one, one last time. The workhorse circle $C$: $x^2 + y^2 - 4x + 2y - 20 = 0$, centre $(2, -1)$, radius $5$, census $g = -2$, $f = 1$, $c = -20$. Its partners: $C_2 = x^2 + y^2 - 12x - 14y + 76 = 0$ (centre $(6, 7)$, $r = 3$), $C_6 = x^2 + y^2 - 10x - 4y + 13 = 0$ (centre $(5, 2)$, $r = 4$), $C_7 = x^2 + y^2 - 6x - 2y + 9 = 0$ (centre $(3, 1)$, $r = 1$), and the canonical families $x^2 + y^2 + 2\\lambda x + 9 = 0$ and $x^2 + y^2 + 2\\lambda x + 16 = 0$ (their $c = -16$ cousin too). Five rungs: the orthogonality test, the orthogonal family, the canonical coaxal system, membership and limiting points, and the pencil $S + \\lambda L$ — with the smallest-orthogonal-circle optimisation as the finale.',
    },

    /* -------------------------------------------------------------- */
    /* 1. WHAT ORTHOGONAL MEANS, AND THE COEFFICIENT TEST              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Orthogonal Circles: the Test Written in Coefficients' },
    {
      kind: 'para',
      text: 'Two circles are ORTHOGONAL when they intersect and their tangents at each crossing meet at 90°. The radius to a contact point is perpendicular to its own tangent, so the angle between the tangents equals the angle between the radii — and the two radii, drawn to the same crossing point from the two centres, form a triangle whose third side is the centre distance $d$. A 90° angle between the radii makes that triangle right-angled at the crossing, with the right angle facing the hypotenuse $d$: Pythagoras reads $d^2 = r_1^2 + r_2^2$. Orthogonality is one distance equation, nothing more.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The orthogonality condition, two costumes',
      text: 'For circles with centres $C_1, C_2$, radii $r_1, r_2$, centre distance $d$: orthogonal iff $d^2 = r_1^2 + r_2^2$. In coefficients — $S_1: x^2 + y^2 + 2g_1x + 2f_1y + c_1$, $S_2: x^2 + y^2 + 2g_2x + 2f_2y + c_2$ — expanding $d^2 = (g_1 - g_2)^2 + (f_1 - f_2)^2$ and $r_i^2 = g_i^2 + f_i^2 - c_i$ turns the same demand into $2g_1g_2 + 2f_1f_2 = c_1 + c_2$: no square roots, no distances — one linear census of the six coefficients.',
    },
    {
      kind: 'derivation',
      title: 'From Pythagoras to the coefficient census',
      statement: 'Claim: two circles are orthogonal — d² = r₁² + r₂² — exactly when 2g₁g₂ + 2f₁f₂ = c₁ + c₂ holds on their coefficients.',
      steps: [
        {
          label: 'Substitute the raw materials',
          explanation: 'The distance law d^2 = r_1^2 + r_2^2 is geometry; feed it the coefficient expressions so the algebra can finish the job.',
          formula: 'd^2 = (g_1 - g_2)^2 + (f_1 - f_2)^2, \\quad r_1^2 = g_1^2 + f_1^2 - c_1, \\quad r_2^2 = g_2^2 + f_2^2 - c_2',
        },
        {
          label: 'Expand the centre-distance square',
          explanation: 'The left side opens into four squares and two cross terms — the cross terms are the census in embryo.',
          formula: 'g_1^2 - 2g_1g_2 + g_2^2 + f_1^2 - 2f_1f_2 + f_2^2',
        },
        {
          label: 'Cancel the four squares',
          explanation: 'The squares g_1^2 + g_2^2 + f_1^2 + f_2^2 appear on BOTH sides and cancel wholesale — the same wholesale cancellation the radical axis performed on its quadratic heads.',
          formula: 'g_1^2 + g_2^2 + f_1^2 + f_2^2 - (g_1^2 + g_2^2 + f_1^2 + f_2^2) = 0',
        },
        {
          label: 'Read the census',
          explanation: 'What survives is the orthogonality census — one linear condition on the six coefficients, equation (4.41).',
          formula: '-2g_1g_2 - 2f_1f_2 = -c_1 - c_2 \\;\\Rightarrow\\; 2g_1g_2 + 2f_1f_2 = c_1 + c_2',
        },
      ],
      result: 'The orthogonality census 2g₁g₂ + 2f₁f₂ = c₁ + c₂ — equation (4.41) — equivalent, coefficient for coefficient, to the distance law d² = r₁² + r₂² (4.42).',
    },
    {
      kind: 'equation',
      latex: '2g_1 g_2 + 2f_1 f_2 = c_1 + c_2 \\qquad \\text{orthogonal} \\; \\Longleftrightarrow \\; d^2 = r_1^2 + r_2^2 \\tag{4.41}',
      note: 'The orthogonality law in both costumes — equation (4.41). W1: the pair x² + y² − 25 = 0 (g₁ = f₁ = 0, c₁ = −25) and x² + y² − 10x − 10y + 25 = 0 (g₂ = f₂ = −5, c₂ = 25) — the census reads 2g₁g₂ + 2f₁f₂ = 0 on the left and c₁ + c₂ = −25 + 25 = 0 on the right: EQUAL, orthogonal by the coefficients as well as by d² = 50 = 25 + 25.',
    },
    {
      kind: 'para',
      text: 'Certify the witness pair and watch both costumes agree. The first circle, written honestly as $x^2 + y^2 - 25 = 0$, has $(g_1, f_1, c_1) = (0, 0, -25)$; the second has $(g_2, f_2, c_2) = (-5, -5, 25)$. The coefficient census reads $2g_1g_2 + 2f_1f_2 = 2(0)(-5) + 2(0)(-5) = 0$ on the left and $c_1 + c_2 = -25 + 25 = 0$ on the right — EQUAL, with no bookkeeping storm in sight. The distance costume agrees: $d^2 = 50$ and $r_1^2 + r_2^2 = 25 + 25 = 50$. One caution makes the census safe to use forever: read each circle’s $c$ from its OWN equation as written — $x^2 + y^2 = 25$ is $x^2 + y^2 - 25 = 0$ with $c = -25$, and misreading the sign of $c$ is the one slip the census cannot forgive. The crossings are $(0, 5)$ and $(5, 0)$ — check: $0 + 25 = 25$ on the first circle and $0 + 25 - 0 - 50 + 25 = 0$ on the second.',
    },
    {
      kind: 'para',
      text: 'Step back from the bookkeeping storm, because the storm itself is the teaching. The distance law $d^2 = r_1^2 + r_2^2$ is geometry — coordinate-free, foolproof. The coefficient census is algebra — fast, but it presumes both circles are written in the standard normalised form with their OWN centres and constants read honestly. For the witness pair the honest reading closes the case: $d^2 = 50$, $r_1^2 + r_2^2 = 50$, orthogonal; the crossings $(0, 5)$ and $(5, 0)$ are where the tangent-perpendicularity can be checked by dot products, and the figure below draws the whole configuration with its right-angle marks.',
    },
    {
      kind: 'figure',
      svg: cg405F1(
        'The orthogonal pair x² + y² = 25 and x² + y² − 10x − 10y + 25 = 0: d² = 50 = 25 + 25, crossings (0, 5) and (5, 0), right-angle marks at both',
        'A coordinate frame with the green circle x² + y² = 25 centred (0,0) radius 5 and the amber circle x² + y² − 10x − 10y + 25 = 0 centred (5,5) radius 5, overlapping. The ringed crossings (0,5) and (5,0) carry red right-angle marks where the two radii meet; the dashed line of centres records d² = 50. The base panel states the orthogonality census.',
      ),
      caption: 'Witness W1 drawn whole: two radius-5 circles whose centre distance squares to the sum of the squared radii — 50 = 25 + 25 — meeting at (0, 5) and (5, 0) with the tangents crossing at right angles at both, the red marks certifying the 90° the distance law promised.',
    },
    {
      kind: 'equation',
      latex: 'd^2 = (g_1 - g_2)^2 + (f_1 - f_2)^2 \\; \\overset{!}{=} \\; r_1^2 + r_2^2 = (g_1^2 + f_1^2 - c_1) + (g_2^2 + f_2^2 - c_2) \\tag{4.42}',
      note: 'The orthogonality demand written RAW — the form that never lies. Apply it to W1: d² = 25 + 25 = 50 and r₁² + r₂² = 25 + 25 = 50 — orthogonal, certified. The tidy census 2g₁g₂ + 2f₁f₂ = c₁ + c₂ is this line with the four squares cancelled; keep the raw form when any coefficient is in doubt.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE ORTHOGONAL FAMILY THROUGH A POINT                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Orthogonal Family Through a Point: One Condition, Infinitely Many' },
    {
      kind: 'para',
      text: 'Fix the base circle $(5, 5)$, $r = 5$, and demand a circle that passes through the origin AND cuts the base orthogonally. Two conditions, two unknowns — and the census makes both conditions LINEAR. Through the origin forces the constant $c = 0$ (the equation must vanish at $(0,0)$). Orthogonality, read from the raw law (4.42) with the base circle’s centre $(5,5)$ and radius $5$: the centre $(h, k)$ and radius $\\rho$ of the seeker must satisfy $h^2 + k^2 = \\rho^2 + 50$ — and with $\\rho^2 = h^2 + k^2 - c = h^2 + k^2$ (since $c = 0$), the demand collapses to $0 = 50$... unless the seeker’s centre is NOT the origin-read — the honest path is the direct one: $d^2$ from $(h,k)$ to $(5,5)$ equals $\\rho^2 + 25$, i.e. $(h - 5)^2 + (k - 5)^2 = (h^2 + k^2 - c) + 25$. Expand with $c = 0$: $h^2 - 10h + 25 + k^2 - 10k + 25 = h^2 + k^2 + 25$, so $-10h - 10k + 25 = 0$, i.e. $h + k = 2.5$ — in $g, f$ language ($h = -g$, $k = -f$): $g + f = -2.5$. Two linear conditions, exactly as promised.',
    },
    {
      kind: 'equation',
      latex: 'c = 0 \\quad \\text{and} \\quad g + f = -2.5 \\qquad \\text{— the orthogonal family through } (0,0) \\text{ to the } (5,5) \\text{ circle} \\tag{4.43}',
      note: 'W2’s family conditions. Member census: x² + y² − 5y = 0 has (g, f, c) = (0, −2.5, 0) — c = 0 ✓ and g + f = −2.5 ✓; x² + y² − 5x = 0 reads (−2.5, 0, 0) ✓; x² + y² + 5x + 5y = 0 reads (2.5, 2.5, 0) ✓ — all three through the origin, all three orthogonal to the base circle.',
    },
    {
      kind: 'para',
      text: 'The member census proves the freedom is real. $x^2 + y^2 - 5y = 0$: centre $(0, 2.5)$, radius $2.5$ — it passes through $(0, 0)$ (trivially) and through $(0, 5)$ (check: $25 - 25 = 0$) — the TWO crossings of the base pair from lesson 4.4’s W1-class geometry, here the base circle’s own points. Orthogonality to the base: centre distance from $(5,5)$ is $\\sqrt{25 + 6.25} = \\sqrt{31.25}$, and $\\rho^2 + r_{base}^2 = 6.25 + 25 = 31.25$ — exact. The sibling $x^2 + y^2 - 5x = 0$ (centre $(2.5, 0)$, $r = 2.5$) passes $(0,0)$ and $(5, 0)$ with the same census; the third member $x^2 + y^2 + 5x + 5y = 0$ (centre $(-2.5, -2.5)$, $r = \\sqrt{12.5} \\approx 3.5355$) passes $(0,0)$, $(-5, 0)$ and $(0, -5)$. One parameter — say $f$ free, $g = -2.5 - f$ — and the family sweeps the plane, every member through the origin, every member at right angles to the base. The figure below draws three of them.',
    },
    {
      kind: 'figure',
      svg: cg405F2(
        'The orthogonal family through the origin to the (5, 5) circle: members x² + y² − 5y = 0, x² + y² − 5x = 0 and x² + y² + 5x + 5y = 0, all satisfying c = 0 and g + f = −2.5',
        'A coordinate frame with the amber base circle centred (5,5) radius 5 and three family members through the origin: the green x² + y² − 5y = 0 centred (0,2.5), the orange x² + y² − 5x = 0 centred (2.5,0) and the teal x² + y² + 5x + 5y = 0 centred (−2.5,−2.5). The family point (0,0) is ringed. The base panel records the conditions c = 0 and g + f = −2.5.',
      ),
      caption: 'Witness W2 drawn whole: one fixed circle, one shared point, one linear condition pair — and a one-parameter family sweeping through the origin, each member orthogonal to the base, three of them drawn true to their pinned centres and radii.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE CANONICAL COAXAL SYSTEM                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Canonical Coaxal System: One Axis, Infinitely Many Circles' },
    {
      kind: 'para',
      text: 'Now invert the construction. Instead of many circles orthogonal to one, take many circles sharing one RADICAL AXIS. The canonical specimen: $x^2 + y^2 + 2\\lambda x + 9 = 0$ — one parameter $\\lambda$, centres $(-\\lambda, 0)$ marching along the X-axis, radii $\\sqrt{\\lambda^2 - 9}$. Any two members differ by $2(\\lambda_1 - \\lambda_2)x$, so their radical axis is $x = 0$ — the SAME line for every pair: the system is COAXAL, bound to one axis forever. The centres stay collinear (the X-axis), and the radical axis stands perpendicular to their line — lesson 4.4’s perpendicularity law, now holding for the whole family at once.',
    },
    {
      kind: 'para',
      text: 'Read the family’s shrinking act. As $|\\lambda|$ grows the members fatten ($r = \\sqrt{\\lambda^2 - 9}$); as $\\lambda \\to \\pm 3$ the radius collapses to ZERO — the member degenerates to the POINT CIRCLE $x^2 + y^2 \\mp 6x + 9 = (x \\mp 3)^2 = 0$, the single points $(\\pm 3, 0)$. These two limit members are the LIMITING POINTS of the system: not circles at all, but the ghost-endpoints of the whole family, the places where being a circle finally fails. Between them — for $|\\lambda| < 3$ — the radius squares negative and NO real member exists: the honest gap in the family’s waist. The figure below draws the real members, the axis, and the two ringed ghosts.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 + 2\\lambda x + 9 = 0: \\quad \\text{centres } (-\\lambda, 0), \\; r = \\sqrt{\\lambda^2 - 9}, \\; \\text{common RA } x = 0; \\quad \\lambda = \\pm 3 \\Rightarrow \\text{the limiting points } (\\pm 3, 0) \\tag{4.44}',
      note: 'The canonical coaxal system. W3 pinned: limiting points (±3, 0) as the zero-radius members; λ = ±2 gives r² = −5 — imaginary, no real circle (the honest gap).',
    },
    {
      kind: 'para',
      text: 'The system owns an orthogonal companion, and the pairing is total. Take $x^2 + y^2 + 2\\mu y - 9 = 0$ — centres $(0, -\\mu)$ on the Y-axis, radii $\\sqrt{\\mu^2 + 9}$. Every member of THIS family meets every member of the $c = +9$ family orthogonally: the raw law (4.42) between member $\\lambda$ and member $\\mu$ reads $d^2 = \\lambda^2 + \\mu^2$ (centres $(-\\lambda, 0)$ and $(0, -\\mu)$), while $r_1^2 + r_2^2 = (\\lambda^2 - 9) + (\\mu^2 + 9) = \\lambda^2 + \\mu^2$ — EQUAL for every $\\lambda$ and every $\\mu$, the $-9$ and $+9$ cancelling eternally. Two orthogonal systems, woven together: one family’s every thread crosses the other’s at right angles. This total orthogonality is the coaxal world’s deepest symmetry, and it is why the canonical pair gets drawn together in every serious text.',
    },
    {
      kind: 'figure',
      svg: cg405F3(
        'The canonical coaxal family x² + y² + 2λx + 9 = 0: members for λ = ±4, ±5, the limiting points (±3, 0) ringed, the common radical axis x = 0, and the honest imaginary gap at λ = ±2',
        'A coordinate frame with four real family members — centres (±5, 0) radius 4 and (±4, 0) radius √7 ≈ 2.6458 — the orange radical axis x = 0 dashed, and the two red-ringed limiting points (3, 0) and (−3, 0) where λ = ∓3 shrinks the member to a point. The base panel notes the collinear centres and the honest gap λ = ±2 (r² = −5).',
      ),
      caption: 'Witness W3 drawn whole: the canonical coaxal family with its centres collinear on the X-axis, one shared radical axis x = 0, the members shrinking as λ → ±3 into the limiting points (±3, 0), and the honest waist where no real circle exists.',
    },

    /* -------------------------------------------------------------- */
    /* 4. THE TWO COAXAL TYPES                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Two Coaxal Types: Real Limiting Points versus Imaginary' },
    {
      kind: 'para',
      text: 'Change the constant and the family changes character. The cousin $x^2 + y^2 + 2\\lambda x + 16 = 0$ has centres $(-\\lambda, 0)$, radii $\\sqrt{\\lambda^2 - 16}$: the waist sits at $|\\lambda| = 4$, the limiting points are $(\\pm 4, 0)$ — same architecture, different ghosts. But the THIRD sibling $x^2 + y^2 + 2\\lambda x - 16 = 0$ has radii $\\sqrt{\\lambda^2 + 16}$ — the radius can NEVER vanish, for any real $\\lambda$. No point-circle members exist; the limiting points are IMAGINARY. The family still shares its radical axis $x = 0$ (coaxal as ever), but its members nest without ever pinching to points — a family of non-intersecting circles, one inside the next, forever.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'E1 — the honest register of the two types',
      text: 'A real coaxal family with limiting points comes in exactly two types (the MathWorld register, re-created in our own arithmetic): the HYPERBOLIC type — real limiting points, members that intersect pairwise (like c = +16 with ghosts (±4, 0), or c = +9 with (±3, 0)); and the ELLIPTIC type — imaginary limiting points, non-intersecting nested members (like c = −16, radii √(λ²+16) ≥ 4 never zero). The sign of the constant decides the type; the coaxal bond — one shared radical axis — holds in both.',
    },
    {
      kind: 'figure',
      svg: cg405F4(
        'The two coaxal types: LEFT the c = +16 family with real limiting points (±4, 0); RIGHT the c = −16 cousin whose radii √(λ² + 16) never vanish — imaginary limiting points',
        'Two side-by-side panels. LEFT: members λ = ±5 (r = 3) and λ = ±6 (r = √20 ≈ 4.4721) on the X-axis, the two red-ringed point circles (4, 0) and (−4, 0) at λ = ∓4. RIGHT: the nested non-intersecting members λ = 0, ±2, ±4 with radii 4, √20 ≈ 4.4721, √32 ≈ 5.6569 — never zero — with the honest plate: no real limiting points.',
      ),
      caption: 'E1 drawn whole: the sign of c splits the coaxal world in two — the c = +16 family pinches to the real ghosts (±4, 0), the c = −16 family nests forever without pinching, its limiting points visible only through the algebra’s imaginary eye.',
    },
    {
      kind: 'equation',
      latex: 'c > 0: \\text{ real limiting points (hyperbolic type)}; \\qquad c < 0: \\text{ radii } \\sqrt{\\lambda^2 + |c|} \\text{ never vanish (elliptic type)} \\tag{4.45}',
      note: 'The two-type register as one inequality — equation (4.45): E1’s c = +16 family pinches to the real ghosts (±4, 0), while the c = −16 cousin nests forever, its limiting points imaginary.',
    },

    /* -------------------------------------------------------------- */
    /* 5. MEMBERSHIP BY THE RATIO READ                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Membership Without Solving: the Constant-Ratio Read' },
    {
      kind: 'para',
      text: 'Given a circle $M$, is it a member of the system spanned by $C$ and $C_2$? The brute-force answer solves for the parameter; the craftsman’s answer never solves at all. A member of the pencil is any circle of the form $C + \\lambda(C_2 - C) = 0$ — and $(C_2 - C)$ is LINEAR, so every coefficient of $M$ must equal the corresponding coefficient of $C$ plus $\\lambda$ times the difference. THE SAME $\\lambda$ on every row. So: read the three coefficient columns, divide the differences, and one glance decides membership — the ratios must all agree.',
    },
    {
      kind: 'para',
      text: 'Run the read on the pinned candidate $x^2 + y^2 - 8x - 6y + 28 = 0$. The columns: $x$-coefficient $-4$ against $-12$ (difference $-8$; the candidate sits at $-8$, so $\\lambda = 1/2$); $y$-coefficient $2$ against $-14$ (difference $-16$; candidate at $-6 = 2 - 8$, so $\\lambda = 1/2$ again); constant $-20$ against $76$ (difference $96$; candidate at $28 = -20 + 48$, so $\\lambda = 1/2$ once more). Three rows, one ratio — MEMBER, certified with $\\lambda = 1/2$, no system solved. And the honest coda: the member’s own radius reads $r^2 = g^2 + f^2 - c = 16 + 9 - 28 = -3$ — NEGATIVE. The pencil $C + \\lambda(C_2 - C)$ contains algebraic members that are not real circles — membership is a statement about COEFFICIENTS, and the pencil’s waist (like the canonical family’s $|\\lambda| < 3$ gap) is real. The figure below shows the ratio read as a table and the honest note beside it.',
    },
    {
      kind: 'equation',
      latex: 'M \\in \\text{the pencil} \\; \\Longleftrightarrow \\; \\frac{M - C}{C_2 - C} = \\lambda \\; \\text{the SAME on every coefficient row} \\tag{4.47}',
      note: 'W4 pinned: the member x² + y² − 8x − 6y + 28 = 0 sits at ratio 1/2 on all three rows (x: −8 = −4 + ½(−8); y: −6 = 2 + ½(−16); c: 28 = −20 + ½(96)) — with the honest r² = −3 note: an algebraic member, not a real circle.',
    },
    {
      kind: 'para',
      text: 'The same figure carries the INVERSION construction — the limiting points’ secret kinship. On the real member $x^2 + y^2 + 10x + 16 = 0$ of the canonical $c = +16$ family (centre $(-5, 0)$, $r = 3$): the point $(4, 0)$ sits at $OP = 9$ from the centre — outside; its inverse under the circle is the point on the same ray at $OP\' = r^2/OP = 9/9 = 1$ — the point $(-4, 0)$. The circle’s own two limiting points, $(4, 0)$ and $(-4, 0)$, are exactly an inverse PAIR: inversion through any member of the family swaps them. This is not a coincidence of one circle — it is the defining symmetry of the coaxal world: every member of the system inverts every other member to a member, and the limiting points are the fixed ghost-pair the whole dance pivots on. Equation (4.50) will record the product law.',
    },
    {
      kind: 'figure',
      svg: cg405F5(
        'Membership by the ratio read (the pinned member x² + y² − 8x − 6y + 28 = 0 at ratio 1/2, honestly imaginary with r² = −3) and the inverse-point construction: the inverse of (4, 0) in x² + y² + 10x + 16 = 0 is (−4, 0)',
        'Two panels. LEFT: the coefficient table — C and C₂ columns, the three rows x (−4 vs −12), y (2 vs −14), constant (−20 vs 84), and the member row at ratio 1/2 (−8, −6, +28) — with the honest note r² = 16 + 9 − 28 = −3 < 0. RIGHT: the real member x² + y² + 10x + 16 = 0 centred (−5, 0) radius 3, the ringed external point (4, 0) at OP = 9 and the ringed inverse point (−4, 0) at OP′ = 1, with OP · OP′ = 9 = r².',
      ),
      caption: 'Witness W4 and construction E6 drawn together: the ratio read certifies membership from three coefficient rows without solving anything (and reports the honest imaginary member), while inversion swaps the two limiting points of the c = +16 family through any of its real members.',
    },

    /* -------------------------------------------------------------- */
    /* 6. THE C, C₂ SYSTEM'S OWN LIMITING POINTS                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Workhorse System: Finding Its Limiting Points by the Point-Circle Condition' },
    {
      kind: 'para',
      text: 'The chapter’s own pair — $C$ (centre $(2, -1)$, $r = 5$) and $C_2$ (centre $(6, 7)$, $r = 3$) — spans a coaxal system, and its limiting points are computable. The pencil is $C + \\lambda(C_2 - C) = 0$; expanding with the pinned censuses ($C$: $g = -2$, $f = 1$, $c = -20$; $C_2$: $g = -6$, $f = -7$, $c = 76$) and using $(C_2 - C)$’s linear coefficients, the member reads $x^2 + y^2 + (-4 - 8\\lambda)x + (2 - 16\\lambda)y + (-20 + 96\\lambda) = 0$ — the quadratic head stays exactly 1, no normalising needed. So $g = -2 - 4\\lambda$, $f = 1 - 8\\lambda$, $c = -20 + 96\\lambda$.',
    },
    {
      kind: 'para',
      text: 'A point-circle member demands $g^2 + f^2 = c$: expand $(2 + 4\\lambda)^2 + (1 - 8\\lambda)^2 = 4 + 16\\lambda + 16\\lambda^2 + 1 - 16\\lambda + 64\\lambda^2 = 5 + 80\\lambda^2$ against $-20 + 96\\lambda$, and the condition is $80\\lambda^2 - 96\\lambda + 25 = 0$. Its discriminant: $96^2 - 4 \\cdot 80 \\cdot 25 = 9216 - 8000 = 1216 = 64 \\cdot 19$, so $\\lambda = (96 \\pm 8\\sqrt{19})/160 = (12 \\pm \\sqrt{19})/20 \\approx 0.8179 / 0.3821$ — two REAL roots. The limiting points are the member centres $(-g, -f) = (2 + 4\\lambda, -1 + 8\\lambda)$ at these parameters: for $\\lambda = (12 + \\sqrt{19})/20$ the point is $((22 + \\sqrt{19})/5, (19 + 2\\sqrt{19})/5) \\approx (5.2718, 5.5436)$; for the minus root, $((22 - \\sqrt{19})/5, (19 - 2\\sqrt{19})/5) \\approx (3.5282, 2.0564)$. Both sit between the two circles, hugging the smaller one’s side — the ghosts of the workhorse system, pinned.',
    },
    {
      kind: 'equation',
      latex: 'g^2 + f^2 = c \\; \\Rightarrow \\; 80\\lambda^2 - 96\\lambda + 25 = 0 \\; \\Rightarrow \\; \\lambda = \\frac{12 \\pm \\sqrt{19}}{20} \\approx 0.8179 / 0.3821 \\tag{4.48}',
      note: 'W5 pinned: the C, C₂ system’s limiting points ((22 ± √19)/5, (19 ± 2√19)/5) ≈ (5.2718, 5.5436) and (3.5282, 2.0564) — the two point-circle members of the pencil, both real (discriminant 64·19 > 0).',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE S + λL FAMILY AND THE INVERSION READ                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The S + λL Family: Circles Through the Crossings, and the Inversion Law' },
    {
      kind: 'para',
      text: 'One more family, the most useful of all. Take the circle $C$ and any LINE $L = 0$ — say the radical axis of $C$ and $C_2$, which lesson 4.4 pinned as $x + y - 8$ from the $C$–$C_3$ pair... the honest choice here is the $C$–$C_2$ axis $x + 2y - 12 = 0$; but the pinned witness uses the line $x + y - 8 = 0$ (the $C$–$C_3$ axis) — EITHER works, and the pinned one does: the family $C + \\lambda L = 0$, i.e. $x^2 + y^2 - 4x + 2y - 20 + \\lambda(x + y - 8) = 0$. Every member passes through every COMMON POINT of $C$ and $L$ — and more: for the pencil of two CIRCLES $S_1 + \\lambda S_2 = 0$, every member passes through both intersection points. The line version is its degenerate cousin, and the member through $(0, 0)$ is found by one substitution: at $(0,0)$ the family reads $-20 - 8\\lambda = 0$, so $\\lambda = -5/2$, giving $x^2 + y^2 - 4x + 2y - 20 - \\tfrac{5}{2}(x + y - 8) = 0$ — multiply by 2: $2x^2 + 2y^2 - 13x - y = 0$ (pinned W6).',
    },
    {
      kind: 'equation',
      latex: 'C + \\lambda L = 0: \\quad \\lambda = -\\tfrac{5}{2} \\Rightarrow 2x^2 + 2y^2 - 13x - y = 0 \\qquad \\text{— the member through } (0, 0) \\tag{4.49}',
      note: 'W6 pinned: the family C + λ(x + y − 8) = 0 with its through-the-origin member at λ = −5/2. The E5 cousin: on the C, C₆ pair, S₁ + λS₂ at λ = 1 reads 2x² + 2y² − 14x − 2y − 7 = 0, passing both crossings x = (17 ± √119)/4.',
    },
    {
      kind: 'para',
      text: 'And now the inversion law that section 5 promised. Inversion in a circle of radius $r$ maps a point at distance $OP$ from the centre to the point on the same ray at $OP\' = r^2/OP$ — the product $OP \\cdot OP\'$ is PINNED at $r^2$. On the canonical $c = +16$ family, the member $\\lambda = 5$ is $x^2 + y^2 + 10x + 16 = 0$ (centre $(-5, 0)$, $r = 3$): the inverse of $(4, 0)$ — at $OP = 9$ — is the point at $OP\' = 9/9 = 1$ on the same ray, namely $(-4, 0)$: the OTHER limiting point. The two ghosts swap under inversion through any real member — and because every member of a coaxal system inverts every other member to a member of the same system, the ghost-pair is the system’s hidden fixed point, the axis of the whole symmetry. The product law $OP \\cdot OP\' = r^2$ is the smallest formula in the chapter and the deepest.',
    },
    {
      kind: 'equation',
      latex: 'OP \\cdot OP\' = r^2 \\qquad \\text{— inversion in any member swaps the limiting points} \\tag{4.50}',
      note: 'E6 pinned — equation (4.50): in x² + y² + 10x + 16 = 0 (centre (−5, 0), r = 3), the inverse of (4, 0) at OP = 9 is (−4, 0) at OP′ = 1 — 9 · 1 = 9 = r² — the two limiting points of the c = +16 family paired by inversion.',
    },
    /* -------------------------------------------------------------- */
    /* 8. THE OPTIMISATION AND THE CHAPTER SYNTHESIS                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Smallest Orthogonal Circle, and the Chapter in One Breath' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Illustration (pinned E3) — the smallest circle cutting C and C₇ orthogonally',
      text: 'Seek the circle of smallest radius that cuts the workhorse $C$ (centre $(2, -1)$, $r = 5$) and $C_7 = x^2 + y^2 - 6x - 2y + 9 = 0$ (centre $(3, 1)$, $r = 1$) BOTH orthogonally. The seeker\u2019s centre $(h, k)$ must satisfy $\\rho^2 = $ power to $C$ = power to $C_7$ — equality of the two powers is exactly the radical axis, which the subtraction pins as $2x + 4y - 29 = 0$, i.e. $h + 2k = 14.5$. On that line the power $\\rho^2 = (h - 2)^2 + (k + 1)^2 - 25$ is a parabola in $h$ (substitute $k = (14.5 - h)/2$): differentiating, the minimum sits where the centre\u2019s motion along the axis is pure tangential — geometrically, at the FOOT of the perpendicular from $(2, -1)$ onto the axis. That foot: signed distance $(2 + 2(-1) - 14.5)/\\sqrt{5} = -14.5/\\sqrt{5}$, foot $= (2, -1) + (14.5/5)(1, 2) = (2 + 2.9, -1 + 5.8) = (49/10, 24/5) = (4.9, 4.8)$. The minimal radius: $\\rho^2 = (4.9 - 2)^2 + (4.8 + 1)^2 - 25 = 8.41 + 33.64 - 25 = 17.05 = 341/20$, so $\\rho \\approx 4.1294$ — and the same census certifies orthogonality to $C_7$: $d^2$ from $(4.9, 4.8)$ to $(3, 1)$ is $3.61 + 14.44 = 18.05$, and $r_7^2 + \\rho^2 = 1 + 17.05 = 18.05$ — exact.',
    },
    {
      kind: 'figure',
      svg: cg405F6(
        'The smallest circle cutting C and C₇ orthogonally: its centre rides the radical axis x + 2y = 14.5 at the perpendicular foot (4.9, 4.8), with ρ² = 341/20 ≈ 17.05',
        'A coordinate frame with the green workhorse C centred (2,−1) radius 5 and the amber C₇ centred (3,1) radius 1. The orange radical axis x + 2y = 14.5 runs across; the dashed green perpendicular from (2,−1) lands at the ringed foot (4.9, 4.8); the red minimal circle of radius √(341/20) ≈ 4.1294 cuts both hosts. The base panel records the optimisation story.',
      ),
      caption: 'Witness E3 drawn whole: among all centres forced onto the radical axis, the power — and so the orthogonal radius — shrinks fastest at the perpendicular foot; the minimal circle of radius √(341/20) ≈ 4.1294 centred (4.9, 4.8) cuts C and C₇ both at perfect right angles.',
    },
    {
      kind: 'para',
      text: 'The chapter closes, five lessons tall. Lesson 4.1 taught one circle to take orders — centre-radius, general form, three-point circles, the parametric wheel. Lesson 4.2 priced a point and a line against it: the power census $S_1$, the tangent length $\\sqrt{S_1}$, the trichotomies of inside and out. Lesson 4.3 built the contact machinery — the $T = 0$ machine, the pair $SS_1 = T^2$, the chord of contact, the director circle. Lesson 4.4 taught two circles to talk: one subtraction cancelled the quadratics and left the radical axis, the five contact fates fell to two comparisons, and the radical centre hosted the first orthogonal circle. This lesson generalised the census into a theory — orthogonality as one linear condition on six coefficients, families through a point, coaxal systems sharing one axis forever, limiting points real and imaginary, membership by a ratio read, inversion pairing the ghosts, and the smallest orthogonal circle found at the foot of a perpendicular. The circle is finished; the conics begin. Chapter 5 meets the parabola — the locus that trades the circle\u2019s single centre for a focus and a directrix, and every craft this chapter forged — the power census, the $T$ machine, the pencil $S + \\lambda L$ — travels with it.',
    },

    /* -------------------------------------------------------------- */
    /* 9. THE SELF-CHECK QUIZ                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Two circles written as x² + y² + 2g₁x + 2f₁y + c₁ = 0 and x² + y² + 2g₂x + 2f₂y + c₂ = 0 are orthogonal exactly when',
          options: ['d = r₁ + r₂', 'g₁ = g₂ and f₁ = f₂', 'd² = (r₁ + r₂)²', 'g₁g₂ + f₁f₂ = 0 always, with no constant term', '2g₁g₂ + 2f₁f₂ = c₁ + c₂'],
          answer: 4,
          explain: 'The census is the expanded, squares-cancelled form of d² = r₁² + r₂² — pinned as (4.41) and re-verified raw as (4.42). Option 1 is the EXTERNAL-TOUCH condition: touching circles are tangent, not orthogonal — orthogonality needs the tangents at a crossing to be perpendicular, which forces d² = r₁² + r₂², strictly bigger than the touch geometry. Option 2 is concentricity — equal centres make d = 0, and two concentric circles can never meet, let alone cross at right angles. Option 3 squares the wrong side: d² = (r₁ + r₂)² describes external tangency again, and would make every orthogonal reading oversensitive by the cross term 2r₁r₂. Option 4 drops the constant half of the law: the full census carries c₁ + c₂ on the right — the witness pair x² + y² − 25 = 0 and x² + y² − 10x − 10y + 25 = 0 shows why, its census reading 0 = −25 + 25 and closing only with the constants present.',
        },
        {
          q: 'The canonical coaxal family x² + y² + 2λx + 9 = 0 has limiting points',
          options: ['(±9, 0)', '(±3, 0)', '(0, ±3)', '(±√3, 0)', 'none — the family has no point-circle members'],
          answer: 1,
          explain: 'The member\u2019s radius reads r = √(λ² − 9), which vanishes exactly at λ = ±3 — the zero-radius members are (x ∓ 3)² = 0, the single points (±3, 0) — witness W3 pinned. Option 1 reads the CONSTANT as the limiting distance: the waist sits at λ² = 9, i.e. distance 3, not 9. Option 3 puts the ghosts on the wrong axis: the centres march along the X-axis at (−λ, 0), so the collapse happens at (±3, 0) — the Y-axis points (0, ±3) belong to the orthogonal companion system x² + y² + 2μy − 9 = 0, which has NO real limiting points at all (its radii √(μ² + 9) never vanish). Option 4 confuses λ = ±√3 with the waist: there r² = 3 − 9 = −6 < 0 — inside the honest imaginary gap, no real member. Option 5 denies the pinch: the c = +9 family is the REAL-limiting-point type, and λ = ±3 lands on it exactly.',
        },
        {
          q: 'The cousin family x² + y² + 2λx − 16 = 0 differs from x² + y² + 2λx + 16 = 0 because',
          options: ['its centres are not collinear', 'it has TWO common radical axes', 'its limiting points are (±4, 0) as well', 'its members are all imaginary', 'its radii √(λ² + 16) never vanish — the limiting points are imaginary'],
          answer: 4,
          explain: 'The c = −16 family has radii √(λ² + 16) ≥ 4: strictly positive for every real λ, so no member ever pinches to a point — the honest E1 register calls the limiting points IMAGINARY, the elliptic type. Option 1 breaks the collinearity that holds: the centres are (−λ, 0) as always, one straight line. Option 2 invents a second axis: any two members differ by a multiple of x alone, so the radical axis is x = 0 for every pair — ONE axis, the coaxal bond. Option 3 is the c = +16 register transplanted: THAT family pinches at λ = ±4 to the real points (±4, 0); the c = −16 cousin never does. Option 4 overstates the honesty: the members are perfectly REAL circles of radius at least 4 — it is only the limiting POINTS that fail to exist as real points.',
        },
        {
          q: 'The point-circle members of the C, C₂ system (C at (2, −1), r = 5; C₂ at (6, 7), r = 3) satisfy the quadratic',
          options: ['λ² − 96λ + 2000 = 0', '80λ² − 96λ + 25 = 0 with complex roots only', 'λ² − λ − 6 = 0', '80λ² − 96λ + 25 = 0, with λ = (12 ± √19)/20', '9λ² − 46λ + 25 = 0'],
          answer: 3,
          explain: 'The pencil member C + λ(C₂ − C) = 0 reads g = −2 − 4λ, f = 1 − 8λ, c = −20 + 96λ (the quadratic head stays 1), and the point-circle demand g² + f² = c expands to 5 + 80λ² = −20 + 96λ, i.e. 80λ² − 96λ + 25 = 0 — discriminant 9216 − 8000 = 1216 = 64 · 19 > 0, so λ = (12 ± √19)/20 ≈ 0.8179 / 0.3821: two REAL roots, two real limiting points ≈ (5.2718, 5.5436) and (3.5282, 2.0564) — witness W5 pinned. Option 1 drops the coefficients: the 80 and 25 come from expanding (2 + 4λ)² + (1 − 8λ)² and the constant −20 + 96λ — no such monic giant appears. Option 2 concedes the quadratic but denies the roots: the discriminant is POSITIVE, the roots are real — this is the real-limiting-point case. Option 4\u2019s neighbour λ² − λ − 6 = 0 has roots 2 and −3, which fail 80λ² − 96λ + 25 = 0 outright (80·4 − 192 + 25 = 153 ≠ 0). Option 5 is the S + λS₂ parametrisation\u2019s quadratic — a different bookkeeping of the SAME pencil whose roots parametrise the same two points differently; within THIS lesson\u2019s pinned family the census quadratic is 80λ² − 96λ + 25 = 0, and quoting the other parametrisation\u2019s λ values against (2 + 4λ, −1 + 8λ) misplaces the limiting points by whole units.',
        },
        {
          q: 'The smallest circle cutting both C (centre (2, −1), r = 5) and C₇ (centre (3, 1), r = 1) orthogonally has its centre at',
          options: ['(2, −1) — the workhorse centre itself', '(3, 1) — C₇\u2019s centre', '(4.5, 4) — the internal homothety centre', '(49/10, 24/5) = (4.9, 4.8) — the foot of the perpendicular from (2, −1) onto x + 2y = 14.5', '(4.4, 3.8) — the foot onto x + 2y = 12'],
          answer: 3,
          explain: 'The seeker\u2019s centre must carry EQUAL power to C and C₇ — the radical axis 2x + 4y − 29 = 0, i.e. x + 2y = 14.5 (pinned E3) — and on that line the power ρ² = (h − 2)² + (k + 1)² − 25 is a parabola minimised at the perpendicular FOOT from (2, −1): signed distance (2 − 2 − 14.5)/√5 = −14.5/√5, foot = (2, −1) + (14.5/5)(1, 2) = (4.9, 4.8), with ρ² = 341/20 ≈ 17.05. Option 1 plants the centre on C\u2019s own centre: the power there is −25, and an orthogonal circle needs ρ² = power ≥ 0 with equality only at a point circle — the geometry forbids it. Option 2 repeats the error at C₇. Option 3 is lesson 4.4\u2019s internal homothety centre of the C, C₂ pair — a construction that belongs to common tangents, not to this radical axis. Option 5 slides to the WRONG axis: x + 2y = 12 is the C, C₂ radical axis from lesson 4.4, whose foot (4.4, 3.8) minimises the power against C₂ — here the pair is C and C₇, the axis is x + 2y = 14.5, and the foot moves accordingly.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE EXERCISES — the ladder L1 to L5                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — eleven questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Certify by the distance law that the pair x² + y² − 9 = 0 and x² + y² − 10x − 16 = 0 is orthogonal, and find the crossings.',
              solution: [
                'Read the censuses: circle one has centre (0, 0), r = 3; circle two has centre (5, 0) and r² = 25 + 16 = 41, r = √41 ≈ 6.4031.',
                'Centre distance: d = 5. The demand: d² = r₁² + r₂² — here 25 = 9 + 16 = 25 ✓ — ORTHOGONAL, by the raw law (4.42).',
                'Crossings: the points on both circles. Subtract the equations: 10x + 7 = 0 gives x = −0.7? — the honest subtraction: (x² + y² − 9) − (x² + y² − 10x − 16) = 10x + 7 = 0, so x = −7/10.',
                'On circle one: y² = 9 − 49/100 = 851/100, y = ±√851/10 ≈ ±2.9172.',
                'Check on circle two: 49/100 + 851/100 − 10(−7/10) − 16 = 9 + 7 − 16 = 0 ✓ — the crossings (−0.7, ±2.9172) stand on both, and the tangent-perpendicularity there is guaranteed by the distance law.',
              ],
              answer: 'Orthogonal: d² = 25 = 9 + 16 exactly; the crossings are (−0.7, ≈±2.9172), certified on both circles.',
            },
            {
              q: 'Verify that x² + y² − 5x = 0 belongs to the orthogonal family through the origin to the (5, 5) circle, and name its two pinned points.',
              solution: [
                'The family conditions (4.43): c = 0 and g + f = −2.5.',
                'The candidate x² + y² − 5x = 0 reads (g, f, c) = (−2.5, 0, 0): c = 0 ✓ and g + f = −2.5 + 0 = −2.5 ✓ — a member.',
                'Its centre is (2.5, 0) and radius ρ = 2.5.',
                'Orthogonality by distance: d² from (2.5, 0) to (5, 5) is 6.25 + 25 = 31.25, and ρ² + r²base = 6.25 + 25 = 31.25 ✓.',
                'The two pinned points: the origin (0, 0) — the family point — and (5, 0): 25 − 25 = 0 ✓, the base circle\u2019s own x-axis crossing.',
              ],
              answer: 'Member certified: (g, f, c) = (−2.5, 0, 0) meets c = 0 and g + f = −2.5; the circle passes (0, 0) and (5, 0) with the distance census 31.25 = 6.25 + 25 exact.',
            },
            {
              q: 'For the canonical family x² + y² + 2λx + 9 = 0, read off the member at λ = −5: its centre, its radius, and its distance from the limiting point (3, 0).',
              solution: [
                'The member at λ = −5: x² + y² − 10x + 9 = 0.',
                'Centre: (5, 0) (from g = −5); radius: r = √(25 − 9) = 4.',
                'The limiting point (3, 0) is the zero-radius member at λ = −3 — the waist of the +9 family.',
                'Distance from (5, 0) to (3, 0): 2 — the member\u2019s centre sits exactly 2 units outside its own family\u2019s ghost.',
                'Sanity: the member\u2019s circle spans x from 1 to 9, so (3, 0) lies strictly INSIDE it — as every limiting point lies inside every real member of its system.',
              ],
              answer: 'Centre (5, 0), radius 4; the limiting point (3, 0) sits 2 units away, inside the member.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The c = +16 canonical family: write the member at λ = −6, certify it is real, and state the family\u2019s limiting points.',
              solution: [
                'The member at λ = −6: x² + y² − 12x + 16 = 0.',
                'Centre (6, 0); radius r = √(36 − 16) = √20 ≈ 4.4721 — REAL, since |λ| = 6 > 4 clears the waist.',
                'The waist: r vanishes at λ = ±4, so the limiting points are (±4, 0) — the zero-radius members (x ∓ 4)² = 0.',
                'Family check: the member at λ = −5 reads centre (5, 0), r = 3 — between the ghost (4, 0) and the λ = −6 member.',
                'The type: real limiting points, members intersecting pairwise — the hyperbolic type of the E1 register.',
              ],
              answer: 'Member x² + y² − 12x + 16 = 0, centre (6, 0), r = √20 ≈ 4.4721; the family\u2019s limiting points are (±4, 0), the real (hyperbolic) type.',
            },
            {
              q: 'Show that x² + y² − 6x − 6y + 5 = 0 is NOT a member of the C, C₂ system, by comparing radical-axis directions.',
              solution: [
                'The C, C₂ system\u2019s bond: every member\u2019s radical axis with C is the SAME line x + 2y − 12 = 0 (lesson 4.4, W1) — its normal direction is (1, 2).',
                'The candidate\u2019s radical axis with C: (−4x + 2y − 20) − (−6x − 6y + 5) = 2x + 8y − 25 = 0 — normal direction (1, 4).',
                'The directions differ: (1, 4) is NOT parallel to (1, 2) — 1·2 − 4·1 = −2 ≠ 0.',
                'A member of the pencil would share the system\u2019s radical axis with C (that is what belonging to a coaxal system MEANS); the candidate does not.',
                'Honest negative (pinned E4): the candidate is a fine circle — centre (3, 3), r² = 9 + 9 − 5 = 13 — but it lives outside the C, C₂ system.',
              ],
              answer: 'Not a member: its radical axis with C is 2x + 8y − 25 = 0 with normal (1, 4), not the system\u2019s (1, 2) direction — coaxality fails (pinned E4).',
            },
            {
              q: 'Form the family S₁ + λS₂ on the pair C and C₆ at λ = 1, and verify the member passes both crossings of the pair.',
              solution: [
                'The pair: C = x² + y² − 4x + 2y − 20 and C₆ = x² + y² − 10x − 4y + 13 (centre (5, 2), r = 4) — intersecting (lesson 4.4, W5).',
                'At λ = 1: S₁ + S₂ = 2x² + 2y² − 14x − 2y − 7 = 0 (pinned E5).',
                'The crossings of C and C₆ sit at x = (17 ± √119)/4 ≈ 6.978 and 1.522 on the radical axis 2x + 2y − 11 = 0.',
                'Every member of the pencil S₁ + λS₂ vanishes at both crossings: at a crossing point S₁ = S₂ = 0, so S₁ + λS₂ = 0 for EVERY λ.',
                'Spot-check the member\u2019s form: its quadratic head is 2, not 1 — the pencil\u2019s honest scale; normalising changes nothing about the two shared points.',
              ],
              answer: 'The λ = 1 member is 2x² + 2y² − 14x − 2y − 7 = 0, passing both crossings x = (17 ± √119)/4 by the pencil identity S₁ = S₂ = 0 there.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Find the circle through (1, 2) and (3, 4) that cuts the unit circle orthogonally, and certify the result.',
              figures: [
                {
                  svg: cg405QF1(
                    'Solution diagram: the circle x² + y² − 14x + 4y + 1 = 0 (centre (7, −2), r² = 52) through the pinned points (1, 2) and (3, 4), orthogonal to the unit circle',
                    'A coordinate frame with the green unit circle at the origin and the big red circle x² + y² − 14x + 4y + 1 = 0 centred (7, −2) with radius √52 ≈ 7.2111, passing through the ringed points (1, 2) and (3, 4). The base panel records the three conditions c = +1, 2g + 4f = −6 and 6g + 8f = −26.',
                  ),
                  caption: 'The QF1 construction drawn whole: three linear conditions — c = +1 from orthogonality to the unit circle (0 = −1 + c), and one through-point equation each — solve to g = −7, f = 2; the circle of radius √52 ≈ 7.2111 crosses the unit circle at right angles (d² = 53 = 1 + 52) and carries both pinned points.',
                },
              ],
              solution: [
                'Write the seeker x² + y² + 2gx + 2fy + c = 0. Orthogonal to the unit circle x² + y² − 1 = 0 (g₁ = f₁ = 0, c₁ = −1): the census 2g₁g₂ + 2f₁f₂ = c₁ + c₂ reads 0 = −1 + c, so c = +1 — the constant the raw law confirms: d² = g² + f² must equal 1 + (g² + f² − c), forcing c = 1.',
                'Through (1, 2): 1 + 4 + 2g + 4f + 1 = 0, i.e. 2g + 4f = −6.',
                'Through (3, 4): 9 + 16 + 6g + 8f + 1 = 0, i.e. 6g + 8f = −26.',
                'Solve: divide the first by 2 (g + 2f = −3) and subtract twice it from the second: (3g + 4f) − (2g + 4f) = −13 + 6, so g = −7; then 2f = −3 + 7 = 4, f = 2 — the CORRECTED E2 (the master plan’s c = −1 draft failed the raw law, 73 ≠ 75, and was repaired this run, the RUN 156 E1 precedent).',
                'The circle: x² + y² − 14x + 4y + 1 = 0, centre (7, −2), r² = 49 + 4 − 1 = 52. Certify: through (1, 2): 1 + 4 − 14 + 8 + 1 = 0 ✓; through (3, 4): 9 + 16 − 42 + 16 + 1 = 0 ✓; orthogonal to the unit circle: d² from (0, 0) to (7, −2) is 53, and r₁² + r₂² = 1 + 52 = 53 ✓ — the raw law closes.',
              ],
              answer: 'The circle is x² + y² − 14x + 4y + 1 = 0 (centre (7, −2), r² = 52): orthogonality by the raw law d² = 53 = 1 + 52, and both pinned points verified — the CORRECTED E2 (the plan’s c = −1 draft failed the raw law and was repaired this run).',
            },
            {
              q: 'How many circles pass through (0, 0) and cut the (5, 5) circle orthogonally? Write the general member and instantiate two more beyond the three drawn in the lesson.',
              solution: [
                'The conditions (4.43): c = 0 (through the origin) and g + f = −2.5 (orthogonality, derived from the raw law).',
                'Two linear conditions on three unknowns (g, f, c): ONE free parameter — infinitely many members.',
                'General member: x² + y² + 2gx + 2fy = 0 with g + f = −2.5; take f free: x² + y² + 2(−2.5 − f)x + 2fy = 0.',
                'Two more instances: f = 1 gives g = −3.5: x² + y² − 7x + 2y = 0 (centre (3.5, −1), r² = 12.25 + 1 = 13.25); f = −5 gives g = 2.5: x² + y² + 5x − 10y = 0 (centre (−2.5, 5), r² = 6.25 + 25 = 31.25).',
                'Both census-check: c = 0 ✓ and g + f = −2.5 ✓ — the family\u2019s one-parameter freedom exhibited twice more.',
              ],
              answer: 'Infinitely many — a one-parameter family; the general member is x² + y² + 2(−2.5 − f)x + 2fy = 0, with instances x² + y² − 7x + 2y = 0 and x² + y² + 5x − 10y = 0 beyond the lesson\u2019s three.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find the smallest circle cutting C (centre (2, −1), r = 5) and C₇ (centre (3, 1), r = 1) orthogonally, and certify both orthogonality censuses.',
              figures: [
                {
                  svg: cg405QF2(
                    'Solution diagram: the optimisation story — the power along the radical axis x + 2y = 14.5 shrinks to its minimum at the perpendicular foot (4.9, 4.8), where the smallest orthogonal circle of ρ² = 341/20 lives',
                    'A coordinate frame with the green workhorse C centred (2,−1) radius 5 and the amber C₇ centred (3,1) radius 1; the orange radical axis x + 2y = 14.5; the dashed perpendicular from (2,−1) to the ringed foot (4.9, 4.8); the red minimal circle of radius √(341/20) ≈ 4.1294 cutting both hosts.',
                  ),
                  caption: 'The QF2 optimisation drawn whole: the centre is forced onto the radical axis, the power is a parabola along it, and its vertex — the perpendicular foot (4.9, 4.8) — hosts the smallest orthogonal circle, ρ² = 341/20 ≈ 17.05.',
                },
              ],
              solution: [
                'The centre must sit where the powers to C and C₇ agree: the radical axis 2x + 4y − 29 = 0, i.e. h + 2k = 14.5 (pinned E3).',
                'On the axis, the power ρ² = (h − 2)² + (k + 1)² − 25 with k = (14.5 − h)/2: expand — ρ² = (h − 2)² + ((16.5 − h)/2)² − 25, a parabola in h with leading coefficient 1 + 1/4 = 5/4.',
                'Vertex: dρ²/dh = 2(h − 2) + 2((16.5 − h)/2)(−1/2)·... the clean vertex read: the minimum sits at the perpendicular FOOT from (2, −1) onto the axis — (2, −1) + (14.5/5)(1, 2) = (4.9, 4.8).',
                'Minimal radius: ρ² = (4.9 − 2)² + (4.8 + 1)² − 25 = 8.41 + 33.64 − 25 = 17.05 = 341/20, ρ ≈ 4.1294.',
                'Certify against C₇: d² from (4.9, 4.8) to (3, 1) is 3.61 + 14.44 = 18.05, and r₇² + ρ² = 1 + 17.05 = 18.05 ✓ — both censuses close; against C the census ran in step 4.',
              ],
              answer: 'The minimiser is centred (49/10, 24/5) = (4.9, 4.8) — the perpendicular foot — with ρ² = 341/20 ≈ 17.05, ρ ≈ 4.1294; orthogonal to C (ρ² = power) and to C₇ (18.05 = 1 + 17.05).',
            },
            {
              q: 'On the member x² + y² + 10x + 16 = 0 of the canonical c = +16 family, compute the inverse of (4, 0) and connect it to the family\u2019s limiting points.',
              solution: [
                'The member: centre (−5, 0), r² = 25 − 16 = 9, r = 3 (the λ = 5 member, since the centre is (−λ, 0)).',
                'The point (4, 0) sits at OP = 9 from the centre — outside the circle (9 > 3).',
                'Inversion: the image lies on the same ray at OP′ = r²/OP = 9/9 = 1 from the centre — the point (−5 + 1, 0) = (−4, 0) (pinned E6).',
                'The product law: OP · OP′ = 9 · 1 = 9 = r² — the defining constant of the inversion, equation (4.50).',
                'The connection: (4, 0) and (−4, 0) are EXACTLY the c = +16 family\u2019s two limiting points — inversion through any real member swaps the ghosts; the family\u2019s hidden symmetry made visible on one circle.',
              ],
              answer: 'The inverse of (4, 0) in x² + y² + 10x + 16 = 0 is (−4, 0), with OP · OP′ = 9 = r² — the two limiting points of the c = +16 family paired by inversion (pinned E6).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Compute the C, C₂ system\u2019s limiting points in full: the point-circle quadratic, both parameter roots, and both ghost coordinates.',
              figures: [
                {
                  svg: cg405QF3(
                    'Solution diagram: the C, C₂ system with radical axis x + 2y − 12 = 0 and its two real limiting points ≈ (5.2718, 5.5436) and (3.5282, 2.0564) drawn at their true positions',
                    'A coordinate frame with the green workhorse C centred (2,−1) radius 5 and the amber C₂ centred (6,7) radius 3; the orange radical axis x + 2y − 12 = 0; the two red-ringed limiting points at their computed coordinates between the circles. The base panel records the quadratic 80λ² − 96λ + 25 = 0 and the roots λ = (12 ± √19)/20.',
                  ),
                  caption: 'The QF3 computation drawn whole: the pencil\u2019s point-circle condition 80λ² − 96λ + 25 = 0 has two real roots, and the member centres at those parameters are the system\u2019s ghosts — drawn true to (5.2718, 5.5436) and (3.5282, 2.0564).',
                },
              ],
              solution: [
                'The pencil member: C + λ(C₂ − C) = 0 with the pinned censuses — g = −2 − 4λ, f = 1 − 8λ, c = −20 + 96λ, the quadratic head exactly 1.',
                'Point-circle demand: g² + f² = c. Expand: (2 + 4λ)² + (1 − 8λ)² = 5 + 80λ² against −20 + 96λ — the condition is 80λ² − 96λ + 25 = 0.',
                'Discriminant: 96² − 4·80·25 = 9216 − 8000 = 1216 = 64·19; roots λ = (96 ± 8√19)/160 = (12 ± √19)/20 ≈ 0.8179 / 0.3821 — both REAL.',
                'The ghosts are the member centres (−g, −f) = (2 + 4λ, −1 + 8λ): at λ = (12 + √19)/20 — ((22 + √19)/5, (19 + 2√19)/5) ≈ (5.2718, 5.5436); at λ = (12 − √19)/20 — ((22 − √19)/5, (19 − 2√19)/5) ≈ (3.5282, 2.0564).',
                'Sanity: both ghosts sit between the circles on the smaller one\u2019s side of the radical axis — the honest geometry of a real-limiting-point system, and the exact fractions keep every decimal honest.',
              ],
              answer: '80λ² − 96λ + 25 = 0 → λ = (12 ± √19)/20 ≈ 0.8179 / 0.3821; the limiting points are ((22 ± √19)/5, (19 ± 2√19)/5) ≈ (5.2718, 5.5436) and (3.5282, 2.0564) (pinned W5).',
            },
          ],
        },
      ],
    },
  ],
}


export const chapter4: Chapter = {
  number: 4,
  slug: 'the-circle',
  title: 'The Circle',
  summary:
    'Geometry’s most symmetric figure, now computed: centre-radius and general forms, circles touching the axes, three-point circles, the parametric form, position of a point, line–circle intersections, the tangent and normal in all their forms, the pair of tangents, chord of contact, director circle, and the two-circle theory — radical axis, radical centre, and every contact case priced. Geometry’s chapter-6 theorems cross-referenced wherever the algebra leans on them. The secant of a circle — the chord’s limiting shadow — named so tangent theory never floats free of its parent.',
  status: 'complete',
  lessons: [lessonCg401, lessonCg402, lessonCg403, lessonCg404, lessonCg405],
}
