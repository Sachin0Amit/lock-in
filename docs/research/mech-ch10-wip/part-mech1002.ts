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
const openingBlocks: Block[] = [
  { kind: 'heading', text: 'The engine that retires the constraints' },
  { kind: 'para', text: 'Chapter 10.1 handed you the coordinates: the pendulum lives happily on the single angle $\\theta$, the crank-slider on the single crank angle, the bead on the hoop on one coordinate along the wire. What it withheld is the machine that turns those coordinates into equations of motion without ever writing a reaction force. That machine is Lagrange\u2019s equation, and this lesson builds it once and then runs it on three witnesses until the ritual is muscle memory.' },
  { kind: 'para', text: 'The seed was planted back in the virtual-work lesson of chapter 6: constraint forces are workless under any displacement the system can actually make, so a bookkeeping built on work never has to carry them. Here we grow that statics idea into dynamics. The kinetic energy $T$ and the potential energy $V$ become the only actors, the constraints retire themselves into the choice of coordinates, and one compact row per degree of freedom spills out of the algebra.' },
  { kind: 'para', text: 'The promise of this lesson is specific. Derive the engine honestly from virtual work, state the five-step procedure that operationalizes it, and then price three witnesses — the simple pendulum, the hanging spring-mass, and the massive-pulley Atwood — down to the last pinned digit: $\\omega_0 = 3.501785$ rad s⁻¹ for the pendulum, $\\omega = 14.1421$ rad s⁻¹ for the spring, $a = 0.430683$ m s⁻² for the Atwood. The next lesson then solves one of these witnesses four different ways to prove the formulations agree.' },
  { kind: 'para', text: 'How this lesson reads, in one paragraph: sections 1 and 2 build the engine honestly \u2014 virtual work first, then the two-term row \u2014 and sections 3 through 5 run it on the three witnesses the register cares about, each witness priced to the pinned digit and each teaching one trick of the trade (the one-row pendulum, the coordinate-origin trick, the folded spin inertia). Section 6 collects the ritual into the five-step procedure and states the advantage-disadvantage register without varnish. The exercises then re-run the ritual on fresh machines so the method, not the mnemonic, is what you leave with.' },
  { kind: 'callout', tone: 'insight', title: 'Why the engine matters', text: 'Newton\u2019s method writes one row per body and drags every constraint force into the algebra as an unknown to be eliminated. Lagrange\u2019s method writes one row per degree of freedom and the constraint forces never appear at all — they were never invited. For a three-body machine with two rods and a pulley, that is the difference between five unknowns and one \u2014 and, more importantly, between an algebra that can hide a slip and one that cannot.' },
]

const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'Virtual work, re-read as dynamics' },
  { kind: 'para', text: 'Chapter 6\u2019s principle said: for a system in equilibrium, the virtual work of all forces over any admissible virtual displacement vanishes, $\\sum_i \\mathbf{F}_i \\cdot \\delta \\mathbf{r}_i = 0$, because the workless constraint reactions contribute nothing. Dynamics re-reads the same sentence with d\u2019Alembert\u2019s twist: an accelerating body behaves, under a virtual displacement, as if an inertial force $-m_i \\mathbf{a}_i$ rode along with it. The equilibrium condition becomes $\\sum_i (\\mathbf{F}_i - m_i \\mathbf{a}_i) \\cdot \\delta \\mathbf{r}_i = 0$ — and the constraint reactions are still workless, still absent.' },
  { kind: 'para', text: 'Now split each real force into its conservative piece (gravity, a spring) and its non-conservative remainder (a driving torque, friction). Over a virtual displacement the conservative piece is exactly the negative gradient of the potential, and the inertial term integrates into a virtual change of kinetic energy. Collecting the pieces gives the dynamical virtual-work statement: $\\delta T + \\delta V = \\delta W_{nc}$ — the virtual change in kinetic energy plus the virtual change in potential energy equals the virtual work of the non-conservative forces alone. Everything else has retired.' },
  { kind: 'para', text: 'The generalized forces ride the same displacement. If the system\u2019s configuration is described by coordinates $q_1, \\dots, q_d$, each particle position is a function $\\mathbf{r}_i(q)$, and a virtual displacement $\\delta q_j$ of coordinate $j$ carries every particle by $\\delta \\mathbf{r}_i = (\\partial \\mathbf{r}_i / \\partial q_j) \\, \\delta q_j$. The work of the non-conservative forces over that displacement defines the $j$-th generalized force, $Q_{nc,j} = \\sum_i \\mathbf{F}_{nc,i} \\cdot (\\partial \\mathbf{r}_i / \\partial q_j)$ — the wage the external world pays per unit of that coordinate. Figure 1 maps the whole derivation.' },
  { kind: 'figure', caption: 'The derivation map: the virtual-work seed of chapter 6 splits into a kinetic side and a potential side and re-assembles as the two-term engine, one row per degree of freedom.', svg: mech10BF1() },
  { kind: 'example', title: 'Price a generalized force — the pendulum\u2019s weight', steps: [
    'The pendulum bob sits at $x = L \\sin\\theta$, $y = -L \\cos\\theta$ below the pivot; the only non-conservative force is nothing — gravity is conservative and goes into $V$.',
    'So $Q_{nc,\\theta} = 0$ for the ideal pendulum: the entire weight enters through the potential $V = mgL(1 - \\cos\\theta)$ instead.',
    'Had a driving torque $M(t)$ acted on the string, its generalized force would be $Q_{nc,\\theta} = M$ — torque is literally the wage per radian.',
    'Had a horizontal wind force $F$ pushed the bob, $Q_{nc,\\theta} = F \\cdot (\\partial x/\\partial \\theta) = F L \\cos\\theta$ — the projection the geometry pays.',
  ] },
]

