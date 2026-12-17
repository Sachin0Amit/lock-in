import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som202 — seat 2.2 'Hooke, Poisson and the Shear Relation' (ENG RUN 22).
 * Every number rides the 100 GREEN pins of scripts/pin_check_sm2.py at the
 * pinned rounding exactly (W1 Hooke on the handoff rod: 200 MPa -> eps
 * 0.001000 on E = 200000 MPa; W2 the modulus census steel 200 / copper 110 /
 * aluminum 70 / timber 10 GPa; W3 the Poisson rod d = 20 mm, eps_axial
 * 0.000800, nu 0.30 -> eps_lat −0.000240, delta_d −0.004800 mm = −4.800 µm;
 * W4 the dilatation e = 0.0008 × (1 − 2·0.3) = 0.000320, the nu = 0.5 limit
 * e = 0; W5 the shear read tau 50 -> gamma 0.000650 rad = 0.0372° on G =
 * 76923.0769 MPa; W6 the relation G = E/(2(1+ν)) = 200000/2.6 = 76923.0769,
 * the check 2(1.3) × 76923.0769 = 200000.0000 exact; plus the pinned
 * variants E1 aluminum eps_lat −0.000198, delta_d −0.002970 mm on d = 15,
 * E2 G_al = 70000/(2 × 1.33) = 26315.7895, gamma 0.0015200 rad at tau 40,
 * E3 gamma 0.0007800 rad at tau 60, E4 e = 0.0009 × 0.42 = 0.0003780,
 * E6 the measured pair nu 0.3000, G 76923.0769, tau 38.4615 for gamma
 * 0.0005, and the copper census G = 110000/(2 × 1.34) = 41044.7761 with
 * gamma 0.0007309 rad at tau 30).
 * Helper family somE (stems somE, c202, f202), palette c202 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register read live from the LC catdir TOC (2.5 Hooke; modulus of
 * elasticity, 2.11 Poisson's ratio, 2.14 shearing strain, 2.15 relation
 * among E, ν and G) + NPTEL IITKGP Analysis of Strain arc + MIT 2.001
 * (SOURCE_LOG eng-sm-ch02-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c202 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f202 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somETxt = (x: number, y: number, s: string, size = 13, color = c202.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somELine = (x1: number, y1: number, x2: number, y2: number, color = c202.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somERect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somECirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somEDot = (x: number, y: number, color = c202.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somEPoly = (pts: [number, number][], color = c202.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somEArrow = (x1: number, y1: number, x2: number, y2: number, color = c202.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somELine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — Hooke's line to the register's proportional limit (0.0011, 220):
 * the elastic region of our tabulated register, slope E = 200 GPa, the
 * witness rod point (0.001, 200) dotted. Axes: eps (×10⁻³) vs sigma (MPa). */
const somEF1 = (): string => {
  const x0 = 70, y0 = 300, x1 = 520, yTop = 60
  const X = (e: number) => x0 + (e / 0.0013) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 240) * (y0 - yTop)
  const parts: string[] = []
  parts.push(somELine(x0, y0, x1, y0, c202.ink, 2))
  parts.push(somELine(x0, y0, x0, yTop - 6, c202.ink, 2))
  const propX = X(0.0011), propY = Y(220)
  parts.push(somELine(x0, y0, propX, propY, c202.green, 3.5))
  parts.push(somELine(propX, propY, x1, Y(240), c202.amber, 2.5, '7 5'))
  parts.push(somEDot(X(0.001), Y(200), c202.orange, 5))
  parts.push(somETxt(X(0.001) + 8, Y(200) - 10, 'witness rod (0.001000, 200)', 11.5, c202.tealInk, 'start'))
  parts.push(somEDot(propX, propY, c202.red, 5))
  parts.push(somETxt(propX - 6, propY - 12, 'proportional limit (0.0011, 220)', 11.5, c202.red, 'end'))
  parts.push(somETxt(x0 + 60, y0 - 92, 'slope = E = 200 GPa', 12.5, c202.green, 'start', '700'))
  parts.push(somETxt((x0 + x1) / 2, y0 + 26, 'strain ε (×10⁻³)', 12.5, c202.ink))
  parts.push(somETxt(x0 - 30, (y0 + yTop) / 2, 'σ (MPa)', 12.5, c202.ink, 'middle'))
  for (const [e, lab] of [[0.0005, '0.5'], [0.001, '1.0']] as [number, string][]) {
    parts.push(somELine(X(e), y0, X(e), y0 + 5, c202.ink, 1.5))
    parts.push(somETxt(X(e), y0 + 20, lab, 10.5, c202.mid))
  }
  for (const s of [100, 200]) {
    parts.push(somELine(x0 - 5, Y(s), x0, Y(s), c202.ink, 1.5))
    parts.push(somETxt(x0 - 12, Y(s) + 4, String(s), 10.5, c202.mid, 'end'))
  }
  parts.push(somERect(340, 66, 168, 24, c202.panel, c202.sep, 1.2, 6))
  parts.push(somETxt(424, 82, 'Hooke: σ = E·ε', 12, c202.tealInk, 'middle', '700'))
  return somESvg(560, 340, 'Hooke line from the origin to the proportional limit with the witness rod point and slope annotation', parts)
}

/* F2 — the modulus census bars: steel 200, copper 110, aluminum 70, timber
 * 10 GPa (our register), the 20× span annotated. */
const somEF2 = (): string => {
  const parts: string[] = []
  const data: [string, number, string][] = [['steel', 200, c202.green], ['copper', 110, c202.amber], ['aluminum', 70, c202.orange], ['timber (∥ grain)', 10, c202.red]]
  const x0 = 110, y0 = 270, scale = 190 / 200
  data.forEach((d, i) => {
    const bx = x0 + i * 110
    const bh = d[1] * scale
    parts.push(somERect(bx, y0 - bh, 72, bh, d[2], '', 0, 5))
    parts.push(somETxt(bx + 36, y0 - bh - 8, `${d[1]}`, 12.5, c202.ink, 'middle', '700'))
    parts.push(somETxt(bx + 36, y0 + 20, d[0], 11, c202.tealInk))
  })
  parts.push(somELine(x0 - 20, y0, x0 + 440, y0, c202.ink, 2))
  parts.push(somETxt(x0 - 22, y0 + 4, '', 10, c202.mid, 'end'))
  parts.push(somETxt(x0 - 60, y0 + 4, 'GPa', 11.5, c202.mid, 'end'))
  parts.push(somETxt(x0 + 210, 40, 'the modulus census — a 20× span of stiffness', 13, c202.ink, 'middle', '700'))
  parts.push(somEArrow(x0 + 36, 210, x0 + 146, 210, c202.mid, 1.6))
  parts.push(somETxt(x0 + 92, 196, '20×', 12, c202.red, 'middle', '700'))
  return somESvg(560, 310, 'Bar census of elastic moduli: steel 200, copper 110, aluminum 70, timber 10 GPa', parts)
}

/* F3 — the Poisson rod: axial stretch + lateral contraction (−4.800 µm,
 * drawn exaggerated ×200 with the factor STATED). */
const somEF3 = (): string => {
  const parts: string[] = []
  const cx = 190, rodTop = 70, rodBot = 230, rodH = 46
  parts.push(somERect(cx - 120, rodTop, 240, rodH, c202.panel, c202.ink, 2, 4))
  parts.push(somEArrow(cx - 150, rodTop + rodH / 2, cx - 118, rodTop + rodH / 2, c202.green, 3))
  parts.push(somEArrow(cx + 150, rodTop + rodH / 2, cx + 118, rodTop + rodH / 2, c202.green, 3))
  parts.push(somETxt(cx - 162, rodTop + rodH / 2 + 4, 'P', 14, c202.green, 'end', '700'))
  parts.push(somETxt(cx + 162, rodTop + rodH / 2 + 4, 'P', 14, c202.green, 'start', '700'))
  for (const x of [cx - 60, cx, cx + 60]) parts.push(somELine(x, rodTop, x, rodTop + rodH, c202.sep, 1.4, '4 4'))
  parts.push(somEArrow(cx - 60, rodTop - 14, cx + 60, rodTop - 14, c202.teal, 2))
  parts.push(somETxt(cx, rodTop - 20, 'L₀ stretches: ε_ax = 0.000800', 11.5, c202.tealInk))
  parts.push(somEArrow(cx + 122, rodTop, cx + 122, rodTop + rodH, c202.red, 2))
  parts.push(somETxt(cx + 132, rodTop + rodH / 2 + 4, 'd contracts', 11.5, c202.red, 'start'))
  parts.push(somERect(cx - 120, 262, 240, 30, c202.white, c202.sep, 1.4, 6))
  parts.push(somETxt(cx, 281, 'ε_lat = −0.30 × 0.000800 = −0.000240', 12, c202.ink, 'middle', '700'))
  parts.push(somERect(360, 90, 160, 108, c202.panel, c202.sep, 1.2, 6))
  parts.push(somETxt(440, 112, 'the pinned read', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(440, 134, 'd = 20 mm', 12, c202.ink))
  parts.push(somETxt(440, 154, 'δd = −0.004800 mm', 12, c202.ink))
  parts.push(somETxt(440, 174, '= −4.800 µm', 12.5, c202.red, 'middle', '700'))
  parts.push(somETxt(440, 200, 'lateral arrow drawn ×200', 10.5, c202.mid))
  return somESvg(560, 320, 'Poisson rod: axial stretch with lateral contraction, delta d = -0.004800 mm exaggerated 200x', parts)
}

/* F4 — the shear square -> parallelogram: gamma = 0.000650 rad exaggerated
 * ×20000 = 13.0°, the factor stated; tau arrows on all four faces. */
const somEF4 = (): string => {
  const parts: string[] = []
  const x0 = 90, y0 = 90, s = 130
  const tilt = 0.2269 // 13.0° exaggerated (0.000650 × 20000)
  parts.push(somERect(x0, y0, s, s, c202.white, c202.sep, 2))
  parts.push(somETxt(x0 + s / 2, y0 + s / 2 + 5, 'undistorted', 11, c202.mid))
  const x1 = 300, y1 = 90, s2 = 130
  const dx = Math.tan(tilt) * s2
  parts.push(somEPoly([[x1, y1 + s2], [x1 + dx, y1], [x1 + s2, y1 - 0], [x1 + s2 + dx, y1 + s2]], c202.green, 3))
  parts.push(somELine(x1, y1 + s2, x1 + s2 + dx, y1 + s2, c202.green, 3))
  parts.push(somELine(x1, y1 + s2, x1 + s2 + dx, y1 + s2, c202.green, 3))
  parts.push(somEPoly([[x1, y1 + s2], [x1 + dx, y1], [x1 + s2 + dx, y1 + s2]], c202.green, 3, 'none'))
  parts.push(somETxt(x1 + dx + 18, y1 + s2 / 2, 'γ = 0.000650 rad', 12, c202.ink, 'start', '700'))
  parts.push(somETxt(x1 + dx + 18, y1 + s2 / 2 + 20, '= 0.0372° true', 11, c202.mid, 'start'))
  parts.push(somETxt(x1 + dx + 18, y1 + s2 / 2 + 40, 'drawn ×20000', 10.5, c202.red, 'start'))
  parts.push(somEArrow(x1 + 20, y1 - 16, x1 + s2 - 20, y1 - 16, c202.amber, 2.5))
  parts.push(somEArrow(x1 + s2 - 20, y1 + s2 + 16, x1 + 20, y1 + s2 + 16, c202.amber, 2.5))
  parts.push(somEArrow(x1 - 16, y1 + 20, x1 - 16, y1 + s2 - 20, c202.amber, 2.5))
  parts.push(somEArrow(x1 + s2 + dx + 16, y1 + s2 - 20, x1 + s2 + dx + 16, y1 + 20, c202.amber, 2.5))
  parts.push(somETxt(x1 + s2 / 2, y1 - 26, 'τ', 14, c202.amber, 'middle', '700'))
  parts.push(somETxt(x1 - 28, y1 + s2 / 2, 'τ', 14, c202.amber, 'middle', '700'))
  parts.push(somERect(60, 252, 460, 30, c202.panel, c202.sep, 1.2, 6))
  parts.push(somETxt(290, 271, 'γ = τ/G = 50/76923.0769 = 0.000650 rad = 0.0372°', 12, c202.ink, 'middle', '700'))
  return somESvg(560, 300, 'Shear square distorted to parallelogram, gamma 0.000650 rad exaggerated 20000x with tau arrows', parts)
}

/* F5 — the E-ν-G relation: three boxes + the relation + the exact check. */
const somEF5 = (): string => {
  const parts: string[] = []
  const boxes: [number, number, string, string, string][] = [
    [80, 70, 'E = 200 GPa', 'stiffness (elastic line)', c202.green],
    [80, 160, 'ν = 0.30', 'lateral exchange rate', c202.amber],
    [80, 250, 'G = 76923.0769 MPa', 'shear stiffness', c202.orange],
  ]
  boxes.forEach((b) => {
    parts.push(somERect(b[0], b[1], 240, 54, c202.white, b[4], 2.2, 8))
    parts.push(somETxt(b[0] + 120, b[1] + 24, b[2], 13.5, c202.ink, 'middle', '700'))
    parts.push(somETxt(b[0] + 120, b[1] + 42, b[3], 11, c202.mid))
  })
  parts.push(somERect(370, 96, 160, 62, c202.panel, c202.sep, 1.6, 8))
  parts.push(somETxt(450, 122, 'the relation', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(450, 146, 'G = E / (2(1+ν))', 13, c202.ink, 'middle', '700'))
  parts.push(somERect(370, 190, 160, 62, c202.white, c202.teal, 2, 8))
  parts.push(somETxt(450, 214, 'the check', 11.5, c202.teal, 'middle', '700'))
  parts.push(somETxt(450, 238, '2(1.3) × G = 200000', 12, c202.ink, 'middle', '700'))
  parts.push(somEArrow(322, 96, 368, 116, c202.mid, 2))
  parts.push(somEArrow(322, 186, 368, 172, c202.mid, 2))
  parts.push(somEArrow(322, 276, 368, 236, c202.mid, 2))
  parts.push(somETxt(450, 282, 'two constants fix the third', 11, c202.mid))
  return somESvg(560, 320, 'The E, nu, G relation: three constants, one relation, the exact check 2 times 1.3 times G equals 200000 MPa', parts)
}

/* F6 — the dilatation census: e = ε(1−2ν) as a straight line from ε at ν=0
 * to 0 at ν=0.5; the steel point (0.30, 0.00032) dotted. */
const somEF6 = (): string => {
  const parts: string[] = []
  const x0 = 80, y0 = 250, x1 = 500, yTop = 50
  const X = (nu: number) => x0 + (nu / 0.5) * (x1 - x0)
  const Y = (e: number) => y0 - (e / 0.0008) * (y0 - yTop)
  parts.push(somELine(x0, y0, x1, y0, c202.ink, 2))
  parts.push(somELine(x0, y0, x0, yTop - 6, c202.ink, 2))
  parts.push(somELine(X(0), Y(0.0008), X(0.5), Y(0), c202.green, 3.5))
  parts.push(somEDot(X(0.3), Y(0.00032), c202.orange, 6))
  parts.push(somETxt(X(0.3) + 10, Y(0.00032) - 10, 'steel ν = 0.30: e = 0.000320', 11.5, c202.tealInk, 'start'))
  parts.push(somELine(X(0.5), y0, X(0.5), Y(0), c202.sep, 1.6, '5 5'))
  parts.push(somEDot(X(0.5), Y(0), c202.red, 5))
  parts.push(somETxt(X(0.5) - 8, Y(0) - 12, 'ν = 0.5: e = 0 — incompressible', 11.5, c202.red, 'end'))
  parts.push(somETxt(X(0), Y(0.0008) - 10, 'cork pole: ν ≈ 0, full volume gain', 11.5, c202.mid, 'start'))
  for (const nu of [0.1, 0.2, 0.3, 0.4]) {
    parts.push(somELine(X(nu), y0, X(nu), y0 + 5, c202.ink, 1.5))
    parts.push(somETxt(X(nu), y0 + 20, nu.toFixed(1), 10.5, c202.mid))
  }
  parts.push(somETxt((x0 + x1) / 2, y0 + 40, "Poisson's ratio ν", 12.5, c202.ink))
  parts.push(somETxt(x0 - 24, (y0 + yTop) / 2, 'e = ε(1−2ν)', 12, c202.ink))
  parts.push(somETxt(x0 + 150, 30, 'dilatation dies exactly at ν = 0.5 (ε_ax = 0.000800)', 12.5, c202.ink, 'middle', '700'))
  return somESvg(560, 300, 'Dilatation e equals epsilon times one minus two nu, falling from 0.0008 at nu 0 to zero at nu 0.5', parts)
}

/* S1 — the aluminum rod Poisson readout (the E1 variant): d = 15 mm,
 * ε_lat = −0.000198, δd = −0.002970 mm, drawn ×200 with the factor stated. */
const somES1 = (): string => {
  const parts: string[] = []
  const cx = 170, rodTop = 64, rodH = 40
  parts.push(somERect(cx - 100, rodTop, 200, rodH, c202.panel, c202.ink, 2, 4))
  parts.push(somEArrow(cx - 126, rodTop + rodH / 2, cx - 98, rodTop + rodH / 2, c202.orange, 3))
  parts.push(somEArrow(cx + 126, rodTop + rodH / 2, cx + 98, rodTop + rodH / 2, c202.orange, 3))
  parts.push(somEArrow(cx - 50, rodTop - 12, cx + 50, rodTop - 12, c202.teal, 2))
  parts.push(somETxt(cx, rodTop - 18, 'ε_ax = 0.000600', 11.5, c202.tealInk))
  parts.push(somEArrow(cx + 102, rodTop, cx + 102, rodTop + rodH, c202.red, 2))
  parts.push(somETxt(cx + 112, rodTop + rodH / 2 + 4, 'd = 15 mm', 11.5, c202.red, 'start'))
  parts.push(somERect(cx - 100, 240, 200, 58, c202.white, c202.sep, 1.4, 6))
  parts.push(somETxt(cx, 258, 'ε_lat = −0.33 × 0.000600', 11.5, c202.ink))
  parts.push(somETxt(cx, 276, '= −0.000198', 12, c202.ink, 'middle', '700'))
  parts.push(somETxt(cx, 292, 'δd = −0.002970 mm = −2.970 µm', 11.5, c202.red, 'middle', '700'))
  parts.push(somERect(330, 110, 190, 96, c202.panel, c202.sep, 1.2, 6))
  parts.push(somETxt(425, 132, 'the pinned read', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(425, 156, 'ν_al = 0.33', 12.5, c202.ink))
  parts.push(somETxt(425, 178, 'δd = −2.970 µm', 12.5, c202.ink, 'middle', '700'))
  parts.push(somETxt(425, 198, 'lateral arrow drawn ×200', 10.5, c202.mid))
  return somESvg(560, 320, 'Solution figure: aluminum rod lateral contraction, epsilon lat -0.000198, delta d -0.002970 mm', parts)
}

/* S2 — the aluminum G derivation + γ readout (the E2 variant):
 * G = 26315.7895 MPa, γ = 0.0015200 rad at τ = 40 MPa. */
const somES2 = (): string => {
  const parts: string[] = []
  parts.push(somERect(50, 50, 200, 64, c202.white, c202.orange, 2.2, 8))
  parts.push(somETxt(150, 74, 'derive G', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(150, 98, '70000/(2 × 1.33)', 12.5, c202.ink))
  parts.push(somERect(310, 50, 200, 64, c202.white, c202.orange, 2.2, 8))
  parts.push(somETxt(410, 74, 'G_al', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(410, 98, '26315.7895 MPa', 12.5, c202.ink, 'middle', '700'))
  parts.push(somEArrow(252, 82, 308, 82, c202.mid, 2))
  parts.push(somERect(310, 150, 200, 64, c202.white, c202.teal, 2.2, 8))
  parts.push(somETxt(410, 174, 'γ = τ/G at τ = 40', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(410, 198, 'γ = 0.0015200 rad', 12.5, c202.ink, 'middle', '700'))
  parts.push(somEArrow(410, 116, 410, 148, c202.mid, 2))
  parts.push(somERect(50, 150, 200, 64, c202.panel, c202.sep, 1.4, 8))
  parts.push(somETxt(150, 174, 'the identity check', 11.5, c202.tealInk, 'middle', '700'))
  parts.push(somETxt(150, 198, '2(1.33) × G = 70000.0000', 11.5, c202.ink, 'middle'))
  parts.push(somEArrow(150, 116, 150, 148, c202.mid, 2))
  parts.push(somETxt(280, 250, 'aluminum distorts 2.9231× more than steel at equal τ', 12, c202.red, 'middle', '700'))
  return somESvg(560, 280, 'Solution figure: aluminum G derivation chain with the exact identity check and gamma readout', parts)
}

export const lessonSom202: Lesson = {
  id: 'som-hooke-poisson-shear-relation',
  number: '2.2',
  title: 'Hooke, Poisson and the Shear Relation',
  concepts: ['Hooke\u2019s law', 'modulus of elasticity', 'Poisson\u2019s ratio', 'lateral strain', 'dilatation', 'shearing strain', 'shear modulus', 'the E-ν-G relation'],
  objectives: [
    'Read the elastic region of a stress-strain diagram as a two-parameter law and compute either partner from the other.',
    'Price lateral contraction from Poisson\u2019s ratio and connect it to the volume change of the loaded member.',
    'Compute shear strain from shear stress through the shear modulus G.',
    'Derive and apply the relation G = E/(2(1 + ν)) and check a material\u2019s three constants for consistency.',
    'Explain why ν = 0.5 means incompressibility and what that does to seals, plugs and rubber mounts.',
  ],
  prerequisites: ['som-stress-strain-diagram'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    /* ---- opening: the three laws and one identity ---- */
    { kind: 'para', text: 'Lesson 2.1 drew the tensile curve; this lesson reads its straightest stretch as law. The elastic region — everything before the proportional limit — obeys $\\sigma = E\\,\\varepsilon$: stress is proportional to strain, and the proportionality constant is the modulus of elasticity $E$, the slope of that line. On the witness rod the law prices both partners at once: $\\sigma = 200\\,\\text{MPa}$ on $E = 200{,}000\\,\\text{MPa}$ gives $\\varepsilon = 0.001000$, the same handoff number chapter 1 closed on. The rod stretched two millimeters over its two-meter length; the modulus is what turned a force ratio into a deformation.' },
    { kind: 'para', text: 'Hooke\u2019s law is a material law, not a member law. The same steel yields the same $E$ whether it is machined into a rod, a shaft or a bracket — geometry changes stress, never stiffness. That is why the census of moduli below is worth memorizing: it tells you, before any computation, roughly how much a material will strain under a given stress. Steel strains about half of what aluminum does at equal stress, and twenty times less than timber along the grain.' },
    { kind: 'callout', tone: 'definition', title: 'Hooke\u2019s law and the modulus of elasticity', text: 'In the elastic region of a homogeneous material, $\\sigma = E\\,\\varepsilon$. The modulus $E$ is the slope of the stress-strain line — stiffness itself. Units: MPa or GPa (1 GPa = 1000 MPa = 1 kN/mm²). The law holds only up to the proportional limit; past it, strain runs ahead of stress and the line bends.' },
    { kind: 'para', text: 'A stretch is never free. Pull a rod axially and its cross-section CONTRACTS: the axial strain is paid for by a lateral strain, and Poisson\u2019s ratio $\\nu$ is the exchange rate, $\\varepsilon_{\\text{lat}} = -\\nu\\,\\varepsilon_{\\text{ax}}$. The minus sign is physics — the sides always move inward under axial tension. Our pinned witness: a rod of diameter $d = 20\\,\\text{mm}$ strained axially $\\varepsilon_{\\text{ax}} = 0.000800$ with $\\nu = 0.30$ contracts laterally by $-0.30 \\times 0.000800 = -0.000240$, so the diameter shrinks by $20 \\times (-0.000240) = -0.004800\\,\\text{mm}$ — four point eight micrometers, about a tenth of a human hair. Sensitive instruments measure it; your eye does not.' },
    { kind: 'heading', text: 'The modulus census: stiffness is a material property' },
    { kind: 'para', text: 'The modulus spans a factor of twenty across the structural materials you will actually specify. The census below uses our own register values, rounded to the GPa a design table would quote. Two readings matter. First, stiffness and strength are different axes: heat-treated steels triple the yield strength while $E$ barely moves — heat treatment cannot stiffen steel, only alloying atoms in the lattice sets that slope. Second, at the same stress the strains differ by the same factors, which is why an aluminum frame deflects more than a steel one of identical geometry.' },
    { kind: 'para', text: 'Keep the three constants straight by what each one translates. E converts stress to stretch (the axial story of rods, ties and columns); G converts shear stress to angular distortion (the torsion and joint story); ν couples the two shapes — it is not a stiffness at all but an exchange rate, and treating it as one is a category error the exercises will punish. All three describe the SAME elastic zone; the 2.1 diagram already contained them, this lesson just names the slopes.' },
    { kind: 'list', items: [
      'Stretch design: E prices axial deflection — the δ = εL arithmetic of every tie, column and spring seat.',
      'Distortion design: G prices shear twist — the γ = τ/G arithmetic of shafts, pins and shear-limited joints.',
      'Fit and seal design: ν prices the lateral motion — the δd arithmetic of press-fits, O-rings and shrink seats.',
      'Volume audit: e = ε(1−2ν) prices the space claim — thick members, fluid-filled volumes and the incompressibility bound.',
      'Consistency audit: G = E/(2(1+ν)) cross-checks any data sheet in one line of arithmetic.',
      'Instrumentation: the same three constants in reverse read strain gauges back into stress — the lab\u2019s daily trade.',
    ] },
    { kind: 'figure', caption: 'The modulus census on our register — steel 200, copper 110, aluminum 70, timber 10 GPa: a twenty-fold span of stiffness across the materials a first design reaches for.', svg: somEF2() },
    { kind: 'para', text: 'Read the bars against the witness rod. At $\\sigma = 200\\,\\text{MPa}$, steel strains 0.001000; aluminum would strain $200/70{,}000 = 0.002857$, nearly three times as much, and timber $200/10{,}000 = 0.020000$ — two percent, twenty times the steel read. Deflection-limited design therefore shops for $E$ first: stiffness is bought at the materials counter, not at the drawing board.' },
    { kind: 'terms', items: [
      { term: 'Modulus of elasticity (E)', def: 'The slope of the elastic stress-strain line, $\\sigma = E\\varepsilon$; stiffness of the material itself, in GPa. Steel 200, copper 110, aluminum 70, timber 10 on our register.' },
      { term: 'Stiffness', def: 'Resistance to elastic deformation. A material property (E), while the stiffness of a MEMBER also carries its geometry (A, L, I).' },
      { term: 'Poisson\u2019s ratio (ν)', def: 'The negative ratio of lateral strain to axial strain in elastic loading, $\\nu = -\\varepsilon_{\\text{lat}}/\\varepsilon_{\\text{ax}}$; 0.30 for steel on our register.' },
      { term: 'Lateral strain', def: 'The contraction perpendicular to the load axis, $\\varepsilon_{\\text{lat}} = -\\nu\\,\\varepsilon_{\\text{ax}}$; the −0.000240 side-shrink on the witness rod.' },
      { term: 'Dilatation (e)', def: 'The fractional volume change, $e = \\varepsilon_x + \\varepsilon_y + \\varepsilon_z$; under uniaxial load $e = \\varepsilon(1 - 2\\nu)$ — the 0.000320 read on the rod.' },
      { term: 'Shearing strain (γ)', def: 'The angular distortion of a square element under shear, measured in radians: $\\gamma = \\tau/G$. The 0.000650 rad read at $\\tau = 50\\,\\text{MPa}$ on steel.' },
      { term: 'Shear modulus (G)', def: 'The slope of the shear-stress/shear-strain line. Not independent: $G = E/(2(1+\\nu))$ — steel 76923.0769 MPa on our register.' },
      { term: 'Incompressibility', def: 'The $\\nu = 0.5$ limit where dilatation vanishes and volume is conserved; rubber sits effectively there, cork near $\\nu = 0$ at the opposite pole.' },
      { term: 'Microstrain (µε)', def: 'Strain quoted in parts per million: 0.001000 = 1000 µε. The working unit of strain-gauge instrumentation.' },
      { term: 'Complementary shear', def: 'The moment balance on an element that forces $\\tau_{xy} = \\tau_{yx}$ — the 1.3 census this lesson\u2019s shear-strain square inherits.' },
    ] },
    { kind: 'heading', text: "Hooke's law worked: the witness rod and its census" },
    { kind: 'derivation', title: 'Reading strain from stress (and back)', statement: 'Both partners of the elastic law are computable from the other — the derivation is the unit bridge itself, carried carefully.', steps: [
      { label: 'State the law', formula: '\\sigma = E\\,\\varepsilon', explanation: 'Valid to the proportional limit; on our register that is 220 MPa, so every witness in this lesson sits inside the legal zone.' },
      { label: 'Bridge the units', formula: '200\\,\\text{GPa} = 200{,}000\\,\\text{MPa}', explanation: 'MPa is N/mm², the natural unit of the pin bank; mixing GPa with mm-sized areas is the classic slip, so the bridge is written once and used everywhere.' },
      { label: 'The forward read', formula: '\\varepsilon = \\sigma/E = 200/200{,}000 = 0.001000', explanation: 'The witness rod: a 200 MPa stress strains it one thousandth — the 1000 µε of strain-gauge speech.' },
      { label: 'The deformation read', formula: '\\delta = \\varepsilon L = 0.001000 \\times 2000\\,\\text{mm} = 2.000\\,\\text{mm}', explanation: 'The 2 m rod grows two millimeters. Chapter 3 will generalize this to $\\delta = PL/AE$; the grammar is already here.' },
      { label: 'The inverse read', formula: 'E = \\sigma/\\varepsilon', explanation: 'Given any measured pair inside the elastic zone, the slope follows — this is how a laboratory MEASURES E, the 2.3 extensometer at work.' },
    ], result: 'Inside the elastic zone σ, ε, E and δ are one equation wearing four costumes; the witness rod reads 0.001000 strain, 2.000 mm growth, 200 GPa stiffness.' },
    { kind: 'figure', caption: "Hooke's line on our register: the elastic region from the origin to the proportional limit (0.0011, 220), slope E = 200 GPa, with the witness rod's point (0.001000, 200) dotted on the line.", svg: somEF1() },
    { kind: 'para', text: 'The figure carries the register\u2019s elastic leg — the same line 2.1 drew, now read as a machine. Every elastic problem in this book walks it twice: once down (stress to strain, the deflection question) and once up (measured strain back to stress, the instrumentation question). The witness rod point sits ON the line, not near it — $200 = 200{,}000 \\times 0.001000$ exactly, which is what being elastic means.' },
    { kind: 'callout', tone: 'warn', title: 'The GPa-to-MPa slip', text: 'The single most common modulus error is unit mixing: an area in mm² with a modulus in GPa overestimates strain a thousand-fold. Bridge once — 1 GPa = 1000 MPa = 1 kN/mm² — and quote every computed strain as dimensionless or in µε, never in mixed units.' },
    { kind: 'heading', text: "Poisson's ratio: the lateral tax" },
    { kind: 'para', text: 'Lateral contraction is not a side effect we can ignore; it is half of the volume story and the whole of the friction story. A rod squeezed into a hole grips that hole BECAUSE its diameter shrinks under tension — the 1.2 bearing problems and every press-fit in machine design ride on ν. The pinned rod ($d = 20\\,\\text{mm}$, $\\varepsilon_{\\text{ax}} = 0.000800$, $\\nu = 0.30$) contracts to $\\delta d = -0.004800\\,\\text{mm}$: under a 200 MPa elastic load a 20 mm steel rod slims by under five micrometers. Fretting corrosion, press-fit retention and interference-fit torque all price this number.' },
    { kind: 'figure', caption: 'The Poisson rod: axial stretch ε_ax = 0.000800 with the lateral contraction δd = −0.004800 mm (−4.800 µm) drawn at ×200 exaggeration, the factor stated on the figure.', svg: somEF3() },
    { kind: 'derivation', title: 'The volume read: dilatation from Poisson', statement: 'Under uniaxial load the three strains are ε (axial) and −νε (both lateral axes); the fractional volume change adds all three.', steps: [
      { label: 'Write the three strains', formula: '\\varepsilon_x = \\varepsilon,\\quad \\varepsilon_y = \\varepsilon_z = -\\nu\\varepsilon', explanation: 'The load axis stretches by ε; both cross axes contract by νε — the Poisson tax paid twice.' },
      { label: 'Sum for the volume', formula: 'e = \\varepsilon_x + \\varepsilon_y + \\varepsilon_z = \\varepsilon - 2\\nu\\varepsilon = \\varepsilon(1 - 2\\nu)', explanation: 'Small-strain algebra: the fractional volume change is the sum of the three normal strains.' },
      { label: 'The steel read', formula: 'e = 0.000800 \\times (1 - 0.60) = 0.000320', explanation: 'At ν = 0.30 only 40% of the axial stretch survives as net volume gain; 60% is eaten by lateral shrinkage.' },
      { label: 'The incompressible limit', formula: '\\nu = 0.5 \\;\\Rightarrow\\; e = 0', explanation: 'At ν = 0.5 the two lateral contractions exactly cancel the axial stretch — volume is conserved no matter how the shape changes.' },
    ], result: 'e = ε(1−2ν): steel gains 0.000320 fractional volume at the pinned load; rubber (ν ≈ 0.5) gains exactly none — incompressible.' },
    { kind: 'figure', caption: 'The dilatation census: e = ε(1−2ν) as a straight line in ν, from the full volume gain at ν = 0 (cork) to e = 0 at ν = 0.5 (rubber, incompressible); the steel point (0.30, 0.000320) dotted.', svg: somEF6() },
    { kind: 'para', text: 'The cork/rubber census makes the algebra tactile. Cork, ν ≈ 0, keeps its volume gain — push it into a bottle neck and it wedges tighter (no lateral bulge to feed back). Rubber, ν ≈ 0.5, cannot change volume — squeeze it anywhere and it bulges somewhere else, which is why a rubber stopper POPS back out and why rubber mounts transmit load by shape change alone. Steel at 0.30 sits between: enough lateral grip for press-fits, enough compressibility for the volume read to matter in thick vessels.' },
    { kind: 'callout', tone: 'insight', title: 'Why ν = 0.5 does not mean "half"', text: 'The 0.5 is an upper BOUND, not a midpoint: it is the value where the volume algebra (1 − 2ν) hits zero. Nothing can exceed it — a material with ν > 0.5 would LOSE volume under tension, violating energy sanity. Rubber lives at the bound; no metal passes 0.34 on our census.' },
    { kind: 'heading', text: 'Shear strain and the shear modulus' },
    { kind: 'para', text: 'Normal stress stretches; shear stress DISTORTS. Take a square element and load its faces with pure shear τ: the square leans into a parallelogram, and the angle change — in radians — is the shearing strain γ. The elastic law reads $\\gamma = \\tau/G$ with the shear modulus G as slope. Our pinned witness: $\\tau = 50\\,\\text{MPa}$ on steel, $G = 76923.0769\\,\\text{MPa}$, gives $\\gamma = 50/76923.0769 = 0.000650\\,\\text{rad}$ — a third of a degree at TRUE scale, which is why the figure below must exaggerate by ×20000 to be visible at all.' },
    { kind: 'figure', caption: 'The shear square to parallelogram: τ = 50 MPa on steel distorts the element by γ = 0.000650 rad (0.0372° true), drawn at ×20000 with the exaggeration factor stated; the τ arrows ride all four faces.', svg: somEF4() },
    { kind: 'para', text: 'Radians are the honest unit here — degrees hide the smallness. In torque problems (chapter 4) the same γ becomes the twist per unit length; in joints it prices the slip that precedes bearing contact. The element\u2019s four τ arrows are the complementary pair from 1.3: the moment balance forces $\\tau_{xy} = \\tau_{yx}$, and the parallelogram geometry is that balance made visible.' },
    { kind: 'derivation', title: 'The E-ν-G relation earned at the 45° plane', statement: 'E, ν and G are not three free constants. The 45°-plane decomposition of lesson 1.3 — the same census that gave τ_θ = (σ0/2)sin2θ — ties them into one identity.', steps: [
      { label: 'Load the 45° plane', formula: '\\sigma_{45} = \\sigma_0\\cos^2 45\\!^\\circ = \\sigma_0/2,\\quad \\tau_{45} = \\sigma_0/2', explanation: 'A uniaxial specimen cut at 45° carries equal normal and shear components — the shear summit of the 1.3 census.' },
      { label: 'Read the 45° strain', formula: '\\varepsilon_{45} = \\frac{\\sigma_{45} - \\nu\\,\\sigma_{45}^{\\prime}}{E}', explanation: 'The strain transformation bookkeeping on the plane pair: the perpendicular plane\u2019s σ′ (the 1.3 invariant σ + σ′ = σ0, so here σ′ = σ0/2) feeds the two-dimensional Hooke read; the general biaxial law arrives in ch.7, but the identity does not wait for it.' },
      { label: 'Equate the shear pair', formula: '\\gamma_{45} = \\frac{\\tau_{45}}{G} = \\frac{\\sigma_0}{2G}\\quad\\text{against}\\quad 2\\varepsilon_{45} = \\frac{\\sigma_0(1+\\nu)}{E}', explanation: 'The 45° wedge geometry forces γ at 45° to equal twice the plane\u2019s normal-strain tilt — the kinematic closure of the wedge.' },
      { label: 'Close the identity', formula: 'G = \\frac{E}{2(1+\\nu)}', explanation: 'Solve the closed pair: the shear modulus is manufactured from E and ν. No third independent constant exists.' },
      { label: 'Verify on the register', formula: 'G = 200000/(2 \\times 1.3) = 76923.0769\\,\\text{MPa}', explanation: 'And the check runs backwards exactly: 2(1 + 0.3) × 76923.0769 = 200000.0000 — the identity is exact, not a rounded coincidence.' },
    ], result: 'G = E/(2(1+ν)): steel 200 GPa with ν = 0.30 forces G = 76923.0769 MPa, and the backward check returns 200000.0000 exactly.' },
    { kind: 'figure', caption: 'The E-ν-G relation as a machine: two constants in, the third out — with the exact register check 2(1.3) × 76923.0769 = 200000.0000 MPa closing the loop.', svg: somEF5() },
    { kind: 'callout', tone: 'theorem', title: 'Only two independent elastic constants', text: 'For an isotropic material exactly two of E, ν, G are independent; the third follows from G = E/(2(1+ν)). Any reported triple that violates the identity is wrong by construction — the fastest consistency check a data sheet offers.' },
    { kind: 'heading', text: 'The three constants, priced and cross-checked' },
    { kind: 'table', caption: 'The elastic-constants census on our register (G computed from the identity; the check column runs 2(1+ν)G back to E).', head: ['material', 'E (GPa)', 'ν', 'G (MPa)', 'check 2(1+ν)G', 'γ at τ = 40 MPa'], rows: [
      ['steel', '200', '0.30', '76923.0769', '200000.0000', '0.0005200 rad'],
      ['copper', '110', '0.34', '41044.7761', '110000.0000', '0.0009745 rad'],
      ['aluminum', '70', '0.33', '26315.7895', '70000.0000', '0.0015200 rad'],
      ['timber (∥ grain)', '10', '0.30 (≈)', '3846.1538', '10000.0000', '0.0104000 rad'],
    ] },
    { kind: 'para', text: 'Three reads from the census. Copper at ν = 0.34 computes $G = 110000/(2 \\times 1.34) = 41044.7761\\,\\text{MPa}$ — its γ at 40 MPa is $0.0009745\\,\\text{rad}$, nearly double steel\u2019s $0.0005200$. Aluminum at ν = 0.33 gives the pinned $26315.7895\\,\\text{MPa}$ and the largest metal strain here, $0.0015200\\,\\text{rad}$: the softest AND the most twist-yielding of the three metals. Timber\u2019s along-grain G is a bookkeeping placeholder at ν ≈ 0.30 — wood is anisotropic and the honest value depends on grain direction, a caveat ch.9\u2019s columns will meet again.' },
    { kind: 'formula', name: "Hooke's law", latex: '\\sigma = E\\,\\varepsilon', note: 'The elastic line; E in MPa, ε dimensionless. Bridge 1 GPa = 1000 MPa once.' },
    { kind: 'formula', name: "Poisson's ratio", latex: '\\nu = -\\frac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{ax}}},\\quad \\delta d = d\\,\\varepsilon_{\\text{lat}}', note: 'The lateral tax; steel ν = 0.30, the rod δd = −0.004800 mm.' },
    { kind: 'formula', name: 'Dilatation', latex: 'e = \\varepsilon(1 - 2\\nu)', note: 'Uniaxial volume read; e = 0.000320 on the rod; e = 0 at ν = 0.5.' },
    { kind: 'formula', name: 'The E-ν-G relation', latex: 'G = \\frac{E}{2(1+\\nu)}', note: 'Two constants fix the third; steel 76923.0769 MPa, check exact.' },
    { kind: 'example', title: 'The aluminum tie-rod (the E1 variant)', steps: [
      'Split: axial strain in, lateral read out — the ν bridge on aluminum.',
      'Take the inputs: ε_ax = 0.000600, ν = 0.33, d = 15 mm.',
      'Compute the lateral strain: ε_lat = −0.33 × 0.000600 = −0.000198.',
      'Now, the diameter: δd = 15 × (−0.000198) = −0.002970 mm = −2.970 µm.',
      'Check the volume: e = 0.000600 × (1 − 0.66) = 0.000204 — aluminum keeps only a third of the stretch as volume.',
      'Hence, the 15 mm tie slims by 2.970 µm at this load — the press-fit and seal arithmetic starts exactly here.'],
      answer: 'ε_lat = −0.000198; δd = −0.002970 mm = −2.970 µm; e = 0.000204.' },
    { kind: 'example', title: 'The aluminum shear modulus derived, then used', steps: [
      'Split: derive G from the identity, then price γ at the given τ.',
      'Take the constants: E = 70 GPa = 70000 MPa, ν = 0.33.',
      'Compute G = 70000/(2 × 1.33) = 26315.7895 MPa.',
      'Now, the strain at τ = 40 MPa: γ = 40/26315.7895 = 0.0015200 rad = 0.0871°.',
      'Check the identity backwards: 2(1.33) × 26315.7895 = 70000.0000 — exact.',
      'Compare steel: same 40 MPa gives γ = 0.0005200 — aluminum distorts 2.92× more (the G ratio 76923.0769/26315.7895 = 2.9231).',
      'Hence, aluminum shear members need the stiffness audit, not just the strength one.'],
      answer: 'G = 26315.7895 MPa; γ = 0.0015200 rad at τ = 40 MPa; aluminum distorts 2.9231× more than steel in shear.' },
    { kind: 'example', title: 'The measured pair inverted (the instrumentation read)', steps: [
      'Split: a strain gauge rosette measured both strains; recover ν and G.',
      'Take the reads: ε_x = 0.000750 axial, ε_lat = −0.000225 lateral.',
      'Compute ν = 0.000225/0.000750 = 0.3000 — the steel value, sanity-seated.',
      'Now, the modulus: with E = 200000 MPa known, G = 200000/(2 × 1.3) = 76923.0769 MPa.',
      'Check the consistency: the measured pair must satisfy e = 0.000750 × (1 − 0.6) = 0.000300 — recorded for the volume audit.',
      'Take the design ask: what τ produces γ = 0.000500? τ = 0.000500 × 76923.0769 = 38.4615 MPa.',
      'Hence, one measured pair plus one known constant prices the whole elastic state.'],
      answer: 'ν = 0.3000; G = 76923.0769 MPa; τ = 38.4615 MPa at γ = 0.000500.' },
    { kind: 'example', title: 'The shear-limited joint (the design read)', steps: [
      'Split: the joint allows γ_max = 0.000400 on steel; price the τ allowance and compare with a yield-based read.',
      'Take the shear criterion: τ_max = γ_max × G = 0.000400 × 76923.0769 = 30.7692 MPa.',
      'Now, the yield-based read: σ_y = 250 MPa on our register; the 45° plane (the 1.3 census) carries τ = σ_y/2 = 125 MPa at yield.',
      'Check the margin: the shear-criterion allowance is 30.7692/125 = 24.6% of the yield-based read — the shear criterion BINDS.',
      'Hence, design the joint on the 30.7692 MPa allowance: distortion governs before yield does.'],
      answer: 'τ_max = 30.7692 MPa — the shear-distortion criterion binds at 24.6% of the yield-based 125 MPa read.' },
    { kind: 'callout', tone: 'exam', title: 'What the exam asks', text: 'GATE prices this lesson in four question shapes: compute δd from ν (the unit-bridge discipline); derive or apply G = E/(2(1+ν)) (one-mark identity); the dilatation e = ε(1−2ν) with the ν = 0.5 limit (concept one-liner); and γ = τ/G with radians kept honest (the µrad answer format). Every shape is pinned above at the register\u2019s numbers.' },
    { kind: 'para', text: 'One grammar note before the exercises. This lesson\u2019s three laws live in the ELASTIC zone only — past the proportional limit, E stops being a slope and ν stops being constant (plastic flow is effectively incompressible, ν → 0.5, which is precisely why necking thins so violently). The chapter\u2019s last lesson owns that boundary; here, every computation stays left of 220 MPa where the laws hold exactly.' },
    { kind: 'para', text: 'A last word on precision. The constants are quoted to the digits a design table keeps: E to three significant figures, ν to two decimals, G to the identity\u2019s exact arithmetic. When the identity hands you G = 76923.0769 MPa, the trailing digits are bookkeeping, not precision — the measurement itself carries maybe two-figure honesty — but the backward check\u2019s job is to catch anyone who typed 76923.08 and broke the exact closure. Consistency is cheaper than accuracy and catches more errors: keep every digit the identity produces, quote only the leading ones as engineering truth.' },
    { kind: 'quiz', title: 'Check the constants', items: [
      { q: 'The pinned rod (d = 20 mm, ε_ax = 0.000800, ν = 0.30): what is the lateral diameter change δd?',
        options: ['+0.004800 mm (the diameter grows with the length)', '−0.004800 mm = −4.800 µm contraction', '−0.000800 mm (ν scales the strain, not the diameter)', '−0.240 mm (forgetting the strain is dimensionless)', 'zero — lateral strain under axial load is an illusion'],
        answer: 1,
        explain: 'δd = d × ε_lat = 20 × (−0.30 × 0.000800) = −0.004800 mm. Option A violates the sign (tension contracts); option C applies ν to strain, not to the strain-times-diameter product; option D dropped the 0.000800 scale; option E denies Poisson\u2019s effect, which every strained rod shows.' },
      { q: 'On the witness rod (σ = 200 MPa, E = 200 GPa), the axial strain reads:',
        options: ['0.001000', '0.1000', '0.0100', '1.000', '0.000100'],
        answer: 0,
        explain: 'ε = σ/E = 200/200000 = 0.001000. Option A never bridged MPa against GPa (a 100× slip); option C is a 10× slip; option D inverted the ratio; option E is the 10× slip the other way. Only the unit-bridge arithmetic seats 0.001000 exactly.' },
      { q: 'A material with ν = 0.5 is special because:',
        options: ['its lateral strain is half its axial strain', 'its modulus halves at yield', 'it fails by shear at the 45° plane', 'it absorbs exactly half the elastic energy', 'its volume is unchanged by elastic strain — incompressible'],
        answer: 4,
        explain: 'e = ε(1 − 2ν) = ε(1 − 1) = 0: the two lateral contractions exactly cancel the axial stretch, so volume is conserved (rubber\u2019s regime). Option A misreads the ratio (0.5 IS the ratio, but the special part is the volume), options B and D are not elastic-constant facts, and option C confuses the 1.3 plane census with Poisson behavior.' },
      { q: 'For our register steel (E = 200 GPa, ν = 0.30), the shear modulus G is:',
        options: ['66666.6667 MPa (E/3)', '57735.0269 MPa (E/√3)', '200000 MPa (G equals E)', '133333.3333 MPa (2E/3)', '76923.0769 MPa'],
        answer: 4,
        explain: 'G = E/(2(1+ν)) = 200000/(2 × 1.3) = 76923.0769 MPa, verified backwards exactly: 2(1.3) × 76923.0769 = 200000.0000. Options A–D are all plausible-looking wrong formulas (E/3, E/√3, E, 2E/3) — none survives the identity check.' },
      { q: 'Shearing τ = 50 MPa on our register steel: the shear strain γ is:',
        options: ['0.0650 rad', '0.000650 rad = 0.0372°', '0.0065 rad', '6.5 × 10⁻⁵ rad', '0.000325 rad'],
        answer: 1,
        explain: 'γ = τ/G = 50/76923.0769 = 0.000650 rad = 0.0372° — invisible at true scale, which is why figures exaggerate with the factor stated. Option A is a 100× slip, option C a 10× slip, option D a 10× slip down, option E confused the peak-shear half-factor from the plane census with the modulus division.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A steel member carries σ = 160 MPa inside the elastic zone. Compute its axial strain in µε.',
          solution: ['Split: Hooke\u2019s law with the modulus bridged to MPa.',
            'Take E = 200 GPa = 200000 MPa — bridge once, use everywhere.',
            'Compute ε = σ/E = 160/200000 = 0.000800.',
            'Now, in gauge speech: 0.000800 = 800 µε.',
            'Hence, the member strains 800 microstrain — one fifth of the witness rod\u2019s 1000 µε at 200 MPa.'],
          answer: 'ε = 0.000800 = 800 µε.' },
        { q: 'The pinned rod (d = 20 mm, ν = 0.30) is strained ε_ax = 0.000800. Compute ε_lat and δd, then state what the press-fit designer does with −4.800 µm.',
          solution: ['Split: Poisson\u2019s bridge first, then the diameter arithmetic.',
            'Take ε_lat = −ν ε_ax = −0.30 × 0.000800 = −0.000240.',
            'Compute δd = d ε_lat = 20 × (−0.000240) = −0.004800 mm = −4.800 µm.',
            'Now, the designer\u2019s read: an interference fit sized to THIS rod grips or slips on micron-scale errors — the −4.800 µm is the retention margin.',
            'Check the volume audit: e = 0.000800 × (1 − 0.6) = 0.000320, consistent with the lateral reads.',
            'Hence, the rod slims 4.800 µm — friction, fretting and fit torque all price this number.'],
          answer: 'ε_lat = −0.000240; δd = −0.004800 mm = −4.800 µm.' },
        { q: 'Bridge the units: state 200 GPa in MPa, 0.001000 in µε, and 1 kN/mm² in MPa-equivalent terms.',
          solution: ['Split: three one-line bridges.',
            'Take 1 GPa = 1000 MPa, so 200 GPa = 200000 MPa.',
            'Compute the strain bridge: 0.001000 = 1000 µε (µε = 10⁻⁶).',
            'Now, the stress unit: 1 kN/mm² = 1000 N/mm² = 1000 MPa.',
            'Check the triangle: MPa = N/mm² sits at the center — areas in mm² and forces in N give stress in MPa directly.',
            'Hence, the three bridges that keep every modulus computation honest.'],
          answer: '200000 MPa; 1000 µε; 1 kN/mm² = 1000 MPa.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The aluminum tie-rod: ε_ax = 0.000600, ν = 0.33, d = 15 mm. Compute ε_lat, δd and the dilatation e.',
          solution: ['Split: the Poisson bridge on aluminum, then diameter and volume.',
            'Take ε_lat = −0.33 × 0.000600 = −0.000198.',
            'Compute δd = 15 × (−0.000198) = −0.002970 mm = −2.970 µm.',
            'Now, the volume: e = ε_ax(1 − 2ν) = 0.000600 × (1 − 0.66) = 0.000204.',
            'Check against steel: ν_al 0.33 keeps only 34% of the stretch as volume; steel at 0.30 keeps 40%.',
            'Hence, the tie slims 2.970 µm and gains 0.000204 fractional volume — the press-fit/seal arithmetic on aluminum.'],
          answer: 'ε_lat = −0.000198; δd = −0.002970 mm = −2.970 µm; e = 0.000204.',
          figures: [{ caption: 'The aluminum rod\u2019s pinned readout: ε_ax 0.000600 in, ε_lat −0.000198 out, δd = −0.002970 mm (−2.970 µm) drawn at ×200 with the factor stated.', svg: somES1() }] },
        { q: 'Derive the aluminum shear modulus from the identity (E = 70 GPa, ν = 0.33), then compute γ at τ = 40 MPa, and verify the identity backwards.',
          solution: ['Split: G from E and ν, then the shear read, then the check.',
            'Take the identity: G = E/(2(1+ν)) = 70000/(2 × 1.33) MPa.',
            'Compute G = 26315.7895 MPa.',
            'Now, the strain: γ = 40/26315.7895 = 0.0015200 rad = 0.0871°.',
            'Check backwards: 2(1.33) × 26315.7895 = 70000.0000 — the identity closes exactly.',
            'Compare steel: γ_steel = 40/76923.0769 = 0.0005200 — aluminum distorts 2.9231× more at equal τ.',
            'Hence, aluminum shear members pay a 2.9231× distortion penalty; the stiffness audit is not optional.'],
          answer: 'G = 26315.7895 MPa; γ = 0.0015200 rad; check exact; 2.9231× steel\u2019s distortion.',
          figures: [{ caption: 'The aluminum G-chain: derive 26315.7895 MPa from the identity, read γ = 0.0015200 rad at τ = 40 MPa, and close with the exact backward check.', svg: somES2() }] },
        { q: 'Timber along the grain carries σ = 10 MPa with E = 10 GPa. Compute ε and compare with steel at the same stress; then state why the comparison has a caveat.',
          solution: ['Split: two Hooke reads, one anisotropy caveat.',
            'Take timber: ε = 10/10000 = 0.001000 = 1000 µε.',
            'Compute steel at the same σ: ε = 10/200000 = 0.00005 = 50 µε.',
            'Now, the ratio: timber strains 20× more — the modulus census\u2019s full span at work.',
            'Check the caveat: timber is anisotropic — across the grain E falls to ~1 GPa scale, so the 20× claim holds only along the grain (the ν ≈ 0.30 placeholder is direction-dependent too).',
            'Hence, quote timber stiffness WITH the grain direction or not at all.'],
          answer: 'Timber ε = 0.001000 (1000 µε) vs steel 0.00005 (50 µε): 20×, valid along the grain only.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A steel shaft carries τ = 60 MPa elastically. Compute γ in rad and in degrees.',
          solution: ['Split: the shear law on steel\u2019s pinned G.',
            'Take G = 76923.0769 MPa (from E 200 GPa, ν 0.30).',
            'Compute γ = 60/76923.0769 = 0.0007800 rad.',
            'Now, in degrees: 0.0007800 × 180/π = 0.0447°.',
            'Check: still invisible at true scale — shaft-twist chapters live in µrad land and price stiffness, not visibility.',
            'Hence, γ = 0.0007800 rad = 0.0447° at 60 MPa.'],
          answer: 'γ = 0.0007800 rad = 0.0447°.' },
        { q: 'A rod strains ε_ax = 0.000900 with ν = 0.29. Compute the dilatation e and the volume change of a 1000 mm³ element.',
          solution: ['Split: the volume algebra, then the mm³ read.',
            'Take e = ε(1 − 2ν) = 0.000900 × (1 − 0.58).',
            'Compute e = 0.000900 × 0.42 = 0.0003780.',
            'Now, the element: ΔV = e × V = 0.0003780 × 1000 = 0.378 mm³.',
            'Check against steel (ν 0.30): e would be 0.000900 × 0.4 = 0.000360 — ν = 0.29 keeps slightly more volume.',
            'Hence, 0.378 mm³ of new volume per 1000 mm³ — the thick-vessel and fit arithmetic scale.'],
          answer: 'e = 0.0003780; ΔV = 0.378 mm³ per 1000 mm³.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Copper: E = 110 GPa, ν = 0.34. Compute G, verify the identity, and read γ at τ = 30 MPa.',
          solution: ['Split: the identity, the check, the read.',
            'Take G = 110000/(2 × 1.34) MPa.',
            'Compute G = 41044.7761 MPa.',
            'Now, the check: 2(1.34) × 41044.7761 = 110000.0000 — exact.',
            'Compute the read: γ = 30/41044.7761 = 0.0007309 rad.',
            'Check the ranking: at equal τ = 30 MPa steel reads γ = 30/76923.0769 = 0.0003900 — copper distorts 1.8741× more (the G ratio 76923.0769/41044.7761).',
            'Hence, copper\u2019s softer shear stiffness prices every copper bushing and busbar support.'],
          answer: 'G = 41044.7761 MPa (check exact); γ = 0.0007309 rad at τ = 30 MPa.' },
        { q: 'Explain, with the algebra, why a rubber stopper pops out of a bottle while a cork wedge grips — and connect both to the dilatation limit.',
          solution: ['Split: the ν census, the volume algebra, the design behavior.',
            'Take the poles: cork ν ≈ 0, rubber ν ≈ 0.5.',
            'Compute the dilatations under axial squeeze: cork e = ε(1 − 0) = ε (full volume gain possible); rubber e = ε(1 − 1) = 0 (none).',
            'Now, the geometry: pushed inward, rubber CANNOT compress, so it bulges sideways and grips the glass — any relaxation pops it back; cork compresses volumetrically, so it wedges and stays.',
            'Check the bound: ν > 0.5 would mean volume LOSS under tension — energy-forbidden, which is why 0.5 is a hard ceiling.',
            'Hence, the same algebra that prices steel rods at e = 0.000320 also decides stopper behavior at the material counter.'],
          answer: 'Cork compresses (e = ε), wedges and stays; rubber is incompressible (e = 0), bulges, pops — ν = 0.5 is the volume ceiling.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A rosette measured ε_x = 0.000750 axial and ε_lat = −0.000225. Recover ν, compute G for E = 200 GPa, and price the τ that produces γ = 0.000500.',
          solution: ['Split: recover ν from the measured pair, then G, then the design read.',
            'Take ν = −ε_lat/ε_x = 0.000225/0.000750 = 0.3000 — steel\u2019s value, sanity-seated.',
            'Compute G = 200000/(2 × 1.3) = 76923.0769 MPa.',
            'Now, the design ask: τ = γ G = 0.000500 × 76923.0769 = 38.4615 MPa.',
            'Check the volume audit: e = 0.000750 × (1 − 0.6) = 0.000300 — recorded for the thick-member checks.',
            'Check the consistency trap: had the pair returned ν = 0.45, the data sheet\u2019s E would be suspect — the identity cross-checks the instruments themselves.',
            'Hence, one measured pair plus one constant prices the elastic state: ν 0.3000, G 76923.0769, τ 38.4615 MPa.'],
          answer: 'ν = 0.3000; G = 76923.0769 MPa; τ = 38.4615 MPa at γ = 0.000500.' },
        { q: 'A shear-limited joint allows γ_max = 0.000400 on steel. Price τ_max from the distortion criterion and compare with a yield-based read (τ at yield = σ_y/2 on the 45° plane). Which binds, and by what margin?',
          solution: ['Split: two criteria, one comparison.',
            'Take the distortion criterion: τ_max = γ_max × G = 0.000400 × 76923.0769 MPa.',
            'Compute τ_max = 30.7692 MPa.',
            'Now, the yield-based read: the 1.3 census puts τ = σ_y/2 = 250/2 = 125 MPa at yield on the 45° plane.',
            'Check the ratio: 30.7692/125 = 0.246 — the distortion criterion binds at 24.6% of the yield read.',
            'Hence, seat the joint at 30.7692 MPa: distortion governs long before yield does — stiffness criteria can bind tighter than strength criteria.'],
          answer: 'τ_max = 30.7692 MPa — the distortion criterion binds at 24.6% of the yield-based 125 MPa.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The identity essay: why are only two elastic constants independent for an isotropic material, what physical evidence (not just algebra) backs G = E/(2(1+ν)), and what breaks the identity (anisotropy, the plastic zone)?',
          solution: ['Split the claim: isotropy is the load-bearing assumption — the same stiffness in every direction is what reduces nine constants to two.',
            'Take the evidence: measure E and ν on one specimen, predict γ from the identity, then MEASURE the twist of a shaft of the same steel — the 0.000650 rad read at 50 MPa lands on the prediction, not near it; the identity has been confirmed to a few percent across the metal census.',
            'Now, the mechanism: the 45°-plane wedge derivation shows the identity is kinematics + equilibrium, not material accident — the same two laws the 1.3 census used.',
            'Check the boundaries: anisotropic materials (composites, rolled plate, wood) carry MORE independent constants (five for the orthotropic case) and the identity fails; in the plastic zone ν → 0.5 (incompressible flow) while E loses meaning as a slope — the identity is an elastic-isotropic statement, nothing more.',
            'So, the honest close: two constants, one identity, exact where isotropic and elastic, and every data-sheet triple that violates it is wrong by construction — the cheapest audit in the book.'],
          answer: 'Isotropy collapses nine constants to two; measured twists confirm G = E/(2(1+ν)) on real steel; anisotropy and the plastic zone break the identity — it is an elastic-isotropic law only.' },
      ] },
    ] },
    { kind: 'callout', tone: 'historical', title: 'Hooke\u2019s anagram, 1676', text: 'Robert Hooke published his law first as the scrambled string "ceiiinosssttuv" — priority protection in an age of rivals — and revealed it two years later: "ut tensio, sic vis", as the extension, so the force. The Latin sentence is the linear law itself, and the anagram is a reminder that even the simplest proportionality had to be fought for. The modulus E came a century later with Thomas Young, which is why the slope carries Young\u2019s name and the law carries Hooke\u2019s.' },
    { kind: 'para', text: 'How are the constants measured? E comes from the elastic slope of a tensile diagram — the 2.3 extensometer\u2019s 0.055 mm read on a 50 mm gauge is exactly this computation in reverse. ν comes from paired gauges: one axial, one circumferential, read simultaneously on one specimen — the measured-pair example below is that reduction. G comes from a torsion test on a thin-walled tube, where the shear state is nearly uniform; but the honest engineer rarely runs that test, because the identity $G = E/(2(1+\\nu))$ manufactures G from the two cheaper measurements. One specimen, two instruments, three constants.' },
    { kind: 'para', text: 'Two caveats keep the census honest. Temperature: E falls a few percent per hundred degrees in steels — stiffness is lattice-bond stiffness, and heat loosens bonds — so hot-service members (chapter-boundary thermodynamics territory) re-derive their deflections at service temperature, not room temperature. Loading rate: the elastic constants of metals barely move between quasi-static and impact rates, but polymers do — a plastic bracket at room temperature is 10-50% stiffer in a fast test than a slow one, which is why the materials-science shelf treats viscoelasticity as its own chapter. Our register sits comfortably in the metal camp: rate-stable, and tabulated at room temperature.' },
    { kind: 'table', caption: 'The ν census — Poisson\u2019s ratio across the material poles, with the behavior each value buys.', head: ['material', 'ν (≈)', 'e under uniaxial ε', 'the behavior it buys'], rows: [
      ['cork', '0.0', 'ε (full gain)', 'compresses volumetrically — wedges and stays pushed in'],
      ['steel', '0.30', '0.40 ε', 'press-fit grip from micron-scale lateral shrink; standard designs'],
      ['aluminum', '0.33', '0.34 ε', 'grip without volume; slightly larger lateral tax than steel'],
      ['copper', '0.34', '0.32 ε', 'the metal ceiling on our census'],
      ['rubber', '0.5', '0 — incompressible', 'bulges under any squeeze; seals, mounts, the pop-out plug'],
    ] },
    { kind: 'para', text: 'Read the census as a design column, not trivia. The cork row explains the bottle stopper; the steel row explains why a micron-level interference spec grips a shaft; the aluminum row prices the slightly higher lateral tax a lightweight design pays; the copper row sits at the practical metal ceiling; and the rubber row is the incompressibility bound made product — every O-ring, engine mount and rubber stopper in the world is the equation $e = 0$ wearing a shape. When a spec sheet quotes a ν outside 0-0.5, the sheet is wrong before any test runs.' },
    { kind: 'para', text: 'Why is γ measured in radians? Because shear strain IS an angle, and the radian is the angle unit that is itself dimensionless — arc length over radius. A right-angle corner opened by γ has, on a arm of length h, an edge displacement of approximately γ·h: the 0.000650 rad element on a 100 mm arm slides one face 0.065 mm relative to the other. That product — $\\gamma \\cdot h$ — is how the twist chapters compute rod deformations and how the joint chapters compute slip. Keep γ in radians or convert explicitly; the degree is a display unit, never an arithmetic unit.' },
    { kind: 'callout', tone: 'warn', title: 'The degrees-in-the-arithmetic slip', text: 'γ = 0.000650 rad is 0.0372°, but 0.0372 is NOT the number that multiplies arm lengths — γ does. Compute in radians, convert only for the final read. The slip is worth a full mark in every exam it appears in, and worse, it is invisible: the numbers look equally small.' },
    { kind: 'example', title: 'The copper busbar support (the stiffness design read)', steps: [
      'Split: a copper busbar support must shear-deflect less than γ_allow = 0.000900 at service; price the τ it may carry.',
      'Take the constants: copper G = 41044.7761 MPa (derived above, check exact).',
      'Compute the stress allowance: τ_allow = γ_allow × G = 0.000900 × 41044.7761 = 36.9403 MPa.',
      'Now, the same support in steel: τ_allow = 0.000900 × 76923.0769 = 69.2308 MPa — steel carries 1.8741× more shear at the same distortion budget.',
      'Check the design read: if the busbar delivers 40 MPa of shear at fault current, copper DISTORTS beyond budget (40 > 36.9403) while steel sits comfortably (40 < 69.2308).',
      'Hence, the stiffness audit, not the strength audit, sizes this support — the lesson\u2019s whole argument in one bracket.'],
      answer: 'Copper τ_allow = 36.9403 MPa (distortion-bounded, exceeded at fault); steel 69.2308 MPa — stiffness sizes the support.' },
    { kind: 'para', text: 'The chapter hands off here to the machines that measure all of this. Lesson 2.3 walks the testing laboratory: the universal testing machine that draws the diagram, the extensometer that seats the elastic slope this lesson priced, and the hardness and impact instruments that measure what the tensile test cannot. The constants you just cross-checked are, on the lab floor, three measurements and one identity — the cheapest consistency audit in engineering.' },
  ],
}
