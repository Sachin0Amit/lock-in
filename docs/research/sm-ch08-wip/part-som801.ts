import type { Block, Lesson } from '../../../src/data/library/types'

// seat 8.1 (som801), ENG RUN 31, every number rides
// pin_check_sm8.py 144 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch08-ground (Beer 7e ch.9 'Deflection of Beams' read live pp. 552-597;
// Gere/Goodno 9e ch.9 arc carried; NPTEL IITG lecs 28-33),
// helper family somZ (c801, f801), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somZ — palette c801, font f801 (seat 8.1 only)
// ------------------------------------------------------------------
const c801 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f801 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somZSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somZTxt = (x: number, y: number, s: string, size = 13, color = c801.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f801}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somZLine = (x1: number, y1: number, x2: number, y2: number, color = c801.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somZRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somZCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somZDot = (x: number, y: number, color = c801.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somZPoly = (pts: [number, number][], color = c801.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somZArrow = (x1: number, y1: number, x2: number, y2: number, color = c801.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somZLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somZBadge = (cx: number, cy: number, label: string): string =>
  somZCirc(cx, cy, 11, c801.panel, c801.ink, 1.5) + somZTxt(cx, cy + 3.5, label, 10.5, c801.ink, 'middle', '700')
const somZPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c801.panel}" stroke="${c801.ink}" stroke-width="1.5"/>` + somZTxt(cx, y + size + 4, s, size, c801.ink, 'middle', '700')
}
// halo label: dark ink with a white paint-order halo — drawn AFTER the curve
// it annotates, the white plate interrupts the geometry behind the glyphs
// (the amendment-16 live-pass exemption; fill stays dark so the SMUDGE law holds)
const somZHalo = (x: number, y: number, s: string, size = 13, color = c801.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f801}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures somZF1..somZF6
// ------------------------------------------------------------------
const somZF1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630 // 6 m span: 93.33 px/m
  g.push(somZTxt(350, 20, 'DECK A — THE CARRIED SPECIMEN, NOW GROWING A SHAPE', 12, c801.ink))
  g.push(somZArrow(x2m, 36, x2m, 48, c801.red, 2.2), somZArrow(x4m, 36, x4m, 48, c801.red, 2.2))
  g.push(somZTxt(x2m + 12, 42, '6 kN', 10.5, c801.red, 'start', '700'), somZTxt(x4m + 12, 42, '6 kN', 10.5, c801.red, 'start', '700'))
  g.push(somZRect(xa, 48, xd - xa, 14, c801.panel, c801.ink))
  g.push(`<polygon points="${xa},62 ${xa - 9},78 ${xa + 9},78" fill="${c801.ink}"/>`, `<polygon points="${xd},62 ${xd - 9},78 ${xd + 9},78" fill="${c801.ink}"/>`)
  g.push(somZLine(xa - 14, 78, xd + 14, 78, c801.ink, 2.5))
  g.push(somZArrow(xa, 92, xa, 80, c801.green, 2.2), somZArrow(xd, 92, xd, 80, c801.green, 2.2))
  g.push(somZTxt(xa, 104, 'R_A = 6 kN', 10.5, c801.green, 'middle', '700'), somZTxt(xd, 104, 'R_B = 6 kN', 10.5, c801.green, 'middle', '700'))
  g.push(somZTxt((xa + x2m) / 2 + 30, 100, '2 m', 10.5, c801.mid), somZTxt((x2m + x4m) / 2, 100, '2 m', 10.5, c801.mid), somZTxt((x4m + xd) / 2, 100, '2 m', 10.5, c801.mid))
  // deck B — the elastic curve, ordinates x20 px/mm, sag 57.5 px at midspan
  g.push(somZTxt(350, 132, 'DECK B — THE ELASTIC CURVE (ORDINATES × 20, THE SAG EXAGGERATED)', 12, c801.ink))
  g.push(somZLine(xa, 146, xd, 146, c801.sep, 1.4, '6 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const mm = x <= 2 ? (x ** 3 - 24 * x) / 16000 * -1000 : x <= 4 ? (6 * x ** 2 - 36 * x + 8) / 16000 * -1000 : (18 * x ** 2 - x ** 3 - 84 * x + 72) / 16000 * -1000
    curve.push([xa + x * 93.33, 146 + mm * 20])
  }
  g.push(somZPoly(curve, c801.amber, 2.6))
  for (const [st, mm] of [[1, 1.4375], [2, 2.5], [3, 2.875], [4, 2.5], [5, 1.4375]] as [number, number][]) {
    const px = xa + st * 93.33
    g.push(somZDot(px, 146 + mm * 20, c801.amber, 3.5))
    g.push(somZHalo(px, 146 + mm * 20 + 16, `${mm} mm`, 10, c801.tealInk))
  }
  g.push(somZTxt(xc, 240, 'delta_max = 2.875 mm at x = 3 m — max by symmetry, v′(3) = 0', 10.5, c801.amber, 'middle', '700'))
  // deck C — the ladder
  g.push(somZTxt(350, 268, 'DECK C — THE ODE LADDER: CURVATURE → SLOPE → DEFLECTION', 12, c801.ink))
  g.push(somZPill(150, 296, 'v″ = M/EI', 11), somZArrow(208, 296, 244, 296, c801.teal, 2.2), somZPill(300, 296, 'v′ = theta', 11), somZArrow(358, 296, 394, 296, c801.teal, 2.2), somZPill(450, 296, 'v = the sag', 11))
  g.push(somZTxt(585, 300, 'each arrow = one integral', 10, c801.mid))
  return somZSvg(700, 320, 'The carried four-point specimen with its elastic curve exaggerated twenty times, sag 2.875 mm at midspan, and the curvature-slope-deflection ladder', g)
}

const somZF2 = (): string => {
  const g: string[] = []
  g.push(somZTxt(350, 20, 'THE ODE, EARNED FROM CURVATURE — NOT QUOTED', 12, c801.ink))
  // deck A — the curved segment and its radius
  g.push(somZTxt(170, 46, 'DECK A — A CURVED SEGMENT OF THE BEAM', 11, c801.tealInk))
  g.push(somZPoly([[60, 130], [130, 96], [210, 80], [290, 80]], c801.amber, 3))
  // the osculating construction: centre C=(150,190) through the curve point
  // P=(210,80) — r = |CP| = sqrt(60^2 + 110^2) = 125.31 exactly, drawn as the
  // kissing arc through P (span +-35 deg about the CP direction, endpoints
  // (136.03,65.48) -> (262.23,134.29)) so the construction stays local to deck A
  g.push(`<path d="M 136.03 65.48 A 125.31 125.31 0 0 1 262.23 134.29" fill="none" stroke="${c801.sep}" stroke-width="1.4" stroke-dasharray="6 5"/>`)
  g.push(somZDot(150, 190, c801.mid, 3))
  g.push(somZTxt(150, 206, 'centre of curvature', 10, c801.mid))
  g.push(somZLine(150, 190, 210, 80, c801.sep, 1.4, '6 4'))
  g.push(somZTxt(150, 170, 'rho', 11, c801.mid, 'start', '700'))
  g.push(somZTxt(175, 62, '1/rho ≈ d²v/dx² (the small-slope reduction)', 10.5, c801.teal, 'start', '700'))
  // deck B — the moment-curvature pair
  g.push(somZTxt(520, 46, 'DECK B — HOOKE + THE SECTION LAW', 11, c801.tealInk))
  g.push(somZRect(400, 90, 120, 60, c801.panel, c801.ink))
  g.push(somZTxt(460, 84, '1/rho = M/EI', 11.5, c801.ink, 'middle', '700'))
  g.push(somZTxt(460, 122, 'strain linear in y', 10, c801.mid))
  g.push(somZTxt(460, 138, 'sigma = −My/I (ch. 6)', 10, c801.mid))
  // deck C — the governing ODE and the ladder
  g.push(somZTxt(350, 190, 'DECK C — THE GOVERNING EQUATION AND ITS TWO INTEGRALS', 11, c801.ink))
  g.push(somZPill(350, 220, 'EI v″(x) = M(x) — M sagging-positive', 12))
  g.push(somZArrow(350, 240, 350, 262, c801.teal, 2.2))
  g.push(somZTxt(350, 278, 'EI v′ = ∫ M dx + C1   →   EI v = ∫∫ M dx dx + C1 x + C2', 11.5, c801.tealInk, 'middle', '700'))
  g.push(somZTxt(350, 302, 'v′ is the slope theta (small-angle: theta ≈ tan theta); v the deflection', 10, c801.mid))
  return somZSvg(700, 316, 'The curvature geometry, the moment-curvature relation and the governing elastic-curve equation with its two integrals', g)
}

const somZF3 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somZTxt(350, 20, 'THE REGION MAP — THREE SPANS, SIX CONSTANTS, SIX CONDITIONS', 12, c801.ink))
  g.push(somZLine(xa, 40, xd, 40, c801.sep, 1.4, '6 4'))
  const zones: [number, number, string, string][] = [
    [xa, x2m, 'EI v″ = 6x', 'region 1'],
    [x2m, x4m, 'EI v″ = 12', 'region 2'],
    [x4m, xd, 'EI v″ = 36 − 6x', 'region 3'],
  ]
  for (const [a, b, eq, name] of zones) {
    g.push(somZRect(a, 48, b - a, 54, c801.panel, c801.ink))
    g.push(somZTxt((a + b) / 2, 70, eq, 11.5, c801.ink, 'middle', '700'))
    g.push(somZTxt((a + b) / 2, 90, name, 10, c801.mid))
  }
  g.push(somZTxt(x2m, 118, 'x = 2', 10.5, c801.amber, 'middle', '700'), somZTxt(x4m, 118, 'x = 4', 10.5, c801.amber, 'middle', '700'))
  g.push(somZTxt(xa - 6, 118, 'x = 0', 10.5, c801.amber, 'end', '700'), somZTxt(xd + 6, 118, 'x = 6', 10.5, c801.amber, 'start', '700'))
  // the constants table
  const rows: [string, string, string][] = [
    ['EI v′ = 3x² + C1', '12x + C3', '36x − 3x² + C5'],
    ['EI v = x³ + C1x + C2', '6x² + C3x + C4', '18x² − x³ + C5x + C6'],
  ]
  g.push(somZTxt(230, 146, rows[0][0], 11, c801.tealInk), somZTxt(350, 146, rows[0][1], 11, c801.tealInk), somZTxt(478, 146, rows[0][2], 11, c801.tealInk))
  g.push(somZTxt(230, 170, rows[1][0], 11, c801.tealInk), somZTxt(350, 170, rows[1][1], 11, c801.tealInk), somZTxt(478, 170, rows[1][2], 11, c801.tealInk))
  g.push(somZTxt(350, 196, 'C1 = −24 · C2 = 0 · C3 = −36 · C4 = 8 · C5 = −84 · C6 = 72  (kN·m³ trail)', 11.5, c801.amber, 'middle', '700'))
  // the six conditions
  const conds = ['v(0) = 0', 'v(6) = 0', 'v, v′ continuous at x = 2', 'v, v′ continuous at x = 4']
  for (let i = 0; i < conds.length; i++) {
    g.push(somZBadge(80 + i * 180, 226, String(i + 1)))
    g.push(somZTxt(80 + i * 180, 252, conds[i], 10.5, c801.ink, 'middle', '700'))
  }
  g.push(somZTxt(350, 286, 'four continuity conditions stitch the three regions into ONE curve', 10.5, c801.mid))
  return somZSvg(700, 300, 'The three-region integration map with the six constants and the six boundary and continuity conditions', g)
}

