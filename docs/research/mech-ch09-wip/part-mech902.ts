/* part-mech902 — seat 9.2 'Linear and Angular Impulse-Momentum' (ENG RUN 16, orchestrator-writes).
 * The 10-fire empty-death wall (this seat died empty at launch for the 10th consecutive
 * time) triggers the pointer's standing fallback law: orchestrator-writes. Every number
 * rides the 148 GREEN pins of scripts/pin_check_mech9.py at the pinned rounding exactly.
 * Helper family mech9B (disjoint from mech9A/mech8A/mech8B/mech7A/mech7B), palette c92
 * value-identical to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness,
 * figure, quiz item and exercise below is OUR OWN. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c92 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f92 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech9BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech9BTxt = (x: number, y: number, s: string, size = 13, color = c92.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f92}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech9BLine = (x1: number, y1: number, x2: number, y2: number, color = c92.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech9BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech9BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech9BPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech9BDot = (x: number, y: number, color = c92.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech9BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c92.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech9BArrow = (x1: number, y1: number, x2: number, y2: number, color = c92.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech9BHatch = (x: number, y: number, w: number, color = c92.mid): string => {
  const out: string[] = [mech9BLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech9BLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech9BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c92.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech9BTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : mech9BTxt(mx, my - off, label, 11.5, color)
  return mech9BLine(x1, y1, x2, y2, color, 1.2) + mech9BDot(x1, y1, color, 2.2) + mech9BDot(x2, y2, color, 2.2) + lbl
}
const mech9BBadge = (x: number, y: number, label: string, fill = c92.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech9BTxt(x, y + 4.5, label, 11, c92.white, 'middle', '700')
}
const mech9BPill = (x: number, y: number, label: string, fill = c92.panel, ink = c92.tealInk): string => {
  const wpx = label.length * 6.6 + 18
  return `<rect x="${x}" y="${y - 10}" width="${wpx}" height="20" rx="10" fill="${fill}"/>` +
    mech9BTxt(x + wpx / 2, y + 4.5, label, 10.5, ink, 'middle', '600')
}
const mech9BZone = (x: number, y: number, w: number, h: number, fill: string, op = 0.35): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${op}"/>`

/* ============ figure builders (computed from the pinned bank) ============ */
/* F1 — W1: the catch pulse. The F-t rectangle-average read beside the true
 * pulse: J = 4 N·s is the AREA, and the equal-area rectangle stands at
 * F_avg = 26.6667 N over 0.15 s. 1 N = 2.2 px, 0.05 s = 60 px. */
const mech9BF1 = (): string => {
  const b: string[] = []
  const x0 = 70, y0 = 210
  b.push(mech9BLine(x0, y0, x0 + 320, y0, c92.ink, 2.2))
  b.push(mech9BLine(x0, y0 - 66, x0, y0 + 8, c92.ink, 1.6))
  // the true pulse: a hump peaking at ~53 N mid-catch (schematic, unlabelled scale)
  b.push(`<path d="M ${x0} ${y0} C ${x0 + 60} ${y0 - 100}, ${x0 + 150} ${y0 - 100}, ${x0 + 210} ${y0}" fill="none" stroke="${c92.teal}" stroke-width="2.6"/>`)
  b.push(mech9BZone(x0, y0 - 40, 210, 40, c92.teal, 0.25))
  b.push(mech9BTxt(x0 + 105, y0 - 108, 'the true pulse (a glove\'s give, recorded)', 11, c92.teal))
  // equal-area rectangle
  const rx = x0 + 250, rw = 60, rh = 40
  b.push(mech9BRect(rx, y0 - rh, rw, rh, c92.amber, c92.amber, 1.6, 3))
  b.push(mech9BTxt(rx + rw / 2, y0 - rh - 10, 'F_avg', 11, c92.amber))
  b.push(mech9BDim(rx, y0 + 16, rx + rw, y0 + 16, '0.15 s', c92.mid, 14))
  b.push(mech9BTxt(x0 + 105, y0 + 40, 'areas ARE the impulses', 11.5, c92.mid))
  b.push(mech9BBadge(580, 110, 'J = 4 N·s', c92.teal))
  b.push(mech9BTxt(580, 146, '0.16 kg × 25 m s⁻¹ = Δp', 11.5, c92.mid))
  b.push(mech9BTxt(580, 168, 'F_avg = 26.6667 N', 12.5, c92.tealInk, 'middle', '700'))
  b.push(mech9BTxt(580, 190, 'the glove asks the ledger, not the pulse', 11, c92.mid))
  return mech9BSvg(740, 280, 'The catch pulse of a cricket ball: the force time hump and its equal area rectangle at the average force of twenty six point six six six seven newtons over fifteen hundredths of a second', b.join(''))
}
/* F2 — W2: the F = 60t ramp. Triangle base 2 s, height 120 N; J = 120 N·s.
 * 1 s = 130 px, 1 N = 0.9 px. */
const mech9BF2 = (): string => {
  const b: string[] = []
  const x0 = 70, y0 = 210, base = 260
  b.push(mech9BLine(x0, y0, x0 + base + 40, y0, c92.ink, 2.2))
  b.push(mech9BLine(x0, y0 - 130, x0, y0 + 8, c92.ink, 1.6))
  b.push(mech9BPoly([[x0, y0], [x0 + base, y0], [x0 + base, y0 - 108]], c92.amber, c92.amber, 1.2))
  b.push(mech9BLine(x0, y0, x0 + base, y0 - 108, c92.amber, 2.6))
  b.push(mech9BTxt(x0 + base, y0 - 118, 'F(2) = 120 N', 11.5, c92.amber))
  b.push(mech9BTxt(x0 + base + 12, y0 + 4, '2 s', 11.5, c92.mid, 'start'))
  b.push(mech9BTxt(x0 + base / 2 + 20, y0 - 40, 'J = ½ × 120 × 2', 11.5, c92.amber, 'start', '700'))
  b.push(mech9BTxt(x0 + base / 2 + 20, y0 - 20, '  = 120 N·s', 11.5, c92.amber, 'start', '700'))
  b.push(mech9BBadge(580, 110, 'J = 120 N·s', c92.amber))
  b.push(mech9BTxt(580, 146, 'm = 40 kg from rest', 11.5, c92.mid))
  b.push(mech9BTxt(580, 190, 'v = 3 m s⁻¹', 12.5, c92.tealInk, 'middle', '700'))
  b.push(mech9BTxt(580, 212, 'the area IS the momentum change', 11, c92.mid))
  return mech9BSvg(740, 280, 'The force time ramp growing linearly to one hundred twenty newtons over two seconds; the triangular area of one hundred twenty newton seconds is the momentum change', b.join(''))
}
/* F3 — W3: the brake ramp. omega(t) from 30 to 0 in 12.5 s under M = 6;
 * the swept-angle area 187.5 rad shaded. 1 s = 17 px, 1 rad/s = 3.4 px. */
const mech9BF3 = (): string => {
  const b: string[] = []
  const x0 = 70, y0 = 200, base = 212
  const h = 102
  b.push(mech9BLine(x0, y0, x0 + base + 46, y0, c92.ink, 2.2))
  b.push(mech9BLine(x0, y0 - h - 14, x0, y0 + 8, c92.ink, 1.6))
  b.push(mech9BPoly([[x0, y0 - h], [x0 + base, y0]], c92.red, c92.red, 1.2))
  b.push(mech9BLine(x0, y0 - h, x0 + base, y0, c92.red, 2.6))
  b.push(mech9BTxt(x0, y0 - h - 8, 'ω₀ = 30 rad s⁻¹', 11.5, c92.red, 'start'))
  b.push(mech9BDim(x0, y0 + 16, x0 + base, y0 + 16, 't_stop = 12.5 s', c92.mid, 16))
  b.push(mech9BTxt(x0 + base / 2, y0 - 58, 'the swept angle', 11, c92.amber, 'middle', '700'))
  b.push(mech9BTxt(x0 + base / 2, y0 - 38, 'θ = ½ × 30 × 12.5', 11, c92.amber, 'middle', '700'))
  b.push(mech9BBadge(580, 110, 'θ = 187.5 rad', c92.amber))
  b.push(mech9BTxt(580, 146, 'I = 2.5 kg·m², M = 6 N·m', 11.5, c92.mid))
  b.push(mech9BTxt(580, 168, 't_stop = Iω/M = 12.5 s', 11.5, c92.mid))
  b.push(mech9BTxt(580, 200, 'the ramp area prices the stop', 11, c92.mid))
  return mech9BSvg(740, 260, 'The angular brake ramp: the flywheel spinning at thirty radians per second stops in twelve point five seconds under a six newton metre brake, sweeping one hundred eighty seven point five radians', b.join(''))
}
/* F4 — W4: the two-cart separation ledger. Before: coupled 200 kg at 3;
 * after: A (120) at 1.8, B (80) at 4.8. p = 600 both sides; ΔK = 216 J. */
