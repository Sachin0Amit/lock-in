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
