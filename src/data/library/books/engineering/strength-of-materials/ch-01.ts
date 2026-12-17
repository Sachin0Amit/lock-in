import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 1 "Stress: the Concept" — COMPLETE (3 of 3).
 *
 * OPENED AND CLOSED ACROSS ENG RUNS 20-21 (2026-12-17, the 07:35 IST fire
 * opened the book, the 13:35 IST fire closed the chapter) under the
 * whole-chapter cadence: the verify-first ground was banked first (the pin
 * engine scripts/pin_check_sm1.py — 134/134 GREEN pre-prose, 13 hand-slip
 * roundings + 1 engine asin-bug caught before any prose; quiz keys probed
 * FREE vs the live 633-key all-books census via dump_quiz_census.ts) and the
 * master plan docs/research/sm-ch01-wip/SM_CH01_MASTER_PLAN.md committed +
 * pushed before any prose (the bank-first law, upgraded after the TENTH
 * recycle). The seats: 1.1 'Sectioning a Body: the Method of Internal Forces'
 * (som101, orchestrator-writes RUN 21 after the wave and the solo fast-tier
 * relaunch both died empty — the 18th-20th consecutive empty-death record),
 * 1.2 'Normal, Shear and Bearing Stress' (som102, swarm-delivered RUN 20),
 * 1.3 'Stress on the Oblique Plane' (som103, orchestrator-writes RUN 21).
 * THE ELEVENTH RECYCLE hit mid-RUN-21 (sandbox rolled back to the pre-pull
 * HEAD; state rebuilt from origin/main per the bank-first law — zero work
 * lost). Every seat's counted words ride the countLessonWords floors
 * (>= 6,000): som101 7,080, som102 7,900, som103 6,439 = 21,419 chapter
 * words. Six body figures + two solution figures per seat, all code-computed
 * SVG on the DLD slate, helper families somA/somB/somC disjoint
 * (palettes c101/c102/c103 value-identical), every number riding the 134
 * GREEN pins at the pinned rounding.
 *
 * THE ARC THE CHAPTER CARRIES: the book opens exactly where engineering-
 * mechanics 10.4 'The Doorstep' handed off — the witness rod (A = 200 mm²,
 * F = 40 kN, E = 200 GPa, L = 2 m -> sigma = 200 MPa, eps = 0.001,
 * delta = 2.000 mm) re-derived from an explicit cut in 1.1, re-read as
 * normal/shear/bearing stress on real joints in 1.2, and slanted onto the
 * oblique plane in 1.3 (the theta census sigma_theta = sigma0 cos²theta,
 * tau_theta = (sigma0/2) sin2theta; the 45° shear summit sigma0/2 = 100 MPa;
 * the perpendicular-pair invariant sigma + sigma' = sigma0; the stress cube
 * and the complementary-shear law tau_xy = tau_yx). STUDY-NEVER-REPRODUCE
 * absolute; reference ground SOURCE_LOG eng-sm-ch01-ground (Beer ch.1 LC
 * catdir register + MIT 2.001 lecs 12-13 + NPTEL IITKGP 105105108).
 */


/* ==================== seat 1.1 (som101) ====================


/* part-som101 — seat 1.1 'Sectioning a Body: the Method of Internal Forces' (ENG RUN 21).
 * Every number rides the 134 GREEN pins of scripts/pin_check_sm1.py at the
 * pinned rounding exactly (W1 the handoff rod: 40 kN on 200 mm² -> 200.0000
 * MPa, eps 0.001, delta 2.000 mm, unit bridges 1 MPa = 1 N/mm² and 200 GPa =
 * 200000 MPa; W2 the stepped bar ABCD on A = 500 mm²: R_D = -5 kN, N = +25 /
 * -15 / -5 kN, sigma +50 / -30 / -10 MPa, the right-piece check |R_D| =
 * |N_CD|; W3 the two-bar bracket: N_BC = 24 kN, N_BA = 20.7846 kN, the
 * right-angled force triangle 12² + 20.7846² = 576 = 24², sigma_BC = 80 MPa
 * on 300 mm², sigma_BA = 51.9615 MPa on 400 mm²; plus the plan's pinned
 * variants E1 R_D = -4 kN, N = +18/+12/+4 kN, sigma 40/26.6667/8.8889 MPa on
 * 450 mm², E2 the 45° tie N_BC = 11.3137 kN and N_BA = 8.0000 kN exact with
 * sigma 56.5685 and 80.0000 MPa, E5 the hanging rod W = 69.3076 N = 1.1551%
 * of P with sigma top 20.2310 vs bottom 20.0000, E6 the design ladder
 * A >= 416.6667 mm², take 450, sigma 55.5556/33.3333/11.1111 MPa).
 * Helper family somA (stems somA, c101, f101), palette c101 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.1
 * register read live from the LC catdir TOC + MIT 2.001 lectures 12-13 +
 * NPTEL IITKGP lectures 1-6 + the mech 10.4 'Doorstep' handoff (SOURCE_LOG
 * eng-sm-ch01-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c101 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f101 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somATxt = (x: number, y: number, s: string, size = 13, color = c101.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somALine = (x1: number, y1: number, x2: number, y2: number, color = c101.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somADot = (x: number, y: number, color = c101.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somAArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c101.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const somAArrow = (x1: number, y1: number, x2: number, y2: number, color = c101.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const somADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c101.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? somATxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : somATxt(mx, my - off, label, 11.5, color)
  return somALine(x1, y1, x2, y2, color, 1.2) + somADot(x1, y1, color, 2.2) + somADot(x2, y2, color, 2.2) + lbl
}
const somABadge = (x: number, y: number, label: string, fill = c101.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    somATxt(x, y + 4.5, label, 11, c101.white, 'middle', '700')
}
const somAHatch = (x: number, y: number, w: number, color = c101.mid): string => {
  const out: string[] = [somALine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(somALine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const somAPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c101.white}" stroke="${c101.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c101.ink}"/>`
const somANum = (x: number, y: number, n: string, ring = c101.green): string =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c101.white}" stroke="${ring}" stroke-width="3"/>` +
  somATxt(x, y + 4.5, n, 13, c101.ink, 'middle', '700')

/* F1 — the sectioning idea: one bar, one imagined cut, N revealed on both halves. */
function somAF1(): string {
  const b: string[] = []
  b.push(somATxt(280, 24, 'one bar, one imagined cut, one internal force', 13, c101.ink, 'middle', '700'))
  // the bar before the cut, with the cut plane dashed
  b.push(somARect(60, 92, 440, 30, c101.panel, c101.ink, 2.5))
  b.push(somALine(280, 84, 280, 130, c101.red, 2, '7 5'))
  b.push(somATxt(280, 74, 'the imagined cut', 11, c101.red))
  // the two halves separated below: left piece and right piece
  b.push(somARect(48, 200, 150, 30, c101.panel, c101.ink, 2.5))
  b.push(somARect(242, 200, 150, 30, c101.panel, c101.ink, 2.5))
  // external pull on the left piece, N revealed at its cut face (pulling AWAY)
  b.push(somAArrow(48, 215, 14, 215, c101.amber, 2.4))
  b.push(somATxt(36, 200, 'P', 12, c101.amber, 'middle', '700'))
  b.push(somAArrow(198, 208, 232, 208, c101.teal, 2.4))
  b.push(somATxt(215, 194, 'N', 12.5, c101.teal, 'middle', '700'))
  // right piece: N revealed pulling away the other way, external pull at its far end
  b.push(somAArrow(242, 208, 208, 208, c101.teal, 2.4))
  b.push(somATxt(225, 194, 'N', 12.5, c101.teal, 'middle', '700'))
  b.push(somAArrow(392, 215, 426, 215, c101.amber, 2.4))
  b.push(somATxt(414, 200, 'P', 12, c101.amber, 'middle', '700'))
  // equilibrium captions under each piece
  b.push(somATxt(123, 252, 'left half: P and N balance', 11, c101.mid))
  b.push(somATxt(317, 252, 'right half: N and P balance', 11, c101.mid))
  b.push(somATxt(280, 280, 'N is the internal force — both halves must agree on it', 12, c101.tealInk, 'middle', '700'))
  return somASvg(560, 300, 'A horizontal bar pulled at both ends is shown first whole with a dashed imagined cut, then split into left and right halves, each half showing the pull at its outer end and the internal force N pointing away from its cut face, with the caption that both halves must agree on N', b.join(''))
}

/* F2 — W2's full internal-force census: loads, reactions, N-diagram, sigma readouts. */
function somAF2(): string {
  const b: string[] = []
  b.push(somATxt(300, 24, 'the stepped bar ABCD — loads, reaction, and the N-census', 13, c101.ink, 'middle', '700'))
  const ax = 80, bx = 200, cx = 320, dx = 440, y = 92
  // the bar (uniform A = 500 mm²) and the wall at D
  b.push(somARect(ax, y, dx - ax, 26, c101.panel, c101.ink, 2.5))
  b.push(somAHatch(dx, y - 4, 34, c101.mid))
  b.push(somARect(dx + 2, y, 10, 26, c101.sep, c101.ink, 1.5))
  b.push(somATxt(dx + 14, y - 12, 'wall', 10.5, c101.mid, 'start'))
  // load arrows: A 25 kN leftward, B 40 kN rightward, C 10 kN leftward
  b.push(somAArrow(ax, y - 26, ax - 34, y - 26, c101.amber, 2.4)); b.push(somATxt(ax - 44, y - 22, '25 kN', 11, c101.amber, 'end', '700'))
  b.push(somAArrow(bx, y - 26, bx + 34, y - 26, c101.amber, 2.4)); b.push(somATxt(bx, y - 40, '40 kN', 11, c101.amber, 'middle', '700'))
  b.push(somAArrow(cx, y - 26, cx - 34, y - 26, c101.amber, 2.4)); b.push(somATxt(cx - 44, y - 22, '10 kN', 11, c101.amber, 'end', '700'))
  // section dots A B C D
  for (const [px, nm] of [[ax, 'A'], [bx, 'B'], [cx, 'C'], [dx, 'D']] as [number, string][]) {
    b.push(somADot(px, y + 13, c101.ink, 3.4))
    b.push(somATxt(px, y + 44, nm, 12, c101.ink, 'middle', '700'))
  }
  b.push(somATxt(dx + 8, y + 46, 'R_D = 5 kN (leftward)', 10.5, c101.teal, 'start'))
  // the N-diagram: baseline zero, +25 / -15 / -5 steps
  const gy = 210, x0 = ax, x1 = bx, x2 = cx, x3 = dx, s = 2.8
  b.push(somALine(x0 - 14, gy, x3 + 34, gy, c101.mid, 1.4))
  b.push(somATxt(x3 + 52, gy + 4, 'N (kN)', 10.5, c101.mid, 'start'))
  // positive lobe above the axis (+25 on AB)
  b.push(somARect(x0, gy - 25 * s, x1 - x0, 25 * s, 'rgba(5,150,105,0.16)', c101.teal, 2))
  b.push(somALine(x0, gy - 25 * s, x1, gy - 25 * s, c101.teal, 2.4))
  b.push(somATxt((x0 + x1) / 2, gy - 25 * s - 8, '+25', 11.5, c101.teal, 'middle', '700'))
  // negative lobes below the axis (-15 on BC, -5 on CD)
  b.push(somARect(x1, gy, x2 - x1, 15 * s, 'rgba(220,38,38,0.14)', c101.red, 2))
  b.push(somALine(x1, gy + 15 * s, x2, gy + 15 * s, c101.red, 2.4))
  b.push(somATxt((x1 + x2) / 2, gy + 15 * s + 16, '-15', 11.5, c101.red, 'middle', '700'))
  b.push(somARect(x2, gy, x3 - x2, 5 * s, 'rgba(220,38,38,0.14)', c101.red, 2))
  b.push(somALine(x2, gy + 5 * s, x3, gy + 5 * s, c101.red, 2.4))
  b.push(somATxt((x2 + x3) / 2, gy + 5 * s + 16, '-5', 11.5, c101.red, 'middle', '700'))
  // the zero mark and the jump annotation
  b.push(somATxt(x0 - 18, gy + 4, '0', 10.5, c101.mid, 'end'))
  // sigma readouts row
  b.push(somABadge(140, 300, 'AB: σ = +50 MPa', c101.teal))
  b.push(somABadge(260, 300, 'BC: σ = -30 MPa', c101.red))
  b.push(somABadge(380, 300, 'CD: σ = -10 MPa', c101.red))
  b.push(somATxt(300, 336, 'every σ = N ÷ 500 mm² — tension +, compression -', 11.5, c101.tealInk, 'middle', '700'))
  return somASvg(600, 360, 'The bar from A to D carries twenty-five kilonewtons leftward at A, forty rightward at B and ten leftward at C, with the wall at D; below it the internal-force diagram steps plus twenty-five, minus fifteen and minus five kilonewtons across the three segments, with stress readouts of plus fifty, minus thirty and minus ten megapascals on five hundred square millimetres', b.join(''))
}

/* F3 — W3's two-bar bracket to scale with the joint-equilibrium arrows. */
function somAF3(): string {
  const b: string[] = []
  b.push(somATxt(300, 24, 'the two-bar bracket — equilibrium at joint B decides both ties', 13, c101.ink, 'middle', '700'))
  // geometry to scale: A(90,190), B(300,190), C(438,110) — BC rises at 30°
  const ax = 90, ay = 190, bx = 300, by = 190, cx = 438, cy = 110
  // walls
  b.push(somAHatch(ax - 30, ay - 22, 30, c101.mid)); b.push(somARect(ax - 32, ay - 22, 8, 30, c101.sep, c101.ink, 1.5))
  b.push(somAHatch(cx + 4, cy - 26, 30, c101.mid)); b.push(somARect(cx + 26, cy - 26, 8, 30, c101.sep, c101.ink, 1.5))
  // the two ties (bars)
  b.push(somALine(ax, ay, bx, by, c101.ink, 6))
  b.push(somALine(bx, by, cx, cy, c101.ink, 6))
  // pin circles at the three joints
  b.push(somAPin(ax, ay)); b.push(somAPin(bx, by)); b.push(somAPin(cx, cy))
  for (const [px, py, nm] of [[ax, ay + 22, 'A'], [bx, by + 24, 'B'], [cx - 14, cy - 30, 'C']] as [number, number, string][]) {
    b.push(somATxt(px, py, nm, 12, c101.ink, 'middle', '700'))
  }
  // the load at B: 12 kN straight down
  b.push(somAArrow(bx, by + 4, bx, by + 66, c101.amber, 2.6))
  b.push(somATxt(bx + 10, by + 62, 'P = 12 kN', 11.5, c101.amber, 'start', '700'))
  // the revealed tie forces at B (cut the ties, show what each carries)
  b.push(somAArrow(bx - 6, by - 6, bx - 66, by - 6, c101.teal, 2.4))
  b.push(somATxt(bx - 74, by - 10, 'N_BA = 20.7846 kN', 11, c101.teal, 'end', '700'))
  b.push(somAArrow(bx + 5, by - 7, bx + 47, by - 35, c101.teal, 2.4))
  b.push(somATxt(bx + 52, by - 46, 'N_BC = 24 kN', 11, c101.teal, 'start', '700'))
  // the 30-degree angle arc at B
  b.push(somAArc(bx, by, 34, 0, Math.PI / 6, c101.mid, 1.6))
  b.push(somATxt(bx + 46, by - 12, '30°', 10.5, c101.mid, 'start'))
  // the force-triangle inset, to scale (1 kN = 3.4 px): 12 down, 20.7846 left, 24 up-right
  const ox = 130, oy = 296, s = 3.4
  b.push(somAArrow(ox, oy, ox, oy - 12 * s, c101.amber, 2.2))
  b.push(somAArrow(ox, oy - 12 * s, ox - 20.7846 * s, oy - 12 * s, c101.teal, 2.2))
  b.push(somAArrow(ox - 20.7846 * s, oy - 12 * s, ox, oy, c101.orange, 2.2))
  b.push(somATxt(ox + 8, oy - 12 * s / 2 + 4, '12', 10.5, c101.amber, 'start', '700'))
  b.push(somATxt(ox - 20.7846 * s / 2, oy - 12 * s - 10, '20.7846', 10.5, c101.teal, 'middle', '700'))
  b.push(somATxt(ox - 20.7846 * s - 26, oy - 6 * s, '24', 10.5, c101.orange, 'middle', '700'))
  // right-angle mark
  b.push(somARect(ox - 9, oy - 12 * s - 9, 9, 9, 'none', c101.mid, 1.2))
  b.push(somATxt(310, oy + 16, '12² + 20.7846² = 576 = 24² — the triangle is right-angled', 10.5, c101.tealInk, 'middle', '700'))
  return somASvg(600, 330, 'A wall bracket with a horizontal tie from wall point A to joint B and an inclined tie from B rising at thirty degrees to wall point C, the twelve kilonewton load hanging from B, the two revealed tie forces of twenty point seven eight four six and twenty four kilonewtons, and a to-scale right-angled force triangle proving twelve squared plus twenty point seven eight four six squared equals five hundred seventy six equals twenty four squared', b.join(''))
}

/* F4 — from member force to stress: same census, different areas, different reads. */
function somAF4(): string {
  const b: string[] = []
  b.push(somATxt(300, 24, 'the force is not the stress — the area enters', 13, c101.ink, 'middle', '700'))
  // two vertical ties carrying the same N = 24 kN, different areas
  b.push(somARect(120, 70, 34, 130, c101.panel, c101.ink, 2.2))
  b.push(somAArrow(137, 200, 137, 248, c101.amber, 2.4))
  b.push(somATxt(137, 268, 'N = 24 kN', 11.5, c101.amber, 'middle', '700'))
  b.push(somAHatch(94, 64, 86, c101.mid))
  b.push(somACirc(232, 135, 34, c101.white, c101.ink, 1.8))
  b.push(somATxt(232, 141, '300', 13, c101.ink, 'middle', '700'))
  b.push(somATxt(232, 190, 'A = 300 mm²', 11, c101.ink, 'middle', '700'))
  b.push(somABadge(190, 300, 'σ = 24000 ÷ 300 = 80 MPa', c101.teal))
  // tie 2: A = 400 mm² -> 51.9615 MPa
  b.push(somARect(400, 70, 40, 130, c101.panel, c101.ink, 2.2))
  b.push(somAArrow(420, 200, 420, 248, c101.amber, 2.4))
  b.push(somATxt(420, 268, 'N = 24 kN', 11.5, c101.amber, 'middle', '700'))
  b.push(somAHatch(374, 64, 92, c101.mid))
  b.push(somACirc(512, 135, 40, c101.white, c101.ink, 1.8))
  b.push(somATxt(512, 141, '400', 13, c101.ink, 'middle', '700'))
  b.push(somATxt(512, 196, 'A = 400 mm²', 11, c101.ink, 'middle', '700'))
  b.push(somABadge(462, 300, 'σ = 24000 ÷ 400 = 51.9615 MPa', c101.green))
  // the teaching line
  b.push(somATxt(300, 336, 'the fatter tie shares the same 24 kN over more area, so it reads LOWER', 11.5, c101.tealInk, 'middle', '700'))
  return somASvg(600, 360, 'Two vertical ties carry the same twenty four kilonewtons; the first has a three hundred square millimetre section and reads eighty megapascals, the second has four hundred square millimetres and reads fifty one point nine six one five megapascals, teaching that the force alone does not set the stress because the area enters the ratio', b.join(''))
}

/* F5 — the sign-convention census: tension pulls AWAY from the cut face, compression pushes INTO it. */
function somAF5(): string {
  const b: string[] = []
  b.push(somATxt(300, 24, 'the sign convention, on both cut faces', 13, c101.ink, 'middle', '700'))
  // panel 1: tension
  b.push(somARect(60, 84, 110, 26, c101.panel, c101.ink, 2.2))
  b.push(somARect(270, 84, 110, 26, c101.panel, c101.ink, 2.2))
  b.push(somALine(220, 76, 220, 118, c101.red, 2, '7 5'))
  b.push(somAArrow(170, 97, 204, 97, c101.teal, 2.4))
  b.push(somAArrow(270, 97, 236, 97, c101.teal, 2.4))
  b.push(somATxt(220, 142, 'TENSION (+): N pulls AWAY from each cut face', 11.5, c101.teal, 'middle', '700'))
  b.push(somATxt(220, 162, 'the member stretches; fibres are being pulled', 11, c101.mid))
  // panel 2: compression
  b.push(somARect(60, 196, 110, 26, c101.panel, c101.ink, 2.2))
  b.push(somARect(270, 196, 110, 26, c101.panel, c101.ink, 2.2))
  b.push(somALine(220, 188, 220, 230, c101.red, 2, '7 5'))
  b.push(somAArrow(204, 209, 170, 209, c101.orange, 2.4))
  b.push(somAArrow(236, 209, 270, 209, c101.orange, 2.4))
  b.push(somATxt(220, 254, 'COMPRESSION (-): N pushes INTO each cut face', 11.5, c101.orange, 'middle', '700'))
  b.push(somATxt(220, 274, 'the member shortens; fibres are being pressed', 11, c101.mid))
  // the memory badge
  b.push(somABadge(300, 316, 'away from the face = + · into the face = -', c101.green))
  return somASvg(600, 340, 'Two panels on a dashed cut show the sign convention: in tension the internal force arrows point away from both cut faces and the segment stretches; in compression the arrows push into the cut faces and the segment shortens, with the memory line that away from the face is positive and into the face is negative', b.join(''))
}

/* F6 — the analysis-versus-design flowchart: load -> free body -> internal force -> stress -> allowance. */
function somAF6(): string {
  const b: string[] = []
  b.push(somATxt(300, 24, 'analysis runs down this row — design runs the loop back up', 13, c101.ink, 'middle', '700'))
  const chips: [number, number, string, string][] = [
    [42, 60, 'load', c101.amber], [127, 60, 'free body', c101.ink],
    [253, 60, 'internal force N', c101.ink], [429, 60, 'stress σ = N/A', c101.teal],
  ]
  for (const [x, y, label, col] of chips) {
    const wpx = Math.max(58, label.length * 8.2 + 22)
    b.push(somARect(x, y, wpx, 34, c101.white, col, 2.2, 17))
    b.push(somATxt(x + wpx / 2, y + 21.5, label, 11.5, col, 'middle', '700'))
  }
  b.push(somAArrow(97, 77, 125, 77, c101.mid, 1.8))
  b.push(somAArrow(223, 77, 251, 77, c101.mid, 1.8))
  b.push(somAArrow(399, 77, 427, 77, c101.mid, 1.8))
  // the allowance terminal
  b.push(somARect(430, 150, 160, 34, c101.white, c101.green, 2.2, 17))
  b.push(somATxt(510, 171.5, 'allowance σ_allow', 11.5, c101.green, 'middle', '700'))
  b.push(somAArrow(500, 94, 516, 148, c101.mid, 1.8))
  b.push(somATxt(300, 110, 'ANALYSIS: price what exists', 11, c101.mid, 'middle', '700'))
  // the design loop back: area -> catalogue -> audit
  b.push(somARect(60, 150, 100, 34, c101.white, c101.orange, 2.2, 17))
  b.push(somATxt(110, 171.5, 'A ≥ F/σ_allow', 10.5, c101.orange, 'middle', '700'))
  b.push(somARect(184, 150, 112, 34, c101.white, c101.orange, 2.2, 17))
  b.push(somATxt(240, 171.5, 'catalogue size', 10.5, c101.orange, 'middle', '700'))
  b.push(somARect(316, 150, 92, 34, c101.white, c101.orange, 2.2, 17))
  b.push(somATxt(362, 171.5, 'audit σ_act', 10.5, c101.orange, 'middle', '700'))
  b.push(somAArrow(430, 167, 410, 167, c101.orange, 1.8))
  b.push(somAArrow(316, 167, 298, 167, c101.orange, 1.8))
  b.push(somAArrow(184, 167, 162, 167, c101.orange, 1.8))
  b.push(somAArrow(110, 150, 102, 96, c101.orange, 1.8))
  b.push(somATxt(300, 210, 'DESIGN: dimension what does not exist, then audit it', 11, c101.orange, 'middle', '700'))
  b.push(somABadge(300, 252, 'the same five steps, run in opposite directions', c101.green))
  return somASvg(600, 280, 'A flowchart shows analysis running from load through free body and internal force to stress and then to the allowance, while design runs back from the allowance through required area, catalogue size and an audit of the actual stress, with both directions labeled', b.join(''))
}

/* S1 — E1's N(x) diagram with the asked sections (loads 18 left / 30 right / 8 left, A = 450 mm²). */
function somAS1(): string {
  const b: string[] = []
  b.push(somATxt(280, 24, 'E1 — the bar census: loads, reaction, and the N(x) read', 13, c101.ink, 'middle', '700'))
  const ax = 70, bx = 190, cx = 310, dx = 420, y = 84
  b.push(somARect(ax, y, dx - ax, 24, c101.panel, c101.ink, 2.2))
  b.push(somAHatch(dx, y - 4, 32, c101.mid)); b.push(somARect(dx + 2, y, 9, 24, c101.sep, c101.ink, 1.4))
  b.push(somAArrow(ax, y - 24, ax - 30, y - 24, c101.amber, 2.2)); b.push(somATxt(ax - 38, y - 20, '18 kN', 10.5, c101.amber, 'end', '700'))
  b.push(somAArrow(bx, y - 24, bx + 30, y - 24, c101.amber, 2.2)); b.push(somATxt(bx + 38, y - 20, '30 kN', 10.5, c101.amber, 'start', '700'))
  b.push(somAArrow(cx, y - 24, cx - 30, y - 24, c101.amber, 2.2)); b.push(somATxt(cx - 38, y - 20, '8 kN', 10.5, c101.amber, 'end', '700'))
  for (const [px, nm] of [[ax, 'A'], [bx, 'B'], [cx, 'C'], [dx, 'D']] as [number, string][]) {
    b.push(somADot(px, y + 12, c101.ink, 3)); b.push(somATxt(px, y + 38, nm, 11, c101.ink, 'middle', '700'))
  }
  b.push(somATxt(146, y - 40, 'R_D = -4 kN (leftward 4 kN at the wall)', 10.5, c101.teal, 'middle'))
  // the N(x) diagram: +18 / +12 / +4
  const gy = 186, s = 2.6
  b.push(somALine(ax - 12, gy, dx + 30, gy, c101.mid, 1.3))
  b.push(somATxt(dx + 44, gy + 4, 'N (kN)', 10, c101.mid, 'start'))
  b.push(somARect(ax, gy - 18 * s, bx - ax, 18 * s, 'rgba(5,150,105,0.16)', c101.teal, 1.8))
  b.push(somALine(ax, gy - 18 * s, bx, gy - 18 * s, c101.teal, 2.2))
  b.push(somATxt((ax + bx) / 2, gy - 18 * s - 7, '+18', 11, c101.teal, 'middle', '700'))
  b.push(somARect(bx, gy - 12 * s, cx - bx, 12 * s, 'rgba(5,150,105,0.16)', c101.teal, 1.8))
  b.push(somALine(bx, gy - 12 * s, cx, gy - 12 * s, c101.teal, 2.2))
  b.push(somATxt((bx + cx) / 2, gy - 12 * s - 7, '+12', 11, c101.teal, 'middle', '700'))
  b.push(somARect(cx, gy - 4 * s, dx - cx, 4 * s, 'rgba(5,150,105,0.16)', c101.teal, 1.8))
  b.push(somALine(cx, gy - 4 * s, dx, gy - 4 * s, c101.teal, 2.2))
  b.push(somATxt((cx + dx) / 2, gy - 4 * s - 8, '+4', 11, c101.teal, 'middle', '700'))
  // sigma readouts
  b.push(somABadge(130, 268, 'σ_AB = 40 MPa', c101.teal))
  b.push(somABadge(250, 268, 'σ_BC = 26.6667 MPa', c101.teal))
  b.push(somABadge(382, 268, 'σ_CD = 8.8889 MPa', c101.teal))
  b.push(somATxt(280, 302, 'every σ = N ÷ 450 mm² — all three segments in tension', 11, c101.tealInk, 'middle', '700'))
  return somASvg(560, 330, 'Exercise one diagram: the bar from A to D carries eighteen kilonewtons leftward at A, thirty rightward at B and eight leftward at C with the wall reaction of minus four kilonewtons at D, and the internal-force diagram rides plus eighteen, plus twelve and plus four kilonewtons above the zero line, giving stresses of forty, twenty six point six six six seven and eight point eight eight eight nine megapascals on four hundred fifty square millimetres', b.join(''))
}

