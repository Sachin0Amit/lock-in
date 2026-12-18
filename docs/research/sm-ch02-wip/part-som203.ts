import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som203 — seat 2.3 'The Testing Laboratory: UTM, Hardness, Impact' (ENG RUN 22).
 * Every number rides the 100 GREEN pins of scripts/pin_check_sm2.py at the
 * pinned rounding exactly (W1 the UTM anatomy + the tensile protocol on the
 * same specimen census: d0 10, A0 78.5398 mm², L0 50 mm; yield F 19.6350 kN
 * -> 250.0000 MPa, ultimate 31.4159 kN -> 400.0000 MPa; W2 the two legs of
 * the elastic slope: extensometer delta 0.055 mm on the 50 mm gauge =
 * 0.0011 strain at the proportional limit, plateau delta 0.75 mm machine-
 * scale; W3 Brinell P 3000 kgf, D 10, d 4.00 -> HBW 228.7671 (engine truth,
 * 2026-12-18 correction — the pre-prose bank's 228.7618 was a 2.4e-5-rel
 * spec drift); W4 the heuristic sigma_u_MPa = 3.45 × HBW: HBW 200 ->
 * 690.0 MPa, register steel 400/3.45 -> HBW 115.9420; W5 the Rockwell
 * depth scales (HRB 1/16" ball 100 kgf major, HRC diamond cone 150 kgf
 * major) with the pair anchor HRC ~ 20 near HBW ~ 225; W6 Charpy m 20 kg,
 * h0 1.5 m -> E0 294.3000 J, h1 0.4 m -> E1 78.4800 J, absorbed 215.8200 J,
 * the DBTT shelves 200/10 J and the BCC/FCC divide; plus the pinned
 * variants E1 HBW 550.7336 (P 500, D 2.5, d 1.05; engine-truth corrected
 * from 550.6341), E2 Charpy m 25, h0 1.2, h1 0.5 -> E0 294.3000,
 * E1 122.6250, absorbed 171.6750 J, E3 the heuristic miss HBW 180 ->
 * 621.0000 predicted vs measured 640 -> 2.9688%).
 * Helper family somF (stems somF, c203, f203), palette c203 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register read live from the LC catdir TOC (2.3 stress-strain diagram,
 * 2.6 elastic vs plastic behavior — the lab instruments sit behind both) +
 * NPTEL IITKGP Analysis of Strain arc + MIT 2.001 + the GATE 2026 ME line
 * 'testing of materials with universal testing machine; testing of hardness
 * and impact strength' (SOURCE_LOG eng-sm-ch02-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c203 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f203 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somFSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somFTxt = (x: number, y: number, s: string, size = 13, color = c203.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somFLine = (x1: number, y1: number, x2: number, y2: number, color = c203.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somFRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somFCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somFDot = (x: number, y: number, color = c203.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somFPoly = (pts: [number, number][], color = c203.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somFArrow = (x1: number, y1: number, x2: number, y2: number, color = c203.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somFLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the UTM anatomy: two-column frame, load cell, crosshead, grips,
 * specimen (d0 10, L0 50) and the clipped-on extensometer. */
const somFF1 = (): string => {
  const parts: string[] = []
  parts.push(somFRect(90, 292, 380, 22, c203.panel, c203.ink, 2, 3))
  parts.push(somFTxt(90, 336, 'base + actuator (the pull comes from below)', 11, c203.mid, 'start'))
  parts.push(somFLine(120, 292, 120, 48, c203.ink, 5))
  parts.push(somFLine(440, 292, 440, 48, c203.ink, 5))
  parts.push(somFRect(96, 30, 368, 20, c203.panel, c203.ink, 2, 3))
  parts.push(somFTxt(280, 24, 'top crossbeam', 11, c203.mid))
  parts.push(somFRect(236, 58, 88, 30, c203.teal, '', 0, 4))
  parts.push(somFTxt(280, 78, 'load cell', 11.5, c203.white, 'middle', '700'))
  parts.push(somFRect(258, 96, 44, 34, c203.panel, c203.ink, 2, 2))
  parts.push(somFTxt(280, 118, '', 10, c203.mid))
  parts.push(somFTxt(340, 112, 'upper grip', 11, c203.tealInk, 'start'))
  parts.push(somFRect(266, 138, 28, 52, c203.amber, '', 0, 2))
  parts.push(somFTxt(280, 132, 'gauge L₀ = 50 mm, d₀ = 10 mm', 11, c203.tealInk, 'middle', '700'))
  parts.push(somFLine(258, 150, 262, 150, c203.red, 2))
  parts.push(somFLine(298, 150, 302, 150, c203.red, 2))
  parts.push(somFLine(258, 176, 262, 176, c203.red, 2))
  parts.push(somFLine(298, 176, 302, 176, c203.red, 2))
  parts.push(somFRect(240, 152, 18, 9, c203.red, '', 0, 1.5))
  parts.push(somFRect(302, 152, 18, 9, c203.red, '', 0, 1.5))
  parts.push(somFTxt(336, 158, 'extensometer arms', 11, c203.red, 'start'))
  parts.push(somFTxt(336, 172, '(clipped ON the gauge)', 10.5, c203.red, 'start'))
  parts.push(somFRect(258, 198, 44, 30, c203.panel, c203.ink, 2, 2))
  parts.push(somFTxt(340, 214, 'lower grip', 11, c203.tealInk, 'start'))
  parts.push(somFRect(214, 236, 132, 24, c203.orange, '', 0, 4))
  parts.push(somFTxt(280, 252, 'moving crosshead', 11.5, c203.white, 'middle', '700'))
  parts.push(somFArrow(150, 236, 150, 60, c203.green, 2.5))
  parts.push(somFTxt(158, 150, 'the pull', 11, c203.green, 'start', '700'))
  return somFSvg(560, 348, 'The universal testing machine anatomy: frame, load cell, grips, specimen with extensometer, moving crosshead and base actuator', parts)
}

/* F2 — the machine record -> the material diagram: F-Δ (kN vs mm) on the
 * left converts to σ-ε on the right by ÷A₀ = 78.5398 mm² and ÷L₀ = 50 mm;
 * both curves computed from the register (yield 19.6350 kN / 250.0000 MPa,
 * ultimate 31.4159 kN / 400.0000 MPa, fracture F 25.1327 kN / 320 MPa). */
const somFF2 = (): string => {
  const parts: string[] = []
  const lx = 78, ly = 280, lw = 170, lh = 190
  const FX = (d: number) => lx + (d / 13) * lw
  const FY = (f: number) => ly - (f / 34) * lh
  parts.push(somFLine(lx, ly, lx + lw + 12, ly, c203.ink, 2))
  parts.push(somFLine(lx, ly, lx, ly - lh - 14, c203.ink, 2))
  parts.push(somFTxt(lx + lw / 2, ly + 22, 'Δ (mm)', 11.5, c203.ink))
  parts.push(somFTxt(lx - 34, ly - lh / 2, 'F (kN)', 11.5, c203.ink, 'middle'))
  const mcurve: [number, number][] = [[0, 0], [0.0625, 19.635], [0.75, 19.635], [2, 24.2], [5, 28.9], [9, 31.4159], [12.5, 25.1327]]
  parts.push(somFPoly(mcurve.map(([d, f]) => [FX(d), FY(f)] as [number, number]), c203.green, 3))
  parts.push(somFDot(FX(0.0625), FY(19.635), c203.amber, 5))
  parts.push(somFTxt(FX(0.0625) - 6, FY(19.635) + 16, '19.6350', 10.5, c203.amber, 'end'))
  parts.push(somFDot(FX(9), FY(31.4159), c203.red, 5))
  parts.push(somFTxt(FX(9) - 4, FY(31.4159) - 10, '31.4159', 10.5, c203.red, 'end'))
  parts.push(somFTxt(lx + lw / 2, ly - lh - 22, 'the MACHINE record', 12, c203.tealInk, 'middle', '700'))
  const rx = 330, ry = 280, rw = 170, rh = 190
  const SX = (e: number) => rx + (e / 0.27) * rw
  const SY = (s: number) => ry - (s / 430) * rh
  parts.push(somFLine(rx, ry, rx + rw + 12, ry, c203.ink, 2))
  parts.push(somFLine(rx, ry, rx, ry - rh - 14, c203.ink, 2))
  parts.push(somFTxt(rx + rw / 2, ry + 22, 'ε (dimensionless)', 11.5, c203.ink))
  parts.push(somFTxt(rx - 40, ry - rh / 2, 'σ (MPa)', 11.5, c203.ink, 'middle'))
  const scurve: [number, number][] = [[0, 0], [0.00125, 250], [0.015, 250], [0.02, 330], [0.05, 380], [0.1, 395], [0.18, 400], [0.25, 320]]
  parts.push(somFPoly(scurve.map(([e, s]) => [SX(e), SY(s)] as [number, number]), c203.green, 3))
  parts.push(somFDot(SX(0.00125), SY(250), c203.amber, 5))
  parts.push(somFTxt(SX(0.00125) - 6, SY(250) + 16, '250.0000', 10.5, c203.amber, 'end'))
  parts.push(somFDot(SX(0.18), SY(400), c203.red, 5))
  parts.push(somFTxt(SX(0.18) - 4, SY(400) - 10, '400.0000', 10.5, c203.red, 'end'))
  parts.push(somFTxt(rx + rw / 2, ry - rh - 22, 'the MATERIAL diagram', 12, c203.tealInk, 'middle', '700'))
  parts.push(somFArrow(258, 150, 318, 150, c203.orange, 2.5))
  parts.push(somFTxt(288, 128, '÷ A₀', 12, c203.orange, 'middle', '700'))
  parts.push(somFTxt(288, 168, '78.5398 mm²', 11, c203.orange))
  parts.push(somFArrow(258, 210, 318, 210, c203.orange, 2.5))
  parts.push(somFTxt(288, 232, '÷ L₀ = 50 mm', 11.5, c203.orange, 'middle', '700'))
  return somFSvg(560, 320, 'The machine record F versus delta converts to the material stress-strain diagram by dividing by A0 78.5398 mm2 and L0 50 mm', parts)
}

