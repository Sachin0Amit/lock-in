import type { Block, Lesson } from '../../../src/data/library/types'

// seat 7.4 (som704), ENG RUN 29, every number rides
// pin_check_sm7.py 138 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch07-ground (Beer 7e ch.7 sec. 7.9 read live, pp. 478-485),
// helper family somY (c704, f704). ORCHESTRATOR-WRITES seat: the wave
// agent died empty twice and the final fast-tier relaunch died on the
// context deadline (the 40th-42nd empty-death record), so the
// orchestrator authored this seat directly per the RUN 28 ladder law —
// staged saves, every number the engine pins. STUDY-NEVER-REPRODUCE
// absolute.

// ------------------------------------------------------------------
// helper family somY — palette c704, font f704 (seat 7.4 only)
// ------------------------------------------------------------------
const c704 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f704 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somYSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somYTxt = (x: number, y: number, s: string, size = 13, color = c704.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f704}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somYLine = (x1: number, y1: number, x2: number, y2: number, color = c704.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somYRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somYCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somYDot = (x: number, y: number, color = c704.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somYPoly = (pts: [number, number][], color = c704.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somYArrow = (x1: number, y1: number, x2: number, y2: number, color = c704.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somYLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somYBadge = (cx: number, cy: number, label: string): string =>
  somYCirc(cx, cy, 11, c704.panel, c704.ink, 1.5) + somYTxt(cx, cy + 3.5, label, 10.5, c704.ink, 'middle', '700')
const somYPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c704.panel}" stroke="${c704.ink}" stroke-width="1.5"/>` + somYTxt(cx, y + size + 4, s, size, c704.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somYF1..somYF6
// ------------------------------------------------------------------
const somYF1 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE HOOP FREE BODY — THE CYLINDER SPLIT LENGTHWISE', 12, c704.ink))
  const cx = 340, cy = 190, r = 130
  g.push(`<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}" fill="none" stroke="${c704.ink}" stroke-width="10"/>`)
  g.push(`<path d="M ${cx - 112} ${cy} A 112 112 0 0 0 ${cx + 112} ${cy}" fill="none" stroke="${c704.ink}" stroke-width="4"/>`)
  g.push(somYRect(cx - r - 6, cy - 7, 12, 14, c704.teal, c704.ink, 1.5), somYRect(cx + r - 6, cy - 7, 12, 14, c704.teal, c704.ink, 1.5))
  g.push(somYTxt(cx - r - 40, cy + 40, 'sigma_h·t·L', 11, c704.teal, 'middle', '700'), somYTxt(cx + r + 40, cy + 40, 'sigma_h·t·L', 11, c704.teal, 'middle', '700'))
  for (const a of [30, 70, 110, 150]) {
    const th = (Math.PI * a) / 180
    const xi = cx - 100 * Math.cos(th), yi = cy + 100 * Math.sin(th)
    const xo = cx - 70 * Math.cos(th), yo = cy + 70 * Math.sin(th)
    g.push(somYArrow(xi, yi, xo, yo, c704.red, 2.2))
  }
  g.push(somYTxt(cx, cy + 146, 'p·2r·L pushes the half-tube down — the projected footprint of the curved wall', 11, c704.red, 'middle', '700'))
  g.push(somYTxt(cx, 44, 'burst balance: p·2r·L = sigma_h·2t·L → sigma_h = pr/t = 60.0 MPa', 11.5, c704.amber, 'middle', '700'))
  g.push(somYPill(340, 360, 'two wall bands carry the burst: the hoop stress is pr/t, the bigger twin', 12))
  return somYSvg(680, 380, 'The hoop free body: the half-cylinder cut lengthwise with the pressure load and the two wall-tension bands', g)
}

const somYF2 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 12, 'THE AXIAL FORCE BALANCE — THE END VIEW', 12, c704.ink))
  const cx = 250, cy = 170, r = 110, ri = 96
  g.push(somYCirc(cx, cy, r, c704.panel, c704.ink, 2.5), somYCirc(cx, cy, ri, c704.white, c704.ink, 2))
  g.push(somYTxt(cx, cy - 36, 'pressure disc', 11, c704.red, 'middle', '700'))
  g.push(somYTxt(cx, cy - 18, 'p·pi·r²', 11.5, c704.red, 'middle', '700'))
  g.push(somYTxt(cx, cy + 22, '84.8230016 kN', 11, c704.red, 'middle', '700'))
  g.push(somYTxt(cx, 306, 'the ring 2·pi·r·t = 2827.4333882 mm² carries it: sigma_a = 30.0 MPa', 11, c704.teal, 'middle', '700'))
  const ex = 520, ey = 170
  g.push(somYCirc(ex, ey, 70, 'none', c704.ink, 2.5), somYCirc(ex, ey, 58, c704.teal, c704.ink, 1.6))
  g.push(somYArrow(ex, ey - 20, ex + 46, ey - 20, c704.amber, 2.2), somYTxt(ex + 58, ey - 16, 'L', 11, c704.amber, 'start', '700'))
  g.push(somYTxt(ex, ey + 92, 'closed ends pull the shell: sigma_a axial', 10.5, c704.ink, 'middle', '700'))
  g.push(somYPill(340, 42, 'p·pi·r² = sigma_a·2·pi·r·t → sigma_a = pr/2t — HALF the hoop', 12))
  return somYSvg(680, 330, 'The axial force balance: the pressure disc against the wall ring, the closed-end view', g)
}

const somYF3 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE VESSEL ELEMENT — ALREADY PRINCIPAL', 12, c704.ink))
  const s = 120, x = 230, y = 90
  g.push(somYRect(x, y, s, s, 'none', c704.ink, 2.5))
  g.push(somYArrow(x - 66, y + s / 2, x - 10, y + s / 2, c704.teal, 2.6), somYArrow(x + s + 66, y + s / 2, x + s + 10, y + s / 2, c704.teal, 2.6))
  g.push(somYTxt(x + s / 2 - 10, y - 14, 'sigma_h = 60.0 MPa', 11.5, c704.teal, 'end', '700'))
  g.push(somYTxt(312, y + s + 30, 'hoop — around the circumference', 10.5, c704.teal, 'start', '700'))
  g.push(somYArrow(x + s / 2, y - 52, x + s / 2, y - 6, c704.green, 2.6), somYArrow(x + s / 2, y + s + 52, x + s / 2, y + s + 6, c704.green, 2.6))
  g.push(somYTxt(x + s + 100, y + s / 2 - 6, 'sigma_a = 30.0 MPa', 11.5, c704.green, 'middle', '700'))
  g.push(somYTxt(x + s + 100, y + s / 2 + 12, 'axial — along the axis', 10.5, c704.green, 'middle', '700'))
  g.push(somYLine(x + s / 2, y + s / 2, x + s / 2 + 30, y + s / 2 - 30, c704.amber, 1.6, '4 3'))
  g.push(somYTxt(x + s / 2 + 64, y + s / 2 - 36, 'no shear arrows: symmetry', 10.5, c704.amber, 'start', '700'))
  g.push(somYTxt(x + s / 2 + 64, y + s / 2 - 22, 'makes these planes principal', 10.5, c704.amber, 'start', '700'))
  g.push(somYTxt(x - 60, y + s + 72, 'radial ~ 0 at the wall (third principal, out of plane)', 10.5, c704.mid, 'start', '700'))
  g.push(somYPill(340, 316, '60 / 30 / ~0 — Mohr reads this state with NO rotation at all', 12))
  return somYSvg(680, 340, 'The vessel stress element: hoop 60, axial 30, radial about zero, already principal', g)
}

