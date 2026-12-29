import type { Block, Lesson } from '../../../types'

// seat 10.4 (tom1004), ENG RUN 53 — theory-of-machines ch.10 'Vibrations',
// lesson 'Critical Speed and Whirling of Shafts'. Born ELI5 (amendment 17,
// 2026-12-28): the voice of docs/project/ELI5_PEDAGOGY.md carries the whole seat.
// Orchestrator direct-write on the banked spec (spec-tom1004.md) — the
// degraded-gateway law, seventh cycle. Every number rides scripts/pin_check_tm10.py
// (172 checks, 0 FAILURES — register R10d the shaft register), at engine truth
// exactly, g = 9.81 m·s⁻².
// REGISTER R10d (light shaft k = 6000 N·m⁻¹, disc m = 6 kg, e = 0.0002 m):
//   ω_c = √(k/m) = √1000 = 31.622777 rad·s⁻¹; f_c = 5.032921 Hz; N_c = 301.975273 rpm.
//   δ_st = m·g/k = 0.009810 m; g/δ_st = 1000 EXACT → √ = ω_c (Rayleigh single-mass).
//   whirl y = e·r²/(1−r²): r = 0.5 → +e/3 = 0.000066667 m (heavy side out);
//   r = 0.8 → +1.777778e = 0.000355556 m; r = 2 → −4/3·e = −0.000266667 m
//   (self-centering); r = 5 → −25/24·e = −0.000208333 m; r = 10 → −100/99·e =
//   −0.000202020 m; |y| → e asymptote.
//   speeds: r = 0.5 → 150.987636 rpm; r = 0.8 → 241.580218 rpm; r = 2 → 603.950545
//   rpm; r = 5 → 1509.876363 rpm.
//   damped whirl ζ = 0.05: y/e at r = 1 = 1/(2ζ) = 10 EXACT; true peak 10.012523 at
//   r_peak = 1/√(1−2ζ²) = 1.002509 (leaning supercritical).
//   75% rule: safe ω = 0.75·ω_c = 23.717082 rad·s⁻¹ = 226.481454 rpm.
//   stiffness law: k doubled → ω_c = 44.721360 (×√2), δ_st 0.004905 m, g/δ_st = 2000
//   EXACT. mass law: m doubled → ω_c = 22.360680 (÷√2).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing
// are OURS; no book figure or example appears here.

