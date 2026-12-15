/* part-mech802 — seat 8.2 'Angular Momentum and the Gyroscopic Glimpse' (ENG RUN 15).
 * Orchestrator-writes per the pointer's standing fallback law (the swarm died
 * empty a seventh and eighth time at launch; the RUN 12/13/14 precedent),
 * staged saves with commit+push after every stage. Every number rides the 123
 * GREEN pins of scripts/pin_check_mech8.py at the pinned rounding exactly.
 * Helper family mech8B (disjoint from mech7A/mech7B/mech8A), palette c82
 * value-identical to the DLD slate. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c82 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f82 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech8BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech8BTxt = (x: number, y: number, s: string, size = 13, color = c82.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f82}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech8BLine = (x1: number, y1: number, x2: number, y2: number, color = c82.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech8BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech8BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech8BPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech8BDot = (x: number, y: number, color = c82.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech8BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c82.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech8BArrow = (x1: number, y1: number, x2: number, y2: number, color = c82.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech8BHatch = (x: number, y: number, w: number, color = c82.mid): string => {
  const out: string[] = [mech8BLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech8BLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech8BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c82.mid, off = 0): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  return mech8BLine(x1, y1, x2, y2, color, 1.2) + mech8BDot(x1, y1, color, 2.2) + mech8BDot(x2, y2, color, 2.2) +
    mech8BTxt(mx, my - 5 - off, label, 11.5, color)
}
const mech8BBadge = (x: number, y: number, label: string, fill = c82.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech8BTxt(x, y + 4.5, label, 11, c82.white, 'middle', '700')
}
const mech8BPill = (x: number, y: number, label: string, fill = c82.panel, ink = c82.tealInk): string => {
  const wpx = label.length * 6.6 + 18
  return `<rect x="${x}" y="${y - 10}" width="${wpx}" height="20" rx="10" fill="${fill}"/>` +
    mech8BTxt(x + wpx / 2, y + 4.5, label, 10.5, ink, 'middle', '600')
}
const mech8BPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c82.white}" stroke="${c82.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c82.ink}"/>`

/* ============ figure builders (computed from the pinned bank) ============ */
/* F1 — W1 the straight-line puck: the path line, the closest-approach arm
 * d = 1.5 m, and a second position 2.5 m along with the SAME perpendicular arm.
 * Scale 1 m = 62 px (d -> 93 px, 2.5 -> 155 px, r = 2.915476 -> 181 px). */
const mech8BF1 = (): string => {
  const b: string[] = []
  const ox = 420, oy = 60, px = 180, py = 240
  b.push(mech8BLine(px - 60, py + 44, px + 300, py - 63, c82.ink, 2.6))
  b.push(mech8BDot(px, py, c82.ink, 5))
  b.push(mech8BTxt(px - 10, py + 20, 'P (closest approach)', 11.5, c82.ink, 'end'))
  b.push(mech8BDot(ox, oy, c82.teal, 5.5))
  b.push(mech8BTxt(ox + 8, oy + 4, 'O', 13, c82.teal, 'start'))
  const dxp = px - ox, dyp = py - oy
  const ux = dxp / Math.hypot(dxp, dyp), uy = dyp / Math.hypot(dxp, dyp)
  const arm = 93
  b.push(mech8BLine(ox, oy, ox + ux * arm, oy + uy * arm, c82.green, 1.8, '5 4'))
  b.push(mech8BTxt(ox + ux * arm - 6, oy + uy * arm + 18, 'd = 1.5 m', 11.5, c82.green, 'end'))
  b.push(mech8BLine(ox, oy, px, py, c82.mid, 1.3, '3 4'))
  b.push(mech8BTxt(ox + 44, oy + 66, 'r = 2.915476 m', 11, c82.mid, 'start'))
  b.push(mech8BTxt(ox + 58, oy + 88, 'sin φ = 0.514496 (φ = 30.963757°)', 11, c82.mid, 'start'))
  const p2x = px + 155, p2y = py - 47
  b.push(mech8BDot(p2x, p2y, c82.ink, 5))
  const d2x = p2x - ox, d2y = p2y - oy
  const u2x = d2x / Math.hypot(d2x, d2y), u2y = d2y / Math.hypot(d2x, d2y)
  b.push(mech8BLine(ox, oy, ox + u2x * 93, oy + u2y * 93, c82.green, 1.8, '5 4'))
  b.push(mech8BTxt(p2x - 14, p2y + 22, 'further along, arm STILL 1.5 m', 11, c82.green, 'end'))
  b.push(mech8BArrow(px + 8, py + 6, px + 74, py - 17, c82.amber, 2.4))
  b.push(mech8BTxt(px + 80, py - 22, 'v = 4 m s⁻¹', 11.5, c82.amber, 'start'))
  b.push(mech8ABadgePill(b))
  b.push(mech8BTxt(370, 300, 'L = m·v·d = 0.5 × 4 × 1.5 = 3.0 kg·m² s⁻¹ — CONSTANT all along the line', 12.5, c82.tealInk))
  return mech8BSvg(740, 322, 'A puck sliding straight past a point: the perpendicular arm of one point five metres is the same at every position, so the angular momentum never changes', b.join(''))
}
/* helper for F1 badge row */
const mech8ABadgePill = (b: string[]): string =>
  mech8BBadge(120, 52, 'moment arm = the perpendicular distance') + mech8BPill(120, 84, 'L_O = m·v·d, no θ in sight')
