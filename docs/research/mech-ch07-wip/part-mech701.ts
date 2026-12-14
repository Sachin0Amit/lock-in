/* part-mech701 — seat 7.1 'Curvilinear Motion and Its Components' (ENG RUN 13).
 * Orchestrator-writes (the RUN 12 precedent): the swarm wave died empty five
 * times on the degraded gateway, so the orchestrator authored this seat
 * directly, staged saves per the v9.1 lever-5 law, every number riding the 52
 * GREEN pins of scripts/pin_check_mech7.py at the pinned rounding exactly.
 * Helper family mech7A (disjoint from mech6A/mech7B), palette c71
 * value-identical to the ch.6 DLD slate. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c71 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f71 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech7ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7ATxt = (x: number, y: number, s: string, size = 13, color = c71.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f71}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7ALine = (x1: number, y1: number, x2: number, y2: number, color = c71.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7ACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7APoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7ADot = (x: number, y: number, color = c71.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech7AArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c71.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech7AArrow = (x1: number, y1: number, x2: number, y2: number, color = c71.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech7AHatch = (x1: number, y1: number, x2: number, y2: number, color = c71.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
const mech7ADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c71.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech7ATxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech7ATxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
const mech7ABadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c71.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f71}" font-size="11.5" fill="${c71.ink}" text-anchor="middle" font-weight="700">${n}</text>`
const mech7APill = (x: number, y: number, s: string, ring: string, ink = c71.ink, fill = c71.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f71}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
const mech7APin = (x: number, y: number, r = 7): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c71.white}" stroke="${c71.ink}" stroke-width="2"/>` +
  `<circle cx="${x}" cy="${y}" r="${(r / 2.4).toFixed(1)}" fill="${c71.ink}"/>`

/* F1 — the path variable idea: datum, s, e_t, e_n and the osculating circle.
 * Quadratic path P0(80,340) P1(370,80) P2(660,300); at t = 0.5 the point is
 * B = (0.25·80 + 0.5·370 + 0.25·660, 0.25·340 + 0.5·80 + 0.25·300) = (370, 200);
 * tangent B'(0.5) = P2 − P0 = (580, −40), |·| = 581.38 → e_t = (0.9976, −0.0688).
 * The osculating circle is drawn with ρ = 140 px about C = B + 140·e_n where
 * e_n = (0.0688, 0.9976) (the concave side) → C = (379.6, 339.7). */
const mech7AF1 = (): string => {
  const b: string[] = []
  b.push(`<path d="M 80 340 Q 370 80 660 300" fill="none" stroke="${c71.mid}" stroke-width="3"/>`)
  b.push(mech7AHatch(70, 340, 100, 352, c71.mid, 4))
  b.push(mech7ATxt(66, 366, 'datum O', 11, c71.mid, 'start'))
  b.push(mech7ADot(370, 200, c71.ink, 4.5))
  b.push(mech7ATxt(352, 192, 'P', 12.5, c71.ink, 'middle', '700'))
  b.push(mech7AArrow(370, 200, 370 + 55 * 0.9976, 200 - 55 * 0.0688, c71.amber, 2.4))
  b.push(mech7ATxt(438, 190, 'e\u209c  (v = ds/dt)', 11, c71.amber, 'start', '700'))
  b.push(mech7AArrow(370, 200, 370 + 50 * 0.0688, 200 + 50 * 0.9976, c71.teal, 2.4))
  b.push(mech7ATxt(380, 268, 'e\u2099', 11, c71.teal, 'start', '700'))
  b.push(mech7ACirc(379.6, 339.7, 140, 'none', c71.mid, 1.6, '6 5'))
  b.push(mech7ADot(379.6, 339.7, c71.teal, 3.5))
  b.push(mech7ATxt(392, 356, 'C', 11.5, c71.teal, 'start', '700'))
  b.push(mech7ADim(370, 200, 379.6, 339.7, '\u03c1', c71.sep, 10.5))
  b.push(mech7AArc(370, 200, 92, -0.0688, 1.5007, c71.orange, 1.6, '4 4'))
  b.push(mech7ATxt(238, 300, 'the arc length s from O to P', 11, c71.orange, 'start'))
  b.push(mech7ATxt(370, 404, 'a bending path rotates e\u209c: the velocity changes even at constant speed', 11.5, c71.ink, 'middle', '600'))
  return mech7ASvg(740, 420, 'A curved path with datum O, particle P riding the unit tangent e-t, the unit normal e-n toward the osculating circle of radius rho centered at C', b.join(''))
}

/* F2 — the braking car true to scale at 10 px per m s⁻²: a_n = 8 → 80 px,
 * a_t = 3 → 30 px, resultant √73 → 85.44 px at 20.556° from the normal.
 * Center of curvature C = (560, 210); P on the r = 320 arc at (240, 210). */
const mech7AF2 = (): string => {
  const b: string[] = []
  b.push(mech7AArc(560, 210, 320, 2.7925, 3.4907, c71.mid, 3))
  b.push(mech7ADot(560, 210, c71.teal, 3.5))
  b.push(mech7ATxt(572, 206, 'C (center of curvature)', 11, c71.teal, 'start'))
  b.push(mech7ADot(240, 210, c71.ink, 4.5))
  b.push(mech7ATxt(228, 232, 'P', 12.5, c71.ink, 'middle', '700'))
  b.push(mech7AArrow(240, 210, 320, 210, c71.teal, 2.6))
  b.push(mech7ATxt(276, 200, 'a\u2099 = v\u00b2/\u03c1 = 8', 11, c71.teal, 'middle', '700'))
  b.push(mech7AArrow(240, 210, 240, 240, c71.amber, 2.6))
  b.push(mech7ATxt(212, 268, 'a\u209c = \u22123', 11, c71.amber, 'middle', '700'))
  b.push(mech7AArrow(240, 210, 320, 240, c71.orange, 3))
  b.push(mech7ALine(320, 210, 320, 240, c71.sep, 1.4, '4 4'))
  b.push(mech7AArc(240, 210, 52, 0, 0.3588, c71.orange, 1.6, '4 4'))
  b.push(mech7ATxt(306, 230, '20.556045\u00b0', 10.5, c71.orange, 'start', '700'))
  b.push(mech7ATxt(348, 268, '|a| = \u221a(8\u00b2 + 3\u00b2) = \u221a73 = 8.544004 m s\u207b\u00b2', 11.5, c71.ink, 'middle', '700'))
  b.push(mech7ATxt(400, 50, 'the 50 m curve at v = 20 m s\u207b\u00b9, braking', 12.5, c71.ink, 'middle', '700'))
  b.push(mech7AArrow(214, 128, 214, 176, c71.mid, 2))
  b.push(mech7ATxt(196, 118, 'motion', 10.5, c71.mid, 'middle'))
  return mech7ASvg(740, 400, 'A braking car at point P on a curve of radius 320 drawn units: the normal acceleration 8 toward C, the tangential minus 3, the resultant 8.544004 leaning 20.556045 degrees from the normal', b.join(''))
}

/* F3 — the projectile rectangular read: u = 15 at 40°, g = 9.81, scale 26 px/m.
 * T = 1.96581 s, range 22.5871 m, apex (11.29351, 4.73745) m.
 * t = 0.8 s point (9.192526, 4.574252) m; velocity 26·0.5 = 13 px per m s⁻¹. */
const mech7AF3 = (): string => {
  const b: string[] = []
  const X = (x: number) => 60 + x * 26
  const Y = (y: number) => 350 - y * 26
  const pts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * 1.96581
    const x = 11.490657 * t, y = 9.641814 * t - 4.905 * t * t
    pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`)
  }
  b.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c71.mid}" stroke-width="2.6"/>`)
  b.push(mech7ALine(50, 350, 680, 350, c71.ink, 1.8))
  b.push(mech7ALine(60, 360, 60, 60, c71.ink, 1.8))
  b.push(mech7ADot(X(0), Y(0), c71.ink, 4))
  b.push(mech7ATxt(74, 368, 'launch 15 m s\u207b\u00b9 at 40\u00b0', 10.5, c71.ink, 'start'))
  b.push(mech7AArc(X(0), Y(0), 56, 0, 0.6981, c71.amber, 1.6, '4 4'))
  b.push(mech7ATxt(118, 330, '40\u00b0', 10.5, c71.amber, 'middle', '700'))
  b.push(mech7ADot(X(11.29351), Y(4.73745), c71.teal, 4))
  b.push(mech7ATxt(X(11.29351), Y(4.73745) - 12, 'apex: a\u209c = 0, a\u2099 = g', 10.5, c71.teal, 'middle', '700'))
  b.push(mech7ADot(X(9.192526), Y(4.574252), c71.orange, 4.5))
  b.push(mech7AArrow(X(9.192526), Y(4.574252), X(9.192526) + 13 * 11.490657, Y(4.574252), c71.amber, 2.2))
  b.push(mech7ATxt(X(9.192526) + 150, Y(4.574252) + 4, 'vx = 11.490657', 10.5, c71.amber, 'middle', '700'))
  b.push(mech7AArrow(X(9.192526), Y(4.574252), X(9.192526), Y(4.574252) - 13 * 1.793814, c71.teal, 2.2))
  b.push(mech7ATxt(X(9.192526) - 12, Y(4.574252) - 28, 'vy = 1.793814', 10.5, c71.teal, 'end', '700'))
  b.push(mech7ALine(X(9.192526) + 13 * 11.490657, Y(4.574252), X(9.192526) + 13 * 11.490657, Y(4.574252) - 13 * 1.793814, c71.sep, 1.3, '4 4'))
  b.push(mech7ATxt(X(9.192526) + 30, Y(4.574252) + 24, 't = 0.8 s: (9.192526, 4.574252) m, speed 11.629840', 10.5, c71.ink, 'start', '600'))
  b.push(mech7ATxt(370, 398, 'the rectangular read: two independent clocks reassembled', 11.5, c71.ink, 'middle', '600'))
  return mech7ASvg(740, 420, 'The projectile parabola of a 15 metres per second launch at 40 degrees with the apex marked and the velocity at t equals 0.8 seconds resolved into its components', b.join(''))
}