const mech9BF4 = (): string => {
  const b: string[] = []
  const y0 = 120
  // before panel
  b.push(mech9BRect(70, y0, 70, 40, c92.panel, c92.ink, 2.2))
  b.push(mech9BRect(146, y0, 50, 40, c92.panel, c92.ink, 2.2))
  b.push(mech9BTxt(105, y0 + 25, '120 kg', 10.5))
  b.push(mech9BTxt(171, y0 + 25, '80 kg', 10.5))
  b.push(mech9BPoly([[136, y0 - 6], [140, y0 + 2], [132, y0 + 2]], c92.amber, c92.amber, 1))
  b.push(mech9BLine(70, y0 + 52, 196, y0 + 52, c92.mid, 1.6))
  b.push(mech9BArrow(196, y0 + 20, 250, y0 + 20, c92.teal, 2.2))
  b.push(mech9BTxt(226, y0 - 6, '3.0 m s⁻¹', 11, c92.teal))
  b.push(mech9BTxt(133, y0 + 82, 'BEFORE: p = 200 × 3.0 = 600 N·s', 11.5, c92.ink, 'middle', '700'))
  // after panel
  const yA = 196
  b.push(mech9BRect(70, yA, 70, 40, c92.panel, c92.ink, 2.2))
  b.push(mech9BRect(330, yA, 50, 40, c92.panel, c92.ink, 2.2))
  b.push(mech9BTxt(105, yA + 25, '120 kg', 10.5))
  b.push(mech9BTxt(355, yA + 25, '80 kg', 10.5))
  b.push(mech9BArrow(196, yA + 20, 146, yA + 20, c92.amber, 2.2))
  b.push(mech9BTxt(150, yA - 6, '1.8', 11, c92.amber, 'end'))
  b.push(mech9BArrow(380, yA + 20, 430, yA + 20, c92.green, 2.2))
  b.push(mech9BTxt(405, yA - 6, '4.8 m s⁻¹', 11, c92.green))
  b.push(mech9BLine(70, yA + 52, 470, yA + 52, c92.mid, 1.6))
  b.push(mech9BTxt(270, yA + 82, 'AFTER: 120 × 1.8 + 80 × 4.8 = 216 + 384 = 600 N·s', 11.5, c92.ink, 'middle', '700'))
  b.push(mech9BBadge(580, 110, 'p = 600 N·s kept', c92.teal))
  b.push(mech9BTxt(580, 146, 'the spring\'s 216 J release:', 11.5, c92.mid))
  b.push(mech9BTxt(580, 168, 'K 900 → 1116 J, priced honestly', 11.5, c92.mid))
  return mech9BSvg(740, 300, 'The two cart separation ledger: before, two hundred kilograms coupled at three metres per second; after, one hundred twenty at one point eight and eighty at four point eight with momentum kept', b.join(''))
}
/* F5 — W5: the turntable capture. Disc I = 1.2 at ω = 9; clay 0.4 drops at
 * r = 0.5; after: ω = 8.30769. The H ledger and the −3.7385 J loss priced. */
const mech9BF5 = (): string => {
  const b: string[] = []
  const cx = 200, cy = 160, R = 86
  b.push(mech9BCirc(cx, cy, R, c92.panel, c92.ink, 2.6))
  b.push(mech9BArc(cx, cy, 46, (30 * Math.PI) / 180, (150 * Math.PI) / 180, c92.amber, 2.4))
  b.push(mech9BArrow(cx + 46 * Math.cos((150 * Math.PI) / 180), cy - 46 * Math.sin((150 * Math.PI) / 180), cx + 46 * Math.cos((150 * Math.PI) / 180) - 4, cy - 46 * Math.sin((150 * Math.PI) / 180) + 12, c92.amber, 1.8))
  b.push(mech9BTxt(cx + 66, cy + 20, 'ω = 9', 12, c92.amber, 'start', '700'))
  b.push(mech9BDot(cx + 42, cy - 42, c92.orange, 5))
  b.push(mech9BArrow(cx + 42, cy - 96, cx + 42, cy - 52, c92.orange, 2.2))
  b.push(mech9BTxt(cx + 54, cy - 84, 'clay 0.4 kg', 11, c92.orange, 'start'))
  b.push(mech9BTxt(cx + 54, cy - 102, 'lands at r = 0.5 m', 11, c92.mid, 'start'))
  b.push(mech9BCirc(cx + 42, cy - 42, 8, c92.orange, '', 0))
  b.push(mech9BTxt(cx, cy + R + 30, 'I: 1.2 → 1.3 kg·m²', 12, c92.ink))
  b.push(mech9BBadge(580, 110, 'ω = 8.30769 rad s⁻¹', c92.teal))
  b.push(mech9BTxt(580, 146, 'H = 10.8 N·m·s, kept', 11.5, c92.mid))
  b.push(mech9BTxt(580, 168, 'K: 48.6 → 44.8615 J', 11.5, c92.mid))
  b.push(mech9BTxt(580, 200, 'loss −3.7385 J priced', 12.5, c92.red, 'middle', '700'))
  return mech9BSvg(740, 300, 'The turntable capture: a disc of inertia one point two spinning at nine radians per second catches four tenths kilogram of clay at half a metre radius and slows to eight point three zero seven six nine', b.join(''))
}
/* F6 — W6: the impact register. Left: the drop-rebound ladder (2.0 m →
 * 1.28 m, e = 0.8). Right: the two-body before/after bars (2 kg at 5 on
 * 3 kg at rest; after 0.5 and 3.0; loss 11.25 J). */
