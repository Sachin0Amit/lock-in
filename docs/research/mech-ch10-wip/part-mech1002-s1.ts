/* part-mech1002-s1 — seat 10.2 'Lagrange's Equations, Derived and Worked' (ENG RUN 18, orchestrator-writes
 * after the 16th+17th consecutive empty swarm deaths). Every number rides the 78 GREEN pins of
 * scripts/pin_check_mech10.py at the pinned rounding exactly. Helper family mech10B (disjoint from
 * mech10A/mech10D), palette c10B value-identical to the DLD slate. STUDY-NEVER-REPRODUCE absolute:
 * every witness, figure, quiz item and exercise below is OUR OWN. Reference ground: MIT OCW 2.003SC
 * Lagrange register + the banked Chula ch.6 virtual-work real-book register + IIT Guwahati ME101
 * (SOURCE_LOG eng-mech-ch10-ground). */
import type { Lesson, Block } from '../../../src/data/library/types'

const c10B = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f10B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech10BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech10BTxt = (x: number, y: number, s: string, size = 13, color = c10B.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f10B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech10BLine = (x1: number, y1: number, x2: number, y2: number, color = c10B.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech10BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10BDot = (x: number, y: number, color = c10B.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech10BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c10B.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech10BArrow = (x1: number, y1: number, x2: number, y2: number, color = c10B.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech10BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c10B.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech10BTxt(mx + 9, my + 4, label, 11.5, color, 'start')
    : mech10BTxt(mx, my - off, label, 11.5, color)
  return mech10BLine(x1, y1, x2, y2, color, 1.2) + mech10BDot(x1, y1, color, 2.2) + mech10BDot(x2, y2, color, 2.2) + lbl
}
const mech10BBadge = (x: number, y: number, label: string, fill = c10B.green): string => {
  const wpx = Math.max(26, label.length * 7.4 + 14)
  return `<rect x="${x - wpx / 2}" y="${y - 11}" width="${wpx}" height="22" rx="11" fill="${fill}"/>` +
    mech10BTxt(x, y + 4.5, label, 11, c10B.white, 'middle', '700')
}
const mech10BHatch = (x: number, y: number, w: number, color = c10B.mid): string => {
  const out: string[] = [mech10BLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech10BLine(x + i, y + 7, x + i - 6, y, color, 1.3))
  return out.join('')
}
const mech10BPin = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="7" fill="${c10B.white}" stroke="${c10B.ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c10B.ink}"/>`
const mech10BNum = (x: number, y: number, n: string, ring = c10B.green): string =>
  `<circle cx="${x}" cy="${y}" r="12" fill="${c10B.white}" stroke="${ring}" stroke-width="3"/>` +
  mech10BTxt(x, y + 4.5, n, 13, c10B.ink, 'middle', '700')

/* F1 — the derivation map: virtual work to the two-term engine. */
function mech10BF1(): string {
  const b: string[] = []
  b.push(mech10BRect(28, 88, 178, 74, c10B.panel, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(117, 116, 'virtual work', 13, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(117, 136, 'δT + δV = δW', 12, c10B.tealInk))
  b.push(mech10BTxt(117, 152, 'over one δq_j', 11.5, c10B.mid))
  b.push(mech10BArrow(206, 125, 240, 125, c10B.green, 2.2))
  b.push(mech10BRect(240, 42, 200, 64, c10B.white, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(340, 68, 'kinetic side', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(340, 88, 'δT rides the inertias', 11.5, c10B.amber))
  b.push(mech10BRect(240, 142, 200, 64, c10B.white, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(340, 168, 'potential side', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(340, 188, 'δV rides weights, springs', 11.5, c10B.teal))
  b.push(mech10BArrow(440, 74, 480, 105, c10B.green, 2.2))
  b.push(mech10BArrow(440, 174, 480, 145, c10B.green, 2.2))
  b.push(mech10BRect(480, 88, 232, 74, c10B.panel, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(596, 112, 'the two-term engine', 13, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(596, 132, 'd/dt(∂T/∂q̇) − ∂T/∂q + ∂V/∂q', 11.5, c10B.orange))
  b.push(mech10BTxt(596, 150, '= Q_nc (one row per dof)', 11.5, c10B.orange))
  b.push(mech10BBadge(596, 214, 'constraint forces retired', c10B.teal))
  b.push(mech10BTxt(370, 258, 'the statics seed of 6.2, grown into dynamics: workless reactions never enter the ledger', 11.5, c10B.tealInk))
  return mech10BSvg(740, 280, 'The derivation map flowing from virtual work through the kinetic and potential sides to the two-term Lagrange engine', b.join(''))
}

/* F2 — the pendulum's T/V anatomy (W1). */
function mech10BF2(): string {
  const b: string[] = []
  const px = 110, py = 60, Lr = 78
  const th = (20 * Math.PI) / 180
  const bx = px + Lr * Math.sin(th), by = py + Lr * Math.cos(th)
  b.push(mech10BHatch(px - 30, py - 12, 60))
  b.push(mech10BLine(px - 30, py - 12, px + 30, py - 12, c10B.mid, 2))
  b.push(mech10BPin(px, py))
  b.push(mech10BLine(px, py, bx, by, c10B.ink, 3))
  b.push(mech10BCirc(bx, by, 9, c10B.amber, c10B.ink, 1.5))
  b.push(mech10BArc(px, py, 40, Math.PI / 2 - th, Math.PI / 2, c10B.amber, 2))
  b.push(mech10BTxt(px + 44, py + 26, 'θ = 20°', 11.5, c10B.amber, 'start', '700'))
  b.push(mech10BTxt(110, 118, 'released from rest', 11.5, c10B.mid))
  b.push(mech10BTxt(110, 136, 'at θ = 20°', 11.5, c10B.mid))
  // energy bars
  b.push(mech10BTxt(300, 70, 'at release', 12, c10B.ink, 'middle', '700'))
  b.push(mech10BRect(280, 84, 34, 90, c10B.amber, c10B.sep, 1))
  b.push(mech10BTxt(297, 190, 'V', 12, c10B.amber, 'middle', '700'))
  b.push(mech10BTxt(297, 206, '0.9466 J', 11, c10B.tealInk))
  b.push(mech10BRect(326, 174, 34, 0.01, c10B.green, c10B.sep, 1))
  b.push(mech10BTxt(343, 190, 'T', 12, c10B.green, 'middle', '700'))
  b.push(mech10BTxt(343, 206, '0 J', 11, c10B.tealInk))
  b.push(mech10BTxt(455, 70, 'at the bottom', 12, c10B.ink, 'middle', '700'))
  b.push(mech10BRect(435, 84, 34, 0.01, c10B.amber, c10B.sep, 1))
  b.push(mech10BTxt(452, 190, 'V', 12, c10B.amber, 'middle', '700'))
  b.push(mech10BTxt(452, 206, '0 J', 11, c10B.tealInk))
  b.push(mech10BRect(481, 84, 34, 90, c10B.green, c10B.sep, 1))
  b.push(mech10BTxt(498, 190, 'T', 12, c10B.green, 'middle', '700'))
  b.push(mech10BTxt(498, 206, '0.9466 J', 11, c10B.tealInk))
  b.push(mech10BLine(560, 84, 560, 174, c10B.sep, 1.2, '4 3'))
  b.push(mech10BTxt(570, 96, '½mv² = mgL(1 − cos θ)', 11.5, c10B.ink, 'start'))
  b.push(mech10BTxt(570, 118, 'v = 0.9729 m s⁻¹', 11.5, c10B.green, 'start', '700'))
  b.push(mech10BTxt(570, 140, 'E = 0.9466 J kept', 11.5, c10B.ink, 'start'))
  b.push(mech10BRect(60, 222, 620, 34, c10B.panel, '', 0, 6))
  b.push(mech10BTxt(370, 244, 'the engine\u2019s row: θ̈ + (g/L) sin θ = 0 → ω₀ = √(g/L) = √12.2625 = 3.501785 rad s⁻¹', 12.5, c10B.tealInk, 'middle', '700'))
  return mech10BSvg(740, 280, 'The pendulum energy anatomy comparing the potential bar at release with the kinetic bar at the bottom and the equation of motion', b.join(''))
}

/* F3 — the spring-mass coordinate choice (W2), two panels. */
function mech10BF3(): string {
  const b: string[] = []
  // left panel: y from unstretched
  const sx = 130
  b.push(mech10BRect(30, 40, 300, 170, c10B.panel, '', 0, 8))
  b.push(mech10BLine(100, 60, 160, 60, c10B.mid, 2))
  b.push(mech10BHatch(100, 60, 60))
  for (let i = 0; i < 5; i++) b.push(mech10BLine(105 + i * 6, 60, 112 + i * 6, 84, c10B.ink, 1.8))
  b.push(mech10BLine(112, 84, 120, 60, c10B.ink, 1.8))
  b.push(mech10BLine(130, 84, sx, 96, c10B.ink, 1.8))
  b.push(mech10BRect(sx - 24, 96, 48, 40, c10B.amber, c10B.ink, 1.8, 4))
  b.push(mech10BTxt(sx, 121, 'm', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BArrow(sx + 40, 96, sx + 40, 150, c10B.teal, 2.2))
  b.push(mech10BTxt(sx + 52, 126, 'y', 12.5, c10B.teal, 'start', '700'))
  b.push(mech10BTxt(180, 146, 'V = ½ky² − mgy', 12, c10B.orange, 'middle', '700'))
  b.push(mech10BTxt(180, 166, 'mÿ + ky = mg', 12, c10B.ink, 'middle'))
  b.push(mech10BTxt(180, 196, 'gravity still in the row', 11.5, c10B.red))
  b.push(mech10BTxt(180, 68, 'y from the unstretched length', 12, c10B.ink, 'middle', '700'))
  // right panel: y from equilibrium
  const sx2 = 480
  b.push(mech10BRect(360, 40, 350, 170, c10B.panel, '', 0, 8))
  b.push(mech10BLine(450, 60, 510, 60, c10B.mid, 2))
  b.push(mech10BHatch(450, 60, 60))
  for (let i = 0; i < 5; i++) b.push(mech10BLine(455 + i * 6, 60, 462 + i * 6, 84, c10B.ink, 1.8))
  b.push(mech10BLine(462, 84, 470, 60, c10B.ink, 1.8))
  b.push(mech10BLine(480, 84, sx2, 110, c10B.ink, 1.8))
  b.push(mech10BRect(sx2 - 24, 110, 48, 40, c10B.amber, c10B.ink, 1.8, 4))
  b.push(mech10BTxt(sx2, 135, 'm', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BLine(400, 110, 560, 110, c10B.sep, 1.2, '4 3'))
  b.push(mech10BTxt(570, 114, 'equilibrium', 10.5, c10B.mid, 'start'))
  b.push(mech10BArrow(sx2 + 40, 110, sx2 + 40, 164, c10B.teal, 2.2))
  b.push(mech10BTxt(sx2 + 52, 140, 'y', 12.5, c10B.teal, 'start', '700'))
  b.push(mech10BTxt(535, 170, 'V = ½ky²', 12, c10B.orange, 'middle', '700'))
  b.push(mech10BTxt(535, 190, 'ÿ + (k/m)y = 0', 12, c10B.ink, 'middle'))
  b.push(mech10BTxt(535, 208, 'gravity folded out', 11.5, c10B.teal))
  b.push(mech10BTxt(535, 68, 'y from equilibrium', 12, c10B.ink, 'middle', '700'))
  b.push(mech10BBadge(370, 244, 'ω = 14.1421 rad s⁻¹ both ways', c10B.teal))
  b.push(mech10BTxt(370, 272, 'the coordinate trick: measure from equilibrium and the constant force never enters the equation', 11.5, c10B.tealInk))
  return mech10BSvg(740, 280, 'Two panels comparing the hanging spring mass described from the unstretched length against the description from equilibrium where gravity folds out', b.join(''))
}

/* F4 — the massive-pulley Atwood with the retired tensions (W3). */
function mech10BF4(): string {
  const b: string[] = []
  const px = 200, py = 78, R = 40
  b.push(mech10BCirc(px, py, R, c10B.white, c10B.ink, 2.6))
  b.push(mech10BCirc(px, py, 5, c10B.ink))
  b.push(mech10BPin(px, py))
  b.push(mech10BLine(px - 46, py - 46, px - 20, py - 20, c10B.mid, 1.6, '4 3'))
  b.push(mech10BLine(px + 20, py - 20, px + 46, py - 46, c10B.mid, 1.6, '4 3'))
  b.push(mech10BLine(80, py - 40, px - R, py, c10B.ink, 2.4))
  b.push(mech10BLine(px + R, py, 320, py + 40, c10B.ink, 2.4))
  b.push(mech10BRect(56, py - 30, 44, 44, c10B.amber, c10B.ink, 1.8, 4))
  b.push(mech10BTxt(78, py - 4, '2 kg', 11.5, c10B.ink, 'middle', '700'))
  b.push(mech10BArrow(66, py + 24, 66, py - 6, c10B.teal, 2))
  b.push(mech10BTxt(48, py + 42, 'rises', 11, c10B.teal))
  b.push(mech10BRect(298, py + 26, 44, 44, c10B.amber, c10B.ink, 1.8, 4))
  b.push(mech10BTxt(320, py + 52, '3 kg', 11.5, c10B.ink, 'middle', '700'))
  b.push(mech10BArrow(330, py + 30, 330, py + 62, c10B.teal, 2))
  b.push(mech10BTxt(352, py + 74, 'falls', 11, c10B.teal))
  b.push(mech10BBadge(px + 60, py - 58, 'T₂ 28.1380 N — retired', c10B.sep))
  b.push(mech10BBadge(px - 70, py + 66, 'T₁ 20.4814 N — retired', c10B.sep))
  b.push(mech10BTxt(px, py + R + 22, 'I = 0.4 kg m², R = 0.15 m', 11.5, c10B.mid))
  b.push(mech10BRect(430, 46, 280, 158, c10B.panel, '', 0, 8))
  b.push(mech10BTxt(570, 72, 'the one-row ledger', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(570, 98, 'T = ½(m₁ + m₂)ẏ² + ½I(ẏ/R)²', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(570, 120, 'I/R² = 17.7778 kg', 11.5, c10B.amber, 'middle'))
  b.push(mech10BTxt(570, 142, 'M_eq = m₁ + m₂ + I/R²', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(570, 164, 'M_eq = 22.7778 kg', 12, c10B.green, 'middle', '700'))
  b.push(mech10BTxt(570, 188, 'a = 9.81/22.7778 = 0.430683 m s⁻²', 11.5, c10B.green, 'middle', '700'))
  b.push(mech10BTxt(370, 236, 'the engine hands M_eq ÿ = (m₂ − m₁)g — the rope tensions Newton needed are workless bookkeeping here', 11.5, c10B.tealInk))
  b.push(mech10BTxt(370, 258, 'Newton\u2019s rows still price them on demand: T₂ = 28.1380 N, T₁ = 20.4814 N, (T₂ − T₁)R = I·α', 11.5, c10B.mid))
  return mech10BSvg(740, 280, 'The massive pulley Atwood machine with both rope tensions marked as retired beside the equivalent mass ledger', b.join(''))
}

/* F5 — the generalized-force geometry. */
function mech10BF5(): string {
  const b: string[] = []
  b.push(mech10BRect(30, 42, 380, 196, c10B.panel, '', 0, 8))
  const ox = 150, oy = 170
  b.push(mech10BLine(ox, oy, ox + 210, oy - 60, c10B.ink, 2.6))
  b.push(mech10BDot(ox, oy, c10B.ink, 5))
  b.push(mech10BTxt(ox - 16, oy + 16, 'rᵢ(q)', 12, c10B.ink, 'middle', '700'))
  b.push(mech10BArrow(ox + 90, oy - 26, ox + 90, oy - 96, c10B.amber, 2.4))
  b.push(mech10BTxt(ox + 104, oy - 88, 'Fᵢ', 13, c10B.amber, 'start', '700'))
  b.push(mech10BLine(ox + 90, oy - 26, ox + 160, oy - 72, c10B.teal, 2, '5 4'))
  b.push(mech10BTxt(ox + 170, oy - 66, '∂rᵢ/∂q_j', 12, c10B.teal, 'start', '700'))
  b.push(mech10BLine(ox + 90, oy - 96, ox + 118, oy - 87, c10B.sep, 1.4, '3 3'))
  b.push(mech10BArc(ox + 90, oy - 26, 30, Math.PI / 2 - 0.28, Math.PI / 2 + 0.05, c10B.orange, 2))
  b.push(mech10BTxt(ox + 116, oy - 40, 'φ', 12, c10B.orange, 'start', '700'))
  b.push(mech10BTxt(220, 96, 'Q_j = Fᵢ cos φ along the coordinate', 12, c10B.ink, 'start', '700'))
  b.push(mech10BTxt(220, 120, 'the dot product reads the wage', 11.5, c10B.mid, 'start'))
  b.push(mech10BRect(440, 42, 270, 196, c10B.white, c10B.sep, 1.4, 8))
  b.push(mech10BTxt(575, 72, 'generalized force', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(575, 100, 'Q_j = Σᵢ Fᵢ · (∂rᵢ/∂q_j)', 12.5, c10B.orange, 'middle', '700'))
  b.push(mech10BTxt(575, 130, 'one Q per coordinate:', 11.5, c10B.mid, 'middle'))
  b.push(mech10BTxt(575, 152, 'weight mg → Q_θ = −mgL sin θ', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(575, 174, 'driving torque M → Q_θ = M', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(575, 196, 'friction F → Q_x = −F', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(575, 222, 'units: N or N·m — the q\u2019s units set the wage\u2019s units', 10.5, c10B.tealInk, 'middle'))
  return mech10BSvg(740, 280, 'The generalized force geometry showing a force projected onto the partial derivative direction of the coordinate', b.join(''))
}

/* F6 — the five-step procedure. */
function mech10BF6(): string {
  const b: string[] = []
  const xs = [40, 180, 320, 460, 600]
  const titles = ['choose the q\u2019s', 'census constraints', 'write T and V', 'run the engine', 'read the row']
  const subs = ['complete +', 'holonomic only,', 'in the q\u2019s', 'two terms,', 'solve, check,', 'independent', 'one per dof', 'no reactions', 'one per dof', 'sanity-check']
  for (let i = 0; i < 5; i++) {
    b.push(mech10BRect(xs[i], 92, 118, 84, i % 2 === 0 ? c10B.panel : c10B.white, c10B.sep, 1.4, 8))
    b.push(mech10BNum(xs[i] + 59, 116, String(i + 1), i % 2 === 0 ? c10B.green : c10B.amber))
    b.push(mech10BTxt(xs[i] + 59, 146, titles[i], 12, c10B.ink, 'middle', '700'))
    b.push(mech10BTxt(xs[i] + 59, 164, subs[i * 2], 10.5, c10B.mid, 'middle'))
    if (i < 4) b.push(mech10BArrow(xs[i] + 118, 134, xs[i + 1] - 2, 134, c10B.green, 2))
  }
  b.push(mech10BTxt(370, 58, 'the five-step procedure — the same ritual every witness of this lesson ran', 12.5, c10B.ink, 'middle', '700'))
  b.push(mech10BTxt(370, 222, 'step 2 is the honesty gate: a non-holonomic bond (the general rolling disk) breaks the register', 11.5, c10B.tealInk, 'middle'))
  b.push(mech10BTxt(370, 246, 'step 5 is the honesty chip: check the physics the row claims before shipping it', 11.5, c10B.tealInk, 'middle'))
  b.push(mech10BBadge(370, 268, 'formulation errors hide — sanity-check always', c10B.amber))
  return mech10BSvg(740, 280, 'A five step flowchart of the Lagrange procedure from choosing coordinates through running the engine to reading the equation', b.join(''))
}

/* S1 — the pendulum swing ledger (L2 solution figure). */
function mech10BS1(): string {
  const b: string[] = []
  const rows: [number, number, number, string][] = [
    [0.8, 3.501785, 1.7943, 'L = 0.8 m'],
    [1.8, 2.334524, 2.6914, 'L = 1.8 m'],
    [2.45, 2.001020, 3.1400, 'L = 2.45 m'],
  ]
  b.push(mech10BTxt(370, 40, 'the swing ledger: longer string, slower clock', 12.5, c10B.ink, 'middle', '700'))
  const x0 = 120, bw = 140, gap = 60
  for (let i = 0; i < 3; i++) {
    const [L, w, T, lbl] = rows[i]
    const x = x0 + i * (bw + gap)
    const hgt = (T / 3.1400) * 110
    b.push(mech10BRect(x, 210 - hgt, bw, hgt, i === 1 ? c10B.amber : c10B.green, c10B.sep, 1.2, 6))
    b.push(mech10BTxt(x + bw / 2, 226, lbl, 11.5, c10B.ink, 'middle', '700'))
    b.push(mech10BTxt(x + bw / 2, 188 - hgt, 'ω = ' + w.toFixed(6), 11, c10B.tealInk, 'middle'))
    b.push(mech10BTxt(x + bw / 2, 204 - hgt > 190 ? 204 - hgt : 190, 'T = ' + T.toFixed(4) + ' s', 11, c10B.orange, 'middle'))
  }
  b.push(mech10BTxt(370, 252, 'ω = √(g/L): the frequency reads the string, never the bob\u2019s mass', 11.5, c10B.tealInk, 'middle'))
  b.push(mech10BBadge(370, 270, 'ω₀ = √(g/L)', c10B.teal))
  return mech10BSvg(740, 280, 'The pendulum swing ledger with period bars for lengths 0.8 1.8 and 2.45 metres', b.join(''))
}

/* S2 — the honesty band chart (L4 solution figure). */
function mech10BS2(): string {
  const b: string[] = []
  const ox = 90, oy = 220, W = 560, H = 160
  b.push(mech10BArrow(ox, oy, ox + W, oy, c10B.ink, 1.8))
  b.push(mech10BArrow(ox, oy, ox, oy - H, c10B.ink, 1.8))
  b.push(mech10BTxt(ox + W / 2, oy + 24, 'amplitude θ₀ (rad)', 11.5, c10B.ink, 'middle'))
  b.push(mech10BTxt(ox - 12, oy - H - 8, 'T_exact/T_small', 11, c10B.ink, 'start', '700'))
  const pts: string[] = []
  for (let i = 0; i <= 50; i++) {
    const t = 0.05 + (0.5 - 0.05) * (i / 50)
    const y = 1 + (t * t) / 16 + (11 * t * t * t * t) / 3072
    const X = ox + ((t - 0.05) / 0.5) * (W - 60)
    const Y = oy - ((y - 1.0) / 0.02) * H
    pts.push(`${X.toFixed(1)},${Y.toFixed(1)}`)
  }
  b.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c10B.orange}" stroke-width="2.6"/>`)
  const mark = (t: number, y: number, lbl: string, dy: number) => {
    const X = ox + ((t - 0.05) / 0.5) * (W - 60)
    const Y = oy - ((y - 1.0) / 0.02) * H
    b.push(mech10BCirc(X, Y, 5, c10B.red, c10B.ink, 1.4))
    b.push(mech10BTxt(X + 12, Y + dy, lbl, 11, c10B.ink, 'start', '700'))
  }
  mark(0.35, 1.007710, 'θ₀ = 0.35 → 1.007710 (+0.771 %)', -14)
  mark(0.5, 1.015849, 'θ₀ = 0.50 → 1.015849 (+1.585 %)', 24)
  for (const t of [0.1, 0.2, 0.3, 0.4, 0.5]) {
    const X = ox + ((t - 0.05) / 0.5) * (W - 60)
    b.push(mech10BLine(X, oy, X, oy + 5, c10B.mid, 1.2))
    b.push(mech10BTxt(X, oy + 18, t.toFixed(1), 10.5, c10B.mid, 'middle'))
  }
  b.push(mech10BLine(ox - 6, oy - ((1.00771 - 1) / 0.02) * H, ox + W - 60, oy - ((1.00771 - 1) / 0.02) * H, c10B.sep, 1.2, '4 4'))
  b.push(mech10BTxt(560, 258, 'the series 1 + θ₀²/16 + 11θ₀⁴/3072 — the honesty chip of the whole book', 11.5, c10B.tealInk, 'middle'))
  return mech10BSvg(740, 280, 'The exact to small-angle period ratio curve rising gently with amplitude and marking the 0.35 and 0.5 rad points', b.join(''))
}
