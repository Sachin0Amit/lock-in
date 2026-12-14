import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 7 "Kinematics of Particles and Rigid
 * Bodies" — COMPLETE (2 of 2).
 *
 * OPENED AT RUN 13 and CLOSED AT RUN 14 (2026-12-14/15) under the
 * whole-chapter cadence: the ground was banked at RUN 13 (the pin engine
 * scripts/pin_check_mech7.py — 52 GREEN then, extended honestly pre-prose to
 * 87 GREEN this run before the 7.2 prose — and the keph106 rotation ground +
 * the SOURCE_LOG eng-mech-ch07-ground reference scan); seat 7.1 landed at
 * RUN 13 as ORCHESTRATOR-WRITES (the swarm wave died empty five times on the
 * degraded gateway — the RUN 12 precedent), staged saves under the v9.1 law;
 * seat 7.2 landed at RUN 14 the same way after a SIXTH empty swarm death at
 * launch, staged saves with commit+push after every stage (the RUN 13
 * three-rollback weather).
 *
 * The seats: 7.1 'Curvilinear Motion and Its Components' (mech701, 6,369
 * counted words — path variables, the rectangular composite, the n-t split
 * with the braking-car witness 8.544004 at 20.556045°, the polar register
 * with the Coriolis 24, quiz [3,0,2,4,1], 13 exercises) and 7.2 'General
 * Plane Motion: the Velocity Construction' (mech702, 7,115 counted words —
 * the three motion species, the relative-velocity construction on the
 * crank-slider with the TRIPLE CONSISTENCY v_B = −2.440275 via construction
 * AND calculus AND IC, the instantaneous center at (0.404674, 0.700916),
 * rolling without slipping with the chord method 6√2 = 8.485281, the 3-4-5
 * ladder both engines, quiz [0,2,4,1,3], 13 exercises). Six body figures
 * + three solution figures per seat, all code-computed on the DLD slate.
 *
 * PROVENANCE: ground = RUN 13's reference-scan-first pass (v9.2 amendment 9):
 * NCERT class XI keph103 'Motion in a Plane' (REAL BOOK leg 1) + keph106
 * 'Systems of Particles and Rotational Motion' downloaded/extracted (REAL
 * BOOK leg 2) + the Univ. of Stavanger DMS6021 rigid-body review (the Beer &
 * Johnston 10e register) + the Hibbeler Dynamics ch.12/16 registers via
 * WebSearch — logged in docs/project/SOURCE_LOG.md under eng-mech-ch07-ground.
 * Every ARITHMETIC fact is brute-force pinned in scripts/pin_check_mech7.py
 * (87/87 ALL GREEN) and re-checked by scripts/verify-eng-mech-ch07.ts (52/52)
 * against the wip parts. STUDY-NEVER-REPRODUCE absolute: every witness,
 * figure, quiz item and exercise below is OUR OWN. Both parts shipped on the
 * DLD slate palette (2284c81f) directly — no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 7.1 — from docs/research/mech-ch07-wip/part-mech701.ts        */
/* ================================================================== */
/* part-mech701 — seat 7.1 'Curvilinear Motion and Its Components' (ENG RUN 13).
 * Orchestrator-writes (the RUN 12 precedent): the swarm wave died empty five
 * times on the degraded gateway, so the orchestrator authored this seat
 * directly, staged saves per the v9.1 lever-5 law, every number riding the 52
 * GREEN pins of scripts/pin_check_mech7.py at the pinned rounding exactly.
 * Helper family mech7A (disjoint from mech6A/mech7B), palette c71
 * value-identical to the ch.6 DLD slate. */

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

/* ================================================================== */
/* lesson 7.2 — from docs/research/mech-ch07-wip/part-mech702.ts        */
/* (the part's c72 palette + f72 font + mech7B* helpers ride their  */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
/* part-mech702 — seat 7.2 'General Plane Motion: the Velocity Construction' (ENG RUN 14).
 * Orchestrator-writes per the RUN 12/13 precedent (the swarm died empty a sixth
 * time at launch; the pointer names the fallback): staged saves, every number
 * riding the 87 GREEN pins of scripts/pin_check_mech7.py at the pinned rounding
 * exactly. Helper family mech7B (disjoint from the mech6 and mech7A families),
 * palette c72 value-identical to the DLD slate. */