const mech9BF6 = (): string => {
  const b: string[] = []
  const gy = 214
  // drop-rebound ladder
  b.push(mech9BLine(60, gy, 320, gy, c92.ink, 2.2))
  b.push(mech9BHatch(60, gy, 260))
  b.push(mech9BDim(80, gy - 116, 80, gy, 'h₀ = 2.0 m', c92.mid, 16))
  b.push(mech9BCirc(80, gy - 116, 12, c92.amber, c92.ink, 1.6))
  b.push(mech9BArrow(80, gy - 96, 80, gy - 18, c92.red, 2.2))
  b.push(mech9BTxt(96, gy - 52, 'v_in = 6.2642', 11, c92.red, 'start'))
  b.push(mech9BDim(160, gy - 74, 160, gy, 'h₁ = 1.28 m', c92.teal, 16))
  b.push(mech9BCirc(160, gy - 74, 12, c92.teal, c92.ink, 1.6))
  b.push(mech9BArrow(160, gy - 56, 160, gy - 96, c92.teal, 2.2))
  b.push(mech9BTxt(176, gy - 74, 'v_out = 5.0113', 11, c92.teal, 'start'))
  b.push(mech9BTxt(210, gy - 122, 'e = √(h₁/h₀) = 0.8', 12, c92.ink, 'middle', '700'))
  // two-body bars
  const bx = 420
  b.push(mech9BTxt(bx + 60, 34, 'the two-body ledger (e = 0.5)', 12, c92.ink, 'middle', '700'))
  b.push(mech9BRect(bx, 48, 90, 26, c92.amber, c92.ink, 1.6, 4))
  b.push(mech9BTxt(bx + 45, 65, '2 kg', 11, c92.ink))
  b.push(mech9BRect(bx + 120, 48, 130, 26, c92.panel, c92.ink, 1.6, 4))
  b.push(mech9BTxt(bx + 185, 65, '3 kg at rest', 11, c92.mid))
  b.push(mech9BArrow(bx + 96, 61, bx + 116, 61, c92.amber, 2))
  b.push(mech9BTxt(bx + 106, 44, '5', 10.5, c92.amber))
  b.push(mech9BTxt(bx, 92, 'BEFORE: p = 10 N·s, K = 25 J', 11, c92.mid, 'start'))
  b.push(mech9BRect(bx + 10, 110, 34, 26, c92.amber, c92.ink, 1.6, 4))
  b.push(mech9BTxt(bx + 27, 127, '2', 10.5, c92.ink))
  b.push(mech9BRect(bx + 90, 110, 60, 26, c92.teal, c92.ink, 1.6, 4))
  b.push(mech9BTxt(bx + 120, 127, '3 kg', 10.5, c92.ink))
  b.push(mech9BTxt(bx + 10, 152, 'AFTER: 0.5 and 3.0 m s⁻¹ — p = 10 kept, K = 13.75 J, loss 11.25 J', 10.5, c92.mid, 'start'))
  b.push(mech9BBadge(580, 200, 'e = |sep| / |appr|', c92.green))
  b.push(mech9BTxt(580, 232, 'elastic e = 1 · plastic e = 0', 11, c92.mid))
  return mech9BSvg(740, 260, 'The impact register: the drop rebound ladder pricing e as zero point eight, and the two body collision ledger before and after with the energy loss priced', b.join(''))
}
/* Solution figures — L4-1 the turntable variant, L5-2 the two-body impact. */
const mech9BSol1 = (): string => {
  const b: string[] = []
  const cx = 150, cy = 120, R = 62
  b.push(mech9BCirc(cx, cy, R, c92.panel, c92.ink, 2.4))
  b.push(mech9BDot(cx, cy, c92.ink, 4))
  b.push(mech9BArc(cx, cy, 34, (40 * Math.PI) / 180, (140 * Math.PI) / 180, c92.amber, 2.2))
  b.push(mech9BTxt(cx + 40, cy + 30, 'ω = 6', 11.5, c92.amber, 'start', '700'))
  b.push(mech9BPoly([[cx + 12, cy - R - 6], [cx + 20, cy - R + 8], [cx + 4, cy - R + 8]], c92.orange, c92.orange, 1))
  b.push(mech9BTxt(cx + 30, cy - R - 4, 'arms in: I = 2.0', 10.5, c92.orange, 'start'))
  b.push(mech9BTxt(cx + 30, cy - R + 26, 'arms out: I = 1.4? no — arms in shrink I', 10.5, c92.mid, 'start'))
  b.push(mech9BBadge(490, 96, 'H = 12 kept', c92.teal))
  b.push(mech9BTxt(490, 128, 'ω: 6 → 12/1.4 = 8.5714 rad s⁻¹', 11.5, c92.tealInk, 'start'))
  b.push(mech9BTxt(490, 152, 'K: 36 → 51.43 J — the rider\'s muscles', 11, c92.mid, 'start'))
  b.push(mech9BTxt(490, 172, 'paid the rise, priced honestly', 11, c92.mid, 'start'))
  return mech9BSvg(740, 210, 'The turntable variant solution figure: the rider pulling arms in shrinks the inertia from two point zero to one point four and the spin rises to eight point five seven one four', b.join(''))
}
const mech9BSol2 = (): string => {
  const b: string[] = []
  const y0 = 96
  b.push(mech9BTxt(240, 30, '1.5 kg at 4 m s⁻¹ → 2.5 kg at rest, e = 0.6', 12, c92.ink, 'middle', '700'))
  b.push(mech9BRect(120, y0, 62, 30, c92.amber, c92.ink, 1.8, 4))
  b.push(mech9BTxt(151, y0 + 19, '1.5 kg', 10.5, c92.ink))
  b.push(mech9BRect(260, y0, 78, 30, c92.panel, c92.ink, 1.8, 4))
  b.push(mech9BTxt(299, y0 + 19, '2.5 kg', 10.5, c92.mid))
  b.push(mech9BArrow(196, y0 + 15, 250, y0 + 15, c92.amber, 2.2))
  b.push(mech9BTxt(223, y0 - 8, '4', 11, c92.amber))
  b.push(mech9BTxt(240, y0 + 56, 'BEFORE: p = 6 N·s · K = 12 J', 11, c92.mid))
  const y1 = 150
  b.push(mech9BRect(120, y1, 20, 26, c92.amber, c92.ink, 1.8, 4))
  b.push(mech9BTxt(130, y1 - 8, '0', 10.5, c92.red, 'middle', '700'))
  b.push(mech9BRect(200, y1, 40, 26, c92.teal, c92.ink, 1.8, 4))
  b.push(mech9BTxt(220, y1 + 17, '2.5', 10, c92.ink))
  b.push(mech9BArrow(252, y1 + 13, 300, y1 + 13, c92.teal, 2.2))
  b.push(mech9BTxt(276, y1 - 8, '2.4 m s⁻¹', 10.5, c92.teal))
  b.push(mech9BTxt(240, y1 + 50, 'AFTER: v_A = 0 (stops dead), v_B = 2.4 — p = 6 kept', 11, c92.mid))
  b.push(mech9BTxt(240, y1 + 72, 'K = 7.2 J · loss 4.8 J (40%) — e = 0.6 honest', 11, c92.red, 'middle', '700'))
  return mech9BSvg(740, 250, 'The two body impact solution figure: the one point five kilogram ball stops dead and the two point five kilogram ball leaves at two point four metres per second', b.join(''))
}

/* ==================== opening ==================== */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'The time engine of kinetics' },
  { kind: 'para', text: 'Chapter 9\'s first half traded Newton\'s instants for energy\'s endpoints; this lesson trades them for a different currency — TIME. The energy engine priced a force against DISTANCE and went blind to when; the impulse engine prices a force against TIME and goes blind to where. What survives is the momentum ledger: J = ∫F dt = Δp for the linear story, ∫M dt = ΔH for the rotational one. Where the force\'s history is a given function of time, the engine integrates it; where the history is UNKNOWABLE — the half-second chaos inside a collision — the engine\'s conservation forms price the outcome without ever needing the pulse.' },
  { kind: 'para', text: 'The chapter\u2019s three engines also divide the LABOR inside a single body\u2019s story. A ball\u2019s flight against drag can be sliced honestly: Newton prices the instant-by-instant curve of the trajectory, energy prices the speed at any HEIGHT (the F-x book), impulse prices the speed at any TIME (the F-t book) \u2014 and the three answers must agree wherever their questions overlap. When they disagree, one of the books was kept with the wrong force census. That mutual audit is the quiet discipline underneath every verification this library runs: engines are cheapest when they check each other.' },
  { kind: 'callout', tone: 'insight', title: 'The tie-back to ch.8', text: 'Seat 8.2 read a spinning flywheel\'s angular momentum and previewed the brake question "when does it stop?" — the answer needed the impulse route this lesson formalizes. Seat 8.2\'s clay capture conserved angular momentum and priced the kinetic loss; this lesson\'s W5 runs the same audit with the impulse engine\'s language, then adds the restitution register 8.2 had no room for.' },
]

