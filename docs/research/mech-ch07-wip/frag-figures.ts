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