const c72 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f72 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech7BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7BTxt = (x: number, y: number, s: string, size = 13, color = c72.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f72}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7BLine = (x1: number, y1: number, x2: number, y2: number, color = c72.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7BCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7BPoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7BDot = (x: number, y: number, color = c72.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech7BArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c72.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech7BArrow = (x1: number, y1: number, x2: number, y2: number, color = c72.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech7BHatch = (x1: number, y1: number, x2: number, y2: number, color = c72.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
const mech7BDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c72.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech7BTxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech7BTxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
const mech7BBadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c72.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f72}" font-size="11.5" fill="${c72.ink}" text-anchor="middle" font-weight="700">${n}</text>`
const mech7BPill = (x: number, y: number, s: string, ring: string, ink = c72.ink, fill = c72.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f72}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
const mech7BPin = (x: number, y: number, r = 7): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c72.white}" stroke="${c72.ink}" stroke-width="2"/>` +
  `<circle cx="${x}" cy="${y}" r="${(r / 2.4).toFixed(1)}" fill="${c72.ink}"/>`

/* F1 — the rolling wheel velocity field (W1). Scale 200 px per m: R = 0.4 m
 * → 80 px, center (400, 220), ground y = 300, contact (400, 300). Velocity
 * scale 6 px per m s⁻¹: v_c = 6 → 36 px; v_top = 12 → 72 px; the rim point
 * at β = 90° from the contact is the RIGHTMOST point (480, 220); its chord
 * from the contact is 2R·sin45° = 0.4√2 = 0.565685 m → 113.1 px, and its
 * speed ω·chord = 6√2 = 8.485281 → 50.9 px at 45° down-right (components
 * 6 m s⁻¹ each → 36 px each; the wheel spins cw for rightward rolling). */
const mech7BF1 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(120, 300, 690, 300, c72.ink, 1.8))
  b.push(mech7BHatch(140, 300, 200, 312, c72.mid, 5))
  b.push(mech7BHatch(560, 300, 620, 312, c72.mid, 5))
  b.push(mech7BCirc(400, 220, 80, 'none', c72.mid, 3))
  b.push(mech7BLine(400, 220, 400, 300, c72.sep, 1.4, '5 4'))
  b.push(mech7BDim(400, 220, 400, 300, 'R = 0.4 m', c72.sep, 10.5))
  b.push(mech7BLine(400, 220, 480, 220, c72.sep, 1.4, '4 4'))
  b.push(mech7BLine(400, 300, 480, 220, c72.orange, 1.8, '5 4'))
  b.push(mech7BTxt(428, 286, 'chord = 0.4\u221a2 = 0.565685 m', 10.5, c72.orange, 'start'))
  b.push(mech7BDot(400, 220, c72.ink, 4.5))
  b.push(mech7BTxt(388, 214, 'O', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BArrow(400, 220, 436, 220, c72.amber, 2.6))
  b.push(mech7BTxt(418, 240, 'v\u1d04 = 6', 11, c72.amber, 'middle', '700'))
  b.push(mech7BDot(400, 140, c72.teal, 4.5))
  b.push(mech7BArrow(400, 140, 472, 140, c72.amber, 2.8))
  b.push(mech7BTxt(478, 136, 'v_top = 2v\u1d04 = 12', 11, c72.amber, 'start', '700'))
  b.push(mech7BDot(480, 220, c72.teal, 4.5))
  b.push(mech7BArrow(480, 220, 516, 256, c72.amber, 2.6))
  b.push(mech7BTxt(522, 252, '\u03b2 = 90\u00b0 from the contact:', 10.5, c72.teal, 'start', '700'))
  b.push(mech7BTxt(522, 268, 'v = \u03c9\u00b7chord = 6\u221a2 = 8.485281', 10.5, c72.teal, 'start'))
  b.push(mech7BDot(400, 300, c72.red, 5))
  b.push(mech7BTxt(400, 330, 'the contact point: v = v\u1d04 \u2212 \u03c9R = 0 \u2014 the IC rides here', 11, c72.red, 'middle', '600'))
  b.push(mech7BPill(150, 120, '\u03c9 = v\u1d04/R = 15 rad s\u207b\u00b9 (cw)', c72.orange))
  b.push(mech7BTxt(400, 60, 'the rolling wheel R = 0.4 m at v\u1d04 = 6 m s\u207b\u00b9 \u2014 one \u03c9 rules the whole rim', 12.5, c72.ink, 'middle', '700'))
  return mech7BSvg(740, 370, 'A rolling wheel of radius 0.4 metres: center velocity 6, top velocity 12, contact point at zero, and the rim point at beta 90 degrees moving 8.485281 perpendicular to its chord', b.join(''))
}

/* F2 — the three motion species panel. No scale claims: schematic arrows.
 * (a) pure translation: identical arrows on two points of a link, ω = 0;
 * (b) fixed-axis rotation about a pin: v = ω·r, the far point's arrow longer
 *     (40 px vs 30 px at 0.5 px per unit radius: r 80 → 40, r 60 → 30);
 * (c) general plane motion: a tilted rod with one end's velocity arrow plus
 *     rotation arcs — the two effects superposed. */
const mech7BF2 = (): string => {
  const b: string[] = []
  b.push(mech7BBadge(56, 60, '1', c72.teal))
  b.push(mech7BTxt(74, 64, 'pure translation', 11.5, c72.ink, 'start', '700'))
  b.push(mech7BLine(70, 170, 210, 170, c72.mid, 3))
  b.push(mech7BDot(90, 170, c72.ink, 4.5))
  b.push(mech7BDot(190, 170, c72.ink, 4.5))
  b.push(mech7BArrow(90, 170, 134, 170, c72.amber, 2.4))
  b.push(mech7BArrow(190, 170, 234, 170, c72.amber, 2.4))
  b.push(mech7BTxt(140, 208, '\u03c9 = 0: every point shares the same v', 10.5, c72.ink, 'middle'))
  b.push(mech7BBadge(276, 60, '2', c72.teal))
  b.push(mech7BTxt(294, 64, 'rotation about a fixed axis', 11.5, c72.ink, 'start', '700'))
  b.push(mech7BLine(290, 170, 430, 170, c72.mid, 3))
  b.push(mech7BLine(350, 170, 350, 110, c72.mid, 3))
  b.push(mech7BPin(350, 170))
  b.push(mech7BTxt(344, 192, 'pivot', 10, c72.mid, 'end'))
  b.push(mech7BDot(430, 170, c72.ink, 4.5))
  b.push(mech7BDot(350, 110, c72.ink, 4.5))
  b.push(mech7BArrow(430, 170, 430, 130, c72.amber, 2.4))
  b.push(mech7BArrow(350, 110, 320, 110, c72.amber, 2.4))
  b.push(mech7BTxt(442, 152, 'v = \u03c9\u00b7r', 10.5, c72.amber, 'start', '700'))
  b.push(mech7BTxt(390, 208, 'the speed grows with the radius', 10.5, c72.ink, 'middle'))
  b.push(mech7BBadge(496, 60, '3', c72.teal))
  b.push(mech7BTxt(514, 64, 'general plane motion', 11.5, c72.ink, 'start', '700'))
  b.push(mech7BLine(560, 190, 690, 130, c72.mid, 3))
  b.push(mech7BDot(560, 190, c72.ink, 4.5))
  b.push(mech7BDot(690, 130, c72.ink, 4.5))
  b.push(mech7BArrow(560, 190, 604, 174, c72.amber, 2.4))
  b.push(mech7BArc(625, 160, 14, 0.4, 2.4, c72.orange, 1.5, '3 3'))
  b.push(mech7BArc(625, 160, 24, 2.9, 4.6, c72.orange, 1.5, '3 3'))
  b.push(mech7BTxt(628, 218, 'v(P) = v_A + \u03c9 \u00d7 r \u2014 carry + spin', 10.5, c72.ink, 'middle'))
  b.push(mech7BTxt(370, 280, 'one rigid body, three motion species \u2014 the third is the first two superposed', 11.5, c72.ink, 'middle', '600'))
  return mech7BSvg(740, 300, 'Three panels: pure translation with identical point velocities, fixed-axis rotation where speed grows with radius, and general plane motion superposing both effects', b.join(''))
}

/* F3 — the crank-slider construction (W2). Scale 500 px per m: O = (150, 280),
 * A = O + 60·(cos60°, −sin60°) = (180, 228), B = (150 + 0.404674·500, 280) =
 * (352, 280). Velocity scale 30 px per m s⁻¹: v_A = 2.4 → 72 px at SVG
 * direction (−0.8660254, −0.5) (the math components (−2.078461, +1.2) flip y);
 * v_B = 2.440275 → 73.2 px pointing left along the axis. */
const mech7BF3 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(90, 280, 680, 280, c72.ink, 1.8))
  b.push(mech7BHatch(100, 280, 160, 292, c72.mid, 5))
  b.push(mech7BHatch(460, 280, 520, 292, c72.mid, 5))
  b.push(mech7BLine(150, 280, 180, 228, c72.teal, 3.2))
  b.push(mech7BLine(180, 228, 352, 280, c72.mid, 3.2))
  b.push(mech7BRect(338, 265, 28, 30, c72.panel, c72.ink, 1.8, 3))
  b.push(mech7BPin(150, 280))
  b.push(mech7BDot(180, 228, c72.ink, 4.5))
  b.push(mech7BArc(150, 280, 46, 0, 1.0472, c72.orange, 1.6, '4 4'))
  b.push(mech7BTxt(206, 268, '60\u00b0', 10.5, c72.orange, 'start', '700'))
  b.push(mech7BArc(150, 280, 26, 0.7, 2.9, c72.amber, 1.5, '3 3'))
  b.push(mech7BPill(96, 344, '\u03c9 = 20 rad s\u207b\u00b9 (ccw)', c72.orange))
  b.push(mech7BTxt(140, 298, 'O', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BTxt(170, 216, 'A', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BTxt(364, 302, 'B', 11.5, c72.ink, 'start', '700'))
  b.push(mech7BTxt(200, 246, 'r = 0.12 m', 10.5, c72.teal, 'start'))
  b.push(mech7BTxt(252, 238, 'l = 0.36 m', 10.5, c72.mid, 'start'))
  b.push(mech7BArrow(180, 228, 118, 192, c72.amber, 2.8))
  b.push(mech7BTxt(96, 184, 'v_A = 2.4', 11, c72.amber, 'start', '700'))
  b.push(mech7BArrow(352, 280, 279, 280, c72.amber, 2.8))
  b.push(mech7BTxt(316, 322, 'v_B = 2.440275', 11, c72.amber, 'middle', '700'))
  b.push(mech7BTxt(370, 60, 'the crank-slider at \u03b8 = 60\u00b0: the construction reads the piston at 2.440275 m s\u207b\u00b9', 12.5, c72.ink, 'middle', '700'))
  b.push(mech7BTxt(560, 246, 'v_A \u22a5 crank at A;', 10.5, c72.ink, 'middle'))
  b.push(mech7BTxt(560, 262, 'v_B along the slide', 10.5, c72.ink, 'middle'))
  return mech7BSvg(740, 380, 'The crank and slider at sixty degrees: the crank pin moves 2.4 perpendicular to the crank, the piston moves 2.440275 along the slide, rod length 0.36, crank radius 0.12', b.join(''))
}

/* F4 — the IC construction on the same crank-slider (W3). Scale 300 px per m:
 * O = (140, 380), A = O + 36·(cos60°, −sin60°) = (158, 349), B = (140 +
 * 0.404674·300, 380) = (261, 380), IC = (261, 380 − 0.700916·300) = (261, 170).
 * Radii: dist(IC,A) = 0.689348 → 206.8 px; dist(IC,B) = 0.700916 → 210.3 px.
 * Velocity scale 25 px per m s⁻¹: v_A 60 px at SVG (−0.8660254, −0.5) →
 * (−52, −30); v_B 61 px left along the axis. */
const mech7BF4 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(90, 380, 660, 380, c72.ink, 1.8))
  b.push(mech7BHatch(100, 380, 160, 392, c72.mid, 5))
  b.push(mech7BHatch(420, 380, 480, 392, c72.mid, 5))
  b.push(mech7BLine(140, 380, 158, 349, c72.teal, 3.2))
  b.push(mech7BLine(158, 349, 261, 380, c72.mid, 3.2))
  b.push(mech7BRect(247, 366, 28, 28, c72.panel, c72.ink, 1.8, 3))
  b.push(mech7BPin(140, 380))
  b.push(mech7BLine(261, 380, 261, 170, c72.mid, 1.6, '6 5'))
  b.push(mech7BLine(140, 380, 261, 170, c72.teal, 1.6, '6 5'))
  b.push(mech7BLine(261, 170, 158, 349, c72.orange, 1.8, '5 4'))
  b.push(mech7BDot(261, 170, c72.orange, 5))
  b.push(mech7BTxt(274, 166, 'IC (0.404674, 0.700916) m', 10.5, c72.orange, 'start', '700'))
  b.push(mech7BTxt(146, 262, 'dist(IC, A) = 0.689348 m', 10.5, c72.orange, 'end'))
  b.push(mech7BTxt(272, 284, 'dist(IC, B) = 0.700916 m', 10.5, c72.orange, 'start'))
  b.push(mech7BDot(158, 349, c72.ink, 4.5))
  b.push(mech7BTxt(150, 342, 'A', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BArrow(158, 349, 106, 319, c72.amber, 2.6))
  b.push(mech7BTxt(86, 312, 'v_A = 2.4', 10.5, c72.amber, 'start', '700'))
  b.push(mech7BArrow(261, 380, 200, 380, c72.amber, 2.6))
  b.push(mech7BTxt(226, 402, 'v_B', 10.5, c72.amber, 'middle', '700'))
  b.push(mech7BTxt(128, 398, 'O', 11.5, c72.ink, 'end', '700'))
  b.push(mech7BLine(251, 380, 251, 370, c72.sep, 1.2))
  b.push(mech7BLine(251, 370, 261, 370, c72.sep, 1.2))
  b.push(mech7BPill(310, 208, '\u03c9_AB = v_A / dist(IC, A) = 2.4 / 0.689348 = 3.481553 rad s\u207b\u00b9', c72.orange))
  b.push(mech7BTxt(370, 438, 'the IC route: the \u22a5s through A and B meet at (0.404674, 0.700916) \u2014 v_B = \u03c9\u00b70.700916 = 2.440275 m s\u207b\u00b9', 11, c72.ink, 'middle', '600'))
  return mech7BSvg(740, 460, 'The instantaneous center construction: the perpendicular lines through A and B meet at the IC, the two radii 0.689348 and 0.700916 metres yield omega 3.481553 and piston speed 2.440275', b.join(''))
}

/* F5 — the superposition anatomy of the rolling wheel (W1 again). Same wheel
 * as F1 (center (370, 230), R 80 px, ground y = 310). Ghost arrows at 6 px
 * per m s⁻¹: translation ghost v_O = 6 → 36 px (dashed sep), rotation ghost
 * ωR = 6 → 36 px (dashed sep), resultants amber: top 72 px, center 36 px,
 * contact 0, front rim point the parallelogram (36, 0) + (0, 36) = 50.9 px. */
const mech7BF5 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(120, 310, 690, 310, c72.ink, 1.8))
  b.push(mech7BHatch(140, 310, 200, 322, c72.mid, 5))
  b.push(mech7BHatch(540, 310, 600, 322, c72.mid, 5))
  b.push(mech7BCirc(370, 230, 80, 'none', c72.mid, 3))
  b.push(mech7BLine(370, 230, 370, 150, c72.sep, 1.3, '4 4'))
  b.push(mech7BLine(370, 230, 450, 230, c72.sep, 1.3, '4 4'))
  b.push(mech7BArrow(370, 144, 406, 144, c72.sep, 1.8))
  b.push(mech7BArrow(370, 156, 406, 156, c72.sep, 1.8))
  b.push(mech7BTxt(362, 141, 'v_O = 6', 9.5, c72.sep, 'end'))
  b.push(mech7BTxt(362, 162, '\u03c9R = 6', 9.5, c72.sep, 'end'))
  b.push(mech7BArrow(370, 150, 442, 150, c72.amber, 2.8))
  b.push(mech7BTxt(448, 146, 'v_top = 6 + 6 = 12 = 2v\u1d04', 11, c72.amber, 'start', '700'))
  b.push(mech7BArrow(370, 230, 406, 230, c72.amber, 2.6))
  b.push(mech7BTxt(414, 224, 'v\u1d04 = 6', 10.5, c72.amber, 'start', '700'))
  b.push(mech7BArrow(370, 316, 406, 316, c72.sep, 1.8))
  b.push(mech7BArrow(370, 324, 334, 324, c72.sep, 1.8))
  b.push(mech7BDot(370, 310, c72.red, 5))
  b.push(mech7BTxt(382, 348, 'the ghosts cancel: v = 0', 10.5, c72.red, 'start', '600'))
  b.push(mech7BArrow(450, 230, 486, 230, c72.sep, 1.8))
  b.push(mech7BArrow(450, 230, 450, 266, c72.sep, 1.8))
  b.push(mech7BArrow(450, 230, 486, 266, c72.amber, 2.6))
  b.push(mech7BTxt(492, 292, 'the front point: (6, 0) + (0, \u22126) \u2192 6\u221a2 = 8.485281', 10.5, c72.teal, 'start'))
  b.push(mech7BPill(150, 110, 'v(P) = v_O + \u03c9 \u00d7 r_OP', c72.orange))
  b.push(mech7BTxt(370, 60, 'the superposition anatomy \u2014 translation carries, rotation spins, the sum is the truth', 12.5, c72.ink, 'middle', '700'))
  return mech7BSvg(740, 380, 'The rolling wheel decomposed: dashed ghost arrows for translation and rotation add at the top to 12, cancel at the contact to zero, and compose a diagonal 8.485281 at the front point', b.join(''))
}