/* S2 — E2's force triangle to scale: the 45° tie (8 kN down; 11.3137 hypotenuse; 8.0000 horizontal). */
function somAS2(): string {
  const b: string[] = []
  b.push(somATxt(280, 24, 'E2 — the 45° tie: the force triangle, to scale', 13, c101.ink, 'middle', '700'))
  const ox = 220, oy = 244, s = 8
  // triangle: P = 8 kN down on the right edge, N_BA = 8 kN left on the top, N_BC = 11.3137 hyp
  const topX = ox, topY = oy - 8 * s, leftX = ox - 8 * s
  b.push(somAArrow(topX, topY, topX, topY + 8 * s, c101.amber, 2.4))
  b.push(somATxt(topX + 12, topY + 8 * s / 2 + 4, 'P = 8 kN', 11.5, c101.amber, 'start', '700'))
  b.push(somAArrow(topX, topY, leftX, topY, c101.teal, 2.4))
  b.push(somATxt((topX + leftX) / 2, topY - 12, 'N_BA = 8.0000 kN', 11.5, c101.teal, 'middle', '700'))
  b.push(somAArrow(leftX, topY, topX, topY + 8 * s, c101.orange, 2.4))
  b.push(somATxt(leftX - 14, topY + 8 * s / 2 + 16, 'N_BC = 11.3137 kN', 11.5, c101.orange, 'end', '700'))
  // right-angle mark + the 45-degree arc
  b.push(somARect(topX - 10, topY + 2, 10, 10, 'none', c101.mid, 1.2))
  b.push(somAArc(topX, topY + 8 * s, 26, Math.PI - Math.PI / 4, Math.PI, c101.mid, 1.4))
  b.push(somATxt(topX - 40, topY + 8 * s - 2, '45°', 10.5, c101.mid, 'end'))
  // the stress readouts
  b.push(somABadge(180, 300, 'σ_BC = 56.5685 MPa on 200 mm²', c101.orange))
  b.push(somABadge(430, 300, 'σ_BA = 80.0000 MPa on 100 mm²', c101.teal))
  b.push(somATxt(300, 336, 'the bigger force reads the SMALLER stress — the area decides', 11.5, c101.tealInk, 'middle', '700'))
  return somASvg(560, 360, 'A to-scale right-angled force triangle for the forty-five degree tie: the eight kilonewton load hangs down, the eight kilonewton horizontal tie force runs left, and the eleven point three one three seven kilonewton inclined tie force closes the triangle at forty five degrees, with the stress readouts of fifty six point five six eight five and eighty megapascals showing the bigger force reading the smaller stress on its larger area', b.join(''))
}
export const lessonSom101: Lesson = {
  id: 'som-sectioning-internal-forces',
  number: '1.1',
  title: 'Sectioning a Body: the Method of Internal Forces',
  concepts: ['internal force', 'method of sections', 'equilibrium of a cut', 'axial-force diagram', 'tension and compression', 'normal stress'],
  objectives: [
    'Re-derive the witness rod from the doorstep chapter — 40 kN pulled through 200 mm² of steel reads N = 40 kN and σ = 40000 ÷ 200 = 200.0000 MPa, with ε = 0.001 and δ = 2.000 mm following in two short steps — and say exactly which plane that 200 MPa is a read on.',
    'Perform the method of sections on any axially loaded member: make an imagined cut, keep either half as a free body, apply equilibrium to reveal the internal force N, and cross-check with the other half — the habit that turned W2\'s |R_D| into the confirmation |N_CD| = 5 kN.',
    'Build a complete internal-force census for a multi-load bar: the stepped bar ABCD reads N = +25 kN, −15 kN and −5 kN across its three segments, and σ = +50, −30 and −10 MPa once the 500 mm² area divides each — jumps at loads, flat between them.',
    'Solve a joint with two unknown tie forces: joint B\'s two equations deliver N_BC = 12 ÷ sin30° = 24 kN and N_BA = 24 · cos30° = 20.7846 kN, and the right-angled force triangle 12² + 20.7846² = 576 = 24² certifies both.',
    'Separate force from stress without confusing them: the same 24 kN reads 80 MPa on 300 mm² but 51.9615 MPa on 400 mm² — the area enters the ratio and decides which member is really working harder.',
    'Run the analysis-versus-design ladder honestly: analysis prices what exists (load → free body → N → σ → allowance), design dimensions what does not (allowance → A ≥ F/σ_allow → catalogue size → audit), with the as-built rod always re-analysed to confirm what was bought.',
  ],
  prerequisites: ['mech-doorstep-rigid-to-deformable'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som', 'mech-ch10-doorstep-register'],
  blocks: [
    /* ==================== section 1: the doorstep handoff ==================== */
    { kind: 'heading', text: 'The question a section answers' },
    { kind: 'para', text: 'The doorstep chapter of engineering-mechanics ended by promising that a deformable body would be priced the same way its rigid cousin was: by equilibrium. Its witness rod — 200 mm² of steel cross-section, 2 m long, E = 200 GPa — was pulled by F = 40 kN, and three numbers fell out: σ = 200 MPa, ε = 0.001, δ = 2.000 mm. This book begins by asking the question that promise skipped: where, physically, DOES the 200 MPa live? Not in the load — the load lives at the grip. Not in the metal as a whole — most of the rod is just sitting there being steel. The 200 MPa lives ON A PLANE: an imagined cut across the rod, where 40 kN of internal force is spread over 200 mm² of cut surface. Everything in this lesson flows from learning to make that cut honestly.' },
    { kind: 'para', text: 'The distinction that unlocks the whole subject is external versus internal. External forces are the pushes and pulls the world applies to the body — the 40 kN at the grip, the wall\'s reaction at the far end, gravity, a bolt\'s bearing. Internal forces are the ones the body\'s own material transmits across its interior: on any imagined plane through the body, the material on one side pushes or pulls the material on the other with exactly the force needed to keep the two pieces together. A cable in a crane, a leg of a table, a strut in a bridge — every load they carry is carried by internal forces flowing through their interior, and engineering\'s first job is to make those invisible flows visible and countable.' },
    { kind: 'example', title: 'Illustration 1 — the witness rod, re-derived from a cut', steps: [
      'Make the cut: an imagined plane perpendicular to the rod\'s axis, anywhere along its length (the rod carries the same flow everywhere because the load enters only at the ends).',
      'Keep the left half as a free body. Horizontal equilibrium of that half: the grip pulls with F = 40 kN to the left, so the cut face must pull the half to the right with N = 40 kN — tension, positive by the convention we fix below.',
      'Price the plane: the cut area is A = 200 mm², so the average stress is $\\sigma = N/A = 40000/200 = 200\\ \\text{N/mm}^2 = 200.0000\\ \\text{MPa}$ — the unit bridge 1 MPa = 1 N/mm² doing its work.',
      'Continue to the doorstep\'s numbers: ε = σ/E = 200/200000 = 0.001 (since 200 GPa = 200000 MPa), then δ = εL = 0.001 × 2000 mm = 2.000 mm.',
      'Check the read against the doorstep chapter: the same three digits — 200 MPa, 0.001, 2.000 mm — now re-derived from an explicit cut instead of quoted from a formula.',
    ], answer: 'N = 40 kN (tension), σ = 200.0000 MPa on the transverse cut, ε = 0.001, δ = 2.000 mm — the witness rod rebuilt by sectioning.' },
    { kind: 'para', text: 'Two unit bridges keep the arithmetic honest for the whole book. First, 1 MPa = 1 N/mm², so a force in newtons divided by an area in square millimetres reads directly in megapascals — the bridge this illustration just used twice. Second, 200 GPa = 200000 MPa, because 1 GPa = 1000 MPa; stiffness numbers arrive in gigapascals and stress arithmetic happens in megapascals, so the conversion belongs to every E that ever enters a formula. Write units at every step and these bridges make slips nearly impossible: every stress is N over A with newtons upstairs and square millimetres downstairs, every time.' },
    { kind: 'callout', tone: 'insight', title: 'What this lesson buys the whole book', text: 'One idea — the imagined cut — converts the invisible into the countable. Every stress the shelf will ever price (normal, shear, bearing, bending, torsion) is a force spread over an area chosen by a cut, and every design decision is a comparison of that stress against an allowance. Master the cut here and the rest of the book is bookkeeping on top of it.' },

    /* ==================== section 2: the method of sections ==================== */
    { kind: 'heading', text: 'Sectioning: the imagined cut, made honestly' },
    { kind: 'para', text: 'The method of sections is the book\'s first algorithm, and it deserves to be stated as one. To find the internal force on a plane: (1) imagine the body cut into two pieces along that plane; (2) throw away one piece, but replace its action on the kept piece by the internal forces acting on the cut face — this is the free-body step; (3) write equilibrium for the kept piece, treating the unknown cut-face force as just another force; (4) solve. Nothing metaphysical hides in any of the four steps. The cut is imaginary, the free body is a bookkeeping choice, and equilibrium — the same ΣF = 0 and ΣM = 0 that priced rigid bodies all through engineering-mechanics — is what converts the unknown into a number.' },
    {
      kind: 'derivation',
      title: 'The method of sections, for an axially loaded bar',
      statement: 'Claim: on a cut plane through a bar carrying end loads, the internal force normal to the cut equals what EITHER half\'s equilibrium demands — and the two demands agree.',
      steps: [
        { label: 'The cut and the two halves', explanation: 'Slice the bar on the plane of interest. Physics aside, the two halves were in one piece, so whatever force one half exerts on the other across the cut, the other exerts back, equal and opposite — Newton\'s third law written on a plane.' },
        { label: 'Keep the left half', explanation: 'Its free body carries the external loads on the left portion plus the unknown internal force N on the cut face. Axial equilibrium ΣFx = 0 prices N directly: N must cancel exactly whatever the external loads sum to.' },
        { label: 'Keep the right half instead', explanation: 'The same reasoning on the right half prices N from the right-side loads. The two prices must agree, because the whole bar was already in equilibrium — a disagreement would mean the two halves were not balancing the same physical flow.' },
        { label: 'The convention', explanation: 'N is drawn pulling AWAY from the cut face (tension) and reported positive when it does; a solution that comes out negative means the force actually pushes INTO the face (compression). Signs are physics, not decoration — they decide later whether fibres stretch or shorten.' },
      ],
      result: 'Hence $N = \\sum F_{\\text{external on the kept half}}$ along the axis — computed once from either half, certified by the other, and signed by the tension-positive convention.',
    },
    { kind: 'figure', caption: 'Figure 1 — the sectioning idea: one bar, one imagined cut, and the internal force N revealed on both halves. Each half balances its own external pull against the same N; the arrows leave the cut faces because tension-positive is the drawing\'s default.', svg: somAF1() },
    { kind: 'para', text: 'The both-halves-agree step is not ceremony; it is the cheapest error-catcher in the subject. In the stepped-bar census below, the wall reaction R_D computed from the whole bar will be confirmed — independently — by the internal force N_CD found from a cut just left of the wall: |R_D| = |N_CD| = 5 kN. When a long chain of sections has been cut, one agreement like this certifies the entire chain\'s arithmetic, because a slip in any earlier section would break the far end\'s balance. Professional statics does this reflexively; this book makes the reflex explicit.' },
    { kind: 'callout', tone: 'warn', title: 'Never read the internal force off the picture', text: 'A diagram\'s vibes are not evidence. The largest external load is not automatically the largest internal force, the segment nearest the wall is not automatically the most stressed, and a large-looking arrow drawn at a joint does not price the tie it sits on. Equilibrium decides — the census below will produce surprises precisely because the picture\'s impressions are wrong in instructive ways.' },

    /* ==================== section 3: the stepped-bar census (W2) ==================== */
    { kind: 'heading', text: 'The stepped bar: a complete internal-force census' },
    { kind: 'para', text: 'Here is the workhorse witness. A straight bar of uniform cross-section A = 500 mm² runs from A to D, fixed to a wall at D. External axial loads attack it at three points: 25 kN pulls LEFTWARD at A, 40 kN pushes RIGHTWARD at B (the midpoint), and 10 kN pushes LEFTWARD at C. The loads are deliberately unhelpful: they do not cancel, they do not march in one direction, and the biggest one (40 kN) sits in the middle of the bar, not at an end. The census will price every segment\'s internal force and stress — and the numbers will not be the ones a casual glance at the picture would bet on.' },
    { kind: 'para', text: 'Step one: the whole bar\'s equilibrium prices the wall. Taking rightward as positive, the applied loads sum to −25 + 40 − 10 = +5 kN, so the bar carries a net 5 kN of rightward pull that only the wall can balance. The wall therefore acts on the bar with R_D = −(−25 + 40 − 10) = −5 kN — that is, 5 kN LEFTWARD, holding the bar back. Read the sign the way the convention demands: a negative reaction means the wall pushes against the bar\'s net pull rather than pulling after it. Every internal force below will be priced against this reaction as well as the loads, so its correctness is not optional bookkeeping — it is the foundation of the whole census.' },
    { kind: 'para', text: 'Step two: cut and keep, segment by segment. A cut between A and B keeps a piece loaded only by the 25 kN leftward pull at A, so N_AB = +25 kN (tension — the cut face must pull the piece back toward the right). A cut between B and C keeps a piece carrying 25 kN leftward at A and 40 kN rightward at B, so N_BC = −25 + 40 = +15... no: equilibrium of the kept LEFT piece gives N_BC + (−25) + 40 = 0, hence N_BC = −15 kN — compression; the piece is being squeezed by the big 40 kN push overwhelming the 25 kN pull. A cut between C and D keeps all three loads: N_CD = −(−25 + 40 − 10) = −5 kN, compression again — and exactly the wall\'s 5 kN, as promised. Three cuts, three numbers, one census: N = +25, −15, −5 kN on segments AB, BC, CD.' },
    { kind: 'figure', caption: 'Figure 2 — W2\'s full internal-force census: the loads at A, B, C and the wall\'s −5 kN at D above; the N-diagram below stepping +25, −15, −5 kN; the stress readouts +50, −30, −10 MPa once each segment\'s 500 mm² area divides. The diagram jumps exactly at the loads and runs flat between them.', svg: somAF2() },
    { kind: 'table', caption: 'The stepped bar\'s segment census — every internal force confirmed by equilibrium of a kept piece (A = 500 mm² throughout)', head: ['segment', 'internal force N', 'stress σ = N/A', 'state'], rows: [
      ['AB (between A and B)', '+25 kN', '+50 MPa', 'tension — fibres stretching'],
      ['BC (between B and C)', '−15 kN', '−30 MPa', 'compression — fibres shortening'],
      ['CD (between C and D)', '−5 kN', '−10 MPa', 'compression, and equal to the wall\'s |R_D|'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'The census\'s three instructive surprises', text: 'First, the segment nearest the wall is the LEAST stressed (−10 MPa) — proximity to the reaction is not a stress forecast. Second, the 40 kN load at B does not make segment AB the critical one; it flips BC into compression and leaves AB carrying only the end pull. Third, the N-diagram\'s shape is a step function that jumps exactly at load points and runs flat between them — on a uniform bar, between loads the internal force has no reason to change, and equilibrium forbids it to.' },
    { kind: 'example', title: 'Illustration 2 — the census transfers: a lighter bar, same cuts', steps: [
      'The variant: loads of 18 kN leftward at A, 30 kN rightward at B, 8 kN leftward at C, wall at D, uniform A = 450 mm².',
      'Whole-bar reaction: R_D = −(−18 + 30 − 8) = −4 kN — the wall pushes back with 4 kN leftward.',
      'Sections: N_AB = +18 kN, N_BC = −18 + 30 = +12 kN, N_CD = −(−18 + 30 − 8) = +4 kN — this variant stays in tension throughout (the exercise set\'s E1 works it in full, with its N(x) diagram at Figure S1).',
      'Stresses on 450 mm²: σ = 18000/450 = 40 MPa, then 12000/450 = 26.6667 MPa, then 4000/450 = 8.8889 MPa.',
      'Check the far end: N_CD = +4 kN and the wall\'s −4 kN are an exact action-reaction pair — the census closes at the wall, as every honest census must.',
    ], answer: 'R_D = −4 kN; N = +18, +12, +4 kN; σ = 40, 26.6667, 8.8889 MPa — the same three cuts, run on the lighter bar.' },

    /* ==================== section 4: the two-bar bracket (W3) ==================== */
    { kind: 'heading', text: 'A joint forces the issue: the two-bar bracket' },
    { kind: 'para', text: 'Bars in a line census themselves one cut at a time; the method earns its keep at JOINTS, where several members meet and no single cut prices anything. The witness: a bracket made of two ties pinned at joint B. Tie BA runs horizontally from B back to the wall at A; tie BC runs from B up and to the right at 30° above the horizontal, anchored at C. At joint B hangs a load P = 12 kN, straight down. The question: what does each tie carry? A cut through both ties near the joint isolates joint B as a free body carrying exactly three forces — the load and the two unknown tie forces — and two equilibrium equations for two unknowns is a solvable pair.' },
    {
      kind: 'derivation',
      title: 'Joint equilibrium, written and solved',
      statement: 'Claim: the two tie forces follow from ΣFx = 0 and ΣFy = 0 at joint B, and the force triangle they form is right-angled.',
      steps: [
        { label: 'Vertical equilibrium first', explanation: 'Only tie BC has a vertical component at this joint (BA is horizontal, the load is vertical). Its upward pull must carry the whole 12 kN: N_BC · sin30° = 12, so N_BC = 12/0.5 = 24 kN. One equation, one unknown, one clean division.' },
        { label: 'Horizontal equilibrium second', explanation: 'Tie BC\'s horizontal pull N_BC · cos30° must be balanced by tie BA pulling the joint the other way: N_BA = 24 · cos30° = 20.7846 kN. Both ties pull AWAY from the joint — both in tension, the drawing\'s default assumption confirmed.' },
        { label: 'The force triangle, checked', explanation: 'The three forces at B (12 down, 20.7846 horizontal, 24 inclined at 30°) close into a triangle. Its legs 12 and 20.7846 meet at a right angle, and 12² + 20.7846² = 144 + 432 = 576 = 24²: the hypotenuse is exactly the inclined tie. Pythagoras certifies both unknowns in one line.' },
        { label: 'What the triangle teaches', explanation: 'The right angle is not luck: BA horizontal and the load vertical are perpendicular by construction, so the inclined force MUST be the hypotenuse — and the hypotenuse (24 kN) exceeds each leg. The tie doing the vertical work is always the bracket\'s hardest-worked member by force.' },
      ],
      result: 'Hence $N_{BC} = P/\\sin 30° = 24\\ \\text{kN}$, $N_{BA} = N_{BC}\\cos 30° = 20.7846\\ \\text{kN}$, with $12^2 + 20.7846^2 = 24^2$ closing the check.',
    },
    { kind: 'figure', caption: 'Figure 3 — W3\'s bracket to scale: the wall anchors at A (left) and C (up 30° to the right), the 12 kN load at joint B, the two revealed tie forces, and the to-scale right-angled force triangle 12 / 20.7846 / 24 in the inset.', svg: somAF3() },
    { kind: 'para', text: 'Now the lesson\'s sharpest teaching point. Force and stress are different currencies. Tie BC carries N_BC = 24 kN — the bracket\'s biggest force — but through A = 300 mm² of steel, so σ_BC = 24000/300 = 80 MPa. Tie BA carries only N_BA = 20.7846 kN but through A = 400 mm², so σ_BA = 20784.61/400 = 51.9615 MPa. The harder-pulled tie is the less-stressed one, because stress is force PER AREA and its area is a third larger. Whoever ranked the ties by force alone would upsize the wrong member — the real design question is always "which σ is closest to its allowance?", and that question needs areas, not arrows.' },
    { kind: 'figure', caption: 'Figure 4 — from member force to stress: the same 24 kN carried by two sections reads 80 MPa on 300 mm² and 51.9615 MPa on 400 mm². The area enters the ratio and decides the read.', svg: somAF4() },
    { kind: 'example', title: 'Illustration 3 — the method transfers: a 45° tie', steps: [
      'The variant: the same bracket geometry but with the incline at 45° and P = 8 kN down at joint B.',
      'Vertical equilibrium: N_BC · sin45° = 8, so N_BC = 8/0.70711 = 11.3137 kN.',
      'Horizontal equilibrium: N_BA = 11.3137 · cos45° = 8.0000 kN — exactly P, because at 45° the sine and cosine are equal and the horizontal tie carries the load\'s twin.',
      'Stresses: on A_BC = 200 mm², σ_BC = 11313.7/200 = 56.5685 MPa; on A_BA = 100 mm², σ_BA = 8000/100 = 80.0000 MPa.',
      'Rank honestly: BA, with less than three-quarters of BC\'s force, reads nearly half again the stress — the area census, not the force census, ranks the ties.',
    ], answer: 'N_BC = 11.3137 kN, N_BA = 8.0000 kN exact; σ = 56.5685 MPa on 200 mm² against 80.0000 MPa on 100 mm² — force ranking and stress ranking disagree, as they often will.' },
    /* ==================== section 5: the sign convention ==================== */
    { kind: 'heading', text: 'The sign convention: tension and compression, fixed forever' },
    { kind: 'para', text: 'Every census above reported signed numbers, and the signs were not decoration — they carried the physics. The book\'s convention, fixed from this lesson forward: an internal force is POSITIVE when it pulls AWAY from the cut face of the kept piece (tension), and NEGATIVE when it pushes INTO the face (compression). Draw the unknown always as tension before solving: a positive answer confirms the member stretches, a negative answer reports compression. Solving with the convention in place means a sign error is impossible to hide — the algebra either lands positive or it honestly says "squeezed".' },
    { kind: 'figure', caption: 'Figure 5 — the sign-convention census: on a dashed cut, tension\'s arrows leave both cut faces and the piece stretches; compression\'s arrows push into both faces and the piece shortens. Away from the face is +, into the face is −.', svg: somAF5() },
    { kind: 'callout', tone: 'definition', title: 'Tension-positive, stated once and completely', text: 'N > 0 (tension): the material on each side of the cut pulls the other side toward itself, the fibres stretch, σ = N/A reads positive, and the member elongates. N < 0 (compression): each side pushes the other away, the fibres shorten, σ reads negative, and the member contracts. The convention is a DRAWING rule (always sketch the unknown pulling away) and a REPORTING rule (state the sign with the number) — both halves matter.' },
    { kind: 'para', text: 'Why insist on the formality? Because signs compound. The next lesson reads stress on more surfaces than one, and the lesson after that converts stress to strain through Hooke\'s law — where a lost sign flips "elongates" into "shortens" and a fitment jam becomes a fatigue crack. The stepped bar\'s census already showed the value: BC and CD in compression, AB in tension, all in one drawing, each sign a fact about fibre behaviour, not an algebraic accident. Write the sign with every number, from the first cut to the last.' },
    { kind: 'para', text: 'The signed census has a compact graphical form: the axial-force diagram, N(x), drawn under a sketch of the member with tension plotted above the axis and compression below. Figure 2 was exactly that diagram for the stepped bar. Between load points the diagram runs flat (equilibrium forbids change where nothing happens); at each load point it jumps by that load\'s signed amount; and at a wall or support the diagram must close to the reaction. Learning to sketch N(x) by hand in ten seconds — jump up at a rightward load, down at a leftward one on the left piece\'s convention — is the working engineer\'s fastest sanity check on any axial problem.' },

    /* ==================== section 6: analysis versus design ==================== */
    { kind: 'heading', text: 'From internal forces to design: the ladder and the audit' },
    { kind: 'para', text: 'Everything so far has been analysis: a body was GIVEN, and the lesson priced its internal forces and stresses. Design runs the same chain backwards. Now the allowance is given — the material\'s consent, σ_allow, handed over by a code or a factor of safety — and the AREA is the unknown: how much steel must the section carry so the working stress lands under the consent line? One division answers it: A ≥ F/σ_allow. A second step converts area into a diameter (for a round tie, d from πd²/4). A third, very human step acknowledges that steel comes from catalogues, not formulas: the required diameter is rounded UP to the next stocked size — never down, because rounding down shrinks the area below the requirement. And a fourth step closes the loop the honest way: the as-built size is RE-ANALYSED to confirm what was actually bought.' },
    { kind: 'figure', caption: 'Figure 6 — the analysis-versus-design flowchart: analysis runs load → free body → internal force → stress → allowance; design runs the loop back up through required area, catalogue size and the audit of the as-built stress. The same five steps, run in opposite directions.', svg: somAF6() },
    {
      kind: 'derivation',
      title: 'The design ladder',
      statement: 'Claim: a member carrying axial force F under allowable stress σ_allow needs area F/σ_allow, then a catalogue diameter, then an audit of the as-built stress.',
      steps: [
        { label: 'The inequality', explanation: 'Design demands σ_act = F/A ≤ σ_allow. Solving for the unknown area gives its smallest legal value: any smaller area would push the working stress past the material\'s consent line.' },
        { label: 'The required area', explanation: '$A_{\\text{req}} = F/\\sigma_{\\text{allow}}$ — for the stepped-bar witness at |σ| ≤ 60 MPa and the critical force 25 kN, that is 25000/60 = 416.6667 mm², the number the whole ladder hangs from.' },
        { label: 'The catalogue step', explanation: 'Real sections come in stocked sizes, so round UP: the 416.6667 mm² requirement is met by the next available plate, A = 450 mm². Rounding up always lands the stress under the allowance; rounding down silently violates it.' },
        { label: 'The audit', explanation: 'Re-run analysis on the as-built section: every segment\'s σ = N ÷ 450 mm², and the margin — how far under the allowance each read lands — is the design\'s honesty report.' },
      ],
      result: 'Hence $A_{\\text{req}} = F/\\sigma_{\\text{allow}}$, round up to a stocked area, then audit $\\sigma_{\\text{act}} = N/A_{\\text{as-built}} \\le \\sigma_{\\text{allow}}$ — design is analysis run backwards and then forward again.',
    },
    { kind: 'example', title: 'Illustration 4 — design the stepped bar, then audit it', steps: [
      'The brief: re-size the stepped bar of the census (forces +25, −15, −5 kN) so that |σ| ≤ 60 MPa everywhere.',
      'The governing force: the largest |N| is 25 kN on segment AB, so the requirement comes from AB alone: A_req = 25000/60 = 416.6667 mm².',
      'The catalogue step: take A = 450 mm² (the next stocked size up). No other segment can govern — smaller forces on the same area read smaller stresses.',
      'The audit: σ_AB = 25000/450 = 55.5556 MPa; σ_BC = −15000/450 = −33.3333 MPa; σ_CD = −5000/450 = −11.1111 MPa. All three land under 60 MPa in absolute value.',
      'The margin: AB\'s read sits 4.4444 MPa under the allowance — a 7.4 percent cushion bought by one catalogue step, paid on every segment at once.',
    ], answer: 'A_req = 416.6667 mm², take 450 mm²; audited σ = 55.5556 / −33.3333 / −11.1111 MPa — every segment under the 60 MPa consent, with AB governing the design.' },
    { kind: 'para', text: 'One honest caveat belongs in this lesson, because design will meet it the first time a long member hangs from its own head. The census assumed internal force constant between load points — but a hanging rod loads ITSELF: every metre of its own weight adds to the flow the cuts below must carry. For steel at ordinary scales the effect is small, and the next illustration prices it exactly; for cables, chimneys and deep-sea rigs it becomes the governing load. The method of sections does not change — the hanging rod\'s own weight is just one more external load per unit length — but the census\'s flat-between-loads rule does, and knowing when it breaks is part of knowing the method.' },
    { kind: 'example', title: 'Illustration 5 — the hanging rod\'s own weight, priced honestly', steps: [
      'The witness: a vertical steel rod, A = 300 mm², L = 3 m, ρ = 7850 kg/m³, carrying P = 6 kN at its bottom end and hanging from its top.',
      'Its own weight: W = ρ · g · A · L = 7850 × 9.81 × 300 × 10⁻⁶ × 3 = 69.3076 N — compute it in consistent units (kg/m³ × m/s² × m² × m = N).',
      'The share: 69.3076/6000 = 1.1551% of the applied load — real, but small.',
      'The two reads: at the BOTTOM cut, N = P = 6000 N and σ = 6000/300 = 20.0000 MPa; at the TOP cut, N = P + W = 6069.3076 N and σ = 20.2310 MPa.',
      'The verdict: for steel rods at this scale the top read exceeds the bottom by 0.2310 MPa — a 1.2 percent premium — and own weight is safely negligible. The flat-census habit survives intact here; it breaks gracefully, by 1.1551 percent per 3 metres of steel.',
    ], answer: 'W = 69.3076 N = 1.1551% of P; σ_top = 20.2310 MPa against σ_bottom = 20.0000 MPa — own weight priced, and negligible for steel at this scale.' },
    { kind: 'callout', tone: 'insight', title: 'What the method bought, and what it cannot yet see', text: 'This lesson bought the census: the imagined cut, the free body, the equilibrium solve, the signed report, the N(x) diagram, and the design ladder. It sees one kind of internal force — the axial one, normal to a transverse cut. But a cut can be slanted (the oblique-plane lesson will show a 200 MPa read vanish and a shear appear), and a force can attack a member sideways (the next lesson\'s shear and bearing). The method survives; only the bookkeeping grows.' },
    { kind: 'para', text: 'The bridge forward is short. Lesson 1.2 keeps the transverse cut but widens the force census: the same 40 kN rod becomes a bolt in shear, a plate in bearing, a net section through a hole. Lesson 1.3 then slants the cut itself and finds that the 200 MPa normal read breaks into normal-plus-shear pieces that trade against each other. Both are sectioning problems — the method of sections is the book\'s spine, and this lesson is where it was first stood upright.' },

    /* ==================== quiz ==================== */
    { kind: 'quiz', title: 'Check yourself — 1.1', items: [
      { q: 'The method of sections asks you to find the internal force on a cut plane. What is the honest procedure?',
        options: ['Cut imaginarily, keep either half as a free body with the unknown cut-face force included, apply equilibrium, and certify with the other half',
          'Sum the external loads on the whole body and divide by the number of segments',
          'Read the largest external load and report it as the internal force on every segment',
          'Average the stresses of the segments on either side of the cut',
          'Multiply the load by a factor of safety and report that as the internal force'],
        answer: 0,
        explain: 'The method is exactly option A: imaginary cut, free body, equilibrium, both-halves certification. B confuses a whole-body sum with a segment-by-segment census; C is the picture\'s-vibe error the lesson warned against (the 40 kN load did not price segment CD); D invents an averaging rule no equilibrium supports; E confuses design\'s margin with analysis\'s answer.' },
      { q: 'In the stepped bar (A = 500 mm², wall at D, loads 25 kN leftward at A, 40 kN rightward at B, 10 kN leftward at C), the internal force on segment BC is:',
        options: ['+40 kN, tension — the biggest load must own the middle',
          '+5 kN, tension — the net of all three loads',
          '−5 kN, compression — whatever the wall feels must pass through',
          '0, because the 25 and 10 kN leftward loads bracket it symmetrically',
          '−15 kN, compression — the kept left piece balances −25 + 40 against the cut'],
        answer: 4,
        explain: 'A cut between B and C, keeping the LEFT piece, faces 25 kN leftward and 40 kN rightward plus the cut force: N_BC − 25 + 40 = 0 gives N_BC = −15 kN, compression. A is the vibe error; B confuses segment CD\'s neighborhood with the whole-body net; C is CD\'s value; D invents a symmetry the loads do not have.' },
      { q: 'The two-bar bracket (BA horizontal, BC at 30°, P = 12 kN down at joint B): why is N_BC exactly 24 kN?',
        options: ['Because the load splits equally between the two ties, and 12 × 2 = 24',
          'Because 30° doubles the effective load on the incline',
          'Because the horizontal tie BA carries half and the incline the rest',
          'Because the force triangle\'s hypotenuse is the load\'s twin at any angle',
          'Because vertical equilibrium of joint B demands N_BC · sin30° = 12, and sin30° = 0.5'],
        answer: 0,
        explain: 'Option E is the real derivation: only BC has a vertical component at this joint, so its vertical part must carry all 12 kN, and division by 0.5 gives 24 kN. A is wrong because BA, being horizontal, carries NO vertical share; B invents an angle-doubling rule; C contradicts BA\'s horizontality; D is false at every angle but 45°, where sine and cosine happen to agree.' },
      { q: 'Tie BC carries 24 kN through A = 300 mm²; tie BA carries 20.7846 kN through A = 400 mm². Which tie is more highly stressed?',
        options: ['BA — its force is closer to the joint\'s load',
          'BC — 24000/300 = 80 MPa against 20784.61/400 = 51.9615 MPa',
          'They are equally stressed — both carry the same bracket',
          'BA, because compression always stresses more than tension',
          'BC, but only because its angle makes the force bigger — 24 beats 20.7846 regardless of area'],
        answer: 1,
        explain: 'Stress is force PER AREA: 80 MPa against 51.9615 MPa, so BC reads higher despite BA\'s favorable area. A ranks by proximity, not by σ; B ignores both areas; C ignores the area entirely — exactly the force-is-stress error the lesson exists to kill; D is doubly wrong (BA is in tension here, and compression carries no automatic premium).' },
      { q: 'The tension-positive convention says an internal force is positive when it:',
        options: ['Points toward the nearest wall or support',
          'Exceeds the factor of safety times the allowance',
          'Points along the bar from the larger load toward the smaller one',
          'Balances the largest external load exactly',
          'Pulls AWAY from the cut face of the kept piece, so the fibres stretch'],
        answer: 4,
        explain: 'Option E is the definition fixed in this lesson: the unknown is always sketched pulling away from the kept piece\'s cut face, a positive solve reports tension and stretch, a negative one compression and shortening. A invents a direction rule the geometry never promised; B mixes design margins into a sign convention; C invents a load-ranking rule; D is a coincidence at best, not a definition.' },
    ] },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — 1.1 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
      { level: 'L1', questions: [
        { q: 'A slender bar carries an axial tensile load of 12 kN applied at its two ends. A cut is imagined perpendicular to the bar\'s axis. What internal force acts on the cut face, and which way does it point?',
          solution: ['Split the task: keep either half; its free body carries the 12 kN end pull plus the unknown cut-face force.',
            'Take equilibrium along the axis: the cut force must cancel the end pull exactly, so N = 12 kN.',
            'Check the direction: it points AWAY from the kept piece\'s cut face — tension, positive by the convention.',
            'So, the internal force is +12 kN in tension, the same on both halves by Newton\'s third law.'],
          answer: 'N = +12 kN (tension), pulling away from the cut face.' },
        { q: 'The witness rod: F = 40 kN of tension through a cross-section A = 200 mm². Compute the average normal stress on a transverse cut.',
          solution: ['Split: the cut reveals N = F = 40 kN, and the transverse plane prices it over A = 200 mm².',
            'Take the ratio $\\sigma = N/A = 40000/200 = 200\\ \\text{N/mm}^2$.',
            'Check the unit bridge: 1 N/mm² = 1 MPa, so the read is 200 MPa.',
            'Check the register: this is the doorstep\'s 200.0000 MPa, re-derived — and ε = 200/200000 = 0.001, δ = 2.000 mm if E = 200 GPa and L = 2 m.'],
          answer: 'σ = 200 MPa (tension) — the witness read rebuilt by a cut.' },
        { q: 'State the two unit bridges this book works with, and apply them: express an allowance of 240 MPa in N/mm², and a modulus of 200 GPa in MPa.',
          solution: ['Bridge one: 1 MPa = 1 N/mm², so stresses in newtons-per-square-millimetre and megapascals are the same number.',
            'Bridge two: 1 GPa = 1000 MPa, so moduli arrive in MPa-scale by multiplication.',
            'Take the applications: 240 MPa = 240 N/mm²; 200 GPa = 200 × 1000 = 200000 MPa.',
            'So, every F/A in this book reads directly in MPa, and every E divides cleanly into it.'],
          answer: '1 MPa = 1 N/mm² and 1 GPa = 1000 MPa; 240 MPa = 240 N/mm²; 200 GPa = 200000 MPa.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A bar carries 18 kN leftward at A, 30 kN rightward at B and 8 kN leftward at C, with a wall at D. Compute the wall reaction R_D and state its direction.',
          solution: ['Split: whole-body axial equilibrium prices the wall before any cut is made.',
            'Take the signed sum: −18 + 30 − 8 = +4 kN of net rightward pull.',
            'The wall must balance it: R_D = −(−18 + 30 − 8) = −4 kN.',
            'Check the reading: negative means the wall pushes back — 4 kN LEFTWARD on the bar.',
            'So, R_D = −4 kN, the foundation the segment census will build on.'],
          answer: 'R_D = −4 kN (4 kN leftward on the bar).' },
        { q: 'In the stepped bar (loads 25/40/10 kN, wall at D), a cut is made in segment CD and the RIGHT piece (the wall side) is kept. What internal force does equilibrium give, and why must it match the left-piece read?',
          solution: ['Split: the right piece carries only the wall\'s action R_D = −5 kN (5 kN leftward on the bar).',
            'Take equilibrium of the right piece: the cut force must balance the wall exactly, so N_CD = −5 kN (compression).',
            'Check against the left-piece cut: keeping A-B-C gave N_CD = −(−25 + 40 − 10) = −5 kN — the same digits.',
            'So, both halves agree because the whole bar is in equilibrium: two independent routes to one internal force, |R_D| = |N_CD| = 5 kN certifying the census\'s far end.'],
          answer: 'N_CD = −5 kN from the right piece — identical to the left-piece read, the both-halves check passing.' },
        { q: 'In the two-bar bracket (BA horizontal, BC inclined 30° above horizontal, P = 12 kN down at joint B), explain in equilibrium terms why the inclined tie carries exactly 24 kN.',
          solution: ['Split: isolate joint B — its free body carries the load and the two tie forces, nothing else.',
            'Take vertical equilibrium first: BA is horizontal and contributes nothing vertically, so the incline owns the whole load: N_BC · sin30° = 12.',
            'Now, divide: sin30° = 0.5, so N_BC = 12/0.5 = 24 kN, tension (it pulls away from the joint).',
            'Check the horizontal row next: N_BA = 24 · cos30° = 20.7846 kN — and the right-angled triangle 12² + 20.7846² = 576 = 24² closes the joint.'],
          answer: 'N_BC = 24 kN because vertical equilibrium of joint B hands the entire 12 kN to the only member with a vertical component, divided by sin30° = 0.5.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Build the complete census: a bar with A = 450 mm² carries 18 kN leftward at A, 30 kN rightward at B, 8 kN leftward at C, wall at D. Find R_D, the segment forces N_AB, N_BC, N_CD, and the segment stresses.',
          solution: ['Split: whole-bar reaction first — R_D = −(−18 + 30 − 8) = −4 kN, leftward at the wall.',
            'Take the sections: cut AB (keep left): N_AB = +18 kN; cut BC (keep left): N_BC = −18 + 30 = +12 kN; cut CD (keep left): N_CD = −18 + 30 − 8 = +4 kN.',
            'Check the far end: N_CD = +4 kN and the wall\'s −4 kN form an action-reaction pair — the census closes.',
            'Now, price the stresses on 450 mm²: σ_AB = 18000/450 = 40 MPa; σ_BC = 12000/450 = 26.6667 MPa; σ_CD = 4000/450 = 8.8889 MPa.',
            'Hence, all three segments sit in tension, and the N(x) diagram steps +18/+12/+4 above the zero line — the diagram below shows it with the asked sections marked.'],
          figures: [{ caption: 'The asked census as a diagram: loads 18/30/8 kN with the wall\'s −4 kN, the N(x) steps +18/+12/+4 kN above the zero line, and the stress readouts 40, 26.6667 and 8.8889 MPa on 450 mm² — all tension, all under one 450 mm² denominator.', svg: somAS1() }],
          answer: 'R_D = −4 kN; N = +18, +12, +4 kN; σ = 40, 26.6667, 8.8889 MPa — a full census, closed at the wall.' },
        { q: 'The 45° tie: the bracket\'s incline rises at 45° (instead of 30°) and joint B carries P = 8 kN down. Compute both tie forces and both stresses (A_BC = 200 mm², A_BA = 100 mm²).',
          solution: ['Split: joint equilibrium, as always — vertical row first, horizontal row second.',
            'Take the vertical: N_BC · sin45° = 8, so N_BC = 8/0.70711 = 11.3137 kN.',
            'Now, the horizontal: N_BA = 11.3137 · cos45° = 8.0000 kN — exactly P, because at 45° the sine and cosine are equal.',
            'Check the triangle: 8² + 8² = 128 = 11.3137² (128.0001 at the 4-decimal rounding) — the right angle persists.',
            'Hence, the stresses: σ_BC = 11313.7/200 = 56.5685 MPa; σ_BA = 8000/100 = 80.0000 MPa — the incline carries MORE force but LESS stress.'],
          figures: [{ caption: 'The 45° tie\'s force triangle to scale: 8 kN down, 8.0000 kN horizontal, 11.3137 kN hypotenuse, with the stress readouts 56.5685 MPa on 200 mm² and 80.0000 MPa on 100 mm² — the bigger force reading the smaller stress.', svg: somAS2() }],
          answer: 'N_BC = 11.3137 kN, N_BA = 8.0000 kN; σ_BC = 56.5685 MPa, σ_BA = 80.0000 MPa — force ranking and stress ranking disagree.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The same tie force N = 24 kN is available in two stocks: A = 300 mm² and A = 480 mm². Compute both stresses, rank them, and say which stock survives an allowance of 60 MPa.',
          solution: ['Split: stress is force over area — same numerator, two denominators.',
            'Take the reads: 24000/300 = 80 MPa; 24000/480 = 50 MPa.',
            'Now, rank: the smaller section reads HIGHER — 80 > 50 — despite carrying the identical force.',
            'Check against the allowance: 80 MPa exceeds 60 MPa (the 300 mm² stock fails); 50 MPa sits 10 MPa under it (the 480 mm² stock passes with margin).',
            'Hence, the area decides: the upsizing from 300 to 480 mm² buys exactly the 80 − 50 = 30 MPa relief, and design upsizes when the read crosses the consent line.'],
          answer: 'σ = 80 MPa on 300 mm² (fails 60 MPa) and 50 MPa on 480 mm² (passes) — same force, different fates, the area deciding.' },
        { q: 'Connect the census to its diagram: for the stepped bar (N = +25, −15, −5 kN on A = 500 mm²), which segment is most highly stressed, and explain why the LEAST-stressed segment is the one touching the wall.',
          solution: ['Split: convert the census to stresses: +50, −30, −10 MPa — so AB, the segment farthest from the wall, governs.',
            'Take the why: the wall\'s reaction only balances the NET of all loads (−25 + 40 − 10 = +5 kN rightward, so R_D = −5 kN leftward) — a small residue, not the biggest load.',
            'Now, follow the flow: the 25 kN pull at A and the 40 kN push at B nearly cancel inside segment BC, leaving only −15 kN; beyond C, the residual is just −5 kN.',
            'Check the diagram\'s shape: jumps at A (+25), at B (down 40 to −15), at C (down 10 to −5), flat to the wall where −5 meets the reaction.',
            'Hence, proximity to a reaction prices nothing — the wall carries the NET, and the census, not the picture, decides which segment governs.'],
          answer: 'AB governs at +50 MPa; the wall-side segment reads only −10 MPa because the wall balances the net 5 kN residue, not any single load.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A vertical steel rod (A = 300 mm², L = 3 m, ρ = 7850 kg/m³) hangs and carries P = 6 kN at its bottom. Price its own weight, its share of the load, and the stresses at the top and bottom cuts.',
          solution: ['Split: the rod\'s own weight is one more load per unit length — price it in consistent units.',
            'Take the weight: W = ρ g A L = 7850 × 9.81 × 300 × 10⁻⁶ × 3 = 69.3076 N.',
            'Now, the share: 69.3076/6000 = 1.1551% of the applied load — real but small.',
            'Check the two cuts: bottom, N = 6000 N, σ = 6000/300 = 20.0000 MPa; top, N = 6069.3076 N, σ = 20.2310 MPa.',
            'Hence, the flat census bends by 1.1551 percent per 3 m of steel — negligible here, and the honest limit that will govern cables and tall stacks.'],
          answer: 'W = 69.3076 N = 1.1551% of P; σ_top = 20.2310 MPa vs σ_bottom = 20.0000 MPa — own weight priced and negligible for steel at this scale.' },
        { q: 'Design the stepped bar (forces +25, −15, −5 kN) for |σ| ≤ 60 MPa: find the required area, take the stocked A = 450 mm², and audit every segment.',
          solution: ['Split: design is analysis backwards — the governing force prices the requirement.',
            'Take the governing segment: the largest |N| is 25 kN, so A_req = 25000/60 = 416.6667 mm².',
            'Now, the catalogue step: take A = 450 mm² — round UP, never down, so no segment can exceed the allowance.',
            'Check the audit: σ_AB = 25000/450 = 55.5556 MPa; σ_BC = −15000/450 = −33.3333 MPa; σ_CD = −5000/450 = −11.1111 MPa.',
            'Hence, all three land under 60 MPa in absolute value; AB governs with a 4.4444 MPa cushion — about 7.4 percent of margin bought by one catalogue step.'],
          answer: 'A_req = 416.6667 mm², take 450 mm²; audited σ = 55.5556 / −33.3333 / −11.1111 MPa — every segment under the consent.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The lesson quotes σ = N/A as an AVERAGE stress and the witness rod\'s 200 MPa as exact. Reconcile the two claims: when is the average exact, what real features break it, and how does the census habit guard a design that must still use it?',
          solution: ['Split the claim: an average is exact only when the flow it averages is uniform over the plane it averages on.',
            'Now, the witness rod\'s case: slender (length ≫ cross-section dimension), homogeneous, loaded through smooth grips, and cut far from the ends — geometry and material conspiring to make every fibre at the cut carry the same share, so the average IS the pointwise truth.',
            'Take what breaks it: a hole or notch concentrates the flow lines (the net section reads higher than the average suggests — lesson 1.2\'s joint census will price it), an abrupt step in the section redirects the flow over some distance, and cuts near load application points inherit the grip\'s unevenness — Saint-Venant\'s principle names the distance the flow needs to become uniform again.',
            'Check the census habit\'s role: because equilibrium fixes the RESULTANT on any cut exactly, the average N/A is always the true MEAN of the stress — concentration redistributes the flow around that mean without moving it. Design against the mean with margins, and the concentrations are handled by the margin (and, later in the book, by named concentration factors).',
            'So, the honest position: quote N/A as the exact mean, know the three breakers (discontinuity, step, near-load), and let the margin — never an invented peak number — carry the uncertainty; inventing a peak would be arithmetic theatre, and the census\'s equilibrium guarantee is precisely what makes the mean trustworthy.'],
          answer: 'The average is exact on slender homogeneous members cut away from loads; holes, section steps and near-load cuts redistribute the flow (Saint-Venant); equilibrium pins the mean exactly, so design quotes N/A with margins and never invents a peak.' },
      ] },
    ] },
  ],
}

/* ==================== seat 1.2 (som102) ====================


/* part-som102 — seat 1.2 'Normal, Shear and Bearing Stress' (ENG RUN 20).
 * Every number rides the 134 GREEN pins of scripts/pin_check_sm1.py at the
 * pinned rounding exactly (W1 the handoff rod at 200 MPa tension; W4 the lap
 * joint: bolt area 113.0973 mm², tau 221.0485 MPa single shear and exactly
 * half that in double shear, bearing 208.3333 MPa on the 120 mm² projected
 * rectangle, net 89.2857 MPa on 280 mm² against gross 62.5 MPa on 400 mm²;
 * W5 the tie-rod ladder 500 -> 25.2313 -> 26 -> 530.9292 -> 150.6792 with
 * margin 5.8255 percent and FOS 2.1237; plus the E-variants of the master
 * plan: E1 229.1831 / 114.5916 / 225.0 / 112.5 / 75.0, E2 the clevis read
 * 110.5243, E3 159.1549 per bolt, E4 666.6667 -> 29.1346 -> 30 ->
 * 706.8583 -> 141.4710, E5 the FOS inversion 100 -> 750 -> 30.9019 -> 32 ->
 * 804.2477 -> 93.2548 -> FOS 2.6808).
 * Helper family somB (stems somB, c102, f102), palette c102 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.1
 * register read live from the LC catdir TOC + MIT 2.001 lectures 12-13 +
 * NPTEL IITKGP lectures 2-6 (SOURCE_LOG eng-sm-ch01-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c102 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f102 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somBTxt = (x: number, y: number, s: string, size = 13, color = c102.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somBLine = (x1: number, y1: number, x2: number, y2: number, color = c102.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somBCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somBDot = (x: number, y: number, color = c102.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somBArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c102.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const somBArrow = (x1: number, y1: number, x2: number, y2: number, color = c102.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const somBDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c102.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? somBTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : somBTxt(mx, my - off, label, 11.5, color)
  return somBLine(x1, y1, x2, y2, color, 1.2) + somBDot(x1, y1, color, 2.2) + somBDot(x2, y2, color, 2.2) + lbl
}
const somBBadge = (x: number, y: number, label: string, fill = c102.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    somBTxt(x, y + 4.5, label, 11, c102.white, 'middle', '700')
}
const somBHatch = (x: number, y: number, w: number, color = c102.mid): string => {
  const out: string[] = [somBLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(somBLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const somBPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c102.white}" stroke="${c102.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c102.ink}"/>`
const somBNum = (x: number, y: number, n: string, ring = c102.green): string =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c102.white}" stroke="${ring}" stroke-width="3"/>` +
  somBTxt(x, y + 4.5, n, 13, c102.ink, 'middle', '700')

/* F1 — the handoff rod's normal-stress readout (W1: 40 kN on 200 mm²). */
function somBF1(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'the handoff rod reads normal stress', 13, c102.ink, 'middle', '700'))
  // the rod, exploded at the imagined cut
  b.push(somBRect(96, 118, 120, 34, c102.panel, c102.ink, 2.5))
  b.push(somBRect(264, 118, 120, 34, c102.panel, c102.ink, 2.5))
  // the cut face forces: tension pulls AWAY from each cut face
  b.push(somBArrow(220, 127, 246, 127, c102.teal, 2.2))
  b.push(somBArrow(260, 143, 234, 143, c102.teal, 2.2))
  b.push(somBTxt(240, 94, 'the cut reveals the internal force', 11, c102.mid))
  b.push(somBTxt(240, 112, 'N = 40 kN', 11.5, c102.teal, 'middle', '700'))
  // the end pulls
  b.push(somBArrow(96, 135, 52, 135, c102.amber, 2.4))
  b.push(somBTxt(70, 120, '40 kN', 11.5, c102.amber, 'middle', '700'))
  b.push(somBArrow(384, 135, 428, 135, c102.amber, 2.4))
  b.push(somBTxt(404, 120, '40 kN', 11.5, c102.amber, 'middle', '700'))
  // length dim + the cross-section zoom
  b.push(somBDim(96, 182, 384, 182, 'L = 2 m', c102.mid, 14))
  b.push(somBRect(448, 88, 80, 80, c102.panel, c102.ink, 1.6, 4))
  b.push(somBTxt(488, 132, 'A', 16, c102.ink, 'middle', '700'))
  b.push(somBTxt(488, 190, 'A = 200 mm²', 11.5, c102.ink, 'middle', '700'))
  b.push(somBTxt(488, 208, 'σ = 200 MPa', 11.5, c102.teal, 'middle', '700'))
  // the readouts
  b.push(somBBadge(280, 236, 'σ = N ÷ A = 200 MPa, tension', c102.teal))
  b.push(somBTxt(280, 266, 'an average — exact because the rod is slender and homogeneous', 11.5, c102.mid))
  b.push(somBTxt(280, 290, 'σ = 40000 N ÷ 200 mm² = 200 N/mm² = 200 MPa', 12, c102.tealInk, 'middle', '700'))
  return somBSvg(560, 300, 'The witness rod pulled by forty kilonewtons at both ends, exploded at the imagined cut to reveal the internal force, with the cross-section of two hundred square millimetres and the average normal stress readout of two hundred megapascals in tension', b.join(''))
}

