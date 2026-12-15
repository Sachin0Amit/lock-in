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
  b.push(mech8BBadgePill(b))
  b.push(mech8BTxt(370, 300, 'L = m·v·d = 0.5 × 4 × 1.5 = 3.0 kg·m² s⁻¹ — CONSTANT all along the line', 12.5, c82.tealInk))
  return mech8BSvg(740, 322, 'A puck sliding straight past a point: the perpendicular arm of one point five metres is the same at every position, so the angular momentum never changes', b.join(''))
}
/* helper for F1 badge row */
const mech8BBadgePill = (b: string[]): string =>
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

/* ==================== opening ==================== */
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'The angular ledger: momentum the world cannot take quietly' },
  { kind: 'para', text: 'Seat 8.1 armed you with the instant engine — forces in, acceleration out, the kinetic diagram beside the free-body diagram. This seat arms you with the other half of the formulation census: angular momentum, the quantity that a spinning or orbiting body carries and that the outside world can only change through a TORQUE. The two seats are one subject read from two sides: ΣF = m·a answers “why is it accelerating NOW”, while the angular-momentum ledger answers a question the force rows handle clumsily — “what does the motion do when the world LEAVES IT ALONE?” The conservation reads in this lesson (the stool rider, the clay capture) are the exam’s favourite way to test that distinction.' },
  { kind: 'para', text: 'The method is the same two-panel discipline as 8.1, dressed in angular clothes. Where the linear ledger carried momentum p = m·v, the angular ledger about a point O carries L_O — for a particle, m times the moment of the velocity about O; for a rigid body spinning about a fixed axis, the moment of inertia times the spin rate. The outside world’s influence is torque, and the rate law is the angular twin of Newton’s second law: the net external torque equals the rate of change of angular momentum. When the torque is zero the ledger does not move — and THAT sentence, not any formula, is what makes a figure skater spin faster by folding her arms and a neutron star spin in milliseconds by collapsing.' },
  { kind: 'para', text: 'The lesson closes at a doorway. A spinning body whose axis is being TURNED — precessed — demands a couple to steer it, and the couple’s magnitude is the product of the spin’s angular momentum and the turning rate. That product, the gyroscopic couple, is named and priced once here in its simplest form; the full treatment — the reactive couple’s direction rule, bearing reactions on ships’ engines, aircraft propellers, wheels on a turning bicycle — is Theory of Machines territory, exactly as the chapter summary promised. What this lesson buys you is the honest size of the effect and the ability to say WHY a spinning thing resists being steered.' },
  { kind: 'callout', tone: 'insight', title: 'The seat in one sentence', text: 'Angular momentum is the motion a torque alone can touch: L_O = m·v·d for a particle, H_O = I_O·ω for a fixed-axis body, τ_ext = dL/dt as the rate law, L = constant when τ_ext = 0 — and a turning spin axis costs a couple C = I·ω_s·φ̇ (the glimpse; the full price in Theory of Machines).' },
]

/* ==================== sec 1 — the particle's angular momentum ==================== */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: '1 · Angular momentum of a particle: the arm decides' },
  { kind: 'para', text: 'Take a particle of mass m moving with velocity v, and a point O. The particle’s linear momentum p = m·v is fixed by the motion — but its angular momentum about O depends on WHERE O sits, because L_O = r × p, the moment of the momentum about the chosen point. Its magnitude has the form L = m·v·d, where d is the perpendicular arm from O to the LINE of motion — the same moment-of-a-force geometry chapter 2 drilled, applied to momentum instead of force. A particle sliding directly toward or away from O carries ZERO angular momentum about O (the arm is zero); the same particle sliding past O on a near-miss line carries a large one. The quantity is chosen-point-dependent, and every conservation claim in this lesson is a claim about ONE named point at a time.' },
  { kind: 'example', title: 'Witness W1 — the straight-line puck (angular momentum that refuses to change)', steps: [
    'Split: a 0.5 kg puck slides in a straight line at v = 4 m s⁻¹; its line of motion passes at perpendicular distance d = 1.5 m from the point O. Wanted: L_O.',
    'Take: L = m·v·d = 0.5 × 4 × 1.5 = 3.0 kg·m² s⁻¹ — no angle needed, the arm does all the work.',
    'Now slide the puck 2.5 m along its line from closest approach: the distance to O grows to r = √(1.5² + 2.5²) = √8.5 = 2.915476 m, but the velocity now MEETS that radius at an angle with sin φ = d/r = 1.5/2.915476 = 0.514496 (φ = 30.963757°).',
    'So: L = m·v·r·sin φ = 0.5 × 4 × 2.915476 × 0.514496 = 3.0 kg·m² s⁻¹ — the SAME value, because r·sin φ = d always: as r grows, the arm shrinks to pay.',
    'Check: no force acts on the puck (smooth ice), so no torque about O, so the ledger cannot move — the constancy is the conservation law, verified twice ✓.',
    'Hence: a straight line past a point carries CONSTANT angular momentum about that point — the fact Kepler’s second law wears for planets and the fact the clay-capture exam question will spend.',
  ] },
  { kind: 'figure', caption: 'W1 drawn twice — at closest approach and 2.5 m along, the perpendicular arm stays 1.5 m while r grows to 2.915476 m; L = m·v·d = 3.0 kg·m² s⁻¹ never moves', svg: mech8BF1() },
  { kind: 'para', text: 'On a circular path the arm is always the radius, so the ledger reads at its simplest: L = m·v·r, and since v = ω·r it also reads L = m·ω·r². That double form is worth a second look because it previews the rigid body’s formula: the rigid body is just MANY particles at many radii sharing one ω, so its angular momentum is the SUM of m·ω·r² over all particles — and the sum Σm·r² is exactly the moment of inertia I that chapter 5 mass-produced. The circular-orbit bead below is the one-particle version of the spinning disc in section 2; the two formulas differ only in whether the radius list has one entry or a million.' },
  { kind: 'example', title: 'Witness W2 — the circular-orbit bead', steps: [
    'Split: a 0.2 kg bead rides a circular track of r = 0.8 m at v = 2.4 m s⁻¹. Wanted: L about the center.',
    'Take: L = m·v·r = 0.2 × 2.4 × 0.8 = 0.384 kg·m² s⁻¹.',
    'So: ω = v/r = 3 rad s⁻¹, and the second form replays it: L = m·ω·r² = 0.2 × 3 × 0.64 = 0.384 ✓.',
    'Check: the track’s normal force points at the center — zero arm, zero torque about O — so this L is conserved while the bead coasts on the track.',
    'Hence: both forms agree; the bead is the one-entry preview of the body that follows.',
  ] },
  { kind: 'figure', caption: 'W2 on the track — the arm is always the radius 0.8 m, so L = m·v·r = m·ω·r² = 0.384 kg·m² s⁻¹ by either route', svg: mech8BF2() },
  { kind: 'callout', tone: 'definition', title: 'The arm, formally', text: 'L_O = m·(r × v): magnitude m·v·d with d the perpendicular distance from O to the velocity’s line of action. Equivalently m·v·r·sin φ where φ is the angle between r and v. The direction is normal to the plane of r and v — for our plane problems, out of the page or into it.' },
]