/* ==================== section 1 — impulse and the linear theorem ==================== */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: '1. Impulse: the force-time product' },
  { kind: 'para', text: 'Impulse is to force what work is to displacement — the accumulated product, this time over the clock. A constant force F acting for a duration t delivers J = F·t; a varying force delivers J = ∫F dt, the area under the force-time curve. The units are newton-seconds, and the theorem they serve is the mirror of the work-energy row: J = Δp, the impulse equals the CHANGE OF LINEAR MOMENTUM. Where energy integrated Newton along the path, impulse integrates Newton along the time: m·dv/dt = F becomes m·dv = F·dt becomes m·v₂ − m·v₁ = J.' },
  { kind: 'para', text: 'The theorem\'s most useful face is the AVERAGE-FORCE read. Any pulse, however wild its shape, is equivalent — for momentum purposes — to a flat rectangle of the same area standing at the average force: F_avg = J/t. The glove catching the hard ball never records a flat force, but the hand\'s designer, the exam problem and the safety engineer all read the same ledger: the average load over the contact time, and the peak that rides above it.' },
  { kind: 'example', title: 'W1 — the catch, priced by the ledger', steps: [
    'A 0.16 kg cricket ball arrives at 25 m s⁻¹ and is brought to rest in 0.15 s. The momentum change: Δp = m·Δv = 0.16 × 25 = 4 N·s (the sign set by the catch\'s direction).',
    'The impulse the glove delivered: J = 4 N·s — no pulse shape needed, the ledger only counts the area.',
    'The average force: F_avg = J/t = 4 / 0.15 = 26.6667 N. The PEAK rode higher — the pulse\'s hump — but the momentum row never needed it.',
    'The honest boundary: the glove\'s cushioning exists to stretch t and lower F_avg. Same 4 N·s of momentum change, gentler ledger — the physics behind every cricketer\'s soft hands.',
  ], answer: 'J = 4 N·s; F_avg = 26.6667 N. (pin-check: pin_check_mech9 92 W1)' },
  { kind: 'para', text: 'The safety register is where this row earns its keep in practice. The momentum change of a 60 kg occupant stopping from 15 m s⁻¹ is fixed — 900 N·s, non-negotiable, the same whether the stop takes ten metres of crumple or one tenth of a second of windshield. What the DESIGN varies is the TIME, and the average force follows: 0.5 s of controlled deformation prices the same ledger at 1800 N; 0.02 s against rigid steel prices it at 45,000 N. Every crumple zone, airbag and helmet is an argument about stretching t — the physics is the one row this lesson has already stated.' },
  { kind: 'figure', caption: 'Figure 1 — W1: the catch pulse and its equal-area rectangle. The ledger counts the area (J = 4 N·s); the average force 26.6667 N over 0.15 s stands in for the wild true pulse.', svg: mech9BF1() },
  { kind: 'para', text: 'The theorem\'s two halves deserve their own sentence each. The LEFT half — the impulse — belongs to the world outside the body: every force the environment applies, integrated over the clock, signs included. The RIGHT half — the momentum change — belongs to the body\'s state, and it is read identically before and after: compute m·v at each endpoint, subtract. The discipline that makes impulse rows trustworthy is endpoint hygiene: fix a positive direction FIRST, carry every velocity\'s sign in that convention, and let the algebra keep the books. A catch, a kick and a recoil all run the same row; only the signs differ.' },
  { kind: 'para', text: 'A worked boundary closes the row\'s sight. The impulse ledger prices the WHOLE contact interval — but it cannot split the interval: ask "what is the ball\'s speed a third of the way into the catch?" and the average-force rectangle cannot answer, because the true pulse\'s early shape differs from its average. Newton\'s rows price any instant; the energy row prices any position; the impulse row prices the endpoints of TIME. The three engines\' sights tile mechanics without overlapping: the craft is asking each question in the currency its engine trades.' },
  { kind: 'callout', tone: 'warn', title: 'Impulse is a vector; work is a scalar', text: 'The two engines differ in what they remember. Work adds algebraically in every direction (a scalar row); impulse keeps the DIRECTION of the momentum change (a vector row). In 1-D the sign convention carries it; in 2-D collisions the x and y rows are written separately. Mixing the two engines\' books — adding impulse magnitudes like energies — is the classic corruption.' },
]

/* ==================== section 2 — the pulse ledger ==================== */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: '2. The pulse ledger: areas under F-t curves' },
  { kind: 'para', text: 'When the force is a GIVEN function of time, the impulse row is an integral — and like all the chapter\'s integrals, it is a shape on a graph. A force that ramps linearly F = 60t (newtons, at t in seconds) from zero over two seconds draws a triangle: base 2 s, height F(2) = 120 N. The area — the impulse — is ½ × 120 × 2 = 120 N·s. A 40 kg cart starting from rest takes the whole ledger: v = J/m = 120/40 = 3 m s⁻¹.' },
  { kind: 'para', text: 'The two areas of this chapter now stand side by side, and comparing them is the formulation census\'s first lesson. The F-x area (work) prices ENERGY — it forgets time entirely. The F-t area (impulse) prices MOMENTUM — it forgets distance entirely. The same cart pushed by the same engine answers "how fast after 2 seconds?" by impulse in one row, while "how far did it travel?" needs the kinematics of the velocity history. Force as a function of position → the energy engine; force as a function of time → the impulse engine; the graph tells you which book to open.' },
  { kind: 'example', title: 'W2 — the ramp-driven cart', steps: [
    'The motor\'s force ramps F(t) = 60t N from switch-on. At t = 2 s the force reads F = 120 N.',
    'Impulse by the area: J = ½ × base × height = ½ × 2 × 120 = 120 N·s. (Equivalently ∫₀² 60t dt = 30t² |₀² = 120.)',
    'The 40 kg cart from rest: Δp = J → 40v = 120 → v = 3 m s⁻¹.',
    'The honest audit: nothing here priced the DISTANCE travelled (the energy engine\'s currency) or the peak load\'s fatigue consequence — the row did exactly what impulse rows do, no more.',
  ], answer: 'J = 120 N·s; v = 3 m s⁻¹. (pin-check: pin_check_mech9 92 W2)' },
  { kind: 'figure', caption: 'Figure 2 — W2: the ramp ledger. The triangular F-t area is the 120 N·s impulse; the 40 kg cart reads v = 3 m s⁻¹ from one row.', svg: mech9BF2() },
  { kind: 'para', text: 'Impulse rows also retire the kinematics middleman. Newton\'s route to the cart\'s speed after a ramp-force push would integrate the acceleration twice — acceleration, then velocity, then position — three tables of numbers where the ledger needs one area. The energy route, for its part, would need the position history of the force (F as a function of WHERE the cart is), which a motor\'s programmed ramp simply is not. The impulse row is not a shortcut AROUND mechanics; it is the honest row for the species of problem the other two engines cannot even address.' },
  { kind: 'callout', tone: 'exam', title: 'The pulse-shape traps', text: 'Exams price three pulse shapes and one trap. Rectangles: J = F·t. Triangles: J = ½·F_peak·t (the peak, NOT the average of the endpoints — the triangle\'s average is half the peak). Trapezoids: ½(F₁ + F₂)·t. The trap: reading the SIGNED area — a force that reverses direction mid-pulse subtracts from the ledger after the crossing. Sketch first, sum signed areas second.' },
]

/* ==================== section 3 — the angular impulse-momentum ==================== */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: '3. The angular ledger: ∫M dt = ΔH' },
  { kind: 'para', text: 'Rotate the whole story by ninety degrees and it serves the spin. The angular impulse of a couple M acting for time t is ∫M dt; the angular momentum it changes is H = Iω (about the fixed axis, on the symmetry register ch.8 built). The angular impulse-momentum theorem reads ∫M dt = ΔH = I·Δω. Chapter 8\'s brake backread — "given ω and I, the braking torque" — was this theorem used in reverse; the time form makes the clock explicit: t_stop = I·ω₀ / M for a constant brake.' },
  { kind: 'example', title: 'W3 — the flywheel\'s stop, priced in time', steps: [
    'A flywheel of I = 2.5 kg·m² spins at ω₀ = 30 rad s⁻¹. A brake couple of 6 N·m opposes it. The angular momentum bank: H₀ = Iω₀ = 75 N·m·s.',
    'The stop time: the brake empties the bank at 6 N·m·s⁻¹ — t_stop = H₀/M = 75/6 = 12.5 s. (Chapter 8\'s backread priced the SAME ledger in force language: α = M/I, ω(t) = ω₀ − αt.)',
    'The swept angle: ω falls linearly from 30 to 0, so the angle is the ramp\'s area: θ = ½ × 30 × 12.5 = 187.5 rad.',
    'The identity, verified: θ = H₀²/(2MI) = 75²/(2 × 6 × 2.5) = 187.5 ✓ — the same number the ENERGY engine would have handed (M·θ = ½Iω₀², work against the brake). Three engines, one stop, each row its own currency.',
  ], answer: 't_stop = 12.5 s; θ = 187.5 rad. (pin-check: pin_check_mech9 92 W3)' },
  { kind: 'figure', caption: 'Figure 3 — W3: the brake ramp. ω falls linearly from 30 to 0 in 12.5 s; the shaded ramp area is the 187.5 rad swept on the way to rest.', svg: mech9BF3() },
  { kind: 'para', text: 'The angular row\'s reach extends past single flywheels to any rigid assembly about a fixed axis: a drum winding a cable (the cable\'s tension acts as a couple through the drum\'s radius), a door closing on its hinge under a spring closer, a grinding wheel spun up by a belted pulley. In each, the same two moves serve: bank the system\'s inertia about the axis (sum the I\'s of every part locked together), then run the fill-or-empty ledger ∫M dt against it. The chapter\'s exercises price the drum and the rotor exactly this way — and the Newton cross-check (α = M/I, constant) agrees line for line whenever the couple is constant.' },
  { kind: 'callout', tone: 'insight', title: 'Why the ramp area is exact', text: 'Under a CONSTANT brake torque the angular deceleration is constant (α = M/I), so ω(t) is a straight line and the swept angle is EXACTLY the triangular area — no trapezoid-approximation honesty needed. The same exactness held for W2\'s ramp force (constant jerk). The ledger\'s geometry is exact whenever the driving history is linear; the exam\'s curves are chosen to keep it so.' },
]