/* F2 — W2 the circular-orbit bead: the track circle r = 0.8 m (1 m = 110 px),
 * v tangential, L out of the plane. */
const mech8BF2 = (): string => {
  const b: string[] = []
  const cx = 250, cy = 160, R = 88
  b.push(mech8BCirc(cx, cy, R, c82.panel, c82.ink, 2.4))
  const bx = cx + R * Math.cos((-50 * Math.PI) / 180), by = cy + R * Math.sin((-50 * Math.PI) / 180)
  b.push(mech8BDot(bx, by, c82.ink, 5))
  b.push(mech8BTxt(bx + 12, by - 8, 'bead 0.2 kg', 11.5, c82.ink, 'start'))
  b.push(mech8BArrow(bx + 30, by + 24, bx + 76, by + 42, c82.amber, 2.4))
  b.push(mech8BTxt(bx + 82, by + 56, 'v = 2.4 m s⁻¹ (tangent)', 11.5, c82.amber, 'start'))
  b.push(mech8BLine(cx, cy, bx, by, c82.mid, 1.4, '4 3'))
  b.push(mech8BDim(cx, cy, cx + R * Math.cos((-6 * Math.PI) / 180), cy + R * Math.sin((-6 * Math.PI) / 180), 'r = 0.8 m', c82.mid, 8))
  b.push(mech8BDot(cx, cy, c82.teal, 4.5))
  b.push(mech8BTxt(cx, cy + 18, 'O', 12, c82.teal, 'middle', '700'))
  b.push(mech8BBadge(560, 96, 'L = m·v·r = m·ω·r²'))
  b.push(mech8BPill(520, 132, 'L = 0.2 × 2.4 × 0.8 = 0.384 kg·m² s⁻¹'))
  b.push(mech8BPill(520, 160, 'ω = v/r = 3 rad s⁻¹'))
  b.push(mech8BTxt(370, 288, 'on a circle the arm is always r — the angular momentum is the motion’s out-of-plane ledger', 12, c82.mid))
  return mech8BSvg(740, 310, 'A bead on a circular track of radius zero point eight metres with its velocity tangential and the angular momentum constant', b.join(''))
}
/* F3 — W3 the spinning disc: I = mR²/2, L along the axis, the ring lever.
 * Scale 1 kg·m²/s of L = 13 px. */