/* ==================== sec 2 — the rigid body's fixed-axis stock ==================== */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: '2 · The rigid body’s fixed-axis stock: H = I·ω' },
  { kind: 'para', text: 'A rigid body spinning about a fixed axis carries the sum of all its particles’ ledgers: H = Σm·ω·r² = ω·Σm·r² = I·ω. Every particle shares the same ω, so the spin rate factors out and the geometry term — the moment of inertia — takes over as the body’s angular-momentum capacity. The NCERT rotation register carries the honest fine print and this lesson keeps it: L and ω are not necessarily parallel vectors in general, but for rotation about a fixed axis that is an AXIS OF SYMMETRY of the body (our discs, rods and wheels — every plane body this shelf spins), the scalar relation H = I·ω holds exactly. That is the register every engineering exam writes in, and the two rows above it — τ = I·α from seat 8.1 and H = I·ω here — are the same body seen at an instant and as a stock.' },
  { kind: 'example', title: 'Witness W3 — the spinning disc (and the geometry lever)', steps: [
    'Split: a solid disc, m = 9 kg and R = 0.4 m, spins at ω = 12 rad s⁻¹ about its symmetry axis. Wanted: H and the rotational kinetic energy.',
    'Take: I = mR²/2 = 9 × 0.16/2 = 0.72 kg·m².',
    'So: H = I·ω = 0.72 × 12 = 8.64 kg·m² s⁻¹.',
    'The energy side: K = I·ω²/2 = 0.72 × 144/2 = 51.84 J — the stock and the energy are different ledgers on the same motion.',
    'Check with the ring: the same mass and radius as a RING (all mass at R) gives I = mR² = 1.44 and H = 1.44 × 12 = 17.28 kg·m² s⁻¹ — DOUBLE the disc’s, at the same spin rate.',
    'Hence: geometry, not mass alone, stores angular momentum — the same lever seat 8.1’s rolling closed form showed from the force side: the ring is hardest to spin up and hardest to stop.',
  ] },
  { kind: 'figure', caption: 'W3 with the lever visible — the disc’s angular-momentum vector along the axis at 8.64 kg·m² s⁻¹; the same-mass ring at the same spin stores 17.28, double, because its mass all sits at R', svg: mech8BF3() },
  { kind: 'para', text: 'Bodies stacked on ONE shaft simply add their stocks: a flywheel of I₁ plus a coupling disc of I₂ spinning together at ω carries (I₁ + I₂)·ω. This is the exercise roster’s shaft-pair read, and it is also the design intuition behind flywheels — the reason a punch press stores its motor’s work in a heavy disc and spends it in one stroke. Note what the stock formula does NOT say: it does not say the body is in equilibrium, and it does not say the motion continues by itself forever — it says the spin exists, the rate law below says how it changes, and conservation says when it cannot.' },
  { kind: 'callout', tone: 'exam', title: 'H = I·ω holds on the symmetry axis — quote the fine print', text: 'Exam questions love the phrase “rotating about its symmetry axis.” For plane bodies (discs, rods in the plane, wheels) the axis of spin IS a symmetry axis and the scalar law is exact. The exotic cases — a spinning top tilted off its symmetry line, the gyroscope’s three-dimensional ballet — are Theory of Machines territory; if an engineering-mechanics exam asks for H on a plane body, H = I·ω is the law, no apology needed.' },
]

/* ==================== sec 3 — the rate law ==================== */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: '3 · The rate law: torque writes on the ledger' },
  { kind: 'para', text: 'The angular twin of Newton’s second law is one line: τ_ext = dH/dt. The net external torque about a point equals the rate at which that point’s angular-momentum ledger changes. Seat 8.1 already used its fixed-axis face — τ_O = I_O·α — because with H = I·ω on a symmetry axis, dH/dt = I·dω/dt = I·α. But the general line is stronger: it works even when I changes with time (the stool rider of section 4), and it works for particles (the straight-line puck’s zero-torque/zero-rate read). Every conservation claim in engineering mechanics is this line with the left side set to zero.' },
  { kind: 'example', title: 'Witness W5 — the constant torque writes a straight line', steps: [
    'Split: a body with I = 2.5 kg·m² about its axis is driven by a constant torque M = 6 N·m. Wanted: α, ω(3), L(3).',
    'Take: α = M/I = 6/2.5 = 2.4 rad s⁻² — the 8.1 row, honestly.',
    'So: ω(t) = α·t = 2.4·t, and the ledger climbs L(t) = I·ω = 6·t — exactly M·t, to the last decimal, for any t.',
    'At t = 3 s: L(3) = 18 kg·m² s⁻¹ and ω(3) = 7.2 rad s⁻¹ (figure F5).',
    'Check: the slope of the L-line IS the torque — 6 N·m drawn as 6 units per second; the graph and the algebra are the same statement ✓.',
    'Hence: a constant torque writes a straight line on the ledger, L(t) = M·t — the seed of the angular impulse-momentum engine that chapter 9 integrates: ∫M dt = ΔH over any interval.',
  ] },
  { kind: 'figure', caption: 'W5 as the graph it is — the ledger climbing at slope M = 6 N·m to L(3) = 18 kg·m² s⁻¹ while ω climbs 2.4·t to 7.2 rad s⁻¹; chapter 9 will integrate this line', svg: mech8BF5() },
  { kind: 'para', text: 'The same law read BACKWARD prices braking: a flywheel spinning with H = I·ω against a constant opposing torque M loses its stock at rate M, so the stopping time is I·ω/M. That one-line result is the roster’s brake question, and it is the angular cousin of the linear “how long does friction take to stop this block” — the same division, dressed in rotational units. What the rate law does NOT do is tell you how far the body TURNED while stopping (that is an energy question) or what the speed is after a COLLISION (that is the conservation read of the next section, because collisions are torque-free at the instant they act).' },
]