// ------------------------------------------------------------------
// helper family tomG — palette c515, font f515 (seat 10.4 only)
// ------------------------------------------------------------------
const c515 = { ink: '#1f2937', mid: '#6b7280', teal: '#0d9488', tealInk: '#2f5f5c', amber: '#b45309', orange: '#6d28d9', red: '#b91c1c', green: '#1d4ed8', panel: '#dbe3ea', sep: '#94a3b8', white: '#ffffff', cream: '#f8fafc' }
const f515 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomGSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomGTxt = (x: number, y: number, s: string, size = 13, color = c515.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f515}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomGLine = (x1: number, y1: number, x2: number, y2: number, color = c515.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c515.ink, sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGDot = (x: number, y: number, color = c515.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomGArrow = (x1: number, y1: number, x2: number, y2: number, color = c515.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomGLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomGHalo = (x: number, y: number, s: string, size = 13, color = c515.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f515}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
const tomGPoly = (pts: [number, number][], color = c515.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c515.ink, sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`
const tomGPill = (cx: number, cy: number, s: string, size = 11.5, color = c515.ink): string => {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c515.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f515}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}
const tomGBadge = (cx: number, cy: number, s: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#eef4f2" stroke="${c515.teal}" stroke-width="1.8"/><text x="${cx}" y="${cy + 4}" font-family="${f515}" font-size="11" fill="${c515.ink}" text-anchor="middle" font-weight="700">${s}</text>`

// ------------------------------------------------------------------
// body figure F1 — the Jeffcott register
// ------------------------------------------------------------------
const tomGF1 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE JEFFCOTT REGISTER — LIGHT SHAFT, ECCENTRIC DISC', 11.5, c515.ink))
  // bearings
  g.push(tomGRect(60, 180, 44, 60, c515.panel, c515.ink, 2.2, 4))
  g.push(tomGRect(696, 180, 44, 60, c515.panel, c515.ink, 2.2, 4))
  g.push(tomGHalo(82, 260, 'bearing A', 10.5, c515.ink))
  g.push(tomGHalo(718, 260, 'bearing B', 10.5, c515.ink))
  // the shaft (exaggerated bow)
  g.push(tomGPoly([[104, 208], [260, 208], [400, 236], [540, 208], [696, 208]], c515.teal, 2.6))
  g.push(tomGPoly([[104, 212], [260, 212], [400, 240], [540, 212], [696, 212]], c515.teal, 2.2))
  // the disc
  g.push(tomGRect(368, 116, 64, 84, c515.panel, c515.ink, 2.4, 6))
  g.push(tomGHalo(400, 150, 'disc m = 6 kg', 11, c515.ink))
  g.push(tomGHalo(400, 168, 'k = 6000 N·m⁻¹ (the bend)', 10, c515.tealInk))
  // geometric points S, O, G
  g.push(tomGDot(400, 226, c515.mid, 5))
  g.push(tomGHalo(416, 274, 'S — shaft centre (on the static curve)', 10.5, c515.mid, 'start'))
  g.push(tomGDot(400, 238, c515.orange, 5))
  g.push(tomGHalo(416, 292, 'O — disc centre (bent with the shaft)', 10.5, c515.orange, 'start'))
  g.push(tomGDot(412, 252, c515.red, 5))
  g.push(tomGHalo(416, 310, 'G — centre of mass (e = 0.0002 m off O)', 10.5, c515.red, 'start'))
  g.push(tomGArrow(400, 238, 412, 252, c515.red, 1.8))
  g.push(tomGHalo(300, 320, 'e — the eccentricity: nobody builds a perfect disc', 10.5, c515.ink, 'end'))
  // whirl arrow
  g.push(tomGCirc(400, 238, 44, 'none', c515.sep, 1.4, '4 4'))
  g.push(tomGArrow(444, 238, 444, 216, c515.amber, 2.2))
  g.push(tomGHalo(452, 200, 'the whirl: the bow turns once per revolution', 10.5, c515.amber, 'start'))
  g.push(tomGPill(400, 356, 'one coordinate again — the bend y; the spring is the shaft, the mass is the disc', 11))
  g.push(tomGTxt(400, 424, 'ω_c = √(k/m) = √1000 = 31.622777 rad·s⁻¹ → N_c = 301.975273 rpm — the speed the shaft fears', 10, c515.ink))
  return tomGSvg(800, 456, 'The Jeffcott register: two bearings carry a light shaft of stiffness 6000 newtons per metre bent sideways by a distance y, with a 6-kilogram disc whose centre of mass sits an eccentricity of 0.2 millimetres from the disc centre; the bow whirls once per revolution and the critical speed is 301.975273 rpm.', g)
}

// ------------------------------------------------------------------
// body figure F2 — the y/e curve
// ------------------------------------------------------------------
const tomGF2 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE WHIRL CURVE — y/e = r²/(1−r²) AND ITS POLE AT r = 1', 11.5, c515.ink))
  const x0 = 80, x1 = 740, yMid = 230, scale = 40
  g.push(tomGLine(x0, yMid, x1, yMid, c515.sep, 1.6, '5 4'))
  // below resonance branch
  const ptsL: [number, number][] = []
  for (let i = 0; i <= 120; i++) {
    const r = 0.02 + (i / 120) * (0.968 - 0.02)
    ptsL.push([x0 + (r / 3) * (x1 - x0), yMid - Math.min((r * r) / (1 - r * r), 5.6) * scale])
  }
  g.push(tomGPoly(ptsL, c515.teal, 2.8))
  // above resonance branch
  const ptsR: [number, number][] = []
  for (let i = 0; i <= 150; i++) {
    const r = 1.032 + (i / 150) * (3 - 1.032)
    ptsR.push([x0 + (r / 3) * (x1 - x0), yMid - (r * r) / (1 - r * r) * scale])
  }
  g.push(tomGPoly(ptsR, c515.orange, 2.8))
  // pole
  const poleX = x0 + (1 / 3) * (x1 - x0)
  g.push(tomGLine(poleX, 80, poleX, 380, c515.red, 1.8, '5 4'))
  g.push(tomGHalo(poleX - 8, 96, 'the pole at r = 1: resonance', 10.5, c515.red, 'end'))
  // marked points
  g.push(tomGDot(x0 + (0.5 / 3) * (x1 - x0), yMid - (0.25 / 0.75) * scale, c515.teal, 5))
  g.push(tomGHalo(x0 + (0.5 / 3) * (x1 - x0), yMid - (0.25 / 0.75) * scale - 12, 'r = 0.5: y = +e/3', 10, c515.tealInk))
  g.push(tomGDot(x0 + (0.8 / 3) * (x1 - x0), yMid - (0.64 / 0.36) * scale, c515.teal, 5))
  g.push(tomGHalo(x0 + (0.8 / 3) * (x1 - x0) + 10, yMid - (0.64 / 0.36) * scale - 6, 'r = 0.8: +1.777778 e', 10, c515.tealInk, 'start'))
  g.push(tomGDot(x0 + (2 / 3) * (x1 - x0), yMid - (-4 / 3) * scale, c515.orange, 5))
  g.push(tomGHalo(x0 + (2 / 3) * (x1 - x0) + 10, yMid - (-4 / 3) * scale + 16, 'r = 2: −4/3 e (flipped)', 10, c515.amber, 'start'))
  g.push(tomGHalo(620, 130, 'above the pole: y < 0 — self-centering', 10.5, c515.orange))
  g.push(tomGHalo(170, 130, 'below: y > 0 — heavy side out', 10.5, c515.teal))
  g.push(tomFPill5(400, 424, 'the ledger divides by (1−r²): at r = 1 it asks for infinite bow — resonance', 11))
  return tomGSvg(800, 456, 'The whirl curve: below the critical ratio the deflection grows from a third of the eccentricity at r = 0.5 to 1.777778 times it at r = 0.8, the curve poles upward at r = 1, and above the pole the deflection is negative — minus four-thirds of the eccentricity at r = 2 — as the rotor self-centers.', g)
}
function tomFPill5(cx: number, cy: number, s: string, size: number): string {
  const w = s.length * size * 0.52 + 28
  return `<rect x="${cx - w / 2}" y="${cy - size * 1.15}" width="${w}" height="${size * 2.3}" rx="${size * 1.15}" fill="#eef4f2" stroke="${c515.teal}" stroke-width="1.4"/><text x="${cx}" y="${cy + size * 0.42}" font-family="${f515}" font-size="${size}" fill="${c515.ink}" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`
}

// ------------------------------------------------------------------
// body figure F3 — the three positions (S-O-G geometry)
// ------------------------------------------------------------------
const tomGF3 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE THREE POSITIONS — WHERE G SITS AS r SWEEPS', 11.5, c515.ink))
  const panel = (ox: number, r: string, title: string, col: string, offset: number) => {
    g.push(tomGRect(ox, 56, 226, 220, c515.cream, c515.sep, 1.5, 8))
    g.push(tomGHalo(ox + 113, 82, title, 11, col))
    // shaft axis line
    g.push(tomGLine(ox + 30, 150, ox + 196, 150, c515.mid, 1.6, '4 3'))
    g.push(tomGHalo(ox + 30, 142, 'S', 11, c515.mid, 'middle', '700'))
    // disc centre O
    g.push(tomGDot(ox + 113 + offset, 150, c515.orange, 6))
    g.push(tomGHalo(ox + 113 + offset, 172, 'O', 11, c515.orange, 'middle', '700'))
    // mass centre G
    g.push(tomGDot(ox + 113 + offset + (offset >= 0 ? 22 : -14), 150, c515.red, 6))
    g.push(tomGHalo(ox + 113 + offset + (offset >= 0 ? 22 : -14), 172, 'G', 11, c515.red, 'middle', '700'))
    // eccentricity arrow
    g.push(tomGArrow(ox + 113 + offset, 150, ox + 113 + offset + (offset >= 0 ? 22 : -14), 150, c515.red, 1.6))
    g.push(tomGHalo(ox + 113, 214, r, 10.5, col, 'middle', '700'))
  }
  panel(24, 'r = 0.5 → y = +e/3', 'BELOW: heavy side out', c515.teal, 26)
  panel(288, 'r = 1 → the pole', 'AT: the bow runs away', c515.amber, 0)
  g.push(tomGHalo(401, 214, 'y → ∞ (damped: 10.012523 e)', 10, c515.amber))
  panel(552, 'r = 2 → y = −4/3 e', 'ABOVE: G between O and S', c515.orange, 40)
  g.push(tomGHalo(401, 250, 'the sign flip: G crosses the shaft axis at resonance', 10.5, c515.ink))
  g.push(tomGPill(400, 300, 'below, the heavy side leads the bow; above, the bow chases the light side — the rotor swings about its own G', 11))
  g.push(tomGTxt(400, 424, 'self-centering: |y| → e as r → ∞ — the disc rides a ring of radius exactly its own eccentricity', 10, c515.ink))
  return tomGSvg(800, 456, 'The three positions of the mass centre: below the critical ratio G swings outside the disc centre O with the bow at a third of the eccentricity; at the pole the bow runs away; above it G sits between O and the shaft centre S as the rotor centers itself on its own eccentricity.', g)
}

// ------------------------------------------------------------------
// body figure F4 — the self-centering asymptote
// ------------------------------------------------------------------
const tomGF4 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE SELF-CENTERING ASYMPTOTE — |y|/e SETTLES TO 1', 11.5, c515.ink))
  const x0 = 90, x1 = 720, yBase = 300, scale = 220
  g.push(tomGLine(x0, yBase, x1, yBase, c515.ink, 2))
  // asymptote |y|/e = 1
  g.push(tomGLine(x0, yBase - scale, x1, yBase - scale, c515.red, 1.8, '5 4'))
  g.push(tomGHalo(716, yBase - scale - 8, 'the e-ring: |y| = e', 10.5, c515.red, 'end'))
  const pts: [number, number][] = []
  for (let i = 0; i <= 220; i++) {
    const r = 1.05 + (i / 220) * 9
    pts.push([x0 + ((r - 1.05) / 9) * (x1 - x0), yBase - Math.min((r * r) / (r * r - 1), 3.2) * scale])
  }
  g.push(tomGPoly(pts, c515.orange, 2.8))
  // register points
  const mark = (r: number, label: string) => {
    const x = x0 + ((r - 1.05) / 9) * (x1 - x0)
    const v = (r * r) / (r * r - 1)
    g.push(tomGDot(x, yBase - v * scale, c515.teal, 5))
    g.push(tomGHalo(x + 6, yBase - v * scale - 12, label, 10, c515.tealInk, 'start'))
  }
  mark(2, 'r = 2: 1.333333 e')
  mark(5, 'r = 5: 1.041667 e')
  mark(10, 'r = 10: 1.010101 e')
  for (const r of [2, 5, 10]) {
    const x = x0 + ((r - 1.05) / 9) * (x1 - x0)
    g.push(tomGLine(x, yBase, x, yBase + 6, c515.mid, 1.4))
    g.push(tomGHalo(x, yBase + 22, `r = ${r}`, 10, c515.mid))
  }
  g.push(tomGHalo(210, 90, 'the pole\'s far side: the bow shrinks fast past r = 2', 10.5, c515.mid))
  g.push(tomGPill(400, 424, 'turbines run supercritical ON PURPOSE: past the pole the rotor centers itself on its own eccentricity', 11))
  return tomGSvg(800, 456, 'The self-centering asymptote: past the pole the whirl magnitude falls from 1.333333 eccentricities at ratio 2 to 1.041667 at ratio 5 and 1.010101 at ratio 10, hugging the eccentricity ring — the rotor spins about its own centre of mass.', g)
}

