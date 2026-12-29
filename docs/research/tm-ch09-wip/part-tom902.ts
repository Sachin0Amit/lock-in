import type { Block, Lesson } from '../../../types'

// seat 9.2 (tom902), ENG RUN 52 — theory-of-machines ch.9 'The Gyroscopic Couple',
// lesson 'Ships, Aircraft and Turning Vehicles'. Born ELI5 (amendment 17): the
// docs/project/ELI5_PEDAGOGY.md voice carries the whole seat. Orchestrator
// direct-write on the banked spec (spec-tom902.md) after the swarm wave died empty
// three-for-three (the degraded-gateway law; the RUN 47-51 direct-write precedent).
// Every number rides scripts/pin_check_tm9.py (134 checks, 0 FAILURES — registers
// R9c + R9d + R9e + the S2e axis law + the S2c direction identity + the seated keys
// C6), at engine truth exactly, g = 9.81 m·s⁻².
// S2e THE AXIS LAW (engine cross products): a rotor spinning fore-aft (X): ROLLING
//   (precession ∥ X) → G = 0 EXACT; PITCHING (precession about transverse Y) → a
//   couple about the vertical Z of magnitude I·ω·ωₚ; STEERING (precession about
//   vertical Z) → a couple about the transverse Y of magnitude I·ω·ωₚ. Aircraft
//   propeller: pitch-up → a yaw couple; yaw → a pitch couple; same law.
// REGISTER R9c (the ship stabilizer): m = 480 kg, r = 1.10 m → I = 290.4 EXACT
//   kg·m². N = 1200 rpm → ω = 125.663706 rad·s⁻¹ (= 40π EXACT). L = 36492.740264
//   kg·m²·s⁻¹. ωₚ = 0.15 rad·s⁻¹ → G = 5473.911040 N·m (= 1742.4π EXACT). A 6000
//   N·m wave couple asks ωₚ = 0.164416 rad·s⁻¹ (easy range, < 0.2).
// REGISTER R9d (the aircraft): rotor I = 12 kg·m², ω = 314.159265 rad·s⁻¹ (3000
//   rpm), pitch rate ωₚ = 0.6 rad·s⁻¹ → G = 2261.946710 N·m; at ωₚ = 1.2 →
//   4523.893419 N·m (EXACTLY double).
// REGISTER R9e (the four-wheel vehicle): m = 1200 kg, I_w = 0.9 kg·m² per wheel
//   (×4), r_w = 0.30 m, track b = 1.5 m, CG height h = 0.6 m, engine rotor I_E =
//   2.0 kg·m² on a 2:1 driveline OPPOSITE the wheels, v = 15 m·s⁻¹ (54 km/h), R =
//   40 m. ωₚ = v/R = 0.375 EXACT. ω_w = 50 EXACT. C_w = 4·I_w·ω_w·ωₚ = 67.5 EXACT
//   N·m. ω_E = 100 EXACT. C_E = 75 EXACT N·m. Net in the wheels' press-outer
//   direction: C_w − C_E = −7.5 EXACT N·m (engine sense WINS → presses INNER).
//   F_c = 6750 EXACT N; F_c·h = 4050 EXACT N·m. W = 11772 EXACT N; static per wheel
//   2943 EXACT N; transfers gyro 2.5 EXACT / centrifugal 1350 EXACT N per wheel.
//   Outer 4290.5 N, inner 1595.5 N (sum = W/2 EXACT; inner grounded). Gyro share
//   2.5/1350 = 0.001852. Tip-limit: v²_tip = g·b·R/(2h) = 490.5 EXACT → v_tip =
//   22.147690 m·s⁻¹ = 79.731684 km·h⁻¹.
// S2c direction identity (engine): forward-rolling LEFT turn: L along +Y, ωₚ along
//   +Z → active on wheel −X, reactive on frame +X → the left/inner side rises, the
//   right/outer side presses (cross(X,Y) = Z).
// STUDY-NEVER-REPRODUCE absolute: our registers only; no book figure or example.