const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'The Lagrangian and the two-term engine' },
  { kind: 'para', text: 'Define the Lagrangian $L = T - V$ — kinetic energy minus potential energy, both written purely in the generalized coordinates $q_j$ and their rates $\\dot{q}_j$. The sign is not decoration: the minus is what makes the engine below read the restoring pull of potentials correctly. For the mechanical systems of this book, $V$ depends on coordinates only and never on velocities, so $\\partial V / \\partial \\dot{q}_j = 0$ — an honesty note the derivations sometimes blur, named here plainly.' },
  { kind: 'para', text: 'Carrying the virtual-work statement through the coordinate chain (each $\\delta \\mathbf{r}_i$ expressed through $\\delta q_j$, then collecting coefficients of each independent $\\delta q_j$) produces, for every coordinate $j$, the two-term engine: $\\frac{d}{dt}\\left(\\frac{\\partial T}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial T}{\\partial q_j} + \\frac{\\partial V}{\\partial q_j} = Q_{nc,j}$. The first term is the inertia of coordinate $j$ (its momentum rate), the second is how the inertia itself shifts as the geometry changes, and the third is the restoring pull of the stored energy. When the non-conservative forces vanish, the right side is zero and the row closes itself.' },
  { kind: 'para', text: 'Because $\\partial V/\\partial \\dot{q}_j = 0$, the engine reads identically with $L = T - V$ inside the derivative: $\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial L}{\\partial q_j} = Q_{nc,j}$. The compact $L$-form is the one textbooks canonize; the $T, V$ form is the one you will actually compute with, because $T$ and $V$ are quantities you already know how to write from chapters 5 through 9. Both say the same thing.' },
  { kind: 'para', text: 'A reading discipline for the engine itself, because the formula rewards care: $\\partial T/\\partial \\dot{q}_j$ means differentiate the kinetic energy with respect to the RATE of coordinate $j$, treating every other rate and coordinate as constant \u2014 for the pendulum that is $mL^2\\dot{\\theta}$, the angular momentum about the pivot. Its time derivative then captures both the acceleration and any inertia that changes with configuration. $\\partial T/\\partial q_j$ is zero on every witness of this lesson (their inertias are configuration-free) but comes alive on mechanisms where the geometry moves the masses \u2014 the crank-slider\u2019s $T$ carries $\\theta$ explicitly. And $\\partial V/\\partial q_j$ is the restoring pull: for the pendulum, $mgL\\sin\\theta$. Three partials, one row, no reactions.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE register names Lagrange\u2019s equation', text: 'The syllabus line reads: energy formulations; Lagrange\u2019s equation. Expect a constraint-heavy system (two rods, a pulley with inertia, a rolling body) where Newton\u2019s rows would need three or more unknown reactions, and Lagrange hands the equation of motion in one line. The examinable skill is choosing coordinates well and then computing $T$ and $V$ without a slip — the engine itself is mechanical.' },
]

const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'Witness 1 — the simple pendulum in one row' },
  { kind: 'para', text: 'Take the pinned witness: a bob of mass $m = 2$ kg on a massless string of length $L = 0.8$ m, swinging in a plane, the angle $\\theta$ measured from the vertical. One coordinate, zero non-conservative forces — the engine should close the whole system in a single row. The kinetic energy is $T = \\tfrac{1}{2} m L^2 \\dot{\\theta}^2$ (the bob\u2019s speed is $L\\dot{\\theta}$), and taking the zero of potential at the pivot level the bob climbs to, the potential is $V = mgL(1 - \\cos\\theta)$.' },
  { kind: 'para', text: 'Run the engine. $\\partial T/\\partial \\dot{\\theta} = mL^2\\dot{\\theta}$, and its time derivative is $mL^2\\ddot{\\theta}$. $\\partial T/\\partial \\theta = 0$ because $T$ never mentions the angle. $\\partial V/\\partial \\theta = mgL\\sin\\theta$. The row assembles itself: $mL^2\\ddot{\\theta} + mgL\\sin\\theta = 0$, or dividing by $mL^2$, $\\ddot{\\theta} + (g/L)\\sin\\theta = 0$. One row, no pivot reaction, no string tension — the two constraint forces of the problem retired before the algebra began.' },
  { kind: 'para', text: 'Small swings linearize $\\sin\\theta \\approx \\theta$ and hand the prototype oscillator $\\ddot{\\theta} + (g/L)\\theta = 0$ with $\\omega_0 = \\sqrt{g/L} = \\sqrt{12.2625} = 3.501785$ rad s⁻¹, period $T = 2\\pi/\\omega_0 = 1.7943$ s and frequency $f = 0.5573$ Hz. The engine also prices the not-so-small: at $\\theta = 20°$ the exact row gives $\\ddot{\\theta} = -(g/L)\\sin 20° = -4.1940$ rad s⁻². And the energy ledger closes exactly as chapter 9 would demand: released from rest at $20°$, $E = mgL(1 - \\cos 20°) = 0.9466$ J, and at the bottom $\\tfrac{1}{2}mv^2 = 0.9466$ J gives $v = 0.9729$ m s⁻¹. Figure 2 draws the anatomy.' },
  { kind: 'figure', caption: 'The pendulum\u2019s T/V anatomy: the release state holds 0.9466 J all potential, the bottom state holds 0.9466 J all kinetic, and the engine\u2019s single row sits beneath both.', svg: mech10BF2() },
  { kind: 'example', title: 'The full Lagrange read, line by line', steps: [
    'Coordinates: $\\theta$ alone (10.1\u2019s census — complete and independent). Constraints: the string, $x^2 + y^2 = L^2$, already absorbed.',
    'Write the energies: $T = \\tfrac{1}{2} m L^2 \\dot{\\theta}^2$ and $V = mgL(1 - \\cos\\theta)$; the Lagrangian is $L_{\\text{sys}} = \\tfrac{1}{2}mL^2\\dot{\\theta}^2 - mgL(1 - \\cos\\theta)$.',
    'Run the two terms: $\\frac{d}{dt}(mL^2\\dot{\\theta}) = mL^2\\ddot{\\theta}$ and $\\partial L_{\\text{sys}}/\\partial \\theta = -mgL\\sin\\theta$; the engine states $mL^2\\ddot{\\theta} + mgL\\sin\\theta = 0$.',
    'Read the row: $\\ddot{\\theta} + (g/L)\\sin\\theta = 0$; small swings give $\\omega_0 = 3.501785$ rad s⁻¹, $T = 1.7943$ s, $f = 0.5573$ Hz.',
    'Cross-check the physics: at $\\theta = 20°$, $\\ddot{\\theta} = -4.1940$ rad s⁻² pointing back toward vertical; the energy read $E = 0.9466$ J matches chapter 9\u2019s work-energy ledger digit for digit.',
  ] },
]
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'Witness 2 — the hanging spring-mass and the coordinate trick' },
  { kind: 'para', text: 'The second witness is the pinned hanging oscillator: a mass $m = 2$ kg on a spring of stiffness $k = 400$ N m⁻¹, free to bounce vertically. This witness teaches the single most useful coordinate trick in the Lagrange toolkit — where you measure your coordinate from decides how much algebra you carry. Describe the mass by $y$ measured downward from the spring\u2019s unstretched length and the potential carries both elastic and gravitational pieces: $V = \\tfrac{1}{2}ky^2 - mgy$.' },
  { kind: 'para', text: 'Run the engine with that read: $\\frac{d}{dt}(m\\dot{y}) - 0 + (ky - mg) = 0$, i.e. $m\\ddot{y} + ky = mg$. The row is honest — but gravity still sits in it, and the motion looks like an oscillation around a shifted center. The static equilibrium is where the spring force balances the weight: $k y_{st} = mg$, giving $y_{st} = mg/k = 2 \\times 9.81/400 = 0.04905$ m of stretch (the spring pulls up with $400 \\times 0.04905 = 19.62$ N, exactly the $19.62$ N weight).' },
  { kind: 'para', text: 'Now the trick: measure a new coordinate from equilibrium instead. The stored energy about that point is purely $V = \\tfrac{1}{2}k y^2$ — the linear $-mgy$ term has been folded away by the choice of origin, because at equilibrium $ky_{st} = mg$ makes the constant and linear pieces cancel against the elastic quadratic. The engine now hands $\\ddot{y} + (k/m)y = 0$ with $\\omega = \\sqrt{k/m} = \\sqrt{200} = 14.1421$ rad s⁻¹ and period $T = 2\\pi/\\omega = 0.4443$ s. The frequency is invariant — $14.1421$ rad s⁻¹ both ways — because a coordinate shift cannot change the physics, only the bookkeeping. Figure 3 shows both reads side by side.' },
  { kind: 'para', text: 'The trick generalizes beyond springs, and naming the general form is worth the sentences. Any constant force in a row \u2014 gravity, a pre-load, a steady wind \u2014 shifts the equilibrium by $F_{const}/k$ and folds out entirely when the coordinate is measured from that shifted center: the constant\u2019s derivative is zero, so the two-term engine never sees it. What remains untouched is the STIFFNESS $k$ and therefore the frequency: $\\omega = \\sqrt{k/m} = 14.1421$ rad s⁻¹ is a property of the restoring law, not of where you set your zero. The examinee\u2019s shortcut: differentiate the potential TWICE at equilibrium ($V″(y_{st}) = k$) and read $\\omega = \\sqrt{V″/m}$ \u2014 origin-free by construction, and the same second-derivative logic chapter 6 used for stability.' },
  { kind: 'figure', caption: 'The coordinate choice, two panels: measured from the unstretched length the equation still carries gravity; measured from equilibrium gravity folds out and the oscillator reads clean.', svg: mech10BF3() },
  { kind: 'example', title: 'One witness, two coordinate reads', steps: [
    'Read A (unstretched origin): $V = \\tfrac{1}{2}ky^2 - mgy$; the engine gives $m\\ddot{y} + ky = mg$ — an oscillator centered at $y_{st} = mg/k = 0.04905$ m.',
    'Verify the center: at $y = y_{st}$ the row reads $k y_{st} = mg$: $400 \\times 0.04905 = 19.62$ N $= mg$ — equilibrium confirmed.',
    'Read B (equilibrium origin): $V = \\tfrac{1}{2}ky^2$; the engine gives $\\ddot{y} + (k/m)y = 0$ with $\\omega = \\sqrt{200} = 14.1421$ rad s⁻¹.',
    'The lesson: same physics, same $\\omega = 14.1421$ rad s⁻¹, same $T = 0.4443$ s — but Read B\u2019s row is the one you want on an exam: no standing force to carry, no shifted center to explain.',
  ] },
]

