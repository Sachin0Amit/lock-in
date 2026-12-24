import type { Block, Lesson } from '../../../src/data/library/types'

// seat 2.3 (tom203), ENG RUN 39, theory-of-machines ch.2 — the velocity-story
// capstone seat. The GATE 2026 ME register names the fluid-machinery line
// INSIDE theory of machines: 'Reciprocating And Rotary Pumps; Pelton Wheel,
// Kaplan And' (registry roster verbatim, trailing 'And' included). The sibling
// fluid-mechanics book is PLANNED, not written — its future control-volume
// chapter will own the Bernoulli and Euler-equation derivations — so THIS seat
// reads the machines as velocity-story machines: the velocity triangle at a
// turbine bucket IS the relative-velocity polygon of lesson 2.2 with the blade
// frame replacing the link frame; the reciprocating pump's piston ride IS the
// ch.1 slider-crank with the discharge read from the piston law; the rotary
// gear pump is the positive-displacement cousin. One arithmetic, three
// costumes. Every number rides pin_check_tm2.py 110/110 at engine truth
// exactly, SOURCE_LOG eng-tm-ch02-ground, helper family tomG (c203, f203),
// STUDY-NEVER-REPRODUCE absolute. Honest ledger note: the witness line printed
// 351.16 for the two-jet water power, but the pinned witnesses themselves —
// 176.58 kW per jet and shaft power 319.5007293 = 0.9046912 × (2 × 176.58) —
// force the consistent read 353.16 kW (= 2 × 176.58), which this seat carries
// and derives openly in its worked example.