/* F4 — the collar-rod polar frame at 90 px/m (velocities 18 px per m s⁻¹,
 * accelerations 4 px per m s⁻²). Hub O = (120, 330); arm at 55°;
 * collar at r = 2 m → (223.2, 182.5).
 * e_r = (0.5736, −0.8192); e_θ (CCW) = (−0.8192, −0.5736). */
const mech7AF4 = (): string => {
  const b: string[] = []
  const cx = 223.2, cy = 182.5
  b.push(mech7ALine(120, 330, 380, 117, c71.ink, 5))
  b.push(mech7APin(120, 330, 8))
  b.push(mech7ATxt(96, 352, 'hub O', 11, c71.mid, 'middle'))
  b.push(mech7AArc(120, 330, 40, 0, 0.9599, c71.mid, 1.4, '4 4'))
  b.push(mech7ATxt(172, 318, '\u03b8\u0307 = 4 rad s\u207b\u00b9', 10.5, c71.mid, 'start'))
  b.push(mech7ADot(cx, cy, c71.ink, 4.5))
  b.push(mech7ATxt(cx + 14, cy - 12, 'collar (r = 2 m)', 11, c71.ink, 'start', '700'))
  b.push(mech7AArrow(cx, cy, cx + 18 * 3 * 0.5736, cy - 18 * 3 * 0.8192, c71.amber, 2.2))
  b.push(mech7ATxt(cx + 62, cy - 52, 'v\u1d63 = 3', 10.5, c71.amber, 'start', '700'))
  b.push(mech7AArrow(cx, cy, cx - 18 * 8 * 0.8192, cy - 18 * 8 * 0.5736, c71.teal, 2.2))
  b.push(mech7ATxt(cx - 158, cy - 150, 'v\u03b8 = r\u00b7\u03b8\u0307 = 8', 10.5, c71.teal, 'middle', '700'))
  b.push(mech7AArrow(cx, cy, cx - 4 * 32 * 0.5736, cy + 4 * 32 * 0.8192, c71.red, 2.4))
  b.push(mech7ATxt(cx - 92, cy + 128, 'a\u1d63 = \u221232 (inward)', 10.5, c71.red, 'middle', '700'))
  b.push(mech7AArrow(cx, cy, cx - 4 * 24 * 0.8192, cy - 4 * 24 * 0.5736, c71.green, 2.4))
  b.push(mech7ATxt(cx - 118, cy - 96, 'a\u03b8 = +24 (Coriolis 2\u00b7\u1e63\u00b7\u03b8\u0307)', 10.5, c71.green, 'middle', '700'))
  b.push(mech7AArrow(cx, cy, cx - 4 * 38.02, cy + 4 * 12.44, c71.orange, 3))
  b.push(mech7ATxt(cx - 178, cy + 74, '|a| = 40', 11, c71.orange, 'middle', '700'))
  b.push(mech7ATxt(400, 380, 'speed \u221a(3\u00b2 + 8\u00b2) = 8.544004 m s\u207b\u00b9 at 69.443955\u00b0 off the radial', 11.5, c71.ink, 'middle', '600'))
  return mech7ASvg(740, 420, 'A collar at radius 2 metres on an arm spinning at 4 radians per second: radial and transverse velocity arrows of 3 and 8, inward radial acceleration 32, Coriolis 24, resultant 40', b.join(''))
}

/* F5 — the special-cases panel. Left: uniform circle r = 110 about (185, 130),
 * P on top (185, 20); a_n = 2.56 drawn 62 px toward C (schematic 24 px per unit),
 * v tangent 70 px. Right: straight line with all-tangent a. */
const mech7AF5 = (): string => {
  const b: string[] = []
  b.push(mech7ARect(24, 40, 330, 220, c71.panel, '', 0, 10))
  b.push(mech7ARect(386, 40, 330, 220, c71.panel, '', 0, 10))
  b.push(mech7ABadge(50, 66, '1', c71.amber))
  b.push(mech7ATxt(72, 70, 'constant speed \u2192 a\u209c = 0', 11.5, c71.ink, 'start', '700'))
  b.push(mech7ACirc(185, 160, 96, 'none', c71.mid, 2.4))
  b.push(mech7ADot(185, 64, c71.ink, 4.5))
  b.push(mech7AArrow(185, 64, 255, 64, c71.amber, 2.2))
  b.push(mech7ATxt(262, 58, 'v = 8', 10.5, c71.amber, 'start', '700'))
  b.push(mech7AArrow(185, 64, 185, 126, c71.teal, 2.6))
  b.push(mech7ATxt(196, 108, 'a\u2099 = 64/25 = 2.56', 10.5, c71.teal, 'start', '700'))
  b.push(mech7ADot(185, 160, c71.teal, 3))
  b.push(mech7ATxt(196, 172, 'C', 10.5, c71.teal, 'start', '700'))
  b.push(mech7ATxt(189, 236, '\u03c1 = 25 m \u2014 the whole a is the turn', 10.5, c71.ink, 'middle'))
  b.push(mech7ABadge(412, 66, '2', c71.teal))
  b.push(mech7ATxt(434, 70, 'straight line \u2192 a\u2099 = 0', 11.5, c71.ink, 'start', '700'))
  b.push(mech7ALine(420, 220, 700, 120, c71.mid, 3))
  b.push(mech7ADot(540, 168.6, c71.ink, 4.5))
  const tx = 160 / Math.hypot(280, 100), ty = -100 / Math.hypot(280, 100) * -1
  b.push(mech7AArrow(540, 168.6, 540 + 66 * 0.9417, 168.6 - 66 * 0.3363, c71.amber, 2.2))
  b.push(mech7ATxt(618, 146, 'v', 10.5, c71.amber, 'start', '700'))
  b.push(mech7AArrow(540, 168.6, 540 + 50 * 0.9417, 168.6 - 50 * 0.3363, c71.orange, 2.2))
  b.push(mech7ATxt(508, 196, 'a = dv/dt', 10.5, c71.orange, 'end', '700'))
  b.push(mech7ATxt(551, 236, '\u03c1 \u2192 \u221e: the a\u2099 bill vanishes', 10.5, c71.ink, 'middle'))
  return mech7ASvg(740, 280, 'Two panels: constant speed on a circle where all acceleration is the 2.56 normal term, and straight-line motion where all acceleration is tangential', b.join(''))
}

/* F6 — the a_n = v²/ρ parabola for the 50 m curve, 24 px per m s⁻¹/units:
 * (0,0)→(80,340); v = 20 → (560, 148); v = 14 → (416, 245.9). */
const mech7AF6 = (): string => {
  const b: string[] = []
  const X = (v: number) => 80 + v * 24
  const Y = (an: number) => 340 - an * 24
  const pts: string[] = []
  for (let i = 0; i <= 25; i++) pts.push(`${X(i).toFixed(1)},${Y((i * i) / 50).toFixed(1)}`)
  b.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c71.mid}" stroke-width="2.6"/>`)
  b.push(mech7ALine(70, 340, 700, 340, c71.ink, 1.8))
  b.push(mech7ALine(80, 350, 80, 40, c71.ink, 1.8))
  b.push(mech7ATxt(400, 374, 'v (m s\u207b\u00b9)', 11, c71.ink, 'middle'))
  b.push(mech7ATxt(64, 52, 'a\u2099', 11, c71.ink, 'end', '700'))
  b.push(mech7ADot(X(20), Y(8), c71.amber, 4.5))
  b.push(mech7ALine(X(20), Y(8), X(20), 340, c71.sep, 1.3, '4 4'))
  b.push(mech7ALine(X(20), Y(8), 80, Y(8), c71.sep, 1.3, '4 4'))
  b.push(mech7ATxt(X(20) + 10, Y(8) - 8, '(20, 8.0)', 10.5, c71.amber, 'start', '700'))
  b.push(mech7ADot(X(14), Y(3.92), c71.teal, 4.5))
  b.push(mech7ALine(X(14), Y(3.92), X(14), 340, c71.sep, 1.3, '4 4'))
  b.push(mech7ALine(X(14), Y(3.92), 80, Y(3.92), c71.sep, 1.3, '4 4'))
  b.push(mech7ATxt(X(14) - 10, Y(3.92) + 22, '(14, 3.92)', 10.5, c71.teal, 'end', '700'))
  b.push(mech7ATxt(120, 66, 'a\u2099 = v\u00b2/50 \u2014 the turning bill is quadratic in speed', 11.5, c71.ink, 'start', '700'))
  return mech7ASvg(740, 400, 'The parabola a-n equals v squared over 50 for the 50 metre curve with the witnesses at 20 metres per second costing 8.0 and the braked 14 costing 3.92', b.join(''))
}