/* F2 — the lap joint single shear vs the butt splice double shear (W4). */
function somBF2(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'one bolt, two plane censuses', 13, c102.ink, 'middle', '700'))
  b.push(somBLine(280, 40, 280, 300, c102.sep, 1.4, '5 4'))
  // left panel: the lap joint in SINGLE shear
  b.push(somBTxt(130, 48, 'single shear — the lap joint', 12.5, c102.ink, 'middle', '700'))
  b.push(somBRect(40, 70, 160, 36, c102.panel, c102.ink, 2))
  b.push(somBRect(60, 106, 160, 36, c102.panel, c102.ink, 2))
  b.push(somBLine(66, 106, 194, 106, c102.amber, 1.6, '6 4'))
  b.push(somBRect(114, 54, 32, 8, c102.ink, '', 0, 2))
  b.push(somBRect(118, 62, 24, 84, c102.white, c102.ink, 2))
  b.push(somBArrow(40, 88, 14, 88, c102.amber, 2.4))
  b.push(somBTxt(30, 72, 'P', 11.5, c102.amber, 'middle', '700'))
  b.push(somBArrow(220, 124, 246, 124, c102.amber, 2.4))
  b.push(somBTxt(236, 112, 'P', 11.5, c102.amber, 'middle', '700'))
  b.push(somBTxt(130, 158, 'the single shear plane', 11, c102.amber, 'middle', '700'))
  b.push(somBBadge(130, 200, 'τ = V/A = 221.0485 MPa', c102.amber))
  b.push(somBTxt(130, 232, 'one plane carries all of P', 11.5, c102.mid))
  b.push(somBTxt(130, 256, 'A = π d²/4 = 113.0973 mm²', 11.5, c102.tealInk, 'middle', '700'))
  // right panel: the butt splice in DOUBLE shear
  b.push(somBTxt(390, 48, 'double shear — the butt splice', 12.5, c102.ink, 'middle', '700'))
  b.push(somBRect(296, 80, 52, 52, c102.panel, c102.ink, 2))
  b.push(somBRect(348, 86, 84, 40, c102.panel, c102.ink, 2))
  b.push(somBRect(432, 80, 52, 52, c102.panel, c102.ink, 2))
  b.push(somBLine(352, 86, 428, 86, c102.amber, 1.6, '6 4'))
  b.push(somBLine(352, 126, 428, 126, c102.amber, 1.6, '6 4'))
  b.push(somBRect(374, 64, 32, 8, c102.ink, '', 0, 2))
  b.push(somBRect(378, 72, 24, 68, c102.white, c102.ink, 2))
  b.push(somBArrow(296, 106, 266, 106, c102.amber, 2.4))
  b.push(somBTxt(284, 92, 'P/2', 11, c102.amber, 'middle', '700'))
  b.push(somBArrow(484, 106, 514, 106, c102.amber, 2.4))
  b.push(somBTxt(500, 92, 'P/2', 11, c102.amber, 'middle', '700'))
  b.push(somBTxt(316, 62, 'plane 1', 10.5, c102.amber, 'end'))
  b.push(somBTxt(316, 146, 'plane 2', 10.5, c102.amber, 'end'))
  b.push(somBTxt(390, 164, 'the center plate carries P', 11, c102.ink, 'middle', '700'))
  b.push(somBBadge(390, 200, 'τ = P/(2A) = 110.5243 MPa', c102.teal))
  b.push(somBTxt(390, 232, 'two planes share the flow — half each', 11.5, c102.mid))
  b.push(somBTxt(390, 256, 'same pin: A = 113.0973 mm²', 11.5, c102.tealInk, 'middle', '700'))
  b.push(somBTxt(280, 322, 'same force, same pin: the plane census halves the stress', 12, c102.tealInk, 'middle', '700'))
  return somBSvg(560, 340, 'Two joint panels: the lap joint where one shear plane carries the whole force giving 221.0485 megapascals, and the butt splice where two shear planes share the force giving exactly half, 110.5243 megapascals', b.join(''))
}