/* F3 — the Brinell geometry: D = 10 ball, indent chord d = 4.00, depth
 * t = 5 − √21 = 0.4174 mm (computed), the curved cap = the contact area;
 * the pinned read HBW = 2P/(πD(D−√(D²−d²))) = 228.7671 at P = 3000 kgf. */
const somFF3 = (): string => {
  const parts: string[] = []
  const cx = 210, cy = 96, r = 72
  parts.push(somFLine(40, 168, 470, 168, c203.ink, 3))
  parts.push(somFRect(40, 168, 430, 26, c203.panel, '', 0, 0))
  parts.push(somFTxt(52, 186, 'the specimen surface', 11, c203.mid, 'start'))
  parts.push(somFCirc(cx, cy, r, c203.teal, c203.tealInk, 2.5))
  parts.push(somFTxt(cx, cy - 6, 'ball D = 10 mm', 12, c203.white, 'middle', '700'))
  parts.push(somFTxt(cx, cy + 12, 'P = 3000 kgf', 11, c203.white))
  const c = 1.44
  const t = 5 - Math.sqrt(21)
  const ix = cx - c * 14.4, iy = 168
  parts.push(`<path d="M ${ix} ${iy} Q ${cx} ${iy + t * 14.4 + 26} ${cx + c * 14.4} ${iy}" fill="${c203.amber}" stroke="${c203.amber}" stroke-width="2"/>`)
  parts.push(somFLine(ix, iy - 14, ix, iy + 8, c203.red, 2))
  parts.push(somFLine(cx + c * 14.4, iy - 14, cx + c * 14.4, iy + 8, c203.red, 2))
  parts.push(somFTxt(cx, iy - 20, 'indent chord d = 4.00 mm', 12, c203.red, 'middle', '700'))
  parts.push(somFArrow(cx + 66, iy + 30, cx + 26, iy + 12, c203.amber, 2))
  parts.push(somFTxt(cx + 70, iy + 34, 'the curved cap = contact area', 11, c203.amber, 'start'))
  parts.push(somFRect(330, 60, 196, 74, c203.panel, c203.sep, 1.2, 6))
  parts.push(somFTxt(428, 82, 'HBW = 2P / (πD(D − √(D² − d²)))', 11.5, c203.tealInk, 'middle', '700'))
  parts.push(somFTxt(428, 102, 'P 3000, D 10, d 4.00', 11, c203.ink, 'middle'))
  parts.push(somFTxt(428, 122, 'HBW = 228.7671', 13, c203.red, 'middle', '700'))
  parts.push(somFTxt(210, 250, 'depth t = 5 − √21 = 0.4174 mm (computed from the same geometry)', 11, c203.mid))
  parts.push(somFTxt(210, 276, 'one optical read (the chord), one pinned formula, one number', 11.5, c203.tealInk, 'middle', '700'))
  return somFSvg(560, 300, 'Brinell geometry: 10 mm ball, 4.00 mm indent chord, contact cap and the pinned HBW 228.7671 computation', parts)
}

/* F4 — the three hardness scales census panels: Brinell (optical chord),
 * Rockwell (depth dial, preload + major), Vickers (square pyramid). The
 * pair anchor HRC ~ 20 near HBW ~ 225 rides the bottom band. */
const somFF4 = (): string => {
  const parts: string[] = []
  const panel = (x: number, title: string) => {
    parts.push(somFRect(x, 46, 168, 196, c203.panel, c203.sep, 1.4, 8))
    parts.push(somFTxt(x + 84, 68, title, 12.5, c203.tealInk, 'middle', '700'))
  }
  panel(18, 'Brinell (HBW)')
  parts.push(somFCirc(102, 130, 26, c203.teal, c203.tealInk, 2))
  parts.push(somFLine(60, 168, 146, 168, c203.ink, 2))
  parts.push(somFLine(90, 168, 90, 176, c203.red, 2))
  parts.push(somFLine(114, 168, 114, 176, c203.red, 2))
  parts.push(somFTxt(102, 192, 'optical: measure d', 11, c203.ink))
  parts.push(somFTxt(102, 210, '10 mm ball, 3000 kgf', 10.5, c203.mid))
  parts.push(somFTxt(102, 226, 'slow, thick sections', 10.5, c203.mid))
  panel(196, 'Rockwell (HRB/HRC)')
  parts.push(somFPoly([[280, 96], [268, 160], [292, 160]], c203.orange, 2, c203.orange))
  parts.push(somFLine(238, 160, 322, 160, c203.ink, 2))
  parts.push(somFLine(280, 160, 280, 178, c203.red, 2))
  parts.push(somFCirc(280, 196, 15, c203.white, c203.ink, 2))
  parts.push(somFTxt(280, 200, 'Δh', 10.5, c203.ink, 'middle', '700'))
  parts.push(somFTxt(280, 226, 'depth read, no optics', 11, c203.ink))
  parts.push(somFTxt(280, 210, '', 10, c203.mid))
  parts.push(somFTxt(280, 242, 'fastest — dial only', 10.5, c203.mid))
  panel(374, 'Vickers (HV)')
  parts.push(somFPoly([[458, 108], [434, 160], [482, 160], [458, 132], [434, 108], [482, 108], [458, 160]], c203.amber, 2))
  parts.push(somFLine(418, 168, 498, 168, c203.ink, 2))
  parts.push(somFTxt(458, 190, 'square indent, read diagonals', 10.5, c203.ink))
  parts.push(somFTxt(458, 210, '136° pyramid', 10.5, c203.mid))
  parts.push(somFTxt(458, 226, 'one scale, all materials', 10.5, c203.mid))
  parts.push(somFRect(96, 262, 368, 30, c203.white, c203.sep, 1.4, 6))
  parts.push(somFTxt(280, 282, 'the pair anchor: HRC ~ 20 sits near HBW ~ 225 (our register pairing)', 11.5, c203.ink, 'middle', '700'))
  return somFSvg(560, 310, 'Three hardness scales: Brinell optical chord read, Rockwell depth dial read, Vickers square-pyramid diagonal read, with the HRC-HBW pair anchor', parts)
}

/* F5 — the Charpy pendulum: m = 20 kg hammer released at h0 = 1.5 m
 * (E0 = 294.3000 J), swings through the specimen, rises to h1 = 0.4 m
 * (E1 = 78.4800 J); absorbed = 215.8200 J on the dial. */
const somFF5 = (): string => {
  const parts: string[] = []
  const px = 280, py = 54, R = 176, bdc = py + R
  parts.push(somFCirc(px, py, 7, c203.ink, c203.ink, 2))
  parts.push(somFTxt(px, 36, 'pivot', 11, c203.mid))
  parts.push(somFLine(px, py, 104, 96, c203.ink, 4))
  parts.push(somFCirc(104, 96, 20, c203.amber, c203.amber, 0))
  parts.push(somFTxt(104, 100, 'm', 11, c203.white, 'middle', '700'))
  parts.push(somFTxt(84, 74, 'h₀ = 1.5 m', 11.5, c203.tealInk, 'middle', '700'))
  parts.push(somFTxt(84, 90, 'E₀ = 294.3000 J', 11, c203.tealInk))
  parts.push(somFLine(px, py, 394, 208, c203.sep, 3, '6 5'))
  parts.push(somFCirc(394, 208, 20, c203.panel, c203.sep, 2))
  parts.push(somFTxt(394, 212, 'm', 11, c203.mid, 'middle', '700'))
  parts.push(somFTxt(448, 196, 'h₁ = 0.4 m', 11.5, c203.mid, 'middle', '700'))
  parts.push(somFTxt(448, 212, 'E₁ = 78.4800 J', 11, c203.mid))
  parts.push(somFPoly([[px, bdc], [px - 26, bdc + 30], [px + 26, bdc + 30], [px, bdc]], c203.orange, 2.5))
  parts.push(somFRect(px - 20, bdc - 26, 40, 12, c203.red, c203.red, 0, 2))
  parts.push(somFTxt(px + 30, bdc - 20, 'the specimen (notched, 55 mm)', 11, c203.red, 'start'))
  parts.push(somFTxt(px, bdc + 52, 'the anvil', 10.5, c203.mid))
  parts.push(somFRect(150, 268, 260, 34, c203.panel, c203.sep, 1.4, 6))
  parts.push(somFTxt(280, 290, 'absorbed = E₀ − E₁ = 215.8200 J', 13, c203.red, 'middle', '700'))
  return somFSvg(560, 318, 'The Charpy pendulum: hammer released at 1.5 m with 294.3000 J, rises to 0.4 m with 78.4800 J, absorbed 215.8200 J', parts)
}