const openingBlocks: Block[] = [
  { kind: 'heading', text: 'Curvilinear Motion and Its Components' },
  { kind: 'para', text: 'Straight-line motion is a special kindness: one axis, one sign convention, and a velocity that can only rise or fall. The moment a particle leaves the line — a car entering a curve, a ball leaving the boot, a collar sliding along a link that is itself turning — the kindness ends. Velocity keeps its magnitude role, but the DIRECTION now changes from instant to instant, and a changing direction is a changing velocity vector even when the speedometer never moves. This lesson builds the component systems that make that change computable: rectangular components for the projectile world, path (n-t) components for the known-curve world, and polar (r-θ) components for the rotating-guide world. Every formula in this lesson is checked twice — once by the geometry of the frame, once by the numbers of the worked worlds.' },
  { kind: 'para', text: 'The engineering payoff is direct. The braking car on the curve needs to know how much of its acceleration is spent on slowing and how much on turning — the n-t split answers. The roboticist timing a collar along a rotating arm needs the extra acceleration term that appears purely because the guide itself rotates — the polar frame prices it as the Coriolis term. And the test engineer reading a skid mark needs the radius of curvature — the single geometric number that ties speed to the sideways acceleration. Three frames, one particle, and the skill of choosing the right frame before writing a single equation.' },
  { kind: 'callout', tone: 'exam', title: 'What this lesson is not', text: 'This lesson is the ENGINEERING treatment: path variables, curvature, machinery frames. The physics shelf\u2019s mechanics book (its ch.2 \u2018Kinematics in Two Dimensions\u2019) owns the projectile and particle relative-velocity register; we borrow its spirit, cross-reference it honestly, and build the frames it does not need — the tools that ch.7\u2019s rigid-body lesson and the theory-of-machines shelf will lean on.' },
]

const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'Path variables: s, v and the unit tangent' },
  { kind: 'para', text: 'Begin with the path itself. A curvilinear particle traces a known curve in the plane; the most natural coordinate is not x or y but the arc length s(t) — the distance measured ALONG the curve from a fixed datum. The speed is the rate of that clocking: v = ds/dt, always positive when the particle advances. The velocity vector is v = v·e_t, where e_t is the unit tangent at the particle\u2019s current position — a unit vector that rotates as the particle moves. This is the first conceptual price of curvature: the velocity\u2019s direction is a function of position, so the velocity is a changing vector whenever the path bends, regardless of what the speed does.' },
  { kind: 'para', text: 'The consequences deserve a slow read. A car rounding a bend at a rock-steady 50 km/h is NOT in uniform velocity — its velocity vector swings through the bend\u2019s angles, and a changing vector demands an acceleration. That acceleration has nothing to do with speeding up or slowing down; it is the cost of turning. Conversely, a particle on a straight line can accelerate ferociously while its velocity direction never varies. The two independent things that can change about velocity — magnitude and direction — are exactly the two components the n-t frame of section 3 will separate. Everything in this lesson is that separation, made precise and priced.' },
  { kind: 'figure', caption: 'The path variable idea — a curve with datum O, arc length s, the particle P riding the tangent unit vector e_t; the dashed circle is the osculating circle of radius ρ whose center C the normal points toward', svg: mech7AF1() },
  { kind: 'para', text: 'A working habit before leaving the path: read the datum discipline the way machinists do. The arc length s is only as honest as its datum O \u2014 pick it where the story starts (the curve\u2019s entry, the launch rail, the rest seat) and never silently move it mid-problem, because every ds you later quote is measured FROM that seat. The same discipline guards the tangent: e\u209c is defined AT the particle\u2019s current position, not at some convenient earlier point, and on a tight spiral it can swing tens of degrees in a fraction of a second. Kinematics forgives almost nothing sloppy about WHERE and WHEN.' },

  { kind: 'table', caption: 'The three frames at a glance \u2014 what each asks of you and what each is blind to', head: ['Frame', 'Coordinates', 'Best when', 'Blind spot'], rows: [
    ['rectangular (x-y)', 'x(t), y(t) with fixed axes', 'forces arrive as components; path unknown (projectiles, streams)', 'says nothing about turning vs speeding until post-processed'],
    ['path (n-t)', 'arc length s, radius of curvature \u03c1', 'the path is known; the questions live along and across it (bends, braking, loops)', '\u03c1 must be known or computable from geometry'],
    ['polar (r-\u03b8)', 'radial distance r, angle \u03b8', 'the guide itself rotates (collars, slots, link pins)', 'terms couple \u2014 r and \u03b8 rates mix in every acceleration formula'],
  ] },
  { kind: 'para', text: 'Keep the table\u2019s last column honest, because it is the exam\u2019s favourite trap. In the n-t frame the two components are DECOUPLED \u2014 a\u209c answers \u2018am I speeding?\u2019 and a\u2099 answers \u2018am I turning?\u2019 with no term shared between them; that cleanness is exactly why braking-on-a-curve problems are written in it. In the polar frame everything couples: the radial acceleration carries a spin term (\u2212r\u00b7\u03b8\u0307\u00b2), the transverse acceleration carries a slide term (2\u00b7\u1e63\u00b7\u03b8\u0307), and neither can be zero while the frame turns. The coupling is not a defect \u2014 it is the physics of riding a rotating stage, priced in two symbols. Choose the frame whose coupling you WANT to see.' },
  { kind: 'para', text: 'One more piece of vocabulary before the machinery. The osculating circle of section 1 is the circle that kisses the path at the point \u2014 it shares position, tangent AND curvature \u2014 and its radius \u03c1 is the number the n-t frame eats. For a circle drawn on paper, \u03c1 is just its radius; for the parabola of a projectile the curvature tightens near the ends and relaxes toward the apex, where \u03c1 = vx\u00b2/g is its largest value along the whole flight. Curvature is local: the same particle can sit on a tight osculating circle at one instant and a lazy one the next, and a\u2099 = v\u00b2/\u03c1 tracks every change through the geometry alone.' },
]