const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'Witness 3 — the massive-pulley Atwood' },
  { kind: 'para', text: 'The third witness is the machine chapter 9\u2019s impulse ledger already met wearing different clothes: two masses hung over a pulley whose inertia is not negligible. The pinned build: $m_1 = 2$ kg on the left rising, $m_2 = 3$ kg on the right falling, pulley moment of inertia $I = 0.4$ kg m², radius $R = 0.15$ m, rope inextensible and slip-free. The rolling bond of chapter 8 ties the pulley\u2019s spin to the rope\u2019s travel, so the whole machine rides ONE coordinate: $y$, the descent of $m_2$.' },
  { kind: 'para', text: 'Write the energies in that single coordinate. Every rope speed is $\\dot{y}$ (the rope is inextensible), and the pulley spins at $\\dot{y}/R$; the kinetic energy is $T = \\tfrac{1}{2}(m_1 + m_2)\\dot{y}^2 + \\tfrac{1}{2}I(\\dot{y}/R)^2$. The potential (taking $V = 0$ at the start, $y$ down): as $m_2$ falls $y$, $m_1$ rises $y$, so $V = (m_1 - m_2)gy$. Run the engine: $\\frac{d}{dt}\\left[(m_1 + m_2 + I/R^2)\\dot{y}\\right] - 0 + (m_1 - m_2)g = 0$ — one row, $M_{eq}\\,\\ddot{y} = (m_2 - m_1)g$, where $M_{eq} = m_1 + m_2 + I/R^2$ is the machine\u2019s equivalent mass.' },
  { kind: 'para', text: 'Price it at the pinned values. $I/R^2 = 0.4/0.0225 = 17.7778$ kg — the pulley\u2019s spin inertia masquerading as two extra kilograms of rope. $M_{eq} = 2 + 3 + 17.7778 = 22.7778$ kg. The acceleration: $a = (m_2 - m_1)g/M_{eq} = 9.81/22.7778 = 0.430683$ m s⁻². The closure check: $M_{eq} \\, a = 22.7778 \\times 0.430683 = 9.81$ N, exactly the net drive $(m_2 - m_1)g$ — the row balances to the last digit. Figure 4 draws the machine and its one-row ledger.' },
  { kind: 'para', text: 'Now the teaching point the lesson is named for. Newton\u2019s route prices the rope tensions as it goes: $T_2 = m_2(g - a) = 3 \\times 9.379317 = 28.1380$ N on the falling side and $T_1 = m_1(g + a) = 2 \\times 10.240683 = 20.4814$ N on the rising side, with the pulley\u2019s torque row $(T_2 - T_1)R = I\\alpha$ closing at $\\alpha = a/R = 2.8712$ rad s⁻² ($(28.1380 - 20.4814) \\times 0.15 = 1.14849$ N·m $= 0.4 \\times 2.87122$). Lagrange never needed them — the tensions are workless under the rope\u2019s constraint, internal bookkeeping the coordinate choice retired. But the discipline stands: when the design question asks for the rope load, Newton\u2019s rows are the honest tool, and the sanity check ($M_{eq}a = 9.81$ N) guards the Lagrange result either way.' },
  { kind: 'para', text: 'Why the pulley\u2019s disguise is honest, in one paragraph: the no-slip bond converts the rim\u2019s rotation into rope travel one-to-one, so the spin kinetic energy $\\tfrac{1}{2}I\\Omega^2$ with $\\Omega = \\dot{y}/R$ is EXACTLY the translational energy a mass $I/R^2$ would carry at the rope\u2019s speed. Nothing is approximated \u2014 $17.7778$ kg is an identity, not an analogy. The disguise also explains the two-tension structure from the Newton side: a rim with inertia needs a net torque to spin up, and a net torque demands a tension difference. Massless rim, zero torque demand, equal tensions; massive rim, the difference $I\\alpha/R = 0.4 \\times 2.87122/0.15 = 7.6566$ N \u2014 which is exactly $T_2 - T_1$, the two engines\u2019 bookkeeping meeting at the same number from opposite directions.' },
  { kind: 'figure', caption: 'The massive-pulley Atwood: both rope tensions badge as retired beside the machine, while the one-row ledger assembles M_eq = 22.7778 kg and reads a = 0.430683 m s⁻².', svg: mech10BF4() },
  { kind: 'example', title: 'The Atwood\u2019s Lagrange read, start to digits', steps: [
    'One coordinate: $y$, the descent of $m_2$ — the rope bond makes every other position follow (the 10.1 census priced this machine at one dof).',
    'Energies: $T = \\tfrac{1}{2}(m_1 + m_2)\\dot{y}^2 + \\tfrac{1}{2}I(\\dot{y}/R)^2$ and $V = (m_1 - m_2)gy$ — all in $y$ and $\\dot{y}$.',
    'Engine: $\\frac{d}{dt}\\left[(m_1 + m_2 + I/R^2)\\dot{y}\\right] + (m_1 - m_2)g = 0$, i.e. $M_{eq}\\ddot{y} = (m_2 - m_1)g$ with $M_{eq} = 22.7778$ kg.',
    'Read: $a = 9.81/22.7778 = 0.430683$ m s⁻²; closure $M_{eq}a = 9.81$ N $= (m_2 - m_1)g$ — exact.',
    'Newton on demand: $T_2 = 28.1380$ N, $T_1 = 20.4814$ N, torque row $(T_2 - T_1)R = 1.14849$ N·m $= I\\alpha$ with $\\alpha = 2.8712$ rad s⁻² — the retired forces priced in one extra minute when the question asks.',
  ] },
]