/* F3 — the bearing contact and the projected d × t rectangle (W4). */
function somBF3(): string {
  const b: string[] = []
  b.push(somBTxt(250, 20, 'bearing stress: the shank against the hole', 13, c102.ink, 'middle', '700'))
  // the plate in side view, section-hatched around the hole
  b.push(somBRect(200, 55, 100, 200, c102.panel, c102.ink, 2.2))
  b.push(somBHatch(204, 88, 92, c102.sep))
  b.push(somBHatch(204, 225, 92, c102.sep))
  b.push(somBCirc(250, 150, 30, c102.white, c102.ink, 2))
  // the shank pressing through, the loaded lower half of the hole
  b.push(somBRect(234, 46, 32, 212, c102.white, c102.teal, 2.4))
  b.push(somBArc(250, 150, 30, Math.PI, 0, c102.amber, 4))
  b.push(somBArrow(250, 26, 250, 44, c102.amber, 2.6))
  b.push(somBTxt(286, 34, 'F = 25 kN', 11.5, c102.amber, 'start', '700'))
  b.push(somBArrow(178, 150, 216, 150, c102.amber, 1.8))
  b.push(somBTxt(174, 154, 'd = 12 mm', 11.5, c102.amber, 'end'))
  b.push(somBTxt(250, 274, 'the shank bears on the lower half of the hole', 11.5, c102.mid))
  // the projected contact rectangle, zoomed
  b.push(somBTxt(412, 110, 'the projected contact area', 11.5, c102.ink, 'middle', '700'))
  b.push(somBLine(286, 180, 366, 176, c102.sep, 1.2, '4 3'))
  b.push(somBRect(370, 148, 85, 52, c102.panel, c102.amber, 2, 4))
  b.push(somBDim(370, 138, 455, 138, 'd = 12 mm', c102.amber, 12))
  b.push(somBDim(468, 148, 468, 200, 't = 10 mm', c102.amber, 12))
  b.push(somBTxt(412, 226, 'd × t = 120 mm²', 11.5, c102.tealInk, 'middle', '700'))
  b.push(somBBadge(250, 300, 'σ_b = F ÷ (d × t) = 208.3333 MPa', c102.amber))
  return somBSvg(540, 320, 'A bolt shank pressing through a plate hole with the bearing contact on the lower half of the hole, and the projected contact rectangle of twelve by ten millimetres giving 208.3333 megapascals', b.join(''))
}

/* F4 — the net versus gross section on the holed plate (W4: 280 vs 400). */
function somBF4(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'the holed plate: net versus gross', 13, c102.ink, 'middle', '700'))
  // the plate in top view, one hole, the net section plane dashed
  b.push(somBRect(60, 110, 300, 80, c102.panel, c102.ink, 2.2))
  b.push(somBCirc(150, 150, 24, c102.white, c102.ink, 2))
  b.push(somBLine(150, 100, 150, 204, c102.mid, 1.4, '5 4'))
  b.push(somBArrow(16, 150, 56, 150, c102.amber, 2.4))
  b.push(somBTxt(30, 136, 'P = 25 kN', 11, c102.amber, 'middle', '700'))
  // gross width on top, the two net runs + the hole below
  b.push(somBDim(60, 96, 360, 96, 'gross width w = 40 mm', c102.mid, 14))
  b.push(somBDim(60, 222, 126, 222, 'net 28', c102.mid, 14))
  b.push(somBDim(174, 222, 360, 222, 'net 28', c102.mid, 14))
  b.push(somBDim(126, 238, 174, 238, 'd = 12', c102.amber, 12))
  // the two honest reads
  b.push(somBBadge(452, 110, 'gross: 400 mm² → 62.5 MPa', c102.green))
  b.push(somBBadge(452, 146, 'net: 280 mm² → 89.2857 MPa', c102.amber))
  b.push(somBTxt(452, 196, 'the hole concentrates the flow', 11.5, c102.mid))
  b.push(somBTxt(210, 272, 'σ_net = 89.2857 vs σ_gross = 62.5 MPa — 1.43× from one hole', 12, c102.tealInk, 'middle', '700'))
  b.push(somBTxt(280, 300, 'the same 25 kN squeezed into 280 mm² instead of 400 mm²', 11.5, c102.mid))
  return somBSvg(560, 320, 'A flat plate in top view carrying twenty-five kilonewtons past one twelve millimetre hole: the gross width forty millimetres reads 62.5 megapascals while the net section of two hundred eighty square millimetres reads 89.2857 megapascals', b.join(''))
}

/* F5 — the design ladder and the factor of safety (W5). */
function somBF5(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'the design ladder and the factor of safety', 13, c102.ink, 'middle', '700'))
  b.push(somBArrow(26, 50, 26, 262, c102.mid, 2))
  const rows: { y: number; text: string; badge: string; rail: string; fill: string; ink: string }[] = [
    { y: 58, text: 'required area: A_req = F ÷ σ_allow', badge: '500 mm²', rail: c102.amber, fill: c102.panel, ink: c102.ink },
    { y: 106, text: 'required diameter: d_req = √(4 A_req ÷ π)', badge: '25.2313 mm', rail: c102.amber, fill: c102.panel, ink: c102.ink },
    { y: 154, text: 'the catalogue step-up: next standard size', badge: 'd = 26 mm', rail: c102.amber, fill: c102.amber, ink: c102.white },
    { y: 202, text: 'actual area: A = π · 26² ÷ 4', badge: '530.9292 mm²', rail: c102.teal, fill: c102.panel, ink: c102.ink },
    { y: 250, text: 'actual stress: σ_act = F ÷ A', badge: '150.6792 MPa', rail: c102.teal, fill: c102.panel, ink: c102.ink },
  ]
  for (const r of rows) {
    b.push(somBRect(40, r.y - 16, 330, 32, r.fill, '', 0, 6))
    b.push(somBRect(40, r.y - 16, 6, 32, r.rail, '', 0, 6))
    b.push(somBTxt(56, r.y + 4, r.text, 11.5, r.ink, 'start', r.fill === c102.amber ? '700' : '600'))
    b.push(somBBadge(460, r.y, r.badge, r.rail))
  }
  b.push(somBTxt(280, 296, 'σ_act = 150.6792 ≤ 160 MPa — margin 5.8255% under the allowance', 12, c102.teal, 'middle', '700'))
  b.push(somBTxt(280, 316, 'FOS = σ_y ÷ σ_act = 320 ÷ 150.6792 = 2.1237 ≥ the required 2', 11.5, c102.tealInk, 'middle', '700'))
  return somBSvg(560, 330, 'A five rung design ladder from the required area of five hundred square millimetres through the required diameter 25.2313 millimetres, the catalogue step to twenty-six millimetres, the actual area 530.9292 and the actual stress 150.6792 megapascals with the factor of safety 2.1237', b.join(''))
}

/* F6 — the whole connection census: every stress annotated on one joint. */
function somBF6(): string {
  const b: string[] = []
  b.push(somBTxt(280, 24, 'one joint, every stress read', 13, c102.ink, 'middle', '700'))
  b.push(somBTxt(280, 64, 'the honest ranking: τ > bearing > net > gross', 11.5, c102.tealInk, 'middle', '700'))
  // the lap joint in side view
  b.push(somBRect(100, 96, 200, 36, c102.panel, c102.ink, 2))
  b.push(somBRect(120, 132, 200, 36, c102.panel, c102.ink, 2))
  b.push(somBCirc(200, 114, 12, c102.white, c102.ink, 1.6))
  b.push(somBCirc(200, 150, 12, c102.white, c102.ink, 1.6))
  b.push(somBLine(124, 132, 296, 132, c102.amber, 1.6, '6 4'))
  b.push(somBRect(190, 80, 20, 108, c102.white, c102.teal, 2.2))
  b.push(somBRect(182, 72, 36, 8, c102.ink, '', 0, 2))
  // the keyed dots: amber shear plane, green bearing, teal net section
  b.push(somBDot(160, 132, c102.amber, 3.5))
  b.push(somBDot(190, 152, c102.green, 3.5))
  b.push(somBDot(188, 114, c102.teal, 3.5))
  b.push(somBDot(212, 114, c102.teal, 3.5))
  b.push(somBArrow(100, 114, 66, 114, c102.amber, 2.4))
  b.push(somBTxt(70, 100, 'P = 25 kN', 11, c102.amber, 'middle', '700'))
  b.push(somBArrow(320, 150, 354, 150, c102.amber, 2.4))
  b.push(somBTxt(338, 166, 'P', 11, c102.amber, 'middle', '700'))
  // the census legend
  b.push(somBBadge(280, 210, 'shear on the shank plane: τ = 221.0485 MPa', c102.amber))
  b.push(somBBadge(280, 244, 'bearing on the d × t rectangle: σ_b = 208.3333 MPa', c102.green))
  b.push(somBBadge(280, 278, 'net on the holed section: σ_net = 89.2857 MPa', c102.teal))
  b.push(somBBadge(280, 308, 'gross on the full plate: σ = 62.5 MPa', c102.ink))
  return somBSvg(560, 340, 'A lap joint with one bolt carrying twenty-five kilonewtons and every stress read at once: shear 221.0485 on the shank plane, bearing 208.3333 on the projected rectangle, net 89.2857 on the holed section and gross 62.5 on the full plate', b.join(''))
}

/* S1 — the lap-joint stress readout at the asked numbers (exercise figure). */
function somBS1(): string {
  const b: string[] = []
  b.push(somBTxt(270, 24, 'the lap-joint readout at the asked numbers', 13, c102.ink, 'middle', '700'))
  // the plate in top view with the bolt pinned at the hole
  b.push(somBRect(70, 80, 180, 80, c102.panel, c102.ink, 2.2))
  b.push(somBCirc(140, 120, 14, c102.white, c102.ink, 2))
  b.push(somBPin(140, 120))
  b.push(somBLine(140, 68, 140, 172, c102.mid, 1.4, '5 4'))
  b.push(somBArrow(14, 120, 64, 120, c102.amber, 2.4))
  b.push(somBTxt(39, 106, 'P = 25 kN', 11, c102.amber, 'middle', '700'))
  b.push(somBDim(70, 190, 126, 190, 'net 28', c102.mid, 12))
  b.push(somBDim(154, 190, 250, 190, 'net 28', c102.mid, 12))
  b.push(somBDim(126, 216, 154, 216, 'd = 12', c102.amber, 10))
  // the readout rows
  const rows: { y: number; label: string; value: string; color: string }[] = [
    { y: 70, label: 'bolt area π d²/4', value: '113.0973 mm²', color: c102.tealInk },
    { y: 104, label: 'shear on one plane', value: 'τ = 221.0485 MPa', color: c102.amber },
    { y: 138, label: 'bearing on d × t', value: 'σ_b = 208.3333 MPa', color: c102.green },
    { y: 172, label: 'net (w − d) t', value: 'σ_net = 89.2857 MPa', color: c102.teal },
    { y: 206, label: 'gross w × t', value: '62.5 MPa', color: c102.mid },
  ]
  for (const r of rows) {
    b.push(somBTxt(290, r.y, r.label, 11.5, c102.ink, 'start'))
    b.push(somBTxt(528, r.y, r.value, 11.5, r.color, 'end', '700'))
  }
  for (const y of [82, 116, 150, 184]) b.push(somBLine(280, y, 536, y, c102.sep, 1.2))
  b.push(somBTxt(270, 290, 'one load, four reads — the honest ranking τ > σ_b > σ_net > σ_gross', 12, c102.tealInk, 'middle', '700'))
  return somBSvg(540, 320, 'The lap joint of the exercise read out: bolt area 113.0973 square millimetres, shear 221.0485, bearing 208.3333, net 89.2857 and gross 62.5 megapascals, ranked honestly from shank to full plate', b.join(''))
}

/* S2 — the tie-rod design ladder as a serpentine flow (exercise figure). */
function somBS2(): string {
  const b: string[] = []
  b.push(somBTxt(270, 24, 'the tie-rod design ladder', 13, c102.ink, 'middle', '700'))
  const box = (x: number, y: number, w: number, l1: string, l2: string, fill: string, ink: string): void => {
    b.push(somBRect(x, y, w, 54, fill, fill === c102.teal ? '' : c102.ink, 2, 6))
    b.push(somBTxt(x + w / 2, y + 22, l1, 11, ink))
    b.push(somBTxt(x + w / 2, y + 40, l2, 11.5, ink, 'middle', '700'))
  }
  b.push(somBNum(115, 50, '1'))
  box(40, 66, 150, 'required area', 'A_req = 500 mm²', c102.panel, c102.tealInk)
  b.push(somBArrow(190, 93, 204, 93, c102.mid, 2))
  b.push(somBNum(279, 50, '2'))
  box(204, 66, 150, 'required diameter', 'd_req = 25.2313 mm', c102.panel, c102.tealInk)
  b.push(somBArrow(354, 93, 368, 93, c102.mid, 2))
  b.push(somBNum(442, 50, '3'))
  box(368, 66, 148, 'catalogue step-up', 'take d = 26 mm', c102.teal, c102.white)
  b.push(somBArrow(442, 120, 442, 146, c102.mid, 2))
  b.push(somBNum(350, 132, '4'))
  box(368, 146, 148, 'actual area', 'A = 530.9292 mm²', c102.panel, c102.tealInk)
  b.push(somBArrow(368, 173, 354, 173, c102.mid, 2))
  b.push(somBNum(146, 132, '5'))
  box(160, 146, 194, 'actual stress', '150.6792 MPa ≤ 160', c102.panel, c102.tealInk)
  b.push(somBTxt(257, 222, 'margin 5.8255% under the allowance', 11, c102.mid))
  b.push(somBTxt(270, 250, 'FOS = 320 ÷ 150.6792 = 2.1237 — the rod is twice-safe at yield', 11.5, c102.teal, 'middle', '700'))
  b.push(somBTxt(270, 300, 'analysis prices what exists; design dimensions what does not', 11.5, c102.mid))
  return somBSvg(540, 330, 'A five step serpentine ladder for the tie rod: required area 500 square millimetres, required diameter 25.2313 millimetres, catalogue diameter twenty-six, actual area 530.9292 and actual stress 150.6792 megapascals with margin 5.8255 percent and factor of safety 2.1237', b.join(''))
}

