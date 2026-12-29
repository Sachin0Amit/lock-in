import type { Block, Lesson } from '../../../types'

// seat 9.3 (tom903), ENG RUN 52 — theory-of-machines ch.9 'The Gyroscopic Couple',
// lesson 'Gyroscopic Stability Priced'. Born ELI5 (amendment 17): the
// docs/project/ELI5_PEDAGOGY.md voice carries the whole seat. Orchestrator
// direct-write on the banked spec (spec-tom903.md) after the swarm wave died empty
// three-for-three (the degraded-gateway law; the RUN 47-51 direct-write precedent).
// Every number rides scripts/pin_check_tm9.py (134 checks, 0 FAILURES — registers
// R9b + R9f + S3c/S3d + the seated keys C6), at engine truth exactly, g = 9.81 m·s⁻².
// REGISTER R9b (the disc on an arm): m = 6 kg, r = 0.15 m → I = 0.0675 EXACT
//   kg·m². Arm l = 0.35 m → gravity couple C = m·g·l = 20.601 EXACT N·m. N = 900
//   rpm → ω = 94.247780 rad·s⁻¹ (= 30π EXACT). L = 6.361725 kg·m²·s⁻¹ (= 2.025π
//   EXACT). ωₚ = C/(I·ω) = 3.238273 rad·s⁻¹. Small-precession law: ωₚ/ω = 0.034359
//   < 0.05. Period T = 2π/ωₚ = 1.940289 s. Spin-doubling law: N = 1800 rpm
//   (ω = 188.495559) → ωₚ = 1.619136 rad·s⁻¹ — EXACTLY half. Forged-rotor law:
//   same mass at r = 0.20 m → I = 0.12 EXACT kg·m² (16/9 = 1.777778×) → ωₚ =
//   1.821528 rad·s⁻¹ = ωₚ × (9/16) EXACT.
// REGISTER R9f (the two-wheeler): m = 200 kg, h = 0.7 m, I_w = 0.8 kg·m² per wheel
//   (×2), r_w = 0.30 m, I_E = 0.4 kg·m² at 2:1 SAME sense, v = 10 m·s⁻¹ (36 km/h),
//   R = 40 m. ωₚ = 0.25 EXACT. ω_w = 33.333333 rad·s⁻¹ (= 100/3 EXACT). C_wheels =
//   13.333333 N·m; ω_E = 66.666667 rad·s⁻¹ (= 200/3 EXACT); C_engine = 6.666667
//   N·m; C_g = 20 EXACT N·m. F_c = 500 EXACT N; F_c·h = 350 EXACT N·m. W·h = 1373.4
//   EXACT N·m. Textbook: tan θ = v²/(gR) + C_g/(W·h) = 0.269404 → θ_textbook =
//   15.077764°. Exact solve W·h·sin θ = F_c·h·cos θ + C_g → θ_exact = 15.105601°
//   (the cos-correction costs 0.027837°). Gyro share = C_g/(F_c·h + C_g) = 20/370
//   = 2/37 EXACT = 0.054054.
// S3c stabilizer price: the 6000 N·m ask — ship rotor (I·ω = 36492.740264) walks
//   ωₚ = 0.164416 rad·s⁻¹; aircraft rotor (I·ω = 3769.911180) walks ωₚ = 1.591550
//   rad·s⁻¹; ratio EXACTLY (I_ship·ω_ship)/(I_aircraft·ω_aircraft).
// Nutation honesty (Feynman, no number pinned): uniform precession is A solution;
// real rotors wobble about the mean precession — nutation.
// STUDY-NEVER-REPRODUCE absolute: our registers only; no book figure or example.

