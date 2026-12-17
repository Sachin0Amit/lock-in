import type { Block, Lesson } from '../../../src/data/library/types'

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
  b.push(somAArrow(bx, y - 26, bx + 34, y - 26, c101.amber, 2.4)); b.push(somATxt(bx + 44, y - 22, '40 kN', 11, c101.amber, 'start', '700'))
  b.push(somAArrow(cx, y - 26, cx - 34, y - 26, c101.amber, 2.4)); b.push(somATxt(cx - 44, y - 22, '10 kN', 11, c101.amber, 'end', '700'))
  // section dots A B C D
  for (const [px, nm] of [[ax, 'A'], [bx, 'B'], [cx, 'C'], [dx, 'D']] as [number, string][]) {
    b.push(somADot(px, y + 13, c101.ink, 3.4))
    b.push(somATxt(px, y + 44, nm, 12, c101.ink, 'middle', '700'))
  }
  b.push(somADim(ax, y + 58, bx, y + 58, 'AB', c101.mid))
  b.push(somADim(bx, y + 58, cx, y + 58, 'BC', c101.mid))
  b.push(somADim(cx, y + 58, dx, y + 58, 'CD', c101.mid))
  b.push(somATxt(146, y - 44, 'R_D = 5 kN leftward on the bar', 10.5, c101.teal, 'middle'))
  // the N-diagram: baseline zero, +25 / -15 / -5 steps
  const gy = 210, x0 = ax, x1 = bx, x2 = cx, x3 = dx, s = 3.4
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
  b.push(somATxt(300, gy - 25 * s - 24, 'jumps exactly at the loads — flat between them', 10.5, c101.mid))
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
  for (const [px, py, nm] of [[ax, ay + 22, 'A'], [bx, by + 24, 'B'], [cx, cy - 14, 'C']] as [number, number, string][]) {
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
  b.push(somATxt(ox - 24, oy + 16, '12² + 20.7846² = 576 = 24² — the triangle is right-angled', 10.5, c101.tealInk, 'middle', '700'))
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
    [70, 60, 'load', c101.amber], [192, 60, 'free body', c101.ink],
    [330, 60, 'internal force N', c101.ink], [498, 60, 'stress σ = N/A', c101.teal],
  ]
  for (const [x, y, label, col] of chips) {
    const wpx = Math.max(58, label.length * 8.2 + 22)
    b.push(somARect(x, y, wpx, 34, c101.white, col, 2.2, 17))
    b.push(somATxt(x + wpx / 2, y + 21.5, label, 11.5, col, 'middle', '700'))
  }
  b.push(somAArrow(132, 77, 190, 77, c101.mid, 1.8))
  b.push(somAArrow(290, 77, 328, 77, c101.mid, 1.8))
  b.push(somAArrow(462, 77, 496, 77, c101.mid, 1.8))
  // the allowance terminal
  b.push(somARect(430, 150, 160, 34, c101.white, c101.green, 2.2, 17))
  b.push(somATxt(510, 171.5, 'allowance σ_allow', 11.5, c101.green, 'middle', '700'))
  b.push(somAArrow(520, 94, 516, 148, c101.mid, 1.8))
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