/* ================================================================== */
/* lesson 1.2 — som102 'Normal, Shear and Bearing Stress'              */
/* ================================================================== */
export const lessonSom102: Lesson = {
  id: 'som-normal-shear-bearing-stress',
  number: '1.2',
  title: 'Normal, Shear and Bearing Stress',
  concepts: ['normal stress', 'shearing stress', 'bearing stress', 'single and double shear', 'net section', 'factor of safety'],
  objectives: [
    'Compute the average normal stress σ = N/A on a plane section cut perpendicular to a member’s axis, and say honestly when that average is the exact stress: lesson 1.1’s witness rod carrying 40 kN over 200 mm² re-reads here as 200 MPa tension — re-derived, not quoted.',
    'Price a bolt in shear both ways: τ = V/A on one plane (221.0485 MPa when 25 kN rides a 12 mm shank of area 113.0973 mm²) and exactly half that (110.5243 MPa) when the butt splice shares the flow across two planes — the plane census, not the bolt count, decides.',
    'Read bearing stress on the projected contact rectangle d × t rather than the curved shank surface: 25000 N over 120 mm² gives 208.3333 MPa, and you can defend why the projection is the honest average of the contact flow.',
    'Compare the net and gross sections through a hole — (40 − 12) × 10 = 280 mm² against 400 mm², so 89.2857 MPa against 62.5 MPa — and rank a whole connection honestly: shear first, then bearing, then net, then gross.',
    'Run the design ladder from load to catalogue diameter: A_req = F/σ_allow = 500 mm², d_req = 25.2313 mm, step up to the catalogue’s d = 26 mm, then audit the landed stress 150.6792 MPa against the 160 MPa allowance — margin 5.8255% under.',
    'Define the factor of safety in both directions, σ_allow = σ_y/FOS and FOS = σ_y/σ_act, and verify the tie-rod twice: required 2 at yield 320 MPa with the 160 MPa allowance, actual 2.1237 on the as-built rod.',
  ],
  prerequisites: ['som-sectioning-internal-forces'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    /* ==================== opening ==================== */
    { kind: 'heading', text: 'Three ratios, one idea' },
    { kind: 'para', text: 'Lesson 1.1 taught the move that makes stress discussable: cut the body, keep one piece in equilibrium, and the internal force on the cut face steps into the open. But a force alone is not yet a design quantity. A 40 kN pull is routine business for a thick steel tie and ruinous for a thin wire — the force needs a reference scale, and the body itself supplies one: the area of the cut. Divide the internal force by the area that carries it and the result is the stress, the intensity of the force flow, measured in newtons per square millimetre. That intensity, not the raw force, is what materials respond to and what handbooks bound.' },
    { kind: 'para', text: 'This lesson watches one and the same cut under three costumes, and each costume gets its own ratio because the force and the area both change character. When the internal force acts perpendicular to the cut face it is called a normal force and its intensity is the normal stress. When the force acts parallel to the face — the flow sliding along the cut like a deck of cards shearing — it is a shearing force and its intensity is the shearing stress. And when the force is transmitted by press-fit contact between two bodies, as a bolt shank pressing against the inside of a hole, the intensity on the contact surface is the bearing stress. Three ratios, one habit: name the surface the force rides on, then divide.' },
    { kind: 'figure', caption: 'Figure 1 — lesson 1.1’s handoff rod, cut and exploded: the 40 kN flow divides by the 200 mm² section to give the average normal stress 200 MPa. Tension pulls away from each cut face; the average is exact here because the rod is slender and homogeneous.', svg: somBF1() },
    { kind: 'para', text: 'A convention rides along from lesson 1.1 and now earns its keep. Normal stress carries a sign: tension (the material pulled, the force pointing away from the cut face) is positive; compression (the material pushed, the force pointing into the face) is negative. Shearing stress carries no such global sign in this chapter — what matters first is its magnitude and the plane it rides. The three sections that follow define each stress formally, derive its ratio, and then read one honest witness apiece, because the fastest way to own a definition is to compute it on a body you already trust.' },

    /* ==================== section 1: normal stress ==================== */
    { kind: 'heading', text: 'Normal stress on a plane section' },
    { kind: 'callout', tone: 'definition', title: 'Normal stress', text: 'A bar is said to carry uniform normal stress σ on a plane section if the resultant N of the internal forces on that section acts perpendicular to it and the intensity is constant across it. Thus σ = N/A, with N the normal force on the cut and A its area; σ is positive in tension and negative in compression.' },
    { kind: 'para', text: 'The definition says uniform, and the honesty of that word is the section’s real lesson. What the method of sections actually delivers is a resultant force N, distributed over the cut face by some pattern the cut alone cannot reveal. What the ratio σ = N/A delivers is the average of that pattern. The two coincide only when the distribution is flat — and that is exactly the situation of the slender homogeneous rod: Saint-Venant’s principle says that far enough from the points where the load is applied, the stress flow evens out across the section, and for a long thin bar “far enough” is a short distance. The average is then not an approximation to tolerate but the exact answer, and it is exact for a structural reason, not a lucky one.' },
    {
      kind: 'derivation',
      title: 'From the cut to the average stress',
      statement: 'Claim: the ratio σ = N/A is the average over the cut face of the local stress intensity, and it is the exact stress wherever that intensity is uniform.',
      steps: [
        { label: 'The local view', explanation: 'Cut the bar and pick an area element ΔA of the cut face. The material on one side pushes or pulls the element with a small resultant ΔF, which may be decomposed into a part perpendicular to the face and a part parallel to it.' },
        { label: 'The intensity', explanation: 'The normal intensity on the element is the quotient ΔF (perpendicular) divided by ΔA — force per area, the only intensity a force can wear on a surface.' },
        { label: 'The average', explanation: 'Summing the perpendicular parts over the whole face recovers the resultant N, so dividing N by the total area A produces the area-averaged intensity: the mean of the local pattern, weighted by area.' },
        { label: 'When average equals actual', explanation: 'If the local intensity is the same on every element — the uniform distribution — the mean of a constant is the constant, and the average IS the stress pointwise.' },
        { label: 'The structural guarantee', explanation: 'Uniformity is not assumed but engineered by nature in the slender homogeneous member away from load-application points: the flow lines straighten, the distribution flattens, and σ = N/A reads the true stress.' },
      ],
      result: 'Hence $\\sigma_{\\text{avg}} = \\dfrac{N}{A}$ — exact on the slender homogeneous rod, an honest area-average everywhere else.',
    },
    { kind: 'para', text: 'The unit bridge deserves one deliberate line, because every number in this book walks across it. One pascal is one newton per square metre — a feeble unit for steel, which carries of order a hundred million of them. Engineering therefore rides the megapascal, and the bridge is exact: $1\\ \\text{MPa} = 1\\ \\text{N/mm}^2$. A stress computed as newtons over square millimetres is already in megapascals, no conversion, no factor of a thousand misplaced. The modulus of lesson 1.1’s rod, 200 GPa, walks the same bridge: 200000 MPa.' },
    { kind: 'example', title: 'Illustration 1 — the handoff rod reads its normal stress', steps: [
      'The witness from lesson 1.1: a slender homogeneous rod of cross-section A = 200 mm² and length 2 m, pulled at both ends by F = 40 kN, modulus E = 200 GPa.',
      'Cut the rod anywhere between the end fittings and keep the left piece: equilibrium of a piece carrying one end pull gives the internal normal force N = 40 kN, tension, pointing away from the cut face.',
      'Take the ratio: $\\sigma = N/A = 40000/200 = 200\\ \\text{N/mm}^2 = 200\\ \\text{MPa}$ — positive by the tension convention.',
      'Check the elasticity chain of lesson 1.1 against it: $\\varepsilon = \\sigma/E = 200/200000 = 0.001$, and the stretch $\\delta = \\varepsilon L = 0.001 \\times 2000 = 2.000\\ \\text{mm}$ — the same digits, now earned as consequences of a stress rather than quoted as a doorstep.',
      'Sanity-read the result: 200 MPa is comfortably ordinary for structural steel, whose yield sits several times higher — the rod carries its load with room to spare, which is what a real design would then make precise.',
    ], answer: 'σ = 200 MPa tension; ε = 0.001 and δ = 2.000 mm follow.' },
    { kind: 'callout', tone: 'insight', title: 'The average-stress honesty', text: 'σ = N/A is an average — it prices the whole cut face with one number and so hides whatever hills and valleys the local distribution holds. On the slender homogeneous rod the hills are absent far from the grips and the average is exact. On a short stubby block, or right at a grip, a hole, or a sudden change of section, the local stress can rise well above the average, and that peak is a different (later-chapter) story. Say “average” when you mean average; claim “the stress” only where uniformity is earned.' },

    /* ==================== section 2: shearing stress ==================== */
    { kind: 'heading', text: 'Shearing stress and the plane census' },
    { kind: 'para', text: 'Slide two blocks past each other and the contact between them carries a force parallel to the surface, not perpendicular to it. Inside a member the same thing happens wherever the internal resultant lies IN the cut plane instead of perpendicular to it: a bolt connecting two overlapping plates is the canonical case, because the plates pull it in opposite directions along the interface between them. The intensity of that parallel force flow is the shearing stress, and its formula wears the same divide-by-area shape as the normal stress — but the plane it divides by is chosen with care, and choosing it wrong is the classic error of the whole chapter.' },
    { kind: 'callout', tone: 'definition', title: 'Shearing stress', text: 'A member is said to carry average shearing stress τ on a plane section if the resultant V of the internal forces on that section acts parallel to it. Thus τ = V/A, with V the shear force on the plane and A its area. The plane itself is part of the answer: the same bolt may be cut on one plane or on two, and the census of planes sets the number.' },
    {
      kind: 'derivation',
      title: 'Why double shear halves the stress',
      statement: 'Claim: the same bolt carrying the same force P reads τ = P/A when cut on one shear plane and τ = P/2A when the connection presents two shear planes — exactly half.',
      steps: [
        { label: 'Single shear', explanation: 'In the lap joint the two plates overlap and pull the shank in opposite directions along one interface. Cut the shank on that interface: equilibrium of either plate gives V = P on the single plane, so the average is P over the shank area.' },
        { label: 'Double shear', explanation: 'In the butt splice a center plate is sandwiched between two outer plates. Cut the shank on BOTH interfaces and keep the center piece: the center plate pulls with P on one side, so the two cut faces must together supply P — and by symmetry each carries P/2.' },
        { label: 'The ratio', explanation: 'Each plane now divides P/2 by the same shank area A, giving P over twice A. The denominator doubled, so the stress halved — arithmetic, once the equilibrium is honest about how many planes share the flow.' },
        { label: 'The census rule', explanation: 'Count shear PLANES, not bolts: the stress is the force on one plane divided by that plane’s area, and every connection must state its plane count before any number is quoted.' },
      ],
      result: 'Hence $\\tau_{\\text{single}} = \\dfrac{P}{A}$ and $\\tau_{\\text{double}} = \\dfrac{P}{2A} = \\tfrac{1}{2}\\,\\tau_{\\text{single}}$ — the plane census halves the read.',
    },
    { kind: 'para', text: 'The witness joint of this lesson is a lap joint carrying P = 25 kN through one bolt of shank diameter d = 12 mm connecting plates 10 mm thick and 40 mm wide. Nothing about it is exotic — which is precisely why every one of its numbers is worth owning. The shank’s cross-section is circular, so its area is π d²/4: with d = 12 that is π × 144/4 = 113.0973 mm². Cutting the shank on the single interface between the plates and balancing either plate gives V = P = 25 kN on that one plane, so the average shearing stress is 25000/113.0973 = 221.0485 MPa. Read that number twice: it is larger than the 200 MPa the much-slower lesson-1.1 rod carried in tension, because a 12 mm circle hides far less steel than a 200 mm² rod section.' },
    { kind: 'example', title: 'Illustration 2 — one bolt, two shear censuses', steps: [
      'The lap joint of the witness: P = 25 kN, one bolt d = 12 mm, plate thickness t = 10 mm, width w = 40 mm. Shank area $A = \\pi d^2/4 = \\pi \\times 144/4 = 113.0973\\ \\text{mm}^2$.',
      'Census (i), single shear: the lap overlap presents ONE interface, the cut there carries V = 25 kN, so $\\tau = 25000/113.0973 = 221.0485\\ \\text{MPa}$.',
      'Census (ii), double shear: rebuild the same flow as a butt splice — a center plate gripped by two outer plates through the same 12 mm pin. Two interfaces now cut the shank, the center piece’s equilibrium gives 12.5 kN per plane, and $\\tau = 12500/113.0973 = 110.5243\\ \\text{MPa}$.',
      'Compare: 110.5243 is exactly half of 221.0485 — not approximately, but exactly, because the same force divides by the same area twice over.',
      'The design moral: if shear governs, the butt splice buys a factor of two with geometry alone, before any richer bolt is specified.',
    ], answer: 'single shear τ = 221.0485 MPa; double shear τ = 110.5243 MPa — exactly half.' },
    { kind: 'para', text: 'For example, the same 25 kN flow can be arranged three ways through the same 12 mm pin, and the plane census prices each:', },
    { kind: 'list', marker: 'roman', items: [
      '(i) the lap joint, one plane: V = 25 kN on A = 113.0973 mm², reading τ = 221.0485 MPa;',
      '(ii) the butt splice, two planes: 12.5 kN on each plane, reading τ = 110.5243 MPa — the halved read;',
      '(iii) the clevis, also two planes: the pin is gripped by two outer lugs around a center tongue, and the read is the same 110.5243 MPa — different hardware, identical census.',
    ] },
    { kind: 'figure', caption: 'Figure 2 — the lap joint’s single shear plane (left) against the butt splice’s two planes (right): the same 25 kN through the same 113.0973 mm² shank reads 221.0485 MPa once and 110.5243 MPa twice-halved. Count planes, not bolts.', svg: somBF2() },
    { kind: 'callout', tone: 'warn', title: 'Count planes, not bolts', text: 'The classic slip is quoting the single-shear stress for a double-shear connection, or halving a read that was never shared. Before any τ is computed, draw the cut: how many parallel planes must slide for the joint to fail? One plane inherits the whole force; two planes split it. A clevis and a butt splice are different machines that share one census — two planes, half the stress.' },

    /* ==================== section 3: bearing stress ==================== */
    { kind: 'heading', text: 'Bearing stress on projected contact' },
    { kind: 'para', text: 'A third costume appears wherever force passes between two bodies through contact rather than through a cut: the bolt shank presses against the lower half of the hole it fills, a column bears on its base plate, a wheel bears on its rail. The contact is a surface, curved on the shank and curved on the hole, and the pressure on it is anything but flat — it peaks where the parts first meet and eases around the flanks. The design quantity is the average intensity of that contact flow, named the bearing stress, and its area is chosen by one deliberate convention: the projected area.' },
    { kind: 'callout', tone: 'definition', title: 'Bearing stress', text: 'Two bodies are said to carry bearing stress σ_b on a contact surface if the force F between them is transmitted by pressure on that surface and the intensity is averaged over the surface’s PROJECTION on the plane perpendicular to F. Thus σ_b = F/A_p; for a shank of diameter d bearing in a plate of thickness t, A_p = d × t.' },
    {
      kind: 'derivation',
      title: 'The projected area d × t',
      statement: 'Claim: the honest area for averaging the bolt-on-hole contact flow is the projected rectangle of width equal to the shank diameter d and depth equal to the plate thickness t.',
      steps: [
        { label: 'The contact surface', explanation: 'The shank touches the hole over a half-cylindrical surface of diameter d and length t — a curved, narrow band whose local pressure varies around the arc.' },
        { label: 'The projection', explanation: 'Project that curved band onto the plane containing the plate’s thickness and perpendicular to the bearing force: every point of the band maps onto a rectangle of width d (the shank’s projected width) and depth t (the plate’s thickness).' },
        { label: 'Why the projection is honest', explanation: 'The resultant F must pass through the projected rectangle no matter how the pressure redistributes around the arc, so F divided by d × t is the area-average of the actual contact flow — an average that cannot be flattered by assuming where the pressure sits.' },
        { label: 'The contrast', explanation: 'Averaging over the curved surface itself would smear the same force over a longer area and report a smaller stress — a flattered number with no equilibrium meaning.' },
      ],
      result: 'Hence $\\sigma_b = \\dfrac{F}{d\\,t}$ — the projected rectangle, never the curved shank surface.',
    },
    { kind: 'para', text: 'Run the witness joint’s third read. The shank bears on the plate over the projected rectangle d × t = 12 × 10 = 120 mm², so the bearing stress is 25000/120 = 208.3333 MPa. Two observations earn their keep. First, this is smaller than the single-shear read 221.0485 MPa — the plate’s 120 mm² of projected steel out-votes the shank’s 113.0973 mm² circle — but not by much, and either could govern once real allowances are attached. Second, the number is an average with the same honesty the normal stress wore: the true pressure peaks where the shank first bites the hole and falls around the flanks, and the single figure 208.3333 MPa prices the whole contact flow with one number. Design uses that average because it is the quantity equilibrium guarantees; the peak is a stress-concentration story, told properly in a later chapter.' },
    { kind: 'figure', caption: 'Figure 3 — the bearing read: the 12 mm shank pressing the lower half of its hole, section-hatched around the contact, with the projected d × t rectangle (120 mm²) zoomed to the right. The bearing average 208.3333 MPa rides the projection, never the curved surface.', svg: somBF3() },
    { kind: 'callout', tone: 'warn', title: 'Never the curved surface', text: 'The tempting slip is dividing the bearing force by the curved half-cylinder of shank-on-hole contact, because that surface “looks like” what touches. The result is a smaller, flattered stress with no claim on equilibrium — the resultant force does not pass through that curved area’s average. Bearing area means the projection: diameter times thickness, d × t, always.' },

    /* ==================== section 4: net versus gross ==================== */
    { kind: 'heading', text: 'The hole concentrates the flow: net and gross' },
    { kind: 'para', text: 'The bolt is not the only member of the joint that works for a living. The plate itself carries the same 25 kN past the hole, and the hole removes steel from exactly the section the flow must cross. Two reads of the plate are now in play. The gross section prices the full plate as if the hole were not there: width times thickness. The net section prices the plate along the plane the hole actually weakens: the width MINUS the hole diameter, times the thickness. The tension flow, forced through the narrowed straits on either side of the hole, reads the net number — and the ratio between the two reads is the joint’s own measure of what one hole costs.' },
    {
      kind: 'derivation',
      title: 'Net section through the hole',
      statement: 'Claim: on the plane through the hole’s center, the plate’s carrying area is the net area (w − d) × t, and the tension stress there is P divided by that net area.',
      steps: [
        { label: 'The gross read', explanation: 'Away from the hole the plate’s section is the full rectangle of width w and thickness t, and the average tension stress is P over w × t — the stress the flow would wear if nothing narrowed.' },
        { label: 'The cut through the hole', explanation: 'Now cut on the vertical plane through the hole’s center. On that plane the hole contributes no material — the carrying width is w minus the hole diameter d, and the thickness is unchanged.' },
        { label: 'The net read', explanation: 'The same resultant P now divides by the smaller area (w − d) × t, so the net stress exceeds the gross by the ratio w/(w − d) — the hole’s own concentration factor on this plane.' },
        { label: 'The honest use', explanation: 'The net read, not the gross, is the plate’s capacity number on the holed plane: the flow has no choice but to pass the straits, and the straits set the price.' },
      ],
      result: 'Hence $\\sigma_{\\text{net}} = \\dfrac{P}{(w-d)\\,t} > \\dfrac{P}{w\\,t} = \\sigma_{\\text{gross}}$ — the hole concentrates the flow.',
    },
    { kind: 'para', text: 'The witness plate pays this bill in full view. Gross: w × t = 40 × 10 = 400 mm², reading 25000/400 = 62.5 MPa — a leisurely average with the hole ignored. Net: (w − d) × t = (40 − 12) × 10 = 280 mm², reading 25000/280 = 89.2857 MPa — one hole, and the plate’s working stress jumps by the factor 40/28 = 1.43. The four reads of the whole joint can now be ranked honestly, because they all price the same 25 kN: the shank’s shear 221.0485 MPa, the plate’s bearing 208.3333 MPa, the net section 89.2857 MPa, the gross 62.5 MPa. If a single allowable stress were applied to this joint, shear would govern first and bearing second — and a designer who had only priced the gross section would have flattered the joint by a factor of nearly three and a half.' },
    { kind: 'figure', caption: 'Figure 4 — the holed plate in top view: gross width 40 mm reading 62.5 MPa against the net 28 mm runs reading 89.2857 MPa. The dashed plane through the hole is where the flow narrows; the badges carry both reads.', svg: somBF4() },
    { kind: 'callout', tone: 'insight', title: 'The honest ranking of the joint', text: 'Four surfaces price the same 25 kN, and ranking them is the joint’s physical exam: τ = 221.0485 on the shank plane > σ_b = 208.3333 on the projected rectangle > σ_net = 89.2857 on the holed plane > σ_gross = 62.5 on the full plate. The ranking is the checklist for ANY pinned joint — read all four, then let the smallest allowable decide which one governs. Skipping a read is how joints fail in the surface nobody computed.' },
    { kind: 'table', caption: 'The witness joint’s four reads — all carrying the same P = 25 kN (bolt d = 12 mm, plate t = 10 mm, width w = 40 mm)', head: ['surface', 'area rule', 'area (mm²)', 'stress (MPa)'], rows: [
      ['shank, single shear', 'π d²/4', '113.0973', 'τ = 221.0485'],
      ['shank, double shear', 'two planes of π d²/4', '113.0973 each', 'τ = 110.5243'],
      ['bearing on the plate', 'd × t', '120', 'σ_b = 208.3333'],
      ['net section', '(w − d) × t', '280', 'σ_net = 89.2857'],
      ['gross section', 'w × t', '400', 'σ = 62.5'],
    ] },
    { kind: 'example', title: 'Illustration 3 — the method transfers: a lighter joint read four ways', steps: [
      'A lighter lap joint carries P = 18 kN through one d = 10 mm bolt in plates t = 8 mm thick, w = 30 mm wide; every rule is unchanged, so every read transfers.',
      'Shank area: $A = \\pi \\times 100/4 = 78.5398\\ \\text{mm}^2$; single shear gives $\\tau = 18000/78.5398 = 229.1831\\ \\text{MPa}$, double shear exactly half at 114.5916 MPa.',
      'Bearing: the projected rectangle is d × t = 10 × 8 = 80 mm², so $\\sigma_b = 18000/80 = 225.0\\ \\text{MPa}$ — here bearing nearly catches the shear.',
      'Net: (30 − 10) × 8 = 160 mm² reads 112.5 MPa; gross: 30 × 8 = 240 mm² reads 75.0 MPa.',
      'Rank: 229.1831 > 225.0 > 112.5 > 75.0 — the same order as the witness, but the margin between the top two has shrunk to a few megapascals, which is exactly the kind of fact that decides which member to upsize.',
    ], answer: 'τ = 229.1831 (double 114.5916), σ_b = 225.0, σ_net = 112.5, σ_gross = 75.0 MPa — shear governs, bearing close behind.' },

    /* ==================== section 5: analysis versus design ==================== */
    { kind: 'heading', text: 'Analysis versus design: the tie-rod ladder' },
    { kind: 'para', text: 'Everything so far has been analysis: a body was GIVEN, and the lesson priced its stresses. Design runs the same algebra backwards. The allowable stress is given — the material’s consent, handed over by the code or the factor of safety — and the AREA is the unknown: how much steel must the section carry so the working stress lands under the allowance? One division answers it. A second step converts the required area into a required diameter for a round tie, and a third, very human step acknowledges that rods come from catalogues, not from formulas: the required diameter is rounded UP to the next stocked size, and the as-built rod is then re-analysed to confirm what was bought. Analysis prices what exists; design dimensions what does not; the catalogue arbitrates between them.' },
    {
      kind: 'derivation',
      title: 'The design ladder',
      statement: 'Claim: a member carrying force F under allowable stress σ_allow needs area F/σ_allow, hence diameter √(4F/πσ_allow), and the as-built diameter must then be audited back down to a stress.',
      steps: [
        { label: 'The inequality', explanation: 'Design demands the actual stress not exceed the allowance: the working force divided by the (unknown) area must stay at or under σ_allow.' },
        { label: 'The required area', explanation: 'Solving the inequality for the area gives its smallest legal value: force divided by allowable stress — any smaller area would push the working stress past the consent line.' },
        { label: 'The required diameter', explanation: 'For a round tie the area is π d²/4, so equating it to the required area and solving for d gives the diameter the algebra demands — usually some inconvenient decimal.' },
        { label: 'The catalogue step', explanation: 'Real rods come in stocked diameters, so the design rounds UP to the next available size — never down, because rounding down shrinks the area below the required value.' },
        { label: 'The audit', explanation: 'The as-built diameter gives the as-built area, and the actual stress is force divided by that area; the margin measures how far under the allowance the catalogue step landed.' },
      ],
      result: 'Hence $A_{\\text{req}} = \\dfrac{F}{\\sigma_{\\text{allow}}}$, $d_{\\text{req}} = \\sqrt{\\dfrac{4\\,A_{\\text{req}}}{\\pi}}$, then round UP and audit: $\\sigma_{\\text{act}} = \\dfrac{F}{A_{\\text{act}}} \\le \\sigma_{\\text{allow}}$.',
    },
    { kind: 'example', title: 'Illustration 4 — design the tie-rod, then audit it', steps: [
      'The brief: a round steel tie-rod must carry F = 80 kN under an allowable stress of 160 MPa; choose its diameter.',
      'Required area: $A_{\\text{req}} = 80000/160 = 500\\ \\text{mm}^2$ — the smallest legal section.',
      'Required diameter: $d_{\\text{req}} = \\sqrt{4 \\times 500/\\pi} = 25.2313\\ \\text{mm}$ — the algebra’s decimal, no stocked rod’s number.',
      'Catalogue step: round UP to d = 26 mm, giving $A = \\pi \\times 676/4 = 530.9292\\ \\text{mm}^2$ — 30.9292 mm² more steel than the minimum, bought by one catalogue notch.',
      'Audit: $\\sigma_{\\text{act}} = 80000/530.9292 = 150.6792\\ \\text{MPa} \\le 160$; the margin is $(160 - 150.6792)/160 = 5.8255\\%$ under the allowance — the design closes with room to spare.',
    ], answer: 'd = 26 mm; A = 530.9292 mm²; σ_act = 150.6792 MPa; margin 5.8255%.' },
    { kind: 'figure', caption: 'Figure 5 — the design ladder and the factor of safety, rung by rung: 500 mm² required, 25.2313 mm demanded, 26 mm stocked, 530.9292 mm² as-built, 150.6792 MPa landed — margin 5.8255%, FOS 2.1237 against the required 2.', svg: somBF5() },
    { kind: 'heading', text: 'The factor of safety' },
    { kind: 'para', text: 'The allowance 160 MPa did not fall from the sky; it is the material’s yield strength discounted for ignorance and consequence. The factor of safety is the discount stated as a ratio, and it runs in two directions that the ladder uses back to back. Design direction: the allowable stress is the yield strength DIVIDED by the required factor of safety. Audit direction: the actual factor of safety is the yield strength divided by the actual working stress — how many times over the rod could carry its load before first yield. The two directions must agree, and watching them agree is the final gate of any design.' },
    {
      kind: 'derivation',
      title: 'Allowable stress and the factor of safety',
      statement: 'Claim: with yield strength σ_y and required factor of safety FOS, the allowable stress is σ_y/FOS; conversely the achieved factor of safety is σ_y/σ_act.',
      steps: [
        { label: 'The design direction', explanation: 'The code says: work no-closer to yield than one FOS of the way. Dividing the yield strength by the required factor converts that command into a working number, the allowable stress.' },
        { label: 'The audit direction', explanation: 'Once the real member exists and carries its real force, the achieved factor is the yield strength over the actual stress — the number of multiples of the working load the member could tolerate before first yield.' },
        { label: 'The closure', explanation: 'If the design ladder was honest, the achieved factor is at least the required one: the audit inequality σ_act ≤ σ_y/FOS is the ladder’s final rung restated in safety language.' },
        { label: 'The reading', explanation: 'A factor just above the required value means an efficient design; a factor far above means steel bought and never used — honest, but priced.' },
      ],
      result: 'Hence $\\sigma_{\\text{allow}} = \\dfrac{\\sigma_y}{\\text{FOS}}$ and $\\text{FOS}_{\\text{act}} = \\dfrac{\\sigma_y}{\\sigma_{\\text{act}}}$ — two directions, one ratio.',
    },
    { kind: 'para', text: 'Close the tie-rod in safety language. The steel yields at σ_y = 320 MPa and the brief allowed 160 MPa — so the required factor of safety was 320/160 = 2, exactly. The as-built rod works at 150.6792 MPa, so the actual factor is 320/150.6792 = 2.1237: the rod would need 2.1237 times its working load to first yield, a shade more than the demanded 2. The 5.8255% margin under the allowance and the 0.1237 surplus of factor are the same catalogue notch wearing two costumes — one arithmetic either way, and both gates green.' },
    { kind: 'para', text: 'And with the tie-rod audited, the lesson’s cast is complete: one rod read in normal stress, one bolt read in shear both ways, one contact read in bearing, one plate read net and gross, and one design landed under its allowance. The figure below gathers the joint’s whole census on one drawing — the four reads, ranked — because a designer’s habit of mind is exactly that gathering: every surface priced, every read honest, the governing stress named.' },
    { kind: 'figure', caption: 'Figure 6 — the whole connection census on one joint: shear 221.0485 on the shank plane, bearing 208.3333 on the projected rectangle, net 89.2857 on the holed section, gross 62.5 on the full plate — the honest ranking, drawn once.', svg: somBF6() },
    { kind: 'list', items: [
      'Normal stress prices a force perpendicular to its plane: σ = N/A, signed tension-positive, exact on the slender homogeneous member — the witness rod’s 200 MPa.',
      'Shearing stress prices a force parallel to its plane: τ = V/A, and the plane census — one plane or two — halves or doubles the read: 221.0485 against 110.5243 on the same pin.',
      'Bearing stress prices contact through the projection, never the curved surface: σ_b = F/(d × t), the witness plate’s 208.3333 MPa on 120 mm².',
      'The hole concentrates the flow: net (w − d) × t = 280 mm² reads 89.2857 MPa where gross 400 mm² reads 62.5 MPa.',
      'Design divides force by allowance and rounds UP at the catalogue: 500 mm² → 25.2313 mm → 26 mm, audited at 150.6792 MPa with margin 5.8255%.',
      'The factor of safety runs both directions: σ_allow = σ_y/FOS (required 2 here) and FOS_act = σ_y/σ_act (achieved 2.1237) — one ratio, two gates.',
    ] },
    { kind: 'terms', items: [
      { term: 'normal stress', def: 'the intensity of a resultant force acting perpendicular to a plane section: σ = N/A, positive in tension, negative in compression; an area-average that is exact where the distribution is uniform.' },
      { term: 'average stress', def: 'the resultant on a cut divided by the cut’s area — the mean of the local stress pattern; exact on slender homogeneous members away from load points, honest-but-averaged elsewhere.' },
      { term: 'shearing stress', def: 'the intensity of a resultant force acting parallel to a plane section: τ = V/A; set by the plane census, since one plane inherits the whole force and two planes split it.' },
      { term: 'single shear', def: 'a connection presenting ONE shear plane to the bolt (the lap joint): the plane carries the full force and reads τ = P/A.' },
      { term: 'double shear', def: 'a connection presenting TWO shear planes (the butt splice, the clevis): each plane carries half the force and reads τ = P/2A — exactly half the single-shear read.' },
      { term: 'bearing stress', def: 'the average intensity of contact pressure between two bodies, taken on the PROJECTION of the contact surface perpendicular to the force: for a shank in a hole, σ_b = F/(d × t).' },
      { term: 'projected area', def: 'the d × t rectangle onto which the curved shank-on-hole contact maps; the only area whose average carries the full resultant with no assumption about where the pressure sits.' },
      { term: 'net section', def: 'a plate’s carrying area on the plane through a hole: (w − d) × t; the flow through the narrowed straits is priced here, not on the gross section.' },
      { term: 'gross section', def: 'the full section ignoring the hole: w × t; a leisurely average useful as contrast, never as capacity on the holed plane.' },
      { term: 'allowable stress', def: 'the working ceiling handed to a design: the yield strength divided by the required factor of safety, σ_allow = σ_y/FOS.' },
      { term: 'factor of safety', def: 'the ratio of failure capacity to working stress: required as σ_y/σ_allow in design, achieved as σ_y/σ_act in audit; both directions must agree at the final gate.' },
    ] },
    { kind: 'formula', name: 'Average normal stress', latex: '\\sigma = N/A', note: 'N the normal force on the cut, A its area; tension positive; exact on the slender homogeneous rod — the witness 40000/200 = 200 MPa' },
    { kind: 'formula', name: 'Average shearing stress', latex: '\\tau = V/A', note: 'V the force parallel to the plane; lap joint one plane P/A = 221.0485 MPa, butt splice two planes P/2A = 110.5243 MPa' },
    { kind: 'formula', name: 'Bearing stress', latex: '\\sigma_b = F/(d\\,t)', note: 'the PROJECTED rectangle, never the curved shank surface; witness 25000/120 = 208.3333 MPa' },
    { kind: 'formula', name: 'Net section stress', latex: '\\sigma_{\\text{net}} = P/((w-d)\\,t)', note: 'the hole removes its diameter from the width: (40 − 12) × 10 = 280 mm² reads 89.2857 against gross 62.5 MPa' },
    { kind: 'formula', name: 'The design ladder', latex: 'A_{\\text{req}} = F/\\sigma_{\\text{allow}},\\quad d_{\\text{req}} = \\sqrt{4A_{\\text{req}}/\\pi}', note: 'round UP to the catalogue size, then audit: 500 mm² → 25.2313 mm → 26 mm → 530.9292 mm² → 150.6792 MPa' },
    { kind: 'formula', name: 'Factor of safety', latex: '\\sigma_{\\text{allow}} = \\sigma_y/\\text{FOS},\\quad \\text{FOS}_{\\text{act}} = \\sigma_y/\\sigma_{\\text{act}}', note: 'two directions, one ratio; the tie-rod: required 2 (320/160), achieved 2.1237 (320/150.6792)' },
    { kind: 'callout', tone: 'exam', title: 'The GATE register', text: 'This lesson is the exam’s joint-species feeder: “find the shear, bearing and net-section stresses in the connection shown” is a recurring Section-2 question, and the traps are exactly this lesson’s cautions — forgetting the double-shear halving, dividing bearing by the curved surface, pricing the gross instead of the net. The design ladder appears as “determine the required diameter”, and the FOS inversion (allowable given, diameter asked) is the same ladder read backwards. Compute all reads, rank them, let the governing one speak.' },

    /* ==================== quiz ==================== */
    { kind: 'quiz', title: 'Check yourself — 1.2', items: [
      { q: 'The same pin carries the same force P through a lap joint (one shear plane) and then through a butt splice (two shear planes). How do the two average shearing stresses compare?',
        options: ['The double-shear read is exactly half the single-shear read, because each of the two planes carries P/2 over the same shank area',
          'The double-shear read is exactly double, because two planes mean twice the force',
          'The two reads are equal, because the pin and the force are unchanged',
          'The double-shear read is half only if the pin diameter also doubles',
          'The reads differ by a factor of √2, because the planes cut at an angle'],
        answer: 0,
        explain: 'Cutting the shank on both interfaces and keeping the center piece forces each plane to carry P/2, so τ = (P/2)/A — exactly half of P/A, no geometry change required. Choice B doubles what actually halves; C forgets the equilibrium of the center piece; D invents a condition the census never needs; E confuses this lesson with the oblique-plane lesson to come.' },
      { q: 'A bolt of shank diameter d presses through a plate of thickness t. The bearing stress on the plate is computed with which area?',
        options: ['the full cross-section of the plate, w × t',
          'the curved half-cylinder of shank touching the hole, π d t/2',
          'the shank’s circular cross-section, π d²/4',
          'the hole’s perimeter times the thickness, π d t',
          'the projected contact rectangle, d × t'],
        answer: 4,
        explain: 'The convention — and the equilibrium-honest choice — is the projection of the curved contact onto the plane perpendicular to the force: a rectangle of width d and depth t. Option A prices the wrong surface entirely; B is the flattered curved area this lesson explicitly forbids; C belongs to the shank’s shear read, not the plate’s bearing read; D prices an imaginary strip around the hole.' },
      { q: 'The witness plate (w = 40 mm wide, t = 10 mm thick, one d = 12 mm hole) carries 25 kN of tension. Its net-section read and its gross read are, respectively:',
        options: ['25000/400 = 62.5 MPa on the net and 25000/280 = 89.2857 MPa on the gross — the reads swapped',
          '25000/120 = 208.3333 MPa on both planes — the hole’s projected rectangle prices the section too',
          '25000/280 = 89.2857 MPa on the net and 25000/400 = 62.5 MPa on the gross — one hole, and the working stress jumps 1.43×',
          'both reads equal 62.5 MPa, since the same 25 kN crosses the plate everywhere',
          'both reads equal 89.2857 MPa, since the net rule prices every plane of the plate'],
        answer: 2,
        explain: 'Net area (40 − 12) × 10 = 280 mm² carries the flow through the straits and reads 25000/280 = 89.2857 MPa; the gross 400 mm² read, 62.5 MPa, ignores the hole. Option A swaps the two reads; B prices the bearing rectangle d × t where a section question wants (w − d) × t; D denies that the hole removes carrying area; E over-applies the net rule to planes the hole never narrows.' },
      { q: 'A tie-rod must carry F = 80 kN at an allowable stress of 160 MPa, and the algebra demands d = 25.2313 mm. What does design do at the catalogue?',
        options: ['round DOWN to 25 mm, staying closest to the algebra',
          'specify d = 25.2313 mm exactly, since the formula is the law',
          'double the diameter to 50.4626 mm for safety',
          're-run the algebra with a smaller allowable stress',
          'round UP to the next stocked size, d = 26 mm, then audit the as-built stress against the allowance'],
        answer: 4,
        explain: 'Rounding down shrinks the area below the required 500 mm² — an illegal section; the formula’s decimal is a demand, not a deliverable; doubling buys safety at double the price with no code asking for it; weakening the allowance moves the wrong variable. The honest ladder steps UP to 26 mm, buys 530.9292 mm², and lands 150.6792 MPa with margin 5.8255% — then reports it.' },
      { q: 'A steel yields at σ_y = 320 MPa and a member works at σ_act = 150.6792 MPa under a required factor of safety of 2. What does the factor-of-safety audit conclude?',
        options: ['the member fails the audit, since 2 × 150.6792 exceeds 320',
          'the achieved factor is 320 × 150.6792, far above 2',
          'the achieved factor is 320/150.6792 = 2.1237 ≥ 2 — the member passes with room to spare',
          'the achieved factor equals the required factor exactly, because the catalogue step always lands on the allowance',
          'the factor of safety cannot be computed without the member’s length'],
        answer: 2,
        explain: 'The audit direction divides yield by actual working stress: 320/150.6792 = 2.1237, which clears the required 2 — the same 5.8255% margin seen in stress language. Option A tests the wrong inequality (2 × σ_act against yield is the design direction run backwards); B multiplies where the definition divides; D wrongly assumes the catalogue step lands exactly on the allowance — the step-up left 9.3208 MPa of room; E reaches for a variable the definition never uses.' },
    ] },

    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — 1.2 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
      { level: 'L1', questions: [
        { q: 'The lesson-1.1 witness rod has cross-section A = 200 mm² and carries an axial tensile force of 40 kN. Compute its average normal stress.',
          solution: ['Split the task: the internal force on any transverse cut is N = 40 kN in tension, and the cut area is A = 200 mm².',
            'Take the ratio $\\sigma = N/A = 40000/200 = 200\\ \\text{N/mm}^2$.',
            'Check the unit bridge: 1 N/mm² = 1 MPa, so the read is 200 MPa, tension-positive.',
            'Check the register: lesson 1.1 priced the same rod at σ = 200 MPa, ε = 0.001, δ = 2.000 mm — the stress read agrees.'],
          answer: 'σ = 200 MPa (tension).' },
        { q: 'A bolt has shank diameter d = 12 mm. Compute the cross-sectional area of its shank, and state which plane this area prices in a lap joint.',
          solution: ['Take the circle rule: $A = \\pi d^2/4 = \\pi \\times 144/4$.',
            'Compute: $\\pi \\times 36 = 113.0973\\ \\text{mm}^2$ at the pinned 4-decimal rounding.',
            'Now, name the plane: in a lap joint this circle IS the single shear plane between the plates — the shank slides on it.',
            'So, the same number 113.0973 mm² is the denominator of the bolt’s shear read, and each of two planes in a butt splice prices this same circle.'],
          answer: 'A = 113.0973 mm² — the shank circle, i.e. the shear-plane area per plane.' },
        { q: 'The witness bolt (d = 12 mm) presses through a plate of thickness t = 10 mm while carrying 25 kN. Compute the bearing stress on the plate.',
          solution: ['Split: bearing averages the contact flow over the projected rectangle, not the curved shank surface.',
            'Take the projection: $A_p = d \\times t = 12 \\times 10 = 120\\ \\text{mm}^2$.',
            'Divide: $\\sigma_b = 25000/120 = 208.3333\\ \\text{MPa}$.',
            'Check the ranking: this sits just under the shank’s single-shear read 221.0485 MPa — bearing is a close second in this joint.'],
          answer: 'A_p = 120 mm²; σ_b = 208.3333 MPa.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The witness lap joint carries P = 25 kN through one d = 12 mm bolt in plates t = 10 mm thick, w = 40 mm wide. Read its full census in single shear: shank area, shear stress, bearing stress, net-section stress and gross-section stress, then rank them.',
          solution: ['Split the joint into its four priced surfaces: the shank circle, the projected bearing rectangle, the net section and the gross section.',
            'Shank: $A = \\pi \\times 144/4 = 113.0973\\ \\text{mm}^2$, one plane carries all 25 kN, so $\\tau = 25000/113.0973 = 221.0485\\ \\text{MPa}$.',
            'Bearing: $A_p = 120\\ \\text{mm}^2$, so $\\sigma_b = 25000/120 = 208.3333\\ \\text{MPa}$.',
            'Sections: net $(40-12) \\times 10 = 280\\ \\text{mm}^2$ reads 89.2857 MPa; gross $400\\ \\text{mm}^2$ reads 62.5 MPa.',
            'Rank: 221.0485 > 208.3333 > 89.2857 > 62.5 — shear governs, bearing follows, the hole nearly halves nothing: the plate is generous.'],
          answer: 'A = 113.0973 mm²; τ = 221.0485; σ_b = 208.3333; σ_net = 89.2857; σ_gross = 62.5 MPa — ranked shear > bearing > net > gross.',
          figures: [{ caption: 'The readout at the asked numbers: the holed plate in top view with the bolt pinned at the hole, and the five-row census — 113.0973 mm² shank, τ 221.0485, σ_b 208.3333, σ_net 89.2857, σ_gross 62.5 MPa — ranked honestly.', svg: somBS1() }] },
        { q: 'The same 25 kN flow is rebuilt as a clevis: a center tongue gripped by two outer plates through the same d = 12 mm pin. Compute the pin’s shearing stress and compare it with the lap joint’s 221.0485 MPa.',
          solution: ['Split the pin on BOTH interfaces and keep the tongue: its equilibrium gives 12.5 kN on each of the two planes.',
            'Take the read: $\\tau = 12500/113.0973 = 110.5243\\ \\text{MPa}$ per plane.',
            'Check against the lap read: 221.0485/110.5243 = 2 exactly — the halving is exact, not approximate.',
            'So, the census alone (two planes versus one) bought a factor of two on identical hardware.'],
          answer: 'τ = 110.5243 MPa — exactly half the lap joint’s single-shear read.' },
        { q: 'A lighter lap joint carries P = 18 kN through one d = 10 mm bolt in plates t = 8 mm thick, w = 30 mm wide. Read all four stresses, single shear, and rank them.',
          solution: ['Shank first: $A = \\pi \\times 100/4 = 78.5398\\ \\text{mm}^2$, so $\\tau = 18000/78.5398 = 229.1831\\ \\text{MPa}$; double shear would read 114.5916 MPa.',
            'Bearing next: $A_p = 10 \\times 8 = 80\\ \\text{mm}^2$, so $\\sigma_b = 18000/80 = 225.0\\ \\text{MPa}$.',
            'Sections last: net $(30-10) \\times 8 = 160\\ \\text{mm}^2$ reads 112.5 MPa; gross $240\\ \\text{mm}^2$ reads 75.0 MPa.',
            'Rank: 229.1831 > 225.0 > 112.5 > 75.0 — the witness order repeats, but shear’s lead over bearing is now only 4.1831 MPa.'],
          answer: 'τ = 229.1831 (double 114.5916); σ_b = 225.0; σ_net = 112.5; σ_gross = 75.0 MPa.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A lap joint must carry 36 kN through TWO identical d = 12 mm bolts that share the load equally. Compute each bolt’s shear stress and its bearing stress on a 10 mm plate, and name the governing read.',
          solution: ['Split the load: equal sharing gives 18 kN per bolt — the plane census plus the bolt census both done.',
            'Take the shear read per bolt: $\\tau = 18000/113.0973 = 159.1549\\ \\text{MPa}$ on each shank circle.',
            'Now, the bearing read per bolt: the same 18 kN over the projected $120\\ \\text{mm}^2$ gives $\\sigma_b = 18000/120 = 150.0\\ \\text{MPa}$.',
            'Check the ranking for THIS joint: 159.1549 > 150.0 — shear still governs, but by only 9.1549 MPa.',
            'Hence the lesson: sharing the load between two bolts lightened BOTH reads proportionally, and the ranking is joint-specific, not universal.'],
          answer: 'τ = 159.1549 MPa per bolt; σ_b = 150.0 MPa per bolt — shear governs by 9.1549 MPa.' },
        { q: 'Design a round tie-rod to carry F = 100 kN at an allowable stress of 150 MPa. Run the full ladder: required area, required diameter, the catalogue step to the next whole 10 mm above, and the audited stress.',
          solution: ['Required area first: $A_{\\text{req}} = 100000/150 = 666.6667\\ \\text{mm}^2$ — the smallest legal section.',
            'Required diameter: $d_{\\text{req}} = \\sqrt{4 \\times 666.6667/\\pi} = 29.1346\\ \\text{mm}$ — the algebra’s decimal.',
            'Catalogue step: the next stocked size is d = 30 mm, giving $A = \\pi \\times 900/4 = 706.8583\\ \\text{mm}^2$.',
            'Audit: $\\sigma_{\\text{act}} = 100000/706.8583 = 141.4710\\ \\text{MPa} \\le 150$ — margin 5.6860% under the allowance.',
            'So, the ladder closes: 666.6667 → 29.1346 → 30 → 706.8583 → 141.4710, every rung priced.'],
          answer: 'A_req = 666.6667 mm²; d_req = 29.1346 mm; take d = 30 mm: A = 706.8583 mm², σ_act = 141.4710 MPa.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The 25 kN flow through the d = 12 mm pin can be doubled-up two ways: a butt splice with ONE pin in double shear, or a lap joint with TWO pins sharing equally in single shear. Show both routes land the same pin stress.',
          solution: ['Route one, the butt splice: two planes share 25 kN, so each plane carries 12.5 kN and $\\tau = 12500/113.0973 = 110.5243\\ \\text{MPa}$.',
            'Route two, the two-bolt lap: each bolt takes 12.5 kN on its single plane, so $\\tau = 12500/113.0973 = 110.5243\\ \\text{MPa}$ again.',
            'Now, read why: both routes halve the FORCE before it divides by the same circle — one halved it across planes, the other across bolts.',
            'Check the design moral: plane count and bolt count are interchangeable currencies here — two planes or two bolts, the same relief.',
            'Hence both routes read 110.5243 MPa, exactly half of the one-bolt lap’s 221.0485 MPa.'],
          answer: 'Both routes give τ = 110.5243 MPa — halving the force, whether across planes or across bolts, halves the read.' },
        { q: 'Audit the W5 tie-rod (F = 80 kN, σ_allow = 160 MPa, built at d = 26 mm) through BOTH gates: the stress gate against the allowance and the factor-of-safety gate against the required 2 at yield σ_y = 320 MPa.',
          solution: ['Take the as-built area: $A = \\pi \\times 676/4 = 530.9292\\ \\text{mm}^2$ — the catalogue’s 26 mm bought from the required 500 mm².',
            'Gate one, stress: $\\sigma_{\\text{act}} = 80000/530.9292 = 150.6792\\ \\text{MPa} \\le 160$ — margin 5.8255%.',
            'Gate two, safety: required FOS = $320/160 = 2$; achieved FOS = $320/150.6792 = 2.1237 \\ge 2$.',
            'Check the agreement: the two gates encode one fact — 150.6792 sits 9.3208 MPa under 160 — in stress language and in ratio language.',
            'So, both gates green: the catalogue notch is the surplus wearing two costumes.'],
          answer: 'Gate one: 150.6792 ≤ 160 MPa (margin 5.8255%). Gate two: FOS 2.1237 ≥ 2 — the rod passes both.',
          figures: [{ caption: 'The audited ladder as a serpentine: 500 mm² required → 25.2313 mm demanded → catalogue 26 mm → 530.9292 mm² as-built → 150.6792 MPa landed, margin 5.8255% and FOS 2.1237 — both gates green.', svg: somBS2() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A steel yields at σ_y = 250 MPa and the code demands a factor of safety of 2.5. A round tie must carry F = 75 kN. Run the inverted ladder: allowable stress, required area, required diameter, catalogue step to d = 32 mm, audited stress and achieved factor.',
          solution: ['Invert the design direction first: $\\sigma_{\\text{allow}} = 250/2.5 = 100\\ \\text{MPa}$ — the code’s consent line.',
            'Required area: $A_{\\text{req}} = 75000/100 = 750\\ \\text{mm}^2$.',
            'Required diameter: $d_{\\text{req}} = \\sqrt{4 \\times 750/\\pi} = 30.9019\\ \\text{mm}$ — round UP to the catalogue’s d = 32 mm.',
            'As-built: $A = \\pi \\times 1024/4 = 804.2477\\ \\text{mm}^2$, so $\\sigma_{\\text{act}} = 75000/804.2477 = 93.2548\\ \\text{MPa}$.',
            'Achieved factor: $\\text{FOS} = 250/93.2548 = 2.6808 \\ge 2.5$ — the surplus 0.1808 of factor is the catalogue notch.',
            'Hence the inverted ladder closes green: 100 → 750 → 30.9019 → 32 → 804.2477 → 93.2548 → FOS 2.6808.'],
          answer: 'σ_allow = 100 MPa; A_req = 750 mm²; d_req = 30.9019 mm; take d = 32 mm: A = 804.2477 mm², σ_act = 93.2548 MPa, FOS 2.6808.' },
        { q: 'Show that a 36 kN lap joint with TWO d = 12 mm bolts sharing equally and a 36 kN butt splice with ONE d = 12 mm pin in double shear carry the SAME bolt stress, and compute that stress.',
          solution: ['Route one, two bolts: sharing gives 18 kN per bolt on one plane, so $\\tau = 18000/113.0973 = 159.1549\\ \\text{MPa}$.',
            'Route two, one pin in double shear: two planes share 36 kN, so $\\tau = 36000/(2 \\times 113.0973) = 159.1549\\ \\text{MPa}$.',
            'Now, see the identity: $18000/A = 36000/(2A)$ — dividing by 2 before or after the force is the same arithmetic.',
            'Check the census lesson: plane count and bolt count are both ways of stating “the flow is halved before it prices the circle”.'],
          answer: 'Both joints read τ = 159.1549 MPa — 18000/A and 36000/(2A) are one identity.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The witness joint’s bearing read is an average: σ_b = 25000/120 = 208.3333 MPa on the projected rectangle. Explain, without inventing peak numbers, why the TRUE contact pressure must exceed this average somewhere in the joint, and why design still quotes the average.',
          solution: ['Split the contact honestly: the shank touches the hole over a curved half-cylinder, and the pressure on it cannot be flat — the clearance means the shank first bites the hole along a narrow band and the flanks carry progressively less.',
            'Now, apply the average’s logic: a mean of a varying distribution is exceeded by the distribution’s peak unless the distribution is flat — and clearance geometry forbids flat here, so the local pressure exceeds 208.3333 MPa somewhere, just as the hole also concentrates the plate’s tension above 89.2857 MPa.',
            'Check what the average guarantees: whatever the pressure’s shape, its resultant is exactly 25 kN and its mean over the projection is exactly 208.3333 MPa — equilibrium fixes the mean while leaving the peak free.',
            'So, why design quotes it: the average is the number codes can bound with material tests and margins, and every excess above it is a stress-concentration story with its own (later-chapter) factors — inventing a peak digit now would be arithmetic theatre.',
            'Hence the honest position: 208.3333 MPa is the design’s true statement about the WHOLE contact flow — exact as a mean, knowingly silent about the peak, and the joint’s real margins are bought against precisely that silence.'],
          answer: 'The peak must exceed the 208.3333 MPa average (a non-flat distribution’s mean is always exceeded), yet the average is what design quotes: equilibrium fixes the mean exactly, the peak is free geometry, and codes bound what tests can price — the mean, with margins for what it hides.' },
      ] },
    ] },
  ],
}