/* ==================== sec 4 — conservation ==================== */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: '4 · Conservation: the ledger nobody touches' },
  { kind: 'para', text: 'Set the rate law’s left side to zero and the most exam-productive sentence in mechanics appears: if the net external torque about a point is zero, the angular momentum about that point is CONSTANT. The classics fall out immediately. The figure skater folding her arms: gravity and the ice’s reaction pass through (or parallel to) the spin axis, so they exert no torque about it, and the stock I·ω must survive the arms’ inward trip — I falls, so ω rises. The planet swinging around the sun: gravity is central (it points at the sun, zero arm, zero torque), so the orbit’s m·v·d is constant — Kepler’s equal areas in one line of rate-law algebra. And the swivel chair of the NCERT register — the reader spun with arms out who speeds up on the fold-in — is the same event as the skater, in office furniture.' },
  { kind: 'example', title: 'Witness W4 — the stool rider (conservation priced, honestly)', steps: [
    'Split: a rider on a light rotating stool spins at ω₁ = 2.0 rad s⁻¹ with arms out, I₁ = 4.2 kg·m²; folding the arms takes the body to I₂ = 1.6 kg·m². Wanted: ω₂ and the kinetic-energy change.',
    'Take: no torque about the stool axis (the supports carry weight, not torque), so I₁·ω₁ = I₂·ω₂.',
    'So: ω₂ = I₁·ω₁/I₂ = 4.2 × 2.0/1.6 = 5.25 rad s⁻¹ — the spin more than doubles.',
    'The energy side HONESTLY: K₁ = I₁·ω₁²/2 = 0.5 × 4.2 × 4 = 8.4 J; K₂ = 0.5 × 1.6 × 27.5625 = 22.05 J. The kinetic energy ROSE by 13.65 J.',
    'Check: where did the energy come from? The rider’s own muscles, doing work against the “outward pull” of the moving arms as they travel inward — conservation of angular momentum does NOT mean conservation of kinetic energy ✓.',
    'Hence: L conserved, K not — the exam’s deepest one-liner about this section (figure F4).',
  ] },
  { kind: 'para', text: 'The capture event — a moving body slamming into and sticking to a spinning one — is conservation’s other great stage, and it carries the SAME honest split. Angular momentum is conserved during the capture because the impact forces are internal to the pair (equal and opposite at the same point, zero net torque about the axis). Kinetic energy is NOT: the sticking is plastic, the deformation eats the energy, and the merged body’s stock of K is only a small fraction of what arrived. The roster’s clay-on-rod question prices the whole story: arrive with 15 J, leave with about 1.29 J, lose the rest to the dent. Any exam solution that claims kinetic energy survives a sticking collision has already failed.' },
  { kind: 'figure', caption: 'W4 as two panels — arms out at I₁ = 4.2 spinning 2.0, arms folded at I₂ = 1.6 spinning 5.25; the ledger L = 8.4 does not move, and the 13.65 J rise is the rider’s own muscular work', svg: mech8BF4() },
  { kind: 'callout', tone: 'warn', title: 'Conservation needs a named point AND a zero-torque audit', text: 'Before writing I₁·ω₁ = I₂·ω₂, say WHERE: the stool axis (supports carry no torque about it), the collision axis (impact forces internal). An axle WITH bearing friction, a shaft with a motor attached mid-event — any of these writes on the ledger, and the conservation line is then false. Conservation is a conclusion from a torque audit, never an assumption.' },
]

/* ==================== sec 5 — the gyroscopic glimpse ==================== */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: '5 · The gyroscopic glimpse: steering a spin costs a couple' },
  { kind: 'para', text: 'Everything so far kept the spin axis FIXED. Now tilt the problem: a disc spins about its axle, and the axle is being TURNED — precessed — about a vertical axis. The angular-momentum vector (along the axle, magnitude I·ω_s) is changing DIRECTION even if its size never wavers, and a changing vector demands a cause: the rate law τ = dH/dt requires a torque — a couple — of magnitude C = I·ω_s·φ̇, where ω_s is the spin rate and φ̇ the precession rate at which the axle turns. This is the gyroscopic couple: the price of steering anything that spins. Hold a spinning bicycle wheel by its axle and try to turn it — the twist you feel in your wrists IS this couple, wearing your hands as its bearings.' },
  { kind: 'example', title: 'Witness W6 — the glimpse, priced once', steps: [
    'Split: a disc with I = 0.5 kg·m² spins about a horizontal axle at ω_s = 120 rad s⁻¹; the axle is precessed about the vertical at φ̇ = 0.25 rad s⁻¹. Wanted: the couple the steering requires.',
    'Take: the spin’s angular momentum is L = I·ω_s = 0.5 × 120 = 60 kg·m² s⁻¹ along the axle.',
    'So: turning that 60-unit vector at 0.25 rad s⁻¹ demands C = I·ω_s·φ̇ = 0.5 × 120 × 0.25 = 15 N·m.',
    'Check the lever: double the precession rate and the couple doubles to 30 N·m (the roster’s second read) — the product is linear in BOTH rates, which is why slow spins steer cheaply and fast spins fight hard.',
    'Hence: C = 15 N·m at this configuration — the door the chapter summary promised. The direction rule (the reactive couple’s sense, the bearing reactions it produces on ships and aircraft) is Theory of Machines’s gyroscopic chapter, and this shelf’s hand-off is now explicit: engineering-mechanics prices the SIZE, theory-of-machines prices the CONSEQUENCE.',
  ] },
  { kind: 'figure', caption: 'W6 at the doorway — the spin’s 60-unit angular-momentum vector along the axle being turned at 0.25 rad s⁻¹ about the vertical; the steering couple is the product 15 N·m', svg: mech8BF6() },
  { kind: 'para', text: 'Why the glimpse and not the full treatment here? Honesty about scope. The full gyroscopic story needs the three-dimensional angular-momentum vector and its geometry — the top’s steady precession, the aircraft’s reactive couple on its propeller shaft, the ship’s engine bearing loads when it pitches and rolls. That story belongs to the machines that live with it, and this shelf’s registry routes it to Theory of Machines (whose TOC carries “gyroscopic couple” as a named chapter). What engineering-mechanics owes you is the recognition: a spinning body is not just spinning — it is a reservoir of directional momentum, and steering the direction has a price tag computed from ONE product.' },
  { kind: 'callout', tone: 'historical', title: 'The gyroscope’s century of surprises', text: 'Foucault hung one in 1852 and named it from the Greek for “to look at rotation”; the same physics steadies ships, aimed torpedoes, guided the Apollo inertial platforms and keeps today’s phones knowing which way is up. Every one of those devices is the rate law wearing hardware: a spin whose axis fights being turned, C = I·ω_s·φ̇, at sizes from a wrist-watch sensor to a ship’s diesel-driven flywheel.' },
]