/* F6 — the sliding ladder (W4). Scale 60 px per m: wall x = 100, floor y = 400,
 * A = (280, 400), B = (100, 160), IC = (x_A, y_B) = (280, 160). Velocity scale
 * 24 px per m s⁻¹: v_A = 2 → 48 px right; v_B = 1.5 → 36 px down. Radii:
 * dist(IC,A) = y_B = 4 m → 240 px; dist(IC,B) = x_A = 3 m → 180 px. */
const mech7BF6 = (): string => {
  const b: string[] = []
  b.push(mech7BLine(80, 400, 700, 400, c72.ink, 1.8))
  b.push(mech7BHatch(300, 400, 380, 412, c72.mid, 6))
  b.push(mech7BHatch(120, 400, 190, 412, c72.mid, 6))
  for (let i = 0; i < 6; i++) b.push(mech7BLine(100, 180 + i * 36, 88, 192 + i * 36, c72.mid, 1.4))
  b.push(mech7BLine(100, 120, 100, 400, c72.ink, 1.8))
  b.push(mech7BLine(280, 400, 100, 160, c72.teal, 3.5))
  b.push(mech7BDot(280, 400, c72.ink, 5))
  b.push(mech7BDot(100, 160, c72.ink, 5))
  b.push(mech7BTxt(292, 420, 'A', 12, c72.ink, 'start', '700'))
  b.push(mech7BTxt(88, 148, 'B', 12, c72.ink, 'end', '700'))
  b.push(mech7BArrow(280, 400, 328, 400, c72.amber, 2.8))
  b.push(mech7BTxt(334, 404, 'v_A = 2 m s\u207b\u00b9', 11, c72.amber, 'start', '700'))
  b.push(mech7BArrow(100, 160, 100, 196, c72.amber, 2.8))
  b.push(mech7BTxt(108, 216, 'v_B = 1.5 m s\u207b\u00b9 (down)', 11, c72.amber, 'start', '700'))
  b.push(mech7BLine(280, 160, 280, 400, c72.orange, 1.8, '5 4'))
  b.push(mech7BLine(280, 160, 100, 160, c72.orange, 1.8, '5 4'))
  b.push(mech7BDot(280, 160, c72.orange, 5))
  b.push(mech7BTxt(292, 156, 'IC (3, 4) m', 11, c72.orange, 'start', '700'))
  b.push(mech7BTxt(290, 300, 'dist(IC, A) = y_B = 4 m', 10.5, c72.orange, 'start'))
  b.push(mech7BTxt(190, 174, 'dist(IC, B) = x_A = 3 m', 10.5, c72.orange, 'middle'))
  b.push(mech7BPill(310, 120, '\u03c9 = 0.5 rad s\u207b\u00b9 \u2014 the radii ARE the 3-4 legs', c72.orange))
  b.push(mech7BArc(280, 400, 44, 2.2143, 3.1416, c72.orange, 1.6, '4 4'))
  b.push(mech7BTxt(216, 380, '\u03b8 = 53.130102\u00b0', 10.5, c72.orange, 'end', '700'))
  b.push(mech7BTxt(186, 288, 'l = 5 m', 10.5, c72.teal, 'end', '700'))
  b.push(mech7BTxt(400, 70, 'the sliding ladder \u2014 x_A = 3 m, y_B = 4 m: the foot slides out at 2, the top falls at 1.5', 12.5, c72.ink, 'middle', '700'))
  return mech7BSvg(740, 440, 'A ladder of length 5 metres with its foot at 3 metres sliding out at 2 and top at 4 falling at 1.5: the instantaneous center sits at the point 3 across and 4 up, whose radii are the ladder legs', b.join(''))
}

const sec1Blocks702: Block[] = [
  { kind: 'heading', text: 'The three motion species' },
  { kind: 'para', text: 'Every plane motion of a rigid body belongs to one of three species, and naming the species is half the solution. In pure TRANSLATION the body keeps its orientation while every point traces congruent paths: the angular rate is ω = 0 and every point shares one identical velocity vector — a rack sliding in its guides, a cabin on a level lift. In rotation about a FIXED AXIS one point (the pivot) stands still while every other point sweeps a circle about it, its speed v = ω·r growing linearly with the radius: a flywheel on its shaft, a door on its hinges. GENERAL PLANE MOTION is the honest mixture — the body translates AND rotates simultaneously, as a rolling wheel does, as every linkage link does. The taxonomy is not decoration: each species hands you a ready-made construction, and the third species borrows both.' },
  { kind: 'para', text: 'The rolling wheel walks the species boundaries in one figure. A wheel of radius R = 0.4 m rolls without slipping at center speed v_c = 6 m s⁻¹; the rolling condition — the contact patch never slides — forces the spin rate to ω = v_c/R = 6/0.4 = 15 rad s⁻¹. Now read the velocity field the superposition v(P) = v_O + ω × r_OP produces: the CENTER carries the pure translation, 6 m s⁻¹; the TOP point gains the full rotation ωR = 6 m s⁻¹ aligned with the travel, so v_top = 6 + 6 = 12 m s⁻¹ — exactly twice the center; the CONTACT point gains ωR = 6 m s⁻¹ OPPOSED to the travel, so v = 6 − 6 = 0 — the wheel momentarily pivots about its contact patch. And the front rim point at β = 90° from the contact? Its chord from the contact measures 2R·sin(β/2) = 0.4·√2 = 0.565685 m, so its speed is ω·chord = 15 × 0.565685 = 8.485281 m s⁻¹ — the √2 landing of a 45° seat, aimed perpendicular to that chord.' },
  { kind: 'figure', caption: 'The rolling wheel velocity field — the center at v_c = 6, the top at 2v_c = 12, the contact at exactly zero (the IC rides there), and the β = 90° rim point at ω·(0.4√2) = 8.485281 m s⁻¹ perpendicular to its chord', svg: mech7BF1() },
  { kind: 'para', text: 'Why is the superposition lawful at all? Because rigid-body kinematics is LINEAR in position: for any two points A and B of one body, v_B − v_A is exactly the cross product ω × r_AB — the velocity differences between points form a rigid rotation field, independent of whatever the reference point is doing. So the body\u2019s motion always splits uniquely into a translation (choose any reference point, the center is the honest choice) plus a spin about it. Change the reference point and the two pieces reshuffle, but the FIELD — every point\u2019s actual velocity — is invariant. That invariance is the license for every construction in this lesson: the pieces are bookkeeping, the field is physics.' },
  { kind: 'figure', caption: 'The three motion species — pure translation with ω = 0 and identical point velocities, fixed-axis rotation with v = ω·r growing along the radius, and general plane motion superposing a carrying velocity with a spin', svg: mech7BF2() },
  { kind: 'para', text: 'A unit audit before the machinery, because the cross product invites dimensional slips. ω × r_OP carries (rad s⁻¹) × m: the radian is dimensionless by construction (arc over radius), so the product lands in m s⁻¹ honestly. The rolling condition v_c = ω·R closes the same way — 6 m s⁻¹ = 15 rad s⁻¹ × 0.4 m — and the top-point doubling 2v_c = 12 m s⁻¹ needs no new unit at all. Every speed this lesson computes is a length times an angular rate or a sum of such; if a result ever arrives in strange units, the error is in the construction, not in the arithmetic.' },
  { kind: 'callout', tone: 'definition', title: 'The rigid-body velocity field, stated once', text: 'For a rigid body moving in the plane, there is an angular rate ω (one number, sign included, for the WHOLE body) such that for any two points A and B: v_B = v_A + ω × r_AB, where r_AB is the position of B relative to A, rotating with the body. The velocity difference field is a pure rotation about A regardless of A\u2019s own motion — this one sentence generates the relative-velocity construction (sec. 2), the instantaneous center (sec. 3), and the rolling-wheel reads (sec. 4) alike.' },
]