/* ==================== section 4 — conservation of linear momentum ==================== */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: '4. When the ledger closes itself: linear conservation' },
  { kind: 'para', text: 'Strip the external forces from a system and the impulse row closes into conservation: ΣF_ext = 0 → Δp_total = 0. The system\'s total linear momentum is CONSTANT — not approximately, exactly — no matter how violently the parts shove each other, because every internal push appears twice (once on each body, opposite) and cancels in the sum. The separated carts, the recoiling rifle, the exploding shell: all read the same closed ledger.' },
  { kind: 'para', text: 'The conservation\'s fine print is the SYSTEM definition, and it is worth its own audit line. Conservation holds for the TOTAL of whatever bodies you include — so the craft is drawing the boundary wide enough that every shove between the bodies is internal. The carts\' spring: internal (it pushes both carts). The track\'s friction: external (it touches the carts from outside) — hence the frictionless-track clause in every separation problem, or the honest admission that p leaks at μmg per second. The Earth itself is the final member of every vertical ledger; gravity\'s pulls between the parts cancel inside the boundary, which is why a falling body\u2019s problem books momentum only when the Earth is counted in.' },
  { kind: 'example', title: 'W4 — the two carts\' separation', steps: [
    'Carts A (120 kg) and B (80 kg) roll coupled at 3.0 m s⁻¹; a compressed spring between them releases and they part company on frictionless track.',
    'The bank: p_before = (120 + 80) × 3.0 = 600 N·s. Horizontal external force: none (level track) — the ledger closes.',
    'After the separation A rides at 1.8 m s⁻¹. Conservation: 120 × 1.8 + 80 × v_B = 600 → v_B = 384/80 = 4.8 m s⁻¹.',
    'The energy audit, priced honestly: K_before = ½ × 200 × 9 = 900 J; K_after = ½ × 120 × 3.24 + ½ × 80 × 23.04 = 194.4 + 921.6 = 1116 J. The RISE of 216 J is the spring\'s stored energy released — momentum conservation says nothing about K, and the +216 J is where the spring\'s work went.',
  ], answer: 'v_B = 4.8 m s⁻¹; p = 600 N·s kept; K rose 216 J (the spring\'s release). (pin-check: pin_check_mech9 92 W4)' },
  { kind: 'figure', caption: 'Figure 4 — W4: the two-cart separation. The p = 600 N·s ledger closes on both panels; the spring\'s 216 J release rides the KE rise, priced honestly.', svg: mech9BF4() },
  { kind: 'para', text: 'The separation ledger also teaches what NOT to ask. The problem gave A\'s outgoing speed and asked B\'s — one unknown, one conservation row. When TWO unknowns ride one closed ledger (both outgoing speeds unknown, no spring energy given), the row alone cannot close: a second, independent account is needed — the spring\'s stored energy priced, or the impact\'s restitution coefficient, or an external measurement. The census\'s discipline is recognizing which ledgers are closed (conservation applies, no unknowns beyond the row) and which are open (conservation applies, but the row cannot finish alone). The impact section\'s two-row solve is the standing answer to the open case.' },
  { kind: 'callout', tone: 'warn', title: 'Momentum conservation does NOT conserve energy', text: 'The single most corrupted sentence in elementary mechanics. Momentum conservation needs ONLY zero external force; the kinetic energy is free to rise (springs, explosions — internal stored energy released) or fall (sticking captures — the inelastic loss). The two ledgers have different custodians: p answers to Newton\'s third law, K answers to the work-energy book of section 9.1. Keep both, price each.' },
]

/* ==================== section 5 — conservation of angular momentum ==================== */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: '5. When the ledger closes itself: angular conservation' },
  { kind: 'para', text: 'The rotational twin closes identically: ΣM_ext = 0 about the axis → H_total = ΣIω is CONSTANT. The turntable rider pulling arms in, the figure skater\'s spin, the captain\'s walk that leans the ship — all ride the same closed ledger: shrink the system\'s inertia about the axis and the angular velocity rises in exact compensation. Chapter 8\'s clay capture previewed it; here the ledger is run with the impulse engine\'s full ritual — including the kinetic-energy audit that conservation never promised.' },
  { kind: 'example', title: 'W5 — the capture, priced honestly', steps: [
    'A disc of I = 1.2 kg·m² spins freely at ω = 9 rad s⁻¹. A 0.4 kg wad of clay drops vertically and sticks at r = 0.5 m from the axis (zero tangential speed of its own).',
    'The bank: H = Iω = 1.2 × 9 = 10.8 N·m·s. The clay\'s landing force is internal to the disc+clay system; the axle\'s moment about its own axis is zero. The ledger closes.',
    'After: I_new = 1.2 + m·r² = 1.2 + 0.4 × 0.25 = 1.3 kg·m². Conservation: ω_new = 10.8/1.3 = 8.30769 rad s⁻¹.',
    'The KE audit: before ½ × 1.2 × 81 = 48.6 J; after ½ × 1.3 × 8.30769² = 44.8615 J. The LOSS of 3.7385 J is the capture\'s inelastic cost — the clay\'s slam bought spin-down, and the heat is priced. Same ritual as 8.2\'s capture: H kept, K not, the difference honest.',
  ], answer: 'ω_new = 8.30769 rad s⁻¹; the loss −3.7385 J priced. (pin-check: pin_check_mech9 92 W5)' },
  { kind: 'figure', caption: 'Figure 5 — W5: the turntable capture. H = 10.8 N·m·s kept while I grows 1.2 → 1.3; the spin falls to 8.30769 rad s⁻¹ and the 3.7385 J loss is priced.', svg: mech9BF5() },
  { kind: 'para', text: 'The rider\'s KE rise repays a second look, because it is the audit\'s most instructive entry. Pulling arms inward does positive work AGAINST the spin\'s own centrifugal pull — the muscles haul mass toward the axis against an outward tendency — and that work is banked as extra kinetic energy. Nothing external donated it: the axle carries no moment about itself, no motor runs. The ledger\'s lesson is that kinetic energy is NOT a conserved quantity even on the cleanest spin — it answers to work done, and work was done, internally. The same physics prices the neutron star\'s spin-up as it shrinks; the campus turntable and the collapsing star run one ledger.' },
  { kind: 'callout', tone: 'theorem', title: 'The capture law, stated', text: 'For ANY capture on a free spin (clay, ring, rider, clutch plate): H_before = H_after decides the final ω, and the KE difference decides the heat. The clutch register — two spinning bodies of DIFFERENT ω coupled on one axis — is the same ledger: H₁ + H₂ kept, the speed difference paid in the plates\' friction.' },
]