/* ==================== sec 6 — the two-formulation map ==================== */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: '6 · The map and the trap census' },
  { kind: 'para', text: 'Close the seat with the formulation map this chapter’s two seats have built. Seat 8.1 gave the instant engine: ΣF = m·a (with its moment twins) — reach for it when the question asks for an acceleration, a reaction or a friction force NOW. This seat gave the angular momentum ledger: H = I·ω as the stock, τ = dH/dt as the rate, H = constant as the conservation read — reach for it when the question involves a spin that survives untouched (the skater, the capture), or an angular quantity that must balance before and after an event. Chapter 9 completes the census with the time-and-path integrals: work-energy (forces traded for speed along a path) and impulse-momentum (forces traded for velocity change over an interval), linear and angular.' },
  { kind: 'list', items: [
    'Using H = I·ω off the symmetry axis without saying so — the scalar law needs the symmetry line; quote the fine print or solve the honest 3-D problem.',
    'Claiming kinetic energy is conserved through a skater fold-in or a clay capture — L is conserved, K is NOT; the W4 and capture reads both price the rise/loss honestly.',
    'Conservation without a torque audit — name the point, check what writes on the ledger about it, THEN write I₁·ω₁ = I₂·ω₂.',
    'The capture bookkeeping slip — the captured clay ADDS its m·r² to the body’s I before the final ω is read: ω_f = L_in/(I_body + m·r²), never L_in/I_body.',
    'Forgetting that the gyroscopic couple is linear in BOTH rates — doubling the precession doubles the price; the roster’s second read exists to catch the square-it slip.',
    'Sign and direction discipline in the glimpse — the couple STEERS the spin vector; its reactive partner acts on the steering frame, and which-is-which is Theory of Machines’s first lesson, not this one’s.',
  ] },
  { kind: 'para', text: 'One more honest paragraph on the conservation audits, because exams grade the audit, not the formula. The stool rider’s axis passes the audit because BOTH forces that touch the rider — gravity and the seat’s normal — either point along the spin axis or cross it through the axis, giving both zero moment arm about it. The clay capture passes because the impact forces are INTERNAL: equal, opposite, and acting at the same point, so their torques about any axis cancel in pairs. The brake FAILS the audit on purpose — the brake’s friction torque is the external writer, and that is exactly the point of the exercise. The skill being graded is this three-line ritual: name the axis, list the external torques about it, classify each as a writer or a passenger. Students who skip the ritual and reach for I₁·ω₁ = I₂·ω₂ directly are guessing; students who run it are doing mechanics.' },
  { kind: 'para', text: 'And the synthesis this book has been walking since chapter 1: statics balanced the world; kinematics described the motion; kinetics has now explained the cause — by forces (8.1) and by momentum ledgers (this seat). The remaining planned chapters of this book hand the same machinery its integral engines (chapter 9) and its analytical crowning (chapter 10, Lagrange), and then the shelf’s second book, Strength of Materials, takes the rigid body you have mastered and lets it bend. The kinetic diagram and the angular-momentum ledger are the two tools that survive every one of those doors — carry them well.' },
  { kind: 'callout', tone: 'exam', title: 'The chapter-closing checklist for any spin question', text: 'One: name the axis and audit the torques about it. Two: H = I·ω at each named instant (add every body sharing the shaft; add m·r² for anything captured). Three: rate law if a torque writes, conservation if none does. Four: K honestly — it rises when muscles pull mass in, it dies in captures. Five: steering a spin? C = I·ω_s·φ̇, and the full direction story hands off to Theory of Machines.' },
]

/* ==================== terms ==================== */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'angular momentum (L_O)', def: 'the motion a torque alone can touch: for a particle m·(r × v) with magnitude m·v·d; for a fixed-axis symmetric body I·ω; always about a NAMED point or axis.' },
    { term: 'perpendicular arm (d)', def: 'the distance from the chosen point to the velocity’s line of action — the whole game for a particle: as r grows along a straight line, d stays fixed and L stays constant.' },
    { term: 'moment of inertia (I)', def: 'the geometry-weighted mass in kg·m²: disc mR²/2, ring mR², rod mL²/3, sphere 2mR²/5; the body’s angular-momentum capacity and its price of spin-up.' },
    { term: 'rate law (τ = dH/dt)', def: 'the net external torque about a point equals the rate of change of that point’s angular momentum — the fixed-axis face is τ = I·α; the general line works even while I changes.' },
    { term: 'conservation of angular momentum', def: 'zero net external torque about an axis forces I·ω constant there: the skater speeds up as I falls; a capture inherits the arriving momentum whole.' },
    { term: 'capture', def: 'a sticking collision: angular momentum about the impact axis is conserved (impact forces internal), kinetic energy is NOT (plastic deformation eats it) — and the body’s I grows by m·r².' },
    { term: 'angular impulse', def: 'the time-integral of torque, ∫τ dt — chapter 9 prices it as ΔH; the constant-torque read L(t) = M·t is its simplest face.' },
    { term: 'gyroscopic couple (C = I·ω_s·φ̇)', def: 'the couple demanded to TURN a spinning axis at precession rate φ̇ — linear in both the spin rate and the turning rate; named here, priced fully in Theory of Machines.' },
    { term: 'precession', def: 'the turning of a spin axis about another axis — the motion that makes the angular-momentum VECTOR change direction and calls the couple into existence.' },
    { term: 'spin rate (ω_s)', def: 'the body’s rotation about its own symmetry axis, in rad s⁻¹ — the first factor of the gyroscopic product and the H = I·ω stock’s multiplier.' },
  ] },
]