const mech8BF3 = (): string => {
  const b: string[] = []
  const cx = 200, cy = 150, R = 74
  b.push(mech8BCirc(cx, cy, R, c82.panel, c82.ink, 2.4))
  b.push(mech8BCirc(cx, cy, R * 0.62, 'none', c82.mid, 1.2, '4 4'))
  b.push(mech8BArc(cx, cy, 30, (-20 * Math.PI) / 180, (200 * Math.PI) / 180, c82.orange, 2))
  b.push(mech8BTxt(cx + 36, cy - 34, 'ω = 12 rad s⁻¹', 11.5, c82.orange, 'start'))
  b.push(mech8BLine(cx, cy, cx, cy - 118, c82.teal, 2.6))
  b.push(mech8BArrow(cx, cy - 100, cx, cy - 132, c82.teal, 3))
  b.push(mech8BTxt(cx + 8, cy - 128, 'L = I·ω = 8.64', 12, c82.teal, 'start'))
  b.push(mech8BTxt(cx, cy + 4, 'm = 9 kg', 11.5, c82.ink, 'middle', '700'))
  b.push(mech8BTxt(cx, cy + 22, 'R = 0.4 m', 11.5, c82.ink))
  b.push(mech8BBadge(560, 76, 'the geometry lever'))
  b.push(mech8BPill(500, 112, 'solid disc: I = mR²/2 = 0.72 → L = 8.64'))
  b.push(mech8BPill(500, 140, 'same-mass ring: I = mR² = 1.44 → L = 17.28'))
  b.push(mech8BTxt(370, 286, 'same mass, same radius, same spin — the ring stores DOUBLE the angular momentum because its mass sits at R', 12, c82.mid))
  return mech8BSvg(740, 308, 'A spinning disc with its angular momentum vector along the spin axis and the ring comparison doubling the value', b.join(''))
}
/* F4 — W4 the stool rider: before/after panels, L conserved, KE rise annotated. */
const mech8BF4 = (): string => {
  const b: string[] = []
  const y = 130
  b.push(mech8BBadge(150, 44, 'BEFORE — arms out'))
  b.push(mech8BCirc(150, y, 30, c82.panel, c82.ink, 2.2))
  b.push(mech8BLine(120, y, 180, y, c82.ink, 3))
  b.push(mech8BDot(120, y, c82.ink, 4)); b.push(mech8BDot(180, y, c82.ink, 4))
  b.push(mech8BArc(150, y, 44, (-30 * Math.PI) / 180, (210 * Math.PI) / 180, c82.orange, 2))
  b.push(mech8BTxt(150, y + 64, 'I₁ = 4.2 kg·m², ω₁ = 2.0 rad s⁻¹', 11.5, c82.ink))
  b.push(mech8BTxt(150, y + 86, 'L = 8.4, K = 8.4 J', 11.5, c82.teal, 'middle', '700'))
  b.push(mech8BLine(300, 60, 300, 220, c82.sep, 1.4, '5 4'))
  b.push(mech8BArrow(320, y - 10, 380, y - 10, c82.amber, 2.6))
  b.push(mech8BTxt(350, y - 24, 'arms fold in', 11.5, c82.amber))
  b.push(mech8BBadge(560, 44, 'AFTER — arms folded'))
  b.push(mech8BCirc(560, y, 22, c82.panel, c82.ink, 2.2))
  b.push(mech8BLine(544, y, 576, y, c82.ink, 3))
  b.push(mech8BArc(560, y, 34, (-30 * Math.PI) / 180, (210 * Math.PI) / 180, c82.orange, 2.4))
  b.push(mech8BTxt(560, y + 64, 'I₂ = 1.6 kg·m², ω₂ = 5.25 rad s⁻¹', 11.5, c82.ink))
  b.push(mech8BTxt(560, y + 86, 'L = 8.4 (SAME), K = 22.05 J', 11.5, c82.teal, 'middle', '700'))
  b.push(mech8BTxt(370, 244, 'L conserved: 4.2 × 2.0 = 1.6 × 5.25 — but K ROSE 13.65 J: the rider’s own muscles paid it', 12.5, c82.tealInk))
  b.push(mech8BTxt(370, 270, 'no free spin: pulling mass inward does work, and the work shows up as speed', 12, c82.mid))
  return mech8BSvg(740, 292, 'A rider on a rotating stool pulls their arms in: the moment of inertia falls from four point two to one point six and the spin rate rises to five point two five while the angular momentum stays fixed', b.join(''))
}
/* F5 — W5 the torque rate read: L(t) = M·t climbing to 18 at t = 3. Scale
 * 1 kg·m²/s = 11 px vertical, 1 s = 80 px horizontal. */