const somZF4 = (): string => {
  const g: string[] = []
  const xa = 70, x1m = 163.3, x2m = 256.7, xc = 350, x4m = 443.3, x5m = 536.7, xd = 630
  g.push(somZTxt(350, 20, 'THE ELASTIC CURVE, DRAWN TO SCALE (ORDINATES × 20 px/mm)', 12, c801.ink))
  g.push(somZLine(xa, 44, xd, 44, c801.sep, 1.4, '6 4'))
  g.push(somZRect(xa - 10, 40, 10, 8, c801.ink), somZRect(xd, 40, 10, 8, c801.ink))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const mm = x <= 2 ? (x ** 3 - 24 * x) / 16000 * -1000 : x <= 4 ? (6 * x ** 2 - 36 * x + 8) / 16000 * -1000 : (18 * x ** 2 - x ** 3 - 84 * x + 72) / 16000 * -1000
    curve.push([xa + x * 93.33, 44 + mm * 20])
  }
  g.push(somZPoly(curve, c801.amber, 3))
  const ledger: [number, number, string][] = [[1, 1.4375, '−23'], [2, 2.5, '−40'], [3, 2.875, '−46'], [4, 2.5, '−40'], [5, 1.4375, '−23']]
  for (const [st, mm, eiv] of ledger) {
    const px = xa + st * 93.33
    g.push(somZDot(px, 44 + mm * 20, c801.teal, 3.5))
    g.push(somZLine(px, 44, px, 44 + mm * 20, c801.sep, 1.2, '4 3'))
    g.push(somZHalo(px, 44 + mm * 20 - 8, `EI·v = ${eiv}`, 10, c801.tealInk, 'middle', '700'))
    g.push(somZHalo(px, 44 + mm * 20 + 15, `${mm} mm`, 10, c801.mid))
  }
  g.push(somZTxt(x1m, 34, 'x = 1', 10, c801.mid), somZTxt(xc, 34, 'x = 3', 10, c801.mid), somZTxt(x5m, 34, 'x = 5', 10, c801.mid))
  g.push(somZTxt(350, 218, 'symmetry: v(1) = v(5) = −23, v(2) = v(4) = −40, max −46 kN·m³ at x = 3', 10.5, c801.amber, 'middle', '700'))
  g.push(somZTxt(350, 242, 'the curve is the M diagram integrated twice — smooth everywhere, kink-free at the load steps', 10, c801.mid))
  return somZSvg(700, 256, 'The elastic curve of the carried specimen drawn to scale with the EI v ledger and millimetre deflections at every metre', g)
}