const sec2Blocks702: Block[] = [
  { kind: 'heading', text: 'The relative-velocity construction' },
  { kind: 'para', text: 'The working equation of general plane motion is the definition above rearranged for reading: v_B = v_A + ω × r_BA. Its grammar deserves a slow parse. The first term is a CARRY — the velocity of whichever point you chose as reference, usually a point whose velocity the constraints hand you for free. The second term is a SPIN — ω × r_BA, a vector perpendicular to the line AB (cross products of planar vectors always come out along the normal, which in the plane means ALONG the line\u2019s perpendicular) with magnitude ω·|r_BA|. So the construction has exactly one unknown geometric act: erect the perpendicular to AB at the tip of v_A and let it carry the spin piece. Everything else is bookkeeping.' },
  { kind: 'para', text: 'Work the crank-slider, the machinery register\u2019s canonical witness. Crank OA turns at ω = 20 rad s⁻¹ counterclockwise with radius r = 0.12 m; rod AB of length l = 0.36 m joins the crank pin A to the piston B, which is forced by its guides to slide along the x-axis; the instant drawn has the crank at θ = 60°. The crank pin\u2019s velocity comes free from the fixed-axis species: v_A = ω·r = 20 × 0.12 = 2.4 m s⁻¹, perpendicular to the crank — its components read v_Ax = −v_A·sin θ = −2.4 × sin60° = −2.078461 and v_Ay = v_A·cos θ = 2.4 × 0.5 = +1.2 m s⁻¹ (the pin is swinging up-and-left at this instant). The piston\u2019s velocity is the unknown: horizontal by constraint, size unknown, sign unknown.' },
  { kind: 'example', title: 'The piston speed by the construction, in five moves', steps: [
    'State: ω = 20 rad s⁻¹ ccw, r = 0.12 m, l = 0.36 m, θ = 60°; A = (0.06, 0.103923) m from the geometry.',
    'Carry: v_A = ω·r = 2.4 m s⁻¹ ⊥ crank → components (−2.078461, +1.2) m s⁻¹.',
    'Locate B: B_x = r·cos θ + √(l² − r²·sin²θ) = 0.06 + √(0.1296 − 0.0108) = 0.06 + √0.1188 = 0.404674 m, so r_BA = (0.344674, −0.103923) m.',
    'Spin: v_B − v_A must be ⊥ AB with size ω_AB·l — two unknowns (v_B, ω_AB), two equations (x and y).',
    'Close: the y-equation kills ω_AB against the known v_Ay, the x-equation hands over v_B = −2.440275 m s⁻¹ and ω_AB = 3.481553 rad s⁻¹, clockwise.',
    'Check: the relative piece v_B/A = v_B − v_A = (−0.361814, −1.2) m s⁻¹ has size 1.253359 = ω_AB·l = 3.481553 × 0.36 ✓.',
  ], answer: 'v_B = −2.440275 m s⁻¹ (toward the crank at this instant); ω_AB = 3.481553 rad s⁻¹ clockwise' },
  { kind: 'figure', caption: 'The crank-slider at θ = 60° — the crank pin A riding at v_A = 2.4 m s⁻¹ perpendicular to the crank, the piston B forced to 2.440275 m s⁻¹ along the slide, the rod the spin carrier between them', svg: mech7BF3() },
  { kind: 'para', text: 'The construction\u2019s answer deserves an independent audit, and calculus provides one. The piston position as a function of the crank angle is B_x(θ) = r·cos θ + √(l² − r²·sin²θ) — the first term is the pin\u2019s reach, the second the rod\u2019s horizontal span. Differentiate: dB_x/dθ = −r·sin θ − r²·sin θ·cos θ/√(l² − r²·sin²θ), which at θ = 60° prices to −0.122014 m per radian; chain-rule once more and v_B = ω·dB_x/dθ = 20 × (−0.122014) = −2.440275 m s⁻¹. The construction and the calculus agree to the pinned sixth decimal — and the third route, the instantaneous center of the next section, will land on the same number again. Three independent engines, one answer: this is what a trustworthy kinematic fact looks like.' },
  { kind: 'para', text: 'Read the SIGN honestly, because the exam farms it. The piston moves at −2.440275 m s⁻¹ — TOWARD the crank at this instant — even though the crank pin is swinging upward-and-leftward. The rod is the translator of that intent: its angular rate ω_AB = 3.481553 rad s⁻¹ clockwise is what converts the pin\u2019s mostly-upward carry into the piston\u2019s pure leftward slide. Nothing here is paradoxical; it is the constraint doing its work. The general lesson: in constraint chains, the direction of one link\u2019s motion often inverts the intuition of the input — compute, never guess.' },
  { kind: 'callout', tone: 'warn', title: 'The classic error: a free-spinning relative velocity', text: 'The relative piece v_B/A = v_B − v_A is NOT a free vector you may point anywhere. It must be perpendicular to AB (the spin constraint) with magnitude exactly ω_AB·l (the rigidity constraint). Sketches that draw v_B/A parallel to the rod, or sized by guesswork, have already broken rigidity — no later arithmetic can rescue them. The discipline: after closing the construction, ALWAYS verify |v_B − v_A| = ω_AB·l and the perpendicularity; on the witness above that check reads 1.253359 = 3.481553 × 0.36, and it costs thirty seconds.' },
]

const sec3Blocks702: Block[] = [
  { kind: 'heading', text: 'The instantaneous center of zero velocity' },
  { kind: 'para', text: 'The superposition field of section 1 has a magnificent property: at every instant of general plane motion (with ω ≠ 0) there exists exactly one point of the extended body whose velocity is momentarily ZERO — the instantaneous center, IC. It is the point where the pure rotation about it reproduces the whole field: v(P) = ω × r_IP for every point P. Finding it needs no algebra, only the perpendiculars the construction already taught: at any point A whose velocity DIRECTION is known, the IC lies somewhere on the line through A perpendicular to v_A (because v_A = ω × r_IA demands r_IA ⊥ v_A). Two such perpendiculars from two points of known velocity direction meet at the IC — or fail to meet, which itself is the diagnosis of pure translation, the ω = 0 case where the IC retreats to infinity.' },
  { kind: 'para', text: 'Run it on the crank-slider. The piston\u2019s velocity is horizontal, so the perpendicular through B is the VERTICAL line x = B_x. The crank pin\u2019s velocity is perpendicular to the crank, so the perpendicular through A is the crank line OA itself, extended. The two meet at IC = (0.404674, 0.700916) m — on the vertical through B (both coordinates share B_x = 0.404674 ✓) and on the crank line\u2019s 60° slope (0.700916/0.404674 = tan60° ✓). The radii price the field: dist(IC, A) = 0.689348 m and dist(IC, B) = 0.700916 m (pure vertical, as drawn). Then ω = v_A/dist(IC, A) = 2.4/0.689348 = 3.481553 rad s⁻¹ — the SAME angular rate the relative construction returned, now from pure geometry — and the piston speed falls out at v_B = ω·dist(IC, B) = 3.481553 × 0.700916 = 2.440275 m s⁻¹, the triple consistency closed.' },
  { kind: 'figure', caption: 'The instantaneous center construction — the vertical through B and the extended crank line meet at the IC (0.404674, 0.700916) m; the two radii 0.689348 and 0.700916 m convert v_A = 2.4 into ω_AB = 3.481553 rad s⁻¹ and v_B back out at 2.440275 m s⁻¹', svg: mech7BF4() },
  { kind: 'para', text: 'When does the IC route beat the component algebra? Whenever the two perpendiculars are visible on the drawing — a piston on a slide, a rolling contact, a yoke slot — the IC converts the problem into one proportion: ω from any known point, then every other point by radius. The rolling wheel is the extreme case: the contact point IS the IC (v = 0 there), so the whole rim reads by radius alone, no equations at all. But the route has two honest failure modes. In pure translation the perpendiculars are parallel forever — the IC is at infinity, and the honest tool is the species table, not a desperate drawing. And when a point\u2019s velocity direction is unknown (both components free), its perpendicular cannot be drawn — the construction needs two direction-known points, or it must fall back to the algebra of section 2.' },
  { kind: 'para', text: 'One word of discipline about the name. The instantaneous center is INSTANTANEOUS: it is at rest for this instant only, and it WALKS along as the motion proceeds — for the rolling wheel it hops around the rim, for the crank-slider it sweeps a closed curve through the plane. The body never actually pivots about a material point pinned in space; the IC is a bookkeeping point of the velocity FIELD, not a physical hinge. Its gift is that ω is body-wide — one number for the whole rigid body at this instant — while the radii convert that one number into every point\u2019s speed. Carry the image of a spinning turntable whose center keeps sliding: the spin rate is one number, the center\u2019s address is a new question every instant.' },
  { kind: 'callout', tone: 'insight', title: 'ω is the democracy, v the local tax', text: 'On ONE rigid body at ONE instant, ω is the same for every point — a single democratic number — while v varies point by point with each radius: the local tax. This asymmetry is why the IC route is so cheap: find ω once (any point will do as the donor), then multiply by radii forever. It is also why \u2018the velocity of the body\u2019 is a category error — bodies have angular rates, points have velocities. Exam language follows: \u2018the angular velocity of the rod\u2019 is well-posed; \u2018the velocity of the rod\u2019 is not, until a point is named.' },
]

const openingBlocks702: Block[] = [
  { kind: 'heading', text: 'General Plane Motion: the Velocity Construction' },
  { kind: 'para', text: 'The previous lesson moved a PARTICLE — a point that carries no orientation, whose whole kinematic story fits in one position vector. This lesson hands the same treatment to a RIGID BODY: a shape whose points are mutually locked, so that one angular rate ω now governs an entire field of point velocities at once. The moment a link, a wheel, a ladder or a connecting rod moves in the plane, two questions immediately present themselves: how fast is any chosen point of the body moving, and where — if anywhere — is the body momentarily at rest? The answer to the second question, the instantaneous center, quietly answers the first for every point at once, and the construction that delivers both is this lesson\u2019s whole content.' },
  { kind: 'para', text: 'The engineering payoff is everywhere in the machinery register. The piston\u2019s speed inside a running engine is not a choice — it is FORCED by the crank\u2019s geometry, and a designer who cannot compute it cannot size the gas loads. A rolling wheel\u2019s rim speed decides tyre wear, flange clearance and rail noise. A sliding ladder\u2019s top end accelerates even when its foot moves uniformly — the classic warning that kinematic constraints amplify motion. Every one of these reads in three lines once the construction is in hand: pick a point with a known velocity, add the rotation the body imposes, and close the unknown at the constraint.' },
  { kind: 'callout', tone: 'exam', title: 'What this lesson is not', text: 'This lesson is the VELOCITY layer only — the construction of point velocities on a moving rigid body. The ACCELERATION layer (the Coriolis-priced relative construction, a_t and a_n for rotating points) belongs to ch.8\u2019s kinetics opening, where the forces that demand those accelerations arrive to pay for them. And the physics shelf\u2019s mechanics book owns the particle-level relative-motion register; we cross-reference it honestly and build the body-level machinery it does not need — the tools the theory-of-machines shelf will lean on for links, gears and cams.' },
]