const mech8BF5 = (): string => {
  const b: string[] = []
  const x0 = 90, y0 = 240, xt = 560, yt = 56
  b.push(mech8BArrow(x0, y0, xt, y0, c82.ink, 2))
  b.push(mech8BArrow(x0, y0, x0, yt, c82.ink, 2))
  b.push(mech8BTxt(xt + 8, y0 + 4, 't (s)', 12, c82.ink, 'start'))
  b.push(mech8BTxt(x0 - 10, yt + 4, 'L (kg·m² s⁻¹)', 12, c82.ink, 'end'))
  const slope = 6 * 11
  b.push(mech8BLine(x0, y0, x0 + 3 * 80, y0 - 3 * slope, c82.teal, 3))
  for (let t = 1; t <= 3; t++) {
    b.push(mech8BDot(x0 + t * 80, y0 - t * slope, c82.teal, 4))
    b.push(mech8BTxt(x0 + t * 80, y0 + 20, String(t), 11, c82.mid))
  }
  b.push(mech8BTxt(x0 + 3 * 80 + 8, y0 - 3 * slope + 4, 'L(3) = 18 = M·t', 12, c82.teal, 'start'))
  b.push(mech8BTxt(x0 + 150, y0 - 120, 'slope = M = 6 N·m', 12, c82.amber, 'start'))
  b.push(mech8BPill(320, 90, 'I = 2.5 kg·m², α = M/I = 2.4 rad s⁻²'))
  b.push(mech8BPill(320, 118, 'ω(3) = 2.4 × 3 = 7.2 rad s⁻¹'))
  b.push(mech8BTxt(370, 288, 'a constant torque writes a straight line on the angular-momentum ledger: L(t) = M·t exactly', 12, c82.mid))
  return mech8BSvg(740, 310, 'A line graph of angular momentum climbing linearly from zero to eighteen over three seconds under a constant six newton metre torque', b.join(''))
}
/* F6 — W6 the gyroscopic glimpse: the spinning disc on its axle, the spin
 * vector, the precession arc, the couple C = 15 N·m. */
const mech8BF6 = (): string => {
  const b: string[] = []
  const cx = 230, cy = 150
  b.push(mech8BCirc(cx, cy, 58, c82.panel, c82.ink, 2.4))
  b.push(mech8BArc(cx, cy, 24, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c82.orange, 2))
  b.push(mech8BTxt(cx + 28, cy - 30, 'spin ω_s = 120 rad s⁻¹', 11, c82.orange, 'start'))
  b.push(mech8BLine(cx - 96, cy, cx + 96, cy, c82.ink, 3))
  b.push(mech8BLine(cx, cy, cx, cy - 96, c82.teal, 2.6))
  b.push(mech8BArrow(cx, cy - 76, cx, cy - 108, c82.teal, 3))
  b.push(mech8BTxt(cx + 8, cy - 104, 'L_spin = I·ω_s = 60', 11.5, c82.teal, 'start'))
  b.push(mech8BArc(cx, cy - 130, 40, (-20 * Math.PI) / 180, (170 * Math.PI) / 180, c82.green, 2.4))
  b.push(mech8BTxt(cx + 52, cy - 152, 'precession φ̇ = 0.25 rad s⁻¹', 11, c82.green, 'start'))
  b.push(mech8BBadge(560, 96, 'the glimpse'))
  b.push(mech8BPill(500, 132, 'C = I·ω_s·φ̇ = 0.5 × 120 × 0.25'))
  b.push(mech8BPill(500, 160, 'C = 15 N·m — turn the axle, pay a couple'))
  b.push(mech8BTxt(370, 286, 'the full pricing — bearing reactions, ships, aircraft — lives in Theory of Machines; here, the door', 12, c82.mid))
  return mech8BSvg(740, 308, 'A spinning disc whose axle is being turned about the vertical at a quarter radian per second, requiring a fifteen newton metre gyroscopic couple', b.join(''))
}