const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'Rectangular components: the x-y bookkeeping' },
  { kind: 'para', text: 'The rectangular frame needs no knowledge of the path — that is both its power and its blindness. Write the position as x(t), y(t); differentiate once for the velocity components, twice for the acceleration components; the vectors reassemble as v = vx·î + vy·ĵ and a = ax·î + ay·ĵ with magnitudes √(vx² + vy²) and √(ax² + ay²). Because the axes are fixed, each direction solves independently: in projectile motion the horizontal bookkeeping is constant-velocity while the vertical bookkeeping is constant-acceleration, and the two clocks meet only when reassembled. The physics shelf\u2019s mechanics ch.2 prices this composite register in full — our witness below borrows its spirit with our own numbers.' },
  { kind: 'para', text: 'Work the witness honestly. A ball is kicked at u = 15 m s⁻¹ and 40°, with g = 9.81 m s⁻². The launch splits to vx0 = 11.490657 and vy0 = 9.641814 m s⁻¹. At t = 0.8 s: x = 11.490657 × 0.8 = 9.192526 m and y = 9.641814 × 0.8 − ½ × 9.81 × 0.64 = 4.574252 m; the velocity has vx = 11.490657 (unchanged — no horizontal force) and vy = 9.641814 − 9.81 × 0.8 = 1.793814 m s⁻¹, so the speed is √(11.490657² + 1.793814²) = 11.629840 m s⁻¹. Note what the frame cannot say: how much of the acceleration is turning the velocity versus changing its size. That question is the n-t frame\u2019s job, and the projectile\u2019s apex will answer it beautifully in section 4.' },
  { kind: 'figure', caption: 'The projectile rectangular read — the parabola of the u = 15 m s⁻¹ at 40° launch, the t = 0.8 s point with its velocity resolved into the unchanged vx = 11.490657 and the decayed vy = 1.793814, apex marked', svg: mech7AF3() },

  { kind: 'para', text: 'The rectangular frame also earns its keep as the AUDITOR of the other frames. Because its axes are fixed, the total acceleration vector it produces \u2014 here the honest constant \u22129.81 m s\u207b\u00b2 vertical \u2014 is the SAME vector the n-t frame re-splits into a\u209c and a\u2099, or the polar frame re-splits into a\u1d63 and a\u03b8. The frames disagree about COMPONENTS, never about the vector. When you later doubt an n-t landing, the rectangular recomputation is the independent witness; when the projectile\u2019s apex split seems too elegant, the rectangular ledger (\u2212g in y, 0 in x, everywhere, always) is the reality check. Engineering kinematics is a family of bookkeepings over one physical truth.' },
  { kind: 'para', text: 'A practical read for the worked numbers. The witness lands at t = 0.8 s with speed 11.629840 m s\u207b\u00b9 \u2014 LESS than the launch 15 m s\u207b\u00b9, because the ball is still climbing and gravity is still taking its toll on the magnitude; only at the apex does the drain pause (a\u209c = 0 there), and past it the fall repays the speed with interest. The x-register, meanwhile, never wavers: 11.490657 m s\u207b\u00b9 forever, the signature of a force field with no horizontal part. Read the two registers against each other and the whole flight\u2019s story \u2014 climb, stall, repay \u2014 is legible without a single new formula.' },
]
const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The n-t decomposition: the speed line and the turning line' },
  { kind: 'para', text: 'Now the frame this lesson exists for. At the particle\u2019s position erect two unit vectors: e\u209c along the velocity (the tangent) and e\u2099 toward the center of curvature (the principal normal, perpendicular to e\u209c). In this frame EVERY acceleration splits into exactly two honest pieces: a\u209c = dv/dt along e\u209c \u2014 the rate at which the SPEED changes \u2014 and a\u2099 = v\u00b2/\u03c1 along e\u2099 \u2014 the cost of TURNING, where \u03c1 is the radius of curvature of the path at that point. The magnitude reassembles as a = \u221a(a\u209c\u00b2 + a\u2099\u00b2), and the angle the resultant makes with the normal satisfies tan \u03b8 = |a\u209c|/a\u2099. No third component can exist: e\u209c and e\u2099 already span the plane of the motion.' },
  { kind: 'para', text: 'The turning term deserves its own sentence. a\u2099 = v\u00b2/\u03c1 says the sideways acceleration grows with the SQUARE of speed and shrinks with the radius \u2014 double your speed through the same bend and you owe four times the turning acceleration; the same speed through half the radius doubles it. This is why highway curves post advisory speeds by radius class, why a measured skid radius read backwards gives the v\u00b2 = a\u2099\u00b7\u03c1 estimate the accident investigator uses, and why the brake-and-turn world below is the classic exam farm. The kinematics is settled here; the FORCES that deliver these accelerations are the kinetics half, the next chapter\u2019s doorstep.' },
  { kind: 'example', title: 'The braking car on the 50 m curve', steps: [
    'State: v = 20 m s\u207b\u00b9, \u03c1 = 50 m, braking a\u209c = \u22123 m s\u207b\u00b2. Find both components and the resultant.',
    'Split: a\u2099 = v\u00b2/\u03c1 = 20\u00b2/50 = 400/50 = 8 m s\u207b\u00b2 (toward the curve\u2019s center).',
    'Now, a\u209c = \u22123 m s\u207b\u00b2 (against the motion \u2014 the brake line).',
    'So, |a| = \u221a(8\u00b2 + 3\u00b2) = \u221a73 = 8.544004 m s\u207b\u00b2.',
    'Check the lean: the resultant sits atan(3/8) = 20.556045\u00b0 off the normal toward the tangent \u2014 mostly turning, some slowing.',
    'Hence the tyre must deliver 8 m s\u207b\u00b2 of grip for the turn while spending 3 m s\u207b\u00b2 slowing \u2014 the friction budget is set by the resultant 8.544004.',
  ], answer: 'a\u2099 = 8 m s\u207b\u00b2, a\u209c = \u22123 m s\u207b\u00b2, |a| = 8.544004 m s\u207b\u00b2 at 20.556045\u00b0 from the normal' },
  { kind: 'figure', caption: 'The braking car on the 50 m curve \u2014 the resultant 8.544004 m s\u207b\u00b2 drawn true to scale from a\u2099 = 8 (toward the center) and a\u209c = 3 (against the motion), the 20.556045\u00b0 lean marked', svg: mech7AF2() },  { kind: 'para', text: 'Read the geometry of the split once more before the numbers move. The normal line is FIXED by the road \u2014 it points at the curve\u2019s center no matter what the driver does \u2014 while the tangential line is chosen by the pedals: brake for negative a\u209c, throttle for positive, coast for zero. The resultant\u2019s lean between them is therefore a direct picture of the driver\u2019s intent: 20.556045\u00b0 off the normal says \u2018mostly a turn, with a firm brake\u2019, and the same picture at 37.437705\u00b0 (the exercise\u2019s two-second seat) says the brake share has grown relative to the shrinking turn. Engineers who can read that angle at a glance can audit any vehicle\u2019s data log without a single formula.' },

  { kind: 'para', text: 'Re-run the same curve two seconds later and watch the turning cost collapse. The brake has trimmed the speed to v = 20 \u2212 3 \u00d7 2 = 14 m s\u207b\u00b9, and the turning bill falls quadratically: a\u2099 = 14\u00b2/50 = 196/50 = 3.92 m s\u207b\u00b2 \u2014 barely half the 8 it was \u2014 while |a| = \u221a(3.92\u00b2 + 3\u00b2) = 4.936234 m s\u207b\u00b2. The car holds the SAME radius line for less than half the sideways price. This v\u00b2 scaling is the single most exam-farmed fact of the n-t register, and section 4\u2019s special cases are its boundary values.' },
  { kind: 'figure', caption: 'The turning cost falls with v\u00b2 \u2014 the a\u2099 = v\u00b2/\u03c1 parabola for the 50 m curve with the two witnesses marked: v = 20 costs 8.0, the braked v = 14 costs only 3.92', svg: mech7AF6() },
  { kind: 'para', text: 'Carry the parabola\u2019s shape into the driver\u2019s seat: the curve\u2019s steepness at low speed forgives, and punishes quadratically past the mid-teens \u2014 the reason bend warnings are set where the law bites.' },

  { kind: 'callout', tone: 'insight', title: 'Why a\u2099 can never point outward', text: 'The turning term\u2019s magnitude is v\u00b2/\u03c1 \u2265 0 by construction, and its direction is fixed by the frame: e\u2099 points toward the center of curvature. A positive coefficient on an inward unit vector is an inward vector \u2014 always. If a sketch shows the normal acceleration pointing away from the turn\u2019s inside, the error is in the drawing (or in a sign slipped during the component work), never in the physics. The same discipline fixes the polar frame\u2019s a\u1d63 sign convention: positive a\u1d63 is OUTWARD along +r, so the spinning-frame bill \u2212r\u00b7\u03b8\u0307\u00b2 arrives negative \u2014 inward \u2014 exactly as it must.' },
  { kind: 'para', text: 'The brake-and-turn budget generalizes into a design rule. Whatever delivers the acceleration \u2014 tyre grip, rail adhesion, banked-track normal components, a roller-coaster\u2019s restraint \u2014 must supply the resultant \u221a(a\u209c\u00b2 + a\u2099\u00b2), not just the larger of the two. A driver who brakes hard INTO a fast bend spends friction twice: once on the brake line, once on the turn line, and the two costs add as vectors (by squares), not as receipts. This is why the racing line trades a longer path for a gentler \u03c1, why advisory bend speeds fall in wet conditions (the grip ceiling drops), and why the L5 exercise below asks you to price the fastest lawful entry on a braking line: the answer is the v that spends the whole budget exactly.' },
  { kind: 'para', text: 'Sanity-anchor the frame\u2019s units once, here. With v in m s\u207b\u00b9 and \u03c1 in m, a\u2099 = v\u00b2/\u03c1 carries (m s\u207b\u00b9)\u00b2/m = m\u00b2 s\u207b\u00b2 m\u207b\u00b9 = m s\u207b\u00b2 \u2014 the dimensions close by themselves, no conversion factor anywhere. The same check polices the polar register: r\u00b7\u03b8\u0307\u00b2 is m \u00d7 (rad s\u207b\u00b9)\u00b2, and because a radian is a length ratio (arc over radius, dimensionless), r\u00b7\u03b8\u0307\u00b2 lands in m s\u207b\u00b2 honestly. Any kinematic formula whose units do not close is a misprint \u2014 and the check costs ten seconds.' },
]