/* ==================== seat 1.3 (som103) ====================


/* part-som103 — seat 1.3 'Stress on the Oblique Plane' (ENG RUN 21).
 * Every number rides the 134 GREEN pins of scripts/pin_check_sm1.py at the
 * pinned rounding exactly (sigma0 = 200 MPa, the handoff rod; the theta
 * census 0°: (200, 0), 15°: (186.6025, 50.0000), 30°: (150.0000, 86.6025),
 * 45°: (100, 100) with tau MAX = sigma0/2, 60°: (50.0000, 86.6025), 75°:
 * (13.3975, 50.0000), 90°: (0, 0) — the longitudinal plane carries nothing;
 * the perpendicular-pair invariant at 30°: prime (50.0000, -86.6025) with
 * sigma + sigma' = 200.0000 ALWAYS and tau' = -tau; the resultant identity
 * R = sigma0 · cos theta, at 30°: 173.2051; the two 45°-families +100/-100;
 * W7 the stress cube sigma_x = 120, tau_xy = 40 MPa, side 5 mm: face
 * 25 mm², normal 3000 N, shear 1000 N, complementary couples 5000 N·mm;
 * variants E1 (112.5, 64.9519) and (40, 40), E2 theta 18.4349°/71.5651°,
 * E3 (105.9627, 38.5673) with R = 112.7631, E4 (164.2788, 76.6044) prime
 * (35.7212, -76.6044), E6 face 16 mm² forces 1440/-640/480 N couple
 * 1920 N·mm; S1 the 30° decomposition P cos30 = 34.641 / P sin30 = 20 kN
 * on A/cos30 = 230.9401 mm²).
 * Helper family somC (stems somC, c103, f103), palette c103 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.1
 * register read live from the LC catdir TOC (1.11 the oblique plane, 1.12
 * the components of stress) + MIT 2.001 lectures 12-13 + NPTEL IITKGP
 * lectures 2-6 (SOURCE_LOG eng-sm-ch01-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c103 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f103 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somCTxt = (x: number, y: number, s: string, size = 13, color = c103.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f103}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somCLine = (x1: number, y1: number, x2: number, y2: number, color = c103.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somCCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCDot = (x: number, y: number, color = c103.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somCArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c103.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const somCArrow = (x1: number, y1: number, x2: number, y2: number, color = c103.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const somCDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c103.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? somCTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : somCTxt(mx, my - off, label, 11.5, color)
  return somCLine(x1, y1, x2, y2, color, 1.2) + somCDot(x1, y1, color, 2.2) + somCDot(x2, y2, color, 2.2) + lbl
}
const somCBadge = (x: number, y: number, label: string, fill = c103.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    somCTxt(x, y + 4.5, label, 11, c103.white, 'middle', '700')
}
const somCHatch = (x: number, y: number, w: number, color = c103.mid): string => {
  const out: string[] = [somCLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(somCLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const somCPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c103.white}" stroke="${c103.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c103.ink}"/>`
const somCNum = (x: number, y: number, n: string, ring = c103.green): string =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c103.white}" stroke="${ring}" stroke-width="3"/>` +
  somCTxt(x, y + 4.5, n, 13, c103.ink, 'middle', '700')

/* F1 — the oblique cut on the handoff rod: P decomposed into the normal/shear pair on the theta plane (30° shown, to scale). */
function somCF1(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'the oblique cut at 30° — one flow, two components', 13, c103.ink, 'middle', '700'))
  // the rod with end pulls, and the inclined cut at 30° from the transverse plane
  const y0 = 108
  b.push(somCRect(90, y0, 380, 26, c103.panel, c103.ink, 2.5))
  b.push(somCHatch(58, y0 - 4, 30, c103.mid)); b.push(somCArrow(90, y0 + 13, 40, y0 + 13, c103.amber, 2.4))
  b.push(somCArrow(470, y0 + 13, 520, y0 + 13, c103.amber, 2.4))
  b.push(somCTxt(56, y0 - 14, 'P = 40 kN', 10.5, c103.amber, 'end', '700'))
  b.push(somCTxt(530, y0 + 4, 'P = 40 kN', 10.5, c103.amber, 'start', '700'))
  // the inclined cut: rises 30° above vertical (from the transverse plane), through the rod
  b.push(somCLine(280, y0 - 8, 195, y0 + 36, c103.red, 2.4, '7 5'))
  b.push(somCTxt(210, 88, 'the 30° cut', 11, c103.red, 'end'))
  // the wedge below-right of the cut: normal component (perpendicular to the plane) + shear (along the plane)
  const nx = 238, ny = y0 + 74
  b.push(somCArrow(nx, ny, nx + 34.641 * 2.4, ny, c103.teal, 2.4))
  b.push(somCTxt(nx + 34.641 * 2.4 + 6, ny + 4, 'normal 34.641 kN', 11, c103.teal, 'start', '700'))
  b.push(somCArrow(nx, ny, nx + 20 * 2.4, ny - 20 * 2.4 * 0.0 + 26, c103.orange, 2.4))
  b.push(somCTxt(nx + 52, ny + 42, 'shear 20 kN (along the plane)', 11, c103.orange, 'start', '700'))
  // the angle arc between the transverse plane (vertical dashed) and the cut
  b.push(somCArc(280, y0 + 13, 30, Math.PI / 2, Math.PI / 2 + Math.PI / 6, c103.mid, 1.6))
  b.push(somCTxt(304, y0 - 4, 'θ = 30°', 10.5, c103.mid, 'start'))
  // the census badges
  b.push(somCBadge(300, 240, 'σ_θ = 150.0000 MPa · τ_θ = 86.6025 MPa', c103.teal))
  b.push(somCTxt(300, 272, 'the area grows as 1/cos θ: A_θ = 200 ÷ cos30° = 230.9401 mm²', 11.5, c103.tealInk, 'middle', '700'))
  b.push(somCTxt(300, 296, 'one axial flow of 40 kN, seen slantwise, carries BOTH a push and a slide', 11.5, c103.mid))
  return somCSvg(600, 320, 'The witness rod pulled by forty kilonewtons at both ends is cut on a plane inclined thirty degrees from the transverse plane; the axial flow decomposes into a normal component of thirty four point six four one kilonewtons pressing perpendicular to the incline and a shear component of twenty kilonewtons sliding along it, reading one hundred fifty and eighty six point six zero two five megapascals over the enlarged inclined area of two hundred thirty point nine four zero one square millimetres', b.join(''))
}

/* F2 — the sigma_theta/tau_theta curves vs theta (0-90°, computed every 5° from the closed forms; the 45° crossing marked). */
function somCF2(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'the theta census as curves — σ_θ and τ_θ versus θ, computed every 5°', 13, c103.ink, 'middle', '700'))
  // plot frame: x = 90..510 maps theta 0..90; y = 250 (zero) .. 60 (200 MPa); scale 0.95 px per MPa
  const x0 = 90, x1 = 510, y0 = 250, s = 0.95
  b.push(somCRect(x0, 60, x1 - x0, y0 - 60, c103.white, c103.sep, 1.4))
  // gridlines every 50 MPa
  for (let m = 50; m <= 200; m += 50) {
    const gy = y0 - m * s
    b.push(somCLine(x0, gy, x1, gy, c103.panel, 1))
    b.push(somCTxt(x0 - 8, gy + 4, `${m}`, 10, c103.mid, 'end'))
  }
  b.push(somCTxt(x0 - 8, y0 + 4, '0', 10, c103.mid, 'end'))
  // theta ticks every 15°
  for (let d = 0; d <= 90; d += 15) {
    const gx = x0 + (x1 - x0) * d / 90
    b.push(somCLine(gx, y0, gx, y0 + 5, c103.mid, 1.2))
    b.push(somCTxt(gx, y0 + 20, `${d}°`, 10, c103.mid))
  }
  // the two curves, computed every 5 degrees from the closed forms
  const sigPts: string[] = [], tauPts: string[] = []
  for (let d = 0; d <= 90; d += 5) {
    const th = (d * Math.PI) / 180
    const sig = 200 * Math.cos(th) ** 2
    const tau = 100 * Math.sin(2 * th)
    const px = (x0 + (x1 - x0) * d / 90).toFixed(1)
    sigPts.push(`${px},${(y0 - sig * s).toFixed(1)}`)
    tauPts.push(`${px},${(y0 - tau * s).toFixed(1)}`)
  }
  b.push(`<polyline points="${sigPts.join(' ')}" fill="none" stroke="${c103.teal}" stroke-width="2.6"/>`)
  b.push(`<polyline points="${tauPts.join(' ')}" fill="none" stroke="${c103.orange}" stroke-width="2.6"/>`)
  // the 45-degree crossing: sigma = tau = 100
  const cx45 = x0 + (x1 - x0) * 45 / 90, cy45 = y0 - 100 * s
  b.push(somCCirc(cx45, cy45, 5.5, c103.white, c103.red, 2.4))
  b.push(somCDot(cx45, y0, c103.mid, 2.6))
  b.push(somCTxt(cx45 + 10, cy45 - 10, '45°: σ = τ = 100', 10.5, c103.red, 'start', '700'))
  // legend + endpoints
  b.push(somCTxt(470, 80, 'σ_θ = 200 cos²θ', 11, c103.teal, 'end', '700'))
  b.push(somCTxt(470, 98, 'τ_θ = 100 sin 2θ', 11, c103.orange, 'end', '700'))
  b.push(somCTxt(120, 150, 'τ max at 45°', 10.5, c103.orange, 'start'))
  b.push(somCBadge(300, 292, 'σ peaks at 0° (200) · τ peaks at 45° (100 = σ0/2) · both die at 90°', c103.green))
  return somCSvg(600, 320, 'Two computed curves against the incline angle from zero to ninety degrees: the normal stress falls from two hundred megapascals on a cosine-squared path to zero, while the shear stress rises from zero to a hundred megapascals at forty five degrees and falls back, the two curves crossing exactly at the forty five degree mark where both read one hundred', b.join(''))
}

/* F3 — the 45°-plane family + the weld joint teaching: transverse bonds carry no shear, 45° bonds carry the peak. */
function somCF3(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'where a bond should sit — the weld-plane census', 13, c103.ink, 'middle', '700'))
  // panel 1: the transverse bond: pure tension across it
  b.push(somCRect(70, 80, 150, 90, c103.panel, c103.ink, 2.2))
  b.push(somCRect(220, 80, 150, 90, c103.panel, c103.ink, 2.2))
  b.push(somCLine(220, 80, 220, 170, c103.green, 3.4))
  b.push(somCTxt(220, 66, 'bond at 0°', 11, c103.green, 'middle', '700'))
  b.push(somCArrow(70, 125, 40, 125, c103.amber, 2.2)); b.push(somCArrow(370, 125, 400, 125, c103.amber, 2.2))
  b.push(somCTxt(220, 196, 'σ = 200 MPa across it · τ = 0 — PURE TENSION', 11, c103.teal, 'middle', '700'))
  // panel 2: the 45-degree bond: the peak shear rides it
  b.push(somCRect(410, 96, 120, 90, c103.panel, c103.ink, 2.2))
  b.push(somCRect(530, 76, 52, 110, c103.panel, c103.ink, 2.2))
  b.push(somCLine(460, 96, 530, 186, c103.red, 3.4))
  b.push(somCTxt(494, 66, 'bond at 45°', 11, c103.red, 'middle', '700'))
  // shear arrows along the 45-degree bond
  b.push(somCArrow(478, 118, 496, 108, c103.orange, 2))
  b.push(somCArrow(502, 156, 484, 166, c103.orange, 2))
  b.push(somCTxt(470, 210, 'σ = 100 MPa · τ = 100 MPa — PEAK SHEAR', 11, c103.orange, 'middle', '700'))
  // the teaching badges
  b.push(somCBadge(300, 244, 'a tension-critical joint: bond transversely (τ = 0)', c103.teal))
  b.push(somCBadge(300, 272, 'a shear-critical bond: avoid 45° (τ = σ0/2 there)', c103.red))
  b.push(somCTxt(300, 308, 'the SAME rod, two bond angles, two different demands on the glue', 11.5, c103.tealInk, 'middle', '700'))
  return somCSvg(600, 330, 'Two butt-jointed plates under the same axial pull: the first bonded on the transverse plane carries two hundred megapascals of pure tension with zero shear, the second bonded on a forty five degree plane carries one hundred megapascals of tension plus the peak shear of one hundred megapascals sliding along the bond, teaching that the bond angle decides whether the glue is pulled or sheared', b.join(''))
}

/* F4 — the perpendicular-plane invariant two-panel: at 30° and 120°, sigma + sigma' = sigma0 always; tau' = -tau. */
function somCF4(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'the perpendicular pair — two reads of one flow', 13, c103.ink, 'middle', '700'))
  // panel 1: the 30-degree plane
  b.push(somCRect(60, 74, 100, 70, c103.panel, c103.ink, 2))
  b.push(somCLine(60, 74, 118, 144, c103.teal, 2.6))
  b.push(somCArrow(118, 144, 150, 138, c103.teal, 2))
  b.push(somCTxt(118, 62, 'plane at 30°', 11, c103.teal, 'middle', '700'))
  b.push(somCTxt(110, 170, 'σ = 150.0000 · τ = 86.6025', 11, c103.teal, 'middle', '700'))
  // panel 2: the 120-degree plane (perpendicular companion)
  b.push(somCRect(340, 74, 100, 70, c103.panel, c103.ink, 2))
  b.push(somCLine(340, 144, 440, 74, c103.orange, 2.6))
  b.push(somCArrow(340, 74, 312, 80, c103.orange, 2))
  b.push(somCTxt(390, 62, 'plane at 120° (⊥ companion)', 11, c103.orange, 'middle', '700'))
  b.push(somCTxt(390, 170, 'σ′ = 50.0000 · τ′ = −86.6025', 11, c103.orange, 'middle', '700'))
  // the plus sign between panels
  b.push(somCTxt(258, 118, '+', 26, c103.ink, 'middle', '700'))
  // the invariant badge
  b.push(somCBadge(300, 226, 'σ + σ′ = 200.0000 ALWAYS — and τ′ = −τ (the complementary read)', c103.green))
  b.push(somCTxt(300, 262, 'the two normal reads sum to the axial flow; the two shears cancel exactly', 11.5, c103.tealInk, 'middle', '700'))
  b.push(somCTxt(300, 290, '150.0000 + 50.0000 = 200.0000 · 86.6025 + (−86.6025) = 0', 11.5, c103.mid))
  return somCSvg(600, 320, 'Two panels show perpendicular planes through the same rod: the thirty degree plane reads one hundred fifty megapascals normal with eighty six point six zero two five shear, the one hundred twenty degree plane reads fifty normal with the shear reversed in sign, and the badge states the invariant that the two normal reads always sum to two hundred megapascals while the shears cancel', b.join(''))
}