/* ==================== formula bank ==================== */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'Particle angular momentum', latex: 'L_O = m\\,v\\,d = m\\,v\\,r\\sin\\varphi', note: 'W1: 0.5 × 4 × 1.5 = 3.0 kg·m² s⁻¹ constant along the whole line' },
  { kind: 'formula', name: 'Circular-orbit form', latex: 'L = m\\,v\\,r = m\\,\\omega\\,r^2', note: 'W2: 0.384 kg·m² s⁻¹ both ways, ω = 3 rad s⁻¹' },
  { kind: 'formula', name: 'Rigid-body fixed-axis stock', latex: 'H_O = I_O\\,\\omega', note: 'W3: disc I = 0.72 → H = 8.64; ring same m,R → 17.28; symmetry-axis fine print' },
  { kind: 'formula', name: 'Rate law', latex: '\\tau_{ext} = \\frac{dH}{dt}', note: 'W5: constant M = 6 on I = 2.5 → L(t) = M·t exactly; ω(3) = 7.2' },
  { kind: 'formula', name: 'Conservation (zero torque)', latex: 'I_1\\,\\omega_1 = I_2\\,\\omega_2', note: 'W4: 4.2 × 2.0 = 1.6 × 5.25; K rises 8.4 → 22.05 J (muscles, not magic)' },
  { kind: 'formula', name: 'Gyroscopic couple (the glimpse)', latex: 'C = I\\,\\omega_s\\,\\dot{\\varphi}', note: 'W6: 0.5 × 120 × 0.25 = 15 N·m; linear in both rates; full pricing in Theory of Machines' },
]

/* ==================== quiz ==================== */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 8.2', items: [
    {
      q: 'A puck slides in a straight line at constant speed, passing a point O at perpendicular distance d. Its angular momentum about O, as the puck travels:',
      options: [
        'Stays constant at m·v·d — as the distance r to O grows, the arm of the velocity shrinks so the product never moves',
        'Grows without bound as the puck recedes, because r appears in L = m·v·r·sin φ',
        'Falls steadily toward zero once the puck passes its closest approach',
        'Is zero everywhere, because straight-line motion has no rotation in it',
        'Changes sign at the closest-approach point, from negative to positive',
      ],
      answer: 0,
      explain: 'L = m·v·d with d the perpendicular arm, and d is the same at every position on the line — equivalently r·sin φ = d always. The r in the r·sin φ form grows while sin φ shrinks; the product is fixed; and straight-line motion carries angular momentum about any point off the line.',
    },
    {
      q: 'A rigid body spins about a fixed symmetry axis. Its angular momentum stock reads:',
      options: [
        'H = I·ω, the moment of inertia about the axis times the spin rate — exact on a symmetry axis',
        'H = m·ω, the whole mass times the spin rate',
        'H = I·α, using the angular acceleration because stocks and rates are interchangeable',
        'H = m·v²/2, the kinetic energy relabeled as a momentum',
        'H = I·ω², carrying the square because angular momentum is an energy-like quantity',
      ],
      answer: 0,
      explain: 'H = I·ω on the symmetry-axis register (the NCERT fine print this lesson keeps): the stock is inertia × rate. I·α is the torque side of seat 8.1, the energy rows carry ω² not ω, and plain mass ignores the geometry that makes the ring store double the disc’s stock.',
    },
    {
      q: 'A skater on a light stool pulls her arms in, cutting her moment of inertia from 4.2 to 1.6 kg·m². What happens?',
      options: [
        'Her spin rate falls in proportion, because spreading less inertia means slowing down',
        'Both her spin rate and her kinetic energy stay exactly as they were',
        'Her spin rate rises to 2.0 × 4.2/1.6 = 5.25 rad s⁻¹ and her kinetic energy RISES from 8.4 J to 22.05 J — the muscles paid for the rise',
        'Her spin rate rises but her kinetic energy falls, the two ledgers trading against each other',
        'Nothing measurable changes, because angular momentum conservation freezes the whole motion',
      ],
      answer: 2,
      explain: 'Zero torque about the stool axis pins I·ω: 4.2 × 2.0 = 1.6 × 5.25. But K = I·ω²/2 doubles-plus (8.4 → 22.05 J) — the deficit is real work done by the arms against the inertial pull. L is conserved, K is NOT; the trading option has the ledger backwards.',
    },
    {
      q: 'A lump of clay hits and sticks to a rotating rod. During the capture event:',
      options: [
        'Both angular momentum and kinetic energy are conserved, as in every collision',
        'Kinetic energy is conserved but angular momentum dies, because the rod’s rotation is disturbed',
        'Angular momentum about the rod’s axis is conserved, while kinetic energy is partly destroyed by the plastic sticking',
        'Neither survives — a capture erases both ledgers completely',
        'Angular momentum is conserved only if the clay arrived along the rod’s axis',
      ],
      answer: 2,
      explain: 'The impact forces are internal to the rod+clay pair, so the angular ledger about the axis cannot move; the sticking is plastic, so K is eaten by deformation (the roster’s read: 15 J in, about 1.29 J out). The arriving clay need not ride the axis — its m·v·d is what lands, and its m·r² joins the body’s I.',
    },
    {
      q: 'A spinning disc’s axle is being turned (precessed) about a vertical axis. The couple this steering requires is:',
      options: [
        'C = I·ω_s², growing with the square of the spin because the vector turns fastest at high spin',
        'C = I·φ̇ alone — the spin rate drops out once the direction change is specified',
        'Zero, because the spin rate never changes during precession',
        'C = I·ω_s·φ̇, the product of the moment of inertia, the spin rate and the precession rate — linear in both rates',
        'C = I·ω_s/φ̇, falling as the steering gets faster, since a quick turn needs less force',
      ],
      answer: 3,
      explain: 'Steering a spin costs the product C = I·ω_s·φ̇ (W6: 0.5 × 120 × 0.25 = 15 N·m), linear in both rates. The spin’s magnitude never changes but its DIRECTION does, so dH/dt is not zero; the square option invents energy physics, and dividing by φ̇ has the steering cost upside down.',
    },
  ] },
]