/* F6 — the DBTT census: absorbed energy vs temperature; the BCC steel
 * S-curve between lower shelf 10 J and upper shelf 200 J with the
 * transition band shaded; the FCC aluminum line flat (no transition). */
const somFF6 = (): string => {
  const parts: string[] = []
  const x0 = 78, y0 = 262, x1 = 500, yTop = 46
  const X = (t: number) => x0 + ((t + 60) / 120) * (x1 - x0)
  const Y = (e: number) => y0 - (e / 220) * (y0 - yTop)
  parts.push(somFLine(x0, y0, x1, y0, c203.ink, 2))
  parts.push(somFLine(x0, y0, x0, yTop - 8, c203.ink, 2))
  parts.push(somFTxt((x0 + x1) / 2, y0 + 24, 'temperature (°C)', 11.5, c203.ink))
  parts.push(somFTxt(x0 - 40, (y0 + yTop) / 2, 'absorbed E (J)', 11.5, c203.ink, 'middle'))
  for (const t of [-60, -30, 0, 30, 60]) {
    parts.push(somFLine(X(t), y0, X(t), y0 + 5, c203.ink, 1.5))
    parts.push(somFTxt(X(t), y0 + 19, String(t), 10.5, c203.mid))
  }
  for (const e of [50, 100, 150, 200]) {
    parts.push(somFLine(x0 - 5, Y(e), x0, Y(e), c203.ink, 1.5))
    parts.push(somFTxt(x0 - 12, Y(e) + 4, String(e), 10.5, c203.mid, 'end'))
  }
  parts.push(somFRect(X(-12), Y(200), X(22) - X(-12), Y(10) - Y(200), c203.panel, '', 0, 0))
  parts.push(somFTxt((X(-12) + X(22)) / 2, yTop + 6, 'the transition band', 11, c203.mid, 'middle', '700'))
  const steel: [number, number][] = [[-60, 10], [-30, 12], [-12, 30], [0, 90], [12, 170], [22, 196], [40, 200], [60, 200]]
  parts.push(somFPoly(steel.map(([t, e]) => [X(t), Y(e)] as [number, number]), c203.green, 3.2))
  parts.push(somFTxt(X(30), Y(200) - 12, 'BCC steel — upper shelf 200 J', 11.5, c203.green, 'middle', '700'))
  parts.push(somFTxt(X(-34), Y(10) + 16, 'lower shelf 10 J', 11.5, c203.red, 'middle', '700'))
  const alu: [number, number][] = [[-60, 152], [-30, 155], [0, 154], [30, 156], [60, 155]]
  parts.push(somFPoly(alu.map(([t, e]) => [X(t), Y(e)] as [number, number]), c203.orange, 3, 'none', '8 5'))
  parts.push(somFTxt(X(38), Y(155) - 12, 'FCC aluminum — no transition', 11.5, c203.orange, 'middle', '700'))
  return somFSvg(560, 300, 'The ductile-to-brittle transition census: BCC steel S-curve from lower shelf 10 J to upper shelf 200 J, FCC aluminum flat with no transition', parts)
}

/* S1 — solution figure for E1: the Brinell variant readout (P 500 kgf,
 * D 2.5, d 1.05 -> HBW 550.7336): inputs -> formula -> result ladder. */