// ------------------------------------------------------------------
// body figure F5 — the design map
// ------------------------------------------------------------------
const tomGF5 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE DESIGN MAP — THE RAYLEIGH RULER AND THE SAFE ZONE', 11.5, c515.ink))
  const x0 = 90, x1 = 730, yBase = 300, scale = 7.2
  g.push(tomGLine(x0, yBase, x1, yBase, c515.ink, 2))
  g.push(tomGLine(x0, yBase, x0, 80, c515.mid, 1.6))
  const pts: [number, number][] = []
  for (let i = 0; i <= 200; i++) {
    const d = 0.004 + (i / 200) * 0.036
    const wn = Math.sqrt(9.81 / d)
    pts.push([x0 + ((d - 0.004) / 0.036) * (x1 - x0), yBase - ((wn - 15) / 40) * (yBase - 80)])
  }
  g.push(tomGPoly(pts, c515.teal, 2.8))
  // register point
  const regX = x0 + ((0.00981 - 0.004) / 0.036) * (x1 - x0)
  const regY = yBase - ((31.622777 - 15) / 40) * (yBase - 80)
  g.push(tomGDot(regX, regY, c515.red, 6))
  g.push(tomGHalo(regX + 12, regY - 8, 'the shaft: sag 0.009810 m → ω_c = 31.622777 (N_c = 301.975273 rpm)', 10, c515.red, 'start'))
  // safe zone shading below 75%
  const safeX = x0 + ((0.00981 - 0.004) / 0.036) * (x1 - x0)
  g.push(tomGRect(x0, yBase - ((23.717082 - 15) / 40) * (yBase - 80) - 4, safeX - x0, (yBase - 80) * (8.717082 / 40) + 8, '#e7f6f1', c515.teal, 1.2, 4))
  g.push(tomGHalo((x0 + safeX) / 2, yBase - ((23.717082 - 15) / 40) * (yBase - 80) + 22, 'the 75% safe zone', 10.5, c515.tealInk, 'middle', '700'))
  g.push(tomGHalo(safeX - 4, regY + 30, 'safe ceiling 0.75·ω_c = 23.717082 → 226.481454 rpm', 10, c515.teal, 'end'))
  // stiff variant
  const stX = x0 + ((0.004905 - 0.004) / 0.036) * (x1 - x0)
  g.push(tomGDot(stX, yBase - ((44.721360 - 15) / 40) * (yBase - 80), c515.amber, 5))
  g.push(tomGHalo(stX - 10, yBase - ((44.721360 - 15) / 40) * (yBase - 80) - 8, 'k doubled: 44.721360 (δ_st 0.004905)', 10, c515.amber, 'end'))
  // heavy variant
  const hX = regX + (x1 - x0) * 0.22
  g.push(tomGDot(hX, yBase - ((22.360680 - 15) / 40) * (yBase - 80), c515.orange, 5))
  g.push(tomGHalo(hX + 8, yBase - ((22.360680 - 15) / 40) * (yBase - 80) + 16, 'm doubled: 22.360680', 10, c515.orange, 'start'))
  g.push(tomFPill5(400, 424, 'measure the sag once — √(g/δ_st) prices the shaft; stiffen to raise the danger line, fatten the disc to lower it', 11))
  return tomGSvg(800, 456, 'The design map: the critical pace falls as the square root of g over the sag; the register shaft sags 0.009810 metres for 31.622777 radians per second, doubling the stiffness raises the pace to 44.721360, doubling the disc lowers it to 22.360680, and the 75 percent safe zone sits below 23.717082.', g)
}

// ------------------------------------------------------------------
// body figure F6 — the whirler gallery
// ------------------------------------------------------------------
const tomGF6 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'THE WHIRLER GALLERY — WHO LIVES ON WHICH SIDE OF r = 1', 11.5, c515.ink))
  const panel = (ox: number, title: string, lines: string[], col: string) => {
    g.push(tomGRect(ox, 56, 172, 210, c515.cream, c515.sep, 1.5, 8))
    g.push(tomGHalo(ox + 86, 82, title, 10.5, col))
    lines.forEach((s, i) => g.push(tomGTxt(ox + 86, 112 + i * 24, s, 9.8, c515.ink)))
  }
  panel(28, 'the shop fan', ['subcritical on purpose', 'N < 0.75·N_c', 'bows: e/3 at r = 0.5', 'stiff shaft, small disc'], c515.teal)
  panel(214, 'the lab shaft', ['rides the pole', 'N_c = 301.975273 rpm', 'the thump speed', 'never idle here'], c515.amber)
  panel(400, 'the laundry drum', ['the thump at one pace', 'unbalance × resonance', 'walks at the critical', 'passes it climbing'], c515.orange)
  panel(586, 'the turbomachine', ['supercritical on purpose', 'r = 2: −4/3 e bow', 'self-centered on e', 'brisk pass at startup'], c515.red)
  g.push(tomGBadge(400, 300, '1'))
  g.push(tomGHalo(426, 304, 'whirl = synchronous: the bow turns once per revolution (forward whirl)', 10.5, c515.ink, 'start'))
  g.push(tomGBadge(400, 336, '2'))
  g.push(tomGHalo(426, 340, 'below r = 1 the heavy side leads; above r = 1 the bow chases the light side', 10.5, c515.ink, 'start'))
  g.push(tomGBadge(400, 372, '3'))
  g.push(tomGHalo(426, 376, 'the 75% rule and the brisk pass are the same law for fans and turbines', 10.5, c515.ink, 'start'))
  g.push(tomGPill(400, 424, 'one curve, four machines — the registry decides who fears the pole and who rides past it', 11))
  return tomGSvg(800, 456, 'The whirler gallery: the shop fan and the lab shaft stay subcritical under 75 percent of the critical speed, the laundry drum thumps exactly at its critical pace on the way up, and the turbomachine runs supercritical past the pole where the rotor self-centers on its own eccentricity.', g)
}

// ------------------------------------------------------------------
// solution figure S1 — the sign-flip geometry panel
// ------------------------------------------------------------------
const tomGS1 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'S1 — THE SIGN FLIP, PROVEN: y = e·r²/(1−r²) ACROSS THE POLE', 11.5, c515.ink))
  g.push(tomGRect(40, 44, 720, 210, c515.cream, c515.sep, 1.5, 8))
  const rows: [string, string, string][] = [
    ['r', 'the arithmetic', 'the read'],
    ['0.5 (150.987636 rpm)', 'y = e·0.25/0.75 = +e/3', '0.000066667 m — heavy side out'],
    ['0.8 (241.580218 rpm)', 'y = e·0.64/0.36 = +1.777778 e', '0.000355556 m — closing on the pole'],
    ['2 (603.950545 rpm)', 'y = e·4/(1−4) = −4/3 e', '−0.000266667 m — G between O and S'],
    ['5 (1509.876363 rpm)', 'y = e·25/(1−25) = −25/24 e', '−0.000208333 m — hugging the e-ring'],
  ]
  rows.forEach((r, i) => {
    const y = 80 + i * 34
    if (i === 0) {
      g.push(tomGTxt(66, y, r[0], 10.5, c515.mid, 'start'))
      g.push(tomGTxt(300, y, r[1], 10.5, c515.mid, 'start'))
      g.push(tomGTxt(560, y, r[2], 10.5, c515.mid, 'start'))
    } else {
      g.push(tomGBadge(54, y - 4, String(i)))
      g.push(tomGTxt(66, y, r[0], 10.5, c515.ink, 'start'))
      g.push(tomGTxt(300, y, r[1], 10.5, c515.ink, 'start'))
      g.push(tomGTxt(560, y, r[2], 10.5, i >= 3 ? c515.amber : c515.tealInk, 'start', '700'))
    }
  })
  g.push(tomGPill(400, 268, 'the denominator changes sign at r = 1: below it positive (bow out), above it negative (bow in) — no new physics, just the flip', 11))
  g.push(tomGTxt(400, 340, 'the centrifugal ledger: pull m·ω²(y+e) balances the shaft\'s k·y — one line of algebra, the whole curve', 10, c515.ink))
  return tomGSvg(800, 376, 'The sign-flip panel: the whirl readings march from plus a third of the eccentricity at ratio 0.5 through 1.777778 at 0.8, flip to minus four-thirds at ratio 2 and hug the ring at ratio 5 — the denominator 1 minus r squared changes sign at the pole.', g)
}