const sec4Blocks702: Block[] = [
  { kind: 'heading', text: 'Rolling without slipping: the superposition read' },
  { kind: 'para', text: 'Rolling contact deserves its own section because the machinery world is full of it — road wheels, rail wheels, drums, balls in bearings — and because the rolling condition is the single most profitable constraint in the velocity register: v_contact = 0. Write the wheel\u2019s center speed as v_c and radius as R; the contact statement v_c − ω·R = 0 locks the spin to the travel, ω = v_c/R, and instantly upgrades the problem from general plane motion to pure rotation about the contact point — the contact IS the instantaneous center, for free. Every other point of the wheel then reads by radius from the contact: the center at distance R carries ω·R = v_c, the top at distance 2R carries ω·2R = 2v_c, and the β = 90° rim point at chord distance 2R·sin(β/2) carries ω·2R·sin(β/2) = 2v_c·sin(β/2).' },
  { kind: 'para', text: 'Price the witness world once more, now through the superposition lens. The R = 0.4 m wheel at v_c = 6 m s⁻¹ spins at ω = 15 rad s⁻¹; the decomposition v(P) = v_O + ω × r_OP stacks a uniform 6 m s⁻¹ carrying field on a 15 rad s⁻¹ spin field. At the top the two align: v_top = v_O + ωR = 6 + 6 = 12 m s⁻¹. At the contact they oppose: 6 − 6 = 0. At the front point the two are perpendicular — (6, 0) from the carry plus (0, −6) from the spin in a down-facing sense — and the resultant closes as the 45° diagonal of magnitude √(6² + 6²) = 6√2 = 8.485281 m s⁻¹, the same number the chord method returns. The ghost-arrow figure below shows the stacking explicitly; learn to SEE the two fields overlaid and every rolling problem becomes a picture, not a computation.' },
  { kind: 'figure', caption: 'The superposition anatomy — dashed ghosts for the carrying field (v_O = 6 everywhere) and the spin field (ωR = 6 at the rim, reversed below the center) add to 12 at the top, cancel to 0 at the contact, and compose 6√2 = 8.485281 at the front point', svg: mech7BF5() },
  { kind: 'para', text: 'The chord formula deserves its own badge because it prices ANY rim point without naming a frame: v_rim(β) = 2ωR·sin(β/2), where β is measured along the rim from the contact point. Check its boundary values against everything the section has built: at β = 0 it reads 0 (the contact); at β = 180° it reads 2ωR (the top, the maximum); at β = 90° it reads 2ωR·sin45° = ωR√2 — on the witness wheel 15 × 0.4·√2 = 8.485281 m s⁻¹ as before. And it hides a lovely identity: v_rim(β) = v_c exactly when sin(β/2) = 1/2, that is β = 60° — the points 60° from the contact move at the center\u2019s own speed, a free sanity anchor for any drawn field.' },
  { kind: 'para', text: 'The design read is the exam\u2019s favorite closing move. Since v_top = 2v_c, the wheel\u2019s highest speed — and with it the centrifugal stress in the rim, the flange-clearance demand on rails, the aerodynamic and acoustic signature — is owned by the center speed alone. A rail wheel of R = 0.35 m whose top point must stay under 14 m s⁻¹ therefore caps the train at v_c = 7 m s⁻¹, spinning at ω = 7/0.35 = 20 rad s⁻¹; double the radius at the same cap and the spin rate halves (the rim stress falls with ω²R² scaling), which is one quiet reason large wheels ride smoother than small ones. One constraint, one formula, and a whole sizing conversation.' },
  { kind: 'callout', tone: 'exam', title: 'The three rolling numbers to recite', text: 'Rolling without slipping at center speed v_c on radius R: the spin is ω = v_c/R; the contact is the instantaneous center (v = 0); the top moves at 2v_c and every rim point at 2v_c·sin(β/2) with β from the contact. Three sentences that convert any rolling-wheel question — field reading, IC location, rim-point speed — into a proportion. The L5 exercise drills the chord method end to end; the L2 exercise hides the β = 60° identity for you to catch.' },
]

const sec5Blocks702: Block[] = [
  { kind: 'heading', text: 'Linked bodies: the sliding ladder' },
  { kind: 'para', text: 'When two ends of one body are separately constrained — a ladder\u2019s foot on the floor, its top on the wall — the constraint equation itself becomes the velocity engine. The ladder of length l = 5 m has its foot A at x_A = 3 m and top B at y_B = 4 m (a 3-4-5 seat: sin θ = y_B/l = 0.8, cos θ = x_A/l = 0.6, θ = 53.130102°). The wall-floor frame enforces x_A² + y_B² = l² for every instant; DIFFERENTIATE it and the velocities fall out: 2x_A·ẋ_A + 2y_B·ẏ_B = 0, that is x_A·v_A + y_B·v_B = 0. Drive the foot outward at v_A = 2 m s⁻¹ and the top MUST slide down at v_B = −x_A·v_A/y_B = −3 × 2/4 = −1.5 m s⁻¹. No rod construction was needed — the constraint did all the work — and the sign is honest: outward foot, descending top.' },
  { kind: 'para', text: 'Now audit that read with the IC, because one engine is never enough. The foot\u2019s velocity is horizontal, so its perpendicular is the vertical line through A; the top\u2019s velocity is vertical, so its perpendicular is the horizontal line through B. They meet at IC = (x_A, y_B) = (3, 4) m — and the geometry here is almost a joke: the two IC radii ARE the ladder\u2019s own legs, dist(IC, A) = y_B = 4 m horizontally across and dist(IC, B) = x_A = 3 m vertically down. One body-wide ω then prices both ends: ω = v_A/dist(IC, A) = 2/4 = 0.5 rad s⁻¹, and v_B = ω·dist(IC, B) = 0.5 × 3 = 1.5 m s⁻¹ downward — the differentiated constraint and the IC agree to the figure. The angular rate also has its calculus face: θ̇ = −v_A/(l·sin θ) = −2/(5 × 0.8) = −0.5 rad s⁻¹, the negative sign reading θ is closing — the ladder falls flat.' },
  { kind: 'figure', caption: 'The sliding ladder — foot A at x_A = 3 sliding out at v_A = 2, top B at y_B = 4 falling at v_B = 1.5; the IC at (3, 4) m whose radii are the ladder\u2019s own 3-4 legs, ω = 0.5 rad s⁻¹ body-wide, θ = 53.130102°', svg: mech7BF6() },
  { kind: 'para', text: 'The two engines earned their keep by agreeing, but notice WHAT each is good at. The differentiated constraint needed only the frame equation — no drawing, no perpendiculars — and it generalizes instantly to uglier constraints (a ladder foot pinned to a sliding collar, a rising drawbridge). The IC needed only the two velocity directions and a ruler, and it returns the field\u2019s shape — WHERE the quiet point sits — which the algebra never volunteers. The exam strategy writes itself: run whichever engine the givens favor, then audit with the other. On the ladder both runs cost three lines; on uglier worlds one of them usually costs ten.' },
  { kind: 'para', text: 'A closing warning that makes the ladder famous: uniform foot speed does NOT mean uniform top speed. v_B = −x_A·v_A/y_B depends on the INSTANT\u2019s geometry — as the ladder falls toward the floor, y_B shrinks and the same 2 m s⁻¹ foot drives v_B toward ever larger values until the idealized model loses contact with reality (and the wall). The kinematic lesson stands even where the physical ladder fails: constraints REDISTRIBUTE motion, they do not preserve it. The same amplification, taken seriously, is the whole theory of quick-return mechanisms and toggle presses — the theory-of-machines shelf will price it with accelerations, for which this lesson\u2019s velocity field is the ground floor.' },
  { kind: 'callout', tone: 'insight', title: 'One world, two engines, one number', text: 'The ladder closes three ways — differentiated constraint, relative-velocity construction, IC — and all three land on ω = 0.5 rad s⁻¹, v_B = 1.5 m s⁻¹ down. That agreement is not luck: the three engines are algebraic rearrangements of the same rigidity statement, x_A\u00b2 + y_B\u00b2 = l\u00b2. When two of YOUR routes disagree, one of them has mishandled the geometry (a wrong perpendicular, a stale instant) — recompute from the constraint equation, which has no drawing to lie. The discipline is the accountant\u2019s: two independent ledgers per transaction, minimum.' },
]

const sec6Blocks702: Block[] = [
  { kind: 'heading', text: 'Choosing the route: an engineer\u2019s decision rule' },
  { kind: 'para', text: 'Three engines now sit in the toolbox — the relative-velocity construction, the instantaneous center, and the differentiated constraint — and the craft is choosing before computing. Choose the RELATIVE construction when the geometry gives you a point\u2019s full velocity and the constraint gives another point\u2019s direction: it is always lawful, needs no drawing tricks, and extends unchanged to three dimensions. Choose the IC when two velocity DIRECTIONS are visible (slides, rolling contact, yokes): it converts the problem to one proportion and prices the whole field by radii. Choose the CONSTRAINT DIFFERENTIATION when the frame equation is simpler than the mechanism (the ladder\u2019s x_A² + y_B² = l², any closed loop\u2019s holonomic law): it bypasses the construction entirely and its signs come out honest from the algebra.' },
  { kind: 'para', text: 'Two questions settle most choices. First: WHAT is known — full velocity vectors (favor the construction), bare directions (favor the IC), a clean position equation (favor differentiation)? Second: WHAT is asked — one point\u2019s speed (any engine), the whole field (IC wins), the mechanism\u2019s input-output ratio (differentiation wins), the body\u2019s ω alone (any donor point serves)? Under exam pressure the two questions rarely take half a minute, and the wrong route never FAILS — it merely triples the arithmetic while the right one finishes in three lines. The failure mode to actually fear is mixing routes mid-solution: finish one ledger, then audit with another, never blend them.' },
  { kind: 'para', text: 'Close the units and the signs one final time, because this lesson\u2019s machinery has more moving parts than the particle lesson did. Angular rates are rad s⁻¹ with a SIGN (the ccw-positive convention is this book\u2019s law); the cross product\u2019s perpendicularity is not optional — |v_B/A| = ω·|r_BA| with v_B/A exactly ⊥ r_BA, always, as the W2 check 1.253359 = 3.481553 × 0.36 demonstrated; rolling means v_contact = 0 exactly, not approximately, and every rolling formula inherits it. A construction whose pieces fail any of these audits is wrong regardless of how plausible its answer looks — the audits ARE the theory.' },
  { kind: 'para', text: 'And the doorstep. Everything here priced VELOCITIES — the first derivative layer. The next chapter\u2019s kinetics asks the second-derivative questions: what FORCES buy these velocity changes, what acceleration does the rod\u2019s ω_AB = 3.481553 rad s⁻¹ imply at its endpoints, why does the ladder\u2019s top — whose v_B grows as it falls — need a force audit before it is believed. The relative-velocity construction gains an acceleration twin (with a Coriolis term when frames rotate, the particle lesson\u2019s vocabulary returning), and the instantaneous center gains a sibling that is NOT simply zero-velocity\u2019s neighbor. The habits are already yours: pick the engine, respect the constraint, audit twice, and let no vector point anywhere rigidity forbids.' },
]

const termsBlocks702: Block[] = [
  { kind: 'terms', items: [
    { term: 'rigid body', def: 'a system of points whose mutual distances are locked; one angular rate ω therefore governs the whole velocity field' },
    { term: 'translation', def: 'the motion species with ω = 0 — every point of the body shares one identical velocity vector' },
    { term: 'rotation about a fixed axis', def: 'the species with one stationary pivot; every other point sweeps a circle at v = ω·r' },
    { term: 'general plane motion', def: 'translation and rotation superposed — the species of rolling wheels, links and rods' },
    { term: 'relative-velocity equation', def: 'v_B = v_A + ω × r_BA: the carry plus the spin, with the spin piece ⊥ AB of size ω·|r_BA|' },
    { term: 'instantaneous center (IC)', def: 'the point of the extended body momentarily at rest; found from two velocity directions by perpendiculars' },
    { term: 'rolling without slipping', def: 'the contact condition v_contact = 0, forcing ω = v_c/R and making the contact point the IC' },
    { term: 'angular velocity ω', def: 'the body-wide spin rate in rad s⁻¹, sign-carrying (ccw positive by this book\u2019s convention)' },
  ] },
]