const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'Generalized forces and the five-step procedure' },
  { kind: 'para', text: 'One gear remains before the procedure: feeding external, non-conservative actions into the engine. The generalized force $Q_{nc,j} = \\sum_i \\mathbf{F}_i \\cdot (\\partial \\mathbf{r}_i/\\partial q_j)$ is the dot product of each applied force with the direction the coordinate $q_j$ carries the system — the wage per unit of $q_j$, in newtons if $q_j$ is a length and in newton-metres if $q_j$ is an angle. A weight that has NOT been absorbed into $V$ would read $Q_\\theta = -mgL\\sin\\theta$ on the pendulum; a driving torque $M$ reads $Q_\\theta = M$ directly; a friction force $F$ opposing a slide $x$ reads $Q_x = -F$. Figure 5 draws the projection geometry.' },
  { kind: 'figure', caption: 'The generalized-force geometry: each applied force is projected onto the direction the coordinate moves the system, and the dot product is the wage Q_j.', svg: mech10BF5() },
  { kind: 'para', text: 'The full ritual compresses into five steps, drawn in Figure 6. First, choose coordinates that locate every part and vary independently (10.1\u2019s complete-and-independent test). Second, census the constraints and confirm every one is holonomic — the register breaks on velocity-level bonds like the general rolling disk. Third, write $T$ and $V$ purely in the chosen coordinates and rates. Fourth, run the two-term engine once per coordinate. Fifth, read the resulting row as the equation of motion and sanity-check the physics it claims.' },
  { kind: 'figure', caption: 'The five-step procedure: choose the coordinates, census the constraints, write T and V, run the engine, read and check the row.', svg: mech10BF6() },
  { kind: 'para', text: 'The register has two sides, stated honestly. The advantage: constraint forces retire themselves, one row per degree of freedom, and the witnesses above show the algebra shrinking — the Atwood\u2019s two tensions and the pendulum\u2019s pivot reaction never entered a single line. The disadvantage is the flip side: because the reaction forces never appear, a formulation error hides inside a plausible-looking row instead of contradicting a force balance. The discipline that catches it is the sanity check — the closure $M_{eq}a = (m_2 - m_1)g$, the energy read $E = 0.9466$ J, the small-oscillation honesty band: at amplitude $\\theta_0 = 0.35$ rad the exact period runs $1.007710$ times the small-angle period, so the small-angle clock undersells by $0.771\\%$. Chapter 9\u2019s energy ledger and this lesson\u2019s engine agree digit for digit wherever both can reach — that agreement is the sanity check passing.' },
  { kind: 'example', title: 'The five steps on a fresh machine \u2014 a rod swinging about one end', steps: [
    'Step 1, coordinates: the rod\u2019s angle $\\theta$ from vertical \u2014 one dof, complete and independent (the pin fixes everything else).',
    'Step 2, constraints: the pin is holonomic and workless; no non-holonomic bond in sight \u2014 the register is legal.',
    'Step 3, energies: $T = \\tfrac{1}{2}I_O\\dot{\\theta}^2$ with $I_O = mL^2/3$; $V = mgL(1 - \\cos\\theta)/2$ (the centre of mass climbs $L(1 - \\cos\\theta)/2$).',
    'Step 4, engine: $\\frac{d}{dt}(I_O\\dot{\\theta}) + mgL\\sin\\theta/2 = 0$ \u2014 one row, and small swings read $\\omega_0 = \\sqrt{mgL/(2I_O)} = \\sqrt{3g/(2L)}$: the compound-pendulum law.',
    'Step 5, sanity: at $L = 1.2$ m the rate is $\\sqrt{3 \\times 9.81/2.4} = \\sqrt{12.2625} = 3.501785$ rad s⁻¹ \u2014 the SAME 12.2625 the pendulum witness carries, half the pull at twice the inertia, exactly as the ledger demands.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'Formulation errors hide', text: 'A wrong $T$ (a missing $\\tfrac{1}{2}$, a squared rate where a linear one belongs) produces an equation of motion that looks perfectly respectable and is quietly false. The engine has no force balance to contradict. Always run the fifth step: check dimensions, check the equilibrium limit, check the energy closure, check one pinned digit against Newton\u2019s rows or chapter 9\u2019s ledger \u2014 the witnesses above all pass it, and that passing is why they ship.' },
  { kind: 'callout', tone: 'exam', title: 'Where the exam lives', text: 'The classic trap: forgetting the $\\tfrac{1}{2}I(\\dot{y}/R)^2$ term for a rotating pulley — the row then reads $M_{eq} = m_1 + m_2$ and every downstream digit is wrong. The second trap: measuring the spring coordinate from the wrong origin and forgetting the $-mgy$ term. The pinned witnesses of this lesson are exactly the exam\u2019s archetypes; practice them until the five steps run without notes.' },
]

const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'Generalized coordinate', def: 'One member of the complete-and-independent set $q_1 \\dots q_d$ that locates every part of a holonomic system — the pendulum\u2019s $\\theta$, the Atwood\u2019s rope descent $y$.' },
    { term: 'Generalized force Q_j', def: 'The wage per unit of coordinate $j$: $Q_j = \\sum_i \\mathbf{F}_i \\cdot (\\partial \\mathbf{r}_i/\\partial q_j)$ — newtons for a length coordinate, N·m for an angle.' },
    { term: 'Lagrangian', def: 'The scalar $L = T - V$, kinetic minus potential energy written purely in the chosen coordinates and rates; the engine\u2019s fuel.' },
    { term: 'Holonomic system', def: 'A system whose constraints are all position-level equations among coordinates (and time) — the only kind the coordinate register of Lagrange\u2019s equations feeds.' },
    { term: 'Virtual displacement δq', def: 'An imagined, instantaneous, admissible change of one coordinate — admissible meaning the constraints still hold, so workless reactions stay workless.' },
    { term: 'Constraint force', def: 'A force that enforces a bond (string tension, pivot reaction, normal force); workless under admissible displacements, and therefore absent from every Lagrange row.' },
    { term: 'Equivalent mass M_eq', def: 'For the pulley machine: $M_{eq} = m_1 + m_2 + I/R^2$ — the spin inertia folded into an extra translational mass, here 17.7778 kg folding into 22.7778 kg.' },
    { term: 'Natural frequency ω₀', def: 'The small-oscillation rate of a linearized row, $\\omega_0 = \\sqrt{g/L} = 3.501785$ rad s⁻¹ for the pinned pendulum and $\\sqrt{k/m} = 14.1421$ rad s⁻¹ for the pinned spring.' },
  ] },
]