// ------------------------------------------------------------------
// helper family tomC — palette c511, font f511 (seat 9.3 only)
// ------------------------------------------------------------------
const c511 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff' }
const f511 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomCTxt = (x: number, y: number, s: string, size = 13, color = c511.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f511}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomCLine = (x1: number, y1: number, x2: number, y2: number, color = c511.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c511.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCDot = (x: number, y: number, color = c511.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomCArrow = (x1: number, y1: number, x2: number, y2: number, color = c511.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomCLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomCHalo = (x: number, y: number, s: string, size = 13, color = c511.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f511}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomCPoly = (pts: [number, number][], color = c511.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomCRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c511.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomCPill = (cx: number, cy: number, s: string, size = 11.5, color = c511.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c511.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f511}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomCBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c511.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f511}" font-size="11" fill="${c511.ink}" text-anchor="middle" font-weight="700">${s}</text>`
const tomCEllipse = (cx: number, cy: number, rx: number, ry: number, fill = 'none', stroke = c511.ink, sw = 2, dash = ''): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

// ------------------------------------------------------------------
// body figure F1 — the disc on an arm
// ------------------------------------------------------------------
const tomCF1 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE TOY GYROSCOPE — THE DISC ON AN ARM', 11.5, c511.ink))
  const px = 180, py = 120
  // the pivot
  g.push(tomCTxt(px, py - 12, 'the pivot', 10, c511.mid))
  g.push(tomCDot(px, py, c511.ink, 6))
  // the arm
  g.push(tomCLine(px, py, px + 175, py + 60, c511.ink, 3.5))
  g.push(tomCHalo(px + 90, py + 14, 'arm l = 0.35 m', 10.5, c511.ink))
  // the disc (tilted at the arm end)
  const cx = px + 175, cy = py + 60
  g.push(tomCEllipse(cx, cy, 26, 62, c511.panel, c511.teal, 3))
  g.push(tomCHalo(cx + 40, cy - 60, 'disc: m = 6 kg', 10.5, c511.tealInk, 'start'))
  g.push(tomCHalo(cx + 40, cy - 44, 'r = 0.15 m', 10.5, c511.tealInk, 'start'))
  g.push(tomCHalo(cx + 40, cy - 28, 'I = 0.0675 EXACT kg·m²', 10.5, c511.tealInk, 'start'))
  g.push(tomCHalo(cx + 40, cy - 12, 'ω = 94.247780 rad·s⁻¹ (900 rpm)', 10, c511.tealInk, 'start'))
  // gravity couple: weight at the disc, pivot reaction
  g.push(tomCArrow(cx, cy + 78, cx, cy + 130, c511.red, 2.6))
  g.push(tomCHalo(cx + 10, cy + 108, 'weight pulls the disc DOWN', 10, c511.red, 'start'))
  g.push(tomCArrow(px, py, px, py + 34, c511.green, 2.4))
  g.push(tomCHalo(px - 10, py + 44, 'pivot pushes UP', 10, c511.green, 'end'))
  g.push(tomCHalo(cx - 58, cy + 120, 'the pair = the gravity couple', 10, c511.red))
  g.push(tomCHalo(cx - 58, cy + 136, 'C = m·g·l = 20.601 EXACT N·m', 10.5, c511.red))
  // the precession walk
  g.push(tomCEllipse(400, 356, 190, 26, 'none', c511.orange, 2, '6 5'))
  g.push(tomCArrow(590, 356, 560, 344, c511.orange, 2.4))
  g.push(tomCHalo(400, 396, 'the axis WALKS about the vertical at ωₚ = 3.238273 rad·s⁻¹', 10.5, c511.amber))
  g.push(tomCHalo(400, 414, 'instead of falling — T = 1.940289 s per lap', 10, c511.amber))
  g.push(tomCPill(400, 440, 'the top-heavy ask meets the spinning refusal: the compromise is the walk', 11))
  return tomCSvg(800, 464, 'The toy gyroscope register: a disc of 6 kilograms and 0.15 metre radius with inertia 0.0675 exact kilogram metres squared spins at 94.247780 radians per second on a 0.35 metre arm; the gravity couple of 20.601 exact newton-metres tries to tip it, and the axis instead walks about the vertical at 3.238273 radians per second, one lap every 1.940289 seconds.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the walk-rate hyperbola
// ------------------------------------------------------------------
const tomCF2 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE WALK RATE — ωₚ = C/(I·ω) AGAINST THE SPIN', 11.5, c511.ink))
  const x0 = 120, y0 = 330, sx = 360 / 1200, sy = 240 / 14
  const pt = (n: number, wp: number): [number, number] => [x0 + n * sx, y0 - wp * sy]
  g.push(tomCArrow(x0, y0, x0 + 390, y0, c511.mid, 1.8))
  g.push(tomCArrow(x0, y0, x0, y0 - 258, c511.mid, 1.8))
  g.push(tomCTxt(x0 + 404, y0 + 4, 'N (rpm)', 10, c511.mid, 'start'))
  g.push(tomCTxt(x0 - 12, y0 - 264, 'ωₚ (rad·s⁻¹)', 10, c511.mid, 'end'))
  for (const n of [300, 600, 900, 1200]) {
    g.push(tomCLine(pt(n, 0)[0], y0, pt(n, 0)[0], y0 + 5, c511.sep, 1.2))
    g.push(tomCTxt(pt(n, 0)[0], y0 + 18, String(n), 9, c511.mid))
  }
  for (const wp of [4, 8, 12]) {
    g.push(tomCLine(x0 - 5, y0 - wp * sy, x0, y0 - wp * sy, c511.sep, 1.2))
    g.push(tomCTxt(x0 - 10, y0 - wp * sy + 3, String(wp), 9, c511.mid, 'end'))
  }
  const pts: [number, number][] = []
  for (let k = 0; k <= 60; k++) {
    const n = 150 + (k * 1050) / 60
    const om = 2 * Math.PI * n / 60
    pts.push(pt(n, Math.min(13.5, 20.601 / (0.0675 * om))))
  }
  g.push(tomCPoly(pts, c511.teal, 2.6))
  const p1 = pt(900, 3.238273), p2 = pt(1800, 1.619136)
  g.push(tomCDot(p1[0], p1[1], c511.red, 5))
  g.push(tomCHalo(p1[0] - 12, p1[1] + 18, '900 rpm → 3.238273', 9.8, c511.red, 'end'))
  g.push(tomCDot(p2[0], p2[1], c511.amber, 5))
  g.push(tomCHalo(p2[0] + 12, p2[1] + 18, '1800 rpm → 1.619136', 9.8, c511.amber, 'start'))
  g.push(tomCHalo(p2[0] + 12, p2[1] + 34, 'EXACTLY half', 9.8, c511.amber, 'start'))
  g.push(tomCPill(560, 84, 'doubled spin, half the walk — the toy glides slower as it hums faster', 11))
  g.push(tomCTxt(400, 424, 'the same gravity couple 20.601 EXACT N·m, priced at every spin the bearings forgive', 10, c511.ink))
  return tomCSvg(800, 448, 'The walk-rate hyperbola: with the gravity couple fixed at 20.601 exact newton-metres, the precession rate falls from 3.238273 radians per second at 900 rpm to exactly half, 1.619136, at 1800 rpm — doubled spin buys half the walk.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the two rotors (forged-rotor law)
// ------------------------------------------------------------------
const tomCF3 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE FORGED-ROTOR LAW — SAME MASS, FATTER RIM, LAZIER WALK', 11.5, c511.ink))
  // rotor A: thin disc r = 0.15
  g.push(tomCCirc(200, 190, 66, c511.panel, c511.teal, 3))
  g.push(tomCDot(200, 190, c511.teal, 5))
  g.push(tomCHalo(200, 90, 'rotor A: r = 0.15 m', 10.5, c511.tealInk))
  g.push(tomCHalo(200, 108, 'I = 0.0675 EXACT kg·m²', 10.5, c511.tealInk))
  g.push(tomCHalo(200, 288, 'ωₚ = 3.238273 rad·s⁻¹', 10.5, c511.amber))
  // rotor B: fat disc r = 0.20
  g.push(tomCCirc(560, 190, 88, c511.panel, c511.orange, 3))
  g.push(tomCDot(560, 190, c511.orange, 5))
  g.push(tomCHalo(560, 72, 'rotor B: r = 0.20 m, same 6 kg', 10.5, c511.orange))
  g.push(tomCHalo(560, 90, 'I = 0.12 EXACT kg·m²', 10.5, c511.orange))
  g.push(tomCHalo(560, 288, 'ωₚ = 1.821528 rad·s⁻¹', 10.5, c511.amber))
  // the ratio bridge
  g.push(tomCArrow(290, 190, 450, 190, c511.mid, 2))
  g.push(tomCHalo(370, 174, 'I grows × 16/9 = 1.777778', 10, c511.ink))
  g.push(tomCHalo(370, 210, 'ωₚ shrinks × 9/16 EXACT', 10, c511.ink))
  g.push(tomCPill(400, 340, 'inertia is bought at the rim: every factor of I is the same factor inverted in the walk', 11))
  g.push(tomCTxt(400, 384, 'same mass, same arm, same gravity couple — only the rim changed, and the temper changed with it', 10, c511.ink))
  return tomCSvg(800, 408, 'The forged-rotor law: two rotors of the same 6 kilograms, the thin one at radius 0.15 metre with inertia 0.0675 exact walking at 3.238273 radians per second, the fatter one at 0.20 metre with inertia 0.12 exact — 16 over 9 times bigger — walking at 1.821528, exactly 9 over 16 as fast.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the leaning bike
// ------------------------------------------------------------------
const tomCF4 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE LEAN BALANCE — THREE COUPLES ABOUT THE CONTACT LINE', 11.5, c511.ink))
  const gx = 400, gy = 340
  // the ground line
  g.push(tomCLine(140, gy, 660, gy, c511.mid, 2.4))
  g.push(tomCHalo(170, gy + 20, 'the contact line', 9.5, c511.mid))
  // the bike leaning left by theta = 15.105601 degrees
  const th = (15.105601 * Math.PI) / 180
  const lean = (dx: number): [number, number] => [gx + dx * Math.sin(th), gy - dx * Math.cos(th)]
  const [bx, by] = lean(210)
  g.push(tomCLine(gx, gy, bx, by, c511.ink, 3.2))
  // wheels along the lean line
  const [w1x, w1y] = lean(46)
  const [w2x, w2y] = lean(196)
  g.push(tomCCirc(w1x, w1y, 20, c511.panel, c511.teal, 2.4))
  g.push(tomCCirc(w2x, w2y, 20, c511.panel, c511.teal, 2.4))
  g.push(tomCHalo(bx + 14, by - 6, 'CG: m = 200 kg, h = 0.7 m', 10, c511.ink, 'start'))
  // the couples
  g.push(tomCArrow(600, gy - 120, 600, gy - 60, c511.red, 2.6))
  g.push(tomCHalo(610, gy - 132, 'centrifugal couple F_c·h = 350 EXACT N·m — tips OUT', 10, c511.red, 'end'))
  g.push(tomCArrow(560, gy + 30, 560, gy - 30, c511.amber, 2.2))
  g.push(tomCHalo(570, gy + 44, 'gyro couple C_g = 20 EXACT N·m — same sense, adds', 10, c511.amber, 'end'))
  g.push(tomCArrow(210, gy - 60, 210, gy - 120, c511.green, 2.6))
  g.push(tomCHalo(200, gy - 132, 'righting couple W·h·sin θ — leans IN', 10, c511.green, 'end'))
  // theta marker
  g.push(tomCPoly([[gx, gy], [gx - 90, gy], [gx - 90 * Math.cos(th), gy - 90 * Math.sin(th)]], c511.orange, 1.8, 'none', '4 3'))
  g.push(tomCHalo(gx - 58, gy - 22, 'θ_exact = 15.105601°', 10, c511.orange, 'end'))
  g.push(tomCPill(400, 60, 'steady lean: 1373.4·sin θ = 350·cos θ + 20 — solved exactly, no small-angle apology', 11))
  g.push(tomCTxt(400, 408, 'the contact line is the hinge; whoever wins the couple fight sets the lean', 10, c511.ink))
  return tomCSvg(800, 432, 'The lean balance: the bike of 200 kilograms leans 15.105601 degrees, the centrifugal couple of 350 exact newton-metres and the gyroscopic couple of 20 exact newton-metres tip it outward, and the righting couple of the weight at 1373.4 exact newton-metre arm holds it — the exact solve balances all three about the contact line.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the gyro share split
// ------------------------------------------------------------------
const tomCF5 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'WHO DEMANDS THE LEAN — THE 2/37 SPLIT', 11.5, c511.ink))
  const y0 = 290, sy = 170 / 400
  g.push(tomCLine(100, y0, 640, y0, c511.mid, 1.6))
  g.push(tomCRect(150, y0 - 350 * sy, 130, 350 * sy, c511.red, 'none'))
  g.push(tomCHalo(215, y0 - 350 * sy - 10, 'F_c·h = 350 EXACT (94.6%)', 10.5, c511.red))
  g.push(tomCHalo(215, y0 + 22, 'centrifugal', 10, c511.ink))
  g.push(tomCRect(340, y0 - 20 * sy, 130, 20 * sy, c511.amber, 'none'))
  g.push(tomCHalo(405, y0 - 20 * sy - 12, 'C_g = 20 EXACT (5.4%)', 10.5, c511.amber))
  g.push(tomCHalo(405, y0 + 22, 'gyroscopic', 10, c511.ink))
  g.push(tomCRect(470, y0 - 74, 190, 52, '#eef4f2', c511.teal, 1.6, 6))
  g.push(tomCTxt(565, y0 - 54, 'the gyro share', 10.5, c511.ink))
  g.push(tomCTxt(565, y0 - 34, '20/370 = 2/37 EXACT = 0.054054', 10.5, c511.red, 'middle', '700'))
  g.push(tomCPill(400, 78, 'the lean is mostly centrifugal; the gyro couple is the quiet 5.4 percent rider', 11))
  // textbook vs exact pair
  g.push(tomCRect(180, 330, 200, 66, '#f8fafc', c511.sep, 1.4, 8))
  g.push(tomCTxt(280, 352, 'textbook small-angle', 10, c511.mid))
  g.push(tomCTxt(280, 374, 'θ = 15.077764°', 11.5, c511.tealInk, 'middle', '700'))
  g.push(tomCRect(420, 330, 200, 66, '#f8fafc', c511.sep, 1.4, 8))
  g.push(tomCTxt(520, 352, 'exact solve', 10, c511.mid))
  g.push(tomCTxt(520, 374, 'θ = 15.105601°', 11.5, c511.red, 'middle', '700'))
  g.push(tomCHalo(400, 418, 'the cos-correction between them costs 0.027837° — honest, tiny, pinned', 10, c511.ink))
  return tomCSvg(800, 442, 'The lean-demand split: the centrifugal couple of 350 exact newton-metres demands 94.6 percent of the lean and the gyroscopic couple of 20 exact newton-metres the remaining 5.4 percent, the fraction 2 over 37 exact; the textbook small-angle lean of 15.077764 degrees differs from the exact solve of 15.105601 degrees by 0.027837 degrees.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the two-rotor stabilizer price
// ------------------------------------------------------------------
const tomCF6 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'THE STABILIZER PRICE — ONE ASK, TWO WALLETS', 11.5, c511.ink))
  const y0 = 300, sy = 140 / 1.8
  g.push(tomCLine(100, y0, 640, y0, c511.mid, 1.6))
  // ship rotor bar
  g.push(tomCRect(160, y0 - 0.164416 * sy, 150, 0.164416 * sy, c511.teal, 'none'))
  g.push(tomCHalo(235, y0 + 22, 'ship rotor', 10, c511.ink))
  g.push(tomCHalo(235, y0 - 0.164416 * sy - 12, 'ωₚ = 0.164416 rad·s⁻¹', 10.5, c511.tealInk))
  g.push(tomCHalo(235, y0 - 0.164416 * sy - 28, 'wallet 36492.740264', 9.5, c511.mid))
  // aircraft rotor bar
  g.push(tomCRect(380, y0 - 1.591550 * sy, 150, 1.591550 * sy, c511.amber, 'none'))
  g.push(tomCHalo(455, y0 + 22, 'aircraft rotor', 10, c511.ink))
  g.push(tomCHalo(455, y0 - 1.591550 * sy - 12, 'ωₚ = 1.591550 rad·s⁻¹', 10.5, c511.amber))
  g.push(tomCHalo(455, y0 - 1.591550 * sy - 28, 'wallet 3769.911180', 9.5, c511.mid))
  g.push(tomCArrow(560, y0 - 1.591550 * sy / 2, 560, y0 - 0.164416 * sy / 2, c511.red, 2.2))
  g.push(tomCHalo(570, y0 - 0.9 * sy, 'ratio = wallet ÷ wallet', 9.8, c511.red, 'start'))
  g.push(tomCHalo(570, y0 - 0.9 * sy + 16, 'EXACT: 36492.740264/3769.911180', 9.5, c511.red, 'start'))
  g.push(tomCPill(400, 80, 'the same 6000 N·m ask: the fat wallet walks gently, the thin wallet scrambles', 11))
  g.push(tomCTxt(400, 402, 'big I·ω is calm; small I·ω is twitchy — the price map decides the temper', 10, c511.ink))
  return tomCSvg(800, 426, 'The stabilizer price: the same 6000 newton-metre ask walks the ship rotor at 0.164416 radians per second thanks to its wallet of 36492.740264, while the aircraft rotor with a wallet of only 3769.911180 must scramble at 1.591550 radians per second — the ratio is exactly the wallet ratio.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the exact-vs-textbook lean solve
// ------------------------------------------------------------------
const tomCS1 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'S1 — THE EXACT LEAN SOLVE, DRAWN', 11.5, c511.ink))
  const x0 = 110, y0 = 320, sx = 380 / 0.30, sy = 200 / 700
  const pt = (t: number, v: number): [number, number] => [x0 + t * sx, y0 - v * sy]
  g.push(tomCArrow(x0, y0, x0 + 410, y0, c511.mid, 1.8))
  g.push(tomCArrow(x0, y0, x0, y0 - 216, c511.mid, 1.8))
  g.push(tomCTxt(x0 + 424, y0 + 4, 'θ (rad)', 10, c511.mid, 'start'))
  for (const t of [0.1, 0.2, 0.3]) {
    g.push(tomCLine(pt(t, 0)[0], y0, pt(t, 0)[0], y0 + 5, c511.sep, 1.2))
    g.push(tomCTxt(pt(t, 0)[0], y0 + 18, String(t), 9, c511.mid))
  }
  // LHS: Wh*sin(t)
  const lhs: [number, number][] = []
  for (let k = 0; k <= 50; k++) { const t = k * 0.30 / 50; lhs.push(pt(t, 1373.4 * Math.sin(t))) }
  g.push(tomCPoly(lhs, c511.green, 2.6))
  g.push(tomCHalo(330, 108, 'righting: 1373.4·sin θ', 10.5, c511.green, 'start'))
  // RHS: 350*cos(t) + 20
  const rhs: [number, number][] = []
  for (let k = 0; k <= 50; k++) { const t = k * 0.30 / 50; rhs.push(pt(t, 350 * Math.cos(t) + 20)) }
  g.push(tomCPoly(rhs, c511.red, 2.6))
  g.push(tomCHalo(150, 96, 'tipping: 350·cos θ + 20', 10.5, c511.red, 'start'))
  // crossing
  const tex = 15.105601 * Math.PI / 180
  const p = pt(tex, 1373.4 * Math.sin(tex))
  g.push(tomCDot(p[0], p[1], c511.ink, 5.5))
  g.push(tomCHalo(p[0] + 12, p[1] - 10, 'crossing: θ_exact = 15.105601°', 10, c511.ink, 'start'))
  g.push(tomCHalo(p[0] + 12, p[1] + 6, '(textbook: 15.077764°)', 9.5, c511.mid, 'start'))
  g.push(tomCPill(400, 384, 'the lean is where the righting curve crosses the tipping curve — no small-angle apology needed', 11))
  return tomCSvg(800, 408, 'The exact lean solve: the righting curve of 1373.4 times sin theta crosses the tipping curve of 350 times cos theta plus 20 at theta equal to 15.105601 degrees, with the textbook small-angle answer of 15.077764 degrees marked beside it.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the price comparison ledger
// ------------------------------------------------------------------
const tomCS2 = (): string => {
  const g: string[] = []
  g.push(tomCTxt(400, 20, 'S2 — THE STABILIZER PRICE LEDGER', 11.5, c511.ink))
  g.push(tomCRect(40, 44, 720, 190, '#f8fafc', c511.sep, 1.4, 8))
  const rows: [string, string, string][] = [
    ['the ask', 'couple wanted', '6000 N·m'],
    ['ship rotor', 'I·ω = 290.4 × 125.663706', '36492.740264 → ωₚ = 0.164416'],
    ['aircraft rotor', 'I·ω = 12 × 314.159265', '3769.911180 → ωₚ = 1.591550'],
    ['the ratio', 'wallet ÷ wallet', 'EXACT — 9.680559...'],
  ]
  rows.forEach((r, i) => {
    g.push(tomCTxt(60, 80 + i * 40, r[0], 11, c511.ink, 'start'))
    g.push(tomCTxt(300, 80 + i * 40, r[1], 11, c511.mid, 'start'))
    g.push(tomCTxt(746, 80 + i * 40, r[2], 11, i === 3 ? c511.red : c511.tealInk, 'end', '700'))
  })
  g.push(tomCPill(400, 274, 'ωₚ = C/(I·ω): the walk is the ask divided by the wallet — big wallet, gentle walk', 11))
  g.push(tomCTxt(400, 314, 'this is the whole stabilizer craft: buy wallet, spend calm', 10, c511.ink))
  return tomCSvg(800, 338, 'The stabilizer price ledger: the 6000 newton-metre ask priced on the ship wallet of 36492.740264 gives a walk of 0.164416 radians per second, the aircraft wallet of 3769.911180 gives 1.591550, and their ratio is exactly the wallet ratio.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom903: Lesson = {
  id: 'tom-gyroscopic-stability-priced',
  number: '9.3',
  title: 'Gyroscopic Stability Priced',
  concepts: [
    'the disc on an arm',
    'the gravity couple',
    'the precession rate',
    'the spin-doubling law',
    'the forged-rotor law',
    'the two-wheeler lean',
    'the gyro share',
    'the nutation honesty',
  ],
  objectives: [
    'Solve the disc-on-arm toy for its walk rate ωₚ = C/(I·ω) so you can price any top-heavy gyroscope.',
    'Apply the spin-doubling and forged-rotor laws so you can predict walk rates without recomputing from scratch.',
    'Build the two-wheeler lean balance — exact and textbook — so you can compute the lean angle of any corner.',
    'Price a stabilizer ask across rotors so you can say which wallet walks which walk, and name the nutation honesty.',
  ],
  prerequisites: ['tom-ships-aircraft-turning-vehicles'],
  sources: ['eng-tm-ch09-gyro-ground', 'feynman-vol1-ch20-gyro', 'eng-tm-ch09-vehicle-register'],
  blocks: [
    { kind: 'para', text: 'Put a spinning top on the table. It should fall — gravity pulls its top sideways off its foot, the same way it pulls over a pencil standing on its point. But the top does not fall. It does something better: it WALKS. The tip sweeps a slow circle about the vertical, dignified and unhurried, and the faster you spun it, the lazier the walk. That walk is seat 9.1’s law wearing its favorite costume: the gravity couple steers the spin vector, and steering bills a couple — so instead of falling, the axis precesses. This seat prices the toy properly and then takes the pricing to the road. The toy: a disc of m = 6 kg at r = 0.15 m on an arm l = 0.35 m, spinning at 900 rpm. The road: a motorcycle and rider of m = 200 kg leaning through a 40 m curve at 36 km/h. Both obey the same sentence — the walk rate is the ask divided by the wallet, ωₚ = C/(I·ω) — and both carry one honest small-print we will read together at the end. Keep the sentence warm; it does all the work.' },
    { kind: 'figure', caption: 'fig 9.3.1 — the toy gyroscope: the disc (m = 6 kg, r = 0.15 m, I = 0.0675 EXACT kg·m², ω = 94.247780 rad·s⁻¹) on its 0.35 m arm; the gravity couple C = 20.601 EXACT N·m asks it to tip, and it walks instead at ωₚ = 3.238273 rad·s⁻¹ — T = 1.940289 s per lap.', svg: tomCF1() },
    { kind: 'heading', text: 'The toy gyroscope' },
    { kind: 'para', text: 'Build the register slowly, because every number earns its place. The disc: m = 6 kg, r = 0.15 m, so its inertia about the spin axis is I = ½·m·r² = ½·6·0.0225 = 0.0675 EXACT kg·m². The arm runs 0.35 m from the pivot to the disc. Gravity pulls the disc’s weight down at the arm’s end while the pivot pushes up at the other end — a force pair, offset, which is exactly what a couple is. Its size: C = m·g·l = 6 × 9.81 × 0.35 = 20.601 EXACT N·m. That is the ASK: the per-second bill for steering the spin axis downward. The refusal is the spin: at N = 900 rpm the disc hums at ω = 2π·900/60 = 94.247780 rad·s⁻¹, which is 30π EXACT, and the wallet is I·ω = 6.361725 kg·m²·s⁻¹ — 2.025π EXACT. Now seat 9.1’s sentence finishes the job: the walk rate is the ask over the wallet, ωₚ = C/(I·ω) = 20.601/6.361725 = 3.238273 rad·s⁻¹. The axis sweeps a full circle in T = 2π/3.238273 = 1.940289 s — about two seconds per lap, a gentle, very watchable waltz. In five-year-old words: the top is asked to fall every second, and it answers by strolling sideways every two seconds.' },
    { kind: 'callout', tone: 'definition', title: 'The precessional angular velocity, formally and in five-year-old words', text: 'A steady couple C applied to a rotor of inertia I spinning at ω about its axis produces a precession of that axis about the axis perpendicular to both, at the rate ωₚ = C/(I·ω) — the precessional angular velocity. In five-year-old words: the walk rate is the push divided by the hum. Push harder and it walks faster; hum faster or fatten the disc and it walks slower.' },
    { kind: 'para', text: 'Read the toy’s anatomy once more, because every part has a job and an exam question behind it. The PIVOT is the hinge the whole walk happens about — friction there is the enemy, which is why good gyroscopes ride on jewel bearings or air cushions. The ARM is the couple’s lever: the gravity couple is m·g·l, so the arm’s length l is literally the dial that sets how hard gravity asks — halve the arm and you halve the ask, and the walk slows with it. The DISC is the refusal: its inertia I = ½·m·r² grows with the square of the rim radius, which is why toy makers spend their metal at the rim, not the hub. And the SPIN is the tempo: at 900 rpm our disc hums ω = 94.247780 rad·s⁻¹ and refuses politely with a walk of 3.238273 rad·s⁻¹; at double the spin it would refuse twice as politely. Four parts, four dials: pivot friction, arm length, rim radius, spin speed. Every gyroscope you will ever meet — toy, instrument, or ship stabilizer — is these four dials wearing different clothes, and every gyroscopic exam question is one dial turned while you price the other three.' },
    { kind: 'heading', text: 'What the walk rate obeys' },
    { kind: 'para', text: 'The formula has three handles, and the register lets us pull each one honestly. First the small-print: the derivation assumes the walk to be the SLOW motion compared with the spin. Check it: ωₚ/ω = 3.238273/94.247780 = 0.034359 — about three and a half percent, comfortably under the five percent rule of thumb we banked in seat 9.1. The toy is honest territory for the formula. Second, the spin handle: double the speed to N = 1800 rpm — ω = 188.495559 rad·s⁻¹ — with the same gravity couple asking. The walk becomes ωₚ = 20.601/(0.0675 × 188.495559) = 1.619136 rad·s⁻¹, and that is EXACTLY half of 3.238273, because the only thing that changed is a factor of 2 in the denominator. Doubled spin, half the walk — the spin-doubling law, no rounding, no apology. Third, the inertia handle, which deserves its own heading because it is a design lesson in disguise.' },
    { kind: 'figure', caption: 'fig 9.3.2 — the walk-rate hyperbola: the same gravity couple of 20.601 EXACT N·m buys ωₚ = 3.238273 rad·s⁻¹ at 900 rpm and exactly half, 1.619136 rad·s⁻¹, at 1800 rpm — the spin-doubling law at engine precision.', svg: tomCF2() },
    { kind: 'para', text: 'The period deserves its own arithmetic, because exam papers love asking for it and it closes the loop on the toy’s show. One lap of the walk takes T = 2π/ωₚ = 2π/3.238273 = 1.940289 s — just under two seconds, which is exactly the stately pace a tabletop top seems to have. Push the spin to 1800 rpm and the lap doubles to 3.880578 s; the show slows down as the hum speeds up. There is a quiet comparison hiding here too: the walk is 3.238273 rad·s⁻¹ while the spin is 94.247780 rad·s⁻¹, so for every full lap of the walk (2π radians), the disc has spun 94.247780 × 1.940289 / (2π) = 29.06… times — call it twenty-nine revolutions per stroll. That ratio is the whole personality of a gyroscope in one number: the disc revs twenty-nine times while its axis merely circles once. In five-year-old words: the wheel does twenty-nine laps of humming for every one lap of wandering — and that lopsided ratio is why the wandering looks so calm.' },
    { kind: 'heading', text: 'The spin-doubling law' },
    { kind: 'para', text: 'It is worth one more paragraph of respect, because it is the quiet reason gyroscopic instruments work at all. The walk rate ωₚ = C/(I·ω) punishes every disturbance couple C with a walk INVERSELY proportional to the wallet I·ω. Cheap fidget gyros have thin wallets, so every stray touch sends them scurrying — that is the twitch you feel. Precision rotors and ship stabilizers buy fat wallets instead: heavy rims, high speeds. The SAME disturbance now buys a walk so slow the instrument reads steady. Nothing about the disturbance changed; only the price of walking it. And the doubling law makes the purchase predictable: double the spin and every disturbance walk halves, exactly, forever. When you meet an exam question that hands you a walk rate at one speed and asks for another, you do not need to recompute anything — the ratio of walks is the inverse ratio of spins, EXACT. Two seconds per lap at 900 rpm becomes one second per lap at 1800. The mathematics is a seesaw and it never lies.' },
    { kind: 'heading', text: 'The forged-rotor law' },
    { kind: 'para', text: 'Now the inertia handle, played as a design story. Take the SAME 6 kg of disc and forge it fatter: r = 0.20 m instead of 0.15 m. The inertia becomes I = ½·6·0.04 = 0.12 EXACT kg·m². Compare with the thin disc: 0.12/0.0675 = 16/9 = 1.777778 EXACT — moving the same mass outward multiplied the inertia by sixteen ninths, because inertia grows with the SQUARE of the radius. The gravity couple is unchanged (same mass, same arm, same gravity): still 20.601 EXACT N·m. So the new walk is ωₚ = 20.601/(0.12 × 94.247780) = 1.821528 rad·s⁻¹, and the ratio to the old walk is 1.821528/3.238273 = 9/16 EXACT — the inversion of the inertia ratio, as the formula promises. That is the forged-rotor law: inertia is bought at the rim, and every factor you add to I is the same factor removed from the walk. Flywheel designers, gyroscope designers and pottery-wheel makers all live inside this sentence. A fatter rim does not just store more energy; it changes the TEMPER of the whole machine — calmer under disturbance, slower to wander, harder to scare.' },
    { kind: 'figure', caption: 'fig 9.3.3 — the forged-rotor law: the same 6 kg at r = 0.20 m instead of 0.15 m carries I = 0.12 EXACT kg·m² (× 16/9 = 1.777778) and walks at ωₚ = 1.821528 rad·s⁻¹ — exactly × 9/16 of the thin disc’s walk.', svg: tomCF3() },
    { kind: 'heading', text: 'The two-wheeler lean' },
    { kind: 'para', text: 'Now the road. A motorcycle cornering is a gyroscope being steered — and a rider balancing three couples on one hinge. The register: machine plus rider m = 200 kg with the CG h = 0.7 m up; two wheels of I_w = 0.8 kg·m² each, radius r_w = 0.30 m; an engine rotor of I_E = 0.4 kg·m² on a 2:1 driveline spinning the SAME sense as the wheels; the corner at v = 10 m·s⁻¹ (36 km/h) on R = 40 m. The kinematics first: ωₚ = v/R = 10/40 = 0.25 EXACT rad·s⁻¹ and ω_w = v/r_w = 33.333333 rad·s⁻¹ — 100/3 EXACT. The gyro couples: wheels give 2 × 0.8 × 33.333333 × 0.25 = 13.333333 N·m; the engine at ω_E = 66.666667 rad·s⁻¹ (200/3 EXACT) gives 0.4 × 66.666667 × 0.25 = 6.666667 N·m; same sense, so they ADD to C_g = 20 EXACT N·m. The centrifugal side: F_c = m·v²/R = 500 EXACT N at CG height h = 0.7 m is a couple of F_c·h = 350 EXACT N·m tipping the machine OUT of the curve. And the righting side: the weight W = m·g with the CG leaned inward by h·sin θ gives a couple W·h·sin θ about the contact line — W·h = 200 × 9.81 × 0.7 = 1373.4 EXACT N·m at the vertical.' },
    { kind: 'para', text: 'Balance the three about the contact line and you have the lean equation: W·h·sin θ = F_c·h·cos θ + C_g — the righting grows with the sine of the lean, the tipping shrinks with its cosine (the CG leans toward the inside, shortening the centrifugal arm), and the gyro couple is a constant free-rider. Solve it EXACTLY — the engine walks the curve and finds the crossing at θ_exact = 15.105601°. The textbook shortcut drops the cos θ (small-angle style) and reads tan θ = v²/(gR) + C_g/(W·h) = 100/(9.81 × 40) + 20/1373.4 = 0.269404, giving θ_textbook = 15.077764°. The honest gap is 0.027837° — tiny here, because 15° is still smallish, but the exact solve is the one the examiner respects and the one our engine pins. Both numbers now live in the ledger; use the exact one, cite the textbook one, and never confuse them.' },
    { kind: 'figure', caption: 'fig 9.3.4 — the lean balance: the centrifugal couple 350 EXACT N·m and the gyro couple 20 EXACT N·m tip the machine out; the righting couple W·h·sin θ holds it in; the exact solve sets θ_exact = 15.105601° (textbook small-angle: 15.077764°).', svg: tomCF4() },
    { kind: 'para', text: 'One derivation detail in the lean balance deserves its own slow walk, because it is the step exam solutions most often fumble. WHY does the righting couple grow with sin θ while the tipping couple shrinks with cos θ? Picture the contact line — the line joining the two tire patches — as the hinge. The weight W acts straight down at the CG. When the machine leans by θ, the CG swings toward the inside of the curve, and its horizontal offset from the contact line is h·sin θ: that offset is the weight’s lever arm, so the righting moment is W·h·sin θ — zero when upright (no offset, no righting) and maximal when horizontal. The centrifugal side: the pseudo-force F_c pushes outward at the CG, height h above the ground; the moment arm about the contact line is h·cos θ — the HEIGHT measured perpendicular to the lean — so the tipping is F_c·h·cos θ, maximal upright and shrinking as the machine leans in. The two curves cross exactly once in the honest range, and the crossing IS the lean. Neither term is a shortcut; they are the same lever-arm geometry the statics chapters taught, wearing motion clothes.' },
    { kind: 'heading', text: 'The gyro share' },
    { kind: 'para', text: 'Look honestly at who is driving the lean. The demand is F_c·h + C_g = 350 + 20 = 370 N·m of tipping to be answered. The centrifugal couple supplies 350 of it — 94.6 percent. The gyroscopic couple supplies 20 — the fraction 20/370 = 2/37 EXACT = 0.054054, about five and a half percent. The lean of a cornering motorcycle is mostly the old friend from the dynamics chapters; the gyroscope is the quiet passenger adding its correct, signed share. So why do riders feel gyroscopics at all? Because steering inputs are FAST. Lean the machine slowly and the 2/37 share is all you see. Flick the bars and the front wheel’s spin vector is steered briskly — ωₚ spikes for a fraction of a second and the gyro couple briefly shouts; riders know this move as countersteering’s physical cousin. The steady-corner share and the flick-time shout are the same law at two different speeds of asking. Seat 9.2 told you cars whisper and ships shout; motorcycles live between — whispering in steady corners, shouting under the hands.' },
    { kind: 'figure', caption: 'fig 9.3.5 — who demands the lean: F_c·h = 350 EXACT (94.6%) against C_g = 20 EXACT (5.4%) — the fraction 2/37 EXACT = 0.054054; beside them, the textbook 15.077764° and the exact 15.105601° with the honest 0.027837° gap.', svg: tomCF5() },
    { kind: 'para', text: 'And what does the rider DO with the gyro whisper? The honest answer is: steer it. Push the right bar forward and the front wheel’s spin vector — pointing left along the axle — is steered about the steering head, a fast precession about a near-vertical axis. The reactive couple answers about the third axis and ROLLS the machine into the turn, the very lean the corner then asks it to hold. That is countersteering’s physics spine: the rider does not lean the bike first; the rider steers the spinning wheel briefly WRONG, and the gyroscopic reply leans the bike right. The same law then prices the steady state — once leaned, the 2/37 share holds the corner. Two gyroscopic jobs on one machine: the flick that leans, and the stroll that holds. Neither cancels the other; they are the same formula at two steering rates, and our register’s numbers price the steady one honestly while the flick stays a matter of feel and fast reflexes — a division of labor between the formula and the wrist that every rider lives without naming.' },
    { kind: 'heading', text: 'The stabilizer price' },
    { kind: 'para', text: 'One last pricing exercise ties the whole chapter together: put the SAME ask in front of two different wallets. The ask: a 6000 N·m couple wanting to steer a rotor. Wallet one, the ship stabilizer from seat 9.2: I·ω = 36492.740264 kg·m²·s⁻¹. It answers with a walk of ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹ — a lazy, dignified tilt. Wallet two, the aircraft rotor from the same seat: I·ω = 12 × 314.159265 = 3769.911180 kg·m²·s⁻¹. The same ask walks it at ωₚ = 6000/3769.911180 = 1.591550 rad·s⁻¹ — nearly ten times faster, a scramble beside the stroll. And the ratio between the walks is EXACTLY the ratio between the wallets, inverted: 36492.740264/3769.911180, no rounding anywhere, because the formula is a pure division. This is the whole stabilizer craft in one sentence: you cannot stop the ask, so you buy the wallet. Big wallet, gentle walk; small wallet, twitchy scramble. Ships buy multiton rotors for the same reason precision instruments buy dense little discs — both are purchasing calm at the price of spin.' },
    { kind: 'para', text: 'One more worked read of the stabilizer price, because the ratio deserves to be handled rather than admired. The ship wallet over the aircraft wallet: 36492.740264/3769.911180. Both are the products of clean registers — 290.4 × 40π against 12 × 100π — so the ratio is (290.4 × 40)/(12 × 100) = 11616/1200 = 9.68 exactly as a fraction: 242/25, to be precise about it. So the aircraft rotor walks 242/25 times as fast as the ship rotor under the same ask — nine and two-thirds times the scramble for the same push. That single fraction is the entire procurement argument for ship stabilizers: to get aircraft-rotor calm at sea you would need an aircraft-rotor walk of 0.164416 rad·s⁻¹ from a 12 kg·m² rotor, which means either nine and two-thirds of them mounted ganged, or one rotor nine and two-thirds times the wallet. The exam-sized lesson: when a question asks “how many times faster does the smaller rotor walk”, the answer is the wallet ratio, EXACT — and when a question asks “how would you make the small rotor calm”, the answer is buy wallet: more rim, more speed, or more rotors. The formula prices all three purchases identically, which is why one line of algebra can replace a whole procurement argument.' },
    { kind: 'figure', caption: 'fig 9.3.6 — the stabilizer price: the same 6000 N·m ask walks the ship rotor (wallet 36492.740264) at ωₚ = 0.164416 rad·s⁻¹ and the aircraft rotor (wallet 3769.911180) at ωₚ = 1.591550 rad·s⁻¹ — the ratio is exactly the wallet ratio.', svg: tomCF6() },
    { kind: 'heading', text: 'The nutation honesty' },
    { kind: 'para', text: 'And now the small-print we promised, because this book does not hide its seams. Everything this chapter computed — the walk rates, the leans, the prices — describes the MEAN motion: the smooth, steady precession the formula delivers when the geometry has settled. The real motion carries a ripple on top. A real top, released or nudged, WOBBLES about its mean walk — the axis nods slightly above and below the steady circle while it strolls. That wobble has a name: nutation. The Feynman Lectures, whose gyroscope chapter is banked in this chapter’s research ground, make the point with care: uniform precession is A solution of the motion equations — the solution the formula prices — but it is not the WHOLE motion; the general motion adds the wobble, and a suddenly released gyroscope famously moves SIDEWISE into its walk rather than falling into it, which no formula-only intuition predicts. For our register numbers the formula stands: ωₚ = 3.238273 rad·s⁻¹ is the honest MEAN walk. The engineer’s takeaway is two lines: design for the mean with the formula, and damp the wobble with the bearings — real stabilizer gimbals carry damping for exactly this reason. Formula for the mean, physics for the wobble, honesty for both — and the honest reader carries all three out of this chapter with the formula written large and the wobble written small beside it.' },
    { kind: 'para', text: 'The chapter closes with the design sentence this seat has been building toward, and it is worth writing in your own hand once. Stability is not a substance you add; it is a PRICE you pay in spin and inertia, and the formula sets the exchange rate: ωₚ = C/(I·ω). Every disturbance couple C is the market asking; every wallet I·ω is the machine answering; every walk rate ωₚ is the visible calm or twitch that results. Ship designers pay with multiton rotors, instrument makers with dense little discs spun fast, cyclist and motorcyclist cultures with technique that steers the wallet they were born with. And the honest fine print rides along twice: the formula assumes the walk is slow beside the spin (our toy: 0.034359 < 0.05), and the real motion carries nutation — the wobble about the mean that damping, not denial, handles. A steered vector always bills its couple. This chapter has priced that bill on ships, aircraft, cars, toys and riders; chapter 10 asks what happens when the bill is paid not steadily but RHYTHMICALLY — when machines are pushed and pulled at their own favorite tempos. That is the vibration story, and it is the last act of this book.' },
    { kind: 'para', text: 'A closing practical note ties the toy to the toolkit. Measure a real gyroscope’s walk and you can INVERT the formula to read its wallet: ωₚ = C/(I·ω) means I = C/(ω·ωₚ) — time the stroll, know the spin, know the weight and arm, and the inertia falls out without ever opening the rotor. That trick is how labs identify flywheels and how examiners build “find the inertia” questions; it works because every letter in this chapter’s formula is measurable from outside the spinning thing. The toy on the desk is not just a show — it is an instrument that measures itself, and a laboratory that fits in a backpack, and the cheapest inertia-measuring machine the physics department never had to buy.' },
    { kind: 'terms', items: [
      { term: 'The gravity couple', def: 'The couple C = m·g·l from the weight acting at the arm’s end against the pivot’s upward push — the top-heavy ask. In five-year-old words: the push that wants the top to fall.' },
      { term: 'The precessional angular velocity', def: 'The walk rate ωₚ = C/(I·ω) at which a steady couple turns the spin axis about the perpendicular axis. In five-year-old words: the stroll the top takes instead of falling.' },
      { term: 'The small-precession law', def: 'The formula’s honesty demand that the walk be slow beside the spin — here ωₚ/ω = 0.034359 < 0.05. In five-year-old words: the stroll must be much slower than the hum, or the math starts guessing.' },
      { term: 'The spin-doubling law', def: 'Fixed couple, doubled spin → the walk EXACTLY halves. In five-year-old words: hum twice as fast, stroll half as far.' },
      { term: 'The forged-rotor law', def: 'Same mass at bigger radius multiplies I by (r₂/r₁)² and divides the walk by the same factor — here 16/9 in, 9/16 out. In five-year-old words: inertia is bought at the rim, and the walk pays the bill inverted.' },
      { term: 'The lean balance', def: 'W·h·sin θ = F_c·h·cos θ + C_g — the three-couple balance that sets a cornering two-wheeler’s lean. In five-year-old words: the tug-of-war about the contact line.' },
      { term: 'Nutation', def: 'The wobble a real rotor carries about its mean precession — uniform precession is a solution, not the whole motion. In five-year-old words: the little nod riding on top of the stroll.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 9.3', items: [
      { q: 'The toy register: I = 0.0675 EXACT kg·m², ω = 94.247780 rad·s⁻¹, gravity couple C = 20.601 EXACT N·m. What is the walk rate?',
        options: ['0.069300 rad·s⁻¹', '3.238273 rad·s⁻¹', '6.361725 rad·s⁻¹', '20.601 rad·s⁻¹', '94.247780 rad·s⁻¹'],
        answer: 1,
        explain: 'ωₚ = C/(I·ω) = 20.601/6.361725 = 3.238273 rad·s⁻¹. Option c quotes the wallet I·ω as if it were a walk, option a divides by the spin alone, and the last two are the raw couple and the raw spin — none of them the division the formula asks for.' },
      { q: 'The same toy is re-spun from 900 rpm to 1800 rpm. The new walk rate is…',
        options: ['6.476546 rad·s⁻¹ — doubled', '3.238273 rad·s⁻¹ — unchanged', 'Impossible to say without re-deriving', '0.809568 rad·s⁻¹ — a quarter', '1.619136 rad·s⁻¹ — EXACTLY half'],
        answer: 4,
        explain: 'The spin-doubling law is exact: ωₚ = C/(I·ω) with only ω doubled gives exactly half the walk — 20.601/(0.0675 × 188.495559) = 1.619136 rad·s⁻¹. The engine pins the ratio at exactly 0.5, no rounding anywhere.' },
      { q: 'The same 6 kg is re-forged from r = 0.15 m to r = 0.20 m. What happens to inertia and walk?',
        options: ['I × 16/9 = 1.777778, walk × 9/16 — to 1.821528 rad·s⁻¹', 'I × 4/3, walk × 3/4', 'I doubles, walk halves', 'I and walk both double', 'Nothing — inertia does not care about radius'],
        answer: 0,
        explain: 'Inertia grows with the SQUARE of the radius: (0.20/0.15)² = 16/9 = 1.777778, so I = 0.12 EXACT kg·m², and the walk inverts by the same factor to ωₚ = 1.821528 rad·s⁻¹ — the forged-rotor law, engine-pinned both ways.' },
      { q: 'In the two-wheeler register, the gyro couple C_g = 20 EXACT N·m and the centrifugal couple F_c·h = 350 EXACT N·m. What share of the lean demand is the gyro couple?',
        options: ['350/370 = 0.945946 (94.6%)', '20/350 = 0.057143 (5.7%)', 'Half — the two couples are equal partners', '20/370 = 2/37 EXACT = 0.054054 (5.4%)', 'None — the gyro couple does not lean the machine'],
        answer: 3,
        explain: 'The total tipping demand is 350 + 20 = 370 N·m, and the gyro share is 20/370 = 2/37 EXACT = 0.054054. The 350/370 fraction is the CENTRIFUGAL share, and 20/350 compares against the wrong denominator — the demand includes both couples.' },
      { q: 'The exact lean solve for the register corner lands at θ_exact = 15.105601°. What does the textbook small-angle formula give, and how honest is the gap?',
        options: ['15.105601° — identical, always', '14.0° — the gap is over a degree', '16.5° — the shortcut overshoots', '15.077764° — the gap is 0.027837°, the honest price of dropping cos θ', 'The textbook formula cannot include the gyro couple at all'],
        answer: 3,
        explain: 'tan θ = v²/(gR) + C_g/(W·h) = 0.269404 gives θ_textbook = 15.077764°, and the exact solve W·h·sin θ = F_c·h·cos θ + C_g gives 15.105601° — the 0.027837° gap is the cos-correction the shortcut drops, engine-pinned at both ends.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 9.3', sets: [
      { level: 'L1', questions: [
        { q: 'Price the gravity couple of the toy register (m = 6 kg, l = 0.35 m, g = 9.81 m·s⁻²).',
          solution: [
            'Sol. The ask: C = m·g·l = 6 × 9.81 × 0.35.',
            'Now, 6 × 9.81 = 58.86; × 0.35 = 20.601 N·m.',
            'So, the gravity couple is 20.601 EXACT N·m — the per-second bill for steering the spin axis down.',
            'Hence every register number in this seat divides or multiplies from here.',
            '∴ C = 20.601 EXACT N·m.',
          ], answer: 'C = m·g·l = 20.601 EXACT N·m.' },
        { q: 'Compute the toy’s spin ω and wallet I·ω at N = 900 rpm (I = 0.0675 EXACT kg·m²).',
          solution: [
            'Sol. The spin: ω = 2π·900/60 = 94.247780 rad·s⁻¹ (= 30π EXACT).',
            'Now, the wallet: I·ω = 0.0675 × 94.247780 = 6.361725 kg·m²·s⁻¹ (= 2.025π EXACT).',
            'So, the wallet is the whole refusal — inertia times spin, one product.',
            'Hence the walk rate will be the ask over exactly this number.',
            '∴ ω = 94.247780 rad·s⁻¹; I·ω = 6.361725 kg·m²·s⁻¹.',
          ], answer: 'ω = 94.247780 rad·s⁻¹ (= 30π EXACT); I·ω = 6.361725 kg·m²·s⁻¹ (= 2.025π EXACT).' },
        { q: 'State the toy’s walk rate and its lap period.',
          solution: [
            'Sol. The walk: ωₚ = C/(I·ω) = 20.601/6.361725 = 3.238273 rad·s⁻¹.',
            'Now, the lap: T = 2π/ωₚ = 2π/3.238273 = 1.940289 s.',
            'So, the axis strolls a full circle in just under two seconds.',
            'Hence the show the top puts on is priced to the hundredth of a second.',
            '∴ ωₚ = 3.238273 rad·s⁻¹; T = 1.940289 s.',
          ], answer: 'ωₚ = 3.238273 rad·s⁻¹; T = 2π/ωₚ = 1.940289 s per lap.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Verify the small-precession law for the toy register.',
          solution: [
            'Sol. The ratio: ωₚ/ω = 3.238273/94.247780 = 0.034359.',
            'Now, the honesty bar from seat 9.1: the walk should sit under five percent of the spin.',
            'So, 0.034359 < 0.05 — the toy is honest territory for the formula.',
            'Hence every walk rate this chapter prices carries the small-print satisfied.',
            '∴ ωₚ/ω = 0.034359 < 0.05 — the small-precession law holds.',
          ], answer: 'ωₚ/ω = 3.238273/94.247780 = 0.034359 < 0.05 — the formula’s honesty demand is met.' },
        { q: 'A longer arm: the same disc on l = 0.50 m. Price the new gravity couple and walk rate.',
          solution: [
            'Sol. The new ask: C = 6 × 9.81 × 0.50 = 29.43 N·m.',
            'Now, the wallet is unchanged: I·ω = 6.361725 kg·m²·s⁻¹.',
            'So, the walk: ωₚ = 29.43/6.361725 = 4.626249 rad·s⁻¹.',
            'Hence a longer arm is a bigger ask — the stroll quickens in exact proportion (0.50/0.35 = 10/7).',
            '∴ C = 29.43 N·m; ωₚ = 4.626249 rad·s⁻¹.',
          ], answer: 'C = 29.43 N·m; ωₚ = 29.43/6.361725 = 4.626249 rad·s⁻¹ — the walk scales with the arm, exactly 10/7 of the register walk.', figures: [{ caption: 'the exact-vs-textbook lean solve drawn: the righting curve 1373.4·sin θ crossing the tipping curve 350·cos θ + 20 at 15.105601°', svg: tomCS1() }] },
        { q: 'Price the walk rate if the SAME gravity couple acts on the forged rotor (I = 0.12 EXACT kg·m², ω = 94.247780 rad·s⁻¹).',
          solution: [
            'Sol. The new wallet: I·ω = 0.12 × 94.247780 = 11.309734 kg·m²·s⁻¹.',
            'Now, the walk: ωₚ = 20.601/11.309734 = 1.821528 rad·s⁻¹.',
            'So, the ratio to the thin disc: 1.821528/3.238273 = 9/16 EXACT — the inversion of 16/9.',
            'Hence the forged-rotor law in one line: inertia ×16/9, walk ×9/16.',
            '∴ ωₚ = 1.821528 rad·s⁻¹ for the forged rotor.',
          ], answer: 'ωₚ = 20.601/11.309734 = 1.821528 rad·s⁻¹ — exactly 9/16 of the thin disc’s 3.238273.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Build the two-wheeler’s gyro couple: wheels (I_w = 0.8 ×2, ω_w = 33.333333) and engine (I_E = 0.4, ω_E = 66.666667), both at ωₚ = 0.25 EXACT, same sense.',
          solution: [
            'Sol. The wheels: C_wheels = 2 × 0.8 × 33.333333 × 0.25 = 13.333333 N·m.',
            'Now, the engine: C_engine = 0.4 × 66.666667 × 0.25 = 6.666667 N·m.',
            'So, same sense means ADD: C_g = 13.333333 + 6.666667 = 20 EXACT N·m.',
            'Hence the whole spinning driveline leans the machine with one clean twenty.',
            '∴ C_g = 20 EXACT N·m.',
          ], answer: 'C_wheels = 13.333333 N·m + C_engine = 6.666667 N·m, same sense, sum C_g = 20 EXACT N·m.' },
        { q: 'Price the two-wheeler’s centrifugal couple and the textbook lean (v = 10 m·s⁻¹, R = 40 m, m = 200 kg, h = 0.7 m).',
          solution: [
            'Sol. The force: F_c = m·v²/R = 200 × 100/40 = 500 EXACT N.',
            'Now, the couple: F_c·h = 500 × 0.7 = 350 EXACT N·m.',
            'So, the righting arm: W·h = 200 × 9.81 × 0.7 = 1373.4 EXACT N·m.',
            'Hence the textbook lean: tan θ = v²/(gR) + C_g/(W·h) = 0.254842 + 0.014562 = 0.269404 → θ_textbook = 15.077764°.',
            '∴ F_c·h = 350 EXACT N·m; θ_textbook = 15.077764°.',
          ], answer: 'F_c = 500 EXACT N; F_c·h = 350 EXACT N·m; tan θ = 0.269404 → θ_textbook = 15.077764°.' },
        { q: 'Solve the lean EXACTLY: W·h·sin θ = F_c·h·cos θ + C_g, and state the gap to the textbook answer.',
          solution: [
            'Sol. The equation: 1373.4·sin θ = 350·cos θ + 20.',
            'Now, the engine walks the curve and finds the single crossing: θ_exact = 15.105601°.',
            'So, the textbook small-angle gave 15.077764°.',
            'Hence the gap: 15.105601 − 15.077764 = 0.027837° — the honest price of dropping cos θ.',
            '∴ θ_exact = 15.105601°; gap 0.027837°.',
          ], answer: 'θ_exact = 15.105601°; the textbook 15.077764° under-prices the lean by 0.027837°.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The same corner at v = 20 m·s⁻¹ (R = 40 m): price the new gyro couple and the new textbook lean.',
          solution: [
            'Sol. Kinematics: ωₚ = 20/40 = 0.5 EXACT; ω_w = 20/0.30 = 66.666667 rad·s⁻¹.',
            'Now, the couples: C_wheels = 2 × 0.8 × 66.666667 × 0.5 = 53.333333 N·m; C_engine = 0.4 × 133.333333 × 0.5 = 26.666667 N·m; C_g = 80 EXACT N·m.',
            'So, the centrifugal: F_c = 200 × 400/40 = 2000 N; F_c·h = 1400 N·m; the demand 1400 + 80 = 1480 N·m.',
            'Hence the textbook lean: tan θ = 400/392.4 + 80/1373.4 = 1.019368 + 0.058251 = 1.077619 → θ_textbook = 47.125°.',
            '∴ C_g = 80 EXACT N·m; θ_textbook = 47.125° — double the speed, and the corner stops being gentle.',
          ], answer: 'C_g = 80 EXACT N·m at ωₚ = 0.5 EXACT; F_c·h = 1400 N·m; tan θ = 1.077619 → θ_textbook = 47.125°.' },
        { q: 'Price the 6000 N·m stabilizer ask on BOTH seat-9.2 rotors and verify the wallet ratio.',
          solution: [
            'Sol. The ship rotor: ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹.',
            'Now, the aircraft rotor: ωₚ = 6000/3769.911180 = 1.591550 rad·s⁻¹.',
            'So, the ratio: 1.591550/0.164416 = 36492.740264/3769.911180 EXACT — walk ratio = inverted wallet ratio.',
            'Hence the craft: the same ask, two tempers, one division.',
            '∴ 0.164416 vs 1.591550 rad·s⁻¹, ratio EXACTLY the wallet ratio.',
          ], answer: 'Ship: ωₚ = 0.164416 rad·s⁻¹; aircraft: ωₚ = 1.591550 rad·s⁻¹; the ratio is exactly I·ω(ship)/I·ω(aircraft) = 36492.740264/3769.911180.', figures: [{ caption: 'the stabilizer price ledger: the 6000 N·m ask priced on both seat-9.2 wallets, the ratio exact', svg: tomCS2() }] },
        { q: 'A toy uses a disc of m = 4 kg at r = 0.10 m on l = 0.30 m, spun at 1200 rpm. Price I, C and ωₚ.',
          solution: [
            'Sol. Inertia: I = ½·4·0.01 = 0.02 EXACT kg·m².',
            'Now, the ask: C = 4 × 9.81 × 0.30 = 11.772 N·m.',
            'So, the spin: ω = 2π·1200/60 = 125.663706 rad·s⁻¹; wallet I·ω = 2.513274 kg·m²·s⁻¹.',
            'Hence the walk: ωₚ = 11.772/2.513274 = 4.683880 rad·s⁻¹.',
            '∴ I = 0.02 EXACT kg·m²; C = 11.772 N·m; ωₚ = 4.683880 rad·s⁻¹ — a small, twitchy toy.',
          ], answer: 'I = 0.02 EXACT kg·m²; C = 11.772 N·m; ωₚ = 11.772/(0.02 × 125.663706) = 4.683880 rad·s⁻¹.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Two toys share one desk: toy A the register (I = 0.0675, ω = 94.247780, C = 20.601); toy B with I = 0.135 kg·m² (doubled), same spin, same arm. Price both walks and the ratio.',
          solution: [
            'Sol. Toy A: ωₚ = 20.601/6.361725 = 3.238273 rad·s⁻¹.',
            'Now, toy B: wallet 0.135 × 94.247780 = 12.723451 kg·m²·s⁻¹; walk ωₚ = 20.601/12.723451 = 1.619136 rad·s⁻¹.',
            'So, the ratio: 1.619136/3.238273 = 0.5 EXACT — doubled inertia, half the walk.',
            'Hence the desk shows the fat-spin law twice: by speed (the doubling law) and by rim (the forged law) — same inversion either way.',
            '∴ Toy A walks 3.238273; toy B walks 1.619136; ratio 0.5 EXACT.',
          ], answer: 'Toy A: 3.238273 rad·s⁻¹; toy B: 1.619136 rad·s⁻¹; the ratio is exactly 0.5 — the wallet doubled, the walk halved.' },
        { q: 'Essay: a rider flicks the bars briefly at high speed. Explain, with this chapter’s laws and no new numbers, why the SAME gyro couple that whispers in steady corners can shout during the flick.',
          solution: [
            'Sol. The couple is C_g = I·ω·ωₚ: it scales with the rate the spin vector is steered.',
            'Now, in a steady corner the steering is the slow ωₚ = v/R = 0.25 EXACT — a whisper worth 20 EXACT N·m, a 2/37 share.',
            'So, a bar flick steers the front wheel’s spin vector FAST: ωₚ spikes for a fraction of a second.',
            'Hence the same product I·ω·ωₚ spikes with it — the whisper becomes a shout, then fades as the flick ends.',
            '∴ Same law, two timescales: steady corners whisper at v/R, flicks shout at the flick rate — the riders’ countersteering feel is this formula under the hands.',
          ], answer: 'C_g = I·ω·ωₚ scales with the steering rate: steady corners steer at ωₚ = v/R (a 2/37 whisper), a bar flick steers the spin vector fast and the same product briefly shouts — one formula, two timescales.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the chapter as an examiner: state the three seats’ witnesses, the two honesties, and the book’s hand-off.',
          solution: [
            'Sol. Seat 9.1’s witness: the derivation — L steered by δθ bills C = I·ω·ωₚ (register 100.530965 N·m = 32π EXACT), active on the rotor, reactive on the frame, parallel → 0 EXACT.',
            'Now, seat 9.2’s witness: the registers — the ship’s roll-zero law and 5473.911040 N·m stabilizer (1742.4π EXACT), the aircraft’s 2261.946710 N·m, the car’s net −7.5 EXACT N·m with the 4290.5/1595.5 ledger and v_tip 22.147690 m·s⁻¹.',
            'So, seat 9.3’s witness: the prices — the toy’s ωₚ = 3.238273 rad·s⁻¹ with the exact doubling and 9/16 forged laws, the two-wheeler’s 2/37 gyro share and θ_exact = 15.105601°.',
            'Hence the two honesties: the small-precession law (ωₚ/ω = 0.034359 < 0.05) and nutation — the formula prices the mean walk, the wobble rides on top, and honest engineers damp what they cannot compute away.',
            '∴ The chapter closes: a steered vector always bills its couple — C = I·ω·ωₚ — and the bill lands on ships, aircraft, cars, toys and riders alike. The book hands to chapter 10, the vibrations: what happens when the walk is not steady at all.',
          ], answer: '9.1: C = I·ω·ωₚ derived (100.530965 N·m, 32π EXACT). 9.2: the ship/aircraft/car registers (5473.911040, 2261.946710, net −7.5 EXACT; ledger 4290.5/1595.5; v_tip 22.147690). 9.3: the toy at 3.238273 rad·s⁻¹, the 2/37 share, θ_exact = 15.105601°. Honesties: small-precession and nutation. On to chapter 10 — vibrations.' },
      ] },
    ] },
  ],
}

export default lessonTom903