const formulaBlocks702: Block[] = [
  { kind: 'formula', name: 'relative velocity', latex: 'v_B = v_A + \\omega \\times r_{B/A}', note: 'the construction this lesson runs' },
  { kind: 'formula', name: 'fixed-axis speed', latex: 'v = \\omega\\, r', note: 'every point of the spinning body, by radius' },
  { kind: 'formula', name: 'rolling condition', latex: 'v_c = \\omega R', note: 'the contact point is momentarily at rest' },
  { kind: 'formula', name: 'rim-point speed', latex: 'v_{\\text{rim}}(\\beta) = 2\\omega R\\,\\sin(\\beta/2)', note: 'the chord from the contact point; max 2v_c at the top' },
  { kind: 'formula', name: 'instantaneous center', latex: '\\omega = \\frac{v_A}{d(IC, A)}', note: 'any point donates; ω is body-wide' },
  { kind: 'formula', name: 'ladder constraint read', latex: 'x_A v_A + y_B v_B = 0', note: 'differentiate x_A\u00b2 + y_B\u00b2 = l\u00b2' },
]

const quizBlocks702: Block[] = [
  { kind: 'quiz', title: 'Check the ledger', items: [
    { q: 'A wheel rolls without slipping at center speed v_c = 6 m s\u207b\u00b9. The velocity of its contact point is \u2014',
      options: [
        'zero \u2014 v_c \u2212 \u03c9R = 6 \u2212 6 = 0, the rolling condition\u2019s whole content',
        '6 m s\u207b\u00b9, the same as the center \u2014 translation carries every point equally',
        '12 m s\u207b\u00b9, doubled like the top point',
        '6 m s\u207b\u00b9 but pointing backward, because the rim recedes',
        'it depends on the friction coefficient at the patch',
      ], answer: 0,
      explain: 'Rolling without slipping forces \u03c9 = v_c/R, so the spin term \u03c9R = 6 exactly cancels the carry v_c = 6 at the contact: v = 0, and the contact is the instantaneous center. Option 2 forgets the spin field; option 3 is the TOP point\u2019s read; option 4 mistakes the rim\u2019s far side for the contact; option 5 confuses the force question (friction) with the kinematic constraint (no slide = no relative velocity).' },
    { q: 'One quantity is the same for EVERY point of a rigid body in general plane motion at one instant. It is \u2014',
      options: [
        'the velocity \u2014 all points move together',
        'the distance to the instantaneous center',
        'the angular velocity \u03c9',
        'the speed v = \u03c9r',
        'none of these \u2014 nothing is shared',
      ], answer: 2,
      explain: '\u03c9 is body-wide: one signed number for the whole rigid body at this instant, which is why the IC route finds it once and reuses it by radius. Option 1 is pure translation\u2019s signature, false in general plane motion; options 2 and 4 vary point by point (that variation IS the field); option 5 overcorrects \u2014 the sharing exists, it just belongs to \u03c9, not to v.' },
    { q: 'The ladder (l = 5 m) stands at x_A = 3 m, y_B = 4 m and its foot slides OUT at v_A = 2 m s\u207b\u00b9. The top\u2019s velocity reads \u2014',
      options: [
        '2 m s\u207b\u00b9 upward \u2014 the top follows the foot',
        '3 m s\u207b\u00b9 downward \u2014 v_A \u00d7 (x_A/y_B) \u00d7 (4/3) misread',
        '2.5 m s\u207b\u00b9 downward \u2014 the average of the ends\u2019 speeds',
        '0 \u2014 the wall holds the top fast',
        '1.5 m s\u207b\u00b9 downward \u2014 x_A\u00b7v_A/y_B = 3\u00d72/4',
      ], answer: 4,
      explain: 'The differentiated constraint x_A\u00b7v_A + y_B\u00b7v_B = 0 gives v_B = \u22123\u00d72/4 = \u22121.5 m s\u207b\u00b9: downward 1.5, exactly what the IC route returns (\u03c9 = 2/4 = 0.5, then 0.5\u00d73 = 1.5). Option 1 reverses the constraint; option 2 garbles the ratio; option 3 invents an averaging rule that no rigidity law supplies; option 4 denies the ladder its only allowed motion \u2014 the top must slide for the length to stay 5.' },
    { q: 'In the crank-slider world (\u03c9 = 20 rad s\u207b\u00b9, r = 0.12 m, l = 0.36 m, \u03b8 = 60\u00b0), the rod AB\u2019s angular rate is \u2014',
      options: [
        '20 rad s\u207b\u00b9, the crank\u2019s own rate \u2014 they turn together',
        '3.481553 rad s\u207b\u00b9, clockwise \u2014 from |v_B/A|/l = 1.253359/0.36',
        '3.481553 rad s\u207b\u00b9, counterclockwise \u2014 matching the crank\u2019s sense',
        '2.4 rad s\u207b\u00b9 \u2014 the pin speed divided by the crank length',
        'undetermined without the acceleration analysis',
      ], answer: 1,
      explain: 'The rod\u2019s spin comes from its own relative read: |v_B \u2212 v_A| = 1.253359 m s\u207b\u00b9 across the rod length 0.36 m gives \u03c9_AB = 3.481553 rad s\u207b\u00b9, and the cross-direction check seats the sense CLOCKWISE (the IC and calculus routes agree). Option 1 denies the rod its own kinematics; option 3 flips the sign \u2014 the constraint chain reverses the sense; option 4 divides the wrong pair; option 5 is despair \u2014 velocity data suffices.' },
    { q: 'The perpendicular construction for the instantaneous center cannot even START exactly when \u2014',
      options: [
        'the body rolls \u2014 rolling contacts hide the IC',
        '\u03c9 exceeds 20 rad s\u207b\u00b9 \u2014 the arcs leave the page',
        'the body translates \u2014 but then it still works',
        'a point\u2019s velocity direction is unknown \u2014 no perpendicular can be drawn',
        'in pure translation, where the perpendiculars are parallel forever',
      ], answer: 3,
      explain: 'The construction\u2019s input is two KNOWN velocity directions; take one away and there is no perpendicular to erect \u2014 the algebra route of the relative construction takes over. Option 5 is the famous END-state failure (the IC at infinity, \u03c9 = 0), but that is a diagnosis, not a start failure. Options 1 and 2 are fiction \u2014 rolling hands you the IC free at the contact, and \u03c9\u2019s size never matters to the geometry; option 3 contradicts itself \u2014 in translation the method does not work, it merely fails informatively.' },
  ] },
]