const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'The Lagrangian', latex: 'L = T - V', note: 'kinetic minus potential, written purely in the generalized coordinates q_j and rates qdot_j; V carries no velocity for mechanical systems' },
  { kind: 'formula', name: 'The two-term engine', latex: '\\frac{d}{dt}\\left(\\frac{\\partial T}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial T}{\\partial q_j} + \\frac{\\partial V}{\\partial q_j} = Q_{nc,j}', note: 'one row per degree of freedom; with Q_nc = 0 the row closes itself; equivalently in L-form as d/dt(∂L/∂qdot) − ∂L/∂q = Q_nc' },
  { kind: 'formula', name: 'The generalized force', latex: 'Q_{nc,j} = \\sum_i \\mathbf{F}_i \\cdot \\frac{\\partial \\mathbf{r}_i}{\\partial q_j}', note: 'the dot product of applied non-conservative forces with the direction coordinate q_j carries the system' },
  { kind: 'formula', name: 'Small-oscillation frequency of the pendulum', latex: '\\omega_0 = \\sqrt{\\frac{g}{L}}', note: 'pinned witness: √(9.81/0.8) = √12.2625 = 3.501785 rad s⁻¹, T = 1.7943 s, f = 0.5573 Hz; mass never enters' },
  { kind: 'formula', name: 'Equivalent mass of the pulley machine', latex: 'M_{eq} = m_1 + m_2 + \\frac{I}{R^2}', note: 'pinned witness: 2 + 3 + 0.4/0.0225 = 17.7778 → 22.7778 kg; a = (m₂ − m₁)g/M_eq = 0.430683 m s⁻²' },
]
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check yourself — 10.2', items: [
    { q: 'In the Lagrange read of the simple pendulum, why does the string tension never appear in the equation of motion?',
      options: ['Because the tension is a workless constraint force, and the coordinate choice plus the virtual-work route retire it before the algebra begins', 'Because the tension is zero for a swinging pendulum', 'Because the tension acts perpendicular to gravity, so it cancels out of the potential energy', 'Because Lagrange\u2019s equation only handles frictionless problems where tensions do not exist', 'Because the tension is absorbed into the kinetic energy term as a constant offset'],
      answer: 0,
      explain: 'The tension enforces the inextensible-string constraint and does no work over any admissible displacement of the bob — chapter 6\u2019s workless-reaction register. Once the coordinate $\\theta$ is chosen (10.1\u2019s complete-and-independent set), the constraint is absorbed and the virtual-work derivation never invites the tension into any row. Option B is false — the tension is 19.62 N at rest and larger in swing, it simply does no work. Option C confuses a correct energy statement with the actual reason (worklessness under virtual displacement). Option D is nonsense — Lagrange handles any holonomic system, friction included via $Q_{nc}$. Option E invents a mechanism that does not exist. The chapter-6 sentence is the whole story: workless under admissible displacement, therefore absent from every work-built row.' },
    { q: 'For the hanging spring-mass ($m = 2$ kg, $k = 400$ N m⁻¹), what does measuring the coordinate from EQUILIBRIUM instead of the unstretched length accomplish?',
      options: ['It changes the natural frequency from 14.1421 to about 9.81 rad s⁻¹', 'It doubles the static stretch the spring must carry', 'It removes gravity from the equation entirely, folding the oscillation to ÿ + (k/m)y = 0 with the SAME frequency 14.1421 rad s⁻¹', 'It makes the motion nonlinear because the spring force is no longer proportional to y', 'It shifts the equilibrium but keeps the equation unchanged in every respect'],
      answer: 1,
      explain: 'Measured from equilibrium, the linear $-mgy$ term cancels against the quadratic\u2019s shift (because $ky_{st} = mg$ at the static stretch 0.04905 m), so the potential reads $V = \\tfrac{1}{2}ky^2$ and the engine hands $\\ddot{y} + (k/m)y = 0$. The frequency is invariant — $\\sqrt{k/m} = 14.1421$ rad s⁻¹ both ways — since a coordinate shift cannot change physics. Option A is wrong: frequency does not change. Option B is backwards — the static stretch is a property of the machine, not the description. Option D is false: $V = \\tfrac{1}{2}ky^2$ is exactly linear in the engine\u2019s sense. Option E is subtly wrong: the equation DOES change — the standing $mg$ term disappears, which is the whole point.' },
    { q: 'In the massive-pulley Atwood ($m_1 = 2$ kg, $m_2 = 3$ kg, $I = 0.4$ kg m², $R = 0.15$ m), what physical meaning does the term I/R² = 17.7778 kg carry in M_eq = 22.7778 kg?',
      options: ['It is the mass of the pulley itself, computed from its density and radius', 'It is the friction the rope feels sliding over the pulley groove, expressed in kilograms', 'It is the pulley\u2019s spin inertia expressed as an equivalent translational mass at the rope — the ½Iω² term rewritten with ω = ẏ/R', 'It is the extra rope mass needed to wrap the pulley rim once', 'It is the centrifugal correction from the pulley\u2019s rotation acting on the two hanging masses'],
      answer: 4,
      explain: 'The pulley\u2019s kinetic energy is $\\tfrac{1}{2}I\\Omega^2$ with $\\Omega = \\dot{y}/R$ from the no-slip bond. Rewriting, $\\tfrac{1}{2}I(\\dot{y}/R)^2 = \\tfrac{1}{2}(I/R^2)\\dot{y}^2$ — literally a translational kinetic-energy term for an imaginary mass $I/R^2 = 17.7778$ kg riding the rope. Adding it to $m_1 + m_2$ gives $M_{eq} = 22.7778$ kg and $a = 9.81/22.7778 = 0.430683$ m s⁻². Option A is wrong — the pulley\u2019s own mass never entered; only its moment of inertia did (a real pulley\u2019s mass and I are related but distinct). Option B invents friction the pinned machine does not have. Option D confuses geometry with dynamics. Option E invents a physics term that does not exist in the ledger.' },
    { q: 'The pendulum\u2019s small-angle row claims ω₀ = 3.501785 rad s⁻¹. What does the honesty band (the exact/small-angle period ratio 1.007710 at θ₀ = 0.35 rad) tell you about that claim?',
      options: ['The claim is a small-amplitude approximation that undersells the true period by 0.771 % at 0.35 rad — usable, but the error grows with amplitude', 'The claim is exact at every amplitude because sin θ = θ is an identity', 'The claim is wrong by 0.771 %, so the engine failed and must be re-derived', 'The claim overstates the period by 0.771 % because damping always slows the swing', 'The honesty band applies only to the spring-mass witness, not the pendulum'],
      answer: 0,
      explain: 'Linearizing $\\sin\\theta \\approx \\theta$ is an approximation whose error grows with amplitude. The series $1 + \\theta_0^2/16 + 11\\theta_0^4/3072$ prices the exact period at $1.007710$ times the small-angle period for $\\theta_0 = 0.35$ rad — the true clock runs 0.771 % SLOWER than the linearized claim, i.e. the claim undersells the period. Option C confuses an honest approximation with an engine failure — the row $\\ddot{\\theta} + (g/L)\\sin\\theta = 0$ is exact; only its linearization is approximate. Option B is mathematically false. Option D inverts the direction of the error and invents damping the machine does not have. Option E is wrong — the band is a pendulum (amplitude) statement; the spring witness carries no such nonlinearity in its restoring law.' },
    { q: 'What is the honest advantage-disadvantage register for Lagrange\u2019s formulation compared with Newton\u2019s rows?',
      options: ['Lagrange is always shorter and never needs checking', 'Constraint forces retire themselves (one row per dof), but because reactions never appear, formulation errors hide inside plausible rows — so a sanity check is mandatory', 'Newton is obsolete once Lagrange is learned, since tensions and reactions are never wanted in engineering', 'Lagrange cannot handle friction or driving torques, so Newton must be used for real machines', 'The two methods give different answers; Newton\u2019s is the physically correct one'],
      answer: 1,
      explain: 'The lesson\u2019s witnesses show the advantage concretely: the Atwood\u2019s two tensions (28.1380 and 20.4814 N) and the pendulum\u2019s pivot reaction never entered a Lagrange row — the formulation buys one equation per degree of freedom. The disadvantage is the flip side: with no reactions in the algebra, a slip in $T$ or $V$ produces a plausible but false row, so the fifth step (sanity check: closure $M_{eq}a = 9.81$ N, energy $E = 0.9466$ J) is not optional. Option A ignores the hiding-error hazard. Option C is false — the tensions ARE the answer when the design question asks for rope load. Option D is wrong: friction and drives enter through $Q_{nc}$. Option E is false: the witness digits agree exactly ($a = 0.430683$ m s⁻² both routes).' },
  ] },
]