const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'Special cases: the boundary values of the split' },
  { kind: 'para', text: 'The n-t split\u2019s two components can each vanish, and reading WHICH one vanishes is a free exam mark. Constant speed (v = const) kills a\u209c = dv/dt outright: every bit of the acceleration is normal, and the motion is uniform circular when the path is a circle \u2014 the v = 8 m s\u207b\u00b9 on \u03c1 = 25 m witness lands on a\u2099 = 64/25 = 2.56 m s\u207b\u00b2 and nothing else. A straight line (\u03c1 \u2192 \u221e) kills a\u2099 = v\u00b2/\u03c1: all acceleration is tangential, pure speed change with zero turning. The projectile\u2019s apex is the loveliest boundary of the three: there vy = 0, so the velocity is horizontal while gravity points straight down \u2014 perpendicular to the motion \u2014 so a\u209c = 0 EXACTLY at the apex and the whole g = 9.81 m s\u207b\u00b2 is the turning term a\u2099.' },
  { kind: 'para', text: 'Price the apex witness with the W4 numbers. At the apex the speed equals the unchanged horizontal component, vx = 11.490657 m s\u207b\u00b9; the normal acceleration is g itself; so the osculating radius there is \u03c1 = vx\u00b2/g = 11.490657\u00b2/9.81 = 13.459268 m. On the RISE the tangent tilts up, gravity gains a braking (tangential) share and the turning share shrinks; past the apex the shares swap as the fall steepens. One launch, one g, and a continuously re-splitting acceleration \u2014 the rectangular frame saw only the constant \u22129.81 vertical; the n-t frame sees WHERE the split sits at every instant. That is the frame\u2019s whole value proposition.' },
  { kind: 'figure', caption: 'The special-cases panel \u2014 left: constant speed on a curve, all acceleration normal (2.56 at v = 8, \u03c1 = 25); right: the straight-line seat, all acceleration tangential with a\u2099 = 0', svg: mech7AF5() },

  { kind: 'para', text: 'Between the boundary values lies the general seat, and it is worth naming its anatomy once. On a rising branch of the flight the velocity tilts up while gravity points down: the angle between them is obtuse, gravity\u2019s projection along e\u209c is NEGATIVE (braking the speed \u2014 a\u209c < 0), and its projection across is the turning share. At the apex the angle hits exactly 90\u00b0 and the tangential share vanishes. On the descending branch the angle is acute, gravity now ACCELERATES the speed (a\u209c > 0), and the turning share grows as the path steepens. One constant vector, three anatomies \u2014 the n-t frame is a lens you rotate over a fixed landscape.' },
  { kind: 'para', text: 'The uniform-circular boundary deserves its own price tag because machinery lives there. A centrifuge drum, a turbine blade root, a car on a steady roundabout \u2014 all sit at a\u2099 = v\u00b2/\u03c1 with a\u209c = 0 for as long as the speed holds. The v = 8 m s\u207b\u00b9-on-\u03c1 = 25 m witness\u2019s 2.56 m s\u207b\u00b2 is small only because 8 m s\u207b\u00b9 is modest; spin the same 25 m drum at 30 m s\u207b\u00b9 and the bill becomes 36 m s\u207b\u00b2 \u2014 nearly four g \u2014 which is exactly the regime industrial centrifuges sell. The quadratic law is the whole sizing conversation: radius first, then speed, then the g-count.' },
]
const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'Polar components: the machinery frame (r-\u03b8)' },
  { kind: 'para', text: 'When the guide itself rotates \u2014 a collar sliding along a turning arm, a pin riding a rotating slot, a link pin whose distance from a hub changes \u2014 the honest coordinates are polar: the radial distance r and the angle \u03b8. The velocity splits into v\u1d63 = \u1e63 (the slide along the arm) and v\u03b8 = r\u00b7\u03b8\u0307 (the ride from the arm\u2019s spin); the acceleration splits into four terms, two of which are traps: a\u1d63 = r\u0308 \u2212 r\u00b7\u03b8\u0307\u00b2 and a\u03b8 = r\u00b7\u03b8\u0308 + 2\u00b7\u1e63\u00b7\u03b8\u0307. The \u2212r\u00b7\u03b8\u0307\u00b2 is the centripetal cost of riding at radius r on a spinning frame; the 2\u00b7\u1e63\u00b7\u03b8\u0307 is the CORIOLIS term \u2014 acceleration charged purely because the particle slides across a rotating frame while that frame turns.' },
  { kind: 'para', text: 'Work the collar witness. The arm spins at a constant \u03b8\u0307 = 4 rad s\u207b\u00b9 (so \u03b8\u0308 = 0) while the collar slides out at constant \u1e63 = 3 m s\u207b\u00b9 (so r\u0308 = 0). At the instant r = 2 m: v\u1d63 = 3 m s\u207b\u00b9, v\u03b8 = 2 \u00d7 4 = 8 m s\u207b\u00b9, speed = \u221a(9 + 64) = \u221a73 = 8.544004 m s\u207b\u00b9, riding at atan(8/3) = 69.443955\u00b0 off the radial. The accelerations: a\u1d63 = 0 \u2212 2 \u00d7 16 = \u221232 m s\u207b\u00b2 (the inward centripetal bill) and a\u03b8 = 0 + 2 \u00d7 3 \u00d7 4 = 24 m s\u207b\u00b2 \u2014 EVERY m s\u207b\u00b2 of it Coriolis. The resultant \u221a(32\u00b2 + 24\u00b2) = 40 m s\u207b\u00b2 is the frame\u2019s honest total, and neither component would have appeared in a rectangular read without pages of chain-rule algebra.' },
  { kind: 'figure', caption: 'The collar-rod polar frame \u2014 the collar at r = 2 m on the arm spinning at 4 rad s\u207b\u00b9: v\u1d63 = 3 along the arm, v\u03b8 = 8 across it, a\u1d63 = 32 inward, a\u03b8 = 24 (all Coriolis), the resultant 40 drawn true to scale', svg: mech7AF4() },  { kind: 'para', text: 'The 69.443955\u00b0 direction of the velocity is a free bonus of the polar frame. Because v\u1d63 and v\u03b8 are perpendicular by construction, the angle from the radial is simply atan(v\u03b8/v\u1d63) \u2014 here atan(8/3) \u2014 and it tells the machinist where the collar is actually heading relative to the arm: steeper than 45\u00b0 means the spin dominates the slide. On a robotic feed arm that angle decides wear patterns, camera tracking leads, and whether the part clears a fixture; it is the kind of number that costs one atan call and saves a collision.' },


  { kind: 'para', text: 'Trace WHERE each polar term comes from, because the formulas otherwise feel like economics. The velocity\u2019s two pieces are kinematic bookkeeping: the slide \u1e63 changes the distance while the spin r\u00b7\u03b8\u0307 sweeps it around. The acceleration\u2019s four terms each have a story: r\u0308 is the slide speeding up; \u2212r\u00b7\u03b8\u0307\u00b2 is the centripetal bill for riding a circle of radius r (the same v\u00b2/\u03c1 with v = r\u00b7\u03b8\u0307); r\u00b7\u03b8\u0308 is the spin-rate change translating to linear units; and the Coriolis 2\u00b7\u1e63\u00b7\u03b8\u0307 is the misalignment term \u2014 as the collar moves outward, the sideways speed v\u03b8 = r\u00b7\u03b8\u0307 must GROW (r is growing), and that growth of a transverse velocity is itself a transverse acceleration. The factor 2 counts both the growing lever arm and the rotating direction of the slide vector.' },
  { kind: 'para', text: 'The witness\u2019s 3-4-5 landing is worth pausing on, because exam setters farm it. With a\u1d63 = \u221232 and a\u03b8 = +24, the resultant is \u221a(1024 + 576) = \u221a1600 = 40 m s\u207b\u00b2 \u2014 the oldest triple in the book scaled by 8. The angle of the resultant from the inward radial: atan(24/32) = atan(3/4) = 36.869898\u00b0 \u2014 again a 3-4-5 seat. When you design YOUR own polar exercise, choosing \u1e63\u00b7\u03b8\u0307 and r\u00b7\u03b8\u0307\u00b2 as a Pythagorean pair guarantees a closed-form resultant; choosing awkward values buys nothing pedagogically and costs the reader an arithmetic wound. The L5 exercise prices the same shape at a 30-40-50 landing.' },
]
const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'Choosing the frame: an engineer\u2019s decision rule' },
  { kind: 'para', text: 'Three frames, one particle \u2014 the choice is a design decision, and a wrong frame turns clean physics into algebra soup. Choose RECTANGULAR when the forces come as x/y components or the path is unknown (projectiles, streams, any trajectory you must derive rather than follow). Choose n-t when the PATH is known and the questions live along and across it \u2014 braking on a curve, looping the loop, any \u2018how much grip does this bend cost\u2019 problem; its blind spot is that \u03c1 must be known or computable. Choose POLAR when the geometry itself rotates \u2014 rotating guides, slots, arms, link pins sweeping around hubs; its gift is that r and \u03b8 then follow the constraint directly, and the Coriolis term surfaces automatically instead of hiding in a chain rule.' },
  { kind: 'para', text: 'Two closing disciplines. First, UNITS: every acceleration here is m s\u207b\u00b2, every speed m s\u207b\u00b9, \u03b8\u0307 in rad s\u207b\u00b9 \u2014 radians carry no unit precisely because they are length ratios, and that is why v\u03b8 = r\u00b7\u03b8\u0307 comes out in m s\u207b\u00b9 without conversion. Second, DIRECTION sanity: a\u2099 ALWAYS points toward the center of curvature (the v\u00b2/\u03c1 form is inherently positive), while a\u209c takes its sign from the speed trend. If your sketch shows a\u2099 pointing away from the turn\u2019s inside, the frame, not the physics, is wrong. The next lesson rides these habits onto whole rigid bodies \u2014 where every point of a link must obey the same kinematic ledger at once.' },

  { kind: 'para', text: 'A last word on honesty between the frames, because the three bookkeepings can be made to disagree if any is mishandled. The vector is the truth; components are its shadow on whichever axes you chose. If a rectangular computation says the acceleration is 40 m s\u207b\u00b2 pointing one way and the polar read says 40 m s\u207b\u00b2 pointing another, ONE of the component works is wrong \u2014 recompute the second frame from the vector, not from memory. The best engineers rotate frames the way accountants reconcile currencies: freely, but always back to the same physical total. This lesson\u2019s three witnesses all close at \u221a73 = 8.544004 or the 3-4-5 family precisely because their numbers were designed to reconcile.' },
  { kind: 'para', text: 'And the doorstep. Everything here moved a PARTICLE \u2014 a point that carries no orientation. The next lesson hands the same treatment to a RIGID BODY: now the body\u2019s points are mutually locked, one angular rate \u03c9 governs a whole field of point velocities, and the relative-velocity construction (v_B = v_A + \u03c9 \u00d7 r) plus the instant center replace the curvature conversation. The habits built here \u2014 pick the frame, split the acceleration, price every term, close the units \u2014 are exactly the habits the body-level ledger will demand, only now every point of the link must obey them simultaneously.' },
{ kind: 'para', text: 'Close the lesson with the choice procedure as a checklist, because under exam pressure the three frames blur. One: WHERE does the constraint live \u2014 fixed axes (rectangular), a known curve (n-t), or a rotating guide (polar)? Two: WHAT does the question ask \u2014 components along known directions (rectangular), speed-change versus turning (n-t), radial versus transverse bills (polar)? Three: WHAT is known numerically \u2014 v and \u03c1 (n-t sings), r and \u03b8 rates (polar sings), or only launch components (rectangular sings)? Two questions usually answer themselves once the first is settled, and the wrong frame never so much as fails \u2014 it merely triples the arithmetic while the right one finishes in three lines.' },]