const somYF4 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE VESSEL MOHR TRIPLE — IN-PLANE 15, ABSOLUTE 30', 12, c704.ink))
  const y0 = 300, x0 = 70, ppm = 8.6
  g.push(somYArrow(x0, y0, 630, y0, c704.ink, 2))
  g.push(somYTxt(596, y0 + 30, 'sigma (MPa)', 10.5, c704.mid, 'start'))
  for (const v of [0, 15, 30, 45, 60]) g.push(somYDot(x0 + v * ppm, y0, c704.mid, 2.5), somYTxt(x0 + v * ppm + (v === 30 ? -16 : v === 60 ? 16 : 0), y0 + 16, String(v), 10.5, c704.mid))
  const c1x = x0 + 45 * ppm, r1 = 15 * ppm
  const c3x = x0 + 30 * ppm, r3 = 30 * ppm
  g.push(somYCirc(c1x, y0, r1, 'none', c704.teal, 2.6))
  g.push(somYCirc(c3x, y0, r3, 'none', c704.amber, 2.4, '6 4'))
  g.push(somYDot(x0 + 60 * ppm, y0, c704.ink, 4), somYTxt(x0 + 60 * ppm + 38, y0 - 10, 'hoop 60', 10.5, c704.ink, 'middle', '700'))
  g.push(somYDot(x0 + 30 * ppm, y0, c704.ink, 4), somYTxt(x0 + 30 * ppm + 22, y0 - 26, 'axial 30', 10.5, c704.ink, 'start', '700'))
  g.push(somYDot(x0, y0, c704.ink, 4), somYTxt(x0, y0 - 10, 'radial 0', 10, c704.ink, 'middle', '700'))
  g.push(somYDot(c1x, y0 - r1, c704.teal, 4), somYTxt(c1x, y0 - r1 - 8, 'in-plane max shear 15', 10.5, c704.teal, 'middle', '700'))
  g.push(somYDot(c3x, y0 - r3, c704.amber, 4), somYTxt(c3x + 100, y0 - r3 + 4, 'ABSOLUTE max shear 30', 10.5, c704.amber, 'start', '700'))
  g.push(somYTxt(c3x + 100, y0 - r3 + 20, 'on the hoop-radial planes', 10.5, c704.amber, 'start', '700'))
  g.push(somYPill(340, 578, 'the 3-D law: with radial ~ 0 the absolute max shear doubles the in-plane read', 12))
  return somYSvg(680, 600, 'The vessel Mohr circles in three dimensions: the in-plane shear 15 and the absolute 30', g)
}

const somYF5 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE SPHERE COMPARISON — HALF THE HOOP, ZERO SHEAR EVERYWHERE', 12, c704.ink))
  g.push(somYTxt(180, 52, 'CYLINDER (the F3 element)', 11, c704.ink, 'middle', '700'))
  const x1 = 130, y1 = 80, s1 = 100
  g.push(somYRect(x1, y1, s1, s1, 'none', c704.ink, 2.2))
  g.push(somYArrow(x1 - 40, y1 + s1 / 2, x1 - 6, y1 + s1 / 2, c704.teal, 2.2), somYArrow(x1 + s1 + 40, y1 + s1 / 2, x1 + s1 + 6, y1 + s1 / 2, c704.teal, 2.2))
  g.push(somYArrow(x1 + s1 / 2, y1 - 22, x1 + s1 / 2, y1 - 4, c704.green, 2.2), somYArrow(x1 + s1 / 2, y1 + s1 + 24, x1 + s1 / 2, y1 + s1 + 4, c704.green, 2.2))
  g.push(somYTxt(x1 + s1 / 2, y1 - 40, '60', 10.5, c704.teal, 'middle', '700'), somYTxt(x1 + s1 / 2, y1 + s1 + 40, '30', 10.5, c704.green, 'middle', '700'))
  g.push(somYTxt(180, 236, 'circle centre 45, R 15 (in-plane)', 10, c704.mid, 'middle', '700'))
  g.push(somYTxt(500, 52, 'SPHERE (same r, t, p)', 11, c704.ink, 'middle', '700'))
  const x2 = 450, y2 = 80, s2 = 100
  g.push(somYRect(x2, y2, s2, s2, 'none', c704.ink, 2.2))
  const arrs: [number, number, number, number][] = [[x2 - 40, y2 + s2 / 2, x2 - 6, y2 + s2 / 2], [x2 + s2 + 40, y2 + s2 / 2, x2 + s2 + 6, y2 + s2 / 2], [x2 + s2 / 2, y2 - 22, x2 + s2 / 2, y2 - 4], [x2 + s2 / 2, y2 + s2 + 34, x2 + s2 / 2, y2 + s2 + 4], [x2 - 28, y2 - 28, x2 - 6, y2 - 6], [x2 + s2 + 28, y2 + s2 + 28, x2 + s2 + 6, y2 + s2 + 6]]
  for (const [ax, ay, bx, by] of arrs) g.push(somYArrow(ax, ay, bx, by, c704.amber, 2.2))
  g.push(somYTxt(x2 + s2 / 2, y2 - 40, '30 every direction', 10.5, c704.amber, 'middle', '700'))
  g.push(somYTxt(500, 236, 'circle shrinks to a POINT at 30', 10, c704.amber, 'middle', '700'))
  g.push(somYLine(636, 56, 636, 130, c704.sep, 1.4), somYDot(636, 100, c704.amber, 6))
  g.push(somYTxt(636, 146, 'R = 0', 9.5, c704.amber, 'middle', '700'))
  g.push(somYPill(340, 288, 'equal principal stresses → zero shear on EVERY plane: the hydrostatic-tension limit', 12))
  g.push(somYTxt(340, 326, 'sigma_sphere = pr/2t = 30.0 MPa — HALF the cylinder hoop at identical p, r, t', 11, c704.ink, 'middle', '700'))
  return somYSvg(680, 348, 'The sphere comparison: the cylinder element against the uniform sphere element and the point circle', g)
}

const somYF6 = (): string => {
  const g: string[] = []
  g.push(somYTxt(340, 20, 'THE SWELLING LEDGER — RADIAL GROWTH AND VOLUME', 12, c704.ink))
  g.push(somYTxt(30, 60, 'delta_r (mm)', 11, c704.ink, 'start', '700'))
  g.push(somYRect(140, 48, 152, 16, c704.teal, c704.ink, 1.5), somYTxt(300, 60, 'cylinder 0.03825', 10.5, c704.teal, 'start', '700'))
  g.push(somYRect(140, 70, 63, 16, c704.amber, c704.ink, 1.5), somYTxt(210, 82, 'sphere 0.01575', 10.5, c704.amber, 'start', '700'))
  g.push(somYLine(140, 44, 140, 92, c704.sep, 1.4))
  g.push(somYTxt(30, 130, 'volumetric (micro)', 11, c704.ink, 'start', '700'))
  g.push(somYRect(140, 118, 228, 16, c704.teal, c704.ink, 1.5), somYTxt(374, 130, 'cylinder 570.0', 10.5, c704.teal, 'start', '700'))
  g.push(somYRect(140, 140, 126, 16, c704.amber, c704.ink, 1.5), somYTxt(272, 152, 'sphere 315.0', 10.5, c704.amber, 'start', '700'))
  g.push(somYLine(140, 114, 140, 162, c704.sep, 1.4))
  g.push(somYTxt(30, 200, 'eps_hoop 255.0 / eps_axial 60.0 micro (cylinder) — eps 105.0 uniform (sphere)', 10.5, c704.mid, 'start', '700'))
  g.push(somYTxt(30, 222, 'E 200 GPa, nu 0.30 — the carried register; delta_r = r·eps_hoop', 10.5, c704.mid, 'start', '700'))
  g.push(somYPill(340, 270, 'the sphere swells to 55.2631579 percent of the cylinder read — at half the peak stress', 12))
  g.push(somYTxt(340, 316, 'why LPG bullets and deep-sea housings are spherical, told in engine numbers', 11, c704.ink, 'middle', '700'))
  return somYSvg(680, 340, 'The swelling ledger: radial growth and volumetric strain bars for the cylinder and the sphere', g)
}

