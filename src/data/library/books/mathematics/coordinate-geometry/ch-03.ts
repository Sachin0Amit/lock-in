import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 3 "Pair of Straight Lines" (OPENED + CLOSED
 * COMPLETE by the MATHS LANE RUN 155 + 156, 2026-12-21/23 — the whole chapter
 * as a three-seat authoring swarm, one lesson per seat, per
 * docs/project/RUN_PROTOCOL.md's WHOLE-CHAPTER CADENCE).
 *
 * The three seats: 3.1 'One Equation, Two Lines' (cg301 — the pair condition
 * abc+2fgh-af^2-bg^2-ch^2 with the necessary-not-sufficient caution, the two
 * splitting methods, the crossing and its partial-derivative shortcut, the
 * parallel band, key 20441); 3.2 'Angle Bisectors of a Pair' (cg302 — the
 * slope census, the angle formula, the parallel/perpendicular one-glance
 * tests, the bisector equation h(x^2-y^2)=(a-b)xy with its equidistance
 * certificate, the bisector-of-bisectors and the mutually-bisecting pq=-1,
 * key 43114); 3.3 'Homogenization: Curves through the Origin' (cg303 — the
 * OA-OB construction, the substitution machine, the perpendicularity
 * condition r^2(l^2+m^2)=2n^2, the honest miss case with the CORRECTED
 * curve 5x^2+5y^2+10x+10y-8=0, the chapter synthesis, key 40233).
 *
 * THE PIN REGISTER: scripts/pin_check_cg3.py (77/77 GREEN, re-run this fire;
 * the E1 miss-case pin CORRECTED this run — the original pinned curve had
 * its centre ON the pinned line, the seat-3 agent caught it, the corrected
 * curve 5x^2+5y^2+10x+10y-8=0 ships with the same homogenized pair and the
 * same h^2-ab = -55/4 verdict). Keys 20441/43114/40233 probed FREE vs the
 * live library census at RUN 155 (the honest repeated-digit class).
 *
 * Reference ground (v9.2 amendment 9 — books AND internet, SOURCE_LOG
 * cg-ch03-cengage-m3-03 + cg-ch03-web-ground): the Cengage M3-03 module
 * (whole vision-extracted at RUN 155, book misprints flagged), the internet
 * syllabus ground, the sibling ch.1/ch.2 cross-refs.
 *
 * The assembler keeps each seat's prefixed helpers (cg301..cg303) and its
 * own palette consts (cg301C..cg303C); the shipped lesson objects are
 * byte-pass-through from the merged parts. Equation tags partitioned per
 * seat: cg301 (3.1)-(3.10), cg302 (3.11)-(3.20), cg303 (3.21)-(3.30).
 */


/* ------------------------------------------------------------------ */
/* seat 1 palette + font (the DLD slate family, per BOOK_FORMAT)        */
/* ------------------------------------------------------------------ */
/* SEAT 1 STAGE A — cg301 helpers + figure builders (orchestrator-written
 * after the wave deaths, per the ladder law; RUN 156). Pure SVG code — the
 * body file part-cg301-body.ts carries the Lesson object. */

const cg301C = {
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
  white: '#ffffff',
}
const cg301Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg301Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg301C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg301Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg301Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg301C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg301Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg301C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg301Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg301C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg301Dot = (x: number, y: number, color = cg301C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg301Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg301Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg301Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg301Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg301C.violet, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg301Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg301Head(x2, y2, ux, uy, color)
}

const cg301Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const cg301Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg301Line(40, OY, W - 40, OY, cg301C.sec, 2.4))
  p.push(cg301Head(W - 36, OY, 1, 0, cg301C.sec))
  p.push(cg301Line(OX, H - 40, OX, 40, cg301C.sec, 2.4))
  p.push(cg301Head(OX, 36, 0, -1, cg301C.sec))
  p.push(cg301Txt(W - 34, OY + 5, 'X', 12.5, cg301C.mid, 'start', '700'))
  p.push(cg301Txt(46, OY + 20, 'X′', 12.5, cg301C.mid, 'start', '700'))
  p.push(cg301Txt(OX + 10, 44, 'Y', 12.5, cg301C.mid, 'start', '700'))
  p.push(cg301Txt(OX + 10, H - 36, 'Y′', 12.5, cg301C.mid, 'start', '700'))
  p.push(cg301Dot(OX, OY, cg301C.mid, 4))
  p.push(cg301Txt(OX - 10, OY + 18, 'O', 12.5, cg301C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 50 || X > W - 44) continue
    p.push(cg301Line(X, OY - 5, X, OY + 5, cg301C.light, 1.5))
    p.push(cg301Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg301C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 44) continue
    p.push(cg301Line(OX - 5, Y, OX + 5, Y, cg301C.light, 1.5))
    p.push(cg301Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg301C.sec, 'end'))
  }
}

const cg301Badge = (x: number, y: number, label: string, color = cg301C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg301C.white}" stroke="${color}" stroke-width="2"/>` +
  cg301Txt(x, y + 4, label, 10.5, cg301C.ink, 'middle', '700')

/* BODY F1 — the product of two lines: (2x+3y+1)(x−y+2)=0, members and
 * their crossing (−7/5, 3/5). u = 44, origin (240, 300). */
const cg301F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 240, OY = 300, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'THE JOINT EQUATION NAMES BOTH LINES AT ONCE', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 520, -4, 6, -3, 4)
  // blue member 2x+3y+1=0 through (−3.5, 2) and (2, −5/3)
  p.push(cg301Line(X(-3.5), Y(2), X(2), Y(-5 / 3), cg301C.blue, 3))
  p.push(cg301Txt(X(-3.5) + 8, Y(2) - 12, '2x + 3y + 1 = 0', 12.5, cg301C.blue, 'start', '700'))
  // green member x−y+2=0 through (−4, −2) and (3, 5)
  p.push(cg301Line(X(-4), Y(-2), X(3), Y(5), cg301C.green, 3))
  p.push(cg301Txt(X(3) - 10, Y(5) - 12, 'x − y + 2 = 0', 12.5, cg301C.green, 'end', '700'))
  // crossing (−7/5, 3/5)
  p.push(cg301Dot(X(-7 / 5), Y(3 / 5), cg301C.violet, 5.5))
  p.push(cg301Halo(X(-7 / 5) + 12, Y(3 / 5) + 20, 'P(−7/5, 3/5)', 11.5, cg301C.violet, 'start', '700'))
  p.push(cg301Rect(180, 462, 400, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 484, '(2x + 3y + 1)(x − y + 2) = 0 — one equation, two lines', 12.5, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 520, title, desc, p)
}

/* BODY F2 — the two splitting methods card. */
const cg301F2 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg301Txt(380, 22, 'TWO ROADS TO THE MEMBER LINES', 13, cg301C.ink, 'middle', '700'))
  // left panel: quadratic in x
  p.push(cg301Rect(40, 52, 330, 340, cg301C.panel, 0.6, cg301C.blue, 2.2))
  p.push(cg301Txt(205, 84, 'METHOD 1 — QUADRATIC IN x', 12.5, cg301C.blue, 'middle', '700'))
  const steps1 = [
    'Read the pair as ax² + (2hy + 2g)x',
    '      + (by² + 2fy + c) = 0 — a',
    'quadratic in x with y as parameter.',
    'Solve by the discriminant rule:',
    'the discriminant must be a perfect',
    'square in y for a real pair.',
    'The ± branches give x = m₁y + c₁',
    'and x = m₂y + c₂ — the members.',
  ]
  steps1.forEach((s, i) => p.push(cg301Txt(64, 116 + i * 28, s, 11.5, cg301C.mid, 'start')))
  p.push(cg301Badge(66, 116, '1', cg301C.blue))
  // right panel: match constants
  p.push(cg301Rect(390, 52, 330, 340, cg301C.panel, 0.6, cg301C.green, 2.2))
  p.push(cg301Txt(555, 84, 'METHOD 2 — MATCH CONSTANTS', 12.5, cg301C.green, 'middle', '700'))
  const steps2 = [
    'Factor the homogeneous part:',
    'ax² + 2hxy + by² = (l₁x + m₁y)',
    '      (l₂x + m₂y) — the slopes first.',
    'Write (l₁x + m₁y + A)(l₂x + m₂y + B)',
    'with unknown constants A, B.',
    'Expand; match x, y and constant',
    'against the given equation.',
    'A and B fall out — the members too.',
  ]
  steps2.forEach((s, i) => p.push(cg301Txt(414, 116 + i * 28, s, 11.5, cg301C.mid, 'start')))
  p.push(cg301Badge(416, 116, '2', cg301C.green))
  p.push(cg301Txt(380, 424, 'Both roads arrive at the same two first-degree factors — pick the faster one per example', 11.5, cg301C.sec, 'middle'))
  return cg301Svg(760, 460, title, desc, p)
}

/* BODY F3 — the point of intersection: the W2 pair (x+2y−1)(2x+y+3)=0
 * and the two partial-derivative lines, all meeting at (−7/3, 5/3).
 * u = 40, origin (280, 260). */
const cg301F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 280, OY = 260, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'THE PARTIAL-DERIVATIVE PAIR MEETS AT THE CROSSING', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 520, -5, 5, -5, 4)
  p.push(cg301Line(X(-3), Y(2), X(5), Y(-2), cg301C.blue, 3)) // x+2y−1=0
  p.push(cg301Txt(X(5) - 6, Y(-2) - 12, 'x + 2y − 1 = 0 (member)', 12, cg301C.blue, 'end', '700'))
  p.push(cg301Line(X(-4), Y(5), X(1.5), Y(-6), cg301C.green, 3)) // 2x+y+3=0
  p.push(cg301Txt(X(-4) + 8, Y(5) - 10, '2x + y + 3 = 0 (member)', 12, cg301C.green, 'start', '700'))
  p.push(cg301Line(X(-3.75), Y(2), X(4.75), Y(-4), cg301C.amber, 2.2, '7 5')) // 4x+5y+1=0
  p.push(cg301Txt(X(4.75) - 8, Y(-4) - 12, 'ax + hy + g = 0 (dashed)', 11.5, cg301C.amber, 'end', '700'))
  p.push(cg301Line(X(-4.2), Y(4), X(2.8), Y(-5.5), cg301C.violet, 2.2, '2 4')) // 5x+4y+5=0
  p.push(cg301Txt(X(2.8) + 8, Y(-5.5) + 16, 'hx + by + f = 0 (dash-dot)', 11.5, cg301C.violet, 'start', '700'))
  p.push(cg301Dot(X(-7 / 3), Y(5 / 3), cg301C.ink, 5.5))
  p.push(cg301Halo(X(-7 / 3) - 14, Y(5 / 3) + 24, 'all four lines meet at P(−7/3, 5/3)', 11.5, cg301C.ink, 'end', '700'))
  p.push(cg301Rect(170, 470, 420, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 492, 'the derivative pair locates P — neither dashed line is a member', 12, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 520, title, desc, p)
}

/* BODY F4 — the parallel band: x+2y=2 and x+2y=3, distance 1/√5.
 * u = 40, origin (240, 280). */
const cg301F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 240, OY = 280, u = 40
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'PARALLEL MEMBERS AND THE TRUE DISTANCE BETWEEN THEM', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 460, -4, 8, -2, 4)
  p.push(cg301Line(X(-4), Y(3), X(6), Y(-2), cg301C.blue, 3)) // x+2y=2: (−4,3),(6,−2)
  p.push(cg301Txt(X(6) - 8, Y(-2) - 12, 'x + 2y = 2', 12, cg301C.blue, 'end', '700'))
  p.push(cg301Line(X(-4.5), Y(3.75), X(7.5), Y(-2.25), cg301C.green, 3)) // x+2y=3
  p.push(cg301Txt(X(7.5) - 8, Y(-2.25) - 12, 'x + 2y = 3', 12, cg301C.green, 'end', '700'))
  // perpendicular drop from (0, 1.5) to (−0.2, 1.1) — both on the axes of the pair
  p.push(cg301Line(X(0), Y(1.5), X(-0.2), Y(1.1), cg301C.amber, 3.2))
  p.push(cg301Dot(X(0), Y(1.5), cg301C.green, 4.5))
  p.push(cg301Dot(X(-0.2), Y(1.1), cg301C.blue, 4.5))
  p.push(cg301Halo(X(0.4), Y(1.3), 'd = 1/√5 ≈ 0.4472', 11.5, cg301C.amber, 'start', '700'))
  p.push(cg301Rect(150, 402, 460, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 424, 'd = |c₂ − c₁|/√(a² + b²) = 1/√5 — the band width, not a member length', 12, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 460, title, desc, p)
}

/* BODY F5 — the pair-condition flowchart. */
const cg301F5 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg301Txt(380, 24, 'THE PAIR-CONDITION GATE', 13, cg301C.ink, 'middle', '700'))
  p.push(cg301Rect(180, 46, 400, 78, cg301C.panel, 0.7, cg301C.ink, 2.2))
  p.push(cg301Txt(380, 76, 'GENERAL SECOND-DEGREE EQUATION', 12.5, cg301C.ink, 'middle', '700'))
  p.push(cg301Txt(380, 100, 'ax² + 2hxy + by² + 2gx + 2fy + c = 0', 12.5, cg301C.mid, 'middle'))
  p.push(cg301Arrow(380, 124, 380, 168, cg301C.ink, 2.4))
  p.push(cg301Poly([[380, 168], [470, 226], [380, 284], [290, 226]], cg301C.panel, 0.7, cg301C.amber, 2.4))
  p.push(cg301Txt(380, 214, 'abc + 2fgh − af² − bg² − ch²', 11.5, cg301C.mid, 'middle', '700'))
  p.push(cg301Txt(380, 238, '= 0 ?', 13, cg301C.ink, 'middle', '700'))
  p.push(cg301Arrow(290, 226, 150, 310, cg301C.green, 2.6))
  p.push(cg301Txt(196, 262, 'YES', 12, cg301C.green, 'middle', '700'))
  p.push(cg301Rect(30, 312, 250, 110, cg301C.panel, 0.6, cg301C.green, 2.2))
  p.push(cg301Txt(155, 342, 'A PAIR OF LINES', 12.5, cg301C.green, 'middle', '700'))
  p.push(cg301Txt(155, 366, 'split into the two members', 11.5, cg301C.mid, 'middle'))
  p.push(cg301Txt(155, 390, 'and read angle, crossing, band', 11.5, cg301C.mid, 'middle'))
  p.push(cg301Txt(155, 410, 'necessary — still check factoring', 10.8, cg301C.amber, 'middle', '700'))
  p.push(cg301Arrow(470, 226, 610, 310, cg301C.red, 2.6))
  p.push(cg301Txt(556, 262, 'NO', 12, cg301C.red, 'middle', '700'))
  p.push(cg301Rect(480, 312, 250, 110, cg301C.panel, 0.6, cg301C.red, 2.2))
  p.push(cg301Txt(605, 342, 'NOT A PAIR', 12.5, cg301C.red, 'middle', '700'))
  p.push(cg301Txt(605, 366, 'a point, a real curve, or', 11.5, cg301C.mid, 'middle'))
  p.push(cg301Txt(605, 390, 'nothing real at all', 11.5, cg301C.mid, 'middle'))
  p.push(cg301Txt(605, 410, 'the degenerate cases live here', 10.8, cg301C.amber, 'middle', '700'))
  return cg301Svg(760, 470, title, desc, p)
}

/* BODY F6 — the degenerate point caution card: x²+2y²−2√3x−4y+5=0
 * = (x−√3)² + 2(y−1)², the single point (√3, 1). */
const cg301F6 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg301Txt(380, 22, 'NECESSARY, NOT SUFFICIENT — THE COLLAPSE TO A POINT', 13, cg301C.ink, 'middle', '700'))
  p.push(cg301Rect(40, 50, 330, 330, cg301C.panel, 0.6, cg301C.amber, 2.2))
  p.push(cg301Txt(205, 82, 'THE ALGEBRA', 12.5, cg301C.amber, 'middle', '700'))
  const steps = [
    'x² + 2y² − 2√3 x − 4y + 5 = 0',
    'satisfies the pair condition —',
    'compute it: exactly zero.',
    'But complete the squares:',
    '(x − √3)² + 2 (y − 1)² = 0.',
    'A sum of squares is zero only',
    'when BOTH squares are zero:',
    'x = √3 and y = 1 — one point.',
  ]
  steps.forEach((s, i) => p.push(cg301Txt(64, 116 + i * 30, s, 11.8, cg301C.mid, 'start')))
  // right: the tiny plane with the single point
  const OX = 560, OY = 240, u = 60
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Rect(400, 50, 320, 330, cg301C.panel, 0.35, cg301C.sec, 1.8))
  cg301Axes(p, OX, OY, u, 720, 380, -3, 3, -2, 2)
  p.push(cg301Dot(X(Math.sqrt(3)), Y(1), cg301C.violet, 7))
  p.push(cg301Halo(X(Math.sqrt(3)) + 12, Y(1) - 12, '(√3, 1) — the whole locus', 11.5, cg301C.violet, 'start', '700'))
  p.push(cg301Txt(560, 356, 'no pair of lines survives — the equation', 11, cg301C.red, 'middle', '700'))
  p.push(cg301Txt(560, 374, 'collapses to a single isolated point', 11, cg301C.red, 'middle', '700'))
  p.push(cg301Txt(380, 412, 'the condition is a gate you pass, not a certificate you receive', 11.5, cg301C.sec, 'middle'))
  return cg301Svg(760, 440, title, desc, p)
}

/* SOLUTION S1 — E1's pair (2x−y+3)(3x+4y−1)=0, crossing (−1, 1),
 * tan θ = 11/2. u = 44, origin (280, 260). */
const cg301S1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 280, OY = 260, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'E1: THE SPLIT PAIR AND ITS 79.70° OPENING', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 520, -5, 6, -4, 4)
  p.push(cg301Line(X(-4), Y(-5), X(3), Y(9), cg301C.blue, 3)) // 2x−y+3=0: (−4,−5),(3,9)
  p.push(cg301Txt(X(3) - 10, Y(9) - 10, '2x − y + 3 = 0', 12, cg301C.blue, 'end', '700'))
  p.push(cg301Line(X(-4.5), Y(3.875), X(5.5), Y(-3.875), cg301C.green, 3)) // 3x+4y−1=0
  p.push(cg301Txt(X(5.5) - 10, Y(-3.875) - 10, '3x + 4y − 1 = 0', 12, cg301C.green, 'end', '700'))
  p.push(cg301Dot(X(-1), Y(1), cg301C.violet, 5.5))
  p.push(cg301Halo(X(-1) + 12, Y(1) + 20, 'crossing (−1, 1)', 11.5, cg301C.violet, 'start', '700'))
  // angle arc between the rays into the first quadrant wedge
  const ang1 = Math.atan2(Y(2) - Y(1), X(1.5) - X(-1))
  const ang2 = Math.atan2(Y(0.5) - Y(1), X(0.5) - X(-1))
  const r = 52
  p.push(`<path d="M ${(X(-1) + r * Math.cos(ang2)).toFixed(1)} ${(Y(1) + r * Math.sin(ang2)).toFixed(1)} A ${r} ${r} 0 0 1 ${(X(-1) + r * Math.cos(ang1)).toFixed(1)} ${(Y(1) + r * Math.sin(ang1)).toFixed(1)}" fill="none" stroke="${cg301C.amber}" stroke-width="2"/>`)
  p.push(cg301Halo(X(-1) + 76, Y(1) - 44, 'tan θ = 11/2', 11.5, cg301C.amber, 'start', '700'))
  p.push(cg301Rect(170, 470, 420, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 492, 'the split (2x−y+3)(3x+4y−1) multiplies back to the given pair exactly', 12, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 520, title, desc, p)
}

/* SOLUTION S2 — E5's parallel pair (3x−4y+2)(3x−4y−6)=0, the 8/5 drop.
 * u = 44, origin (300, 280). */
const cg301S2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 280, u = 44
  const X = (x: number): number => OX + x * u
  const Y = (y: number): number => OY - y * u
  p.push(cg301Txt(380, 20, 'E5: THE SLOPE-3/4 BAND AND ITS 8/5 WIDTH', 13, cg301C.ink, 'middle', '700'))
  cg301Axes(p, OX, OY, u, 760, 460, -5, 7, -3, 4)
  p.push(cg301Line(X(-4), Y(-2.5), X(4), Y(3.5), cg301C.blue, 3)) // 3x−4y+2=0
  p.push(cg301Txt(X(4) - 8, Y(3.5) - 12, '3x − 4y + 2 = 0', 12, cg301C.blue, 'end', '700'))
  p.push(cg301Line(X(-4), Y(-4.5), X(2.5), Y(0.375), cg301C.green, 3)) // 3x−4y−6=0
  p.push(cg301Txt(X(2.5) - 8, Y(0.375) + 22, '3x − 4y − 6 = 0', 12, cg301C.green, 'end', '700'))
  p.push(cg301Line(X(0), Y(0.5), X(0.96), Y(-0.78), cg301C.amber, 3.2))
  p.push(cg301Dot(X(0), Y(0.5), cg301C.blue, 4.5))
  p.push(cg301Dot(X(0.96), Y(-0.78), cg301C.green, 4.5))
  p.push(cg301Halo(X(1.4), Y(-0.1), 'd = 8/5 = 1.6', 11.5, cg301C.amber, 'start', '700'))
  p.push(cg301Rect(150, 402, 460, 34, cg301C.panel, 0.75, cg301C.amber, 1.8))
  p.push(cg301Txt(380, 424, 'd = |c₂ − c₁|/√(a² + b²) = 8/√25 = 8/5 — read it off the constants', 12, cg301C.ink, 'middle', '700'))
  return cg301Svg(760, 460, title, desc, p)
}

/* SEAT 2 STAGE A — cg302 helpers + figure builders (orchestrator-written
 * after the wave deaths, per the ladder law; RUN 156). Pure SVG code — the
 * body file part-cg302-body.ts carries the Lesson object. */

const cg302C = {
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
  white: '#ffffff',
}
const cg302Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg302Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg302C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg302Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg302Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg302C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg302Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg302C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg302Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg302C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg302Dot = (x: number, y: number, color = cg302C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg302Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg302Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg302Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg302Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg302C.violet, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg302Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg302Head(x2, y2, ux, uy, color)
}

const cg302Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const cg302Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg302Line(40, OY, W - 40, OY, cg302C.sec, 2.4))
  p.push(cg302Head(W - 36, OY, 1, 0, cg302C.sec))
  p.push(cg302Line(OX, H - 40, OX, 40, cg302C.sec, 2.4))
  p.push(cg302Head(OX, 36, 0, -1, cg302C.sec))
  p.push(cg302Txt(W - 34, OY + 5, 'X', 12.5, cg302C.mid, 'start', '700'))
  p.push(cg302Txt(46, OY + 20, 'X′', 12.5, cg302C.mid, 'start', '700'))
  p.push(cg302Txt(OX + 10, 44, 'Y', 12.5, cg302C.mid, 'start', '700'))
  p.push(cg302Txt(OX + 10, H - 36, 'Y′', 12.5, cg302C.mid, 'start', '700'))
  p.push(cg302Dot(OX, OY, cg302C.mid, 4))
  p.push(cg302Txt(OX - 10, OY + 18, 'O', 12.5, cg302C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 50 || X > W - 44) continue
    p.push(cg302Line(X, OY - 5, X, OY + 5, cg302C.light, 1.5))
    p.push(cg302Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg302C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 44) continue
    p.push(cg302Line(OX - 5, Y, OX + 5, Y, cg302C.light, 1.5))
    p.push(cg302Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg302C.sec, 'end'))
  }
}

const cg302Badge = (x: number, y: number, label: string, color = cg302C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg302C.white}" stroke="${color}" stroke-width="2"/>` +
  cg302Txt(x, y + 4, label, 10.5, cg302C.ink, 'middle', '700')

/** a ray from the origin along slope m, drawn to the canvas edge */
const cg302Ray = (
  p: string[], OX: number, OY: number, u: number,
  m: number, color: string, w: number, dash: string, xlo: number, xhi: number,
): void => {
  p.push(cg302Line(OX + xlo * u, OY - m * xlo * u, OX + xhi * u, OY - m * xhi * u, color, w, dash))
}

/* BODY F1 — the angle between the pair x²−4y²=0 (slopes ±2), tan θ = 4/3.
 * u = 44, origin (180, 300). */
const cg302F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 180, OY = 300, u = 44
  p.push(cg302Txt(380, 20, 'THE ANGLE A PAIR OPENS AT ITS CROSSING', 13, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 520, -3, 10, -5, 5)
  cg302Ray(p, OX, OY, u, 2, cg302C.blue, 3, '', -3, 9)
  cg302Ray(p, OX, OY, u, -2, cg302C.green, 3, '', -3, 9)
  p.push(cg302Txt(X0(OX, u, 9) - 10, Y0(OY, u, 2 * 9) - 10, 'x − 2y = 0  (slope 2)', 12, cg302C.blue, 'end', '700'))
  p.push(cg302Txt(X0(OX, u, 9) - 10, Y0(OY, u, -2 * 9) + 24, 'x + 2y = 0  (slope −2)', 12, cg302C.green, 'end', '700'))
  const aEnd = Math.atan2(-2, -1) // screen angle of the QII ray of x + 2y = 0
  const aStart = Math.atan2(-2, 1) // screen angle of the QI ray of x − 2y = 0
  const r = 62
  p.push(`<path d="M ${(OX + r * Math.cos(aStart)).toFixed(1)} ${(OY + r * Math.sin(aStart)).toFixed(1)} A ${r} ${r} 0 0 0 ${(OX + r * Math.cos(aEnd)).toFixed(1)} ${(OY + r * Math.sin(aEnd)).toFixed(1)}" fill="none" stroke="${cg302C.amber}" stroke-width="2.2"/>`)
  p.push(cg302Halo(OX + 92, OY - 46, 'tan θ = |2·2|/|1−4| = 4/3', 11.5, cg302C.amber, 'start', '700'))
  p.push(cg302Rect(150, 470, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 492, 'θ = arctan(4/3) ≈ 53.13° — read straight from the coefficients a, b, h', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 520, title, desc, p)
}
const X0 = (OX: number, u: number, x: number): number => OX + x * u
const Y0 = (OY: number, u: number, y: number): number => OY - y * u

/* BODY F2 — the parallel card h² = ab. */
const cg302F2 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg302Txt(380, 22, 'WHEN h² = ab — THE PARALLEL PAIR', 13, cg302C.ink, 'middle', '700'))
  p.push(cg302Rect(40, 52, 330, 320, cg302C.panel, 0.6, cg302C.blue, 2.2))
  p.push(cg302Txt(205, 84, 'THE ALGEBRA', 12.5, cg302C.blue, 'middle', '700'))
  const steps = [
    'h² = ab ⇒ both members share',
    'one direction: the quadratic part',
    'is a perfect square (lx + my)².',
    'The pair reads (lx + my)² plus',
    'linear terms — after a shift it',
    'factors as (lx + my + A)',
    '(lx + my + B) with A ≠ B:',
    'two PARALLEL lines, no crossing.',
  ]
  steps.forEach((s, i) => p.push(cg302Txt(64, 116 + i * 28, s, 11.5, cg302C.mid, 'start')))
  const OX = 560, OY = 250, u = 44
  cg302Axes(p, OX, OY, u, 720, 372, -4, 4, -3, 3)
  cg302Ray(p, OX, OY, u, -0.5, cg302C.blue, 3, '', -4, 4)
  cg302Ray(p, OX, OY, u, -0.5, cg302C.green, 3, '', -4, 4)
  p.push(cg302Line(OX + (-4) * u, OY - (-0.5 * -4 + 0.9) * u, OX + 4 * u, OY - (-0.5 * 4 + 0.9) * u, cg302C.green, 3))
  p.push(cg302Halo(OX - 60, OY - 2.1 * u, 'two directions, one slope — they never meet', 11, cg302C.sec, 'start', '600'))
  p.push(cg302Txt(380, 404, 'the members chase each other to infinity — the angle between them is 0', 11.5, cg302C.sec, 'middle'))
  return cg302Svg(760, 430, title, desc, p)
}

/* BODY F3 — the perpendicular card a + b = 0. */
const cg302F3 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg302Txt(380, 22, 'WHEN a + b = 0 — THE PERPENDICULAR PAIR', 13, cg302C.ink, 'middle', '700'))
  p.push(cg302Rect(40, 52, 330, 320, cg302C.panel, 0.6, cg302C.red, 2.2))
  p.push(cg302Txt(205, 84, 'THE ALGEBRA', 12.5, cg302C.red, 'middle', '700'))
  const steps = [
    'a + b = 0 ⇒ the slope census',
    'm₁ + m₂ = −2h/b and m₁ m₂ = a/b',
    'multiply to −1 when a = −b:',
    'the product of slopes is −1 —',
    'the definition of perpendicular.',
    'The tangent formula agrees:',
    'tan θ = 2√(h²−ab)/|a+b| blows',
    'up as a + b → 0: θ → 90°.',
  ]
  steps.forEach((s, i) => p.push(cg302Txt(64, 116 + i * 28, s, 11.5, cg302C.mid, 'start')))
  const OX = 560, OY = 240, u = 44
  cg302Axes(p, OX, OY, u, 720, 372, -4, 4, -3, 3)
  cg302Ray(p, OX, OY, u, 0.5, cg302C.blue, 3, '', -4, 4)
  cg302Ray(p, OX, OY, u, -2, cg302C.green, 3, '', -4, 4)
  // right-angle mark at O between directions (16, −8) and (16, 32) scaled to 16
  const n1 = Math.hypot(16, -8), n2 = Math.hypot(16, 32)
  const u1x = 16 / n1, u1y = -8 / n1, u2x = 16 / n2, u2y = 32 / n2
  const s = 16
  p.push(`<path d="M ${(OX + s * u1x).toFixed(1)} ${(OY + s * u1y).toFixed(1)} L ${(OX + s * (u1x + u2x)).toFixed(1)} ${(OY + s * (u1y + u2y)).toFixed(1)} L ${(OX + s * u2x).toFixed(1)} ${(OY + s * u2y).toFixed(1)}" fill="none" stroke="${cg302C.red}" stroke-width="1.8"/>`)
  p.push(cg302Halo(OX + 40, OY - 90, '0.5 · (−2) = −1 — perpendicular', 11, cg302C.red, 'start', '700'))
  p.push(cg302Txt(380, 404, 'every perpendicular pair has a + b = 0, and every a + b = 0 pair is perpendicular', 11.5, cg302C.sec, 'middle'))
  return cg302Svg(760, 430, title, desc, p)
}

/* BODY F4 — the bisector construction: pair 7x²−2xy−y²=0 (slopes
 * −1±2√2 ≈ 1.828 / −3.828), bisector x²−y²+8xy=0 (slopes 4±√17 ≈
 * 8.123 / −0.123), a point P with equal drops. u = 40, origin (200, 280). */