const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'arc length s', def: 'the distance measured along the path from a fixed datum; its rate ds/dt is the speed' },
    { term: 'unit tangent e\u209c', def: 'the unit vector along the velocity at the particle\u2019s position; rotates with the path' },
    { term: 'radius of curvature \u03c1', def: 'the radius of the osculating circle that best fits the path at the point; the turning term a\u2099 = v\u00b2/\u03c1 reads it' },
    { term: 'tangential acceleration a\u209c', def: 'the dv/dt component \u2014 the rate of change of the SPEED alone' },
    { term: 'normal acceleration a\u2099', def: 'the v\u00b2/\u03c1 component \u2014 the cost of turning, always toward the center of curvature' },
    { term: 'Coriolis component', def: 'the 2\u00b7\u1e63\u00b7\u03b8\u0307 term of a\u03b8 \u2014 acceleration charged for sliding across a rotating frame' },
    { term: 'polar frame (r-\u03b8)', def: 'the coordinate system of radial distance and angle, native to rotating guides' },
    { term: 'osculating circle', def: 'the instantaneous best-fit circle of the path at a point; its radius is \u03c1 and its center the n-t normal\u2019s target' },
  ] },
]

const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'speed from path', latex: 'v = \\frac{ds}{dt}', note: 'the arc-length clock' },
  { kind: 'formula', name: 'n-t split', latex: 'a_t = \\frac{dv}{dt}, \\quad a_n = \\frac{v^2}{\\rho}', note: 'the speed line and the turning line' },
  { kind: 'formula', name: 'resultant in the n-t frame', latex: '|\\mathbf{a}| = \\sqrt{a_t^2 + a_n^2}, \\quad \\tan\\theta = \\frac{|a_t|}{a_n}', note: '\u03b8 measured from the normal' },
  { kind: 'formula', name: 'polar velocity', latex: 'v_r = \\dot{r}, \\quad v_\\theta = r\\,\\dot{\\theta}', note: 'slide + ride' },
  { kind: 'formula', name: 'polar acceleration', latex: 'a_r = \\ddot{r} - r\\dot{\\theta}^2, \\quad a_\\theta = r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta}', note: 'the 2\u00b7\u1e63\u00b7\u03b8\u0307 term is Coriolis' },
  { kind: 'formula', name: 'projectile apex radius', latex: '\\rho_{\\text{apex}} = \\frac{v_x^2}{g}', note: 'a\u209c = 0 at the apex, a\u2099 = g' },
]