// ------------------------------------------------------------------
// solution figure S2 — the Rayleigh ruler panel
// ------------------------------------------------------------------
const tomGS2 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(400, 20, 'S2 — THE RAYLEIGH RULER: ONE SAG MEASUREMENT PRICES THE SHAFT', 11.5, c515.ink))
  g.push(tomGRect(40, 44, 340, 210, c515.cream, c515.sep, 1.5, 8))
  g.push(tomGHalo(210, 72, 'the shaft ledger', 11, c515.teal))
  const rowsL: [string, string][] = [
    ['δ_st = m·g/k', '0.009810 m'],
    ['g/δ_st', '1000 EXACT'],
    ['ω_c = √(g/δ_st)', '31.622777'],
    ['N_c = ω_c·60/2π', '301.975273 rpm'],
  ]
  rowsL.forEach((r, i) => {
    const y = 106 + i * 34
    g.push(tomGTxt(66, y, r[0], 10.5, c515.ink, 'start'))
    g.push(tomGTxt(354, y, r[1], 10.5, c515.tealInk, 'end', '700'))
  })
  g.push(tomGRect(420, 44, 340, 210, c515.cream, c515.sep, 1.5, 8))
  g.push(tomGHalo(590, 72, 'the design dials', 11, c515.amber))
  const rowsR: [string, string][] = [
    ['k × 2 (stiffer shaft)', 'ω_c = 44.721360'],
    ['m × 2 (fatter disc)', 'ω_c = 22.360680'],
    ['the 75% ceiling', '226.481454 rpm'],
    ['the laws', 'ω_c ~ √k, ~ 1/√m'],
  ]
  rowsR.forEach((r, i) => {
    const y = 106 + i * 34
    g.push(tomGTxt(446, y, r[0], 10.5, c515.ink, 'start'))
    g.push(tomGTxt(734, y, r[1], 10.5, c515.amber, 'end', '700'))
  })
  g.push(tomGPill(400, 296, 'the sag IS the spring test: no vibration rig needed — a ruler and a square root price the whole shaft', 11))
  g.push(tomGTxt(400, 340, 'the Rayleigh n = 1 case of ω₁ ≈ √(g·Σwᵢyᵢ/Σwᵢyᵢ²): one mass collapses the sums to g/δ_st', 10, c515.ink))
  return tomGSvg(800, 376, 'The Rayleigh ruler panel: the shaft sags 0.009810 metres under its disc, g over the sag is exactly 1000, the square root gives the critical pace 31.622777 radians per second or 301.975273 rpm; doubling the stiffness or the mass moves it by root two either way, and the 75 percent ceiling sits at 226.481454 rpm.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom1004: Lesson = {
  id: 'tom-critical-speed-whirling',
  number: '10.4',
  title: 'Critical Speed and Whirling of Shafts',
  concepts: [
    'the light shaft and the eccentric disc',
    'whirl deflection y',
    'the eccentricity e',
    'the critical speed ω_c',
    'the sign flip at resonance',
    'self-centering',
    'the Rayleigh static-deflection law',
    'the 75% design rule',
  ],
  objectives: [
    'Set up the whirl ledger (centrifugal pull vs shaft stiffness) and land y = e·r²/(1−r²) so you can predict the bow at any speed.',
    'Price the critical speed both ways — ω_c = √(k/m) and √(g/δ_st) — so you can read a shaft\'s danger line off one sag measurement.',
    'Explain the sign flip and self-centering so you can argue why turbomachines run supercritical on purpose.',
    'Apply the 75% rule and the stiffness/mass laws so you can design a shaft\'s safe band, not just measure it.',
  ],
  prerequisites: ['tom-isolation-transmissibility'],
  sources: ['eng-tm-ch10-whirling-hannah', 'eng-tm-ch10-critical-speed-web', 'eng-tm-ch10-univphys-periodic', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'para', text: 'Spin a jump rope slowly and it hangs in a lazy curve. Spin it faster and it bows out into a proud, stable arc — the rope has found a shape it likes. Machines do the same trick with metal. Every shop has one: a fan that hums sweetly at low speed and THUMPS violently at one particular pace — then goes quiet again if you dare run past it. A lab centrifuge, a pump shaft, a laundry drum at spin-up — all of them carry one speed to fear and one behaviour to exploit. This seat prices both. The system is seat 10.3 flipped inside out: the shaft itself is the spring (it bends, so it has a stiffness k), the disc on it is the mass, and the pusher is not external at all — it is the disc\'s own eccentricity, the tiny gap e between the disc\'s centre and its centre of mass that no manufacture can erase. Our register: a light shaft of k = 6000 N·m⁻¹ carrying a disc of m = 6 kg with e = 0.0002 m. Its critical speed is ω_c = √(k/m) = 31.622777 rad·s⁻¹ — 301.975273 rpm. Keep the four numbers warm: k, m, e, and the feared pace.' },
    { kind: 'figure', caption: 'fig 10.4.1 — the Jeffcott register: two bearings, a light shaft (k = 6000 N·m⁻¹) bowed by y, the disc (m = 6 kg), and the geometric trio S (shaft centre), O (disc centre), G (centre of mass, e = 0.0002 m off O); the bow whirls once per revolution.', svg: tomGF1() },
    { kind: 'heading', text: 'The whirl ledger' },
    { kind: 'para', text: 'Set the picture. The shaft runs between two bearings; at mid-span it carries the disc. The shaft\'s axis at the disc defines point S (it sits on the static deflection curve). The disc\'s geometric centre rides at O — displaced y from S by the shaft\'s bend. The disc\'s centre of mass G sits e off O — nobody builds a perfect disc, so G NEVER coincides with O. Now spin the whole thing. The mass G orbits at radius (y + e) about the shaft axis, so the rotation demands a centripetal pull of m·ω²·(y + e). Who supplies it? The bent shaft: its spring pull is k·y. Balance them: k·y = m·ω²·(y + e). Rearrange: y·(k − m·ω²) = m·ω²·e, divide by m and k: y·(1 − r²) = e·r² with r = ω/ω_c. One line of algebra gives the whole subject: y = e·r²/(1−r²). The whirl is SYNCHRONOUS — the bow turns with the shaft, once per revolution (forward whirl): the high spot stays high because the heavy side keeps leading it. In five-year-old words: the heavy side of the disc swings a little circle, the shaft bends to reach it, and the two pulls — bend and spin — argue until this curve decides.' },
    { kind: 'callout', tone: 'definition', title: 'Whirling and the critical speed, formally and in five-year-old words', text: 'Whirling is said to be the synchronous bowing of a rotating shaft — the deflection y rotating once per revolution with the shaft — governed by y = e·r²/(1−r²) with r = ω/ω_c; the critical speed ω_c = √(k/m) is the pace at which the ledger cannot balance and the bow runs away. For the register: ω_c = √(6000/6) = √1000 = 31.622777 rad·s⁻¹, f_c = 5.032921 Hz, N_c = 301.975273 rpm. In five-year-old words: the speed at which one turn of the shaft exactly matches one swing of the bent shaft — push in step forever, and the bow grows without permission.' },
    { kind: 'para', text: 'Why does the eccentricity exist at all — and why can no shop machine it away? Because a disc is not one object but a soup of them: the material\'s own density varies from pour to pour, the bore is machined a hair off the rim\'s centre, the keyway and the hub bolt add their own small asymmetries. Sum all of those and the centre of mass lands a fraction of a millimetre from the geometric centre — G apart from O, forever. This book has met the beast before: chapter 8\'s balancing craft measured unbalances in kg·m and killed them with correction masses, and seat 8\'s honest residue taught that some part of it always survives. The residual e = 0.0002 m here is precisely that survivor — a disc the balancing bench has already done its best for. Two honest numbers make the scale vivid: at r = 0.5 the bow is e/3 — 0.000066667 m, invisible to the eye but readable by any bearing; at the damped pole it is 10.012523·e — two millimetres, loudly audible, bearing-hungry. The whole subject of this seat is what happens to that tiny constant when the pace climbs — and the answer is one curve with one pole and one beautiful flip.' },
    { kind: 'heading', text: 'Below the critical speed: heavy side out' },
    { kind: 'para', text: 'Walk the curve\'s left side with the register\'s numbers. At half the critical pace — r = 0.5, which is 150.987636 rpm — the ledger says y = e·0.25/0.75 = +e/3 = 0.000066667 m: a bow of one third of the eccentricity, with G swinging OUTSIDE O. The heavy side leads the bow — the disc lurches around like a car with a flat tyre, the lump out front. Climb to r = 0.8 (241.580218 rpm): y = e·0.64/0.36 = +1.777778·e = 0.000355556 m — nearly double the eccentricity, and climbing fast as the denominator 1−r² thins. That is the left side\'s whole character: the bow grows like the square of the pace, gently at first, then urgently as r climbs toward 1. At r = 1 the ledger divides by zero — the denominator dies, the formula asks for an infinite bow, and that is the critical speed in the formula\'s own words. Of course no real bow is infinite: seat 10.2\'s drag caps it, and the damped register prices the peak at exactly 10·e with ζ = 0.05. But between the formula and the floor, the thump you have heard in real shops IS this curve\'s pole.' },
    { kind: 'figure', caption: 'fig 10.4.2 — the whirl curve: from +e/3 at r = 0.5 through +1.777778e at r = 0.8 to the pole at r = 1, then the flip to −4/3·e at r = 2 — the denominator 1−r² owns the whole shape.', svg: tomGF2() },
    { kind: 'para', text: 'Synchronous is the word that makes whirling feel different from every other vibration in this chapter, and it deserves a slow walk. When the compressor of seat 10.3 shook, the push came once per revolution but the ANSWER oscillated at the push\'s pace in a fixed direction — a shake, back and forth. Whirling is a rotary answer: the bow itself turns WITH the shaft, once per revolution, so the high spot of the bend travels around the shaft\'s circumference like the low spot of a wobbly bicycle wheel. Stand next to the machine and you feel one thump per revolution; touch the shaft and the rotating hard-spot tells your finger which way the bow runs — forward, with the spin, because the heavy side keeps leading it below the pole. This is why the condition is called the CRITICAL SPEED and not the critical frequency: the excitation is not an external rhythm applied to a standing structure, it is the shaft\'s own rotation matching its own bending pace, one turn for one swing. The rpm ladder on the register tells the whole story in shop units: 150.987636 rpm already bows a third of e; 241.580218 rpm nearly doubles the eccentricity; 301.975273 rpm is the wall.' },
    { kind: 'heading', text: 'The pole and the sign flip' },
    { kind: 'para', text: 'At exactly r = 1 the undamped formula runs away — but with a little drag, the picture closes beautifully and hands you a number worth memorizing. Add bearing damping ζ = 0.05 and the steady whirl becomes y = e·r²/√((1−r²)² + (2ζr)²) — seat 10.3\'s transmissibility curve with an r² on top. At r = 1: y/e = 1/(2ζ) = 10 EXACT. The true peak leans a hair to the OTHER side from seat 10.3\'s magnifier: y/e peaks at 10.012523 at r_peak = 1/√(1−2ζ²) = 1.002509 — slightly ABOVE critical, because the numerator\'s r² pushes the peak right where the magnifier\'s flat numerator pushed it left. Our 0.2-millimetre eccentric disc whirls 2 mm at the pole — a real, audible, bearing-eating thump. Now the deepest part of the story: cross the pole. At r = 2 the denominator goes NEGATIVE: y = e·4/(1−4) = −4/3·e = −0.000266667 m. The sign flip means the geometry flipped — G no longer swings outside O; it now sits BETWEEN O and S. The disc spins about its own centre of mass, and the shaft\'s bend points the OPPOSITE way. In five-year-old words: below the pole the lump leads the bow; above the pole the bow chases the lump — the rotor has climbed over its own wobble.' },
    { kind: 'callout', tone: 'theorem', title: 'The whirl law and its flip, formally and in five-year-old words', text: 'The whirl deflection of an eccentric disc on a light shaft is said to be y = e·r²/(1−r²) undamped (magnitude e·r²/|1−r²|), or e·r²/√((1−r²)²+(2ζr)²) damped; y is positive below the critical speed (G outside O, heavy side out), negative above (G between O and S), and |y| → e as r → ∞. For the register at ζ = 0.05: y/e = 10 EXACT at r = 1, peaking at 10.012523 at r = 1.002509. In five-year-old words: one curve, one pole, one flip — grow, thump, flip, settle.' },
    { kind: 'figure', caption: 'fig 10.4.3 — the three positions: below the pole G swings outside O (+e/3 at r = 0.5), at the pole the bow runs away (damped peak 10.012523 e at r = 1.002509), above it G sits between O and S (−4/3·e at r = 2).', svg: tomGF3() },
    { kind: 'para', text: 'Set the two peaks of this chapter side by side, because their OPPOSITE leans are the subtlest exam question in the book. Seat 10.3\'s magnifier peak sat at r = 0.989949 — a hair BELOW one — with value 5.025189. This seat\'s whirl peak sits at r = 1.002509 — a hair ABOVE one — with value 10.012523·e. Same damping, same denominator, opposite sides. The whole difference lives in the numerator. The magnifier\'s numerator is flat (the force F₀ does not care how fast you spin), so damping\'s drag term drags the peak leftward. The whirl\'s numerator carries r² — the unbalance force GROWS with the square of the pace — and that growth fights the drag\'s leftward pull and wins, shoving the peak rightward. Two curves, one denominator, two temperaments. And the shop translation: the mounted machine\'s worst climb happens JUST BEFORE its mount pace, while the whirling shaft\'s worst bow happens JUST AFTER its critical speed — a fact startup procedures respect: you do not slow down ON a critical speed, you sprint through and brake beyond it.' },
    { kind: 'heading', text: 'Above the critical speed: self-centering' },
    { kind: 'para', text: 'Ride the curve\'s right side, because it holds the quiet punchline. At r = 2 (603.950545 rpm): y = −4/3·e = −0.000266667 m. At r = 5 (1509.876363 rpm): y = −e·25/24 = −0.000208333 m. At r = 10: y = −100/99·e = −0.000202020 m. Watch the trend: the bow is shrinking TOWARD the eccentricity — |y| → e as r → ∞. Above the pole, the rotor spins about its own centre of mass G, and the shaft bows a calm ring of radius almost exactly e around it: the heavy side has stopped leading, the vibration source has stopped sourcing, and the disc rides on its own imperfection like a marble spinning about its own grain. This is self-centering, and it is why big turbomachines — turbines, compressors, the rotors of the power station — are DESIGNED to run supercritical. They cannot avoid their critical speeds (no stiffness budget reaches infinity), so they sprint past them at startup and live their working lives above the pole, where the rotor is calmest. The startup cost is the pole crossing itself — brisk, with drag\'s help, never idling. In five-year-old words: climb over the wobble once, quickly, and the spinning world above it is smoother than the world below.' },
    { kind: 'figure', caption: 'fig 10.4.4 — the self-centering asymptote: |y|/e falls from 1.333333 at r = 2 through 1.041667 at r = 5 to 1.010101 at r = 10, hugging the e-ring — the supercritical calm.', svg: tomGF4() },
    { kind: 'para', text: 'The two-sided life explains every rotating machine you have ever heard change character with speed. The washing machine\'s drum is deliberately SUBcritical: its spin pace stays under its critical speed because a home appliance must never cross the pole on every wash day — the thump you hear at one particular spin-up pace is the drum\'s pole being climbed, and the engineers chose stiffness to keep the working spin above the pole but reached THROUGH it on the way. The shop fan is subcritical by the 75% rule — its whole working life below 226.481454 rpm-family ceilings, boring and safe. The turbomachine is the opposite temperament: supercritical ON PURPOSE, living at r = 3, 5, 7 on the e-ring where the bow has settled to a whisper around its own centre of mass. And the laboratory shaft with its single disc is the teaching bridge — dangerous at exactly one speed, gentle everywhere else, which is why every machines lab keeps one: run it slowly, feel nothing; run it at 301.975273 rpm and hear the wall; run past and feel the calm arrive. One machine, three lives, one curve.' },
    { kind: 'heading', text: 'The Rayleigh ruler and the design laws' },
    { kind: 'para', text: 'How do you price a real shaft\'s danger line without a vibration rig? Seat 10.1\'s third engine returns, and it is the examiner\'s favourite. The disc squashes the shaft\'s stiffness the same way it squashed a spring: the static sag is δ_st = m·g/k = 6 × 9.81/6000 = 0.009810 m — under a centimetre of droop. Feed it to the Rayleigh engine: g/δ_st = 9.81/0.009810 = 1000 EXACT, and √1000 = 31.622777 rad·s⁻¹ = ω_c. The masses cancelled then; they cancel now. One ruler measurement — how far the shaft droops under the disc\'s weight — prices the critical speed. (For the connoisseur: this is the n = 1 case of Rayleigh\'s general ratio ω₁ ≈ √(g·Σwᵢyᵢ/Σwᵢyᵢ²), which prices multi-mass shafts from their static deflection curves — the same engine, more terms.) The design dials are the old family laws wearing shaft clothes: DOUBLE the shaft stiffness (a shorter or fatter shaft, k = 12000) and the danger line rises to ω_c = 44.721360 rad·s⁻¹ — ×√2, with the sag halved to 0.004905 m. DOUBLE the disc mass instead and the line falls to ω_c = 22.360680 — ÷√2. Stiffen to raise, fatten to lower; the square root rules both directions.' },
    { kind: 'para', text: 'And the design RULES that wrap the laws — the two sentences every rotating-machine engineer carries. First: keep the working speed below 0.75·ω_c. For the register shaft that is a ceiling of 0.75 × 31.622777 = 23.717082 rad·s⁻¹ = 226.481454 rpm — a 25% margin that absorbs real-world drift: discs gain deposits, bearings wear, stiffnesses soften with temperature. Below 75%, you never meet the pole in service. Second: if the duty DEMANDS supercritical running, cross the pole briskly and never idle there — the damped peak (10.012523·e for the register) is survivable for a second, not for a shift. Both rules are the same physics wearing two hats: the pole is a place to pass, not a place to live. Fans, pumps and most industrial shafts live by rule one (subcritical, stiff, boring — the good kind of boring). Turbines and high-speed spindles live by rule two. The register\'s own numbers make a tidy exam answer: safe below 226.481454 rpm, run supercritical above roughly 1.5·N_c = 452.962910 rpm, never between.' },
    { kind: 'figure', caption: 'fig 10.4.5 — the design map: the Rayleigh ruler √(g/δ_st) with the register (0.009810 m → 31.622777), the stiff variant (0.004905 m → 44.721360), the heavy variant (m doubled → 22.360680), and the 75% safe zone under 23.717082 rad·s⁻¹.', svg: tomGF5() },
    { kind: 'para', text: 'A glance down the Rayleigh road\'s wider end shows where the subject goes after this book, because the one-mass rule is the n = 1 case of a general instrument. Rayleigh\'s full ratio prices a MULTI-MASS shaft from its static deflection curve: ω₁ ≈ √(g·Σwᵢyᵢ/Σwᵢyᵢ²) — weigh each station, read its static droop, and the weighted sum lands the first critical speed without solving a single differential equation. Two discs on one shaft, three, a whole rotor line — the same ratio climbs the ladder, and each rung adds a MODE: the shaft bends in a new shape, each shape with its own danger pace, so a real turbine carries a family of critical speeds, not one. (The register\'s single disc has exactly one bend shape — the simple bow you drew — which is why its story fits one formula.) The exam uses the n = 1 case constantly, and now you own it twice: from k and m directly, or from one sag measurement when the stiffness is hidden inside real hardware. Both roads landed on √1000 = 31.622777 for the register — and both roads are the same road, photographed from two sides.' },
    { kind: 'example', title: 'The register shaft\'s whirl ledger', steps: [
      'Sol. The danger line: ω_c = √(k/m) = √(6000/6) = √1000 = 31.622777 rad·s⁻¹; N_c = 301.975273 rpm.',
      'Now, the Rayleigh check: δ_st = m·g/k = 0.009810 m, g/δ_st = 1000 EXACT, √ = 31.622777 — one sag, same answer.',
      'So, the bow ledger: r = 0.5 → +e/3 = 0.000066667 m; r = 0.8 → +1.777778e = 0.000355556 m; the pole (damped ζ = 0.05) peaks 10.012523e at r = 1.002509.',
      'Hence the flip and the calm: r = 2 → −4/3·e = −0.000266667 m; r = 5 → −25/24·e = −0.000208333 m; |y| → e — self-centered.',
      '∴ Safe band below 0.75·N_c = 226.481454 rpm; supercritical living above it with a brisk pass; the whirl is synchronous (one bow per revolution) throughout.',
    ], answer: 'ω_c = √1000 = 31.622777 rad·s⁻¹ (N_c = 301.975273 rpm) by both engines; the bow runs +e/3 → +1.777778e → 10.012523e (damped peak) → −4/3·e → −25/24·e → |y| → e; safe below 226.481454 rpm.', figures: [{ caption: 'the sign-flip proof: the denominator 1−r² turns the bow from +e/3 out at r = 0.5 to −4/3 e in at r = 2 — no new physics, one sign', svg: tomGS1() }] },
    { kind: 'figure', caption: 'fig 10.4.6 — the whirler gallery: the shop fan and lab shaft subcritical under 75%, the laundry drum thumping at its own pole on spin-up, the turbomachine living supercritical on the e-ring.', svg: tomGF6() },
    { kind: 'heading', text: 'The chapter\'s last door' },
    { kind: 'para', text: 'Look back across the four seats and notice they were one story told four ways. Seat 10.1 priced the free pace — one coordinate, three engines, ωₙ = √(k/m) = √(g/δ_st), the energy ledger closing at 1 J EXACT. Seat 10.2 grew the drag and found the three regimes — swing, glide, crawl — with c_c = 80 EXACT dividing the worlds and the decay rulers reading ζ from any dying curve. Seat 10.3 added the pusher and found the magnifier\'s hill, the corner law T = 1 EXACT at r = √2 for every ζ, and the 96.791% valley. This seat flipped the system inside out — shaft as spring, disc as mass, eccentricity as pusher — and the SAME curve came back with an r² on top: the pole at r = 1 (now called the critical speed), the flip, the self-centering calm. Five sentences, one skeleton: a system answers pushes at its own pace; drag edits the ending; rhythm near the pace multiplies the bill; pass the pace briskly; live past it calmly. That is the whole SDOF vibrations arc — and the vocabulary every later vibration chapter (mode shapes, multi-degree systems, rotordynamics) will assume you own.' },
    { kind: 'para', text: 'And the book\'s close deserves its own bow, because the vibrations arc was the door the whole Theory of Machines promised. Nine chapters ago, a four-bar chain earned its degrees of freedom. Then velocity and acceleration flowed through links; cams lifted followers on designed curves; gears split the law of gearing into teeth; trains compounded the ratios; flywheels fed the uneven crank and governors tamed the steam; the masses balanced to honest residues; the spinning rotor precessed and billed its couple. Now the shaft that carries all of it whirls — and calms itself past its own danger line. The through-line of the whole book: every machine is the same few laws wearing different clothes — constraints, ratios, pulls, rhythms — and the examiner\'s question is always "which clothes today?" Wear them well. Machine Design, the next book on the shelf, is waiting to dress the parts in materials, stress and safety factors.' },
    { kind: 'terms', items: [
      { term: 'Whirling', def: 'The synchronous bowing of a rotating shaft — the deflection y turning once per revolution with it. In five-year-old words: the bow spins with the shaft.' },
      { term: 'Critical speed', def: 'The pace ω_c = √(k/m) = √(g/δ_st) at which the whirl ledger cannot balance — 301.975273 rpm for the register. In five-year-old words: the speed where one turn matches one swing.' },
      { term: 'Eccentricity e', def: 'The gap between the disc\'s centre and its centre of mass — 0.0002 m for the register; the built-in pusher. In five-year-old words: nobody builds a perfect disc.' },
      { term: 'Whirl deflection y', def: 'The shaft\'s bow at the disc, y = e·r²/(1−r²) — from +e/3 to −4/3·e across the pole. In five-year-old words: how far the shaft bends out.' },
      { term: 'Self-centering', def: 'The supercritical behaviour |y| → e: the rotor spins about its own centre of mass and the bow calms. In five-year-old words: past the pole, the disc rides its own ring.' },
      { term: 'Synchronous (forward) whirl', def: 'The bow rotates with the shaft, once per revolution, the heavy side leading below the pole. In five-year-old words: the lump and the bow waltz together.' },
      { term: 'Rayleigh one-mass rule', def: 'Pricing ω_c from the static sag alone: ω_c = √(g/δ_st) — the n = 1 case of Rayleigh\'s ratio. In five-year-old words: one ruler measurement is the whole test.' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 10.4', items: [
      { q: 'The register shaft carries its disc with a static sag of 0.009810 m. What does the Rayleigh ruler price for the critical speed?',
        options: ['√(δ_st/g) = 0.031622 rad·s⁻¹', 'g/δ_st = 1000 rad·s⁻¹ without the root', '√(g/δ_st) = 31.622777 rad·s⁻¹ = N_c/2π family', 'It cannot price it without k', '9.81 × 0.009810 rad·s⁻¹'],
        answer: 2,
        explain: 'ω_c = √(g/δ_st) = √(9.81/0.009810) = √1000 = 31.622777 rad·s⁻¹ (N_c = 301.975273 rpm). Option c carries the exact-1000 family proudly; option b forgets the root that Rayleigh\'s engine demands.' },
      { q: 'At r = 0.5, what is the whirl bow of the register disc (e = 0.0002 m), and which side leads?',
        options: ['y = −e/3 — already self-centered', 'y = +e/3 = 0.000066667 m — the heavy side out', 'y = e — the full eccentricity immediately', 'y = 0.25 e — the r² alone without the ledger', 'y = 4/3·e — the flip has happened'],
        answer: 1,
        explain: 'y = e·r²/(1−r²) = 0.0002 × 0.25/0.75 = +0.000066667 m = +e/3, positive below the pole: G swings outside O with the heavy side leading. The flip to −4/3·e waits for r = 2.' },
      { q: 'With ζ = 0.05 the whirl peak is 10.012523·e at r = 1.002509. Which side does it lean on, and why?',
        options: ['Below 1, like seat 10.3\'s magnifier, because damping always pulls peaks left', 'The peak location depends on e, not ζ', 'Exactly at 1 for every ζ', 'Above 1 — the numerator r² pushes the peak supercritical, opposite the magnifier\'s subcritical lean', 'There is no peak when damping is present'],
        answer: 3,
        explain: 'The whirl response carries r² in the numerator, so its peak lands at r_peak = 1/√(1−2ζ²) = 1.002509 — ABOVE one. Seat 10.3\'s magnifier (flat numerator) leaned low at 0.989949. Same curve, opposite lean.' },
      { q: 'What does the sign flip at r = 2 (y = −4/3·e) physically mean?',
        options: ['The shaft bends the other way from the disc\'s weight', 'The eccentricity has vanished', 'G now sits between O and S: the disc spins about its own centre of mass and the bow points in', 'The whirl has stopped being synchronous', 'The shaft has buckled'],
        answer: 2,
        explain: 'The denominator changed sign: the geometry flipped, G sits between the disc centre O and the shaft centre S, and the shaft bows TOWARD the light side. This is the start of self-centering — |y| → e as r → ∞ (0.000208333 m at r = 5, 1.041667·e).' },
      { q: 'The register shaft must run continuously in a shop. Which band does the 75% rule bless?',
        options: ['Anywhere between N_c and 1.5·N_c — the flip is harmless', 'Anywhere — the sag protects the shaft', 'Exactly at N_c = 301.975273 rpm for maximum efficiency', 'Above 10·N_c only', 'Below 0.75·N_c = 226.481454 rpm, with a brisk pass if supercritical duty ever demands more'],
        answer: 4,
        explain: 'The 75% rule: keep service below 0.75 × 301.975273 = 226.481454 rpm (a 25% margin for drift), and if the duty demands supercritical running, cross the pole briskly — the damped peak 10.012523·e is for a second, not a shift.' },
    ] },
    { kind: 'exercises', title: 'Exercises — seat 10.4', sets: [
      { level: 'L1', questions: [
        { q: 'Price the register shaft\'s critical speed three ways: √(k/m), in Hz, and in rpm.',
          solution: [
            'Sol. The stiffness engine: ω_c = √(k/m) = √(6000/6) = √1000 = 31.622777 rad·s⁻¹.',
            'Now, the hertz coat: f_c = ω_c/2π = 5.032921 Hz.',
            'So, the shop coat: N_c = 5.032921 × 60 = 301.975273 rpm.',
            'Hence one number in three coats — radians, wiggles per second, turns per minute.',
            '∴ ω_c = 31.622777 rad·s⁻¹; f_c = 5.032921 Hz; N_c = 301.975273 rpm.',
          ], answer: 'ω_c = √1000 = 31.622777 rad·s⁻¹; f_c = 5.032921 Hz; N_c = 301.975273 rpm.' },
        { q: 'The disc\'s weight droops the shaft 0.009810 m. Confirm the critical speed by the sag route.',
          solution: [
            'Sol. The sag: δ_st = m·g/k = 6 × 9.81/6000 = 0.009810 m.',
            'Now, the Rayleigh engine: g/δ_st = 9.81/0.009810 = 1000 EXACT.',
            'So, the root: ω_c = √1000 = 31.622777 rad·s⁻¹ — the same landing, no stiffness constant needed.',
            'Hence a ruler and a square root price the whole shaft.',
            '∴ δ_st = 0.009810 m; ω_c = √(g/δ_st) = 31.622777 rad·s⁻¹.',
          ], answer: 'δ_st = 0.009810 m; g/δ_st = 1000 EXACT; ω_c = √1000 = 31.622777 rad·s⁻¹ — the sag route confirms the stiffness route.' },
        { q: 'State the whirl bow at half the critical speed and identify who leads.',
          solution: [
            'Sol. The ledger: y = e·r²/(1−r²) = 0.0002 × 0.25/0.75 = 0.000066667 m (= e/3).',
            'Now, the geometry: y is POSITIVE below the pole — G swings outside O.',
            'So, the heavy side leads the bow, like the lump on a flat tyre.',
            'Hence the bow grows as r² — four times the pace, sixteen times the bow (from e/3 toward the pole).',
            '∴ y = +e/3 = 0.000066667 m at r = 0.5; heavy side out.',
          ], answer: 'y = e·0.25/0.75 = +0.000066667 m (+e/3); positive below the pole — the heavy side leads.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Build the bow ledger across r = 0.5, 0.8, 2 and 5, with rpm for each.',
          solution: [
            'Sol. r = 0.5 (150.987636 rpm): y = e·0.25/0.75 = +0.000066667 m.',
            'Now, r = 0.8 (241.580218 rpm): y = e·0.64/0.36 = +0.000355556 m (+1.777778 e).',
            'So, r = 2 (603.950545 rpm): y = e·4/(1−4) = −0.000266667 m (−4/3 e) — the flip.',
            'Hence r = 5 (1509.876363 rpm): y = e·25/(1−25) = −0.000208333 m (−25/24 e) — hugging the e-ring.',
            '∴ +e/3 → +1.777778e → −4/3e → −25/24e across the pole, calm growing with speed.',
          ], answer: 'r = 0.5: +e/3 (150.987636 rpm); r = 0.8: +1.777778e (241.580218 rpm); r = 2: −4/3·e (603.950545 rpm); r = 5: −25/24·e (1509.876363 rpm).', figures: [{ caption: 'the sign-flip proof: the denominator 1−r² turns the bow out below the pole and in above it — from +e/3 at r = 0.5 to −25/24·e at r = 5', svg: tomGS1() }] },
        { q: 'Price the damped whirl peak for the register (ζ = 0.05) and compare it with the undamped pole.',
          solution: [
            'Sol. At exactly r = 1: y/e = 1/(2ζ) = 1/0.1 = 10 EXACT.',
            'Now, the true peak: r_peak = 1/√(1−2ζ²) = 1/√0.995 = 1.002509 — a hair ABOVE the pole.',
            'So, the peak value: y/e = 10.012523 — only 0.125% above the r = 1 shoulder.',
            'Hence the lean: the numerator r² pushes the whirl peak supercritical, opposite the magnifier\'s 0.989949.',
            '∴ 10 EXACT at r = 1; peak 10.012523 at r = 1.002509 (supercritical lean).',
          ], answer: 'y/e = 10 EXACT at r = 1; the true peak 10.012523 at r = 1.002509 — the r² numerator leans the whirl peak above the pole.' },
        { q: 'State the 75% safe ceiling for the register shaft in rad·s⁻¹ and rpm.',
          solution: [
            'Sol. The rule: keep service below 0.75·ω_c.',
            'Now, the ceiling: 0.75 × 31.622777 = 23.717082 rad·s⁻¹.',
            'So, in shop units: 0.75 × 301.975273 = 226.481454 rpm.',
            'Hence the 25% margin absorbs drift — deposits on the disc, bearing wear, temperature-softened stiffness.',
            '∴ Safe ceiling 23.717082 rad·s⁻¹ = 226.481454 rpm.',
          ], answer: '0.75·ω_c = 23.717082 rad·s⁻¹ = 226.481454 rpm — the blessed service band for subcritical duty.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Derive y = e·r²/(1−r²) from the pull balance, naming each step.',
          solution: [
            'Sol. The orbit: G rides at radius (y + e) about the shaft axis, so the spin demands m·ω²·(y + e) of centripetal pull.',
            'Now, the supplier: the bent shaft answers k·y — its spring pull.',
            'So, the balance: k·y = m·ω²·(y + e) → y·(k − m·ω²) = m·ω²·e.',
            'Hence divide by k and m: y·(1 − r²) = e·r² → y = e·r²/(1−r²) with r = ω/ω_c.',
            '∴ y = e·r²/(1−r²) — one line of algebra, the whole whirl curve.',
          ], answer: 'k·y = m·ω²·(y+e) rearranges to y(1−r²) = e·r², giving y = e·r²/(1−r²); the pole at r = 1 is where the balance fails.' },
        { q: 'A stiffer shaft (k = 12000 N·m⁻¹) carries the same disc. Price the new danger line and sag.',
          solution: [
            'Sol. The stiffness engine: ω_c = √(12000/6) = √2000 = 44.721360 rad·s⁻¹.',
            'Now, the sag: δ_st = 6 × 9.81/12000 = 0.004905 m; g/δ_st = 2000 EXACT.',
            'So, the family law: doubled k → ×√2 on the danger line (31.622777 × 1.414214 = 44.721360).',
            'Hence the safe ceiling rises too: 0.75 × 44.721360 = 33.541020 rad·s⁻¹ = 320.097821 rpm.',
            '∴ ω_c = 44.721360 rad·s⁻¹; δ_st = 0.004905 m; safe below 320.097821 rpm.',
          ], answer: 'ω_c = √2000 = 44.721360 rad·s⁻¹ (×√2); the sag halves to 0.004905 m; the 75% ceiling rises to 33.541020 rad·s⁻¹ = 320.097821 rpm.' },
        { q: 'The disc is replaced by one of 12 kg on the original shaft. Price the new danger line.',
          solution: [
            'Sol. The stiffness engine: ω_c = √(6000/12) = √500 = 22.360680 rad·s⁻¹.',
            'Now, the family law: doubled m sits under the root — ÷√2 (31.622777 × 0.707107 = 22.360680).',
            'So, the sag doubles: δ_st = 12 × 9.81/6000 = 0.019620 m; g/δ_st = 500 EXACT.',
            'Hence fatter heads LOWER the danger line: the same shaft fears a slower pace.',
            '∴ ω_c = 22.360680 rad·s⁻¹; δ_st = 0.019620 m; safe below 16.770510 rad·s⁻¹ = 160.213686 rpm.',
          ], answer: 'ω_c = √500 = 22.360680 rad·s⁻¹ (÷√2); the sag doubles to 0.019620 m; the safe ceiling drops to 160.213686 rpm.', figures: [{ caption: 'the Rayleigh ruler panel: the sag 0.009810 m prices 31.622777 exactly, the stiff and heavy variants move it by root two either way, the 75% ceiling sits at 226.481454 rpm', svg: tomGS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Show that |y| → e as r → ∞, and price the approach at r = 2, 5, 10.',
          solution: [
            'Sol. The magnitude above the pole: |y| = e·r²/(r²−1) = e·(1 + 1/(r²−1)).',
            'Now, the read: as r → ∞, 1/(r²−1) → 0, so |y| → e — the eccentricity ring.',
            'So, the approach: r = 2 → 1 + 1/3 = 1.333333 e; r = 5 → 1 + 1/24 = 1.041667 e; r = 10 → 1 + 1/99 = 1.010101 e.',
            'Hence the calm arrives quickly: by five times the danger line the bow is within 5% of its floor.',
            '∴ |y| = 1.333333e → 1.041667e → 1.010101e → e: self-centering priced.',
          ], answer: '|y| = e·r²/(r²−1) = e(1 + 1/(r²−1)) → e; the register sits at 1.333333·e, 1.041667·e and 1.010101·e at r = 2, 5, 10.' },
        { q: 'A shop fan must run at 1750 rpm. If the disc is 6 kg, what shaft stiffness keeps it below 75% of the danger line?',
          solution: [
            'Sol. The constraint: 1750 rpm ≤ 0.75·N_c → N_c ≥ 1750/0.75 = 2333.333333 rpm.',
            'Now, the pace: ω_c ≥ 2333.333333 × 2π/60 = 244.346095 rad·s⁻¹.',
            'So, the stiffness: k ≥ m·ω_c² = 6 × 59705.004 = 358230.024 N·m⁻¹ (ω_c² = 244.346095² = 59705.0).',
            'Hence a stiff, short shaft — this is why fan shafts are stocky, not slender.',
            '∴ k ≥ 358230.024 N·m⁻¹ (sag ≤ 6 × 9.81/358230 = 0.000164 m) keeps 1750 rpm subcritical with margin.',
          ], answer: 'N_c ≥ 2333.333333 rpm → ω_c ≥ 244.346095 rad·s⁻¹ → k ≥ m·ω_c² = 358230.024 N·m⁻¹ (sag ≤ 0.000164 m).' },
        { q: 'Explain why turbomachines are DESIGNED supercritical, with the register\'s numbers as the witness.',
          solution: [
            'Sol. No stiffness budget reaches infinity: a real turbine shaft has a finite N_c (here 301.975273 rpm) and duty demands far more.',
            'Now, the alternative — running subcritical below 75% — would cap the speed at 226.481454 rpm: useless for a turbine.',
            'So, the design crosses the pole ONCE at startup, briskly (the damped peak 10.012523·e for a second), and lives above it.',
            'Hence the working life rides the calm: at r = 5 the bow is 1.041667·e — 0.000208333 m, self-centered on the e-ring.',
            '∴ Supercritical by design: pay the pole once, live in the calm — the flip and the asymptote are the design\'s foundation.',
          ], answer: 'Duty speeds exceed any affordable subcritical ceiling, so turbomachines cross the damped pole briskly at startup and live above it where |y| → e (1.041667·e at r = 5): the self-centering calm is the design\'s foundation.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Build the register\'s complete speed map — safe, pole, super-calm — in rpm, with the bow at each station.',
          solution: [
            'Sol. The safe band: below 0.75·N_c = 226.481454 rpm — bows +e/3 at 150.987636 rpm, +1.777778e at 241.580218 rpm (already past the ceiling: the margin is the point).',
            'Now, the pole: N_c = 301.975273 rpm — the damped peak 10.012523·e = 0.002002505 m at r = 1.002509 (302.730769 rpm).',
            'So, the calm: r = 2 → 603.950545 rpm, −4/3·e; r = 5 → 1509.876363 rpm, −25/24·e; |y| → e.',
            'Hence the map: creep below 226.481454, sprint through 301.975273, live above ~452.962910 (1.5·N_c) on the e-ring.',
            '∴ Safe / pole / calm = 226.481454 / 301.975273 / 452.962910+ rpm — one shaft, three lives.',
          ], answer: 'Safe below 226.481454 rpm; the pole at 301.975273 rpm (damped bow 0.002002505 m); the calm above ~452.962910 rpm with bows −4/3·e → −25/24·e → e.' },
        { q: 'Essay: the fan that thumped at one speed and quieted past it — tell the whole story with the register, and close the book\'s vibrations arc.',
          solution: [
            'Sol. The fan\'s shaft and disc own a pace: ω_c = √(k/m) = √(g/δ_st) — priced by one sag.',
            'Now, its eccentricity pushes once per turn; below the pole the heavy side leads and the bow grows as r² (e/3 → 1.777778e).',
            'So, at the pole the push lands in step with the swing — the thump (damped, 10.012523·e at ζ = 0.05).',
            'Hence past it, the sign flips and the rotor self-centers: the thump dies not because the force left but because the geometry stopped answering it.',
            '∴ The whole arc: a pace (10.1), an ending (10.2), a corner (10.3), a flip (10.4) — one coordinate, pushed and answered; Machine Design takes the parts from here.',
          ], answer: 'The fan thumps at its critical speed (the pole where push meets swing in step) and quiets past it (the flip, self-centering, |y| → e). The vibrations arc closes: pace, regime, corner, flip — one SDOF skeleton wearing four seats of clothes.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat and the book as an examiner: state the shaft pins, the three lives of the speed map, and hand the reader to Machine Design.',
          solution: [
            'Sol. The pins: k = 6000 N·m⁻¹, m = 6 kg, e = 0.0002 m; ω_c = √1000 = 31.622777 rad·s⁻¹ (N_c = 301.975273 rpm); δ_st = 0.009810 m, g/δ_st = 1000 EXACT.',
            'Now, the ledger: +e/3 at r = 0.5 → +1.777778e at 0.8 → 10.012523e damped peak at 1.002509 → −4/3e at 2 → −25/24e at 5 → |y| → e.',
            'So, the three lives: safe below 226.481454 rpm, the pole at 301.975273, the calm above ~452.962910 — pass briskly, live supercritical.',
            'Hence the book\'s arc closes: constraints, ratios, pulls, rhythms — one skeleton in ten chapters of clothes.',
            '∴ On to Machine Design: the parts now meet materials, stress and safety factors — the same machines, dressed for the load.',
          ], answer: 'Pins: √1000 = 31.622777 rad·s⁻¹ = 301.975273 rpm; bow +e/3 → 10.012523e (damped pole) → −4/3·e → e; three lives at 226.481454 / 301.975273 / 452.962910+ rpm. The Theory of Machines closes complete — Machine Design dresses the parts for load.' },
      ] },
    ] },
  ],
}

export default lessonTom1004