// ------------------------------------------------------------------
// helper family tomG — palette c203, font f203 (seat 2.3 only)
// ------------------------------------------------------------------
const c203 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f203 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomGSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomGTxt = (x: number, y: number, s: string, size = 13, color = c203.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomGLine = (x1: number, y1: number, x2: number, y2: number, color = c203.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomGCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGDot = (x: number, y: number, color = c203.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomGPoly = (pts: [number, number][], color = c203.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGArrow = (x1: number, y1: number, x2: number, y2: number, color = c203.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomGLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomGBadge = (cx: number, cy: number, label: string): string =>
  tomGCirc(cx, cy, 11, c203.panel, c203.ink, 1.5) + tomGTxt(cx, cy + 3.5, label, 10.5, c203.ink, 'middle', '700')
const tomGPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c203.panel}" stroke="${c203.ink}" stroke-width="1.5"/>` + tomGTxt(cx, y + size + 4, s, size, c203.ink, 'middle', '700')
}
const tomGHalo = (x: number, y: number, s: string, size = 13, color = c203.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// pinned witness numbers (engine truth: pin_check_tm2.py 110/110)
// ------------------------------------------------------------------
const P203 = {
  s2gh: 48.5221599, V1: 47.5517167, u: 21.8737897, Vr1: 25.6779270,
  Vr2: 21.8262380, Vw2: 0.7912627, etaH: 0.9046912, etaIdeal: 0.9936,
  D: 0.6962644, djet: 0.0633749, mR: 10.9864294,
  NsK: 537.2849659, QK: 94.3859252, DK: 5.3491408, uTip: 33.6096431,
  Vw1: 8.6602540, uRel: 24.9493891, Vr1K: 25.4454714, beta1: 11.3322821, wEuler: 291.0680476,
  A: 0.0078540, omega: 4.1887902, Qth: 0.0005236, QthL: 0.5235988,
  Qact: 0.5078908, aRod: 0.0000785, QDA: 1.0419616,
  v90: 0.2094395, vmean: 0.1333333,
}

// ------------------------------------------------------------------
// six body figures tomGF1..tomGF6 + two solution figures tomGS1/tomGS2
// ------------------------------------------------------------------
const tomGF1 = (): string => {
  const g: string[] = []
  const k = 5
  const x0 = 80, yV = 96, yB = 180
  const xV1 = x0 + P203.V1 * k
  const xU = x0 + P203.u * k
  g.push(tomGTxt(360, 22, 'PELTON INLET TRIANGLE TO SCALE — THE JET, THE BUCKET, THE RELATIVE READ', 11.5, c203.ink))
  g.push(tomGLine(xU, yB - 8, xU, yV + 8, c203.sep, 1.2, '4 4'))
  g.push(tomGLine(xV1, yB - 8, xV1, yV + 8, c203.sep, 1.2, '4 4'))
  g.push(tomGArrow(x0, yV, xV1, yV, c203.teal, 3))
  g.push(tomGTxt((x0 + xV1) / 2, yV - 12, 'V1 = 47.5517 m s⁻¹ (the jet)', 11, c203.teal, 'middle', '700'))
  g.push(tomGArrow(x0, yB, xU, yB, c203.amber, 3))
  g.push(tomGTxt((x0 + xU) / 2, yB + 20, 'u = 21.8738 m s⁻¹ (bucket recedes)', 11, c203.amber, 'middle', '700'))
  g.push(tomGArrow(xU, yB, xV1, yB, c203.green, 3))
  g.push(tomGTxt((xU + xV1) / 2, yB + 38, 'Vr1 = 25.6779 m s⁻¹ (the jet seen from the bucket)', 11, c203.green, 'middle', '700'))
  g.push(tomGTxt(520, 88, 'THE LAW ON THIS TRIANGLE', 11.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(520, 112, 'V = u + Vr  (vectors)', 12.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(520, 132, 'the lesson 2.2 polygon, one frame swapped:', 10.5, c203.mid))
  g.push(tomGTxt(520, 148, 'the bucket point replaces the link point', 10.5, c203.mid))
  g.push(tomGTxt(520, 172, 'inlet read: Vr1 = V1 − u', 11, c203.tealInk, 'middle', '700'))
  g.push(tomGTxt(520, 190, '= 47.5517 − 21.8738', 10.5, c203.mid))
  g.push(tomGPill(520, 218, 'Vr1 = 25.6779 m s⁻¹', 12))
  g.push(tomGTxt(360, 262, 'Scale 1 m s⁻¹ = 5 px; drawn from the carried register (H 120 m, Cv 0.98, u = 0.46 V1).', 10.5, c203.mid))
  g.push(tomGTxt(360, 280, 'All three are collinear — the triangle collapses to a line; the law still reads V1 = u + Vr1.', 10.5, c203.mid))
  return tomGSvg(720, 292, 'Pelton inlet triangle to scale: jet speed, bucket speed and relative speed on one collinear axis', g)
}

const tomGF2 = (): string => {
  const g: string[] = []
  const k = 7
  const ox = 240, oy = 240
  const xUt = ox + P203.u * k
  const dx = P203.Vr2 * k * Math.cos((180 - 15) * Math.PI / 180)
  const dyU = P203.Vr2 * k * Math.sin(15 * Math.PI / 180)
  const xVr = ox + dx, yVr = oy - dyU
  const xV2 = xUt + dx, yV2 = oy - dyU
  g.push(tomGTxt(360, 22, 'PELTON OUTLET TRIANGLE TO SCALE — FRICTION (k = 0.85) AND THE 15° DEVIATION', 11.5, c203.ink))
  g.push(tomGLine(ox - 40, oy, 620, oy, c203.sep, 1, '6 4'))
  g.push(tomGTxt(600, 232, 'direction of bucket motion', 10, c203.mid, 'end'))
  g.push(tomGArrow(ox, oy, xUt, oy, c203.amber, 3))
  g.push(tomGTxt((ox + xUt) / 2, oy + 22, 'u = 21.8738 m s⁻¹ (bucket recedes)', 11, c203.amber, 'middle', '700'))
  g.push(tomGArrow(ox, oy, xVr, yVr, c203.green, 3))
  g.push(tomGTxt(110, 186, 'Vr2 = 21.8262 m s⁻¹ (k = 0.85)', 11, c203.green, 'middle', '700'))
  g.push(tomGArrow(xUt, oy, xV2, yV2, c203.red, 3))
  g.push(tomGTxt(319, 206, 'V2 (the leaving jet)', 11, c203.red, 'middle', '700'))
  g.push(tomGLine(xVr, yVr, xV2, yV2, c203.sep, 1, '4 4'))
  g.push(tomGLine(xV2, yV2, xV2, oy, c203.sep, 1.2, '4 4'))
  g.push(tomGDot(xV2, oy, c203.red, 3))
  const arc: [number, number][] = []
  for (let a = 180; a >= 165; a -= 5) arc.push([ox + 34 * Math.cos(a * Math.PI / 180), oy - 34 * Math.sin(a * Math.PI / 180)])
  g.push(tomGPoly(arc, c203.amber, 1.6))
  g.push(tomGTxt(188, 236, '15°', 10.5, c203.amber, 'middle', '700'))
  g.push(tomGTxt(300, 284, 'Vw2 = u − Vr2 cos15° = 0.7913 m s⁻¹ (the residual whirl)', 10.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(560, 84, 'THE OUTLET READ', 11.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(560, 106, 'Vw2 = u − Vr2 cos15°', 11, c203.ink))
  g.push(tomGTxt(560, 124, '= 21.8738 − 21.0825', 10.5, c203.mid))
  g.push(tomGTxt(560, 142, '= 0.7913 m s⁻¹', 11.5, c203.teal, 'middle', '700'))
  g.push(tomGTxt(560, 166, 'the jet almost makes the u-turn;', 10.5, c203.mid))
  g.push(tomGTxt(560, 182, 'a small forward whirl survives,', 10.5, c203.mid))
  g.push(tomGTxt(560, 198, 'and the efficiency prices it (figure F3).', 10.5, c203.mid))
  g.push(tomGTxt(360, 316, 'Scale 1 m s⁻¹ = 7 px; k = 0.85 prices the bucket friction, the 15° deviation prices the imperfect turn.', 10.5, c203.mid))
  g.push(tomGTxt(360, 332, 'Read the residual whirl off the axis: Vw2 = 0.7913 m s⁻¹ — almost nothing survives the turn.', 10.5, c203.mid))
  return tomGSvg(720, 344, 'Pelton outlet triangle to scale: the friction-reduced relative speed at 15 degrees, the leaving jet and the residual whirl', g)
}

const tomGF3 = (): string => {
  const g: string[] = []
  const px0 = 100, px1 = 640, py0 = 300, py1 = 70
  const X = (rho: number): number => px0 + (px1 - px0) * rho
  const Y = (eta: number): number => py0 - (py0 - py1) * eta
  const pts: [number, number][] = []
  for (let i = 0; i <= 100; i++) {
    const rho = i / 100
    pts.push([X(rho), Y(4 * rho * (1 - rho))])
  }
  g.push(tomGTxt(360, 22, 'THE IDEAL-U-TURN EFFICIENCY CURVE 4ρ(1−ρ) — AND WHERE THE REGISTER PARKS THE BUCKET', 11.5, c203.ink))
  g.push(tomGArrow(px0, py0, 660, py0, c203.ink, 2))
  g.push(tomGArrow(px0, py0, px0, 56, c203.ink, 2))
  ;[0, 0.25, 0.5, 0.75, 1].forEach((t) => {
    g.push(tomGLine(X(t), py0, X(t), py0 + 6, c203.ink, 1.2))
    g.push(tomGTxt(X(t), py0 + 20, String(t), 10.5, c203.mid))
  })
  ;[0, 0.5, 1].forEach((t) => {
    g.push(tomGLine(px0 - 6, Y(t), px0, Y(t), c203.ink, 1.2))
    g.push(tomGTxt(px0 - 10, Y(t) + 4, String(t), 10.5, c203.mid, 'end'))
  })
  g.push(tomGTxt(380, 340, 'ρ = u/V1 (the speed ratio)', 11, c203.ink))
  g.push(tomGTxt(100, 44, 'η of the ideal u-turn bucket', 11, c203.ink, 'start'))
  g.push(tomGPoly(pts, c203.teal, 2.6))
  g.push(tomGLine(px0, Y(0.9046912), px1, Y(0.9046912), c203.amber, 1.6, '6 4'))
  g.push(tomGHalo(150, Y(0.9046912) + 15, 'actual register η_h = 0.9047 (friction + 15° priced)', 10.5, c203.amber, 'start', '700'))
  g.push(tomGLine(X(0.46), py0, X(0.46), Y(0.9936), c203.sep, 1.2, '4 4'))
  g.push(tomGArrow(X(0.46) + 8, Y(0.9046912), X(0.46) + 8, Y(0.9936) + 6, c203.amber, 1.6))
  g.push(tomGHalo(312, Y(0.9936) + 14, 'the gap 0.0889', 10.5, c203.amber, 'end', '700'))
  g.push(tomGCirc(X(0.46), Y(0.9936), 7, c203.white, c203.red, 1.6))
  g.push(tomGDot(X(0.46), Y(0.9936), c203.red, 4.5))
  g.push(tomGTxt(X(0.46), Y(0.9936) - 14, 'the register parks here: ρ = 0.46, η = 0.9936', 10.5, c203.ink, 'middle', '700'))
  g.push(tomGCirc(X(0.5), Y(1), 6.5, c203.white, c203.green, 1.6))
  g.push(tomGDot(X(0.5), Y(1), c203.green, 4))
  g.push(tomGHalo(388, 90, 'ρ = 0.5: the ideal ceiling η = 1', 10.5, c203.green, 'start', '700'))
  g.push(tomGTxt(360, 362, 'The curve is 4ρ(1−ρ) — ideal u-turn efficiency against speed ratio ρ, peaking at ρ = 0.5.', 10.5, c203.mid))
  g.push(tomGTxt(360, 378, 'The register parks the bucket at ρ = 0.46 — near, but honestly below, the ceiling.', 10.5, c203.mid))
  return tomGSvg(720, 390, 'Ideal Pelton efficiency curve 4 rho times 1 minus rho, with the register dot at rho 0.46 and the ceiling point at rho 0.5', g)
}

const tomGF4 = (): string => {
  const g: string[] = []
  const k = 8
  const ox = 170, oy = 240
  const xU = ox + P203.uTip * k
  const xW = ox + P203.Vw1 * k
  const yF = oy - 5 * k
  g.push(tomGTxt(360, 22, 'KAPLAN INLET TRIANGLE AT THE TIP — α = 30° AT THE VANES, β1 = 11.33° AT THE BLADE', 11.5, c203.ink))
  g.push(tomGLine(ox, oy, xW, oy, c203.teal, 1.6, '5 4'))
  g.push(tomGLine(ox, oy, ox, yF, c203.green, 1.6, '5 4'))
  g.push(tomGArrow(ox, oy, xU, oy, c203.amber, 3))
  g.push(tomGArrow(ox, oy, xW, yF, c203.ink, 2.6))
  g.push(tomGArrow(xU, oy, xW, yF, c203.red, 3))
  g.push(tomGTxt((ox + xU) / 2, oy + 22, 'u_tip = 33.6096 m s⁻¹ (blade speed at the tip)', 11, c203.amber, 'middle', '700'))
  g.push(tomGTxt(204, 280, 'Vw1 = 8.6603 m s⁻¹ (whirl)', 10.5, c203.teal, 'middle', '700'))
  g.push(tomGTxt(152, 222, 'Vf = 5 m s⁻¹ (axial)', 10.5, c203.green, 'end'))
  g.push(tomGTxt(252, 190, 'V (absolute)', 11, c203.ink, 'start'))
  g.push(tomGTxt(339, 206, 'Vr1 = 25.4455 m s⁻¹ (relative)', 11, c203.red, 'middle', '700'))
  const arcA: [number, number][] = []
  for (let a = 30; a >= 0; a -= 6) arcA.push([ox + 26 * Math.cos(a * Math.PI / 180), oy - 26 * Math.sin(a * Math.PI / 180)])
  g.push(tomGPoly(arcA, c203.ink, 1.4))
  g.push(tomGHalo(210, 224, 'α = 30°', 10.5, c203.ink, 'start', '700'))
  const arcB: [number, number][] = []
  for (let a = 180; a >= 168.7; a -= 3) arcB.push([xU + 34 * Math.cos(a * Math.PI / 180), oy - 34 * Math.sin(a * Math.PI / 180)])
  g.push(tomGPoly(arcB, c203.red, 1.4))
  g.push(tomGHalo(398, 222, 'β1 = 11.33°', 10.5, c203.red, 'end', '700'))
  g.push(tomGPoly([[xU, oy], [xU + 34 * Math.cos(168.7 * Math.PI / 180), oy - 34 * Math.sin(11.3 * Math.PI / 180)], [xU - 34, oy]], c203.panel, 1.2, c203.panel))
  g.push(tomGTxt(578, 84, 'THE TIP READ', 11.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(578, 106, 'Vf = 5 m s⁻¹ — common to every radius', 10.5, c203.mid))
  g.push(tomGTxt(578, 124, 'Vw1 = Vf / tan30° = 8.6602540 m s⁻¹', 10.5, c203.mid))
  g.push(tomGTxt(578, 142, 'u_tip = 33.6096431 m s⁻¹ at N 120 rpm', 10.5, c203.mid))
  g.push(tomGTxt(578, 160, 'Vr1 = √(Vf² + (u − Vw1)²) = 25.4455 m s⁻¹', 10.5, c203.mid))
  g.push(tomGTxt(578, 178, 'β1 = asin(Vf / Vr1) = 11.3322821°', 10.5, c203.mid))
  g.push(tomGTxt(578, 196, 'Euler work u·Vw1 = 291.0680476 J/kg', 10.5, c203.teal, 'middle', '700'))
  g.push(tomGTxt(360, 358, 'Scale 1 m s⁻¹ = 8 px; the boss rides at u = 0.4 × u_tip = 13.4439 m s⁻¹ while Vf stays 5 m s⁻¹.', 10.5, c203.mid))
  g.push(tomGTxt(360, 374, 'Every radius needs its own β1 — that is WHY the Kaplan blade twists from hub to tip.', 10.5, c203.mid))
  return tomGSvg(720, 388, 'Kaplan inlet triangle at the blade tip: axial flow, whirl, blade speed, relative speed and the blade inlet angle', g)
}

const tomGF5 = (): string => {
  const g: string[] = []
  const ax0 = 90, sc = 580 / 1200
  const X = (ns: number): number => ax0 + ns * sc
  g.push(tomGTxt(360, 22, 'THE SPECIFIC-SPEED CENSUS (METRIC) — Ns = N·√P / H¹·²⁵ — A DESIGN MAP, NOT A RANKING', 11.5, c203.ink))
  g.push(tomGRect(X(0), 70, X(60) - X(0), 52, c203.teal, '', 0, 4))
  g.push(tomGRect(X(60), 140, X(400) - X(60), 52, c203.green, '', 0, 4))
  g.push(tomGRect(X(300), 210, X(1200) - X(300), 52, c203.orange, '', 0, 4))
  g.push(tomGTxt(127, 88, 'PELTON / IMPULSE — Ns < 60', 11, c203.ink, 'start', '700'))
  g.push(tomGTxt(127, 106, 'high head, low flow; textbook single-jet sub-range 8.5-30 inside (indicative)', 10.5, c203.mid, 'start'))
  g.push(tomGTxt(291, 158, 'FRANCIS — 60 < Ns < 400', 11, c203.ink, 'start', '700'))
  g.push(tomGTxt(291, 176, 'medium head, medium flow — the runner runs full', 10.5, c203.mid, 'start'))
  g.push(tomGTxt(366, 236, 'PROPELLER / KAPLAN — 300 < Ns < 1200', 11, c203.white, 'start', '700'))
  g.push(tomGTxt(366, 254, 'low head, high flow — the blade swims in a river', 10.5, c203.white, 'start'))
  g.push(tomGLine(X(300), 64, X(300), 272, c203.sep, 1, '5 4'))
  g.push(tomGLine(X(400), 64, X(400), 272, c203.sep, 1, '5 4'))
  g.push(tomGHalo(259, 284, 'the honest overlap: 300-400', 10.5, c203.mid, 'middle', '600'))
  g.push(tomGCirc(X(537.2849659), 236, 7, c203.white, c203.red, 1.6))
  g.push(tomGDot(X(537.2849659), 236, c203.red, 4.5))
  g.push(tomGLine(X(537.2849659), 243, X(537.2849659), 288, c203.sep, 1, '3 3'))
  g.push(tomGTxt(300, 330, 'carried Kaplan register: Ns = 537.2849659', 10.5, c203.ink, 'start', '700'))
  g.push(tomGCirc(X(27.0029), 96, 7, c203.white, c203.red, 1.6))
  g.push(tomGDot(X(27.0029), 96, c203.red, 4.5))
  g.push(tomGLine(X(27.0029), 103, X(27.0029), 288, c203.sep, 1, '3 3'))
  g.push(tomGTxt(10, 330, 'Pelton register: Ns ≈ 27.0 (derived)', 10.5, c203.ink, 'start', '700'))
  g.push(tomGArrow(ax0, 292, 690, 292, c203.ink, 2))
  ;[0, 60, 300, 400, 600, 900, 1200].forEach((t) => {
    g.push(tomGLine(X(t), 292, X(t), 298, c203.ink, 1.2))
    g.push(tomGTxt(X(t), 312, String(t), 10.5, c203.mid))
  })
  g.push(tomGTxt(640, 300, 'specific speed Ns →', 11, c203.ink, 'end'))
  g.push(tomGTxt(360, 350, 'A design map, not a ranking: impulse at high head and thin flow, propeller at low head and river flow.', 10.5, c203.mid))
  g.push(tomGTxt(360, 366, 'The bands overlap 300-400 by design — the census habit places a machine, the machine\u2019s duty decides.', 10.5, c203.mid))
  return tomGSvg(720, 382, 'The metric specific speed census strip: impulse, Francis and propeller bands with the carried Kaplan register placed', g)
}

const tomGF6 = (): string => {
  const g: string[] = []
  const cx = 120, cy = 250, rc = 40
  const lp = 160
  const x90 = cx + Math.sqrt(lp * lp - rc * rc)
  g.push(tomGTxt(360, 22, 'THE RECIPROCATING PUMP DECK — ONE SLIDER-CRANK, THREE STATIONS, ONE DISCHARGE LAW', 11.5, c203.ink))
  g.push(tomGTxt(185, 60, 'THE SLIDER-CRANK, RE-COSTUMED AS A PUMP', 11, c203.ink, 'middle', '700'))
  g.push(tomGTxt(185, 78, 'bore = stroke = 100 mm → r = 50 mm EXACT', 10.5, c203.mid))
  g.push(tomGTxt(185, 96, 'N = 40 rpm → ω = 4.1887902 rad/s', 10.5, c203.mid))
  g.push(tomGCirc(cx, cy, rc, c203.white, c203.sep, 1.6, '5 4'))
  g.push(tomGLine(cx, cy, cx, cy - rc, c203.ink, 3))
  g.push(tomGDot(cx, cy, c203.ink, 4.5))
  g.push(tomGDot(cx, cy - rc, c203.red, 4))
  g.push(tomGLine(cx, cy - rc, x90, cy, c203.teal, 3))
  g.push(tomGHalo(172, 196, 'rod l = 200 mm', 10.5, c203.tealInk, 'middle', '700'))
  g.push(tomGRect(226, 224, 108, 52, c203.white, c203.ink, 1.8))
  g.push(tomGLine(240, 218, 240, 282, c203.sep, 1, '4 3'))
  g.push(tomGLine(320, 218, 320, 282, c203.sep, 1, '4 3'))
  g.push(tomGTxt(240, 212, 'ODC', 10, c203.mid))
  g.push(tomGTxt(320, 212, 'IDC', 10, c203.mid))
  g.push(tomGRect(x90 - 12, 228, 24, 44, c203.panel, c203.ink, 1.6, 3))
  g.push(tomGDot(x90, cy, c203.red, 3.5))
  g.push(tomGArrow(x90 + 14, cy, x90 + 38, cy, c203.amber, 2))
  g.push(tomGTxt(290, 296, 'v = ωr = 0.2094 m s⁻¹ (peak)', 10.5, c203.amber, 'middle', '700'))
  g.push(tomGTxt(120, 308, 'crank r = 50 mm', 10.5, c203.mid))
  g.push(tomGTxt(185, 322, 'piston area A = (π/4) × 0.1² = 0.0078540 m²', 10.5, c203.mid))
  const rows: { yc: number; th: string; x: number; v: string; ann: string }[] = [
    { yc: 110, th: 'θ = 0°', x: 0, v: 'v = 0', ann: 'x = 0 mm (inner dead centre), v = 0' },
    { yc: 200, th: 'θ = 90°', x: 56.35, v: 'v = 0.2094 m s⁻¹', ann: 'x = 56.35 mm, v = ωr = 0.2094 m s⁻¹ PEAK' },
    { yc: 290, th: 'θ = 180°', x: 100, v: 'v = 0', ann: 'x = 100 mm = stroke (outer dead centre), v = 0' },
  ]
  rows.forEach((r, i) => {
    const pin = 490 + r.x * 0.56
    g.push(tomGBadge(416, r.yc, String(i + 1)))
    g.push(tomGTxt(416, r.yc - 26, r.th, 10.5, c203.mid))
    g.push(tomGRect(478, r.yc - 16, 84, 32, c203.white, c203.ink, 1.6))
    g.push(tomGLine(427, r.yc, pin - 10, r.yc, c203.teal, 2))
    g.push(tomGRect(pin - 8, r.yc - 12, 16, 24, c203.panel, c203.ink, 1.4, 2))
    if (i === 1) {
      g.push(tomGArrow(pin, r.yc - 24, pin + 34, r.yc - 24, c203.amber, 2))
      g.push(tomGTxt(pin + 17, r.yc - 32, r.v, 10.5, c203.amber, 'middle', '700'))
    } else {
      g.push(tomGDot(pin, r.yc - 24, c203.mid, 2.5))
      g.push(tomGTxt(pin, r.yc - 32, r.v, 10.5, c203.mid))
    }
    if (r.x > 0) {
      g.push(tomGLine(490, r.yc + 18, pin, r.yc + 18, c203.sep, 1.2))
      g.push(tomGLine(490, r.yc + 14, 490, r.yc + 22, c203.sep, 1.2))
      g.push(tomGLine(pin, r.yc + 14, pin, r.yc + 22, c203.sep, 1.2))
    }
    g.push(tomGTxt(520, r.yc + 36, r.ann, 10.5, c203.ink))
  })
  g.push(tomGTxt(360, 376, 'THE DISCHARGE LAW: Q_th = A · L · N / 60 on the carried register', 10.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(360, 394, 'A = 0.0078540 m² (bore 100 mm), L = 0.1 m, N = 40 rpm → Q_th = 0.0005236 m³/s = 0.5235988 L/s', 10.5, c203.mid))
  g.push(tomGTxt(360, 412, 'with Cd 0.97: Q_act = 0.5078908 L/s; slip = 1 − Cd = 3% EXACT; mean speed 2LN/60 = 0.1333333 m s⁻¹', 10.5, c203.mid))
  g.push(tomGTxt(360, 430, 'peak/mean = 0.2094395 / 0.1333333 = π/2 EXACT — the SHM identity on the rod-corrected ride', 10.5, c203.mid))
  return tomGSvg(720, 444, 'The reciprocating pump deck: the slider-crank costume and the three stations at 0, 90 and 180 degrees with displacement and speed reads', g)
}

const tomGS1 = (): string => {
  const g: string[] = []
  const x0 = 120, wpx = 480
  g.push(tomGTxt(320, 24, 'THE η-HONESTY STRIP — WHAT THE IDEAL U-TURN PROMISES, WHAT THE REGISTER BANKS', 11.5, c203.ink))
  g.push(tomGRect(x0, 60, 0.9936 * wpx, 32, c203.teal, '', 0, 4))
  g.push(tomGTxt(352, 80, 'ideal u-turn: η = 0.9936', 11.5, c203.white, 'middle', '700'))
  g.push(tomGRect(x0, 130, 0.9046912 * wpx, 32, c203.amber, '', 0, 4))
  g.push(tomGTxt(337, 150, 'actual register: η_h = 0.9047', 11.5, c203.white, 'middle', '700'))
  g.push(tomGLine(x0 + 0.9936 * wpx, 54, x0 + 0.9936 * wpx, 172, c203.sep, 1, '4 4'))
  g.push(tomGLine(x0 + 0.9046912 * wpx, 124, x0 + 0.9046912 * wpx, 172, c203.sep, 1, '4 4'))
  g.push(tomGArrow(575, 126, 575, 98, c203.amber, 1.6))
  g.push(tomGTxt(300, 114, 'the honest gap 0.0889: friction (k 0.85) + 15° deviation', 10.5, c203.amber, 'middle', '700'))
  g.push(tomGArrow(x0, 190, 620, 190, c203.ink, 2))
  ;[0, 0.5, 1].forEach((t) => {
    const tx = x0 + t * wpx
    g.push(tomGLine(tx, 190, tx, 196, c203.ink, 1.2))
    g.push(tomGTxt(tx, 210, t === 0.5 ? '0.5' : String(t), 10.5, c203.mid))
  })
  return tomGSvg(640, 222, 'The Pelton efficiency honesty strip: the ideal u-turn promise of 0.9936 against the actual 0.9047 with the gap labelled', g)
}

const tomGS2 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(320, 24, 'THE SLIP LADDER — FROM THEORETICAL DISCHARGE TO THE HONEST DELIVERY', 11.5, c203.ink))
  g.push(tomGRect(60, 50, 220, 44, c203.panel, c203.ink, 1.5, 5))
  g.push(tomGTxt(170, 68, 'Q_th = 0.5235988 L/s', 11, c203.ink, 'middle', '700'))
  g.push(tomGTxt(170, 84, 'theoretical: A·L·N/60', 10, c203.mid))
  g.push(tomGArrow(170, 94, 170, 116, c203.ink, 2))
  g.push(tomGTxt(250, 108, '× Cd 0.97', 10.5, c203.amber, 'start', '700'))
  g.push(tomGRect(60, 120, 220, 44, c203.panel, c203.ink, 1.5, 5))
  g.push(tomGTxt(170, 138, 'Q_act = 0.5078908 L/s', 11, c203.ink, 'middle', '700'))
  g.push(tomGTxt(170, 154, 'what the pump really delivers', 10, c203.mid))
  g.push(tomGArrow(170, 164, 170, 186, c203.ink, 2))
  g.push(tomGTxt(250, 178, 'slip = 1 − Cd', 10.5, c203.amber, 'start', '700'))
  g.push(tomGRect(60, 190, 220, 44, c203.panel, c203.ink, 1.5, 5))
  g.push(tomGTxt(170, 208, 'slip = 3% EXACT', 11, c203.ink, 'middle', '700'))
  g.push(tomGTxt(170, 224, '0.03 of Q_th, lost in filling', 10, c203.mid))
  g.push(tomGArrow(280, 142, 336, 142, c203.sep, 1.5))
  g.push(tomGHalo(308, 112, 'the return stroke adds the rod side', 10, c203.mid, 'middle', '600'))
  g.push(tomGRect(340, 120, 280, 52, c203.white, c203.teal, 1.6, 5))
  g.push(tomGTxt(480, 140, 'double-acting factor 2 − a/A = 1.99 EXACT', 11, c203.tealInk, 'middle', '700'))
  g.push(tomGTxt(480, 158, 'Q_th(DA) = 1.0419616 L/s (a = 0.0000785 m²)', 10, c203.mid))
  return tomGSvg(640, 248, 'The pump slip ladder: theoretical discharge, times the coefficient of discharge, actual delivery, and the 3 percent slip', g)
}

// ------------------------------------------------------------------
// lesson export (2.3) — body blocks stage pending quiz + exercises
// ------------------------------------------------------------------
export const lessonTom203: Lesson = {
  id: 'tom-turbo-machinery-pumps-pelton-kaplan',
  number: '2.3',
  title: 'Turbo Machinery — Reciprocating And Rotary Pumps; Pelton Wheel, Kaplan And',
  concepts: ['velocity triangle', 'bucket frame', 'Pelton impulse register', 'Kaplan propeller register', 'specific speed', 'reciprocating pump discharge', 'slip'],
  objectives: [
    'Read the velocity triangle at a moving blade as the lesson 2.2 relative-velocity polygon with the blade frame replacing the link frame: V = u + Vr, the same one subtraction',
    'Work the Pelton impulse register end to end: jet speed, bucket speed, inlet and outlet relative speeds, the 15 degree deviation, hydraulic efficiency, water power, shaft power and runner geometry',
    'Place any turbine on the metric specific-speed census and read why impulse lives at high head and thin flow while the propeller lives at low head and river flow',
    'Work the Kaplan propeller register: the census confirmation, the flow demand, the runner diameter, the tip inlet triangle, and the blade-twist story from boss to tip',
    'Re-costume the ch.1 slider-crank as a reciprocating pump: theoretical discharge, slip, the piston speed identity, the double-acting correction — then meet the rotary gear pump as the positive-displacement cousin',
    'Compare the three registers in one table — the frame each rides, the vector law each uses, the efficiency each reports, the band each lives in — and know what chapter 3 adds to the polygons',
  ],
  prerequisites: ['tom-velocity-images-worked-mechanisms'],
  sources: ['khurmi-gupta-theory-of-machines-ch06-ch07', 'wikipedia-specific-speed-pelton', 'thermopedia-hydraulic-turbines', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'heading', text: 'One Arithmetic, Three Costumes' },
    { kind: 'para', text: 'Lessons 2.1 and 2.2 built two graphical roads across the plane linkage: the velocity polygon for the four-bar, the relative-velocity image for the slider-crank — one arithmetic throughout, the subtraction $v_{BA} = v_B - v_A$ closed point by point on links you could lay out on a single sheet. This seat watches the same arithmetic leave the plane linkage for the machines the GATE 2026 ME register names inside theory of machines: the syllabus line reads \u2018Reciprocating And Rotary Pumps; Pelton Wheel, Kaplan And\u2019 — a fluid-machinery roster riding, deliberately and honestly, inside the machines chapter. The framing must be stated before the first number is touched. The sibling fluid-mechanics book is planned, not written, and its future control-volume chapter will own the Bernoulli and Euler-equation derivations that a full fluid-machinery treatment would carry; borrowing them here would duplicate a sibling that does not yet exist. What is left here — and it is a great deal — is the velocity story: read each machine as a frame and a subtraction, exactly the two ingredients lesson 2.2 trained. The velocity triangle at a turbine bucket IS the relative-velocity polygon of 2.2 with the blade frame replacing the link frame. The reciprocating pump\u2019s piston ride IS the chapter 1 slider-crank with the discharge read off the piston law. The rotary gear pump is the positive-displacement cousin whose story is displacement itself. The promise of the seat: one arithmetic, three costumes — an impulse turbine, a propeller turbine, and a pump — and every number carried on pinned registers the engine has checked.' },
    { kind: 'callout', tone: 'insight', title: 'What this seat refuses to do, and why that is honest', text: 'No control volumes, no Bernoulli derivations, no Euler turbomachinery equation proved from momentum — those belong to the fluid-mechanics book\u2019s future chapter. What this seat carries instead is the kinematic skeleton every one of those derivations stands on: the velocity triangle, the piston law, the displacement arithmetic. Machines are mechanisms wearing fluid costumes, and the mechanism arithmetic is ours to run.' },
    { kind: 'heading', text: 'The Velocity Triangle — the General Polygon' },
    { kind: 'para', text: 'Put a point of a moving blade where the water meets it. The water arrives with an absolute velocity V — measured from the ground, the dam, the casing. The blade point itself is moving: at a Pelton bucket it rides the rim at speed u; at a Kaplan blade a section at radius r rides at its own u(r). The velocity the water appears to have from the blade is the relative velocity Vr, and the three are bound by one vector law: V = u + Vr — read it aloud as \u2018absolute equals blade point plus relative\u2019. This is not a new tool. It is the lesson 2.2 subtraction wearing a different frame: there the link point replaced the ground; here the bucket point replaces the link point. The polygon is drawn the same way, to the same scale, with the same care over which arrow belongs to which frame. What changes is the costume: the frames now belong to rotating blades, and the quantities the exam wants — whirl components, deviations, efficiencies — are all reads off the polygon\u2019s edges.' },
    { kind: 'derivation', title: 'The velocity triangle is the 2.2 polygon in a blade frame', statement: 'At any point of a moving blade, the fluid\u2019s absolute velocity V, the blade point\u2019s velocity u and the relative velocity Vr satisfy V = u + Vr as vectors — the lesson 2.2 relative-velocity law with the blade frame replacing the link frame.', steps: [
      { label: 'Recall the 2.2 law', formula: 'v_{BA} = v_B - v_A', explanation: 'the velocity of A as seen from B is A\u2019s absolute velocity minus B\u2019s absolute velocity — one subtraction, which 2.2 drew as the polygon\u2019s closing edge.' },
      { label: 'Swap the frame', formula: 'V_r = V - u', explanation: 'now the observer is the blade point: the fluid\u2019s relative velocity is its absolute velocity V minus the blade point\u2019s own velocity u.' },
      { label: 'Rearrange', formula: 'V = u + V_r', explanation: 'the same sentence written in the machine\u2019s preferred direction: absolute = blade point + relative — the triangle\u2019s three edges.' },
      { label: 'Watch the Pelton limit', formula: 'V_{r1} = V_1 - u', explanation: 'at a Pelton inlet the jet and the bucket motion are collinear, so the triangle collapses to a line and the subtraction becomes a plain difference of speeds.' },
      { label: 'Watch the Kaplan generality', formula: 'V_r = \\sqrt{V_f^2 + (u - V_{w1})^2}', explanation: 'at an axial blade the absolute velocity has whirl and axial components, so the relative speed closes the right triangle between them — the polygon survives, only its shape changes.' },
    ], result: 'V = u + Vr — one subtraction, three costumes; every triangle this seat draws is this law with numbers poured in.' },
    { kind: 'formula', name: 'Velocity triangle at a blade', latex: 'V = u + V_r', note: 'absolute = blade point + relative; the one subtraction of lesson 2.2 in a rotating frame; $V_{r1} = V_1 - u$ is its collapsed Pelton-inlet form' },
    { kind: 'para', text: 'Three reading conventions keep the triangles honest for the rest of the seat. First, u always belongs to the frame — the blade point — never to the fluid; when the radius changes, u changes with it, and the triangle must be redrawn at the new radius. Second, the fluid\u2019s components get names: the whirl component Vw lies along the blade\u2019s direction of motion and is the component the machine bills for; the axial (or flow) component Vf passes straight through the machine and sets how much fluid the passages swallow. Third, the relative edge carries the physics of contact: whatever friction, turning and deviation the blade does to the flow shows up as a change in Vr between inlet and outlet, never as a change in u. With those conventions fixed, the Pelton register can be walked end to end.' },
    { kind: 'heading', text: 'The Pelton Register — Impulse, Worked End to End' },
    { kind: 'para', text: 'The carried impulse register: head H = 120 m over the nozzle, coefficient of velocity Cv = 0.98, flow Q = 0.15 m³/s per jet, two jets, runner turning at N = 600 rpm. The jet leaves the nozzle with the speed the head offers, discounted by the nozzle\u2019s friction through Cv: the ideal speed is √(2gH) = 48.5221599 m s⁻¹ on this head, and the actual jet speed is V1 = Cv·√(2gH) = 0.98 × 48.5221599 = 47.5517167 m s⁻¹. Every later number in the register is a consequence of these two — the head for the energy on offer, the coefficient for the honesty about the nozzle. Figure F1 draws the inlet read to scale: the jet arrives at V1 along the bucket\u2019s direction of travel, the bucket recedes at u, and the relative speed is the plain difference — the degenerate, collinear triangle the derivation above promised.' },
    { kind: 'figure', caption: 'Figure F1 — The Pelton inlet triangle to scale on the carried register: V1 = 47.5517, u = 21.8738, Vr1 = 25.6779 m s⁻¹ — a triangle collapsed, honestly, into one line', svg: tomGF1() },
    { kind: 'para', text: 'The design choice that sets the whole register is the bucket speed. The ideal u-turn bucket would want u = V1/2 — the speed ratio ρ = u/V1 = 0.5 where the curve of figure F3 peaks — but a real bucket must also carry water away, shed it cleanly, and survive the following bucket\u2019s neighbourhood; the register parks the bucket at u = 0.46 × V1 = 21.8737897 m s⁻¹, near but honestly below the ideal half. With the jet riding in at V1 = 47.5517167 and the bucket receding at 21.8737897, the inlet relative speed is Vr1 = V1 − u = 25.6779270 m s⁻¹ — the jet\u2019s speed as the bucket\u2019s crew sees it. Note what the 0.46 choice has already paid: at ρ = 0.5 the ideal read would be perfect; at ρ = 0.46 the ideal-u-turn ceiling already reads 4 × 0.46 × 0.54 = 0.9936, and the rest of the loss is still to come from friction and deviation.' },
    { kind: 'para', text: 'Inside the bucket, two honest prices are charged. The first is friction: the relative speed leaves smaller than it entered, scaled by the friction coefficient k = 0.85, so Vr2 = 0.85 × 25.6779270 = 21.8262380 m s⁻¹. The second is deviation: the bucket does not quite turn the flow through a full u-turn — the water leaves 15° short of complete reversal, because a bucket that turned the jet fully backward would shed it into the face of the following bucket. The outlet triangle of figure F2 draws the consequence to scale: the leaving relative velocity Vr2 inclined 15° away from the reversal direction, and the leaving absolute velocity V2 = u + Vr2 built from it. The whirl the leaving jet still carries is the small residual Vw2 = u − Vr2·cos15° = 21.8737897 − 21.0825269 = 0.7912627 m s⁻¹ — almost nothing survives the turn, which is exactly what a good bucket is for; the arithmetic of the next paragraph prices the almost.' },
    { kind: 'figure', caption: 'Figure F2 — The Pelton outlet triangle to scale: Vr2 = 21.8262 m s⁻¹ at the 15° deviation, the leaving jet V2, and the residual whirl Vw2 = 0.7913 m s⁻¹ read off the axis', svg: tomGF2() },
    { kind: 'para', text: 'The hydraulic efficiency bills the whirl change. Per unit of water, the work the bucket takes is proportional to the whirl the jet loses, and on this register the read is η_h = 2u(V1 − Vw2)/V1² = 2 × 21.8737897 × (47.5517167 − 0.7912627)/47.5517167² = 0.9046912. The ideal comparator is the u-turn bucket with no friction: η = 4u(V1 − u)/V1² = 4ρ(1−ρ) with ρ = u/V1 — the curve drawn in figure F3, peaking at ρ = 0.5 where it reads 1, and reading 0.9936 at the register\u2019s ρ = 0.46. The honesty gap between 0.9936 and 0.9046912 is 0.0889, and both of its owners are named: the friction price (k = 0.85 shrunk the relative speed) and the deviation price (15° left whirl on the exit). Nothing else is hidden; the curve, the dot and the gap are the whole story of where Pelton efficiency lives.' },
    { kind: 'figure', caption: 'Figure F3 — The ideal u-turn efficiency curve 4ρ(1−ρ) to scale: the register\u2019s dot at ρ = 0.46 reading 0.9936, the ceiling at ρ = 0.5, and the actual η_h = 0.9047 level with the honest 0.0889 gap', svg: tomGF3() },
    { kind: 'formula', name: 'Hydraulic efficiency (Pelton)', latex: '\\eta_h = \\dfrac{2u\\,(V_1 - V_{w2})}{V_1^2}', note: 'ideal u-turn bucket: $\\eta = 4u(V_1 - u)/V_1^2 = 4\\rho(1-\\rho)$ with $\\rho = u/V_1$, peaking at $\\rho = 0.5$' },
    { kind: 'example', title: 'Worked example — the Pelton ledger, from power to geometry', steps: [
      'The register stands: V1 = 47.5517167 m s⁻¹, u = 21.8737897 m s⁻¹, η_h = 0.9046912, Q = 0.15 m³/s per jet, two jets, H = 120 m, N = 600 rpm.',
      'Take the water power per jet first: P_w = ρgQH = 1000 × 9.81 × 0.15 × 120 = 176.58 kW — the head\u2019s endowment per jet, before any efficiency is charged.',
      'Now both jets: 2 × 176.58 = 353.16 kW of water power delivered to the runner\u2019s two buckets.',
      'So the shaft power: η_h × 353.16 = 0.9046912 × 353.16 = 319.5007293 kW — the hydraulic efficiency priced friction and deviation honestly, and the ledger lands engine-exact.',
      'Now the runner geometry, from the bucket speed and the speed: D = 60u/(πN) = 60 × 21.8737897/(π × 600) = 0.6962644 m — the pitch diameter that makes 21.8738 m s⁻¹ at 600 rpm.',
      'Check the jet: d = √(4Q/(πV1)) = √(4 × 0.15/(π × 47.5517167)) = 0.0633749 m — a 63.4 mm jet at 47.55 m s⁻¹.',
      'Hence the jet ratio: m = D/d = 0.6962644/0.0633749 = 10.9864294 — the bucket circle skimming just under eleven jet diameters.',
      'Read the verdict: a jet ratio in the efficient band means each bucket intercepts the jet cleanly without the jet crowding its neighbours — the register\u2019s geometry is comfortable, not squeezed.',
      'Check the chain\u2019s honesty: 319.5007293/353.16 = 0.9046912 exactly — the shaft power is the water power times the hydraulic efficiency, nothing else slipped in.',
      'The census preview: with P = 319.5007293 kW at N = 600 rpm and H = 120 m, the specific-speed formula of the next section reads Ns ≈ 27.0 — deep inside the impulse band; the derivation is carried openly on figure F5.',
    ], answer: 'Water power 176.58 kW per jet, 353.16 kW both jets; shaft power 319.5007293 kW at η_h = 0.9046912; D = 0.6962644 m, d = 0.0633749 m, jet ratio m = 10.9864294 — power, geometry and efficiency closed on one register.' },
    { kind: 'para', text: 'The ledger\u2019s one honest footnote: a draft of the witness line printed 351.16 for the two-jet water power, but the pinned witnesses themselves — 176.58 per jet and a shaft power of 319.5007293 — bind the consistent read 353.16 = 2 × 176.58, since 0.9046912 × 353.16 lands the pinned shaft power to the last decimal. This seat carries 353.16 and shows the arithmetic in the open; a lesson that hides a repair is no lesson. The geometry triplet (D, d, m) is worth a second look: all three come from u, N, Q and V1 — the register\u2019s own numbers — so a change of any input propagates cleanly through them, exactly the ratio-road the exercises will ask you to walk.' },
    { kind: 'heading', text: 'Specific Speed — the Census Strip' },
    { kind: 'para', text: 'One number files every turbine into its drawer: the specific speed Ns = N·√P/H¹·²⁵, with N in rpm, P in kW and H in metres — $N_s = N\\sqrt{P}/H^{1.25}$ in the formula card\u2019s notation. It is a shape index, not a merit mark: machines of similar geometry land in similar Ns bands whatever their size. The metric census this seat adopts divides the shelf into three bands: Pelton/impulse below 60; Francis from 60 to 400; propeller and Kaplan from 300 to 1200 — the Thermopedia bands, with the Indian textbook\u2019s single-jet Pelton sub-range of roughly 8.5-30 named as indicative inside the impulse band, not governing. The bands overlap between 300 and 400, and honest census drawings say so. The physics behind the map is a flow story: an impulse jet handles a thin slice of flow at a tall head — the jet\u2019s V1 is enormous, and the bucket takes it a bucketful at a time — while a propeller swims in a river at a low head and must pass the whole river through its annulus, hence many blades, a twisted blade, a high Ns. Figure F5 draws the strip with this seat\u2019s two registers placed: the Kaplan register lands at Ns = 537.2849659, squarely propeller; the Pelton register, worked from its own N, P and H in the ledger above, lands near 27 — deep impulse. The census is a design map, not a ranking.' },
    { kind: 'figure', caption: 'Figure F5 — The metric specific-speed census to scale: impulse below 60, Francis 60-400, propeller/Kaplan 300-1200, the honest 300-400 overlap, and the carried Kaplan register\u2019s dot at Ns = 537.2849659 with the Pelton register\u2019s derived dot near 27', svg: tomGF5() },
    { kind: 'formula', name: 'Specific speed (metric census)', latex: 'N_s = \\dfrac{N\\sqrt{P}}{H^{1.25}}', note: 'N in rpm, P in kW, H in m; the bands: Pelton/impulse < 60, Francis 60-400, propeller/Kaplan 300-1200 (the metric Thermopedia census)' },
    { kind: 'heading', text: 'The Kaplan Register — Propeller, Worked End to End' },
    { kind: 'para', text: 'The carried propeller register: N = 120 rpm, shaft power P = 10,000 kW, net head H = 12 m, overall efficiency η_o = 0.90. The first move is the census read, because a machine\u2019s identity should be confirmed before it is analysed. The head term: 12¹·²⁵ = 22.3345166. The numerator: N√P = 120 × √10000 = 120 × 100 = 12000. So Ns = 12000/22.3345166 = 537.2849659 — inside the propeller band 300-1200, and the census read CONFIRMS the machine choice rather than merely tolerating it. This is the design map doing its job: nobody chooses a propeller for a 200 m head, and nobody chooses a Pelton for 12 m; the specific speed is the arithmetic that says so before any geometry is drawn. A register that landed at 537 in any other band would be a scandal; here it is the door\u2019s key.' },
    { kind: 'para', text: 'The flow comes from the power register. The water must carry, each second, the energy that becomes 10,000 kW at 90 percent overall efficiency from a 12 m head: Q = P/(ρgH·η_o) = 10⁷/(1000 × 9.81 × 12 × 0.9) = 94.3859252 m³/s — a river, as the band promised. The runner must swallow it axially through the annulus between boss and tip, with the boss ratio fixed at 0.4 (the hub diameter is 0.4 of the tip diameter) and the axial (flow) velocity designed at Vf = 5 m s⁻¹: D = √(Q/((π/4)(1 − 0.4²)·Vf)) = √(94.3859252/(0.7853982 × 0.84 × 5)) = 5.3491408 m. The tip rides fastest: u_tip = πDN/60 = π × 5.3491408 × 120/60 = 33.6096431 m s⁻¹. Note the register\u2019s discipline: the boss, at 0.4 of the diameter, rides at 0.4 of the tip speed — u_boss = 13.4438572 m s⁻¹ — and that ratio is the seed of the twist story two paragraphs ahead.' },
    { kind: 'formula', name: 'Flow demand (power register)', latex: 'Q = \\dfrac{P}{\\rho g H \\eta_o}', note: 'the Kaplan register\u2019s read: P = 10,000 kW at H = 12 m with η_o = 0.90 gives Q = 94.3859252 m³/s; the axial-flow annulus then sets D' },
    { kind: 'para', text: 'Now the inlet triangle at the tip, drawn to scale in figure F4. The guide vanes set the absolute velocity\u2019s direction at α = 30° from the whirl direction; with the axial component fixed at Vf = 5, the whirl component is Vw1 = Vf/tan30° = 8.6602540 m s⁻¹. The blade tip moves at u_tip = 33.6096431 — faster than the whirl itself — so the relative whirl component is u − Vw1 = 33.6096431 − 8.6602540 = 24.9493891 m s⁻¹, pointing backward along the blade\u2019s motion. The relative speed closes the right triangle: Vr1 = √(Vf² + (u − Vw1)²) = √(25 + 622.47) = 25.4454714 m s⁻¹, and its inclination to the tangential direction — the blade\u2019s inlet angle — is β1 = asin(Vf/Vr1) = 11.3322821°. Read the triangle the way 2.2 taught: the absolute edge at 30° from the whirl, the frame edge u_tip along the whirl, and the relative edge Vr1 at 11.33° on the far side — one closed polygon, no new tools.' },
    { kind: 'figure', caption: 'Figure F4 — The Kaplan inlet triangle at the tip to scale: Vf = 5 m s⁻¹ axial, Vw1 = 8.6603 m s⁻¹ whirl at α = 30°, u_tip = 33.6096 m s⁻¹, and the relative edge Vr1 = 25.4455 m s⁻¹ meeting the blade at β1 = 11.33°', svg: tomGF4() },
    { kind: 'para', text: 'The triangle above was drawn at ONE radius — the tip. Walk down the blade toward the boss and nothing stays put: Vf is common to every radius (the axial river does not care where it passes), but u falls linearly to 13.4438572 at the boss, so the relative triangle flattens and β1 grows steeper at every station. A blade that met the flow correctly at the tip would attack it badly at the hub. The Kaplan answer is geometric and beautiful: the blade is TWISTED from hub to tip, each section pitched to its own radius\u2019s inlet angle — and because the register\u2019s load varies seasonally, the whole blade runs on an adjustable mount, re-pitching live to keep every section near its best β1. That is WHY Kaplan blades are adjustable and twisted — not decoration, but the velocity triangle solved continuously along the span. The work the flow pays for the ride: the Euler work per kilogram at the tip is u·Vw1 = 33.6096431 × 8.6602540 = 291.0680476 J/kg — the whirl the guide vanes built, multiplied by the speed of the blade that bills it.' },
    { kind: 'heading', text: 'The Reciprocating Pump Register — the Slider-Crank Re-Costumed' },
    { kind: 'para', text: 'The reciprocating pump is chapter 1\u2019s slider-crank wearing a fluid costume, and the register makes the identity exact: bore 100 mm, stroke 100 mm — so 2r = 100 EXACT, the ch.1 identity with r = 50 mm and the rod l = 200 mm carried from the chapter\u2019s engine — driven at N = 40 rpm, which is ω = 2πN/60 = 4.1887902 rad/s. The piston area is A = (π/4) × 0.1² = 0.0078540 m². Each revolution sweeps the piston through one stroke, so the theoretical discharge is the swept volume per second: Q_th = A·L·N/60 = 0.0078540 × 0.1 × 40/60 = 0.0005236 m³/s = 0.5235988 L/s. Figure F6 draws the costume and the three stations of the ride; the discharge law printed under the deck is the whole register in one line.' },
    { kind: 'figure', caption: 'Figure F6 — The reciprocating pump deck to scale: the slider-crank costume (r = 50 mm, l = 200 mm) and the three stations 0°, 90°, 180° with displacement and piston-speed reads, over the discharge law\u2019s headline numbers', svg: tomGF6() },
    { kind: 'para', text: 'Two reads come off the same deck. The first is the delivery honesty: a real piston does not fill and empty perfectly — valves lag, leakage seeps — and the register prices it with Cd = 0.97: Q_act = 0.97 × 0.5235988 = 0.5078908 L/s, and the slip is defined as slip = 1 − Cd = 3% EXACT — the fraction of the theoretical discharge the pump quietly does not deliver. The second read is the piston\u2019s own kinematics, straight from the ch.1 exact law: at crank angle 90° the rod\u2019s correction term vanishes (sin2θ is zero there), so the piston speed is exactly v = ωr = 4.1887902 × 0.05 = 0.2094395 m s⁻¹ — the peak of the ride. The mean piston speed is the stroke per second: 2LN/60 = 0.1333333 m s⁻¹, and the ratio peak/mean = 0.2094395/0.1333333 = π/2 EXACT — the SHM identity, survived intact even on the rod-corrected ride, whose displacement at 90° reads 56.35 mm, past half-stroke: the rod shifts the position of the peak-speed instant, never the size of the peak speed itself.' },
    { kind: 'formula', name: 'Reciprocating pump discharge', latex: 'Q_{th} = \\dfrac{A\\,L\\,N}{60}', note: 'single-acting; double-acting: $Q_{th} = (2A - a)\\,L\\,N/60$ with a the rod area; A = (π/4)d², L the stroke, N in rpm' },
    { kind: 'formula', name: 'Slip of a reciprocator', latex: '\\text{slip} = 1 - C_d', note: 'on the carried register Cd = 0.97 gives slip 3% EXACT; the rotary cousin\u2019s analogue is the volumetric loss through clearances' },
    { kind: 'para', text: 'Make the pump double-acting — fluid handled on both faces of the piston — and the discharge nearly doubles, but not exactly: the rod occupies area on its own side. The rod area is a = (π/4) × 0.01² = 0.0000785 m² for a 10 mm rod, and the double-acting theoretical discharge is Q_th(DA) = (2A − a)·L·N/60 = (2 × 0.0078540 − 0.0000785) × 0.1 × 40/60 = 1.0419616 L/s. The factor worth memorising is the discharge factor 2 − a/A = 2 − 0.01 = 1.99 EXACT: the rod costs one percent of the ideal doubling, because a/A = 0.0000785/0.0078540 = 0.01 EXACT on this register. The honest sentence: doubling the acting doubles the pumping except where the steel rod lives, and the arithmetic of the exception is one ratio.' },
    { kind: 'heading', text: 'The Rotary Gear Pump — the Positive-Displacement Cousin' },
    { kind: 'para', text: 'The rotary gear pump is the positive-displacement cousin with no piston at all: two meshing gears trap fluid in the tooth spaces and carry it around the casing from inlet to outlet, and the displacement is geometry — cubic centimetres per revolution — rather than a swept stroke. The carried register: displacement 16 cm³/rev at 1450 rpm. The theoretical discharge is the displacement times the speed: Q_th = 16 × 1450/60 = 386.7 cm³/s = 23.2 L/min — the same product law as the reciprocator\u2019s A·L·N/60, with the displacement doing the job of area times stroke. The honest delivery is discounted by the volumetric efficiency: at η_vol = 0.95, Q_act = 0.95 × 23.2 = 22.04 L/min, the 5% loss being back-leak through the clearances between teeth, tips and casing — the rotary analogue of slip, with a different address: not valves that fill imperfectly, but high-pressure fluid sneaking back to the suction side through manufacturing clearances. Note what the machine refuses to do: it cannot tailor its discharge to the load — positive displacement means the geometry dictates the flow, and the pressure takes care of itself.' },
    { kind: 'callout', tone: 'warn', title: 'Slip means two different things in this seat', text: 'In the reciprocating register, slip = 1 − Cd = 3% EXACT: the fraction of theoretical discharge lost to imperfect filling and valve leakage. In the rotary register, the analogous 5% loss is a volumetric-efficiency shortfall — back-leak through clearances — and not every book calls it slip. The exam\u2019s trap is the sign: slip is a LOSS, always subtracted from the theoretical read; an answer of −3%, or of 103% delivery, has the arithmetic inverted.' },
    { kind: 'heading', text: 'One Table, Three Registers, One Look Ahead' },
    { kind: 'table', caption: 'The seat\u2019s three registers (plus the rotary cousin) in one table — the frame, the vector law, the pinned verdict, the honest loss', head: ['Register', 'The frame it rides', 'The vector law it uses', 'The pinned verdict', 'The honest loss'], rows: [
      ['Pelton impulse', 'the bucket point at speed u', 'V1 = u + Vr1 collinear at inlet; V2 = u + Vr2 at 15° from reversal', 'η_h = 0.9046912; ideal 0.9936; shaft 319.5007293 kW', 'friction (k = 0.85) plus the 15° deviation'],
      ['Kaplan propeller', 'the blade section at radius r', 'V = u(r) + Vr with Vf common to all radii', 'Ns = 537.2849659; Q = 94.3859252 m³/s; D = 5.3491408 m', 'every radius needs its own β1; η_o = 0.90 overall'],
      ['Reciprocating pump', 'the piston of the ch.1 slider-crank', 'the piston law v(θ) = ωr(sinθ + (r/2l)sin2θ)', 'Q_th = 0.5235988 L/s; Q_act = 0.5078908 L/s; 2 − a/A = 1.99', 'slip = 1 − Cd = 3% EXACT'],
      ['Rotary gear pump', 'the trapped tooth-space volumes', 'no polygon — pure displacement, 16 cm³/rev', 'Q_th = 23.2 L/min; Q_act = 22.04 L/min', '5% back-leak through the clearances'],
    ] },
    { kind: 'para', text: 'Read the table down its law column and the seat\u2019s thesis closes: one subtraction — V = u + Vr — dressed three ways. The Pelton register\u2019s triangle collapses to a line at inlet and opens 15° at outlet; the Kaplan register\u2019s triangle must be redrawn at every radius because its frame speeds up along the span; the pump needs no polygon at all beyond the piston law the first chapter had already priced. What the three costumes share is the discipline: name the frame, subtract honestly, and let the efficiency or the slip say what the contact cost. Chapter 3 grows the polygons a second ring — acceleration — where every velocity edge sprouts a tangential and a normal component, and the same frame discipline decides which surprises a sliding frame is owed. The velocity shelf of chapter 2 ends here, with machines.' },
    { kind: 'callout', tone: 'exam', title: 'What the register asks at the exam', text: 'From this syllabus line the paper\u2019s habits are predictable: a Pelton efficiency chain (V1 from H and Cv, u from the speed ratio, Vw2 from k and the deviation angle, then η_h), a specific-speed placement (compute Ns, name the band, name the machine), and a pump discharge with slip or the double-acting factor. Each is a two-minute arithmetic on the formulas carded here — the danger is never the calculus, it is the frame discipline: whose speed is u, which velocity is relative, and which direction the slip subtracts.' },
    { kind: 'terms', items: [
      { term: 'velocity triangle', def: 'the vector decomposition at a moving blade: V = u + Vr — absolute equals blade point plus relative; the lesson 2.2 polygon with the blade frame replacing the link frame.' },
      { term: 'bucket (blade) frame', def: 'the reference frame riding the blade point at speed u; the frame whose motion is subtracted to obtain the relative velocity the fluid appears to have from the blade.' },
      { term: 'Pelton impulse register', def: 'this seat\u2019s carried impulse deck: H = 120 m, Cv = 0.98, V1 = 47.5517167 m s⁻¹, u = 21.8737897 m s⁻¹, two jets of 0.15 m³/s, N = 600 rpm, η_h = 0.9046912.' },
      { term: 'Kaplan propeller register', def: 'this seat\u2019s carried propeller deck: N = 120 rpm, P = 10,000 kW, H = 12 m, η_o = 0.90, Ns = 537.2849659, Q = 94.3859252 m³/s, D = 5.3491408 m, tip β1 = 11.3322821°.' },
      { term: 'specific speed', def: 'the shape index $N_s = N\\sqrt{P}/H^{1.25}$ (N rpm, P kW, H m); metric bands: impulse < 60, Francis 60-400, propeller/Kaplan 300-1200 — a design map, not a ranking.' },
      { term: 'reciprocating pump discharge', def: 'the swept-volume product $Q_{th} = ALN/60$; double-acting $(2A - a)LN/60$; on the register Q_th = 0.5235988 L/s and Q_th(DA) = 1.0419616 L/s.' },
      { term: 'slip', def: 'the theoretical discharge\u2019s lost fraction: slip = 1 − Cd, 3% EXACT on the carried register; the rotary cousin\u2019s analogue is the 5% back-leak through clearances.' },
      { term: 'jet ratio', def: 'm = D/d, the bucket circle\u2019s diameter over the jet\u2019s; 10.9864294 on the register — comfortably inside the efficient band the references quote.' },
    ] },
    { kind: 'exercises', title: 'Exercises — run the registers yourself', sets: [
      { level: 'L1', questions: [
        { q: 'The Pelton jet arrives at V1 = 47.5517167 m s⁻¹ while the bucket rides at u = 21.8737897 m s⁻¹. State the velocity-triangle law and read the inlet relative speed.', solution: [
          'Split the law first: V = u + Vr — absolute equals blade point plus relative, lesson 2.2\u2019s subtraction in a blade frame.',
          'Take the Pelton special case: jet and bucket are collinear at inlet, so the triangle collapses to a line — a plain difference of speeds.',
          'Now subtract: Vr1 = V1 − u = 47.5517167 − 21.8737897 = 25.6779270 m s⁻¹ — the jet\u2019s speed as the bucket\u2019s crew sees it.',
          'So name the edges: V1 absolute, u the frame, Vr1 relative — and u belongs to the bucket, never to the water.',
          'Check the sense: the bucket runs away from the jet, so the read must come out smaller — 25.6779270 < 47.5517167, as physics demands.',
          'Hence Vr1 = 25.6779270 m s⁻¹ — the inlet read every later Pelton number is built on.',
        ], answer: 'V = u + Vr; collinear at inlet, so Vr1 = V1 − u = 47.5517167 − 21.8737897 = 25.6779270 m s⁻¹.' },
        { q: 'State the single-acting discharge law and compute the theoretical delivery of the carried pump: bore 100 mm, stroke 100 mm, N = 40 rpm.', solution: [
          'Split the law: Q_th = A·L·N/60 — the swept volume per second, one stroke swept per revolution.',
          'Take the area first: A = (π/4) × 0.1² = 0.0078540 m² for the 100 mm bore.',
          'Now multiply: Q_th = 0.0078540 × 0.1 × 40/60 = 0.0005236 m³/s.',
          'So convert: 0.0005236 m³/s = 0.5235988 L/s — litres, the exam\u2019s preferred unit.',
          'Check the costume: the ch.1 slider-crank re-dressed — same geometry, a fluid question asked of the same ride.',
          'Hence Q_th = 0.0005236 m³/s = 0.5235988 L/s, before any coefficient is charged.',
        ], answer: 'Q_th = A·L·N/60 = 0.0078540 × 0.1 × 40/60 = 0.0005236 m³/s = 0.5235988 L/s.' },
        { q: 'The rotary gear pump displaces 16 cm³ per revolution at 1450 rpm with η_vol = 0.95. Read theoretical and actual delivery, and name the loss\u2019s address.', solution: [
          'Split the law: displacement × speed — the product law again, the tooth-space volume doing area-times-stroke\u2019s job.',
          'Take the product: Q_th = 16 × 1450/60 = 386.6667 cm³/s = 23.2 L/min.',
          'Now charge the volumetric honesty: Q_act = 0.95 × 23.2 = 22.04 L/min.',
          'So name the address: 5% back-leak through the clearances between teeth, tips and casing — the rotary analogue of slip, at a different address than valve lag.',
          'Check the character: positive displacement — geometry dictates the flow, the pressure takes care of itself, no tailoring to the load.',
          'Hence Q_th = 23.2 L/min and Q_act = 22.04 L/min, the 5% loss owned by clearance back-leak.',
        ], answer: 'Q_th = 16 × 1450/60 = 23.2 L/min; Q_act = 0.95 × 23.2 = 22.04 L/min — a 5% clearance back-leak.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The same nozzle and Cv = 0.98 are moved to a 150 m head. Compute the new jet speed, then the new bucket speed at the same ratio u = 0.46·V1.', solution: [
          'Split the chain: V1 = Cv·√(2gH) — the head\u2019s ideal speed discounted by the nozzle\u2019s coefficient, with g = 9.81 m s⁻².',
          'Take the ideal speed at H = 150 m: √(2 × 9.81 × 150) = √2943 = 54.2494240 m s⁻¹ — the square root shown.',
          'Now discount: V1 = 0.98 × 54.2494240 = 53.1644355 m s⁻¹ — up from 47.5517167 on the 120 m register, in the ratio √(150/120).',
          'So carry the design ratio: u = 0.46 × 53.1644355 = 24.4556403 m s⁻¹ — the same 0.46 parking, riding faster with the jet.',
          'Check the scaling: V1 grows as √H and u as V1 — every downstream read rebuilds from these two numbers alone.',
          'Hence V1 = 53.1644355 m s⁻¹ and u = 24.4556403 m s⁻¹ on the 150 m register.',
        ], answer: '√(2 × 9.81 × 150) = 54.2494240; V1 = 0.98 × 54.2494240 = 53.1644355 m s⁻¹; u = 0.46 × 53.1644355 = 24.4556403 m s⁻¹.' },
        { q: 'Walk the carried pump\u2019s slip ladder — Q_th = 0.5235988 L/s, Cd = 0.97 — and read Q_act and the slip, saying what the slip is a fraction OF.', solution: [
          'Split the ladder\u2019s rungs: theoretical discharge, the × Cd step, actual delivery, the slip read — four stations, one honest loss.',
          'Take the first rung as given: Q_th = 0.5235988 L/s, the L1 read.',
          'Now charge the coefficient: Q_act = 0.97 × 0.5235988 = 0.5078908 L/s — the honest delivery once valves lag and leakage seeps.',
          'So read the last rung: slip = 1 − Cd = 1 − 0.97 = 3% EXACT — a fraction of the THEORETICAL read, never of the actual.',
          'Check the figure and the sign: the slip-ladder strip draws exactly these rungs — Q_th, the × Cd step, Q_act, the 3% read — and the ladder descends, never climbs, for slip is a loss: −3% or a 103% delivery has the arithmetic inverted.',
          'Hence Q_act = 0.5078908 L/s and slip = 3% EXACT, taken of Q_th.',
        ], figures: [{ caption: 'The slip ladder on the carried register: Q_th = 0.5235988 L/s descends the × Cd 0.97 step to Q_act = 0.5078908 L/s and the 3% slip read, with the double-acting box 2 − a/A = 1.99 at the right.', svg: tomGS2() }], answer: 'Q_act = 0.97 × 0.5235988 = 0.5078908 L/s; slip = 1 − Cd = 3% EXACT, a fraction of the theoretical discharge.' },
        { q: 'Compute the carried Kaplan\u2019s specific speed — N = 120 rpm, P = 10,000 kW, H = 12 m — name its band, then read Ns if the same machine ran at 150 rpm.', solution: [
          'Split the formula: Ns = N·√P/H¹·²⁵ (N rpm, P kW, H m) — a shape index, not a merit mark.',
          'Take the head term first: 12¹·²⁵ = 22.3345166.',
          'Now the numerator: N√P = 120 × √10000 = 120 × 100 = 12000.',
          'So divide: Ns = 12000/22.3345166 = 537.2849659 — inside the propeller/Kaplan band 300-1200, clear of the honest 300-400 overlap.',
          'Check the census doing its job: the read CONFIRMS the machine choice before any geometry is drawn — nobody parks a Pelton at 537.',
          'Take the ratio read last: Ns scales as N with P and H pinned, so at 150 rpm Ns = 537.2849659 × 150/120 = 671.6062074 — deeper in the same band.',
          'Hence Ns = 537.2849659, propeller band; at 150 rpm it reads 671.6062074.',
        ], answer: 'Ns = 120 × 100/22.3345166 = 537.2849659 — propeller/Kaplan band; at N = 150 rpm, Ns = 671.6062074.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The ideal u-turn efficiency reads 0.9936 but the banked η_h is 0.9046912. Account for the whole gap, naming each owner and its number.', solution: [
          'Split the ceiling first: the ideal u-turn bucket — no friction, full reversal — reads η = 4ρ(1−ρ) with ρ = u/V1; the register parks at 0.46.',
          'Take the parked ceiling: 4 × 0.46 × 0.54 = 0.9936 EXACT — the curve\u2019s promise at ρ = 0.46, a hair below its 0.5 peak.',
          'Now owner one, friction: inside the bucket Vr shrinks by k = 0.85, so Vr2 = 0.85 × 25.6779270 = 21.8262380 m s⁻¹ — the relative edge leaves weakened.',
          'Now owner two, deviation: the exit turns 15° short of full reversal, so Vw2 = u − Vr2·cos15° = 21.8737897 − 21.0825269 = 0.7912627 m s⁻¹ — not the zero the ideal u-turn would bank.',
          'So price the actual: η_h = 2u(V1 − Vw2)/V1² = 2 × 21.8737897 × 46.7604540/2261.1658 = 0.9046912.',
          'Check the ledger closes: 0.9936 − 0.9046912 = 0.0889, and the strip\u2019s gap arrow labels exactly these two owners — nothing else hides in the gap.',
          'Hence the 0.0889 gap is owned by friction (k = 0.85, Vr2 = 21.8262380) and the 15° deviation (Vw2 = 0.7912627), landing η_h at 0.9046912.',
        ], figures: [{ caption: 'The η-honesty strip: the ideal u-turn bar at 0.9936 over the banked bar at 0.9046912, the 0.0889 gap arrow labelled with its two owners — friction (k 0.85) and the 15° deviation.', svg: tomGS1() }], answer: 'Ideal 0.9936 = 4 × 0.46 × 0.54; actual η_h = 0.9046912; gap 0.0889 owned by friction (Vr2 = 21.8262380) and the 15° deviation (Vw2 = 0.7912627).' },
        { q: 'Make the carried pump double-acting (10 mm rod). Why is the factor 1.99 and not 2, what is Q_th(DA), and what would a 20 mm rod give?', solution: [
          'Split the bookkeeping: both piston faces pump, so the return stroke adds the rod side — but the rod OCCUPIES area on its own side.',
          'Take the areas: A = 0.0078540 m² and the rod\u2019s a = (π/4) × 0.01² = 0.0000785 m².',
          'Now write the law: Q_th(DA) = (2A − a)·L·N/60 = (2 × 0.0078540 − 0.0000785) × 0.1 × 40/60 = 1.0419616 L/s.',
          'So read the factor: Q_th(DA)/Q_th(SA) = 2 − a/A = 2 − 0.01 = 1.99 EXACT — the rod costs one percent of the doubling, a/A = (10/100)² = 0.01 EXACT.',
          'Check the ratio: 1.0419616/0.5235988 reads 1.99 at the quoted precision — the doubling, minus exactly the rod\u2019s share.',
          'Now the 20 mm variant: area ratios go as diameter squared, so a/A = (20/100)² = 0.04, the factor drops to 2 − 0.04 = 1.96, and Q_th(DA) = 1.96 × 0.5235988 = 1.0262536 L/s.',
          'Hence factor 1.99 EXACT with Q_th(DA) = 1.0419616 L/s on the 10 mm rod; factor 1.96 with 1.0262536 L/s on a 20 mm rod.',
        ], answer: 'Factor 2 − a/A = 1.99 EXACT (a/A = 0.01), Q_th(DA) = 1.0419616 L/s; a 20 mm rod gives a/A = 0.04, factor 1.96, Q_th(DA) = 1.0262536 L/s.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The Kaplan register must deliver P = 10,000 kW from H = 12 m at η_o = 0.90. Compute Q, then re-read it if η_o fell to 0.80 — which way does each move push the annulus?', solution: [
          'Split the power register: the water carries, each second, the energy that becomes shaft power after the overall efficiency — Q = P/(ρgH·η_o).',
          'Take the register\u2019s read: Q = 10⁷/(1000 × 9.81 × 12 × 0.9) = 94.3859252 m³/s — a river, as the propeller band promised.',
          'Now the honest variant: with η_o = 0.80 the SAME power needs more water — Q = 10⁷/(1000 × 9.81 × 12 × 0.8) = 106.1841658 m³/s.',
          'So read the ratio law: Q grows by 0.9/0.8 = 1.125, and 94.3859252 × 1.125 = 106.1841658 — 12.5% more river for the lazier machine.',
          'Check the geometry consequence: the annulus swallows Q at the design Vf = 5 m s⁻¹, so more Q demands more D — the register\u2019s own read stands at D = √(Q/((π/4)(1 − 0.4²)·Vf)) = 5.3491408 m, the diameter the tip triangle is drawn on.',
          'Hence Q = 94.3859252 m³/s at η_o = 0.90 and 106.1841658 m³/s at 0.80 — efficiency lost is river demanded.',
        ], answer: 'Q = 10⁷/(1000 × 9.81 × 12 × 0.9) = 94.3859252 m³/s; at η_o = 0.80, Q = 94.3859252 × 1.125 = 106.1841658 m³/s — bigger Q, bigger annulus.' },
        { q: 'From the carried Pelton register read D, d and the jet ratio m; then re-read D and m at N = 300 rpm with everything else pinned.', solution: [
          'Split the geometry triplet: all three come from the register\u2019s own numbers — u and N give D, Q and V1 give d, m divides them.',
          'Take D first: D = 60u/(πN) = 60 × 21.8737897/(π × 600) = 0.6962644 m — the pitch diameter that makes 21.8738 m s⁻¹ at 600 rpm.',
          'Now d: d = √(4Q/(πV1)) = √(4 × 0.15/(π × 47.5517167)) = 0.0633749 m — a 63.4 mm jet.',
          'So m = D/d = 0.6962644/0.0633749 = 10.9864294 — the bucket circle skimming just under eleven jet diameters, inside the efficient band.',
          'Now the speed change: D scales as 1/N with u pinned, so halving N to 300 rpm DOUBLES the diameter — D = 2 × 0.6962644 = 1.3925288 m.',
          'Check what does not move: d depends only on Q and V1, both pinned — d stays 0.0633749 m, so m, a doubled D over an unmoved d, doubles too: m = 2 × 10.9864294 = 21.9728588.',
          'Hence D = 0.6962644 m, d = 0.0633749 m, m = 10.9864294; at 300 rpm D = 1.3925288 m and m = 21.9728588, with d unmoved.',
        ], answer: 'D = 0.6962644 m, d = 0.0633749 m, m = 10.9864294; halving N doubles D to 1.3925288 m and m to 21.9728588 — d feels nothing.' },
      ] },
      { level: 'L5', questions: [
        { q: 'On the carried pump (N = 40 rpm, r = 50 mm, l = 200 mm) read the piston speed at θ = 90°, the mean speed and their ratio; then re-read all three at N = 60 rpm and say what changed.', solution: [
          'Split the ride: the ch.1 exact law v(θ) = ωr(sinθ + (r/2l)sin2θ) — and at θ = 90° the rod term dies, sin2θ vanishing there.',
          'Take ω first: ω = 2πN/60 = 2π × 40/60 = 4.1887902 rad s⁻¹.',
          'Now the peak: v(90°) = ωr = 4.1887902 × 0.05 = 0.2094395 m s⁻¹ — the rod absent at this station, the read EXACT, not approximate.',
          'So the mean: the stroke per second is 2LN/60 = 2 × 0.1 × 40/60 = 0.1333333 m s⁻¹.',
          'Check the identity: peak/mean = 0.2094395/0.1333333 = π/2 EXACT — the SHM identity survives the rod-corrected ride, whose 90° displacement (56.35 mm) shifts the peak\u2019s position, never its size.',
          'Now the 60 rpm re-read: ω = 6.2831853, v_peak = 0.3141593 m s⁻¹, mean = 2 × 0.1 × 60/60 = 0.2 m s⁻¹ — both speeds scale with N.',
          'Check the ratio again: 0.3141593/0.2 = π/2, unchanged — the ratio is a shape number, blind to the speed.',
          'Hence at 40 rpm: 0.2094395 and 0.1333333 m s⁻¹ with ratio π/2 EXACT; at 60 rpm: 0.3141593 and 0.2 m s⁻¹ with the ratio still π/2.',
        ], answer: 'v(90°) = ωr = 0.2094395 m s⁻¹, mean = 0.1333333 m s⁻¹, ratio π/2 EXACT; at 60 rpm: 0.3141593 and 0.2 m s⁻¹, ratio still π/2 — only the sizes moved.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Specify the speed: a double-acting unit on the carried geometry (bore 100 mm, stroke 100 mm, 10 mm rod, Cd = 0.97) must deliver at least 1.5 L/s ACTUAL. Decide between the standard speeds 40 and 60 rpm, and verify the winner.', solution: [
          'Split the demand: the spec prices the ACTUAL delivery, so the theoretical read must clear 1.5/0.97 — the slip ladder climbed in reverse.',
          'Take the theoretical target: Q_th needed = 1.5/0.97 = 1.5463918 L/s.',
          'Now the 40 rpm endowment: Q_th(DA) = 1.0419616 L/s, and after the coefficient Q_act = 0.97 × 1.0419616 = 1.0107028 L/s < 1.5 — 40 rpm is defeated outright.',
          'So invoke the scaling law: Q_th ∝ N with geometry pinned, N needed = 40 × 1.5463918/1.0419616 = 59.3646 rpm — and speeds are chosen UP, never down: 60 rpm.',
          'Check the candidate\u2019s theory: at N = 60 the product law reads Q_th(DA) = (2A − a)·L·N/60 with N/60 = 1 — 1.5629423 L/s at full precision.',
          'Now charge the coefficient: Q_act = 0.97 × 1.5629423 = 1.5160541 L/s ≥ 1.5 — the spec clears, slip honestly priced.',
          'Check the other road: 40 rpm could only be rescued by a bigger bore or stroke — geometry the question fixed.',
          'Hence 60 rpm: Q_th(DA) = 1.5629423 L/s and Q_act = 1.5160541 L/s ≥ 1.5 L/s — the least standard speed that meets the spec.',
        ], answer: '40 rpm fails (Q_act = 1.0107028 L/s); N needed = 59.3646, so take 60 rpm: Q_th(DA) = 1.5629423 L/s, Q_act = 1.5160541 L/s ≥ 1.5 L/s.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'On the ideal u-turn curve η = 4ρ(1−ρ) with ρ = u/V1, the efficiency peaks at which speed ratio?', options: [
        '0.46 — the register\u2019s parked ratio, mistaken for the optimum',
        '0.54 — that parking\u2019s complement, mistaken for the optimum',
        '0.5 — where 4ρ(1−ρ) peaks EXACT: 4 × 0.5 × 0.5 = 1',
        '1/π ≈ 0.3183 — a constant borrowed from the pump\u2019s piston-ride identity',
        '0.25 — half of the half, read off no curve at all',
      ], answer: 2, explain: 'Differentiate 4ρ(1−ρ) or complete the square: the peak sits at ρ = 0.5, where η reads 1 — option 2. Option 0 confuses the register\u2019s HONEST parking at 0.46 (chosen for bucket clearance, not for the curve\u2019s top) with the optimum. Option 1 quotes 1 − ρ of that parking. Option 3 borrows π from the pump\u2019s piston-ride identity, a different machine\u2019s constant. Option 4 takes a square root no curve asked for. The register banks 0.9936 at 0.46 precisely because it sits near, but honestly below, the optimum.' },
      { q: 'The carried Kaplan register computes Ns = 537.2849659 (N = 120 rpm, P = 10,000 kW, H = 12 m). The honest placement on the metric census reads…', options: [
        'the impulse shelf, below 60 — as if the number lost a factor of ten',
        'the Francis band 60-400 — the head exponent fumbled so H¹·²⁵ read small',
        'the Pelton sub-band 8.5-30 — the single-jet range quoted as governing',
        'none of the bands — 537 overshooting a census that must top out lower',
        'the propeller/Kaplan band 300-1200 — and the read CONFIRMS the machine choice',
      ], answer: 4, explain: 'Ns = N·√P/H¹·²⁵ = 120 × 100/22.3345166 = 537.2849659, squarely in the propeller/Kaplan band 300-1200 — option 4, the census confirming the machine choice before any geometry. Option 0 misplaces a propeller on the impulse shelf. Option 1 files it as Francis by fumbling the 1.25 head exponent. Option 2 quotes the Pelton sub-band 8.5-30 as if it governed every machine. Option 3 distrusts a correct read — the bands top out at 1200 and 537 sits inside.' },
      { q: 'The carried single-acting pump reads Q_th = 0.5235988 L/s with Cd = 0.97. Slip and actual delivery read…', options: [
        'slip = 1 − Cd = 3% EXACT, and Q_act = 0.97 × 0.5235988 = 0.5078908 L/s',
        'slip = −3% — the pump GAINS 3% on the theoretical read',
        'slip = 97% — the coefficient of discharge itself read as the loss',
        'slip = 3% of Q_act, so Q_act = 1.03 × 0.5235988 = 0.5393068 L/s',
        'slip = 0.03 L/s — a percentage demoted to an absolute volume',
      ], answer: 0, explain: 'Slip is defined as 1 − Cd, a LOSS always subtracted from the theoretical read: 3% EXACT, Q_act = 0.5078908 L/s — option 0. Option 1 inverts the sign and grants the pump a gain it never earned. Option 2 quotes Cd itself as the loss — 97% would make the pump nearly useless. Option 3 takes the fraction of the WRONG base (the actual, not the theoretical) and inflates the delivery. Option 4 demotes a percentage to an absolute volume. The warn callout made the sign discipline the exam trap.' },
      { q: 'The carried pump runs double-acting, 10 mm rod on a 100 mm bore. The discharge factor and Q_th(DA) read…', options: [
        '2 − a/A = 1.99 EXACT, giving Q_th(DA) = 1.0419616 L/s',
        'exactly 2 — the rod is thin enough to ignore at any precision',
        '2 − 0.1 = 1.9 — the rod\u2019s DIAMETER ratio read where the AREA ratio belongs',
        '2 + a/A = 2.01 — the rod\u2019s area ADDED to the swept volume',
        '1.01 — the rod\u2019s share a/A misquoted as the factor itself',
      ], answer: 0, explain: 'The return stroke adds the rod side, but the rod occupies area there: Q_th(DA) = (2A − a)·L·N/60, factor 2 − a/A with a/A = (10/100)² = 0.01 EXACT — 1.99, and Q_th(DA) = 1.0419616 L/s — option 0. Option 1 ignores the rod the question named. Option 2 is the classic slip: 10/100 is a diameter ratio, but areas go as the square. Option 3 lets the rod ADD volume it physically blocks. Option 4 quotes the rod\u2019s share as the factor. One percent of the doubling, priced honestly.' },
      { q: 'At the Kaplan tip station (Vf = 5, Vw1 = 8.6602540, u_tip = 33.6096431 m s⁻¹), the relative velocity\u2019s whirl component reads…', options: [
        '42.2698971 m s⁻¹ — u_tip and Vw1 added as if they pointed alike',
        '24.9493891 m s⁻¹ — u_tip − Vw1, the blade tip outrunning the whirl',
        '8.6602540 m s⁻¹ — the absolute frame\u2019s whirl quoted as the relative component',
        '5 m s⁻¹ — Vf borrowed into the whirl slot',
        '25.4454714 m s⁻¹ — the full relative speed quoted as its whirl component',
      ], answer: 1, explain: 'The triangle\u2019s law V = u + Vr puts the relative whirl leg at u − Vw1 = 33.6096431 − 8.6602540 = 24.9493891 m s⁻¹ — option 1, the tip outrunning the whirl it meets. Option 0 adds components that oppose along the whirl axis. Option 2 quotes the absolute whirl as if the blade stood still. Option 3 swaps the axial component into the whirl slot. Option 4 quotes the hypotenuse 25.4454714 — the whole relative speed — where only its whirl leg was asked.' },
    ] },
  ],
}

export default lessonTom203