/* F5 — the stress cube: nine components + the complementary-shear couple pair (W7: sigma_x 120, tau_xy 40, side 5 mm). */
function somCF5(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'the stress cube — general loading, nine components, one census', 13, c103.ink, 'middle', '700'))
  // the cube in flat isometric: front face square, top and right faces parallelograms
  const fx = 200, fy = 120, s = 100, dx = 46, dy = -30
  const px = (i: number, j: number, k: number): [number, number] => [fx + i * s + k * dx, fy + j * s + k * dy]
  const poly = (pts: [number, number][], fill: string, stroke = c103.ink, sw = 2): string =>
    `<polygon points="${pts.map(p => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
  b.push(poly([px(1, 0, 0), px(1, 1, 0), px(1, 1, 1), px(1, 0, 1)], c103.panel, c103.ink, 2))
  b.push(poly([px(0, 0, 1), px(1, 0, 1), px(1, 1, 1), px(0, 1, 1)], c103.panel, c103.ink, 2))
  b.push(poly([px(0, 0, 0), px(1, 0, 0), px(1, 1, 0), px(0, 1, 0)], c103.white, c103.ink, 2.4))
  // sigma_x on the x-faces (normal, 120 MPa -> 3000 N per face)
  b.push(somCArrow(px(1, 0.5, 0.5)[0], px(1, 0.5, 0.5)[1], px(1.55, 0.5, 0.5)[0], px(1.55, 0.5, 0.5)[1], c103.teal, 2.4))
  b.push(somCArrow(px(0, 0.5, 0.5)[0], px(0, 0.5, 0.5)[1], px(-0.55, 0.5, 0.5)[0], px(-0.55, 0.5, 0.5)[1], c103.teal, 2.4))
  b.push(somCTxt(px(1.6, 0.5, 0.5)[0] + 6, px(1.6, 0.5, 0.5)[1] + 4, 'σ_x = 120 MPa', 11, c103.teal, 'start', '700'))
  // tau_xy on the top face (along y on the x-face: 40 MPa -> 1000 N)
  const t1 = px(0.85, 0, 0.5), t2 = px(0.85, -0.42, 0.5)
  b.push(somCArrow(t1[0], t1[1], t2[0], t2[1], c103.orange, 2.2))
  b.push(somCTxt(t2[0] + 6, t2[1] - 4, 'τ_xy = 40 MPa', 11, c103.orange, 'start', '700'))
  // the complementary tau_yx on the front-right edge
  const u1 = px(1, 0.62, 0.35), u2 = px(1.42, 0.62, 0.35)
  b.push(somCArrow(u1[0], u1[1], u2[0], u2[1], c103.orange, 2.2))
  b.push(somCTxt(u2[0] + 6, u2[1] + 14, 'τ_yx = 40 MPa', 11, c103.orange, 'start', '700'))
  // the side readout: face 25 mm², forces 3000 N and 1000 N, couples 5000 N·mm
  b.push(somCBadge(300, 296, 'face 5×5 = 25 mm² · normal 3000 N · shear 1000 N · couple 5000 N·mm', c103.green))
  b.push(somCTxt(300, 326, 'τ_xy = τ_yx — the moment balance forces the complement', 11, c103.tealInk, 'middle', '700'))
  return somCSvg(600, 350, 'A stress cube drawn with its front, top and right faces: normal arrows of one hundred twenty megapascals pull on the x faces, shear arrows of forty megapascals slide along the top and right faces, and the readout prices each five by five millimetre face at twenty five square millimetres with three thousand newtons normal, one thousand newtons shear and complementary couples of five thousand newton millimetres', b.join(''))
}

/* F6 — the sign-convention census: positive face, positive direction, the subscript read sigma_xy = on-plane-x / along-y. */
function somCF6(): string {
  const b: string[] = []
  b.push(somCTxt(300, 24, 'reading the subscripts — σ_xy: on the x-plane, along y', 13, c103.ink, 'middle', '700'))
  // a 2D square element with its four faces labeled and arrows
  const x = 220, y = 90, s = 120
  b.push(somCRect(x, y, s, s, c103.white, c103.ink, 2.4))
  // positive x-face (right): outward normal +x; tau_xy along +y
  b.push(somCArrow(x + s + 4, y + s / 2, x + s + 56, y + s / 2, c103.teal, 2.4))
  b.push(somCTxt(x + s + 62, y + s / 2 + 4, 'σ_x', 11.5, c103.teal, 'start', '700'))
  b.push(somCArrow(x + s - 14, y + s - 26, x + s - 14, y + s - 84, c103.orange, 2.2))
  b.push(somCTxt(x + s + 8, y + s - 66, 'τ_xy', 11.5, c103.orange, 'start', '700'))
  // negative x-face (left): outward normal -x; tau along -y
  b.push(somCArrow(x - 4, y + s / 2, x - 56, y + s / 2, c103.teal, 2.4))
  b.push(somCTxt(x - 62, y + s / 2 + 4, '−σ_x', 11.5, c103.teal, 'end', '700'))
  b.push(somCArrow(x + 14, y + 26, x + 14, y + 84, c103.orange, 2.2))
  b.push(somCTxt(x - 8, y + 66, 'τ', 11.5, c103.orange, 'end', '700'))
  // face labels
  b.push(somCTxt(x - 46, y - 18, 'x− face', 11.5, c103.ink, 'end', '700'))
  b.push(somCTxt(x + s + 46, y + s + 18, 'x+ face', 11.5, c103.ink, 'start', '700'))
  // the reading rule badges
  b.push(somCBadge(300, 268, 'first subscript = the PLANE · second = the DIRECTION', c103.green))
  b.push(somCTxt(300, 300, 'σ_xx: on the x-plane, along x (normal) · σ_xy: on the x-plane, along y (shear)', 11.5, c103.tealInk, 'middle', '700'))
  b.push(somCTxt(300, 326, 'positive face (outward normal along +axis) + positive direction (+axis) = positive stress', 11.5, c103.mid))
  return somCSvg(600, 350, 'A square two-dimensional element with arrows on its left and right faces showing the normal stress sigma x pulling outward and the shear stress tau x y sliding along the faces, with the subscript rule spelled out: the first subscript names the plane the stress acts on and the second names the direction it points', b.join(''))
}

/* S1 — the 30°-plane decomposition triangle to scale (P cos30 = 34.641 / P sin30 = 20 kN on A/cos30 = 230.9401 mm²). */
function somCS1(): string {
  const b: string[] = []
  b.push(somCTxt(280, 24, 'the 30° plane on the witness rod — the decomposition, to scale', 13, c103.ink, 'middle', '700'))
  // the decomposition triangle: P = 40 vertical-ish flow resolved on the incline
  const ox = 210, oy = 210, s = 4.4
  b.push(somCArrow(ox, oy, ox, oy - 40 * s, c103.amber, 2.6))
  b.push(somCTxt(ox + 10, oy - 40 * s + 14, 'P = 40 kN', 11.5, c103.amber, 'start', '700'))
  b.push(somCArrow(ox, oy - 40 * s, ox + 34.641 * s, oy - 40 * s + 20 * s, c103.teal, 2.4))
  b.push(somCTxt(ox + 34.641 * s + 10, oy - 40 * s + 20 * s + 4, '34.641 kN ⊥', 11, c103.teal, 'start', '700'))
  b.push(somCArrow(ox + 34.641 * s, oy - 40 * s + 20 * s, ox, oy - 40 * s + 40 * s, c103.orange, 2.4))
  b.push(somCTxt(ox - 12, oy - 40 * s + 40 * s + 16, '20 kN ∥', 11, c103.orange, 'end', '700'))
  // right-angle mark between the components
  b.push(somCRect(ox + 34.641 * s - 20, oy - 40 * s + 20 * s - 8, 9, 9, 'none', c103.mid, 1.2))
  // the two areas compared
  b.push(somCRect(360, 96, 70, 50, c103.panel, c103.ink, 2))
  b.push(somCTxt(395, 124, 'A = 200', 11.5, c103.ink, 'middle', '700'))
  b.push(somCTxt(395, 166, 'transverse plane', 10.5, c103.mid))
  somCPolyInclined(b)
  b.push(somCBadge(300, 292, 'σ = 34641 ÷ 230.9401 = 150.0000 MPa · τ = 20000 ÷ 230.9401 = 86.6025 MPa', c103.teal))
  b.push(somCTxt(300, 322, 'the incline trades a longer lever of area for components of the same 40 kN flow', 11.5, c103.tealInk, 'middle', '700'))
  return somCSvg(560, 350, 'A to-scale decomposition of the forty kilonewton axial flow on a thirty degree plane: the normal component thirty four point six four one kilonewtons and the shear component twenty kilonewtons close a right-angled triangle with the pull, beside the comparison of the two hundred square millimetre transverse area against the inclined plane\'s two hundred thirty point nine four zero one square millimetres, with the stress reads of one hundred fifty and eighty six point six zero two five megapascals', b.join(''))
}
function somCPolyInclined(b: string[]): void {
  // the inclined area parallelogram sketch beside the triangle
  b.push(somCLine(360, 210, 430, 186, c103.teal, 2))
  b.push(somCLine(430, 186, 444, 214, c103.teal, 2))
  b.push(somCLine(360, 210, 374, 238, c103.teal, 2))
  b.push(somCLine(374, 238, 444, 214, c103.teal, 2))
  b.push(somCTxt(404, 244, 'A_θ = 230.9401', 11, c103.teal, 'middle', '700'))
}

/* S2 — the cube moment-balance couple census: the two 5000 N·mm couples equal and opposite. */
function somCS2(): string {
  const b: string[] = []
  b.push(somCTxt(280, 24, 'the cube\u2019s moment balance — τ_xy and τ_yx fight as equal couples', 13, c103.ink, 'middle', '700'))
  // the 2D square element with the two complementary shear couples drawn
  const x = 190, y = 90, s = 120
  b.push(somCRect(x, y, s, s, c103.white, c103.ink, 2.4))
  // couple 1 on the x-faces: tau_xy = 40 MPa over 5x5 face -> 1000 N at a 5 mm lever = 5000 N·mm (counterclockwise pair)
  b.push(somCArrow(x + s, y + s - 34, x + s - 54, y + s - 34, c103.orange, 2.2))
  b.push(somCArrow(x, y + 34, x + 54, y + 34, c103.orange, 2.2))
  b.push(somCTxt(x + s + 8, y + s - 30, '1000 N', 10.5, c103.orange, 'start', '700'))
  b.push(somCTxt(x - 8, y + 30, '1000 N', 10.5, c103.orange, 'end', '700'))
  // couple 2 on the y-faces: tau_yx matching, opposite sense
  b.push(somCArrow(x + s - 34, y, x + s - 34, y + 54, c103.teal, 2.2))
  b.push(somCArrow(x + 34, y + s, x + 34, y + s - 54, c103.teal, 2.2))
  b.push(somCTxt(x + s - 30, y - 10, '1000 N', 10.5, c103.teal, 'middle', '700'))
  b.push(somCTxt(x + 34, y + s + 18, '1000 N', 10.5, c103.teal, 'middle', '700'))
  // the couple census badges
  b.push(somCBadge(300, 272, 'couple 1: 40 MPa × 25 mm² × 5 mm = 5000 N·mm', c103.orange))
  b.push(somCBadge(300, 302, 'couple 2: 40 MPa × 25 mm² × 5 mm = 5000 N·mm', c103.teal))
  b.push(somCTxt(300, 332, 'ΣM = 5000 − 5000 = 0 — the moment balance DEMANDS τ_xy = τ_yx', 11.5, c103.tealInk, 'middle', '700'))
  return somCSvg(560, 360, 'A square element carrying two complementary shear couples: the orange pair on the x faces and the teal pair on the y faces, each force one thousand newtons on a five millimetre lever arm, giving five thousand newton millimetre couples that balance exactly and force the two shear components to be equal', b.join(''))
}
export const lessonSom103: Lesson = {
  id: 'som-oblique-plane-stress',
  number: '1.3',
  title: 'Stress on the Oblique Plane',
  concepts: ['oblique plane', 'stress transformation', 'complementary shear', 'maximum shearing stress', 'stress components', 'sign convention'],
  objectives: [
    'Cut the witness rod on a slanted plane and price what appears: at θ = 30° the same 40 kN flow reads σ_θ = 150.0000 MPa and τ_θ = 86.6025 MPa over the enlarged area A_θ = 200 ÷ cos30° = 230.9401 mm² — the 200 MPa normal read was a property of the TRANSVERSE plane, not of the rod.',
    'Derive the two closed forms from wedge equilibrium — σ_θ = σ0 cos²θ and τ_θ = (σ0/2) sin2θ — and re-derive the whole theta census from them: 0°: (200, 0), 15°: (186.6025, 50.0000), 30°: (150.0000, 86.6025), 45°: (100, 100), 60°: (50.0000, 86.6025), 75°: (13.3975, 50.0000), 90°: (0, 0).',
    'State the two extremes as physical facts: shear peaks at 45° with τ_max = σ0/2 = 100 MPa, and the longitudinal plane at 90° carries NOTHING — the sliding-planes teaching that explains why a chalk stick snaps across and a deck of cards shears along.',
    'Use the perpendicular-pair invariant as a working tool: the plane at θ + 90° reads σ′ = σ0 sin²θ with τ′ = −τ, so σ + σ′ = σ0 = 200.0000 ALWAYS — at 25° that is (164.2788, 76.6044) against prime (35.7212, −76.6044), summing to 200.0000.',
    'Price a bond or weld plane by its angle: a transverse bond carries pure tension (τ = 0), a 45° bond carries the PEAK shear (100 MPa) — and the resultant on any plane is R = σ0 cosθ, 173.2051 MPa at 30°, an identity usable as a check.',
    'Read the stress cube\'s nine components with the subscript grammar and enforce the moment balance: σ_x = 120 MPa on a 5 mm cube gives 3000 N normal per face, τ_xy = 40 MPa gives 1000 N shear, and the couples 40 · 25 · 5 = 5000 N·mm force τ_xy = τ_yx — symmetry is not a convention, it is equilibrium.',
  ],
  prerequisites: ['som-normal-shear-bearing-stress'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    /* ==================== section 1: the transverse plane was a choice ==================== */
    { kind: 'heading', text: 'A transverse plane is a choice, not a law' },
    { kind: 'para', text: 'Two lessons of census-making have priced the witness rod at 200 MPa — but look carefully at WHERE that number was read. Every cut so far ran perpendicular to the rod\'s axis: the transverse plane. Nothing about the rod forces that choice. A plane sliced at 30° to the cross-section, or 45°, or 89°, is just as legal a cut, the flow through it is still 40 kN of equilibrium-honest resultant — and the stress read on it is NOT 200 MPa. This lesson slants the cut and follows what happens, because real failure modes live on slanted planes: a chalk stick under lengthwise pull snaps across at right angles (tension rules there), while the same stick under a twisting grip breaks along a spiral (shear rules there). Where the dangerous plane sits is not a detail; it is the whole question.' },
    { kind: 'para', text: 'The reader from lesson 1.1 already owns the tool: any plane can be cut, either half can be kept, equilibrium can be written. The only new honesties are geometric — an inclined plane has MORE area than the transverse one it leans on (the same rod, sliced diagonally, presents a longer ellipse of material), and the 40 kN flow no longer meets that area head-on. Both facts are one sentence of trigonometry, and the wedge derivation below turns them into two closed forms that price EVERY oblique plane at once.' },
    {
      kind: 'derivation',
      title: 'The oblique plane, derived from the wedge',
      statement: 'Claim: on a plane inclined θ from the transverse plane of a bar under axial stress σ0, the reads are σ_θ = σ0 cos²θ and τ_θ = (σ0/2) sin2θ.',
      steps: [
        { label: 'The inclined area', explanation: 'Slice the bar of transverse area A on a plane tilted θ from the cross-section. The slice is an ellipse whose area grows exactly as the tilt lengthens the chord: $A_\\theta = A/\\cos\\theta$ — at 30°, 200 mm² becomes 230.9401 mm².' },
        { label: 'Resolve the flow, not the stress', explanation: 'The wedge kept beyond the cut is held by the axial flow P = σ0 · A alone. Decompose it on the incline: the component perpendicular to the plane is P cosθ, the component sliding along it is P sinθ. Components of FORCE, resolved once, honestly.' },
        { label: 'Divide by the inclined area', explanation: 'Normal stress on the plane: $\\sigma_\\theta = P\\cos\\theta / A_\\theta = \\sigma_0 A \\cos\\theta \\div (A/\\cos\\theta) = \\sigma_0\\cos^2\\theta$. Shear: $\\tau_\\theta = P\\sin\\theta / A_\\theta = \\sigma_0\\sin\\theta\\cos\\theta = (\\sigma_0/2)\\sin 2\\theta$.' },
        { label: 'Read the two forms', explanation: 'The normal read falls as cos²θ — slow at first, then collapsing to zero at 90°. The shear read is a sine wave in 2θ, peaking when 2θ = 90°, that is, θ = 45°, at exactly σ0/2. Two angles carry the whole story: 0° is pure tension, 45° is the shear summit.' },
      ],
      result: 'Hence $\\sigma_\\theta = \\sigma_0\\cos^2\\theta$ and $\\tau_\\theta = \\sigma_0\\sin\\theta\\cos\\theta = (\\sigma_0/2)\\sin 2\\theta$ — every oblique plane of an axially loaded bar priced by two closed forms.',
    },
    { kind: 'figure', caption: 'Figure 1 — the oblique cut at 30° on the witness rod: the 40 kN flow decomposed into the normal component 34.641 kN and the shear component 20 kN on the inclined area 230.9401 mm², reading 150.0000 and 86.6025 MPa.', svg: somCF1() },
    { kind: 'example', title: 'Illustration 1 — the 30° plane on the witness rod', steps: [
      'The geometry: A = 200 mm², σ0 = 200 MPa, cut at θ = 30° from the transverse plane.',
      'The inclined area: A_θ = 200/cos30° = 230.9401 mm² — the slant presents a quarter more material.',
      'The force components: normal to the plane, P cos30° = 40 × 0.86603 = 34.641 kN; along the plane, P sin30° = 20 kN.',
      'The reads: σ_θ = 34641/230.9401 = 150.0000 MPa; τ_θ = 20000/230.9401 = 86.6025 MPa.',
      'Check against the closed forms: σ0 cos²30° = 200 × 0.75 = 150.0000 ✓; (σ0/2) sin60° = 100 × 0.86603 = 86.6025 ✓ — wedge equilibrium and the formulas agree to the last digit.',
    ], answer: 'σ_θ = 150.0000 MPa, τ_θ = 86.6025 MPa on the 30° plane — the 200 MPa read was the transverse plane\'s private number.' },

    /* ==================== section 2: the theta census ==================== */
    { kind: 'heading', text: 'The theta census: every plane, priced in one table' },
    { kind: 'para', text: 'Two closed forms make the rod\'s ENTIRE plane census a two-line computation. Sweep θ from 0° to 90° and watch the two reads trade: the normal stress starts at its full 200 MPa and decays along a cosine-squared path, while the shear starts at zero, climbs to a summit of exactly 100 MPa at 45°, and descends symmetrically. The table below is the census the lesson will keep referring back to — every entry computed from σ_θ = 200 cos²θ and τ_θ = 100 sin2θ at the pinned four-decimal rounding.' },
    { kind: 'table', caption: 'The theta census on the witness rod (σ0 = 200 MPa): every oblique plane priced by the two closed forms', head: ['θ from the transverse plane', 'σ_θ (MPa)', 'τ_θ (MPa)', 'the read'], rows: [
      ['0°', '200.0000', '0.0000', 'pure tension — the transverse plane'],
      ['15°', '186.6025', '50.0000', 'mostly tension, a quarter of it shear'],
      ['30°', '150.0000', '86.6025', 'tension and shear sharing the flow'],
      ['45°', '100.0000', '100.0000', 'the shear summit — τ_max = σ0/2'],
      ['60°', '50.0000', '86.6025', 'shear now dominates, tension fading'],
      ['75°', '13.3975', '50.0000', 'nearly sliding — tension almost gone'],
      ['90°', '0.0000', '0.0000', 'the longitudinal plane carries NOTHING'],
    ] },
    { kind: 'figure', caption: 'Figure 2 — the census as curves: σ_θ = 200 cos²θ falls from 200 to zero, τ_θ = 100 sin2θ rises to the 45° summit of 100 MPa and returns; the two curves cross exactly at 45° where both read 100. Computed every 5° from the closed forms.', svg: somCF2() },
    { kind: 'callout', tone: 'theorem', title: 'The two extremes of an axial member', text: 'Maximum NORMAL stress: σ0 at θ = 0°, the transverse plane — axial members under pure pull fail across if the material is weaker in tension. Maximum SHEARING stress: σ0/2 at θ = 45° — always exactly half the normal stress, on the 45° plane, and this is where ductile members under axial load actually yield: mild steel\'s stretched test piece develops its slip bands near 45° because that is where the shear flow peaks. The two extremes belong to different planes, and neither design nor failure analysis may quote one without locating the other.' },
    { kind: 'para', text: 'The 90° row deserves its own sentence, because it looks like an error and is instead the deepest fact in the table. A plane PARALLEL to the rod\'s axis — the longitudinal cut — carries σ = 0 AND τ = 0. Not a small number: zero. The rod\'s fibres slide past one another with no resistance called into play, like the pages of a book pushed parallel to their faces. This sliding-planes fact explains ordinary observations: a bundle of straws held end-to-end in compression buckles into individual bows rather than shearing along its length, and a rope pulled lengthwise develops no tendency to split along its fibres — the planes parallel to the axis have nothing to carry. The material\'s own grain can exploit this: wood splits along the grain (longitudinal planes, no glue-strength needed) far more easily than across it.' },

    { kind: 'para', text: 'The census also has a symmetry worth naming, because it halves the memorizing. The table\u2019s rows pair up: 30° and 60° carry the SAME shear (86.6025 MPa) while their normals trade (150.0000 against 50.0000, summing to the invariant\u2019s 200); likewise 15° and 75° share 50.0000 MPa of shear with normals 186.6025 and 13.3975. The pairing is sin2(90° \u2212 θ) = sin2θ \u2014 the doubled angle of a mirror plane lands at the same height of the sine wave. So the plane census needs only half the table plus the law of mirrors; every plane\u2019s twin is found by subtracting from 90°, and the pair\u2019s two normals always reassemble σ0.' },
    { kind: 'para', text: 'One more generality costs two sentences: the census is SIGNED, so a compression member runs through the same forms with σ0 negative. For a strut carrying σ0 = \u2212200 MPa, the transverse plane reads \u2212200 (compression), the 30° plane reads \u2212150.0000, and the shear read \u2212(100) sin2θ flips sense \u2014 but the MAGNITUDE of the 45° summit is still 100 MPa. That is why the ductile-failure teaching survives compression unchanged: slip still concentrates on the planes nearest 45°, only the slide\u2019s sense reverses. Signs carry the physics; the magnitudes carry the design.' },

    { kind: 'para', text: 'The census also has a symmetry worth naming, because it halves the memorizing. The table\u2019s rows pair up: 30° and 60° carry the SAME shear (86.6025 MPa) while their normals trade (150.0000 against 50.0000, summing to the invariant\u2019s 200); likewise 15° and 75° share 50.0000 MPa of shear with normals 186.6025 and 13.3975. The pairing is sin2(90° − θ) = sin2θ — the doubled angle of a mirror plane lands at the same height of the sine wave. So the plane census needs only half the table plus the law of mirrors; every plane\u2019s twin is found by subtracting from 90°, and the pair\u2019s two normals always reassemble σ0.' },
    { kind: 'para', text: 'One more generality costs two sentences: the census is SIGNED, so a compression member runs through the same forms with σ0 negative. For a strut carrying σ0 = −200 MPa, the transverse plane reads −200 (compression), the 30° plane reads −150.0000, and the shear read −(100) sin2θ flips sense — but the MAGNITUDE of the 45° summit is still 100 MPa. That is why the ductile-failure teaching survives compression unchanged: slip still concentrates on the planes nearest 45°, only the slide\u2019s sense reverses. Signs carry the physics; the magnitudes carry the design.' },

    /* ==================== section 3: bonds and welds ==================== */
    { kind: 'heading', text: 'Bonds, welds and glued joints: the angle decides the demand' },
    { kind: 'para', text: 'The census becomes a design tool the moment a member is made of TWO pieces joined along a plane — a glued scarf joint, a brazed seam, a weld line, a glued lap in a wood specimen. The bond plane is an oblique plane somebody chose, and the census prices exactly what that choice asks of the glue. Bond perpendicular to the axis (θ = 0°): the bond carries the full 200 MPa in pure tension and zero shear — ideal if the glue is strongest in tension, terrible if it is weakest there. Bond at 45°: the demand halves to 100 MPa of tension but adds the PEAK shear of 100 MPa sliding along the seam — ideal for a glue strong in shear, fatal for one weak in it. Most real adhesives and many braze alloys are notably weaker in shear than in tension, and for them the transverse bond is the safe choice; a scarf angle is chosen precisely to walk the demand from the shear column toward the tension column of the census.' },
    { kind: 'figure', caption: 'Figure 3 — the weld-plane census: the same rod, butt-bonded at 0° (pure tension, no shear) and at 45° (the peak shear rides the seam). The bond angle decides whether the glue is pulled or sheared.', svg: somCF3() },
    { kind: 'para', text: 'One more plane belongs in this section: the mirror angle. The census\'s shear read is signed — τ_θ = (σ0/2) sin2θ is POSITIVE for θ between 0° and 90° and NEGATIVE for θ between 90° and 180°. The plane at 45° carries +100 MPa of shear; the plane at 135° carries −100 MPa — same magnitude, opposite sense of slide. The sign is not decoration: it says the material between the two planes is being pushed one way on one face and the other way on its mirror, a pair of arrows rotating the little element between them. Two sections from now, that sign bookkeeping becomes the stress cube\'s grammar; here it simply says that every oblique plane has a twin carrying the same magnitudes with the slide reversed.' },
    { kind: 'callout', tone: 'warn', title: 'Do not confuse the plane\'s angle with the flow\'s angle', text: 'The θ in every formula above measures the PLANE\'s tilt from the transverse plane — not the force\'s angle of attack. The flow stays axial in this whole lesson; only the cut moves. The commonest census slip is reading θ = 30° as "the load attacks at 30°" and pricing a combined-loading problem the lesson never asked for. One flow, many planes: the load never moves, the cut does.' },
    /* ==================== section 4: the perpendicular pair ==================== */
    { kind: 'heading', text: 'The perpendicular pair: two planes that share one flow' },
    { kind: 'para', text: 'Cut the rod at θ and then at θ + 90° — the second plane is perpendicular to the first, and together the two cuts bound a little wedge of the rod. Each plane carries its own read, and the pair is not independent: the perpendicular companion of the 30° plane (which read 150.0000 MPa normal) is the 120° plane, and it reads σ′ = 200 cos²120° = 50.0000 MPa with τ′ = −86.6025 MPa. Two facts leap out. First, the normal reads SUM to 200.0000 MPa — the axial flow itself — for every pair, at every angle: σ + σ′ = σ0 ALWAYS. Second, the shears are exact negatives: τ′ = −τ, the complementary read, each plane\'s slide cancelling its companion\'s. Neither fact is a coincidence; both are the wedge\'s equilibrium, viewed twice.' },
    {
      kind: 'derivation',
      title: 'The invariant, derived in one line each',
      statement: 'Claim: the perpendicular companion at θ + 90° reads σ′ = σ0 sin²θ and τ′ = −τ_θ, whence σ + σ′ = σ0 for every θ.',
      steps: [
        { label: 'The angle shift', explanation: 'Substitute θ + 90° into the closed forms. The cosines turn to sines and the sine of the doubled angle flips sign: cos(θ + 90°) = −sinθ, sin2(θ + 90°) = −sin2θ.' },
        { label: 'The companion\'s normal read', explanation: 'σ′ = σ0 cos²(θ + 90°) = σ0 sin²θ — the mirror of the first plane\'s read: where cos²θ falls, sin²θ rises, and they cross at 0.5 when θ = 45°.' },
        { label: 'The companion\'s shear read', explanation: 'τ′ = (σ0/2) sin2(θ + 90°) = −(σ0/2) sin2θ = −τ — the slide reverses, the mirror-image arrows rotating the element between the planes.' },
        { label: 'The invariant itself', explanation: 'Add the normals: σ0 cos²θ + σ0 sin²θ = σ0 — the Pythagorean identity wearing stress clothes. The flow was always σ0 · A; the two planes merely split the accounting, and the split must reassemble to the whole.' },
      ],
      result: 'Hence $\\sigma_\\theta + \\sigma_{\\theta+90°} = \\sigma_0$ and $\\tau_{\\theta+90°} = -\\tau_\\theta$ — one flow, two planes, the books always balancing.',
    },
    { kind: 'figure', caption: 'Figure 4 — the perpendicular-pair invariant: the 30° plane reads (150.0000, 86.6025), its 120° companion reads (50.0000, −86.6025); the normals sum to 200.0000 always, the shears cancel exactly.', svg: somCF4() },
    { kind: 'example', title: 'Illustration 2 — the perpendicular pair at 25°', steps: [
      'The ask: price the 25° plane and its 115° companion on the witness rod, then check the invariant.',
      'The 25° read: σ = 200 cos²25° = 200 × 0.821394 = 164.2788 MPa; τ = 100 sin50° = 76.6044 MPa.',
      'The companion at 115°: σ′ = 200 sin²25° = 200 × 0.178606 = 35.7212 MPa; τ′ = −76.6044 MPa.',
      'Check the invariant: 164.2788 + 35.7212 = 200.0000 exactly — the normals reassemble the flow.',
      'Check the shear pair: 76.6044 + (−76.6044) = 0 — the complementary reads cancel, the wedge\'s moment balance intact.',
    ], answer: '25°: (164.2788, 76.6044); 115°: (35.7212, −76.6044); σ + σ′ = 200.0000 and τ′ = −τ — the invariant working at an arbitrary angle.' },
    { kind: 'para', text: 'The invariant is more than a check — it is a forecasting tool. If a design needs to know the tension on two perpendicular faces of a glued or welded assembly, one read buys both: measure θ on one plane, and the other plane\'s normal read is σ0 minus it. The crossing point tells its own story too: at θ = 45° the two normal reads are EQUAL (100 and 100) — the angle where the flow\'s accounting is split exactly in half, which is of course the same angle where the shear peaks. Symmetry, summit, invariant: one angle, three facts, all from two closed forms.' },

    /* ==================== section 5: the resultant identity ==================== */
    { kind: 'heading', text: 'The resultant on the plane: a third identity, for free' },
    { kind: 'para', text: 'Normal and shear are components; the FLOW on the plane is their resultant. Square-and-add the two closed forms and the cross terms conspire: σ_θ² + τ_θ² = σ0² cos⁴θ + σ0² sin²θcos²θ = σ0² cos²θ(cos²θ + sin²θ) = σ0² cos²θ. So R = √(σ_θ² + τ_θ²) = σ0 cosθ — the resultant on ANY oblique plane is just the axial stress discounted by one cosine. At 30°: √(150.0000² + 86.6025²) = √30000 = 173.2051 MPa, and σ0 cos30° = 200 × 0.86603 = 173.2051 ✓. The identity doubles as the cheapest error-catcher this lesson owns: any computed pair (σ, τ) that fails to recombine to σ0 cosθ is arithmetically wrong, no matter how plausible the digits look.' },
    { kind: 'example', title: 'Illustration 3 — the resultant identity at 20° on a lighter rod', steps: [
      'The witness: σ0 = 120 MPa, plane at θ = 20°.',
      'The two reads: σ = 120 cos²20° = 120 × 0.883022 = 105.9627 MPa; τ = 60 sin40° = 38.5673 MPa.',
      'The resultant from the components: R = √(105.9627² + 38.5673²) = √12712.2 = 112.7631 MPa.',
      'Check the identity: σ0 cos20° = 120 × 0.939693 = 112.7631 MPa — component square-root and one-cosine shortcut agree to the fourth decimal.',
      'Hence, the census\'s three-layer check: components from the closed forms, resultant from the components, resultant from the identity — all three must name the same digits.',
    ], answer: '(105.9627, 38.5673) MPa with R = 112.7631 = 120 · cos20° — the resultant identity closing the census.' },

    { kind: 'para', text: 'Why one cosine, and not the trade the components suggest? Flow conservation answers: the resultant times the inclined area must reproduce the whole axial flow — R · A_θ = σ0 · A = P — because EVERY plane through the rod, however tilted, carries the same 40 kN; that is what a one-dimensional member means. Divide both sides by A_θ = A/cosθ and R = σ0 cosθ falls out: the “discount” on the resultant is precisely the inclined plane’s area growth, nothing more. The components split the flow; the resultant reunites it; and the reunion is exact on every plane at once. Any (σ, τ) pair that fails to recombine has miscounted the flow — the identity is the census’s conservation law wearing stress clothes.' },

    { kind: 'para', text: 'Why one cosine, and not the trade the components suggest? Flow conservation answers: the resultant times the inclined area must reproduce the whole axial flow \u2014 R \u00b7 A_θ = σ0 · A = P — because EVERY plane through the rod, however tilted, carries the same 40 kN; that is what a one-dimensional member means. Divide both sides by A_θ = A/cosθ and R = σ0 cosθ falls out: the “discount” on the resultant is precisely the inclined plane’s area growth, nothing more. The components split the flow; the resultant reunites it; and the reunion is exact on every plane at once. Any (σ, τ) pair that fails to recombine has miscounted the flow — the identity is the census’s conservation law wearing stress clothes.' },
    /* ==================== section 6: the stress cube ==================== */
    { kind: 'heading', text: 'The stress cube: when the flow stops being one-dimensional' },
    { kind: 'para', text: 'Everything above priced a ONE-flow body: a rod, one axial stress, planes distinguished only by their tilt. General loading breaks the simplicity — a pressure-vessel wall carries normal stresses in two directions at once; a shaft in torsion carries shear on every face; a beam\'s web carries both together. The language for all of them is the stress cube: a vanishingly small cubic element at the point of interest, with a normal stress σ on each of its three face-pairs and two shear components on each pair — nine numbers, written with two-letter subscripts and read by one grammar: the FIRST subscript names the plane the stress acts on, the SECOND names the direction it points. σ_x is the normal on the x-facing planes; τ_xy acts ON the x-plane and points ALONG y; τ_yx acts on the y-plane and points along x.' },
    { kind: 'figure', caption: 'Figure 5 — the stress cube under W7\'s census: σ_x = 120 MPa pulling on the x-faces, τ_xy = 40 MPa sliding along them, with the face census 5 × 5 = 25 mm², normal 3000 N, shear 1000 N, couples 5000 N·mm.', svg: somCF5() },
    {
      kind: 'derivation',
      title: 'Why τ_xy = τ_yx: the moment balance that no convention can escape',
      statement: 'Claim: the two shear components on perpendicular planes through one edge are EQUAL — τ_xy = τ_yx — and the equality is equilibrium, not symmetry taste.',
      steps: [
        { label: 'The cube\'s moment arm', explanation: 'Take a cube of side s = 5 mm with τ_xy on its x-faces and τ_yx on its y-faces. Each shear force is τ × s² = 40 × 25 = 1000 N — the stress spread over the 25 mm² face.' },
        { label: 'The couple on one diagonal', explanation: 'The τ_xy pair on the two x-faces sits s = 5 mm apart, forming a couple of 1000 × 5 = 5000 N·mm trying to spin the cube one way.' },
        { label: 'The counter-couple', explanation: 'The τ_yx pair on the y-faces forms the counter-couple, τ_yx × 25 × 5 N·mm, spinning the cube the other way.' },
        { label: 'The balance', explanation: 'The cube has no size left to hide in and no inertia worth pricing at equilibrium scale: ΣM = 0 demands the couples cancel exactly, hence τ_xy · 25 · 5 = τ_yx · 25 · 5 and the stresses are EQUAL. Only two of the four faces\' shears are independent — the other two follow.' },
      ],
      result: 'Hence $\\tau_{xy} = \\tau_{yx}$ — the complementary-shear law, forcing the nine-component census down to six independent numbers (three normals, three shears).',
    },
    { kind: 'figure', caption: 'Figure 6 — reading the subscripts: σ acts ON the plane named first and points ALONG the direction named second; positive face (outward normal along the +axis) with positive direction makes a positive stress.', svg: somCF6() },
    { kind: 'example', title: 'Illustration 4 — the W7 cube census, priced', steps: [
      'The cube: σ_x = 120 MPa, τ_xy = 40 MPa, side s = 5 mm.',
      'The face areas: s² = 25 mm² on every face of interest.',
      'The normal force on an x-face: 120 × 25 = 3000 N — pulling the cube apart along x.',
      'The shear force per face: 40 × 25 = 1000 N, sliding along the face.',
      'The couples: 1000 N on a 5 mm arm gives 5000 N·mm per pair — and the complementary pair must match it exactly, which prices τ_yx = 40 MPa without ever measuring it.',
    ], answer: 'Face 25 mm²; normal 3000 N, shear 1000 N per face; complementary couples 5000 N·mm equal and opposite — τ_xy = τ_yx enforced by ΣM = 0.' },
    { kind: 'example', title: 'Illustration 5 — the census transfers: a smaller, mixed cube', steps: [
      'The variant: σ_x = 90 MPa, σ_y = −40 MPa (compression on the y-faces), τ_xy = 30 MPa, cube side 4 mm.',
      'The face area: 4 × 4 = 16 mm².',
      'The normal forces: 90 × 16 = 1440 N pulling on the x-faces; −40 × 16 = −640 N pressing ON the y-faces — the sign convention reporting compression honestly.',
      'The shear force: 30 × 16 = 480 N per face, and the couples 480 × 4 = 1920 N·mm must cancel pairwise — τ_yx = 30 MPa follows.',
      'Hence, the same grammar prices any cube: areas, forces, couples, and the complementary law closing the books every time.',
    ], answer: 'Face 16 mm²; forces 1440 N and −640 N normal, 480 N shear; couples 1920 N·mm — the cube census running on a mixed-sign witness.' },
    { kind: 'para', text: 'The complementary-shear law has a counting consequence worth stating: of the nine lettered components, only SIX are independent — three normals (σ_x, σ_y, σ_z) and three shears (τ_xy, τ_yz, τ_zx), their mirrors forced by ΣM = 0. In the commonest engineering situation, PLANE STRESS — thin members whose faces carry no load, like a sheet plate or a vessel wall — the two z-face components vanish as well and the whole state prices with THREE numbers: σ_x, σ_y, τ_xy. The rod of this chapter was plane stress with one of the three zero. Every later chapter that prices a beam’s web, a shaft’s surface or a vessel’s wall is filling in this same three-number form — the cube is not new machinery to learn, it is the one grammar the shelf will keep speaking.' },
    { kind: 'callout', tone: 'insight', title: 'What the cube buys the rest of the book', text: 'The rod\'s plane census was a one-component special case: every oblique read traded σ0 between normal and shear. The cube is the general language — two (plane stress) or three (full 3-D) normal components with their complementary shears, and oblique planes in that world are priced by the same equilibrium logic with more bookkeeping. The bookkeeping\'s crown jewel, Mohr\'s circle — a graphical machine that turns every plane-angle question into a circle walk — waits for its own chapter; this lesson\'s closed forms are its one-dimensional seed.' },
    { kind: 'para', text: 'The chapter\'s arc closes here, and it is worth seeing whole. Lesson 1.1 cut the rod transversely and learned to census internal forces along members. Lesson 1.2 widened the census to shear and bearing on real joints. This lesson slanted the cut and found the trade: normal fading as cos²θ, shear peaking at σ0/2 on the 45° plane, the invariant pinning every perpendicular pair, the cube generalizing the grammar. One method — section, free body, equilibrium — carried all of it; only the surfaces multiplied. The next chapter leaves the cut at a single point and asks what the material DOES with the stress: the strain, the modulus, the honest stress-strain diagram.' },

    /* ==================== quiz ==================== */
    { kind: 'quiz', title: 'Check yourself — 1.3', items: [
      { q: 'The witness rod carries σ0 = 200 MPa on its transverse plane. What does the TRANSVERSE plane itself carry, and why was lesson 1.1\'s read exact?',
        options: ['σ = 200 MPa and τ = 0 — cos²0° = 1 and sin0° = 0, so the transverse plane is the pure-tension read',
          'σ = 200 MPa and τ = 100 MPa — every plane of an axial member shares the peak shear',
          'σ = 100 MPa and τ = 100 MPa — the transverse plane is the 45° plane in disguise',
          'σ = 0 and τ = 0 — the transverse plane is the longitudinal one, carrying nothing',
          'σ = 173.2051 MPa — every read must be discounted by cos30° regardless of the plane'],
        answer: 0,
        explain: 'At θ = 0° the closed forms give σ = 200 cos²0° = 200 and τ = 100 sin0° = 0 — pure tension, which is why 1.1\'s read needed no shear term. B is the 45° read misplaced; C confuses the transverse with the shear summit; D describes the 90° longitudinal plane; E wrongly applies the resultant\'s cosine to the normal read itself.' },
      { q: 'On the same rod, where does the shearing stress peak, and what is its value?',
        options: ['At 0°, where the whole 200 MPa is available to shear',
          'At 90°, where the normal read has faded and shear takes over',
          'At 30°, because the trigonometric functions peak near there',
          'At 60°, the mirror of 30°, where shear exceeds tension',
          'At 45°, where τ = σ0/2 = 100 MPa — the sine of 2θ peaks when 2θ = 90°'],
        answer: 4,
        explain: 'τ_θ = (σ0/2) sin2θ maximizes when 2θ = 90°, i.e. θ = 45°, giving exactly σ0/2 = 100 MPa — the shear summit. A is impossible (sin0° = 0); B is the longitudinal plane\'s zero read; C invents a trigonometry rule; D confuses 60°\'s equal reads (50, 86.6025) with the summit.' },
      { q: 'The longitudinal plane — cut PARALLEL to the axis, θ = 90° — carries:',
        options: ['the full normal stress, 200 MPa, because it is the largest plane',
          'the peak shear, 100 MPa, because it is halfway around the census',
          'σ = 100 MPa and τ = 0, the mirror of the transverse read',
          'σ = 200 MPa and τ = 200 MPa, doubled by the doubled angle',
          'nothing at all — σ = 0 and τ = 0, the sliding-planes fact'],
        answer: 4,
        explain: 'At θ = 90°: σ = 200 cos²90° = 0 and τ = 100 sin180° = 0 — the longitudinal plane carries nothing; the fibres slide past with no resistance called into play. A reverses the physics (bigger area, less flow per unit); B misplaces the summit; C invents a mirror rule; D doubles nothing that can double.' },
      { q: 'The 30° plane reads σ = 150.0000 MPa. What does its perpendicular companion (the 120° plane) read, and what always holds for such a pair?',
        options: ['σ′ = 150.0000 MPa — perpendicular planes always share the normal read',
          'σ′ = 100.0000 MPa — the companion always reads the census\'s mid value',
          'σ′ = −50.0000 MPa — the companion flips the normal\'s sign along with the shear\'s',
          'σ′ = 50.0000 MPa with τ′ = −86.6025 MPa — and σ + σ′ = σ0 = 200.0000 ALWAYS, τ′ = −τ',
          'σ′ = 86.6025 MPa — the companion reads the first plane\'s shear as its normal'],
        answer: 3,
        explain: 'σ′ = σ0 sin²30° = 50.0000 and τ′ = −τ = −86.6025; the invariant σ + σ′ = σ0 holds for every angle, and the complementary shears cancel. A is false (the reads cross only at 45°); B invents a mid-value rule; C flips the shear but wrongly flips the normal too; E swaps the components\' roles.' },
      { q: 'The stress cube shows τ_xy = 40 MPa. What does the moment balance of the cube demand about τ_yx, the shear on the y-plane pointing along x?',
        options: ['τ_yx = −40 MPa — the complementary shear must oppose',
          'τ_yx = 0 — only the subscripted pair exists',
          'τ_yx = 80 MPa — the couple doubles the demand on the companion plane',
          'τ_yx = 40 MPa — the couples 40 × 25 × 5 = 5000 N·mm must cancel, forcing equality',
          'τ_yx is free — the convention may choose either value'],
        answer: 3,
        explain: 'The τ_xy couple (1000 N on a 5 mm arm = 5000 N·mm) and the τ_yx counter-couple must balance: ΣM = 0 forces τ_xy = τ_yx — equilibrium, not taste. A confuses the complementary read\'s sign flip across a single plane with the cube\'s equality law; B erases half the census; D doubles what equality requires; E is the exact opposite of the balance\'s verdict.' },
    ] },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — 1.3 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
      { level: 'L1', questions: [
        { q: 'The witness rod carries σ0 = 200 MPa axial. Price the transverse plane (θ = 0°) with both closed forms.',
          solution: ['Split: substitute θ = 0° into the two closed forms.',
            'Take the normal read: σ = 200 cos²0° = 200 × 1 = 200.0000 MPa.',
            'Check the shear: τ = 100 sin0° = 0.0000 MPa.',
            'So, the transverse plane is the pure-tension read — lesson 1.1\'s number, now with the reason it needed no shear term.'],
          answer: 'σ = 200.0000 MPa, τ = 0 — the transverse plane is the pure-tension read.' },
        { q: 'A rod of transverse area A = 200 mm² is cut at θ = 30° from the cross-section. Compute the inclined plane\'s area.',
          solution: ['Split: the incline lengthens the chord by 1/cosθ.',
            'Take the rule: A_θ = A/cosθ.',
            'Compute: 200/cos30° = 200/0.866025 = 230.9401 mm².',
            'Check the sense: a quarter more material presents itself to the same flow — the stress read must fall accordingly.'],
          answer: 'A_θ = 230.9401 mm² — the slant presents 15.47 percent more area.' },
        { q: 'Price the longitudinal plane (θ = 90°) of the same rod, and state the sliding-planes fact it demonstrates.',
          solution: ['Split: substitute θ = 90°.',
            'Take the normal read: σ = 200 cos²90° = 0.',
            'Check the shear: τ = 100 sin180° = 0.',
            'So, the longitudinal plane carries NOTHING — like a book\'s pages, the fibres slide past with no resistance called into play, which is why wood splits along the grain and straws buckle individually.'],
          answer: 'σ = 0, τ = 0 — the longitudinal plane carries nothing (the sliding-planes fact).' },
      ] },
      { level: 'L2', questions: [
        { q: 'From the theta census table, price the 60° plane of the witness rod and say which demand now dominates.',
          solution: ['Split: closed forms at θ = 60°.',
            'Take the normal: σ = 200 cos²60° = 200 × 0.25 = 50.0000 MPa.',
            'Check the shear: τ = 100 sin120° = 100 × 0.866025 = 86.6025 MPa.',
            'So, shear now dominates — 86.6025 against 50.0000 — the mirror image of the 30° plane, where tension led.'],
          answer: '60°: (50.0000, 86.6025) MPa — shear dominates, the mirror of 30°.' },
        { q: 'A lighter rod carries σ0 = 80 MPa. Price its 45° plane.',
          solution: ['Split: the 45° plane has its own pair of one-line reads.',
            'Take the normal: σ = 80 cos²45° = 80 × 0.5 = 40.0000 MPa.',
            'Check the shear: τ = 40 sin90° = 40.0000 MPa — at 45° both reads equal σ0/2.',
            'So, (40, 40): the summit\'s signature is the tie — σ_θ = τ_θ = σ0/2 at exactly 45°.'],
          answer: '45°: (40.0000, 40.0000) MPa — the reads tie at σ0/2 each.' },
        { q: 'The 30° plane of the witness rod reads σ = 150.0000 MPa. Without recomputing from scratch, price the 120° companion\'s normal read.',
          solution: ['Split: use the perpendicular-pair invariant — the normals reassemble the flow.',
            'Take the invariant: σ + σ′ = σ0 = 200.0000, always.',
            'Compute: σ′ = 200 − 150.0000 = 50.0000 MPa.',
            'Check against the direct form: 200 cos²120° = 200 × 0.25 = 50.0000 ✓ — the invariant and the closed form agree, as they must.'],
          answer: 'σ′ = 50.0000 MPa — one subtraction, by the invariant.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Decompose the witness rod\'s flow on its 30° plane: P = 40 kN, A = 200 mm². Find the inclined area, both force components, and both stress reads.',
          solution: ['Split: components of FORCE first, then divide by the inclined AREA.',
            'Take the area: A_θ = 200/cos30° = 230.9401 mm².',
            'Resolve the flow: normal to the plane P cos30° = 34.641 kN; along the plane P sin30° = 20 kN.',
            'Now, divide: σ = 34641/230.9401 = 150.0000 MPa; τ = 20000/230.9401 = 86.6025 MPa.',
            'Check the closed forms: 200 cos²30° = 150.0000 and 100 sin60° = 86.6025 — wedge equilibrium and formulas agree to the digit.',
            'Hence, the decomposition triangle below, drawn to scale, is the whole computation in one picture.'],
          figures: [{ caption: 'The 30° decomposition to scale: P = 40 kN resolved into the normal 34.641 kN and the shear 20 kN, closing a right-angled triangle, beside the transverse area 200 mm² against the inclined 230.9401 mm² — the reads 150.0000 and 86.6025 MPa.', svg: somCS1() }],
          answer: 'A_θ = 230.9401 mm²; 34.641 kN normal and 20 kN shear; σ = 150.0000 MPa, τ = 86.6025 MPa.' },
        { q: 'A rod carries σ0 = 150 MPa. Price its 30° plane.',
          solution: ['Split: the closed forms, one substitution each.',
            'Take the normal: σ = 150 cos²30° = 150 × 0.75 = 112.5000 MPa.',
            'Check the shear: τ = 75 sin60° = 75 × 0.866025 = 64.9519 MPa.',
            'So, the reads scale linearly with σ0 — the lighter rod\'s 30° plane carries exactly three-quarters of the witness\'s pair (112.5/150 = 64.9519/86.6025 = 0.75).'],
          answer: '30° on σ0 = 150: (112.5000, 64.9519) MPa — the census scales with σ0.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Inverse problem: on the witness rod (σ0 = 200 MPa), a plane is wanted whose shear read is exactly 60 MPa. Find both angles that deliver it.',
          solution: ['Split: run the shear form backwards — an arcsine problem.',
            'Take the form: 60 = 100 sin2θ, so sin2θ = 0.6.',
            'Compute the principal value: 2θ = arcsin0.6 = 36.8699°, hence θ = 18.4349°.',
            'Now, the mirror: sin2θ = 0.6 also at 2θ = 180° − 36.8699° = 143.1301°, hence θ = 71.5651°.',
            'Check both: cos²18.4349° and cos²71.5651° differ (the normal reads are 179.4 and 20.6 MPa scale) — same shear, two very different planes; the pair sums to 90°, the census\'s own symmetry.'],
          answer: 'θ = 18.4349° and 71.5651° — sin2θ = 0.6 has exactly two solutions in 0-90°.' },
        { q: 'The cube census transfers: σ_x = 90 MPa, σ_y = −40 MPa, τ_xy = 30 MPa, cube side 4 mm. Price the face area, all three forces, and the moment-balance couple.',
          solution: ['Split: area first, forces second, couples as the close.',
            'Take the face: 4 × 4 = 16 mm².',
            'Compute the normals: 90 × 16 = 1440 N on the x-faces (tension); −40 × 16 = −640 N on the y-faces (compression, the sign reporting honestly).',
            'Now, the shear: 30 × 16 = 480 N per face.',
            'Check the balance: the couple is 480 × 4 = 1920 N·mm, and the complementary couple must match — τ_yx = 30 MPa follows from ΣM = 0.',
            'Hence, the mixed-sign cube prices exactly like the W7 witness — the grammar is load-independent.'],
          figures: [{ caption: 'The couple census on the 4 mm cube: the 480 N shear pair on a 4 mm arm makes the 1920 N·mm couple, matched exactly by its complementary pair — the moment balance forcing τ_xy = τ_yx = 30 MPa.', svg: somCS2() }],
          answer: 'Face 16 mm²; forces 1440 / −640 / 480 N; couple 1920 N·mm — τ_xy = τ_yx = 30 MPa.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A rod carries σ0 = 120 MPa. Price its 20° plane and verify the resultant identity R = σ0 cosθ.',
          solution: ['Split: components first, resultant second, identity as the check.',
            'Take the reads: σ = 120 cos²20° = 105.9627 MPa; τ = 60 sin40° = 38.5673 MPa.',
            'Compute the resultant: R = √(105.9627² + 38.5673²) = √12712.2 = 112.7631 MPa.',
            'Check the identity: σ0 cos20° = 120 × 0.939693 = 112.7631 MPa — exact agreement.',
            'So, any computed (σ, τ) pair that fails to recombine to σ0 cosθ is wrong, however plausible the digits — the cheapest error-catcher the census owns.'],
          answer: '(105.9627, 38.5673) MPa; R = 112.7631 = 120 cos20° — the identity closing the census.' },
        { q: 'Price the perpendicular pair at 25° on the witness rod (σ0 = 200 MPa) and verify both halves of the invariant.',
          solution: ['Split: the 25° read, then its 115° companion, then the two invariant checks.',
            'Take the 25° read: σ = 200 cos²25° = 164.2788 MPa; τ = 100 sin50° = 76.6044 MPa.',
            'Now, the companion at 115°: σ′ = 200 sin²25° = 35.7212 MPa; τ′ = −76.6044 MPa.',
            'Check the normal invariant: 164.2788 + 35.7212 = 200.0000 — the flow reassembled exactly.',
            'Check the shear pair: 76.6044 + (−76.6044) = 0 — the complementary reads cancel.',
            'Hence, at an arbitrary angle (25°, not a table favorite) both laws hold to the fourth decimal — they are equilibrium, not coincidence.'],
          answer: '25°: (164.2788, 76.6044); 115°: (35.7212, −76.6044); σ + σ′ = 200.0000 and τ′ = −τ.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The two 45°-families: the plane at 45° carries shear +100 MPa and the plane at 135° carries −100 MPa (both with σ = 100). Explain what the SIGN of the shear records physically, why a bond that must resist shear should never sit at 45°, and how the census\'s sign bookkeeping scales up to the stress cube\'s τ_xy = τ_yx law.',
          solution: ['Split the sign: τ_θ = (σ0/2) sin2θ is positive on 0-90° and negative on 90-180° — the magnitude is the slide\'s size, the sign is its SENSE.',
            'Now, the physical read: on the 45° plane the material above the plane slides one way relative to the material below; on the 135° plane the slide reverses — the pair of arrows would spin the little element between them. Sign records rotation sense, and that is why it survives every transformation: the wedge\'s moment balance would catch a wrong sign instantly.',
            'Take the bond design: a shear-limited bond avoids 45° because there τ = σ0/2 = 100 MPa is the PEAK — the worst plane in the census for a glue weak in shear; the transverse bond carries τ = 0, and intermediate angles walk the demand down the sine curve toward safety.',
            'Check the scale-up: the same moment-balance logic, run on the 3-D cube with lever arms s on two perpendicular face pairs, is what forces τ_xy = τ_yx — the 45° lesson\'s sign discipline becomes the cube\'s complementary-shear law; neither is a convention, both are ΣM = 0.',
            'So, the honest close: signs are physics (rotation sense), 45° is the shear summit (avoid it for shear-limited bonds, seek it when testing shear strength), and the bookkeeping that kept the wedge honest is the same bookkeeping that makes the nine-component cube legal.'],
          answer: 'The shear\'s sign records the slide\'s sense (the 45°/135° pair spin the element oppositely); shear-limited bonds avoid 45° because τ = σ0/2 peaks there; and the same moment-balance logic forces τ_xy = τ_yx on the cube — sign bookkeeping is equilibrium, scaled up.' },
      ] },
    ] },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'stress-the-concept',
  title: 'Stress: the Concept',
  summary:
    'Internal forces revealed by sectioning; normal, shear and bearing stress with their units and sign conventions; stress on an oblique plane under axial loading; the components of stress under general loading; analysis versus design as two honest postures; and the design considerations that turn a stress into a dimension.',
  status: 'complete',
  lessons: [lessonSom101, lessonSom102, lessonSom103],
  plannedLessons: [],
}