const exerciseBlocks702: Block[] = [
  { kind: 'exercises', title: 'Exercises \u2014 general plane motion: the velocity construction', sets: [
    { level: 'L1', questions: [
      { q: 'A car wheel of radius R = 0.5 m rolls without slipping at v_c = 4 m s\u207b\u00b9. Find \u03c9, the top-point speed, and the contact-point speed.',
        solution: [
          'Split: the rolling condition locks \u03c9 = v_c/R = 4/0.5 = 8 rad s\u207b\u00b9.',
          'Take: the top point sits at 2R from the IC (the contact), so v_top = \u03c9\u00b72R = 2v_c = 8 m s\u207b\u00b9.',
          'So, the contact point itself is the IC: v = 0 exactly.',
          'Hence the field reads 0 \u2014 4 \u2014 8 up the vertical diameter.',
        ], answer: '\u03c9 = 8 rad s\u207b\u00b9; v_top = 8 m s\u207b\u00b9; contact 0' },
      { q: 'A flywheel spins about a fixed axis at \u03c9 = 12 rad s\u207b\u00b9. Find the speed of a point at r = 0.25 m and of one at r = 0.4 m.',
        solution: [
          'Split: fixed-axis rotation prices every point by radius alone.',
          'Take: v = \u03c9\u00b7r: at r = 0.25 m, v = 12 \u00d7 0.25 = 3 m s\u207b\u00b9.',
          'So, at r = 0.4 m: v = 12 \u00d7 0.4 = 4.8 m s\u207b\u00b9.',
          'Hence the linear growth of speed along the radius \u2014 the species\u2019 signature.',
        ], answer: 'v(0.25) = 3 m s\u207b\u00b9; v(0.4) = 4.8 m s\u207b\u00b9' },
      { q: 'A machine rack moves in its guides at a steady 3 m s\u207b\u00b9 with no rotation. State \u03c9 and the velocity of three marked points, one at each end and one in the middle.',
        solution: [
          'Split: no rotation means \u03c9 = 0 \u2014 pure translation.',
          'Take: with \u03c9 = 0 the spin term \u03c9 \u00d7 r vanishes for every point.',
          'So, all three points carry v = 3 m s\u207b\u00b9 identically.',
          'Hence the species table\u2019s first row: translation shares one velocity.',
        ], answer: '\u03c9 = 0; all three points at 3 m s\u207b\u00b9' },
    ] },
    { level: 'L2', questions: [
      { q: 'A wheel of R = 0.25 m rolls at v_c = 5 m s\u207b\u00b9. Find \u03c9, v_top, and the speed of the rim point at \u03b2 = 60\u00b0 from the contact. What identity does the last number reveal?',
        solution: [
          'Split: \u03c9 = v_c/R = 5/0.25 = 20 rad s\u207b\u00b9; v_top = 2v_c = 10 m s\u207b\u00b9.',
          'Take: the chord from the contact to the \u03b2 = 60\u00b0 point is 2R\u00b7sin(30\u00b0) = 0.5 \u00d7 0.5 = 0.25 m \u2014 exactly R.',
          'So, v_rim = \u03c9\u00b7chord = 20 \u00d7 0.25 = 5 m s\u207b\u00b9 \u2014 equal to v_c.',
          'Check: the identity v_rim(\u03b2) = v_c holds when sin(\u03b2/2) = 1/2, i.e. \u03b2 = 60\u00b0.',
          'Hence the rim points 60\u00b0 from the contact move at the center\u2019s own speed \u2014 a free sanity anchor.',
        ], answer: '\u03c9 = 20 rad s\u207b\u00b9, v_top = 10 m s\u207b\u00b9, v_rim(60\u00b0) = 5 m s\u207b\u00b9 = v_c (the \u03b2 = 60\u00b0 identity)' },
      { q: 'A flywheel turns at \u03c9 = 25 rad s\u207b\u00b9. Two sensor mounts sit at r = 0.16 m and r = 0.3 m. Find both speeds and the radius at which a mount would read 5 m s\u207b\u00b9.',
        solution: [
          'Split: v = \u03c9\u00b7r prices each mount.',
          'Take: v(0.16) = 25 \u00d7 0.16 = 4 m s\u207b\u00b9; v(0.3) = 25 \u00d7 0.3 = 7.5 m s\u207b\u00b9.',
          'So, for 5 m s\u207b\u00b9: r = v/\u03c9 = 5/25 = 0.2 m.',
          'Hence the inverse read \u2014 radius from speed \u2014 closes the design question.',
        ], answer: '4 m s\u207b\u00b9 and 7.5 m s\u207b\u00b9; the 5 m s\u207b\u00b9 radius is 0.2 m' },
      { q: 'A crank of radius r = 0.15 m turns at \u03c9 = 10 rad s\u207b\u00b9. Find the crank pin\u2019s speed and state its direction relative to the crank.',
        solution: [
          'Split: the pin rides the fixed-axis species about the crank\u2019s center.',
          'Take: v_A = \u03c9\u00b7r = 10 \u00d7 0.15 = 1.5 m s\u207b\u00b9.',
          'So, the direction is perpendicular to the crank arm, in the sense of the spin.',
          'Hence the free gift of the fixed-axis species \u2014 the construction\u2019s ready carry.',
        ], answer: 'v_A = 1.5 m s\u207b\u00b9, perpendicular to the crank' },
    ] },
    { level: 'L3', questions: [
      { q: 'Re-read the crank-slider world (r = 0.12 m, l = 0.36 m, \u03c9 = 20 rad s\u207b\u00b9, \u03b8 = 60\u00b0) by the IC route ALONE: locate the IC, price \u03c9_AB, and recover v_B. The construction\u2019s pinned answers are v_B = 2.440275 m s\u207b\u00b9 and \u03c9_AB = 3.481553 rad s\u207b\u00b9.',
        solution: [
          'Split: v_B is horizontal, so one perpendicular is the vertical x = B_x = 0.404674 m.',
          'Take: v_A \u22a5 crank, so the other perpendicular is the crank line itself; they meet at IC = (0.404674, 0.700916) m.',
          'So, dist(IC, A) = 0.689348 m gives \u03c9_AB = v_A/dist = 2.4/0.689348 = 3.4816 rad s\u207b\u00b9 \u2014 the engine\u2019s full-precision read is 3.481553, matching the construction.',
          'Now, v_B = \u03c9\u00b7dist(IC, B) = 3.481553 \u00d7 0.700916 = 2.4403 m s\u207b\u00b9 at four decimals \u2014 the pinned 2.440275.',
          'Check: the IC route reproduced BOTH pinned numbers from geometry alone.',
          'Hence the triple consistency \u2014 construction, calculus, IC \u2014 closes on one answer.',
        ], answer: 'IC = (0.404674, 0.700916) m; \u03c9_AB = 3.481553 rad s\u207b\u00b9; v_B = 2.440275 m s\u207b\u00b9',
        figures: [{ caption: 'The IC route on the crank-slider \u2014 the vertical through B and the extended crank meet at the IC; the radii 0.689348 and 0.700916 m return \u03c9_AB = 3.481553 and v_B = 2.440275 m s\u207b\u00b9', svg: (() => { const b: string[] = []; b.push(mech7BLine(90, 290, 660, 290, c72.ink, 1.8)); b.push(mech7BHatch(100, 290, 150, 302, c72.mid, 4)); b.push(mech7BLine(140, 290, 155, 264, c72.teal, 2.6)); b.push(mech7BLine(155, 264, 241, 290, c72.mid, 2.6)); b.push(mech7BRect(229, 277, 24, 24, c72.panel, c72.ink, 1.6, 3)); b.push(mech7BLine(241, 290, 241, 115, c72.mid, 1.5, '5 4')); b.push(mech7BLine(140, 290, 241, 115, c72.teal, 1.5, '5 4')); b.push(mech7BLine(241, 115, 155, 264, c72.orange, 1.6, '4 4')); b.push(mech7BDot(241, 115, c72.orange, 5)); b.push(mech7BTxt(253, 111, 'IC (0.404674, 0.700916)', 10, c72.orange, 'start', '700')); b.push(mech7BTxt(140, 254, '0.689348 m to A', 9.5, c72.orange, 'end')); b.push(mech7BTxt(250, 210, '0.700916 m to B', 9.5, c72.orange, 'start')); b.push(mech7BArrow(155, 264, 110, 238, c72.amber, 2.4)); b.push(mech7BTxt(90, 232, 'v_A = 2.4', 10, c72.amber, 'start', '700')); b.push(mech7BArrow(241, 290, 190, 290, c72.amber, 2.4)); b.push(mech7BTxt(212, 308, 'v_B = 2.440275', 10, c72.amber, 'middle', '700')); b.push(mech7BPill(300, 160, '\u03c9_AB = 2.4 / 0.689348 = 3.481553 rad s\u207b\u00b9', c72.orange)); b.push(mech7BTxt(370, 340, 'the IC route alone returns the pinned pair \u2014 geometry is enough', 11, c72.ink, 'middle', '600')); return mech7BSvg(740, 360, 'The instant center route on the crank and slider: the two perpendiculars meet at the instant center and the two radii return omega 3.481553 and piston speed 2.440275', b.join('')) })() }] },
      { q: 'Audit the rolling world (R = 0.4 m, v_c = 6 m s\u207b\u00b9, \u03c9 = 15 rad s\u207b\u00b9) by superposition: price the top, the contact, and the front rim point, and reconcile each with the IC-by-radius read.',
        solution: [
          'Split: the carry field is v_O = 6 everywhere; the spin field is \u03c9R = 6 at the rim, reversed below the center.',
          'Take: top \u2014 aligned, v_top = 6 + 6 = 12 m s\u207b\u00b9 = 2v_c.',
          'So, contact \u2014 opposed, v = 6 \u2212 6 = 0: the contact is the IC.',
          'Now, front point \u2014 perpendicular pieces (6, 0) + (0, \u22126) close at \u221a(36+36) = 6\u221a2 = 8.485281 m s\u207b\u00b9.',
          'Check: by radius from the IC the front point sits at chord 0.4\u221a2 = 0.565685 m, and \u03c9\u00b7chord = 15 \u00d7 0.565685 = 8.485281 \u2713.',
          'Hence superposition and the IC proportion return the same field \u2014 two ledgers, one truth.',
        ], answer: 'v_top = 12 m s\u207b\u00b9; contact 0; front point 6\u221a2 = 8.485281 m s\u207b\u00b9',
        figures: [{ caption: 'The superposition audit \u2014 dashed ghosts for carry and spin stack to 12 at the top, cancel to 0 at the contact, and close the 6\u221a2 = 8.485281 diagonal at the front point', svg: (() => { const b: string[] = []; b.push(mech7BLine(120, 260, 690, 260, c72.ink, 1.8)); b.push(mech7BHatch(140, 260, 190, 272, c72.mid, 4)); b.push(mech7BCirc(370, 190, 60, 'none', c72.mid, 2.6)); b.push(mech7BLine(370, 190, 370, 130, c72.sep, 1.2, '4 4')); b.push(mech7BArrow(370, 126, 388, 126, c72.sep, 1.6)); b.push(mech7BArrow(370, 134, 388, 134, c72.sep, 1.6)); b.push(mech7BArrow(370, 130, 406, 130, c72.amber, 2.6)); b.push(mech7BTxt(412, 126, 'v_top = 12', 10, c72.amber, 'start', '700')); b.push(mech7BArrow(370, 190, 388, 190, c72.amber, 2.4)); b.push(mech7BTxt(392, 186, 'v\u1d04 = 6', 9.5, c72.amber, 'start', '700')); b.push(mech7BArrow(370, 196, 388, 196, c72.sep, 1.6)); b.push(mech7BArrow(370, 204, 352, 204, c72.sep, 1.6)); b.push(mech7BDot(370, 250, c72.red, 4.5)); b.push(mech7BTxt(382, 254, 'v = 0', 10, c72.red, 'start', '700')); b.push(mech7BArrow(430, 190, 448, 190, c72.sep, 1.6)); b.push(mech7BArrow(430, 190, 430, 208, c72.sep, 1.6)); b.push(mech7BArrow(430, 190, 448, 208, c72.amber, 2.4)); b.push(mech7BTxt(454, 216, '6\u221a2 = 8.485281', 10, c72.teal, 'start', '700')); b.push(mech7BTxt(370, 300, 'carry + spin: 12 at the top, 0 at the contact, 6\u221a2 at the front \u2014 the same field the radii read', 11, c72.ink, 'middle', '600')); return mech7BSvg(740, 320, 'The rolling wheel audited by superposition: dashed ghost arrows for translation and rotation add to 12 at the top, cancel at the contact, and compose the diagonal 8.485281 at the front point', b.join('')) })() }] },
    ] },
    { level: 'L4', questions: [
      { q: 'The ladder (l = 5 m) stands at x_A = 3 m, y_B = 4 m; the foot slides out at v_A = 2 m s\u207b\u00b9. Find \u03b8, \u03b8\u0307, v_B and the body-wide \u03c9.',
        solution: [
          'Split: the geometry is the 3-4-5 seat \u2014 sin\u03b8 = 0.8, cos\u03b8 = 0.6, \u03b8 = 53.130102\u00b0.',
          'Take: differentiate x_A\u00b2 + y_B\u00b2 = l\u00b2: x_A\u00b7v_A + y_B\u00b7v_B = 0 gives v_B = \u22123\u00d72/4 = \u22121.5 m s\u207b\u00b9 (down).',
          'So, \u03c9 = v_A/y_B = 2/4 = 0.5 rad s\u207b\u00b9 \u2014 equivalently \u03b8\u0307 = \u2212v_A/(l\u00b7sin\u03b8) = \u22122/(5\u00d70.8) = \u22120.5 rad s\u207b\u00b9, \u03b8 closing.',
          'Check: \u03c9\u00b7x_A = 0.5 \u00d7 3 = 1.5 \u2713 \u2014 the IC radii are the legs.',
          'Hence the whole field from one differentiated constraint.',
        ], answer: '\u03b8 = 53.130102\u00b0; \u03b8\u0307 = \u22120.5 rad s\u207b\u00b9; v_B = 1.5 m s\u207b\u00b9 down; \u03c9 = 0.5 rad s\u207b\u00b9' },
      { q: 'A rail wheel of R = 0.35 m must keep its top-point speed at or under 14 m s\u207b\u00b9. Find the allowed center speed and spin rate.',
        solution: [
          'Split: v_top = 2v_c is the binding number.',
          'Take: 2v_c \u2264 14 gives v_c \u2264 7 m s\u207b\u00b9.',
          'So, \u03c9 = v_c/R \u2264 7/0.35 = 20 rad s\u207b\u00b9.',
          'Hence the cap lands on the travel speed and the spin together \u2014 one constraint, two prices.',
        ], answer: 'v_c \u2264 7 m s\u207b\u00b9; \u03c9 \u2264 20 rad s\u207b\u00b9' },
    ] },
    { level: 'L5', questions: [
      { q: 'The chord method: show v_rim(\u03b2) = 2\u03c9R\u00b7sin(\u03b2/2) and price the rolling witness (R = 0.4 m, \u03c9 = 15 rad s\u207b\u00b9) at \u03b2 = 90\u00b0 and \u03b2 = 180\u00b0; then find the \u03b2 at which the rim speed equals v_c.',
        solution: [
          'Split: any rim point sits at chord distance 2R\u00b7sin(\u03b2/2) from the contact \u2014 the IC \u2014 so v = \u03c9\u00b7chord.',
          'Take: at \u03b2 = 90\u00b0: v = 2\u00d715\u00d70.4\u00d7sin45\u00b0 = 12\u00d7(\u221a2/2) = 6\u221a2 = 8.485281 m s\u207b\u00b9.',
          'So, at \u03b2 = 180\u00b0: v = 12\u00d71 = 12 m s\u207b\u00b9 \u2014 the top, the maximum.',
          'Now, v_rim = v_c = 6 when 12\u00b7sin(\u03b2/2) = 6, i.e. sin(\u03b2/2) = 0.5, \u03b2 = 60\u00b0.',
          'Check: the three landings 0 / 6\u221a2 / 12 match the field\u2019s anatomy exactly.',
          'Hence one formula prices the whole rim \u2014 the chord method\u2019s economy.',
        ], answer: 'v_rim(90\u00b0) = 6\u221a2 = 8.485281 m s\u207b\u00b9; v_rim(180\u00b0) = 12 m s\u207b\u00b9; v_rim = v_c at \u03b2 = 60\u00b0',
        figures: [{ caption: 'The chord geometry \u2014 three dashed chords from the contact to the \u03b2 = 60\u00b0, 90\u00b0 and 180\u00b0 rim points; their lengths 0.4, 0.4\u221a2 and 0.8 m are the radii that price 6, 8.485281 and 12 m s\u207b\u00b9', svg: (() => { const b: string[] = []; b.push(mech7BLine(140, 310, 700, 310, c72.ink, 1.8)); b.push(mech7BHatch(160, 310, 210, 322, c72.mid, 4)); b.push(mech7BCirc(370, 230, 80, 'none', c72.mid, 2.6)); b.push(mech7BLine(370, 230, 370, 310, c72.sep, 1.3, '4 4')); b.push(mech7BDot(370, 310, c72.orange, 4.5)); b.push(mech7BTxt(370, 328, 'the contact = the IC', 10, c72.orange, 'middle')); const pts: [number, number, string, string][] = [[439.3, 270, '\u03b2 = 60\u00b0: chord 0.4 m, v = 6', 'v = v\u1d04 = 6'], [450, 230, '\u03b2 = 90\u00b0: chord 0.4\u221a2, v = 6\u221a2 = 8.485281', 'v = 6\u221a2 = 8.485281'], [370, 150, '\u03b2 = 180\u00b0: chord 0.8 m, v = 12 = v_top', 'v = 12 = v_top']]; for (const [px, py, lab] of pts) { b.push(mech7BLine(370, 310, px, py, c72.orange, 1.6, '4 4')); b.push(mech7BDot(px, py, c72.teal, 4.5)) } b.push(mech7BTxt(452, 268, '\u03b2 = 60\u00b0: chord = 0.4 m, v = 6', 10, c72.teal, 'start')); b.push(mech7BTxt(458, 226, '\u03b2 = 90\u00b0: chord = 0.4\u221a2, v = 6\u221a2 = 8.485281', 10, c72.teal, 'start')); b.push(mech7BTxt(382, 146, '\u03b2 = 180\u00b0: chord = 0.8 m, v = 12 = v_top', 10, c72.teal, 'start')); b.push(mech7BTxt(400, 60, 'the chord method \u2014 one proportion prices the whole rim', 12, c72.ink, 'middle', '700')); return mech7BSvg(740, 350, 'A rolling wheel with three dashed chords from the contact point to the rim points at beta 60, 90 and 180 degrees, each labeled with its chord length and the speed it prices', b.join('')) })() }] },
      { q: 'Price the ladder world (x_A = 3 m, y_B = 4 m, \u03c9 = 0.5 rad s\u207b\u00b9) entirely through its IC: locate the IC, state both radii, and recover v_A and v_B from \u03c9 alone. Confirm the ladder length closes.',
        solution: [
          'Split: v_A is horizontal (the floor), v_B vertical (the wall) \u2014 the perpendiculars are the vertical through A and the horizontal through B.',
          'Take: IC = (x_A, y_B) = (3, 4) m.',
          'So, dist(IC, A) = y_B = 4 m and dist(IC, B) = x_A = 3 m \u2014 the ladder\u2019s own legs.',
          'Now, v_A = \u03c9\u00b74 = 2 m s\u207b\u00b9 and v_B = \u03c9\u00b73 = 1.5 m s\u207b\u00b9 (down) \u2014 both ends from one \u03c9.',
          'Check: \u221a(3\u00b2 + 4\u00b2) = 5 m = l \u2713 \u2014 the radii are the legs of the very triangle the ladder closes.',
          'Hence the field priced by two multiplications and a Pythagorean nod.',
        ], answer: 'IC = (3, 4) m; radii 4 m and 3 m; v_A = 2 m s\u207b\u00b9, v_B = 1.5 m s\u207b\u00b9 down' },
    ] },
    { level: 'L6', questions: [
      { q: 'The velocity image: on the crank-slider rod (v_A = (\u22122.078461, 1.2), v_B = (\u22122.440275, 0) m s\u207b\u00b9), the rod\u2019s midpoint M satisfies v_M = (v_A + v_B)/2. Compute v_M and its magnitude, and explain WHY the midpoint\u2019s velocity is the vector average.',
        solution: [
          'Split: v_M = ((\u22122.078461 + (\u22122.440275))/2, (1.2 + 0)/2) = (\u22122.259368, 0.6) m s\u207b\u00b9.',
          'Take: |v_M| = \u221a(2.259368\u00b2 + 0.6\u00b2) = \u221a5.464744 = 2.337679 m s\u207b\u00b9.',
          'So, WHY: rigidity makes the velocity field linear along the rod \u2014 v(P) = v_A + \u03c9 \u00d7 r_AP with r_AP growing proportionally from A to B.',
          'Now, at the midpoint r_AM = r_AB/2 exactly, so v_M = v_A + \u00bd(\u03c9 \u00d7 r_AB) = \u00bd(v_A + v_B) \u2014 the average, forced.',
          'Hence the velocity image theorem: the rod\u2019s velocity diagram is similar to the rod itself, and every fractional point reads by the same fraction.',
        ], answer: 'v_M = (\u22122.259368, 0.6) m s\u207b\u00b9, |v_M| = 2.337679 m s\u207b\u00b9' },
    ] },
  ] },
]