// two solution figures somYSol1, somYSol2
const somYSol1 = (): string => {
  const g: string[] = []
  g.push(somYTxt(170, 20, 'the exercise vessel, cut lengthwise', 11, c704.ink, 'middle', '700'))
  const cx = 170, cy = 130, r = 88
  g.push(`<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}" fill="none" stroke="${c704.ink}" stroke-width="8"/>`)
  g.push(`<path d="M ${cx - 76} ${cy} A 76 76 0 0 0 ${cx + 76} ${cy}" fill="none" stroke="${c704.ink}" stroke-width="3"/>`)
  for (const a of [35, 75, 105, 145]) {
    const th = (Math.PI * a) / 180
    g.push(somYArrow(cx - 66 * Math.cos(th), cy + 66 * Math.sin(th), cx - 44 * Math.cos(th), cy + 44 * Math.sin(th), c704.red, 2))
  }
  g.push(somYTxt(cx, cy + 106, 'p 2.4 MPa · r 200 mm · t 4 mm', 10.5, c704.red, 'middle', '700'))
  g.push(somYRect(cx - r - 6, cy - 6, 12, 12, c704.teal, c704.ink, 1.4), somYRect(cx + r - 6, cy - 6, 12, 12, c704.teal, c704.ink, 1.4))
  g.push(somYTxt(cx, 266, 'sigma_h = pr/t = 120.0 MPa', 10.5, c704.teal, 'middle', '700'), somYTxt(cx, 282, 'sigma_a = pr/2t = 60.0 MPa', 10.5, c704.teal, 'middle', '700'))
  g.push(somYPill(170, 304, 'p·pi·r² = 301.5928947 kN on the ring', 11))
  return somYSvg(340, 320, 'Solution figure: the exercise vessel cut lengthwise with its engine readings', g)
}