/* ==================== section 6 — impact and the census ==================== */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: '6. Impact preliminaries and the formulation census' },
  { kind: 'para', text: 'A collision is the impulse engine\'s home ground: the forces are enormous, brief and unknowable — no pulse shape will ever be recorded — yet the OUTCOME is priced exactly by two ledgers. First, momentum: the total p of the colliding pair is conserved through the impact (the contact forces are internal). Second, the restitution register: the coefficient of restitution e — the ratio of the SEPARATION speed to the APPROACH speed along the contact normal — prices how much of the approach\'s kinetic energy survives. e = 1 is the elastic pole (K conserved); e = 0 is the plastic pole (the bodies couple and K takes the maximum honest loss); real impacts live between.' },
  { kind: 'example', title: 'W6 — the two registers priced', steps: [
    'The drop-rebound register: a ball dropped from h₀ = 2.0 m rebounds to h₁ = 1.28 m. Impact speed √(2gh₀) = 6.2642 m s⁻¹; rebound speed √(2gh₁) = 5.0113 m s⁻¹. The ratio IS the coefficient: e = 5.0113/6.2642 = 0.8 — equivalently e = √(h₁/h₀), the ladder law.',
    'The two-body register: A (2 kg) at 5 m s⁻¹ overtakes B (3 kg) at rest, e = 0.5. Momentum: 2 × 5 = 2v_A + 3v_B. Restitution: v_B − v_A = e × 5 = 2.5 (B pulls away at half the approach).',
    'Solve the pair: v_A = (mA·u − mB·e·u)/(mA + mB) = (10 − 7.5)/5 = 0.5 m s⁻¹; v_B = 0.5 + 2.5 = 3.0 m s⁻¹.',
    'The KE audit: 25 J before → ½ × 2 × 0.25 + ½ × 3 × 9 = 13.75 J after. The loss of 11.25 J is e\'s honest price — e = 0.5 took it, and the ledger shows exactly where mechanics books the crash.',
  ], answer: 'e = 0.8 (drop); v_A = 0.5, v_B = 3.0 m s⁻¹, loss 11.25 J (two-body). (pin-check: pin_check_mech9 92 W6)' },
  { kind: 'para', text: 'The e register earns its place by being MEASURABLE on both sides of the equation. Drop a ball, measure two heights, take a square root — the coefficient is priced from the object\'s own behavior, no lab force-plate needed. The ladder law h₁ = e²h₀ then predicts every later bounce: after two bounces the ball stands at e⁴h₀, after n bounces the ball stands at $e^{2n}h_0$ of the drop height — a geometric ladder that the e = 0.8 ball walks down from 2.0 m through 1.28 and 0.8192 toward rest. The exam register prices the ladder\'s early rungs exactly this way; the honest boundary is that e itself drifts with speed for real materials, so the register is read per-bounce, not assumed constant forever.' },
  { kind: 'figure', caption: 'Figure 6 — W6: the impact registers. The drop-rebound ladder prices e = 0.8; the two-body ledger hands 0.5 and 3.0 m s⁻¹ with the 11.25 J loss priced.', svg: mech9BF6() },
  { kind: 'para', text: 'The two-row solve deserves its worked ritual, because it is the template every collision exam question follows. Row one — momentum — is written from the SYSTEM before and after, no e anywhere in it. Row two — restitution — is written from the CONTACT: the separation speed equals e times the approach speed along the line of impact, and e arrives either as data or as a register read (the drop ladder). Two rows, two unknowns, linear algebra closes. The perfectly-plastic special case collapses the pair into one row (v_A = v_B = the common velocity) and hands the MAXIMUM honest loss; the perfectly-elastic special case lets K serve as the second row instead of e. Between the poles, e is the honest dial.' },
  { kind: 'para', text: 'The chapter closes on the formulation census, now complete. Three engines, three currencies: ENERGY prices speed from position and pays with the F-x area; IMPULSE prices momentum from the clock and pays with the F-t area; NEWTON prices directions and accelerations instant by instant. The hammer-pile question shows all three in one honest sequence: the hammer\'s fall from 1.5 m is ENERGY (impact speed √(2gh) = 5.4249 m s⁻¹); the hammer-pile contact is IMPULSE (momentum conserved through an unknowable pulse); the pile\'s drive against resistance R is WORK against a distance (R = mgh/s = 49,050 N for a 0.12 m drive). No engine could price the whole problem alone — the craft is the relay, each runner taking its own leg.' },
  { kind: 'para', text: 'One professional note closes the lesson. Real pile drivers, real bumpers and real crash barriers live BELOW the ideal ledgers this chapter priced — restitution below the nameplate, resistance above the constant, drives scattering around the mean. The engineering habit the census builds is not blind faith in one engine\'s number but the relay\'s CROSS-CHECK: price the same event two honest ways where possible, and let disagreement name the modelling gap. The W3 stop verified three engines to the same 187.5 rad; the L6 monster prices three legs that must sum to one ledger. Agreement is the audit; disagreement is the next question.' },
  { kind: 'callout', tone: 'theorem', title: 'The census, complete', text: 'Speed-vs-position: energy. Velocity-vs-time or outcome-of-collision: impulse. Direction, acceleration, individual forces: Newton. The GATE register\'s exam problems are built to test the RELAY — one problem, two or three engines, each leg priced where it is honest. The L6 exercise is the template.' },
]

/* ==================== terms + formulas ==================== */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'impulse', def: 'J = ∫F dt — the accumulated force-time product; the area under the F-t curve; equals the momentum change.' },
    { term: 'linear momentum', def: 'p = mv; the quantity impulse changes and conservation protects.' },
    { term: 'impulse-momentum theorem', def: 'J = m·Δv: Newton\'s second law integrated over time — the endpoints kept, the path forgotten.' },
    { term: 'average force', def: 'F_avg = J/t: the flat rectangle whose area equals the true pulse\'s; the safety engineer\'s read.' },
    { term: 'angular impulse', def: '∫M dt — the couple-time product; empties or fills the angular momentum bank.' },
    { term: 'angular momentum', def: 'H = Iω about the fixed axis (symmetry register); conserved when the external moment vanishes.' },
    { term: 'conservation of momentum', def: 'Zero external force/moment → p (or H) of the system is constant; internal shoves cancel in pairs.' },
    { term: 'impact', def: 'A brief collision with unknowable force history; outcomes priced by momentum plus restitution.' },
    { term: 'coefficient of restitution', def: 'e = separation speed / approach speed along the contact normal; 1 elastic, 0 plastic.' },
    { term: 'formulation census', def: 'The relay rule: energy for position questions, impulse for time and collision questions, Newton for directions — one problem, several legs.' },
  ] },
]
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'Impulse-momentum theorem', latex: 'J = \\int F\\, dt = m \\Delta v', note: 'The F-t area IS the momentum change.' },
  { kind: 'formula', name: 'Average force', latex: 'F_{\\text{avg}} = \\frac{J}{t}', note: 'The equal-area rectangle\'s height.' },
  { kind: 'formula', name: 'Angular impulse-momentum', latex: '\\int M \\, dt = I \\Delta \\omega', note: 'The rotational twin; the brake\'s stop time Iω₀/M.' },
  { kind: 'formula', name: 'Linear conservation', latex: '\\sum F_{\\text{ext}} = 0 \\Rightarrow p_{\\text{total}} = \\text{const}', note: 'Internal forces cancel in pairs.' },
  { kind: 'formula', name: 'Angular conservation', latex: '\\sum M_{\\text{ext}} = 0 \\Rightarrow \\sum I \\omega = \\text{const}', note: 'The capture and clutch ledgers.' },
  { kind: 'formula', name: 'Restitution register', latex: 'e = \\frac{v_{\\text{sep}}}{v_{\\text{appr}}}', note: 'Along the contact normal; e = √(h₁/h₀) for drops.' },
  { kind: 'formula', name: 'Two-body impact row', latex: 'm_A u_A + m_B u_B = m_A v_A + m_B v_B', note: 'Momentum kept through ANY impact; e prices the split.' },
]