/* ==================== exercises ==================== */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Practice — 8.2 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'A 0.8 kg puck slides at 3.5 m s⁻¹ along a line passing 1.2 m from point O. Find the puck’s angular momentum about O.', level: 'L1',
        solution: ['Split: the arm d = 1.2 m is the perpendicular distance from O to the line of motion.', 'Take: L = m·v·d = 0.8 × 3.5 × 1.2.', 'So: L = 3.36 kg·m² s⁻¹, constant for as long as the puck coasts.', 'Check: no force acts, so no torque about O, so the stock cannot move ✓.', 'Hence: L_O = 3.36 kg·m² s⁻¹.'],
        answer: 'L_O = 3.36 kg·m² s⁻¹' },
      { q: 'A 0.4 kg bead slides at 5 m s⁻¹ along a line whose closest approach to O is 0.9 m. At the instant it is 1.5 m from O, find sin φ and confirm L two ways.', level: 'L1',
        solution: ['Split: the arm form gives L = m·v·d = 0.4 × 5 × 0.9 = 1.8 kg·m² s⁻¹.', 'Take: at r = 1.5 m, sin φ = d/r = 0.9/1.5 = 0.6 (φ = 36.869898°).', 'So: the r-form replays L = m·v·r·sin φ = 0.4 × 5 × 1.5 × 0.6 = 1.8 ✓.', 'Check: r·sin φ = 1.5 × 0.6 = 0.9 = d — the identity that keeps the line’s ledger flat ✓.', 'Hence: sin φ = 0.6 and L = 1.8 kg·m² s⁻¹ by both routes.'],
        answer: 'sin φ = 0.6 (36.869898°); L = 1.8 kg·m² s⁻¹ both ways' },
      { q: 'A 0.3 kg bead rides a circular track of radius 1.0 m at 2.5 m s⁻¹. Find L about the center and ω.', level: 'L1',
        solution: ['Split: on a circle the arm is always r.', 'Take: L = m·v·r = 0.3 × 2.5 × 1.0 = 0.75 kg·m² s⁻¹.', 'So: ω = v/r = 2.5 rad s⁻¹, and L = m·ω·r² = 0.3 × 2.5 × 1 = 0.75 ✓.', 'Check: the track’s normal force has zero arm about the center — the stock is safe ✓.', 'Hence: L = 0.75 kg·m² s⁻¹, ω = 2.5 rad s⁻¹.'],
        answer: 'L = 0.75 kg·m² s⁻¹; ω = 2.5 rad s⁻¹' },
    ] },
    { level: 'L2', questions: [
      { q: 'A solid disc (m = 6 kg, R = 0.5 m) spins at 8 rad s⁻¹ about its symmetry axis. Find I, H, and K.', level: 'L2',
        solution: ['Split: I = mR²/2 = 6 × 0.25/2 = 0.75 kg·m².', 'Take: H = I·ω = 0.75 × 8 = 6 kg·m² s⁻¹.', 'So: K = I·ω²/2 = 0.75 × 64/2 = 24 J.', 'Check: K = H·ω/2 = 6 × 8/2 = 24 ✓ — stock times rate over two.', 'Hence: I = 0.75, H = 6 kg·m² s⁻¹, K = 24 J.'],
        answer: 'I = 0.75 kg·m²; H = 6 kg·m² s⁻¹; K = 24 J' },
      { q: 'The same mass and radius as a RING (all mass at R) spins at the same 8 rad s⁻¹. Find I, H, K — and say in one sentence why they differ from the disc.', level: 'L2',
        solution: ['Split: ring I = mR² = 6 × 0.25 = 1.5 kg·m².', 'Take: H = 1.5 × 8 = 12 kg·m² s⁻¹; K = 1.5 × 64/2 = 48 J.', 'So: every rotational quantity is exactly DOUBLE the disc’s at the same spin rate.', 'Check: the lever is geometric — the ring’s mass all sits at radius R while the disc’s averages R/√2 in the r² sum ✓.', 'Hence: I = 1.5, H = 12, K = 48 — geometry, not mass, sets the stock.'],
        answer: 'I = 1.5 kg·m²; H = 12 kg·m² s⁻¹; K = 48 J (all double the disc: the mass lives at R)' },
      { q: 'Two discs share one shaft: I₁ = 0.5 and I₂ = 0.9 kg·m², spinning together at 10 rad s⁻¹. Find the shaft’s angular momentum.', level: 'L2',
        solution: ['Split: stocks on one shaft simply add — both bodies share ω.', 'Take: I_total = 0.5 + 0.9 = 1.4 kg·m².', 'So: H = 1.4 × 10 = 14 kg·m² s⁻¹.', 'Check: each disc’s stock (5 and 9) sums to 14 ✓.', 'Hence: H = 14 kg·m² s⁻¹ — the flywheel-plus-coupling read.'],
        answer: 'H = 14 kg·m² s⁻¹' },
    ] },
    { level: 'L3', questions: [
      { q: 'A skater spins at 1.8 rad s⁻¹ with arms out (I₁ = 5.0 kg·m²), then folds to I₂ = 2.0 kg·m². Find ω₂ and the kinetic-energy change, and say who paid it.', level: 'L3',
        solution: ['Split: the stool-axis torque audit is clean — gravity and the support carry no torque about the spin axis.', 'Take: I₁·ω₁ = I₂·ω₂ → ω₂ = 5.0 × 1.8/2.0 = 4.5 rad s⁻¹.', 'So: K₁ = 0.5 × 5.0 × 3.24 = 8.1 J; K₂ = 0.5 × 2.0 × 20.25 = 20.25 J.', 'So: ΔK = 20.25 − 8.1 = 12.15 J — the KE ROSE.', 'Check: the payee is the skater herself — her muscles did 12.15 J of work pulling her arms inward against the inertial pull ✓.', 'Hence: ω₂ = 4.5 rad s⁻¹, ΔK = +12.15 J, paid by the skater — L conserved, K not.'],
        answer: 'ω₂ = 4.5 rad s⁻¹; ΔK = +12.15 J (her own muscles paid)' },
      { q: 'A rod spinning on a smooth table has I = 0.8 kg·m² about its axis and is at rest. A 0.3 kg clay ball hits at r = 0.5 m from the axis with v = 10 m s⁻¹ (the velocity ⊥ to the radius) and sticks. Find the final ω, and the kinetic-energy loss.', level: 'L3',
        solution: ['Split: the impact forces are internal to the rod+clay pair, so angular momentum about the axis is conserved.', 'Take the arriving stock: L_in = m·v·r = 0.3 × 10 × 0.5 = 1.5 kg·m² s⁻¹.', 'So the merged body: I_f = 0.8 + m·r² = 0.8 + 0.3 × 0.25 = 0.875 kg·m².', 'Then: ω_f = L_in/I_f = 1.5/0.875 = 1.714286 rad s⁻¹.', 'Check the energy honestly: K_in = 0.5 × 0.3 × 100 = 15 J; K_f = 0.5 × 0.875 × (1.714286)² = 1.2857 J — the capture destroyed 13.7143 J of motion, exactly as plastic sticking must.',
          { caption: 'The capture in two frames — before: the clay carries L = 1.5 kg·m² s⁻¹ at r = 0.5 m; after: the merged I = 0.875 kg·m² turns at 1.714286 rad s⁻¹ with only 1.2857 J of the arriving 15 J', svg: (() => { const s: string[] = []; s.push(mech8BBadge(150, 44, 'BEFORE')); s.push(mech8BCirc(150, 150, 66, c82.panel, c82.ink, 2.2)); s.push(mech8BDot(216, 150, c82.red, 5)); s.push(mech8BArrow(216, 150, 262, 150, c82.amber, 2.4)); s.push(mech8BTxt(220, 168, 'clay 0.3 kg @ 10 m s⁻¹', 11, c82.ink, 'start')); s.push(mech8BDim(150, 150, 216, 150, 'r = 0.5 m')); s.push(mech8BTxt(150, 236, 'rod at rest, I = 0.8 — L arrives 1.5, K arrives 15 J', 11.5, c82.ink)); s.push(mech8BLine(330, 60, 330, 250, c82.sep, 1.4, '5 4')); s.push(mech8BBadge(520, 44, 'AFTER (stuck)')); s.push(mech8BCirc(520, 150, 66, c82.panel, c82.ink, 2.2)); s.push(mech8BDot(586, 150, c82.red, 5)); s.push(mech8BArc(520, 150, 40, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c82.orange, 2)); s.push(mech8BTxt(520, 236, 'I_f = 0.875, ω_f = 1.714286 — K kept 1.2857 J', 11.5, c82.tealInk)); s.push(mech8BTxt(370, 284, 'L: 1.5 → 1.5 (conserved) · K: 15 → 1.2857 (the dent ate 13.7143 J)', 12.5, c82.tealInk)); return mech8BSvg(740, 306, 'A clay ball captured by a spinning rod: the angular momentum survives while nearly all the kinetic energy is destroyed', s.join('')) })() }],
        answer: 'ω_f = 1.714286 rad s⁻¹; K falls 15 → 1.2857 J (13.7143 J into the dent)' },
    ] },
    { level: 'L4', questions: [
      { q: 'A body with I = 3.0 kg·m² is driven by a constant torque M = 9 N·m. Find α, ω(4) and L(4).', level: 'L4',
        solution: ['Split: the fixed-axis rows — α = M/I.', 'Take: α = 9/3 = 3 rad s⁻².', 'So: ω(4) = α·t = 12 rad s⁻¹ and L(4) = M·t = 36 kg·m² s⁻¹.', 'Check: I·ω = 3 × 12 = 36 ✓ — the stock and the straight line agree.', 'Hence: α = 3 rad s⁻², ω(4) = 12 rad s⁻¹, L(4) = 36 kg·m² s⁻¹.'],
        answer: 'α = 3 rad s⁻²; ω(4) = 12 rad s⁻¹; L(4) = 36 kg·m² s⁻¹' },
      { q: 'A flywheel (I = 2.4 kg·m²) spins at 15 rad s⁻¹. A brake applies a constant opposing torque of 6 N·m. Find the initial stock and the stopping time.', level: 'L4',
        solution: ['Split: the initial ledger H₀ = I·ω.', 'Take: H₀ = 2.4 × 15 = 36 kg·m² s⁻¹.', 'So: the brake writes at rate −6, so t_stop = I·ω/M = 36/6 = 6 s.', 'Check: the angular-impulse view ∫M dt = ΔH gives 6·t = 36 — the same line ✓.', 'Hence: H₀ = 36 kg·m² s⁻¹ and the brake needs 6 s — the rate law read backward.'],
        answer: 'H₀ = 36 kg·m² s⁻¹; t_stop = 6 s',
        figures: [{ caption: 'The brake’s ledger — H falls linearly from 36 to 0 in 6 s under the constant −6 N·m torque; the slope IS the braking couple', svg: (() => { const s: string[] = []; const x0 = 90, y0 = 240, xt = 560, yt = 70; s.push(mech8BArrow(x0, y0, xt, y0, c82.ink, 2)); s.push(mech8BArrow(x0, y0, x0, yt, c82.ink, 2)); s.push(mech8BTxt(xt + 8, y0 + 4, 't (s)', 12, c82.ink, 'start')); s.push(mech8BTxt(x0 - 10, yt + 4, 'H (kg·m² s⁻¹)', 12, c82.ink, 'end')); s.push(mech8BLine(x0, y0 - 36 * 4.4, x0 + 6 * 70, y0, c82.teal, 3)); for (let t = 0; t <= 6; t += 2) { s.push(mech8BDot(x0 + t * 70, y0 - (36 - 6 * t) * 4.4, c82.teal, 4)); s.push(mech8BTxt(x0 + t * 70, y0 + 20, String(t), 11, c82.mid)) } s.push(mech8BTxt(x0 + 6 * 70 + 8, y0 + 4, 'stop', 12, c82.red, 'start', '700')); s.push(mech8BTxt(x0 + 190, y0 - 150, 'slope = −6 N·m (the brake)', 12, c82.amber, 'start')); s.push(mech8BTxt(370, 290, 'H₀ = 36 → 0 in exactly 6 s: I·ω/M, the rate law read backward', 12, c82.mid)); return mech8BSvg(740, 310, 'A line graph of angular momentum falling from thirty six to zero over six seconds under a constant braking torque', s.join('')) })() }] },
    ] },
    { level: 'L5', questions: [
      { q: 'A disc (I = 0.8 kg·m²) spins at 150 rad s⁻¹ while its axle is precessed at 0.2 rad s⁻¹. Find the gyroscopic couple.', level: 'L5',
        solution: ['Split: C = I·ω_s·φ̇ — the glimpse product, linear in both rates.', 'Take: C = 0.8 × 150 × 0.2.', 'So: C = 24 N·m.', 'Check: double the precession to 0.4 and the couple doubles to 48 — linear, never squared ✓.', 'Hence: C = 24 N·m (the consequence story rides Theory of Machines).'],
        answer: 'C = 24 N·m',
        figures: [{ caption: 'The precession geometry for the 24 N·m read — the spin vector of magnitude 120 kg·m² s⁻¹ being turned at 0.2 rad s⁻¹; the steering couple is the product, not a square', svg: (() => { const s: string[] = []; const cx = 250, cy = 170; s.push(mech8BCirc(cx, cy, 52, c82.panel, c82.ink, 2.4)); s.push(mech8BArc(cx, cy, 22, (-25 * Math.PI) / 180, (205 * Math.PI) / 180, c82.orange, 2)); s.push(mech8BLine(cx - 84, cy, cx + 84, cy, c82.ink, 3)); s.push(mech8BLine(cx, cy, cx, cy - 88, c82.teal, 2.6)); s.push(mech8BArrow(cx, cy - 68, cx, cy - 100, c82.teal, 3)); s.push(mech8BTxt(cx + 8, cy - 96, 'H = I·ω_s = 120', 11.5, c82.teal, 'start')); s.push(mech8BArc(cx, cy - 114, 36, (-20 * Math.PI) / 180, (170 * Math.PI) / 180, c82.green, 2.4)); s.push(mech8BTxt(cx + 46, cy - 136, 'φ̇ = 0.2 rad s⁻¹', 11, c82.green, 'start')); s.push(mech8BPill(460, 120, 'C = 0.8 × 150 × 0.2 = 24 N·m')); s.push(mech8BPill(460, 148, 'linear in ω_s AND φ̇')); s.push(mech8BTxt(370, 284, 'the spin fights the steering with exactly this couple — the door to Theory of Machines', 12, c82.mid)); return mech8BSvg(740, 306, 'A spinning disc with its axle turned at a fifth of a radian per second, requiring a twenty four newton metre couple', s.join('')) })() }] },
      { q: 'A bicycle wheel (I = 0.12 kg·m²) spins at 60 rad s⁻¹; the rider leans the bike into a turn, precessing the axle at 1.5 rad s⁻¹. Find the couple at the rider’s hands.', level: 'L5',
        solution: ['Split: C = I·ω_s·φ̇.', 'Take: C = 0.12 × 60 × 1.5.', 'So: C = 10.8 N·m.', 'Check: a slow spin (6 rad s⁻¹) would cut the feel tenfold — the product’s linearity is why a parked bike steers effortlessly ✓.', 'Hence: C = 10.8 N·m at the hands — the twist every rider knows, priced.'],
        answer: 'C = 10.8 N·m' },
    ] },
    { level: 'L6', questions: [
      { q: 'A ship’s engine flywheel (I = 1.2 kg·m²) spins at 90 rad s⁻¹ about a fore-aft shaft. When the ship pitches at 0.15 rad s⁻¹, find the gyroscopic couple and the spin’s angular momentum.', level: 'L6',
        solution: ['Split: the pitch precesses the spin axis; C = I·ω_s·φ̇.', 'Take: L_spin = I·ω_s = 1.2 × 90 = 108 kg·m² s⁻¹.', 'So: C = 1.2 × 90 × 0.15 = 16.2 N·m.', 'Check: the couple acts on the BEARINGS — which is precisely why Theory of Machines prices the reactions next ✓.', 'Hence: L_spin = 108 kg·m² s⁻¹, C = 16.2 N·m — the ship’s steering bill, glimpsed.'],
        answer: 'L_spin = 108 kg·m² s⁻¹; C = 16.2 N·m' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech802: Lesson = {
  id: 'mech-angular-momentum-gyroscopic-glimpse',
  number: '8.2',
  title: 'Angular Momentum and the Gyroscopic Glimpse',
  concepts: ['angular momentum', 'rigid body', 'fixed-axis rotation', 'conservation of angular momentum', 'moment of inertia', 'angular impulse', 'gyroscopic couple', 'precession', 'spin rate'],
  objectives: [
    'Compute a particle’s angular momentum about a named point from the arm — L = m·v·d — and prove its constancy along a straight line with the r·sin φ = d identity (W1: 3.0 kg·m² s⁻¹ at every position).',
    'Move from the one-particle ledger to the rigid body’s stock H = I·ω on the symmetry-axis register, with the geometry lever priced (W3: disc 8.64 vs ring 17.28 at the same spin).',
    'Apply the rate law τ = dH/dt forward and backward — the constant-torque line L(t) = M·t (W5: 18 at t = 3) and the brake time I·ω/M (6 s for the roster’s flywheel).',
    'Run the conservation audit honestly: name the axis, verify zero torque, then price I₁·ω₁ = I₂·ω₂ (W4: 5.25 rad s⁻¹) and the KE rise the rider’s own muscles paid (8.4 → 22.05 J).',
    'Bookkeep a capture event: angular momentum conserved (1.5 kg·m² s⁻¹ lands), kinetic energy not (15 J → 1.2857 J), the merged I grown by m·r².',
    'Price the gyroscopic couple C = I·ω_s·φ̇ once (W6: 15 N·m; bicycle 10.8; ship 16.2) and hand the direction story to Theory of Machines as the chapter summary promises.',
  ],
  prerequisites: ['mech-kinetic-diagram-free-body', 'mech-general-plane-motion-velocity', 'mech-force-vectors-and-their-resultants'],
  sources: ['ncert-keph106-particles-rotation', 'ncert-keph104-laws-of-motion', 'hibbeler-14e-dynamics', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks, ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks],
}