const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the ledger', items: [
    { q: 'A car rounds a bend at a rock-steady speed. Its acceleration is —',
      options: [
        'zero, because the speed is not changing',
        'purely tangential, pointing along the motion',
        'equal to g, because a curve is like a projectile',
        'purely normal, v\u00b2/\u03c1, pointing toward the center of curvature',
        'pointing opposite the motion, like a brake',
      ], answer: 3,
      explain: 'Constant speed forces a\u209c = dv/dt = 0; the path still bends, so a\u2099 = v\u00b2/\u03c1 survives and points inward. Zero (option 1) forgets that direction change is a velocity change; option 2 contradicts the constant-speed premise; option 3 confuses the projectile\u2019s apex coincidence with the general rule; option 4 misreads a braking world.' },
    { q: 'A particle\u2019s speed doubles from 10 to 20 m s\u207b\u00b9 on the SAME radius \u03c1 = 40 m. The normal acceleration —',
      options: [
        'quadruples: 2.5 \u2192 10 m s\u207b\u00b2, because a\u2099 = v\u00b2/\u03c1 is quadratic',
        'doubles: 2.5 \u2192 5 m s\u207b\u00b2, tracking v alone',
        'stays 2.5, because \u03c1 is unchanged',
        'halves: 2.5 \u2192 1.25, because speed eases the turn',
        'becomes zero, since \u03c1 is constant',
      ], answer: 0,
      explain: 'The quadratic law: 10\u00b2/40 = 2.5 and 20\u00b2/40 = 10 m s\u207b\u00b2 \u2014 fourfold. Doubling (option 2) tracks the wrong power; options 3-5 misread how \u03c1 enters: a FIXED \u03c1 makes a\u2099 follow v\u00b2 exactly.' },
    { q: 'At the apex of a projectile\u2019s flight, the n-t split reads —',
      options: [
        'a\u209c = g, a\u2099 = 0 (gravity brakes the speed)',
        'a\u209c = g/2, a\u2099 = g/2 (gravity shares the bill)',
        'a\u209c = 0, a\u2099 = g = 9.81 m s\u207b\u00b2, with \u03c1 = vx\u00b2/g',
        'a\u209c = 0, a\u2099 = 0 (weightless at the top)',
        'a\u209c = vx\u00b2/\u03c1, a\u2099 = g (roles swapped)',
      ], answer: 2,
      explain: 'At the apex the velocity is horizontal and gravity vertical \u2014 exactly perpendicular \u2014 so gravity is ENTIRELY the turning component and the speed is momentarily constant: a\u209c = 0, a\u2099 = g, \u03c1 = vx\u00b2/g. Option 1 swaps the roles (the speed is NOT changing at the apex); option 2 invents a share-out no perpendicularity supports; option 3 is the weightlessness myth; option 4 garbles both formulas.' },
    { q: 'The collar on the rotating arm (\u03b8\u0307 = 4 rad s\u207b\u00b9 constant, \u1e63 = 3 m s\u207b\u00b9 constant, r = 2 m) carries a\u03b8 = —',
      options: [
        '0, because the arm spins at constant rate',
        '12 m s\u207b\u00b2, from r\u00b7\u03b8\u0308 alone',
        '32 m s\u207b\u00b2, the centripetal bill',
        '8 m s\u207b\u00b2, the v\u03b8 growth rate',
        '24 m s\u207b\u00b2 \u2014 entirely the Coriolis term 2\u00b7\u1e63\u00b7\u03b8\u0307',
      ], answer: 4,
      explain: 'a\u03b8 = r\u00b7\u03b8\u0308 + 2\u00b7\u1e63\u00b7\u03b8\u0307; the constant spin kills the first term (\u03b8\u0308 = 0), but the collar SLIDES across the turning frame, so 2 \u00d7 3 \u00d7 4 = 24 m s\u207b\u00b2 of pure Coriolis remains. Option 1 forgets the sliding; option 2 misquotes the formula with no \u03b8\u0308 at all; option 3 is the RADIAL bill a\u1d63 = \u2212r\u00b7\u03b8\u0307\u00b2 = \u221232 \u2014 a different component; option 4 confuses v\u03b8 = 8 with its acceleration.' },
    { q: 'The single best frame for a collar sliding along an arm that is itself turning is —',
      options: [
        'rectangular x-y, because the axes are simplest',
        'the polar r-\u03b8 frame, because the constraint lives in r and \u03b8',
        'the n-t frame of the spiral path, always',
        'no frame works without numerical integration',
        'the path frame of the ARM alone',
      ], answer: 1,
      explain: 'The rotating guide MAKES r and \u03b8 the natural coordinates \u2014 the constraint is native there and the Coriolis term surfaces automatically. Rectangular buries it in chain rules; the n-t frame needs \u03c1 of the collar\u2019s ACTUAL spiral, which is not simply known; option 4 is defeatist; option 5 frames the arm\u2019s motion, not the collar\u2019s.' },
  ] },
]
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Exercises \u2014 curvilinear motion and its components', sets: [
    { level: 'L1', questions: [
      { q: 'A cyclist rides a circular track of radius \u03c1 = 30 m at a constant speed of 9 m s\u207b\u00b9. Find the normal acceleration and state where it points.',
        solution: [
          'Split: constant speed \u2014 the tangential line is dead, a\u209c = 0.',
          'Take: a\u2099 = v\u00b2/\u03c1 = 9\u00b2/30 = 81/30 = 2.7 m s\u207b\u00b2.',
          'Check: 81/30 lands at 2.7 exactly.',
          'Hence the cyclist\u2019s whole acceleration is the turning bill.',
        ], answer: 'a\u2099 = 2.7 m s\u207b\u00b2, a\u209c = 0, pointing toward the track\u2019s center' },
      { q: 'A car accelerates along a straight test track from 8 to 20 m s\u207b\u00b9 in 4 s at constant rate. Find its acceleration components in the n-t frame.',
        solution: [
          'Split: a straight line has \u03c1 \u2192 \u221e, so a\u2099 = v\u00b2/\u03c1 = 0.',
          'Take: a\u209c = dv/dt = (20 \u2212 8)/4 = 3 m s\u207b\u00b2.',
          'So, |a| = 3 m s\u207b\u00b2, all of it tangential.',
          'Hence the n-t split collapses to one honest line.',
        ], answer: 'a\u209c = 3 m s\u207b\u00b2, a\u2099 = 0' },
      { q: 'A train rounds a curve of radius \u03c1 = 200 m at 18 m s\u207b\u00b9 at constant speed. Compute a\u2099.',
        solution: [
          'Take: a\u2099 = v\u00b2/\u03c1 = 18\u00b2/200 = 324/200 = 1.62 m s\u207b\u00b2.',
          'Check: 324/200 simplifies to 1.62 exactly.',
          'Hence the steady turning bill of the 200 m curve.',
        ], answer: 'a\u2099 = 1.62 m s\u207b\u00b2 toward the curve center' },
    ] },
    { level: 'L2', questions: [
      { q: 'A car brakes through a bend: v = 16 m s\u207b\u00b9, \u03c1 = 64 m, a\u209c = \u22122 m s\u207b\u00b2. Find a\u2099, |a| and the angle of the resultant from the normal.',
        solution: [
          'Split: a\u2099 = v\u00b2/\u03c1 = 256/64 = 4 m s\u207b\u00b2.',
          'Take: a\u209c = \u22122 m s\u207b\u00b2 (the brake line).',
          'So, |a| = \u221a(4\u00b2 + 2\u00b2) = \u221a20 = 4.472136 m s\u207b\u00b2.',
          'Now, the lean from the normal: atan(2/4) = 26.565051\u00b0.',
          'Hence mostly turning, some slowing \u2014 the friction budget is 4.472136.',
        ], answer: 'a\u2099 = 4 m s\u207b\u00b2, |a| = 4.472136 m s\u207b\u00b2 at 26.565051\u00b0 from the normal' },
      { q: 'A ball is kicked at u = 15 m s\u207b\u00b9 and 40\u00b0 (g = 9.81 m s\u207b\u00b2). Find the radius of curvature of its path at the apex.',
        solution: [
          'Split: at the apex vy = 0, so the speed is vx = 15 cos40\u00b0 = 11.490657 m s\u207b\u00b9.',
          'Take: the apex split is a\u209c = 0, a\u2099 = g = 9.81 m s\u207b\u00b2 (gravity \u22a5 velocity).',
          'So, \u03c1 = vx\u00b2/g = 11.490657\u00b2/9.81 = 13.459268 m.',
          'Hence the osculating circle at the top of the flight.',
        ], answer: '\u03c1_apex = 13.459268 m',
        figures: [{ caption: 'The apex geometry \u2014 horizontal velocity vx, gravity wholly normal, \u03c1 = vx\u00b2/g; the osculating circle sitting under the parabola\u2019s crest', svg: (() => { const b: string[] = []; b.push(mech7ALine(80, 340, 660, 340, c71.ink, 1.6)); const pts: string[] = []; for (let i = 0; i <= 30; i++) { const t = (i / 30) * 1.96581; pts.push(`${(60 + 11.490657 * t * 26).toFixed(1)},${(340 - (9.641814 * t - 4.905 * t * t) * 26).toFixed(1)}`) } b.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c71.mid}" stroke-width="2.2"/>`); b.push(mech7ACirc(353.6, 340, 349.9, 'none', c71.teal, 1.8, '6 5')); b.push(mech7ADot(353.6, 226.8, c71.teal, 4)); b.push(mech7AArrow(353.6, 226.8, 431.6, 226.8, c71.amber, 2.2)); b.push(mech7ATxt(438, 230, 'vx = 11.490657', 10.5, c71.amber, 'start', '700')); b.push(mech7AArrow(353.6, 226.8, 353.6, 300, c71.red, 2.2)); b.push(mech7ATxt(362, 292, 'g = 9.81 (all a\u2099)', 10.5, c71.red, 'start', '700')); b.push(mech7ATxt(370, 392, '\u03c1 = vx\u00b2/g = 13.459268 m at the apex', 11.5, c71.ink, 'middle', '600')); return mech7ASvg(740, 410, 'The projectile crest with the osculating circle of radius 13.459268 metres, the horizontal velocity and the wholly normal gravity arrow', b.join('')) })() }] },
      { q: 'A collar slides out along a straight arm that spins at \u03b8\u0307 = 3 rad s\u207b\u00b9 constant. At r = 1.5 m the collar\u2019s slide rate is \u1e63 = 2 m s\u207b\u00b9 (constant). Find v\u1d63, v\u03b8 and the speed.',
        solution: [
          'Split: v\u1d63 = \u1e63 = 2 m s\u207b\u00b9.',
          'Take: v\u03b8 = r\u00b7\u03b8\u0307 = 1.5 \u00d7 3 = 4.5 m s\u207b\u00b9.',
          'So, speed = \u221a(2\u00b2 + 4.5\u00b2) = \u221a24.25 = 4.924429 m s\u207b\u00b9.',
          'Hence the two native polar pieces reassembled.',
        ], answer: 'v\u1d63 = 2, v\u03b8 = 4.5, speed = 4.924429 m s\u207b\u00b9' },
    ] },
    { level: 'L3', questions: [
      { q: 'The braking car of the worked world (v = 20 m s\u207b\u00b9, \u03c1 = 50 m, a\u209c = \u22123 m s\u207b\u00b2) keeps braking. Find v and a\u2099 after 2 s, and the total |a| then.',
        solution: [
          'Split: v(2) = 20 \u2212 3 \u00d7 2 = 14 m s\u207b\u00b9.',
          'Take: a\u2099 = 14\u00b2/50 = 196/50 = 3.92 m s\u207b\u00b2.',
          'So, |a| = \u221a(3.92\u00b2 + 3\u00b2) = \u221a24.3664 = 4.936234 m s\u207b\u00b2.',
          'Check: the turning bill more than halved while the brake held.',
          'Hence the quadratic fall is the story of the split.',
        ], answer: 'v = 14 m s\u207b\u00b9, a\u2099 = 3.92 m s\u207b\u00b2, |a| = 4.936234 m s\u207b\u00b2',
        figures: [{ caption: 'The two-second frame \u2014 the same 50 m curve at v = 14: the normal bill down to 3.92, the resultant 4.936234 at atan(3/3.92) = 37.437705\u00b0 from the normal', svg: (() => { const b: string[] = []; b.push(mech7AArc(560, 210, 320, 2.7925, 3.4907, c71.mid, 3)); b.push(mech7ADot(240, 210, c71.ink, 4.5)); b.push(mech7ATxt(228, 232, 'P', 12.5, c71.ink, 'middle', '700')); b.push(mech7AArrow(240, 210, 279.2, 210, c71.teal, 2.6)); b.push(mech7ATxt(262, 200, 'a\u2099 = 3.92', 10.5, c71.teal, 'middle', '700')); b.push(mech7AArrow(240, 210, 240, 240, c71.amber, 2.6)); b.push(mech7ATxt(206, 268, 'a\u209c = \u22123', 10.5, c71.amber, 'middle', '700')); b.push(mech7AArrow(240, 210, 279.2, 240, c71.orange, 3)); b.push(mech7ATxt(330, 266, '|a| = 4.936234 at 37.437705\u00b0', 10.5, c71.ink, 'start', '600')); b.push(mech7ATxt(400, 60, 'two seconds in: v = 14 m s\u207b\u00b9', 12, c71.ink, 'middle', '700')); return mech7ASvg(740, 300, 'The braking car two seconds later at 14 metres per second: normal 3.92, tangential 3, resultant 4.936234', b.join('')) })() }] },
      { q: 'For the collar world (\u03b8\u0307 = 4 rad s\u207b\u00b9, \u1e63 = 3 m s\u207b\u00b9 constant, r = 2 m), compute a\u1d63, a\u03b8 and |a|, and name every term\u2019s origin.',
        solution: [
          'Split: a\u1d63 = r\u0308 \u2212 r\u00b7\u03b8\u0307\u00b2 = 0 \u2212 2 \u00d7 16 = \u221232 m s\u207b\u00b2.',
          'Take: a\u03b8 = r\u00b7\u03b8\u0308 + 2\u00b7\u1e63\u00b7\u03b8\u0307 = 0 + 24 = 24 m s\u207b\u00b2.',
          'So, |a| = \u221a(32\u00b2 + 24\u00b2) = 40 m s\u207b\u00b2.',
          'Check: 32-24-40 is the 3-4-5 triple scaled by 8.',
          'Hence the inward bill is centripetal, the \u03b8 bill is pure Coriolis.',
        ], answer: 'a\u1d63 = \u221232 m s\u207b\u00b2, a\u03b8 = +24 m s\u207b\u00b2, |a| = 40 m s\u207b\u00b2',
        figures: [{ caption: 'The collar\u2019s acceleration field \u2014 32 inward and 24 transverse closing as the 3-4-5 triple scaled by 8: resultant 40 m s\u207b\u00b2', svg: (() => { const b: string[] = []; const cx = 400, cy = 210; b.push(mech7AArrow(cx, cy, cx - 128, cy + 104, c71.red, 2.6)); b.push(mech7ATxt(cx - 150, cy + 134, 'a\u1d63 = \u221232', 11, c71.red, 'middle', '700')); b.push(mech7AArrow(cx, cy, cx - 96, cy - 72, c71.green, 2.6)); b.push(mech7ATxt(cx - 140, cy - 90, 'a\u03b8 = +24', 11, c71.green, 'middle', '700')); b.push(mech7AArrow(cx, cy, cx - 224, cy + 32, c71.orange, 3)); b.push(mech7ATxt(cx - 250, cy + 60, '|a| = 40', 11.5, c71.orange, 'middle', '700')); b.push(mech7ALine(cx - 128, cy + 104, cx - 224, cy + 32, c71.sep, 1.3, '4 4')); b.push(mech7ALine(cx - 96, cy - 72, cx - 224, cy + 32, c71.sep, 1.3, '4 4')); b.push(mech7ATxt(370, 392, 'the parallelogram closes: 3-4-5 \u00d7 8', 11.5, c71.ink, 'middle', '600')); return mech7ASvg(740, 410, 'The collar acceleration parallelogram: 32 inward and 24 transverse composing the resultant 40', b.join('')) })() }] },
    ] },
    { level: 'L4', questions: [
      { q: 'A car enters a bend of unknown radius at 24 m s\u207b\u00b9; a data logger records a purely sideways acceleration of 9 m s\u207b\u00b2. Estimate \u03c1, then the radius the SAME sideways bill would allow at 18 m s\u207b\u00b9.',
        solution: [
          'Split: a\u2099 = v\u00b2/\u03c1 \u2192 \u03c1 = v\u00b2/a\u2099 = 576/9 = 64 m.',
          'Take: at 18 m s\u207b\u00b9 the same 9 m s\u207b\u00b2 allows \u03c1 = 324/9 = 36 m.',
          'So, slower entry buys a tighter line for the same grip.',
          'Hence \u03c1 falls with v\u00b2 at fixed sideways budget.',
        ], answer: '\u03c1 = 64 m at 24 m s\u207b\u00b9; 36 m at 18 m s\u207b\u00b9' },
      { q: 'A projectile is launched at 25 m s\u207b\u00b9 and 30\u00b0 with g = 9.81 m s\u207b\u00b2. Find vx, the apex speed, a\u2099 there, and \u03c1 at the apex.',
        solution: [
          'Split: vx = 25 cos30\u00b0 = 21.650635 m s\u207b\u00b9 (25\u00b2 \u00d7 3/4 = 468.75).',
          'Take: at the apex a\u209c = 0 and a\u2099 = g = 9.81 m s\u207b\u00b2.',
          'So, \u03c1 = vx\u00b2/g = 468.75/9.81 = 47.782875 m.',
          'Hence the crest\u2019s osculating circle.',
        ], answer: 'vx = 21.650635 m s\u207b\u00b9, apex \u03c1 = 47.782875 m' },
    ] },
    { level: 'L5', questions: [
      { q: 'A collar rides an arm spinning at \u03b8\u0307 = 5 rad s\u207b\u00b9 constant while sliding out at \u1e63 = 4 m s\u207b\u00b9 constant. At r = 1.2 m, find v\u1d63, v\u03b8, the speed, a\u1d63, a\u03b8 and |a|.',
        solution: [
          'Split: v\u1d63 = 4 m s\u207b\u00b9; v\u03b8 = 1.2 \u00d7 5 = 6 m s\u207b\u00b9; speed = \u221a(16 + 36) = \u221a52 = 7.211103 m s\u207b\u00b9.',
          'Take: a\u1d63 = \u2212r\u00b7\u03b8\u0307\u00b2 = \u22121.2 \u00d7 25 = \u221230 m s\u207b\u00b2.',
          'So, a\u03b8 = 2\u00b7\u1e63\u00b7\u03b8\u0307 = 2 \u00d7 4 \u00d7 5 = 40 m s\u207b\u00b2 (pure Coriolis).',
          'Now, |a| = \u221a(900 + 1600) = \u221a2500 = 50 m s\u207b\u00b2.',
          'Check: 30-40-50 is the 3-4-5 triple scaled by 10.',
          'Hence the polar frame prices every term natively.',
        ], answer: 'speed 7.211103 m s\u207b\u00b9; a\u1d63 = \u221230, a\u03b8 = +40, |a| = 50 m s\u207b\u00b2' },
      { q: 'On the 50 m curve a driver wants the resultant acceleration never to exceed 8.544004 m s\u207b\u00b2 while braking at 3 m s\u207b\u00b2. What speed may the car carry?',
        solution: [
          'Split: |a|\u00b2 = a\u209c\u00b2 + a\u2099\u00b2 \u2192 a\u2099\u00b2 = 73 \u2212 9 = 64 \u2192 a\u2099 = 8 m s\u207b\u00b2.',
          'Take: a\u2099 = v\u00b2/\u03c1 \u2192 v\u00b2 = 8 \u00d7 50 = 400 \u2192 v = 20 m s\u207b\u00b9.',
          'So, exactly the worked world\u2019s entry speed \u2014 the budget closes.',
          'Hence 20 m s\u207b\u00b9 is the fastest lawful entry on that braking line.',
        ], answer: 'v = 20 m s\u207b\u00b9' },
    ] },
    { level: 'L6', questions: [
      { q: 'A nozzle lays a water jet onto a polished curve whose curvature radius is \u03c1 = 14 m at a station where the jet\u2019s speed is 10 m s\u207b\u00b9. Compute a\u2099 at that station, and the speed that would halve a\u2099 at unchanged \u03c1.',
        solution: [
          'Split: a\u2099 = v\u00b2/\u03c1 = 100/14 = 7.142857 m s\u207b\u00b2.',
          'Take: halving a\u2099 at fixed \u03c1 wants v\u00b2 halved (the quadratic law).',
          'So, v = 10/\u221a2 = 7.071068 m s\u207b\u00b9.',
          'Check: 7.071068\u00b2/14 = 50/14 = 3.571429 = half of 7.142857.',
          'Hence the \u221a2 speed cut buys the half-bill \u2014 curvature untouched.',
        ], answer: 'a\u2099 = 7.142857 m s\u207b\u00b2; the halving speed is 10/\u221a2 = 7.071068 m s\u207b\u00b9' },
    ] },
  ] },
]

export const lessonMech701: Lesson = {
  id: 'mech-curvilinear-motion-components',
  number: '7.1',
  title: 'Curvilinear Motion and Its Components',
  concepts: [
    'arc length s',
    'unit tangent e_t',
    'radius of curvature rho',
    'tangential acceleration',
    'normal acceleration',
    'Coriolis component',
    'polar components',
    'n-t frame',
  ],
  objectives: [
    'Read curvilinear motion through path variables: s(t) along the curve, v = ds/dt, and the unit tangent e_t that rotates with the path — a changing direction is a changing velocity even at constant speed',
    'Run the rectangular composite honestly: u = 15 m s⁻¹ at 40° with g = 9.81 m s⁻² lands at t = 0.8 s on x = 9.192526 m, y = 4.574252 m, speed 11.629840 m s⁻¹ (vx unchanged, vy decayed to 1.793814)',
    'Split any acceleration in the n-t frame: a_t = dv/dt (the speed line) and a_n = v²/ρ (the turning line); the braking car at v = 20 m s⁻¹ on ρ = 50 m with a_t = −3 m s⁻² carries a_n = 8 m s⁻², |a| = 8.544004 m s⁻² at 20.556045° from the normal',
    'Read the special cases at a glance: constant speed kills a_t (uniform circle v = 8 on ρ = 25 gives a = 2.56 all-normal), a straight line kills a_n, and the projectile apex is the a_t = 0 instant with a_n = g exactly and ρ = vx²/g = 13.459268 m',
    'Price the polar register: v_r = ṙ, v_θ = r·θ̇, a_r = r̈ − r·θ̇², a_θ = r·θ̈ + 2·ṙ·θ̇ — the collar at ṙ = 3 m s⁻¹ on a 4 rad s⁻¹ arm at r = 2 m carries v_θ = 8, a_r = −32, a_θ = +24 (Coriolis 2·ṙ·θ̇ = 24), |a| = 40 m s⁻²',
    'Choose the frame before writing equations: n-t for a known path, rectangular for projectile composites, polar for rotating guides and link pins — and know what each frame is blind to',
  ],
  prerequisites: ['mech-force-vectors-and-their-resultants', 'mech-equilibrium-of-a-particle-2d-and-3d'],
  sources: ['ncert-keph103-motion-in-a-plane', 'hibbeler-14e-dynamics', 'beer-johnston-dynamics'],
  blocks: [
    ...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks,
    ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks,
  ],
}
