import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som201 — seat 2.1 'The Stress-Strain Diagram, Read Honestly' (ENG RUN 22).
 * Every number rides the 100 GREEN pins of scripts/pin_check_sm2.py at the
 * pinned rounding exactly (W1 the handoff rod re-read as STRAIN: eps 0.001000,
 * delta 2.000 mm, 1000 µε; W2 the specimen d0 = 10 mm -> A0 = 78.5398 mm²,
 * L0 = 50 mm, F_y = 19634.9541 N = 19.6350 kN, F_u = 31415.9265 N = 31.4159
 * kN, plateau-end delta 0.75 mm, ultimate delta 9.0 mm, fracture delta
 * 12.5 mm; W3 the register census: prop limit (0.0011, 220.0000), yield
 * 250.0000, sigma(0.02) 330, sigma(0.05) 380, sigma(0.10) 395, sigma_u 400
 * at 0.18, fracture (0.25, 320), elongation 25.0%, R.A. 45.0% (A_f 43.2);
 * W4 the 0.2% offset: eps = 0.002 + 250/200000 = 0.003250; W5 the true
 * bridge: (0.02 -> 336.6000, 0.0198026), (0.05 -> 399.0000, 0.0487902),
 * (0.10 -> 434.5000, 0.0953102), (0.18 -> 472.0000, 0.1655144); W6 the
 * brittle pole: cast iron E 100 GPa, 150.0000 MPa at eps 0.001500,
 * compression 600.0000 = 4×; plus the pinned variants E1 eps 0.0005 /
 * sigma 100.0000 / F 25.0000 kN, E2 A0 122.7185 / F_y 29452.4382 N /
 * F_u 46633.0241 N / delta_f 11.0 mm / A_f 73.6311 mm², E3 offset eps
 * 0.0055714 on aluminum, E4 (434.5000, 0.0953102), E5 R.A. 41.4310%).
 * Helper family somD (stems somD, c201, f201), palette c201 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register read live from the LC catdir TOC (2.2 normal strain under axial
 * loading, 2.3 stress-strain diagram, 2.4 true stress and true strain,
 * 2.6 elastic versus plastic behavior) + NPTEL IITKGP Analysis of Strain
 * arc + MIT 2.001 (SOURCE_LOG eng-sm-ch02-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c201 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f201 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somDTxt = (x: number, y: number, s: string, size = 13, color = c201.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f201}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somDLine = (x1: number, y1: number, x2: number, y2: number, color = c201.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somDRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somDCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somDDot = (x: number, y: number, color = c201.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somDPoly = (pts: [number, number][], color = c201.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somDArrow = (x1: number, y1: number, x2: number, y2: number, color = c201.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somDLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* the register's sigma(eps) — the chapter's own tabulated curve, computed
 * exactly as pin_check_sm2.py computes it (piecewise: elastic to 0.0011,
 * plateau 250 to 0.015, hardening table, fracture 320). */
const sigmaAt = (eps: number): number => {
  if (eps <= 0.0011) return 200000 * eps
  if (eps <= 0.015) return 250
  const TAB: [number, number][] = [[0.015, 250], [0.02, 330], [0.05, 380], [0.1, 395], [0.18, 400]]
  for (let i = 0; i < TAB.length - 1; i++) {
    const [e1, s1] = TAB[i]; const [e2, s2] = TAB[i + 1]
    if (e1 <= eps && eps <= e2) return s1 + ((s2 - s1) * (eps - e1)) / (e2 - e1)
  }
  return 320
}

/* F1 — the specimen before/after: d0 10, L0 50 with the delta readouts. */
const somDF1 = (): string => {
  const parts: string[] = []
  const bx = 120, by = 90, bh = 28
  parts.push(somDRect(bx, by, 150, bh, c201.panel, c201.ink, 2, 4))
  parts.push(somDLine(bx + 40, by - 6, bx + 40, by + bh + 6, c201.sep, 1.4, '4 4'))
  parts.push(somDLine(bx + 110, by - 6, bx + 110, by + bh + 6, c201.sep, 1.4, '4 4'))
  parts.push(somDTxt(bx + 75, by - 12, 'gauge L₀ = 50 mm', 11.5, c201.tealInk))
  parts.push(somDArrow(bx - 44, by + bh / 2, bx - 8, by + bh / 2, c201.green, 3))
  parts.push(somDArrow(bx + 194, by + bh / 2, bx + 158, by + bh / 2, c201.green, 3))
  parts.push(somDTxt(bx + 75, by + bh / 2 + 5, 'd₀ = 10 mm', 11, c201.ink, 'middle', '700'))
  parts.push(somDTxt(bx + 75, by + bh + 22, 'A₀ = π·10²/4 = 78.5398 mm²', 11.5, c201.ink))
  const bx2 = 400
  parts.push(somDRect(bx2, by - 10, 150, bh + 6, c201.panel, c201.red, 2, 4))
  parts.push(somDArrow(bx2 - 40, by + bh / 2 - 5, bx2 - 6, by + bh / 2 - 5, c201.red, 3))
  parts.push(somDArrow(bx2 + 190, by + bh / 2 - 5, bx2 + 156, by + bh / 2 - 5, c201.red, 3))
  parts.push(somDTxt(bx2 + 75, by + bh / 2 + 4, 'stretched (necked at u)', 10.5, c201.red, 'middle', '700'))
  parts.push(somDTxt(bx2 + 75, by + bh + 26, 'δ grows: 0.75 → 9.0 → 12.5 mm', 11.5, c201.ink))
  parts.push(somDRect(70, 210, 500, 52, c201.white, c201.sep, 1.4, 8))
  parts.push(somDTxt(320, 232, 'the machine records F and δ; the analyst divides:', 12, c201.ink, 'middle', '700'))
  parts.push(somDTxt(320, 252, 'σ = F/A₀ (78.5398 mm²) and ε = δ/L₀ (50 mm)', 12, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(320, 30, 'the tensile specimen and its two divisions', 13.5, c201.ink, 'middle', '700'))
  return somDSvg(560, 290, 'The tensile specimen: 10 mm diameter, 50 mm gauge length, stretched state with delta readouts 0.75, 9.0 and 12.5 mm', parts)
}

/* F2 — the hero: the full register diagram (computed), p/y/u/f badges. */
const somDF2 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 300, x1 = 520, yTop = 46
  const X = (e: number) => x0 + (e / 0.26) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 420) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  const seg: [number, number][] = []
  for (let e = 0; e <= 0.0011 + 1e-9; e += 0.00005) seg.push([X(e), Y(sigmaAt(e))])
  seg.push([X(0.0011), Y(220)])
  seg.push([X(0.00125), Y(250)])
  for (const e of [0.005, 0.01, 0.015, 0.02, 0.05, 0.1, 0.14, 0.18]) seg.push([X(e), Y(sigmaAt(e))])
  seg.push([X(0.25), Y(320)])
  parts.push(somDPoly(seg, c201.green, 3.5))
  const badge = (e: number, s: number, lab: string, col: string, dx = 0, dy = -14) => {
    parts.push(somDCirc(X(e) + dx, Y(s) + dy - 6, 10.5, c201.white, col, 2.2))
    parts.push(somDTxt(X(e) + dx, Y(s) + dy - 2, lab, 10.5, c201.ink, 'middle', '700'))
    parts.push(somDDot(X(e), Y(s), col, 5))
  }
  badge(0.0011, 220, 'p', c201.amber, -16, -10)
  badge(0.00125, 250, 'y', c201.orange, 14, -16)
  badge(0.18, 400, 'u', c201.red, -14, -16)
  badge(0.25, 320, 'f', c201.ink, 0, -18)
  parts.push(somDTxt(X(0.0011) - 24, Y(220) + 24, '220.0000 @ 0.0011', 10.5, c201.amber, 'end'))
  parts.push(somDTxt(X(0.00125) + 18, Y(250) + 22, 'yield 250.0000', 10.5, c201.orange, 'start'))
  parts.push(somDTxt(X(0.18) - 20, Y(400) - 30, 'σᵤ 400.0000 @ 0.18', 10.5, c201.red, 'end'))
  parts.push(somDTxt(X(0.25), Y(320) - 30, 'fracture 320 @ 0.25', 10.5, c201.ink, 'middle'))
  parts.push(somDTxt(x0 + 55, y0 - 40, 'E = 200 GPa', 12, c201.green, 'start', '700'))
  for (const e of [0.05, 0.1, 0.15, 0.2, 0.25]) {
    parts.push(somDLine(X(e), y0, X(e), y0 + 5, c201.ink, 1.5))
    parts.push(somDTxt(X(e), y0 + 20, (e * 100).toFixed(0), 10.5, c201.mid))
  }
  parts.push(somDTxt((x0 + x1) / 2, y0 + 40, 'strain ε (×10⁻², dimensionless)', 12, c201.ink))
  for (const s of [100, 200, 300, 400]) {
    parts.push(somDLine(x0 - 5, Y(s), x0, Y(s), c201.ink, 1.5))
    parts.push(somDTxt(x0 - 12, Y(s) + 4, String(s), 10.5, c201.mid, 'end'))
  }
  parts.push(somDTxt(x0 - 34, (y0 + yTop) / 2, 'σ (MPa)', 12.5, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 30, 'the register — our own tabulated ductile-steel curve', 13.5, c201.ink, 'middle', '700'))
  return somDSvg(560, 350, 'The full stress-strain register: elastic line to proportional limit, yield plateau, strain hardening to ultimate 400 MPa at 0.18, drop to fracture', parts)
}

/* F3 — the 0.2% offset construction: elastic line + offset line + crossing
 * at (0.003250, 250). */
const somDF3 = (): string => {
  const parts: string[] = []
  const x0 = 80, y0 = 280, x1 = 500, yTop = 50
  const X = (e: number) => x0 + (e / 0.006) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 300) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  parts.push(somDLine(x0, y0, X(0.0045), Y(270), c201.green, 3.5))
  parts.push(somDPoly([[X(0.0035), Y(280)], [X(0.006), Y(286)]], c201.teal, 3))
  parts.push(somDLine(X(0.002), Y(0), X(0.002), y0, c201.sep, 1.4, '4 4'))
  parts.push(somDLine(x0, Y(0.002 * 200000), X(0.002), Y(0.002 * 200000), c201.sep, 1.4, '4 4'))
  parts.push(somDLine(X(0.002), Y(0), X(0.002 + 0.004), Y(0.002 * 200000 + 0.004 * 200000), c201.orange, 3, '8 5'))
  parts.push(somDDot(X(0.00325), Y(250), c201.red, 6))
  parts.push(somDTxt(X(0.00325) + 14, Y(250) - 12, 'the crossing: (0.003250, 250.0000)', 11.5, c201.red, 'start'))
  parts.push(somDTxt(X(0.002), y0 + 20, '0.002', 10.5, c201.mid))
  parts.push(somDTxt(X(0.002) + 8, Y(0) - 40, 'the 0.2% offset band', 10.5, c201.tealInk, 'start'))
  parts.push(somDTxt(X(0.0011), Y(110) + 60, 'elastic line, slope E = 200 GPa', 11.5, c201.green, 'middle', '700'))
  parts.push(somDTxt(X(0.004), Y(430), 'offset line σ = 200000(ε − 0.002)', 11.5, c201.orange, 'start'))
  for (const e of [0.001, 0.002, 0.003, 0.004, 0.005]) {
    parts.push(somDLine(X(e), y0, X(e), y0 + 5, c201.ink, 1.5))
    parts.push(somDTxt(X(e), y0 + 20, e.toFixed(3), 10, c201.mid))
  }
  parts.push(somDTxt((x0 + x1) / 2, y0 + 42, 'strain ε (dimensionless)', 12, c201.ink))
  parts.push(somDTxt(x0 - 28, (y0 + yTop) / 2, 'σ (MPa)', 12, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 28, 'the 0.2% offset construction — a yield for soft knees', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 330, 'Offset construction: elastic line, parallel offset line shifted 0.002, crossing marked at epsilon 0.003250 and 250 MPa', parts)
}

/* F4 — true vs engineering curves (computed) with the necking boundary. */
const somDF4 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 290, x1 = 510, yTop = 46
  const X = (e: number) => x0 + (e / 0.20) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 500) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  const eng: [number, number][] = []
  for (const e of [0, 0.001, 0.0011, 0.00125, 0.005, 0.01, 0.015, 0.02, 0.05, 0.1, 0.14, 0.18]) eng.push([X(e), Y(sigmaAt(e))])
  parts.push(somDPoly(eng, c201.green, 3.5))
  const tru: [number, number][] = []
  for (const e of [0, 0.001, 0.0011, 0.00125, 0.005, 0.01, 0.015, 0.02, 0.05, 0.1, 0.14, 0.18]) tru.push([X(e), Y(sigmaAt(e) * (1 + e))])
  parts.push(somDPoly(tru, c201.orange, 3.5))
  parts.push(somDDot(X(0.1), Y(sigmaAt(0.1)), c201.green, 4.5))
  parts.push(somDDot(X(0.1), Y(sigmaAt(0.1) * 1.1), c201.orange, 4.5))
  parts.push(somDTxt(X(0.1) + 10, Y(sigmaAt(0.1) * 1.1) - 12, 'at 0.10: 395.0000 eng vs 434.5000 true', 11, c201.tealInk, 'start'))
  parts.push(somDLine(X(0.18), y0, X(0.18), yTop, c201.red, 1.6, '5 4'))
  parts.push(somDDot(X(0.18), Y(400), c201.red, 5))
  parts.push(somDDot(X(0.18), Y(472), c201.red, 5))
  parts.push(somDTxt(X(0.18) + 10, Y(472), 'true 472.0000 @ 0.18', 11, c201.red, 'start'))
  parts.push(somDTxt(X(0.18) + 10, Y(472) + 18, 'bridge invalid past here', 10.5, c201.mid, 'start'))
  parts.push(somDTxt(X(0.05), Y(400), 'engineering σ(ε)', 11.5, c201.green, 'start', '700'))
  parts.push(somDTxt(X(0.05), Y(400) + 22, 'true σ(1+ε)', 11.5, c201.orange, 'start', '700'))
  for (const e of [0.05, 0.1, 0.15]) {
    parts.push(somDLine(X(e), y0, X(e), y0 + 5, c201.ink, 1.5))
    parts.push(somDTxt(X(e), y0 + 20, (e * 100).toFixed(0), 10, c201.mid))
  }
  parts.push(somDTxt((x0 + x1) / 2, y0 + 42, 'strain ε (×10⁻²)', 12, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 28, 'true vs engineering — the (1+ε) multiplier, computed', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 340, 'True versus engineering curves on the register: true rides above, 434.5 versus 395 at strain 0.10, bridge boundary at 0.18', parts)
}

/* F5 — the cup-cone fracture face: the necked waist + the 45° shear lip. */
const somDF5 = (): string => {
  const parts: string[] = []
  const cx = 160, cy = 120
  parts.push(somDRect(cx - 120, cy - 26, 90, 52, c201.panel, c201.ink, 2, 3))
  parts.push(somDPoly([[cx - 30, cy - 26], [cx + 4, cy - 12], [cx + 4, cy + 12], [cx - 30, cy + 26]], c201.ink, 2))
  parts.push(somDPoly([[cx + 34, cy - 26], [cx + 4, cy - 12], [cx + 4, cy + 12], [cx + 34, cy + 26]], c201.ink, 2))
  parts.push(somDRect(cx + 34, cy - 26, 90, 52, c201.panel, c201.ink, 2, 3))
  parts.push(somDTxt(cx, cy + 44, 'the necked waist — area collapse concentrated', 11, c201.tealInk))
  parts.push(somDTxt(cx, cy - 40, 'gauge still 50 mm; the neck does the last work', 10.5, c201.mid))
  const fx = 400, fy = 120
  parts.push(somDCirc(fx, fy, 62, c201.white, c201.ink, 2.5))
  parts.push(somDCirc(fx, fy, 40, c201.panel, c201.sep, 1.6))
  parts.push(somDLine(fx - 46, fy - 34, fx + 46, fy + 34, c201.orange, 2.4, '7 5'))
  parts.push(somDLine(fx - 46, fy + 34, fx + 46, fy - 34, c201.orange, 2.4, '7 5'))
  parts.push(somDTxt(fx, fy + 4, 'cup', 12, c201.ink, 'middle', '700'))
  parts.push(somDTxt(fx + 84, fy - 44, 'cone rim', 11, c201.orange, 'start'))
  parts.push(somDTxt(fx + 84, fy - 28, 'shear lip ≈ 45°', 11, c201.orange, 'start'))
  parts.push(somDTxt(fx, fy + 78, 'dimpled center — voids torn under triaxial tension', 10.5, c201.tealInk))
  parts.push(somDRect(60, 232, 500, 46, c201.white, c201.sep, 1.4, 8))
  parts.push(somDTxt(310, 250, 'the fracture face reads the chapter back:', 12, c201.ink, 'middle', '700'))
  parts.push(somDTxt(310, 268, 'neck = area collapse · 45° lip = the shear summit · dimples = void growth', 11.5, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(310, 30, 'ductile fracture anatomy (to scale, schematic)', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 300, 'Cup-cone fracture: necked specimen waist and mating fracture faces with 45 degree shear lip and dimpled center', parts)
}

/* F6 — the brittle pole: cast iron line vs the register + compression 4×. */
const somDF6 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 290, x1 = 500, yTop = 46
  const X = (e: number) => x0 + (e / 0.26) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 650) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  parts.push(somDPoly([[X(0), Y(0)], [X(0.0011), Y(220)], [X(0.00125), Y(250)], [X(0.015), Y(250)], [X(0.02), Y(330)], [X(0.05), Y(380)], [X(0.1), Y(395)], [X(0.18), Y(400)], [X(0.25), Y(320)]], c201.green, 3))
  parts.push(somDLine(X(0), Y(0), X(0.0015), Y(150), c201.red, 3.5))
  parts.push(somDDot(X(0.0015), Y(150), c201.red, 5))
  parts.push(somDTxt(X(0.0015) + 12, Y(150) + 4, 'CI fracture: 150.0000 MPa @ ε 0.001500', 11, c201.red, 'start'))
  parts.push(somDTxt(X(0.12), Y(400) - 8, 'the register (ductile)', 11, c201.green, 'middle', '700'))
  parts.push(somDLine(X(0), Y(0), X(0.006), Y(600), c201.amber, 3, '8 5'))
  parts.push(somDTxt(X(0.006) + 8, Y(600) - 4, 'CI in COMPRESSION: 600.0000 MPa — 4× the tension read', 11, c201.amber, 'start'))
  parts.push(somDTxt(x0 + 10, Y(90) - 6, 'no yield · no plateau · no necking · R.A. ≈ 0', 10.5, c201.tealInk, 'start'))
  for (const e of [0.05, 0.1, 0.15, 0.2, 0.25]) {
    parts.push(somDLine(X(e), y0, X(e), y0 + 5, c201.ink, 1.5))
    parts.push(somDTxt(X(e), y0 + 20, (e * 100).toFixed(0), 10, c201.mid))
  }
  parts.push(somDTxt((x0 + x1) / 2, y0 + 42, 'strain ε (×10⁻²)', 12, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 28, 'the brittle pole against the register', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 340, 'Brittle pole: cast iron fracture line at 150 MPa strain 0.0015 against the ductile register, with the 600 MPa compression line', parts)
}

/* S1 — the E2 variant specimen census readout panel (d0 12.5). */
const somDS1 = (): string => {
  const parts: string[] = []
  parts.push(somDRect(50, 46, 230, 118, c201.white, c201.sep, 1.6, 8))
  parts.push(somDTxt(165, 68, 'the variant specimen', 12, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(165, 92, 'd₀ = 12.5 mm → A₀ = 122.7185 mm²', 12, c201.ink))
  parts.push(somDTxt(165, 114, 'σy 240 → F_y = 29.4524 kN', 12, c201.ink))
  parts.push(somDTxt(165, 136, 'σu 380 → F_u = 46.6330 kN', 12, c201.ink))
  parts.push(somDTxt(165, 156, 'L₀ = 50 mm', 11, c201.mid))
  parts.push(somDRect(330, 46, 190, 118, c201.white, c201.sep, 1.6, 8))
  parts.push(somDTxt(425, 68, 'the ductility pair', 12, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(425, 92, '22% EL → δ_f = 11.0 mm', 12, c201.ink))
  parts.push(somDTxt(425, 114, '40% R.A. → A_f = 73.6311 mm²', 12, c201.ink))
  parts.push(somDTxt(425, 136, 'A_f = 0.60 × A₀', 11, c201.mid))
  parts.push(somDTxt(425, 156, 'the neck, measured', 11, c201.mid))
  parts.push(somDArrow(282, 100, 328, 100, c201.mid, 2))
  parts.push(somDRect(70, 190, 460, 56, c201.panel, c201.sep, 1.4, 8))
  parts.push(somDTxt(300, 212, 'stronger, less ductile: σu up (380 vs 400 register), elongation down', 11.5, c201.ink, 'middle', '700'))
  parts.push(somDTxt(300, 232, '(22% vs 25.0%) — the classic temper trade, priced in five numbers', 11.5, c201.tealInk, 'middle', '700'))
  parts.push(somDTxt(300, 26, 'the E2 variant census — one panel', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 260, 'Solution figure: variant specimen census with area 122.7185 mm2, loads 29.4524 and 46.6330 kN, ductility pair 11.0 mm and 73.6311 mm2', parts)
}

/* S2 — the true-bridge panel at eps 0.10 (the (1+eps) multiplier to scale). */
const somDS2 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 250, x1 = 500, yTop = 60
  const X = (e: number) => x0 + (e / 0.12) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 500) * (y0 - yTop)
  parts.push(somDLine(x0, y0, x1, y0, c201.ink, 2))
  parts.push(somDLine(x0, y0, x0, yTop - 6, c201.ink, 2))
  parts.push(somDPoly([[X(0), Y(0)], [X(0.05), Y(380)], [X(0.1), Y(395)]], c201.green, 3.5))
  parts.push(somDPoly([[X(0), Y(0)], [X(0.05), Y(380 * 1.05)], [X(0.1), Y(395 * 1.1)]], c201.orange, 3.5))
  parts.push(somDLine(X(0.1), Y(395), X(0.1), Y(434.5), c201.red, 2.2, '5 4'))
  parts.push(somDDot(X(0.1), Y(395), c201.green, 5))
  parts.push(somDDot(X(0.1), Y(434.5), c201.orange, 5))
  parts.push(somDTxt(X(0.1) + 12, Y(395) + 6, '395.0000 engineering', 11, c201.green, 'start'))
  parts.push(somDTxt(X(0.1) + 12, Y(434.5) - 6, '434.5000 true — ×(1+0.10)', 11, c201.orange, 'start'))
  parts.push(somDTxt(X(0.05), Y(380 * 1.05) - 16, 'the multiplier is the area ratio', 11, c201.tealInk, 'start', '700'))
  parts.push(somDTxt(X(0.05), Y(380 * 1.05) - 2, 'A·L = A₀·L₀ while uniform', 10.5, c201.mid, 'start'))
  parts.push(somDTxt(X(0.1) + 12, Y(434.5) + 16, 'ε_true = ln(1.10) = 0.0953102', 11, c201.ink, 'start'))
  parts.push(somDTxt((x0 + x1) / 2, y0 + 24, 'strain ε (×10⁻²)', 12, c201.ink))
  parts.push(somDTxt((x0 + x1) / 2, 28, 'the true bridge at ε = 0.10 — computed, not sketched', 13, c201.ink, 'middle', '700'))
  return somDSvg(560, 290, 'Solution figure: true bridge at strain 0.10, 395 engineering rising to 434.5 true MPa with the multiplier marked', parts)
}

export const lessonSom201: Lesson = {
  id: 'som-stress-strain-diagram',
  number: '2.1',
  title: 'The Stress-Strain Diagram, Read Honestly',
  concepts: ['normal strain', 'the stress-strain diagram', 'proportional limit', 'yield', 'strain hardening', 'true stress and true strain', 'ductility', 'the brittle pole'],
  objectives: [
    'Define normal strain as delta over gauge length and read it back from any stress on the elastic line.',
    'Walk the full tensile diagram and name each region: elastic, proportional limit, yield plateau, hardening, ultimate, necking, fracture.',
    'Construct the 0.2% offset yield and explain what the construction accepts.',
    'Convert engineering reads to true stress and true strain — and state exactly where the conversion stops being honest.',
    'Read ductility from elongation and reduction of area, and contrast the ductile register with the brittle pole.',
  ],
  prerequisites: ['som-oblique-plane-stress'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    /* ---- opening: stress became strain ---- */
    { kind: 'para', text: 'Chapter 1 priced the force on the witness rod: $A = 200\\,\\text{mm}^2$, $F = 40\\,\\text{kN}$, $\\sigma = 200\\,\\text{MPa}$. This lesson prices the DEFORMATION that force carries. Normal strain is the honest ratio $\\varepsilon = \\delta/L$ — stretch per unit length, dimensionless, sign-carrying: positive in tension, negative in compression. The modulus translates between the two languages: $\\varepsilon = \\sigma/E = 200/200{,}000 = 0.001000$, so the rod grows $\\delta = \\varepsilon L = 0.001000 \\times 2000\\,\\text{mm} = 2.000\\,\\text{mm}$. Stress talks in hundreds; strain talks in thousandths. Engineers bridge the two with one division — and this chapter is that division made rigorous.' },
    { kind: 'para', text: 'The bridge has a working vocabulary. Strain quoted as 0.001000 is the same fact as 1000 µε (microstrain, parts per million) — the gauge-speech unit, because strain gauges live at the micro scale. The 0.001 read is one tenth of one percent: invisible on the rod itself, unmistakable to an extensometer. Every number this chapter prices rides the same bridge: stress → strain → deformation, three languages, one linear dictionary — and the first job of the tensile test is to check the dictionary still holds.' },
    { kind: 'callout', tone: 'definition', title: 'Normal strain', text: '$\\varepsilon = \\delta/L$: the change in length per original gauge length, dimensionless. Tension stretches (positive), compression shortens (negative). In µε speech, 0.001000 = 1000 µε. The elastic readback is $\\varepsilon = \\sigma/E$ — valid up to the proportional limit, where the diagram begins to bend.' },
    { kind: 'heading', text: 'The specimen: where the diagram comes from' },
    { kind: 'para', text: 'The diagram is not drawn from fancy — it is measured, on a standard tensile specimen. Ours (the census this chapter reuses everywhere): round cross-section $d_0 = 10\\,\\text{mm}$, so $A_0 = \\pi \\cdot 10^2/4 = 78.5398\\,\\text{mm}^2$; gauge length $L_0 = 50\\,\\text{mm}$ — the region the extensometer watches. The universal testing machine grips the specimen, pulls at a steady rate, and records the load $F$ against the grip movement. The ANALYST then divides twice: $\\sigma = F/A_0$ and $\\varepsilon = \\delta/L_0$. Those two divisions are the whole point — they strip the machine and the specimen geometry out, leaving a curve that belongs to the MATERIAL.' },
    { kind: 'para', text: 'Pin the loads before the curve: the register\u2019s yield at 250 MPa arrives when $F_y = 250 \\times 78.5398 = 19634.9541\\,\\text{N} = 19.6350\\,\\text{kN}$; the ultimate at 400 MPa arrives at $F_u = 400 \\times 78.5398 = 31415.9265\\,\\text{N} = 31.4159\\,\\text{kN}$. The gauge-length deltas: the yield plateau ends at $\\varepsilon = 0.015$, so $\\delta = 0.75\\,\\text{mm}$; the ultimate sits at $\\varepsilon = 0.18$, $\\delta = 9.0\\,\\text{mm}$; fracture at $\\varepsilon = 0.25$, $\\delta = 12.5\\,\\text{mm}$. A 50 mm specimen stretches TWELVE AND A HALF millimeters before it dies — the elastic part of that journey is barely 0.055 mm, which is exactly why the two-instrument discipline of 2.3 exists.' },
    { kind: 'figure', caption: 'The tensile specimen and its two divisions: the machine records F and δ; dividing by A₀ = 78.5398 mm² and L₀ = 50 mm turns machine data into material data — the diagram that follows.', svg: somDF1() },
    { kind: 'heading', text: 'Reading the diagram, region by region' },
    { kind: 'para', text: 'THE CHAPTER\u2019S OWN REGISTER — the ductile-steel curve this book tabulates and every later lesson reuses: $E = 200\\,\\text{GPa}$; proportional limit at $\\varepsilon = 0.0011$, $\\sigma = 220.0000\\,\\text{MPa}$; yield $\\sigma_y = 250.0000\\,\\text{MPa}$ with the flat plateau running to $\\varepsilon = 0.015$; the hardening climb through (0.020, 330.0000), (0.050, 380.0000), (0.100, 395.0000) up to the ultimate $\\sigma_u = 400.0000\\,\\text{MPa}$ at $\\varepsilon_u = 0.18$; then the engineering curve TURNS OVER — the load falls while the specimen necks — and fracture arrives at (0.25, 320.0000) on the classic cup-cone face. This register is ours, tabulated for teaching: the shape is every mild steel\u2019s shape; the digits are this book\u2019s.' },
    { kind: 'figure', caption: 'The register, full length: the elastic line to the proportional limit (p), the yield plateau (y), the strain-hardening climb to the ultimate (u) at 400.0000 MPa, the turnover, and fracture (f) at 320 MPa — each badge marking a real boundary the prose walks.', svg: somDF2() },
    { kind: 'para', text: 'Walk the badges in order. p, the proportional limit (0.0011, 220.0000): the last point where stress and strain stay proportional — Hooke\u2019s law\u2019s lease expires here. y, the yield (250.0000): the stress at which plastic flow starts; on our register the material then FLOWS at almost constant stress — the plateau — because dislocations move freely once unlocked. The plateau dumps a hundred times the elastic strain (0.015 versus 0.0011) at barely 30 MPa more stress: that asymmetry is what makes mild steel forgiving. Then the curve climbs again — strain hardening: the dislocation tangles that plastic flow creates make the material STRONGER as it deforms, and the climb tops out at u, the ultimate (0.18, 400.0000). Past u the engineering read falls: the neck concentrates deformation in one zone, the area there shrinks faster than the load grows, and the specimen dies at f (0.25, 320.0000).' },
    { kind: 'callout', tone: 'warn', title: 'The turnover is an artifact of dividing by the ORIGINAL area', text: 'The load does NOT fall after the ultimate — the engineering stress does, because it keeps dividing by A₀ while the true area shrinks. The material inside the neck is actually working HARDER (see the true-stress census below). Neither curve lies: one divides by the original area, one by the honest instantaneous one. Knowing which you are reading is the difference between a design and a mistake.' },
    { kind: 'terms', items: [
      { term: 'Gauge length (L₀)', def: 'The specimen region the measurement watches — 50 mm on our census; strain is δ/L₀, so the gauge is the strain\u2019s denominator.' },
      { term: 'Proportional limit', def: 'The last point of proportionality: (0.0011, 220.0000) on the register. Hooke\u2019s law holds to here; the elastic line bends after it.' },
      { term: 'Yield point (σy)', def: 'The stress where plastic flow starts — 250.0000 MPa on the register; the boundary between recoverable and permanent deformation.' },
      { term: 'Yield plateau', def: 'The flat stretch of near-constant-stress flow (250.0000 to ε 0.015 on the register) — mild steel\u2019s signature forgiving zone.' },
      { term: 'Strain hardening', def: 'The post-yield climb (250 → 400 MPa) where plastic deformation strengthens the material — dislocation tangles raising the flow stress.' },
      { term: 'Ultimate tensile strength (σu)', def: 'The engineering curve\u2019s maximum — 400.0000 MPa at ε = 0.18; the load ceiling before necking takes over.' },
      { term: 'Necking', def: 'The localized area collapse past the ultimate; deformation concentrates in one zone while the rest of the gauge stops stretching.' },
      { term: 'True stress / true strain', def: 'The reads that divide by the INSTANTANEOUS area and use ln(1+ε): the honest pair up to necking — σ_true = σ(1+ε), ε_true = ln(1+ε).' },
      { term: 'Percent elongation', def: '(L_f − L₀)/L₀ × 100 — the register\u2019s 25.0%: the classic ductility number.' },
      { term: 'Percent reduction of area (R.A.)', def: '(A₀ − A_f)/A₀ × 100 — the register\u2019s 45.0% (A_f = 43.2 mm²): the neck\u2019s severity, measured.' },
      { term: 'Offset yield (σ₀.₂)', def: 'The yield read for materials without a sharp knee: where a line parallel to the elastic one, offset 0.002 strain, crosses the curve.' },
      { term: 'Ductile vs brittle', def: 'Ductile: long plastic warning track (25% elongation). Brittle: fracture at a fraction of a percent, no yield, no warning.' },
    ] },
    { kind: 'heading', text: 'The 0.2% offset: pricing yield when the knee is soft' },
    { kind: 'para', text: 'Mild steel yields with a visible knee — you can point at the yield. Aluminum alloys bend so gradually that "the yield point" is an argument, not an observation. The convention that ends the argument: draw a line parallel to the elastic line, shifted right by 0.002 strain (0.2%), and CALL its intersection with the curve the offset yield strength $\\sigma_{0.2}$. On our register the construction is exact: the offset line is $\\sigma = 200000\\,(\\varepsilon - 0.002)$, and it crosses the curve at $\\sigma = 250$ when $\\varepsilon = 0.002 + 250/200000 = 0.003250$. Aluminum, pinned on its own register ($E = 70\\,\\text{GPa}$), reads its offset yield at $\\varepsilon = 0.002 + 250/70000 = 0.0055714$ — a softer line pays a longer offset walk for the same stress.' },
    { kind: 'derivation', title: 'The offset construction as algebra', statement: 'The offset line is the elastic line translated: same slope, shifted 0.002 right. Its crossing with the curve is the offset yield.', steps: [
      { label: 'Write the elastic line', formula: '\\sigma = E\\,\\varepsilon', explanation: 'The slope the material itself supplies — 200000 MPa on the register.' },
      { label: 'Shift it', formula: '\\sigma = E\\,(\\varepsilon - 0.002)', explanation: 'Same slope, origin moved to ε = 0.002: the construction\u2019s entire content is this translation.' },
      { label: 'Cross with the curve', formula: '250 = 200000\\,(\\varepsilon - 0.002) \\Rightarrow \\varepsilon = 0.002 + 250/200000 = 0.003250', explanation: 'On the register the crossing lands exactly at the yield plateau\u2019s stress — the construction recovers the visible yield.' },
      { label: 'State the meaning', formula: '\\varepsilon_{\\text{plastic}} = 0.002', explanation: 'The offset yield ACCEPTS 0.2% permanent strain by definition — it answers "how much permanent set are we tolerating", not "where does physics yield".' },
    ], result: 'σ₀.₂ is the stress that leaves 0.002 permanent strain on unload: register 250 MPa at ε = 0.003250; aluminum 250 MPa at ε = 0.0055714 on its 70 GPa line.' },
    { kind: 'callout', tone: 'warn', title: 'The offset yield is a CONTRACT, not a point', text: 'Nothing snaps at σ₀.₂ — the construction simply prices the permanent strain a design tolerates. Two materials with equal σ₀.₂ can have wildly different curves between them. Quote the offset basis (0.2% is the default; 0.1% exists) whenever the number matters, and never compare σ₀.₂ across different offset conventions.' },
    { kind: 'figure', caption: 'The 0.2% offset construction: the elastic line from the origin, the offset line σ = 200000(ε − 0.002) dashed and parallel, the crossing marked at (0.003250, 250.0000) — the yield read that turns a soft knee into a number.', svg: somDF3() },
    { kind: 'heading', text: 'True stress and true strain: the honest pair (until the neck)' },
    { kind: 'para', text: 'Engineering stress divides by the ORIGINAL area; true stress divides by the INSTANTANEOUS one. Engineering strain adds deltas ($\\delta/L_0$); true strain compounds them logarithmically. Up to necking the deformation stays uniform, the volume holds at $A \\cdot L = A_0 \\cdot L_0$, and the bridge is exact: $\\sigma_{\\text{true}} = \\sigma_{\\text{eng}}(1 + \\varepsilon_{\\text{eng}})$, $\\varepsilon_{\\text{true}} = \\ln(1 + \\varepsilon_{\\text{eng}})$. The register\u2019s census: at $\\varepsilon = 0.02$, (336.6000 MPa, 0.0198026); at 0.05, (399.0000, 0.0487902); at 0.10, (434.5000, 0.0953102); at the uniform limit 0.18, (472.0000, 0.1655144). The true curve runs ABOVE the engineering one and never turns over in the uniform zone — the turnover was the area\u2019s artifact all along.' },
    { kind: 'derivation', title: 'The uniform-deformation bridge earned', statement: 'Volume conservation plus the definition of true strain closes the bridge — and states its own validity limit.', steps: [
      { label: 'Hold the volume', formula: 'A\\,L = A_0\\,L_0', explanation: 'Plastic deformation of metals is volume-conserving (the plastic ν → 0.5 limit of 2.2); this one line carries the bridge.' },
      { label: 'Instantaneous area', formula: 'A = A_0 \\frac{L_0}{L} = \\frac{A_0}{1+\\varepsilon_{\\text{eng}}}', explanation: 'With ε_eng = δ/L₀, the current length is L₀(1+ε_eng) — the area shrinks by exactly (1+ε_eng).' },
      { label: 'True stress', formula: '\\sigma_{\\text{true}} = \\frac{F}{A} = \\frac{F}{A_0}(1+\\varepsilon_{\\text{eng}}) = \\sigma_{\\text{eng}}(1+\\varepsilon_{\\text{eng}})', explanation: 'The (1+ε) multiplier — at the register\u2019s 0.18 read: 400 × 1.18 = 472.0000 MPa.' },
      { label: 'True strain', formula: '\\varepsilon_{\\text{true}} = \\int_{L_0}^{L} \\frac{dL}{L} = \\ln\\!\\frac{L}{L_0} = \\ln(1+\\varepsilon_{\\text{eng}})', explanation: 'True strain ADDS increments, and sums of logs are logs — at 0.18: ln(1.18) = 0.1655144.' },
      { label: 'State the limit', formula: '\\varepsilon_{\\text{eng}} \\le 0.18\\ (\\text{necking onset})', explanation: 'Past the ultimate the deformation LOCALIZES: A in the bridge is the gauge-average while the neck carries the work — the bridge then UNDERSTATES the local true stress. The formulas stay printed; the honesty stops at necking.' },
    ], result: 'σ_true = σ(1+ε), ε_true = ln(1+ε) — exact while deformation is uniform (ε ≤ 0.18 here), increasingly false past the neck.' },
    { kind: 'figure', caption: 'True versus engineering on the register, computed: the true curve (σ(1+ε) piecewise) rides above the engineering curve and climbs to 472.0000 MPa at the uniform limit 0.18, where the dashed zone marks the bridge\u2019s honesty boundary.', svg: somDF4() },
    { kind: 'para', text: 'The four pinned reads tell the story in digits. At 0.02 the two reads differ by 2% (330.0000 versus 336.6000) — barely worth the conversion. At 0.10 the gap is 10% (395.0000 versus 434.5000) — material. At 0.18 it is 18% (400.0000 versus 472.0000) — the difference between naming a ceiling and mispricing one. The strain gap grows slower (0.0198026 → 0.0953102 → 0.1655144) because the logarithm discounts early strain — the two logs of true strain ADD, which is exactly why metals-processing sheets (rolling, forging, wire-drawing) never quote anything else.' },
    { kind: 'example', title: 'The true bridge at ε = 0.10 (the E4 variant)', steps: [
      'Split: two formulas, one read, one validity note.',
      'Take the register read: at ε_eng = 0.100, σ_eng = 395.0000 MPa (the hardening table).',
      'Compute true stress: σ_true = 395.0000 × (1 + 0.10) = 434.5000 MPa.',
      'Now, true strain: ε_true = ln(1.10) = 0.0953102.',
      'Check the validity: 0.10 < 0.18 — inside the uniform zone, the bridge is exact.',
      'Hence, (434.5000 MPa, 0.0953102): the honest pair the area-true books would carry.'],
      answer: 'σ_true = 434.5000 MPa; ε_true = ln(1.10) = 0.0953102 — exact below necking.' },
    { kind: 'figure', caption: 'The cup-cone fracture: the necked waist and the mating cup and cone faces — the shear lip riding the 45° plane, the shear summit lesson 1.3 already taught.', svg: somDF5() },
    { kind: 'para', text: 'The fracture face itself is a lesson. Ductile steel does not part flat: the neck\u2019s center tears in a dimpled crater (the cup) while the rim shears on a lip angled near 45° (the cone) — the plane where the 1.3 census put the shear maximum. Every feature of that face is the chapter\u2019s own arithmetic made visible: the neck is area collapse, the 45° lip is the shear summit, the dimples are voids that grew under triaxial tension. A brittle material\u2019s face, by contrast, is flat and bright — cleavage, not tearing.' },
    { kind: 'heading', text: 'Ductility: the two numbers that price the warning track' },
    { kind: 'para', text: 'Ductility is quoted as two percentages. ELONGATION: the register\u2019s fracture strain $\\varepsilon_f = 0.25$ gives $(L_f - L_0)/L_0 \\times 100 = 25.0\\%$. REDUCTION OF AREA: the neck\u2019s severity, $R.A. = (A_0 - A_f)/A_0 \\times 100$ with $A_f = 43.2\\,\\text{mm}^2$ on our census: $(78.5398 - 43.2)/78.5398 = 45.0\\%$. The two numbers disagree by design: elongation averages over the whole gauge (the neck\u2019s contribution diluted by the un-necked length), R.A. samples the neck alone — which is why elongation depends on gauge length (shorter gauges, higher percentages) while R.A. does not. Quote both, and quote the gauge with the elongation.' },
    { kind: 'callout', tone: 'insight', title: 'What ductility buys a design', text: 'The 25% elongation is a WARNING TRACK: a ductile member deforms visibly, redistributes overload by yielding (stress relief without fracture), and gives inspection something to see. Brittle materials skip the warning — fracture arrives at a fraction of a percent with no visual pretext. Ductility also enables every forming process: the register\u2019s 0.18 of uniform strain is exactly the stretch a deep-drawn shell must survive.' },
    { kind: 'heading', text: 'The brittle pole: gray cast iron' },
    { kind: 'para', text: 'Set the register against gray cast iron and the ductile/brittle split stops being vocabulary and becomes arithmetic. Gray CI: $E = 100\\,\\text{GPa}$ (half of steel — the graphite flakes thin the lattice), fracture at $\\sigma_f = 150.0000\\,\\text{MPa}$ at $\\varepsilon_f = 0.001500$ — a strain THREE orders of magnitude below the register\u2019s 0.25, with NO yield, NO plateau, NO necking, R.A. ≈ 0. And the asymmetry the register cannot show: in compression gray CI carries $600.0000\\,\\text{MPa}$ — four times its tension read — because the flake-graphite microstructure that tears so easily under tension simply CLOSES under compression. Cast iron is two different materials wearing one name, depending on the sign of the load.' },
    { kind: 'figure', caption: 'The brittle pole against the register: gray cast iron\u2019s line (E 100 GPa to 150.0000 MPa at ε 0.0015, no yield, no necking) on the same axes as the ductile curve — plus the compression asymmetry, 600.0000 MPa, four times the tension read.', svg: somDF6() },
    { kind: 'table', caption: 'The ductile-versus-brittle census, on the register and the cast-iron pole.', head: ['property', 'ductile register (mild steel)', 'brittle pole (gray CI)'], rows: [
      ['E', '200 GPa', '100 GPa'],
      ['proportional limit / yield', '220.0000 / 250.0000 MPa', 'none visible — fracture first'],
      ['fracture stress (tension)', '320.0000 MPa at ε 0.25', '150.0000 MPa at ε 0.0015'],
      ['elongation', '25.0%', '≈ 0'],
      ['R.A.', '45.0% (A_f 43.2 mm²)', '≈ 0'],
      ['compression strength', '≈ tension (metals are symmetric in the elastic book)', '600.0000 MPa — 4× the tension read'],
      ['fracture face', 'cup-cone, 45° shear lip, dimpled', 'flat, bright, cleavage'],
      ['design basis', 'yield (the permanent-set boundary)', 'ultimate — with tension kept low'],
    ] },
    { kind: 'formula', name: 'Normal strain', latex: '\\varepsilon = \\frac{\\delta}{L_0},\\quad \\varepsilon = \\frac{\\sigma}{E}\\ (\\text{elastic})', note: 'The bridge this chapter lives on; the witness rod: 0.001000, 2.000 mm, 1000 µε.' },
    { kind: 'formula', name: 'True stress', latex: '\\sigma_{\\text{true}} = \\sigma_{\\text{eng}}(1+\\varepsilon_{\\text{eng}})', note: 'Uniform deformation only — the honesty stops at necking (register: 472.0000 at ε 0.18).' },
    { kind: 'formula', name: 'True strain', latex: '\\varepsilon_{\\text{true}} = \\ln(1+\\varepsilon_{\\text{eng}})', note: 'Increments add as logs; 0.18 → 0.1655144 on the register.' },
    { kind: 'formula', name: 'Ductility census', latex: '\\%EL = \\frac{L_f - L_0}{L_0}100,\\quad R.A. = \\frac{A_0 - A_f}{A_0}100', note: 'Register: 25.0% and 45.0% (A_f = 43.2 mm² on A₀ = 78.5398 mm²).' },
    { kind: 'para', text: 'One more honest naming before the checkpoint: the register\u2019s hardening branch is TABULATED, not fitted — six pairs (0.015, 250) through (0.180, 400) joined straight between. Real curves smooth those corners; the tabulation is what lets every later lesson compute σ(ε) exactly instead of eyeballing a spline. When chapter 3 needs the flow stress at an arbitrary strain, it interpolates THIS table — and the pin engine has already verified the interpolation at every point the prose quotes. That is what it means for a book to keep its own books.' },
    { kind: 'quiz', title: 'Check the diagram', items: [
      { q: 'The witness rod (σ = 200 MPa, E = 200 GPa, L = 2 m): its strain and elongation read:',
        options: ['ε = 0.0100, δ = 20.0 mm', 'ε = 0.100, δ = 200 mm', 'ε = 0.000100, δ = 0.200 mm', 'ε = 0.001000, δ = 2.000 mm (1000 µε)', 'ε = 0.001000, δ = 0.200 mm'],
        answer: 3,
        explain: 'ε = σ/E = 200/200000 = 0.001000 and δ = εL = 0.001000 × 2000 = 2.000 mm. The distractors: a 10× slip (0.0100 with 20.0 mm), a 100× slip (0.100 with 200 mm), an inverted modulus (0.000100), and the right strain with the gauge dropped (0.200 mm). The pair rides together or not at all.' },
      { q: 'On the register, the 0.2% offset line crosses the curve at:',
        options: ['ε = 0.002 + 220/200000 = 0.003100', 'ε = 0.002 exactly — the offset IS the read', 'ε = 250/200000 = 0.001250', 'ε = 0.002 + 250/200000 = 0.003250', 'ε = 0.015 — where the plateau ends'],
        answer: 3,
        explain: 'The offset line is σ = 200000(ε − 0.002); setting σ = 250 (the plateau stress it crosses at) gives ε = 0.002 + 250/200000 = 0.003250. The distractors: the proportional-limit crossing (0.003100), the shift mistaken for the answer, the shift forgotten entirely (0.001250), and the plateau\u2019s end (0.015) quoted as a crossing.' },
      { q: 'The true-stress bridge σ_true = σ_eng(1 + ε_eng) is honest:',
        options: ['everywhere up to fracture', 'only in the elastic zone (ε < 0.0011)', 'only during unloading', 'only while deformation is uniform — up to necking onset (ε ≤ 0.18 here)', 'only for brittle materials'],
        answer: 3,
        explain: 'The bridge assumes A·L = A₀L₀ holds THROUGHOUT the gauge — true while deformation is uniform (ε ≤ 0.18 on the register). Past necking the area collapse localizes and the gauge-average understates the neck\u2019s true stress. The distractors: the classic overclaim (fracture), the too-timid elastic bound, the unloading category error, and the brittle-material confusion — none survives the volume argument.' },
      { q: 'After the yield plateau, the register\u2019s curve does what, and why?',
        options: ['falls — the material is failing', 'stays flat to fracture', 'rises — strain hardening strengthens the material as it deforms', 'drops to zero — the dislocations escape', 'oscillates — the plateau repeats'],
        answer: 2,
        explain: 'Strain hardening: the dislocation tangles plastic flow creates raise the flow stress, climbing the curve from 250 to 400.0000 MPa at ε 0.18. The distractors: the post-ultimate turnover misread as starting at the plateau, the flat-to-fracture denial of hardening, the dislocation-escape fiction, and the oscillation fiction. The order is elastic → plateau → hardening → ultimate → necking.' },
      { q: 'Gray cast iron in this lesson\u2019s census carries, in tension versus compression:',
        options: ['150.0000 vs 150.0000 MPa — symmetric like steel', '150.0000 vs 600.0000 MPa — 4× stronger in compression', '600.0000 vs 150.0000 MPa — stronger in tension', '150.0000 vs 25.0 MPa — stronger in tension', 'it cannot carry compression at all'],
        answer: 1,
        explain: 'Tension 150.0000 MPa at ε 0.001500; compression 600.0000 MPa — 4× stronger in compression, because the flake-graphite microstructure tears under tension but simply closes under compression. The distractors: a false symmetry (STEEL\u2019S elastic book is symmetric; cast iron\u2019s is not), the inversion, an invented 25.0, and the flat falsehood — CI machine beds live on compression.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A 2.5 m rod stretches δ = 1.25 mm. Compute ε; on E = 200 GPa price σ; on A = 250 mm² price F.',
          solution: ['Split: the strain bridge, then the modulus, then the force.',
            'Take ε = δ/L = 1.25/2500 = 0.000500.',
            'Compute σ = Eε = 200000 × 0.000500 = 100.0000 MPa.',
            'Now, the force: F = σA = 100.0000 × 250 = 25000 N = 25.0000 kN.',
            'Check the chain: strain → stress → force, each division reversible — the bridge runs both ways.',
            'Hence, ε 0.000500, σ 100.0000 MPa, F 25.0000 kN — one rod, three languages.'],
          answer: 'ε = 0.000500; σ = 100.0000 MPa; F = 25.0000 kN.' },
        { q: 'The specimen census: d₀ = 10 mm, L₀ = 50 mm. Compute A₀, the yield load at σy = 250, and the plateau-end δ.',
          solution: ['Split: geometry, load, deformation.',
            'Take A₀ = π × 10²/4 = 78.5398 mm².',
            'Compute F_y = 250 × 78.5398 = 19634.9541 N = 19.6350 kN.',
            'Now, the plateau-end: ε = 0.015 gives δ = 0.015 × 50 = 0.75 mm.',
            'Check against the elastic share: at the proportional limit δ = 0.0011 × 50 = 0.055 mm — the plateau dumps 13.6× more travel at 30 MPa more stress.',
            'Hence, A₀ 78.5398 mm², F_y 19.6350 kN, plateau δ 0.75 mm.'],
          answer: 'A₀ = 78.5398 mm²; F_y = 19.6350 kN; δ = 0.75 mm.' },
        { q: 'At the register\u2019s ultimate (ε 0.18) and fracture (ε 0.25), compute the gauge deltas on the 50 mm specimen.',
          solution: ['Split: two δ = εL₀ reads.',
            'Take the ultimate: δ_u = 0.18 × 50 = 9.0 mm.',
            'Compute the fracture read: δ_f = 0.25 × 50 = 12.5 mm.',
            'Now, the honest split: only ε = 0.0011 × 50 = 0.055 mm of that ever recovers on unload — the rest is permanent set (chapter 2.4 owns that arithmetic).',
            'Hence, 9.0 mm at the ultimate, 12.5 mm at fracture — a 50 mm bar stretching 12.5 mm is why ductility is visible.'],
          answer: 'δ_u = 9.0 mm; δ_f = 12.5 mm.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The specimen variant: d₀ = 12.5 mm, L₀ = 50 mm, σy = 240, σu = 380. Compute A₀, F_y, F_u, and (for 22% elongation, 40% R.A.) δ_f and A_f.',
          solution: ['Split: area first, then the load pair, then the ductility pair.',
            'Take A₀ = π × 12.5²/4 = 122.7185 mm².',
            'Compute F_y = 240 × 122.7185 = 29452.4382 N = 29.4524 kN.',
            'Compute F_u = 380 × 122.7185 = 46633.0241 N = 46.6330 kN.',
            'Now, the ductility: 22% elongation gives δ_f = 0.22 × 50 = 11.0 mm; 40% R.A. gives A_f = 0.60 × 122.7185 = 73.6311 mm².',
            'Check the register comparison: the variant is a stronger, less ductile steel — σu up, elongation down — the classic temper trade.',
            'Hence, A₀ 122.7185 mm², F_y 29.4524 kN, F_u 46.6330 kN, δ_f 11.0 mm, A_f 73.6311 mm².'],
          answer: 'A₀ = 122.7185 mm²; F_y = 29.4524 kN; F_u = 46.6330 kN; δ_f = 11.0 mm; A_f = 73.6311 mm².',
          figures: [{ caption: 'The variant specimen\u2019s census readout: A₀ 122.7185 mm², the load pair 29.4524 / 46.6330 kN, and the ductility pair 11.0 mm / 73.6311 mm² — one panel, the whole L2 ask.', svg: somDS1() }] },
        { q: 'The offset construction on aluminum (E = 70 GPa): where does the 0.2% offset line cross a curve whose offset yield is 250 MPa?',
          solution: ['Split: the offset line, then the crossing.',
            'Take the line: σ = 70000(ε − 0.002).',
            'Set σ = 250: ε = 0.002 + 250/70000 = 0.002 + 0.0035714 = 0.0055714.',
            'Now, the comparison: on steel the same 250 MPa crossing sat at 0.003250 — the softer line pays 0.0023214 MORE strain to reach the same stress.',
            'Check the reading discipline: σ₀.₂ = 250 MPa is the SAME contract on both metals — 0.2% permanent set — the walk to it differs.',
            'Hence, ε = 0.0055714: the offset basis is the contract, the slope is the walk.'],
          answer: 'ε = 0.0055714 at σ₀.₂ = 250 MPa on the 70 GPa line.' },
        { q: 'Elastic readback: a gauge measures ε = 0.000800 on steel. What stress was applied, and what δ would a 1.5 m gauge length show?',
          solution: ['Split: Hooke forward, then the delta.',
            'Take σ = Eε = 200000 × 0.000800 = 160.0000 MPa.',
            'Compute δ = εL = 0.000800 × 1500 = 1.2000 mm.',
            'Check the validity: 160 < 220 — inside the proportional limit, the read is legal.',
            'Hence, 160.0000 MPa and 1.2000 mm — the instrumentation direction of the bridge.'],
          answer: 'σ = 160.0000 MPa; δ = 1.2000 mm.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Convert the register\u2019s ε = 0.10 read to true values (σ_eng = 395.0000 there) and state the validity.',
          solution: ['Split: the two-formula bridge.',
            'Take σ_true = σ_eng(1+ε) = 395.0000 × 1.10.',
            'Compute σ_true = 434.5000 MPa.',
            'Now, ε_true = ln(1.10) = 0.0953102.',
            'Check the validity: 0.10 < 0.18 — uniform deformation, bridge exact.',
            'Hence, (434.5000 MPa, 0.0953102) — the honest pair.',
            'So, the 9.5% gap between the stress reads at one decimal of strain is the bridge\u2019s whole story.'],
          answer: 'σ_true = 434.5000 MPa; ε_true = 0.0953102; exact below necking.',
          figures: [{ caption: 'The true-bridge panel at ε = 0.10: the (1+ε) multiplier carrying 395.0000 up to 434.5000 MPa while the log read prints 0.0953102 — the multiplier drawn to scale.', svg: somDS2() }] },
        { q: 'A specimen shows A₀ = 78.5398 mm² and A_f = 46.0 mm² at fracture. Compute R.A. and compare with the register\u2019s 45.0%.',
          solution: ['Split: the R.A. definition, one division.',
            'Take R.A. = (A₀ − A_f)/A₀ × 100 = (78.5398 − 46.0)/78.5398 × 100.',
            'Compute the numerator: 78.5398 − 46.0 = 32.5398.',
            'Now, R.A. = 32.5398/78.5398 × 100 = 41.4310%.',
            'Check against the register: 41.4310 vs 45.0 — a milder neck (4 points under), consistent with a slightly higher ductile reserve.',
            'Hence, R.A. = 41.4310% — the neck priced without ever touching a load cell.'],
          answer: 'R.A. = 41.4310% — 4 points milder than the register\u2019s 45.0%.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The cast-iron census: fracture 150.0000 MPa at ε 0.001500 on E = 100 GPa, compression 600.0000 MPa. What does the 4× asymmetry DO to a design basis?',
          solution: ['Split: read the two numbers, then the design consequence.',
            'Take the tension read: 150.0000 MPa — and no yield before it.',
            'Compute the elastic strain at fracture: ε = 150/100000 = 0.001500 (the whole story: fracture IS the proportional-limit region).',
            'Now, the compression read: 600.0000 = 4 × 150.0000 — the flakes close under compression.',
            'Check the design basis: with no yield, FOS rides on ULTIMATE — and the tension side governs every layout: arches, machine beds and thick walls are shaped so gray CI WORKS IN COMPRESSION.',
            'Hence, the 4× asymmetry is why cast iron lives in presses, beds and columns and never in tension ties.'],
          answer: 'Design on ultimate, keep tension low, shape members to carry compression — the 4× asymmetry writes the layout.' },
        { q: 'The elongation census: a specimen fractures at δ_f = 12.5 mm on L₀ = 50 mm. Quote %EL, then explain why a 25 mm gauge on the SAME material would quote higher.',
          solution: ['Split: the read, then the gauge-length subtlety.',
            'Take %EL = δ_f/L₀ × 100 = 12.5/50 × 100 = 25.0%.',
            'Now, the subtlety: elongation mixes UNIFORM strain (0.18 here) with LOCALIZED neck strain concentrated in a short zone.',
            'Compute the flavor: on a 25 mm gauge the same neck zone is a larger FRACTION of the gauge — the averaged percentage climbs.',
            'Check the standard: this is why specs fix the gauge (50 mm, or the 4√A convention) — %EL without its gauge is a number without a denominator.',
            'Hence, 25.0% on the 50 mm gauge — and always quote the gauge with the percentage.'],
          answer: '%EL = 25.0% on L₀ = 50 mm; shorter gauges inflate the average because the neck\u2019s share grows.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The variant at ε = 0.10: with A₀ = 122.7185 mm² and σ(0.10) = 395.0000 (register-shaped), compute F, σ_true and ε_true.',
          solution: ['Split: the load, then the true pair.',
            'Take F = σA₀ = 395.0000 × 122.7185 = 48473.8058 N = 48.4738 kN.',
            'Compute σ_true = 395.0000 × 1.10 = 434.5000 MPa.',
            'Now, ε_true = ln(1.10) = 0.0953102.',
            'Check the pairing: F and σ are engineering reads (divided by A₀); the true pair rides on top — four numbers, two bookkeeping systems, one deformation.',
            'Hence, F 48.4738 kN, (434.5000 MPa, 0.0953102) — the census at 0.10 on the fatter specimen.'],
          answer: 'F = 48.4738 kN; σ_true = 434.5000 MPa; ε_true = 0.0953102.' },
        { q: 'The necking question: the engineering curve turns over at 0.18 while the true read climbs to 472.0000. Explain why the LOAD still grows after the stress reads fall — and what each curve is honest about.',
          solution: ['Split: three reads, one load, two denominators.',
            'Take the mechanics: the machine reports LOAD F; each curve divides by its own area.',
            'Compute the engineering side: σ_eng = F/A₀ — as F grows more slowly than the neck\u2019s area loss, σ_eng peaks at 400.0000 and turns down.',
            'Compute the true side: σ_true = F/A_neck — divided by the SMALLER local area, it keeps climbing (472.0000 at 0.18, higher at fracture).',
            'Now, the honesty: the engineering curve is honest for DESIGN (it prices the load a member of area A₀ can carry); the true curve is honest for MATERIAL (it prices what the deforming lattice actually sustains).',
            'Check the trap: quoting σ_u as a material ceiling overstates nothing — but quoting the post-ultimate engineering DROP as material softening is the classic lie the true curve corrects.',
            'Hence, neither curve lies; each divides by what its reader needs.'],
          answer: 'The load still grows; the engineering curve divides by the ORIGINAL area (so it turns over), the true curve by the neck\u2019s local area (so it climbs) — design reads the first, material science reads the second.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The essay: why is the true curve the honest one past necking, and why does DESIGN still ship the engineering curve? Name the exact strain where the bridge\u2019s honesty ends and what replaces it beyond that point.',
          solution: ['Split the question: honesty, utility, and the boundary.',
            'Take the honesty: past ε_u the deformation localizes — the gauge-average area NO LONGER represents any real material point; the neck carries the work and its local area is far below the average. The bridge σ_true = σ(1+ε) then UNDERSTATES the local stress — it is the best gauge-length bookkeeping available, not a local truth.',
            'Compute the boundary: the bridge is exact while A·L = A₀L₀ holds uniformly — to ε_u = 0.18 on the register; beyond it, only direct measurement (post-test area, or finite-element local fields) speaks.',
            'Now, the utility: DESIGN cares about the load a member of original area A₀ can carry before its plastic warning track ends — exactly the engineering curve\u2019s contract. Design members stay elastic or near-yield anyway, deep below the disputed zone.',
            'Check the synthesis: engineering curve for the structure, true curve for the material, the tabulated register for arithmetic, and the cup-cone face for the truth the numbers approach — four instruments, one fracture.',
            'So, the honest close: the true curve is honest about the MATERIAL while uniform, the engineering curve is honest about the MEMBER always, and the discipline is knowing which question you are asking.'],
          answer: 'The bridge is exact to ε_u = 0.18 (uniform deformation); past necking only measurement speaks locally — yet design ships the engineering curve because it prices the load the ORIGINAL area carries, which is the design\u2019s actual question.' },
      ] },
    ] },
    { kind: 'heading', text: 'Why the plateau exists — and what it forgives' },
    { kind: 'para', text: 'The yield plateau is mild steel\u2019s signature, and it is worth understanding rather than memorizing. In annealed low-carbon steel, dislocations are pinned by interstitial carbon and nitrogen atoms; the first plastic motion must UNLOCK them, which costs a burst of extra stress (a sharp upper yield), after which flow continues at the easier lower-yield stress — the plateau\u2019s 250.0000 MPa. The unlock also explains Lüders bands: deformation sweeps along the gauge in visible stretcher-strain marks during the plateau, then spreads uniformly as hardening takes over. The forgiveness the plateau buys: an overload beyond yield does not localize instantly — it spreads, warns, and costs only permanent set, not fracture.' },
    { kind: 'callout', tone: 'historical', title: 'A century of standardization in one specimen', text: 'The tensile test matured with the industrial age: Kirkaldy\u2019s 1850s testing house in London made machine testing a trade, the 1920s brought standardized specimen geometry so that laboratories could agree, and the modern ASTM/ISO standards fix gauge ratios (the 4√A convention) so that one lab\u2019s 25.0% elongation means the same as another\u2019s. Every digit in this chapter\u2019s register descends from that institutional discipline — a diagram is only as trustworthy as the specimen conventions behind it.' },
    { kind: 'para', text: 'Microstrain speech deserves one more look, because it is how the laboratory actually talks. The witness rod\u2019s 0.001000 is 1000 µε; the proportional limit\u2019s 0.0011 is 1100 µε; the plateau\u2019s 0.015 is 15,000 µε — and fracture\u2019s 0.25 is 250,000 µε, a quarter of a million parts per million. Strain gauges read ±1 µε comfortably, so the whole elastic range spans a few thousand gauge counts: measurable, quotable, and cross-checkable. When a design table says a member strains 800 µε at service, it is quoting 0.0008 — and this lesson\u2019s bridge converts it to 160.0000 MPa of stress without touching a machine.' },
    { kind: 'list', items: [
      'Elastic region: σ = Eε exactly; the witness rod\u2019s whole story (0.001000, 2.000 mm).',
      'Proportional limit (0.0011, 220.0000): the last point of proportionality — Hooke\u2019s lease ends.',
      'Yield (250.0000) and the plateau to 0.015: dislocations unlock; 15,000 µε flow at ~constant stress.',
      'Hardening climb (0.020, 330.0000) → (0.050, 380.0000) → (0.100, 395.0000): tangles strengthen the lattice.',
      'Ultimate (0.18, 400.0000): the engineering peak — uniform deformation\u2019s last honest moment.',
      'Necking and fracture (0.25, 320.0000): the area collapses locally; the cup-cone face closes the story.',
    ] },
    { kind: 'example', title: 'The specimen census on the machine (loads from stresses)', steps: [
      'Split: the two divisions run backward on the same specimen — stresses to loads.',
      'Take the geometry: A₀ = π × 10²/4 = 78.5398 mm², L₀ = 50 mm.',
      'Compute the yield load: F_y = σy × A₀ = 250 × 78.5398 = 19634.9541 N = 19.6350 kN.',
      'Compute the ultimate load: F_u = 400 × 78.5398 = 31415.9265 N = 31.4159 kN.',
      'Now, the plateau travel: δ = 0.015 × 50 = 0.75 mm; the ultimate travel δ = 0.18 × 50 = 9.0 mm.',
      'Check the machine\u2019s view: the load cell sees 19.6 → 31.4 kN (a 60% climb) while the crosshead sees 0.75 → 9.0 mm (a 12× climb) — stress and strain are the machine\u2019s numbers REPRICED per area and per gauge.',
      'Hence, the specimen census: 78.5398 mm², 19.6350 kN, 31.4159 kN, 0.75 mm, 9.0 mm — the machine data behind the register.'],
      answer: 'F_y = 19.6350 kN; F_u = 31.4159 kN; plateau δ 0.75 mm; ultimate δ 9.0 mm.' },
    { kind: 'para', text: 'The same census answers the question examiners love: what would the LOAD reads be at the SAME stresses on the 12.5 mm variant? The area ratio is (12.5/10)² = 1.5625 exactly, so every load scales by 1.5625 while every stress stays material-true. Check it: F_y(240) = 29452.4382 N on the variant against 19634.9541 N on the standard — different steel AND different area; the diagram belongs to the material, the LOAD belongs to the specimen. That distinction — stress material, load member — is the chapter\u2019s deepest habit and the one every later chapter inherits.' },
    { kind: 'derivation', title: 'The sign convention carried whole', statement: 'One convention closes the lesson: strain carries the load\u2019s sign, and every read in the book inherits the discipline.', steps: [
      { label: 'Tension positive', formula: '\\varepsilon > 0 \\iff \\delta > 0 \\iff \\sigma > 0\\ (\\text{tension})', explanation: 'Stretch is positive strain, positive stress; the 1.1 sign convention rides unchanged — the diagram merely extends it into the plastic zone.' },
      { label: 'Compression negative', formula: '\\varepsilon < 0,\\ \\sigma < 0', explanation: 'A compressed rod shortens; the elastic line extends below the origin with the SAME slope E — symmetric in the elastic book.' },
      { label: 'The cast-iron caveat', formula: '|\\sigma_{\\text{comp}}| \\gg |\\sigma_{\\text{tens}}|\\ (\\text{gray CI only})', explanation: 'The symmetry of the ELASTIC line does not extend to STRENGTH: gray CI carries 600.0000 in compression against 150.0000 in tension — sign-symmetric stiffness, sign-asymmetric strength.' },
      { label: 'Shear keeps its own convention', formula: '\\gamma = \\tau/G', explanation: 'The 1.3 cube\u2019s sign discipline (positive face, positive direction) prices γ — the parallelogram\u2019s lean carries the sense of the slide.' },
    ], result: 'Sign is physics: stretch +, shorten −, slide by sense — and the brittle pole alone breaks the strength symmetry, never the stiffness one.' },
    { kind: 'para', text: 'The checkpoint below seats five reads: the witness pair, the offset crossing, the bridge\u2019s validity, the post-plateau climb, and the cast-iron asymmetry. Each is a number the prose has already computed at the pinned rounding — the quiz asks you to recognize the read, not to invent it. If all five seat cleanly, the diagram is yours; chapter 3 will hand you REAL members (axial, thermal, indeterminate) and expect exactly this grammar at every turn. Read each wrong option as a slip you have already been taught to catch — that is the checkpoint working as designed.' },
    { kind: 'para', text: 'Where does the chapter go from here? Lesson 2.2 reads the straight part of this curve as three constants and one identity — E from the slope you now own, ν from the lateral tax the stretch pays, G manufactured from the pair. Lesson 2.3 walks the laboratory that measures the whole diagram — machine, extensometer, and the hardness and impact instruments that price what the tensile test cannot see. Lesson 2.4 closes the chapter on the elastic/plastic boundary itself: the unload that recovers, the set that stays, the hardening that remains, and the fatigue and safety arithmetic every design decision rides on. Four lessons, one curve, one grammar — and the diagram you can now read region by region is the map all three remaining lessons navigate by.' },
  ],
}