const somYSol2 = (): string => {
  const g: string[] = []
  g.push(somYTxt(170, 20, 'the exercise vessel Mohr triple', 11, c704.ink, 'middle', '700'))
  const y0 = 150, x0 = 40, ppm = 1.7
  g.push(somYArrow(x0, y0, 330, y0, c704.ink, 2))
  for (const v of [0, 30, 60, 90, 120]) g.push(somYDot(x0 + v * ppm, y0, c704.mid, 2.2), somYTxt(x0 + v * ppm + (v === 0 ? -12 : v === 60 ? -14 : v === 120 ? 14 : 0), y0 + 14, String(v), 10.5, c704.mid))
  g.push(somYCirc(x0 + 90 * ppm, y0, 30 * ppm, 'none', c704.teal, 2.2))
  g.push(somYCirc(x0 + 60 * ppm, y0, 60 * ppm, 'none', c704.amber, 2, '5 4'))
  g.push(somYDot(x0 + 120 * ppm, y0, c704.ink, 3.6), somYTxt(x0 + 120 * ppm + 36, y0 - 9, 'hoop 120', 10.5, c704.ink, 'middle', '700'))
  g.push(somYDot(x0 + 60 * ppm, y0, c704.ink, 3.6), somYTxt(x0 + 60 * ppm - 24, y0 - 9, 'axial 60', 10.5, c704.ink, 'end', '700'))
  g.push(somYDot(x0, y0, c704.ink, 3.6), somYTxt(x0 - 4, y0 - 9, 'r = 0', 10.5, c704.ink, 'end', '700'))
  g.push(somYDot(x0 + 90 * ppm, y0 - 30 * ppm, c704.teal, 3.4), somYTxt(x0 + 90 * ppm, y0 - 20, 'in-plane 30', 10.5, c704.teal, 'middle', '700'))
  g.push(somYDot(x0 + 60 * ppm, y0 - 60 * ppm, c704.amber, 3.4), somYTxt(x0 + 96, y0 - 110, 'ABSOLUTE 60', 10.5, c704.amber, 'start', '700'))
  g.push(somYPill(170, 300, 'same shape as WS10, doubled: p 2.4 vs 1.2 MPa', 11))
  return somYSvg(340, 320, 'Solution figure: the exercise vessel Mohr circles with the in-plane and absolute shear reads', g)
}
export const lessonSom704: Lesson = {
  id: 'som-thin-cylinders-pressure',
  number: '7.4',
  title: 'Thin Cylinders Under Pressure',
  concepts: ['thin-walled vessel', 'hoop stress', 'axial stress', 'radial stress', 'the 2:1 ratio', 'absolute maximum shear', 'volumetric strain', 'spherical efficiency'],
  objectives: [
    'Earn the hoop and axial stresses of a thin cylinder from two free-body cuts',
    'Read the vessel state through Mohr — in-plane 15 against the absolute 30',
    'Price the swelling: hoop and axial strains, radial growth, volumetric strain',
    'Explain the sphere efficiency from the uniform-stress point-circle limit',
  ],
  prerequisites: ['som-strain-gauges-rosettes'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Structure That Is Already Principal' },
    { kind: 'para', text: 'Every state this chapter has transformed needed work: a beam point had its bending stress and shear stress gathered off the section, an element had to be rotated through theta, a rosette had to be resolved from three gauge readings. The pressure vessel skips all of it. Pressurize a thin cylindrical shell and symmetry does the rotating for you — the hoop direction, the axial direction and the radial direction arrive as principal directions, with no shear on their planes and nothing left to transform. The vessel is the chapter cashing in: seat 7.1 built the circle, and this lesson hands it a state that sits on its own diameter to begin with.' },
    { kind: 'para', text: 'Thin is a working condition, not an adjective. The wall must be thin enough that the stress does not vary appreciably through it — the honest rule of thumb is t/r of at most about 0.1, and our carried vessel works at t/r = 3/150 = 0.02, comfortably inside. What thinness buys is a uniform stress through the wall, so the free-body cuts of this lesson read like the beam cuts of chapter 5: equilibrium alone, no elasticity needed. The thick-wall world beyond that bound (Lame\u2019s equations) is real and waiting, but it is a different lesson; everything here is earned by two scissors cuts and the carried E 200 GPa and nu 0.30.' },
    { kind: 'para', text: 'A word on what the cuts assume, because the assumptions are the honesty of the whole lesson. First, the pressure is GAUGE — the atmosphere outside presses back, and the net load on the wall is the difference; a vacuum vessel would run the same laws with the sign flipped and buckling, not bursting, as the failure mode. Second, the weight of the shell and its contents is ignored: for a horizontal gas vessel the additional bending stress from self-weight is orders of magnitude below the membrane pair, and codes add it only where supports introduce real local bending. Third, the ends are assumed far from the stations we read — within roughly one diameter of a dome or a stiffener joint, bending disturbances decay and the membrane state of this lesson resumes. None of the three assumptions touches the numbers that follow; all three tell you where those numbers stop being the whole story.' },
    { kind: 'para', text: 'Why does symmetry do the rotating? Because a cylinder has no preferred diagonal. Rotate the vessel about its axis by any angle and the geometry, the load and the wall all look identical; if a shear stress existed on the hoop-axial element faces, that rotation would have to produce a physically different state from an identical one — a contradiction. The same argument kills any principal direction other than hoop, axial and radial: those three are the only directions the vessel can tell apart, so they are the only directions the stresses can align with. This is the deepest tool in the chapter, and the cheapest to apply: before transforming any state, ask what the STRUCTURE itself can distinguish. The beam could distinguish every direction off its axis, so its states needed real rotations; the vessel can distinguish only three, and they arrive principal for free.' },
    { kind: 'figure', caption: 'Figure F1 — The hoop free body: the cylinder split lengthwise, the pressure load p·2r·L against the two wall-tension bands, reading sigma_h = pr/t = 60.0 MPa', svg: somYF1() },
    { kind: 'para', text: 'Figure F1 performs the first cut. Slice the cylinder lengthwise through a diametral plane and keep the lower half; over the length L, the gas pressure pushes that half-tube downward with total force p × 2r × L, the projected footprint of the curved wall. What holds it? The two wall bands at the cut edges, each of cross-section t·L, each carrying the hoop tension sigma_h·t·L. Balance the two and the length cancels: sigma_h = pr/t. With the carried vessel — r 150 mm, t 3 mm, p 1.2 MPa gauge — the hoop reads 60.0 MPa. This is the bigger twin of the vessel\u2019s two stresses, and it will explain in a moment why pipes split along their length rather than around it.' },
    { kind: 'example', title: 'Worked example — WS10: the cylinder derived, both cuts', steps: [
      'The carried vessel: steel cylinder, mean radius r 150 mm, wall t 3 mm, internal gauge pressure p 1.2 MPa; the thin-wall bound t/r 0.02 sits inside the honest 0.1.',
      'Hoop cut: p·2r·L against 2·sigma_h·t·L gives sigma_h = pr/t = 1.2 × 150/3 = 60.0 MPa.',
      'Axial cut: the pressure disc p·pi·r² = 84.8230016 kN pushes the closed end out; the wall ring 2·pi·r·t = 2827.4333882 mm² carries it, so sigma_a = pr/2t = 30.0 MPa.',
      'The ratio is structural, not numeric: sigma_h/sigma_a = 2 exactly — the hoop is twice the axial in ANY thin cylinder, whatever p, r and t are.',
      'Radial stress at the wall is roughly zero: it ranges from −p inside to 0 outside, and against 60 MPa a 1.2 MPa spread is noise at thin-wall accuracy.',
    ], answer: 'Hoop 60.0 MPa, axial 30.0 MPa, radial about zero — the 2:1 vessel pair earned by two free-body cuts, the thin-wall bound honest at t/r 0.02.' },
    { kind: 'figure', caption: 'Figure F2 — The axial force balance: the pressure disc p·pi·r² = 84.8230016 kN against the wall ring 2·pi·r·t = 2827.4333882 mm², reading sigma_a = 30.0 MPa', svg: somYF2() },
    { kind: 'para', text: 'Figure F2 is the second cut, and it answers the question the first one cannot: what pulls the vessel ENDWISE? Cap the tube and the pressure now acts on the projected disc of area pi·r², pushing the end out with p·pi·r² = 84.8230016 kN. The only material in the way is the wall ring of circumference 2·pi·r and thickness t — 2827.4333882 mm² of steel — so the axial stress is pr/2t, exactly half the hoop. Notice what the two cuts have in common: neither used E, neither used nu, neither used Mohr. Equilibrium alone fixed both principal stresses, which is why the vessel reads as the cleanest application of everything seats 7.1 through 7.3 built.' },
    { kind: 'heading', text: 'Why Pipes Split Lengthwise' },
    { kind: 'para', text: 'The 2:1 ratio is the most consequential pair of numbers in vessel design. The hoop stress stretches the wall AROUND the circumference; the axial stress pulls ALONG the tube. A crack, a seam or a rust pit is a stress riser, and it will run perpendicular to the biggest tension — so a weak line in a pipe wall finds itself aligned with the axial stress and then pried apart by the hoop. The result is the everyday observation this lesson explains: pressurized pipes fail by splitting LENGTHWISE into two long lips, not by breaking cleanly around their circumference. The failure mode was never a mystery of materials; it is the 2:1 ratio wearing work clothes.' },
    { kind: 'para', text: 'It also prices the welds. A longitudinal seam weld carries the hoop stress — the bigger twin — while a circumferential seam only ever carries the axial. Designers who must weld therefore put their best inspection effort into the long seams, and codes price the two seam classes differently. Nothing about that judgment needs a computer: sigma_h = pr/t and sigma_a = pr/2t, balanced on a napkin, already rank the risks. The carried vessel works its hoop at 60.0 MPa against a 120 MPa brief — a margin of 60 MPa that lesson exercises will walk through as a design brief.' },
    { kind: 'para', text: 'The failure folklore has a chemistry echo worth one sentence. Where a steel pipe rusts from the outside, the loss is rarely uniform — it pits, and a pit is a small lens of missing wall whose sharpest axis runs along the pipe. The hoop stress prying across that sharp axis is twice the axial prying along it, so pits burst outward into lengthwise splits for the same reason seams rank the way they do. The 2:1 ratio is thus the common cause behind THREE observations students meet before they ever meet the equation: the lengthwise split, the inspected long seam, and the rust pit that always seems to find the worst possible orientation. Mechanics rarely invents new failure modes; it explains the ones the world already showed you.' },
    { kind: 'figure', caption: 'Figure F3 — The vessel element: hoop 60.0 MPa and axial 30.0 MPa on planes that symmetry has already made principal, radial about zero', svg: somYF3() },
    { kind: 'para', text: 'Figure F3 packages the state the way seat 7.1 would want to receive it: a square element with tension arrows on four faces, hoop 60.0 MPa horizontal, axial 30.0 MPa vertical, and — the honest detail — no shear arrows at all. Symmetry guarantees that the element cut along the hoop and axial directions carries no shear: any diagonal cut would have to explain why the vessel prefers one diagonal over its mirror, and the cylinder has no such preference. A state with zero shear on its faces is principal by definition; the theta_p hunt of seat 7.1 ends here at theta_p = 0 before it starts.' },
    { kind: 'heading', text: 'The Vessel Through Mohr: In-Plane 15, Absolute 30' },
    { kind: 'para', text: 'Feed the state into seat 7.1\u2019s circle as a two-dimensional plane-stress problem — hoop and axial only — and the circle has centre (sigma_h + sigma_a)/2 = 45 MPa and radius (sigma_h − sigma_a)/2 = 15 MPa. The maximum in-plane shear is 15.0 MPa, living on planes at 45 degrees to the hoop direction, with a normal stress of 45 MPa on them. So far the chapter grammar, exactly as advertised. But the vessel carries a THIRD principal stress — the radial, about zero — and seat 7.1\u2019s circle was silent about it because a plane-stress circle is a two-dimensional projection of a three-dimensional answer.' },
    { kind: 'para', text: 'The full read draws three circles, one per pair of principal directions: hoop-axial (60/30), axial-radial (30/0) and hoop-radial (60/0). The biggest radius wins the absolute maximum shear, and here it is the hoop-radial pair: (60 − 0)/2 = 30.0 MPa, TWICE the in-plane read, on planes at 45 degrees between the hoop and radial directions. The lesson is bigger than the vessel: whenever the out-of-plane principal value lies outside the in-plane pair, the plane-stress circle understates the true maximum shear. The vessel is where the 2-D grammar of seats 7.1 and 7.2 meets its 3-D honesty clause.' },
    { kind: 'figure', caption: 'Figure F4 — The vessel Mohr triple: the three circles on one sigma axis, the in-plane max shear 15.0 MPa against the ABSOLUTE max shear 30.0 MPa on the hoop-radial planes', svg: somYF4() },
    { kind: 'callout', tone: 'warn', title: 'The 30-versus-15 trap', text: 'A student who only ever drew the in-plane circle answers 15 MPa and moves on — and for the vessel that answer is off by a factor of two. The absolute maximum shear stress is the largest of the three pairwise half-differences (sigma_1 − sigma_2)/2, (sigma_2 − sigma_3)/2, (sigma_1 − sigma_3)/2, and with principal values 60, 30 and about 0 the winner is (60 − 0)/2 = 30 MPa on the hoop-radial planes. Any time the smallest principal value is NOT the in-plane minimum, the out-of-plane pair outranks the in-plane one. Torsion bars, pressure vessels and shafts under combined load all live in this gap; the exercises will make you compute both reads every time.' },
    { kind: 'heading', text: 'The Swelling: Strains, Growth, and Volume' },
    { kind: 'para', text: 'Stresses principal by symmetry hand their strains to Hooke with the same elegance. The hoop strain combines its own stress with Poisson\u2019s pull-back from the axial: eps_h = (sigma_h − nu·sigma_a)/E = (60 − 0.3 × 30)/200000 = 255.0 microstrain. The axial strain does the mirror calculation: eps_a = (sigma_a − nu·sigma_h)/E = (30 − 0.3 × 60)/200000 = 60.0 microstrain. The vessel lengthens by 60 micro per unit length and swells by 255 micro around its girth — the shell grows 4.25 times faster around than along, a direct fingerprint of the 2:1 stress ratio working through Poisson.' },
    { kind: 'para', text: 'Radial growth falls out of the hoop strain without any new mechanics: a circle of radius r growing at hoop strain eps_h gains delta_r = r·eps_h = 150 × 2.55e-4 = 0.03825 mm — the diameter widens 0.0765 mm, about the thickness of a human hair, per atmosphere-and-a-bit of gauge pressure. The volumetric strain of the enclosed gas adds the three principal strains: 2·eps_h + eps_a = 570.0 microstrain, so a litre of vessel volume becomes 1.00057 litres. Small numbers, but they are the numbers relief valves, clearance fits and strapping tensions quietly live by.' },
    { kind: 'para', text: 'The strain ledger also feeds the rosette lesson directly, and the connection is worth spelling out. Bond a 45-degree rosette to the outside of the carried vessel — gauges along the hoop, along the 45-degree diagonal and along the axis — and it reads eps_0 = 255.0, eps_90 = 60.0 and eps_45 = eps_avg + gamma_xy/2 = (255.0 + 60.0)/2 + 0 = 157.5 microstrain: the zero gamma_xy is the signature of an already-principal state, the experimental confirmation that symmetry left no shear to resolve. The gauge walk of seat 7.3 thus ends where this lesson begins: three voltages, one state, and a circle that needs no rotation. The seat 7.2 strain circle of this vessel would have centre (255.0 + 60.0)/2 = 157.5 micro and radius (255.0 − 60.0)/2 = 97.5 micro — the same 2:1 ratio carried into strain language by Hooke and Poisson together.' },
    { kind: 'table', caption: 'The WS10 cylinder ledger — every number engine-pinned', head: ['quantity', 'value', 'how it was earned'], rows: [
      ['sigma_h (hoop)', '60.0 MPa', 'burst balance p·2r·L = sigma_h·2t·L'],
      ['sigma_a (axial)', '30.0 MPa', 'end balance p·pi·r² = sigma_a·2·pi·r·t'],
      ['sigma_r (radial)', '~ 0 MPa', '−p inside to 0 outside; noise vs 60'],
      ['max shear in-plane', '15.0 MPa', '(sigma_h − sigma_a)/2, 45 deg planes'],
      ['max shear ABSOLUTE', '30.0 MPa', '(sigma_h − sigma_r)/2, hoop-radial planes'],
      ['eps_hoop', '255.0 micro', '(sigma_h − nu·sigma_a)/E'],
      ['eps_axial', '60.0 micro', '(sigma_a − nu·sigma_h)/E'],
      ['delta_r', '0.03825 mm', 'r·eps_h = 150 × 2.55e-4'],
      ['volumetric strain', '570.0 micro', '2·eps_h + eps_a'],
      ['t required at 120 MPa brief', '1.5 mm', 't = pr/sigma_allow'],
    ] },
    { kind: 'heading', text: 'The Sphere: the Point-Circle Limit' },
    { kind: 'para', text: 'Curve the vessel the other way — make it spherical with the same r 150 mm, t 3 mm and p 1.2 MPa — and every tangential direction becomes simultaneously a hoop and an axial direction. The stress is sigma = pr/2t = 30.0 MPa in EVERY tangential direction: equal to the cylinder\u2019s axial, HALF its hoop. No direction is preferred, so no shear exists on any plane through the point, and the Mohr circle of seat 7.1 shrinks to a single point at 30 MPa. That point-circle is the hydrostatic-tension limit the 7.1 grammar promised and rarely delivered: an honest circle of radius zero.' },
    { kind: 'para', text: 'The strains follow the uniform state: eps = sigma(1 − nu)/E = 30 × 0.7/200000 = 105.0 microstrain in every tangential direction, radial growth delta_r = 150 × 1.05e-4 = 0.01575 mm, and volumetric strain 3·eps = 315.0 microstrain — against the cylinder\u2019s 570.0. The sphere works its wall at half the peak stress AND swells less, from the same metal at the same pressure. That double win is the whole reason LPG bullets, deep-sea housings and astronaut pressure vessels are spheres wherever geometry allows; where it does not, the cylinder\u2019s axial direction gets recruited with domed ends that keep the shell close to the membrane ideal.' },
    { kind: 'figure', caption: 'Figure F5 — The sphere comparison: the cylinder element 60/30 against the sphere\u2019s uniform 30-every-direction, the Mohr circle shrunk to a point at R = 0', svg: somYF5() },
    { kind: 'figure', caption: 'Figure F6 — The swelling ledger: delta_r 0.03825 against 0.01575 mm and volumetric 570.0 against 315.0 microstrain, the sphere\u2019s double win in bars', svg: somYF6() },
    { kind: 'table', caption: 'Cylinder versus sphere at identical p 1.2 MPa, r 150 mm, t 3 mm', head: ['quantity', 'cylinder', 'sphere', 'the honest read'], rows: [
      ['peak membrane stress', '60.0 MPa hoop', '30.0 MPa uniform', 'the sphere works the wall at HALF the peak'],
      ['stress state', '60 / 30 / ~0', '30 / 30 / ~0', 'cylinder 2:1; sphere equal-equal'],
      ['max shear in-plane', '15.0 MPa', '0 MPa', 'the sphere has none on any plane'],
      ['max shear absolute', '30.0 MPa', '0 MPa', 'point-circle: R = 0'],
      ['tangential strain', '255.0 micro', '105.0 micro', 'uniform beats the hoop-ladder'],
      ['axial strain', '60.0 micro', '105.0 micro', 'the sphere strains equally everywhere'],
      ['delta_r', '0.03825 mm', '0.01575 mm', 'the sphere swells under half as far'],
      ['volumetric strain', '570.0 micro', '315.0 micro', '55.2631579 percent of the cylinder\u2019s'],
    ] },
    { kind: 'heading', text: 'The Design Walk and the Chapter\u2019s Close' },
    { kind: 'para', text: 'Design is the same arithmetic run backwards. The brief: a vessel of radius 150 mm must hold p 1.2 MPa at a hoop stress no more than 120 MPa. The hoop law inverts without ceremony: t = pr/sigma_allow = 1.2 × 150/120 = 1.5 mm. The carried vessel\u2019s seated wall of 3 mm therefore clears the brief with a 60 MPa margin — it works at 60.0 against a 120 ceiling, a factor of two, exactly the safety posture codes expect of a vessel whose failure mode is a lengthwise rip. Add the corrosion allowance and the rolling tolerance and the seated 3 mm is a sensible shop answer, not an accident.' },
    { kind: 'para', text: 'The same walk prices the shell\u2019s other quiet decisions. The absolute-max-shear clause sets what the material must survive in shear: 30.0 MPa against the carried steel\u2019s shear yield 144.3376 MPa — a wide margin, which is why thin gas vessels fail by tearing at defects long before any shear mechanism wakes. The strain ledger sets the clearances: a pipe sliding into this vessel\u2019s end fitting must tolerate 0.03825 mm of radial growth plus the axial stretch of 60 micro per metre of shell, or the joint will feel the pressure as a pre-load it was never designed for. And the dome question — where a cylinder must end, the head that closes it — is priced by the same 2:1 arithmetic bent into a meridian, the first step into the thin-shell theory this book deliberately leaves at the door.' },
    { kind: 'para', text: 'One echo closes the chapter. The WS12 junction state — the carried I-beam\u2019s web-flange junction at the peak moment, sigma_x 42.4612787 MPa with tau_xy 3.4017274 MPa — went through seat 7.1\u2019s circle: centre 21.2306394, R 21.5014371, sigma_1 42.7320765, sigma_2 −0.2707977, theta_p 4.5514865 degrees. Every number of that walk was necessary: the beam needed its state gathered, rotated and read. The vessel needed nothing — its state arrived principal, and the only honest work was remembering to add the third circle. That contrast is the chapter\u2019s parting lesson: transformation is a tool for states that are not yet principal, and the best engineers know when the tool has no work to do.' },
    { kind: 'example', title: 'Worked example — WS11: the sphere priced and the point-circle read', steps: [
      'Same r 150 mm, t 3 mm, p 1.2 MPa: sigma = pr/2t = 30.0 MPa in every tangential direction.',
      'Equal principal stresses mean zero shear on EVERY plane: the Mohr circle has radius R = 0 — the hydrostatic-tension limit.',
      'Strain by Hooke with the biaxial correction: eps = sigma(1 − nu)/E = 30 × 0.7/200000 = 105.0 microstrain.',
      'Radial growth delta_r = r·eps = 0.01575 mm — less than half the cylinder\u2019s 0.03825 mm.',
      'Volumetric strain 3·eps = 315.0 micro vs the cylinder\u2019s 570.0: the sphere swells to 55.2631579 percent of the cylinder volume strain at half the peak stress.',
    ], answer: 'The sphere works at 30.0 MPa uniform with a point-circle Mohr read, strains 105.0 micro equally in all tangential directions, and swells 0.01575 mm — the efficiency story in four engine numbers.' },
    { kind: 'example', title: 'Worked example — WS12: the beam junction echo', steps: [
      'The carried WS9 I-beam junction at the peak moment: sigma_x 42.4612787 MPa, tau_xy 3.4017274 MPa — a state that is NOT principal.',
      'The seat 7.1 circle: centre (42.4612787 + 0)/2 = 21.2306394 MPa, R = sqrt(21.2306394² + 3.4017274²) = 21.5014371 MPa.',
      'The reads: sigma_1 42.7320765 MPa, sigma_2 −0.2707977 MPa, theta_p 4.5514865 degrees — a real rotation was needed.',
      'The contrast: the vessel\u2019s state needed theta_p = 0; the beam\u2019s needed 4.5514865 degrees and a full circle walk to price its max shear 21.5014371 MPa.',
      'The close: transformation is the tool for states not yet principal — and the craft is knowing when the state already sits on its own diameter.',
    ], answer: 'The junction echoes through the 7.1 circle at centre 21.2306394, R 21.5014371, sigma_1 42.7320765, theta_p 4.5514865 deg — against the vessel\u2019s theta_p 0, the chapter\u2019s closing contrast.' },
    { kind: 'terms', items: [
      { term: 'Thin-walled vessel', def: 'A pressurized shell whose wall is thin enough that stress is uniform through it — the honest bound t/r of at most about 0.1, with the carried vessel at 0.02.' },
      { term: 'Hoop stress', def: 'The circumferential tension sigma_h = pr/t, the vessel\u2019s bigger principal stress, carried by the wall bands that hold the burst of any lengthwise half-tube free body.' },
      { term: 'Axial stress', def: 'The endwise tension sigma_a = pr/2t, carried by the wall ring that resists the pressure pushing the closed ends out; always half the hoop in a thin cylinder.' },
      { term: 'Radial stress', def: 'The through-wall compression ranging from −p at the inside face to 0 at the outside; treated as approximately zero at the wall in the thin-wall law, and the third principal value of the vessel state.' },
      { term: 'The 2:1 ratio', def: 'sigma_h = 2·sigma_a exactly, a structural consequence of the two free-body cuts; the reason pressurized pipes split lengthwise and longitudinal seams are inspected hardest.' },
      { term: 'Absolute maximum shear', def: 'The largest of the three pairwise half-differences of principal stresses; with radial about zero it is sigma_h/2 = 30 MPa on the hoop-radial planes — twice the in-plane 15 MPa the 2-D circle shows.' },
      { term: 'Volumetric strain', def: 'The sum of the three principal strains — 2·eps_h + eps_a = 570.0 microstrain for the carried cylinder, 3·eps = 315.0 micro for the sphere; the number relief valves and clearance fits live by.' },
      { term: 'Spherical efficiency', def: 'The sphere\u2019s double win at identical p, r, t: half the peak membrane stress and less than half the swelling (delta_r 0.01575 vs 0.03825 mm), which is why storage bullets are spheres.' },
    ] },
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A thin cylinder carries p 0.8 MPa at mean radius 100 mm with wall 2.5 mm. Read its hoop and axial stresses and state the ratio.', solution: [
          'The hoop law: sigma_h = pr/t = 0.8 × 100/2.5 = 32.0 MPa.',
          'The axial law: sigma_a = pr/2t = 0.8 × 100/5 = 16.0 MPa.',
          'The ratio 32.0/16.0 = 2 exactly — the structural 2:1, independent of p, r and t.',
          'The thin-wall bound: t/r = 2.5/100 = 0.025, comfortably inside the honest 0.1.',
        ], answer: 'Hoop 32.0 MPa, axial 16.0 MPa — the 2:1 pair exactly, at t/r 0.025.' },
        { q: 'A spherical vessel of radius 250 mm and wall 5 mm holds p 1.6 MPa. What does its wall carry, and what would a cylinder of the same r, t and p carry?', solution: [
          'Sphere: sigma = pr/2t = 1.6 × 250/10 = 40.0 MPa, uniform in every tangential direction.',
          'Cylinder hoop: pr/t = 1.6 × 250/5 = 80.0 MPa.',
          'The sphere works the wall at HALF the cylinder hoop — 40.0 against 80.0 — the efficiency ratio pr/2t : pr/t.',
          'The cylinder\u2019s axial would read 40.0 MPa: the sphere\u2019s uniform value IS the cylinder axial, everywhere.',
        ], answer: 'Sphere 40.0 MPa uniform; the same-geometry cylinder hoods at 80.0 MPa — exactly half.' },
        { q: 'For the carried WS10 vessel (r 150 mm, t 3 mm, p 1.2 MPa), read the in-plane maximum shear stress and the planes it lives on.', solution: [
          'In-plane circle: centre (60 + 30)/2 = 45 MPa, radius (60 − 30)/2 = 15.0 MPa.',
          'The max in-plane shear is 15.0 MPa on planes at 45 degrees to the hoop direction.',
          'The normal stress on those planes equals the circle centre: 45 MPa.',
          'Hold the absolute read for L3 — the in-plane number is only ever the 2-D projection.',
        ], answer: 'In-plane max shear 15.0 MPa at 45 degrees to the hoop, on 45 MPa normal stress.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Design walk: a vessel of radius 200 mm must hold p 1.2 MPa at hoop stress at most 80 MPa. Find the minimum wall and check the thin-wall bound.', solution: [
          'Invert the hoop law: t = pr/sigma_allow = 1.2 × 200/80 = 3.0 mm.',
          'The bound: t/r = 3/200 = 0.015, deep inside the honest 0.1 — the thin-wall law is self-consistent at its own answer.',
          'At the seated t 3 mm the vessel works its hoop at exactly 80 MPa: zero margin, so practice would seat a corrosion allowance on top.',
          'The axial stress at that wall: pr/2t = 40.0 MPa — half the hoop, as always.',
        ], answer: 't_min 3.0 mm at t/r 0.015; the axial companion reads 40.0 MPa.' },
        { q: 'A cylinder of radius 150 mm must grow by delta_r = 0.06 mm under pressure. Find the hoop strain required and the hoop stress that produces it (nu 0.30, E 200 GPa).', solution: [
          'The growth law inverts: eps_h = delta_r/r = 0.06/150 = 4.0e-4 = 400.0 microstrain.',
          'Hooke for the vessel: eps_h = (sigma_h − nu·sigma_a)/E with sigma_a = sigma_h/2, so eps_h = sigma_h(1 − nu/2)/E = 0.85·sigma_h/E.',
          'Invert: sigma_h = eps_h·E/0.85 = 400e-6 × 200e9/0.85 = 94.1176471 MPa.',
          'The axial companion: sigma_a = 47.0588235 MPa — the 2:1 ratio intact.',
        ], answer: 'eps_h 400.0 micro; sigma_h 94.1176471 MPa (sigma_a 47.0588235 MPa) through the 0.85 Poisson factor.' },
        { q: 'Read the volumetric strain of the carried WS10 vessel and explain the 2 in 2·eps_h + eps_a.', solution: [
          'The ledger: eps_h 255.0 micro, eps_a 60.0 micro — engine-pinned.',
          'Volumetric: 2 × 255.0 + 60.0 = 570.0 microstrain.',
          'The 2 counts the two circumferential directions: the girth is a circle, and its area (hence the volume) scales with the SQUARE of the radius, so the hoop strain enters twice.',
          'The axial enters once: length scales linearly. One litre of vessel volume becomes 1.00057 litres.',
        ], answer: '570.0 microstrain — the hoop counted twice because area scales with r², the axial once.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Two cuts, one vessel: show from the free bodies that sigma_a = sigma_h/2 for ANY thin cylinder, and verify the identity on the WS10 numbers.', solution: [
          'Hoop cut: p·2r·L = sigma_h·2t·L gives sigma_h = pr/t.',
          'Axial cut: p·pi·r² = sigma_a·2·pi·r·t gives sigma_a = pr/2t.',
          'Divide: sigma_a/sigma_h = (pr/2t)/(pr/t) = 1/2 — structural, no numbers involved.',
          'Verification on the carries: 60.0 = 1.2 × 150/3 and 30.0 = 1.2 × 150/6; 30.0 = 60.0/2 exactly.',
        ], answer: 'Both laws reduce to pr/t and pr/2t; the ratio is 1/2 by algebra and 60.0/30.0 = 2 by the engine.' },
        { q: 'The vessel\u2019s absolute maximum shear: compute all three pairwise half-differences for the WS10 state (60/30/~0), identify the winner and its planes.', figures: [{ caption: 'The exercise vessel Mohr triple: the same three-circle read, with the in-plane 15 and the absolute 60 marked on the doubled geometry.', svg: somYSol2() }], solution: [
          'The three candidates: (sigma_h − sigma_a)/2 = 15.0, (sigma_a − sigma_r)/2 = 15.0, (sigma_h − sigma_r)/2 = 30.0 MPa.',
          'The winner is the hoop-radial pair: 30.0 MPa, TWICE the in-plane read.',
          'Its planes sit at 45 degrees between the hoop and radial directions — they cut THROUGH the wall, not around it.',
          'The 2-D circle of seats 7.1-7.2 never sees this read; it is the honest 3-D clause the vessel exposes.',
        ], answer: 'Absolute max shear 30.0 MPa on the hoop-radial 45-degree planes; both in-plane candidates read 15.0.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Judgment: for identical p, r, t, rank cylinder against sphere on peak stress, max shear and swelling, and say what each ranking buys the designer.', solution: [
          'Peak stress: sphere 30.0 = half the cylinder hoop 60.0 — the sphere needs half the wall for the same brief, or works at half the stress for the same wall.',
          'Max shear: the cylinder carries an absolute 30.0 MPa (hoop-radial); the sphere carries ZERO on every plane — shear-driven failure modes simply switch off.',
          'Swelling: delta_r 0.01575 vs 0.03825 mm, volumetric 315.0 vs 570.0 micro — the sphere distorts less, kinder to seals and clearances.',
          'The costs: spheres are harder to manufacture and to stack; hence domed cylindrical shells where geometry or logistics demands a cylinder.',
        ], answer: 'The sphere wins all three reads (30 vs 60 MPa, 0 vs 30 MPa shear, 0.01575 vs 0.03825 mm); manufacturing and logistics buy back the cylinder.' },
        { q: 'The carried vessel\u2019s brief is sigma_h at most 120 MPa. Price the margin at the seated t 3 mm, then find the wall that would just saturate the brief.', solution: [
          'Working hoop at t 3 mm: sigma_h = 60.0 MPa against the 120 ceiling — margin 60.0 MPa, a factor of two.',
          'The saturating wall: t = pr/sigma_allow = 1.2 × 150/120 = 1.5 mm.',
          'The margin story: the seated wall is twice the saturating one — the factor-of-two posture codes expect of a vessel whose failure is a lengthwise rip.',
          'At t 1.5 mm the axial companion would read 60.0 MPa — the hoop of the 3 mm vessel: the ratio never rests.',
        ], answer: 'Margin 60.0 MPa at t 3 mm; the brief saturates at t 1.5 mm.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A second vessel: p 3.0 MPa, r 120 mm, t 3 mm. Read its stress pair, its absolute max shear, and check the thin-wall bound.', figures: [{ caption: 'The exercise vessel cut lengthwise: the same two-cut earn at the doubled pressure, with the engine readings stamped.', svg: somYSol1() }], solution: [
          'Hoop: pr/t = 3.0 × 120/3 = 120.0 MPa; axial: pr/2t = 60.0 MPa — the 2:1 intact.',
          'Absolute max shear: (sigma_h − sigma_r)/2 = 120.0/2 = 60.0 MPa on the hoop-radial planes; the in-plane read is 30.0.',
          'Thin-wall bound: t/r = 3/120 = 0.025 — inside the honest 0.1.',
          'Doubling p against the WS10 geometry doubled both stresses: the laws are linear in p.',
        ], answer: 'Hoop 120.0, axial 60.0 MPa; absolute max shear 60.0 MPa (in-plane 30.0); t/r 0.025.' }, { q: 'The WS12 echo with a twist: the carried I-beam junction (sigma_x 42.4612787, tau_xy 3.4017274 MPa) against the WS10 vessel state — which state needed a rotation, and what are the two sigma_1 reads?', solution: [
          'The junction through the 7.1 circle: centre 21.2306394, R 21.5014371, sigma_1 42.7320765 MPa at theta_p 4.5514865 degrees.',
          'The vessel state: already principal — theta_p 0, sigma_1 = sigma_h = 60.0 MPa with no circle work at all.',
          'The two sigma_1 reads: 42.7320765 (beam junction) vs 60.0 (vessel hoop) — and only the beam needed the transformation machinery.',
          'The honest close: the vessel\u2019s only subtle read is the 3-D clause — absolute max shear 30.0 vs in-plane 15.0.',
        ], answer: 'The junction rotated 4.5514865 degrees to sigma_1 42.7320765; the vessel needed nothing to reach sigma_1 60.0.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The derivation essay: earn BOTH vessel stresses from their free bodies, prove the 2:1 ratio, derive the absolute-max-shear clause, and close with the sphere as the point-circle limit — every number the engine pins.', solution: [
          'Hoop: cut lengthwise, balance p·2r·L against sigma_h·2t·L: sigma_h = pr/t — 60.0 MPa on the carries.',
          'Axial: cut the end, balance p·pi·r² = 84.8230016 kN against sigma_a·2·pi·r·t = sigma_a × 2827.4333882 mm²: sigma_a = pr/2t — 30.0 MPa.',
          'The ratio: (pr/2t)/(pr/t) = 1/2 by algebra alone — structural, not numeric; pipes split lengthwise because the bigger twin pries along the seam.',
          'The 3-D clause: principal values 60/30/~0; the largest pairwise half-difference is (60 − 0)/2 = 30.0 MPa on the hoop-radial planes — twice the in-plane 15.0 the 2-D circle shows.',
          'The sphere: every tangential direction is both hoop and axial, so sigma = pr/2t = 30.0 uniform, the circle radius collapses to zero, shear vanishes on every plane, and the swelling halves (delta_r 0.01575 mm, volumetric 315.0 micro) — the point-circle limit of the seat 7.1 grammar.',
        ], answer: 'Both stresses from equilibrium (60.0/30.0 MPa), the 2:1 by algebra, the absolute clause 30.0 MPa on hoop-radial planes, and the sphere as the R = 0 limit — the chapter\u2019s whole arc in one essay.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 7.4 check', items: [
      { q: 'For a thin cylinder (t/r well inside 0.1), the ratio of hoop to axial stress is…', options: [
        '1:1 — pressure acts equally in all directions inside the shell',
        '4:1 — the hoop carries the burst twice over and the curvature doubles it again',
        '2:1 — from the two free-body cuts, sigma_h = pr/t and sigma_a = pr/2t, structurally for ANY p, r, t',
        '1:2 — the axial direction carries the longer path',
        'whatever pi makes it — the ratio depends on the radius',
      ], answer: 2, explain: 'The two cuts fix it by algebra: the lengthwise burst balance gives sigma_h = pr/t and the end balance gives sigma_a = pr/2t, so the ratio is exactly 2 and carries no dependence on p, r or t (option 4 dies on the same algebra — r cancels). Option 0 is the sphere\u2019s state, not the cylinder\u2019s: pressure acts equally on the GAS, but the shell\u2019s two directions resist through different free bodies. Option 1 invents curvature doubling that no cut produces. The engine\u2019s own pair, 60.0 over 30.0 MPa, is this ratio wearing numbers.' },
      { q: 'The ABSOLUTE maximum shear stress in the WS10 vessel (principal values 60/30/~0 MPa) is…', options: [
        '45.0 MPa — the average of hoop and axial, misread as a shear',
        '15.0 MPa — the in-plane circle radius, which is the whole answer in 2-D',
        '90.0 MPa — the hoop-axial difference, not halved',
        '30.0 MPa — (sigma_h − sigma_r)/2 on the hoop-radial planes, twice the in-plane read',
        'zero — the state is principal, and principal states carry no shear anywhere',
      ], answer: 3, explain: 'Three principal values make three circles; the largest radius is (60 − 0)/2 = 30.0 MPa, and it lives on planes at 45 degrees between hoop and radial — planes the in-plane circle cannot see. Option 1 is the honest IN-PLANE answer (60 − 30)/2 = 15.0 and exactly the trap the 3-D clause exists to catch: with the smallest principal value out of plane, the absolute read doubles. Option 2 forgets the half in the shear definition. Option 0 averages stresses into a fake shear. Option 4 over-praises the principal state: principal PLANES carry no shear, but 45-degree cuts through the same point still do.' },
      { q: 'A sphere and a cylinder share p 1.2 MPa, r 150 mm, t 3 mm. The sphere\u2019s Mohr circle…', options: [
        'is the cylinder\u2019s circle shifted right by the axial stress',
        'has the same radius as the cylinder\u2019s in-plane circle but a different centre',
        'does not exist for spheres; Mohr is only for plane stress',
        'doubles, because the sphere curves in two directions',
        'shrinks to a single point at 30.0 MPa — equal principals in every tangential direction, zero shear on every plane',
      ], answer: 4, explain: 'In the sphere every tangential direction is simultaneously hoop and axial, so sigma = pr/2t = 30.0 MPa uniformly: the principal values are equal, the circle\u2019s radius R = (sigma_1 − sigma_2)/2 collapses to zero, and a point-circle means no plane through the point carries shear — the hydrostatic-tension limit of the seat 7.1 grammar. Option 0 describes a translation that no symmetry produces. Option 1 mistakes the sphere for another 2-D state with the same spread. Option 3\u2019s intuition is backwards: the second curvature HALVES the stress (pr/2t), it does not double the circle. Option 2 forgets that a uniform biaxial tension IS a plane stress — the emptiest plane stress there is.' },
      { q: 'The thin-wall assumption is honest when…', options: [
        'the pressure is small, regardless of the wall thickness',
        'the material is ductile enough to average the stress gradient',
        'r exceeds 150 mm specifically — the carried vessel\u2019s radius is the bound',
        'the vessel is spherical, since spheres have no through-wall gradient',
        't/r is at most about 0.1, so the stress is effectively uniform through the wall — the WS10 vessel sits at 0.02',
      ], answer: 4, explain: 'The law is geometric, not material or dimensional in any absolute sense: at t/r up to about 0.1 the through-wall variation stays small enough to ignore, and uniform-stress free bodies like F1 and F2 become honest. The carried vessel\u2019s 0.02 and the exercise vessels at 0.015-0.025 all sit well inside. Option 0 confuses the LOAD with the GEOMETRY: a thin wall at huge pressure still varies if t/r grows. Option 1 invents a material averaging that no free body uses. Option 2 hard-codes one vessel\u2019s radius — the bound is the RATIO, which is why the 200 mm-radius exercise at t 3 mm (0.015) passes just as cleanly. Option 3 is false twice over: spheres have the same through-wall −p-to-0 jump; the thin-wall law just prices their membrane stress.' },
      { q: 'The swelling ledger at identical p, r, t: the sphere\u2019s volumetric strain against the cylinder\u2019s is…', options: [
        '315.0 against 570.0 micro — 55.2631579 percent, the sphere swells to just over half the cylinder\u2019s',
        'equal — same pressure, same volume change',
        '570.0 against 315.0 micro — the sphere swells MORE because it curves two ways',
        'zero in both — pressure compresses the gas, not the shell',
        'double in the sphere — two curvatures, two strains',
      ], answer: 0, explain: 'The engine ledger: the cylinder\u2019s 2·eps_h + eps_a = 2 × 255.0 + 60.0 = 570.0 microstrain against the sphere\u2019s 3·eps = 3 × 105.0 = 315.0 micro — the sphere reaches 315/570 = 55.2631579 percent of the cylinder\u2019s volume strain, on top of working at half the peak stress. Option 1 ignores that the STATES differ (60/30 ladder vs uniform 30). Option 2 swaps the two vessels and invents a two-curvature bonus that actually halves the stress. Option 3 confuses the gas\u2019s compression with the SHELL\u2019s strain — the ledger prices the wall\u2019s swelling, not the contents. Option 4 doubles down on the same curvature fall-back: two directions of curvature are why the sphere is EFFICIENT, not why it swells.' },
    ] },
  ],
}