const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Practice — 10.2 (L1 recall · L2 read · L3 build · L4 connect · L5 price · L6 stretch)', sets: [
    { level: 'L1', questions: [
      { q: 'State in two sentences why the Lagrange route never carries constraint forces, and name the property of a virtual displacement that makes it possible.',
        solution: ['A virtual displacement is admissible — it respects every constraint — and along such displacements constraint forces do no work.',
          'The virtual-work route therefore never writes their contribution, and once the coordinates absorb the constraints they are gone from the algebra entirely.',
          'The property is worklessness under admissible displacement: the string tension is perpendicular to the bob\u2019s admissible motion at every instant of the swing.'],
        answer: 'Constraint forces are workless under admissible virtual displacements.' },
      { q: 'Write T and V for the pinned pendulum (m = 2 kg, L = 0.8 m) in the coordinate θ, and state the equation of motion the engine produces.',
        solution: ['With the bob speed $v = L\\dot{\\theta}$: $T = \\tfrac{1}{2}mL^2\\dot{\\theta}^2 = \\tfrac{1}{2}(2)(0.64)\\dot{\\theta}^2 = 0.64\\dot{\\theta}^2$ J.',
          'Taking the zero at the pivot level: $V = mgL(1 - \\cos\\theta) = 2 \\times 9.81 \\times 0.8\\,(1 - \\cos\\theta) = 15.696(1 - \\cos\\theta)$ J.',
          'The engine: $mL^2\\ddot{\\theta} + mgL\\sin\\theta = 0$, dividing by $mL^2 = 1.28$: $\\ddot{\\theta} + 12.2625\\sin\\theta = 0$.',
          'Small swings: $\\ddot{\\theta} + 12.2625\\,\\theta = 0$ with $\\omega_0 = \\sqrt{12.2625} = 3.501785$ rad s⁻¹.'],
        answer: 'T = 0.64θ̇² J, V = 15.696(1 − cos θ) J; row θ̈ + (g/L)sin θ = 0.' },
      { q: 'For the pinned spring-mass witness (m = 2 kg, k = 400 N m⁻¹), compute the static stretch and verify it balances the weight.',
        solution: ['Equilibrium: the spring force $ky_{st}$ balances the weight $mg$: $y_{st} = mg/k$.',
          'Price it: $y_{st} = (2 \\times 9.81)/400 = 19.62/400 = 0.04905$ m — about 4.9 cm of stretch.',
          'Verify: $k y_{st} = 400 \\times 0.04905 = 19.62$ N, and the weight is $mg = 19.62$ N — the balance closes to the last digit.',
          'This stretch is precisely the shift that folds gravity out of the equilibrium-origin read.'],
        answer: 'y_st = mg/k = 0.04905 m; k·0.04905 = 19.62 N = mg.' },
    ] },
    { level: 'L2', questions: [
      { q: 'A new pendulum is built with the same 2 kg bob but a 1.8 m string. Run the engine\u2019s small-oscillation read: state ω₀ and T, and use Figure S1\u2019s ledger logic to say how the clock compares with the 0.8 m original.',
        solution: ['The engine\u2019s row is unchanged in form: $\\ddot{\\theta} + (g/L)\\sin\\theta = 0$ with $g/L = 9.81/1.8 = 5.45$ s⁻².',
          '$\\omega_0 = \\sqrt{5.45} = 2.334524$ rad s⁻¹ — slower than the original\u2019s 3.501785 rad s⁻¹ because the string is longer.',
          'Period: $T = 2\\pi/\\omega_0 = 6.2831853/2.334524 = 2.6914$ s, against the original\u2019s 1.7943 s — the longer clock runs 1.5× the period, in the ratio $\\sqrt{1.8/0.8} = 1.5$.',
          'The ledger\u2019s law: $T \\propto \\sqrt{L}$ and the bob\u2019s mass never enters either row.',
          'Glance-check: $\\sqrt{1.8/0.8} = 1.5$ exactly, and $1.7943 \\times 1.5 = 2.6915$ \u2014 the 2.6914 s read sits on the rounding\u2019s edge, honest to the last digit.'],
        answer: 'ω₀ = 2.334524 rad s⁻¹, T = 2.6914 s — the √(L) law.',
        figures: [{ caption: 'The pendulum swing ledger: periods 1.7943, 2.6914 and 3.1400 s for strings of 0.8, 1.8 and 2.45 m — the clock reads the string, never the bob.', svg: mech10BS1() }] },
      { q: 'A spring of stiffness k = 400 N m⁻¹ hangs with a mass whose engine row (measured from equilibrium) reads ÿ + 200y = 0. State the mass, ω and T of this witness.',
        solution: ['The row $\\ddot{y} + 200y = 0$ reads $k/m = 200$ s⁻², so $m = k/200 = 400/200 = 2$ kg.',
          '$\\omega = \\sqrt{200} = 14.1421$ rad s⁻¹ and $T = 2\\pi/\\omega = 0.4443$ s.',
          'This is the pinned witness exactly — the equilibrium-origin read stripped of every constant force.',
          'Sanity: the static stretch would be $mg/k = 0.04905$ m, and the row around that center is pure harmonic.'],
        answer: 'm = 2 kg; ω = 14.1421 rad s⁻¹; T = 0.4443 s.' },
      { q: 'From memory, state the two-term engine and name the job each term does on a real system.',
        solution: ['The engine: $\\frac{d}{dt}\\left(\\frac{\\partial T}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial T}{\\partial q_j} + \\frac{\\partial V}{\\partial q_j} = Q_{nc,j}$, one row per coordinate.',
          'First term — the momentum rate of coordinate $j$ (its inertia in motion): for the pendulum it is $mL^2\\ddot{\\theta}$.',
          'Second term — how that inertia itself shifts as the geometry changes: zero on the pendulum, alive on mechanisms where the coordinate moves the lever arm.',
          'Third term — the restoring pull of stored energy: $mgL\\sin\\theta$ for the pendulum\u2019s weight.',
          'Right side — the non-conservative wage: $M$ for a driving torque, $-F$ for friction, zero for the ideal witnesses.'],
        answer: 'd/dt(∂T/∂q̇) − ∂T/∂q + ∂V/∂q = Q_nc,j — inertia, geometry, restoring pull, wage.' },
    ] },
    { level: 'L3', questions: [
      { q: 'A new Atwood machine: m₁ = 4 kg, m₂ = 6 kg, pulley I = 0.5 kg m², R = 0.25 m. Run the one-row Lagrange read for the acceleration.',
        solution: ['One coordinate $y$ (the descent of $m_2$); $T = \\tfrac{1}{2}(m_1 + m_2)\\dot{y}^2 + \\tfrac{1}{2}I(\\dot{y}/R)^2$, $V = (m_1 - m_2)gy$.',
          '$I/R^2 = 0.5/0.0625 = 8$ kg; $M_{eq} = 4 + 6 + 8 = 18$ kg.',
          'The row: $M_{eq}\\ddot{y} = (m_2 - m_1)g = 2 \\times 9.81 = 19.62$ N.',
          '$a = 19.62/18 = 1.09$ m s⁻² exactly; quote $a = 1.0900$ m s⁻².',
          'Closure: $M_{eq}a = 18 \\times 1.09 = 19.62$ N — the net drive, to the digit.'],
        answer: 'I/R² = 8 kg, M_eq = 18 kg, a = 1.0900 m s⁻².' },
      { q: 'For the pinned pendulum (L = 0.8 m), evaluate the EXACT row at θ = 35°: what angular acceleration does the engine claim?',
        solution: ['The exact row: $\\ddot{\\theta} = -(g/L)\\sin\\theta = -12.2625\\sin 35°$.',
          '$\\sin 35° = 0.573576$; the product: $12.2625 \\times 0.573576 = 7.0335$.',
          '$\\ddot{\\theta} = -7.0335$ rad s⁻² — the swing pulls back toward vertical harder than at 20° (where the pinned read was −4.1940 rad s⁻²).',
          'The comparison teaches the nonlinearity: doubling the angle did NOT double the pull (sine grows sublinearly past small angles).',
          'Small-angle honesty: the linearized row at 35\u00b0 would claim $-12.2625 \\times 35 \\times \\pi/180 = -7.4936$ rad s⁻² \u2014 6.5 % too harsh, the same family of error the honesty band prices at 0.771 % on periods.'],
        answer: 'θ̈ = −12.2625 × sin 35° = −7.0335 rad s⁻².' },
    ] },
    { level: 'L4', questions: [
      { q: 'The honesty band at a NEW amplitude: for θ₀ = 0.5 rad, price the exact/small-angle period ratio from the series 1 + θ₀²/16 + 11θ₀⁴/3072, and state the undersell percentage. Figure S2 places the point on the band.',
        solution: ['$\\theta_0^2 = 0.25$; first correction: $0.25/16 = 0.015625$.',
          '$\\theta_0^4 = 0.0625$; second correction: $11 \\times 0.0625/3072 = 0.6875/3072 = 0.000224$.',
          'Ratio: $1 + 0.015625 + 0.000224 = 1.015849$ — the true period runs 1.585 % longer than the small-angle claim.',
          'The lesson stands: the linearized clock undersells at every finite amplitude, gently at 0.35 rad (0.771 %) and more at 0.5 rad (1.585 %).'],
        answer: 'ratio = 1.015849 (+1.585 %) at θ₀ = 0.5 rad.',
        figures: [{ caption: 'The honesty band: the exact/small-angle period ratio rises gently with amplitude, marked at θ₀ = 0.35 (1.007710) and θ₀ = 0.5 (1.015849).', svg: mech10BS2() }] },
      { q: 'Reverse-read the pinned Atwood: the machine accelerates at a = 0.430683 m s⁻². What drop s gives v = 0.9281 m s⁻¹, and how does chapter 9\u2019s work-energy ledger close the same number?',
        solution: ['Kinematics from rest: $v^2 = 2as$, so $s = v^2/(2a) = 0.861366/(2 \\times 0.430683) = 0.861366/0.861366 = 1$ m.',
          'The Lagrange acceleration and the kinematics agree: the drop is exactly $s = 1$ m.',
          'Work-energy\u2019s read: net work $(m_2 - m_1)g \\cdot s = 9.81 \\times 1 = 9.81$ J into $\\tfrac{1}{2}M_{eq}v^2 = \\tfrac{1}{2} \\times 22.7778 \\times 0.861366 = 9.81$ J — the ledgers match to the digit.',
          'Two formulations, one machine, one answer — the synthesis lesson 10.3 makes explicit.'],
        answer: 's = 1 m; 9.81 J = ½ × 22.7778 × v² closes exactly.' },
    ] },
    { level: 'L5', questions: [
      { q: 'The pinned pendulum\u2019s bob is swapped for a 4 kg bob on the same 0.8 m string. What changes in the Lagrange row, and what does ω₀ become? Justify with the engine, not memory.',
        solution: ['New energies: $T = \\tfrac{1}{2}(4)(0.64)\\dot{\\theta}^2 = 1.28\\dot{\\theta}^2$ J and $V = 4 \\times 9.81 \\times 0.8(1 - \\cos\\theta) = 31.392(1 - \\cos\\theta)$ J.',
          'Engine: $1.28\\ddot{\\theta} + 7.848\\sin\\theta = 0$? No — divide carefully: $mL^2 = 4 \\times 0.64 = 2.56$, $mgL = 31.392$; the row is $2.56\\ddot{\\theta} + 31.392\\sin\\theta = 0$.',
          'Divide by $mL^2 = 2.56$: $\\ddot{\\theta} + 12.2625\\sin\\theta = 0$ — the mass cancelled, exactly as in the 2 kg read.',
          '$\\omega_0 = \\sqrt{12.2625} = 3.501785$ rad s⁻¹, unchanged; $T = 1.7943$ s, unchanged.',
          'The engine SHOWS the cancellation rather than asserting it: both numerator and denominator of $g/L$ carry the same $m$.'],
        answer: 'Row identical after division: ω₀ = 3.501785 rad s⁻¹, T = 1.7943 s — mass-free.' },
      { q: 'A spring-mass witness is hung at an angle: the mass slides on a frictionless wire inclined at 40°, with the spring along the wire. Count the degrees of freedom, classify the constraint, and state the equation\u2019s form.',
        solution: ['The wire fixes the mass to a line — one holonomic constraint on a plane-free particle ($3 - 1 = 2$ in space, but the machine is built planar: the wire plus the plane leave ONE coordinate along the wire).',
          'The constraint is holonomic: it is a position-level equation (the mass lies on the wire line), not a velocity bond.',
          'One coordinate $s$ along the wire; the restoring force is the spring plus the wire-parallel component of gravity: $m\\ddot{s} = -ks - mg\\sin 40°$.',
          'Measured from the (shifted) equilibrium the row reads $\\ddot{s} + (k/m)s = 0$ — the angle shifted the equilibrium, not the frequency: $\\omega = \\sqrt{k/m}$ still.',
          'The gravity term folds out by the same coordinate trick as witness 2 — the trick is orientation-independent.'],
        answer: '1 dof, holonomic; ÿ + (k/m)y = 0 about the shifted equilibrium.' },
    ] },
    { level: 'L6', questions: [
      { q: 'The honest synthesis: derive M_eq ÿ = (m₂ − m₁)g for the pinned Atwood TWO ways — the Lagrange one-row and the Newton three-row elimination — and explain in one sentence what the tensions\u2019 absence MEANS physically.',
        solution: ['Lagrange: with $T = \\tfrac{1}{2}(m_1 + m_2 + I/R^2)\\dot{y}^2$ and $V = (m_1 - m_2)gy$, the engine hands $\\frac{d}{dt}[(m_1 + m_2 + I/R^2)\\dot{y}] = (m_2 - m_1)g$ — one row, $M_{eq}\\ddot{y} = 9.81$ N, $a = 0.430683$ m s⁻².',
          'Newton: three rows — $m_2g - T_2 = m_2a$ ($29.43 - T_2 = 3a$), $T_1 - m_1g = m_1a$ ($T_1 - 19.62 = 2a$), and the pulley torque row $(T_2 - T_1)R = I(a/R)$.',
          'Eliminate: from the first two, $T_2 - T_1 = (m_2 - m_1)g - (m_1 + m_2)a = 9.81 - 5a$; substitute into the torque row: $(9.81 - 5a) \\times 0.15 = 0.4a/0.15$, i.e. $1.4715 - 0.75a = 2.6667a$.',
          'Solve: $1.4715 = 3.4167a$, so $a = 0.430683$ m s⁻² — the same digit, reached through three rows and two eliminations where Lagrange used one row.',
          'The absence of the tensions MEANS: they are internal to the rope-pulley bond — workless under the machine\u2019s only admissible motion — so the coordinate choice retired them; they remain available on demand through Newton\u2019s rows ($T_2 = 28.1380$ N, $T_1 = 20.4814$ N) when the design question asks for rope load.'],
        answer: 'Both routes give a = 0.430683 m s⁻²; the tensions are workless bond-internal bookkeeping.' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */
export const lessonMech1002: Lesson = {
  id: 'mech-lagrange-equations-derived-worked',
  number: '10.2',
  title: 'Lagrange\u2019s Equations, Derived and Worked',
  concepts: ['Lagrangian L = T − V', 'generalized force', 'virtual work', 'constraint forces retired', 'the five-step procedure', 'equivalent mass', 'small-oscillation frequency'],
  objectives: [
    'Derive the two-term engine from the dynamical virtual-work statement δT + δV = δW_nc, state it in both the T,V form and the L = T − V form, and name what each term does on a real system.',
    'Run the full Lagrange read of the pinned pendulum (m = 2 kg, L = 0.8 m): one row θ̈ + (g/L)sin θ = 0, ω₀ = 3.501785 rad s⁻¹, T = 1.7943 s, f = 0.5573 Hz, θ̈(20°) = −4.1940 rad s⁻², with the energy closure E = 0.9466 J ↔ v = 0.9729 m s⁻¹.',
    'Apply the coordinate-from-equilibrium trick to the pinned hanging spring-mass (m = 2 kg, k = 400 N m⁻¹): static stretch 0.04905 m, gravity folded out, ω = 14.1421 rad s⁻¹ and T = 0.4443 s invariant under the choice of origin.',
    'Assemble the massive-pulley Atwood (m₁ = 2 kg, m₂ = 3 kg, I = 0.4 kg m², R = 0.15 m) into one row via M_eq = 22.7778 kg and read a = 0.430683 m s⁻², then price the retired tensions on demand: T₂ = 28.1380 N, T₁ = 20.4814 N, torque-row closure α = 2.8712 rad s⁻².',
    'Compute generalized forces as dot products Q_j = Σ Fᵢ·(∂rᵢ/∂q_j) and run the five-step procedure — choose coordinates, census constraints, write T and V, run the engine, read and sanity-check the row.',
    'State the advantage-disadvantage register honestly: constraint forces retire themselves, formulation errors hide — the sanity checks (M_eq·a = 9.81 N, E = 0.9466 J, the honesty band 1.007710 at θ₀ = 0.35 rad, undersell 0.771 %) are mandatory before shipping any row.',
  ],
  prerequisites: ['mech-generalised-coordinates-constraints'],
  sources: ['mit-ocw-2.003sc-lagrange', 'chula-42-111-virtual-work', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks, ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks],
}