const somFS1 = (): string => {
  const parts: string[] = []
  parts.push(somFRect(40, 60, 150, 128, c203.panel, c203.sep, 1.4, 8))
  parts.push(somFTxt(115, 84, 'the inputs', 12, c203.tealInk, 'middle', '700'))
  parts.push(somFTxt(115, 108, 'P = 500 kgf', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(115, 128, 'D = 2.5 mm ball', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(115, 148, 'd = 1.05 mm chord', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(115, 168, '(thin sheet, light load)', 10.5, c203.mid, 'middle'))
  parts.push(somFArrow(196, 124, 240, 124, c203.orange, 2.5))
  parts.push(somFRect(246, 60, 150, 128, c203.panel, c203.sep, 1.4, 8))
  parts.push(somFTxt(321, 84, 'the formula', 12, c203.tealInk, 'middle', '700'))
  parts.push(somFTxt(321, 112, 'HBW = 2P / (πD·', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(321, 130, '(D − √(D² − d²)))', 11.5, c203.ink, 'middle'))
  parts.push(somFTxt(321, 156, '√(2.5² − 1.05²)', 11, c203.mid, 'middle'))
  parts.push(somFTxt(321, 172, 'carried inside the brackets', 10.5, c203.mid, 'middle'))
  parts.push(somFArrow(402, 124, 446, 124, c203.orange, 2.5))
  parts.push(somFRect(452, 60, 84, 128, c203.white, c203.red, 2, 8))
  parts.push(somFTxt(494, 108, 'HBW', 12, c203.ink, 'middle', '700'))
  parts.push(somFTxt(494, 134, '550.7336', 14.5, c203.red, 'middle', '700'))
  parts.push(somFTxt(494, 160, '(engine truth)', 10, c203.mid, 'middle'))
  parts.push(somFTxt(280, 240, 'read the ladder: light load on thin stock -> a HARD read, 550.7336 against the register steel\u2019s 115.9420', 11.5, c203.tealInk, 'middle', '700'))
  return somFSvg(560, 268, 'The Brinell variant ladder: inputs P 500 kgf D 2.5 d 1.05 through the HBW formula to 550.7336', parts)
}

/* S2 — solution figure for E2: the Charpy variant energy ladder
 * (m 25 kg, h0 1.2, h1 0.5 -> E0 294.3000, E1 122.6250, absorbed
 * 171.6750 J) drawn as three labeled bars. */
const somFS2 = (): string => {
  const parts: string[] = []
  const x0 = 210, y0 = 60, scale = 220 / 300
  const bars: [string, number, string][] = [['E₀ (in)', 294.3, c203.teal], ['E₁ (out)', 122.625, c203.amber], ['absorbed', 171.675, c203.red]]
  bars.forEach(([lab, v, col], i) => {
    const y = y0 + i * 62
    parts.push(somFRect(x0, y, v * scale, 38, col, '', 0, 5))
    parts.push(somFTxt(x0 - 14, y + 24, lab, 12, c203.tealInk, 'end', '700'))
    parts.push(somFTxt(x0 + v * scale + 12, y + 24, `${v.toFixed(4).replace(/0$/, '')} J`, 12.5, c203.ink, 'start', '700'))
  })
  parts.push(somFTxt(200, 268 - 62 + 62 - 62, '', 10, c203.mid))
  parts.push(somFTxt(110, 244, 'the variant census: m 25 kg,', 11, c203.mid, 'middle'))
  parts.push(somFTxt(110, 260, 'h₀ 1.2 m, h₁ 0.5 m', 11, c203.mid, 'middle'))
  parts.push(somFTxt(408, 268, 'absorbed = E₀ − E₁ = 171.6750 J', 12.5, c203.red, 'middle', '700'))
  return somFSvg(560, 290, 'The Charpy variant ladder: E0 294.3000 J in, E1 122.6250 J out, absorbed 171.6750 J', parts)
}

/* F4aux — the two legs of the elastic slope: the extensometer's 0.055 mm
 * gauge read vs the crosshead's machine-scale 0.75 mm plateau read. */
const somFF4aux = (): string => {
  const parts: string[] = []
  parts.push(somFRect(24, 52, 246, 210, c203.panel, c203.sep, 1.4, 8))
  parts.push(somFTxt(147, 76, 'the extensometer leg', 12.5, c203.tealInk, 'middle', '700'))
  parts.push(somFRect(80, 96, 134, 40, c203.amber, c203.ink, 2, 3))
  parts.push(somFTxt(147, 122, '50 mm gauge', 11.5, c203.white, 'middle', '700'))
  parts.push(somFArrow(92, 150, 140, 150, c203.teal, 2.5))
  parts.push(somFTxt(147, 168, 'Δ = 0.055 mm at the', 11, c203.ink, 'middle'))
  parts.push(somFTxt(147, 184, 'proportional limit (ε 0.0011)', 11, c203.ink, 'middle'))
  parts.push(somFTxt(147, 208, 'seats the slope: E = 200 GPa', 11, c203.red, 'middle', '700'))
  parts.push(somFTxt(147, 228, 'frame compliance: EXCLUDED', 10.5, c203.mid, 'middle'))
  parts.push(somFRect(290, 52, 246, 210, c203.panel, c203.sep, 1.4, 8))
  parts.push(somFTxt(413, 76, 'the crosshead leg', 12.5, c203.tealInk, 'middle', '700'))
  parts.push(somFRect(346, 96, 134, 40, c203.orange, '', 0, 3))
  parts.push(somFTxt(413, 122, 'machine travel', 11.5, c203.white, 'middle', '700'))
  parts.push(somFArrow(358, 150, 406, 150, c203.teal, 2.5))
  parts.push(somFTxt(413, 168, 'Δ = 0.75 mm at the plateau', 11, c203.ink, 'middle'))
  parts.push(somFTxt(413, 184, '(ε 0.0150 on the 50 mm gauge)', 11, c203.ink, 'middle'))
  parts.push(somFTxt(413, 208, 'valid once the material moves', 11, c203.red, 'middle', '700'))
  parts.push(somFTxt(413, 228, 'twenty times the frame\u2019s give', 10.5, c203.mid, 'middle'))
  parts.push(somFTxt(280, 292, 'two instruments, one honest diagram: the extensometer owns the elastic zone, the crosshead owns the rest', 11.5, c203.tealInk, 'middle', '700'))
  return somFSvg(560, 312, 'The extensometer leg reads 0.055 mm at the proportional limit on the 50 mm gauge; the crosshead leg reads 0.75 mm at the plateau', parts)
}

export const lessonSom203: Lesson = {
  id: 'som-testing-laboratory-utm-hardness-impact',
  number: '2.3',
  title: 'The Testing Laboratory: UTM, Hardness, Impact',
  concepts: ['universal testing machine', 'load cell', 'crosshead', 'extensometer', 'gauge length', 'Brinell hardness (HBW)', 'Rockwell scales', 'Vickers hardness', 'hardness-strength heuristic', 'Charpy impact energy', 'ductile-to-brittle transition', 'upper and lower shelves'],
  objectives: [
    'Name the universal testing machine\u2019s anatomy and read its raw record — force against crosshead displacement — as the machine\u2019s own census.',
    'Convert a machine record into the material stress-strain diagram by dividing out the specimen\u2019s A₀ and L₀, at the pinned specimen census.',
    'Explain why the extensometer, not the crosshead, seats the elastic slope, using the 0.055 mm and 0.75 mm two-instrument read.',
    'Compute Brinell hardness from the indent geometry and price σ_u with the 3.45× heuristic, stating its honest error band.',
    'Read a Charpy test as absorbed energy and place the ductile-to-brittle transition on the temperature axis, with the BCC/FCC divide named.',
  ],
  prerequisites: ['som-hooke-poisson-shear-relation'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'para', text: 'Lessons 2.1 and 2.2 read a finished diagram; this lesson asks where diagrams COME from. The answer is a room: the testing laboratory, holding three instruments that between them price everything the register tabulates. The universal testing machine draws the full stress-strain diagram; the hardness testers sample strength cheaply, almost non-destructively; the impact pendulum prices what a slow pull never sees — the material\u2019s behavior when loaded fast and notched. The GATE syllabus names exactly this trio in one line — \u201Ctesting of materials with universal testing machine; testing of hardness and impact strength\u201D — and the line is honest: these three tests, plus the extensometer that seats the elastic slope, ARE the laboratory.' },
    { kind: 'para', text: 'The chapter\u2019s witness specimen carries forward unchanged: a round tensile bar of initial diameter d₀ = 10 mm (section area A₀ = π·10²/4 = 78.5398 mm²) and gauge length L₀ = 50 mm. On the register, yield sits at 250.0000 MPa and the ultimate at 400.0000 MPa, so the machine must be able to grip and pull 250 × 78.5398 = 19,634.9541 N ≈ 19.6350 kN at yield and 31.4159 kN at the ultimate. Those two force numbers are what the LOAD CELL feels; the material\u2019s 250 and 400 are what the analyst computes. The gap between what the machine records and what the material exhibits is this lesson\u2019s first subject.' },
    { kind: 'heading', text: 'The universal testing machine: anatomy of the workhorse' },
    { kind: 'para', text: 'A UTM is a frame, two grips, a drive, and two instruments. The frame — two columns, a base with the actuator and a top crossbeam — carries the reaction: every newton the actuator applies to the specimen ends up as tension in the columns, and laboratory machines are rated by what the frame survives for years, not once. The grips clamp the specimen ends outside the gauge length; a slip there reads as noise. The load cell, mounted in the load train, converts force into a calibrated electrical signal — it is the machine\u2019s honest nerve. The crosshead moves, at a programmed rate, to apply the pull. And the extensometer — a small clip-on instrument with two arms that knife-edge onto the specimen INSIDE the gauge length — measures the specimen\u2019s own stretch, not the machine\u2019s total motion. Two instruments, two different stories, and the difference between them is the next heading\u2019s whole argument.' },
    { kind: 'figure', caption: 'The UTM anatomy: two-column frame and top crossbeam, load cell in the load train, grips outside the gauge, the specimen (d₀ = 10 mm, L₀ = 50 mm) with the extensometer clipped on, and the moving crosshead above the base actuator.', svg: somFF1() },
    { kind: 'para', text: 'Run the protocol with the pinned specimen and the machine\u2019s raw record is a table of two columns: force F in kilonewtons against crosshead displacement Δ in millimeters. At yield the cell reads 19.6350 kN; the record climbs through the plateau, peaks at 31.4159 kN at the ultimate, and falls to about 25.1327 kN as the necked specimen approaches fracture at a crosshead travel of 12.5 mm. Nothing on that record is a stress or a strain yet. The machine has measured what IT saw; the material\u2019s diagram must be derived.' },
    { kind: 'derivation', title: 'From the machine record to the material diagram', statement: 'The conversion is two divisions — the specimen\u2019s geometry divided out of every point of the raw record.', steps: [
      { label: 'Divide out the area', formula: '\\sigma = F/A_0 = 19.6350\\,\\text{kN} / 78.5398\\,\\text{mm}^2 = 250.0000\\,\\text{MPa}', explanation: 'Every recorded force becomes the engineering stress. Note the honesty: A₀ is the ORIGINAL area, so this is ENGINEERING stress — the true-stress bridge of lesson 2.1 is the analyst\u2019s second pass, valid only to necking.' },
      { label: 'Divide out the length', formula: '\\varepsilon = \\Delta/L_0', explanation: 'Every recorded displacement becomes engineering strain against the 50 mm gauge — PROVIDED Δ is the specimen\u2019s own gauge stretch, which is exactly the extensometer\u2019s job.' },
      { label: 'Convert the census points', formula: '31.4159\\,\\text{kN} \\rightarrow 400.0000\\,\\text{MPa},\\quad \\Delta = 9.0\\,\\text{mm} \\rightarrow \\varepsilon = 0.1800', explanation: 'The ultimate force and its displacement convert to the register\u2019s σ_u 400.0000 MPa at ε_u 0.18 — the machine\u2019s peak IS the material\u2019s ultimate, once the geometry is divided out.' },
      { label: 'The fracture read', formula: 'F_f = 320 \\times 78.5398 = 25{,}132.7\\,\\text{N} = 25.1327\\,\\text{kN}', explanation: 'The register\u2019s fracture point (0.25, 320) back-converts to the force the cell actually feels at the end — 25.1327 kN, below the ultimate because the neck has shed load-carrying area.' },
    ], result: 'Two divisions — ÷A₀ = 78.5398 mm², ÷L₀ = 50 mm — turn the machine\u2019s F-Δ record into the register\u2019s σ-ε diagram; the analyst, not the machine, draws the material.' },
    { kind: 'figure', caption: 'The same event seen by two recorders: the machine\u2019s F-Δ curve (kN against mm, peaks 19.6350 and 31.4159 kN) converts to the material\u2019s σ-ε curve (250.0000 and 400.0000 MPa) by ÷A₀ = 78.5398 mm² and ÷L₀ = 50 mm.', svg: somFF2() },
    { kind: 'callout', tone: 'insight', title: 'The machine records; the analyst converts', text: 'No load cell has ever output a stress. The machine\u2019s record is force and motion; the material\u2019s diagram is stress and strain; the bridge between them is the specimen\u2019s original geometry. When a lab report quotes σ-ε data, it is telling you the machine\u2019s record PLUS a faithful A₀ and L₀ — which is why a wrongly-measured diameter corrupts every stress point proportionally.' },
    { kind: 'heading', text: 'The extensometer leg: seating the elastic slope' },
    { kind: 'para', text: 'Why does the extensometer exist when the crosshead already reports displacement? Because the crosshead\u2019s number is the whole load train\u2019s motion: specimen stretch PLUS frame deflection PLUS grip seating PLUS the elastic give of everything between the cell and the specimen. On the register\u2019s elastic leg the specimen\u2019s own stretch is tiny — at the proportional limit (0.0011 strain) the 50 mm gauge has elongated just 0.0011 × 50 = 0.055 mm. A load-train compliance of even a few tenths of a millimeter swamps that read: an elastic slope computed from crosshead motion is not soft, it is WRONG, and it is wrong low — the frame\u2019s give masquerades as extra strain.' },
    { kind: 'para', text: 'The extensometer solves it by measuring only the gauge: its two arms knife-edge onto the specimen inside L₀, so frame compliance never enters the number. That is how the register\u2019s elastic slope E = 200 GPa is seated: divide the extensometer\u2019s stress-strain points in the elastic zone and the slope comes out 200000 MPa, not some compliance-diluted underestimate. But the extensometer has its own limit: its arms must come off before fracture (they are a safety hazard at failure and they travel only a few millimeters), which is why the PLATEAU and everything beyond is measured machine-scale — the plateau\u2019s 0.75 mm displacement on a 50 mm gauge (strain 0.0150) is well within crosshead honesty, because by then the material\u2019s own motion is twenty times the frame\u2019s.' },
    { kind: 'figure', caption: 'Two instruments, one honest diagram: the extensometer leg seats the elastic slope (0.055 mm at the proportional limit on the 50 mm gauge), the crosshead scale carries the plateau (0.75 mm) and everything beyond.', svg: somFF4aux() },
    { kind: 'callout', tone: 'warn', title: 'The compliance slip', text: 'An E measured from crosshead displacement is always LOW — the frame\u2019s elastic give rides inside the number as fake strain. Steel that reports E = 190 GPa from a crosshead slope is not a strange steel; it is a normal steel measured through a soft load train. The 200 GPa register value is a specimen number, and only an extensometer (or a compliance-corrected machine) can deliver it.' },
    { kind: 'heading', text: 'Hardness: strength sampled by an indent' },
    { kind: 'para', text: 'A full tensile test destroys its specimen and takes an hour; hardness testing answers a narrower question — how resistant is this surface to plastic indentation — in seconds, on a part that then goes back into service. The three canonical scales answer it three ways. Brinell presses a ball and MEASURES the printed chord optically; Rockwell presses a ball or cone and reads DEPTH on a dial, no optics at all; Vickers presses a square pyramid and reads the print\u2019s diagonals. All three price the same physical thing — the pressure to keep plastically displacing metal — which is why their numbers convert to each other approximately and to σ_u quite well.' },
    { kind: 'derivation', title: 'The Brinell read, computed', statement: 'Press a D = 10 mm ball at P = 3000 kgf into the register steel; the optical chord comes back d = 4.00 mm. The hardness follows from the indent\u2019s curved geometry.', steps: [
      { label: 'The geometry', formula: '\\text{HBW} = \\frac{2P}{\\pi D \\left(D - \\sqrt{D^2 - d^2}\\right)}', explanation: 'The denominator is π times the ball diameter times the indent\u2019s depth-related term — it reconstructs the CURVED cap area the ball pressed, from the one dimension the optical read delivers: the chord d.' },
      { label: 'Seat the numbers', formula: 'D^2 - d^2 = 100 - 16 = 84,\\quad \\sqrt{84} = 9.165151', explanation: 'The square-root term is the only delicate arithmetic in the formula; carry it at full precision and round once at the end.' },
      { label: 'The pinned read', formula: '\\text{HBW} = \\frac{6000}{\\pi \\times 10 \\times 0.834849} = 228.7671', explanation: 'Engine truth at the pinned rounding: one optical read, one formula, one number — 228.7671 for the register steel\u2019s surface.' },
      { label: 'The depth check', formula: 't = 5 - \\sqrt{25 - 4} = 0.4174\\,\\text{mm}', explanation: 'The indent\u2019s depth under the 10 mm ball: four tenths of a millimeter — deep enough to sample the bulk, shallow enough to leave the part serviceable.' },
    ], result: 'Brinell prices the register steel at HBW = 228.7671 from one optical chord — the surface\u2019s resistance to plastic indentation, measured in seconds.' },
    { kind: 'figure', caption: 'The Brinell geometry: the 10 mm ball at 3000 kgf prints a 4.00 mm chord, depth t = 5 − √21 = 0.4174 mm; the curved cap is the contact area the formula reconstructs — HBW = 228.7671.', svg: somFF3() },
    { kind: 'para', text: 'Hardness converts to tensile strength through a heuristic every design office keeps in its drawer: for steels, σ_u ≈ 3.45 × HBW (σ_u in MPa, HBW dimensionless). The census rows price it both ways: a steel that reads HBW 200 predicts σ_u = 3.45 × 200 = 690.0 MPa; the register steel with σ_u 400.0000 MPa predicts HBW = 400/3.45 = 115.9420. The heuristic is OURS to quote as a working rule with an honest error band of a few percent — the exercises will price one miss at 2.9688% — and it is the reason a hardness report can stand in for a tensile test when the question is merely \u201Cdid the heat treatment take?\u201D' },
    { kind: 'figure', caption: 'The three scales census: Brinell\u2019s optical chord, Rockwell\u2019s depth dial (HRB on the 1/16-inch ball at 100 kgf major, HRC on the diamond cone at 150 kgf major), Vickers\u2019 square pyramid — with the pair anchor HRC ~ 20 near HBW ~ 225.', svg: somFF4() },
    { kind: 'para', text: 'Rockwell deserves one honest sentence: it is the fastest scale because it reads DEPTH — the machine seats a minor preload (10 kgf), then applies the major load (100 kgf on the 1/16-inch ball for HRB, 150 kgf on the diamond cone for HRC), and the dial reads the depth difference directly. No optics, no formula, done in seconds — but depth is a less forgiving witness than a chord, which is why Rockwell pairs live in tables against Brinell rather than replacing it: our register\u2019s anchor pairs HRC ~ 20 with HBW ~ 225. Vickers, the 136° diamond pyramid, keeps ONE scale from the softest aluminum to the hardest carbide — the diagonal read converts identically everywhere, which is why research laboratories live on Vickers while production floors live on Rockwell.' },
    { kind: 'table', caption: 'The hardness census — the three instruments on our register steel and neighbors, with the heuristic\u2019s two-way reads.', head: ['instrument', 'indenter + load', 'the read', 'register steel gives', 'the note'], rows: [
      ['Brinell (HBW)', '10 mm ball, 3000 kgf', 'optical chord d', 'd = 4.00 → HBW 228.7671', 'slow, samples bulk, thick sections'],
      ['Rockwell (HRB)', '1/16" ball, 100 kgf major', 'depth on the dial', 'scale pairs near HBW ~ 225 at HRC ~ 20 boundary', 'fastest; no optics'],
      ['Rockwell (HRC)', 'diamond cone, 150 kgf major', 'depth on the dial', 'hard steels live here', 'the heat-treat floor\u2019s dial'],
      ['Vickers (HV)', '136° pyramid', 'diagonals of the square print', 'one scale, all materials', 'the lab standard'],
      ['heuristic', '3.45 × HBW', '—', 'HBW 200 → σ_u 690.0 MPa; σ_u 400 → HBW 115.9420', 'ours, ± a few percent'],
    ] },
    { kind: 'terms', items: [
      { term: 'Universal testing machine (UTM)', def: 'The frame + grips + actuator + load cell machine that pulls (or compresses) a specimen at a programmed rate and records force against motion.' },
      { term: 'Load cell', def: 'The calibrated force sensor in the load train; the machine\u2019s honest nerve, reading kilonewtons directly.' },
      { term: 'Crosshead', def: 'The moving beam driven by the actuator; its displacement is the MACHINE record Δ — load-train compliance included.' },
      { term: 'Extensometer', def: 'The clip-on instrument whose arms knife-edge onto the gauge length; it reads the specimen\u2019s own stretch, seating the elastic slope honestly.' },
      { term: 'Gauge length (L₀)', def: 'The specimen length the analysis divides by — 50 mm on our witness bar; strain is Δ/L₀.' },
      { term: 'Brinell hardness (HBW)', def: 'Ball-indent hardness from the optical chord: HBW = 2P/(πD(D − √(D² − d²))); the register steel reads 228.7671.' },
      { term: 'Rockwell scales (HRB/HRC)', def: 'Depth-based hardness: minor preload seats, major load (100 kgf ball / 150 kgf cone) prints, the dial reads depth — no optics.' },
      { term: 'Vickers hardness (HV)', def: '136° square-pyramid indent read by its diagonals; one scale from aluminum to carbide.' },
      { term: 'Hardness-strength heuristic', def: 'σ_u (MPa) ≈ 3.45 × HBW for steels — ours, quoted with a few-percent error band; HBW 200 → 690.0 MPa.' },
      { term: 'Charpy absorbed energy', def: 'The pendulum\u2019s height loss breaking a notched specimen: E₀ − E₁; the register read is 215.8200 J.' },
      { term: 'Ductile-to-brittle transition temperature (DBTT)', def: 'The temperature band where a BCC steel\u2019s impact energy falls from the upper shelf toward the lower shelf; FCC metals do not transition.' },
      { term: 'Upper and lower shelves', def: 'The flat plateaus of the impact curve — 200 J (ductile, dimpled tearing) and 10 J (brittle, cleaved facets) on our census.' },
    ] },
    { kind: 'heading', text: 'Impact: the Charpy pendulum and the price of speed' },
    { kind: 'para', text: 'A tensile test loads over minutes. Ships\u2019 plates, crane drops and vehicle crashes load over milliseconds — and steel does not behave identically at both rates, especially with a notch to concentrate the stress. The Charpy test prices exactly that: a heavy pendulum (our census: m = 20 kg) is raised to a height h₀ = 1.5 m, storing mgh₀ = 20 × 9.81 × 1.5 = 294.3000 J of potential energy; it swings down, strikes and breaks a NOTCHED specimen at the bottom of its arc, and whatever energy the fracture absorbed is missing from the follow-through — the pendulum rises only to h₁ = 0.4 m, carrying mgh₁ = 20 × 9.81 × 0.4 = 78.4800 J. The difference is the specimen\u2019s story: absorbed = 294.3000 − 78.4800 = 215.8200 J.' },
    { kind: 'derivation', title: 'The energy ladder, from two heights to one number', statement: 'The pendulum is an energy ledger: read two heights, subtract, and the fracture\u2019s appetite falls out.', steps: [
      { label: 'The release bank', formula: 'E_0 = m g h_0 = 20 \\times 9.81 \\times 1.5 = 294.3000\\,\\text{J}', explanation: 'All the energy the test will ever spend is banked at release — the pendulum\u2019s raised position is the account.' },
      { label: 'The follow-through read', formula: 'E_1 = m g h_1 = 20 \\times 9.81 \\times 0.4 = 78.4800\\,\\text{J}', explanation: 'The height the arm reaches AFTER breaking the specimen prices what the fracture left unspent.' },
      { label: 'The absorption', formula: '\\text{absorbed} = E_0 - E_1 = 294.3000 - 78.4800 = 215.8200\\,\\text{J}', explanation: 'Crack initiation at the notch plus crack propagation plus the specimen\u2019s throw — the whole fracture economy in one number.' },
      { label: 'The honest caveat', formula: 'E_1 \\text{ counts windage and vibration too}', explanation: 'A zero-absorption test would still lose a few joules to friction and air; instrumented machines correct for it. The 215.8200 J read is a WORKING number, and its register role is comparative: ductile above, brittle below.' },
    ], result: 'E₀ 294.3000 J in, E₁ 78.4800 J out: the notched specimen absorbed 215.8200 J — ductile on the register\u2019s warm side.' },
    { kind: 'figure', caption: 'The Charpy pendulum: 20 kg released at h₀ = 1.5 m banks 294.3000 J; the swing survives to h₁ = 0.4 m (78.4800 J); the dial reads absorbed = 215.8200 J.', svg: somFF5() },
    { kind: 'para', text: 'One absorbed-energy number is a point; the test\u2019s real lesson is a CURVE. Run Charpy at a ladder of temperatures and BCC steels trace an S: a low plateau (the LOWER SHELF, 10 J on our census — the specimen snaps with bright, flat, cleaved facets and barely bends), a steep transition band, and a high plateau (the UPPER SHELF, 200 J — the specimen tears dimpled around the notch after gross bending). The band\u2019s midpoint region is the ductile-to-brittle transition temperature, and it is a design boundary the way yield is a stress boundary: a structure living below its material\u2019s transition carries a notch with a knife at its throat.' },
    { kind: 'figure', caption: 'The DBTT census: BCC steel\u2019s S-curve from lower shelf 10 J through the shaded transition band to upper shelf 200 J; FCC aluminum\u2019s line stays flat at ~155 J — no transition exists to design against.', svg: somFF6() },
    { kind: 'para', text: 'The crystal structure decides whether the cliff exists at all. BCC iron and its steels have a transition: their yield behavior is temperature-sensitive (thermal activation helps dislocations move, and cold takes the help away), so cold steel loses ductility first at notches. FCC metals — aluminum, copper, nickel — keep slipping at any temperature: the aluminum line on the census is FLAT, every point ductile, no shelf and no cliff. This is why winter-grade structural steel carries specified impact requirements AT SERVICE TEMPERATURE, and why aluminum never has to: the FCC lattice simply does not own a transition band.' },
    { kind: 'callout', tone: 'theorem', title: 'Three tests, three questions, one laboratory', text: 'The tensile test prices the full diagram (all of it, destructively, on one specimen); hardness samples strength locally, fast, near-non-destructively (many readings, no geometry); impact prices rate and notch sensitivity (the one axis a slow pull cannot see). No single test covers the trio — that is why the laboratory keeps all three, and why exam syllabi name them in one line.' },
    { kind: 'formula', name: 'The machine-to-material conversion', latex: '\\sigma = F/A_0,\\quad \\varepsilon = \\Delta/L_0', note: '÷A₀ = 78.5398 mm², ÷L₀ = 50 mm on the witness specimen; the analyst draws the diagram.' },
    { kind: 'formula', name: 'Brinell hardness', latex: '\\text{HBW} = \\frac{2P}{\\pi D\\left(D - \\sqrt{D^2 - d^2}\\right)}', note: 'The register read: P 3000, D 10, d 4.00 → 228.7671.' },
    { kind: 'formula', name: 'The hardness-strength heuristic', latex: '\\sigma_u \\approx 3.45 \\times \\text{HBW}', note: 'Steels, MPa vs dimensionless HBW; HBW 200 → 690.0; σ_u 400 → HBW 115.9420; ± a few percent.' },
    { kind: 'formula', name: 'Charpy absorbed energy', latex: 'K_{\\text{abs}} = m g (h_0 - h_1)', note: 'The register read: 20 × 9.81 × (1.5 − 0.4) = 215.8200 J.' },
    { kind: 'example', title: 'The specimen census, read on the machine scale', steps: [
      'Split: the register\u2019s three census points back-converted to what the load cell and crosshead actually felt.',
      'Take the geometry: A₀ = 78.5398 mm², L₀ = 50 mm.',
      'Compute the yield force: F_y = 250.0000 × 78.5398 = 19634.9541 N = 19.6350 kN.',
      'Compute the ultimate force: F_u = 400.0000 × 78.5398 = 31415.9265 N = 31.4159 kN, at Δ = 0.18 × 50 = 9.0 mm.',
      'Check the fracture force: F_f = 320 × 78.5398 = 25132.736 N = 25.1327 kN — below the ultimate, because the neck has shed area.',
      'Hence, the machine\u2019s record peaks at 31.4159 kN and dies at 25.1327 kN; every MPa in the register is a force the cell can feel.'],
      answer: 'F_y = 19.6350 kN; F_u = 31.4159 kN at Δ 9.0 mm; F_f = 25.1327 kN.' },
    { kind: 'example', title: 'Two instruments, one elastic slope', steps: [
      'Split: seat E = 200 GPa on the witness steel and show why only one instrument can do it.',
      'Take the elastic read: at the proportional limit (0.0011), the 50 mm gauge has stretched Δ = 0.0011 × 50 = 0.055 mm — the extensometer\u2019s leg.',
      'Compute the crosshead\u2019s problem: a load train with even 0.3 mm of compliance reports Δ_read = 0.055 + 0.300 = 0.355 mm at the same load.',
      'Now, the corrupted slope: E = σ/ε_read = 220/(0.355/50) = 31000 MPa — a THIRD of the true 200000, and the report looks perfectly plausible.',
      'Check the far end: at the plateau Δ = 0.75 mm, the same 0.3 mm compliance is 40% of the read — still distorting; past Δ = 15 mm of machine travel it is under 2%: the crosshead becomes honest late.',
      'Hence, the extensometer owns the elastic zone; the crosshead owns the plateau and beyond; the honest diagram is stitched from both.'],
      answer: 'Extensometer: 0.055 mm seats E = 200000 MPa; a 0.3 mm compliance would price E ≈ 31000 MPa — the instrument choice is the result.' },
    { kind: 'example', title: 'Reading σ_u off a hardness report', steps: [
      'Split: the heuristic runs both directions — strength predicts hardness and hardness predicts strength.',
      'Take the forward read: HBW 200 → σ_u = 3.45 × 200 = 690.0 MPa.',
      'Compute the inverse read: the register steel, σ_u = 400.0000 MPa → HBW = 400/3.45 = 115.9420.',
      'Now, the sanity seat: a part that should read HBW ~ 116 measuring HBW ~ 228 has DOUBLE the surface hardness — either the heat treatment overcooked it or the tensile coupon came from a different batch; the discrepancy is the audit\u2019s product.',
      'Check the band: the 3.45 multiplier is a working rule for steels with a few-percent scatter (the next exercise prices one miss at 2.9688%) — quote heuristic results as ≈, never as spec.',
      'Hence, one Brinell read in ten seconds prices the tensile strength within a few percent — the cheapest strength audit in the laboratory.'],
      answer: 'HBW 200 → σ_u ≈ 690.0 MPa; σ_u 400.0000 → HBW ≈ 115.9420; discrepancies audit the heat treatment.' },
    { kind: 'example', title: 'The heuristic miss, priced honestly', steps: [
      'Split: a steel reads HBW 180; its measured σ_u is 640 MPa. How honest is the heuristic?',
      'Take the prediction: σ_u_pred = 3.45 × 180 = 621.0000 MPa.',
      'Compute the miss: (640 − 621.0)/640 × 100 = 2.9688% — the heuristic UNDERpredicts here.',
      'Now, the read: under three percent on a one-line conversion is excellent for design work, but the sign matters — hard-alloyed steels often run ABOVE the heuristic line.',
      'Check the discipline: quote 621.0 MPa as an estimate, verify with a tensile coupon when the number becomes a spec, and record BOTH readings — the pair is the heuristic\u2019s calibration.',
      'Hence, the heuristic earns its drawer space: fast, honest to ~3%, and self-auditing the moment a coupon exists.'],
      answer: 'Predicted 621.0000 MPa, measured 640: miss 2.9688% — quote the heuristic as ≈ and audit against coupons.' },
    { kind: 'quiz', title: 'Check the laboratory', items: [
      { q: 'What does the universal testing machine\u2019s own record consist of?',
        options: ['stress against strain, computed on-line', 'force against crosshead displacement', 'true stress against true strain', 'hardness against depth', 'nothing raw — the analyst records the diagram directly'],
        answer: 1,
        explain: 'The machine records F (load cell) against Δ (crosshead motion); σ and ε exist only after the analyst divides out A₀ and L₀. The machine has no stress sensor — that conversion is the whole first half of this lesson.' },
      { q: 'Why must the elastic slope E be seated with the extensometer rather than the crosshead?',
        options: ['the extensometer samples faster', 'the crosshead\u2019s displacement includes load-train compliance, which inflates the strain and dilutes the slope', 'the extensometer measures force more accurately than the load cell', 'the gauge length shortens during the test', 'either works — both return exactly 200 GPa'],
        answer: 1,
        explain: 'The elastic stretch is 0.055 mm on the 50 mm gauge; a few tenths of a millimeter of frame give rides invisibly inside any crosshead read. The extensometer clips onto the gauge itself, excluding the machine\u2019s compliance — that is the 0.055 mm leg\u2019s whole job.' },
      { q: 'The pinned Brinell read — P = 3000 kgf, D = 10 mm ball, optical chord d = 4.00 mm — gives HBW =',
        options: ['428.7671', '228.7671', '345.0000', '115.9420', '225.0000'],
        answer: 1,
        explain: 'HBW = 2P/(πD(D − √(D² − d²))) = 6000/(π × 10 × (10 − √84)) = 228.7671. Option D is the INVERSE heuristic read (400/3.45), option E the HRC-HBW pair anchor, option A a square-root slip.' },
      { q: 'The Charpy census (m = 20 kg, h₀ = 1.5 m, h₁ = 0.4 m): the specimen\u2019s absorbed energy is',
        options: ['294.3000 J', '78.4800 J', '372.7800 J', '215.8200 J', '196.2000 J'],
        answer: 3,
        explain: 'Absorbed = E₀ − E₁ = mgh₀ − mgh₁ = 294.3000 − 78.4800 = 215.8200 J. Option A is the release bank alone, option B the follow-through, option C the (nonsense) sum, option E forgets the 9.81.' },
      { q: 'Which metal carries NO ductile-to-brittle transition on the impact-energy census?',
        options: ['low-carbon structural steel (BCC)', 'molybdenum (BCC)', 'tungsten (BCC)', 'magnesium (HCP)', 'aluminum (FCC)'],
        answer: 4,
        explain: 'FCC metals slip at any temperature — aluminum\u2019s Charpy line is flat, no shelf and no cliff. The BCC metals trace the full S-curve between shelves; HCP magnesium shows temperature sensitivity too. The lattice decides: FCC never transitions.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'At first yield the load cell reads F = 19.6350 kN on the witness specimen (A₀ = 78.5398 mm²). Convert to MPa and name the register line it lands on.',
          solution: ['Split: the machine-to-material bridge, one division.',
            'Take σ = F/A₀ = 19634.9541 N / 78.5398 mm².',
            'Compute σ = 250.0000 MPa.',
            'Check against the register: that is the YIELD line — the plateau\u2019s level.',
            'Hence, the cell\u2019s 19.6350 kN is the material\u2019s 250.0000 MPa wearing the specimen\u2019s geometry.'],
          answer: 'σ = 250.0000 MPa — the register\u2019s yield plateau.' },
        { q: 'The plateau ends when the crosshead has traveled Δ = 0.75 mm on the 50 mm gauge. Compute the plateau\u2019s end strain and compare with the register.',
          solution: ['Split: the displacement-to-strain division.',
            'Take ε = Δ/L₀ = 0.75/50.',
            'Compute ε = 0.0150.',
            'Check the register: the plateau runs ε 0.00125 → 0.015 — the read lands on the plateau\u2019s end.',
            'Hence, machine-scale honesty here: 0.75 mm dwarfs any load-train give.'],
          answer: 'ε = 0.0150 — the register plateau\u2019s end.' },
        { q: 'A 20 kg Charpy hammer releases at h₀ = 1.5 m and follow-throughs at h₁ = 0.4 m. Compute E₀, E₁ and the absorbed energy.',
          solution: ['Split: the energy ladder, two heights in, one number out.',
            'Take E₀ = mgh₀ = 20 × 9.81 × 1.5 = 294.3000 J.',
            'Compute E₁ = mgh₁ = 20 × 9.81 × 0.4 = 78.4800 J.',
            'Now, the absorption: 294.3000 − 78.4800 = 215.8200 J.',
            'Check the register: a warm-side ductile read — the specimen bent and tore before it broke.',
            'Hence, absorbed = 215.8200 J, the pendulum\u2019s whole story in one subtraction.'],
          answer: 'E₀ = 294.3000 J; E₁ = 78.4800 J; absorbed = 215.8200 J.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Thin sheet: the Brinell variant — P = 500 kgf on a D = 2.5 mm ball, optical chord d = 1.05 mm. Compute HBW.',
          solution: ['Split: the same formula, light-load geometry.',
            'Take D² − d² = 6.25 − 1.1025 = 5.1475, √5.1475 = 2.268810.',
            'Compute the denominator: π × 2.5 × (2.5 − 2.268810) = π × 2.5 × 0.231190.',
            'Now, HBW = 2 × 500 / 1.815697 = 550.7336.',
            'Check the scale: a much harder READ than the register steel\u2019s 228.7671 — thin stock, light ball, small chord.',
            'Hence, HBW = 550.7336 (engine truth at the pinned rounding).'],
          answer: 'HBW = 550.7336.',
          figures: [{ caption: 'The Brinell variant ladder: inputs P 500 kgf, D 2.5, d 1.05 through the formula to HBW 550.7336 (engine truth).', svg: somFS1() }] },
        { q: 'The Charpy variant: m = 25 kg, h₀ = 1.2 m, h₁ = 0.5 m. Compute E₀, E₁ and the absorbed energy.',
          solution: ['Split: the ladder on the variant census.',
            'Take E₀ = 25 × 9.81 × 1.2 = 294.3000 J.',
            'Compute E₁ = 25 × 9.81 × 0.5 = 122.6250 J.',
            'Now, the absorption: 294.3000 − 122.6250 = 171.6750 J.',
            'Check the comparison: less than the register\u2019s 215.8200 J — the variant specimen ate less of the swing.',
            'Hence, absorbed = 171.6750 J.'],
          answer: 'E₀ = 294.3000 J; E₁ = 122.6250 J; absorbed = 171.6750 J.',
          figures: [{ caption: 'The Charpy variant ladder: E₀ 294.3000 J in, E₁ 122.6250 J out, absorbed 171.6750 J.', svg: somFS2() }] },
        { q: 'A hardness report reads HBW 200. Estimate σ_u with the heuristic and state the rule\u2019s standing.',
          solution: ['Split: the heuristic\u2019s forward read.',
            'Take σ_u ≈ 3.45 × HBW.',
            'Compute σ_u ≈ 3.45 × 200 = 690.0 MPa.',
            'Now, the standing: a working rule for steels, ± a few percent — quote as an estimate, spec it only with a coupon.',
            'Check the plausibility: 690 MPa is a medium-carbon quenched-and-tempered steel\u2019s territory, consistent with HBW 200.',
            'Hence, σ_u ≈ 690.0 MPa, honest to the heuristic\u2019s band.'],
          answer: 'σ_u ≈ 690.0 MPa (heuristic, ± a few percent).' },
      ] },
      { level: 'L3', questions: [
        { q: 'The register steel carries σ_u = 400.0000 MPa. Predict its Brinell number with the heuristic.',
          solution: ['Split: the inverse heuristic read.',
            'Take HBW ≈ σ_u/3.45.',
            'Compute HBW = 400/3.45 = 115.9420.',
            'Check the pair: this sits below the HRC ~ 20 / HBW ~ 225 anchor — a low-hardness structural steel, as the register\u2019s 400 MPa suggests.',
            'Hence, the register steel should read HBW ≈ 115.9420 on a Brinell report.'],
          answer: 'HBW ≈ 115.9420.' },
        { q: 'The machine\u2019s record peaks at F = 31.4159 kN when the crosshead has traveled Δ = 9.0 mm. Convert BOTH to material units and verify against the register.',
          solution: ['Split: the two divisions, then the cross-check.',
            'Take σ_u = 31415.9265 N / 78.5398 mm² = 400.0000 MPa.',
            'Compute ε_u = 9.0/50 = 0.1800.',
            'Now, the cross-check: the register places σ_u = 400.0000 at ε_u = 0.18 — the machine\u2019s peak IS the register\u2019s ultimate, exactly seated.',
            'Check the meaning: the conversion recovered both coordinates of the curve\u2019s summit from raw machine units.',
            'Hence, 400.0000 MPa at ε 0.1800 — the record and the register agree.'],
          answer: 'σ_u = 400.0000 MPa at ε_u = 0.1800 — the register\u2019s summit, seated.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A steel reads HBW 180 while its tensile coupon measures σ_u = 640 MPa. Price the heuristic\u2019s miss.',
          solution: ['Split: predict, measure, subtract.',
            'Take the prediction: σ_u_pred = 3.45 × 180 = 621.0000 MPa.',
            'Compute the miss: (640 − 621.0)/640 × 100 = 2.9688%.',
            'Now, the sign: the heuristic UNDERpredicted — alloyed steels often run above the 3.45 line.',
            'Check the discipline: under 3% is fine for estimates; the coupon is the spec, the heuristic is the audit.',
            'Hence, miss = 2.9688%, under-prediction, recorded as the pair (621.0000, 640).'],
          answer: 'Predicted 621.0000 vs measured 640: miss 2.9688% (heuristic low).' },
        { q: 'The register\u2019s fracture point is (ε 0.25, σ 320 MPa). Back-convert the force the load cell feels at fracture, and explain why it sits below the ultimate\u2019s 31.4159 kN.',
          solution: ['Split: one multiplication, one physical reason.',
            'Take F_f = σ_f × A₀ = 320 × 78.5398 = 25132.736 N.',
            'Compute F_f = 25.1327 kN.',
            'Now, the reason: ENGINEERING stress divides by the ORIGINAL area A₀; past the ultimate the neck concentrates the deformation while the load falls — the cell reads the falling force, not the neck\u2019s local stress.',
            'Check with 2.1: the TRUE stress at the neck keeps rising to fracture; the engineering record falls. Both are honest about different questions.',
            'Hence, F_f = 25.1327 kN — the record\u2019s last number, 6.2832 kN below the peak.'],
          answer: 'F_f = 25.1327 kN — below the 31.4159 kN peak because the neck sheds load while true stress rises.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Explain, with the 0.055 mm number, why a crosshead-scale instrument cannot seat the elastic slope — and what specifically goes wrong with E when someone tries.',
          solution: ['Split: the magnitude argument, then the corrupted slope.',
            'Take the elastic read: at the proportional limit, Δ = 0.0011 × 50 = 0.055 mm — a twentieth of a millimeter on the gauge.',
            'Now, the machine\u2019s reality: the load train (frame columns, grip seats, load-cell flexures) carries its own elastic give, routinely tenths of a millimeter at these loads.',
            'Compute the corruption: with 0.3 mm compliance inside the read, ε_read = (0.055 + 0.300)/50 = 0.0071 instead of 0.0011 — six times too big.',
            'Take the consequence: E = σ/ε_read prices 220/0.0071 ≈ 31000 MPa — a THIRD of 200000, and the error points one way only (low), which is the tell.',
            'Hence, the extensometer exists precisely because 0.055 mm is smaller than a machine\u2019s honesty; gauge-clipped arms exclude the frame, and E comes out 200000.'],
          answer: 'The elastic Δ is 0.055 mm — below machine-scale honesty; compliance inflates ε and prices E at ~1/3 of 200000 MPa. Only the gauge-clipped extensometer seats the slope.' },
        { q: 'The DBTT essay: why did riveted and welded ships crack in winter waters, and what did the Charpy curve contribute to the fix?',
          solution: ['Split: the material fact, the service condition, the design response.',
            'Take the material fact: ship-plate steels are BCC — they trace the Charpy S-curve, from 200 J ductile to 10 J brittle across a transition band.',
            'Now, the service condition: North Atlantic winters put hull plates BELOW their transition temperature, where a already-notched detail (a square hatch corner, a weld defect) could initiate a cleavage crack that ran meters in seconds.',
            'Check the history: the World War II Liberty-ship fractures — hulls snapping at the deck in cold seas — were the twentieth century\u2019s most expensive materials lesson; the metallurgical investigation pinned notch-brittleness at low temperature.',
            'Take the Charpy\u2019s contribution: the test prices the transition — so the fix specified impact energy AT SERVICE TEMPERATURE (steels selected whose shelf sits below the coldest sea), plus crack-arresting details (rounded corners, tear straps).',
            'Hence, the DBTT curve turned a mystery into a specification: run Charpy at temperature, choose steel by shelf, design the notch out.'],
          answer: 'BCC hull steel below its transition temperature lost its shelf energy (200 → 10 J), so notches became running cracks in cold seas; Charpy curves at service temperature turned the fix into a specification.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The complementarity essay: the tensile test, the hardness test and the impact test each answer a question the other two cannot. State the three questions, the cost of each answer, and why the laboratory keeps all three.',
          solution: ['Split: three questions, three costs, one bench.',
            'Take the tensile test: it prices the FULL diagram — E, yield, hardening, ultimate, ductility, fracture — the only test that sees the whole σ-ε story; cost: destructive, one specimen, geometry-dependent machining, minutes of machine time.',
            'Now, the hardness test: it samples strength locally, in seconds, near-non-destructively — the part survives; cost: a surface property, one heuristic conversion to σ_u, blind to everything but indentation resistance.',
            'Take the impact test: it prices rate and notch sensitivity — the energy a CRACKED, FAST-loaded specimen absorbs, the one axis a slow pull never sees; cost: destructive, comparative (a working number, not a material constant), and temperature-dependent for BCC.',
            'Check the coverage: hardness audits a heat treatment on the finished part; impact audits winter service; tensile audits the design stress. No pair covers the trio.',
            'So, the honest close: the laboratory keeps all three because the three questions — HOW STRONG, HOW HARD, HOW BRITTLE — are different questions wearing different instruments, and design needs all three answers.'],
          answer: 'Tensile: the full diagram, destructive, minutes. Hardness: local strength in seconds, non-destructive, heuristic. Impact: rate + notch energy, comparative, temperature-set. Three different questions; design needs all three.' },
      ] },
    ] },
    { kind: 'para', text: 'One more honesty layer sits under every number this lesson quoted: calibration. The load cell’s kilonewtons trace to deadweights and proving rings, and its class admits an error band — a good cell is ±1% or better. That band rides EVERY conversion in this lesson: the yield read 250.0000 MPa is really 250.0000 ± 2.5 MPa (one percent of 250), the ultimate 400.0000 ± 4.0 MPa, the Charpy bank 294.3000 ± 2.9430 J. The heuristic’s few-percent band stacks ON TOP of the cell’s band, which is why its honest total error is quoted at ~3-4% and why a 2.9688% miss against a measured coupon is, in context, the heuristic performing exactly as advertised.' },
    { kind: 'derivation', title: 'The calibration band, carried through a read', statement: 'An instrument class is a promise about worst-case error; propagate it through the conversion once and the quoted number gains its honest ±.', steps: [
      { label: 'The cell\u2019s promise', formula: '\\pm 1\\% \\text{ of read}', explanation: 'A ±1% load cell: every kilonewton it reports is true within one part in a hundred — the class plate on the instrument is the certificate.' },
      { label: 'The yield read\u2019s band', formula: '250.0000 \\times 0.01 = 2.5\\,\\text{MPa}', explanation: 'The 19.6350 kN yield read converts to 250.0000 MPa carrying a ±2.5 MPa band — area uncertainty adds a little, so the honest quote is ± a few MPa.' },
      { label: 'The ultimate read\u2019s band', formula: '400.0000 \\times 0.01 = 4.0\\,\\text{MPa}', explanation: 'Same one percent at the higher stress: 400.0000 ± 4.0 MPa. Bands SCALE with the reading — quoting one significant figure too many on a tensile report is a calibration lie.' },
      { label: 'The design takeaway', formula: '\\sigma_{\\text{report}} = 400.0 \\pm 4.0 + \\text{heuristic}', explanation: 'Chain the bands when numbers stack: a hardness-estimated 690.0 MPa inherits the heuristic\u2019s ~3% on top of the cell\u2019s 1% — estimate honestly or test directly.' },
    ], result: '±1% instruments make every read a band: 250.0000 ± 2.5, 400.0000 ± 4.0, and stacked estimates wider still — quote the band or quote nothing.' },
    { kind: 'callout', tone: 'warn', title: 'The rate ladder ties the three tests together', text: 'The tensile test loads at roughly a strain rate of 0.0017 per second (a 5 mm/min crosshead on the 50 mm gauge — arithmetic: 5/50 = 0.1 per minute = 0.001667 per second); the Charpy pendulum loads in milliseconds, a ladder of a million. Measured strength CLIMBS with rate — which is exactly why the impact test needs its own machine and why a yield spec is meaningless without its rate. The register’s numbers are quasi-static reads; the Charpy shelf is the fast-rate truth.' },
    { kind: 'para', text: 'And a closing instrument note: the gauge length itself is a choice. Our L₀ = 50 mm is the common round-bar standard; a shorter gauge concentrates localization sooner (elongation percentages measured on different gauges are not comparable — the 25 mm read inflates against the 50 mm read on the same material, which is why the register quotes elongation 25.0% only with its gauge). Longer gauges average, shorter gauges zoom — pick one, report it, and keep every percentage you quote on that ruler. The laboratory’s honesty is a chain: calibrated cell, clipped extensometer, declared gauge, and an analyst who writes the bands down.' },
    { kind: 'callout', tone: 'historical', title: 'Paris 1900 and the ships that taught the cliff', text: 'Johan August Brinell presented his ball-indent hardness tester at the 1900 Paris World Exhibition — the scale still carries his initials (HBW, Hardness Brinell Wolfram-carbide, for the modern carbide balls). Georges Charpy published his notched-bar pendulum in 1901, giving fracture a reproducible number. Half a century later the two instruments met in the shipyards: the World War II Liberty ships that cracked in cold North Atlantic waters were investigated with Charpy curves, and the ductile-to-brittle transition — this lesson\u2019s S-curve — entered the design codes. A hardness number from 1900 and a pendulum from 1901 turned a fleet-killer into a specification.' },
    { kind: 'para', text: 'The laboratory closes the chapter\u2019s middle arc. The UTM drew the register; the extensometer seated its slope; the hardness testers price its strength in seconds; the pendulum prices its cliff. What remains is the question all four instruments were really asking: what does the material DO with the work the load spends on it — how much comes back as elastic recovery, how much stays as permanent set, and what that split does to design. Lesson 2.4 opens the ledger.' },
  ],
}