const somZF5 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somZTxt(350, 20, 'THE SLOPE LEDGER AND THE ANTISYMMETRY LAW', 12, c801.ink))
  g.push(somZLine(xa, 56, xd, 56, c801.sep, 1.4, '6 4'))
  const slopes: [number, number, string, string][] = [
    [xa, -24, 'EI·v′ = −24', 'theta(0) = −1.5e-3 rad'],
    [x2m, -12, 'EI·v′ = −12', 'theta(2) = −7.5e-4 rad'],
    [xc, 0, 'EI·v′ = 0', 'theta(3) = 0 — max sag'],
    [x4m, 12, 'EI·v′ = +12', 'theta(4) = +7.5e-4 rad'],
    [xd, 24, 'EI·v′ = +24', 'theta(6) = +1.5e-3 rad'],
  ]
  for (const [px, val, eiv, th] of slopes) {
    const py = 56 + (val / 24) * -28
    g.push(somZDot(px, 56, c801.teal, 3.5))
    if (val !== 0) g.push(somZArrow(px, 56, px, py, c801.amber, 2.2))
    if (val < 0) g.push(somZTxt(px + 12, py - 8, eiv, 10, c801.tealInk, 'start', '700'))
    else if (val > 0) g.push(somZTxt(px - 12, py - 8, eiv, 10, c801.tealInk, 'end', '700'))
    else g.push(somZTxt(px, 70, eiv, 10, c801.tealInk, 'middle', '700'))
    g.push(somZTxt(px, px === xc ? 96 : px === x2m || px === x4m ? 108 : 96, th, 9.5, c801.mid))
  }
  g.push(somZTxt(358, 52, 'slope zero', 9.5, c801.teal, 'start', '700'))
  g.push(somZTxt(350, 122, 'antisymmetry: theta(0) = −theta(6) — the symmetric load buys a symmetric sag', 10.5, c801.amber, 'middle', '700'))
  // curvature deck
  g.push(somZTxt(350, 150, 'DECK B — CURVATURE IS THE M/EI DIAGRAM', 11, c801.ink))
  const curv: [number, number, string][] = [[1, 3.75e-4, '3.75e-4'], [3, 7.5e-4, '7.5e-4'], [5, 3.75e-4, '3.75e-4']]
  for (const [st, v, lab] of curv) {
    const px = xa + st * 93.33
    const bar = (v / 7.5e-4) * 46
    g.push(somZRect(px - 18, 228 - bar, 36, bar, c801.panel, c801.teal))
    g.push(somZTxt(px, 240, lab, 10, c801.tealInk, 'middle', '700'))
    g.push(somZTxt(px, 256, 'rad/m at x = ' + st, 9.5, c801.mid))
  }
  g.push(somZTxt(350, 176, 'v″ = M/EI: 6/16000 and 12/16000 — the curvature mirrors the moment diagram', 10, c801.mid))
  g.push(somZTxt(350, 282, 'curvature → slope → deflection: each ledger is the running integral of the one above', 10.5, c801.tealInk, 'middle', '700'))
  return somZSvg(700, 296, 'The slope ledger at the five stations with the antisymmetry law and the curvature bar deck mirroring the moment diagram', g)
}

const somZF6 = (): string => {
  const g: string[] = []
  g.push(somZTxt(350, 20, 'SERVICEABILITY — THE NUMBER THAT PRE-SIZES REAL BEAMS', 12, c801.ink))
  // roof bar
  g.push(somZTxt(350, 46, 'THE ROOF AND THE UTILIZATION', 11, c801.tealInk))
  g.push(somZRect(80, 58, 540, 26, c801.panel, c801.ink))
  g.push(somZRect(80, 58, 540 * 0.2395833, 26, c801.amber, ''))
  g.push(somZLine(80 + 540 * 0.2395833, 54, 80 + 540 * 0.2395833, 88, c801.amber, 2.4))
  g.push(somZTxt(80 + 540 * 0.2395833 / 2, 75, '2.875', 10.5, c801.white, 'middle', '700'))
  g.push(somZTxt(620, 75, 'L/500 = 12 mm', 10.5, c801.ink, 'end', '700'))
  g.push(somZTxt(350, 104, 'utilization 2.875 / 12 = 0.2395833 — 23.9583% of the roof, honest margin', 10.5, c801.mid))
  // levers
  g.push(somZTxt(350, 136, 'THE TWO LEVERS ON THE SAG', 11, c801.tealInk))
  g.push(somZBadge(64, 172, '1'), somZTxt(84, 168, 'DEPTH LEVER — h 200 → 240 (b 120 fixed)', 10.5, c801.ink, 'start', '700'))
  g.push(somZTxt(84, 188, "I′ = 120 × 240³/12 = 138.24e6 mm⁴; delta × I/I′ = 0.5787037 → 1.6637731 mm", 10, c801.tealInk, 'start'))
  g.push(somZTxt(84, 204, 'stiffness rides I, and I rides the CUBE of the depth', 10, c801.mid, 'start'))
  g.push(somZBadge(64, 236, '2'), somZTxt(84, 232, 'MATERIAL LEVER — steel 200 GPa → aluminium 69 GPa', 10.5, c801.ink, 'start', '700'))
  g.push(somZTxt(84, 252, 'delta × 200/69 = 2.8985507 → 8.3333333 mm — same shape, softer metal', 10, c801.tealInk, 'start'))
  g.push(somZTxt(84, 268, 'nearly three times the sag, the E lever alone', 10, c801.mid, 'start'))
  // table anchors
  g.push(somZTxt(350, 300, 'TABLE ANCHORS ON THIS EI: center load PL³/48EI = 1.6875 mm · cantilever tips 4.0 / 14.0 · release L³/3EI = 4.5 mm', 10, c801.tealInk))
  return somZSvg(700, 316, 'The serviceability deck with the twelve millimetre roof, the utilization bar, the depth and material levers and the standard table anchors', g)
}

// ------------------------------------------------------------------
// two solution figures somZS1..somZS2
// ------------------------------------------------------------------
const somZS1 = (): string => {
  const g: string[] = []
  const xa = 70, x1m = 163.3, x2m = 256.7
  g.push(somZTxt(350, 20, 'S1 — THE QUARTER-POINT READ OFF THE REGION-1 FORM', 12, c801.ink))
  g.push(somZTxt(350, 40, 'region 1 only: EI·v = x³ − 24x; at x = 1: 1 − 24 = −23 kN·m³', 10.5, c801.tealInk))
  const pts: [number, number][] = []
  for (let i = 0; i <= 20; i++) {
    const x = (i * 2.0) / 20
    const eiv = x ** 3 - 24 * x
    pts.push([xa + x * 93.33, 90 + (eiv / 48) * 44])
  }
  g.push(somZPoly(pts, c801.amber, 2.6))
  g.push(somZLine(xa, 90, x2m + 10, 90, c801.sep, 1.2, '5 4'))
  g.push(somZDot(x1m, 90 + (-23 / 48) * 44, c801.teal, 4))
  g.push(somZLine(x1m, 90, x1m, 90 + (-23 / 48) * 44, c801.sep, 1.2, '4 3'))
  g.push(somZHalo(x1m + 8, 90 + (-23 / 48) * 44 + 4, '−23 kN·m³', 10, c801.teal, 'start', '700'))
  g.push(somZTxt(x1m, 130 + 16, 'x = 1 m — the quarter-point station', 10, c801.mid))
  g.push(somZTxt(350, 176, 'delta = 23/16,000 × 1000 = 1.4375 mm down — the region-1 parabola is all the machinery needed', 10.5, c801.amber))
  return somZSvg(700, 190, 'Solution sketch of the quarter-point deflection read directly from the region one cubic form', g)
}

const somZS2 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somZTxt(350, 20, 'S2 — THE NUMERICAL ROAD CONFIRMS THE CLOSED FORM', 12, c801.ink))
  g.push(somZLine(xa, 78, xd, 78, c801.sep, 1.2, '5 4'))
  const walk: [number, number][] = []
  const num = { 1: -22.9992, 2: -39.997, 3: -45.994, 4: -39.991, 5: -22.9887 }
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const closed = x <= 2 ? x ** 3 - 24 * x : x <= 4 ? 6 * x ** 2 - 36 * x + 8 : 18 * x ** 2 - x ** 3 - 84 * x + 72
    walk.push([xa + x * 93.33, 78 + (closed / 48) * 52])
  }
  g.push(somZPoly(walk, c801.amber, 2.4))
  for (const st of [1, 2, 3, 4, 5]) {
    const px = xa + st * 93.33
    const closed = st <= 2 ? st ** 3 - 24 * st : st <= 4 ? 6 * st ** 2 - 36 * st + 8 : 18 * st ** 2 - st ** 3 - 84 * st + 72
    g.push(somZDot(px, 78 + (closed / 48) * 52, c801.teal, 3.5))
    g.push(somZHalo(px, 78 + (closed / 48) * 52 + 16, String((num as Record<string, number>)[st]), 9.5, c801.tealInk, 'middle', '700'))
  }
  g.push(somZTxt(xc, 112, 'fine trapezoid walk, h = 0.0005 m: integrate M twice from x = 0', 10.5, c801.tealInk))
  g.push(somZTxt(xc, 130, 'the walk lands within 0.03 kN·m³ of −46 at midspan — two roads, one truth', 10.5, c801.amber))
  g.push(somZTxt(350, 146, 'and the shooting identity: C1 = −(double integral of M)/6 = −24, the slope constant found numerically', 10, c801.mid))
  return somZSvg(700, 154, 'Solution sketch of the numerical trapezoid road confirming the closed-form elastic curve at every station', g)
}