/* ==================== quiz ==================== */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 9.2', items: [
    {
      q: 'A 0.16 kg ball at 25 m s⁻¹ is caught and held in 0.15 s. What does the impulse-momentum theorem hand the catcher?',
      options: [
        'J = 4 N·s and F_avg = 26.6667 N — the ledger counts the pulse\'s area',
        'J = 0.024 N·s — momentum times time',
        'J = 4 J of energy absorbed by the glove',
        'F_avg = 166.7 N — the mass divided by the contact time',
        'Nothing — impulse needs the exact pulse shape first',
      ],
      answer: 0,
      explain: 'J = Δp = 0.16 × 25 = 4 N·s; the average force is the equal-area rectangle F_avg = J/t = 26.6667 N. The theorem needs only the endpoints — the pulse shape never enters.',
    },
    {
      q: 'The F-t graph of a kick is a triangle peaking at 200 N over 0.1 s. The impulse delivered reads:',
      options: [
        '20 N·s — base times peak',
        '10 N·s — half the base-peak area, because the force ramps through the triangle',
        '40 N·s — peak times twice the base',
        '2 N·s — the average of the endpoints',
        'Undetermined without the kick\'s mass',
      ],
      answer: 1,
      explain: 'The triangular pulse\'s impulse is its area: ½ × 0.1 × 200 = 10 N·s. The peak alone (20 N·s) double-counts; the trap is forgetting the ½ that the ramp\'s growth earns.',
    },
    {
      q: 'The angular impulse-momentum theorem prices a flywheel brake. Given I = 2.5 kg·m², ω₀ = 30 rad s⁻¹, brake couple 6 N·m, the stop time reads:',
      options: [
        't = 12.5 s — the bank H = 75 N·m·s emptied at 6 N·m·s⁻¹ per second',
        't = 30/6 = 5 s — the spin over the torque',
        't = 75 s — the angular momentum over the mass',
        't = 2.4 s — the inertia over the torque',
        't = 62.5 s — the swept angle over the torque',
      ],
      answer: 0,
      explain: 'The bank is H₀ = Iω₀ = 75 N·m·s; the brake empties it at 6 N·m·s⁻¹; t_stop = 75/6 = 12.5 s. The swept angle (187.5 rad) is a DIFFERENT currency — the ramp area, not the time.',
    },
    {
      q: 'Two coupled carts separate on a frictionless track via an internal spring. Which sentence prices the event honestly?',
      options: [
        'Momentum AND kinetic energy are both conserved, because the track is frictionless',
        'Kinetic energy is conserved; momentum falls by the spring\'s impulse',
        'Neither is conserved — the spring is a source of both',
        'Momentum is conserved; the kinetic energy RISES by exactly the spring\'s released energy',
        'Momentum is conserved only if the carts have equal masses',
      ],
      answer: 3,
      explain: 'Zero external horizontal force closes the p ledger exactly. The spring is an internal ENERGY source: K rises by its release (the W4 audit: 900 → 1116 J, +216 J). Frictionless helps energy, but momentum never needed friction at all.',
    },
    {
      q: 'A ball drops from 2.0 m and rebounds to 0.5 m. The coefficient of restitution reads:',
      options: [
        'e = 0.25 — the height ratio directly',
        'e = 0.75 — the average of the speeds',
        'e = 1.0 — energy is conserved in a bounce',
        'e = 4.0 — the inverse height ratio',
        'e = 0.5 — the square root of the height ratio',
      ],
      answer: 4,
      explain: 'The speeds carry the square root: e = √(h₁/h₀) = √0.25 = 0.5. The height ratio alone double-counts the free-fall square; and K is NOT conserved — e = 0.5 took its honest share.',
    },
  ] },
]