export const lessonMech702: Lesson = {
  id: 'mech-general-plane-motion-velocity',
  number: '7.2',
  title: 'General Plane Motion: the Velocity Construction',
  concepts: [
    'rigid body',
    'translation',
    'rotation about a fixed axis',
    'general plane motion',
    'relative velocity',
    'instantaneous center',
    'angular velocity omega',
    'rolling without slipping',
  ],
  objectives: [
    'Name the three motion species and price each: translation shares one velocity (ω = 0), fixed-axis rotation reads v = ω·r, and general plane motion superposes a carry with a spin through v(P) = v_O + ω × r_OP',
    'Run the relative-velocity construction on the crank-slider (r = 0.12 m, l = 0.36 m, ω = 20 rad s⁻¹, θ = 60°): v_A = 2.4 m s⁻¹ with components (−2.078461, 1.2), the constraint closes v_B = −2.440275 m s⁻¹ and ω_AB = 3.481553 rad s⁻¹ clockwise, and the calculus audit dB_x/dθ = −0.122014 reproduces v_B exactly',
    'Locate the instantaneous center from two velocity directions and price the whole field by radii: the crank-slider\u2019s IC at (0.404674, 0.700916) m with radii 0.689348 and 0.700916 m returns the same ω_AB = 3.481553 rad s⁻¹ and v_B = 2.440275 m s⁻¹ — the triple consistency',
    'Read rolling without slipping as a species: ω = v_c/R locks the spin, the contact IS the instantaneous center, the top moves at 2v_c, and any rim point prices at v_rim(β) = 2ωR·sin(β/2) — 6√2 = 8.485281 m s⁻¹ at β = 90° on the R = 0.4 m, v_c = 6 m s⁻¹ witness',
    'Differentiate a frame constraint into a velocity read: the 3-4-5 ladder (x_A = 3, y_B = 4) driven at v_A = 2 m s⁻¹ gives v_B = −1.5 m s⁻¹, ω = 0.5 rad s⁻¹, θ̇ = −0.5 rad s⁻¹ — and the IC at (3, 4) m whose radii ARE the ladder\u2019s legs returns the same numbers',
    'Choose the route before computing: relative-velocity when a full vector is known, IC when two directions are visible, constraint differentiation when the frame equation is clean — and audit every construction against |v_B/A| = ω·|r_BA| with v_B/A ⊥ r_BA',
  ],
  prerequisites: ['mech-force-vectors-and-their-resultants', 'mech-equilibrium-of-a-particle-2d-and-3d'],
  sources: ['ncert-keph106-particles-rotation', 'ncert-keph103-motion-in-a-plane', 'beer-johnston-dynamics', 'hibbeler-14e-dynamics'],
  blocks: [
    ...openingBlocks702, ...sec1Blocks702, ...sec2Blocks702, ...sec3Blocks702, ...sec4Blocks702,
    ...sec5Blocks702, ...sec6Blocks702, ...termsBlocks702, ...formulaBlocks702, ...quizBlocks702, ...exerciseBlocks702,
  ],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'kinematics-of-motion',
  title: 'Kinematics of Particles and Rigid Bodies',
  summary:
    'Rectilinear and curvilinear motion in the plane, the n-t and r-theta components, relative motion, and then rigid-body plane motion decomposed into translation, rotation about a fixed axis and general plane motion — the absolute/relative-velocity construction. The mathematics shelf\u2019s calculus and vectors are presupposed and cross-referenced.',
  status: 'complete',
  lessons: [lessonMech701, lessonMech702],
  plannedLessons: [],
}