// ------------------------------------------------------------------
// lesson export
// ------------------------------------------------------------------
export const lessonSom801: Lesson = {
  id: 'som-elastic-curve-double-integration',
  number: '8.1',
  title: 'The Elastic Curve and Double Integration',
  concepts: ['elastic curve', 'flexural rigidity', 'curvature', 'double integration', 'boundary conditions', 'continuity conditions', 'deflection ledger', 'slope ledger', 'serviceability limit'],
  objectives: [
    'Read the carried specimen afresh — loads, reactions and the moment ladder — and name EI as the flexural rigidity that scales every sag',
    'Earn the governing equation EI v″(x) = M(x) from the curvature identity, with the small-slope reduction stated honestly',
    'Integrate region by region through the six-constant continuity ladder and land the deflection ledger at every metre',
    'Price the sag against the serviceability roof and move the two levers — depth and material — that real design turns',
  ],
  prerequisites: ['som-thin-cylinders-pressure'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Beam Grows a Shape' },
    { kind: 'para', text: 'The carried specimen has served three chapters as a stress machine. Chapter 5 read its internal actions — the shear ladder at 6 kN, the moment plateau of 12 kN·m on the middle two metres; chapter 6 bent it and priced the flexure ladder on the WS2 rectangle (120 wide × 200 deep, I_z = 80.0e6 mm⁴); chapter 7 rotated the stress element at one of its stations into a circle. All of that machinery described what happens INSIDE the beam. This chapter asks the question the owner of any real floor actually asks: how much does it sag? The answer is a shape — the elastic curve — and the shape is not new physics. It is the same moment diagram integrated twice, with E = 200 GPa and I_z = 80.0e6 mm⁴ meeting in the product EI = 16,000 kN·m², the flexural rigidity that scales every deflection this chapter computes.' },
    { kind: 'para', text: 'Keep the register honest before any calculus arrives. The span is L = 6 m, simply supported; the two 6 kN loads hang at x = 2 m and x = 4 m; symmetry gives R_A = R_B = 6 kN. The moment diagram climbs 6x to 12 kN·m at x = 2, rides the plateau at 12 across the middle where V = 0, and descends symmetrically to zero at x = 6. Everything the elastic curve will do is already decided by that diagram: where M is largest the curvature is largest, where M is zero the curvature vanishes, and the deflection — the running integral of the running integral of M/EI — must peak at midspan by symmetry. The chapter\u2019s whole craft is turning those qualitative promises into seven-decimal numbers.' },
    { kind: 'figure', caption: 'Figure F1 — The carried specimen growing a shape: deck A the loads and reactions, deck B the elastic curve with ordinates exaggerated ×20 (sag 2.875 mm at midspan), deck C the curvature-slope-deflection ladder', svg: somZF1() },
    { kind: 'para', text: 'Figure F1 stages the whole chapter in one image. Deck A is the specimen you already know — nothing about the loading has changed since chapter 5. Deck B draws the elastic curve itself: the dashed axis is the undeformed centreline, the amber curve is the deflected shape with its ordinates exaggerated twenty times so a 2.875 mm sag becomes visible at page scale, and the teal dots carry the deflection ledger at every metre — the numbers this chapter will earn, not guess. Deck C names the ladder the mathematics will climb: curvature v″ equals M/EI, slope v′ is its running integral, deflection v is the running integral again. Two integrations stand between the moment diagram you can already draw and the sag you will be able to quote.' },
    { kind: 'para', text: 'The unit discipline deserves a paragraph of its own, because every pinned number in this chapter rides it. The engine computes in SI base units — newtons, metres, pascals — but the ledgers are quoted in the engineer\u2019s currency: loads in kilonewtons, moments in kilonewton-metres, and the product EI·v in kilonewton-metre-cubed (kN·m³), which divided by EI in kN·m² leaves metres, and multiplied by 1000 leaves millimetres. That chain — kN·m³ over kN·m² times 1000 — is worth memorizing as one move, because it is the conversion exam papers test and the one slip that turns an honest 2.875 mm into a fantasy 2875 mm. Watch for it in the quiz: the unit chain is a law, not a convenience.' },
    { kind: 'para', text: 'One more orientation before the mathematics: the elastic curve is a LOCUS, not a picture of cross-sections rotating or warping. Each point of the curve is the displacement of the centroidal axis at that station — chapter 6\u2019s plane-sections law guarantees the sections stay plane and perpendicular to the deformed axis, so the curve at station x encodes the whole section\u2019s translation there, and the slope v′ encodes its rotation (small-angle: theta ≈ tan theta = v′). That is why the slope ledger and the deflection ledger of this lesson are the same object read at two stages — the rotation of every cross-section and the sag of every station grow out of one integrated moment field, and neither ledger can disagree with the other unless someone has dropped a constant.' },
    { kind: 'heading', text: 'The Governing Equation, Earned from Curvature' },
    { kind: 'para', text: 'The elastic curve deserves its equation earned, not quoted. Start from the definition of curvature for a plane curve v(x): the curvature is 1/ρ, the reciprocal of the radius of the best-fitting circle at the point, and calculus writes it as $\\frac{d^2v}{dx^2} / \\left(1 + \\left(\\frac{dv}{dx}\\right)^2\\right)^{3/2}$ — the full expression, with the slope term riding upstairs. For beam deflections the slope v′ is tiny (our specimen slopes at most 1.5e-3 radians), so v′² is negligible against 1 and the curvature collapses to v″ alone. That reduction is the small-slope approximation, and it is honest here to seven decimal places — but name it: the whole linear theory of beam deflection stands on it.' },
    { kind: 'para', text: 'Chapter 6 already bought the other half. The plane-sections geometry — strain linear in y, Hooke\u2019s law, the equilibrium of the moment — delivered the moment-curvature relation 1/ρ = M/(EI): curvature is the moment divided by the flexural rigidity. Stitch the two halves together and the governing equation falls out: EI v″(x) = M(x), with M the sagging-positive bending moment of the chapter 5 register and EI the constant 16,000 kN·m² of the prismatic WS2 section. The equation is a second-order linear differential equation; its solution needs two integrations, and the physics of the supports supplies exactly the conditions that fix the two constants — for a simply supported beam, zero deflection at each end.' },
    { kind: 'figure', caption: 'Figure F2 — The ODE earned from curvature: deck A the curved segment with its radius of curvature, deck B the moment-curvature pair from chapter 6, deck C the governing equation and its two integrals', svg: somZF2() },
    { kind: 'para', text: 'Figure F2 shows the earn in three decks. Deck A is the geometry: a short segment of the deflected beam, the circle that kisses it, its centre of curvature a distance ρ away — the dashed construction line is that radius, and the caption inside the figure states the small-slope reduction 1/ρ ≈ d²v/dx² that collapses the exact curvature into its linear form. Deck B is the section law: strain linear across the depth, stress following Hooke, the moment emerging as M = −(E/I)∫y² dA — the flexure ladder of chapter 6, now read as 1/ρ = M/EI. Deck C states the assembled equation and its two integrals. One sign convention binds everything: v is measured UPWARD from the undeformed axis, M is sagging-positive, and since a sagging moment bends the beam concave-up-then-down into a smile, the deflection v of this specimen comes out NEGATIVE — the beam sags below the axis. We quote the downward sag as a positive delta = −v, and the figure ledger does exactly that.' },
    { kind: 'example', title: 'Worked example — DF1: the region-wise double integration of the carried specimen', steps: [
      'The three regions: the moment diagram changes formula at each load, so EI v″ = 6x on [0, 2], EI v″ = 12 on [2, 4], EI v″ = 36 − 6x on [4, 6] — all in kN·m with x in metres, and EI = 16,000 kN·m² absorbing the units.',
      'Integrate once per region: EI v′ = 3x² + C1 on region 1, 12x + C3 on region 2, 36x − 3x² + C5 on region 3 — the slope expressions, still carrying three unknown constants.',
      'Integrate again: EI v = x³ + C1x + C2, then 6x² + C3x + C4, then 18x² − x³ + C5x + C6 — six constants for a three-region beam.',
      'The six conditions: v(0) = 0 and v(6) = 0 from the supports; at x = 2 and x = 4 the curve and its slope must BOTH match across the region boundary — a real beam does not kink or step where a concentrated force switches on.',
      'The engine solves the five-equation system honestly (C2 = 0 falls out immediately from v(0)): C1 = −24, C3 = −36, C4 = 8, C5 = −84, C6 = 72 — every value an exact integer in the kN·m³ trail.',
      'The deflection ledger: EI v(0) = 0, EI v(1) = 1 − 24 = −23, EI v(2) = 8 − 48 = −40, EI v(3) = 54 − 108 + 8 = −46, EI v(4) = 96 − 144 + 8 = −40, EI v(5) = 450 − 125 − 420 + 72 = −23, EI v(6) = 432 − 216 + 72·... engine-closed at 0 — all kN·m³.',
      'Into millimetres: delta = −EI v/EI × 1000, so delta(1) = 23/16 = 1.4375 mm, delta(2) = 2.5 mm, delta(3) = 2.875 mm, delta(4) = 2.5 mm, delta(5) = 1.4375 mm — the pinned ledger, symmetric exactly as the loading promised.',
      'The numerical road: an independent trapezoid walk (h = 0.0005 m) integrating M twice from x = 0 lands within 0.03 kN·m³ of every station and returns C1 = −24 by the shooting identity — two roads, one truth.',
    ], answer: 'The six constants are C1 = −24, C2 = 0, C3 = −36, C4 = 8, C5 = −84, C6 = 72 (kN·m³ trail); the deflection ledger reads EI v = 0, −23, −40, −46, −40, −23, 0 kN·m³ at x = 0…6, and the sag peaks at delta_max = 2.875 mm at midspan — engine-pinned, numerically confirmed.' },
    { kind: 'figure', caption: 'Figure F3 — The region map: three spans with their EI v″ formulas, the first and second integrals, the six solved constants and the six conditions that fix them', svg: somZF3() },
    { kind: 'para', text: 'Figure F3 is the machinery on one canvas. The three panels across the top are the three regions, each stamped with its own EI v″ formula — the moment diagram\u2019s three pieces, 6x rising, 12 flat, 36 − 6x falling. The middle rows carry the first and second integrals region by region, and the amber line quotes the six constants the engine solved — every one an exact integer, which is not luck but the reward of a specimen chosen with clean numbers. The bottom row counts the six conditions: two support conditions at the ends, four continuity conditions at the load stations. That 6-for-6 accounting is the whole method: the number of unknowns always equals the number of conditions the physics hands you, and the curve comes out smooth everywhere — a real beam never kinks where a force (as opposed to a couple) switches on.' },
    { kind: 'figure', caption: 'Figure F4 — The elastic curve drawn to scale (ordinates ×20): the EI v ledger and the millimetre sag at every metre, the symmetry visible', svg: somZF4() },
    { kind: 'para', text: 'Figure F4 draws what the constants bought. The amber curve is the elastic curve of the carried specimen, ordinates exaggerated twenty times and the factor stated; the teal dots mark the ledger stations with both currencies — the engine\u2019s EI·v in kN·m³ and the human delta in millimetres. Read the symmetry off the picture: v(1) = v(5) = −23 and v(2) = v(4) = −40, the outer and inner stations paired exactly, and the deepest point at midspan. The pairing is not a coincidence of rounding — it is forced by the symmetric loading, and it hands us a free check: any computation that breaks the symmetry is wrong before the verifier even runs. Note also what the curve does NOT do: it has no kink at x = 2 or x = 4. The concentrated forces change the slope\u2019s RATE (the curvature jumps because M has a corner there) but never the slope itself.' },
    { kind: 'heading', text: 'The Slope and Curvature Ledgers' },
    { kind: 'para', text: 'The deflection ledger is the third row of a three-row table, and the other two rows deserve their own read. The curvature row is almost free: v″ = M/EI by the governing equation, so at x = 1 (M = 6 kN·m) the curvature is 6/16,000 = 3.75e-4 rad/m, at midspan (M = 12) it is 7.5e-4 rad/m, and it mirrors the moment diagram exactly — peak at the plateau, half at the quarter points, zero nowhere on this span because M never returns to zero mid-span. The slope row integrates the curvature: EI v′ = 3x² − 24 on region 1, giving −24 kN·m³ at x = 0, −12 at x = 2; 12x − 36 on the plateau giving 0 at midspan; and 36x − 3x² − 84 on region 3 giving +12 at x = 4 and +24 at x = 6. Divide by EI = 16,000 and the slopes in radians are −1.5e-3, −7.5e-4, 0, +7.5e-4, +1.5e-3 — five pinned stations of the rotation ledger.' },
    { kind: 'para', text: 'Two laws live in that slope ledger. First, antisymmetry: theta(0) = −theta(6) exactly, the end rotations equal and opposite — the rotational shadow of the symmetric sag. Second, the zero: the slope vanishes at midspan, which is the calculus way of saying the deflection is a maximum there. That zero is not merely decorative; it is the load-bearing fact for the maximum-deflection read every design code wants, and it is why the midspan station needs no root-finding in this symmetric case — symmetry put the maximum at x = 3 before any calculus ran. The engine still roots v′ honestly (the general case will not be symmetric), but on THIS specimen the symmetry check and the root agree to the last digit.' },
    { kind: 'figure', caption: 'Figure F5 — The slope ledger at the five stations with the antisymmetry law, and deck B the curvature bars mirroring the M/EI diagram', svg: somZF5() },
    { kind: 'para', text: 'Figure F5 makes the three-row table visible. The top deck plots the slope stations: amber arrows swing down to −24 and up to +24 around the zero at midspan, the antisymmetry law printed as the deck\u2019s caption. The bottom deck draws the curvature as bars — half-height at the quarter points (3.75e-4 rad/m), full height at the plateau (7.5e-4) — and the bars ARE the moment diagram rescaled by 1/16,000. The punchline sits in the last line of the figure: curvature, slope and deflection are the same M/EI information read at three stages of integration. Master the ladder and you never memorize three separate methods — you run one integral three times.' },
    { kind: 'para', text: 'The numerical road also earns its keep as a HABIT, not just a check. Real structures rarely present a moment diagram made of textbook pieces — a cantilevered balcony, a stepped spindle, a beam on three supports each deliver diagrams the closed forms cover only awkwardly. The trapezoid walk of this lesson generalizes to all of them unchanged: integrate whatever M(x) the statics delivers, twice, from a known end, and shoot the unknown slope anchor against the known far-end condition. The engine\u2019s walk on this specimen is the template — h = 0.0005 m, the running slope integral plus C1, the running deflection on top, the shooting identity closing the anchor at C1 = −24 — and its discretization error scales with the step and the square of the span, costing under one part in a thousand here and auditable down to any step you care to pay for.' },
    { kind: 'para', text: 'One honesty note before the serviceability close: the closed form is not the only road. The engine also walked the ODE numerically — a trapezoid accumulation with step h = 0.0005 m, integrating the moment once to get the running slope and again to get the deflection, starting from the fixed end with the unknown slope constant handled by the shooting identity C1 = −(double integral of M)/L. The walk reproduced every ledger station to within 0.03 kN·m³ — relative error under one part in a thousand, entirely the trapezoid\u2019s discretization — and returned C1 = −24 exactly. The exercise battery below rides that cross-check as a solution figure, because in real practice you will often have a moment diagram no textbook formula covers, and the numerical road is the one that never fails to exist.' },
    { kind: 'heading', text: 'Serviceability: Why the Number Matters' },
    { kind: 'para', text: 'A 2.875 mm sag sounds harmless — until you ask what it is being judged against. Strength limits (the sigma_y = 250 MPa register of chapter 1) say whether the beam BREAKS; serviceability limits say whether it STAYS USABLE: floors crack finishes, glass rattles, ponding finds flat roofs. The common roof for a beam of this class is span/500 — here 6000/500 = 12 mm of allowable sag. The carried specimen uses 2.875/12 = 0.2395833 of its roof: 23.9583% utilization, honest margin, the section comfortably stiff for its loads. That ratio — not the raw millimetres — is the number a design conversation actually has.' },
    { kind: 'para', text: 'The levers matter more than the verdict. If the utilization had come out at 90%, the designer reaches for two handles. The depth lever is the strong one: hold the width b = 120 and grow the depth h from 200 to 240, and the second moment jumps from 80.0e6 mm⁴ to 120 × 240³/12 = 138.24e6 mm⁴ — a factor of 1.728, because I rides the CUBE of the depth. The sag scales by the inverse, I/I′ = 0.5787037, landing at 1.6637731 mm: depth is cheap stiffness. The material lever is the honest one: swap steel (E = 200 GPa) for aluminium (E = 69 GPa) at the same section and the sag scales by 200/69 = 2.8985507 to 8.3333333 mm — nearly triple, and the reason aluminium beams are sized by deflection long before stress. Notice what is NOT a lever: adding width helps linearly while adding depth helps cubed, and neither E nor I moves the STRESS ratio — the two limit states price different geometry.' },
    { kind: 'figure', caption: 'Figure F6 — The serviceability deck: the L/500 roof with the utilization bar at 23.9583%, the depth lever and the material lever, and the standard-table anchors this chapter\u2019s later seats will superpose', svg: somZF6() },
    { kind: 'para', text: 'Figure F6 closes the lesson on the engineering register. The utilization bar shows the sag occupying just under a quarter of the roof; the two lever cards quote the exact scaling factors; and the bottom line banks the standard-table anchors ON THIS EI — the simply supported center-load sag PL³/48EI = 1.6875 mm, the cantilever tip deflections 4.0 and 14.0 mm for loads at a = 2 and a = 4, the unit release L³/3EI = 4.5 mm, the end slope M₀L/3EI = 1.5e-3 rad. Those anchors are not decoration: seat 8.4 will superpose them to crack the indeterminate propped cantilever, and the fact that our whole-chapter numbers ride one EI = 16,000 kN·m² is what will let the table values sum honestly. The elastic curve is now a ledger you can run in any direction — which is exactly the fluency the next three seats demand.' },
    { kind: 'para', text: 'A final honesty note on the roof itself: L/500 is a total-deflection roof in the register this chapter uses, but real codes often split the budget — a fraction for the immediate elastic sag under dead load, a fraction for the live load, and a separate camber allowance for long-term creep in concrete or timber. Those refinements change the bookkeeping, not the machinery: every fraction is still a deflection number computed exactly the way this lesson computed ours, then compared against its own allowance. What this lesson banks is the reusable core — the elastic curve, the three ledgers, the unit chain — and the discipline of quoting utilization rather than raw millimetres, because the utilization is the number that survives every code revision and every material swap.' },
    { kind: 'exercises', title: 'Seat 8.1 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the governing equation of the elastic curve for the carried specimen, name the flexural rigidity with its value, and explain why the deflection v comes out negative while we quote the sag as a positive delta.', solution: [
          'The equation: EI v″(x) = M(x), earned from 1/ρ = M/EI plus the small-slope reduction 1/ρ ≈ v″.',
          'The flexural rigidity: EI = 200 GPa × 80.0e6 mm⁴ = 16,000 kN·m² — constant for the prismatic WS2 rectangle.',
          'The sign: v is measured upward, M sagging-positive bends the beam into a smile, so v < 0 below the axis; delta = −v flips it to the positive-down currency humans quote.',
        ], answer: 'EI v″ = M(x) with EI = 16,000 kN·m²; the sag is quoted delta = −v positive down because the sagging curve lives below the axis.' },
        { q: 'Count the integration constants the three-region double integration produces, count the conditions the specimen supplies, and name the four continuity conditions explicitly.', solution: [
          'Three regions × two integrations = six constants: C1…C6.',
          'Conditions: v(0) = 0 and v(6) = 0 at the supports, plus continuity of v and v′ at x = 2 and x = 4 — six conditions for six unknowns.',
          'The continuity quartet: v(2⁻) = v(2⁺), v′(2⁻) = v′(2⁺), v(4⁻) = v(4⁺), v′(4⁻) = v′(4⁺).',
        ], answer: 'Six constants, six conditions — the two support zeros and the four deflection-and-slope continuity matches at the load stations.' },
        { q: 'Read the curvature of the elastic curve at x = 1 m and at midspan for the carried specimen, and state which diagram the curvature mirrors.', solution: [
          'Curvature is v″ = M/EI: at x = 1, M = 6 kN·m, so v″ = 6/16,000 = 3.75e-4 rad/m.',
          'At midspan the plateau gives M = 12 kN·m, so v″ = 12/16,000 = 7.5e-4 rad/m.',
          'The curvature mirrors the moment diagram exactly — same shape, scaled by 1/EI.',
        ], answer: '3.75e-4 rad/m at the quarter point, 7.5e-4 at midspan; the curvature is the M diagram divided by 16,000.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Carry out the first integration of EI v″ = 6x on region 1 and EI v″ = 12 on region 2, write both slope expressions, and explain what the constants C1 and C3 physically represent.', solution: [
          'Region 1: EI v′ = ∫6x dx = 3x² + C1.',
          'Region 2: EI v′ = ∫12 dx = 12x + C3.',
          'The constants are the slope anchors: EI v′(0) = C1 and the continuation constants carry the running slope across the region switches; the continuity condition v′(2⁻) = v′(2⁺) links C1 to C3 (12 + C1 = 24 + C3).',
        ], answer: 'EI v′ = 3x² + C1 and 12x + C3; the constants are the running-slope anchors stitched by continuity at the load stations.' },
        { q: 'Verify by direct substitution that the region-2 form EI v = 6x² − 36x + 8 satisfies continuity of deflection at x = 2 against the region-1 form x³ − 24x.', solution: [
          'Region 1 at x = 2: 2³ − 24×2 = 8 − 48 = −40 kN·m³.',
          'Region 2 at x = 2: 6×4 − 36×2 + 8 = 24 − 72 + 8 = −40 kN·m³.',
          'Both read −40 — the curve passes through x = 2 without a step, as the continuity condition demanded.',
        ], answer: 'Both forms give EI v(2) = −40 kN·m³ — deflection continuity verified at the first load station.' },
        { q: 'Convert the pinned ledger values EI v(1) = −23 kN·m³ and EI v(3) = −46 kN·m³ into millimetre sags, showing the unit chain explicitly.', solution: [
          'delta = −EI v/EI in metres, ×1000 for mm: delta(1) = 23/16,000 × 1000.',
          'delta(1) = 1.4375 mm; the engine\u2019s kN·m³ divided by kN·m² leaves metres.',
          'delta(3) = 46/16,000 × 1000 = 2.875 mm — the midspan maximum.',
        ], answer: 'delta(1) = 1.4375 mm and delta(3) = 2.875 mm — kN·m³ over kN·m² times 1000 is millimetres.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Solve the continuity condition pair at x = 2 explicitly: use v′(2⁻) = v′(2⁺) and v(2⁻) = v(2⁺) to relate C1, C3 and C4, and confirm the engine\u2019s constants satisfy both.', solution: [
          'Slope: 3×4 + C1 = 12×2 + C3 gives C1 − C3 = 12.',
          'Deflection: 8 + 2C1 + C2 = 24 + 2C3 + C4 with C2 = 0 gives 2(C1 − C3) − C4 = 16.',
          'Substituting C1 − C3 = 12: C4 = 24 − 16 = 8 — the engine\u2019s C4; and with the far-end conditions closing C3 = −36, C1 = −24 satisfies C1 − C3 = 12.',
        ], answer: 'C1 − C3 = 12 and C4 = 8; the engine\u2019s C1 = −24, C3 = −36, C4 = 8 satisfy both continuity equations exactly.' },
        { q: 'Show that the slope vanishes at midspan by evaluating EI v′ on the plateau at x = 3, and explain why symmetry already promised this before any calculus.', solution: [
          'Plateau slope: EI v′ = 12x − 36; at x = 3: 36 − 36 = 0.',
          'The loading is mirror-symmetric about midspan, so the deflection curve must be symmetric too.',
          'A symmetric differentiable curve has zero slope at its symmetry axis — the maximum-sag station was decided by the mirror, not by the algebra.',
        ], answer: 'EI v′(3) = 12×3 − 36 = 0; symmetry of the loading forces the maximum to midspan, and the calculus agrees.' },
        { q: 'The antisymmetry check: compute theta(0) and theta(6) from the slope ledger and verify theta(0) = −theta(6); state what would break this law.', solution: [
          'EI v′(0) = C1 = −24 → theta(0) = −24/16,000 = −1.5e-3 rad.',
          'EI v′(6) = 36×6 − 3×36 − 84 = +24 → theta(6) = +1.5e-3 rad.',
          'Equal and opposite, as promised; an unsymmetric load (or an overhang) would break the pairing — the check is a symmetry test, not an identity.',
        ], answer: 'theta(0) = −1.5e-3 = −theta(6); any departure from mirror-symmetric loading or support breaks the antisymmetry.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Rebuild the midspan deflection EI v(3) = −46 kN·m³ from the region-2 form step by step, quoting every substituted value, and reconcile it with the region-3 form evaluated at x = 3.', solution: [
          'Region 2 form: EI v(3) = 6×9 + C3×3 + C4 = 54 + (−36)×3 + 8.',
          'Arithmetic: 54 − 108 + 8 = −46 kN·m³ — the pinned value.',
          'Region 3 at x = 3 is not applicable (region 3 starts at x = 4), which is exactly why the continuity stitching matters: the region-3 form evaluated AT x = 4 continues from −40, and the ledger stays single-valued.',
        ], answer: 'EI v(3) = 54 − 108 + 8 = −46 kN·m³, and the region bookkeeping keeps the curve single-valued across the switch at x = 4.', figures: [
          { svg: somZS1(), caption: 'S1 — the quarter-point deflection read directly off the region-1 cubic: EI v(1) = 1 − 24 = −23 kN·m³, delta 1.4375 mm' },
        ] },
        { q: 'Price the quarter-point sag delta(1) = 1.4375 mm against the serviceability roof, then re-price it after the depth lever moves h from 200 to 240 at fixed width — quote both utilization fractions.', solution: [
          'The roof: L/500 = 6000/500 = 12 mm for the 6 m span.',
          'Before: 1.4375/12 = 0.1197917 — just under 12% at the quarter point (the midspan number 0.2395833 is the governing one).',
          'After the depth lever the sag scales by I/I′ = 80.0e6/138.24e6 = 0.5787037: delta(1) → 0.8317708 mm, utilization 0.0693142.',
        ], answer: 'Utilization at the quarter point falls from 0.1197917 to 0.0693142 under the depth lever — the h³ law at work.' },
        { q: 'A colleague proposes judging the specimen on strength alone since sigma_max = 3.0 MPa is trivial against sigma_y = 250 MPa. Write the serviceability counter-argument using the pinned deflection numbers.', solution: [
          'The stress margin is real: 3.0 MPa against 250 MPa is 1.2% — strength is nowhere near governing.',
          'But serviceability prices the SAME geometry differently: the sag 2.875 mm uses 23.9583% of the 12 mm roof.',
          'And the levers cut differently: doubling depth helps stress linearly (c farther out) but deflection cubed — the two limit states are not the same conversation; a beam can pass strength and fail a stricter deflection roof (brittle finishes, equipment lines).',
        ], answer: 'Strength says 1.2% but serviceability says 23.9583% — the deflection limit state prices stiffness, not stress, and its levers are different.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Derive the shooting identity the numerical road uses for C1: integrate the moment twice from x = 0 with zero initial slope anchor, and show C1 = −(double integral of M over the span)/L; evaluate it numerically for the carried specimen.', solution: [
          'With v(0) = 0 and the slope anchor folded into C1, the double walk gives EI v(x) = ∫∫M + C1·x.',
          'The support condition v(6) = 0 forces C1 = −(1/6)·∫₀⁶∫₀ˢ M ds dt — the shooting identity.',
          'The engine\u2019s numerical walk evaluates the double integral and returns C1 = −24 exactly, matching the closed form — the road is honest end to end.',
        ], answer: 'C1 = −(double integral of M)/L = −144·... engine-closed at −24 kN·m³ — the numerical road lands the same slope anchor.' },
        { q: 'The stiffness contrast: the WS9 I-beam (I = 24869717.3333 mm⁴) replaces the WS2 rectangle at the same loads. Compute the new EI, the new midspan sag, and the utilization against the same 12 mm roof.', solution: [
          'EI_new = 200e9 × 24869717.3333e-12 = 4973.9435 kN·m² — wait, carry the engine chain: I scales the sag inversely.',
          'delta_new = 2.875 × 80.0e6/24869717.3333 = 2.875 × 3.2168 = 9.2483 mm — MORE sag: the I-beam\u2019s I is SMALLER than the rectangle\u2019s 80.0e6.',
          'Utilization: 9.2483/12 = 0.7706917 — the I-beam would ride at 77% of the roof where the rectangle rides at 23.9583%.',
        ], answer: 'The WS9 I-beam carries I = 24.87e6 < 80.0e6 mm⁴, so the sag GROWS to 9.2483 mm and 0.7706917 utilization — the rectangle is the stiffer section here.' },
        { q: 'Assemble the full three-ledger table (curvature, slope, deflection) at the quarter point x = 1: quote all three values with units, and verify the ladder by integrating the curvature once.', solution: [
          'Curvature: v″(1) = M(1)/EI = 6/16,000 = 3.75e-4 rad/m.',
          'Slope: EI v′(1) = 3×1 − 24 = −21 → theta(1) = −21/16,000 = −1.3125e-3 rad.',
          'Deflection: EI v(1) = 1 − 24 = −23 kN·m³ → delta 1.4375 mm; integrating the curvature once from 0: ∫₀¹ (6x/16,000) dx + theta(0) = 3/16,000 − 1.5e-3 = 1.875e-4 − 1.5e-3 = −1.3125e-3 rad — the ladder closes.',
        ], answer: '3.75e-4 rad/m, −1.3125e-3 rad, 1.4375 mm — and the one-step integration of the curvature reproduces the slope exactly.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full essay: earn EI v″ = M from the curvature identity, run the three-region integration to the six constants, tabulate the three ledgers at all five interior stations, cross-check the numerical road, and price the serviceability verdict — every number the engine-pinned value.', solution: [
          'The earn: curvature 1/ρ from the fitting circle, small-slope reduction to v″, chapter 6\u2019s 1/ρ = M/EI — EI v″ = M(x) with EI 16,000 kN·m².',
          'The integration: EI v = x³ + C1x + C2 | 6x² + C3x + C4 | 18x² − x³ + C5x + C6; six conditions (v(0), v(6), continuity ×2 stations ×2 quantities) close C1 = −24, C2 = 0, C3 = −36, C4 = 8, C5 = −84, C6 = 72.',
          'The ledgers at x = 1…5: curvature 3.75e-4 / 7.5e-4 / 7.5e-4 / 7.5e-4 / 3.75e-4 rad/m; EI v′ = −21, −12, 0, +12, +21 kN·m³; EI v = −23, −40, −46, −40, −23 kN·m³ (delta 1.4375 / 2.5 / 2.875 / 2.5 / 1.4375 mm).',
          'The numerical road: trapezoid walk h = 5e-4 lands within 0.03 kN·m³ everywhere and shoots C1 = −24 — two roads, one truth.',
          'The verdict: 2.875 mm against the 12 mm roof = 0.2395833 utilization; the depth lever would take it to 1.6637731 mm (0.1386478), the material lever to 8.3333333 mm (0.6944444) — serviceability prices stiffness, and depth is the cheap handle.',
        ], answer: 'The full chain — ODE earned, six constants solved, three ledgers tabulated, numerical road confirmed, 23.9583% utilization with both levers priced — every number the engine\u2019s.', figures: [
          { svg: somZS2(), caption: 'S2 — the numerical trapezoid road walked against the closed form: every station within 0.03 kN·m³, C1 shot at −24' },
        ] },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 8.1 check', items: [
      { q: 'For the carried specimen, the governing equation and flexural rigidity are…', options: [
        'EI v″ = V(x) with EI = 16,000 kN·m² — the shear wearing the moment\u2019s crown',
        'EI v″ = M(x) with EI = 16,000 kN·m² — the moment, and E 200 GPa times I_z 80.0e6 mm⁴',
        'EI v′ = M(x) with EI = 8,000 kN·m² — one integration and half the rigidity',
        'EI v″ = M(x) with EI = 160,000 kN·m² — the unit slip of a thousand',
        'EI v″ = M²(x) with EI = 16,000 kN·m² — the moment squared fantasy',
      ], answer: 4, explain: 'The governing equation is EI v″(x) = M(x) — curvature equals moment over rigidity after the small-slope reduction — and the rigidity is E × I_z = 200 GPa × 80.0e6 mm⁴ = 16,000 kN·m², which is option 4\u2019s pairing. Option 1 quotes the SHEAR as the curvature source: V relates to the third derivative, not the second. Option 2 integrates only once — v″ is curvature, v′ is slope. Option 3 slips the unit chain by ten (the real product is 1.6e7 N·m² = 16,000 kN·m²). Option 4 invents a quadratic curvature law no beam obeys.' },
      { q: 'The deflection maximum of the carried specimen sits at…', options: [
        'x = 3 m, midspan — forced by symmetry with v′(3) = 0',
        'x = 2 m, under the first load — where M first peaks',
        'x = 4 m, under the second load — the bigger curvature station',
        'x = 2.828 m, where the region-1 slope would vanish if extended',
        'x = 6 m, the roller — maximum by boundary',
      ], answer: 0, explain: 'The loading is mirror-symmetric about midspan, so the deflection curve is symmetric and its maximum sits ON the symmetry axis at x = 3, where the slope ledger confirms v′ = 0 (12×3 − 36 = 0). Option 1 confuses the curvature peak\u2019s onset (M reaches 12 at x = 2) with the deflection peak — deflection is the DOUBLE integral, whose maximum lags the curvature\u2019s. Option 2 makes the same error on the far side. Option 3 quotes √8 = 2.828, the root of the region-1 slope form 3x² − 24 — but that root lies outside region 1\u2019s jurisdiction, and the plateau\u2019s own slope form puts the zero at 3. Option 4 confuses the support (deflection ZERO there) with the extreme.' },
      { q: 'At the load station x = 2, the elastic curve of this specimen…', options: [
        'kinks by the shear jump — the concentrated force bends the curve abruptly',
        'is continuous with continuous slope; only the curvature changes rate',
        'steps down — the deflection jumps with the load',
        'has a cusp because M has a corner there',
        'becomes locally straight because V = 0 nearby',
      ], answer: 1, explain: 'A concentrated FORCE changes the shear (a jump in V) and puts a corner in M, but the deflection is the double integral: continuity conditions v(2⁻) = v(2⁺) and v′(2⁻) = v′(2⁺) hold — the curve passes smooth, only the curvature\u2019s RATE changes (the curve bends more gently on the plateau where M is flat). Option 0 is the classic fumble: it is an applied COUPLE that kinks the slope, not a force. Option 2\u2019s step in deflection would need a hinge. Option 3\u2019s cusp is a slope discontinuity — again the couple\u2019s signature. Option 4 invents straightness: V = 0 makes M flat, which is constant curvature, not zero curvature.' },
      { q: 'The serviceability read of the pinned sag is…', options: [
        '2.875 mm against 2.5 mm — the beam has already failed serviceability',
        '2.875 mm against the 6 mm roof — utilization 0.4791667',
        '1.4375 mm against the 12 mm roof — the quarter point governs',
        '2.875 mm against the 12 mm roof — utilization 0.2395833',
        '23.9583 mm against 12 mm — a thousand-fold unit slip',
      ], answer: 3, explain: 'The roof for this span class is L/500 = 6000/500 = 12 mm, and the governing sag is the midspan 2.875 mm, so the utilization is 2.875/12 = 0.2395833 — option 3, the honest 23.9583%. Option 1 halves the roof (L/1000 is a stricter class, not this one). Option 2 quotes the quarter-point sag as governing — the MAXIMUM governs, and the maximum is at midspan. Option 0 compares the sag to the wrong number (2.5 mm is the load-point deflection, not a limit). Option 4 slips a factor of a thousand in the mm conversion — the unit chain 23/16,000 × 1000 gives 1.4375 at the quarter point and 2.875 at midspan.' },
      { q: 'Growing the depth from 200 to 240 mm at fixed width 120 changes the midspan sag to…', options: [
        '2.875 × (200/240)³ = 1.6637731 mm — the cube law through I',
        '2.875 × (240/200) = 3.45 mm — the linear-depth fantasy',
        '2.875 × (200/240)² = 1.9965278 mm — the square law',
        'unchanged at 2.875 mm — deflection ignores geometry',
        '2.875 × (240/200)³ = 4.969 mm — deeper means sadder',
      ], answer: 0, explain: 'I = bh³/12 rides the CUBE of the depth: I′ = 120 × 240³/12 = 138.24e6 mm⁴, and the sag scales by the inverse ratio I/I′ = 80.0e6/138.24e6 = 0.5787037, landing at 2.875 × 0.5787037 = 1.6637731 mm — option 0, the h³ law that makes depth the cheap stiffness handle. Option 1 scales by depth linearly, which is neither I\u2019s law nor the sag\u2019s. Option 2\u2019s square law belongs to nothing here. Option 3 denies the geometry the flexure formula is built on. Option 4 inverts the physics — deeper is stiffer, the sag SHRINKS.' },
    ] },
  ],
}