/* ==================== exercises ==================== */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Practice — 9.2 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'A 20 kg cart starts from rest; a steady 85 N push acts for 1.6 s on a frictionless floor. Find the impulse and the final speed.',
        solution: ['Split: constant force, constant direction — the rectangle read.',
          'Take: J = F·t = 85 × 1.6 = 136 N·s.',
          'So: Δp = J → 20v = 136 → v = 6.8 m s⁻¹.',
          'Check: ½ × 20 × 6.8² = 462.4 J, and the work row would agree (85 × s over the same interval) ✓.',
          'Hence: J = 136 N·s; v = 6.8 m s⁻¹.'],
        answer: 'J = 136 N·s; v = 6.8 m s⁻¹ (pin-check: pin_check_mech9 92ex L1q1)' },
      { q: 'A 0.145 kg baseball arrives at 38 m s⁻¹ and is stopped by the mitt in 0.12 s. Find the impulse and the average force.',
        solution: ['Split: the ledger counts the momentum change, whatever the pulse.',
          'Take: J = m·Δv = 0.145 × 38 = 5.51 N·s.',
          'So: F_avg = J/t = 5.51 / 0.12 = 45.917 N.',
          'Check: the peak rode above 45.917 N — the mitt\'s job is stretching t to keep that peak survivable ✓.',
          'Hence: J = 5.51 N·s; F_avg = 45.917 N.'],
        answer: 'J = 5.51 N·s; F_avg = 45.917 N (pin-check: pin_check_mech9 92ex L1q2)' },
      { q: 'A 900 kg boat\'s thrust fades linearly from 400 N to 200 N over 5.0 s (still water, drag neglected). Find the impulse and the speed gained from rest.',
        solution: ['Split: a trapezoid pulse — the area read.',
          'Take: J = ½(400 + 200) × 5 = 1500 N·s.',
          'So: v = J/m = 1500 / 900 = 1.6667 m s⁻¹.',
          'Check: the average thrust 300 N for 5 s gives the same ledger ✓.',
          'Hence: J = 1500 N·s; v = 1.6667 m s⁻¹.'],
        answer: 'J = 1500 N·s; v = 1.6667 m s⁻¹ (pin-check: pin_check_mech9 92ex L1q3)' },
    ] },
    { level: 'L2', questions: [
      { q: 'A flywheel of I = 4.0 kg·m² spins at 22 rad s⁻¹ under a constant 8 N·m brake couple. Find the stop time.',
        solution: ['Split: the bank is H₀ = Iω₀.',
          'Take: H₀ = 4.0 × 22 = 88 N·m·s.',
          'So: t_stop = H₀/M = 88 / 8 = 11 s.',
          'Check: the swept angle would read θ = ½ × 22 × 11 = 121 rad — a different currency, priced by the ramp ✓.',
          'Hence: t_stop = 11 s.'],
        answer: 't_stop = 11 s (pin-check: pin_check_mech9 92ex L2q1)' },
      { q: 'A rotor of I = 1.5 kg·m² starts from rest under a 9 N·m drive couple for 4.0 s. Find the angular momentum banked and the final ω.',
        solution: ['Split: the drive fills the bank at 9 N·m·s⁻¹ per second.',
          'Take: H = ∫M dt = 9 × 4 = 36 N·m·s.',
          'So: ω = H/I = 36 / 1.5 = 24 rad s⁻¹.',
          'Check: the energy row would read W = M·θ with θ = ½ × 24 × 4 = 48 rad → W = 432 J = ½ × 1.5 × 576 ✓.',
          'Hence: H = 36 N·m·s; ω = 24 rad s⁻¹.'],
        answer: 'H = 36 N·m·s; ω = 24 rad s⁻¹ (pin-check: pin_check_mech9 92ex L2q2)' },
      { q: 'A drum of I = 2.0 kg·m² (from rest) is driven by a 12 N·m couple for 3.0 s. Find the final angular speed.',
        solution: ['Split: the same fill-ledger as L2-2.',
          'Take: H = 12 × 3 = 36 N·m·s.',
          'So: ω = H/I = 36 / 2.0 = 18 rad s⁻¹.',
          'Check: α = M/I = 6 rad s⁻² constant → ω = αt = 18 ✓ — the Newton route agrees.',
          'Hence: ω = 18 rad s⁻¹.'],
        answer: 'ω = 18 rad s⁻¹ (pin-check: pin_check_mech9 92ex L2q3)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Carts A (90 kg) and B (60 kg) roll coupled at 2.4 m s⁻¹ on a frictionless track; an internal spring separates them. After, A rides at 3.6 m s⁻¹ forward. Find B\'s speed and the KE change.',
        solution: ['Split: the horizontal ledger closes (no external force).',
          'Take: p_before = 150 × 2.4 = 360 N·s.',
          'So: 90 × 3.6 + 60 × v_B = 360 → v_B = (360 − 324)/60 = 0.6 m s⁻¹ forward.',
          'Check the energy honestly: K_before = ½ × 150 × 5.76 = 432 J; K_after = ½ × 90 × 12.96 + ½ × 60 × 0.36 = 583.2 + 10.8 = 594 J. The RISE of 162 J is the spring\'s release ✓.',
          'Hence: v_B = 0.6 m s⁻¹; ΔK = +162 J (the spring\'s own ledger).'],
        answer: 'v_B = 0.6 m s⁻¹; ΔK = +162 J (pin-check: pin_check_mech9 92ex L3q1)' },
      { q: 'A 5.5 kg rifle fires a 0.02 kg bullet at 380 m s⁻¹. Find the recoil speed.',
        solution: ['Split: pre-shot everything rests; the explosion is internal.',
          'Take: p_before = 0 = 0.02 × 380 + 5.5 × v_r (signs: the rifle recoils opposite).',
          'So: |v_r| = 7.6 / 5.5 = 1.3818 m s⁻¹.',
          'Check: K_after = ½ × 0.02 × 380² + ½ × 5.5 × 1.3818² = 1444 + 5.25 J — the powder\'s chemical ledger, priced ✓.',
          'Hence: recoil 1.3818 m s⁻¹ opposite the bullet.'],
        answer: 'v_r = 1.3818 m s⁻¹ (pin-check: pin_check_mech9 92ex L3q2)' },
    ] },
    { level: 'L4', questions: [
      { q: 'A turntable rider spins at 6 rad s⁻¹ with arms out (I = 2.0 kg·m²); pulling the arms in shrinks the inertia to 1.4 kg·m². Find the new spin and the KE change.',
        solution: ['Split: no external moment about the axle — the ledger closes.',
          'Take: H = 2.0 × 6 = 12 N·m·s, kept.',
          'So: ω_new = 12 / 1.4 = 8.5714 rad s⁻¹.',
          'Check the KE honestly: before ½ × 2.0 × 36 = 36 J; after ½ × 1.4 × 8.5714² = 51.43 J. The RISE of 15.43 J is the rider\'s own muscles working against the spin ✓.',
          'Hence: ω_new = 8.5714 rad s⁻¹; K rose 15.43 J — paid by the rider, priced by the audit.'],
        answer: 'ω_new = 8.5714 rad s⁻¹; ΔK = +15.43 J (pin-check: pin_check_mech9 92ex L4q1)',
        figures: [{ caption: 'The turntable variant: arms in, I shrinks 2.0 → 1.4, the spin rises to 8.5714 rad s⁻¹; the KE rise is the rider\'s muscle work.', svg: mech9BSol1() }] },
      { q: 'A clutch couples a disc (I = 0.9 kg·m², spinning at 12 rad s⁻¹) to a ring (I = 0.6 kg·m², at 4 rad s⁻¹) on one axle. Find the common final ω and the KE lost.',
        solution: ['Split: the clutch plates\' friction is internal; the axle carries no moment about itself.',
          'Take: H = 0.9 × 12 + 0.6 × 4 = 10.8 + 2.4 = 13.2 N·m·s.',
          'So: ω_common = 13.2 / (0.9 + 0.6) = 8.8 rad s⁻¹.',
          'Check the KE: before ½ × 0.9 × 144 + ½ × 0.6 × 16 = 64.8 + 4.8 = 69.6 J; after ½ × 1.5 × 77.44 = 58.08 J. The LOSS of 11.52 J is the plates\' slip heat ✓.',
          'Hence: ω = 8.8 rad s⁻¹; loss 11.52 J — the clutch-capture register.'],
        answer: 'ω = 8.8 rad s⁻¹; loss 11.52 J (pin-check: pin_check_mech9 92ex L4q2)' },
    ] },
    { level: 'L5', questions: [
      { q: 'A ball drops from 1.8 m and rebounds with e = 0.75. Find the rebound height and the impact/rebound speeds.',
        solution: ['Split: the ladder law e = √(h₁/h₀) reads backwards for heights.',
          'Take the impact speed: v_in = √(2 × 9.81 × 1.8) = 5.9427 m s⁻¹.',
          'So: v_out = e × v_in = 0.75 × 5.9427 = 4.457 m s⁻¹.',
          'Check: h₁ = v_out²/(2g) = 19.865/19.62 = 1.0125 m, and e = √(1.0125/1.8) = 0.75 ✓.',
          'Hence: h₁ = 1.0125 m; v_in = 5.9427, v_out = 4.457 m s⁻¹.'],
        answer: 'h₁ = 1.0125 m; v_in = 5.9427 m s⁻¹; v_out = 4.457 m s⁻¹ (pin-check: pin_check_mech9 92ex L5q1)' },
      { q: 'A 1.5 kg ball at 4 m s⁻¹ strikes a 2.5 kg ball at rest head-on with e = 0.6. Find both outgoing speeds and the KE loss.',
        solution: ['Split: two rows — momentum kept, restitution priced.',
          'Take momentum: 1.5 × 4 = 1.5 v_A + 2.5 v_B → 6 = 1.5 v_A + 2.5 v_B.',
          'So restitution: v_B − v_A = e × u = 0.6 × 4 = 2.4.',
          'Solve: substitute v_B = v_A + 2.4 → 6 = 4 v_A + 6 → v_A = 0, v_B = 2.4 m s⁻¹ — the striker stops DEAD.',
          'Check the KE: 12 J before → ½ × 2.5 × 5.76 = 7.2 J after; the loss 4.8 J (40 percent) is e\'s honest price ✓.',
          'Hence: v_A = 0; v_B = 2.4 m s⁻¹; loss 4.8 J.'],
        answer: 'v_A = 0; v_B = 2.4 m s⁻¹; loss 4.8 J (pin-check: pin_check_mech9 92ex L5q2)',
        figures: [{ caption: 'The two-body impact: the striker stops dead and the target leaves at 2.4 m s⁻¹; momentum kept, K down 4.8 J.', svg: mech9BSol2() }] },
    ] },
    { level: 'L6', questions: [
      { q: 'A 400 kg hammer drops 1.5 m onto a pile and drives it 0.12 m per blow against a constant resistance R. Price the fall, the impact and the drive — naming the engine for each leg.',
        solution: ['Split: three legs, three engines — the census relay.',
          'Take the fall (ENERGY): v = √(2gh) = √(2 × 9.81 × 1.5) = 5.4249 m s⁻¹.',
          'So the impact (IMPULSE): the hammer-pile contact conserves momentum through an unknowable pulse — no pulse shape needed, the outcome row is the ledger.',
          'The drive (WORK against resistance): the hammer\'s banked energy mgh = R × s → R = 400 × 9.81 × 1.5 / 0.12.',
          'Check: R = 5886 / 0.12 = 49,050 N — and the pile driver\'s plate would read exactly this average load ✓.',
          'Hence: v_impact = 5.4249 m s⁻¹; R = 49,050 N — energy for the fall, impulse for the instant, work for the drive.'],
        answer: 'v_impact = 5.4249 m s⁻¹; R = 49,050 N (pin-check: pin_check_mech9 92ex L6q1)' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech902: Lesson = {
  id: 'mech-impulse-momentum',
  number: '9.2',
  title: 'Linear and Angular Impulse-Momentum',
  concepts: ['impulse', 'linear momentum', 'impulse-momentum theorem', 'angular impulse', 'angular momentum', 'conservation of momentum', 'rigid-body momentum', 'impact', 'coefficient of restitution', 'formulation census'],
  objectives: [
    'Read impulse as the F-t area and run the theorem J = m·Δv: the W1 catch priced J = 4 N·s and F_avg = 26.6667 N without ever recording the pulse.',
    'Price given force histories by their areas: the W2 ramp (F = 60t over 2 s) hands J = 120 N·s and the 40 kg cart reads v = 3 m s⁻¹ in one row.',
    'Carry the angular ledger ∫M dt = ΔH: the W3 flywheel\'s bank 75 N·m·s empties in t_stop = 12.5 s while the ramp area prices the swept θ = 187.5 rad — the identity H²/(2MI) verified.',
    'Run linear conservation with the honest KE audit: the W4 carts part at 1.8/4.8 m s⁻¹ with p = 600 N·s kept and the spring\'s 216 J release priced as the KE rise.',
    'Run angular conservation the same way: the W5 capture slows 9 → 8.30769 rad s⁻¹ with H = 10.8 kept and the inelastic loss −3.7385 J priced — the same audit ritual 8.2 taught.',
    'Price impacts by momentum plus restitution (e = √(h₁/h₀) = 0.8 on the drop; the two-body ledger 0.5/3.0 m s⁻¹ with the 11.25 J loss) and close the formulation census: the L6 hammer-pile relay — energy for the fall, impulse for the instant, work-resistance R = 49,050 N for the drive.',
  ],
  prerequisites: ['mech-angular-momentum-gyroscopic-glimpse', 'mech-kinetic-diagram-free-body'],
  sources: ['ncert-keph105-work-energy-power', 'hibbeler-14e-dynamics', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks, ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks],
}