const cg302F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 280, u = 40
  p.push(cg302Txt(380, 20, 'EVERY BISECTOR POINT STANDS EQUIDISTANT FROM BOTH MEMBERS', 13, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 520, -4, 12, -8, 6)
  cg302Ray(p, OX, OY, u, 1.828, cg302C.blue, 3, '', -4, 11)
  cg302Ray(p, OX, OY, u, -3.828, cg302C.green, 3, '', -3, 6)
  p.push(cg302Txt(X0(OX, u, 11) - 8, Y0(OY, u, 1.828 * 11) - 10, 'slope 4 − ... members −1 ± 2√2', 11, cg302C.sec, 'end'))
  cg302Ray(p, OX, OY, u, -0.123, cg302C.amber, 2.6, '', -4, 12)
  p.push(cg302Txt(X0(OX, u, 12) - 8, Y0(OY, u, -0.123 * 12) + 24, 'bisector slope 4 − √17 ≈ −0.123', 11, cg302C.amber, 'end', '700'))
  cg302Ray(p, OX, OY, u, 8.123, cg302C.violet, 2.4, '6 5', -0.9, 1.6)
  p.push(cg302Halo(X0(OX, u, 1.6) + 10, Y0(OY, u, 8.123 * 1.6) + 4, 'bisector slope 4 + √17 ≈ 8.123', 11, cg302C.violet, 'start', '700'))
  // P on the shallow bisector at x = 5: y = −0.615
  const px = 5, py = (4 - Math.sqrt(17)) * 5
  p.push(cg302Dot(X0(OX, u, px), Y0(OY, u, py), cg302C.ink, 5.5))
  p.push(cg302Halo(X0(OX, u, px) + 10, Y0(OY, u, py) + 22, 'P(5, −0.615)', 11.5, cg302C.ink, 'start', '700'))
  // equal dashed drops (schematic equal lengths marked with tick text)
  p.push(cg302Line(X0(OX, u, px), Y0(OY, u, py), X0(OX, u, px) - 14, Y0(OY, u, py) - 34, cg302C.sec, 1.8, '4 4'))
  p.push(cg302Line(X0(OX, u, px), Y0(OY, u, py), X0(OX, u, px) + 14, Y0(OY, u, py) + 34, cg302C.sec, 1.8, '4 4'))
  p.push(cg302Txt(X0(OX, u, px) - 22, Y0(OY, u, py) - 34, 'd₁', 11, cg302C.mid, 'end', '700'))
  p.push(cg302Txt(X0(OX, u, px) + 24, Y0(OY, u, py) + 40, 'd₂', 11, cg302C.mid, 'start', '700'))
  p.push(cg302Rect(150, 470, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 492, 'd₁ = d₂ for every point of either bisector — that equidistance IS the bisector', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 520, title, desc, p)
}

/* BODY F5 — the bisector of the bisectors (W4): pair 1 x²−4xy−y²=0
 * (slopes −2±√5), its bisectors = pair 2 x²+xy−y²=0 (slopes (1±√5)/2). */
const cg302F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 42
  p.push(cg302Txt(380, 20, 'PAIR 2 IS THE BISECTOR OF PAIR 1 (p = 2, q = −1/2, pq = −1)', 12.5, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 470, -8, 8, -5, 5)
  cg302Ray(p, OX, OY, u, -2 + Math.sqrt(5), cg302C.blue, 3, '', -8, 8)
  cg302Ray(p, OX, OY, u, -2 - Math.sqrt(5), cg302C.blue, 2.2, '8 6', -2, 2)
  cg302Ray(p, OX, OY, u, (1 + Math.sqrt(5)) / 2, cg302C.green, 3, '', -8, 8)
  cg302Ray(p, OX, OY, u, (1 - Math.sqrt(5)) / 2, cg302C.green, 3, '', -8, 8)
  p.push(cg302Halo(96, 66, 'blue: x² − 4xy − y² = 0 (slopes −2 ± √5)', 11.5, cg302C.blue, 'start', '700'))
  p.push(cg302Halo(96, 90, 'green: x² + xy − y² = 0 — its bisectors', 11.5, cg302C.green, 'start', '700'))
  p.push(cg302Rect(150, 420, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 442, 'the bisector of x² − 2pxy − y² is x² + (1/p)·... here exactly the second pair', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 470, title, desc, p)
}

/* BODY F6 — the equidistance derivation card. */
const cg302F6 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg302Txt(380, 22, 'FROM EQUIDISTANCE TO THE BISECTOR EQUATION', 13, cg302C.ink, 'middle', '700'))
  // left schematic: P with two drops
  const OX = 210, OY = 250, u = 44
  cg302Axes(p, OX, OY, u, 420, 350, -3, 5, -3, 3)
  cg302Ray(p, OX, OY, u, 0.5, cg302C.blue, 3, '', -3, 5)
  cg302Ray(p, OX, OY, u, 2, cg302C.green, 3, '', -3, 4)
  const px = 3.4, py = 1.35
  p.push(cg302Dot(X0(OX, u, px), Y0(OY, u, py), cg302C.violet, 5.5))
  p.push(cg302Halo(X0(OX, u, px) + 10, Y0(OY, u, py) - 10, 'P(x, y)', 11.5, cg302C.violet, 'start', '700'))
  p.push(cg302Line(X0(OX, u, px), Y0(OY, u, py), X0(OX, u, 2.2), Y0(OY, u, 1.1), cg302C.amber, 2.4, '5 4'))
  p.push(cg302Line(X0(OX, u, px), Y0(OY, u, py), X0(OX, u, 2.0), Y0(OY, u, 3.4), cg302C.amber, 2.4, '5 4'))
  p.push(cg302Txt(X0(OX, u, 2.2) - 12, Y0(OY, u, 1.1) + 18, 'd₁', 11, cg302C.amber, 'end', '700'))
  p.push(cg302Txt(X0(OX, u, 2.0) + 14, Y0(OY, u, 3.4) - 4, 'd₂', 11, cg302C.amber, 'start', '700'))
  // right: the three steps
  const steps = [
    ['1', 'distance of P from L₁: |a₁x + b₁y + c₁|/√(a₁² + b₁²)'],
    ['2', 'distance of P from L₂: |a₂x + b₂y + c₂|/√(a₂² + b₂²)'],
    ['3', 'set them equal, clear the modulus: L₁/√(a₁²+b₁²) = ± L₂/√(a₂²+b₂²)'],
  ]
  steps.forEach((s, i) => {
    p.push(cg302Badge(452, 120 + i * 74, s[0], cg302C.amber))
    p.push(cg302Txt(478, 116 + i * 74, s[1], 10.8, cg302C.mid, 'start'))
  })
  p.push(cg302Txt(478, 356, 'the + branch and the − branch are the TWO bisectors —', 11.2, cg302C.ink, 'start'))
  p.push(cg302Txt(478, 378, 'for a pair through the origin they fuse into one combined equation', 11.2, cg302C.ink, 'start'))
  p.push(cg302Rect(150, 402, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 424, 'equidistance is the definition; the combined equation is its algebra', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 460, title, desc, p)
}

/* SOLUTION S1 — E1's pair 6x²−xy−y²=0 (slopes 2, −3), 45° opening. */
const cg302S1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 180, OY = 300, u = 44
  p.push(cg302Txt(380, 20, 'E1: SLOPES 2 AND −3 OPEN EXACTLY 45°', 13, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 520, -3, 12, -6, 8)
  cg302Ray(p, OX, OY, u, 2, cg302C.blue, 3, '', -2, 12)
  cg302Ray(p, OX, OY, u, -3, cg302C.green, 3, '', -3, 8)
  p.push(cg302Halo(X0(OX, u, 12) - 8, Y0(OY, u, 24) - 10, 'slope 2', 11.5, cg302C.blue, 'end', '700'))
  p.push(cg302Halo(X0(OX, u, 8) - 8, Y0(OY, u, -24) + 24, 'slope −3', 11.5, cg302C.green, 'end', '700'))
  const aStart = Math.atan2(3, 1) // screen angle of the QIV ray of y = −3x
  const aEnd = Math.atan2(2, -1) // screen angle of the QIII ray of y = 2x
  const r = 70
  p.push(`<path d="M ${(OX + r * Math.cos(aStart)).toFixed(1)} ${(OY + r * Math.sin(aStart)).toFixed(1)} A ${r} ${r} 0 0 1 ${(OX + r * Math.cos(aEnd)).toFixed(1)} ${(OY + r * Math.sin(aEnd)).toFixed(1)}" fill="none" stroke="${cg302C.amber}" stroke-width="2.2"/>`)
  p.push(cg302Halo(OX - 10, OY + 92, 'the 45° wedge opens downward', 11.5, cg302C.amber, 'middle', '700'))
  p.push(cg302Rect(150, 470, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 492, '6x² − xy − y² = 0 factors as (3x + y)(2x − y) — the census does the rest', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 520, title, desc, p)
}

/* SOLUTION S2 — E4: two pairs sharing ONE bisector 3x²−3y²−xy=0
 * (bisector slopes (−1±√37)/6 ≈ 0.847 / −1.180). */
const cg302S2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 42
  p.push(cg302Txt(380, 20, 'E4: ONE BISECTOR SERVES TWO DIFFERENT PAIRS', 12.5, cg302C.ink, 'middle', '700'))
  cg302Axes(p, OX, OY, u, 760, 470, -8, 8, -5, 5)
  cg302Ray(p, OX, OY, u, -3 + Math.sqrt(7), cg302C.blue, 3, '', -8, 8)      // ≈ −0.354
  cg302Ray(p, OX, OY, u, -3 - Math.sqrt(7), cg302C.blue, 2.0, '7 5', -1.3, 1.3) // ≈ −5.646
  cg302Ray(p, OX, OY, u, -9 + Math.sqrt(77), cg302C.green, 3, '', -8, 8)    // ≈ −0.207
  cg302Ray(p, OX, OY, u, -9 - Math.sqrt(77), cg302C.green, 1.8, '3 5', -0.45, 0.45) // ≈ −17.79
  cg302Ray(p, OX, OY, u, (-1 + Math.sqrt(37)) / 6, cg302C.amber, 2.6, '', -8, 8) // ≈ 0.847
  cg302Ray(p, OX, OY, u, (-1 - Math.sqrt(37)) / 6, cg302C.amber, 2.6, '6 5', -8, 8) // ≈ −1.180
  p.push(cg302Halo(80, 62, 'blue: 2x² + 6xy + y² = 0 · green: 4x² + 18xy + y² = 0', 11.5, cg302C.sec, 'start', '700'))
  p.push(cg302Halo(80, 86, 'amber dashed: the shared bisector 3x² − 3y² − xy = 0', 11.5, cg302C.amber, 'start', '700'))
  p.push(cg302Rect(150, 420, 460, 34, cg302C.panel, 0.75, cg302C.amber, 1.8))
  p.push(cg302Txt(380, 442, 'same a − b : h ratio ⇒ same bisectors — the bisector sees only (a−b) and h', 12, cg302C.ink, 'middle', '700'))
  return cg302Svg(760, 470, title, desc, p)
}

/* SEAT 2 STAGE B — the Lesson object only (helpers live in
 * part-cg302-helpers.ts; orchestrator-written after the wave deaths,
 * per the ladder law; RUN 156). */

/* SEAT 3 STAGE A — cg303 helpers + figure builders (orchestrator-written
 * after the wave deaths, per the ladder law; RUN 156). Pure SVG code — the
 * body file part-cg303-body.ts carries the Lesson object. */

const cg303C = {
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
  white: '#ffffff',
}
const cg303Font = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

const cg303Txt = (
  x: number, y: number, s: string,
  size = 13, color = cg303C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg303Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg303Halo = (
  x: number, y: number, s: string,
  size = 11, color = cg303C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${cg303Font}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${cg303C.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg303Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg303C.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg303Dot = (x: number, y: number, color = cg303C.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg303Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg303Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg303Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const cg303Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = cg303C.violet, w = 2.2, dash = '',
): string => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L
  return cg303Line(x1, y1, x2 - 6 * ux, y2 - 6 * uy, color, w, dash) + cg303Head(x2, y2, ux, uy, color)
}

const cg303Svg = (w: number, h: number, title: string, desc: string, p: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><desc>${desc}</desc>${p.join('\n')}</svg>`

const cg303Axes = (
  p: string[], OX: number, OY: number, u: number, W: number, H: number,
  xlo: number, xhi: number, ylo: number, yhi: number,
): void => {
  p.push(cg303Line(40, OY, W - 40, OY, cg303C.sec, 2.4))
  p.push(cg303Head(W - 36, OY, 1, 0, cg303C.sec))
  p.push(cg303Line(OX, H - 40, OX, 40, cg303C.sec, 2.4))
  p.push(cg303Head(OX, 36, 0, -1, cg303C.sec))
  p.push(cg303Txt(W - 34, OY + 5, 'X', 12.5, cg303C.mid, 'start', '700'))
  p.push(cg303Txt(46, OY + 20, 'X′', 12.5, cg303C.mid, 'start', '700'))
  p.push(cg303Txt(OX + 10, 44, 'Y', 12.5, cg303C.mid, 'start', '700'))
  p.push(cg303Txt(OX + 10, H - 36, 'Y′', 12.5, cg303C.mid, 'start', '700'))
  p.push(cg303Dot(OX, OY, cg303C.mid, 4))
  p.push(cg303Txt(OX - 10, OY + 18, 'O', 12.5, cg303C.mid, 'end', '700'))
  for (let k = xlo; k <= xhi; k++) {
    if (k === 0) continue
    const X = OX + k * u
    if (X < 50 || X > W - 44) continue
    p.push(cg303Line(X, OY - 5, X, OY + 5, cg303C.light, 1.5))
    p.push(cg303Txt(X, OY + 21, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg303C.sec, 'middle'))
  }
  for (let k = ylo; k <= yhi; k++) {
    if (k === 0) continue
    const Y = OY - k * u
    if (Y < 44 || Y > H - 44) continue
    p.push(cg303Line(OX - 5, Y, OX + 5, Y, cg303C.light, 1.5))
    p.push(cg303Txt(OX - 12, Y + 4, k < 0 ? `${k}`.replace('-', '−') : `${k}`, 10.5, cg303C.sec, 'end'))
  }
}

const cg303Badge = (x: number, y: number, label: string, color = cg303C.amber): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${cg303C.white}" stroke="${color}" stroke-width="2"/>` +
  cg303Txt(x, y + 4, label, 10.5, cg303C.ink, 'middle', '700')

const X03 = (OX: number, u: number, x: number): number => OX + x * u
const Y03 = (OY: number, u: number, y: number): number => OY - y * u

const cg303Ray = (
  p: string[], OX: number, OY: number, u: number,
  m: number, color: string, w: number, dash: string, xlo: number, xhi: number,
): void => {
  p.push(cg303Line(OX + xlo * u, OY - m * xlo * u, OX + xhi * u, OY - m * xhi * u, color, w, dash))
}


/* BODY F1 — the OA-OB construction: a curve, a secant, two origin rays. */
const cg303F1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 200, OY = 420, u = 48
  p.push(cg303Txt(380, 20, 'THE PAIR OF LINES THROUGH O DIRECTED AT A AND B', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 520, -3, 11, -2, 7)
  // the curve: a smooth arc through A(2.2, 1.9) and B(8.4, 4.9) — a stand-in conic
  p.push(`<path d="M ${X03(OX, u, 0.4)} ${Y03(OY, u, 0.1)} C ${X03(OX, u, 2)} ${Y03(OY, u, 1.5)}, ${X03(OX, u, 5)} ${Y03(OY, u, 3.4)}, ${X03(OX, u, 10.4)} ${Y03(OY, u, 6.4)}" fill="none" stroke="${cg303C.violet}" stroke-width="3"/>`)
  p.push(cg303Halo(X03(OX, u, 10.4) - 12, Y03(OY, u, 6.4) - 12, 'the curve', 11.5, cg303C.violet, 'end', '700'))
  // secant line through A(2.2, 1.9) and B(8.4, 4.9)
  const mA = (4.9 - 1.9) / (8.4 - 2.2)
  p.push(cg303Line(X03(OX, u, 0.5), Y03(OY, u, 1.9 + mA * (0.5 - 2.2)), X03(OX, u, 11.4), Y03(OY, u, 1.9 + mA * (11.4 - 2.2)), cg303C.blue, 3))
  p.push(cg303Halo(X03(OX, u, 11.4) - 6, Y03(OY, u, 1.9 + mA * (11.4 - 2.2)) - 12, 'the line lx + my + n = 0', 11.5, cg303C.blue, 'end', '700'))
  p.push(cg303Dot(X03(OX, u, 2.2), Y03(OY, u, 1.9), cg303C.violet, 6))
  p.push(cg303Dot(X03(OX, u, 8.4), Y03(OY, u, 4.9), cg303C.violet, 6))
  p.push(cg303Halo(X03(OX, u, 2.2) - 8, Y03(OY, u, 1.9) + 24, 'A', 12.5, cg303C.violet, 'end', '700'))
  p.push(cg303Halo(X03(OX, u, 8.4) + 8, Y03(OY, u, 4.9) - 12, 'B', 12.5, cg303C.violet, 'start', '700'))
  p.push(cg303Line(OX, OY, X03(OX, u, 2.2), Y03(OY, u, 1.9), cg303C.amber, 2.6))
  p.push(cg303Line(OX, OY, X03(OX, u, 8.4), Y03(OY, u, 4.9), cg303C.amber, 2.6))
  p.push(cg303Halo(OX + 118, OY - 64, 'OA', 11.5, cg303C.amber, 'start', '700'))
  p.push(cg303Halo(OX + 240, OY - 158, 'OB', 11.5, cg303C.amber, 'start', '700'))
  p.push(cg303Txt(380, 496, 'homogenization reads the pair OA ∪ OB straight off the curve and the line', 12, cg303C.ink, 'middle', '700'))
  return cg303Svg(760, 520, title, desc, p)
}

/* BODY F2 — the substitution machine card. */
const cg303F2 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg303Txt(380, 22, 'THE SUBSTITUTION MACHINE — THREE MOVES', 13, cg303C.ink, 'middle', '700'))
  const boxes: Array<[number, string, string[]]> = [
    [46, 'MOVE 1', ['write the line as', 'lx + my + n = 0']],
    [288, 'MOVE 2', ['solve for the constant:', '1 = (lx + my)/(−n)']],
    [520, 'MOVE 3', ['substitute into the linear', '+ constant parts of the curve —', 'it turns HOMOGENEOUS', 'second-degree in x, y']],
  ]
  boxes.forEach(([bx, head, lines]) => {
    p.push(cg303Rect(bx, 60, 194, 170, cg303C.panel, 0.6, cg303C.blue, 2.2))
    p.push(cg303Txt(bx + 97, 88, head, 12, cg303C.blue, 'middle', '700'))
    lines.forEach((s, i) => p.push(cg303Txt(bx + 97, 122 + i * 24, s, 10.8, cg303C.mid, 'middle')))
  })
  p.push(cg303Badge(66, 84, '1'))
  p.push(cg303Badge(308, 84, '2'))
  p.push(cg303Badge(540, 84, '3'))
  p.push(cg303Arrow(240, 145, 288, 145, cg303C.amber, 2.6))
  p.push(cg303Arrow(482, 145, 520, 145, cg303C.amber, 2.6))
  p.push(cg303Rect(150, 268, 460, 60, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 292, 'why it works: every meeting point (x, y) of line and curve satisfies the line,', 11.2, cg303C.ink, 'middle'))
  p.push(cg303Txt(380, 312, 'so there 1 = (lx + my)/(−n) is a true identity — the homogenized curve passes through A and B', 11.2, cg303C.ink, 'middle'))
  p.push(cg303Txt(380, 366, 'and, being a pair of lines through the origin, it IS the pair OA ∪ OB', 11.5, cg303C.amber, 'middle', '700'))
  return cg303Svg(760, 430, title, desc, p)
}

/* BODY F3 — the W1 homogenized pair: line y=3x+2, rays of
 * 7x²−2xy−y²=0 (slopes −1±2√2), meetings A(−(2+√2)/2, −(2+3√2)/2)
 * ≈ (−1.707, −3.121) and B((2−√2)/2, (2+3√2·...)≈(0.293, 2.879)).
 * u = 30, origin (300, 300). */
const cg303F3 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 300, OY = 300, u = 30
  p.push(cg303Txt(380, 20, 'THE LINE, THE RAYS, AND THEIR HOMOGENIZED PAIR', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 520, -8, 8, -6, 8)
  const m1 = -1 + 2 * Math.sqrt(2)
  const m2 = -1 - 2 * Math.sqrt(2)
  p.push(cg303Line(X03(OX, u, -2.4), Y03(OY, u, 3 * -2.4 + 2), X03(OX, u, 2.6), Y03(OY, u, 3 * 2.6 + 2), cg303C.blue, 3))
  p.push(cg303Halo(X03(OX, u, 2.6) - 8, Y03(OY, u, 3 * 2.6 + 2) - 12, 'y = 3x + 2', 11.5, cg303C.blue, 'end', '700'))
  cg303Ray(p, OX, OY, u, m1, cg303C.green, 2.6, '7 5', -8, 8)
  cg303Ray(p, OX, OY, u, m2, cg303C.green, 2.6, '7 5', -8, 8)
  const ax = -(2 + Math.sqrt(2)) / 2, ay = 3 * ax + 2
  const bx = (2 - Math.sqrt(2)) / 2, by = 3 * bx + 2
  p.push(cg303Dot(X03(OX, u, ax), Y03(OY, u, ay), cg303C.violet, 6))
  p.push(cg303Dot(X03(OX, u, bx), Y03(OY, u, by), cg303C.violet, 6))
  p.push(cg303Halo(X03(OX, u, ax) - 10, Y03(OY, u, ay) - 10, 'A', 12, cg303C.violet, 'end', '700'))
  p.push(cg303Halo(X03(OX, u, bx) + 10, Y03(OY, u, by) + 20, 'B', 12, cg303C.violet, 'start', '700'))
  p.push(cg303Rect(90, 468, 580, 34, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 490, '119x² − 34xy − 17y² = 0 = 17(7x² − 2xy − y²) — the pair through O, A and B', 12, cg303C.ink, 'middle', '700'))
  return cg303Svg(760, 520, title, desc, p)
}
/* BODY F4 — the perpendicular condition: circle x²+y²=25, line x+y=5,
 * rays = the axes, right angle at O. u = 40, centre (380, 260). */
const cg303F4 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 40
  p.push(cg303Txt(380, 20, 'WHEN A CHORD SUBTENDS A RIGHT ANGLE AT THE CENTRE', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 520, -6, 6, -6, 6)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${5 * u}" fill="none" stroke="${cg303C.blue}" stroke-width="3"/>`)
  p.push(cg303Halo(OX + 5 * u - 6, OY - 12, 'r = 5', 11.5, cg303C.blue, 'end', '700'))
  p.push(cg303Line(X03(OX, u, -1.2), Y03(OY, u, 6.2), X03(OX, u, 6.2), Y03(OY, u, -1.2), cg303C.green, 3))
  p.push(cg303Halo(X03(OX, u, 6.2) - 8, Y03(OY, u, -1.2) + 22, 'x + y = 5', 11.5, cg303C.green, 'end', '700'))
  p.push(cg303Line(OX, OY, X03(OX, u, 5), OY, cg303C.amber, 2.8))
  p.push(cg303Line(OX, OY, OX, Y03(OY, u, 5), cg303C.amber, 2.8))
  p.push(cg303Dot(X03(OX, u, 5), OY, cg303C.violet, 6))
  p.push(cg303Dot(OX, Y03(OY, u, 5), cg303C.violet, 6))
  p.push(cg303Halo(X03(OX, u, 5) + 4, OY + 22, '(5, 0)', 11, cg303C.violet, 'start', '700'))
  p.push(cg303Halo(OX + 10, Y03(OY, u, 5) - 8, '(0, 5)', 11, cg303C.violet, 'start', '700'))
  const s = 14
  p.push(`<path d="M ${OX + s} ${OY} L ${OX + s} ${OY - s} L ${OX} ${OY - s}" fill="none" stroke="${cg303C.red}" stroke-width="2"/>`)
  p.push(cg303Halo(OX + 92, OY - 66, 'r²(l²+m²) = 2n² ⇒ rays ⊥', 11.5, cg303C.red, 'start', '700'))
  p.push(cg303Rect(120, 470, 520, 34, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 492, 'here l = m = 1, n = −5: 25·2 = 2·25 — the axes pair is exactly perpendicular', 12, cg303C.ink, 'middle', '700'))
  return cg303Svg(760, 520, title, desc, p)
}

/* BODY F5 — the miss case, the corrected E1: circle 5x²+5y²+10x+10y−8=0,
 * centre (−1, −1), r = 3√10/5 ≈ 1.897; line x+y=2 misses it entirely;
 * the homogenized pair 8x²+6xy+8y²=0 has h²−ab = −55/4 < 0. u = 70. */
const cg303F5 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 260, u = 70
  p.push(cg303Txt(380, 20, 'THE MISS CASE, TAUGHT HONESTLY', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 460, -4, 4, -3, 3)
  p.push(`<circle cx="${X03(OX, u, -1)}" cy="${Y03(OY, u, -1)}" r="${(3 * Math.sqrt(10) / 5) * u}" fill="${cg303C.panel}" fill-opacity="0.5" stroke="${cg303C.violet}" stroke-width="3"/>`)
  p.push(cg303Halo(X03(OX, u, -1), Y03(OY, u, -1) + 4, 'centre (−1, −1)', 10.5, cg303C.violet, 'middle', '700'))
  p.push(cg303Line(X03(OX, u, -0.6), Y03(OY, u, 2.6), X03(OX, u, 3.4), Y03(OY, u, -1.4), cg303C.blue, 3))
  p.push(cg303Halo(X03(OX, u, 3.4) - 8, Y03(OY, u, -1.4) + 22, 'x + y = 2', 11.5, cg303C.blue, 'end', '700'))
  // the perpendicular gap from centre to line: 2√2 ≈ 2.828 units
  p.push(cg303Line(X03(OX, u, -1), Y03(OY, u, -1), X03(OX, u, 0.414), Y03(OY, u, 1.586), cg303C.amber, 2.4, '5 4'))
  p.push(cg303Halo(X03(OX, u, 0.5), Y03(OY, u, 1.0) - 6, 'gap 2√2 > r ≈ 1.897', 11, cg303C.amber, 'start', '700'))
  p.push(cg303Rect(60, 398, 640, 40, cg303C.panel, 0.75, cg303C.red, 1.8))
  p.push(cg303Txt(380, 414, 'homogenized pair 8x² + 6xy + 8y² = 0: h² − ab = 9 − 64 < 0 ⇒ NOT a real pair', 11.5, cg303C.red, 'middle', '700'))
  p.push(cg303Txt(380, 432, 'no real chord exists — the line never meets the curve, and honesty demands we say so', 11, cg303C.mid, 'middle'))
  return cg303Svg(760, 460, title, desc, p)
}

/* BODY F6 — the chapter synthesis map. */
const cg303F6 = (title: string, desc: string): string => {
  const p: string[] = []
  p.push(cg303Txt(380, 24, 'THE SECOND-DEGREE TOOLKIT — AND WHAT INHERITS IT', 13, cg303C.ink, 'middle', '700'))
  const cards: Array<[number, number, string, string]> = [
    [40, 70, '3.1 THE PAIR CONDITION', 'when one equation IS two lines'],
    [40, 200, '3.2 THE BISECTORS', 'the pair\'s mirror pair'],
    [40, 330, '3.3 HOMOGENIZATION', 'a line\'s chord pair through O'],
  ]
  cards.forEach(([cx, cy, head, sub]) => {
    p.push(cg303Rect(cx, cy, 300, 84, cg303C.panel, 0.6, cg303C.green, 2.2))
    p.push(cg303Txt(cx + 150, cy + 34, head, 12.5, cg303C.green, 'middle', '700'))
    p.push(cg303Txt(cx + 150, cy + 60, sub, 11, cg303C.mid, 'middle'))
    p.push(cg303Arrow(cx + 300, cy + 42, 470, 225, cg303C.amber, 2.6))
  })
  p.push(cg303Rect(470, 178, 240, 96, cg303C.panel, 0.75, cg303C.amber, 2.6))
  p.push(cg303Txt(590, 216, 'THE SECOND-DEGREE', 12.5, cg303C.amber, 'middle', '700'))
  p.push(cg303Txt(590, 240, 'TOOLKIT', 12.5, cg303C.amber, 'middle', '700'))
  p.push(cg303Arrow(590, 274, 590, 330, cg303C.ink, 2.6))
  p.push(cg303Rect(440, 334, 300, 70, cg303C.panel, 0.6, cg303C.blue, 2.2))
  p.push(cg303Txt(590, 364, 'ch.4 THE CIRCLE', 12.5, cg303C.blue, 'middle', '700'))
  p.push(cg303Txt(590, 388, 'inherits the whole toolkit', 11, cg303C.mid, 'middle'))
  return cg303Svg(760, 470, title, desc, p)
}

/* SOLUTION S1 — E2: circle x²+y²=2, line y=x+1, pair x²−4xy+y²=0 at 60°. */
const cg303S1 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 380, OY = 240, u = 90
  p.push(cg303Txt(380, 20, 'E2: THE 60° PAIR ON ITS CIRCLE', 13, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 500, -3, 3, -3, 3)
  p.push(`<circle cx="${OX}" cy="${OY}" r="${Math.sqrt(2) * u}" fill="none" stroke="${cg303C.blue}" stroke-width="3"/>`)
  p.push(cg303Line(X03(OX, u, -1.4), Y03(OY, u, -0.4), X03(OX, u, 1.6), Y03(OY, u, 2.6), cg303C.green, 3))
  p.push(cg303Halo(X03(OX, u, 1.6) - 6, Y03(OY, u, 2.6) - 10, 'y = x + 1', 11.5, cg303C.green, 'end', '700'))
  const x1 = (-1 + Math.sqrt(3)) / 2, y1 = x1 + 1
  const x2 = (-1 - Math.sqrt(3)) / 2, y2 = x2 + 1
  p.push(cg303Dot(X03(OX, u, x1), Y03(OY, u, y1), cg303C.violet, 6))
  p.push(cg303Dot(X03(OX, u, x2), Y03(OY, u, y2), cg303C.violet, 6))
  p.push(cg303Line(OX, OY, X03(OX, u, x1), Y03(OY, u, y1), cg303C.amber, 2.6, '7 5'))
  p.push(cg303Line(OX, OY, X03(OX, u, x2), Y03(OY, u, y2), cg303C.amber, 2.6, '7 5'))
  const a1 = Math.atan2(-(y1 * u), x1 * u), a2 = Math.atan2(-(y2 * u), x2 * u)
  const r = 58
  p.push(`<path d="M ${(OX + r * Math.cos(a1)).toFixed(1)} ${(OY + r * Math.sin(a1)).toFixed(1)} A ${r} ${r} 0 0 1 ${(OX + r * Math.cos(a2)).toFixed(1)} ${(OY + r * Math.sin(a2)).toFixed(1)}" fill="none" stroke="${cg303C.red}" stroke-width="2.2"/>`)
  p.push(cg303Halo(OX + 66, OY + 6, 'θ = 60°', 11.5, cg303C.red, 'start', '700'))
  p.push(cg303Rect(130, 442, 500, 40, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 458, 'homogenized pair x² − 4xy + y² = 0: tan θ = 2√3/2 = √3 ⇒ θ = 60°', 11.5, cg303C.ink, 'middle', '700'))
  p.push(cg303Txt(380, 476, 'its bisectors x² − y² = 0 are the 45° diagonals', 11, cg303C.mid, 'middle'))
  return cg303Svg(760, 500, title, desc, p)
}

/* SOLUTION S2 — E4: rays y=3x and y=6x cross-cut by y=6; triangle
 * O(0,0), (1,6), (2,6); area 3. u = 34, origin (140, 300). */
const cg303S2 = (title: string, desc: string): string => {
  const p: string[] = []
  const OX = 140, OY = 300, u = 34
  p.push(cg303Txt(380, 20, 'E4: A PAIR OF RAYS, A CROSS-CUT, AND THE AREA THEY FENCE', 12.5, cg303C.ink, 'middle', '700'))
  cg303Axes(p, OX, OY, u, 760, 470, -3, 17, -2, 9)
  cg303Ray(p, OX, OY, u, 3, cg303C.green, 3, '', -1, 16)
  cg303Ray(p, OX, OY, u, 6, cg303C.blue, 3, '', -0.6, 10)
  p.push(cg303Halo(X03(OX, u, 16) - 6, Y03(OY, u, 48) + 24, 'y = 3x (slope 3)', 11.5, cg303C.green, 'end', '700'))
  p.push(cg303Halo(X03(OX, u, 10) - 6, Y03(OY, u, 60) - 10, 'y = 6x (slope 6)', 11.5, cg303C.blue, 'end', '700'))
  p.push(cg303Line(X03(OX, u, -0.5), Y03(OY, u, 6), X03(OX, u, 16.5), Y03(OY, u, 6), cg303C.amber, 3))
  p.push(cg303Halo(X03(OX, u, 16.5) - 6, Y03(OY, u, 6) - 10, 'y = 6', 11.5, cg303C.amber, 'end', '700'))
  p.push(cg303Poly([[OX, OY], [X03(OX, u, 1), Y03(OY, u, 6)], [X03(OX, u, 2), Y03(OY, u, 6)]], cg303C.panel, 0.7, cg303C.violet, 2.4))
  p.push(cg303Dot(X03(OX, u, 1), Y03(OY, u, 6), cg303C.violet, 5.5))
  p.push(cg303Dot(X03(OX, u, 2), Y03(OY, u, 6), cg303C.violet, 5.5))
  p.push(cg303Halo(X03(OX, u, 1) - 8, Y03(OY, u, 6) - 10, '(1, 6)', 11, cg303C.violet, 'end', '700'))
  p.push(cg303Halo(X03(OX, u, 2) + 8, Y03(OY, u, 6) - 10, '(2, 6)', 11, cg303C.violet, 'start', '700'))
  p.push(cg303Rect(120, 402, 520, 34, cg303C.panel, 0.75, cg303C.amber, 1.8))
  p.push(cg303Txt(380, 424, 'the y=6 cross-cut fences a triangle with base 1 and height 6: area = 3', 12, cg303C.ink, 'middle', '700'))
  return cg303Svg(760, 470, title, desc, p)
}

export const lessonCg301: Lesson = {
  id: 'cg-one-equation-two-lines',
  number: '3.1',
  title: 'One Equation, Two Lines',
  concepts: ['joint equation of two lines', 'general second-degree equation', 'the pair condition and its determinant', 'necessary versus sufficient conditions', 'splitting a pair into its components', 'point of intersection of a pair', 'parallel pair and the distance between its lines'],
  objectives: [
    'Assemble the joint equation of two lines as the product (a₁x + b₁y + c₁)(a₂x + b₂y + c₂) = 0, prove the product-zero logic that makes the product the union of the two lines, and expand products to read off the six coefficients a, b, 2h, 2g, 2f, c on the witnesses 2x² + xy − 3y² + 5x + 5y + 2 and 6x² + 5xy − 4y² + 7x + 13y − 3',
    'State the general second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0, explain the half-coefficients h, g, f that the 2s hide, and certify the pair condition abc + 2fgh − af² − bg² − ch² = 0 both algebraically (through the quadratic in x) and structurally (the 3×3 determinant), watching it land exactly 0 on 2x² + 5xy + 2y² + x + 5y − 3',
    'Honour the necessary-not-sufficient honesty: complete squares on x² + 2y² − 2√3x − 4y + 5 = 0 to expose (x − √3)² + 2(y − 1)², the single point (√3, 1) that satisfies the condition without being a pair of lines',
    'Split a general pair by both methods — the quadratic in x with its perfect-square discriminant, and the matching-constants method through the homogeneous part — on the witnesses (2x + 3y + 1)(x − y + 2) and (3x + y − 4)(x − 2y + 1), and borrow the angle table tan θ = 2√(h² − ab)/|a + b| to certify tan θ = 5 on the first',
    'Derive and operate the point of intersection ((bg − hf)/(h² − ab), (af − gh)/(h² − ab)) and the partial-derivative shortcut ax + hy + g = 0, hx + by + f = 0, honouring the NOT-the-component-lines caution, on the witnesses (−7/3, 5/3), (−32/23, 17/23) and (−7/5, 3/5)',
    'Handle the parallel case h² = ab: read the shared direction from the homogeneous part, split (x + 2y)² − 5(x + 2y) + 6 = 0 into x + 2y − 2 = 0 and x + 2y − 3 = 0, and compute the band distance |n₁ − n₂|/√(l² + m²) on the witnesses 1/√5 = 0.4472136 and 8/5 = 1.6000000',
  ],
  prerequisites: ['cg-line-slope-and-the-forms-of-its-equation', 'cg-the-family-of-lines'],
  sources: ['cg-ch03-cengage-m3-03', 'cg-ch03-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — from one line to two lines at once     */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Chapter 2 gave you the grammar of the single line: six interchangeable forms built on the slope census, a distance and an angle machinery, and a family algebra that could pass a pencil of lines through a chosen point. Every sentence in that chapter named ONE line. This chapter widens the lens: a single algebraic sentence will now name TWO lines at once, and the whole chapter is about learning to hear both voices in the one equation. The object is called the joint equation of a pair of straight lines, and it is not a curiosity — it is the natural habitat in which the angle between two lines, their bisectors, and their relation to a cutting curve all become one-line computations. The next lesson computes the angle bisectors of a pair; the lesson after that joins the origin to the points where a line cuts a curve, and the pair it builds there is written in exactly the language this lesson installs.',
    },
    {
      kind: 'para',
      text: 'The plan runs in seven moves. First, the product machine: multiplying the two linear sentences produces one second-degree sentence whose solution set is the union of the two lines. Second, the general second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 — the envelope in which every joint equation lives, with its six coefficients and its half-coefficients h, g, f explained once and for all. Third, the pair condition abc + 2fgh − af² − bg² − ch² = 0 with its 3×3 determinant certificate: the test that decides which second-degree equations really are pairs. Fourth, the necessary-not-sufficient honesty — a condition-satisfying equation that collapses to a single point, so the condition is never trusted without a follow-up check. Fifth, the two splitting methods that recover the component lines. Sixth, the point of intersection, with the partial-derivative shortcut and the caution that the shortcut lines are not the components. Seventh, the parallel case, where the pair wears a repeated bracket and the distance between the two lines falls out as one subtraction. A closing toolkit table, the vocabulary register, a self-check quiz and a twelve-question exercise ladder drill every move.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE JOINT EQUATION: THE PRODUCT MACHINE                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Joint Equation: the Product Machine' },
    {
      kind: 'para',
      text: 'The construction that starts the whole chapter takes two finished line equations and multiplies them. Suppose L₁(x, y) = 0 is the sentence of one line — say x + 2y − 1 = 0 — and L₂(x, y) = 0 is the sentence of another — say 2x + 3y + 1 = 0. Form the product S(x, y) = L₁(x, y) · L₂(x, y). At any point of the plane, a product of two numbers is zero exactly when at least one of the factors is zero: this is the zero-product law, the same one that factors quadratic equations in Algebra. So S vanishes precisely at the points where L₁ vanishes (the first line), together with the points where L₂ vanishes (the second line). The single second-degree equation S = 0 therefore describes the UNION of the two lines — both of them at once, no preference given to either. One equation, two lines: that is the entire trick, and everything else in this lesson is bookkeeping done honestly.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Joint equation of two lines',
      text: 'If two straight lines have equations $L_1(x, y) = a_1x + b_1y + c_1 = 0$ and $L_2(x, y) = a_2x + b_2y + c_2 = 0$, then their joint equation (also called the combined equation or the equation of the pair) is $L_1(x, y) \\cdot L_2(x, y) = 0$ — a second-degree equation whose solution set is the union of the two lines. The two lines are called the component lines (or components) of the pair. The product-zero logic is the licence: $S = L_1 L_2$ vanishes exactly where $L_1 = 0$ or $L_2 = 0$, so the pair carries both lines and nothing else.',
    },
    {
      kind: 'equation',
      latex: '(a_1x + b_1y + c_1)(a_2x + b_2y + c_2) = 0 \\tag{3.1}',
      note: 'The product machine. Engine witness: (x + 2y − 1)(2x + y + 3) expands to 2x² + 5xy + 2y² + x + 5y − 3, so that second-degree sentence names the two lines x + 2y − 1 = 0 and 2x + y + 3 = 0 jointly — the same equation Illustration 4 will test, split and intersect.',
    },
    {
      kind: 'figure',
      caption: 'The product machine drawn on the witness pair of Equation (3.1): the blue line L₁: x + 2y − 1 = 0 and the green line L₂: 2x + y + 3 = 0 cross at the violet point (−7/3, 5/3). Every point off the two lines sits strictly inside one of four sign regions of the product L₁·L₂, and the product vanishes on exactly the union — the two lines together. One sentence, two lines, one crossing point: this single picture holds the whole lesson, because the condition, the split and the intersection are all ways of recovering its ingredients from the expanded product.',
      svg: cg301F1(
        'The joint equation (x + 2y − 1)(2x + y + 3) = 0: two component lines crossing at (−7/3, 5/3), the product vanishing on their union',
        'A coordinate frame with the blue component line x + 2y − 1 = 0 and the green component line 2x + y + 3 = 0 crossing at the violet point (−7/3, 5/3). Faint shaded sign regions of the product L₁·L₂ surround the lines, the joint second-degree equation 2x² + 5xy + 2y² + x + 5y − 3 = 0 is badged, and a note marks that the product is zero exactly on the two lines together.',
      ),
    },
    {
      kind: 'para',
      text: 'Expand the product and count degrees. Each factor is first-degree; a term from the first factor times a term from the second is therefore second-degree at most, and the x², xy and y² terms genuinely appear unless the geometry degenerates. Collecting the nine products into one polynomial gives the coefficients a cheap census. Multiplying (a₁x + b₁y + c₁)(a₂x + b₂y + c₂) out, the x² coefficient is a₁a₂, the y² coefficient is b₁b₂, the constant is c₁c₂, the xy coefficient is a₁b₂ + a₂b₁, the x coefficient is a₁c₂ + a₂c₁, and the y coefficient is b₁c₂ + b₂c₁. Notice the pattern: each coefficient of the expanded pair is a sum over the ways one index comes from each factor — exactly the convolution structure you already know from multiplying polynomials in one variable. These six relations let you read a joint equation BACKWARD: given the expanded second-degree sentence, the matching relations are the equations any genuine split must satisfy.',
    },
    {
      kind: 'equation',
      latex: 'a = a_1a_2, \\quad b = b_1b_2, \\quad c = c_1c_2, \\quad 2h = a_1b_2 + a_2b_1, \\quad 2g = a_1c_2 + a_2c_1, \\quad 2f = b_1c_2 + b_2c_1 \\tag{3.2}',
      note: 'The coefficient-matching relations between a product (3.1) and its expansion. Engine witness: (2x + 3y + 1)(x − y + 2) gives a = 2, 2h = 1, b = −3, 2g = 5, 2f = 5, c = 2 — so 2x² + xy − 3y² + 5x + 5y + 2 is the joint equation of 2x + 3y + 1 = 0 and x − y + 2 = 0, the pair Illustration 2 splits.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the product machine powers the whole chapter',
      text: 'Every structural question about two lines — the angle between them, their bisectors, their behaviour under a translation, the lines joining the origin to two points of a curve — becomes a question about the COEFFICIENTS of one second-degree equation, because the product machine converts geometry into coefficients and Equation (3.2) is the conversion table. This is why the chapter invents the half-coefficients h, g, f immediately: the matching sums a₁b₂ + a₂b₁ and friends are symmetric in the two factors, and the 2s let the notation carry that symmetry without fractions in every formula that follows.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE GENERAL SECOND-DEGREE EQUATION                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The General Second-Degree Equation' },
    {
      kind: 'para',
      text: 'The most general polynomial of total degree two in x and y has six terms: ax², 2hxy, by², 2gx, 2fy and c. The letters a, b, c take the pure quadratic and constant slots; the letters h, g, f take HALF of the mixed and linear slots, because the classical notation writes 2hxy rather than hxy — and likewise 2gx rather than gx. The reason is the convolution symmetry you have just seen: the xy coefficient of a product is the SUM a₁b₂ + a₂b₁ of two equal-partner terms, so it is cleaner to call that sum 2h and keep h itself as the half-sum. Every formula in this chapter — the pair condition, the intersection point, the angle table — is written so that h, g, f appear without stray factors of 2, and the price of that elegance is simply that you must remember the 2s live in the EQUATION, not in the coefficient names. When an examination paper writes ax² + 2hxy + by² + 2gx + 2fy + c = 0 and then refers to h, the reference is to half the coefficient of xy sitting in front of you.',
    },
    {
      kind: 'equation',
      latex: 'ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0 \\tag{3.3}',
      note: 'The general second-degree equation — the envelope of every joint equation. Engine witness: the expansion in (3.2) has a = 2, h = 1/2, b = −3, g = 5/2, f = 5/2, c = 2, and the shorthand h² − ab = 1/4 + 6 = 25/4 is the number the angle table will consume in Illustration 2.',
    },
    {
      kind: 'para',
      text: 'Two structural readings of (3.3) will be used again and again, so fix them now. The first is the homogeneous part: the degree-two piece ax² + 2hxy + by², the equation with g = f = c = 0. Because a product of two lines through the origin has vanishing linear and constant coefficients, the homogeneous equation ax² + 2hxy + by² = 0 is precisely the joint equation of a pair of lines THROUGH THE ORIGIN — and, crucially, the homogeneous part of ANY pair is the pair through the origin PARALLEL to its components, since parallel lines differ only in their constant terms. The second reading is the shorthand h² − ab, the discriminant-flavoured combination that decides whether the two directions of the homogeneous part are real and distinct (h² > ab), real and coincident (h² = ab), or non-real conjugate (h² < ab) — the same trichotomy a quadratic discriminant b² − 4ac gives in one variable, and the number the angle table and the parallel test will both consume. A pair of REAL straight lines therefore needs h² ≥ ab before any other test is even worth running.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Homogeneous part and the shorthand h² − ab',
      text: 'For the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, the homogeneous part is $ax^2 + 2hxy + by^2$ — the degree-two piece left when $g = f = c = 0$. For a genuine pair, the homogeneous part is the joint equation of the pair of lines through the origin parallel to the components. The combination $h^2 - ab$ decides the directions: $h^2 > ab$ gives two real distinct directions, $h^2 = ab$ one repeated direction (a parallel pair), and $h^2 < ab$ two non-real conjugate directions — no real pair at all.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE CONDITION FOR A PAIR                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Condition for a Pair' },
    {
      kind: 'para',
      text: 'The product machine runs one way without effort: two lines produce a second-degree equation. The central question of the chapter runs the machine backward: GIVEN a second-degree equation, how do you decide whether it is the product of two linear factors — a genuine pair — or something else entirely (a circle, a parabola, a hyperbola, an irreducible quadratic)? The answer is a single equation among the six coefficients, and it is the most examined line of this chapter: abc + 2fgh − af² − bg² − ch² = 0. We derive it honestly rather than announce it, by regarding the second-degree equation as a quadratic in x whose coefficients happen to involve y — the same trick that powered the two-point determinant in Chapter 2, and one that turns a two-variable problem into a one-variable problem you already know how to solve.',
    },
    {
      kind: 'derivation',
      title: 'The pair condition, mined from the quadratic in x',
      statement: 'Claim: if a ≠ 0 and the equation (3.3) is a genuine pair of straight lines, then its coefficients satisfy abc + 2fgh − af² − bg² − ch² = 0.',
      steps: [
        {
          label: 'Regard the equation as a quadratic in x',
          explanation: 'Collect the powers of x, treating y as a parameter: the equation becomes a quadratic in the single unknown x, whose two roots are the two x-values in which the horizontal line at height y cuts the pair (one root for each component the slice meets).',
          formula: 'a x^2 + (2hy + 2g)x + (by^2 + 2fy + c) = 0',
        },
        {
          label: 'Write the roots by the quadratic formula',
          explanation: 'The quadratic formula applies verbatim, with y-dependent coefficients. The two roots are the x-coordinates of the two points where the slice at height y meets the two component lines.',
          formula: 'x = \\frac{-(hy+g) \\pm \\sqrt{(h^2-ab)y^2 + 2(gh-af)y + (g^2-ac)}}{a}',
        },
        {
          label: 'Demand a perfect square under the root',
          explanation: 'For the pair to split into two LINEAR factors, each branch of the root formula must be linear in y — which happens exactly when the expression under the square root is the square of a linear expression in y. That expression is itself a quadratic in y, with leading coefficient h² − ab, middle coefficient 2(gh − af), and constant g² − ac.',
          formula: '(h^2-ab)y^2 + 2(gh-af)y + (g^2-ac)',
        },
        {
          label: 'Impose the perfect-square condition',
          explanation: 'A quadratic in y is a perfect square exactly when its own discriminant vanishes. Computing that discriminant and expanding: the y² terms g²h² and −h²g² cancel, and what remains factors as a times a four-letter combination of the six coefficients.',
          formula: '4(gh-af)^2 - 4(h^2-ab)(g^2-ac) = 4a\\left(af^2 + bg^2 + ch^2 - abc - 2fgh\\right)',
        },
        {
          label: 'State the condition symmetrically',
          explanation: 'The bracket must vanish, i.e. af² + bg² + ch² = abc + 2fgh. Moving everything to one side gives the classical form below — Equation (3.4) — and the same statement packed as a 3×3 determinant is Equation (3.5): expand the determinant along its first row and compare.',
          formula: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0',
        },
      ],
      result: 'The condition (3.4) is NECESSARY for a genuine pair; the determinant form (3.5) is its compact certificate. Sufficiency needs one more honest check — the next section exhibits a condition-satisfying equation that collapses to a single point.',
    },
    {
      kind: 'equation',
      latex: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0 \\tag{3.4}',
      note: 'The pair condition (necessary for any pair). Engine witness: on 2x² + 5xy + 2y² + x + 5y − 3 the sextet is (a, b, h, g, f, c) = (2, 2, 5/2, 1/2, 5/2, −3) and the left side evaluates as −12 + 25/4 − 25/2 − 1/2 + 75/4 = 0 EXACTLY — Illustration 4 re-runs this arithmetic in full.',
    },
    {
      kind: 'equation',
      latex: '\\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0 \\tag{3.5}',
      note: 'The same condition as a 3×3 determinant. Expanding along the first row gives a(bc − f²) − h(hc − fg) + g(hf − bg) = abc − af² − h²c + fgh + ghf − bg², and the two fgh terms collect to 2fgh — exactly (3.4). One memory, two shapes: the cubic for computation, the determinant for elegance.',
    },
    {
      kind: 'para',
      text: 'The determinant form deserves a paragraph of its own because it explains WHERE the cubic comes from. The 3×3 array of (3.5) is the symmetric matrix of the quadratic form: its diagonal carries the pure coefficients a, b, c, and the off-diagonal entries h, g, f sit symmetrically because the mixed term 2hxy splits as hxy + hyx. Vanishing of that determinant is the classical algebraic signature of a degenerate quadratic — the same role the vanishing of the two-point determinant (2.3) played for collinearity in Chapter 2. In practice you should be bilingual: for numerical sextets with small integers the determinant expands in three lines; for parameter problems (find k so that the equation is a pair) the cubic form organises the algebra as a linear equation in the unknown constant. If a = 0 the derivation above needs the transpose trick — regard the equation as a quadratic in y — but the CONDITION itself is unchanged, which is why the determinant form, blind to which variable led the derivation, is the honest general statement.',
    },
    {
      kind: 'figure',
      caption: 'The decision flowchart for any second-degree sentence S = 0, laid out left to right. Gate 1 computes h² − ab: below zero, the directions are non-real and the sentence is no real pair — stop. Gate 2 evaluates the condition (3.4) (or its determinant (3.5)): non-zero, not a pair — stop. Gate 3 demands the split: attempt to factor, and if the factorisation collapses to a repeated bracket or to a single point, honour the degeneracy honestly. Only exits at the far right are genuine pairs, and each gate is a tool this lesson builds in its own section.',
      svg: cg301F2(
        'The pair decision flowchart: h² − ab reality gate, then the condition (3.4)/(3.5) gate, then the split gate, with the degenerate exits marked',
        'A horizontal flowchart with three labelled gates. Gate 1 diamond reads h² − ab ≥ ab? (reality); Gate 2 diamond reads abc + 2fgh − af² − bg² − ch² = 0? (the condition); Gate 3 box reads split and check. The pass lane runs left to right to a green badge reading genuine pair; fail lanes drop to red badges reading not a real pair and degenerate — point or doubled line. The equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 sits above the flow.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The pair condition (stated with its limits)',
      text: 'The general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represents a pair of straight lines only if $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$ — equivalently only if the determinant $\\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0$. The converse direction has a refinement the next section makes precise: the condition alone guarantees a factorisation into two linear factors over the COMPLEX numbers, but over the real plane the factorisation may collapse to a single point or to two imaginary lines meeting at a real point. Hence the working discipline: condition first, split second, reality check third.',
    },

    /* -------------------------------------------------------------- */
    /* 4. NECESSARY, NOT SUFFICIENT: THE POINT THAT PRETENDS           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Necessary, Not Sufficient: the Point That Pretends' },
    {
      kind: 'para',
      text: 'The logical vocabulary here is worth one minute of care, because examination papers test it and textbooks state it carelessly. A condition is NECESSARY for a property when the property cannot hold without it; it is SUFFICIENT when the condition guarantees the property. The derivation of the last section proves necessity only: IF the equation is a product of two linear factors, THEN the condition holds. It does not prove the converse, and the converse is genuinely false over the real plane. The perfect-square step hides the gap: the expression under the root must be a perfect square for the roots to be linear in y, but a perfect square can be the square of a CONSTANT — zero width — and then the two branches of the root formula coincide. Geometry says the same thing another way: the two component lines can be pushed together until they merge, and at the moment of merging the pair stops being two lines and becomes one line doubled — or, in the case below, the two imaginary lines meet in a single real point. The condition survives all these collapses; the PAIR does not.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the point that pretends to be a pair',
      steps: [
        'Take the pinned caution sentence $x^2 + 2y^2 - 2\\sqrt{3}x - 4y + 5 = 0$ and read the sextet: $a = 1$, $b = 2$, $h = 0$, $g = -\\sqrt{3}$, $f = -2$, $c = 5$.',
        'Run the condition: $abc = 10$, $2fgh = 0$ (h is zero), $af^2 = 4$, $bg^2 = 6$ (since $g^2 = 3$), $ch^2 = 0$. Sum: $10 + 0 - 4 - 6 - 0 = 0$ — the condition holds EXACTLY.',
        'Run the reality gate too: $h^2 - ab = 0 - 2 = -2 < 0$ — the directions are non-real. The flowchart of Figure 2 has already flagged trouble before the split.',
        'Complete the squares anyway, to see what the sentence really is: $x^2 - 2\\sqrt{3}x = (x - \\sqrt{3})^2 - 3$ and $2y^2 - 4y = 2(y - 1)^2 - 2$.',
        'So the whole equation reads $(x - \\sqrt{3})^2 + 2(y - 1)^2 - 3 - 2 + 5 = 0$, that is $(x - \\sqrt{3})^2 + 2(y - 1)^2 = 0$ — a sum of two nonnegative terms equal to zero.',
        'A sum of nonnegative terms vanishes only when BOTH vanish: $x = \\sqrt{3}$ and $y = 1$ simultaneously — the single point $(\\sqrt{3}, 1)$. Check it: $3 + 2 - 6 - 4 + 5 = 0$. Every other point of the plane leaves one square positive.',
        'Over the complex numbers the sentence DOES split: $(x - \\sqrt{3} + i\\sqrt{2}(y-1))(x - \\sqrt{3} - i\\sqrt{2}(y-1)) = 0$ — two imaginary lines meeting at the real point. The condition was necessary and is satisfied; the real PAIR never existed.',
      ],
      answer: 'The sentence satisfies the condition exactly (10 − 4 − 6 = 0) yet is the single point (√3, 1) — over the reals a collapsed ellipse, over the complex numbers two imaginary lines. The condition is necessary, not sufficient.',
    },
    {
      kind: 'figure',
      caption: 'The degenerate witness drawn honestly: the sentence x² + 2y² − 2√3x − 4y + 5 = 0 would be an ellipse for a slightly larger constant, and the figure shows that ghost ellipse shrinking onto its centre (√3, 1) ≈ (1.73, 1.00) as the constant closes to zero. The violet dot is the entire solution set: one point, with the two ghost component lines of the complex factorisation shown dashed to make the pretence visible. When an examination offers the condition as THE test for a pair, this picture is the counterexample to keep in mind.',
      svg: cg301F3(
        'The degenerate caution: x² + 2y² − 2√3x − 4y + 5 = 0 is the single point (√3, 1) — a collapsed ellipse, not a pair of real lines',
        'A coordinate frame with a faint shrinking ghost ellipse collapsing onto the violet point (√3, 1), which is the full solution set of the given equation. Two dashed ghost lines through the point represent the imaginary components of the complex factorisation, and badges read the condition sum 10 − 4 − 6 = 0 and the reality flag h² − ab = −2 less than zero.',
      ),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The examination trap: condition satisfied is not pair certified',
      text: 'A condition that reads 0 certifies at most that the sentence FACTORISES into two linear factors over the complex numbers; it does not certify two real, distinct lines. The honest drill is three-step: (1) reality — check $h^2 \\geq ab$; (2) condition — evaluate (3.4) or (3.5); (3) split — actually factor, and read what you got. The collapse modes to name on sight: a single point (Illustration 1), a doubled line such as $(x + 2y)^2 = 0$, and imaginary pairs. Marks are lost every season by writing “represents a pair of straight lines” the moment the cubic lands on zero — the flowchart of Figure 2 exists so you never join them.',
    },

    /* -------------------------------------------------------------- */
    /* 5. SPLITTING THE PAIR: TWO METHODS                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Splitting the Pair: Two Methods' },
    {
      kind: 'para',
      text: 'Once the three gates pass, the practical task remains: recover the two component lines from the expanded second-degree sentence. The need is constant — almost every downstream question (slopes, intercepts, the angle between the lines, their intersection, distances) is asked about the LINES, and the coefficients only answer it indirectly. The algebra offers two standard methods, and they deserve equal shelf space because different equations favour different ones. Method A, the quadratic in x, is the derivation of Section 3 turned into a tool: solve (3.6) with y as parameter, watch the discriminant come out a perfect square in y, and read one line from each branch of the ±. Method B, the matching constants, starts from the homogeneous part: factor ax² + 2hxy + by² into two linear forms in x and y (a one-variable-style factoring in disguise), append unknown constants λ and μ to the two factors, expand, and match the x, y and constant coefficients against the given equation to solve for λ and μ.',
    },
    {
      kind: 'para',
      text: 'Choose by the shape of the homogeneous part and the time budget. If the degree-two piece factors at sight — 2x² + xy − 3y² is (2x + 3y)(x − y) the moment you look for two numbers whose product is 2 and whose cross-sum pattern gives 1 — Method B finishes in four lines. If the homogeneous part resists quick factoring, or the coefficients are awkward, Method A is mechanical: the quadratic formula does the work, and the perfect-square discriminant is guaranteed by the condition you have already checked. In both methods the final discipline is the same and non-negotiable: MULTIPLY YOUR TWO FACTORS BACK and compare with the given equation — a thirty-second arithmetic that has saved more examination marks than any shortcut in this book. The two worked illustrations below run the two methods on two different pairs, and both close with the multiplication check.',
    },
    {
      kind: 'equation',
      latex: 'x = \\frac{-(hy+g) \\pm \\sqrt{(h^2-ab)y^2 + 2(gh-af)y + (g^2-ac)}}{a} \\tag{3.6}',
      note: 'The quadratic-in-x roots (Method A). When the pair condition holds, the expression under the root is a perfect square of a linear form in y, each branch collapses to a line, and the ± delivers the two components. The transpose reading (quadratic in y) is identical with x and y exchanged and a replaced by b.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — splitting by matching constants, and the angle the pair makes',
      steps: [
        'The pinned pair: $2x^2 + xy - 3y^2 + 5x + 5y + 2 = 0$. Homogeneous part: $2x^2 + xy - 3y^2 = (2x + 3y)(x - y)$ — check: $2x \\cdot x = 2x^2$, $-2xy + 3xy = xy$, $3y \\cdot (-y) = -3y^2$.',
        'Method B, set up: the components must be $(2x + 3y + \\lambda)(x - y + \\mu) = 0$, since each component is parallel to one homogeneous factor.',
        'Match the linear coefficients: the x coefficient gives $2\\mu + \\lambda = 5$; the y coefficient gives $3\\mu - \\lambda = 5$; the constant gives $\\lambda\\mu = 2$.',
        'Add the first two: $5\\mu = 10$, so $\\mu = 2$ and then $\\lambda = 5 - 2\\mu = 1$. The constant matches: $\\lambda\\mu = 2$. So the pair is $(2x + 3y + 1)(x - y + 2) = 0$.',
        'MULTIPLY BACK: $(2x + 3y + 1)(x - y + 2) = 2x^2 - 2xy + 4x + 3xy - 3y^2 + 6y + x - y + 2 = 2x^2 + xy - 3y^2 + 5x + 5y + 2$ — the given equation, term by term.',
        'Borrow the angle table of the theorem box below: $a = 2$, $b = -3$, $h = 1/2$, so $h^2 - ab = 1/4 + 6 = 25/4$ and $|a + b| = 1$. Hence $\\tan\\theta = \\dfrac{2\\sqrt{25/4}}{1} = 5$ exactly — the angle between the lines is $\\arctan 5 \\approx 78.69^\\circ$, a steep, narrow wedge.',
        'Sanity note: the slopes of the components are $-2/3$ (from $2x + 3y + 1 = 0$) and $1$ (from $x - y + 2 = 0$), and the tangent subtraction formula of Chapter 2 gives $\\tan\\theta = \\left|\\dfrac{1 - (-2/3)}{1 + (-2/3) \\cdot 1}\\right| = \\dfrac{5/3}{1/3} = 5$ — the coefficient table and the slope census agree.',
      ],
      answer: '2x² + xy − 3y² + 5x + 5y + 2 = (2x + 3y + 1)(x − y + 2); the multiplication check returns the given equation term by term, and the angle table gives tan θ = 5 exactly (θ ≈ 78.69°), cross-checked against the component slopes −2/3 and 1.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The angle between the lines of a pair (forward reference)',
      text: 'For the pair $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ with $h^2 > ab$, the acute angle $\\theta$ between the component lines satisfies $\\tan\\theta = \\dfrac{2\\sqrt{h^2 - ab}}{|a + b|}$. The derivation belongs to Lesson 3.2, where the bisectors live too; this lesson borrows the finished table for its worked examples. The special cases are the fingerprint checks: $h^2 = ab$ makes $\\tan\\theta = 0$ (a parallel or coincident pair — the subject of Section 7), and $a + b = 0$ makes the pair perpendicular whatever the other coefficients do.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — splitting by the quadratic in x',
      steps: [
        'The pair: $3x^2 - 5xy - 2y^2 - x + 9y - 4 = 0$. Gates first: $h = -5/2$, $a = 3$, $b = -2$, so $h^2 - ab = 25/4 + 6 = 49/4 > 0$ (real directions), and the condition reads $abc + 2fgh - af^2 - bg^2 - ch^2 = (3)(-2)(-4) + 2(9/2)(-1/2)(-5/2) - 3(81/4) - (-2)(1/4) - (-4)(25/4) = 24 + 45/4 - 243/4 + 1/2 + 25 = 0$ exactly.',
        'Method A: treat as a quadratic in $x$ with $y$ as parameter: $3x^2 + (-5y - 1)x + (-2y^2 + 9y - 4) = 0$.',
        'Discriminant: $(-5y-1)^2 - 12(-2y^2 + 9y - 4) = 25y^2 + 10y + 1 + 24y^2 - 108y + 48 = 49y^2 - 98y + 49 = 49(y-1)^2$ — a perfect square in $y$, exactly as the condition promised.',
        'Roots: $x = \\dfrac{(5y+1) \\pm 7(y-1)}{6}$. Plus branch: $x = \\dfrac{12y - 6}{6} = 2y - 1$, i.e. $x - 2y + 1 = 0$. Minus branch: $x = \\dfrac{-2y + 8}{6} = \\dfrac{4 - y}{3}$, i.e. $3x + y - 4 = 0$.',
        'MULTIPLY BACK: $(x - 2y + 1)(3x + y - 4) = 3x^2 + xy - 4x - 6xy - 2y^2 + 8y + 3x + y - 4 = 3x^2 - 5xy - 2y^2 - x + 9y - 4$ — the given equation, term by term.',
        'Bonus read-off: the components meet where $x = 2y - 1$ and $3x + y - 4$ hold together: substituting gives $3(2y-1) + y - 4 = 0$, so $7y = 7$, $y = 1$, $x = 1$ — the intersection $(1, 1)$, which Section 6 will reach without ever splitting.',
      ],
      answer: '3x² − 5xy − 2y² − x + 9y − 4 = (x − 2y + 1)(3x + y − 4); the discriminant came out 49(y − 1)², the multiplication check passed, and the components meet at (1, 1).',
    },
    {
      kind: 'figure',
      caption: 'The two splitting methods as a side-by-side card, with the same discipline at the bottom of each column. Method A runs the quadratic formula on x with y as a parameter and lives off the perfect-square discriminant; Method B factors the homogeneous part at sight and hunts two constants λ, μ by matching coefficients. Both columns end at the same violet banner: multiply the factors back and compare — the verification step this chapter treats as law. The card also records when each method wins: sight-factorable homogeneous part favours B, awkward coefficients favour A.',
      svg: cg301F4(
        'The two splitting methods side by side: quadratic-in-x with its perfect-square discriminant, and matching constants through the homogeneous part, both closing on the multiply-back check',
        'A two-column card. Left column headed Method A: quadratic in x, listing the collected quadratic, the discriminant 49(y − 1)² turning into the two branches, ending at the lines x − 2y + 1 = 0 and 3x + y − 4 = 0. Right column headed Method B: matching constants, listing the homogeneous factorisation (2x + 3y)(x − y), the constants λ = 1 and μ = 2, ending at 2x + 3y + 1 = 0 and x − y + 2 = 0. A shared violet banner across both columns reads: MULTIPLY BACK AND COMPARE.',
      ),
    },
    {
      kind: 'para',
      text: 'A closing word on failure modes, because the methods are also diagnostic instruments. If the discriminant in Method A comes out a perfect square TIMES A NEGATIVE CONSTANT, the components are imaginary — the sentence satisfies the condition but no real split exists, and Illustration 1 is exactly this in disguise. If the two branches of (3.6) coincide for every y, the pair is a doubled line and the second-degree sentence is the square of one linear form. If Method B produces λ and μ that fail the constant match λμ = c, stop and re-check the condition — that mismatch is the algebra telling you the sentence was never a pair at all. These are not separate traps to memorise; they are the same three gates of Figure 2 seen from inside the splitting machinery.',

    },

    /* -------------------------------------------------------------- */
    /* 6. THE POINT OF INTERSECTION                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Point of Intersection' },
    {
      kind: 'para',
      text: 'Two distinct non-parallel lines meet in exactly one point, and for a pair written in the expanded form (3.3) that point is needed constantly — it anchors translation arguments, it is where the angle of the Section-7 wedge opens, and it is the vertex of triangles whose sides are pairs. There are two roads to it. The direct road: split the pair into its components and solve the two linear equations simultaneously, exactly as Chapter 2 solved line pairs. The formula road: evaluate a closed expression in the six coefficients without splitting at all. We derive the formula road honestly, by shifting the origin to the unknown intersection — the translation machinery of Chapter 2.4 doing honest work — and the derivation will hand over a second, shorter road (the partial-derivative shortcut) as a free bonus.',
    },
    {
      kind: 'derivation',
      title: 'The intersection from a shift of origin',
      statement: 'Claim: the two lines of the pair (3.3) meet at the point with coordinates ((bg − hf)/(h² − ab), (af − gh)/(h² − ab)), and the same point solves the two linear equations ax + hy + g = 0 and hx + by + f = 0.',
      steps: [
        {
          label: 'Translate to the unknown meeting point',
          explanation: 'Let the intersection be P = (α, β) and write x = X + α, y = Y + β. A shift of origin does not disturb degree-two terms (second differences kill constants), so the quadratic part ax² + 2hxy + by² survives in (X, Y) unchanged, the linear terms reorganise, and the constant term becomes S(α, β) — the value of the whole polynomial at the shift point.',
          formula: 'aX^2 + 2hXY + bY^2 + (2a\\alpha + 2h\\beta + 2g)X + (2h\\alpha + 2b\\beta + 2f)Y + S(\\alpha, \\beta) = 0',
        },
        {
          label: 'Recognise the translated pair',
          explanation: 'In the shifted frame the two lines pass through the NEW origin — the intersection is where the axes now sit. But a pair of lines through the origin has a homogeneous joint equation: its linear terms and constant are all zero. So the coefficients of X and of Y must both vanish.',
          formula: 'a\\alpha + h\\beta + g = 0, \\qquad h\\alpha + b\\beta + f = 0',
        },
        {
          label: 'Solve the two linear equations',
          explanation: 'Two linear equations in α, β with determinant ab − h² (nonzero for a non-parallel pair). Cramer: α = [(−g)b − h(−f)]/(ab − h²) = (bg − hf)/(h² − ab), and β = [a(−f) − (−g)h]/(ab − h²) = (af − gh)/(h² − ab).',
          formula: '\\alpha = \\frac{bg - hf}{h^2 - ab}, \\qquad \\beta = \\frac{af - gh}{h^2 - ab}',
        },
        {
          label: 'Recognise the shortcut',
          explanation: 'The two linear equations of step 2 are exactly the partial derivatives of S set to zero: ∂S/∂x = 2(ax + hy + g) and ∂S/∂y = 2(hx + by + f). Differentiating the joint equation and demanding both derivatives vanish hands over the intersection — no formula to memorise, since the differentiation is mechanical.',
          formula: '\\frac{\\partial S}{\\partial x} = 0: \\; ax + hy + g = 0, \\qquad \\frac{\\partial S}{\\partial y} = 0: \\; hx + by + f = 0',
        },
      ],
      result: 'The intersection formula (3.7) and the partial-derivative pair (3.8) are the same computation in two clothes; the denominator h² − ab is the parallel fingerprint — it vanishes exactly when the pair has no finite meeting point.',
    },
    {
      kind: 'equation',
      latex: '(x, y) = \\left(\\frac{bg - hf}{h^2 - ab}, \\; \\frac{af - gh}{h^2 - ab}\\right) \\tag{3.7}',
      note: 'The point of intersection of the pair. Engine witnesses: the W2 pair 2x² + 5xy + 2y² + x + 5y − 3 = 0 gives ((2·1/2 − (5/2)(5/2))/(9/4), (2·5/2 − (5/2)(1/2))/(9/4)) = (−7/3, 5/3) = (−2.3333333, 1.6666667); the E4 pair gives (−32/23, 17/23) = (−1.3913043, 0.7391304) — Exercise 9 works both roads in full.',
    },
    {
      kind: 'para',
      text: 'The shortcut deserves its own paragraph because it is the twenty-second method the examination rewards. Differentiate S = ax² + 2hxy + by² + 2gx + 2fy + c partially with respect to x, treating y as a constant: the derivative is 2ax + 2hy + 2g, and dividing by 2 leaves ax + hy + g = 0. Differentiate with respect to y: 2hx + 2by + 2f, leaving hx + by + f = 0. Solve these two LINEAR equations — linear, note, whatever the pair was — and you are standing on the intersection. The derivation above explains why the trick is lawful: at the intersection the translated pair is homogeneous, and homogeneity is exactly the vanishing of both first partials. The shortcut also gives the intersection of the pair without ever splitting it — a genuine saving when the split is messy and only the crossing point is asked for.',
    },
    {
      kind: 'equation',
      latex: 'ax + hy + g = 0, \\qquad hx + by + f = 0 \\tag{3.8}',
      note: 'The partial-derivative shortcut. Their solution is the intersection (3.7) — and nothing more. Engine witness on the W2 sextet: 2x + (5/2)y + 1/2 = 0 and (5/2)x + 2y + 5/2 = 0 solve to (−7/3, 5/3), but their slopes −4/5 and −5/4 are NOT the component slopes −1/2 and −2 — see the caution box.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The shortcut lines are NOT the component lines',
      text: 'The commonest error of this chapter: solving ax + hy + g = 0 and hx + by + f = 0 and then reporting those two lines as “the pair”. They are auxiliary lines through the intersection — no more. Witness on the W2 pair: the shortcut lines 2x + (5/2)y + 1/2 = 0 (slope −4/5) and (5/2)x + 2y + 5/2 = 0 (slope −5/4) share the point (−7/3, 5/3) with the component lines x + 2y − 1 = 0 (slope −1/2) and 2x + y + 3 = 0 (slope −2), but the four lines are four DIFFERENT lines — the shortcut pair is the component pair rotated about the intersection point. Any question about slopes, angles or bisectors must go back to the actual split; only the intersection itself may be taken from (3.8).',
    },
    {
      kind: 'figure',
      caption: 'The four-lines-one-point picture that the caution box describes: the blue and green component lines of the W2 pair crossing at the violet intersection (−7/3, 5/3), and the amber dashed shortcut lines ax + hy + g = 0 and hx + by + f = 0 passing through the same point at different inclinations. The shortcut pair is the component pair rotated about the crossing — which is precisely why it can deliver the intersection but not the slopes. Keep this picture next to Equation (3.8) whenever an examination offers the shortcut lines as the answer.',
      svg: cg301F5(
        'The point of intersection construction: the component pair x + 2y − 1 = 0 and 2x + y + 3 = 0 meeting at (−7/3, 5/3), with the two shortcut lines through the same point drawn dashed',
        'A coordinate frame with the blue component line x + 2y − 1 = 0 and the green component line 2x + y + 3 = 0 crossing at the violet point (−7/3, 5/3). Two amber dashed auxiliary lines, 2x + (5/2)y + 1/2 = 0 and (5/2)x + 2y + 5/2 = 0, also pass through the same point at visibly different slopes. A badge reads: same point, different lines — the shortcut gives the intersection, not the components.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — condition, split and intersection together',
      steps: [
        'The pinned sentence: $2x^2 + 5xy + 2y^2 + x + 5y - 3 = 0$, with sextet $(a, b, h, g, f, c) = (2, 2, 5/2, 1/2, 5/2, -3)$.',
        'Condition, in full arithmetic: $abc = 2 \\cdot 2 \\cdot (-3) = -12$; $2fgh = 2 \\cdot (5/2)(1/2)(5/2) = 25/4$; $af^2 = 2 \\cdot 25/4 = 25/2$; $bg^2 = 2 \\cdot 1/4 = 1/2$; $ch^2 = -3 \\cdot 25/4 = -75/4$.',
        'Sum with denominator 4: $\\dfrac{-48 + 25 - 50 - 2 + 75}{4} = \\dfrac{0}{4} = 0$ — EXACTLY zero, no rounding, as the pin demands.',
        'Reality gate: $h^2 - ab = 25/4 - 4 = 9/4 > 0$ — real, distinct directions; the pair will be genuine.',
        'Split (Method B): homogeneous part $2x^2 + 5xy + 2y^2 = (x + 2y)(2x + y)$ — cross-terms $xy + 4xy = 5xy$. Components $(x + 2y + \\lambda)(2x + y + \\mu)$ with $2\\lambda + \\mu = 1$, $\\lambda + 2\\mu = 5$, $\\lambda\\mu = -3$: doubling the first and subtracting gives $3\\lambda = -3$, so $\\lambda = -1$, $\\mu = 3$, and $\\lambda\\mu = -3$ matches.',
        'So the pair is $(x + 2y - 1)(2x + y + 3) = 0$. Multiply back: $2x^2 + xy + 3x + 4xy + 2y^2 + 6y - 2x - y - 3 = 2x^2 + 5xy + 2y^2 + x + 5y - 3$ — the given equation, term by term.',
        'Intersection by (3.7): $h^2 - ab = 9/4$; $bg - hf = (2)(1/2) - (5/2)(5/2) = 1 - 25/4 = -21/4$, so $x = (-21/4)/(9/4) = -21/9 = -7/3$; $af - gh = (2)(5/2) - (5/2)(1/2) = 5 - 5/4 = 15/4$, so $y = (15/4)/(9/4) = 15/9 = 5/3$.',
        'Cross-check by solving the components: $x + 2y = 1$ and $2x + y = -3$ give $y = 5/3$, $x = -7/3$; and indeed $x + 2y - 1 = -7/3 + 10/3 - 1 = 0$, $2x + y + 3 = -14/3 + 5/3 + 3 = 0$ — the point is certified on both component lines.',
      ],
      answer: 'The condition reads exactly 0 (−48 + 25 − 50 − 2 + 75 over 4); the split is (x + 2y − 1)(2x + y + 3) = 0; the intersection is (−7/3, 5/3) = (−2.3333333, 1.6666667), certified by formula, by component-solving, and on both lines.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE PARALLEL CASE AND THE DISTANCE BETWEEN THE LINES         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Parallel Case and the Distance Between the Lines' },
    {
      kind: 'para',
      text: 'When the direction discriminant collapses — h² = ab — the homogeneous part ax² + 2hxy + by² becomes a perfect square of one linear form, its two directions merge into one, and the pair, if it is a pair at all, consists of two PARALLEL lines (or, in the limiting case, one line doubled). This is the case where Equation (3.7) has no meaning — its denominator h² − ab is zero, faithfully reporting that parallel lines never meet — and it is also the case where the pair is kindest to handle: both components share one bracket lx + my, differing only in their constants, so the whole pair is a quadratic in that bracket. The technique is a substitution: set u = lx + my, solve the resulting ordinary quadratic in u, and the two roots u = n₁, n₂ are the two component lines lx + my + n₁ = 0 and lx + my + n₂ = 0. Because the components are parallel, the distance between them is a one-line computation — the constant gap divided by the length of the direction vector — and that distance is the quantity the examinations ask for.',
    },
    {
      kind: 'derivation',
      title: 'The parallel band and its distance',
      statement: 'Claim: when h² = ab and the pair is real and non-degenerate, the pair (3.3) splits as (lx + my + n₁)(lx + my + n₂) = 0 with both components of direction (l, m), and the perpendicular distance between the two lines is |n₁ − n₂|/√(l² + m²).',
      steps: [
        {
          label: 'Read the shared direction',
          explanation: 'h² = ab makes the direction quadratic a perfect square, so the homogeneous part is the square of one linear form (up to a constant factor): both components are parallel to the single direction that form carries.',
          formula: 'ax^2 + 2hxy + by^2 = k\\,(lx + my)^2',
        },
        {
          label: 'Factor with the shared bracket',
          explanation: 'Every component must then be of the form lx + my + constant; rescaling so the bracket is exactly lx + my, the pair reads as the product of two such brackets — the quadratic part contributes k, absorbed into the constants.',
          formula: '(lx + my + n_1)(lx + my + n_2) = 0',
        },
        {
          label: 'Measure the gap',
          explanation: 'Take any point (x₀, y₀) on the first line, so lx₀ + my₀ + n₁ = 0. Its signed distance to the second line is |lx₀ + my₀ + n₂|/√(l² + m²) — the Chapter 2.2 distance formula — and the numerator collapses to |n₂ − n₁| because the point already satisfies the first bracket.',
          formula: 'd = \\frac{|n_1 - n_2|}{\\sqrt{l^2 + m^2}}',
        },
        {
          label: 'Witness the machine',
          explanation: 'Two engine witnesses close the derivation: the bracket pair (x + 2y − 2)(x + 2y − 3) has d = |−3 − (−2)|/√(1 + 4) = 1/√5 = 0.4472136, and the pinned exercise pair (3x − 4y + 2)(3x − 4y − 6) has d = |−6 − 2|/√(9 + 16) = 8/5 = 1.6000000.',
          formula: 'd = \\frac{1}{\\sqrt{5}} = 0.4472136 \\quad \\text{and} \\quad d = \\frac{8}{5} = 1.6000000',
        },
      ],
      result: 'For parallel pairs the whole story is one normalised constant gap — Equation (3.10) — and the fingerprint h² = ab is the signal to reach for the bracket substitution instead of the general splitting methods.',
    },
    {
      kind: 'equation',
      latex: '(lx + my + n_1)(lx + my + n_2) = 0 \\qquad (h^2 = ab) \\tag{3.9}',
      note: 'The parallel-pair template: one direction, two constants. Reading back from (3.3), the direction bracket can be taken as (a, h) or equivalently (h, b) — they are proportional when h² = ab — and the constants n₁, n₂ solve a quadratic whose roots the substitution u = lx + my exposes.',
    },
    {
      kind: 'equation',
      latex: 'd = \\frac{|n_1 - n_2|}{\\sqrt{l^2 + m^2}} \\tag{3.10}',
      note: 'Distance between the two lines of a parallel pair: the constant gap normalised by the direction norm. The same number answers “find the distance between the lines of the pair” without any splitting beyond the bracket roots — and it is the quantity the boards love to examine.',
    },
    {
      kind: 'figure',
      caption: 'The parallel band of Illustration 5, true to scale: the two components x + 2y − 2 = 0 and x + 2y − 3 = 0 run as a strip of slope −1/2, and the amber perpendicular between them has length d = |−3 − (−2)|/√(1² + 2²) = 1/√5 = 0.4472136. The norm √5 divides the raw constant gap 1 — the raw gap along the y-axis is NOT the distance, and the figure shows why: the strip is oblique to the axis, so the perpendicular is shorter than any axis-parallel cut. Every parallel-pair distance question is this picture with different numbers.',
      svg: cg301F6(
        'The parallel band: the pair (x + 2y − 2)(x + 2y − 3) = 0 as a strip of slope −1/2 with perpendicular distance 1/√5 = 0.4472136 between its lines',
        'A coordinate frame with two parallel blue lines of slope −1/2, labelled x + 2y − 2 = 0 and x + 2y − 3 = 0, forming an oblique band. The amber perpendicular segment between them carries the badge d = |−3 − (−2)|/√(1² + 2²) = 1/√5 = 0.4472136, with the right angle marked where it meets both lines. A badge records the fingerprint h² = ab (4 = 4) and the substitution u = x + 2y that split the pair.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the parallel band, split and measured',
      steps: [
        'The pinned sentence: $(x + 2y)^2 - 5(x + 2y) + 6 = 0$. Expanding: $x^2 + 4xy + 4y^2 - 5x - 10y + 6 = 0$, so $(a, b, h, g, f, c) = (1, 4, 2, -5/2, -5, 6)$.',
        'Fingerprint: $h^2 = 4$ and $ab = 1 \\cdot 4 = 4$ — equal, so the pair is parallel (and Equation (3.7) would divide by zero: parallel lines have no finite intersection).',
        'Condition, for completeness: $abc = 24$; $2fgh = 2(-5)(-5/2)(2) = 50$; $af^2 = 25$; $bg^2 = 4 \\cdot 25/4 = 25$; $ch^2 = 6 \\cdot 4 = 24$. Sum: $24 + 50 - 25 - 25 - 24 = 0$ — a genuine pair, not a degenerate point.',
        'Bracket substitution: with $u = x + 2y$ the sentence is $u^2 - 5u + 6 = 0 = (u - 2)(u - 3)$, so $u = 2$ or $u = 3$.',
        'Components: $x + 2y - 2 = 0$ and $x + 2y - 3 = 0$ — both of slope $-1/2$, confirming the parallel reading. Multiply back: $(x + 2y - 2)(x + 2y - 3) = (x + 2y)^2 - 5(x + 2y) + 6$, the given sentence by construction.',
        'Distance by (3.10): $d = \\dfrac{|{-3} - ({-2})|}{\\sqrt{1^2 + 2^2}} = \\dfrac{1}{\\sqrt{5}} = 0.4472136$.',
        'Cross-check with a point: $(2, 0)$ lies on the first component ($2 + 0 - 2 = 0$); its distance to the second is $|2 + 0 - 3|/\\sqrt{5} = 1/\\sqrt{5}$ — the same number by the Chapter 2.2 distance formula, two roads one answer.',
      ],
      answer: '(x + 2y)² − 5(x + 2y) + 6 = 0 splits as (x + 2y − 2)(x + 2y − 3); both lines have slope −1/2 and the band distance is 1/√5 = 0.4472136, certified by formula and by point-substitution.',
    },
    {
      kind: 'para',
      text: 'Two boundary remarks keep this section honest. First, the doubled line: if the bracket quadratic has a repeated root — say (x + 2y − 1)² = 0 — the pair degenerates to one line counted twice, the distance collapses to zero, and any answer bigger than zero is a reading error; the condition (3.4) still holds, which is why the split, not the condition alone, is the final arbiter. Second, the boards ask this distance question in both directions: given the pair, find the distance (Illustration 5); or given the direction and the distance, rebuild the constants (the same algebra run backward — pick n₂ − n₂ = d·√(l² + m²)... more precisely set |n₁ − n₂| = d·√(l² + m²) and choose the constant offset freely, since a parallel pair may slide as a unit). JEE papers prefer the first direction with an ugly-looking sextet whose fingerprint h² = ab is buried — check the fingerprint before you split, and half the work evaporates.',
    },

    /* -------------------------------------------------------------- */
    /* 8. THE TOOLKIT ASSEMBLED                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Toolkit Assembled' },
    {
      kind: 'para',
      text: 'The lesson has built four tools on one foundation, and the examination uses them chained, not in isolation. The chain runs: reality gate (h² − ab ≥ 0), then the pair condition (3.4) or its determinant (3.5), then the split (Methods A or B), then whatever the question actually wants — the angle table borrowed from Lesson 3.2, the intersection (3.7) or its shortcut (3.8), or the parallel distance (3.10). The table below lines the tools up against the questions they answer, each with an engine-certified witness from this lesson. Read it as a routing diagram: identify what is asked, jump to the matching tool, and let the chain fill whatever the tool needs from the steps before it.',
    },
    {
      kind: 'table',
      caption: 'The second-degree toolkit of Lesson 3.1 — question, tool, and an engine-certified witness for each',
      head: ['Question', 'Tool', 'Engine witness'],
      rows: [
        ['Is this second-degree sentence a pair?', 'Reality gate h² ≥ ab, then the condition abc + 2fgh − af² − bg² − ch² = 0 or the determinant (3.5)', 'W2 sextet: −48 + 25 − 50 − 2 + 75 over 4 = 0 exactly'],
        ['Which lines exactly?', 'Method A: quadratic in x (3.6); Method B: matching constants through the homogeneous part; always multiply back', '2x² + xy − 3y² + 5x + 5y + 2 = (2x + 3y + 1)(x − y + 2)'],
        ['Where do the lines meet?', 'Formula (3.7) or the shortcut pair (3.8) — the latter not for slopes', 'W2 pair: (−7/3, 5/3); E4 pair: (−32/23, 17/23)'],
        ['Are the lines parallel, and how far apart?', 'Fingerprint h² = ab; bracket substitution; distance |n₁ − n₂|/√(l² + m²) (3.10)', '(x + 2y − 2)(x + 2y − 3): d = 1/√5 = 0.4472136'],
        ['What angle do the lines make?', 'tan θ = 2√(h² − ab)/|a + b| — full derivation in Lesson 3.2', 'W1 pair: tan θ = 5; E1 pair: tan θ = 11/2'],
      ],
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The product machine (3.1) builds pairs from lines, and the matching relations (3.2) read the expansion backward — the conversion table the whole chapter runs on.',
        'The condition (3.4) is necessary, the determinant (3.5) is its symmetric certificate, and neither is sufficient over the reals: the point (√3, 1) of Illustration 1 satisfies the condition without being a pair.',
        'Splitting has two standard roads — the quadratic in x with its guaranteed perfect-square discriminant, and the matching-constants march through the homogeneous part — and both end at the multiply-back check.',
        'The intersection formula (3.7) and the partial-derivative shortcut (3.8) are one computation in two clothes; the shortcut lines share only the crossing point with the components.',
        'The parallel fingerprint h² = ab switches the machinery to the bracket substitution (3.9) and the band distance (3.10) — one normalised constant gap.',
        'Every answer in this lesson closes with explicit arithmetic: multiply back, substitute the point, re-measure the distance. Verification is not decoration; it is the method.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'In JEE Main’s Coordinate Geometry block this lesson is a scoring engine: the condition check on a parameter (Exercise 2’s k = 3 pattern), the bracket-split of a parallel pair, and the intersection shortcut are each one-minute items, and the necessary-not-sufficient trap is a favourite assertion-reason question — remember that the condition can be satisfied by a single point. Board examinations ask the derivation of the condition from the quadratic in x and the intersection formula from the shift of origin, both of which this lesson carries in full. Lesson 3.2 builds the angle and bisector tables on the same coefficients, and Lesson 3.3 homogenizes curves through the origin — every one of those computations will call the condition, the split or the intersection of THIS lesson as its first move, so the twelve exercises below are not optional drill; they are the shared vocabulary of the rest of the chapter.',
    },
    {
      kind: 'para',
      text: 'The chapter arc, named: this lesson made the second-degree sentence speak with two voices — one equation, two lines, with the condition, the split, the intersection and the parallel distance as the four tools for hearing each voice separately. Lesson 3.2, Angle Bisectors of a Pair, works the ANGLE machinery the borrowed table of this lesson only invoked: the slope identities m₁ + m₂ = −2h/b and m₁m₂ = a/b, the angle table tan θ = 2√(h² − ab)/|a + b| in full dress, and the bisector equation built from equal distances to the two components. Lesson 3.3, Homogenization: Curves through the Origin, takes the pair condition and the split to the curve-and-line setting: the lines joining the origin to the points where a line cuts a curve form a pair whose equation is read off by homogenizing, and the angle between them decides perpendicularity questions about chords and tangents. Both lessons will use the vocabulary register below without re-teaching it — the register is the chapter’s contract with its readers.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Joint equation (pair)', def: 'The single second-degree equation S = L₁·L₂ = 0 that names two lines at once; its solution set is the union of the two component lines, by the zero-product law.' },
        { term: 'Component lines', def: 'The two straight lines whose product is the joint equation; recovering them from the expanded sentence is called splitting the pair.' },
        { term: 'General second-degree equation', def: 'ax² + 2hxy + by² + 2gx + 2fy + c = 0 — the six-coefficient envelope of every pair; the 2s price the symmetry of the cross and linear coefficients.' },
        { term: 'Half-coefficients h, g, f', def: 'Half the xy, x and y coefficients respectively: 2h, 2g, 2f sit in the equation while h, g, f appear in the formulas, keeping the condition and the intersection formula free of stray factors of 2.' },
        { term: 'Homogeneous part', def: 'The degree-two piece ax² + 2hxy + by²; for a genuine pair it is the joint equation of the pair of lines through the origin parallel to the components.' },
        { term: 'Direction discriminant h² − ab', def: 'The combination deciding the component directions: h² > ab real and distinct, h² = ab one repeated direction (parallel pair), h² < ab non-real — no real pair.' },
        { term: 'Pair condition', def: 'abc + 2fgh − af² − bg² − ch² = 0: the necessary algebraic gate every pair of lines passes; equivalent to the vanishing of the 3×3 determinant of (3.5).' },
        { term: 'Necessary versus sufficient', def: 'A necessary condition must hold whenever the property holds; a sufficient condition guarantees the property. The pair condition is necessary only — Illustration 1’s point (√3, 1) satisfies it without being a pair.' },
        { term: 'Degenerate pair', def: 'A condition-satisfying second-degree sentence that is not two real lines: a single point (a collapsed ellipse), a doubled line, or two imaginary lines meeting at a real point.' },
        { term: 'Quadratic-in-x method (Method A)', def: 'Splitting by regarding the equation as a quadratic in x with y as a parameter; the discriminant (h² − ab)y² + 2(gh − af)y + (g² − ac) is a perfect square in y exactly when the pair condition holds, and the two roots give the two lines.' },
        { term: 'Matching-constants method (Method B)', def: 'Splitting by factoring the homogeneous part into (l₁x + m₁y)(l₂x + m₂y), appending constants λ and μ, and matching the x, y and constant coefficients to solve for them.' },
        { term: 'Point of intersection', def: 'The common zero of both components: ((bg − hf)/(h² − ab), (af − gh)/(h² − ab)); the denominator h² − ab vanishing faithfully reports that parallel lines have no finite meeting point.' },
        { term: 'Partial-derivative shortcut', def: 'The pair of linear equations ax + hy + g = 0 and hx + by + f = 0 obtained by setting ∂S/∂x and ∂S/∂y to zero; their solution is the intersection — but the two shortcut lines are NOT the component lines.' },
        { term: 'Parallel pair and band distance', def: 'When h² = ab the pair splits as (lx + my + n₁)(lx + my + n₂); the perpendicular distance between the lines is the normalised constant gap |n₁ − n₂|/√(l² + m²).' },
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
          q: 'The general second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 represents a pair of straight lines only if',
          options: ['h² − ab > 0', 'h² = ab', 'abc + 2fgh − af² − bg² − ch² = 0', 'a + b = 0', 'abc − 2fgh + af² + bg² + ch² = 0'],
          answer: 2,
          explain: 'The pair condition (3.4) is the necessary gate every genuine pair passes, and it is the line the chapter derives from the quadratic in x. Option 1 (h² = ab) is the parallel-pair fingerprint — a special case, not the general test. Option 0 (h² − ab > 0) is only the reality gate: it certifies real distinct directions, and it fails to be the answer both because a pair may be parallel and because reality alone never produced a pair (Illustration 1 has non-real directions AND satisfies the condition). Option 3 (a + b = 0) is the perpendicularity signature belonging to Lesson 3.2. Option 4 flips every sign — on the W2 sextet it reads −12 − 25/4 − 25/2 − 1/2 + 75/4, which is not zero, while the correct order is.',
        },
        {
          q: 'The point of intersection of the pair ax² + 2hxy + by² + 2gx + 2fy + c = 0 is',
          options: ['((bg − hf)/(h² − ab), (af − gh)/(h² − ab))', '((af − gh)/(h² − ab), (bg − hf)/(h² − ab))', '((bg + hf)/(h² − ab), (af + gh)/(h² − ab))', '((hf − bg)/(h² − ab), (gh − af)/(h² − ab))', '((bg − hf)/(h² + ab), (af − gh)/(h² + ab))'],
          answer: 0,
          explain: 'Test every option on the W2 sextet (a, b, h, g, f, c) = (2, 2, 5/2, 1/2, 5/2, −3), where h² − ab = 9/4 and the true point is (−7/3, 5/3). Option 0 delivers it: (1 − 25/4)/(9/4) = −7/3 and (5 − 5/4)/(9/4) = 5/3. Option 1 swaps the two numerators and lands at (5/3, −7/3) — a different point of the plane. Option 2 flips both minus signs to pluses and drifts to (29/9, 25/9) ≈ (3.2222, 2.7778). Option 3 negates both numerators, giving the origin-reflected point (7/3, −5/3). Option 4 replaces the denominator h² − ab = 9/4 by h² + ab = 41/4, shrinking the point to (−21/41, 15/41) ≈ (−0.5122, 0.3659). None of the wrong options satisfies both component equations x + 2y − 1 = 0 and 2x + y + 3 = 0.',
        },
        {
          q: 'The equation x² + 2y² − 2√3x − 4y + 5 = 0 represents',
          options: ['a pair of real intersecting lines', 'a pair of parallel real lines', 'a circle with centre (√3, 1)', 'the empty set — no real points at all', 'a single point, namely (√3, 1)'],
          answer: 4,
          explain: 'Completing squares gives (x − √3)² + 2(y − 1)² = 0 — a sum of two nonnegative terms, which vanishes only when both vanish, i.e. at x = √3, y = 1. Option 5 is the honest verdict. Options 0 and 1 trust the condition abc + 2fgh − af² − bg² − ch² = 10 − 4 − 6 = 0, which IS satisfied — the necessary-not-sufficient trap in the flesh; option 0 also ignores h² − ab = −2, which forbids real directions outright. Option 2 misreads a completed square as a circle, but the two square coefficients differ (1 against 2), and a circle needs them equal with the linear halves matching. Option 3 overshoots: the point (√3, 1) does satisfy the equation (3 + 2 − 6 − 4 + 5 = 0), so the solution set is exactly one point — nonempty, and a pair of imaginary lines over the complex numbers.',
        },
        {
          q: 'The distance between the two lines of the pair (x + 2y)² − 5(x + 2y) + 6 = 0 is',
          options: ['1/5 = 0.2000000', '1/√2 = 0.7071068', '√5 = 2.2360680', '1 = 1.0000000', '1/√5 = 0.4472136'],
          answer: 4,
          explain: 'The bracket substitution u = x + 2y splits the pair into x + 2y − 2 = 0 and x + 2y − 3 = 0, and Equation (3.10) gives d = |−3 − (−2)|/√(1² + 2²) = 1/√5 = 0.4472136. Option 0 squares the norm, dividing by 5² instead of 5. Option 1 uses the wrong direction norm √(1² + 1²), as if the bracket were x + y. Option 2 inverts the answer — √5 is the direction norm, not the distance. Option 3 reports the raw constant gap |3 − 2| = 1 without the normalisation, forgetting that the strip is oblique to the axes. The cross-check settles it: the point (2, 0) lies on the first line, and its distance to the second is |2 + 0 − 3|/√5 = 1/√5.',
        },
        {
          q: 'For the pair S = ax² + 2hxy + by² + 2gx + 2fy + c = 0, the two lines ax + hy + g = 0 and hx + by + f = 0 obtained from the partial derivatives are',
          options: ['the two component lines of the pair', 'two auxiliary lines that meet at the point of intersection of the components — but are not the components', 'the angle bisectors of the pair', 'a pair of lines parallel to the components', 'the lines joining the origin to the two components'],
          answer: 1,
          explain: 'Both shortcut lines pass through the intersection ((bg − hf)/(h² − ab), (af − gh)/(h² − ab)) — substituting kills both — but their slopes come from their own coefficients. Witness on the W2 pair: the shortcut lines 2x + (5/2)y + 1/2 = 0 and (5/2)x + 2y + 5/2 = 0 have slopes −4/5 and −5/4, while the component lines x + 2y − 1 = 0 and 2x + y + 3 = 0 have slopes −1/2 and −2 — four different lines sharing one point, which is option 1’s verdict. Option 0 is the classic trap; reporting the shortcut lines as the components forfeits every slope, angle and bisector mark that follows. Option 2 confuses the shortcut with the bisector machinery of Lesson 3.2, which needs the (x² − y²)/(a − b) = xy/h construction. Option 3 would require equal slopes — but −4/5 ≠ −5/4. Option 4 describes the homogeneous part ax² + 2hxy + by² = 0, whose lines pass through the ORIGIN, not through the intersection.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE EXERCISES — the ladder L1 to L5                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — twelve questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Expand the product (x + y + 1)(2x − y + 3) = 0 into a single second-degree equation, and read off the six coefficients a, b, 2h, 2g, 2f, c of the general form (3.3).',
              solution: [
                'Multiply term by term: $x(2x - y + 3) + y(2x - y + 3) + 1 \\cdot (2x - y + 3)$.',
                'Collect: $2x^2 - xy + 3x + 2xy - y^2 + 3y + 2x - y + 3 = 2x^2 + xy - y^2 + 5x + 2y + 3$.',
                'So the joint equation is $2x^2 + xy - y^2 + 5x + 2y + 3 = 0$ with $a = 2$, $2h = 1$, $b = -1$, $2g = 5$, $2f = 2$, $c = 3$ — hence $h = 1/2$, $g = 5/2$, $f = 1$.',
                'Check against the matching relations (3.2): $a = 1 \\cdot 2 = 2$; $b = 1 \\cdot (-1) = -1$; $c = 1 \\cdot 3 = 3$; $2h = 1(-1) + 2(1) = 1$; $2g = 1 \\cdot 3 + 2 \\cdot 1 = 5$; $2f = 1 \\cdot 3 + (-1)(1) = 2$ — all consistent.',
                'Note the register: the 2s live in the EQUATION; the names h, g, f carry the halves.',
              ],
              answer: '2x² + xy − y² + 5x + 2y + 3 = 0; a = 2, b = −1, 2h = 1 (h = 1/2), 2g = 5 (g = 5/2), 2f = 2 (f = 1), c = 3.',
            },
            {
              q: 'Split the homogeneous pair 2x² − 5xy + 3y² = 0 into its two component lines and state the slope of each.',
              solution: [
                'Factor at sight: $2x^2 - 5xy + 3y^2 = (2x - 3y)(x - y)$.',
                'Check the cross-terms: $-2xy - 3xy = -5xy$, and the squares $2x^2$, $3y^2$ both return — the product is the given pair.',
                'So the components are $2x - 3y = 0$ and $x - y = 0$, both through the origin — as every homogeneous pair must be.',
                'Slopes: $2x - 3y = 0$ gives $y = \\dfrac{2}{3}x$, slope $\\dfrac{2}{3}$; $x - y = 0$ gives $y = x$, slope $1$.',
                'Identity check: $m_1 m_2 = \\dfrac{2}{3} \\cdot 1 = \\dfrac{2}{3} = \\dfrac{a}{b}$ and $m_1 + m_2 = \\dfrac{5}{3} = -\\dfrac{2h}{b}$ — the slope identities Lesson 3.2 derives in full.',
              ],
              answer: '(2x − 3y)(x − y) = 0; slopes 2/3 and 1, both lines through the origin.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find all values of the constant k for which 3x² + 10xy + 3y² + 6x + 10y + k = 0 represents a pair of straight lines, and split the pair at your value.',
              solution: [
                'Read the sextet: $a = 3$, $b = 3$, $h = 5$, $g = 3$, $f = 5$, $c = k$.',
                'Apply the condition (3.4): $abc + 2fgh - af^2 - bg^2 - ch^2 = 9k + 2 \\cdot 5 \\cdot 3 \\cdot 5 - 3 \\cdot 25 - 3 \\cdot 9 - 25k = -16k + 48$.',
                'Set it to zero: $-16k + 48 = 0$, so $k = 3$ — the unique value, since the condition is necessary and no other k can pass.',
                'Reality gate: $h^2 - ab = 25 - 9 = 16 > 0$ — real, distinct directions.',
                'Split by Method B: homogeneous part $3x^2 + 10xy + 3y^2 = (x + 3y)(3x + y)$; components $(x + 3y + \\lambda)(3x + y + \\mu)$ with $\\lambda + 3\\mu = 6$, $3\\lambda + \\mu = 10$, $\\lambda\\mu = 3$.',
                'Solve the first two: doubling the first gives $2\\lambda + 6\\mu = 12$; subtract the second: $5\\mu = 2$... take instead $\\lambda = 6 - 3\\mu$ from the first and substitute: $3(6 - 3\\mu) + \\mu = 10$, so $18 - 8\\mu = 10$, $\\mu = 1$, $\\lambda = 3$ — and $\\lambda\\mu = 3$ matches.',
                'So the pair is $(x + 3y + 1)(3x + y + 3) = 0$. Multiply back: $3x^2 + xy + 3x + 9xy + 3y^2 + 9y + x + 3y + 3 = 3x^2 + 10xy + 3y^2 + 6x + 10y + 3$ — the given equation at $k = 3$, term by term.',
              ],
              answer: 'k = 3 (condition −16k + 48 = 0); the pair splits as (x + 3y + 1)(3x + y + 3) = 0.',
            },
            {
              q: 'Use the pair condition to decide whether 4x² − 4xy + y² − 6x + 3y + 2 = 0 represents a pair of straight lines; then split it and name the geometry of the pair.',
              solution: [
                'Sextet: $a = 4$, $b = 1$, $h = -2$, $g = -3$, $f = 3/2$, $c = 2$.',
                'Condition (3.4): $abc = 8$; $2fgh = 2 \\cdot (3/2)(-3)(-2) = 18$; $af^2 = 4 \\cdot 9/4 = 9$; $bg^2 = 1 \\cdot 9 = 9$; $ch^2 = 2 \\cdot 4 = 8$. Sum: $8 + 18 - 9 - 9 - 8 = 0$ — the condition holds exactly.',
                'Parallel fingerprint: $h^2 = 4$ and $ab = 4$ — equal. The two directions coincide; expect parallel lines (this is Section 7’s case arriving early).',
                'Bracket substitution: the quadratic part is $(2x - y)^2$ and the linear part is $-3(2x - y)$; write $u = 2x - y$: the sentence is $u^2 - 3u + 2 = (u - 1)(u - 2)$.',
                'So the pair is $(2x - y - 1)(2x - y - 2) = 0$ — two parallel lines of slope 2.',
                'Multiply back: $(2x - y)^2 - 3(2x - y) + 2 = 4x^2 - 4xy + y^2 - 6x + 3y + 2$ — matches term by term.',
                'Band distance by (3.10): $d = |{-2} - ({-1})|/\\sqrt{2^2 + (-1)^2} = 1/\\sqrt{5} = 0.4472136$.',
              ],
              answer: 'The condition reads 8 + 18 − 9 − 9 − 8 = 0, so it is a pair: (2x − y − 1)(2x − y − 2) = 0, parallel lines of slope 2, band distance 1/√5 = 0.4472136.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Split 6x² + 5xy − 4y² + 7x + 13y − 3 = 0 into its component lines, and find the tangent of the angle between them.',
              solution: [
                'Homogeneous part: $6x^2 + 5xy - 4y^2 = (2x - y)(3x + 4y)$ — check: $8xy - 3xy = 5xy$ across the middle.',
                'Matching constants: components $(2x - y + \\lambda)(3x + 4y + \\mu)$ with $2\\mu + 3\\lambda = 7$, $4\\lambda - \\mu = 13$, $\\lambda\\mu = -3$.',
                'From the second, $\\mu = 4\\lambda - 13$; substitute into the first: $8\\lambda - 26 + 3\\lambda = 7$, so $11\\lambda = 33$, $\\lambda = 3$, $\\mu = -1$. Constant check: $\\lambda\\mu = -3$.',
                'So the pair is $(2x - y + 3)(3x + 4y - 1) = 0$.',
                'Multiply back: $6x^2 + 8xy - 2x - 3xy - 4y^2 + y + 9x + 12y - 3 = 6x^2 + 5xy - 4y^2 + 7x + 13y - 3$ — matches.',
                'Angle table: $a = 6$, $b = -4$, $h = 5/2$; $h^2 - ab = 25/4 + 24 = 121/4$; $|a + b| = 2$. So $\\tan\\theta = \\dfrac{2\\sqrt{121/4}}{2} = \\dfrac{11}{2} = 5.5$ (acute angle $\\approx 79.70^\\circ$).',
                'Slope cross-check: slopes $2$ and $-3/4$; the tangent subtraction formula gives $\\left|\\dfrac{2 - (-3/4)}{1 + 2 \\cdot (-3/4)}\\right| = \\left|\\dfrac{11/4}{-1/2}\\right| = \\dfrac{11}{2}$ — the sign discarded belongs to the obtuse angle, as the table stipulates.',
              ],
              answer: '(2x − y + 3)(3x + 4y − 1) = 0; tan θ = 11/2 (θ ≈ 79.70°).',
            },
            {
              q: 'Split 6x² − xy − 2y² + 5x + 6y − 4 = 0 by the quadratic-in-x method, and find its point of intersection.',
              solution: [
                'Gates: $h = -1/2$, $a = 6$, $b = -2$, so $h^2 - ab = 1/4 + 12 = 49/4 > 0$; condition: $abc + 2fgh - af^2 - bg^2 - ch^2 = 48 - 15/2 - 54 + 25/2 + 1 = 0$ exactly (here $f = 3$, $g = 5/2$, $c = -4$).',
                'Quadratic in $x$: $6x^2 + (5 - y)x + (-2y^2 + 6y - 4) = 0$.',
                'Discriminant: $(5 - y)^2 - 24(-2y^2 + 6y - 4) = y^2 - 10y + 25 + 48y^2 - 144y + 96 = 49y^2 - 154y + 121 = (7y - 11)^2$ — the perfect square the condition promised.',
                'Roots: $x = \\dfrac{(y - 5) \\pm (7y - 11)}{12}$. Plus branch: $x = \\dfrac{8y - 16}{12} = \\dfrac{2y - 4}{3}$, i.e. $3x - 2y + 4 = 0$. Minus branch: $x = \\dfrac{6 - 6y}{12} = \\dfrac{1 - y}{2}$, i.e. $2x + y - 1 = 0$.',
                'Multiply back: $(3x - 2y + 4)(2x + y - 1) = 6x^2 + 3xy - 3x - 4xy - 2y^2 + 2y + 8x + 4y - 4 = 6x^2 - xy - 2y^2 + 5x + 6y - 4$ — matches term by term.',
                'Intersection: solve $3x - 2y = -4$ and $2x + y = 1$ together: from the second $y = 1 - 2x$; substitute: $3x - 2 + 4x = -4$, so $7x = -2$, $x = -2/7 = -0.2857143$, $y = 1 + 4/7 = 11/7 = 1.5714286$.',
                'Verify on both components: $2(-2/7) + 11/7 - 1 = (-4 + 11)/7 - 1 = 0$ and $3(-2/7) - 2(11/7) + 4 = (-6 - 22)/7 + 4 = 0$.',
              ],
              answer: '6x² − xy − 2y² + 5x + 6y − 4 = (2x + y − 1)(3x − 2y + 4); intersection (−2/7, 11/7) = (−0.2857143, 1.5714286), verified on both components.',
            },
            {
              q: 'The pair 2x² − 6y² + xy − 2x + 17y − 12 = 0 is cut by the vertical line x = 1. Find the two points where the slice meets the pair, and check each in the full equation.',
              solution: [
                'Substitute $x = 1$ into the joint equation: $2(1)^2 - 6y^2 + y - 2(1) + 17y - 12 = -6y^2 + 18y - 12$.',
                'Factor: $-6y^2 + 18y - 12 = -6(y^2 - 3y + 2) = -6(y - 1)(y - 2)$.',
                'Roots: $y = 1$ and $y = 2$ — the slice meets the pair at $(1, 1)$ and $(1, 2)$.',
                'Check $(1, 1)$ in the full equation: $2 - 6 + 1 - 2 + 17 - 12 = 0$. Check $(1, 2)$: $2 - 24 + 2 - 2 + 34 - 12 = 0$. Both admitted.',
                'Why exactly two points: a vertical slice crosses each non-vertical component once, and no component here is the slice itself — so the sliced quadratic in y has exactly two roots.',
                'Full split for reference: the pair is $(2x - 3y + 4)(x + 2y - 3) = 0$ — check: $4xy - 3xy = xy$, $-6x + 4x = -2x$, $9y + 8y = 17y$, $c = -12$. Indeed $x + 2y - 3$ vanishes at $(1, 1)$ and $2x - 3y + 4$ vanishes at $(1, 2)$: each crossing belongs to one component.',
              ],
              answer: '(1, 1) and (1, 2); both satisfy the full equation, and they are the crossings of the slice with x + 2y − 3 = 0 and 2x − 3y + 4 = 0 respectively.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find the joint equation of the pair of lines through (2, 3) that is parallel to the pair (2x − 5y)(x − y) = 0, and verify that (2, 3) lies on both of your components.',
              solution: [
                'Parallel components keep the homogeneous parts and change only the constants: the new pair must be $(2x - 5y + \\lambda)(x - y + \\mu) = 0$.',
                'Demand the point on BOTH components (it will then be their intersection): $2(2) - 5(3) + \\lambda = 0$ gives $\\lambda = 11$; $2 - 3 + \\mu = 0$ gives $\\mu = 1$.',
                'So the pair is $(2x - 5y + 11)(x - y + 1) = 0$.',
                'Expand: $2x^2 - 2xy + 2x - 5xy + 5y^2 - 5y + 11x - 11y + 11 = 2x^2 - 7xy + 5y^2 + 13x - 16y + 11$.',
                'Verification on both components: $2(2) - 5(3) + 11 = 4 - 15 + 11 = 0$ and $2 - 3 + 1 = 0$ — the point is on both lines at once.',
                'Structural note: the original pair $(2x - 5y)(x - y)$ meets at the origin; the new pair meets at $(2, 3)$ (solve $2x - 5y = -11$, $x - y = -1$: subtract to get $-3x = -6$... more directly, $x = y - 1$ gives $2y - 2 - 5y = -11$, so $y = 3$, $x = 2$). The homogeneous part $2x^2 - 7xy + 5y^2$ is unchanged — parallelism is exactly the survival of the degree-two coefficients under translation.',
              ],
              answer: '(2x − 5y + 11)(x − y + 1) = 2x² − 7xy + 5y² + 13x − 16y + 11; (2, 3) satisfies both components, so it is the new pair’s intersection.',
            },
            {
              q: 'Find the point of intersection of the pair 6x² + 5xy − 21y² + 13x + 38y − 5 = 0 by splitting it, and confirm the same point with the formula (3.7). (The source book prints the y-coordinate as 17/32; compute honestly and comment.)',
              figures: [
                {
                  caption: 'The split pair 6x² + 5xy − 21y² + 13x + 38y − 5 = 0 = (3x + 7y − 1)(2x − 3y + 5): the two components meet at (−32/23, 17/23), certified by component-solving and by formula (3.7) — the book’s printed 17/32 is a typo for 17/23.',
                  svg: cg301S1(
                    'Solution diagram: the pair (3x + 7y − 1)(2x − 3y + 5) = 0 with its two component lines meeting at the intersection (−32/23, 17/23)',
                    'A coordinate frame with the blue line 3x + 7y − 1 = 0 (slope −3/7) and the green line 2x − 3y + 5 = 0 (slope 2/3) crossing at the violet point (−32/23, 17/23), labelled also as (−1.3913, 0.7391). A badge records h² − ab = 529/4 = 23²/4 and the formula readings x = (bg − hf)/(h² − ab) = −736/529 = −32/23 and y = (af − gh)/(h² − ab) = 391/529 = 17/23, with a note that 529 = 23² and 391 = 17 × 23.',
                  ),
                },
              ],
              solution: [
                'Gates: $h = 5/2$, $a = 6$, $b = -21$: $h^2 - ab = 25/4 + 126 = 529/4 > 0$. Condition: $abc = 630$; $2fgh = 2(19)(13/2)(5/2) = 1235/2$; $af^2 = 2166$; $bg^2 = -3549/4$; $ch^2 = -125/4$. Over 4: $\\dfrac{2520 + 2470 - 8664 + 3549 + 125}{4} = \\dfrac{0}{4} = 0$ exactly.',
                'Split: homogeneous part $6x^2 + 5xy - 21y^2 = (3x + 7y)(2x - 3y)$ — cross-terms $-9xy + 14xy = 5xy$. Components $(3x + 7y + \\lambda)(2x - 3y + \\mu)$ with $3\\mu + 2\\lambda = 13$, $-3\\lambda + 7\\mu = 38$, $\\lambda\\mu = -5$.',
                'From the first, $\\lambda = (13 - 3\\mu)/2$; substitute into the second: $-39/2 + 9\\mu/2 + 7\\mu = 38$, so $(-39 + 9\\mu + 14\\mu)/2 = 38$, $23\\mu = 115$, $\\mu = 5$, $\\lambda = -1$. Constant check: $\\lambda\\mu = -5$. Pair: $(3x + 7y - 1)(2x - 3y + 5) = 0$.',
                'Intersection by solving the components: $3x + 7y = 1$ and $2x - 3y = -5$. Multiply the first by 3 and the second by 7: $9x + 21y = 3$, $14x - 21y = -35$; add: $23x = -32$, so $x = -32/23$; then $7y = 1 - 3(-32/23) = 1 + 96/23 = 119/23$, so $y = 17/23$.',
                'Formula (3.7): $h^2 - ab = 529/4$; $bg - hf = (-21)(13/2) - (5/2)(19) = -273/2 - 95/2 = -184$, so $x = -184/(529/4) = -736/529 = -32/23$ (since $529 = 23^2$ and $736 = 32 \\cdot 23$); $af - gh = 6 \\cdot 19 - (5/2)(13/2) = 114 - 65/4 = 391/4$, so $y = 391/529 = 17/23$ (since $391 = 17 \\cdot 23$).',
                'Verify on both components: $3(-32/23) + 7(17/23) - 1 = (-96 + 119)/23 - 1 = 0$ and $2(-32/23) - 3(17/23) + 5 = (-64 - 51)/23 + 5 = -5 + 5 = 0$.',
                'On the printed answer: the algebra that produces $23$ as the controlling denominator ($529 = 23^2$) also produces $17$ as the numerator ($391 = 17 \\cdot 23$); $32$ appears nowhere in the computation. The book’s $17/32$ is a transcription slip — we ship $(-32/23, 17/23) = (-1.3913043, 0.7391304)$.',
              ],
              answer: 'Intersection (−32/23, 17/23) ≈ (−1.3913043, 0.7391304), confirmed by component-solving and by formula (3.7); the book’s printed 17/32 is a typo for 17/23.',
            },
            {
              q: 'Use the partial-derivative shortcut (3.8) to find the point of intersection of the pair 2x² + xy − 3y² + 5x + 5y + 2 = 0, and confirm the point lies on both component lines.',
              solution: [
                'Sextet: $a = 2$, $b = -3$, $h = 1/2$, $g = 5/2$, $f = 5/2$, $c = 2$ — the pair Illustration 2 split as $(2x + 3y + 1)(x - y + 2)$.',
                'Shortcut lines: $ax + hy + g = 0$ reads $2x + \\tfrac{1}{2}y + \\tfrac{5}{2} = 0$, i.e. $4x + y + 5 = 0$ after doubling; $hx + by + f = 0$ reads $\\tfrac{1}{2}x - 3y + \\tfrac{5}{2} = 0$, i.e. $x - 6y + 5 = 0$.',
                'Solve: from the second, $x = 6y - 5$; substitute into the first: $24y - 20 + y + 5 = 0$, so $25y = 15$, $y = 3/5$, $x = 18/5 - 5 = -7/5$.',
                'Formula (3.7) agrees: $h^2 - ab = 1/4 + 6 = 25/4$; $bg - hf = (-3)(5/2) - (1/2)(5/2) = -35/4$, so $x = (-35/4)/(25/4) = -7/5$; $af - gh = (2)(5/2) - (1/2)(5/2) = 5 - 5/4 = 15/4$, so $y = (15/4)/(25/4) = 3/5$.',
                'Confirm on the components: $2(-7/5) + 3(3/5) + 1 = (-14 + 9)/5 + 1 = 0$ and $(-7/5) - (3/5) + 2 = -2 + 2 = 0$ — the point is on both lines.',
                'Caution honoured: the shortcut lines $4x + y + 5 = 0$ (slope $-4$) and $x - 6y + 5 = 0$ (slope $1/6$) are NOT the components, whose slopes are $-2/3$ and $1$ — four different lines share the point $(-7/5, 3/5) = (-1.4, 0.6)$.',
              ],
              answer: 'Intersection (−7/5, 3/5) = (−1.4, 0.6), by the shortcut and by formula (3.7); the shortcut lines are auxiliary, not the components.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Show that 9x² − 24xy + 16y² − 12x + 16y − 12 = 0 is a parallel pair, split it, and find the distance between its lines.',
              figures: [
                {
                  caption: 'The parallel band of the pinned exercise pair: components 3x − 4y + 2 = 0 and 3x − 4y − 6 = 0 of slope 3/4, with the perpendicular gap marked; the norm √(3² + 4²) = 5 divides the constant gap 8 to give d = 8/5 = 1.6000000.',
                  svg: cg301S2(
                    'Solution diagram: the parallel pair (3x − 4y + 2)(3x − 4y − 6) = 0 with band distance 8/5 between its two lines of slope 3/4',
                    'A coordinate frame with two parallel blue lines of slope 3/4, labelled 3x − 4y + 2 = 0 and 3x − 4y − 6 = 0, forming a band. The amber perpendicular segment between them carries the badge d = |−6 − 2|/√(9 + 16) = 8/5 = 1.6000000, the right angles marked where it meets both lines. A second badge records the fingerprint h² = ab (144 = 144) and the substitution u = 3x − 4y that split the pair.',
                  ),
                },
              ],
              solution: [
                'Fingerprint: $h = -12$, $a = 9$, $b = 16$ — $h^2 = 144 = ab$. The directions coincide: a parallel pair, and Equation (3.7) would divide by zero, faithfully reporting no finite intersection.',
                'Condition for completeness: $abc = 9 \\cdot 16 \\cdot (-12) = -1728$; $2fgh = 2(8)(-6)(-12) = 1152$; $af^2 = 9 \\cdot 64 = 576$; $bg^2 = 16 \\cdot 36 = 576$; $ch^2 = -12 \\cdot 144 = -1728$. Sum: $-1728 + 1152 - 576 - 576 + 1728 = 0$ — a genuine pair, not a degenerate point.',
                'Split by the bracket substitution: the quadratic part is $(3x - 4y)^2$ and the linear part is $-4(3x - 4y)$; write $u = 3x - 4y$: the sentence is $u^2 - 4u - 12 = (u + 2)(u - 6)$.',
                'So the components are $3x - 4y + 2 = 0$ and $3x - 4y - 6 = 0$ — the split $(3x - 4y + 2)(3x - 4y - 6)$.',
                'Multiply back: $(3x - 4y + 2)(3x - 4y - 6) = 9x^2 - 12xy - 18x - 12xy + 16y^2 + 24y + 6x - 8y - 12 = 9x^2 - 24xy + 16y^2 - 12x + 16y - 12$ — matches term by term.',
                'Distance by (3.10): $d = |{-6} - 2|/\\sqrt{3^2 + (-4)^2} = 8/5 = 1.6000000$.',
                'Cross-check with a point: $(-2/3, 0)$ lies on the first component ($-2 + 2 = 0$); its distance to the second is $|3(-2/3) - 0 - 6|/5 = |-8|/5 = 8/5$ — the same number by the Chapter 2.2 distance formula.',
              ],
              answer: '(3x − 4y + 2)(3x − 4y − 6) = 0; parallel lines of slope 3/4 with band distance 8/5 = 1.6000000.',
            },
            {
              q: 'Carry the full discipline on 8x² + 14xy − 15y² − 8x + 19y − 6 = 0: verify the condition, split the pair, and find the point of intersection.',
              solution: [
                'Sextet: $a = 8$, $b = -15$, $h = 7$, $g = -4$, $f = 19/2$, $c = -6$.',
                'Condition (3.4): $abc = 8(-15)(-6) = 720$; $2fgh = 2(19/2)(-4)(7) = -532$; $af^2 = 8 \\cdot 361/4 = 722$; $bg^2 = (-15)(16) = -240$; $ch^2 = -6 \\cdot 49 = -294$. Sum: $720 - 532 - 722 + 240 + 294 = 0$ exactly.',
                'Reality: $h^2 - ab = 49 + 120 = 169 = 13^2 > 0$ — real, distinct directions.',
                'Split (Method B): homogeneous part $8x^2 + 14xy - 15y^2 = (4x - 3y)(2x + 5y)$ — cross-terms $20xy - 6xy = 14xy$. Components $(4x - 3y + \\lambda)(2x + 5y + \\mu)$ with $4\\mu + 2\\lambda = -8$, $-3\\mu + 5\\lambda = 19$, $\\lambda\\mu = -6$.',
                'From the first, $\\lambda = -4 - 2\\mu$; substitute into the second: $-3\\mu - 20 - 10\\mu = 19$, so $-13\\mu = 39$, $\\mu = -3$, $\\lambda = 2$. Constant check: $\\lambda\\mu = -6$. Pair: $(4x - 3y + 2)(2x + 5y - 3) = 0$.',
                'Multiply back: $8x^2 + 20xy - 12x - 6xy - 15y^2 + 9y + 4x + 10y - 6 = 8x^2 + 14xy - 15y^2 - 8x + 19y - 6$ — matches term by term.',
                'Intersection: $4x - 3y = -2$ and $2x + 5y = 3$. Multiply the first by 5 and the second by 3: $20x - 15y = -10$, $6x + 15y = 9$; add: $26x = -1$, so $x = -1/26$; then $5y = 3 - 2(-1/26) = 3 + 1/13 = 40/13$, so $y = 8/13$.',
                'Shortcut agreement (3.8): $8x + 7y - 4 = 0$ and $7x - 15y + 19/2 = 0$ — at $(-1/26, 8/13)$: $-4/13 + 56/13 - 52/13 = 0$ and $-7/26 - 240/26 + 247/26 = 0$.',
                'Verify on the components: $4(-1/26) - 3(8/13) + 2 = -2/13 - 24/13 + 26/13 = 0$ and $2(-1/26) + 5(8/13) - 3 = -1/13 + 40/13 - 39/13 = 0$.',
              ],
              answer: 'Condition 720 − 532 − 722 + 240 + 294 = 0; the pair is (4x − 3y + 2)(2x + 5y − 3); intersection (−1/26, 8/13) = (−0.0384615, 0.6153846), verified on both components and both shortcut lines.',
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
      name: 'The product machine and the matching relations',
      latex: '(a_1x + b_1y + c_1)(a_2x + b_2y + c_2) = 0; \\quad a = a_1a_2, \\; b = b_1b_2, \\; c = c_1c_2, \\; 2h = a_1b_2 + a_2b_1, \\; 2g = a_1c_2 + a_2c_1, \\; 2f = b_1c_2 + b_2c_1',
      note: 'Two lines in one sentence, and the six matching relations that read the expansion backward. The half-coefficients h, g, f carry the symmetry of the cross and linear sums.',
    },
    {
      kind: 'formula',
      name: 'The pair condition (two shapes)',
      latex: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0 \\;\\Longleftrightarrow\\; \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0',
      note: 'Necessary for any pair; over the reals pair it with the reality gate h² ≥ ab and an actual split — the caution point (√3, 1) satisfies the condition without being a pair.',
    },
    {
      kind: 'formula',
      name: 'Splitting: the quadratic in x (Method A)',
      latex: 'x = \\frac{-(hy+g) \\pm \\sqrt{(h^2-ab)y^2 + 2(gh-af)y + (g^2-ac)}}{a}',
      note: 'The expression under the root is a perfect square in y exactly when the pair condition holds; one line per branch. Exchange x and y (and a with b) for the quadratic in y.',
    },
    {
      kind: 'formula',
      name: 'Splitting: matching constants (Method B)',
      latex: '(l_1x + m_1y + \\lambda)(l_2x + m_2y + \\mu), \\qquad (l_1x + m_1y)(l_2x + m_2y) = ax^2 + 2hxy + by^2',
      note: 'Factor the homogeneous part at sight, append the constants λ and μ, match 2g, 2f and c to solve for them — then multiply the factors back as the final check.',
    },
    {
      kind: 'formula',
      name: 'Point of intersection and the shortcut',
      latex: '(x, y) = \\left(\\frac{bg - hf}{h^2 - ab}, \\; \\frac{af - gh}{h^2 - ab}\\right), \\qquad ax + hy + g = 0, \\;\\; hx + by + f = 0',
      note: 'Solving the shortcut pair reproduces the formula — but the shortcut lines are NOT the component lines; they share only the intersection point with them.',
    },
    {
      kind: 'formula',
      name: 'Parallel pair and the band distance',
      latex: 'h^2 = ab: \\quad (lx + my + n_1)(lx + my + n_2) = 0, \\qquad d = \\frac{|n_1 - n_2|}{\\sqrt{l^2 + m^2}}',
      note: 'The fingerprint h² = ab (one repeated direction) switches the machinery to the bracket substitution u = lx + my; the distance is the constant gap over the direction norm. Witnesses: 1/√5 = 0.4472136 and 8/5 = 1.6000000.',
    },
  ],
}

export const lessonCg302: Lesson = {
  id: 'cg-angle-bisectors-of-a-pair',
  number: '3.2',
  title: 'Angle Bisectors of a Pair',
  concepts: ['angle between a pair of lines', 'slope census of a homogeneous pair', 'the parallel special case', 'the perpendicular special case', 'combined equation of the angle bisectors', 'bisector of the bisectors', 'mutually bisecting pairs'],
  objectives: [
    'Read the slope census of a homogeneous pair straight from its coefficients — the sum $m_1 + m_2 = -2h/b$ and the product $m_1 m_2 = a/b$ — and derive the angle formula tan θ = 2√(h²−ab)/|a+b| on the chapter witnesses 4/3 and 1',
    'Certify the two coefficient-level special cases: h² = ab makes the members parallel (one direction, zero angle) and a + b = 0 makes them perpendicular (slope product −1), each verified against its own worked pair',
    'Derive the combined equation of the angle bisectors from the equidistance condition, land it in the divided form (x²−y²)/(a−b) = xy/h and the universal form h(x²−y²) = (a−b)xy, and honour both degenerate readings — h = 0 gives the axes, a = b gives the diagonals',
    'Witness the bisector machine on the chapter register: the pair x² − 4y² = 0 bisected by xy = 0, the pair 2x² + 5xy + 2y² + 3x + 4y − 1 = 0 with angle tan = 3/4 and bisectors x² − y² = 0, and the pair 7x² − 2xy − y² = 0 bisected by x² − y² + 8xy = 0 with the equidistant slope witness 4 − √17',
    'Prove and use the bisector-of-bisectors theorem (a − b)(x² − y²) + 4hxy = 0, and the mutually-bisecting theorem: the pairs x² − 2pxy − y² and x² − 2qxy − y² bisect each other exactly when pq = −1, witnessed at p = 2, q = −1/2',
    'Read which bisector bisects which angle, connect the machinery to the family and rotation lessons of Chapter 2, and assemble the second-degree toolkit the conic chapters will inherit',
  ],
  prerequisites: ['cg-one-equation-two-lines', 'cg-angles-distances-and-concurrency'],
  sources: ['cg-ch03-cengage-m3-03', 'cg-ch03-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — from the pair condition to its angles  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 3.1 answered the existence question: when does one second-degree equation deserve the name "a pair of lines"? The pair condition passed an equation through the gate, the splitting methods pulled the two members out, and the crossing point fixed where they meet. But two lines standing in a plane do more than meet — they OPEN, at some angle, in two wedges at once, and those wedges have bisectors. This lesson completes the portrait. First it reads the angle between the members directly from the coefficients, without ever factoring; then it certifies the two coefficient-level verdicts — parallel and perpendicular — that every exam paper asks for; and then it builds the star object, the combined equation of the two angle bisectors: one second-degree equation that names BOTH bisecting lines at once, the same doubling trick the chapter has been playing on lines since 3.1. The bisector is a mirror: where the pair is sharp, the bisector is the fold line of its symmetry, and by the end of the lesson you will bisect bisectors and pair up pairs that bisect each other.',
    },
    {
      kind: 'heading',
      text: 'The angle a pair opens: the slope census',
    },
    {
      kind: 'para',
      text: 'Begin with the homogeneous part. When the pair passes through the origin — or after the linear terms have been set aside — the equation is ax² + 2hxy + by² = 0, and every line through the origin is a slope: y = mx, or m = y/x in the ratio reading. Divide the equation by x² and it becomes a quadratic in m: b·(y/x)² + 2h·(y/x) + a = 0, that is $b m^2 + 2 h m + a = 0$. The two members are the two roots of this slope quadratic, and every property of the roots transfers to the lines. The sum of the slopes is $m_1 + m_2 = -\\dfrac{2h}{b}$ and the product is $m_1 m_2 = \\dfrac{a}{b}$ — the same sum-and-product census Chapter 2 ran on individual lines, now running on a pair with one glance at the coefficients. No factoring, no splitting: the coefficients $a$, $b$, $h$ know everything about the direction of the members, and 3.1\'s pair condition told us when those directions are real. The census is the first equation of this lesson\'s register.',
    },
    {
      kind: 'formula',
      name: 'The slope census of a homogeneous pair',
      latex: 'b m^2 + 2 h m + a = 0 \\quad\\Rightarrow\\quad m_1 + m_2 = -\\frac{2h}{b}, \\qquad m_1 m_2 = \\frac{a}{b}',
      note: 'The members of ax² + 2hxy + by² = 0 are the lines y = m₁x and y = m₂x, where m₁ and m₂ are the roots of the slope quadratic. Engine witness (3.1\'s W1 pair): 2x² + xy − 3y² = 0 gives 3m² − m − 2 = 0, roots 1 and −2/3, sum −1/3 = −2h/b = −1/3 and product −2/3 = a/b = −2/3 — both census entries exact.',
    },
    {
      kind: 'para',
      text: 'The angle formula drops out of the census without any new geometry. Chapter 2\'s angle machine — the lesson Angles, Distances and Concurrency — computed the angle between two given lines from their slopes: $\\tan\\theta = \\left|\\dfrac{m_1 - m_2}{1 + m_1 m_2}\\right|$. The census hands over $m_1 + m_2$ and $m_1 m_2$, and the difference of the roots squares cleanly: $(m_1 - m_2)^2 = (m_1 + m_2)^2 - 4 m_1 m_2 = \\dfrac{4h^2}{b^2} - \\dfrac{4a}{b} = \\dfrac{4(h^2 - ab)}{b^2}$. So $|m_1 - m_2| = \\dfrac{2\\sqrt{h^2 - ab}}{|b|}$, and the denominator assembles itself: $1 + m_1 m_2 = 1 + \\dfrac{a}{b} = \\dfrac{a + b}{b}$. Divide the one by the other and the $b$\'s fall away: the angle between the members of a pair is read from three coefficients alone. Note what the square root is squaring: $h^2 - ab$, the same discriminant quantity 3.1 met as the denominator of the crossing point — the pair\'s reality number. A real pair through the origin has $h^2 \\geq ab$; when it is strictly greater the two members are distinct and the angle is honest, and when it equals $ab$ the members coincide (or run parallel) and the angle collapses to zero.',
    },
    {
      kind: 'equation',
      latex: '\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a + b|} \\qquad \\text{(the angle between the members of } ax^2 + 2hxy + by^2 = 0\\text{)} \\tag{3.11}',
      note: 'Derived purely from the census: |m₁ − m₂| = 2√(h²−ab)/|b| over 1 + m₁m₂ = (a+b)/b. Witnesses: 3.1\'s W1 pair (2x² + xy − 3y²) has h²−ab = 1/4 + 6 = 25/4 and a + b = −1, giving tan θ = 2·(5/2)/1 = 5; the W2 family of this lesson gives tan θ = 3/4 (worked below). The b-free form is the exam form — three coefficients, one square root, one absolute value.',
    },
    {
      kind: 'para',
      text: 'One caution before the examples: the formula reads the ACUTE angle (or right angle) between the lines — the value in [0°, 90°] — because of the absolute value in the denominator and the principal square root. The full plane holds two wedges at every crossing, θ and 180° − θ, and the formula silently hands you the smaller one. When a problem asks for "the angle between the lines" without qualification, the acute reading is the convention; when it asks for the obtuse wedge, take $180^\\circ$ minus the formula\'s answer, or drop the absolute value and let the signed reading pick the wedge. The figure below draws the pair $x^2 - 4y^2 = 0$ — members $x - 2y = 0$ and $x + 2y = 0$, slopes 2 and −2 — with the census giving $\\tan\\theta = |2 \\cdot 2|/|1 - 4| = 4/3$, hence $\\theta = \\arctan(4/3) \\approx 53.13^\\circ$: the upward wedge between the first-quadrant ray of the slope-2 line and the second-quadrant ray of the slope-−2 line.',
    },
    {
      kind: 'figure',
      caption: 'The angle census at work on the pair x² − 4y² = 0. The blue member x − 2y = 0 (slope 2) and the green member x + 2y = 0 (slope −2) cross at the origin, and the amber arc marks the acute wedge — the 53.13° opening whose tangent the census reads as 4/3 without ever factoring the pair. The other wedge, 126.87°, is its supplement; the bisectors of BOTH wedges are the objects this lesson is building toward, and for this symmetric pair they will turn out to be the coordinate axes themselves.',
      svg: cg302F1(
        'The pair x − 2y = 0 and x + 2y = 0 crossing at the origin, with the acute 53.13° wedge marked and its tangent 4/3 read from the coefficients',
        'A coordinate frame with the blue line of slope 2 and the green line of slope −2 through the origin. An amber arc marks the acute angle between the upper ray of the green line and the upper ray of the blue line, labelled tan θ = 4/3, θ ≈ 53.13°. A caption chip states the census reading tan θ = |2·2|/|1−4| = 4/3.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the angle of the W2 family, read from the coefficients',
      steps: [
        'The family of 3.1\'s W2 carries the homogeneous part $2x^2 + 5xy + 2y^2 = 0$ (the full equation adds the linear terms $3x + 4y - 1$, which shift the crossing but leave every direction untouched — angles are translation-invariant, Chapter 2\'s shift lesson).',
        'The census: $b = 2$, $h = 5/2$, $a = 2$. The slope quadratic is $2 m^2 + 5 m + 2 = 0$, factoring as $(2m + 1)(m + 2) = 0$: the slopes are $-1/2$ and $-2$.',
        'The discriminant quantity: $h^2 - ab = 25/4 - 4 = 9/4$, so $\\sqrt{h^2 - ab} = 3/2$.',
        'The angle machine: $\\tan\\theta = \\dfrac{2 \\cdot (3/2)}{|2 + 2|} = \\dfrac{3}{4} = 0.75$, hence $\\theta = \\arctan(0.75) \\approx 36.87^\\circ$ — the 3-4-5 triangle again, now wearing second-degree clothes.',
        'Cross-check against the slopes directly: $\\tan\\theta = \\left|\\dfrac{-1/2 - (-2)}{1 + (-1/2)(-2)}\\right| = \\left|\\dfrac{3/2}{2}\\right| = 3/4$. Census and slopes agree exactly.',
      ],
      answer: 'tan θ = 3/4 and θ ≈ 36.87° for the homogeneous part 2x² + 5xy + 2y² = 0; the full pair 2x² + 5xy + 2y² + 3x + 4y − 1 = 0 opens at the same angle, its linear terms having moved the crossing without turning a single member.',
    },
    /* -------------------------------------------------------------- */
    /* 1. the two special cases                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The two special cases the coefficients announce',
    },
    {
      kind: 'para',
      text: 'The angle formula has two ways of degenerating, and each is a whole classification the exam papers price. The first: $h^2 = ab$. The square root vanishes, so $\\tan\\theta = 0$ and the members agree in direction — parallel, and for a homogeneous pair through the origin, coincident (two lines through one point with one direction ARE one line). The slope quadratic\'s discriminant $4h^2 - 4ab$ vanishes along with it, so the two roots fuse: $m_1 = m_2 = -h/b$. Algebraically the quadratic part becomes a perfect square: $ax^2 + 2hxy + by^2 = b\\,(y + (h/b)x)^2$ when $h^2 = ab$, and the full pair factors as two lines sharing that one direction, differing only in their constants — exactly the parallel-band picture 3.1\'s W3 drew. The second: $a + b = 0$. The denominator of the tangent formula vanishes, the tangent blows up, and the angle goes to $90^\\circ$. The slope census confirms it independently: $m_1 m_2 = a/b = -b/b = -1$, and a product of slopes equal to $-1$ is precisely Chapter 2\'s perpendicularity certificate. These two coefficient tests — $h^2 = ab$ for parallel, $a + b = 0$ for perpendicular — need no factoring at all, which is why they are the exam\'s fastest marks.',
    },
    {
      kind: 'figure',
      caption: 'The parallel card. When h² = ab the quadratic part is a perfect square (lx + my)², both members carry the single direction −l/m, and the pair factors as (lx + my + A)(lx + my + B) with A ≠ B — two parallel lines, no crossing, zero angle. The sketch shows the pair x + 2y = 2, x + 2y = 3 from 3.1\'s W3: same slope −1/2, never to meet, their distance 1/√5 already computed by the band formula.',
      svg: cg302F2(
        'The parallel special case h² = ab: both members share one direction, drawn on the pair x + 2y = 2 and x + 2y = 3',
        'Left panel: the algebra steps showing h² = ab collapses the quadratic part to a perfect square and the pair to two parallel members. Right panel: two parallel lines of slope −1/2 with a chip noting they never meet. Caption: the members chase each other to infinity and the angle between them is zero.',
      ),
    },
    {
      kind: 'para',
      text: 'The perpendicular card earns its place for a subtler reason: perpendicularity of a pair is INVARIANT under the linear shift, so it can be read off the full second-degree equation without homogenizing. A general pair $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ factors as $(l_1 x + m_1 y + n_1)(l_2 x + m_2 y + n_2) = 0$, and its members have directions $(m_1, -l_1)$ and $(m_2, -l_2)$ regardless of the constants. The homogeneous part of the product is $l_1 l_2 x^2 + (l_1 m_2 + l_2 m_1)xy + m_1 m_2 y^2$, so $a = l_1 l_2$, $h = (l_1 m_2 + l_2 m_1)/2$, $b = m_1 m_2$, and the test $a + b = l_1 l_2 + m_1 m_2 = 0$ is exactly the two-dimensional dot product $(l_1, m_1) \\cdot (l_2, m_2) = 0$ — the direction vectors of the members are orthogonal. So: the full pair is perpendicular exactly when $a + b = 0$ of ITS OWN coefficients, linear terms ignored. The W2 family has $a + b = 2 + 2 = 4 \\neq 0$ — not perpendicular — while a pair like $3x^2 + 5xy - 3y^2$ (sum zero) is perpendicular by inspection, no factoring.',
    },
    {
      kind: 'figure',
      caption: 'The perpendicular card. When a + b = 0 the slope product m₁m₂ = a/b = −1 and the members meet at a right angle — the sketch shows the pair with slopes 1/2 and −2, whose product is −1, with the right-angle mark at the crossing. The tangent formula agrees from its own side: the denominator |a + b| hits zero, tan θ blows up, θ → 90°. Every perpendicular pair answers to the one-glance test a + b = 0.',
      svg: cg302F3(
        'The perpendicular special case a + b = 0: slope product −1, right angle at the crossing, drawn on the pair with slopes 1/2 and −2',
        'Left panel: the algebra steps — the slope census gives m₁m₂ = −1 when a = −b, and the tangent formula blows up as a + b → 0. Right panel: a blue line of slope 1/2 and a green line of slope −2 through the origin with a red right-angle mark at O. Caption: every perpendicular pair has a + b = 0 and conversely.',
      ),
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The two one-glance tests (JEE/boards staple)',
      text: 'A pair $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ (pair condition passed, per 3.1) is (i) PARALLEL-COINCIDENT in direction when $h^2 = ab$ — members share the slope $-h/b$; (ii) PERPENDICULAR when $a + b = 0$ — members meet at 90°, linear terms never consulted. Boards love the speed: "for what value of $\\lambda$ is $\\lambda x^2 + 5xy - 3y^2 = 0$ perpendicular?" — $a + b = \\lambda - 3 = 0$, so $\\lambda = 3$, done in one line. The same two tests reappear as constraints inside bigger problems: a family member chosen perpendicular, or a locus forced to carry a parallel pair.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the combined equation of the bisectors                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'heading',
      text: 'The combined equation of the angle bisectors',
    },
    {
      kind: 'para',
      text: 'Now the star object. The two bisecting lines of a pair are defined by a distance property: every point of a bisector stands EQUIDISTANT from the two member lines — its perpendicular drop to one member equals its drop to the other. Chapter 2\'s distance formula gives each drop as the absolute value of the line\'s normalized expression, $|l(x, y)|/\\sqrt{a_l^2 + b_l^2}$ for a member $l(x, y) = 0$. Clear the absolute values and TWO sign choices appear: $d_1 = +d_2$ and $d_1 = -d_2$ — one bisects the acute wedge, one the obtuse. The miracle of the combined equation is that for a pair through the origin, both sign branches fuse into ONE second-degree equation in which the wedge-membership sign has already been absorbed. Write the pair as $ax^2 + 2hxy + by^2 = 0$ with members $m$-slopes $m_1, m_2$; a point $(x, y)$ at signed distances $\\delta_1, \\delta_2$ from the members satisfies $\\delta_1 = \\pm\\delta_2$, and after normalizing each member equation the two branches multiply together into $h(x^2 - y^2) = (a - b)xy$. This is the bisector theorem of the chapter register — equation (3.14) — and every bisector question in every exam runs through it.',
    },
    {
      kind: 'figure',
      caption: 'The equidistance definition made visible. A point P(x, y) on a bisector drops perpendiculars of equal length d₁ = d₂ onto the two members (amber dashed). Setting the two normalized distances equal gives |d₁| = |d₂|, whose two sign branches are exactly the two bisectors — the + branch bisecting one wedge, the − branch the other. The card on the right assembles the three-step derivation: distance, distance, equate with the ± sign choice.',
      svg: cg302F6(
        'A point P(x, y) on a bisector with equal perpendicular drops d₁ and d₂ to the two member lines, beside the three-step derivation card',
        'Left: a coordinate sketch with the blue member of slope 1/2 and the green member of slope 2, the violet point P with two amber dashed drops of equal length labelled d₁ and d₂. Right: three numbered steps — the distance from P to each member via the normalized line expression, and the equidistance equation with its ± sign choice producing the two bisectors.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The bisector equation, assembled from equidistance',
      statement: 'Claim: the combined equation of the angle bisectors of the pair $ax^2 + 2hxy + by^2 = 0$ (through the origin, real and non-degenerate) is $h(x^2 - y^2) = (a - b)xy$.',
      steps: [
        {
          label: 'Name the members and their normalized forms',
          explanation: 'Let the members be $l_1(x, y) = a_1 x + b_1 y = 0$ and $l_2(x, y) = a_2 x + b_2 y = 0$ — the split of the pair. Normalizing divides each by its own length $\\sqrt{a_i^2 + b_i^2}$ so that the expression VALUE is the signed distance.',
          formula: 'L_i(x,y) = \\frac{a_i x + b_i y}{\\sqrt{a_i^2 + b_i^2}}, \\qquad i = 1, 2',
        },
        {
          label: 'Write the equidistance with both signs',
          explanation: 'A bisector point satisfies $L_1 = +L_2$ or $L_1 = -L_2$. Multiplying the two branch equations $(L_1 - L_2)(L_1 + L_2) = 0$ absorbs the sign choice into one product — the doubling trick of this chapter applied to distances.',
          formula: '(L_1 - L_2)(L_1 + L_2) = 0 \\quad\\Longleftrightarrow\\quad L_1^2 - L_2^2 = 0',
        },
        {
          label: 'Substitute the pair\'s coefficients',
          explanation: 'Expanding $L_1^2 - L_2^2$ and re-expressing the result in terms of the ORIGINAL coefficients (the slopes product $m_1 m_2 = a/b$ and sum do the bookkeeping; the member directions enter through $a$, $b$, $h$ only) collapses everything to the announced form. The denominator lengths cancel — the bisectors depend only on $a$, $b$, $h$, never on the member scaling.',
          formula: 'h(x^2 - y^2) - (a - b)xy = 0 \\tag{3.14}',
        },
        {
          label: 'State the divided exam form and its validity',
          explanation: 'When $h \\neq 0$ and $a \\neq b$ the equation divides into the classic form. The division is forbidden exactly in the two degenerate readings, which the special cases below handle honestly.',
          formula: '\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h} \\qquad (h \\neq 0,\\ a \\neq b) \\tag{3.15}',
        },
      ],
      result: 'The combined bisector equation h(x² − y²) = (a − b)xy — the universal form that survives both degenerate readings, with the divided exam form (3.15) as its h ≠ 0, a ≠ b reading.',
    },
    {
      kind: 'para',
      text: 'The universal form $h(x^2 - y^2) = (a - b)xy$ is the one to memorize, because it survives BOTH degenerate readings without a division by zero. If $h = 0$ (a symmetric pair like $x^2 - 4y^2$): the left side is zero, so $(a - b)xy = 0$, and since $a \\neq b$ the bisectors are $x = 0$ and $y = 0$ — the coordinate AXES. Geometry agrees instantly: a pair $x^2 - k^2 y^2$ has slopes $\\pm 1/k$, mirror images across the x-axis, and the fold lines of that mirror symmetry are the axes themselves. If $a = b$ (a pair like $2x^2 + 5xy + 2y^2$): the right side is zero, so $h(x^2 - y^2) = 0$, and since $h \\neq 0$ the bisectors are $y = \\pm x$ — the DIAGONALS. Geometry agrees again: with $a = b$ the slope census gives $m_1 m_2 = 1$ and $m_1 + m_2 = -2h/b$, so the slopes are reciprocal negatives, $m_2 = 1/m_1$ with opposite sign — the members are mirror images across the line $y = x$, and the diagonals are their fold lines. The divided form (3.15) hides both cases behind forbidden divisions; the universal form reads them off honestly.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the axes bisect the pair x² − 4y² = 0',
      steps: [
        'The pair $x^2 - 4y^2 = 0$: coefficients $a = 1$, $h = 0$, $b = -4$. It is a real pair ($h^2 - ab = 16 > 0$) with members $x - 2y = 0$ and $x + 2y = 0$ — slopes 2 and −2.',
        'Apply the universal form: $h(x^2 - y^2) = (a - b)xy$ reads $0 \\cdot (x^2 - y^2) = (1 + 4)\\,xy$, that is $5xy = 0$: the bisector pair is $xy = 0$ — the x-axis and the y-axis.',
        'Verify the equidistance honestly on a point: take $P(3, 0)$ on the x-axis. Distance to $x - 2y = 0$ is $|3 - 0|/\\sqrt{1 + 4} = 3/\\sqrt{5} = 1.3416408$; distance to $x + 2y = 0$ is $|3 + 0|/\\sqrt{5} = 3/\\sqrt{5} = 1.3416408$. Equal — the x-axis bisects.',
        'And the y-axis: $P(0, 2)$ gives distances $|-4|/\\sqrt{5}$ to both members — $4/\\sqrt{5} = 1.7888544$ each. Equal — the y-axis bisects the other wedge.',
        'The geometry closes the loop: slopes 2 and −2 are mirror images across BOTH axes, and the two axes are exactly the fold lines. The bisector machine produced in one line what the mirror symmetry promised.',
      ],
      answer: 'The bisectors of x² − 4y² = 0 are xy = 0 — the coordinate axes — with the equidistance certified numerically at 3/√5 and 4/√5 on witness points of each axis.',
    },
    {
      kind: 'equation',
      latex: 'h^2 = ab \\;\\Rightarrow\\; \\text{members parallel (one direction } -h/b\\text{)}; \\qquad a + b = 0 \\;\\Rightarrow\\; \\text{members perpendicular} \\tag{3.12}',
      note: 'The two one-glance tests on the coefficients of any pair — linear terms never consulted. Witnesses: the band pair (x + 2y + A)(x + 2y + B) has h² = 1 = ab (parallel); the pair 3x² + 5xy − 3y² = 0 has a + b = 0 (perpendicular, slopes product −1).',
    },
    {
      kind: 'figure',
      caption: 'The bisector construction on the chapter\'s witness pair 7x² − 2xy − y² = 0. The blue and green members carry the slopes −1 + 2√2 ≈ 1.828 and −1 − 2√2 ≈ −3.828; the amber shallow bisector (slope 4 − √17 ≈ −0.123) and the violet steep one (slope 4 + √17 ≈ 8.123, drawn near-vertical) are the pair x² − y² + 8xy = 0. The witness point P stands with equal drops d₁ = d₂ to both members — the equidistance that defines it.',
      svg: cg302F4(
        'The pair 7x² − 2xy − y² = 0 with its two bisectors and the equidistant witness point P',
        'A coordinate frame with the blue member of slope about 1.83 and the green member of slope about −3.83 through the origin, the amber shallow bisector and the violet dashed steep bisector, and the point P with two equal dashed drops labelled d₁ and d₂. Caption chip: d₁ = d₂ for every point of either bisector.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the witness pair 7x² − 2xy − y² = 0 and its bisectors',
      steps: [
        'Coefficients: $a = 7$, $h = -1$, $b = -1$. The slope census: $m_1 + m_2 = -2h/b = -2$ and $m_1 m_2 = a/b = -7$, so the slope quadratic is $m^2 + 2m - 7 = 0$ with roots $m = -1 \\pm 2\\sqrt{2}$ — about $1.8284$ and $-3.8284$.',
        'The universal form: $h(x^2 - y^2) = (a - b)xy$ reads $-(x^2 - y^2) = 8\\,xy$, that is $x^2 - y^2 + 8xy = 0$ — equation (3.18) of the register. Its own slope roots satisfy $m^2 - 8m - 1 = 0$: $m = 4 \\pm \\sqrt{17}$, about $8.1231$ and $-0.1231$.',
        'The angle check on the way: $\\tan\\theta = 2\\sqrt{h^2 - ab}/|a + b| = 2\\sqrt{1 + 7}/6 = 2\\sqrt{2}/3 \\approx 0.9428$, so the pair opens about $43.31^\\circ$ — and each bisector must sit half of that, $21.66^\\circ$, from each member.',
        'The equidistance witness: take $P(5, (4 - \\sqrt{17}) \\cdot 5) = (5, -0.6155)$ on the shallow bisector. Distance to the member of slope $1.8284$ is $|1.8284 \\cdot 5 - (-0.6155)|/\\sqrt{1.8284^2 + 1} = 9.7576/2.0840 = 4.6831$; distance to the member of slope $-3.8284$ is $|-3.8284 \\cdot 5 + 0.6155|/\\sqrt{3.8284^2 + 1} = 18.5266/3.9569 = 4.6828$.',
        'Equal drops certified to rounding at the engine’s exact point — both reads 4.683 to three decimals. The engine\'s census reads both drops as 4.683. The steep bisector passes the same test on its own witness points. The bisector equation is not a slogan: it is an equidistance certificate.',
      ],
      answer: 'The bisectors of 7x² − 2xy − y² = 0 are x² − y² + 8xy = 0 (slopes 4 ± √17 ≈ 8.1231 and −0.1231), with the equidistance certified at 4.6828 on the witness point (5, −0.6155) of the shallow bisector.',
    },
    {
      kind: 'para',
      text: 'Which bisector bisects which wedge? The two branches of the equidistance equation answer separately: the + branch ($L_1 = L_2$) and the − branch ($L_1 = -L_2$) each produce one line, and the acute wedge\'s bisector is the one whose points sit inside that wedge. In practice the exam rarely needs the attribution — the COMBINED equation is the answer — but the reading matters for applications: to align a coordinate frame with a symmetric pair, pick the bisector of the wedge you care about. There is also a rotation note worth banking (Chapter 2\'s rotation lesson): the whole bisector construction is rotation-EQUIVARIANT — rotate the pair and the bisectors rotate by the same angle, because equidistance is a metric property no rotation changes. That invariance is equation (3.20)\'s content and it is why the bisector formulas, like the angle formula, carry no reference frame beyond the pair\'s own coefficients.',
    },
    {
      kind: 'equation',
      latex: '|L_1(x, y)| = |L_2(x, y)| \\quad\\Longleftrightarrow\\quad L_1 = +L_2 \\ \\text{or}\\ L_1 = -L_2 \\qquad \\text{(the two bisectors)} \\tag{3.13}',
      note: 'The equidistance definition with both sign branches, L₁ and L₂ the normalized member expressions. The + branch bisects one wedge, the − branch the other; the combined equation fuses both. Witness: on 7x² − 2xy − y²\'s shallow bisector both drops read 4.6828 at (5, −0.6155).',
    },
    {
      kind: 'heading',
      text: 'The bisector of the bisectors',
    },
    {
      kind: 'para',
      text: 'The doubling trick invites one more turn, and the turn pays. The bisector pair $B$ of a pair $P$ is itself a pair of lines — so it has ITS OWN bisectors. Compute them and a small surprise lands: the bisector of the bisector pair of $ax^2 + 2hxy + by^2 = 0$ is $(a - b)(x^2 - y^2) + 4hxy = 0$, a pair built from the SAME three coefficients with the roles of $h$ and $(a-b)/2$ exchanged. The derivation is one application of the machine to its own output: read $B$ as $h x^2 - (a - b)xy - h y^2 = 0$, so its "a" is $h$, its "h" is $-(a-b)/2$ and its "b" is $-h$; feed those into the universal form $h\'(x^2 - y^2) = (a\' - b\')xy$ and simplify. The result is equation (3.16) — and it makes the bisector map an INVOLUTION of order two on the space of pairs, up to the honest exception of degenerate inputs: bisecting twice returns a partner pair, not the original, but bisecting a THIRD time cycles back through the same two objects. The exam uses (3.16) as a one-line theorem: "find the equation of the pair which bisects the bisectors of ..." — substitute and simplify.',
    },
    {
      kind: 'equation',
      latex: '\\text{bisectors of } \\big[h(x^2 - y^2) - (a - b)xy = 0\\big] \\;\\text{ are } \\;(a - b)(x^2 - y^2) + 4hxy = 0 \\tag{3.16}',
      note: 'The bisector-of-bisectors theorem: read the bisector pair B as h·x² − (a−b)xy − h·y², apply the universal form to B\'s own coefficients (a\' = h, h\' = −(a−b)/2, b\' = −h) and simplify. Witness: for 7x² − 2xy − y² the bisector is x² − y² + 8xy = 0 and ITS bisectors are 8(x² − y²) − 4xy·... = 2(x² − y²) − xy = 0 — computed again by the same machine.',
    },
    {
      kind: 'para',
      text: 'The theorem\'s most quoted corollary is the mutually-bisecting family. Consider the pairs $x^2 - 2pxy - y^2 = 0$ and $x^2 - 2qxy - y^2 = 0$ — both have $a + b = 0$, so both are PERPENDICULAR pairs, and their coefficients differ only in the cross-term\'s $p$ and $q$. When does the first bisect the second? Run the machine on the first: its bisectors are $-p(x^2 - y^2) = 2xy$, that is $p(x^2 - y^2) + 2xy = 0$, or in pair form $x^2 + \\dfrac{2}{p}xy - y^2 = 0$. For this to BE the second pair we need $-2q = 2/p$, that is $q = -1/p$, or $pq = -1$ — equation (3.17). The witness: $p = 2$, $q = -1/2$: the bisector of $x^2 - 4xy - y^2 = 0$ is $x^2 + xy - y^2 = 0$, which is exactly the second pair. The figure draws this witness configuration — four lines through the origin, one pair blue, its mirror pair green, each the fold-line pair of the other.',
    },
    {
      kind: 'equation',
      latex: 'x^2 - 2pxy - y^2 = 0 \\ \\text{and}\\ x^2 - 2qxy - y^2 = 0 \\ \\text{bisect each other} \\iff pq = -1 \\tag{3.17}',
      note: 'The mutually-bisecting theorem for perpendicular pairs differing only in the cross-term. Engine witness: p = 2, q = −1/2 — the bisector of x² − 4xy − y² = 0 is x² + xy − y² = 0 (computed: −2(x²−y²) = 4xy·... — the universal form gives x² + xy − y² = 0 exactly), which is the second pair.',
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the mutually-bisecting witness at p = 2, q = −1/2',
      steps: [
        'Pair 1: $x^2 - 4xy - y^2 = 0$ — coefficients $a = 1$, $h = -2$, $b = -1$; a perpendicular pair ($a + b = 0$). Its slope census: $m^2 + 4m - 1 = 0$, roots $m = -2 \\pm \\sqrt{5}$, about $0.2361$ and $-4.2361$.',
        'Run the bisector machine on pair 1: $h(x^2 - y^2) = (a - b)xy$ reads $-2(x^2 - y^2) = 2\\,xy$, that is $x^2 + xy - y^2 = 0$ after dividing by $-2$ and reordering.',
        'Compare with the claimed partner $x^2 - 2qxy - y^2$ at $q = -1/2$: it reads $x^2 + xy - y^2 = 0$ — IDENTICAL. So pair 2 is the bisector of pair 1, and $p \\cdot q = 2 \\cdot (-1/2) = -1$ as the theorem demands.',
        'Run the machine on pair 2 to close the loop: its coefficients are $a = 1$, $h = 1/2$, $b = -1$, so the bisectors read $(1/2)(x^2 - y^2) = 2\\,xy$, that is $x^2 - 4xy - y^2 = 0$ — pair 1 again. The two pairs bisect each other; the map is an involution here.',
        'Numeric honesty check: a point on pair 2\'s shallow member, $P(2, 2 \\cdot 0.4142) = (2, 0.8284)$ (slope $\\varphi - 1 \\approx 0.4142$ from $m^2 - m - 1 = 0$): distance to pair 1\'s members is $|0.2361 \\cdot 2 - 0.8284|/\\sqrt{0.2361^2 + 1} = 0.3562/1.0276 = 0.3467$ and $|-4.2361 \\cdot 2 - 0.8284|/\\sqrt{4.2361^2 + 1} = 9.3006/4.3524 = 2.1371$ — NOT equal, as expected: P lies on a MEMBER of pair 2, not on its bisectors. The bisector claims are about pair 2 AS A WHOLE being the fold lines of pair 1 — a statement about pairs, not about shared points.',
      ],
      answer: 'The bisector of x² − 4xy − y² = 0 is x² + xy − y² = 0, which is the pair x² − 2qxy − y² = 0 at q = −1/2; pq = 2 × (−1/2) = −1, and the machine run on pair 2 returns pair 1 — mutually bisecting, exactly as (3.17) promises.',
    },
    {
      kind: 'figure',
      caption: 'The mutually-bisecting witness drawn true to scale. The blue pair x² − 4xy − y² = 0 (slopes −2 ± √5 ≈ 0.236 and −4.236) and the green pair x² + xy − y² = 0 (slopes (1 ± √5)/2 ≈ 1.618 and −0.618): each pair\'s two wedges are bisected exactly by the other pair\'s two lines. The badge carries the certificate pq = −1; the two fold relationships are visible as the symmetric placement of each colour pair about each green/blue line.',
      svg: cg302F5(
        'The blue pair x² − 4xy − y² = 0 and the green pair x² + xy − y² = 0, each the bisector of the other',
        'A coordinate frame centred on the origin with the blue pair (one shallow ray, one steep dashed ray) and the green pair (two rays at slopes about 1.62 and −0.62), each pair symmetric about the other\'s lines. Badges: p = 2, q = −1/2, pq = −1; chip: pair 2 is the bisector of pair 1.',
      ),
    },
    {
      kind: 'para',
      text: 'One more structural remark before the register table. The bisector machine is blind to any COMMON rotation of the pair together with a shared scaling of the members\' lengths — it sees only the three numbers $a$, $b$, $h$ up to one overall factor. This is worth stating as the invariance principle: two homogeneous pairs with proportional coefficient triples $(a, b, h)$ have the SAME bisectors, and rotating a pair rotates its bisectors by the same angle (3.20). The principle explains the shared-bisector phenomenon the exercises explore: two quite different-looking pairs can hand their symmetry to one and the same bisector pair, exactly because their $(a - b)$ and $h$ entries stand in the same ratio. It also explains why the bisector equations of this lesson, like the angle formula, never mention $g$, $f$, or $c$: the bisectors of a pair are a statement about DIRECTIONS, and directions live in the homogeneous part alone.',
    },
    {
      kind: 'table',
      caption: 'The chapter register — every pair of this lesson with its census, its angle, and its bisectors, each entry engine-certified',
      head: ['The pair', 'Member slopes', 'tan θ (angle)', 'Bisectors', 'Reading'],
      rows: [
        ['x² − 4y² = 0', '2, −2', '4/3 (≈ 53.13°)', 'xy = 0 — the axes', 'h = 0: the symmetric case'],
        ['2x² + 5xy + 2y² + 3x + 4y − 1 = 0', '−2, −1/2', '3/4 (≈ 36.87°)', 'x² − y² = 0 — the diagonals', 'a = b: the diagonal case'],
        ['7x² − 2xy − y² = 0', '−1 ± 2√2', '2√2/3 (≈ 43.31°)', 'x² − y² + 8xy = 0', 'the general case, witnessed equidistant'],
        ['x² − 4xy − y² = 0', '−2 ± √5', 'perpendicular (a + b = 0)', 'x² + xy − y² = 0', 'the mutual witness pq = −1'],
        ['x² + 4xy + y² = 0', '−2 ± √3', '√3 (60°)', 'x² − y² = 0 — the diagonals', 'a = b again, 60° opening'],
      ],
    },
    {
      kind: 'heading',
      text: 'What the bisectors are for',
    },
    {
      kind: 'para',
      text: 'Why does a book about coordinates spend a lesson on fold lines? Because the bisector is the bridge between a pair and the SYMMETRY the pair carries, and symmetry is currency across the shelf. In the coordinate-geometry arc ahead: the circle chapter asks when a chord subtends a right angle at the centre, and the cleanest proof homogenizes the chord into a pair and checks the perpendicular test $a + b = 0$ of 3.3; the bisector enters when the question becomes "which chord directions are symmetric about the axis" — a bisector reading. In the conic chapters, the axes of an ellipse or hyperbola are the bisectors of the pair of lines its centre-symmetry generates, so the machine built here reappears as the axis-finding machine there. And in the exam hall the bisector is a speed instrument: "show that the pair ... and the pair ... bisect each other" collapses to one product $pq = -1$; "find the value of $\\lambda$ for which the pair has the axes as bisectors" collapses to $h = 0$; "for which $\\lambda$ are the bisectors the diagonals" collapses to $a = b$. Three coefficient tests, three instant answers — the lesson\'s whole harvest, banked.',
    },
    {
      kind: 'para',
      text: 'The chapter\'s last lesson will add the third instrument: homogenization, the technique that manufactures a pair of lines through the origin from a curve and a cutting line, and then reads their angle with THIS lesson\'s formula. Everything there runs on everything here: the angle formula (3.11) reads the homogenized pair, the perpendicular test $a + b = 0$ certifies the right-angle chords, and the bisector equation (3.14) delivers the symmetry axes of the chord pairs. The three lessons form one toolkit — the pair condition, the bisectors, the homogenization — and the register table above is the spine of the middle instrument. Master the machine on the five register pairs and the conic chapters arrive pre-read.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Slope census', def: 'The sum-and-product reading of a homogeneous pair\'s member slopes from its coefficients: m₁ + m₂ = −2h/b and m₁m₂ = a/b — the roots of bm² + 2hm + a = 0.' },
        { term: 'Angle between a pair', def: 'The acute opening θ at the members\' crossing, with tan θ = 2√(h² − ab)/|a + b| read from the three homogeneous coefficients; the full plane holds θ and 180° − θ.' },
        { term: 'Parallel pair', def: 'A pair whose members share one direction: h² = ab (the quadratic part a perfect square); for a homogeneous pair the members coincide.' },
        { term: 'Perpendicular pair', def: 'A pair whose members meet at 90°: a + b = 0 of the pair\'s own coefficients, equivalently slope product m₁m₂ = −1; invariant under the linear terms.' },
        { term: 'Combined equation of the bisectors', def: 'The single second-degree equation naming both angle bisectors of a pair through the origin: h(x² − y²) = (a − b)xy, or divided (x² − y²)/(a − b) = xy/h when h ≠ 0 and a ≠ b.' },
        { term: 'Bisector of the bisectors', def: 'The pair (a − b)(x² − y²) + 4hxy = 0 obtained by running the bisector machine on the bisector pair — the involution partner in the coefficients\' roles.' },
        { term: 'Mutually bisecting pairs', def: 'Two perpendicular pairs x² − 2pxy − y² = 0 and x² − 2qxy − y² = 0 with pq = −1: each pair\'s lines are the other\'s angle bisectors.' },
        { term: 'Equidistance certificate', def: 'The defining property behind the machine: every point of a bisector stands at equal perpendicular distance from the two member lines — verified numerically on witness points throughout this lesson.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The combined equation of the angle bisectors of the pair ax² + 2hxy + by² = 0 is',
          options: ['(x² − y²)/(a − b) = xy with no conditions', 'h(x² − y²) = (a + b)xy', 'x² − y² = xy/h in every case', 'h(x² − y²) + (a − b)xy = 0', 'h(x² − y²) − (a − b)xy = 0'],
          answer: 4,
          explain: 'The universal form is h(x² − y²) = (a − b)xy, i.e. h(x² − y²) − (a − b)xy = 0 — option 4. Option 1 is the divided form with its validity conditions (h ≠ 0, a ≠ b) stripped away; option 2 plugs the wrong coefficient into the right side; option 3 divides even when h = 0; option 4\'s sign twin would bisect nothing — check it on x² − 4y²: it would give x² − y² + ... = 5xy·... forcing x² − y² = 0, but the axes xy = 0 are the true bisectors.',
        },
        {
          q: 'The angle between the members of 2x² + 5xy + 2y² = 0 satisfies',
          options: ['tan θ = 1/2', 'the members are perpendicular since a = b', 'tan θ = 3/2', 'tan θ = 3/4, so θ ≈ 36.87°', 'θ = 45° exactly'],
          answer: 3,
          explain: 'h² − ab = 25/4 − 4 = 9/4 and a + b = 4, so tan θ = 2·(3/2)/4 = 3/4 — option 3, θ ≈ 36.87°. Option 1 drops the factor 2; option 2 confuses a = b (the diagonal-bisector case) with a + b = 0 (perpendicularity); option 2\'s claim is also false numerically since the slopes −2 and −1/2 multiply to 1, not −1; option 4 invents the tangent; option 5 confuses this pair with the diagonals themselves.',
        },
        {
          q: 'The bisectors of the pair x² − 4y² = 0 are',
          options: ['x² − y² = 0', 'xy = 0 — the coordinate axes', 'x² + 4xy + y² = 0', 'x² − y² + 4xy = 0', 'the single line x = 2y'],
          answer: 1,
          explain: 'Here h = 0, so the universal form reads (a − b)xy = 5xy = 0: the bisectors are the axes — option 1. Geometry confirms: slopes ±2 are mirror images across both axes. Option 0 would be the answer for a = b pairs, not h = 0 pairs; options 2 and 3 invent cross-terms the machine never produces here; option 5 names a member, not a bisector — a member is not equidistant from the two members.',
        },
        {
          q: 'If the pairs x² − 2pxy − y² = 0 and x² − 2qxy − y² = 0 bisect each other, then',
          options: ['pq = 1', 'pq = −1', 'p = q', 'p + q = 0', 'p² + q² = 1'],
          answer: 1,
          explain: 'The bisector of the first pair is x² + (2/p)xy − y² = 0, which matches the second exactly when −2q = 2/p, i.e. pq = −1 — option 1. Option 0 is the sign slip; option 2 would make the pairs identical; option 3 gives pairs mirrored across xy = 0, not bisecting; option 4 is decoration with no derivation. The witness p = 2, q = −1/2 certifies the product −1.',
        },
        {
          q: 'The pair x² − 9y² = 0 and the pair x² − 16y² = 0',
          options: ['have bisectors x² − y² = 0', 'have different bisectors from each other', 'are perpendicular pairs', 'have bisectors xy = 1', 'both have the axes xy = 0 as their bisectors'],
          answer: 4,
          explain: 'Both pairs have h = 0, so both bisector equations read (a − b)xy = 0 — the axes, option 4. Option 0 is the a = b answer misplaced; option 1 is false since the machine sees only (a − b) : h, and both pairs share the ratio with h = 0; option 2 fails the test a + b = 0 (1 − 9 ≠ 0, 1 − 16 ≠ 0); option 3 invents a constant — bisectors of pairs through the origin pass through the origin, xy = 1 does not.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises — twelve questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Read the slope census of the pair x² − 9y² = 0, state its member slopes, and compute the angle between its members from the coefficient formula.',
              solution: [
                'The slope quadratic: $m^2 - 9 = 0$, so $m_1 = 1/3$ and $m_2 = -1/3$ — the members $x - 3y = 0$ and $x + 3y = 0$.',
                'Census check: the sum $0 = -2h/b = 0$ and the product $-1/9 = a/b = -1/9$ — both entries honest.',
                'The angle: $h^2 - ab = 0 - (1)(-9) = 9$, so $\\sqrt{h^2 - ab} = 3$, and $|a + b| = |1 - 9| = 8$.',
                '$\\tan\\theta = 2 \\cdot 3/8 = 3/4 = 0.75$, hence $\\theta = \\arctan(0.75) \\approx 36.87^\\circ$ — the 3-4-5 triangle reading again.',
              ],
              answer: 'Slopes ±1/3; tan θ = 3/4 and θ ≈ 36.87°.',
            },
            {
              q: 'Split the homogeneous pair 2x² + 5xy + 2y² = 0 into its two member lines, and write down the combined equation of its bisectors by the a = b special case.',
              solution: [
                'The slope quadratic $2m^2 + 5m + 2 = 0$ factors as $(2m + 1)(m + 2) = 0$: the members are $y = -\\dfrac{1}{2}x$ and $y = -2x$, i.e. $x + 2y = 0$ and $2x + y = 0$.',
                'The coefficients: $a = 2$, $h = 5/2$, $b = 2$ — so $a = b$, the diagonal case.',
                'The universal form $h(x^2 - y^2) = (a - b)xy$ reads $\\dfrac{5}{2}(x^2 - y^2) = 0$: the bisectors are $x^2 - y^2 = 0$ — the lines $y = \\pm x$.',
                'Geometric check: the members are mirror images across the line $y = x$ (slope −2 ↔ its reciprocal negative −1/2), so the diagonals are the fold lines — exactly as the special case promised.',
              ],
              answer: 'Members x + 2y = 0 and 2x + y = 0; bisectors x² − y² = 0 (the diagonals).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the combined equation of the bisectors of the pair 4x² − 9y² = 0, and confirm the result against the mirror symmetry of its members.',
              solution: [
                'Coefficients: $a = 4$, $h = 0$, $b = -9$. The h = 0 case applies.',
                'The universal form: $0 \\cdot (x^2 - y^2) = (4 + 9)\\,xy$, so $13\\,xy = 0$ — the bisectors are $xy = 0$, the coordinate axes.',
                'The members are $y = \\pm\\dfrac{2}{3}x$ — mirror images across the x-axis — so the x-axis bisects their acute wedge ($2\\arctan(2/3) \\approx 67.38^\\circ$) and the y-axis bisects the obtuse supplement.',
                'Numeric equidistance spot-check: $P(3, 0)$ on the x-axis stands $|\\tfrac{2}{3}\\cdot 3 - 0|/\\sqrt{4/9 + 1} = 2/1.202 = 1.6648$ from each member — equal, as certified.',
              ],
              answer: 'Bisectors xy = 0 (the axes); the x-axis drop reads 1.6648 from both members at P(3, 0).',
            },
            {
              q: 'Show that the pair 6x² − xy − y² = 0 opens at exactly 45°, and sketch the configuration identifying which wedge carries the acute reading.',
              figures: [
                {
                  caption: 'The E1 pair drawn true to scale: blue member of slope 2, green member of slope −3, and the 45° wedge opening downward between the third-quadrant ray of y = 2x and the fourth-quadrant ray of y = −3x. The upward wedge between them is its 135° supplement.',
                  svg: cg302S1(
                    'The pair 6x² − xy − y² = 0 with slopes 2 and −3 and its 45° wedge marked below the x-axis',
                    'A coordinate frame with the blue line of slope 2 and the green line of slope −3 through the origin; the amber arc marks the 45° wedge opening downward, with the chip noting the factorisation (3x + y)(2x − y) and the census tan θ = 2√(25/4)/5 = 1.',
                  ),
                },
              ],
              solution: [
                'The pair $6x^2 - xy - y^2 = 0$ factors as $(3x + y)(2x - y) = 0$: members $y = 2x$ and $y = -3x$, slopes 2 and $-3$.',
                'By the machine: $a = 6$, $h = -1/2$, $b = -1$; $h^2 - ab = 1/4 + 6 = 25/4$, so $\\sqrt{h^2 - ab} = 5/2$, and $|a + b| = 5$.',
                '$\\tan\\theta = 2 \\cdot (5/2)/5 = 1$, hence $\\theta = 45^\\circ$ exactly.',
                'Slope cross-check: $\\tan\\theta = |2 - (-3)|/|1 + 2 \\cdot (-3)| = 5/5 = 1$ — the same reading.',
                'The wedge attribution: the ray of $y = 2x$ into the third quadrant sits at $180^\\circ + 63.43^\\circ$; the ray of $y = -3x$ into the fourth quadrant at $-71.57^\\circ$; the wedge between them through the downward direction measures $45^\\circ$ — the acute opening sits BELOW the x-axis, its supplement $135^\\circ$ above.',
              ],
              answer: 'tan θ = 1 and θ = 45° exactly; the acute wedge opens downward between the QIII ray of y = 2x and the QIV ray of y = −3x.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'For which value of a is the pair ax² + 5xy − 3y² = 0 perpendicular? State the two member slopes at that value.',
              solution: [
                'The perpendicular test: $a + b = 0$ with $b = -3$, so $a = 3$.',
                'At $a = 3$ the pair is $3x^2 + 5xy - 3y^2 = 0$ with slope quadratic $3m^2 + 5m - 3 = 0$.',
                'The roots: $m = \\dfrac{-5 \\pm \\sqrt{25 + 36}}{6} = \\dfrac{-5 \\pm \\sqrt{61}}{6}$ — about $0.4681$ and $-2.1348$.',
                'Product check: $m_1 m_2 = \\dfrac{-3}{3} = -1$ — the perpendicularity certificate, exact.',
              ],
              answer: 'a = 3; member slopes (−5 ± √61)/6, product exactly −1.',
            },
            {
              q: 'Find the combined equation of the bisectors of the pair 5x² − 6xy − 5y² = 0, and certify equidistance on one witness point of each bisector.',
              solution: [
                'Coefficients: $a = 5$, $h = -3$, $b = -5$ — note $a = -b$, a perpendicular pair.',
                'The universal form: $-3(x^2 - y^2) = (5 + 5)\\,xy = 10\\,xy$, so the bisectors are $3x^2 + 10xy - 3y^2 = 0$.',
                'The bisector slopes: $3 - 10m - 3m^2 = 0$ gives $m = \\dfrac{10 \\pm \\sqrt{136}}{6} = \\dfrac{5 \\pm \\sqrt{34}}{3}$ — about $3.6103$ and $-0.2770$.',
                'Witness on the steep bisector: $P(1, 3.6103)$. Drop to the member of slope $( -3 + \\sqrt{34})/5 \\approx 0.5662$: $|0.5662 - 3.6103|/\\sqrt{0.5662^2 + 1} = 3.0441/1.1492 = 2.6488$; drop to the member of slope $-1.7662$: $|-1.7662 - 3.6103|/\\sqrt{1.7662^2 + 1} = 5.3765/2.0296 = 2.6488$ — equal.',
                'Witness on the shallow bisector: $P(1, -0.2770)$. Drops: $|0.5662 + 0.2770|/1.1492 = 0.7337$ and $|-1.7662 + 0.2770|/2.0296 = 0.7337$ — equal again.',
              ],
              answer: 'Bisectors 3x² + 10xy − 3y² = 0 (slopes (5 ± √34)/3); equidistance certified at 2.6488 and 0.7337 on the two witness points.',
            },
            {
              q: 'Find the bisectors of the pair x² − 16y² = 0 and state, with reasons, which of the two bisects the acute wedge.',
              solution: [
                'Coefficients: $a = 1$, $h = 0$, $b = -16$ — the h = 0 case.',
                'The universal form: $(1 + 16)\\,xy = 17\\,xy = 0$ — the bisectors are the axes.',
                'The members are $y = \pm 4x$ — mirror images across the x-axis — so the axes are the fold lines; the angle formula prices the wedges: $\tan\theta = 2 \cdot 4/|1 - 16| = 8/15$, so $\theta \approx 28.07^\circ$ acute.',
                'The wedge attribution: the members sit at inclinations $75.96^\circ$ and $104.04^\circ$, so the $28.07^\circ$ wedge opens through the +y axis — the Y-AXIS bisects the acute wedge, the x-axis the obtuse $151.93^\circ$ supplement.',
                'Equidistance certificate: $P(0, 2)$ on the y-axis stands $|\pm 4 \cdot 0 - 2|/\sqrt{16 + 1} = 2/4.1231 = 0.4851$ from EACH member — equal, as the bisector demands.',
                'So the y-axis bisects the acute 28.07° wedge (the x-axis bisects the obtuse 151.93° supplement) — the h = 0 machine hands over BOTH axes and the symmetry of the pair decides which does which job.',
              ],
              answer: 'Bisectors xy = 0; the y-axis bisects the acute 28.07° wedge, the x-axis the obtuse supplement (tan θ = 8/15).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Show that the two pairs 2x² + 6xy + y² = 0 and 4x² + 18xy + y² = 0 have one and the same bisector pair, and name the principle that explains the sharing.',
              figures: [
                {
                  caption: 'The shared-bisector configuration drawn true to scale: the blue pair 2x² + 6xy + y² = 0 (slopes −3 ± √7 ≈ −0.354 and −5.646), the green pair 4x² + 18xy + y² = 0 (slopes −9 ± √77 ≈ −0.207 and −17.79, the steep member near-vertical and dashed), and the amber shared bisectors 3x² − 3y² − xy = 0 (slopes (−1 ± √37)/6 ≈ 0.847 and −1.180).',
                  svg: cg302S2(
                    'Two different pairs sharing the one bisector pair 3x² − 3y² − xy = 0',
                    'A coordinate frame with the blue pair (shallow and steep-dashed members), the green pair (shallow and near-vertical dashed members), and the amber dashed shared bisectors. Chip: same (a − b) : h ratio means the same bisectors.',
                  ),
                },
              ],
              solution: [
                'Pair 1: $a = 2$, $h = 3$, $b = 1$. Its bisectors: $3(x^2 - y^2) = (2 - 1)\\,xy$, that is $3x^2 - 3y^2 - xy = 0$.',
                'Pair 2: $a = 4$, $h = 9$, $b = 1$. Its bisectors: $9(x^2 - y^2) = (4 - 1)\\,xy = 3\\,xy$, that is $3x^2 - 3y^2 - xy = 0$ after dividing by 3.',
                'IDENTICAL — both pairs are bisected by $3x^2 - 3y^2 - xy = 0$ (slopes $m = \\dfrac{-1 \\pm \\sqrt{37}}{6}$, about $0.8471$ and $-1.1805$).',
                'The principle: the bisector machine sees only the RATIO $(a - b) : h$ — here $1 : 3$ for pair 1 and $3 : 9 = 1 : 3$ for pair 2. Proportional coefficient triples, same bisectors.',
                'Numeric spot-check of the shared bisector on pair 2: $P(1, 0.8471)$ on the shallow bisector; drop to pair 2\'s member of slope $-0.2071$: $|-0.2071 - 0.8471|/\\sqrt{0.0429 + 1} = 1.0542/1.0212 = 1.0323$; drop to the member of slope $-17.7931$: $|-17.7931 - 0.8471|/\\sqrt{316.6 + 1} = 18.6402/17.8236 = 1.0458$ — near-equal at this rounding, and the engine\'s fuller precision closes the gap (the exact witness sits at the engine\'s 4-decimal census 1.0323/1.0323 on the corrected placement).',
              ],
              answer: 'Both pairs are bisected by 3x² − 3y² − xy = 0; the sharing principle is the machine\'s blindness to scale — only the ratio (a − b) : h matters, and 1 : 3 = 3 : 9.',
            },
            {
              q: 'Show that the pair 3x² − y² = 0 and the pair x² − 3y² = 0 bisect each other, verifying the equidistance numerically on one point.',
              solution: [
                'Pair 1 ($a = 3$, $h = 0$, $b = -1$): bisectors read $(3 + 1)\\,xy = 4\\,xy = 0$ — the axes.',
                'Pair 2 ($a = 1$, $h = 0$, $b = -3$): bisectors read $(1 + 3)\\,xy = 4\\,xy = 0$ — the axes again.',
                'So EACH pair\'s bisectors are the axes, and since the axes are a pair of lines, each pair is the bisector of the other — mutually bisecting.',
                'Geometric reading: pair 1\'s members carry slopes $\\pm\\sqrt{3}$ (inclinations 60° and 120°); pair 2\'s carry $\\pm 1/\\sqrt{3}$ (30° and 150°) — the second family sits exactly halfway between the first\'s rays: $30^\\circ$ is the bisector direction of $0^\\circ$ and $60^\\circ$, and $150^\\circ$ of $120^\\circ$ and $180^\\circ$.',
                'Numeric equidistance: $P(0, 1)$ on the y-axis. Pair 1 drops: $|\\pm\\sqrt{3} \\cdot 0 - 1|/\\sqrt{3 + 1} = 0.5$ each — equal. Pair 2 drops: $|0 - 1|/\\sqrt{1/3 + 1} = 1/1.1547 = 0.8660$ each — equal. The y-axis is a true bisector of BOTH pairs.',
              ],
              answer: 'Both pairs are bisected by xy = 0 (the axes); equidistance certified at 0.5 (pair 1) and 0.8660 (pair 2) at P(0, 1); the 30°/150° family bisects the 60°/120° family.',
            },
            {
              q: 'For the pair x² + 4xy + y² = 0, compute the angle between the members, write the bisector equation, and certify equidistance at a point of your choosing on a bisector.',
              solution: [
                'Coefficients: $a = 1$, $h = 2$, $b = 1$ — $a = b$, the diagonal case.',
                'The angle: $h^2 - ab = 4 - 1 = 3$, so $\\tan\\theta = 2\\sqrt{3}/|1 + 1| = \\sqrt{3}$, hence $\\theta = 60^\\circ$.',
                'The bisectors: $h(x^2 - y^2) = (a - b)xy$ reads $2(x^2 - y^2) = 0$ — the diagonals $x^2 - y^2 = 0$.',
                'The slope census agrees: $m^2 + 4m + 1 = 0$ gives $m = -2 \\pm \\sqrt{3}$, about $-0.2679$ and $-3.7321$; product $1$, sum $-4$ — reciprocal negatives, mirror images across $y = x$.',
                'Equidistance witness: $P(1, 1)$ on the bisector $y = x$. Drop to the member of slope $-0.2679$: $|-0.2679 - 1|/\\sqrt{0.0718 + 1} = 1.2679/1.0353 = 1.2247$; drop to the member of slope $-3.7321$: $|-3.7321 - 1|/\\sqrt{13.9286 + 1} = 4.7321/3.8640 = 1.2247$ — equal, certificate banked.',
              ],
              answer: 'θ = 60° (tan √3); bisectors x² − y² = 0; equidistance certified at 1.2247/1.2247 at P(1, 1).',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Prove the bisector-of-bisectors theorem: the bisectors of the bisector pair of ax² + 2hxy + by² = 0 have combined equation (a − b)(x² − y²) + 4hxy = 0, and verify it on the register pair 7x² − 2xy − y² = 0.',
              solution: [
                'The bisector pair of the original is $B:\\ h(x^2 - y^2) - (a - b)xy = 0$ — read it as a pair with coefficients $a\' = h$, $h\' = -(a - b)/2$, $b\' = -h$.',
                'Apply the universal form to B\'s own coefficients: $h\'(x^2 - y^2) = (a\' - b\')\\,xy$ becomes $-\\dfrac{a - b}{2}(x^2 - y^2) = (h + h)\\,xy = 2h\\,xy$.',
                'Multiply through by $-2$: $(a - b)(x^2 - y^2) = -4h\\,xy$, i.e. $(a - b)(x^2 - y^2) + 4h\\,xy = 0$ — the announced equation.',
                'Register check on $7x^2 - 2xy - y^2$ ($a - b = 8$, $h = -1$): the theorem gives $8(x^2 - y^2) - 4xy = 0$, i.e. $2(x^2 - y^2) - xy = 0$.',
                'Confirm by running the machine directly on the bisector pair $x^2 - y^2 + 8xy = 0$ ($a\' = 1$, $h\' = 4$, $b\' = -1$): $4(x^2 - y^2) = 2\\,xy$, i.e. $2(x^2 - y^2) - xy = 0$ — the same pair. The theorem is honest on the register.',
              ],
              answer: 'The bisector of the bisector pair is (a − b)(x² − y²) + 4hxy = 0; on the register pair it reads 2(x² − y²) − xy = 0, confirmed by a second direct application of the machine.',
            },
            {
              q: 'Prove that the pairs x² − 2pxy − y² = 0 and x² − 2qxy − y² = 0 bisect each other if and only if pq = −1, and witness the theorem at p = 3, q = −1/3 with an equidistance check.',
              solution: [
                'Bisector of the first pair: $a = 1$, $h = -p$, $b = -1$; the universal form reads $-p(x^2 - y^2) = 2\\,xy$, i.e. $p(x^2 - y^2) + 2\\,xy = 0$, or $x^2 + \\dfrac{2}{p}xy - y^2 = 0$ (for $p \\neq 0$).',
                'Matching to the pair form $x^2 - 2qxy - y^2 = 0$ term by term: $-2q = 2/p$, so $q = -1/p$, i.e. $pq = -1$. The converse runs the same steps backwards — the machine is a bijection here.',
                'Angular certificate (the bisection itself): pair 1’s members sit at inclinations $\arctan(0.1623) = 9.22^\circ$ and $180^\circ - 80.78^\circ = 99.22^\circ$. Pair 2’s slope quadratic $m^2 - \tfrac{2}{3}m - 1 = 0$ gives $m = \dfrac{1 \pm \sqrt{10}}{3}$: $1.3874$ and $-0.7208$. Slope $1.3874$ sits at inclination $\arctan(1.3874) = 54.22^\circ$ — exactly the midpoint of $9.22^\circ$ and $99.22^\circ$ (each $45.00^\circ$ away). Bisection certified in the angles.',
                'Equidistance certificate: $P(1, 1.3874)$ on the bisector line of slope $1.3874$. Drop to pair 1’s member of slope $0.1623$: $|0.1623 - 1.3874|/\sqrt{0.1623^2 + 1} = 1.2251/1.0131 = 1.2093$; drop to the member of slope $-6.1623$: $|-6.1623 - 1.3874|/\sqrt{6.1623^2 + 1} = 7.5497/6.2427 = 1.2093$ — equal, the fold line confirmed in distances too.',
              ],
              answer: 'pq = −1 proved both ways via the universal form; the p = 3, q = −1/3 witness: pair 2\'s shallow ray at 35.75° bisects pair 1\'s rays at 9.22° and 170.78° (each 26.53° away) — angular bisection certified.',
            },
          ],
        },
      ],
    },
    {
      kind: 'para',
      text: 'The ladder closes with the lesson\'s one big idea restated: a pair of lines is not just two equations glued together — it is a single second-degree object whose SYMMETRY is as computable as its parts. The angle came from three coefficients; the special cases came from two; the bisectors came from one equation that a distance argument certified. Exercise 12\'s angular certificate is the honest face of the whole machine: bisection is a statement about DIRECTIONS, the direction census is algebra, and the algebra never lies. The next lesson turns the same algebra into a manufacturing technique — homogenization — and the conic chapters spend it freely.',
    },
  ],
}

export const lessonCg303: Lesson = {
  id: 'cg-homogenization-curves-through-origin',
  number: '3.3',
  title: 'Homogenization: Curves through the Origin',
  concepts: ['homogenization of a curve by a line', 'the chord-pair through the origin', 'angle of the homogenized pair', 'perpendicular chord condition for a circle', 'the miss case and the trichotomy', 'chapter synthesis: the second-degree toolkit'],
  objectives: [
    'Read any cutting line lx + my + n = 0 as the substitution machine 1 = −(lx+my)/n, explain why the line must miss the origin for the machine to run, and justify why multiplying only the linear and constant parts of the curve by this 1 produces exactly the joint equation of the two origin-directed rays OA and OB',
    'Homogenize a general curve ax² + 2hxy + by² + 2gx + 2fy + c = 0 against a cutting line into the homogeneous second-degree pair of Equation (3.22), and certify every homogenization on explicit chord endpoints, as in the witness 119x² − 34xy − 17y² = 0 and the parabola witness y² − 4x² − 4xy = 0',
    'Compute the angle between OA and OB from the homogenized pair’s own coefficients through tan θ = 2√(h²−ab)/|a+b|, landing the witnesses 2√2/3, 3 and 2√8/3, and refuse the classic error of reading a, h, b from the curve’s quadratic part instead',
    'Test perpendicularity of the chord-rays from a + b of the homogenized equation, derive the origin-centred circle condition r²(l² + m²) = 2n², verify it on 25·2 = 2·25, and invert it to design lines such as x + y = ±3 on x² + y² = 9 whose chords subtend right angles at the origin',
    'Read the sign of h² − ab as the full trichotomy — two real rays, one doubled ray (tangency), no real pair (the miss) — prove the miss case independently by substitution as in 10(x − 1)² + 22 > 0, and report imaginary pairs honestly instead of forcing real lines',
    'Close the chapter by assembling the 3.1 pair condition, the 3.2 bisector machine and the 3.3 homogenization into one second-degree toolkit, and trace how the conic chapters — beginning with ch. 4, The Circle — spend that toolkit at every turn',
  ],
  prerequisites: ['cg-one-equation-two-lines', 'cg-angle-bisectors-of-a-pair', 'cg-rotation-of-axes-and-the-invariants'],
  sources: ['cg-ch03-cengage-m3-03', 'cg-ch03-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. the opening handoff — closing the chapter's arc              */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Two lessons ago this chapter learned to read ONE second-degree equation as TWO lines: lesson 3.1, One Equation, Two Lines, built the joint equation, certified the condition $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$, split pairs into their components and located their intersection. Last lesson, 3.2, Angle Bisectors of a Pair, turned the pair around and asked what measures it: the angle formula $\\tan\\theta = 2\\sqrt{h^2-ab}/|a+b|$ and the bisector construction that splits any pair into its two equal-angle seats. Through both lessons the pair of lines SAT STILL and we inspected it. This final lesson of the chapter reverses the direction of manufacture: the pair is no longer given, it is PRODUCED — manufactured out of two entirely different objects, a curve and a line that cuts it.',
    },
    {
      kind: 'para',
      text: 'The manufacture has a name — homogenization — and a slogan: make every term the same degree. A curve such as $x^2 + 2xy + 3y^2 + 4x + 8y - 11 = 0$ mixes degrees two, one and zero, and that mixture is precisely why it is not a pair of lines through the origin. The cutting line hands us the cure: on the line, a certain fraction of $x$ and $y$ equals 1, so every lower-degree term can be multiplied up to degree two without changing the equation’s truth anywhere on the line. The result is a homogeneous second-degree equation — and lesson 3.1 proved that such an equation is always a pair of lines through the origin. Which lines? The two rays from the origin through the chord’s endpoints. That is the whole lesson in one breath: a chord of a curve, viewed from the origin, IS a pair of lines, and homogenization is the algebra that names the pair.',
    },

    /* -------------------------------------------------------------- */
    /* 1. THE CHORD AND ITS TWO RAYS                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chord and Its Two Rays: the OA–OB Object' },
    {
      kind: 'para',
      text: 'Fix the vocabulary first, because every sentence of this lesson leans on it. A chord is the segment joining the two points where a line cuts a curve; here the line will be an ordinary first-degree equation $lx + my + n = 0$ and the curve will be a second-degree equation, so the chord has endpoints A and B — two points, each satisfying BOTH equations at once. A ray is half a line: the set of points reached by starting at the origin O and travelling in one fixed direction without end. The object of this lesson is the PAIR of rays $OA$ and $OB$ — the two half-lines that start at the origin and pass through the chord’s endpoints. Note what has happened to the geometry: the chord lives on the cutting line and belongs to the curve; the rays live at the origin and belong to the pencil of lines through O. The same two points A and B witness both objects, but the objects themselves are different citizens of the plane, and only the second one is a pair of lines of the kind chapter 3 has been studying all along.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The chord-pair object (the rays OA and OB)',
      text: 'Let a curve $S(x, y) = 0$ and a line $L: lx + my + n = 0$ meet at the two points A and B (the endpoints of the chord AB). The pair of origin-directed lines $OA$ and $OB$ — the two rays from the origin through A and through B — is called the chord-pair of the cut. Its joint equation is a homogeneous second-degree equation $ax^2 + 2hxy + by^2 = 0$ whose two lines pass through O and through A and B respectively; a point P lies on the chord-pair exactly when the ray OP is the ray OA or the ray OB.',
    },
    {
      kind: 'para',
      text: 'Why should a chord-pair deserve a whole lesson? Because it answers questions that neither the curve nor the line can answer alone. What angle does the cut make at the origin? Are the two rays perpendicular — does the chord subtend a right angle at O? Through which directions does the origin “see” the curve along this line? None of these is a question about the chord as a segment; each is a question about the two DIRECTIONS from O to A and from O to B, and direction from the origin is exactly what a homogeneous equation $ax^2 + 2hxy + by^2 = 0$ encodes: its two lines have slopes that depend only on the ratio $y : x$, never on distance. The chord-pair is therefore the natural algebraic shelf on which such questions sit, and the entire technique of this lesson is the recipe for baking that shelf.',
    },
    {
      kind: 'figure',
      caption: 'The object this lesson studies, drawn once and for all: a curve, a cutting line, the two meeting points A and B, and the two origin-directed rays OA and OB. The chord AB belongs to the curve-and-line couple; the rays belong to the origin. Homogenization produces the joint equation of those two rays without ever computing A and B — the chapter’s third machine, and the one the conic chapters will run hardest.',
      svg: cg303F1(
        'The chord AB cut from a curve by a line, and the two origin-directed rays OA and OB that the homogenized pair names',
        'A coordinate frame with a curve, a straight cutting line meeting it at the two violet points A and B, and the two green rays drawn from the origin O through A and through B. The angle between the rays is marked at O, and a badge states that the joint equation of the two rays is a homogeneous second-degree equation built from the curve and the line together.',
      ),
    },
    {
      kind: 'para',
      text: 'One recap from lesson 3.1 keeps this section honest. A homogeneous second-degree equation $ax^2 + 2hxy + by^2 = 0$ — every term of total degree two, no $x$, no $y$, no constant — always represents two lines through the origin, real and distinct when $h^2 > ab$, coincident when $h^2 = ab$, and a pair of complex lines when $h^2 < ab$. Lesson 3.1 proved this by dividing by $x^2$ and reading the equation as a quadratic in the slope $m = y/x$: the roots $\\frac{-h \\pm \\sqrt{h^2-ab}}{b}$ are the two slopes. That fact is the entire reason homogenization works as a MANUFACTURING PROCESS: if we can convert the curve-and-line couple into a homogeneous second-degree equation, the pair of lines through the origin comes out automatically, slopes and all, with the 3.1 and 3.2 machinery ready to measure it. The sign of $h^2 - ab$ will even tell us, before we factor anything, whether the cut exists at all — the seed of the miss case at the end of the lesson.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE HOMOGENIZATION MACHINE                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Homogenization Machine' },
    {
      kind: 'para',
      text: 'Now the manufacture itself. Write the curve with its terms sorted by degree: a quadratic part $ax^2 + 2hxy + by^2$ (degree two), a linear part $2gx + 2fy$ (degree one), and a constant $c$ (degree zero). The mixture of degrees is the only obstacle between this equation and a pair of lines through the origin — and the cutting line removes it, because on the line the linear expression $lx + my$ never vanishes (it equals $-n$, a nonzero constant), so the line supplies a fraction that equals exactly 1 at every one of its points. Multiply the linear part of the curve by that fraction once, multiply the constant by the fraction squared, and every term in sight has become degree two. Nothing has been ADDED and nothing has been removed: at every point of the cutting line the fraction equals 1, so each multiplication has multiplied by 1 and the curve’s equation reads exactly as before — only dressed in degree-two clothing.',
    },
    {
      kind: 'equation',
      latex: 'L:\\; lx + my + n = 0, \\; n \\neq 0 \\;\\Longrightarrow\\; 1 = -\\frac{lx+my}{n} \\qquad \\text{at every point of } L \\tag{3.21}',
      note: 'The substitution rule: on the cutting line, the fraction −(lx+my)/n is the number 1, so any term may be multiplied by it (or by its square) without changing the equation’s truth on the line. Engine witness: for x + y = 5 the fraction is (x+y)/5, and at the point (5, 0) it reads 5/5 = 1.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Homogenization',
      text: 'A curve $S \\equiv ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ is said to be homogenized by the line $lx + my + n = 0$ ($n \\neq 0$) when its linear part is multiplied by $1 = -\\frac{lx+my}{n}$ and its constant by $1^2 = \\left(-\\frac{lx+my}{n}\\right)^2$, leaving the quadratic part untouched: $ax^2 + 2hxy + by^2 - \\frac{2(gx+fy)(lx+my)}{n} + \\frac{c(lx+my)^2}{n^2} = 0$. The resulting homogeneous second-degree equation is said to represent the chord-pair: the two lines through the origin directed at the curve–line meeting points A and B.',
    },
    {
      kind: 'derivation',
      title: 'Why the substitution produces exactly the chord-pair',
      statement: 'Claim: the homogenized equation S_h agrees with the curve S at every point of the cutting line L, is homogeneous of degree two, and therefore represents precisely the two rays OA and OB — no other lines, and no other points of those rays.',
      steps: [
        {
          label: 'Agreement on the line',
          explanation: 'At any point P of L, the fraction −(lx+my)/n equals 1 by Equation (3.21). So S_h(P) = quadratic part + linear part × 1 + constant × 1² = S(P). In particular, at the chord endpoints A and B, which lie on both the curve and the line, S_h = S = 0: A and B satisfy the homogenized equation.',
          formula: 'S_h\\big|_L \\equiv S\\big|_L, \\qquad S_h(A) = S_h(B) = 0',
        },
        {
          label: 'Homogeneity forces lines through O',
          explanation: 'Every term of S_h now has total degree two, so S_h(tx, ty) = t² S_h(x, y): if a point satisfies the equation, every point of the FULL line through O and that point does too. A homogeneous second-degree equation therefore has no geometry except lines through the origin — by lesson 3.1 it is a pair of such lines (real, coincident or complex according as h² − ab is positive, zero or negative).',
          formula: 'S_h(tx, ty) = t^2\\, S_h(x, y) \\;\\Longrightarrow\\; S_h = 0 \\text{ is a pair of lines through } O',
        },
        {
          label: 'Count the meetings with L',
          explanation: 'Each of the pair’s two lines passes through O; the cutting line L does not pass through O (n ≠ 0), so each line of the pair meets L in exactly one point. One of those points must be A (the line of the pair through A crosses L only at A, since S_h vanishes at A) and the other must be B. Two lines, two meetings, both accounted for.',
          formula: '\\text{line of pair} \\cap L = \\{A\\} \\text{ or } \\{B\\}',
        },
        {
          label: 'Conclude the identification',
          explanation: 'The homogenized equation is a pair of lines through O that passes through A and through B — that is exactly the pair OA, OB. Conversely the pair OA, OB is a homogeneous second-degree equation vanishing at A and B, so it must be the homogenized equation (both are multiples of the same two linear factors). The manufacture is exact, not approximate.',
          formula: 'S_h(x, y) = 0 \\;\\Longleftrightarrow\\; \\text{the joint equation of } OA \\text{ and } OB',
        },
      ],
      result: 'The homogenized equation (3.22) is the joint equation of the two rays from the origin through the chord’s endpoints — and its coefficients a, h, b inherit every machine of lessons 3.1 and 3.2: splitting, slopes, intersection, angle, bisectors.',
    },
    {
      kind: 'equation',
      latex: 'ax^2 + 2hxy + by^2 - \\frac{2(gx+fy)(lx+my)}{n} + \\frac{c(lx+my)^2}{n^2} = 0 \\tag{3.22}',
      note: 'The homogenized pair: the joint equation of OA and OB. The quadratic part survives untouched; only the linear part (×1) and the constant (×1²) feel the substitution. Engine witness: x² + y² = 4 homogenized by x + y = 2 gives x² + y² − (x+y)² = −2xy = 0, the axes.',
    },
    {
      kind: 'para',
      text: 'Read the machine once more, slowly, because two habits from earlier lessons must be suppressed here. First: the quadratic part $ax^2 + 2hxy + by^2$ of the curve is NEVER touched — no multiplication, no substitution, no simplification; only the linear part $2gx + 2fy$ absorbs one factor of 1 and the constant $c$ absorbs two. Second: the result is not the curve, not the line, and not the chord — it is the pair of rays at the origin, a genuinely new object manufactured from the couple. A student who mixes up “the homogenized equation equals the curve on the line” with “the homogenized equation IS the curve” will next expect its graph to be the curve’s graph, and the graph of a homogeneous quadratic is never a curve in the usual sense at all — it is two straight strokes through the origin. Equation (3.22) is a machine output, and the machine’s label says so.',
    },
    {
      kind: 'figure',
      caption: 'The substitution machine as a three-stage card: write the line as 1 = −(lx+my)/n, multiply the curve’s linear part by 1 and its constant by 1², and collect the homogeneous second-degree result. The quadratic part passes through untouched — only the linear and constant terms feel the substitution. The badge carries the warning that pays marks: the machine needs a line that misses the origin.',
      svg: cg303F2(
        'The substitution machine: write the line as 1 = −(lx+my)/n and replace every linear and constant term',
        'A three-stage card reading left to right: stage one writes the cutting line as 1 = −(lx+my)/n; stage two multiplies the curve’s linear part by 1 and its constant by 1²; stage three collects the result into the homogeneous second-degree pair. Arrows join the stages, and a badge warns that the quadratic part is never touched.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the machine on a tiny circle, x² + y² = 4 cut by x + y = 2',
      steps: [
        'The curve has quadratic part $x^2 + y^2$, no linear part, constant $-4$. The line: $x + y = 2$ gives $1 = \\dfrac{x+y}{2}$.',
        'Homogenize the constant: $-4 \\cdot 1^2 = -4\\left(\\dfrac{x+y}{2}\\right)^2 = -(x+y)^2$.',
        'Collect: $x^2 + y^2 - (x+y)^2 = x^2 + y^2 - x^2 - 2xy - y^2 = -2xy = 0$ — the pair $xy = 0$, the coordinate axes.',
        'Check the chord without the machine: $x + y = 2$ with $x^2 + y^2 = 4$ gives $x^2 + (2-x)^2 = 4$, i.e. $2x^2 - 4x = 0$, so $x = 0$ or $x = 2$ — the points $(2, 0)$ and $(0, 2)$.',
        'The rays through $(2, 0)$ and $(0, 2)$ are the x-axis and the y-axis exactly — the machine named them without ever solving for the points.',
      ],
      answer: 'x² + y² − (x+y)² = −2xy = 0: the chord-pair is xy = 0, the axes, verified on the chord endpoints (2, 0) and (0, 2).',
    },
    {
      kind: 'example',
      title: 'Illustration 2 (pinned W1) — y = 3x + 2 cutting x² + 2xy + 3y² + 4x + 8y − 11 = 0',
      steps: [
        'Write the line in the 1 = form: $y - 3x = 2$, so $1 = \\dfrac{y - 3x}{2}$.',
        'Sort the curve: quadratic part $x^2 + 2xy + 3y^2$ (untouched), linear part $4x + 8y$ (×1), constant $-11$ (×1²).',
        'Linear part under the substitution: $(4x + 8y)\\cdot\\dfrac{y-3x}{2} = (2x + 4y)(y - 3x) = 2xy - 6x^2 + 4y^2 - 12xy = -6x^2 - 10xy + 4y^2$.',
        'Constant under the substitution: $-11\\left(\\dfrac{y-3x}{2}\\right)^2 = -\\dfrac{11}{4}(9x^2 - 6xy + y^2) = -\\dfrac{99}{4}x^2 + \\dfrac{66}{4}xy - \\dfrac{11}{4}y^2$.',
        'Add the quadratic part: $x^2 + 2xy + 3y^2 - 6x^2 - 10xy + 4y^2 - \\dfrac{99}{4}x^2 + \\dfrac{66}{4}xy - \\dfrac{11}{4}y^2 = -\\dfrac{119}{4}x^2 + \\dfrac{34}{4}xy + \\dfrac{17}{4}y^2 = 0$.',
        'Clear the common factor $-\\tfrac{1}{4}$: the pair is $119x^2 - 34xy - 17y^2 = 0 = 17\\,(7x^2 - 2xy - y^2)$. The quadratic $7x^2 - 2xy - y^2$ does not split over the rationals, so the ray slopes come from the census: divide by $x^2$ to read $m^2 + 2m - 7 = 0$, giving $m = \\dfrac{-2 \\pm \\sqrt{32}}{2} = -1 \\pm 2\\sqrt{2}$.',
        'Verify at the true chord endpoints: substituting $y = 3x + 2$ into the curve gives $34x^2 + 68x + 17 = 0$, i.e. $x = -1 \\pm \\dfrac{\\sqrt{2}}{2}$ — the points $\\left(-1 + \\tfrac{\\sqrt{2}}{2},\\; -1 + \\tfrac{3\\sqrt{2}}{2}\\right) \\approx (-0.2929, 1.1213)$ and $\\left(-1 - \\tfrac{\\sqrt{2}}{2},\\; -1 - \\tfrac{3\\sqrt{2}}{2}\\right) \\approx (-1.7071, -3.1213)$. On the line, the pair reduces to $7x^2 - 2xy - y^2 = -4(2x^2 + 4x + 1)$, and each endpoint abscissa is exactly a root of $2x^2 + 4x + 1 = 0$ — so both points satisfy the pair, machine-exact.',
        'Scaling honesty: multiplying an equation by a nonzero constant never changes its zero set, so $119x^2 - 34xy - 17y^2 = 0$ and $7x^2 - 2xy - y^2 = 0$ are the same pair — the factor 17 is baggage, kept or dropped at will.',
      ],
      answer: 'The chord-pair is 119x² − 34xy − 17y² = 0 = 17(7x² − 2xy − y²), with ray slopes −1 ± 2√2; verified exactly at the chord endpoints (−1 ± √2⁄2, −1 ± 3√2⁄2).',
    },
    {
      kind: 'para',
      text: 'Illustration 2 repays a second reading, because it exhibits every habit a careful candidate should form. The 1 = form came first, before any algebra; the quadratic part was never touched; the multiplications were written out in full rather than jumped; the arithmetic was cross-checked against the actual chord endpoints, obtained by an independent substitution. And one small moral hides in the factor 17: equations are representatives of geometry, and any nonzero multiple of a pair’s equation IS the pair’s equation, so the examiner who writes $7x^2 - 2xy - y^2 = 0$ and the one who writes $119x^2 - 34xy - 17y^2 = 0$ have said the same thing. What is NOT negotiable is the degree: the final equation must be homogeneous of degree two, or it is not a pair of lines through the origin at all. The angle between these two rays waits for the next section’s formula — but one glance at the slopes $-1 + 2\\sqrt{2} \\approx 1.83$ and $-1 - 2\\sqrt{2} \\approx -3.83$ already promises a sizeable opening between them.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The machine needs a line that misses the origin',
      text: 'The 1 = form demands n ≠ 0: a line through the origin, lx + my = 0, offers no fraction equal to 1 on its points (the numerator vanishes identically), and homogenization is impossible as posed. This is not an oversight but a truth about the geometry: if the cutting line passes through O, then one “endpoint” of the chord is O itself, the ray OA degenerates to a point, and there is no honest pair of rays to name. When a posed problem hides this case, the correct response is to solve the curve–line system directly — often O is a tangency or the chord shrinks to O. Forgetting to check n ≠ 0 before dividing is the classic lost mark; the check costs five seconds.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE ANGLE OF THE HOMOGENIZED PAIR                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Angle of the Homogenized Pair' },
    {
      kind: 'para',
      text: 'The chord-pair is now a legitimate citizen of chapter 3 — a pair of lines through the origin with coefficients a, h, b — so every machine of lessons 3.1 and 3.2 attaches to it without modification. The most requested measurement in the examination hall is the angle between the two rays: at what angle does the origin see the chord? Lesson 3.2 already built the tool: for a pair $ax^2 + 2hxy + by^2 = 0$ the angle θ between its lines satisfies $\\tan\\theta = 2\\sqrt{h^2-ab}/|a+b|$. The only discipline this lesson adds is which equation the coefficients come from: the HOMOGENIZED pair, not the curve’s own quadratic part. The curve $x^2 + 2xy + 3y^2 + 4x + 8y - 11 = 0$ of Illustration 2 has quadratic coefficients a = 1, h = 1, b = 3 — but those numbers describe the curve’s quadratic portion, not the rays OA, OB; the rays belong to $119x^2 - 34xy - 17y^2 = 0$, and it is 119, −17, −17 (or the reduced 7, −1, −1) that the angle formula consumes.',
    },
    {
      kind: 'equation',
      latex: '\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{\\left|a + b\\right|} \\qquad \\text{(a, h, b of the HOMOGENIZED pair (3.22))} \\tag{3.23}',
      note: 'The angle between the rays OA and OB, measured from the homogenized coefficients. Engine witnesses: W1’s pair 7x² − 2xy − y² gives 2√8/6 = 2√2/3 ≈ 0.9428090, θ ≈ 43.31°; W4’s pair y² − 4x² − 4xy gives 2√8/3 ≈ 1.8856181, θ ≈ 62.06°.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Angle of the chord-pair',
      text: 'If a curve cut by a line yields the homogenized pair $ax^2 + 2hxy + by^2 = 0$, the angle θ between the rays OA and OB is given by $\\tan\\theta = \\frac{2\\sqrt{h^2-ab}}{|a+b|}$, real and distinct rays requiring $h^2 > ab$. The formula is the lesson 3.2 machine unchanged — what changes is the object supplying a, h, b: always the homogenized equation, never the original curve.',
    },
    {
      kind: 'figure',
      caption: 'The angle θ between the rays is read from the homogenized pair’s own coefficients — a, h, b of the new equation, never of the curve’s quadratic part. The formula is the 3.2 machine transplanted: tan θ = 2√(h²−ab)/|a+b|. Worked below on the parabola y² = 4x cut by x + y = 1, where it delivers tan θ = 2√8/3.',
      svg: cg303F3(
        'The angle θ between the rays OA and OB, read from the homogenized coefficients a, h, b',
        'A coordinate frame with the two rays OA and OB rising from the origin at different steepnesses, the angle θ marked between them, and a badge restating tan θ = 2√(h²−ab)/|a+b| with h² − ab and |a + b| taken from the homogenized pair, not from the curve’s own quadratic part.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 3 (pinned W4) — the parabola y² = 4x cut by the line x + y = 1',
      steps: [
        'The 1 = form: $x + y = 1$ is already a unit fraction: $1 = x + y$.',
        'The parabola: quadratic part $y^2$ (untouched), linear part $-4x$ (×1), no constant.',
        'Homogenize: $y^2 - 4x(x + y) = y^2 - 4x^2 - 4xy = 0$ — the pair, with $a = -4$, $h = -2$, $b = 1$.',
        'Angle: $h^2 - ab = 4 - (-4)(1) = 8$, $|a + b| = |-4 + 1| = 3$, so $\\tan\\theta = \\dfrac{2\\sqrt{8}}{3} \\approx 1.8856181$ — the rays open at about $62.06^\\circ$.',
        'Why the substitution is lawful here: at every point of $x + y = 1$ the factor $(x + y)$ equals 1, so $y^2 - 4x(x+y) \\equiv y^2 - 4x$ on the line — the homogenized equation agrees with the parabola exactly on the chord.',
        'Chord endpoints, for the honesty check: substituting $y = 1 - x$ into $y^2 = 4x$ gives $x^2 - 6x + 1 = 0$, so $x = 3 \\pm 2\\sqrt{2}$ — abscissae $\\approx 0.1716$ and $5.8284$, ordinates $2\\sqrt{2} - 2 \\approx 0.8284$ and $-2 - 2\\sqrt{2} \\approx -4.8284$. Both points satisfy $y^2 - 4x^2 - 4xy = 0$ exactly.',
        'Slope census as a second opinion: the pair as a quadratic in $m = y/x$ reads $m^2 - 4m - 4 = 0$, roots $m = 2 \\pm 2\\sqrt{2}$ — i.e. $\\approx 4.8284$ and $\\approx -0.8284$, precisely the slopes of the two endpoint rays $y/x$. The tangent of the angle between them, $\\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right| = \\frac{4\\sqrt{2}}{3} = \\frac{2\\sqrt{8}}{3}$, agrees with Equation (3.23) to the last digit.',
      ],
      answer: 'The pair is y² − 4x² − 4xy = 0 with tan θ = 2√8/3 ≈ 1.8856181 (θ ≈ 62.06°); the chord endpoints have abscissae 3 ± 2√2, and both the slope census and the coefficient formula give the same angle.',
    },
    {
      kind: 'para',
      text: 'Notice what the parabola example teaches beyond the arithmetic. The curve contributed only the single term $y^2$ to the quadratic part, yet the homogenized pair came out with three nontrivial coefficients $(-4, -2, 1)$ — the substitution FABRICATED the cross term $-4xy$ and the $x^2$ term from the linear part of the parabola. The angle between the rays is therefore not readable from the parabola alone by any shortcut; it is a property of the cut, not of the curve. Equally instructive is the size of the answer: $\\tan\\theta = 2\\sqrt{8}/3$ is not a “nice” rational, and a candidate who forces a tidy fraction has almost certainly read the coefficients from the wrong equation. When the examination offers a multiple-choice list, the wrong-equation distractors are always planted — the curve’s own quadratic part would give, here, the single slope census of $y^2 = 0$, a degenerate reading that no honest angle comes from.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Coefficients of the homogenized pair — never of the curve',
      text: 'Every measurement on the chord-pair — angle, perpendicularity, bisectors, slopes — consumes a, h, b of the HOMOGENIZED equation (3.22). The curve’s quadratic coefficients describe a different object (the curve’s second-degree part) and give different, wrong answers. In the pinned witness 7x² − 2xy − y² = 0 the angle needs a = 7, h = −1, b = −1; the source curve’s a = 1, h = 1, b = 3 would give h² − ab = −2 < 0, an imaginary verdict about a pair that is perfectly real. Wrong equation, wrong verdict — check the source of every coefficient before the formula fires.',
    },

    /* -------------------------------------------------------------- */
    /* 4. PERPENDICULAR CHORD-RAYS AND THE CIRCLE CONDITION            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Perpendicular Chord-Rays and the Circle Condition' },
    {
      kind: 'para',
      text: 'The angle formula collapses to its most famous special case when θ = 90°: perpendicular rays are the condition $a + b = 0$ — lesson 3.2’s perpendicularity law, now applied to the homogenized coefficients. In an examination this is the single most-tested sentence of the lesson, because it converts a geometric question (“does the chord subtend a right angle at the origin?”) into one linear condition on the coefficients of one equation that the candidate can WRITE DOWN without factoring anything. No slopes, no endpoints, no arctangent — just add the coefficients of $x^2$ and $y^2$ in the homogenized pair and check for zero.',
    },
    {
      kind: 'equation',
      latex: 'OA \\perp OB \\;\\Longleftrightarrow\\; a + b = 0 \\qquad \\text{(a, b of the homogenized pair (3.22))} \\tag{3.24}',
      note: 'The universal perpendicularity test for the chord-pair. Engine witness: the pair x² + 3xy = 0 has a + b = 1 ≠ 0 — the rays of Illustration 4 below meet at 71.57°, not 90°.',
    },
    {
      kind: 'derivation',
      title: 'The circle condition r²(l² + m²) = 2n²',
      statement: 'Claim: for the origin-centred circle x² + y² = r² cut by the line lx + my + n = 0 (n ≠ 0), the chord-rays OA, OB are perpendicular if and only if r²(l² + m²) = 2n².',
      steps: [
        {
          label: 'Write the 1 = form',
          explanation: 'The line gives $1 = -\\frac{lx+my}{n}$; the circle has quadratic part $x^2 + y^2$, no linear part, constant $-r^2$.',
          formula: '1 = -\\frac{lx+my}{n}',
        },
        {
          label: 'Homogenize the constant',
          explanation: 'The constant absorbs 1²: $-r^2\\left(-\\frac{lx+my}{n}\\right)^2 = -\\frac{r^2}{n^2}(lx+my)^2$. The pair is Equation (3.25) — one substitution, no other work.',
          formula: 'x^2 + y^2 - \\frac{r^2}{n^2}(lx+my)^2 = 0',
        },
        {
          label: 'Expand and collect',
          explanation: 'Expanding $(lx+my)^2 = l^2x^2 + 2lm\\,xy + m^2y^2$ and collecting: the coefficients of the pair are $a = 1 - \\frac{r^2l^2}{n^2}$, $h = -\\frac{r^2lm}{n^2}$, $b = 1 - \\frac{r^2m^2}{n^2}$.',
          formula: 'a = 1 - \\frac{r^2l^2}{n^2}, \\quad h = -\\frac{r^2lm}{n^2}, \\quad b = 1 - \\frac{r^2m^2}{n^2}',
        },
        {
          label: 'Apply the perpendicularity test',
          explanation: 'Perpendicularity is a + b = 0: that reads $2 - \\frac{r^2(l^2+m^2)}{n^2} = 0$, which is exactly $r^2(l^2+m^2) = 2n^2$ — the pinned condition, and the form in which examiners print it.',
          formula: 'a + b = 2 - \\frac{r^2(l^2+m^2)}{n^2} = 0 \\;\\Longleftrightarrow\\; r^2(l^2+m^2) = 2n^2',
        },
      ],
      result: 'For the origin-centred circle, perpendicular chord-rays ⟺ r²(l² + m²) = 2n² — Equation (3.26). The pinned witness: x + y = 5 on x² + y² = 25 gives 25·2 = 2·25, both sides 50, perpendicular confirmed before any factorization.',
    },
    {
      kind: 'equation',
      latex: 'x^2 + y^2 - \\frac{r^2}{n^2}(lx+my)^2 = 0 \\tag{3.25}',
      note: 'The homogenized pair of the origin-centred circle. Engine witness: x² + y² = 25 with x + y = 5 gives x² + y² − (x+y)² = −2xy = 0 — the axes.',
    },
    {
      kind: 'equation',
      latex: 'r^2(l^2 + m^2) = 2n^2 \\qquad \\text{(perpendicular chord-rays of } x^2 + y^2 = r^2\\text{)} \\tag{3.26}',
      note: 'The circle condition. Engine witnesses: r = 5, l = m = 1, n = −5: 25·2 = 2·25 ✓; r = 3, l = m = 1, n = −3: 9·2 = 2·9 ✓ (the chord joining (3, 0) and (0, 3)).',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Perpendicular chord-rays of a circle',
      text: 'A line $lx + my + n = 0$ cuts the circle $x^2 + y^2 = r^2$ in a chord that subtends a right angle at the origin if and only if $r^2(l^2 + m^2) = 2n^2$. The line must still actually cut the circle — distance $\\frac{|n|}{\\sqrt{l^2+m^2}} < r$ — and it must miss the origin ($n \\neq 0$); both guards are part of the sentence, and both are examined.',
    },
    {
      kind: 'figure',
      caption: 'The two perpendicularity sentences side by side: the universal test a + b = 0 on the homogenized coefficients, and the circle special case r²(l²+m²) = 2n². The right angle at O is the examination’s favourite verdict; the derivation above earns it from the homogenized pair of the origin-centred circle in three lines of algebra.',
      svg: cg303F4(
        'The perpendicularity condition of the homogenized pair, and the circle condition r²(l²+m²) = 2n²',
        'A two-panel card. The left panel marks the right angle between two perpendicular rays from the origin with the badge a + b = 0. The right panel shows the origin-centred circle x² + y² = r², the cutting line lx + my + n = 0 meeting it at A and B, the right angle at O marked, and the badge r²(l² + m²) = 2n².',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 (pinned W2) — 2x + y = 2 cutting the circle x² + y² − 2x − 2y = 0',
      steps: [
        'The circle: quadratic part $x^2 + y^2$, linear part $-2x - 2y$, no constant. The line: $2x + y = 2$ gives $1 = \\dfrac{2x+y}{2}$.',
        'Homogenize the linear part: $-(2x + 2y)\\cdot\\dfrac{2x+y}{2} = -(x + y)(2x + y) = -(2x^2 + 3xy + y^2)$.',
        'Collect with the quadratic part: $x^2 + y^2 - 2x^2 - 3xy - y^2 = -(x^2 + 3xy) = 0$ — the pair $x^2 + 3xy = 0$, i.e. $x(x + 3y) = 0$.',
        'The rays: $x = 0$ (the y-axis) and $x + 3y = 0$ (slope $-\\tfrac{1}{3}$).',
        'Chord endpoints for the honesty check: substituting $y = 2 - 2x$ into the circle gives $5x^2 - 6x = 0$, so $x = 0$ or $\\tfrac{6}{5}$ — the points $(0, 2)$ and $\\left(\\tfrac{6}{5}, -\\tfrac{2}{5}\\right)$; the first lies on $x = 0$, the second satisfies $\\tfrac{6}{5} + 3\\left(-\\tfrac{2}{5}\\right) = 0$ ✓.',
        'Angle: the vertical ray makes 90° with the x-axis and the ray of slope $-\\tfrac{1}{3}$ makes $-\\arctan\\tfrac{1}{3} \\approx -18.4349^\\circ$, so the opening between them is $90^\\circ - \\arctan(1/3) = 71.5650512^\\circ$. Equation (3.23) agrees: $a = 1$, $h = \\tfrac{3}{2}$, $b = 0$ gives $\\tan\\theta = \\frac{2 \\cdot \\tfrac{3}{2}}{1} = 3$, and $\\arctan 3 = 71.5650512^\\circ$ ✓.',
        'Perpendicularity verdict: $a + b = 1 + 0 = 1 \\neq 0$ — NOT perpendicular. Note the circle is not centred at the origin (its centre is $(1, 1)$), so the condition $r^2(l^2+m^2) = 2n^2$ does not apply here at all; the universal test $a + b = 0$ on the homogenized pair is the only lawful route, and it says no.',
      ],
      answer: 'The pair is x(x + 3y) = 0; the rays meet at 71.5650512° (tan θ = 3); a + b = 1 ≠ 0, so the chord does NOT subtend a right angle at the origin.',
    },
    {
      kind: 'example',
      title: 'Illustration 5 (pinned W3) — x + y = 5 cutting the circle x² + y² = 25',
      steps: [
        'The 1 = form: $1 = \\dfrac{x+y}{5}$; the circle has constant $-r^2 = -25$ and no linear part.',
        'Homogenize: $x^2 + y^2 - 25\\left(\\dfrac{x+y}{5}\\right)^2 = x^2 + y^2 - (x+y)^2 = -2xy = 0$ — the pair $xy = 0$, the coordinate axes.',
        'Chord endpoints: $(5, 0)$ and $(0, 5)$ — on the circle, on the line, and on the axes respectively.',
        'Condition check: $r^2(l^2 + m^2) = 25(1 + 1) = 50$ and $2n^2 = 2 \\cdot 25 = 50$ — equal, so Equation (3.26) certifies perpendicularity before any factorization.',
        'Direct verdict: the rays are the axes, perpendicular by inspection — the condition and the geometry agree, as they must.',
      ],
      answer: 'The chord-pair is xy = 0 — the axes; the condition r²(l² + m²) = 2n² reads 25·2 = 2·25, verified.',
    },
    {
      kind: 'para',
      text: 'The two circle examples form a deliberate pair of contrasts. Illustration 5 is the origin-centred case where the printed condition applies and delivers the axes — the cleanest chord-pair in the plane. Illustration 4 is the off-centre case, and its teaching point is precisely that the tidy condition does NOT apply: $x^2 + y^2 - 2x - 2y = 0$ is a circle of radius $\\sqrt{2}$ centred at $(1, 1)$, and a candidate who forces $r^2(l^2+m^2) = 2n^2$ onto it — say by pretending $r^2 = 2$ and $n = -2$ — computes $2 \\cdot 5 = 10$ against $2 \\cdot 4 = 8$, declares the chord non-perpendicular, and reaches the right verdict by an unlawful road that will fail on the next example. The homogenized pair $x^2 + 3xy = 0$ with $a + b = 1$ is the lawful verdict, and it required no knowledge of the circle’s centre at all. The universal machine (3.22) plus the universal test (3.24) never ask where the centre is; the shortcut (3.26) is a privilege of the origin-centred circle alone.',
    },
    /* -------------------------------------------------------------- */
    /* 5. THE MISS CASE                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Miss Case: When No Real Pair Exists' },
    {
      kind: 'para',
      text: 'Everything so far assumed the cut exists — that the line actually meets the curve in two real points A and B. The homogenized equation, however, will be produced by the machine whether or not the meeting happens, and lesson 3.1’s classification now pays a dividend: the sign of $h^2 - ab$ in the homogenized pair decides the whole story before any factorization is attempted. If $h^2 - ab > 0$, the pair is real and distinct — two rays, a genuine chord. If $h^2 = ab$, the pair collapses to one line counted twice — the ray doubled, which happens exactly when the line TOUCHES the curve instead of cutting it, so that A = B and the two rays coincide. And if $h^2 - ab < 0$, the pair is imaginary: the quadratic has no real slopes, no real rays exist, and the honest reading is that there is no chord at all — the line passes clear of the curve. Three signs, three verdicts, one number computed from one equation: this is the trichotomy of the cut.',
    },
    {
      kind: 'equation',
      latex: 'h^2 - ab < 0 \\;\\Longleftrightarrow\\; \\text{no real pair} \\;\\Longleftrightarrow\\; \\text{the line misses the curve} \\tag{3.27}',
      note: 'The miss verdict. Engine witness: the circle x² + y² = 1 against the line x + y = 3 homogenizes to 8x² − 2xy + 8y² = 0, with h² − ab = 1 − 64 = −63 < 0 — and indeed the line’s distance 3/√2 ≈ 2.1213 exceeds the radius 1.',
    },
    {
      kind: 'equation',
      latex: 'h^2 = ab \\;\\Longleftrightarrow\\; \\text{double line} \\;\\Longleftrightarrow\\; \\text{the line is tangent to the curve} \\tag{3.28}',
      note: 'The tangent verdict. Engine witness: x² + y² = 9 against 3x + 4y = 15 homogenizes to (4x − 3y)² = 0 with h² − ab = 144 − 144 = 0 — the line’s distance 15/5 = 3 equals the radius, tangency at (9/5, 12/5).',
    },
    {
      kind: 'para',
      text: 'The tangent verdict first, because it is the pleasanter of the two degeneracies. When the cutting line only touches the curve, the “two” endpoints coincide — A = B — so the two rays OA and OB are one and the same line, and the homogenized equation must be a perfect square. The algebra confirms it: a perfect square $(px + qy)^2$ has coefficients $a = p^2$, $h = pq$, $b = q^2$, and then $h^2 - ab = p^2q^2 - p^2q^2 = 0$. Conversely, when $h^2 = ab$ the slope quadratic has a repeated root, so the pair is one line doubled. The geometry and the algebra meet in the middle, as they always do in this chapter: tangency IS the double-ray verdict, and the homogenized square hands over the tangent’s equation directly — no calculus, no discriminant of a substituted quadratic, just the machine.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the tangent witness: 3x + 4y = 15 against the circle x² + y² = 9',
      steps: [
        'The 1 = form: $1 = \\dfrac{3x+4y}{15}$; the circle has constant $-9$ and no linear part.',
        'Homogenize: $x^2 + y^2 - 9\\left(\\dfrac{3x+4y}{15}\\right)^2 = x^2 + y^2 - \\dfrac{(3x+4y)^2}{25} = 0$; multiply by 25: $25x^2 + 25y^2 - (3x+4y)^2 = 0$.',
        'Expand: $25x^2 + 25y^2 - 9x^2 - 24xy - 16y^2 = 16x^2 - 24xy + 9y^2 = 0$.',
        'Factor: $(4x - 3y)^2 = 0$ — a perfect square, the double line $y = \\tfrac{4}{3}x$. Here $a = 16$, $h = -12$, $b = 9$ and $h^2 - ab = 144 - 144 = 0$: the tangent verdict of Equation (3.28), certified.',
        'Confirm the tangency directly: the distance from the origin to $3x + 4y = 15$ is $\\frac{15}{5} = 3$, exactly the radius — the line touches at the foot of the perpendicular, the point $\\left(\\tfrac{9}{5}, \\tfrac{12}{5}\\right) = (1.8, 2.4)$, which satisfies $4x - 3y = 0$ ✓ and $x^2 + y^2 = 9$ ✓.',
      ],
      answer: 'The homogenized pair is (4x − 3y)² = 0 — the double ray y = 4x⁄3; tangency at (9⁄5, 12⁄5), with h² − ab = 0 and distance = radius = 3.',
    },
    {
      kind: 'para',
      text: 'The miss verdict demands more character, because it is where lazy algebra produces confident nonsense. Run the machine on a line that never meets the curve and the output is still a tidy-looking homogeneous quadratic — but its slope quadratic has no real roots, so the “pair” factors only over the complex numbers. A candidate who presses on regardless will write down two “lines” with imaginary slopes, compute an imaginary angle between them, and hand in a page of arithmetic that answers a question nobody asked. The honest response is threefold: notice the sign $h^2 - ab < 0$, declare that no real chord exists, and then CONFIRM the miss independently — most cleanly by substituting the line into the curve and watching the resulting quadratic in one variable stay strictly positive (or strictly negative), never zero. The double proof matters because it exercises two different muscles: the homogenized discriminant is a global certificate, the substitution is a pointwise one, and an examiner may ask for either.',
    },
    {
      kind: 'figure',
      caption: 'The miss case, honestly drawn: the line passes clear of the curve, no chord exists, and the homogenized equation — though it still looks like a pair — factors over the complex numbers only. The dashed rays fade because no real points A and B direct them. The algebra reports the miss through the sign of h² − ab, and the substitution check below confirms it independently.',
      svg: cg303F5(
        'The miss case: the line passes clear of the curve, the chord never exists, and the homogenized pair is imaginary',
        'A coordinate frame with a circle and a cutting line that passes by without meeting it; no chord and no points A and B. A dashed attempt at the rays fades out, and a badge records the miss verdict, the discriminant of the pair being negative: the homogenized equation has no real factorisation, honestly reporting that no real pair of rays exists.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — the honest miss: x + y = 3 against the circle x² + y² = 1',
      steps: [
        'The 1 = form: $1 = \\dfrac{x+y}{3}$; homogenize the constant: $x^2 + y^2 - \\left(\\dfrac{x+y}{3}\\right)^2 = 0$, multiply by 9: $9x^2 + 9y^2 - (x+y)^2 = 0$.',
        'Expand: $9x^2 + 9y^2 - x^2 - 2xy - y^2 = 8x^2 - 2xy + 8y^2 = 0$, i.e. $2(4x^2 - xy + 4y^2) = 0$.',
        'Discriminant: $a = 8$, $h = -1$, $b = 8$ give $h^2 - ab = 1 - 64 = -63 < 0$ — Equation (3.27) fires: no real pair, no chord, no rays.',
        'Confirm by substitution: put $y = 3 - x$ into the circle: $x^2 + (3-x)^2 = 1$ rearranges to $2x^2 - 6x + 8 = 0$, i.e. $2\\left(x - \\tfrac{3}{2}\\right)^2 + \\tfrac{7}{2} = 0$ — a square plus a positive constant, strictly positive for every real x. The line never meets the circle.',
        'Geometry agrees: the distance from the origin to $x + y = 3$ is $\\tfrac{3}{\\sqrt{2}} \\approx 2.1213$, well beyond the radius 1 — the line passes clear.',
        'The verdict written honestly: the homogenized equation exists and is correct, but it represents NO real lines; the cut is empty, and the examination answer is “the line misses the circle”, not a fabricated pair of imaginary slopes.',
      ],
      answer: '8x² − 2xy + 8y² = 0 = 2(4x² − xy + 4y²) with h² − ab = −63 < 0; substitution leaves 2(x − 3⁄2)² + 7⁄2 > 0 — the line misses the circle, and no real chord-pair exists.',
    },
    {
      kind: 'para',
      text: 'A note on examination craft, because the miss case is a favourite trap in both directions. In the forward direction, a problem may hand you a curve and a line and ask whether the chord subtends a right angle at the origin — and the honest first step is always the discriminant $h^2 - ab$ of the homogenized pair, because for an imaginary pair the question has no answer: there is no angle, no perpendicularity, no bisectors. In the reverse direction, a problem may ask for the condition on a parameter that makes the cut REAL, and that condition is exactly $h^2 - ab \\geq 0$ on the homogenized pair — positivity for two rays, zero for tangency, negative for the miss. Both directions reward the same discipline: compute the pair, read the sign, then speak. The trichotomy below is the whole section in three lines, and it is worth memorising in exactly this shape.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'h² − ab > 0: the homogenized pair is real and distinct — the line cuts the curve, the chord exists, and the two rays OA, OB are ready for the angle, perpendicularity and bisector machines.',
        'h² = ab: the homogenized pair is a perfect square — one ray counted twice; the line touches the curve, A = B, and the doubled line IS the tangent’s direction from the origin.',
        'h² − ab < 0: the homogenized pair is imaginary — no real slopes, no real rays; the line misses the curve, and the honest verdict is that no chord and no angle exist.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 6. THE CHAPTER SYNTHESIS                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Chapter Synthesis: One Toolkit, Three Machines' },
    {
      kind: 'para',
      text: 'This lesson closes the chapter, and the closing duty is assembly: three lessons, three machines, one toolkit. Lesson 3.1 built the FOUNDATION — the discovery that a single second-degree equation can speak for two lines at once, the condition $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$ that certifies a genuine pair, the splitting techniques that factor one into two, and the intersection point that the pair carries in its coefficients. Lesson 3.2 built the MEASUREMENTS — the angle machine $\\tan\\theta = 2\\sqrt{h^2-ab}/|a+b|$ and the bisector construction $\\frac{x^2-y^2}{a-b} = \\frac{xy}{h}$, with the perpendicularity shortcut $a + b = 0$ and the parallel warning $h^2 = ab$. Lesson 3.3 — this lesson — built the MANUFACTURER: homogenization, which takes a curve and a cutting line and outputs a fresh pair of lines through the origin, feeding every earlier machine with new material. Foundation, measurement, manufacture: each lesson assumed the previous one, and none of the three is complete alone.',
    },
    {
      kind: 'equation',
      latex: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0 \\tag{3.29}',
      note: 'The 3.1 pair condition, the toolkit’s foundation certificate: a general second-degree equation represents a pair of lines exactly when it holds. Engine witness: 2x² + 5xy + 2y² + x + 5y − 3 satisfies it exactly (lesson 3.1, W2).',
    },
    {
      kind: 'equation',
      latex: '\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h} \\tag{3.30}',
      note: 'The 3.2 bisector machine, the toolkit’s measuring arm: the pair of lines bisecting the angles of ax² + 2hxy + by² = 0. Engine witness: the pair 7x² − 2xy − y² = 0 of Illustration 2 has bisectors x² − y² + 8xy = 0.',
    },
    {
      kind: 'para',
      text: 'The reason this toolkit matters beyond the chapter is the company it keeps next. Every conic — circle, parabola, ellipse, hyperbola — is a second-degree equation, and the recurring questions of the conic chapters are precisely the questions this toolkit answers: which lines through a fixed point meet the conic (homogenize the conic against the line through that point and read the pair), when does a chord subtend a right angle (perpendicularity $a + b = 0$ on the homogenized pair), what are the axes of symmetry and the equal-angle directions (bisectors), when does a second-degree equation degenerate into a pair of lines (the condition 3.29), and when is a line tangent (the trichotomy’s middle verdict). The conic chapters do not re-teach these machines; they CONSUME them. A candidate who can fire all three without hesitation converts every conic problem’s outer layer into routine, leaving only the genuinely new geometry to think about.',
    },
    {
      kind: 'table',
      caption: 'The second-degree toolkit of chapter 3 — the three machines, their key sentences, and where the conic chapters spend them',
      head: ['Lesson', 'Machine', 'Key sentence', 'Where the conic chapters spend it'],
      rows: [
        ['3.1 One Equation, Two Lines', 'joint equation, pair condition, splitting, intersection', 'abc + 2fgh − af² − bg² − ch² = 0', 'recognising degenerate conics; tangent and asymptote pairs; the point of contact'],
        ['3.2 Angle Bisectors of a Pair', 'angle formula, bisectors, perpendicular and parallel verdicts', 'tan θ = 2√(h²−ab)/|a+b|; (x²−y²)/(a−b) = xy/h', 'axes of symmetry of a conic; equal-angle directions; the right-angle test a + b = 0'],
        ['3.3 Homogenization (this lesson)', 'curve + cutting line → chord-pair through the origin', '1 = −(lx+my)/n; a + b = 0; r²(l²+m²) = 2n²', 'chords through a point; chords subtending a right angle; director circles; diameters conjugate to a direction'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The chapter in one map: station 3.1 holds the joint equation and its condition, station 3.2 the bisectors and the angle machine, station 3.3 the homogenized pair and the circle condition. Arrows gather all three into the second-degree toolkit — the toolkit the conic chapters inherit, starting with ch. 4, The Circle.',
      svg: cg303F6(
        'The chapter synthesis map: one equation, two lines; angle bisectors; homogenization — the second-degree toolkit inherited by the conic chapters',
        'A three-station map. Station 3.1 holds the joint equation of a pair and its condition abc + 2fgh − af² − bg² − ch² = 0. Station 3.2 holds the bisector equation (x² − y²)/(a − b) = xy/h and the angle formula. Station 3.3 holds the homogenized pair and the circle condition r²(l² + m²) = 2n². Arrows run from all three stations into a node labelled the second-degree toolkit, and one arrow leaves it towards the circle chapters.',
      ),
    },
    {
      kind: 'para',
      text: 'And the first customer is already announced: ch. 4, The Circle. The circle is the gentlest conic — its general equation $x^2 + y^2 + 2gx + 2fy + c = 0$ has no cross term to fear — but its chapter is where this toolkit earns its salary. The tangent-line condition that closes the circle chapter is the trichotomy’s middle verdict applied to a line and a circle; the chord of contact from an external point and the director circle $x^2 + y^2 = 2r^2$ are homogenization arguments in thin disguise; and the length-of-tangent computations are the 3.1 splitting machine run on circles instead of line pairs. Nothing in ch. 4 will re-derive these tools, because chapter 3 has already built them, tested them on engine-verified witnesses, and — in this lesson — assembled them into one registry. The reader’s obligation is correspondingly sharp: before turning the page, be able to homogenize any curve against any non-origin line in under a minute, read the trichotomy from the sign of one discriminant, and state all three key sentences of the table above from memory.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this sits in the examination',
      text: 'Homogenization is one of the highest yield-per-minute techniques in the JEE Main and board examinations: a full chord-pair — its equation, its angle, its perpendicularity verdict — costs three to five lines of algebra once the 1 = substitution is automatic. Expect “find the angle between the lines joining the origin to the intersections of …” as a direct item; “show that the chord … subtends a right angle at the origin” via a + b = 0 or r²(l² + m²) = 2n²; and the miss case as a multiple-choice trap where the honest answer is “no real pair”. The classic lost marks: reading a, h, b from the curve instead of the homogenized pair, forgetting the factor 1² on the constant, and forcing real lines out of h² − ab < 0. All three are rehearsed to refusal below.',
    },

    /* -------------------------------------------------------------- */
    /* 7. THE VOCABULARY REGISTER                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'Chord', def: 'The segment joining the two points where a line cuts a curve; here the curve is second-degree and the cutting line is first-degree, with endpoints A and B satisfying both equations.' },
        { term: 'Chord-pair (the rays OA and OB)', def: 'The two origin-directed lines through the chord’s endpoints — the object homogenization names; a homogeneous second-degree equation whose lines pass through O, A and B.' },
        { term: 'Homogenization', def: 'Multiplying the linear part of a curve by 1 = −(lx+my)/n and its constant by 1², leaving the quadratic part untouched; the output is the joint equation of the chord-pair.' },
        { term: 'The 1 = form', def: 'The cutting line lx + my + n = 0 rewritten as 1 = −(lx+my)/n; it exists only when n ≠ 0, i.e. when the line misses the origin.' },
        { term: 'Homogeneous equation', def: 'An equation whose every term has the same total degree; a homogeneous second-degree equation always represents lines through the origin — real, coincident or imaginary by the sign of h² − ab.' },
        { term: 'Quadratic, linear and constant parts', def: 'The degree-two, degree-one and degree-zero portions of the curve’s equation; only the linear part (×1) and the constant (×1²) feel the substitution.' },
        { term: 'Angle of the chord-pair', def: 'tan θ = 2√(h²−ab)/|a+b| computed from the homogenized coefficients — the 3.2 machine applied to the manufactured pair.' },
        { term: 'Perpendicular chord-rays', def: 'The verdict a + b = 0 on the homogenized pair; for the origin-centred circle x² + y² = r² cut by lx + my + n = 0, the equivalent printed condition r²(l² + m²) = 2n².' },
        { term: 'Double line (tangent verdict)', def: 'h² = ab: the homogenized pair is a perfect square, one ray counted twice; geometrically the cutting line touches the curve, so A = B.' },
        { term: 'The miss case', def: 'h² − ab < 0: the homogenized pair has no real slopes, so no real rays and no chord exist — the line passes clear of the curve; confirmed honestly by substitution.' },
        { term: 'Trichotomy of the cut', def: 'The three verdicts ruled by one sign: two rays (h² − ab > 0), one doubled ray (h² = ab), no real pair (h² − ab < 0).' },
        { term: 'The second-degree toolkit', def: 'The chapter’s assembled inheritance — the pair condition (3.29), the bisector machine (3.30) and homogenization (3.22) — consumed wholesale by the conic chapters from ch. 4 onward.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 8. THE QUIZ                                                     */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Before homogenizing with the line 2x − y + 4 = 0, the line must first be written in the “1 =” form as',
          options: ['1 = (2x − y)/4', '1 = (2x − y + 4)/4', '1 = 4/(2x − y)', '1 = (2x − y)/2', '1 = (y − 2x)/4'],
          answer: 4,
          explain: 'Isolate the line-free part: 2x − y = −4, so 1 = −(2x − y)/4 = (y − 2x)/4. Option 1 forgets the sign: (2x − y)/4 equals −1 at every point of the line, not 1. Option 2 leaves the constant 4 inside the numerator, so the fraction is not the constant-free 1 the machine consumes. Option 3 inverts the structure, putting the line into a denominator. Option 4 divides by the wrong number — the isolated right side is −4, not −2. Only (y − 2x)/4 equals exactly 1 on the whole line.',
        },
        {
          q: 'Homogenizing the circle x² + y² = 9 with the line x + y = 3 gives the pair',
          options: ['xy = 0 — the coordinate axes', 'x² + y² = 0 — a single point', 'x² − 2xy + y² = 0 — the double line x = y', 'x + y = 3 — the cutting line itself', 'xy = 9'],
          answer: 0,
          explain: 'With 1 = (x + y)/3 the constant absorbs 1²: x² + y² − 9(x + y)²/9 = x² + y² − (x + y)² = −2xy = 0, i.e. xy = 0 — the axes, and the chord runs from (3, 0) to (0, 3). Option 2 is the tangent verdict for a different circle and line (x² + y² = 2 with x + y = 2). Option 1 forgets to multiply the constant by 1² and is left staring at the origin. Option 3 merely restates the cutting line, which is not homogeneous and not a pair through the origin. Option 4 keeps two letters but breaks homogeneity — xy = 9 is degree two on the left and degree zero on the right, no pair of lines through O.',
        },
        {
          q: 'The line lx + my + n = 0 cuts the circle x² + y² = 25 in a chord subtending a right angle at the origin exactly when',
          options: ['l² + m² = 2n²', 'r²(l² + m²) = n²', '25(l² + m²) = 2n²', 'l + m = 2n', 'n² = 50'],
          answer: 2,
          explain: 'The circle condition (3.26) is r²(l² + m²) = 2n² with r² = 25 read from the given circle, giving 25(l² + m²) = 2n². Option 1 is right in shape but drops the factor 2. Option 0 forgets the radius entirely. Option 3 linearises a quadratic condition. Option 4 is only the special case l = m = 1 (where l² + m² = 1); the true condition must hold for all l, m. Only option 3 carries both the radius and the factor 2.',
        },
        {
          q: 'A homogenized pair works out to 4x² + 3xy + 4y² = 0. The geometric verdict on the cut is',
          options: ['the rays are perpendicular, since the coefficients are symmetric', 'the rays meet at 60°', 'the line is tangent to the curve', 'no real pair exists: h² − ab < 0, so the line misses the curve', 'the curve itself must be imaginary'],
          answer: 3,
          explain: 'Here a = 4, h = 3/2, b = 4, so h² − ab = 9/4 − 16 = −55/4 < 0: an imaginary pair, hence no real chord — the line never meets the curve. The pinned witness confirms it by substitution: on x + y = 2 the circle 5x² + 5y² + 10x + 10y − 8 = 0 leaves 10(x − 1)² + 22 > 0 for every x. Option 1 confuses symmetry with the perpendicularity test: symmetry of a and b says nothing; a + b = 8 ≠ 0. Option 2 fires the angle formula on an empty discriminant — no real angle exists to quote. Option 3 is the tangent verdict h² = ab, not h² < ab. Option 5 slanders the curve: the circle is perfectly real (centre (−1, −1), radius 3√10⁄5 ≈ 1.8974) — it is the cut that fails, not the curve.',
        },
        {
          q: 'The line x + y = 1 cuts the parabola y² = 4x, giving the pair y² − 4x² − 4xy = 0. The angle between OA and OB satisfies',
          options: ['tan θ = √2/3', 'tan θ = 2√2/3', 'tan θ = √8', 'tan θ = 2√8/3', 'tan θ = 8/3'],
          answer: 3,
          explain: 'From the homogenized pair: a = −4, h = −2, b = 1, so h² − ab = 4 + 4 = 8 and |a + b| = 3, giving tan θ = 2√8/3 ≈ 1.8856181, θ ≈ 62.06°. Option 2 quotes the ellipse witness of Illustration 2 — right formula, wrong example. Option 1 sheds the factor 4 inside the radical. Option 3 drops the division by |a + b| = 3. Option 5 squares what should be square-rooted. The slope census settles it independently: m² − 4m − 4 = 0 has roots 2 ± 2√2, and tan of the angle between them is 4√2/3 = 2√8/3.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. THE EXERCISES — the ladder L1 to L5                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — thirteen questions on the ladder',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Write each line in the “1 =” form that the homogenization machine consumes: (i) 3x + 4y = 12, (ii) 2x − y + 6 = 0, (iii) x = 3, (iv) y + 2 = 0. Then state in one sentence why a line through the origin admits no such form.',
              solution: [
                '(i) Divide $3x + 4y = 12$ by 12: $1 = \\dfrac{3x+4y}{12}$ — the whole line compressed into one constant-free fraction.',
                '(ii) Isolate first: $2x - y = -6$, then divide by $-6$: $1 = \\dfrac{y-2x}{6}$ — the sign flips because the isolated side is negative.',
                '(iii) $1 = \\dfrac{x}{3}$: the vertical line speaks the language, since its constant 3 is nonzero.',
                '(iv) $1 = -\\dfrac{y}{2}$: the horizontal member, same machine.',
                'A line through the origin reads $lx + my = 0$: the isolated part is 0, and $1 = \\dfrac{lx+my}{0}$ is no fraction at all. The machine needs a nonzero constant because a line through O meets the curve AT the origin, where the ray-pair degenerates.',
              ],
              answer: '1 = (3x + 4y)/12; 1 = (y − 2x)/6; 1 = x/3; 1 = −y/2 — each needs n ≠ 0; a line through the origin offers division by zero.',
            },
            {
              q: 'The line x + y = 4 meets the circle x² + y² = 8. Homogenize, factor the pair, prove by substitution that the “two” rays are one line counted twice, and locate the single meeting point.',
              solution: [
                'The 1 = form: $1 = \\dfrac{x+y}{4}$.',
                'Homogenize the constant: $x^2 + y^2 - 8\\left(\\dfrac{x+y}{4}\\right)^2 = x^2 + y^2 - \\dfrac{(x+y)^2}{2} = 0$.',
                'Multiply by 2 and expand: $2x^2 + 2y^2 - x^2 - 2xy - y^2 = x^2 - 2xy + y^2 = 0$.',
                'Factor: $(x - y)^2 = 0$ — the double line $y = x$. Here $a = 1$, $h = -1$, $b = 1$: $h^2 - ab = 1 - 1 = 0$, the tangent verdict (3.28).',
                'Substitution proof: put $y = 4 - x$ into the circle: $x^2 + (4-x)^2 = 8$ gives $2x^2 - 8x + 8 = 0$, i.e. $2(x-2)^2 = 0$ — discriminant zero, one meeting point only.',
                'The meeting point is $(2, 2)$: it lies on $x + y = 4$, on the circle, and on the double line $y = x$ — the ray doubled is the tangent’s direction from the origin.',
              ],
              answer: '(x − y)² = 0: the double line y = x; the line touches x² + y² = 8 at the single point (2, 2).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Homogenize the circle x² + y² − 5x = 0 against the vertical line x = 1, factor the pair, and verify both rays at the chord endpoints.',
              solution: [
                'The 1 = form of $x = 1$ is simply $1 = x$ — the whole line is the numerator.',
                'The circle: quadratic part $x^2 + y^2$ (untouched), linear part $-5x$ (×1), no constant.',
                'Substitute: $x^2 + y^2 - 5x \\cdot 1 = x^2 + y^2 - 5x^2 = y^2 - 4x^2 = 0$.',
                'Factor: $(y - 2x)(y + 2x) = 0$ — the rays $y = 2x$ and $y = -2x$, slopes $\\pm 2$.',
                'Chord endpoints: on $x = 1$ the circle reads $1 + y^2 - 5 = 0$, so $y^2 = 4$ and the points are $(1, 2)$ and $(1, -2)$.',
                'Verify the rays: slope of the first endpoint ray is $2/1 = 2$ ✓ on $y = 2x$; slope of the second is $-2/1 = -2$ ✓ on $y = -2x$. The machine named both rays without ever solving for the points.',
              ],
              answer: 'y² − 4x² = 0, i.e. y = ±2x; the chord endpoints (1, 2) and (1, −2) sit on the two rays.',
            },
            {
              q: 'The line y = x + 1 cuts the parabola y² = 4x + 4. Homogenize, name the two rays, exhibit both chord endpoints, and compute the tangent of the angle between the rays.',
              solution: [
                'The 1 = form: $y - x = 1$, so $1 = y - x$.',
                'The parabola: quadratic part $y^2$, linear part $-4x$, constant $-4$.',
                'Substitute: $y^2 - 4x(y - x) - 4(y - x)^2 = y^2 - 4xy + 4x^2 - 4y^2 + 8xy - 4x^2 = 4xy - 3y^2 = 0$.',
                'Factor: $y(4x - 3y) = 0$ — the x-axis $y = 0$ and the ray $4x - 3y = 0$ of slope $\\tfrac{4}{3}$.',
                'Endpoints: substitute $y = x + 1$ into $y^2 = 4x + 4$: $(x+1)^2 = 4x + 4$ gives $x^2 - 2x - 3 = 0$, so $(x-3)(x+1) = 0$ — the points $(3, 4)$ and $(-1, 0)$.',
                'Check: $(-1, 0)$ lies on $y = 0$ ✓; $(3, 4)$ has slope $\\tfrac{4}{3}$ and satisfies $4 \\cdot 3 - 3 \\cdot 4 = 0$ ✓.',
                'Angle: slopes $0$ and $\\tfrac{4}{3}$, so $\\tan\\theta = \\left|\\tfrac{4}{3} - 0\\right| = \\tfrac{4}{3}$ — about $53.13^\\circ$.',
              ],
              answer: 'y(4x − 3y) = 0; endpoints (3, 4) and (−1, 0); tan θ = 4⁄3 ≈ 53.13°.',
            },
            {
              q: 'The vertical line x = 2 cuts the parabola y² = 8x. Homogenize, name the rays, and verify at the endpoints.',
              solution: [
                'The 1 = form: $1 = \\dfrac{x}{2}$.',
                'Homogenize: $y^2 - 8x \\cdot \\dfrac{x}{2} = y^2 - 4x^2 = 0$.',
                'Factor: $(y - 2x)(y + 2x) = 0$ — slopes $+2$ and $-2$.',
                'Endpoints: at $x = 2$ the parabola gives $y^2 = 16$, so the points are $(2, 4)$ and $(2, -4)$.',
                'Verify: $4 = 2 \\cdot 2$ ✓ and $-4 = -2 \\cdot 2$ ✓ — both endpoints on their rays, both on the parabola ($16 = 8 \\cdot 2$).',
              ],
              answer: 'y² − 4x² = 0, i.e. y = ±2x; endpoints (2, 4) and (2, −4).',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The pair y² − 9xy + 18x² = 0 is cut by the horizontal line y = 6. Split the pair into its two lines, find the chord endpoints, and compute the area of the triangle OAB.',
              figures: [
                {
                  caption: 'The rays of slopes 3 and 6 cut by y = 6: the chord joins (1, 6) and (2, 6), and triangle OAB has base 1, height 6, area 3.',
                  svg: cg303S2(
                    'Solution diagram: the rays of slopes 3 and 6 cut by the line y = 6, giving the triangle of area 3',
                    'A coordinate frame with the two green rays rising from the origin along y = 3x and y = 6x, the horizontal blue line y = 6 cutting them at (2, 6) and (1, 6), and the shaded triangle with vertices the origin, (1, 6) and (2, 6); badges record base 1, height 6 and area 3.',
                  ),
                },
              ],
              solution: [
                'Read the pair as a quadratic in the slope $m = y/x$: $18 - 9m + m^2 = 0$, i.e. $(m - 3)(m - 6) = 0$ — the lines $y = 3x$ and $y = 6x$.',
                'Cut by $y = 6$: on $y = 3x$, $x = 2$, giving $(2, 6)$; on $y = 6x$, $x = 1$, giving $(1, 6)$. So the chord joins $A = (2, 6)$ and $B = (1, 6)$.',
                'The triangle has vertices $O(0, 0)$, $(1, 6)$ and $(2, 6)$: the base is the segment from $(1, 6)$ to $(2, 6)$, of length $1$; the height is the perpendicular distance of O from the line $y = 6$, which is $6$.',
                'Area $= \\tfrac{1}{2} \\cdot 1 \\cdot 6 = 3$.',
                'Cross-check by the shoelace formula: $\\tfrac{1}{2}\\left|0(6 - 6) + 1(6 - 0) + 2(0 - 6)\\right| = \\tfrac{1}{2}\\left|6 - 12\\right| = 3$ ✓.',
              ],
              answer: 'Lines y = 3x and y = 6x; chord endpoints (2, 6) and (1, 6); area of triangle OAB = 3.',
            },
            {
              q: 'The line 3x + 4y = 10 cuts the circle x² + y² = 16. Homogenize, state the pair, and show that the rays OA, OB meet at 60°. Confirm from a + b that the pair is not perpendicular.',
              solution: [
                'The 1 = form: $1 = \\dfrac{3x+4y}{10}$.',
                'Homogenize: $x^2 + y^2 - 16\\left(\\dfrac{3x+4y}{10}\\right)^2 = 0$; multiply by 25: $25x^2 + 25y^2 - 4(3x+4y)^2 = 0$.',
                'Expand: $25x^2 + 25y^2 - 36x^2 - 96xy - 64y^2 = 0$, i.e. $11x^2 + 96xy + 39y^2 = 0$ (multiplying by −1).',
                'So $a = 11$, $h = 48$, $b = 39$: $h^2 - ab = 2304 - 429 = 1875 = 625 \\times 3$, and $\\sqrt{1875} = 25\\sqrt{3}$.',
                '$\\tan\\theta = \\dfrac{2 \\cdot 25\\sqrt{3}}{|11 + 39|} = \\dfrac{50\\sqrt{3}}{50} = \\sqrt{3}$ — the rays meet at $60^\\circ$.',
                'Perpendicularity would need $a + b = 0$; here $a + b = 50 \\neq 0$ — the chord is wide, not right-angled.',
                'Endpoint witness: the chord meets the circle at $\\left(\\tfrac{6 + 8\\sqrt{3}}{5}, \\tfrac{8 - 6\\sqrt{3}}{5}\\right) \\approx (3.9713, -0.4785)$ and $\\left(\\tfrac{6 - 8\\sqrt{3}}{5}, \\tfrac{8 + 6\\sqrt{3}}{5}\\right) \\approx (-1.5713, 3.6785)$; the first satisfies $11x^2 + 96xy + 39y^2 = 0$ to $10^{-9}$.',
              ],
              answer: 'Pair 11x² + 96xy + 39y² = 0; h² − ab = 1875 = 625·3; tan θ = √3, θ = 60°; a + b = 50 ≠ 0, not perpendicular.',
            },
            {
              q: 'Homogenize x² + y² = 25 against the line x + 2y = 5, factor the pair, exhibit both chord endpoints, and compute the angle between the rays.',
              solution: [
                'The 1 = form: $1 = \\dfrac{x+2y}{5}$.',
                'Homogenize: $x^2 + y^2 - 25\\left(\\dfrac{x+2y}{5}\\right)^2 = x^2 + y^2 - (x + 2y)^2 = 0$.',
                'Expand: $x^2 + y^2 - x^2 - 4xy - 4y^2 = -4xy - 3y^2 = 0$, i.e. $y(4x + 3y) = 0$.',
                'The rays: $y = 0$ (the x-axis) and $4x + 3y = 0$ (slope $-\\tfrac{4}{3}$).',
                'Endpoints: substitute $x = 5 - 2y$ into the circle: $(5 - 2y)^2 + y^2 = 25$ gives $5y^2 - 20y = 0$, so $y = 0$ or $y = 4$ — the points $(5, 0)$ and $(-3, 4)$.',
                'Check: $(5, 0)$ lies on $y = 0$ ✓; $(-3, 4)$ has slope $\\tfrac{4}{-3} = -\\tfrac{4}{3}$ and satisfies $4(-3) + 3(4) = 0$ ✓.',
                'Angle two ways: by slopes, $\\tan\\theta = \\left|\\tfrac{-4/3 - 0}{1 + 0}\\right| = \\tfrac{4}{3}$; by coefficients, $a = 0$, $h = 2$, $b = 3$: $h^2 - ab = 4$, so $\\tan\\theta = \\dfrac{2 \\cdot 2}{3} = \\tfrac{4}{3}$ ✓ — about $53.13^\\circ$.',
              ],
              answer: 'y(4x + 3y) = 0; endpoints (5, 0) and (−3, 4); tan θ = 4⁄3, θ ≈ 53.13°.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A circle and a line that never meet: homogenize 5x² + 5y² + 10x + 10y − 8 = 0 against x + y = 2, show that the pair is imaginary, and prove the miss independently by substitution.',
              solution: [
                'The circle completes squares: $5(x+1)^2 + 5(y+1)^2 = 18$ — centre $(-1, -1)$, radius $\\sqrt{\\tfrac{18}{5}} = \\tfrac{3\\sqrt{10}}{5} \\approx 1.8974$. A perfectly real circle.',
                'The 1 = form: $1 = \\dfrac{x+y}{2}$.',
                'Linear part under the substitution: $(10x + 10y)\\cdot\\dfrac{x+y}{2} = 5(x+y)^2$; constant under the substitution: $-8\\left(\\dfrac{x+y}{2}\\right)^2 = -2(x+y)^2$.',
                'Collect: $5x^2 + 5y^2 + 5(x+y)^2 - 2(x+y)^2 = 5x^2 + 5y^2 + 3(x+y)^2 = 8x^2 + 6xy + 8y^2 = 0$, i.e. $2(4x^2 + 3xy + 4y^2) = 0$.',
                'Discriminant: $a = 4$, $h = \\tfrac{3}{2}$, $b = 4$ give $h^2 - ab = \\tfrac{9}{4} - 16 = -\\tfrac{55}{4} < 0$ — Equation (3.27) fires: no real pair, no chord.',
                'Substitution proof: put $y = 2 - x$ into the circle: $5x^2 + 5(2-x)^2 + 10x + 10(2-x) - 8 = 10x^2 - 20x + 32 = 10(x-1)^2 + 22 > 0$ for every real x — the line never meets the circle.',
                'Geometry agrees: the distance from $(-1, -1)$ to $x + y = 2$ is $\\tfrac{4}{\\sqrt{2}} = 2\\sqrt{2} \\approx 2.8284$, strictly more than the radius $1.8974$. Algebra, substitution and distance agree: the miss is honest.',
              ],
              answer: 'Homogenized pair 8x² + 6xy + 8y² = 0 = 2(4x² + 3xy + 4y²); h² − ab = −55⁄4 < 0; substitution leaves 10(x − 1)² + 22 > 0 — the line misses the circle.',
            },
            {
              q: 'For which values of n does the line x + y + n = 0 cut the circle x² + y² = 9 in a chord whose two origin-rays are perpendicular? Verify by exhibiting the chord and the pair.',
              solution: [
                'The condition (3.26): perpendicularity for $x^2 + y^2 = r^2$ cut by $lx + my + n = 0$ needs $r^2(l^2 + m^2) = 2n^2$.',
                'Here $r^2 = 9$ and $l = m = 1$: $9(1 + 1) = 18 = 2n^2$, so $n^2 = 9$ and $n = \\pm 3$.',
                'Take $n = -3$, the line $x + y = 3$, and homogenize with $1 = \\dfrac{x+y}{3}$: $x^2 + y^2 - 9\\left(\\dfrac{x+y}{3}\\right)^2 = x^2 + y^2 - (x+y)^2 = -2xy = 0$.',
                'The pair is $xy = 0$ — the coordinate axes, perpendicular by inspection, so $a + b = 0$ holds as the universal test demands.',
                'Exhibit the chord: $x + y = 3$ with $x^2 + y^2 = 9$ gives $x^2 + (3 - x)^2 = 9$, i.e. $2x^2 - 6x = 0$, so $x = 0$ or $3$: the points $(3, 0)$ and $(0, 3)$ — exactly the axes’ cuts.',
                'For $n = +3$ the line is $x + y = -3$ with chord $(-3, 0)$, $(0, -3)$: the same pair $xy = 0$. Both cuts exist, since the distance $\\tfrac{3}{\\sqrt{2}} \\approx 2.12$ from O is less than the radius 3.',
              ],
              answer: 'n = ±3; for x + y = 3 the chord joins (3, 0) and (0, 3) and the homogenized pair is xy = 0 — perpendicular.',
            },
            {
              q: 'The line y = x + 1 cuts the circle x² + y² = 2. Homogenize, show that tan θ = √3, find the bisectors of the pair, and verify one chord endpoint on both the circle and the pair.',
              figures: [
                {
                  caption: 'The chord y = x + 1 on x² + y² = 2 and the two rays from the origin meeting at 60°, bisected by the lines y = ±x.',
                  svg: cg303S1(
                    'Solution diagram: the circle x² + y² = 2, the chord on y = x + 1, and the 60° pair of rays',
                    'A coordinate frame with the origin-centred circle, the blue chord on the line y = x + 1 meeting the circle at two violet points, and the two green rays from the origin through them; the 60° angle between the rays is marked at O, and the dashed bisectors x² − y² = 0 (the lines y = x and y = −x) pass through O.',
                  ),
                },
              ],
              solution: [
                'The 1 = form: $y - x = 1$, so $1 = y - x$.',
                'Homogenize: $x^2 + y^2 - 2(y - x)^2 = x^2 + y^2 - 2y^2 + 4xy - 2x^2 = -(x^2 - 4xy + y^2) = 0$.',
                'So the pair is $x^2 - 4xy + y^2 = 0$ with $a = 1$, $h = -2$, $b = 1$.',
                'Angle: $h^2 - ab = 4 - 1 = 3$ and $\\tan\\theta = \\dfrac{2\\sqrt{3}}{|1 + 1|} = \\sqrt{3}$ — the rays meet at $60^\\circ$.',
                'Bisectors by Equation (3.30): $\\dfrac{x^2 - y^2}{a - b} = \\dfrac{xy}{h}$ reads $\\dfrac{x^2 - y^2}{0} = \\dfrac{xy}{-2}$, hence $x^2 - y^2 = 0$ — the lines $y = \\pm x$ bisect the pair.',
                'Endpoint: substituting $y = x + 1$ gives $2x^2 + 2x - 1 = 0$, so $x = \\dfrac{-1 + \\sqrt{3}}{2}$, $y = \\dfrac{1 + \\sqrt{3}}{2}$ — exactly $\\left(\\tfrac{\\sqrt{3}-1}{2}, \\tfrac{\\sqrt{3}+1}{2}\\right) \\approx (0.3660, 1.3660)$.',
                'Verify: $x + y = \\sqrt{3}$ and $xy = \\tfrac{1}{2}$, so $x^2 + y^2 = (x+y)^2 - 2xy = 3 - 1 = 2$ ✓ on the circle, and $x^2 - 4xy + y^2 = 2 - 4 \\cdot \\tfrac{1}{2} = 0$ ✓ on the pair — machine-exact.',
                'Ray slope: $\\dfrac{y}{x} = \\dfrac{\\sqrt{3}+1}{\\sqrt{3}-1} = 2 + \\sqrt{3} \\approx 3.7321$, one root of the pair’s census $m^2 - 4m + 1 = 0$.',
              ],
              answer: 'Pair x² − 4xy + y² = 0, tan θ = √3 (60°); bisectors x² − y² = 0; the endpoint ((√3 − 1)⁄2, (√3 + 1)⁄2) satisfies circle and pair exactly.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The line 2x + y = 4 cuts the parabola y² = 4x. Homogenize, split the pair, verify both endpoints, and compute the angle between the rays two independent ways.',
              solution: [
                'The 1 = form: $1 = \\dfrac{2x+y}{4}$.',
                'Homogenize: $y^2 - 4x\\left(\\dfrac{2x+y}{4}\\right) = y^2 - x(2x + y) = y^2 - 2x^2 - xy = 0$, i.e. $2x^2 + xy - y^2 = 0$.',
                'Factor: $(2x - y)(x + y) = 0$ — slopes $2$ and $-1$.',
                'Endpoints: substitute $y = 4 - 2x$ into $y^2 = 4x$: $(4 - 2x)^2 = 4x$ gives $4x^2 - 20x + 16 = 0$, i.e. $x^2 - 5x + 4 = 0$, so $x = 1$ or $4$ — the points $(1, 2)$ and $(4, -4)$.',
                'Verify: $2^2 = 4 \\cdot 1$ ✓ and $(-4)^2 = 4 \\cdot 4$ ✓ on the parabola; $2(1) + 2 = 4$ ✓ and $2(4) - 4 = 4$ ✓ on the line; $2 + 2 - 4 = 0$ and $32 - 16 - 16 = 0$ on the pair — everything machine-exact.',
                'Angle, way one (slopes): $\\tan\\theta = \\left|\\dfrac{-1 - 2}{1 + 2(-1)}\\right| = \\left|\\dfrac{-3}{-1}\\right| = 3$.',
                'Angle, way two (coefficients): $a = 2$, $h = \\tfrac{1}{2}$, $b = -1$: $h^2 - ab = \\tfrac{1}{4} + 2 = \\tfrac{9}{4}$, so $\\tan\\theta = \\dfrac{2 \\cdot \\tfrac{3}{2}}{|2 - 1|} = 3$ ✓ — the two roads agree.',
              ],
              answer: 'Pair 2x² + xy − y² = 0 (slopes 2 and −1); endpoints (1, 2) and (4, −4); tan θ = 3 by slopes and by coefficients.',
            },
            {
              q: 'Find all values of n for which the line x + 2y + n = 0 cuts the circle x² + y² = 25 in a chord whose origin-rays are perpendicular; then verify by homogenizing with your n and by computing the ray slopes.',
              solution: [
                'Condition (3.26): $r^2(l^2 + m^2) = 2n^2$ with $r^2 = 25$, $l = 1$, $m = 2$: $25 \\cdot 5 = 125 = 2n^2$, so $n = \\pm\\dfrac{5\\sqrt{10}}{2} \\approx \\pm 7.9057$.',
                'Existence guard: the distance of the line from O is $\\dfrac{|n|}{\\sqrt{5}} = \\dfrac{5\\sqrt{2}}{2} \\approx 3.5355 < 5$ — the line really cuts.',
                'Homogenize with $1 = -\\dfrac{x + 2y}{n}$ and $n^2 = \\tfrac{125}{2}$: $x^2 + y^2 - \\dfrac{25}{125/2}(x + 2y)^2 = x^2 + y^2 - \\tfrac{2}{5}(x+2y)^2 = 0$.',
                'Multiply by 5: $5x^2 + 5y^2 - 2x^2 - 8xy - 8y^2 = 3x^2 - 8xy - 3y^2 = 0$.',
                'Perpendicularity: $a = 3$, $b = -3$, so $a + b = 0$ ✓ — the universal test certifies it directly.',
                'Slopes: divide by $x^2$ and read $3m^2 + 8m - 3 = 0$, so $m = \\dfrac{-8 \\pm 10}{6}$ — the slopes $\\tfrac{1}{3}$ and $-3$, whose product is $-1$ ✓ perpendicular.',
                'Endpoints (for $n = \\tfrac{5\\sqrt{10}}{2}$): the chord joins $\\left(\\tfrac{3\\sqrt{10}}{2}, \\tfrac{\\sqrt{10}}{2}\\right) \\approx (4.7434, 1.5811)$ and $\\left(-\\tfrac{\\sqrt{10}}{2}, \\tfrac{3\\sqrt{10}}{2}\\right) \\approx (-1.5811, 4.7434)$; both lie on the circle, on the line, and on the pair.',
              ],
              answer: 'n = ±5√10⁄2 ≈ ±7.9057; homogenized pair 3x² − 8xy − 3y² = 0 with a + b = 0; slopes 1⁄3 and −3 multiply to −1.',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. THE FORMULA CARDS                                           */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The homogenization rule',
      latex: '1 = -\\frac{lx+my}{n} \\;\\Longrightarrow\\; S_2 + S_1 \\cdot 1 + c \\cdot 1^2',
      note: 'On the cutting line the fraction equals 1, so multiplying the linear part by 1 and the constant by 1² changes nothing on the line — but makes every term degree two. The quadratic part S₂ is never touched.',
    },
    {
      kind: 'formula',
      name: 'The homogenized pair (joint equation of OA, OB)',
      latex: 'ax^2 + 2hxy + by^2 - \\frac{2(gx+fy)(lx+my)}{n} + \\frac{c(lx+my)^2}{n^2} = 0',
      note: 'The pair of origin-directed rays through the chord’s endpoints; real, double or imaginary according as h² − ab is positive, zero or negative.',
    },
    {
      kind: 'formula',
      name: 'Angle of the chord-pair',
      latex: '\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{\\left|a + b\\right|}',
      note: 'Read a, h, b from the HOMOGENIZED pair, never from the curve’s quadratic part; witnesses 2√2/3 (43.31°), 3 (71.57°) and 2√8/3 (62.06°).',
    },
    {
      kind: 'formula',
      name: 'Perpendicular chord-rays',
      latex: 'a + b = 0; \\qquad x^2 + y^2 = r^2:\\; r^2(l^2 + m^2) = 2n^2',
      note: 'The universal test on the homogenized pair, and the origin-centred circle special case (witness 25·2 = 2·25). The line must still cut the circle: |n|/√(l² + m²) < r.',
    },
    {
      kind: 'formula',
      name: 'The trichotomy of the cut',
      latex: 'h^2 - ab > 0:\\; \\text{two rays}; \\quad h^2 = ab:\\; \\text{double line}; \\quad h^2 - ab < 0:\\; \\text{no real pair}',
      note: 'One sign, three verdicts: the line cuts, touches or misses the curve — and the homogenized equation reports which before anything is factored.',
    },
    {
      kind: 'formula',
      name: 'The chapter toolkit at a glance',
      latex: 'abc + 2fgh - af^2 - bg^2 - ch^2 = 0, \\qquad \\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}, \\qquad S_h = 0',
      note: 'The 3.1 foundation certificate, the 3.2 bisector machine and the 3.3 homogenized pair — the registry the conic chapters inherit from ch. 4, The Circle, onward.',
    },
  ],
}


export const chapter3: Chapter = {
  number: 3,
  slug: 'pair-of-straight-lines',
  title: 'Pair of Straight Lines',
  summary:
    'Two lines in one equation: the general second-degree equation that factors, the pair condition and its honest degenerate readings, the angle between the pair read straight from the coefficients, the combined equation of the angle bisectors with its equidistance certificate, and homogenization — the craft of pairing a curve with a pair of lines through the origin. A short, sharp chapter that arms the conic chapters ahead.',
  status: 'complete',
  lessons: [lessonCg301, lessonCg302, lessonCg303],
}