// ------------------------------------------------------------------
// helper family tomB — palette c510, font f510 (seat 9.2 only)
// ------------------------------------------------------------------
const c510 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff', sky: '#e0f2fe' }
const f510 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomBTxt = (x: number, y: number, s: string, size = 13, color = c510.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f510}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomBLine = (x1: number, y1: number, x2: number, y2: number, color = c510.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c510.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBDot = (x: number, y: number, color = c510.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomBArrow = (x1: number, y1: number, x2: number, y2: number, color = c510.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomBLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomBHalo = (x: number, y: number, s: string, size = 13, color = c510.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f510}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomBPoly = (pts: [number, number][], color = c510.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomBRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c510.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomBPill = (cx: number, cy: number, s: string, size = 11.5, color = c510.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c510.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f510}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomBBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c510.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f510}" font-size="11" fill="${c510.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the ship and its three motions
// ------------------------------------------------------------------
const tomBF1 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE SHIP REGISTER — THREE MOTIONS, ONE ROTOR, THREE ANSWERS', 11.5, c510.ink))
  // hull side view
  g.push(tomBPoly([[120, 240], [680, 240], [640, 300], [160, 300]], c510.panel, 2.4, c510.sky))
  g.push(tomBLine(150, 240, 650, 240, c510.teal, 2.4))
  g.push(tomBHalo(400, 230, 'the hull — the rotor spins FORE-AFT inside it (axis X along the ship)', 10.5, c510.tealInk))
  // rotor symbol
  g.push(tomBCirc(400, 268, 16, c510.white, c510.teal, 2.2))
  g.push(tomBArrow(400, 268, 424, 268, c510.teal, 2.2))
  g.push(tomBHalo(400, 292, 'rotor ω = 125.663706 rad·s⁻¹', 9.5, c510.tealInk))
  // roll: about the fore-aft axis itself
  g.push(tomBArrow(170, 150, 170, 200, c510.mid, 2))
  g.push(tomBArrow(630, 150, 630, 200, c510.mid, 2))
  g.push(tomBHalo(400, 92, 'ROLL — precession ∥ spin axis', 10.5, c510.ink))
  g.push(tomBHalo(400, 110, 'G = 0 EXACT — the axis turns about ITSELF', 10.5, c510.mid))
  // pitch: bow up/down, precession about the transverse axis → yaw couple
  g.push(tomBArrow(210, 180, 240, 150, c510.orange, 2.4))
  g.push(tomBArrow(590, 180, 560, 150, c510.orange, 2.4))
  g.push(tomBHalo(228, 140, 'PITCH', 10.5, c510.amber))
  g.push(tomBHalo(340, 130, 'bow rises / falls: couple about the VERTICAL → the ship yaws', 10, c510.amber, 'start'))
  // steer: yaw about the vertical → pitch couple
  g.push(tomBArrow(400, 330, 400, 366, c510.green, 2.4))
  g.push(tomBHalo(400, 384, 'STEER — turn about the vertical', 10.5, c510.green))
  g.push(tomBHalo(400, 402, 'couple about the TRANSVERSE axis → the bow pitches', 10, c510.green))
  g.push(tomBPill(400, 434, 'parallel → 0 EXACT; each perpendicular motion wakes a couple about the third axis', 11))
  return tomBSvg(800, 458, 'The ship register: the rotor spins fore-aft at 125.663706 radians per second, rolling turns the ship about that same axis so the gyroscopic couple is exactly zero, pitching the bow wakes a couple about the vertical axis that yaws the ship, and steering wakes a couple about the transverse axis that pitches the bow.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the stabilizer rotor in its gimbal
// ------------------------------------------------------------------
const tomBF2 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE STABILIZER REGISTER — A FAT ROTOR IN A GENTLE GIMBAL', 11.5, c510.ink))
  const cx = 240, cy = 220
  // gimbal frame
  g.push(tomBRect(cx - 150, cy - 110, 300, 220, 'none', c510.sep, 2))
  g.push(tomBHalo(cx, cy - 126, 'the gimbal frame (inside the hull)', 10, c510.mid))
  // the rotor disc
  g.push(tomBCirc(cx, cy, 84, c510.panel, c510.teal, 3))
  g.push(tomBCirc(cx, cy, 6, c510.teal))
  g.push(tomBHalo(cx, cy + 104, 'rotor: m = 480 kg, r = 1.10 m', 10.5, c510.tealInk))
  g.push(tomBHalo(cx, cy + 122, 'I = 290.4 EXACT kg·m²', 10.5, c510.tealInk))
  g.push(tomBHalo(cx, cy + 140, 'ω = 125.663706 rad·s⁻¹ (= 40π EXACT)', 10.5, c510.tealInk))
  // spin vector
  g.push(tomBArrow(cx, cy, cx + 96, cy, c510.teal, 3))
  g.push(tomBHalo(cx + 104, cy + 4, 'L = 36492.740264', 10, c510.teal, 'start'))
  // gimbal precession arrow
  g.push(tomBArrow(cx, cy, cx, cy - 84, c510.orange, 3))
  g.push(tomBHalo(cx - 10, cy - 92, 'ωₚ = 0.15 rad·s⁻¹', 10, c510.amber, 'end'))
  // result couple
  g.push(tomBCirc(cx + 130, cy - 70, 16, c510.white, c510.red, 2.2))
  g.push(tomBDot(cx + 130, cy - 70, c510.red, 5))
  g.push(tomBHalo(cx + 130, cy - 94, 'G = 5473.911040 N·m', 10.5, c510.red))
  g.push(tomBHalo(cx + 130, cy - 78, '(= 1742.4π EXACT)', 9.5, c510.red))
  // arithmetic panel
  g.push(tomBRect(440, 80, 330, 210, '#f8fafc', c510.sep, 1.4, 8))
  const rows: [string, string][] = [
    ['I = ½·m·r²', '290.4 EXACT kg·m²'],
    ['ω at 1200 rpm', '125.663706 rad·s⁻¹'],
    ['wallet I·ω', '36492.740264 kg·m²·s⁻¹'],
    ['G = I·ω·ωₚ', '5473.911040 N·m'],
    ['wave ask 6000 N·m', 'ωₚ = 0.164416 rad·s⁻¹'],
    ['honesty check', '0.164416 < 0.2 easy'],
  ]
  rows.forEach((r, i) => {
    g.push(tomBTxt(458, 112 + i * 30, r[0], 10.5, c510.ink, 'start'))
    g.push(tomBTxt(758, 112 + i * 30, r[1], 10.5, i >= 3 ? c510.red : c510.tealInk, 'end', '700'))
  })
  g.push(tomBPill(400, 404, 'the ship rolls; the rotor precesses; the reactive couple fights the roll — stability for the price of a spin', 11))
  return tomBSvg(800, 428, 'The stabilizer register: a rotor of 480 kilograms at 1.10 metre radius with inertia 290.4 exact kilogram metres squared spins at 125.663706 radians per second inside a gimbal; a gentle precession of 0.15 radians per second commands the stabilizing couple of 5473.911040 newton-metres, and a 6000 newton-metre wave couple would need only 0.164416 radians per second of gimbal walk.', g)
}

// ------------------------------------------------------------------
// body figure F3 — the aircraft register
// ------------------------------------------------------------------
const tomBF3 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE AIRCRAFT REGISTER — PITCH IN, YAW OUT', 11.5, c510.ink))
  // aircraft side profile
  g.push(tomBPoly([[140, 250], [560, 250], [600, 236], [660, 250], [560, 268], [140, 268]], c510.sky, 2.2, c510.sky))
  g.push(tomBPoly([[330, 250], [420, 250], [400, 170]], c510.panel, 2, c510.white))
  g.push(tomBCirc(120, 252, 22, c510.white, c510.teal, 2.6))
  g.push(tomBLine(120, 230, 120, 274, c510.teal, 2.2))
  g.push(tomBLine(98, 252, 142, 252, c510.teal, 2.2))
  g.push(tomBHalo(120, 296, 'propeller: I = 12 kg·m²', 10, c510.tealInk))
  g.push(tomBHalo(120, 312, 'ω = 314.159265 rad·s⁻¹', 10, c510.tealInk))
  // pitch input arrow
  g.push(tomBArrow(400, 150, 400, 108, c510.orange, 3))
  g.push(tomBHalo(400, 96, 'pilot pitches the nose UP at ωₚ = 0.6 rad·s⁻¹', 10.5, c510.amber))
  // yaw couple answer
  g.push(tomBArrow(520, 190, 580, 190, c510.red, 3))
  g.push(tomBArrow(160, 190, 100, 190, c510.red, 3))
  g.push(tomBHalo(400, 196, 'the reactive couple YAWS the nose', 10.5, c510.red))
  g.push(tomBHalo(400, 212, 'G = 2261.946710 N·m', 10.5, c510.red))
  g.push(tomBHalo(400, 228, 'at ωₚ = 1.2 it doubles: 4523.893419 N·m', 10, c510.red))
  g.push(tomBPill(400, 352, 'the propeller spins fore-aft; pitching steers it; the bill arrives as a yaw — every time', 11))
  g.push(tomBTxt(400, 392, 'yaw the aircraft instead and the bill arrives as a pitch — same law, swapped axes', 10, c510.ink))
  g.push(tomBTxt(400, 412, 'this is why control feel in big piston aircraft was famously stubborn', 10, c510.mid))
  return tomBSvg(800, 436, 'The aircraft register: a propeller of inertia 12 kilogram metres squared spinning at 314.159265 radians per second, pitched up at 0.6 radians per second, answers with a reactive yaw couple of 2261.946710 newton-metres that doubles to 4523.893419 at double the pitch rate.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the four-wheel plan view
// ------------------------------------------------------------------
const tomBF4 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE FOUR-WHEEL REGISTER — LEFT TURN AT R = 40 m, v = 15 m·s⁻¹', 11.5, c510.ink))
  const cx = 330, cy = 250
  // the turn arc (fitted inside the viewBox)
  g.push(tomBCirc(190, 220, 150, 'none', c510.sep, 1.6, '6 5'))
  g.push(tomBDot(190, 220, c510.mid, 4))
  g.push(tomBHalo(194, 408, 'center of the turn', 10.5, c510.mid, 'start'))
  g.push(tomBHalo(190, 92, 'R = 40 m', 10.5, c510.mid))
  // the car plan view
  g.push(tomBRect(cx - 90, cy - 45, 180, 90, c510.panel, c510.ink, 2.2, 10))
  // wheels
  const wheel = (wx: number, wy: number, name: string) => {
    g.push(tomBRect(wx - 9, wy - 20, 18, 40, c510.white, c510.teal, 2.4, 4))
    g.push(tomBHalo(wx, wy + 34, name, 10.5, c510.tealInk))
  }
  wheel(cx - 90, cy - 30, 'left/inner')
  wheel(cx - 90, cy + 30, 'right/outer')
  wheel(cx + 90, cy - 30, 'left/inner')
  wheel(cx + 90, cy + 30, 'right/outer')
  g.push(tomBHalo(cx, cy - 6, 'm = 1200 kg, b = 1.5 m', 9.8, c510.ink))
  g.push(tomBHalo(cx, cy + 12, 'h = 0.6 m, v = 15 m·s⁻¹', 9.8, c510.ink))
  // spin axes: wheels spin about the transverse axis (pointing left)
  g.push(tomBArrow(cx - 100, cy - 30, cx - 130, cy - 30, c510.teal, 2.2))
  g.push(tomBArrow(cx - 100, cy + 30, cx - 130, cy + 30, c510.teal, 2.2))
  g.push(tomBHalo(cx - 122, cy - 44, 'wheel spin axes →', 10.5, c510.tealInk, 'end'))
  // the two couple bars
  g.push(tomBArrow(cx + 160, cy - 20, cx + 160, cy - 60, c510.amber, 2.6))
  g.push(tomBHalo(cx + 172, cy - 58, 'C_w = 67.5 EXACT N·m (wheels)', 10.5, c510.amber, 'start'))
  g.push(tomBArrow(cx + 160, cy + 20, cx + 160, cy + 60, c510.orange, 2.6))
  g.push(tomBHalo(cx + 172, cy + 58, 'C_E = 75 EXACT N·m (engine, opposite)', 10.5, c510.amber, 'start'))
  g.push(tomBPill(400, 372, 'opposite senses: 67.5 − 75 = −7.5 EXACT — the ENGINE sense wins, pressing the INNER wheels', 11))
  g.push(tomBTxt(480, 430, 'the couples act about the longitudinal axis: they trade load between inner and outer wheels', 10, c510.ink))
  return tomBSvg(800, 454, 'The four-wheel register in plan view: the car of 1200 kilograms takes a left turn of 40 metre radius at 15 metres per second, its four wheels carry a gyroscopic couple of 67.5 exact newton-metres and its engine rotor on the 2 to 1 driveline carries 75 exact newton-metres the opposite way, leaving a net couple of minus 7.5 exact newton-metres that presses the inner wheels.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the wheel-load ledger
// ------------------------------------------------------------------
const tomBF5 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE LOAD LEDGER — WHAT EACH WHEEL CARRIES IN THE TURN', 11.5, c510.ink))
  const y0 = 330, sy = 240 / 5000
  const LIGHT = (c: string): boolean => c === '#fca5a5' || c === '#fecaca' || c === '#f8fafc'
  const bar = (x: number, w: number, segs: [number, string, string][], top: string) => {
    let y = y0
    for (const [v, color, tag] of segs) {
      const h = v * sy
      y -= h
      g.push(tomBRect(x, y, w, h, color, 'none'))
      if (v > 400) g.push(tomBTxt(x + w / 2, y + h / 2 + 4, tag, 10.5, LIGHT(color) ? c510.ink : c510.white))
      else if (v > 0) g.push(tomBTxt(x + w + 6, y + h / 2 + 4, tag, 10.5, c510.ink, 'start'))
    }
    g.push(tomBHalo(x + w / 2, y - 10, top, 10.5, c510.red))
  }
  g.push(tomBLine(90, y0, 710, y0, c510.mid, 1.8))
  for (const v of [1000, 2000, 3000, 4000, 5000]) {
    g.push(tomBLine(85, y0 - v * sy, 90, y0 - v * sy, c510.sep, 1.2))
    g.push(tomBTxt(80, y0 - v * sy + 3, String(v), 9, c510.mid, 'end'))
  }
  g.push(tomBTxt(80, y0 - 5000 * sy - 8, 'N', 10, c510.mid, 'end'))
  // static / outer / inner bars
  bar(150, 90, [[2943, c510.teal, 'static 2943']], '2943.0 N')
  g.push(tomBTxt(195, y0 + 22, 'static', 10, c510.ink))
  bar(340, 90, [[2943, c510.teal, ''], [1350, c510.amber, 'centrifugal +1350'], [-2.5 + 2.5, c510.orange, ''], [2.5, c510.red, 'gyro −2.5']], '4290.5 N outer')
  g.push(tomBTxt(385, y0 + 22, 'outer wheel', 10, c510.ink))
  bar(530, 90, [[1595.5, c510.teal, 'static − transfers'], [1350, '#fca5a5', '−1350'], [2.5, '#fecaca', '+2.5']], '1595.5 N inner')
  g.push(tomBTxt(575, y0 + 22, 'inner wheel', 10, c510.ink))
  g.push(tomBPill(400, 60, 'outer 2943 + 1350 − 2.5 = 4290.5 N · inner 2943 − 1350 + 2.5 = 1595.5 N · sum = W/2 EXACT', 11))
  g.push(tomBTxt(400, 402, 'the gyro share of the transfer is 2.5/1350 = 0.001852 — a whisper beside the centrifugal shout', 10, c510.ink))
  g.push(tomBTxt(400, 424, 'but the whisper has a SIGN, and on ships and aircraft the whisper is the whole song', 10, c510.mid))
  return tomBSvg(800, 448, 'The load ledger: the static load per wheel is 2943 newtons; in the turn the outer wheel carries 4290.5 newtons after gaining 1350 from the centrifugal couple and losing 2.5 to the net gyroscopic couple, while the inner wheel is left at 1595.5 newtons — the gyro share of the transfer is only 0.185 percent.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the tip-limit map
// ------------------------------------------------------------------
const tomBF6 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'THE TIP-LIMIT MAP — WHERE THIS CAR STOPS BEING SAFE', 11.5, c510.ink))
  const x0 = 120, y0 = 330, sx = 340 / 30, sy = 240 / 40
  const pt = (v: number, R: number): [number, number] => [x0 + v * sx, y0 - R * sy]
  g.push(tomBArrow(x0, y0, x0 + 370, y0, c510.mid, 1.8))
  g.push(tomBArrow(x0, y0, x0, y0 - 258, c510.mid, 1.8))
  g.push(tomBTxt(x0 + 384, y0 + 4, 'v (m·s⁻¹)', 10, c510.mid, 'start'))
  g.push(tomBTxt(x0 - 12, y0 - 264, 'R (m)', 10, c510.mid, 'end'))
  for (const v of [5, 10, 15, 20, 25]) {
    g.push(tomBLine(pt(v, 0)[0], y0, pt(v, 0)[0], y0 + 5, c510.sep, 1.2))
    g.push(tomBTxt(pt(v, 0)[0], y0 + 18, String(v), 9, c510.mid))
  }
  for (const R of [10, 20, 30, 40]) {
    g.push(tomBLine(x0 - 5, y0 - R * sy, x0, y0 - R * sy, c510.sep, 1.2))
    g.push(tomBTxt(x0 - 10, y0 - R * sy + 3, String(R), 9, c510.mid, 'end'))
  }
  // tip curve: v_tip = sqrt(g*b*R/(2h)), R in metres
  const pts: [number, number][] = []
  for (let k = 0; k <= 40; k++) {
    const R = 2 + (k * 38) / 40
    const v = Math.sqrt((9.81 * 1.5 * R) / (2 * 0.6))
    pts.push(pt(v, R))
  }
  g.push(tomBPoly(pts, c510.red, 2.6))
  g.push(tomBHalo(430, 96, 'the tip line: inner load = 0', 10.5, c510.red, 'start'))
  g.push(tomBHalo(430, 112, 'v_tip = √(g·b·R/(2h))', 10, c510.red, 'start'))
  g.push(tomBHalo(430, 128, 'at R = 40 m: 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹', 10, c510.red, 'start'))
  // our operating point
  const p = pt(15, 40)
  g.push(tomBDot(p[0], p[1], c510.teal, 5.5))
  g.push(tomBHalo(p[0] + 10, p[1] + 14, 'our turn: 15 m·s⁻¹ at R = 40', 10, c510.tealInk, 'start'))
  g.push(tomBHalo(p[0] + 10, p[1] + 30, 'inner wheel still at 1595.5 N', 10, c510.tealInk, 'start'))
  g.push(tomBPill(400, 398, 'inside the line the car holds; ON the line the inner wheel lands at 0; past it, physics wins', 11))
  return tomBSvg(800, 422, 'The tip-limit map: for the register car the tip line runs as the square root of g times track times radius over twice the CG height, reaching 22.147690 metres per second at a 40 metre radius, while our 15 metre per second turn sits safely inside with the inner wheel still carrying 1595.5 newtons.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the direction identity panel
// ------------------------------------------------------------------
const tomBS1 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'S1 — THE DIRECTION IDENTITY: WHY A LEFT TURN PRESSES THE OUTER WHEELS', 11.5, c510.ink))
  g.push(tomBRect(40, 44, 720, 220, '#f8fafc', c510.sep, 1.4, 8))
  const steps: [string, string][] = [
    ['1. the wheel rolls forward', 'L points LEFT (+Y): L = I_w·ω_w'],
    ['2. the turn is a left one', 'ωₚ points UP (+Z): ωₚ = v/R'],
    ['3. active couple on the wheel', 'ωₚ × L = Z × Y = −X (rearward)'],
    ['4. reactive couple on the frame', '+X (forward), same I·ω·ωₚ'],
    ['5. rotate about +X', 'left side (+Y) rises toward up (+Z)'],
    ['6. the verdict', 'left/INNER rises · right/OUTER presses'],
  ]
  steps.forEach((s, i) => {
    const x = 62 + (i % 2) * 360, y = 84 + Math.floor(i / 2) * 62
    g.push(tomBRect(x - 14, y - 26, 340, 48, c510.white, i >= 4 ? c510.red : c510.teal, 1.6, 6))
    g.push(tomBTxt(x, y - 6, s[0], 10.5, c510.ink, 'start'))
    g.push(tomBTxt(x, y + 12, s[1], 10.5, i >= 4 ? c510.red : c510.tealInk, 'start', '700'))
  })
  g.push(tomBPill(400, 300, 'the cross product does the arguing; the identity cross(X, Y) = Z closes the case', 11))
  g.push(tomBTxt(400, 340, 'spin the wheels the OTHER way (a reverse gear mid-turn) and every sense flips — the table is honest', 10, c510.mid))
  return tomBSvg(800, 364, 'The direction identity panel: the forward-rolling left turn points the wheel momentum left and the precession up, the cross product gives the active couple rearward on the wheel, the reactive couple forward on the frame, and rotating about the forward axis lifts the left inner side so the right outer wheels are pressed.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the engine-sense cancellation panel
// ------------------------------------------------------------------
const tomBS2 = (): string => {
  const g: string[] = []
  g.push(tomBTxt(400, 20, 'S2 — THE ENGINE-SENSE CANCELLATION: 67.5 − 75 = −7.5 EXACT', 11.5, c510.ink))
  const y0 = 300, sy = 160 / 80
  g.push(tomBLine(100, y0, 640, y0, c510.mid, 1.6))
  // wheels bar (presses outer)
  g.push(tomBRect(140, y0 - 67.5 * sy, 110, 67.5 * sy, c510.amber, 'none'))
  g.push(tomBHalo(195, y0 - 67.5 * sy - 10, 'C_w = 67.5 EXACT', 10.5, c510.amber))
  g.push(tomBHalo(195, y0 + 22, 'wheels → press OUTER', 10, c510.ink))
  // engine bar (opposite)
  g.push(tomBRect(330, y0 - 75 * sy, 110, 75 * sy, c510.orange, 'none'))
  g.push(tomBHalo(385, y0 - 75 * sy - 10, 'C_E = 75 EXACT', 10.5, c510.orange))
  g.push(tomBHalo(385, y0 + 22, 'engine → press INNER', 10, c510.ink))
  // net bar
  g.push(tomBRect(520, y0, 110, 7.5 * sy, c510.red, 'none'))
  g.push(tomBHalo(575, y0 + 22, 'net 7.5 N·m', 10.5, c510.red))
  g.push(tomBHalo(575, y0 - 16, 'engine wins by 7.5', 10.5, c510.red))
  g.push(tomBPill(400, 84, 'same axis, opposite senses: the net is the DIFFERENCE — and 7.5 N·m over 2b = 3.0 m is 2.5 N per wheel', 11))
  g.push(tomBTxt(400, 358, 'per-wheel transfers: gyro |7.5|/3.0 = 2.5 N · centrifugal 4050/3.0 = 1350 N — the ledger closes to 4290.5 / 1595.5', 10, c510.ink))
  return tomBSvg(800, 382, 'The engine-sense cancellation panel: the wheels press the outer side with 67.5 exact newton-metres and the engine presses the inner side with 75 exact newton-metres, so the net 7.5 newton-metres follows the engine sense, amounting to 2.5 newtons per wheel against the centrifugal 1350.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom902: Lesson = {
  id: 'tom-ships-aircraft-turning-vehicles',
  number: '9.2',
  title: 'Ships, Aircraft and Turning Vehicles',
  concepts: [
    'the ship register',
    'the roll-zero law',
    'the pitching couple',
    'the aircraft register',
    'the gyroscopic couple of the wheels',
    'the engine-sense cancellation',
    'the inner and outer wheel loads',
    'the tip-limit speed',
  ],
  objectives: [
    'Read the ship and aircraft registers off the axis law so you can name the direction of every reactive couple.',
    'Price a ship stabilizer and an aircraft rotor with C = I·ω·ωₚ so you can solve any register numerical.',
    'Build the four-wheel load ledger — wheels, engine sense, centrifugal couple — so you can compute inner and outer wheel loads.',
    'Locate the tip-limit speed v_tip = √(g·b·R/(2h)) so you can say exactly where a vehicle stops being safe.',
  ],
  prerequisites: ['tom-gyroscopic-couple-derived'],
  sources: ['eng-tm-ch09-gyro-ground', 'eng-tm-ch09-vehicle-register', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Seat 9.1 gave you the law: steer a spin vector and a couple arrives — C = I·ω·ωₚ, active on the rotor, reactive on the frame. This seat is where the reactive couple goes to work, because the frame is never innocent. It is a ship hull, an aircraft fuselage, a car body. Each one carries spinning iron, and each one is constantly being steered by waves, controls or curves. So each one keeps receiving couples it did not ask for. The ships got there first: by the 1910s, ocean liners carried multi-ton spinning rotors whose whole JOB was to be steered — the roll of the wave precesses the rotor, and the reactive couple pushes back against the roll. The aircraft met the same law with its propeller. The car meets it every corner. One formula, three machines. Our registers: a stabilizer rotor of I = 290.4 EXACT kg·m² spinning at ω = 125.663706 rad·s⁻¹, an aircraft propeller of I = 12 kg·m² at ω = 314.159265 rad·s⁻¹, and a 1200 kg car on a 40 m curve. Keep the formula warm. Everything here is bookkeeping with it.' },
    { kind: 'figure', caption: 'fig 9.2.1 — the ship register: the rotor spins fore-aft, so ROLL gives G = 0 EXACT (the axis precesses about itself), PITCH wakes a couple about the vertical that yaws the ship, and STEERING wakes a couple about the transverse axis that pitches the bow.', svg: tomBF1() },
    { kind: 'heading', text: 'The ship register' },
    { kind: 'para', text: 'Put a heavy rotor inside a ship with its spin axis running FORE-AFT, from bow to stern — that was the classic stabilizer mounting, and it fixes the whole register. Now let the sea move the ship and count the motions. ROLLING is the ship rocking side to side: the hull rotates about the fore-aft axis. But that axis IS the spin axis. The precession is parallel to the spin, the cross product is the cross product of a vector with itself, and G = 0 EXACT. The roll steers nothing. In five-year-old words: you cannot bend an arrow by spinning it about its own tail. PITCHING is the bow rising and falling: the hull rotates about the TRANSVERSE axis, perpendicular to the spin. Now the spin vector is being genuinely steered, and the reactive couple arrives about the third perpendicular — the VERTICAL axis. A couple about the vertical axis is a YAW: the bow swings sideways. That is the register: pitch in, yaw out. And STEERING — the ship turning a bend — precesses the rotor about the VERTICAL axis, so the reactive couple arrives about the transverse axis and PITCHES the bow. Three motions, three answers, one table.' },
    { kind: 'callout', tone: 'theorem', title: 'The axis law, formally and in five-year-old words', text: 'For a rotor with spin axis ŝ and momentum L = I·ω along ŝ: a precession of the axis about any axis PARALLEL to ŝ gives a gyroscopic couple of 0 EXACT; a precession about an axis PERPENDICULAR to ŝ gives a reactive couple of magnitude I·ω·ωₚ about the third perpendicular axis, with sense fixed by the cross product of the precession vector into the momentum vector. In five-year-old words: spinning about your own tail costs nothing; being steered across your tail bills you about whichever axis is left over.' },
    { kind: 'para', text: 'Before the numbers, one more sentence about WHY the ship register mattered enough to fill engineering halls. A rolling ship is a hospital of problems: cargo shifts, passengers sicken, masts stress, and in the worst sea the roll builds until capsizing becomes a real conversation. Early designers tried weighting the hull low, then adding bilge keels, and both helped — but neither could FIGHT the roll actively. The stabilizer could. Its rotor sat in a gimbal frame whose axis crossed the ship; every degree of roll tilted the spinning rotor about that cross-axis, the precession woke the reactive couple of exactly I·ω·ωₚ, and the couple pushed back on the hull AGAINST the roll that caused it. The disturbance fed its own opponent. The crew only had to keep the rotor spinning and the gimbal oiled — and by the nineteen-twenties, ships carried rotors heavier than a family car for exactly this job. Our register carries that idea at honest scale: I = 290.4 EXACT kg·m² of fight, bought at 1200 rpm.' },
    { kind: 'heading', text: 'The stabilizer priced' },
    { kind: 'para', text: 'Now the numbers, and they are the register’s pride. The stabilizer rotor: m = 480 kg, r = 1.10 m, so I = ½·m·r² = ½·480·1.21 = 290.4 EXACT kg·m². It spins at N = 1200 rpm: ω = 2π·1200/60 = 125.663706 rad·s⁻¹, which is 40π EXACT — register numbers close cleanly on purpose. The wallet I·ω = 36492.740264 kg·m²·s⁻¹ is enormous, and that is the design point: seat 9.1’s fat-spin law said big wallets walk lazily. The gimbal lets the rotor’s axis tilt at ωₚ = 0.15 rad·s⁻¹, and the couple that buys is G = I·ω·ωₚ = 290.4 × 125.663706 × 0.15 = 5473.911040 N·m — which is 1742.4π EXACT. Over five kilonewton-metres of fight, from one spinning disc, just by tipping its axis gently. Price the sea the same way: a wave couple of 6000 N·m asks ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹ of gimbal walk — well under 0.2, an easy mechanical ask. The stabilizer works because the ship’s roll DOES precess the rotor about a perpendicular axis (the gimbal axis), and the reactive couple shoves back on the hull against the roll. The roll wakes the fight; the rotor wins it by being fat and fast.' },
    { kind: 'figure', caption: 'fig 9.2.2 — the stabilizer register: I = 290.4 EXACT kg·m² at ω = 125.663706 rad·s⁻¹ (= 40π EXACT) walking its gimbal at ωₚ = 0.15 rad·s⁻¹ commands G = 5473.911040 N·m (= 1742.4π EXACT); a 6000 N·m wave ask costs only ωₚ = 0.164416 rad·s⁻¹.', svg: tomBF2() },
    { kind: 'para', text: 'Now price the sea’s side of the bargain too, because the exam always asks both directions. A wave couple of 6000 N·m rolls the hull and asks the rotor to absorb it; the gimbal must walk at ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹ — a slow, easy tilt, under a sixth of a radian every second, well within what a bearing can deliver all day. Reverse the question and the answer is the same formula read backward: given the gimbal walk the frame allows, the stabilizer can COMMAND G = I·ω·ωₚ — at 0.15 rad·s⁻¹ that is 5473.911040 N·m of ready fight. Notice the honest proportion: a 6000 N·m wave and a 5473.9 N·m stabilizer are the same order of fight. That is not a coincidence; it is sizing. The designer picked rotor mass, radius and speed until I·ω·ωₚ at a sensible gimbal walk matched the wave couples the route’s weather promised. In five-year-old words: you cannot stop the ocean from pushing, so you build a wheel strong enough to push back — and the formula tells you exactly how strong.' },
    { kind: 'heading', text: 'The aircraft register' },
    { kind: 'para', text: 'The aircraft carries the same law on its nose. The propeller (or the turbine’s spinning stages) has its axis fore-aft — the spin axis. When the pilot PITCHES the aircraft, the nose rotates about the transverse axis, steering the propeller’s momentum vector, and the reactive couple arrives about the vertical axis: the nose YAWS. When the pilot YAWS, the bill arrives as a PITCH. Our register: a propeller of I = 12 kg·m² spinning at ω = 314.159265 rad·s⁻¹ (3000 rpm), pitched at ωₚ = 0.6 rad·s⁻¹. The couple is G = I·ω·ωₚ = 12 × 314.159265 × 0.6 = 2261.946710 N·m. That is a real, muscular twist on the airframe — and it scales brutally: double the pitch rate to ωₚ = 1.2 rad·s⁻¹ and the couple doubles exactly to 4523.893419 N·m. Historic piston aircraft with heavy propellers made pilots feel this directly: an abrupt pitch input came back as a sideways shove, and the compensation had to be flown in. The modern lesson is design, not drama: light, well-balanced rotors and gentle control rates keep the whisper a whisper. The law itself never relaxes.' },
    { kind: 'figure', caption: 'fig 9.2.3 — the aircraft register: I = 12 kg·m² at ω = 314.159265 rad·s⁻¹ pitched at ωₚ = 0.6 rad·s⁻¹ answers with a yaw couple of G = 2261.946710 N·m; at ωₚ = 1.2 it is exactly 4523.893419 N·m.', svg: tomBF3() },
    { kind: 'para', text: 'The same cross-product table answers the sense questions that pilots and drivers actually ask. Reverse the propeller’s spin — a pusher configuration, or a counter-rotating pair — and every couple flips sense with it: pitch-up now yaws the nose the OTHER way. Mount TWO propellers spinning opposite ways, as the big interwar bombers did, and the reactive couples CANCEL each other in the frame: the aircraft feels no net gyroscopic yaw from its propellers at all, each engine billing the other’s bill. That is the same bookkeeping our car will use when its engine spins against its wheels. And the magnitudes stack linearly: two identical propellers pitching together bill twice the single-propeller couple, canceling sense or not depending on their spins. Every one of these statements is the one formula plus the cross product — no new physics, just honest arithmetic about which vectors point which way. When you meet a “which direction” exam question, draw the three axes, mark the spin and the precession, and let the third axis tell you the couple. The table does the remembering; you do the drawing.' },
    { kind: 'heading', text: 'The four-wheel vehicle' },
    { kind: 'para', text: 'The car is the trickiest register because the spin axes have moved. The wheels spin about TRANSVERSE axles (pointing across the car), and the turn precesses them about the VERTICAL axis. Perpendicular axes — so a couple wakes, about the third perpendicular: the LONGITUDINAL axis, fore-aft. A couple about the fore-aft axis trades load between the LEFT and RIGHT wheels — inner and outer in the turn — not between front and rear. That is the first bookkeeping fact. Now price it. Our register car: m = 1200 kg, four wheels of I_w = 0.9 kg·m² each, wheel radius r_w = 0.30 m, track b = 1.5 m, CG height h = 0.6 m, turning at v = 15 m·s⁻¹ (54 km/h) on R = 40 m. The precession is ωₚ = v/R = 0.375 EXACT rad·s⁻¹. The wheels spin at ω_w = v/r_w = 50 EXACT rad·s⁻¹. All four together: C_w = 4·I_w·ω_w·ωₚ = 4 × 0.9 × 50 × 0.375 = 67.5 EXACT N·m. Small. Now the engine: our driveline mounts TRANSVERSE (as front-wheel-drive cars do) with I_E = 2.0 kg·m² on a 2:1 ratio, so ω_E = 100 EXACT rad·s⁻¹ and C_E = I_E·ω_E·ωₚ = 2.0 × 100 × 0.375 = 75 EXACT N·m — and it spins OPPOSITE the wheels, so its couple presses the opposite side. The net couple in the wheels’ press-outer direction is C_w − C_E = −7.5 EXACT N·m: the ENGINE sense wins, and the net gyroscopic couple presses the INNER wheels.' },
    { kind: 'para', text: 'Which side is which? Follow the engine’s cross products, because signs are bookkeeping and bookkeeping is marks. Forward-rolling wheels on a LEFT turn: the wheel momentum points LEFT (+Y), the precession points UP (+Z), the active couple on the wheels is ωₚ × L = Z × Y = −X (rearward), and the reactive couple on the frame is +X (forward). Rotating about +X carries the left side (+Y) toward up (+Z): the LEFT side rises. In a left turn the left wheels are the INNER wheels. So the net reactive couple lifts the inner side — with our numbers, by 7.5 N·m of engine-sense fight against the wheels’ 67.5. The identity cross(X, Y) = Z closes the argument; fig S1 in the exercises walks it step by step. Reverse the gear mid-turn and every sense flips — the table is honest, the physics never picks favorites.' },
    { kind: 'figure', caption: 'fig 9.2.4 — the four-wheel register in plan view: C_w = 67.5 EXACT N·m from the wheels against C_E = 75 EXACT N·m from the opposite-sense engine; net −7.5 EXACT N·m, engine sense, pressing the inner wheels.', svg: tomBF4() },
    { kind: 'heading', text: 'The load ledger' },
    { kind: 'para', text: 'Now the full ledger, because the gyroscopic couple is only one of the two movers in a turn. The second is the centrifugal couple. The car at v = 15 m·s⁻¹ on R = 40 m carries F_c = m·v²/R = 1200 × 225/40 = 6750 EXACT N of outward pseudo-force at the CG, balanced by road friction at ground level — a couple of F_c·h = 6750 × 0.6 = 4050 EXACT N·m pressing the OUTER wheels. Split each couple across the track: a couple C over wheel lines b apart gives C/b per line, C/(2b) per wheel. Centrifugal: 4050/(2 × 1.5) = 1350 EXACT N per wheel, onto the outer pair, off the inner pair. Gyroscopic: |−7.5|/(2 × 1.5) = 2.5 EXACT N per wheel — engine sense, onto the inner, off the outer. Static load per wheel: W/4 = 1200 × 9.81/4 = 2943 EXACT N. The ledger: OUTER wheel = 2943 + 1350 − 2.5 = 4290.5 N. INNER wheel = 2943 − 1350 + 2.5 = 1595.5 N. Sum = 5886 N = W/2 EXACT — the ledger closes. And look at the proportions honestly: the gyro share of the transfer is 2.5/1350 = 0.001852 — under two parts in a thousand. On cars, gyroscopics is a whisper beside the centrifugal shout. Its SIGN still matters in fine vehicle dynamics, and on ships and aircraft the same formula shouts instead. The formula does not care which machine carries it.' },
    { kind: 'figure', caption: 'fig 9.2.5 — the load ledger: static 2943 EXACT N per wheel; outer 2943 + 1350 − 2.5 = 4290.5 N, inner 2943 − 1350 + 2.5 = 1595.5 N, sum = W/2 EXACT; the gyro share of the transfer is 0.001852.', svg: tomBF5() },
    { kind: 'para', text: 'One honest paragraph on the two load-transfer books, because exam papers love to ask which wheel gets pressed by WHICH effect. Book one is the CENTRIFUGAL book: the pseudo-force at the CG and the road’s friction at the tires form the couple F_c·h — in our register 6750 EXACT N at h = 0.6 m, worth 4050 EXACT N·m pressing the OUTER wheels. Book two is the GYROSCOPIC book: the spinning wheels and driveline steered by the turn, worth C_w − C_E = −7.5 EXACT N·m after the engine’s cancellation — a couple about the same longitudinal axis, with its own small signed share. Both books close on the same pair of wheel lines, and the LEDGER adds them per wheel: static 2943 EXACT, then the transfers. The weight W = 1200 × 9.81 = 11772 EXACT N divides four ways; the outer wheel ends at 2943 + 1350 − 2.5 = 4290.5 N and the inner at 2943 − 1350 + 2.5 = 1595.5 N. If you can rebuild those two lines from the two books — force-times-height and I·ω·ωₚ — you can rebuild any four-wheel answer in the exam hall.' },
    { kind: 'heading', text: 'The tip-limit speed' },
    { kind: 'para', text: 'The ledger’s inner number invites the last question: how fast before the inner wheel lands at ZERO and the car rolls? Set the inner load to nothing: the centrifugal couple must eat the whole restoring couple W·b/2. Balance: F_c·h = W·b/2 → m·v²·h/R = m·g·b/2 → v² = g·b·R/(2h). Our car: v² = 9.81 × 1.5 × 40/(2 × 0.6) = 9.81 × 1.5 × 40/1.2 = 490.5 EXACT m²·s⁻², so v_tip = √490.5 = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹. At that speed on that curve, the inner wheels carry nothing and the outer pair holds everything; a hair faster and physics does not negotiate. Our register turn at 15 m·s⁻¹ sits comfortably inside — inner wheel still at 1595.5 N, more than half its static share. The exam version of this question is always the same shape: compute v_tip, compare with the given speed, and state whether the vehicle holds. You now own every piece: the couples, the transfers, the balance, and the honest knowledge that the gyroscopic whisper rides inside the answer with its own small, correct sign.' },
    { kind: 'para', text: 'The tip-limit formula deserves a design reading, not just an exam reading, because every factor in it is a decision somebody made. v²_tip = g·b·R/(2h): wider track b raises the limit, lower CG h raises the limit, gentler curve R raises the limit — and gravity sets the scale no engineer can touch. Our car: b = 1.5 m and h = 0.6 m give the 490.5 EXACT m²·s⁻² at R = 40 m, hence v_tip = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹. Sports cars widen the track and drop the engine; loaded trucks do the opposite, and their tip lines fall accordingly — the formula prices every loading decision honestly. And notice what the formula does NOT contain: no spin speeds, no inertias, no gyroscopic terms. The tip line is a pure force-couple balance; the gyroscopic whisper rides INSIDE the margins, shifting the ledger by its signed 2.5 N per wheel and never by the line itself. In five-year-old words: the track and the CG decide where the cliff is; the spinning parts only lean you a little toward or away from it on the way.' },
    { kind: 'figure', caption: 'fig 9.2.6 — the tip-limit map: v_tip = √(g·b·R/(2h)) draws the line where the inner load dies; our 15 m·s⁻¹ at R = 40 m sits inside it, and at R = 40 m the line itself is 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹.', svg: tomBF6() },
    { kind: 'para', text: 'A final word on the register’s own bookkeeping honesty, because this chapter keeps its ledgers in public. Every number you have read — the 67.5 EXACT wheel couple, the 75 EXACT engine couple, the −7.5 EXACT net, the 2943 EXACT static share, the 4290.5 and 1595.5 N wheel loads, the 490.5 EXACT m²·s⁻² of tip-limit square, the 22.147690 m·s⁻¹ — was computed by the pin engine at double precision BEFORE any of this prose was written, and the chapter verifier re-runs the engine against the shipped text every time the library packs. That is why the prose can say EXACT with a straight face: 4 × 0.9 × 50 × 0.375 closes to the last digit, 4050/(2 × 1.5) closes to 1350, and 2943 + 1350 − 2.5 sums back to W/2 with nothing left over. When you sit the exam, give your own answers the same treatment: substitute your result back into the ledger and check that the wheel loads sum to the axle weight and that both couples land on the same axis before they add. A ledger that closes is the difference between an answer and an opinion — and that closing habit, more than any single formula, is what this chapter hopes you keep.' },
    { kind: 'para', text: 'Where does the designer actually PUT all this? The stabilizer rotor rode low and central in the hull, its gimbal bearings passing the couple into the frame structure, with a brake to lock it in calm water and a motor to bring it up to speed before weather arrived. Everything in this seat is that one machine priced honestly: I from the rim geometry, ω from the drive, ωₚ from the sea’s impatience, G from their product. Keep the machine in your head as the register’s picture and the formula will never feel abstract again.' },
    { kind: 'example', title: 'Pricing the four-wheel ledger', steps: [
      'Sol. The kinematics first: ωₚ = v/R = 15/40 = 0.375 EXACT rad·s⁻¹ and ω_w = v/r_w = 15/0.30 = 50 EXACT rad·s⁻¹.',
      'Now, the wheels: C_w = 4·I_w·ω_w·ωₚ = 4 × 0.9 × 50 × 0.375 = 67.5 EXACT N·m, pressing the outer wheels.',
      'So, the engine: ω_E = 2·ω_w = 100 EXACT rad·s⁻¹ and C_E = 2.0 × 100 × 0.375 = 75 EXACT N·m, opposite sense, pressing the inner wheels.',
      'Hence the net: C_w − C_E = −7.5 EXACT N·m — engine sense — worth |7.5|/(2 × 1.5) = 2.5 N per wheel onto the inner pair.',
      'Now, the centrifugal couple: F_c = 1200 × 15²/40 = 6750 EXACT N, F_c·h = 4050 EXACT N·m, worth 4050/3.0 = 1350 N per wheel onto the outer pair.',
      'So, the ledger: outer = 2943 + 1350 − 2.5 = 4290.5 N; inner = 2943 − 1350 + 2.5 = 1595.5 N; sum = W/2 EXACT.',
      '∴ Outer 4290.5 N, inner 1595.5 N — grounded both, gyro share 0.001852, tip-limit speed 22.147690 m·s⁻¹.',
    ], answer: 'C_w = 67.5 EXACT, C_E = 75 EXACT, net −7.5 EXACT N·m; transfers 2.5 N (gyro) and 1350 N (centrifugal) per wheel; outer 4290.5 N, inner 1595.5 N; v_tip = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹.' },
    { kind: 'terms', items: [
      { term: 'The ship register', def: 'The table of a fore-aft-spinning rotor’s answers: roll → 0, pitch → yaw couple, steer → pitch couple. In five-year-old words: the ship’s three wiggles, each with its own bill.' },
      { term: 'The roll-zero law', def: 'Precession about an axis parallel to the spin axis gives G = 0 EXACT. In five-year-old words: you cannot bend an arrow by twirling it about its own tail.' },
      { term: 'The stabilizer couple', def: 'The reactive couple G = I·ω·ωₚ a ship rotor delivers against the roll that precesses it. In five-year-old words: the fat spinning disc fighting the wave back.' },
      { term: 'The yaw-on-pitch law', def: 'Pitching an aircraft steers its fore-aft rotor and the reactive couple yaws the nose; yawing pitches it. In five-year-old words: push the nose, get shoved sideways.' },
      { term: 'The gyroscopic couple of the wheels', def: 'C_w = 4·I_w·ω_w·ωₚ for four identical wheels — a couple about the car’s longitudinal axis. In five-year-old words: the corner steers the wheels, the wheels lean the car.' },
      { term: 'The engine-sense cancellation', def: 'An engine rotor spinning opposite the wheels subtracts its couple from theirs; the net follows the bigger sense. In five-year-old words: two fighters on one rope — the stronger one’s side moves.' },
      { term: 'The tip-limit speed', def: 'The speed v_tip = √(g·b·R/(2h)) at which the centrifugal couple consumes the whole restoring couple and the inner wheels carry zero. In five-year-old words: the last speed the curve forgives.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 9.2', items: [
      { q: 'A ship’s stabilizer rotor spins fore-aft. The ship ROLLS about that same fore-aft axis. What gyroscopic couple wakes?',
        options: ['A couple about the vertical axis', 'A couple about the transverse axis', 'A couple equal to I·ω·ωₚ about the roll axis', 'G = 0 EXACT — parallel precession couples nothing', 'It depends on the roll rate’s sign'],
        answer: 3,
        explain: 'The axis law is a cross product: precession parallel to the spin axis gives exactly zero. Rolling twirls the rotor about its own spin axis, so no direction change of the momentum vector is ever billed — G = 0 EXACT, the roll-zero law.' },
      { q: 'The stabilizer register: I = 290.4 EXACT kg·m², ω = 125.663706 rad·s⁻¹, gimbal walk ωₚ = 0.15 rad·s⁻¹. What couple commands?',
        options: ['36492.740264 N·m', '5473.911040 N·m (= 1742.4π EXACT)', '290.4 N·m', '1256.637061 N·m', '8220.866560 N·m'],
        answer: 1,
        explain: 'G = I·ω·ωₚ = 290.4 × 125.663706 × 0.15 = 5473.911040 N·m, exactly 1742.4π. Option a is the wallet I·ω alone, and the others misprice the product by factors of 1.5 or drop ωₚ entirely.' },
      { q: 'The aircraft propeller (I = 12 kg·m², ω = 314.159265 rad·s⁻¹) is pitched at ωₚ = 0.6 rad·s⁻¹. If the pitch rate doubles to 1.2 rad·s⁻¹, the reactive yaw couple becomes…',
        options: ['1130.973355 N·m — half', '2261.946710 N·m — unchanged', '3392.920065 N·m — one and a half times', '4523.893419 N·m — exactly double', '9047.786838 N·m — quadruple'],
        answer: 3,
        explain: 'The couple is LINEAR in ωₚ: G = I·ω·ωₚ = 12 × 314.159265 × 1.2 = 4523.893419 N·m, exactly double the register 2261.946710. No square, no surprise — the engine pins the ratio at exactly 2.' },
      { q: 'In the four-wheel register, the wheels carry C_w = 67.5 EXACT N·m pressing the outer wheels and the opposite-sense engine carries C_E = 75 EXACT N·m. What does the NET couple do?',
        options: ['Presses the outer wheels with 142.5 N·m', 'Nothing — the couples cancel completely', 'Lifts the front of the car', 'Presses the outer wheels with 7.5 EXACT N·m', 'Presses the INNER wheels with 7.5 EXACT N·m — the engine sense wins'],
        answer: 4,
        explain: 'Same axis, opposite senses: the net is the difference C_w − C_E = −7.5 EXACT N·m, so the ENGINE sense wins and the net couple presses the INNER wheels — worth 7.5/(2 × 1.5) = 2.5 N per wheel onto the inner pair.' },
      { q: 'The register car (b = 1.5 m, h = 0.6 m) on R = 40 m: what is the tip-limit speed v_tip?',
        options: ['15.0 m·s⁻¹ — the turn speed itself', '19.8 m·s⁻¹', '22.147690 m·s⁻¹ (= 79.731684 km·h⁻¹)', '31.3 m·s⁻¹', '44.3 m·s⁻¹'],
        answer: 2,
        explain: 'v² = g·b·R/(2h) = 9.81 × 1.5 × 40/1.2 = 490.5 EXACT, so v_tip = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹. At that speed the inner wheel load reaches zero; our 15 m·s⁻¹ sits safely inside with 1595.5 N still on the inner pair.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 9.2', sets: [
      { level: 'L1', questions: [
        { q: 'State the ship register’s three answers for a fore-aft rotor: roll, pitch, steer.',
          solution: [
            'Sol. ROLL: precession about the fore-aft axis — PARALLEL to the spin — gives G = 0 EXACT.',
            'Now, PITCH: precession about the transverse axis is perpendicular, so a couple of magnitude I·ω·ωₚ wakes about the VERTICAL axis — the ship yaws.',
            'So, STEER: precession about the vertical wakes a couple of I·ω·ωₚ about the TRANSVERSE axis — the bow pitches.',
            'Hence the table is one cross product read three ways: parallel → zero, each perpendicular motion → the third axis.',
            '∴ Roll 0 EXACT; pitch → yaw; steer → pitch.',
          ], answer: 'ROLL → G = 0 EXACT; PITCH → reactive couple about the vertical (yaw); STEER → reactive couple about the transverse axis (pitch).' },
        { q: 'Compute the stabilizer wallet I·ω and the couple at ωₚ = 0.15 rad·s⁻¹ (register R9c).',
          solution: [
            'Sol. Inertia: I = ½·480·1.10² = 290.4 EXACT kg·m².',
            'Now, the spin: ω = 2π·1200/60 = 125.663706 rad·s⁻¹ (= 40π EXACT).',
            'So, the wallet: I·ω = 290.4 × 125.663706 = 36492.740264 kg·m²·s⁻¹.',
            'Hence the couple: G = 36492.740264 × 0.15 = 5473.911040 N·m (= 1742.4π EXACT).',
            '∴ Wallet 36492.740264; G = 5473.911040 N·m.',
          ], answer: 'I·ω = 36492.740264 kg·m²·s⁻¹; G = I·ω·ωₚ = 5473.911040 N·m (= 1742.4π EXACT).' },
        { q: 'A 6000 N·m wave couple acts on the register stabilizer. What gimbal walk does it demand?',
          solution: [
            'Sol. Invert the law: ωₚ = C/(I·ω) = 6000/36492.740264.',
            'Now, 6000/36492.740264 = 0.164416 rad·s⁻¹.',
            'So, the ask is a slow, gentle gimbal tilt — under 0.2 rad·s⁻¹, mechanically easy.',
            'Hence the stabilizer’s promise: big wallets turn frightening wave couples into lazy walks.',
            '∴ ωₚ = 0.164416 rad·s⁻¹ for the 6000 N·m ask.',
          ], answer: 'ωₚ = 6000/36492.740264 = 0.164416 rad·s⁻¹ — an easy gimbal ask for the register rotor.' },
      ] },
      { level: 'L2', questions: [
        { q: 'An aircraft propeller of I = 12 kg·m² spins at ω = 314.159265 rad·s⁻¹ and the aircraft yaws at ωₚ = 0.4 rad·s⁻¹. Which couple wakes and how big is it?',
          solution: [
            'Sol. Yaw is precession about the VERTICAL axis; the spin axis is fore-aft — perpendicular axes, so a couple wakes.',
            'Now, the third perpendicular is the transverse axis: the couple PITCHES the nose.',
            'So, the size: G = I·ω·ωₚ = 12 × 314.159265 × 0.4 = 1507.964472 N·m.',
            'Hence yaw in, pitch out — the register’s swapped case, priced.',
            '∴ A pitching couple of 1507.964472 N·m about the transverse axis.',
          ], answer: 'A pitching couple about the transverse axis: G = 12 × 314.159265 × 0.4 = 1507.964472 N·m.' },
        { q: 'The register car: verify ωₚ and ω_w at v = 15 m·s⁻¹, R = 40 m, r_w = 0.30 m, and price C_w.',
          solution: [
            'Sol. The precession: ωₚ = v/R = 15/40 = 0.375 EXACT rad·s⁻¹.',
            'Now, the wheel spin: ω_w = v/r_w = 15/0.30 = 50 EXACT rad·s⁻¹.',
            'So, the four-wheel couple: C_w = 4·I_w·ω_w·ωₚ = 4 × 0.9 × 50 × 0.375.',
            'Hence C_w = 180 × 0.375 = 67.5 EXACT N·m — the wheels press the outer side with it.',
            '∴ ωₚ = 0.375 EXACT, ω_w = 50 EXACT, C_w = 67.5 EXACT N·m.',
          ], answer: 'ωₚ = 0.375 EXACT rad·s⁻¹; ω_w = 50 EXACT rad·s⁻¹; C_w = 4·I_w·ω_w·ωₚ = 67.5 EXACT N·m.' },
        { q: 'The register engine: I_E = 2.0 kg·m² at 2:1 (ω_E = 100 EXACT rad·s⁻¹) spinning OPPOSITE the wheels. Price C_E and the net couple.',
          solution: [
            'Sol. The engine couple: C_E = I_E·ω_E·ωₚ = 2.0 × 100 × 0.375 = 75 EXACT N·m.',
            'Now, opposite sense: its couple presses the INNER wheels while the wheels’ 67.5 presses the OUTER.',
            'So, the net in the wheels’ press-outer direction: C_w − C_E = 67.5 − 75 = −7.5 EXACT N·m.',
            'Hence the engine sense WINS by 7.5 N·m: the net gyroscopic couple presses the inner wheels.',
            '∴ C_E = 75 EXACT N·m; net −7.5 EXACT N·m, engine sense.',
          ], answer: 'C_E = 75 EXACT N·m; net = C_w − C_E = −7.5 EXACT N·m — the engine sense wins and presses the inner wheels.', figures: [{ caption: 'the engine-sense cancellation drawn: 67.5 presses outer, 75 presses inner, the net 7.5 follows the engine sense at 2.5 N per wheel', svg: tomBS2() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Build the load ledger: static per wheel, centrifugal transfer per wheel, gyro transfer per wheel, and the final outer/inner loads.',
          solution: [
            'Sol. Static: W/4 = 1200 × 9.81/4 = 2943 EXACT N per wheel.',
            'Now, the centrifugal couple: F_c = 6750 EXACT N at h = 0.6 m gives F_c·h = 4050 EXACT N·m, worth 4050/(2 × 1.5) = 1350 EXACT N per wheel onto the OUTER pair.',
            'So, the gyro couple: net |7.5|/(2 × 1.5) = 2.5 EXACT N per wheel onto the INNER pair (engine sense).',
            'Hence the ledger: outer = 2943 + 1350 − 2.5 = 4290.5 N; inner = 2943 − 1350 + 2.5 = 1595.5 N.',
            '∴ Outer 4290.5 N, inner 1595.5 N; the sum is W/2 EXACT and the ledger closes.',
          ], answer: 'Static 2943 EXACT N; transfers 1350 EXACT N (centrifugal, outer) and 2.5 EXACT N (gyro, inner); outer 4290.5 N, inner 1595.5 N, sum = W/2 EXACT.' },
        { q: 'Show the direction identity: forward-rolling wheels, LEFT turn — which side rises and why?',
          solution: [
            'Sol. The wheel momentum points LEFT (+Y); the left-turn precession points UP (+Z).',
            'Now, the active couple on the wheels: ωₚ × L = Z × Y = −X, rearward — the wheels take −X·G.',
            'So, the frame takes the reaction: +X·G, forward-pointing.',
            'Hence rotation about +X carries the left side (+Y) toward up (+Z): the LEFT/INNER side rises, the RIGHT/OUTER side presses.',
            '∴ Left turn, forward rolling: inner rises by the net couple, outer presses — cross(X, Y) = Z closes it.',
          ], answer: 'L = +Y, ωₚ = +Z → active −X on the wheels, reactive +X on the frame → the left/inner side rises and the right/outer side presses; the identity cross(X, Y) = Z.', figures: [{ caption: 'the direction identity panel: the six-step cross-product walk from rolling wheel to pressed outer wheels', svg: tomBS1() }] },
        { q: 'The gyro share of the register transfer is 2.5/1350. State it as a decimal and explain why ships still bother with gyroscopics.',
          solution: [
            'Sol. The share: 2.5/1350 = 0.001852 — about 0.185 percent of the centrifugal transfer.',
            'Now, on the CAR the centrifugal couple exists: the ground pushes at the tires and the CG rides high.',
            'So, on a SHIP in roll, the wave couple acts directly on the rotor’s gimbal — there is no bigger centrifugal shout to hide the whisper.',
            'Hence the same formula is a whisper on tarmac and a shout at sea: the machine decides the proportions.',
            '∴ Share 0.001852 on the car; the register machine, not the law, sets the scale.',
          ], answer: '2.5/1350 = 0.001852 (0.185 percent); cars drown gyroscopics under the centrifugal couple, while ships and aircraft meet the couple head-on, where it is the whole show.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Derive the tip-limit speed from the inner-load-zero balance and price it for the register car.',
          solution: [
            'Sol. The inner wheel lands at zero when the centrifugal couple eats the whole restoring couple: F_c·h = W·b/2.',
            'Now, substitute F_c = m·v²/R and W = m·g: m·v²·h/R = m·g·b/2 → v² = g·b·R/(2h).',
            'So, the register numbers: v² = 9.81 × 1.5 × 40/(2 × 0.6) = 490.5 EXACT m²·s⁻².',
            'Hence v_tip = √490.5 = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹.',
            '∴ v_tip = 22.147690 m·s⁻¹ — beyond it, the outer pair holds everything and physics does not negotiate.',
          ], answer: 'v_tip = √(g·b·R/(2h)) = √490.5 = 22.147690 m·s⁻¹ = 79.731684 km·h⁻¹ for the register car at R = 40 m.' },
        { q: 'A designer flips the driveline sense so the engine spins the SAME way as the wheels. Rebuild the net couple and the inner/outer ledger.',
          solution: [
            'Sol. Same sense: the engine’s 75 EXACT N·m now presses the OUTER wheels alongside the wheels’ 67.5 EXACT.',
            'Now, the net gyroscopic couple: 67.5 + 75 = 142.5 EXACT N·m pressing outer.',
            'So, the per-wheel gyro transfer: 142.5/3.0 = 47.5 N per wheel onto the OUTER pair.',
            'Hence the ledger: outer = 2943 + 1350 + 47.5 = 4340.5 N; inner = 2943 − 1350 − 47.5 = 1545.5 N.',
            '∴ Same-sense engine: net 142.5 EXACT N·m; outer 4340.5 N, inner 1545.5 N — the whisper grew nineteen-fold by one gear choice.',
          ], answer: 'Net 67.5 + 75 = 142.5 EXACT N·m pressing outer; transfers 1350 + 47.5 N onto the outer pair; outer 4340.5 N, inner 1545.5 N.' },
        { q: 'The register aircraft pulls a harder maneuver: ωₚ = 1.2 rad·s⁻¹ of pitch. Price the couple and compare with the ωₚ = 0.6 register case.',
          solution: [
            'Sol. Linear law: G = I·ω·ωₚ = 12 × 314.159265 × 1.2.',
            'Now, 12 × 314.159265 = 3769.911180; × 1.2 = 4523.893419 N·m.',
            'So, the comparison: the register case at ωₚ = 0.6 gave 2261.946710 N·m.',
            'Hence doubled pitch rate, doubled bill — 4523.893419/2261.946710 = 2 EXACT.',
            '∴ G = 4523.893419 N·m at ωₚ = 1.2 — exactly twice the gentle register.',
          ], answer: 'G = 4523.893419 N·m at ωₚ = 1.2 rad·s⁻¹ — exactly double the 2261.946710 N·m register case.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A ship stabilizer of the same rotor (I = 290.4 EXACT kg·m², ω = 125.663706 rad·s⁻¹) must fight a 8000 N·m wave couple. Price the gimbal walk and compare with the 6000 N·m ask.',
          solution: [
            'Sol. Invert: ωₚ = 8000/36492.740264 = 0.219221 rad·s⁻¹.',
            'Now, the 6000 N·m ask needed 0.164416 rad·s⁻¹.',
            'So, the ratio: 8000/6000 = 4/3 — the walk scales linearly with the ask, 0.164416 × 4/3 = 0.219221.',
            'Hence bigger waves buy bigger gimbal tilts, never bigger surprises: the law stays linear.',
            '∴ ωₚ = 0.219221 rad·s⁻¹ for the 8000 N·m ask — exactly 4/3 of the register ask.',
          ], answer: 'ωₚ = 8000/36492.740264 = 0.219221 rad·s⁻¹ — linear in the ask, exactly 4/3 of the 6000 N·m case.' },
        { q: 'Essay: the register car takes the same curve at v = 20 m·s⁻¹. Rebuild ωₚ, both couples, both transfers and the ledger; then state the margin to the tip line.',
          solution: [
            'Sol. Kinematics: ωₚ = 20/40 = 0.5 EXACT; ω_w = 20/0.30 = 66.666667 rad·s⁻¹.',
            'Now, the couples: C_w = 4 × 0.9 × 66.666667 × 0.5 = 120 N·m; C_E = 2.0 × 133.333333 × 0.5 = 133.333333 N·m; net −13.333333 N·m (engine sense), 4.444444 N per wheel onto the inner pair.',
            'So, the centrifugal: F_c = 1200 × 400/40 = 12000 N; couple 7200 N·m; transfer 7200/3.0 = 2400 N per wheel onto the outer pair.',
            'Hence the ledger: outer = 2943 + 2400 − 4.444444 = 5338.555556 N; inner = 2943 − 2400 + 4.444444 = 547.444444 N — grounded, but barely.',
            '∴ Outer 5338.555556 N, inner 547.444444 N; the tip line at R = 40 is 22.147690 m·s⁻¹, so 20 m·s⁻¹ leaves only 2.147690 m·s⁻¹ of margin — the drama is real now.',
          ], answer: 'ωₚ = 0.5 EXACT; C_w = 120, C_E = 133.333333, net −13.333333 N·m; centrifugal transfer 2400 N per wheel; outer 5338.555556 N, inner 547.444444 N — 2.147690 m·s⁻¹ below the 22.147690 tip line.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat as an examiner: state the axis law, the three registers’ prices, and hand the reader to seat 9.3.',
          solution: [
            'Sol. The axis law: parallel precession couples 0 EXACT; perpendicular precession bills I·ω·ωₚ about the third axis.',
            'Now, the register prices: stabilizer 5473.911040 N·m (= 1742.4π EXACT) at ωₚ = 0.15; aircraft 2261.946710 N·m at ωₚ = 0.6; four-wheel net −7.5 EXACT N·m with the ledger 4290.5/1595.5 N and v_tip 22.147690 m·s⁻¹.',
            'So, the method: kinematics first (ω, ωₚ), then the cross product for the axis, then the ledger for the loads.',
            'Hence the honest proportion: gyroscopics shouts on ships and aircraft, whispers on cars — but the whisper always has a correct sign.',
            '∴ Seat 9.3 prices the toy on the desk and the lean of the two-wheeler — where the walk rate itself becomes the star.',
          ], answer: 'Axis law: parallel → 0 EXACT, perpendicular → I·ω·ωₚ on the third axis. Prices: 5473.911040 N·m (ship, 1742.4π EXACT), 2261.946710 N·m (aircraft), net −7.5 EXACT N·m with the 4290.5/1595.5 ledger and v_tip 22.147690 m·s⁻¹ (car). On to seat 9.3 — stability priced.' },
      ] },
    ] },
  ],
}

export default lessonTom902
